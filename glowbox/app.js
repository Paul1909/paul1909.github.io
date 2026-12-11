'use strict';
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All games in the arcade share one localStorage, so every key gets this app's prefix.
const APP = 'glowbox';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = s => document.querySelector(s);
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const LEVELS = 50;

/* ================= puzzle maths (5×5, everything is a 25-bit mask) ================= */
const MASK = Array.from({ length: 25 }, (_, i) => {
  const r = i / 5 | 0, c = i % 5; let m = 1 << i;
  if (r > 0) m |= 1 << (i - 5); if (r < 4) m |= 1 << (i + 5);
  if (c > 0) m |= 1 << (i - 1); if (c < 4) m |= 1 << (i + 1);
  return m;
});
const pop = x => { let n = 0; while (x) { x &= x - 1; n++; } return n; };
const bits = x => { const out = []; for (let i = 0; i < 25; i++) if (x >> i & 1) out.push(i); return out; };

// Solve over GF(2): which keys to tap so the board goes dark. 5×5 has 4 solutions; return the shortest (or null).
function solve(b) {
  const rows = MASK.map((m, i) => ({ m, r: b >> i & 1 })), piv = [];
  let r = 0;
  for (let c = 0; c < 25 && r < 25; c++) {
    let k = r; while (k < 25 && !(rows[k].m >> c & 1)) k++;
    if (k === 25) continue;
    [rows[r], rows[k]] = [rows[k], rows[r]];
    for (let j = 0; j < 25; j++) if (j !== r && rows[j].m >> c & 1) { rows[j].m ^= rows[r].m; rows[j].r ^= rows[r].r; }
    piv.push(c); r++;
  }
  for (let k = r; k < 25; k++) if (rows[k].r) return null;
  const free = []; for (let c = 0; c < 25; c++) if (!piv.includes(c)) free.push(c);
  let best = null;
  for (let f = 0; f < 1 << free.length; f++) {
    let x = 0; free.forEach((c, j) => { if (f >> j & 1) x |= 1 << c; });
    piv.forEach((c, i) => { if ((rows[i].r ^ pop(rows[i].m & x & ~(1 << c)) & 1) & 1) x |= 1 << c; });
    if (best === null || pop(x) < pop(best)) best = x;
  }
  return best;
}

function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function scramble(n, rand) {
  for (;;) {
    const cells = [...Array(25).keys()];
    for (let i = 24; i > 0; i--) { const j = rand() * (i + 1) | 0; [cells[i], cells[j]] = [cells[j], cells[i]]; }
    let b = 0; cells.slice(0, n).forEach(i => { b ^= MASK[i]; });
    if (b) return b;
  }
}
// A few picture levels along the way (all checked solvable).
const PIC = s => [...s].reduce((b, ch, i) => ch === '1' ? b | 1 << i : b, 0);
const PICTURES = {
  18: '1111110001100011000111111', 21: '0010001110101010010000100', 24: '0111010001100011000101110',
  27: '0010000100111110010000100', 30: '1000110001111111000110001', 34: '1000011000111000111101111',
  38: '1101111011000001101111011', 42: '1010101010101010101010101', 46: '0010001010100010101000100',
  48: '1000101010001000101010001', 50: '1111101110001000111011111',
};
const levelCache = {};
function levelPuzzle(n) {
  if (levelCache[n]) return levelCache[n];
  let b = PICTURES[n] ? PIC(PICTURES[n]) : 0;
  if (!b || solve(b) === null) b = scramble(Math.min(1 + (n >> 1), 15), mulberry32(n * 7919 + 13));
  return (levelCache[n] = b);
}

/* ================= state ================= */
let S = {
  power: true, sound: store.get('sound', true),
  mode: 'level', level: 1, unlocked: store.get('unlocked', 1), best: store.get('best', {}),
  start: 0, state: 0, hist: [], hints: 0, elapsed: 0, solved: false, result: null,
  design: store.get('design', 0), edHist: [],   // FREE mode: your own board
};
let disp = null;      // display override for animations (bitmask), null = show the board
let busy = false, hintCell = -1, lcdMsg = null, lcdBlinkHint = 0, lastTap = -1, resultAt = 0;
let parCache = { b: -1, p: 0 };
const par = () => { if (parCache.b !== S.start) { const x = solve(S.start); parCache = { b: S.start, p: x === null ? -1 : pop(x) }; } return parCache.p; };  // -1 = can't be solved

