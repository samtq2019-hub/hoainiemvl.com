'use strict';
const { app, BrowserWindow, WebContentsView, ipcMain, globalShortcut, powerSaveBlocker, Notification, shell, net } = require('electron');
const path = require('path');
const fs = require('fs');

// Chay nen van muot: khong cho Chromium lam cham trang khi cua so bi che / an
app.commandLine.appendSwitch('disable-renderer-backgrounding');
app.commandLine.appendSwitch('disable-background-timer-throttling');
app.commandLine.appendSwitch('disable-backgrounding-occluded-windows');

if (!app.requestSingleInstanceLock()) { app.quit(); }

const MAX_ACC = 40;   // tran cung; so acc thuc te tu them/xoa trong bang dieu khien
const nAcc = () => config.accounts.length;
const newAcc = (i) => ({ name: 'Acc ' + (i + 1), url: GAME_URL, user: '', pass: '', autoLogin: true, cfg: {} });
const GAME_URL = 'https://hoainiemvl.com';
let BOOT = '', LOGIN = '', VER = '';
let config = null;
let panel = null;            // cua so chinh (bang dieu khien + cac tab game ben trong)
const games = {};            // i -> { view, lastInput }
let gameBounds = { x: 0, y: 0, width: 0, height: 0 };
let activeGame = -1;         // acc dang hien trong tab Game (-1 = khong hien)
let lastInputAll = Date.now();
let savedPanelBounds = null;
let panelDimmed = false;
const logBuf = [];           // vong nho nhat ky
let hidden = false;
let hotkeyOk = false;
let psbId = -1;

// ---------- cau hinh ----------
const cfgPath = () => path.join(app.getPath('userData'), 'config.json');
function defConfig() {
  const accs = [newAcc(0), newAcc(1)];
  return {
    accounts: accs,
    hide: { key: 'Ctrl+Q', mode: 'hide', dim: 0.12, autoDimSec: 0, lowGpu: true, muteWhenHidden: true, hidePanel: true, notifyWhenHidden: false }
  };
}
function loadConfig() {
  const d = defConfig();
  try {
    const j = JSON.parse(fs.readFileSync(cfgPath(), 'utf8'));
    if (Array.isArray(j.accounts) && j.accounts.length) {
      d.accounts = j.accounts.slice(0, MAX_ACC).map((a, i) => Object.assign(newAcc(i), a));
    }
    if (j.hide) d.hide = Object.assign(d.hide, j.hide);
  } catch (e) {}
  return d;
}
function saveConfig() {
  try { fs.mkdirSync(path.dirname(cfgPath()), { recursive: true }); fs.writeFileSync(cfgPath(), JSON.stringify(config, null, 2)); } catch (e) {}
}

// ---------- tien ich ----------
function alive(i) { return !!(games[i] && games[i].view && !games[i].view.webContents.isDestroyed()); }
function wc(i) { return games[i].view.webContents; }
function sendPanel(ch, d) { try { if (panel && !panel.isDestroyed()) panel.webContents.send(ch, d); } catch (e) {} }
function pushState() {
  const running = {};
  for (let i = 0; i < nAcc(); i++) running[i] = !!alive(i);
  sendPanel('p:statechg', { running, hidden, hotkeyOk });
}
function addLog(i, msg) {
  const d = new Date();
  const t = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ':' + String(d.getSeconds()).padStart(2, '0');
  const rec = { i, t, msg };
  logBuf.push(rec);
  if (logBuf.length > 800) logBuf.splice(0, logBuf.length - 800);
  sendPanel('p:log', rec);
}
function vnNow() { return new Date(Date.now() + 7 * 3600e3); }

