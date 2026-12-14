'use strict';
// CAS 89 — a TI-89 style graphing calculator. Keys, screens and menus; the maths lives in cas.js / worker.js.

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
const APP = 'cas-89';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ---------------- persistent state ----------------
const DEF_MODE = { angle: 'RADIAN', exact: 'AUTO', digits: 'FLOAT 6', complex: 'REAL', pretty: 'ON', graph: 'FUNCTION', vib: 'ON' };
const DEF_WIN = { xmin: -10, xmax: 10, xscl: 1, ymin: -10, ymax: 10, yscl: 1, xres: 2 };
const S = {
  mode: Object.assign({}, DEF_MODE, store.get('mode', {})),
  vars: store.get('vars', {}),
  funcs: store.get('funcs', {}),
  hist: store.get('hist', []),
  y: store.get('y', Array.from({ length: 8 }, () => ({ e: '', on: true }))),
  win: Object.assign({}, DEF_WIN, store.get('win', {})),
  tbl: store.get('tbl', { start: 0, step: 1 }),
  clip: store.get('clip', ''),
};
const save = (...keys) => keys.forEach(k => store.set(k, S[k]));
const MAXHIST = 30;

// ---------------- keypad ----------------
// [id, label, action, 2nd label, 2nd action, ◆ label, ◆ action, alpha, class]
const KEYS = [
  ['F1', 'F1', '#F1', 'F6', '#F6', 'Y=', '#YEQ', '', 'f'], ['F2', 'F2', '#F2', 'F7', '#F7', 'WINDOW', '#WINDOW', '', 'f'], ['F3', 'F3', '#F3', 'F8', '#F8', 'GRAPH', '#GRAPH', '', 'f'],
  ['F4', 'F4', '#F4', '', '', 'TblSet', '#TBLSET', '', 'f'], ['F5', 'F5', '#F5', '', '', 'TABLE', '#TABLE', '', 'f'],
  ['2nd', '2nd', '#2ND', '', '', '', '', '', 'm2'], ['shift', '⇧', '#SHIFT', '', '', 'COPY', '#COPY', '', 'small'], ['esc', 'ESC', '#ESC', 'QUIT', '#QUIT', 'PASTE', '#PASTE', '', 'small'],
  null, null,
  ['dia', '◆', '#DIA', '', '', '', '', '', 'md'], ['alpha', 'alpha', '#ALPHA', 'a-lock', '#ALOCK', '', '', '', 'ma'], ['apps', 'APPS', '#APPS', 'SWITCH', '#SWITCH', '', '', '', 'small'],
  null, null,
  ['home', 'HOME', '#HOME', 'CUST', '#CUST', '', '', '', 'small'], ['mode', 'MODE', '#MODE', '', '', '', '', '', 'small'], ['cat', 'CATALOG', '#CATALOG', 'i', 'i', '∞', '∞', '', 'small'],
  ['bs', '⌫', '#BS', 'INS', '#INS', 'DEL', '#DEL', '', ''], ['clear', 'CLEAR', '#CLEAR', '', '', '', '', '', 'small'],
  ['x', 'x', 'x', 'LN', 'ln(', 'eˣ', 'ℯ^(', 'x', 'op'], ['y', 'y', 'y', 'SIN', 'sin(', 'SIN⁻¹', 'sin⁻¹(', 'y', 'op'], ['z', 'z', 'z', 'COS', 'cos(', 'COS⁻¹', 'cos⁻¹(', 'z', 'op'],
  ['t', 't', 't', 'TAN', 'tan(', 'TAN⁻¹', 'tan⁻¹(', 't', 'op'], ['pow', '^', '§^', 'π', 'π', 'θ', 'θ', '', 'op'],
  ['eq', '=', '=', "'", "'", '≠', '≠', 'a', 'op'], ['lp', '(', '(', '{', '{', '', '', 'b', 'op'], ['rp', ')', ')', '}', '}', '', '', 'c', 'op'],
  ['comma', ',', ',', '[', '[', '', '', 'd', 'op'], ['div', '÷', '§/', ']', ']', '!', '!', 'e', 'op'],
  ['with', '|', '|', '°', '°', '', '', 'f', 'op'], ['7', '7', '7', '∫', '∫(', '', '', 'g', 'num'], ['8', '8', '8', 'd', 'd(', '', '', 'h', 'num'],
  ['9', '9', '9', ';', ';', '', '', 'i', 'num'], ['mul', '×', '§*', '√', '√(', '', '', 'j', 'op'],
  ['ee', 'EE', 'ᴇ', '∠', '∠', '', '', 'k', 'op'], ['4', '4', '4', ':', ':', '', '', 'l', 'num'], ['5', '5', '5', 'MATH', '#MATH', '', '', 'm', 'num'],
  ['6', '6', '6', 'MEM', '#MEM', '', '', 'n', 'num'], ['sub', '−', '§-', 'VAR-LINK', '#VARLINK', '', '', 'o', 'op'],
  ['sto', 'STO▸', '§→', 'RCL', '#VARLINK', '', '', 'p', 'op'], ['1', '1', '1', 'Σ', 'Σ(', '', '', 'q', 'num'], ['2', '2', '2', '!', '!', '', '', 'r', 'num'],
  ['3', '3', '3', '∏', '∏(', '', '', 's', 'num'], ['add', '+', '§+', 'CHAR', '#CHAR', '', '', 'u', 'op'],
  ['on', 'ON', '#ON', 'OFF', '#OFF', '', '', '', 'on'], ['0', '0', '0', '<', '<', '≤', '≤', 'v', 'num'], ['dot', '.', '.', '>', '>', '≥', '≥', 'w', 'num'],
  ['neg', '(−)', '-', 'ANS', '#ANS', '', '', '␣', 'num'], ['enter', 'ENTER', '#ENTER', 'ENTRY', '#ENTRY', '≈', '#APPROX', '', 'ent'],
];
const KEY = {};
function buildPad() {
  const pad = $('#pad');
  KEYS.forEach((k, i) => {
    if (!k) return;
    const [id, lab, , s, , d, , a, cls] = k; KEY[id] = k;
    const el = document.createElement('div'); el.className = 'k ' + cls;
    const r = Math.floor(i / 5) + 1, c = i % 5 + 1;
    el.style.gridRow = r; el.style.gridColumn = c;
    el.innerHTML = `<div class="lb"><span class="s">${esc(s)}</span><span class="d">${esc(d)}</span><span class="a">${esc(a ? a.toUpperCase() : '')}</span></div><button type="button" data-k="${id}">${esc(lab)}</button>`;
    pad.appendChild(el);
  });
  const dp = document.createElement('div'); dp.id = 'dpad';
  dp.innerHTML = '<div class="ring"></div><button class="u" data-k="up" type="button">▲</button><button class="l" data-k="left" type="button">◀</button><button class="r" data-k="right" type="button">▶</button><button class="dn" data-k="down" type="button">▼</button><div class="hub"></div>';
  pad.appendChild(dp);
  KEY.up = ['up', '', '#UP', '', '#PGUP', '', '#UP']; KEY.down = ['down', '', '#DOWN', '', '#PGDN', '', '#DOWN'];
  KEY.left = ['left', '', '#LEFT', '', '#BOL', '', '#LEFT']; KEY.right = ['right', '', '#RIGHT', '', '#EOL', '', '#RIGHT'];
  // press on pointerdown for a snappy feel; repeat for arrows and backspace
  let rep = null;
  const stop = () => { clearTimeout(rep); rep = null; document.querySelectorAll('.pr').forEach(b => b.classList.remove('pr')); };
  document.getElementById('calc').addEventListener('pointerdown', e => {
    const b = e.target.closest('button[data-k]'); if (!b) return;
    e.preventDefault(); b.classList.add('pr');
    const id = b.dataset.k; press(id);
    if (['up', 'down', 'left', 'right', 'bs'].includes(id)) {
      const go = (ms) => { rep = setTimeout(() => { press(id); go(70); }, ms); }; go(420);
    }
  });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => document.addEventListener(t, stop));
}

// ---------------- modifiers & dispatch ----------------
let mod = null, alock = false;
function press(id) {
  tick();
  const k = KEY[id]; if (!k) return;
  if (offState && id !== 'on') return;
  if (id === '2nd') { mod = mod === '2nd' ? null : '2nd'; return renderStatus(); }
  if (id === 'dia') { mod = mod === 'dia' ? null : 'dia'; return renderStatus(); }
  if (id === 'shift' && mod !== 'dia') { mod = mod === 'shift' ? null : 'shift'; return renderStatus(); }
  if (id === 'alpha') {
    if (mod === '2nd') { alock = true; mod = null; }
    else if (alock) { alock = false; mod = null; }
    else mod = mod === 'alpha' ? null : 'alpha';
    return renderStatus();
  }
  let action;
  const letter = k[7];
  if (mod === '2nd') action = k[4];
  else if (mod === 'dia') action = k[6];
  else if ((mod === 'alpha' || mod === 'shift' || alock) && letter) action = letter === '␣' ? ' ' : (mod === 'shift' ? letter.toUpperCase() : letter);
  else action = k[2];
  if (mod === 'shift' && !letter && ['up', 'down', 'left', 'right'].includes(id)) action = k[2];
  if (overlay && overlay.catalog && !mod && letter && letter !== '␣') action = letter;
  mod = null;
  if (action) dispatch(action);
  renderStatus();
}
function dispatch(a) {
  if (busy && a !== '#ON') return toast('BUSY: press ON to break');
  if (overlay && overlay.key(a) !== false) { render(); return; }
  const handled = SCREENS[screen].key(a);
  if (handled === false) globalKey(a);
  render();
}
function globalKey(a) {
  switch (a) {
    case '#HOME': case '#QUIT': return go('home');
    case '#YEQ': return go('yeq');
    case '#WINDOW': return go('window');
    case '#GRAPH': return go('graph');
    case '#TABLE': return go('table');
    case '#TBLSET': return openTblSet();
    case '#MODE': return openMode();
    case '#CATALOG': return openCatalog();
    case '#APPS': return openApps();
    case '#SWITCH': return go(lastScreen || 'home');
    case '#MATH': return openMenu(MATH_MENU, null, 'MATH');
    case '#CHAR': return openMenu(CHAR_MENU, null, 'CHAR');
    case '#MEM': return openMem();
    case '#VARLINK': return openVarLink();
    case '#OFF': return turnOff();
    case '#CUST': return openMenu(CUST_MENU, null, 'CUSTOM');
  }
  if (typeof a === 'string' && !a.startsWith('#')) {
    // typing on a screen without an entry line: jump home with it, like the real thing in most apps
    if (screen === 'graph' || screen === 'table') { go('home'); insert(a); }
  }
}