/* ----- clock: runs from the first tap until the board is dark; stops when switched off or hidden ----- */
let runFrom = null;
const clockShouldRun = () => S.power && !S.solved && S.hist.length > 0 && !document.hidden;
function clockSync() {
  const now = performance.now();
  if (runFrom !== null) { S.elapsed += (now - runFrom) / 1000; runFrom = null; }
  if (clockShouldRun()) runFrom = now;
}
const elapsedNow = () => S.elapsed + (runFrom !== null ? (performance.now() - runFrom) / 1000 : 0);
document.addEventListener('visibilitychange', () => { clockSync(); save(); });

function save() {
  store.set('unlocked', S.unlocked); store.set('best', S.best); store.set('design', S.design);
  store.set('game', { mode: S.mode, level: S.level, start: S.start, state: S.state, hist: S.hist, hints: S.hints, elapsed: elapsedNow(), solved: S.solved, result: S.result });
}

function load(mode, level, start) {
  S.mode = mode; if (level) S.level = level;
  S.start = start ?? (mode === 'level' ? levelPuzzle(S.level) : S.design);
  if (mode === 'free') S.edHist = [];
  S.state = S.start; S.hist = []; S.hints = 0; S.elapsed = 0; S.solved = false; S.result = null;
  runFrom = null; hintCell = -1; lcdMsg = null; save(); render(); queueRecap();
}

/* ----- score: 1000 for clearing, up to 500 for few taps, up to 500 for speed, minus hints ----- */
function scoreFor(m, p, t, h) {
  const taps = Math.max(0, 500 - 60 * (m - p));
  const speed = Math.max(0, Math.round(500 * (1 - t / (p * 5 + 30))));
  return Math.max(50, 1000 + taps + speed - 250 * h);
}
const starsFor = (m, p, h) => (m <= p && !h) ? 3 : (m <= p + 4 && h <= 1) ? 2 : 1;

/* ================= sound + buzz ================= */
let ac = null;
function audio() {
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch { ac = null; } }
  if (ac && ac.state === 'suspended') ac.resume().catch(() => {});
}
function beep(f, d = .06, when = 0, type = 'square', vol = .05) {
  if (!S.sound || !ac) return;
  const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d + .03);
}
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19];
const note = s => 392 * 2 ** (s / 12);
const keyTone = i => note(PENTA[(4 - (i / 5 | 0)) + i % 5]);
const buzz = ms => { if (S.sound) navigator.vibrate?.(ms); }; // the SOUND switch also silences the buzz
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ================= LCD (seven-segment, drawn on canvas) ================= */
const SEG = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg',
  A: 'abcefg', b: 'cdefg', C: 'adef', c: 'deg', d: 'bcdeg', E: 'adefg', F: 'aefg', G: 'acdef', H: 'bcefg', h: 'cefg', I: 'bc', i: 'c', J: 'bcde',
  L: 'def', n: 'ceg', o: 'cdeg', O: 'abcdef', P: 'abefg', r: 'eg', S: 'afgcd', t: 'defg', U: 'bcdef', u: 'cde', y: 'bcdfg', '-': 'g', ' ': '' };
