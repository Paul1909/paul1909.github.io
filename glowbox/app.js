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
// Random puzzles: keep scrambling until the shortest solution is a proper challenge (8+ taps).
function randomPuzzle() {
  for (;;) { const b = scramble(10 + (Math.random() * 6 | 0), Math.random); if (pop(solve(b)) >= 8) return b; }
}
const levelCache = {};
function levelPuzzle(n) {
  if (levelCache[n]) return levelCache[n];
  let b = PICTURES[n] ? PIC(PICTURES[n]) : 0;
  if (!b || solve(b) === null) b = scramble(Math.min(1 + (n >> 1), 15), mulberry32(n * 7919 + 13));
  return (levelCache[n] = b);
}

/* ================= state ================= */
let S = {
  power: true, sound: store.get('sound', true), vib: store.get('vib', true),
  mode: 'level', level: 1, unlocked: store.get('unlocked', 1), best: store.get('best', {}),
  start: 0, state: 0, hist: [], hints: 0, elapsed: 0, solved: false,
};
let disp = null;      // display override for animations (bitmask), null = show the board
let busy = false, hintCell = -1, lcdMsg = null, lcdBlinkHint = 0, t0 = performance.now(), lastTap = -1;
const par = () => pop(solve(S.start) ?? 0);

function save() {
  store.set('unlocked', S.unlocked); store.set('best', S.best);
  store.set('game', { mode: S.mode, level: S.level, start: S.start, state: S.state, hist: S.hist, hints: S.hints, elapsed: elapsedNow(), solved: S.solved });
}
function elapsedNow() { return S.elapsed + (S.solved || !S.power || document.hidden ? 0 : (performance.now() - t0) / 1000); }
function pauseClock() { S.elapsed = elapsedNow(); t0 = performance.now(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) { S.elapsed += (S.solved || !S.power) ? 0 : (performance.now() - t0) / 1000; save(); } t0 = performance.now(); });

function load(mode, level, start) {
  S.mode = mode; if (level) S.level = level;
  S.start = start ?? (mode === 'level' ? levelPuzzle(S.level) : randomPuzzle());
  S.state = S.start; S.hist = []; S.hints = 0; S.elapsed = 0; S.solved = false; t0 = performance.now();
  hintCell = -1; save(); render();
}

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
const buzz = ms => { if (S.vib) navigator.vibrate?.(ms); };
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
  const on = S.power, m = S.mode;
  label('LEVEL', 16, 13, on && m === 'level'); label('RANDOM', 68, 13, on && m === 'random');
  label('CHALLENGE', 134, 13, on && m === 'challenge'); label('HINT', 222, 13, on && performance.now() < lcdBlinkHint);
  // speaker glyph
  lx.fillStyle = on && S.sound ? INK : GHOST; lx.beginPath();
  lx.moveTo(372, 9); lx.lineTo(376, 9); lx.lineTo(382, 4); lx.lineTo(382, 22); lx.lineTo(376, 17); lx.lineTo(372, 17); lx.closePath(); lx.fill();
  lx.fillRect(386, 8, 2.4, 10); lx.fillRect(391, 5, 2.4, 16);
  label('★', 262, 13, on && S.solved && S.hist.length <= par() && !S.hints, 11);
  if (lcdMsg && on) {
    const s = lcdMsg.padStart(5, ' ').slice(-5);
    [...s].forEach((ch, i) => seg7(112 + i * 37, 34, 29, 52, ch));
    return;
  }
  label('PAR', 112, 54, on, 10); label('MOVES', 300, 30, on, 9, 'center');
  const lv = m === 'level' ? String(S.level).padStart(2, '0') : m === 'random' ? '--' : 'CH';
  seg7(16, 26, 34, 62, on ? lv[0] : '8', on); seg7(56, 26, 34, 62, on ? lv[1] : '8', on);
  const p = String(Math.min(99, par())).padStart(2, '0');
  seg7(112, 64, 15, 26, on ? p[0] : '8', on); seg7(131, 64, 15, 26, on ? p[1] : '8', on);
  const mv = String(Math.min(999, S.hist.length)).padStart(3, ' ');
  [...mv].forEach((ch, i) => seg7(250 + i * 36, 40, 28, 50, on ? (ch === ' ' ? ' ' : ch) : '8', on));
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
  const show = !S.power ? 0 : disp ?? S.state;
  keys.forEach((k, i) => { k.classList.toggle('on', !!(show >> i & 1)); k.classList.toggle('hint', S.power && disp === null && i === hintCell); });
  dev.classList.toggle('off', !S.power);
  $('#swPower').classList.toggle('on', S.power); $('#swSound').classList.toggle('on', S.sound);
  $('#lLevel').textContent = S.mode === 'random' ? 'new' : 'levels';
  drawLCD();
}