// ---------------- screens ----------------
let screen = 'home', lastScreen = null, overlay = null;
function go(s) { if (s !== screen) { lastScreen = screen; screen = s; SCREENS[s].enter && SCREENS[s].enter(); } overlay = null; }

// entry-line editor (shared by home, Y= and the field editors)
const ed = { buf: '', cur: 0, sel: false, ovr: false };
const OPS = '+-*/^→';
function insert(text) {
  if (text.startsWith('§')) { // binary operator key: after an answer it starts from ans(1)
    text = text.slice(1);
    if (ed.sel || (screen === 'home' && !ed.buf && S.hist.length && !histSel.on)) { ed.buf = 'ans(1)'; ed.cur = 6; ed.sel = false; }
  }
  if (ed.sel) { ed.buf = ''; ed.cur = 0; ed.sel = false; }
  if (ed.ovr && ed.cur < ed.buf.length) ed.buf = ed.buf.slice(0, ed.cur) + ed.buf.slice(ed.cur + 1);
  ed.buf = ed.buf.slice(0, ed.cur) + text + ed.buf.slice(ed.cur);
  ed.cur += text.length;
}
function setEd(s, sel = false) { ed.buf = s; ed.cur = s.length; ed.sel = sel; }
// one "character" step: keep multi-char glyphs like ⁻¹ together
function stepLeft(i) { let j = i - 1; if (ed.buf.slice(j - 1, j + 1) === '⁻¹') j--; return Math.max(0, j); }
function stepRight(i) { let j = i + 1; if (ed.buf.slice(i, i + 2) === '⁻¹') j++; return Math.min(ed.buf.length, j); }
function editKey(a) {
  switch (a) {
    case '#LEFT': if (ed.sel) { ed.sel = false; ed.cur = 0; } else ed.cur = stepLeft(ed.cur); return true;
    case '#RIGHT': if (ed.sel) { ed.sel = false; ed.cur = ed.buf.length; } else ed.cur = stepRight(ed.cur); return true;
    case '#BOL': ed.sel = false; ed.cur = 0; return true;
    case '#EOL': ed.sel = false; ed.cur = ed.buf.length; return true;
    case '#BS': if (ed.sel) { setEd(''); return true; } if (ed.cur > 0) { const j = stepLeft(ed.cur); ed.buf = ed.buf.slice(0, j) + ed.buf.slice(ed.cur); ed.cur = j; } return true;
    case '#DEL': if (ed.sel) { setEd(''); return true; } if (ed.cur < ed.buf.length) { const j = stepRight(ed.cur); ed.buf = ed.buf.slice(0, ed.cur) + ed.buf.slice(j); } return true;
    case '#INS': ed.ovr = !ed.ovr; return true;
    case '#COPY': S.clip = ed.buf; save('clip'); toast('Copied'); return true;
    case '#PASTE': if (S.clip) insert(S.clip); return true;
    case '#ANS': insert('ans(1)'); return true;
  }
  if (typeof a === 'string' && !a.startsWith('#')) { insert(a); return true; }
  return false;
}
function renderEntry(show = true) {
  const el = $('#entry');
  el.classList.toggle('hide', !show);
  if (!show) return;
  const b = ed.buf, c = ed.cur;
  if (ed.sel && b) el.innerHTML = `<span class="txt sel">${esc(b)}</span>`;
  else el.innerHTML = `<span class="txt">${esc(b.slice(0, c))}</span><span class="cur${ed.ovr ? ' ovr' : ''}"></span><span class="txt">${esc(b.slice(c))}</span>`;
  const cur = el.querySelector('.cur');
  if (cur) { const x = cur.offsetLeft; if (x - el.scrollLeft > el.clientWidth - 12) el.scrollLeft = x - el.clientWidth + 24; if (x - el.scrollLeft < 8) el.scrollLeft = Math.max(0, x - 24); }
  else el.scrollLeft = 0;
}

// ---------- toolbar ----------
function renderToolbar(items, open = -1) {
  $('#tb').classList.toggle('many', items.length > 6);
  $('#tb').innerHTML = items.map((t, i) => `<div class="t${i === open ? ' on' : ''}${t[1] ? '' : ' dim'}" data-f="${i + 1}"><b>F${i + 1}</b>${esc(t[0])}</div>`).join('');
}
$('#tb').addEventListener('pointerdown', e => { const t = e.target.closest('.t'); if (t) { e.preventDefault(); tick(); dispatch('#F' + t.dataset.f); renderStatus(); } });

// ---------- status line ----------
let busy = false, statusMsg = '';
function renderStatus() {
  const ind = alock ? (mod === 'shift' ? 'A-LK' : 'a-lk') : mod === '2nd' ? '2ND' : mod === 'dia' ? '◆' : mod === 'alpha' ? 'a' : mod === 'shift' ? '⇧' : '';
  document.querySelectorAll('.k button.lit').forEach(b => b.classList.remove('lit'));
  const litId = mod === '2nd' ? '2nd' : mod === 'dia' ? 'dia' : (mod === 'alpha' || alock) ? 'alpha' : mod === 'shift' ? 'shift' : null;
  if (litId) { const b = document.querySelector(`button[data-k="${litId}"]`); b && b.classList.add('lit'); }
  const ang = S.mode.angle === 'RADIAN' ? 'RAD' : 'DEG';
  const ex = S.mode.exact;
  const n = S.hist.length;
  const left = statusMsg ? `<span class="msg">${esc(statusMsg)}</span>` : `<span>MAIN</span><span>${ang} ${ex}</span><span>FUNC</span><span class="msg"></span>`;
  $('#status').innerHTML = `<span class="ind">${ind}</span>${left}${busy ? '<span class="busy">BUSY</span>' : (screen === 'home' && !statusMsg ? `<span>${n}/${MAXHIST}</span>` : '')}`;
}

// ---------------- HOME ----------------
const histSel = { on: false, i: 0 }; // index over selectable rows, 0 = newest answer
const HOME_TB = [['Tools', 1], ['Algebra', 1], ['Calc', 1], ['Other', 1], ['PrgmIO', 1], ['Clean Up', 1]];
const SCREENS = {};
SCREENS.home = {
  key(a) {
    if (histSel.on) {
      const rows = S.hist.length * 2;
      if (a === '#UP') { histSel.i = Math.min(rows - 1, histSel.i + 1); return true; }
      if (a === '#DOWN') { histSel.i--; if (histSel.i < 0) histSel.on = false; return true; }
      if (a === '#ENTER') { const h = S.hist[S.hist.length - 1 - (histSel.i >> 1)]; histSel.on = false; insert(histSel.i % 2 ? h.inText : (h.outText === 'Done' ? '' : h.outText)); return true; }
      if (a === '#CLEAR' || a === '#BS' || a === '#DEL') { S.hist.splice(S.hist.length - 1 - (histSel.i >> 1), 1); save('hist'); histSel.i = Math.min(histSel.i, S.hist.length * 2 - 1); if (histSel.i < 0) histSel.on = false; return true; }
      if (a === '#ESC' || a === '#LEFT' || a === '#RIGHT') { histSel.on = false; return true; }
      histSel.on = false;
    }
    if (a.startsWith('#F')) return homeMenu(+a.slice(2));
    switch (a) {
      case '#ENTER': return submit(false);
      case '#APPROX': return submit(true);
      case '#UP': if (S.hist.length) { histSel.on = true; histSel.i = 0; ed.sel = false; } return true;
      case '#DOWN': return true;
      case '#CLEAR': setEd(''); return true;
      case '#ESC': ed.sel = false; return true;
      case '#ENTRY': { const list = S.hist.map(h => h.inText); if (!list.length) return true; entryIdx = (ed.buf === list[list.length - 1 - entryIdx] ? entryIdx + 1 : 0) % list.length; setEd(list[list.length - 1 - entryIdx]); return true; }
      case '#ON': return true;
    }
    return editKey(a);
  },
  render() {
    renderToolbar(HOME_TB, overlay && overlay.f ? overlay.f - 1 : -1);
    const pretty = S.mode.pretty === 'ON';
    const rows = S.hist.map((h, k) => {
      const idx = (S.hist.length - 1 - k) * 2;
      const hin = histSel.on && histSel.i === idx + 1, hout = histSel.on && histSel.i === idx;
      return `<div class="pair"><div class="row in m${hin ? ' hl' : ''}"><span>${pretty ? h.inHtml : esc(h.inText)}</span></div><div class="row out m${hout ? ' hl' : ''}"><span>${pretty ? h.outHtml : esc(h.outText)}</span></div></div>`;
    }).join('');
    $('#main').innerHTML = `<div id="hist"><div class="spacer"></div>${rows}</div>`;
    const hEl = $('#hist');
    const hl = hEl.querySelector('.hl');
    if (hl) hl.scrollIntoView({ block: 'nearest' }); else hEl.scrollTop = hEl.scrollHeight;
    renderEntry(true);
  },
};
let entryIdx = 0;