const lcd = $('#lcd'), lx = lcd.getContext('2d');
const INK = '#1b2417', GHOST = 'rgba(20,30,15,.075)';
function seg7(x, y, w, h, ch, on = true) {
  const t = w * .2, g = t * .14, lit = on ? (SEG[ch] ?? '') : '';
  lx.save(); lx.translate(x, y); lx.transform(1, 0, -.09, 1, h * .09, 0);
  const H = (yc, id) => { lx.fillStyle = lit.includes(id) ? INK : GHOST; lx.beginPath();
    lx.moveTo(t / 2 + g, yc); lx.lineTo(t + g, yc - t / 2); lx.lineTo(w - t - g, yc - t / 2); lx.lineTo(w - t / 2 - g, yc);
    lx.lineTo(w - t - g, yc + t / 2); lx.lineTo(t + g, yc + t / 2); lx.closePath(); lx.fill(); };
  const V = (xc, y0, y1, id) => { lx.fillStyle = lit.includes(id) ? INK : GHOST; lx.beginPath();
    lx.moveTo(xc, y0 + g); lx.lineTo(xc + t / 2, y0 + t / 2 + g); lx.lineTo(xc + t / 2, y1 - t / 2 - g); lx.lineTo(xc, y1 - g);
    lx.lineTo(xc - t / 2, y1 - t / 2 - g); lx.lineTo(xc - t / 2, y0 + t / 2 + g); lx.closePath(); lx.fill(); };
  H(t / 2, 'a'); H(h / 2, 'g'); H(h - t / 2, 'd');
  V(t / 2, t / 2, h / 2, 'f'); V(w - t / 2, t / 2, h / 2, 'b'); V(t / 2, h / 2, h - t / 2, 'e'); V(w - t / 2, h / 2, h - t / 2, 'c');
  lx.restore();
}
function label(txt, x, y, on, size = 9, align = 'left') {
  lx.font = `800 ${size}px system-ui, -apple-system, Roboto, sans-serif`; lx.textAlign = align; lx.textBaseline = 'middle';
  lx.fillStyle = on ? INK : GHOST; lx.fillText(txt, x, y);
}
function drawLCD() {
  const dpr = Math.min(3, devicePixelRatio || 1), W = lcd.clientWidth, H = lcd.clientHeight;
  if (!W) return;
  if (lcd.width !== Math.round(W * dpr)) { lcd.width = Math.round(W * dpr); lcd.height = Math.round(H * dpr); }
  lx.setTransform(lcd.width / 400, 0, 0, lcd.height / 100, 0, 0);
  lx.clearRect(0, 0, 400, 100);
  const on = S.power, m = S.mode, now = performance.now(), R = S.solved ? S.result : null;
  label('LEVEL', 14, 12, on && m === 'level', 8.5); label('FREE', 50, 12, on && (m === 'free' || m === 'custom'), 8.5);
  label('EDIT', 76, 12, on && m === 'free' && Math.floor(now / 500) % 2 === 0, 8.5); label('CHALLENGE', 102, 12, on && m === 'challenge', 8.5); label('HINT', 178, 12, on && now < lcdBlinkHint, 8.5);
  // three star annunciators: this clear's stars, or your best on this level
  const stars = R ? R.stars : (m === 'level' && S.best[S.level]?.s) || 0;
  for (let k = 0; k < 3; k++) { lx.save(); starPath(lx, 222 + k * 13, 12, 5.5); lx.fillStyle = on && k < stars ? INK : GHOST; lx.fill(); lx.restore(); }
  label('BEST', 266, 12, on && R?.best && Math.floor(now / 400) % 2 === 0, 8.5);
  lx.fillStyle = on && S.sound ? INK : GHOST; lx.beginPath(); // speaker
  lx.moveTo(366, 9); lx.lineTo(370, 9); lx.lineTo(376, 4); lx.lineTo(376, 20); lx.lineTo(370, 15); lx.lineTo(366, 15); lx.closePath(); lx.fill();
  lx.fillRect(380, 7, 2.4, 10); lx.fillRect(385, 4, 2.4, 16);
  if (lcdMsg && on) { [...lcdMsg.padStart(5, ' ').slice(-5)].forEach((ch, i) => seg7(112 + i * 37, 32, 29, 54, ch)); return; }
  // level number
  const lv = m === 'level' ? String(S.level).padStart(2, '0') : m === 'free' ? 'Ed' : m === 'custom' ? 'Fr' : 'CH';
  seg7(14, 28, 34, 62, on ? lv[0] : '8', on); seg7(54, 28, 34, 62, on ? lv[1] : '8', on);
  // par + time (small)
  label('PAR', 104, 39, on, 8.5); label('TIME', 104, 74, on, 8.5);
  const pv = R ? R.par : par(), p = pv < 1 ? '--' : String(Math.min(99, pv)).padStart(2, '0');  // -- = no solution (yet)
  seg7(148, 28, 13, 22, on ? p[0] : '8', on); seg7(165, 28, 13, 22, on ? p[1] : '8', on);
  const t = Math.min(599, Math.floor(R ? R.time : elapsedNow())), mm = String(Math.floor(t / 60)), ss = String(t % 60).padStart(2, '0');
  seg7(131, 63, 13, 22, on ? mm : '8', on);
  lx.fillStyle = on ? INK : GHOST; lx.fillRect(146.5, 68, 2.6, 2.6); lx.fillRect(145.3, 78, 2.6, 2.6);
  seg7(152, 63, 13, 22, on ? ss[0] : '8', on); seg7(169, 63, 13, 22, on ? ss[1] : '8', on);
  // big right number: moves while playing; after a clear it cycles SCORE / MOVES
  const showScore = R && ((now - resultAt) % 3600) < 2400;
  const editing = m === 'free';
  label('SCORE', 228, 30, on && !!showScore, 8.5); label('MOVES', 268, 30, on && !showScore && !editing, 8.5); label('LIGHTS', 310, 30, on && editing, 8.5);
  const n = String(Math.min(9999, editing ? pop(S.design) : showScore ? R.score : R ? R.moves : S.hist.length)).padStart(4, ' ');
  [...n].forEach((ch, i) => seg7(226 + i * 40, 40, 29, 50, on ? ch : '8', on));
}