async function tapKey(i) {
  audio();
  if (!S.power || busy) return;
  if (S.solved) { beep(180, .08); return; }
  S.state ^= MASK[i]; S.hist.push(i); lastTap = i;
  if (i === hintCell) hintCell = -1;
  beep(keyTone(i), .07); buzz(12);
  render(); save();
  if (S.state === 0) await win();
}

/* ================= animations ================= */
async function boot() {
  busy = true;
  for (let d = 0; d <= 8; d++) { disp = 0; for (let i = 0; i < 25; i++) if ((i / 5 | 0) + i % 5 === d) disp |= 1 << i; beep(note(PENTA[d]), .05); render(); await sleep(55); }
  disp = 0; render(); await sleep(120); disp = null; busy = false; render();
}
async function win() {
  busy = true; S.solved = true; pauseClock();
  const r0 = lastTap / 5 | 0, c0 = lastTap % 5;
  for (let d = 0; d <= 8; d++) {
    disp = 0; for (let i = 0; i < 25; i++) if (Math.abs((i / 5 | 0) - r0) + Math.abs(i % 5 - c0) === d) disp |= 1 << i;
    if (!disp) break; beep(note(PENTA[Math.min(8, d)] + 12), .06); render(); await sleep(60);
  }
  for (let f = 0; f < 3; f++) { disp = (1 << 25) - 1; render(); beep(note(12 + f * 4), .09, 0, 'square', .045); await sleep(110); disp = 0; render(); await sleep(110); }
  disp = null;
  const moves = S.hist.length, p = par(), stars = starsFor(moves, p, S.hints);
  if (S.mode === 'level') {
    const prev = S.best[S.level];
    if (!prev || stars > prev.s || (stars === prev.s && moves < prev.m)) S.best[S.level] = { m: moves, s: stars };
    S.unlocked = Math.max(S.unlocked, Math.min(LEVELS, S.level + 1));
  }
  lcdMsg = 'donE'; render(); save();
  [0, 4, 7, 12].forEach((s, k) => beep(note(s + 12), .14, .05 + k * .09, 'triangle', .08));
  await sleep(650); busy = false;
  openWin(moves, p, stars);
}
const starsFor = (m, p, h) => (m <= p && !h) ? 3 : (m <= p + 4 && h <= 1) ? 2 : 1;

/* ================= controls ================= */
function pressFx(btn) { btn.classList.add('down'); setTimeout(() => btn.classList.remove('down'), 120); }
function onBtn(id, fn, needPower = true) {
  const b = $(id);
  b.addEventListener('click', () => { audio(); pressFx(b); if (needPower && !S.power) return; if (busy) return; fn(); });
}
function flash(msg, ms = 900) { lcdMsg = msg; render(); clearTimeout(flash.t); flash.t = setTimeout(() => { lcdMsg = null; render(); }, ms); }

onBtn('#bMode', () => {
  lcdMsg = null;
  const next = S.mode === 'level' ? 'random' : 'level';
  beep(660, .05); beep(880, .05, .06);
  load(next); flash(next === 'level' ? 'LEUEL' : 'rAnd');
  if (next === 'level') boot();
});
onBtn('#bLevel', () => {
  lcdMsg = null;
  if (S.mode === 'random') { beep(520, .05); beep(780, .06, .06); load('random'); boot(); }
  else { beep(700, .04); openLevels(); }
});
onBtn('#bReset', () => {
  lcdMsg = null; beep(300, .05); beep(220, .07, .06);
  S.state = S.start; S.hist = []; S.solved = false; hintCell = -1; t0 = performance.now(); save(); boot();
});
onBtn('#bUndo', () => {
  if (S.solved || !S.hist.length) { beep(160, .08); return; }
  const i = S.hist.pop(); S.state ^= MASK[i]; beep(keyTone(i) / 2, .06); buzz(8); save(); render();
});
onBtn('#bHint', () => {
  if (S.solved) { beep(160, .08); return; }
  const x = solve(S.state); if (!x) return;
  const opts = bits(x);
  if (!opts.includes(hintCell)) { hintCell = opts[0]; S.hints++; }
  lcdBlinkHint = performance.now() + 2500; setTimeout(render, 2600);
  beep(988, .06); beep(1319, .08, .07); buzz(20); save(); render();
});
onBtn('#bHelp', () => { beep(700, .04); open('#shHelp'); }, false);
$('#lcd').addEventListener('click', () => { audio(); if (S.power && !busy && S.mode !== 'random') openLevels(); });