function homeMenu(n) {
  if (n === 5) { go('prgmio'); return true; }
  const menus = { 1: TOOLS_MENU, 2: ALGEBRA_MENU, 3: CALC_MENU, 4: OTHER_MENU, 6: CLEANUP_MENU };
  if (menus[n]) openMenu(menus[n], n);
  return true;
}
const ins = s => () => insert(s);
const TOOLS_MENU = [
  ['Open…'], ['Save Copy As…'], ['New…'],
  ['Cut', () => { S.clip = ed.buf; save('clip'); setEd(''); }], ['Copy', () => { S.clip = ed.buf; save('clip'); toast('Copied'); }], ['Paste', () => S.clip && insert(S.clip)],
  ['Delete', () => setEd('')], ['Clear Home', () => { S.hist = []; save('hist'); }], ['Format…', openMode], ['About…', openAbout],
];
const TRIG_SUB = [['tExpand(', ins('tExpand(')], ['tCollect(', ins('simplify(')]];
const COMPLEX_SUB = [['cSolve(', ins('cSolve(')], ['cFactor(', ins('cFactor(')], ['cZeros(', ins('cZeros(')]];
const EXTRACT_SUB = [['getNum(', ins('getNum(')], ['getDenom(', ins('getDenom(')]];
const ALGEBRA_MENU = [
  ['solve(', ins('solve(')], ['factor(', ins('factor(')], ['expand(', ins('expand(')], ['zeros(', ins('zeros(')], ['approx(', ins('approx(')],
  ['comDenom(', ins('comDenom(')], ['propFrac(', ins('propFrac(')], ['nSolve(', ins('nSolve(')], ['Trig', TRIG_SUB], ['Complex', COMPLEX_SUB], ['Extract', EXTRACT_SUB],
];
const CALC_MENU = [
  ['d( differentiate', ins('d(')], ['∫( integrate', ins('∫(')], ['limit(', ins('limit(')], ['Σ( sum', ins('Σ(')], ['∏( product', ins('∏(')],
  ['fMin(', ins('fMin(')], ['fMax(', ins('fMax(')], ['arcLen(', ins('arcLen(')], ['taylor(', ins('taylor(')], ['nDeriv(', ins('nDeriv(')], ['nInt(', ins('nInt(')], ['deSolve(']
];
const OTHER_MENU = [['Define', ins('Define ')], ['Graph'], ['DelVar', ins('DelVar ')], ['ClrGraph', () => { S.y.forEach(y => y.on = false); save('y'); toast('Graph cleared'); }], ['ClrHome', () => { S.hist = []; save('hist'); }], ['NewProb', ins('NewProb()')]];
const CLEANUP_MENU = [['Clear a–z…', () => confirmDlg('Clear a–z', 'Clear all single-letter variables?', () => { Object.keys(S.vars).filter(k => /^[a-z]$/i.test(k)).forEach(k => delete S.vars[k]); save('vars'); toast('Done'); })],
  ['NewProb', () => { S.vars = {}; S.funcs = {}; S.hist = []; save('vars', 'funcs', 'hist'); toast('NewProb: done'); }]];
const MATH_MENU = [
  ['Number', [['round(', ins('round(')], ['iPart(', ins('iPart(')], ['fPart(', ins('fPart(')], ['int(', ins('int(')], ['floor(', ins('floor(')], ['ceiling(', ins('ceiling(')], ['mod(', ins('mod(')], ['gcd(', ins('gcd(')], ['lcm(', ins('lcm(')], ['abs(', ins('abs(')], ['sign(', ins('sign(')], ['exact(', ins('exact(')], ['isPrime(', ins('isPrime(')]]],
  ['Angle', [['°', ins('°')], ['π', ins('π')], ['θ', ins('θ')]]],
  ['List', [['seq(', ins('seq(')], ['dim(', ins('dim(')], ['sum(', ins('sum(')], ['product(', ins('product(')], ['max(', ins('max(')], ['min(', ins('min(')]]],
  ['Matrix', [['det(', ins('det(')], ['dotP(', ins('dotP(')], ['crossP(', ins('crossP(')]]],
  ['Complex', [['conj(', ins('conj(')], ['real(', ins('real(')], ['imag(', ins('imag(')], ['abs(', ins('abs(')], ['angle(', ins('angle(')]]],
  ['Statistics', [['mean(', ins('mean(')], ['median(', ins('median(')]]],
  ['Probability', [['!', ins('!')], ['nPr(', ins('nPr(')], ['nCr(', ins('nCr(')]]],
  ['Test', [['=', ins('=')], ['≠', ins('≠')], ['<', ins('<')], ['>', ins('>')], ['≤', ins('≤')], ['≥', ins('≥')], ['and', ins(' and ')], ['or', ins(' or ')], ['not', ins('not ')]]],
  ['Calculus', CALC_MENU], ['Algebra', ALGEBRA_MENU],
  ['Hyperbolic', [['sinh(', ins('sinh(')], ['cosh(', ins('cosh(')], ['tanh(', ins('tanh(')], ['sinh⁻¹(', ins('sinh⁻¹(')], ['cosh⁻¹(', ins('cosh⁻¹(')], ['tanh⁻¹(', ins('tanh⁻¹(')]]],
];
const CHAR_MENU = [
  ['Greek', 'αβγδεζηθλμξπρστφχψωΔΣΩ'.split('').map(c => [c, ins(c)])],
  ['Math', ['π', 'ℯ', 'i', '∞', '√(', '∫(', 'Σ(', '∏(', '°', '∠', '≠', '≤', '≥', '→', '|', '!', "'", 'ᴇ'].map(c => [c, ins(c)])],
  ['Punctuation', ['"', ':', ';', '?', '@', '#', '&', '%', '_', '{', '}', '[', ']'].map(c => [c, ins(c)])],
];
const CUST_MENU = [['solve(', ins('solve(')], ['factor(', ins('factor(')], ['expand(', ins('expand(')], ['d(', ins('d(')], ['∫(', ins('∫(')], ['limit(', ins('limit(')], ['approx(', ins('approx(')]];

// ---------- evaluation (worker) ----------
let worker = null, reqId = 0, pending = null;
function newWorker() {
  try { worker = new Worker('worker.js'); worker.onmessage = onResult; worker.onerror = () => { if (pending) { const p = pending; pending = null; finish(p, { ok: false, msg: 'Internal error' }); } }; }
  catch (e) { worker = null; }
}
function casState(forceApprox) {
  const funcs = Object.assign({}, yFuncs(), S.funcs);
  return {
    vars: S.vars, funcs, mode: S.mode, forceApprox,
    ans: S.hist.slice().reverse().filter(h => h.outN).map(h => h.outN),
    entries: S.hist.slice().reverse().map(h => h.inText),
  };
}
function yFuncs() {
  const out = {};
  S.y.forEach((y, i) => { if (y.e.trim()) { try { out['y' + (i + 1)] = { params: ['x'], body: CAS.toN(CAS.parse(y.e), { deg: S.mode.angle === 'DEGREE' }) }; } catch (e) { } } });
  return out;
}
function submit(approx) {
  const input = ed.buf.trim();
  if (!input) { if (S.hist.length) { setEd(S.hist[S.hist.length - 1].inText); } else return true; }
  const text = ed.buf.trim();
  busy = true; renderStatus();
  const id = ++reqId, st = casState(approx);
  pending = { id, text, t0: Date.now() };
  pending.timer = setTimeout(() => { if (pending && pending.id === id) breakCalc('Break'); }, 25000);
  if (worker) worker.postMessage({ id, input: text, state: JSON.parse(JSON.stringify(st)) });
  else setTimeout(() => { let r; try { r = { id, ok: true, r: CAS.evaluate(text, st) }; } catch (e) { r = { id, ok: false, msg: e.message }; } onResult({ data: r }); }, 0);
  return true;
}
function breakCalc(msg) {
  if (!pending) return; const p = pending; pending = null; clearTimeout(p.timer);
  if (worker) { worker.terminate(); newWorker(); }
  busy = false; showError(msg);
}
function onResult(e) {
  const m = e.data; if (!pending || m.id !== pending.id) return;
  const p = pending; pending = null; clearTimeout(p.timer);
  finish(p, m);
}
function finish(p, m) {
  busy = false;
  if (!m.ok) { showError(m.msg); render(); return; }
  const r = m.r;
  if (r.store) { S.vars[r.store.name] = r.store.value; delete S.funcs[r.store.name]; }
  if (r.define) { S.funcs[r.define.name] = { params: r.define.params, body: r.define.body }; delete S.vars[r.define.name]; }
  if (r.delvar) r.delvar.forEach(n => { delete S.vars[n]; delete S.funcs[n]; });
  if (r.newprob) { S.vars = {}; S.funcs = {}; S.hist = []; }
  if (r.clrhome) S.hist = [];
  if (!r.clrhome && !r.newprob) {
    S.hist.push({ inText: p.text, inHtml: r.inputHtml, outHtml: r.outHtml, outText: r.outText, outN: r.outN });
    while (S.hist.length > MAXHIST) S.hist.shift();
  }
  save('vars', 'funcs', 'hist');
  setEd(r.clrhome || r.newprob ? '' : p.text, true);
  entryIdx = 0;
  render();
}

