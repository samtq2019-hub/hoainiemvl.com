'use strict';
// Chay trong trang game (contextIsolation=false) de gia lap AndroidBridge ma auto dang dung.
const { ipcRenderer } = require('electron');
function s(x) { return String(x == null ? '' : x); }
window.AndroidBridge = {
  onExcessSellResult: function (i, tok, ok, n, m) { ipcRenderer.send('g:log', i, s(m)); },
  onGameLog: function (i, m) { ipcRenderer.send('g:log', i, s(m)); },
  onGameAlert: function (i, t, x) { ipcRenderer.send('g:alert', i, s(t), s(x)); },
  onBossDrop: function (i, t, gold, other) { ipcRenderer.send('g:boss', i, s(t), s(gold), s(other)); },
  onLiveTelemetry: function (i, j) { ipcRenderer.send('g:tele', i, s(j)); },
  onGameStateScanned: function () {}
};