// ---------- nap ma auto vao trang game ----------
function bootstrapFor(i) {
  const acc = config.accounts[i];
  const cfg = JSON.stringify(acc.cfg || {});
  const imm = acc.cfg && acc.cfg.on ? 'true' : 'false';
  return BOOT.split('__TAB__').join(String(i)).split('__CFG__').join(cfg)
    .split('__TOUCH__').join('0').split('__IMMEDIATE__').join(imm).split('__VER__').join(VER);
}
function runJs(i, code) {
  if (!alive(i)) return Promise.resolve(null);
  return wc(i).executeJavaScript(code, true).catch(() => null);
}
async function ensureInjected(i) {
  if (!alive(i)) return;
  const url = wc(i).getURL();
  if (!url || url === 'about:blank') return;
  const ok = await runJs(i, "!!(window.__vlmAuto && window.__vlmAuto.ver === '" + VER + "')");
  if (!ok) { await runJs(i, bootstrapFor(i)); }
}
function pushCfg(i) {
  if (!alive(i)) return;
  const cfg = JSON.stringify(config.accounts[i].cfg || {});
  runJs(i, "(function(){try{var a=window.__vlmAuto;if(a&&a.ver==='" + VER + "'){a.setCfg(" + cfg + ",0,true);" +
    "if(a.orbitTick)try{a.orbitTick();}catch(e){}if(a.tick)a.tick();}}catch(e){}})();");
}
const LOGIN_PROBE =
  "(function(){try{if(document.querySelector('input[type=\"password\"]')||document.getElementById('csGo'))return true;" +
  "var b=document.querySelectorAll('button');for(var i=0;i<b.length&&i<80;i++){" +
  "var t=(b[i].textContent||'').toLowerCase();if(t.indexOf('trò chơi')>=0&&t.indexOf('bắt đầu')>=0)return true;}}catch(e){}return false;})()";
async function loginStep(i) {
  if (!alive(i)) return;
  const acc = config.accounts[i];
  if (!acc.autoLogin || !acc.user || !acc.pass) return;
  const need = await runJs(i, LOGIN_PROBE);
  if (!need) return;
  const code = LOGIN.split('__TAB__').join(String(i)).split('__USER__').join(JSON.stringify(acc.user)).split('__PASS__').join(JSON.stringify(acc.pass));
  await runJs(i, code);
}

// ---------- game nam trong cua so chinh (moi acc 1 tab) ----------
function applyLayout() {
  for (let i = 0; i < nAcc(); i++) {
    if (!alive(i)) continue;
    const v = games[i].view;
    const show = i === activeGame && gameBounds.width > 10 && gameBounds.height > 10;
    try {
      if (show) { v.setBounds(gameBounds); v.setVisible(true); } else { v.setVisible(false); }
    } catch (e) {}
  }
}
function openGame(i) {
  if (i < 0 || i >= nAcc()) return;
  if (alive(i)) { applyLayout(); return; }
  const acc = config.accounts[i];
  const view = new WebContentsView({
    webPreferences: {
      partition: 'persist:acc' + i, preload: path.join(__dirname, 'preload-game.js'),
      contextIsolation: false, nodeIntegration: false, sandbox: false, backgroundThrottling: false
    }
  });
  try { view.setBackgroundColor('#000000'); } catch (e) {}
  games[i] = { view, lastInput: Date.now() };
  panel.contentView.addChildView(view);
  view.setVisible(false);
  const w = view.webContents;
  w.setWindowOpenHandler(({ url }) => { try { shell.openExternal(url); } catch (e) {} return { action: 'deny' }; });
  w.on('did-finish-load', () => { setTimeout(() => ensureInjected(i), 1500); applyLowGpu(i); });
  w.on('before-input-event', () => noteInput());
  w.loadURL(acc.url || GAME_URL);
  if (hidden && config.hide.muteWhenHidden) w.setAudioMuted(true);
  applyLayout();
  pushState();
  addLog(i, 'Da mo game (' + acc.name + ')');
}
function closeGame(i) {
  delete tele[i];
  if (alive(i)) {
    try { panel.contentView.removeChildView(games[i].view); } catch (e) {}
    try { games[i].view.webContents.close(); } catch (e) {}
  }
  delete games[i];
  pushState();
}
function noteInput() {
  lastInputAll = Date.now();
  if (panelDimmed && !hidden) { panelDimmed = false; try { panel.setOpacity(1); } catch (e) {} }
}