$('#swPower').addEventListener('click', async () => {
  audio();
  if (S.power) { pauseClock(); S.power = false; lcdMsg = null; beep(440, .06); beep(220, .1, .07); render(); save(); }
  else if (!busy) { S.power = true; t0 = performance.now(); render(); flash('HELLO', 700); await boot(); }
});
$('#swSound').addEventListener('click', () => {
  audio(); S.sound = !S.sound; store.set('sound', S.sound); render(); beep(880, .05);
});
$('#tVib').addEventListener('click', () => { S.vib = !S.vib; store.set('vib', S.vib); $('#tVib').textContent = S.vib ? 'On' : 'Off'; buzz(30); });
$('#tVib').textContent = S.vib ? 'On' : 'Off';

/* ================= sheets ================= */
let openSheet = null;
function open(id) {
  close(true); openSheet = $(id); openSheet.classList.add('open');
  history.pushState({ sheet: id }, ''); // Android back closes the sheet instead of the app
}
function close(silent) {
  if (!openSheet) return;
  openSheet.classList.remove('open'); openSheet = null;
  if (!silent && history.state?.sheet) history.back();
}
addEventListener('popstate', () => { if (openSheet) { openSheet.classList.remove('open'); openSheet = null; } });
document.querySelectorAll('.sheet').forEach(sh => sh.addEventListener('click', e => {
  if (e.target === sh || e.target.closest('[data-close]')) close();
}));

function openLevels() {
  const box = $('#levels'); box.innerHTML = '';
  const done = Object.keys(S.best).length, all3 = Object.values(S.best).filter(b => b.s === 3).length;
  $('#lvInfo').textContent = `${done} of ${LEVELS} cleared · ${all3} with three stars`;
  for (let n = 1; n <= LEVELS; n++) {
    const b = document.createElement('button'), best = S.best[n];
    b.className = 'lv' + (best ? ' done' : '') + (n === S.level && S.mode === 'level' ? ' cur' : '');
    b.innerHTML = `${n}<small>${best ? '★'.repeat(best.s) : ''}</small>`;
    b.disabled = n > S.unlocked;
    b.setAttribute('aria-label', `Level ${n}${best ? `, ${best.s} stars` : ''}${b.disabled ? ', locked' : ''}`);
    b.addEventListener('click', () => { audio(); beep(700, .04); close(); lcdMsg = null; load('level', n); boot(); });
    box.appendChild(b);
  }
  open('#shLevels');
  box.querySelector('.cur')?.scrollIntoView({ block: 'center' });
}

const fmtTime = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
let recap = null, shareInfo = null;
function openWin(moves, p, stars) {
  const t = elapsedNow();
  $('#wTitle').textContent = S.mode === 'level' ? `Level ${S.level}: all dark!` : S.mode === 'challenge' ? 'Challenge cleared!' : 'All dark!';
  $('#wStars').innerHTML = '★'.repeat(stars) + `<span class="o">${'★'.repeat(3 - stars)}</span>`;
  $('#wMoves').textContent = moves; $('#wPar').textContent = p; $('#wTime').textContent = fmtTime(t); $('#wHints').textContent = S.hints;
  $('#wNote').textContent = stars === 3 ? 'Perfect: the fewest taps possible, no hints.'
    : moves <= p ? `You matched par ${p}, but with a hint. Try it clean for three stars.`
    : `This one can be done in ${p} tap${p === 1 ? '' : 's'}. Can you find them?`;
  const next = $('#wNext');
  if (S.mode === 'level') { next.textContent = S.level < LEVELS ? 'Next level ▶' : 'Pick a level'; }
  else next.textContent = 'New puzzle ▶';
  shareInfo = { mode: S.mode, level: S.level, start: S.start, moves, par: p, stars, time: t };
  recap = buildRecap(shareInfo);
  open('#shWin');
}
$('#wNext').addEventListener('click', () => {
  audio(); close(); lcdMsg = null;
  if (S.mode === 'level') { if (S.level < LEVELS) { load('level', S.level + 1); boot(); } else openLevels(); }
  else { load('random'); boot(); }
});
$('#wReplay').addEventListener('click', () => {
  audio(); close(); lcdMsg = null;
  S.state = S.start; S.hist = []; S.hints = 0; S.solved = false; S.elapsed = 0; hintCell = -1; t0 = performance.now(); save(); boot();
});