/* ================= board + render ================= */
const grid = $('#grid'), dev = $('#device');
const keys = Array.from({ length: 25 }, (_, i) => {
  const b = document.createElement('button');
  b.className = 'key'; b.setAttribute('aria-label', `Row ${(i / 5 | 0) + 1}, column ${i % 5 + 1}`);
  b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('down'); tapKey(i); });
  b.addEventListener('click', e => { if (e.detail === 0) tapKey(i); }); // keyboard
  grid.appendChild(b); return b;
});
const releaseKeys = () => keys.forEach(k => k.classList.remove('down'));
addEventListener('pointerup', releaseKeys); addEventListener('pointercancel', releaseKeys);

function render() {
  const show = !S.power ? 0 : disp ?? (S.solved ? 0 : S.state);
  keys.forEach((k, i) => { k.classList.toggle('on', !!(show >> i & 1)); k.classList.toggle('hint', S.power && disp === null && !S.solved && i === hintCell); });
  dev.classList.toggle('off', !S.power);
  $('#swPower').classList.toggle('on', S.power); $('#swSound').classList.toggle('on', S.sound);
  $('#lLevel').textContent = S.mode === 'free' || S.mode === 'custom' ? 'play ▴ edit ▾' : 'level';
  drawLCD();
}
// live clock, blinking BEST / arrow
setInterval(() => { if (S.power && !busy && (runFrom !== null || S.solved || lcdBlinkHint > performance.now() - 300)) render(); }, 250);

async function tapKey(i) {
  audio();
  if (!S.power || busy) return;
  if (S.solved) { next(); return; }
  if (S.mode === 'free') {   // building your own puzzle: each key is just a light
    S.design ^= 1 << i; S.start = S.state = S.design; S.edHist.push(i);
    beep(S.design >> i & 1 ? keyTone(i) : keyTone(i) / 2, .05); buzz(8); render(); save(); queueRecap(); return;
  }
  S.state ^= MASK[i]; S.hist.push(i); lastTap = i;
  if (i === hintCell) hintCell = -1;
  if (S.hist.length === 1) { clockSync(); lastClear = null; }   // the clock starts with the first tap
  beep(keyTone(i), .07); buzz(12);
  render(); save();
  if (S.state === 0) await win();
}
function next() {
  clearTimeout(win.t);
  beep(660, .05); beep(990, .07, .06);
  loadNext(); boot();
}
function loadNext() {
  if (S.mode === 'level') load('level', S.level >= LEVELS ? 1 : S.level + 1);
  else if (S.mode === 'custom') load('free');          // back to your board, to tweak it
  else load('level', Math.min(S.unlocked, LEVELS));
}