// ---------- an / mo / lam mo ----------
const CSS_LOW = "canvas{visibility:hidden!important}*{animation:none!important;transition:none!important}";
function applyLowGpu(i) {
  if (!alive(i)) return;
  const on = hidden && config.hide.lowGpu;
  runJs(i, "(function(){try{var id='__vlm_lowgpu',e=document.getElementById(id);" +
    (on ? "if(!e){e=document.createElement('style');e.id=id;e.textContent=" + JSON.stringify(CSS_LOW) + ";(document.head||document.documentElement).appendChild(e);}"
        : "if(e)e.remove();") + "}catch(x){}})();");
}
function applyHiddenWindow(on) {
  if (!panel || panel.isDestroyed()) return;
  try {
    if (on) {
      if (!savedPanelBounds) savedPanelBounds = panel.getBounds();
      if (config.hide.mode === 'dim') {
        panel.setOpacity(Math.max(0.03, Math.min(0.9, Number(config.hide.dim) || 0.12)));
        panel.setSkipTaskbar(false);
      } else {
        panel.setOpacity(0);
        panel.setSkipTaskbar(true);
        panel.setIgnoreMouseEvents(true);
        panel.setPosition(-32000, -32000);
      }
    } else {
      panel.setIgnoreMouseEvents(false);
      if (savedPanelBounds) { panel.setBounds(savedPanelBounds); savedPanelBounds = null; }
      panel.setOpacity(1);
      panel.setSkipTaskbar(false);
      panelDimmed = false;
    }
  } catch (e) {}
}
function setHidden(on) {
  if (on && !hotkeyOk) { addLog(-1, 'Khong the an: phim tat "' + config.hide.key + '" chua dang ky duoc (bi trung?). Doi phim khac o tab An game.'); return; }
  hidden = !!on;
  for (let i = 0; i < nAcc(); i++) {
    if (!alive(i)) continue;
    try { wc(i).setAudioMuted(hidden && !!config.hide.muteWhenHidden); } catch (e) {}
    applyLowGpu(i);
  }
  applyHiddenWindow(hidden);
  pushState();
}
function registerHotkey() {
  try { globalShortcut.unregisterAll(); } catch (e) {}
  hotkeyOk = false;
  try { hotkeyOk = globalShortcut.register(config.hide.key || 'Ctrl+Q', () => setHidden(!hidden)); } catch (e) { hotkeyOk = false; }
  pushState();
}
// Tu lam mo khi ban khong thao tac
setInterval(() => {
  const sec = Number(config && config.hide && config.hide.autoDimSec) || 0;
  if (!sec || hidden || !panel || panel.isDestroyed()) return;
  if (!panelDimmed && Date.now() - lastInputAll > sec * 1000 && !panel.isFocused()) {
    panelDimmed = true;
    try { panel.setOpacity(Math.max(0.05, Math.min(0.9, Number(config.hide.dim) || 0.12))); } catch (e) {}
  }
}, 2000);

// ---------- dinh ky: giu auto + dang nhap + qua ngay moi ----------
setInterval(() => { for (let i = 0; i < nAcc(); i++) ensureInjected(i); }, 20000);
setInterval(() => { for (let i = 0; i < nAcc(); i++) loginStep(i); }, 5000);
let lastMid = '', lastNew = '';
setInterval(() => {
  const v = vnNow();
  const key = v.getUTCFullYear() + '-' + v.getUTCMonth() + '-' + v.getUTCDate();
  const h = v.getUTCHours(), m = v.getUTCMinutes(), s = v.getUTCSeconds();
  if (h === 0 && m === 0 && s === 0 && lastMid !== key) {
    lastMid = key;
    for (let i = 0; i < nAcc(); i++) {
      const c = config.accounts[i].cfg || {};
      if (alive(i) && c.on && c.theGiaoDich) runJs(i, "(function(){try{var a=window.__vlmAuto;if(a&&a.onMidnight000000)a.onMidnight000000(" + JSON.stringify(c) + ");}catch(e){}})();");
    }
  }
  if (h === 0 && m === 0 && s >= 1 && s <= 5 && lastNew !== key) {
    lastNew = key;
    for (let i = 0; i < nAcc(); i++) {
      const c = config.accounts[i].cfg || {};
      if (alive(i) && c.on) runJs(i, "(function(){try{var a=window.__vlmAuto;if(a&&a.onNewVnDay)a.onNewVnDay(" + JSON.stringify(c) + ");}catch(e){}})();");
    }
  }
}, 500);

