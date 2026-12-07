'use strict';
// Tach ma auto (JS) truc tiep tu file Kotlin cua ban Android -> ban PC luon dung cung ma voi ban dien thoai.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'app', 'src', 'main', 'java', 'com', 'example', 'webview');
const ap = fs.readFileSync(path.join(root, 'GameAutoPilot.kt'), 'utf8');
const inj = fs.readFileSync(path.join(root, 'GameScriptInjector.kt'), 'utf8');

function fail(m) { console.error('[extract] LOI: ' + m); process.exit(1); }

// 1) Phien ban script
const mv = /SCRIPT_VER\s*=\s*"([^"]+)"/.exec(ap);
if (!mv) fail('khong thay SCRIPT_VER');

// 2) BOOTSTRAP_JS
const marker = 'private val BOOTSTRAP_JS: String = """';
const s1 = ap.indexOf(marker);
if (s1 < 0) fail('khong thay BOOTSTRAP_JS');
const e1 = ap.indexOf('"""', s1 + marker.length);
if (e1 < 0) fail('khong thay cuoi BOOTSTRAP_JS');
let boot = ap.slice(s1 + marker.length, e1);
if (/\$\{|\$[A-Za-z_]/.test(boot)) console.warn('[extract] CANH BAO: BOOTSTRAP_JS con ky tu $ (Kotlin)');

// 3) Script tu dong dang nhap
const f = inj.indexOf('fun buildAutoLoginStepScript(');
if (f < 0) fail('khong thay buildAutoLoginStepScript');
const m2 = 'return """';
const s2 = inj.indexOf(m2, f);
const e2 = inj.indexOf('""".trimIndent()', s2);
if (s2 < 0 || e2 < 0) fail('khong tach duoc script dang nhap');
let login = inj.slice(s2 + m2.length, e2);
login = login.split('$tabIndex').join('__TAB__').split('$safeUserJson').join('__USER__').split('$safePassJson').join('__PASS__');
if (/\$tabIndex|\$safe/.test(login)) fail('con bien Kotlin trong script dang nhap');

// 3b) Script "Xoa hien thi ban do" (giong ban mobi)
const f3 = inj.indexOf('fun buildRenderOptimizationScript(');
if (f3 < 0) fail('khong thay buildRenderOptimizationScript');
const s3 = inj.indexOf(m2, f3), e3 = inj.indexOf('""".trimIndent()', s3);
if (s3 < 0 || e3 < 0) fail('khong tach duoc script render');
const render = inj.slice(s3 + m2.length, e3).split('$hMap').join('__HIDEMAP__');
if (/\$hMap/.test(render)) fail('con bien Kotlin trong script render');

// 3c) Cong cu cua ban mobi: doi che do, man hinh den, ban do thua
function grabFn(name) {
  const f = inj.indexOf('fun ' + name + '(');
  if (f < 0) fail('khong thay ' + name);
  const a = inj.indexOf(m2, f), b = inj.indexOf('""".trimIndent()', a);
  if (a < 0 || b < 0) fail('khong tach duoc ' + name);
  return inj.slice(a + m2.length, b);
}
const toolMode = grabFn('buildSyncAutoModeScript').split('$safeModeJson').join('__MODE__');
const toolBlack = grabFn('buildSyncBlackScreenScript').split('$targetState').join('__BLACK__');
const hm = 'private const val STEALTH_BAG_HELPER_JS = """';
const hs = inj.indexOf(hm); if (hs < 0) fail('khong thay STEALTH_BAG_HELPER_JS');
const helper = inj.slice(hs + hm.length, inj.indexOf('"""', hs + hm.length));
const toolSell = grabFn('buildSellExcessItemsScript').split('$tabIndex').join('__TAB__').split('$safeToken').join('""').split('$STEALTH_BAG_HELPER_JS').join(helper);
[toolMode, toolBlack, toolSell].forEach((t, k) => { if (/\$[A-Za-z{]/.test(t.replace(/\$\{[^}]*\}/g, '').replace(/`[^`]*`/g, ''))) console.warn('[extract] CANH BAO: cong cu ' + k + ' con ky tu $'); });

const out = path.join(__dirname, 'gen');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'bootstrap.js'), boot);
fs.writeFileSync(path.join(out, 'login.js'), login);
fs.writeFileSync(path.join(out, 'render.js'), render);
fs.writeFileSync(path.join(out, 'tool-mode.js'), toolMode);
fs.writeFileSync(path.join(out, 'tool-black.js'), toolBlack);
fs.writeFileSync(path.join(out, 'tool-sell.js'), toolSell);
// So phien ban app (giong ban dien thoai) lay tu app/build.gradle.kts
let appVer = '';
try { const g = fs.readFileSync(path.join(__dirname, '..', 'app', 'build.gradle.kts'), 'utf8'); const mg = /else\s*"(\d+\.\d+\.\d+)"/.exec(g); if (mg) appVer = mg[1]; } catch (eG) {}
fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify({ ver: mv[1], appVer }));
console.log('[extract] OK ver=' + mv[1] + ' bootstrap=' + boot.length + ' login=' + login.length);