/* ================= animations ================= */
async function boot() {
  busy = true;
  for (let d = 0; d <= 8; d++) { disp = 0; for (let i = 0; i < 25; i++) if ((i / 5 | 0) + i % 5 === d) disp |= 1 << i; beep(note(PENTA[d]), .05); render(); await sleep(55); }
  disp = 0; render(); await sleep(120); disp = null; busy = false; render();
}
async function win() {
  busy = true; clockSync(); S.solved = true; clockSync();
  const r0 = lastTap / 5 | 0, c0 = lastTap % 5;
  for (let d = 0; d <= 8; d++) {
    disp = 0; for (let i = 0; i < 25; i++) if (Math.abs((i / 5 | 0) - r0) + Math.abs(i % 5 - c0) === d) disp |= 1 << i;
    if (!disp) break; beep(note(PENTA[Math.min(8, d)] + 12), .06); render(); await sleep(60);
  }
  for (let f = 0; f < 3; f++) { disp = (1 << 25) - 1; render(); beep(note(12 + f * 4), .09, 0, 'square', .045); await sleep(110); disp = 0; render(); await sleep(110); }
  const moves = S.hist.length, p = par(), time = S.elapsed, stars = starsFor(moves, p, S.hints), score = scoreFor(moves, p, time, S.hints);
  let best = false;
  if (S.mode === 'level') {
    const prev = S.best[S.level];
    best = !prev || score > (prev.sc || 0);
    S.best[S.level] = { m: Math.min(moves, prev?.m ?? 99), s: Math.max(stars, prev?.s || 0), sc: Math.max(score, prev?.sc || 0) };
    S.unlocked = Math.max(S.unlocked, Math.min(LEVELS, S.level + 1));
  }
  S.result = { moves, par: p, time, hints: S.hints, stars, score, best };
  lcdMsg = 'donE'; render(); save();
  [0, 4, 7, 12].forEach((s, k) => beep(note(s + 12), .14, .05 + k * .09, 'triangle', .08));
  await sleep(1300);
  lcdMsg = null; resultAt = performance.now(); disp = null; busy = false; render();
  if (best) [0, 7, 12, 19].forEach((s, k) => beep(note(s + 7), .08, k * .07, 'square', .04));
  // keep this clear shareable for a moment after moving on, until the first tap on the next board
  lastClear = { mode: S.mode, level: S.level, start: S.start, par: p, r: S.result };
  lastClear.recap = buildRecap(lastClear);
  // the score stays on the LCD for a moment, then straight on to the next puzzle (tap a key to skip the wait)
  clearTimeout(win.t); win.t = setTimeout(() => { if (S.solved && S.power && !busy) next(); }, 2600);
}
let lastClear = null;

/* ================= controls ================= */
function pressFx(btn) { btn.classList.add('down'); setTimeout(() => btn.classList.remove('down'), 120); }
function onBtn(id, fn) {
  const b = $(id);
  b.addEventListener('click', () => { audio(); pressFx(b); if (!S.power || busy) return; fn(); });
}
function flash(msg, ms = 900) { lcdMsg = msg; render(); clearTimeout(flash.t); flash.t = setTimeout(() => { lcdMsg = null; render(); }, ms); }