// ---------------- error & dialogs ----------------
function showError(msg) {
  const m = String(msg || 'Error').replace(/^Error:\s*/, '');
  overlay = {
    html: () => `<div class="dlg"><div class="dt">ERROR</div><div class="db"><p>${esc(m)}</p></div><div class="df"><span>Enter=OK</span><span>ESC=CANCEL</span></div></div>`,
    key: a => { if (a === '#ENTER' || a === '#ESC' || a === '#QUIT') { overlay = null; ed.sel = false; return true; } return true; },
  };
  render();
}
function confirmDlg(title, text, yes) {
  overlay = {
    html: () => `<div class="dlg"><div class="dt">${esc(title)}</div><div class="db"><p>${esc(text)}</p></div><div class="df"><span>Enter=YES</span><span>ESC=NO</span></div></div>`,
    key: a => { if (a === '#ENTER') { overlay = null; yes(); } else if (a === '#ESC' || a === '#QUIT') overlay = null; return true; },
  };
}
function openAbout() {
  overlay = {
    html: () => `<div class="dlg"><div class="dt">ABOUT</div><div class="db"><p><b>CAS 89</b> · graphing calculator with computer algebra.</p><p>Keys, menus and screens work like a TI-89. Maths engine: nerdamer (Apache 2.0).</p><p>Works offline. Part of Paolo's Arcade.</p></div><div class="df"><span>Enter=OK</span></div></div>`,
    key: a => { if (['#ENTER', '#ESC', '#QUIT'].includes(a)) overlay = null; return true; },
  };
}
function openMem() {
  const n = Object.keys(S.vars).length + Object.keys(S.funcs).length;
  overlay = {
    html: () => `<div class="dlg"><div class="dt">MEMORY</div><div class="db"><p>Variables: ${n}</p><p>History: ${S.hist.length} pairs</p><p>Y= functions: ${S.y.filter(y => y.e).length}</p><p>F1 = RESET all memory</p></div><div class="df"><span>F1=RESET</span><span>ESC=CANCEL</span></div></div>`,
    key: a => {
      if (a === '#F1') { confirmDlg('RESET', 'Reset ALL memory? Variables, history, Y= and settings are erased.', () => { Object.keys(localStorage).filter(k => k.startsWith(APP + ':')).forEach(k => localStorage.removeItem(k)); location.reload(); }); return true; }
      if (['#ENTER', '#ESC', '#QUIT'].includes(a)) overlay = null; return true;
    },
  };
}

// ---------- generic menu overlay ----------
const LETTERS = '123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function openMenu(items, f, title) {
  const stack = [{ items, sel: 0 }];
  overlay = {
    f, stack,
    html() {
      let out = '';
      stack.forEach((lv, d) => {
        const left = d === 0 ? (f ? `${((f - 1) / 6) * 100}%` : '2%') : `calc(${f ? ((f - 1) / 6) * 100 : 2}% + ${d * 34}%)`;
        const top = d === 0 ? (f ? '19px' : '6px') : `${(f ? 19 : 6) + (stack[d - 1].sel + (title && d === 1 ? 1 : 0)) * 17}px`;
        out += `<div class="menu" style="left:min(${left},48%);top:${top}">${d === 0 && title ? `<div class="mt">${esc(title)}</div>` : ''}${lv.items.map((it, i) => `<div class="mi${i === lv.sel ? ' hl' : ''}${it[1] ? '' : ' dis'}" data-d="${d}" data-i="${i}"><span>${LETTERS[i]}:</span><span>${esc(it[0])}</span>${Array.isArray(it[1]) ? '<span class="ar">▸</span>' : ''}</div>`).join('')}</div>`;
      });
      return out;
    },
    key(a) {
      const lv = stack[stack.length - 1];
      if (a === '#UP') { lv.sel = (lv.sel + lv.items.length - 1) % lv.items.length; return true; }
      if (a === '#DOWN') { lv.sel = (lv.sel + 1) % lv.items.length; return true; }
      if (a === '#ESC' || a === '#LEFT') { stack.pop(); if (!stack.length) overlay = null; return true; }
      if (a === '#QUIT' || a === '#HOME') { overlay = null; return a === '#HOME' ? false : true; }
      if (/^#F\d$/.test(a) && f) { const n = +a.slice(2); overlay = null; if (n !== f) SCREENS[screen].key(a); return true; }
      let pick = null;
      if (a === '#ENTER' || a === '#RIGHT') pick = lv.sel;
      else if (typeof a === 'string' && a.length === 1) { const i = LETTERS.indexOf(a.toUpperCase()); if (i >= 0 && i < lv.items.length) pick = i; }
      if (pick === null) return true;
      lv.sel = pick; const it = lv.items[pick];
      if (Array.isArray(it[1])) { stack.push({ items: it[1], sel: 0 }); return true; }
      if (a === '#RIGHT') return true;
      if (typeof it[1] === 'function') { overlay = null; it[1](); }
      return true;
    },
  };
}
$('#ov').addEventListener('pointerdown', e => {
  const mi = e.target.closest('.mi');
  if (mi && overlay && overlay.stack) {
    e.preventDefault(); tick();
    const d = +mi.dataset.d, i = +mi.dataset.i;
    overlay.stack.length = d + 1; overlay.stack[d].sel = i;
    dispatch('#ENTER'); return;
  }
  const fl = e.target.closest('[data-fi]');
  if (fl && overlay && overlay.pick) { e.preventDefault(); tick(); overlay.pick(+fl.dataset.fi); render(); }
});

// ---------- MODE dialog ----------
const MODE_FIELDS = [
  ['Graph', 'graph', ['FUNCTION']],
  ['Current Folder', null, ['main']],
  ['Display Digits', 'digits', ['FIX 0', 'FIX 1', 'FIX 2', 'FIX 3', 'FIX 4', 'FIX 5', 'FIX 6', 'FLOAT', 'FLOAT 1', 'FLOAT 2', 'FLOAT 3', 'FLOAT 4', 'FLOAT 5', 'FLOAT 6', 'FLOAT 7', 'FLOAT 8', 'FLOAT 9', 'FLOAT 10', 'FLOAT 11', 'FLOAT 12']],
  ['Angle', 'angle', ['RADIAN', 'DEGREE']],
  ['Exponential Format', null, ['NORMAL']],
  ['Complex Format', 'complex', ['REAL', 'RECTANGULAR']],
  ['Pretty Print', 'pretty', ['ON', 'OFF']],
  ['Exact/Approx', 'exact', ['AUTO', 'EXACT', 'APPROX']],
  ['Key Vibration', 'vib', ['ON', 'OFF']],
];
function openMode() {
  const tmp = Object.assign({}, S.mode); let sel = 0, sub = null;
  overlay = {
    pick(i) { sel = i; const f = MODE_FIELDS[i]; if (f[1]) sub = { sel: Math.max(0, f[2].indexOf(tmp[f[1]])) }; },
    html() {
      let h = `<div class="dlg"><div class="dt">MODE</div><div class="db">${MODE_FIELDS.map((f, i) => `<div class="fld${i === sel ? ' hl' : ''}" data-fi="${i}"><span>${esc(f[0])}</span><span class="v">${esc(f[1] ? tmp[f[1]] : f[2][0])} ▸</span></div>`).join('')}</div><div class="df"><span>Enter=SAVE</span><span>ESC=CANCEL</span></div></div>`;
      if (sub) { const opts = MODE_FIELDS[sel][2]; h += `<div class="menu" style="right:4%;top:10%">${opts.map((o, i) => `<div class="mi${i === sub.sel ? ' hl' : ''}" data-oi="${i}"><span>${LETTERS[i]}:</span><span>${esc(o)}</span></div>`).join('')}</div>`; }
      return h;
    },
    key(a) {
      const f = MODE_FIELDS[sel];
      if (sub) {
        const opts = f[2];
        if (a === '#UP') sub.sel = (sub.sel + opts.length - 1) % opts.length;
        else if (a === '#DOWN') sub.sel = (sub.sel + 1) % opts.length;
        else if (a === '#ESC' || a === '#LEFT') sub = null;
        else {
          let pick = a === '#ENTER' || a === '#RIGHT' ? sub.sel : (a.length === 1 ? LETTERS.indexOf(a.toUpperCase()) : -1);
          if (pick >= 0 && pick < opts.length) { tmp[f[1]] = opts[pick]; sub = null; }
        }
        return true;
      }
      if (a === '#UP') sel = (sel + MODE_FIELDS.length - 1) % MODE_FIELDS.length;
      else if (a === '#DOWN') sel = (sel + 1) % MODE_FIELDS.length;
      else if (a === '#RIGHT') { if (f[1]) sub = { sel: Math.max(0, f[2].indexOf(tmp[f[1]])) }; }
      else if (a === '#ENTER') { S.mode = tmp; save('mode'); overlay = null; }
      else if (a === '#ESC' || a === '#QUIT') overlay = null;
      return true;
    },
  };
}
$('#ov').addEventListener('click', e => { const o = e.target.closest('[data-oi]'); if (o && overlay) { tick(); const i = +o.dataset.oi; dispatch(LETTERS[i]); } });