// ---------- IPC tu trang game ----------
function notify(title, body) {
  if (hidden && !config.hide.notifyWhenHidden) return;
  try { if (Notification.isSupported()) new Notification({ title, body }).show(); } catch (e) {}
}
ipcMain.on('g:log', (e, i, m) => addLog(i, m));
ipcMain.on('g:alert', (e, i, t, x) => { addLog(i, '[Bao] ' + t + ' ' + x); notify(t, x); });
ipcMain.on('g:boss', (e, i, t, gold, other) => {
  if (gold) { addLog(i, '[Boss] ' + t + ' - do VANG: ' + gold); notify('Tab ' + (i + 1) + ' roi DO VANG', gold); }
  else if (other) addLog(i, '[Boss] ' + t + ': ' + other);
});
const tele = {};            // i -> { t, d }
const teleLastPush = {};
ipcMain.on('g:tele', (e, i, j) => {
  let d = null;
  try { d = JSON.parse(j); } catch (x) { return; }
  tele[i] = { t: Date.now(), d };
  const now = Date.now();
  if (now - (teleLastPush[i] || 0) < 1200) return;   // gui cho bang dieu khien toi da ~1 lan/giay/acc
  teleLastPush[i] = now;
  sendPanel('p:tele', { i, t: tele[i].t, d });
});

// ---------- IPC tu bang dieu khien ----------
ipcMain.handle('p:state', () => {
  const running = {};
  for (let i = 0; i < nAcc(); i++) running[i] = !!alive(i);
  return { config, running, hidden, hotkeyOk, ver: VER, logs: logBuf.slice(-300), tele };
});
ipcMain.handle('p:save', (e, c) => {
  if (c && Array.isArray(c.accounts)) {
    const oldKey = config.hide.key;
    const oldN = nAcc();
    const incoming = c.accounts.slice(0, MAX_ACC);
    config.accounts = incoming.map((a, i) => Object.assign(config.accounts[i] || newAcc(i), a));
    for (let i = nAcc(); i < oldN; i++) closeGame(i);   // acc bi xoa -> dong cua so
    if (c.hide) config.hide = Object.assign(config.hide, c.hide);
    saveConfig();
    for (let i = 0; i < nAcc(); i++) pushCfg(i);
    if (oldKey !== config.hide.key) registerHotkey();
    if (hidden) applyHiddenWindow(true);
    pushState();
  }
  return true;
});
ipcMain.handle('p:open', (e, i) => { openGame(i | 0); return true; });
ipcMain.handle('p:close', (e, i) => { closeGame(i | 0); return true; });
ipcMain.handle('p:reload', (e, i) => { if (alive(i | 0)) wc(i | 0).reloadIgnoringCache(); return true; });
ipcMain.handle('p:layout', (e, d) => {
  if (d && typeof d === 'object') {
    gameBounds = { x: Math.round(d.x) | 0, y: Math.round(d.y) | 0, width: Math.round(d.width) | 0, height: Math.round(d.height) | 0 };
    activeGame = (typeof d.active === 'number') ? d.active : -1;
    applyLayout();
  }
  return true;
});
ipcMain.handle('p:hide', () => { setHidden(!hidden); return hidden; });