function playDesign() {
  if (!S.design || solve(S.design) === null) { flash(' Err', 1000); beep(150, .18, 0, 'sawtooth', .04); buzz(60); return; }
  beep(523, .05); beep(784, .07, .06); load('custom', 0, S.design); boot();
}
onBtn('#bMode', () => {
  lastClear = null; clearTimeout(win.t);
  const nx = S.mode === 'level' ? 'free' : 'level';
  beep(660, .05); beep(880, .05, .06);
  if (nx === 'free') { load('free'); flash('FrEE', 700); render(); }
  else { load('level', Math.min(S.level, S.unlocked)); boot(); }
});
function resetPuzzle() {
  if (S.mode === 'free') { if (!S.design) { beep(160, .08); return; } S.design = 0; S.start = S.state = 0; S.edHist = []; beep(300, .05); beep(220, .07, .06); save(); render(); queueRecap(); return; }
  beep(300, .05); beep(220, .07, .06);
  S.state = S.start; S.hist = []; S.solved = false; S.result = null; S.elapsed = 0; runFrom = null; hintCell = -1; lcdMsg = null; clearTimeout(win.t); save(); boot();
}
function wipeAll() {   // hold RESET: back to a brand-new game (levels, stars, scores and your free-mode board)
  clearTimeout(win.t); lastClear = null;
  S.unlocked = 1; S.best = {}; S.design = 0; S.edHist = [];
  [0, -3, -7, -12].forEach((s, k) => beep(note(s + 12), .12, k * .1, 'square', .05)); buzz(120);
  load('level', 1); flash('rESEt', 1100); boot();
}
// RESET: tap = start this puzzle again; hold ~2 s = wipe the whole game (the LCD warns with CLEAr first).
(() => {
  const b = $('#bReset'); let t = [], armed = false, warned = false;
  const clear = () => { t.forEach(clearTimeout); t = []; };
  b.addEventListener('pointerdown', e => {
    audio(); b.classList.add('down'); e.preventDefault();
    if (!S.power || busy) return;
    armed = true; warned = false;
    t.push(setTimeout(() => { warned = true; lcdMsg = 'CLEAr'; render(); beep(330, .08); buzz(30); }, 650));
    t.push(setTimeout(() => { beep(440, .08); buzz(30); }, 1150));
    t.push(setTimeout(() => { beep(550, .08); buzz(30); }, 1650));
    t.push(setTimeout(() => { armed = false; lcdMsg = null; wipeAll(); }, 2150));
  });
  b.addEventListener('pointerup', () => {
    b.classList.remove('down'); clear();
    if (!armed) return; armed = false;
    if (warned) { lcdMsg = null; render(); beep(160, .08); return; }   // let go during the warning: nothing happens
    resetPuzzle();
  });
  ['pointercancel', 'pointerleave'].forEach(ev => b.addEventListener(ev, () => {
    b.classList.remove('down'); clear(); if (armed && warned) { lcdMsg = null; render(); } armed = false;
  }));
  b.addEventListener('click', e => { if (e.detail === 0 && S.power && !busy) resetPuzzle(); }); // keyboard
})();
onBtn('#bUndo', () => {
  if (S.mode === 'free') {
    if (!S.edHist.length) { beep(160, .08); return; }
    const i = S.edHist.pop(); S.design ^= 1 << i; S.start = S.state = S.design; beep(keyTone(i) / 2, .06); buzz(8); save(); render(); queueRecap(); return;
  }
  if (S.solved || !S.hist.length) { beep(160, .08); return; }
  const i = S.hist.pop(); S.state ^= MASK[i]; beep(keyTone(i) / 2, .06); buzz(8); save(); render();
});
onBtn('#bHint', () => {
  if (S.solved || S.mode === 'free') { beep(160, .08); return; }
  const x = solve(S.state); if (!x) return;
  const opts = bits(x);
  if (!opts.includes(hintCell)) { hintCell = opts[0]; S.hints++; }
  lcdBlinkHint = performance.now() + 2500;
  beep(988, .06); beep(1319, .08, .07); buzz(20); save(); render();
});