// ---------- CATALOG ----------
const CATALOG = [
  ['abs(', 'abs(expr)'], ['and', 'expr and expr'], ['angle(', 'angle(z)'], ['ans(', 'ans(n)'], ['approx(', 'approx(expr)'], ['arcLen(', 'arcLen(expr,var,a,b)'],
  ['ceiling(', 'ceiling(x)'], ['cFactor(', 'cFactor(expr)'], ['ClrHome', 'ClrHome'], ['comDenom(', 'comDenom(expr)'], ['conj(', 'conj(z)'], ['cos(', 'cos(x)'], ['cos⁻¹(', 'cos⁻¹(x)'],
  ['cosh(', 'cosh(x)'], ['cosh⁻¹(', 'cosh⁻¹(x)'], ['crossP(', 'crossP(v1,v2)'], ['cSolve(', 'cSolve(eqn,var)'], ['cZeros(', 'cZeros(expr,var)'], ['d(', 'd(expr,var[,order])'],
  ['Define ', 'Define f(x)=expr'], ['DelVar ', 'DelVar var'], ['det(', 'det(matrix)'], ['dim(', 'dim(list)'], ['dotP(', 'dotP(v1,v2)'], ['entry(', 'entry(n)'], ['exact(', 'exact(expr)'],
  ['expand(', 'expand(expr)'], ['factor(', 'factor(expr)'], ['floor(', 'floor(x)'], ['fMax(', 'fMax(expr,var)'], ['fMin(', 'fMin(expr,var)'], ['fPart(', 'fPart(x)'],
  ['gcd(', 'gcd(a,b)'], ['getDenom(', 'getDenom(expr)'], ['getNum(', 'getNum(expr)'], ['imag(', 'imag(z)'], ['int(', 'int(x)'], ['iPart(', 'iPart(x)'], ['isPrime(', 'isPrime(n)'],
  ['lcm(', 'lcm(a,b)'], ['limit(', 'limit(expr,var,point[,dir])'], ['ln(', 'ln(x)'], ['log(', 'log(x)'], ['max(', 'max(a,b) or max(list)'], ['mean(', 'mean(list)'], ['median(', 'median(list)'],
  ['min(', 'min(a,b) or min(list)'], ['mod(', 'mod(a,b)'], ['nCr(', 'nCr(n,r)'], ['nDeriv(', 'nDeriv(expr,var[,h])'], ['NewProb()', 'NewProb'], ['nInt(', 'nInt(expr,var,a,b)'],
  ['not ', 'not expr'], ['nPr(', 'nPr(n,r)'], ['nSolve(', 'nSolve(eqn,var)'], ['or', 'expr or expr'], ['product(', 'product(list)'], ['propFrac(', 'propFrac(expr[,var])'], ['real(', 'real(z)'],
  ['round(', 'round(x[,digits])'], ['seq(', 'seq(expr,var,low,high[,step])'], ['sign(', 'sign(x)'], ['simplify(', 'simplify(expr)'], ['sin(', 'sin(x)'], ['sin⁻¹(', 'sin⁻¹(x)'],
  ['sinh(', 'sinh(x)'], ['sinh⁻¹(', 'sinh⁻¹(x)'], ['solve(', 'solve(eqn,var)'], ['sum(', 'sum(list)'], ['tan(', 'tan(x)'], ['tan⁻¹(', 'tan⁻¹(x)'], ['tanh(', 'tanh(x)'],
  ['taylor(', 'taylor(expr,var,order[,point])'], ['tExpand(', 'tExpand(expr)'], ['when(', 'when(cond,true[,false])'], ['zeros(', 'zeros(expr,var)'],
];
function openCatalog() {
  let sel = 0;
  overlay = {
    catalog: true,
    pick(i) { sel = i; },
    html() {
      const rows = CATALOG.map((c, i) => `<div class="li${i === sel ? ' hl' : ''}" data-fi="${i}">${i === sel ? '▸' : '&nbsp;'}${esc(c[0])}</div>`).join('');
      return `<div class="dlg" style="top:0;bottom:0;transform:none;left:0;right:0;border:0;box-shadow:none"><div class="dt">CATALOG</div><div class="db cat" style="padding:0">${rows}</div><div class="df" style="justify-content:flex-start;padding-left:4px">${esc(CATALOG[sel][1])}</div></div>`;
    },
    key(a) {
      if (a === '#UP') sel = (sel + CATALOG.length - 1) % CATALOG.length;
      else if (a === '#DOWN') sel = (sel + 1) % CATALOG.length;
      else if (a === '#PGUP') sel = Math.max(0, sel - 6);
      else if (a === '#PGDN') sel = Math.min(CATALOG.length - 1, sel + 6);
      else if (a === '#ENTER') { overlay = null; SCREENS[screen].key(CATALOG[sel][0]) === false && globalKey(CATALOG[sel][0]); }
      else if (a === '#ESC' || a === '#QUIT') overlay = null;
      else if (typeof a === 'string' && a.length === 1 && /[a-z]/i.test(a)) {
        // letter keys jump straight to that letter, no alpha needed
        const i = CATALOG.findIndex(c => c[0].toLowerCase().startsWith(a.toLowerCase()));
        if (i >= 0) sel = i;
      }
      return true;
    },
  };
}

// ---------- VAR-LINK ----------
function openVarLink() {
  const names = [...Object.keys(S.vars).map(n => [n, 'EXPR']), ...Object.keys(S.funcs).map(n => [n, 'FUNC']), ...S.y.map((y, i) => y.e ? ['y' + (i + 1), 'FUNC'] : null).filter(Boolean)].sort();
  let sel = 0;
  overlay = {
    pick(i) { sel = i; },
    html() {
      const rows = names.length ? names.map((n, i) => `<div class="li${i === sel ? ' hl' : ''}" data-fi="${i}"><span class="val">${esc(n[0])}</span><span>${n[1]}</span></div>`).join('') : '<p style="padding:4px">No variables yet. Store one with STO▸, e.g. 5→a</p>';
      return `<div class="dlg" style="top:0;bottom:0;transform:none;left:0;right:0;border:0;box-shadow:none"><div class="dt">VAR-LINK [All]</div><div class="db" style="padding:0">${rows}</div><div class="df"><span>Enter=PASTE</span><span>⌫=DELETE</span><span>ESC</span></div></div>`;
    },
    key(a) {
      if (a === '#UP') sel = Math.max(0, sel - 1);
      else if (a === '#DOWN') sel = Math.min(names.length - 1, sel + 1);
      else if (a === '#ENTER' && names[sel]) { overlay = null; const n = names[sel][0]; SCREENS[screen].key(n + (names[sel][1] === 'FUNC' ? '(' : '')); }
      else if ((a === '#BS' || a === '#DEL') && names[sel]) { const n = names[sel][0]; if (/^y\d$/.test(n) && !S.funcs[n]) S.y[+n.slice(1) - 1].e = ''; delete S.vars[n]; delete S.funcs[n]; save('vars', 'funcs', 'y'); names.splice(sel, 1); sel = Math.max(0, Math.min(sel, names.length - 1)); }
      else if (a === '#ESC' || a === '#QUIT') overlay = null;
      return true;
    },
  };
}

// ---------- APPS ----------
function openApps() {
  openMenu([['FlashApps…'], ['Y= Editor', () => go('yeq')], ['Window Editor', () => go('window')], ['Graph', () => go('graph')], ['Table', () => go('table')],
    ['Data/Matrix Editor'], ['Program Editor'], ['Text Editor'], ['Numeric Solver'], ['Home', () => go('home')]], null, 'APPLICATIONS');
}

// ---------------- PRGM IO ----------------
SCREENS.prgmio = {
  key(a) { if (a === '#F5' || a === '#ESC' || a === '#ENTER') { go('home'); return true; } return false; },
  render() { renderToolbar(HOME_TB, -1); $('#main').innerHTML = '<div class="prog"></div>'; renderEntry(false); },
};

// ---------------- Y= EDITOR ----------------
const yState = { sel: 0, editing: false };
const YEQ_TB = [['Tools', 0], ['Zoom', 1], ['Edit', 1], ['✓', 1], ['Style', 0], ['Axes', 0]];
SCREENS.yeq = {
  enter() { yState.editing = false; },
  key(a) {
    if (yState.editing) {
      if (a === '#ENTER') { S.y[yState.sel].e = ed.buf.trim(); if (S.y[yState.sel].e) S.y[yState.sel].on = true; save('y'); yState.editing = false; return true; }
      if (a === '#ESC') { yState.editing = false; return true; }
      if (a === '#UP' || a === '#DOWN') { S.y[yState.sel].e = ed.buf.trim(); save('y'); yState.editing = false; return this.key(a); }
      if (a === '#CLEAR') { setEd(''); return true; }
      if (a.startsWith('#') && editKey(a)) return true;
      if (!a.startsWith('#')) { insert(a.replace(/^§/, '')); return true; }
      return false;
    }
    switch (a) {
      case '#UP': yState.sel = (yState.sel + 7) % 8; return true;
      case '#DOWN': yState.sel = (yState.sel + 1) % 8; return true;
      case '#ENTER': case '#F3': yState.editing = true; setEd(S.y[yState.sel].e); return true;
      case '#F4': S.y[yState.sel].on = !S.y[yState.sel].on; save('y'); return true;
      case '#CLEAR': case '#BS': case '#DEL': S.y[yState.sel].e = ''; save('y'); return true;
      case '#F2': openMenu(ZOOM_MENU, 2); return true;
      case '#ESC': return true;
    }
    if (!a.startsWith('#')) { yState.editing = true; setEd(''); insert(a.replace(/^§/, '')); return true; }
    return false;
  },
  render() {
    renderToolbar(YEQ_TB, overlay && overlay.f ? overlay.f - 1 : -1);
    const pretty = S.mode.pretty === 'ON';
    $('#main').innerHTML = `<div class="list m">${S.y.map((y, i) => `<div class="li${i === yState.sel && !yState.editing ? ' hl' : ''}"><span class="ck">${y.on && y.e ? '✓' : ''}</span><span class="lab">y${i + 1}=</span><span class="val">${y.e ? (pretty ? CAS.prettyInput(y.e) : esc(y.e)) : ''}</span></div>`).join('')}</div>`;
    const hl = $('#main .hl'); hl && hl.scrollIntoView({ block: 'nearest' });
    if (yState.editing) renderEntry(true); else { $('#entry').classList.remove('hide'); $('#entry').innerHTML = `<span class="txt">y${yState.sel + 1}(x)=${esc(S.y[yState.sel].e)}</span>`; }
  },
};

