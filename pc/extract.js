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

const out = path.join(__dirname, 'gen');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'bootstrap.js'), boot);
fs.writeFileSync(path.join(out, 'login.js'), login);
fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify({ ver: mv[1] }));
console.log('[extract] OK ver=' + mv[1] + ' bootstrap=' + boot.length + ' login=' + login.length);