// LEVEL rocker: ▲ next / ▼ previous unlocked level, hold to scroll (it speeds up). In FREE mode ▲ plays your board, ▼ goes back to editing.
(() => {
  let hold = null, count = 0;
  const step = d => {
    lastClear = null; clearTimeout(win.t);
    const top = Math.min(LEVELS, S.unlocked);
    let n = Math.min(S.level, top) + (S.mode === 'level' ? d : 0);
    if (n > top) n = 1; if (n < 1) n = top;
    beep(600 + n * 9, .03); buzz(6); load('level', n);
  };
  const repeat = d => { count++; step(d); hold = setTimeout(() => repeat(d), count < 5 ? 130 : count < 14 ? 75 : 40); };
  const press = (d, held) => {
    if (S.mode === 'free') { if (d > 0) playDesign(); else beep(160, .08); return false; }
    if (S.mode === 'custom') { if (d > 0) playDesign(); else { beep(700, .04); load('free'); } return false; }
    step(d); return held;
  };
  [['#bUp', 1], ['#bDown', -1]].forEach(([id, d]) => {
    const b = $(id);
    b.addEventListener('pointerdown', e => {
      audio(); b.classList.add('down'); e.preventDefault();
      if (!S.power || busy) return;
      count = 0; if (press(d, true)) hold = setTimeout(() => repeat(d), 380);
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => b.addEventListener(ev, () => { b.classList.remove('down'); clearTimeout(hold); hold = null; }));
    b.addEventListener('click', e => { if (e.detail === 0 && S.power && !busy) press(d, false); }); // keyboard
  });
})();

$('#swPower').addEventListener('click', async () => {
  audio();
  if (S.power) { S.power = false; clockSync(); lcdMsg = null; beep(440, .06); beep(220, .1, .07); render(); save(); }
  else if (!busy) { S.power = true; render(); flash('HELLO', 700); if (S.solved) loadNext(); await boot(); clockSync(); }
});
$('#swSound').addEventListener('click', () => {
  audio(); S.sound = !S.sound; store.set('sound', S.sound); render(); beep(880, .05); buzz(25);
});

/* ================= sharing (the amber SHARE button) ================= */
const fmtTime = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
let recap = null;
function queueRecap() { // build the picture ahead of time, so the share sheet opens straight from the tap
  clearTimeout(queueRecap.t);
  queueRecap.t = setTimeout(() => { recap = buildRecap({ mode: S.mode, level: S.level, start: S.start, par: par(), r: S.solved ? S.result : null }); }, 250);
}
function buildRecap(info) {
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d'), F = (w, s) => `${w} ${s}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  const bg = c.createRadialGradient(540, 500, 60, 540, 600, 900); bg.addColorStop(0, '#243556'); bg.addColorStop(1, '#090d18');
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  // body
  const body = c.createLinearGradient(0, 90, 0, 1210); body.addColorStop(0, '#4b7fd0'); body.addColorStop(.4, '#2c5aa8'); body.addColorStop(1, '#183670');
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 60; c.shadowOffsetY = 30;
  roundRect(c, 130, 70, 820, 1170, [80, 80, 130, 130]); c.fillStyle = body; c.fill(); c.restore();
  c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  c.font = F('italic 900', 86); c.fillStyle = '#fff1cf'; c.fillText('GLOWBOX', 200, 200);
  c.font = F(800, 24); c.fillStyle = 'rgba(223,232,255,.85)'; c.fillText('5×5 LIGHT PUZZLE', 204, 240);
  // LCD
  roundRect(c, 190, 270, 700, 140, 28); c.fillStyle = '#0d1628'; c.fill();
  roundRect(c, 206, 286, 668, 108, 18); c.fillStyle = '#a9b79c'; c.fill();
  c.fillStyle = '#1b2417'; c.font = F(900, 56);
  const head = info.mode === 'level' ? `LEVEL ${info.level}` : info.mode === 'challenge' ? 'CHALLENGE' : 'MY PUZZLE';
  c.fillText(head, 236, 361);
  c.textAlign = 'right'; c.font = F(800, 30); c.fillText(`PAR ${info.par}`, 850, 361); c.textAlign = 'left';
  // the puzzle as it started
  roundRect(c, 190, 440, 700, 600, 44); c.fillStyle = '#10234a'; c.fill();
  const sz = 104, gap = 14, gx = 190 + (700 - (5 * sz + 4 * gap)) / 2, gy = 440 + (600 - (5 * sz + 4 * gap)) / 2;
  for (let i = 0; i < 25; i++) {
    const kx = gx + (i % 5) * (sz + gap), ky = gy + (i / 5 | 0) * (sz + gap), lit = info.start >> i & 1;
    c.save();
    if (lit) { c.shadowColor = 'rgba(255,150,30,.85)'; c.shadowBlur = 40; }
    roundRect(c, kx, ky, sz, sz, 18);
    if (lit) { const g = c.createRadialGradient(kx + sz / 2, ky + sz * .42, 4, kx + sz / 2, ky + sz * .45, sz * .7); g.addColorStop(0, '#fffbe6'); g.addColorStop(.25, '#ffd36a'); g.addColorStop(.6, '#f7941d'); g.addColorStop(1, '#d65a06'); c.fillStyle = g; }
    else c.fillStyle = '#d7cfbb';
    c.fill(); c.restore();
  }
  // result
  c.fillStyle = '#fff1cf'; c.textAlign = 'center';
  if (info.r) {
    c.font = F(900, 54); c.fillText(`Score ${info.r.score}`, 540, 1110);
    for (let k = 0; k < 3; k++) { starPath(c, 470 + k * 70, 1150, 24); c.fillStyle = k < info.r.stars ? '#ffb02e' : 'rgba(255,255,255,.22)'; c.fill(); }
    c.font = F(700, 30); c.fillStyle = 'rgba(232,238,252,.85)';
    c.fillText(`${info.r.moves} move${info.r.moves === 1 ? '' : 's'} · time ${fmtTime(info.r.time)}${info.r.hints ? ` · ${info.r.hints} hint${info.r.hints > 1 ? 's' : ''}` : ''}`, 540, 1205);
  } else {
    c.font = F(900, 54); c.fillText('Can you switch off the lights?', 540, 1120);
    c.font = F(700, 30); c.fillStyle = 'rgba(232,238,252,.85)'; c.fillText(`It can be done in ${info.par} taps`, 540, 1180);
  }
  c.font = F(800, 34); c.fillStyle = '#ffb02e'; c.fillText(info.r ? 'Can you switch off the lights?' : 'Your turn →', 540, 1284);
  c.font = F(700, 28); c.fillStyle = 'rgba(232,238,252,.85)'; c.fillText(GAME_URL.replace(/^https?:\/\//, ''), 540, 1326);
  return new Promise(res => cv.toBlob(res, 'image/png'));
}
async function shareNow() {
  // just cleared one (still on screen, or the next board not touched yet): share that clear and its score
  const I = (!S.hist.length || S.solved) && lastClear ? lastClear : { mode: S.mode, level: S.level, start: S.start, par: par(), r: null, recap };
  if (!I.r && S.mode === 'free' && (!S.design || par() < 1)) { flash(' Err', 1000); beep(150, .18, 0, 'sawtooth', .04); return; }  // nothing solvable to share yet
  const url = I.mode === 'level' ? `${GAME_URL}#l=${I.level}` : `${GAME_URL}#p=${I.start.toString(36)}`, R = I.r;
  const what = I.mode === 'level' ? `Glowbox level ${I.level}` : I.mode === 'challenge' ? 'this Glowbox puzzle' : 'the Glowbox puzzle I built';
  const text = R ? `I scored ${R.score} on ${what} (${R.moves} move${R.moves === 1 ? '' : 's'}, par ${R.par}, ${fmtTime(R.time)}). Can you switch off the lights? ${url}`
                 : `Can you switch off the lights? ${what[0].toUpperCase() + what.slice(1)} can be done in ${I.par} tap${I.par === 1 ? "" : "s"}. ${url}`;
  const blob = I.recap ? await I.recap : null, fname = 'glowbox.png';
  const file = blob && new File([blob], fname, { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Glowbox', text, url });
  } catch (e) { if (e?.name === 'AbortError') return; }
  if (blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  try { await navigator.clipboard.writeText(text); flash('COPy', 1200); } catch { flash('Error', 1200); }
}
$('#bShare').addEventListener('click', () => { audio(); pressFx($('#bShare')); if (!S.power || busy) return; beep(1046, .05); beep(1568, .07, .06); shareNow(); });

function roundRect(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); }
function starPath(c, cx, cy, R) {
  c.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? R * .45 : R; c[k ? 'lineTo' : 'moveTo'](cx + rr * Math.cos(a), cy + rr * Math.sin(a)); }
  c.closePath();
}
/* ================= fit to screen ================= */
function fit() {
  dev.style.fontSize = '10px';
  const ratio = dev.offsetHeight / dev.offsetWidth;
  const cs = getComputedStyle(document.body);
  const aw = innerWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const ah = innerHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  const w = Math.min(aw * .94, 470, (ah - 20) / ratio);
  dev.style.fontSize = (w / 24) + 'px';
  drawLCD();
}
addEventListener('resize', fit);

/* ================= start ================= */
(function start() {
  const g = store.get('game', null);
  const h = location.hash.match(/^#(l|p)=([0-9a-z]+)$/i);
  if (h) {
    history.replaceState(null, '', location.pathname + location.search);
    if (h[1] === 'l') load('level', Math.max(1, Math.min(LEVELS, parseInt(h[2], 10) || 1)));
    else { const b = parseInt(h[2], 36) & ((1 << 25) - 1); if (b && solve(b) !== null) load('challenge', 0, b); else load('level', S.unlocked); }
  } else if (g && typeof g.start === 'number' && (g.start || g.mode === 'free')) {
    Object.assign(S, { mode: g.mode, level: g.level, start: g.start, state: g.state, hist: g.hist || [], hints: g.hints || 0, elapsed: g.elapsed || 0, solved: !!g.solved, result: g.result || null });
    if (S.mode === 'random') { S.solved = false; load('level', Math.min(S.level || 1, S.unlocked)); }
    else if (S.solved) loadNext();
    if (S.mode === 'free') S.start = S.state = S.design;
    queueRecap();
  } else load('level', 1);
  fit(); render(); boot().then(clockSync);
})();