/* ================= sharing ================= */
function linkFor(info) {
  return info.mode === 'level' ? `${GAME_URL}#l=${info.level}` : `${GAME_URL}#p=${info.start.toString(36)}`;
}
function roundRect(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); }
function starPath(c, cx, cy, R) {
  c.beginPath();
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? R * .45 : R; c[k ? 'lineTo' : 'moveTo'](cx + rr * Math.cos(a), cy + rr * Math.sin(a)); }
  c.closePath();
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
  const head = info.mode === 'level' ? `LEVEL ${info.level}` : info.mode === 'challenge' ? 'CHALLENGE' : 'RANDOM';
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
  c.fillStyle = '#fff1cf'; c.font = F(900, 50); c.textAlign = 'center';
  c.fillText(`Switched off in ${info.moves} move${info.moves === 1 ? '' : 's'}`, 540, 1110);
  for (let k = 0; k < 3; k++) { starPath(c, 470 + k * 70, 1152, 24); c.fillStyle = k < info.stars ? '#ffb02e' : 'rgba(255,255,255,.22)'; c.fill(); }
  c.font = F(700, 30); c.fillStyle = 'rgba(232,238,252,.8)'; c.fillText(`time ${fmtTime(info.time)}`, 540, 1210);
  c.font = F(800, 34); c.fillStyle = '#ffb02e'; c.fillText('Your turn → ' + GAME_URL.replace(/^https?:\/\//, ''), 540, 1300);
  return new Promise(res => cv.toBlob(res, 'image/png'));
}
const toastEl = $('#toast');
function toast(t) { toastEl.textContent = t; toastEl.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.classList.remove('show'), 2200); }
async function shareLink(text, url, blob, fname) {
  const file = blob && new File([blob], fname, { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Glowbox', text, url });
  } catch (e) { if (e?.name === 'AbortError') return; }
  if (blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = fname; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  try { await navigator.clipboard.writeText(text); toast('Link copied'); } catch { toast(url); }
}
$('#wShare').addEventListener('click', async () => {
  if (!shareInfo) return;
  const url = linkFor(shareInfo), i = shareInfo;
  const what = i.mode === 'level' ? `Glowbox level ${i.level}` : 'this Glowbox puzzle';
  const text = `I switched off ${what} in ${i.moves} move${i.moves === 1 ? '' : 's'} (par ${i.par}). Same puzzle, your turn: ${url}`;
  await shareLink(text, url, recap ? await recap : null, 'glowbox-score.png');
});
$('#bShareApp').addEventListener('click', () => shareLink(`Glowbox: tap a key, it flips with its neighbours, switch every light off. ${GAME_URL}`, GAME_URL, null));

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
    if (h[1] === 'l') { const n = Math.max(1, Math.min(LEVELS, parseInt(h[2], 10) || 1)); load('level', n); }
    else { const b = parseInt(h[2], 36) & ((1 << 25) - 1); if (b && solve(b) !== null) load('challenge', 0, b); else load('level', S.unlocked); }
  } else if (g && typeof g.start === 'number' && g.start) {
    Object.assign(S, { mode: g.mode, level: g.level, start: g.start, state: g.state, hist: g.hist || [], hints: g.hints || 0, elapsed: g.elapsed || 0, solved: !!g.solved });
    if (S.solved) load(S.mode === 'level' ? 'level' : 'random', S.mode === 'level' ? Math.min(LEVELS, S.level + (S.level < S.unlocked ? 1 : 0)) : 0);
  } else load('level', 1);
  t0 = performance.now();
  fit(); render(); boot();
  if (!store.get('seenHelp', false)) { store.set('seenHelp', true); setTimeout(() => open('#shHelp'), 700); }
})();