// ---------------- WINDOW EDITOR ----------------
const W_FIELDS = ['xmin', 'xmax', 'xscl', 'ymin', 'ymax', 'yscl', 'xres'];
const wState = { sel: 0, editing: false };
const fmtW = v => CAS.fmtNumber(v, 'FLOAT 6').replace(/\.$/, '.');
function windowKey(a, fields, obj, saveKey, st, after) {
  if (st.editing) {
    if (a === '#ENTER' || a === '#UP' || a === '#DOWN') {
      if (ed.buf.trim()) {
        const v = numEval(ed.buf);
        if (v === null) { showError('Data type'); return true; }
        obj[fields[st.sel]] = v; save(saveKey); after && after(fields[st.sel]);
      }
      st.editing = false;
      if (a === '#ENTER') st.sel = Math.min(fields.length - 1, st.sel + 1);
      if (a === '#UP') st.sel = Math.max(0, st.sel - 1);
      if (a === '#DOWN') st.sel = Math.min(fields.length - 1, st.sel + 1);
      return true;
    }
    if (a === '#ESC') { st.editing = false; return true; }
    if (a === '#CLEAR') { setEd(''); return true; }
    return editKey(a.replace(/^§/, ''));
  }
  if (a === '#UP') { st.sel = Math.max(0, st.sel - 1); return true; }
  if (a === '#DOWN') { st.sel = Math.min(fields.length - 1, st.sel + 1); return true; }
  if (a === '#ENTER' || a === '#RIGHT') { st.editing = true; setEd(String(obj[fields[st.sel]])); return true; }
  if (a === '#CLEAR') { st.editing = true; setEd(''); return true; }
  if (!a.startsWith('#') || a === '#ANS') { st.editing = true; setEd(''); editKey(a.replace(/^§/, '')); return true; }
  return false;
}
function numEval(s) {
  try { const r = CAS.evaluate(s, Object.assign(casState(true), { forceApprox: true })); const v = parseFloat(String(r.outText).replace('ᴇ', 'e').replace('−', '-')); return isFinite(v) ? v : null; }
  catch (e) { return null; }
}
const WIN_TB = [['Tools', 0], ['Zoom', 1], ['', 0], ['', 0], ['', 0], ['', 0]];
SCREENS.window = {
  enter() { wState.editing = false; },
  key(a) { if (a === '#F2') { openMenu(ZOOM_MENU, 2); return true; } return windowKey(a, W_FIELDS, S.win, 'win', wState, f => { if (f === 'xres') S.win.xres = Math.max(1, Math.min(10, Math.round(S.win.xres))); }); },
  render() {
    renderToolbar(WIN_TB, overlay && overlay.f ? overlay.f - 1 : -1);
    $('#main').innerHTML = `<div class="list">${W_FIELDS.map((f, i) => {
      const editing = wState.editing && i === wState.sel;
      const val = editing ? `${esc(ed.buf.slice(0, ed.cur))}<span class="cur"></span>${esc(ed.buf.slice(ed.cur))}` : `<span class="${i === wState.sel ? 'hl' : ''}">${esc(fmtW(S.win[f]))}</span>`;
      return `<div class="li"><span class="lab">&nbsp;${f}=</span><span class="val">${val}</span></div>`;
    }).join('')}</div>`;
    renderEntry(false);
  },
};

// ---------------- GRAPH ----------------
const gState = { mode: 'free', fx: 0, fy: 0, ti: 0, fn: 0, prompt: null, info: '' };
const GRAPH_TB = [['Tools', 0], ['Zoom', 1], ['Trace', 1], ['ReGraph', 1], ['Math', 1], ['Draw', 0], ['Pen', 0]];
const ZOOM_MENU = [
  ['ZoomBox'], ['ZoomIn', () => zoom(0.25)], ['ZoomOut', () => zoom(4)], ['ZoomStd', () => setWin(-10, 10, 1, -10, 10, 1)], ['ZoomTrig', () => setWin(-152 * Math.PI / 48, 152 * Math.PI / 48, Math.PI / 2, -4, 4, 0.5)],
  ['ZoomDec', () => { const w = winW(); setWin(-7.9, 7.9, 1, -3.8, 3.8, 1); }], ['ZoomSqr', zoomSqr], ['ZoomInt', () => { const cx = (S.win.xmin + S.win.xmax) / 2, cy = (S.win.ymin + S.win.ymax) / 2, w = winW(); setWin(Math.round(cx) - w.W / 2, Math.round(cx) + w.W / 2, 10, Math.round(cy) - w.H / 2, Math.round(cy) + w.H / 2, 10); }],
  ['ZoomData'], ['ZoomFit', zoomFit], ['Memory', [['ZoomPrev', () => { if (gState.prev) { S.win = gState.prev; save('win'); } }], ['ZoomSto', () => { gState.sto = Object.assign({}, S.win); toast('Zoom stored'); }], ['ZoomRcl', () => { if (gState.sto) { S.win = Object.assign({}, gState.sto); save('win'); } }]]],
  ['SetFactors…'],
];
const MATH_G = [['Value', () => mathPrompt('value')], ['Zero', () => mathPrompt('zero')], ['Minimum', () => mathPrompt('min')], ['Maximum', () => mathPrompt('max')], ['Intersection', () => mathPrompt('isect')],
  ['Derivatives', [['dy/dx', () => mathPrompt('dydx')]]], ['∫f(x)dx', () => mathPrompt('int')], ['Inflection'], ['Distance'], ['Tangent'], ['Arc'], ['Shade']];