// ---------- khoi dong ----------
function createPanel() {
  panel = new BrowserWindow({
    width: 1280, height: 820, minWidth: 980, minHeight: 640, title: 'Hoai Niem VL', icon: path.join(__dirname, 'build', 'icon.png'), backgroundColor: '#0f1419', autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload-panel.js'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  panel.setMenuBarVisibility(false);
  panel.loadFile(path.join(__dirname, 'panel', 'index.html'));
  panel.webContents.on('before-input-event', () => noteInput());
  panel.on('closed', () => { panel = null; app.quit(); });
}

// ---------- tu cap nhat (tai ban moi tu GitHub Releases, bam nut de khoi dong lai) ----------
const REPO = 'samtq2019-hub/hoainiemvl.com';
const updState = { state: 'none', ver: '', file: '' };   // none | checking | downloading | ready | error
function localBuild() { const m = /(\d+)\s*$/.exec(app.getVersion() || ''); return m ? parseInt(m[1], 10) : 0; }
function pushUpd() { sendPanel('p:upd', updState); }
async function checkUpdate(manual) {
  if (!app.isPackaged || !process.env.PORTABLE_EXECUTABLE_FILE) { if (manual) addLog(-1, 'Chi cap nhat duoc khi chay file exe da dong goi'); return; }
  if (updState.state === 'downloading' || updState.state === 'ready') return;
  try {
    const r = await net.fetch('https://api.github.com/repos/' + REPO + '/releases/tags/pc-latest', { headers: { 'User-Agent': 'HoaiNiemPC', Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    const remote = parseInt(String(j.body || '').trim().replace(/[^\d]/g, ''), 10) || 0;
    const asset = (j.assets || []).find((a) => /\.exe$/i.test(a.name));
    if (!asset || !remote) throw new Error('Release khong co file exe');
    if (remote <= localBuild()) { if (manual) addLog(-1, 'Dang la ban moi nhat (build ' + localBuild() + ')'); return; }
    updState.state = 'downloading'; updState.ver = String(remote); pushUpd();
    addLog(-1, 'Co ban moi build ' + remote + ' -> dang tai...');
    const dl = await net.fetch(asset.browser_download_url, { headers: { 'User-Agent': 'HoaiNiemPC' } });
    if (!dl.ok) throw new Error('Tai that bai HTTP ' + dl.status);
    const out = path.join(app.getPath('temp'), 'HoaiNiemPC-new-' + remote + '.exe');
    const buf = Buffer.from(await dl.arrayBuffer());
    if (buf.length < 20 * 1024 * 1024) throw new Error('File tai ve qua nho (' + buf.length + ')');
    fs.writeFileSync(out, buf);
    updState.state = 'ready'; updState.file = out; pushUpd();
    addLog(-1, 'Da tai xong ban moi build ' + remote + '. Bam "Cap nhat & khoi dong lai" o thanh ben trai.');
  } catch (e) {
    updState.state = 'error'; pushUpd();
    addLog(-1, 'Kiem tra cap nhat loi: ' + (e && e.message ? e.message : e));
    setTimeout(() => { if (updState.state === 'error') { updState.state = 'none'; pushUpd(); } }, 60000);
  }
}
function applyUpdate() {
  if (updState.state !== 'ready' || !fs.existsSync(updState.file)) return false;
  const cur = process.env.PORTABLE_EXECUTABLE_FILE;
  if (!cur) return false;
  const bat = path.join(app.getPath('temp'), 'hoainiem-update.bat');
  const script = [
    '@echo off', 'set N=0', 'ping 127.0.0.1 -n 3 >nul', ':retry',
    'move /y "' + updState.file + '" "' + cur + '" >nul 2>&1',
    'if errorlevel 1 (', '  set /a N+=1', '  if %N% GTR 30 goto fail', '  ping 127.0.0.1 -n 2 >nul', '  goto retry', ')',
    'start "" "' + cur + '"', 'del "%~f0"', 'exit', ':fail', 'del "%~f0"', ''
  ].join('\r\n');
  fs.writeFileSync(bat, script);
  require('child_process').spawn('cmd.exe', ['/c', bat], { detached: true, stdio: 'ignore', windowsHide: true }).unref();
  app.quit();
  return true;
}
ipcMain.handle('p:updState', () => updState);
ipcMain.handle('p:updCheck', () => { checkUpdate(true); return true; });
ipcMain.handle('p:updApply', () => applyUpdate());

app.whenReady().then(() => {
  try {
    BOOT = fs.readFileSync(path.join(__dirname, 'gen', 'bootstrap.js'), 'utf8');
    LOGIN = fs.readFileSync(path.join(__dirname, 'gen', 'login.js'), 'utf8');
    VER = JSON.parse(fs.readFileSync(path.join(__dirname, 'gen', 'meta.json'), 'utf8')).ver;
  } catch (e) { console.error('Thieu file gen/*: chay "npm run extract" truoc', e); }
  config = loadConfig();
  psbId = powerSaveBlocker.start('prevent-app-suspension');   // tat man hinh van chay
  createPanel();
  registerHotkey();
  setTimeout(() => checkUpdate(false), 15000);
  setInterval(() => checkUpdate(false), 30 * 60 * 1000);
});
app.on('second-instance', () => { if (panel) { if (panel.isMinimized()) panel.restore(); panel.show(); panel.focus(); } });
app.on('will-quit', () => { try { globalShortcut.unregisterAll(); if (psbId >= 0) powerSaveBlocker.stop(psbId); } catch (e) {} });
app.on('window-all-closed', () => app.quit());