function setWin(a, b, c, d, e, f) { gState.prev = Object.assign({}, S.win); Object.assign(S.win, { xmin: a, xmax: b, xscl: c, ymin: d, ymax: e, yscl: f }); save('win'); go('graph'); gState.mode = 'free'; centerCursor(); }
function zoom(k) {
  const cx = gState.mode === 'trace' ? traceX() : pxToX(gState.fx), cy = gState.mode === 'trace' ? traceY() : pxToY(gState.fy);
  const hw = (S.win.xmax - S.win.xmin) * Math.sqrt(k) / 2, hh = (S.win.ymax - S.win.ymin) * Math.sqrt(k) / 2;
  setWin(cx - hw, cx + hw, S.win.xscl, cy - hh, cy + hh, S.win.yscl);
}
function winW() { const c = $('#graph'); const r = c ? c.getBoundingClientRect() : { width: 320, height: 160 }; return { W: r.width / 10, H: r.height / 10, w: r.width, h: r.height }; }
function zoomSqr() {
  const { w, h } = winW(); const sx = (S.win.xmax - S.win.xmin) / w, sy = (S.win.ymax - S.win.ymin) / h;
  if (sx > sy) { const cy = (S.win.ymin + S.win.ymax) / 2, hh = sx * h / 2; setWin(S.win.xmin, S.win.xmax, S.win.xscl, cy - hh, cy + hh, S.win.yscl); }
  else { const cx = (S.win.xmin + S.win.xmax) / 2, hw = sy * w / 2; setWin(cx - hw, cx + hw, S.win.xscl, S.win.ymin, S.win.ymax, S.win.yscl); }
}
function zoomFit() {
  const fs = activeFns(); if (!fs.length) return;
  let lo = Infinity, hi = -Infinity;
  for (const { f } of fs) for (let k = 0; k <= 300; k++) { const y = f(S.win.xmin + (S.win.xmax - S.win.xmin) * k / 300); if (isFinite(y) && Math.abs(y) < 1e12) { lo = Math.min(lo, y); hi = Math.max(hi, y); } }
  if (!isFinite(lo)) return; if (hi - lo < 1e-9) { lo -= 1; hi += 1; }
  setWin(S.win.xmin, S.win.xmax, S.win.xscl, lo, hi, S.win.yscl);
}
let fnCache = { key: '', fns: [] };
function activeFns() {
  const key = JSON.stringify([S.y, S.vars, S.funcs, S.mode.angle]);
  if (fnCache.key === key) return fnCache.fns;
  const st = casState(false); CAS.applyState(st);
  const fns = [];
  S.y.forEach((y, i) => { if (y.on && y.e.trim()) { try { fns.push({ i, f: CAS.graphFn(y.e, st) }); } catch (e) { fns.push({ i, f: () => NaN, bad: true }); } } });
  fnCache = { key, fns };
  return fns;
}
const xToPx = x => (x - S.win.xmin) / (S.win.xmax - S.win.xmin) * gState.w;
const yToPx = y => (S.win.ymax - y) / (S.win.ymax - S.win.ymin) * gState.h;
const pxToX = p => S.win.xmin + p / gState.w * (S.win.xmax - S.win.xmin);
const pxToY = p => S.win.ymax - p / gState.h * (S.win.ymax - S.win.ymin);
function centerCursor() { gState.fx = Math.round((gState.w || 300) / 2); gState.fy = Math.round((gState.h || 150) / 2); }
// trace moves in steps of one "pixel" of a 158-wide TI screen, so x values stay tidy
const traceStep = () => (S.win.xmax - S.win.xmin) / 158;
function traceX() { return S.win.xmin + gState.ti * traceStep(); }
function traceY() { const fs = activeFns(); const f = fs[gState.fn]; return f ? f.f(traceX()) : NaN; }
function fmtG(v) { return isFinite(v) ? CAS.fmtNumber(Math.abs(v) < 1e-12 ? 0 : v, 'FLOAT 6') : 'undef'; }
function mathPrompt(kind) {
  const fs = activeFns(); if (!fs.length) return showError('No functions selected');
  if (gState.mode !== 'trace') { gState.mode = 'trace'; gState.ti = Math.round(79); gState.fn = 0; }
  gState.prompt = { kind, step: 0, picks: [] };
  if (kind === 'value') { gState.prompt.step = 'value'; setEd(''); }
  gState.info = '';
}
const PROMPTS = { zero: ['Lower Bound?', 'Upper Bound?'], min: ['Lower Bound?', 'Upper Bound?'], max: ['Lower Bound?', 'Upper Bound?'], int: ['Lower Limit?', 'Upper Limit?'], isect: ['1st Curve?', '2nd Curve?', 'Lower Bound?', 'Upper Bound?'], dydx: ['dy/dx at?'] };
function runMath() {
  const p = gState.prompt, fs = activeFns(), F = fs[gState.fn].f;
  const [a, b] = p.kind === 'isect' ? [Math.min(p.picks[2], p.picks[3]), Math.max(p.picks[2], p.picks[3])] : [Math.min(p.picks[0], p.picks[1]), Math.max(p.picks[0], p.picks[1])];
  let x = null, y, label = '';
  const golden = (g, lo, hi) => { const r = (Math.sqrt(5) - 1) / 2; let c = hi - r * (hi - lo), d = lo + r * (hi - lo); for (let k = 0; k < 120; k++) { if (g(c) < g(d)) hi = d; else lo = c; c = hi - r * (hi - lo); d = lo + r * (hi - lo); } return (lo + hi) / 2; };
  const bisect = (g, lo, hi) => {
    const n = 400; let px = lo, py = g(lo);
    for (let k = 1; k <= n; k++) { const xx = lo + (hi - lo) * k / n, yy = g(xx); if (isFinite(py) && isFinite(yy) && (py === 0 || py * yy < 0)) { let A = px, B = xx; if (py === 0) return px; for (let j = 0; j < 200; j++) { const m = (A + B) / 2; if (g(A) * g(m) <= 0) B = m; else A = m; } return (A + B) / 2; } px = xx; py = yy; }
    return null;
  };
  if (p.kind === 'zero') { x = bisect(F, a, b); label = 'Zero'; }
  if (p.kind === 'min') { x = golden(F, a, b); label = 'Minimum'; }
  if (p.kind === 'max') { x = golden(t => -F(t), a, b); label = 'Maximum'; }
  if (p.kind === 'isect') { const F1 = fs[p.f1].f, F2 = fs[p.f2].f; x = bisect(t => F1(t) - F2(t), a, b); label = 'Intersection'; }
  if (p.kind === 'int') {
    let s = 0; const n = 2000, h = (b - a) / n; for (let k = 0; k <= n; k++) { const v = F(a + k * h); s += (k === 0 || k === n ? 1 : k % 2 ? 4 : 2) * v; }
    const val = s * h / 3 * (p.picks[1] < p.picks[0] ? -1 : 1);
    gState.shade = { a, b, fn: gState.fn };
    gState.prompt = null; gState.info = `∫f(x)dx=${fmtG(val)}`; return;
  }
  if (x === null || !isFinite(x)) { gState.prompt = null; showError('No sign change'); return; }
  gState.ti = (x - S.win.xmin) / traceStep();
  gState.exactX = x;
  gState.prompt = null; gState.info = label;
}
SCREENS.graph = {
  enter() { gState.mode = 'free'; gState.prompt = null; gState.info = ''; gState.shade = null; gState.exactX = null; centerCursor(); },
  key(a) {
    const fs = activeFns(), p = gState.prompt;
    if (p && p.step === 'value') {
      if (a === '#ENTER') { const v = numEval(ed.buf || '0'); if (v === null) { showError('Data type'); return true; } gState.ti = (v - S.win.xmin) / traceStep(); gState.exactX = v; gState.prompt = null; gState.info = ''; return true; }
      if (a === '#ESC') { gState.prompt = null; return true; }
      return editKey(a.replace(/^§/, ''));
    }
    switch (a) {
      case '#F2': openMenu(ZOOM_MENU, 2); return true;
      case '#F3': if (!fs.length) return true; gState.mode = 'trace'; gState.ti = Math.round((xToPx(0) >= 0 && xToPx(0) <= gState.w ? (0 - S.win.xmin) : (S.win.xmax - S.win.xmin) / 2) / traceStep()); gState.fn = Math.min(gState.fn, fs.length - 1); gState.info = ''; gState.exactX = null; return true;
      case '#F4': fnCache.key = ''; gState.shade = null; return true;
      case '#F5': openMenu(MATH_G, 5); return true;
      case '#ESC': if (p) { gState.prompt = null; return true; } gState.mode = 'free'; gState.info = ''; gState.shade = null; return true;
      case '#LEFT': case '#RIGHT': {
        const d = a === '#LEFT' ? -1 : 1; gState.info = ''; gState.exactX = null;
        if (gState.mode === 'trace') {
          gState.ti = Math.round(gState.ti) + d;
          // scroll the window when the trace cursor runs off the edge
          if (gState.ti < 0 || gState.ti > 158) { const sh = d * (S.win.xmax - S.win.xmin) / 4; S.win.xmin += sh; S.win.xmax += sh; save('win'); gState.ti -= d * 158 / 4; }
        } else gState.fx = Math.max(0, Math.min(gState.w - 1, gState.fx + d * 2));
        return true;
      }
      case '#UP': case '#DOWN': {
        const d = a === '#UP' ? -1 : 1;
        if (gState.mode === 'trace') { if (fs.length) gState.fn = (gState.fn + (d < 0 ? 1 : fs.length - 1)) % fs.length; }
        else gState.fy = Math.max(0, Math.min(gState.h - 1, gState.fy + d * 2));
        return true;
      }
      case '#ENTER':
        if (p) {
          if (p.kind === 'isect' && p.step < 2) { if (p.step === 0) p.f1 = gState.fn; else p.f2 = gState.fn; p.step++; if (p.step === 2) p.picks = [0, 0]; return true; }
          if (p.kind === 'dydx') { const x = traceX(), F = fs[gState.fn].f, h = 1e-5 * Math.max(1, Math.abs(x)); gState.prompt = null; gState.info = `dy/dx=${fmtG((F(x + h) - F(x - h)) / (2 * h))}`; return true; }
          const idx = p.kind === 'isect' ? p.step : p.step;
          p.picks[idx] = traceX(); p.step++;
          const need = p.kind === 'isect' ? 4 : 2;
          if (p.step >= need) runMath();
          return true;
        }
        if (gState.mode === 'trace') { gState.info = ''; return true; }
        return true;
    }
    if (typeof a === 'string' && /^[0-9.\-]$/.test(a) && gState.mode === 'trace' && !p) { mathPrompt('value'); setEd(''); insert(a); return true; }
    return false;
  },
  render() {
    renderToolbar(GRAPH_TB, overlay && overlay.f ? overlay.f - 1 : -1);
    let c = $('#graph');
    if (!c) { $('#main').innerHTML = '<canvas id="graph"></canvas><div class="gnum" id="gnum"></div>'; c = $('#graph'); }
    const r = c.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    const w = Math.max(10, Math.round(r.width)), h = Math.max(10, Math.round(r.height));
    if (!gState.w) { gState.w = w; gState.h = h; centerCursor(); }
    gState.w = w; gState.h = h;
    c.width = w * dpr; c.height = h * dpr;
    const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawGraph(g, w, h);
    // status / info line
    const fs = activeFns(); let info = '';
    const p = gState.prompt;
    if (gState.mode === 'trace' && fs.length) {
      const x = gState.exactX != null ? gState.exactX : traceX(), y = fs[gState.fn].f(x);
      $('#gnum').textContent = fs[gState.fn].i + 1;
      info = `xc:${fmtG(x)}  yc:${fmtG(y)}`;
    } else { $('#gnum').textContent = ''; info = `xc:${fmtG(pxToX(gState.fx))}  yc:${fmtG(pxToY(gState.fy))}`; }
    if (p && p.step === 'value') { renderEntry(true); $('#entry').innerHTML = 'xc:' + $('#entry').innerHTML; }
    else { $('#entry').classList.remove('hide'); $('#entry').innerHTML = `<span class="txt">${esc(p ? (PROMPTS[p.kind][p.step] || '') : gState.info ? gState.info : (gState.mode === 'trace' && fs.length ? `y${fs[gState.fn].i + 1}(x)=${S.y[fs[gState.fn].i].e}` : ''))}</span>`; }
    statusMsg = info;
  },
};
function drawGraph(g, w, h) {
  const ink = '#1d2418';
  g.clearRect(0, 0, w, h);
  g.strokeStyle = ink; g.fillStyle = ink; g.lineWidth = 1;
  const X0 = xToPx(0), Y0 = yToPx(0);
  // axes + ticks
  g.beginPath();
  if (Y0 >= 0 && Y0 <= h) { g.moveTo(0, Math.round(Y0) + .5); g.lineTo(w, Math.round(Y0) + .5); }
  if (X0 >= 0 && X0 <= w) { g.moveTo(Math.round(X0) + .5, 0); g.lineTo(Math.round(X0) + .5, h); }
  const tx = S.win.xscl > 0 && (S.win.xmax - S.win.xmin) / S.win.xscl < 200, ty = S.win.yscl > 0 && (S.win.ymax - S.win.ymin) / S.win.yscl < 200;
  if (tx && Y0 >= 0 && Y0 <= h) for (let k = Math.ceil(S.win.xmin / S.win.xscl); k * S.win.xscl <= S.win.xmax; k++) { const p = Math.round(xToPx(k * S.win.xscl)) + .5; g.moveTo(p, Y0 - 2); g.lineTo(p, Y0 + 3); }
  if (ty && X0 >= 0 && X0 <= w) for (let k = Math.ceil(S.win.ymin / S.win.yscl); k * S.win.yscl <= S.win.ymax; k++) { const p = Math.round(yToPx(k * S.win.yscl)) + .5; g.moveTo(X0 - 2, p); g.lineTo(X0 + 3, p); }
  g.stroke();
  const fs = activeFns();
  // shaded integral
  if (gState.shade && fs[gState.shade.fn]) {
    const F = fs[gState.shade.fn].f; g.save(); g.globalAlpha = .28; g.beginPath();
    const a = xToPx(gState.shade.a), b = xToPx(gState.shade.b), y0 = Math.max(0, Math.min(h, Y0));
    g.moveTo(a, y0); for (let p = a; p <= b; p += 1) { const y = yToPx(F(pxToX(p))); g.lineTo(p, isFinite(y) ? Math.max(-5, Math.min(h + 5, y)) : y0); } g.lineTo(b, y0); g.closePath(); g.fill(); g.restore();
  }
  g.lineWidth = 1.6; g.lineJoin = 'round';
  const step = Math.max(1, S.win.xres) / 2;
  for (const { f } of fs) {
    g.beginPath(); let pen = false, py = null;
    for (let p = 0; p <= w; p += step) {
      const y = f(pxToX(p)), q = yToPx(y);
      if (!isFinite(q) || Math.abs(q) > 1e5) { pen = false; py = null; continue; }
      if (pen && py !== null && Math.abs(q - py) > h * 1.5 && ((q < 0 && py > h) || (q > h && py < 0))) pen = false; // asymptote
      if (pen) g.lineTo(p, q); else g.moveTo(p, q);
      pen = true; py = q;
    }
    g.stroke();
  }
  // cursor
  g.lineWidth = 1;
  if (gState.mode === 'trace' && fs.length) {
    const x = gState.exactX != null ? gState.exactX : traceX(), y = fs[gState.fn].f(x), px = xToPx(x), py = yToPx(y);
    if (isFinite(py)) { g.strokeRect(Math.round(px) - 3.5, Math.round(py) - 3.5, 7, 7); g.beginPath(); g.moveTo(px - 6, py); g.lineTo(px + 6, py); g.moveTo(px, py - 6); g.lineTo(px, py + 6); g.stroke(); }
  } else {
    const px = gState.fx + .5, py = gState.fy + .5;
    g.beginPath(); g.moveTo(px - 5, py); g.lineTo(px - 1, py); g.moveTo(px + 1, py); g.lineTo(px + 5, py); g.moveTo(px, py - 5); g.lineTo(px, py - 1); g.moveTo(px, py + 1); g.lineTo(px, py + 5); g.stroke();
  }
}
// tap the graph to move the free cursor there (or snap the trace cursor)
$('#main').addEventListener('pointerdown', e => {
  if (screen !== 'graph' || overlay || e.target.id !== 'graph') return;
  const r = e.target.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  if (gState.mode === 'trace') { gState.ti = Math.round((pxToX(x) - S.win.xmin) / traceStep()); gState.exactX = null; gState.info = ''; }
  else { gState.fx = Math.round(x); gState.fy = Math.round(y); }
  render();
});

// ---------------- TABLE ----------------
const tState = { top: 0, row: 0, col: 1 };
const TABLE_TB = [['Tools', 0], ['Setup', 1], ['', 0], ['', 0], ['', 0], ['', 0]];
function openTblSet() {
  const F = ['start', 'step']; const st = { sel: 0, editing: false };
  overlay = {
    pick(i) { st.sel = i; },
    html() {
      return `<div class="dlg"><div class="dt">TABLE SETUP</div><div class="db">${F.map((f, i) => {
        const v = st.editing && i === st.sel ? `${esc(ed.buf.slice(0, ed.cur))}<span class="cur"></span>${esc(ed.buf.slice(ed.cur))}` : esc(fmtW(S.tbl[f]));
        return `<div class="fld${i === st.sel ? ' hl' : ''}" data-fi="${i}"><span>${f === 'start' ? 'tblStart' : 'Δtbl'}</span><span class="v">${v}</span></div>`;
      }).join('')}</div><div class="df"><span>Enter=SAVE</span><span>ESC=CANCEL</span></div></div>`;
    },
    key(a) {
      if (!st.editing && a === '#ENTER' && st.sel === F.length - 1) { overlay = null; tState.top = 0; go('table'); return true; }
      if (!st.editing && (a === '#ESC' || a === '#QUIT')) { overlay = null; return true; }
      const savedScreen = screen;
      windowKey(a, F, S.tbl, 'tbl', st, () => { if (!S.tbl.step) S.tbl.step = 1; });
      return true;
    },
  };
}
SCREENS.table = {
  enter() { tState.top = 0; tState.row = 0; tState.col = 1; },
  key(a) {
    const cols = activeFns().length;
    switch (a) {
      case '#F2': openTblSet(); return true;
      case '#UP': if (tState.row > 0) tState.row--; else tState.top--; return true;
      case '#DOWN': if (tState.row < 5) tState.row++; else tState.top++; return true;
      case '#LEFT': tState.col = Math.max(0, tState.col - 1); return true;
      case '#RIGHT': tState.col = Math.min(cols, tState.col + 1); return true;
      case '#PGUP': tState.top -= 6; return true;
      case '#PGDN': tState.top += 6; return true;
      case '#ESC': return true;
    }
    return false;
  },
  render() {
    renderToolbar(TABLE_TB, overlay && overlay.f ? overlay.f - 1 : -1);
    const fs = activeFns().slice(0, 4);
    tState.col = Math.min(tState.col, fs.length);
    let html = '<table class="tb"><tr><th>x</th>' + fs.map(f => `<th>y${f.i + 1}</th>`).join('') + '</tr>';
    let sel = '';
    for (let r = 0; r < 6; r++) {
      const x = S.tbl.start + (tState.top + r) * S.tbl.step;
      const xr = +x.toPrecision(12);
      html += `<tr><td class="${r === tState.row && tState.col === 0 ? 'hl' : ''}">${esc(fmtT(xr))}</td>`;
      fs.forEach((f, c) => { const y = f.f(xr); const on = r === tState.row && tState.col === c + 1; if (on) sel = `y${f.i + 1}(${fmtG(xr).replace(/\.$/, '')})=${fmtG(y)}`; html += `<td class="${on ? 'hl' : ''}">${esc(fmtT(y))}</td>`; });
      if (r === tState.row && tState.col === 0) sel = `x=${fmtG(xr)}`;
      html += '</tr>';
    }
    html += '</table>';
    if (!fs.length) html += '<p style="padding:4px;margin:0;font-size:12px">No functions selected. ◆ F1 opens Y= to enter some.</p>';
    $('#main').innerHTML = html;
    $('#entry').classList.remove('hide'); $('#entry').innerHTML = `<span class="txt">${esc(sel)}</span>`;
  },
};
function fmtT(v) { if (!isFinite(v)) return 'undef'; const s = CAS.fmtNumber(Math.abs(v) < 1e-12 ? 0 : v, 'FLOAT 6'); return s.length > 8 ? CAS.fmtNumber(v, 'FLOAT 4') : s; }

// ---------------- ON / OFF ----------------
let offState = false;
function turnOff() { offState = true; $('#lcd').classList.add('off'); }

// ---------------- render ----------------
function render() {
  if (offState) return;
  statusMsg = '';
  SCREENS[screen].render();
  $('#ov').innerHTML = overlay ? overlay.html() : '';
  const hl = $('#ov .hl'); if (hl) hl.scrollIntoView({ block: 'nearest' });
  renderStatus();
}

// ON key: break a running calculation, wake up from OFF, otherwise nothing
function onKey() {
  if (offState) { offState = false; $('#lcd').classList.remove('off'); render(); return true; }
  if (busy) { breakCalc('Break'); render(); return true; }
  return false;
}

// ---------------- feedback ----------------
function tick() { if (S.mode.vib !== 'OFF') try { navigator.vibrate?.(8); } catch (e) { } }
let toastT = null;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1600); }

// ---------------- physical keyboard ----------------
const KB = {
  Enter: 'enter', Backspace: 'bs', Delete: 'bs', Escape: 'esc', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  '+': 'add', '-': 'sub', '*': 'mul', '/': 'div', '^': 'pow', '(': 'lp', ')': 'rp', ',': 'comma', '=': 'eq', '|': 'with', '.': 'dot',
  F1: 'F1', F2: 'F2', F3: 'F3', F4: 'F4', F5: 'F5', Home: 'home',
};
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  let id = KB[e.key];
  if (!id && /^[0-9]$/.test(e.key)) id = e.key;
  if (id) { e.preventDefault(); if (e.key === 'Enter' && e.shiftKey) { mod = 'dia'; } press(id); return; }
  if ([...e.key].length === 1 && e.key >= ' ') { e.preventDefault(); dispatch(e.key); renderStatus(); }
});

// ---------------- share ----------------
const APP_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
async function share() {
  const text = `CAS 89: a TI-89 style graphing calculator with algebra, right in the browser. ${APP_URL}`;
  let file = null;
  if (screen === 'graph') {
    try {
      const src = $('#graph'), c = document.createElement('canvas'); c.width = 1080; c.height = Math.round(1080 * src.height / src.width) + 140;
      const g = c.getContext('2d'); g.fillStyle = '#c3ccb4'; g.fillRect(0, 0, c.width, c.height); g.drawImage(src, 0, 0, 1080, c.height - 140);
      g.fillStyle = '#1d2418'; g.font = '600 34px system-ui, sans-serif'; g.fillText(activeFns().map(f => `y${f.i + 1}=${S.y[f.i].e}`).join('   ').slice(0, 60), 30, c.height - 82); g.font = '28px system-ui, sans-serif'; g.fillText(APP_URL, 30, c.height - 34);
      const blob = await new Promise(r => c.toBlob(r, 'image/png')); if (blob) file = new File([blob], 'cas-89-graph.png', { type: 'image/png' });
    } catch (e) { }
  }
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'CAS 89', text, url: APP_URL });
  } catch (e) { if (e?.name === 'AbortError') return; }
  if (file) { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); }
  try { await navigator.clipboard.writeText(text); toast('Link copied'); } catch { toast(APP_URL); }
}
$('#share').addEventListener('click', share);

// ---------------- boot ----------------
// wrap press so ON is handled before anything else
press = (orig => id => { if (id === 'on' && mod !== '2nd') { mod = null; if (onKey()) return renderStatus(); } return orig(id); })(press);
buildPad();
newWorker();
// back gesture on Android: go back to HOME instead of leaving the app
history.pushState({ cas: 1 }, '');
window.addEventListener('popstate', () => { history.pushState({ cas: 1 }, ''); if (overlay) overlay = null; else if (screen !== 'home') go('home'); render(); });
window.addEventListener('resize', () => render());
render();
if (!S.hist.length && !store.get('seen', false)) { store.set('seen', true); setEd('solve(x^2-5x+6=0,x)'); render(); }
