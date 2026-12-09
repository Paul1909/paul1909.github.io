'use strict';
/* Nonogram Studio: play, draw, solve and print nonograms. Everything runs offline. */

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All games in the repo share one localStorage, so every key gets this app's prefix.
const APP = 'nonogram-studio';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); return true; } catch { return false; } },
};
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const SHORT_URL = GAME_URL.replace(/^https?:\/\//, '').replace(/\/$/, '');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const MAX = 200;
const LEVEL_NAMES = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
const fmtTime = t => { t = Math.floor(t); const h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = t % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s).padStart(2, '0'); };
const slugify = s => (s || 'nonogram').toLowerCase().normalize('NFD').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'nonogram';

// ---------- settings ----------
const settings = Object.assign({
  autoCross: true, mistakes: false, sound: true, vibrate: true,
  paper: /^(en-US|en-CA|es-MX|fr-CA)/.test(navigator.language || '') ? 'letter' : 'a4',
}, store.get('settings', {}));
const saveSettings = () => store.set('settings', settings);

// ---------- toast, sound, vibration ----------
let toastT;
function toast(msg, ms = 2400) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), ms);
}
let actx = null;
function audio() {
  if (!settings.sound) return null;
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch { actx = null; }
  return actx;
}
function beep(freq, dur = .05, type = 'triangle', vol = .05, when = 0) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + when, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + .02);
}
const tick = v => beep(v === 1 ? 440 : v === 2 ? 620 : 300, .045);
const buzz = ms => { if (settings.vibrate) try { navigator.vibrate?.(ms); } catch {} };
function fanfare() { [523, 659, 784, 1047].forEach((f, i) => beep(f, .22, 'triangle', .07, i * .09)); }

// ---------- encoding (links and storage) ----------
function toB64(bytes) { let s = ''; for (const b of bytes) s += String.fromCharCode(b); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function fromB64(str) { const s = atob(str.replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(s, c => c.charCodeAt(0)); }
function packBits(grid) { const out = new Uint8Array(Math.ceil(grid.length / 8)); for (let i = 0; i < grid.length; i++) if (grid[i] === 1) out[i >> 3] |= 1 << (i & 7); return toB64(out); }
function unpackBits(s, n) { const b = fromB64(s), g = new Uint8Array(n); for (let i = 0; i < n; i++) g[i] = (b[i >> 3] >> (i & 7)) & 1; return g; }
function packState(st) { let out = '', i = 0; while (i < st.length) { const v = st[i]; let j = i; while (j < st.length && st[j] === v) j++; out += v + (j - i).toString(36) + '.'; i = j; } return out; }
function unpackState(s, n) { const st = new Uint8Array(n); let i = 0; for (const part of (s || '').split('.')) { if (!part) continue; const v = +part[0], c = parseInt(part.slice(1), 36); st.fill(v, i, Math.min(n, i + c)); i += c; } return st; }

// ---------- puzzles ----------
let seq = 0;
const newId = () => Date.now().toString(36) + (seq++).toString(36) + Math.random().toString(36).slice(2, 5);
function makePuzzle(o) {
  const p = {
    id: o.id || newId(), title: o.title || 'Nonogram', w: o.w, h: o.h, grid: Uint8Array.from(o.grid),
    unique: o.unique ?? null, level: o.level || null, source: o.source || 'random', created: o.created || Date.now(),
    state: o.state ? Uint8Array.from(o.state) : new Uint8Array(o.w * o.h), time: o.time || 0, hints: o.hints || 0,
    solved: !!o.solved, revealed: !!o.revealed, updated: o.updated || Date.now(),
  };
  const c = NG.cluesOf(p.grid, p.w, p.h); p.rows = c.rows; p.cols = c.cols;
  return p;
}
const serialize = p => ({ id: p.id, t: p.title, w: p.w, h: p.h, g: packBits(p.grid), u: p.unique, lv: p.level, src: p.source, cr: p.created, st: packState(p.state), tm: Math.round(p.time), hi: p.hints, sv: p.solved ? 1 : 0, rv: p.revealed ? 1 : 0, up: p.updated });
const deserialize = o => makePuzzle({ id: o.id, title: o.t, w: o.w, h: o.h, grid: unpackBits(o.g, o.w * o.h), unique: o.u, level: o.lv, source: o.src, created: o.cr, state: unpackState(o.st, o.w * o.h), time: o.tm, hints: o.hi, solved: o.sv, revealed: o.rv, updated: o.up });
const levelLabel = p => p.source === 'sample' ? 'Starter pack' : p.source === 'made' ? 'Made by you' : p.source === 'clues' ? 'From clues' : p.source === 'shared' ? 'Shared with you' : LEVEL_NAMES[p.level] || '';
function puzzleLink(p) { return GAME_URL + '#p=' + p.w + 'x' + p.h + '.' + packBits(p.grid) + '.' + encodeURIComponent(p.title || ''); }
function parseLink(hash) {
  const m = /^#p=(\d+)x(\d+)\.([\w-]+)\.?(.*)$/.exec(hash || ''); if (!m) return null;
  const w = +m[1], h = +m[2]; if (!(w >= 1 && h >= 1 && w <= MAX && h <= MAX)) return null;
  try { return { w, h, grid: unpackBits(m[3], w * h), title: decodeURIComponent(m[4] || '') || 'Shared puzzle' }; } catch { return null; }
}

// Starter pack: small hand-made pictures, each with exactly one answer.
const SAMPLES = [
  ['Heart', '.##....##.|####..####|##########|##########|.########.|..######..|...####...|....##....'],
  ['Smiley', '..#####..|.#######.|##.###.##|##.###.##|#########|#.#####.#|##.....##|.###.###.|..#####..'],
  ['Mushroom', '....###....|..#######..|.##.###.##.|###.###.###|###########|#.#######.#|....#.#....|....#.#....|....###....'],
  ['Duck', '...###......|..#####.....|..##.##.....|######......|..####......|..#####..##.|.##########.|.##########.|..########..|...######...'],
  ['Sailboat', '.....#......|.....##.....|.....###....|.....####...|.....#####..|.....######.|.....#......|############|.##########.|..########..|.##..##..##.'],
  ['Cat', '.#........#.|.##......##.|.###....###.|.##########.|############|##..####..##|##.#.##.#.##|############|#####..#####|.####..####.|..########..|...######...'],
  ['Rocket', '....#....|...###...|..##.##..|..#...#..|..##.##..|..#####..|..#####..|..#####..|.#######.|##.###.##|#..###..#|...#.#...|..#...#..|...#.#...'],
];
function sampleGrid(i) { const rows = SAMPLES[i][1].split('|'), w = rows[0].length, h = rows.length; const g = new Uint8Array(w * h); rows.forEach((r, y) => [...r].forEach((c, x) => g[y * w + x] = c === '#' ? 1 : 0)); return { w, h, grid: g }; }
function samplePuzzle(i) { return makePuzzle(Object.assign(sampleGrid(i), { id: 'sample-' + i, title: SAMPLES[i][0], source: 'sample', unique: true })); }

// ---------- library ----------
let lib = store.get('lib', []);
function persistLib() {
  for (let tries = 0; tries < 30; tries++) {
    if (store.set('lib', lib)) return true;
    // storage full: drop the oldest finished puzzle and try again
    const old = lib.map((x, i) => [x, i]).filter(([x]) => x.sv).sort((a, b) => (a[0].up || 0) - (b[0].up || 0))[0];
    if (!old) break;
    lib.splice(old[1], 1);
  }
  toast('Phone storage is full: delete a few puzzles in My puzzles');
  return false;
}
function libSave(p) {
  p.updated = Date.now();
  const s = serialize(p), i = lib.findIndex(x => x.id === p.id);
  if (i >= 0) lib[i] = s; else lib.unshift(s);
  if (lib.length > 300) lib = lib.slice(0, 300);
  persistLib(); updateLibCount();
}
const libGet = id => { const o = lib.find(x => x.id === id); return o ? deserialize(o) : null; };
function libDelete(id) { lib = lib.filter(x => x.id !== id); persistLib(); updateLibCount(); }
function updateLibCount() { const n = lib.filter(x => x.src !== 'sample').length; $('#libCount').textContent = n ? n : ''; }

// ---------- colours (read from CSS so dark mode just works) ----------
let C = {};
function readColors() {
  const cs = getComputedStyle(document.documentElement), v = n => cs.getPropertyValue('--' + n).trim();
  C = { bg: v('bg'), paper: v('paper'), panel: v('panel'), line: v('line'), line2: v('line2'), ink: v('ink'), muted: v('muted'), faint: v('faint'), acc: v('acc'), cross: v('cross'), warn: v('warn'), band: v('band'), hl: v('hl'), good: v('good') };
}
readColors();

// ---------- line status (which clues are done) ----------
function lineStatus(clue, get, n) {
  const k = clue.length, mask = new Uint8Array(k), r = [];
  let run = 0;
  for (let i = 0; i < n; i++) { if (get(i) === 1) run++; else if (run) { r.push(run); run = 0; } }
  if (run) r.push(run);
  if (NG.sameClue(r, clue)) { mask.fill(1); return { mask, all: true }; }
  // blocks closed off from the left edge, then from the right edge
  let i = 0, j = 0;
  while (i < n && j < k) {
    const v = get(i); if (v === 2) { i++; continue; } if (v !== 1) break;
    const s = i; while (i < n && get(i) === 1) i++;
    if (i < n && get(i) !== 2) break;
    if (i - s === clue[j]) mask[j++] = 1; else break;
  }
  let a = n - 1, b = k - 1;
  while (a >= 0 && b >= j) {
    const v = get(a); if (v === 2) { a--; continue; } if (v !== 1) break;
    const e = a; while (a >= 0 && get(a) === 1) a--;
    if (a >= 0 && get(a) !== 2) break;
    if (e - a === clue[b]) mask[b--] = 1; else break;
  }
  return { mask, all: false };
}

// =====================================================================
// Board: canvas grid with clues, zoom, pan and drag-painting.
// modes: 'play' (cells 0 blank, 1 filled, 2 cross), 'edit' (0/1), 'view' (0/1, read-only)
// =====================================================================
const boards = [];
class Board {
  constructor(canvas, mode, note) {
    this.c = canvas; this.ctx = canvas.getContext('2d'); this.mode = mode; this.noteEl = note;
    this.w = 0; this.h = 0; this.cells = null; this.rows = []; this.cols = [];
    this.s = 20; this.ox = 0; this.oy = 0; this.fitted = true; this.vw = 1; this.vh = 1;
    this.tool = mode === 'edit' ? 'pen' : 'fill';
    this.hist = []; this.fwd = []; this.pointers = new Map();
    this.stroke = null; this.pinch = null; this.pan = null; this.hover = null;
    this.flash = null; this.flashLine = null; this.mark = null; this.solution = null; this.showMistakes = false;
    this.slot = .82; this.rMax = 1; this.cMax = 1; this.doneR = []; this.doneC = []; this.allDone = false;
    this.onChange = () => {}; this.afterStroke = null; this.onStrokeStart = null; this.onLive = null;
    this.bind();
    new ResizeObserver(() => this.resize()).observe(canvas.parentElement);
    boards.push(this);
  }
  load(w, h, cells, rows, cols) {
    this.w = w; this.h = h; this.cells = cells; this.hist = []; this.fwd = [];
    this.mark = null; this.flash = null; this.flashLine = null; this.stroke = null;
    this.setClues(rows, cols, true);
  }
  setClues(rows, cols, refit) {
    this.rows = rows; this.cols = cols;
    this.rMax = Math.max(1, ...rows.map(r => r.length || 1));
    this.cMax = Math.max(1, ...cols.map(c => c.length || 1));
    this.computeDone();
    this.resize(true);
    if (refit || this.fitted) this.fit(); else { this.clampView(); this.draw(); }
  }
  resize(quiet) {
    const r = this.c.parentElement.getBoundingClientRect(), dpr = Math.min(3, window.devicePixelRatio || 1);
    if (!r.width || !r.height) return;
    const changed = Math.abs(r.width - this.vw) > .5 || Math.abs(r.height - this.vh) > .5;
    this.vw = r.width; this.vh = r.height; this.dpr = dpr;
    this.c.width = Math.round(r.width * dpr); this.c.height = Math.round(r.height * dpr);
    if (quiet) return;
    if (this.fitted || changed) { if (this.fitted) this.fit(); else { this.clampView(); this.draw(); } } else this.draw();
  }
  units() { return [this.rMax * this.slot + this.w, this.cMax * this.slot + this.h]; }
  fitScale() { const [W, H] = this.units(); return Math.max(1, Math.min((this.vw - 12) / W, (this.vh - 12) / H)); }
  get minS() { return Math.min(this.fitScale(), 6); }
  get maxS() { return Math.max(this.fitScale(), 64); }
  // whole puzzle on screen; big grids instead open zoomed in at the top-left corner so the clues are readable
  fit(overview) {
    if (!this.w) return;
    const f = this.fitScale(); this.fitted = true;
    if (!overview && this.mode !== 'view' && f < 11 && this.vw > 100) {
      this.s = 18; this.ox = 6; this.oy = 6; this.clampView(); this.draw();
      this.note('Big grid: pinch out or tap ⤢ to see it all');
      return;
    }
    this.s = Math.min(f, 72);
    const [W, H] = this.units();
    this.ox = (this.vw - W * this.s) / 2; this.oy = (this.vh - H * this.s) / 2;
    this.draw();
    if (this.s < 13 && this.vw > 100 && this.noteEl && this.mode !== 'view') this.note('Pinch or tap + to zoom in · two fingers to move');
  }
  clampView() {
    const [W, H] = this.units(), cw = W * this.s, ch = H * this.s;
    this.ox = cw <= this.vw ? (this.vw - cw) / 2 : clamp(this.ox, this.vw - cw - 12, 12);
    this.oy = ch <= this.vh ? (this.vh - ch) / 2 : clamp(this.oy, this.vh - ch - 12, 12);
  }
  zoomAt(f, px, py) {
    if (!this.w) return;
    const ns = clamp(this.s * f, this.minS, this.maxS);
    this.ox = px - (px - this.ox) * ns / this.s; this.oy = py - (py - this.oy) * ns / this.s;
    this.s = ns; this.fitted = false; this.clampView(); this.draw();
  }
  zoomStep(d) { if (d === 0) { this.fit(true); this.fitted = false; return; } this.zoomAt(d > 0 ? 1.4 : 1 / 1.4, this.vw / 2, this.vh / 2); }
  note(text) { if (!this.noteEl) return; this.noteEl.textContent = text; this.noteEl.classList.add('show'); clearTimeout(this.noteT); this.noteT = setTimeout(() => this.noteEl.classList.remove('show'), 2600); }
  geo() {
    const s = this.s, cw = this.rMax * this.slot * s, ch = this.cMax * this.slot * s;
    const gx = this.ox + cw, gy = this.oy + ch;
    // clue bands stick to the screen edge when the grid is scrolled under them
    const bandX = Math.min(Math.max(this.ox, 0), gx + this.w * s - cw);
    const bandY = Math.min(Math.max(this.oy, 0), gy + this.h * s - ch);
    return { s, cw, ch, gx, gy, bandX, bandY };
  }
  cellAt(px, py, loose) {
    const g = this.geo();
    let x = Math.floor((px - g.gx) / g.s), y = Math.floor((py - g.gy) / g.s);
    if (loose) return { x: clamp(x, 0, this.w - 1), y: clamp(y, 0, this.h - 1) };
    if (px < g.bandX + g.cw || py < g.bandY + g.ch) return null;
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return null;
    return { x, y };
  }
  computeDone() {
    if (this.mode !== 'play' || !this.cells) { this.allDone = false; return; }
    const w = this.w, h = this.h, c = this.cells; let all = true;
    this.doneR = this.rows.map((cl, y) => { const r = lineStatus(cl, i => c[y * w + i], w); if (!r.all) all = false; return r; });
    this.doneC = this.cols.map((cl, x) => { const r = lineStatus(cl, i => c[i * w + x], h); if (!r.all) all = false; return r; });
    this.allDone = all;
  }
  draw() { if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; this.render(); }); }

  render() {
    const ctx = this.ctx, dpr = this.dpr || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = this.mode === 'view' ? C.panel : C.bg; ctx.fillRect(0, 0, this.vw, this.vh);
    if (!this.w) return;
    const g = this.geo(), s = g.s, W = this.w, H = this.h, cells = this.cells;
    const x0 = Math.max(0, Math.floor((Math.max(0, g.bandX + g.cw) - g.gx) / s)), x1 = Math.min(W, Math.ceil((this.vw - g.gx) / s));
    const y0 = Math.max(0, Math.floor((Math.max(0, g.bandY + g.ch) - g.gy) / s)), y1 = Math.min(H, Math.ceil((this.vh - g.gy) / s));
    ctx.fillStyle = C.paper; ctx.fillRect(g.gx, g.gy, W * s, H * s);
    // the row and column under the finger
    const hl = this.stroke ? this.stroke.cur : this.hover;
    if (hl) { ctx.fillStyle = C.hl; ctx.fillRect(g.gx, g.gy + hl.y * s, W * s, s); ctx.fillRect(g.gx + hl.x * s, g.gy, s, H * s); }
    if (this.flashLine) {
      ctx.fillStyle = C.hl; const f = this.flashLine;
      if (f.row) ctx.fillRect(g.gx, g.gy + f.i * s, W * s, s); else ctx.fillRect(g.gx + f.i * s, g.gy, s, H * s);
    }
    const pad = s >= 12 ? Math.max(1, s * .07) : s >= 5 ? .5 : 0, sol = this.solution, mis = this.showMistakes && sol && this.mode === 'play';
    const crossCells = [];
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
      const i = y * W + x, v = cells[i];
      if (this.mark && this.mark[i]) { ctx.fillStyle = C.warn; ctx.globalAlpha = .45; ctx.fillRect(g.gx + x * s, g.gy + y * s, s, s); ctx.globalAlpha = 1; }
      if (v === 1) {
        ctx.fillStyle = mis && !sol[i] ? C.cross : C.ink;
        ctx.fillRect(g.gx + x * s + pad, g.gy + y * s + pad, s - 2 * pad, s - 2 * pad);
      } else if (v === 2) crossCells.push(x, y, mis && sol[i]);
    }
    if (crossCells.length) {
      const r = s * .22;
      for (const bad of [false, true]) {
        ctx.beginPath();
        for (let k = 0; k < crossCells.length; k += 3) {
          if (!!crossCells[k + 2] !== bad) continue;
          const cx = g.gx + (crossCells[k] + .5) * s, cy = g.gy + (crossCells[k + 1] + .5) * s;
          if (s >= 7) { ctx.moveTo(cx - r, cy - r); ctx.lineTo(cx + r, cy + r); ctx.moveTo(cx + r, cy - r); ctx.lineTo(cx - r, cy + r); }
          else ctx.rect(cx - .6, cy - .6, 1.2, 1.2);
        }
        ctx.strokeStyle = bad ? C.cross : C.muted; ctx.lineWidth = Math.max(1, s * .075); ctx.lineCap = 'round'; ctx.stroke();
      }
    }
    if (this.flash) {
      ctx.strokeStyle = C.cross; ctx.lineWidth = Math.max(2, s * .12);
      for (const i of this.flash) { const x = i % W, y = (i - x) / W; ctx.strokeRect(g.gx + x * s + 1, g.gy + y * s + 1, s - 2, s - 2); }
    }
    // grid lines
    ctx.lineCap = 'butt';
    if (s >= 4) {
      ctx.beginPath();
      for (let x = x0; x <= x1; x++) if (x % 5) { const X = Math.round(g.gx + x * s) + .5; ctx.moveTo(X, g.gy + y0 * s); ctx.lineTo(X, g.gy + y1 * s); }
      for (let y = y0; y <= y1; y++) if (y % 5) { const Y = Math.round(g.gy + y * s) + .5; ctx.moveTo(g.gx + x0 * s, Y); ctx.lineTo(g.gx + x1 * s, Y); }
      ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.stroke();
    }
    ctx.beginPath();
    for (let x = Math.ceil(x0 / 5) * 5; x <= x1; x += 5) { const X = Math.round(g.gx + x * s); ctx.moveTo(X, g.gy + y0 * s); ctx.lineTo(X, g.gy + y1 * s); }
    for (let y = Math.ceil(y0 / 5) * 5; y <= y1; y += 5) { const Y = Math.round(g.gy + y * s); ctx.moveTo(g.gx + x0 * s, Y); ctx.lineTo(g.gx + x1 * s, Y); }
    ctx.strokeStyle = C.line2; ctx.lineWidth = Math.max(1, Math.min(2, s * .09)); ctx.stroke();
    ctx.strokeStyle = C.ink; ctx.lineWidth = 2; ctx.strokeRect(g.gx, g.gy, W * s, H * s);
    this.renderBands(g, x0, x1, y0, y1, hl);
  }
  renderBands(g, x0, x1, y0, y1, hl) {
    const ctx = this.ctx, s = g.s, slot = this.slot * s, W = this.w, H = this.h;
    const play = this.mode === 'play';
    const fontFor = n => Math.min(s * .58, slot * .95 / (String(n).length * .62));
    // top band (column clues), clipped so numbers never spill onto the grid
    ctx.save(); ctx.beginPath(); ctx.rect(g.gx - 1, g.bandY, W * s + 2, g.ch); ctx.clip();
    ctx.fillStyle = C.bg; ctx.fillRect(g.gx - 1, g.bandY, W * s + 2, g.ch);
    for (let x = x0; x < x1; x++) {
      const X = g.gx + x * s;
      if (x % 2 === 0) { ctx.fillStyle = C.band; ctx.fillRect(X, g.bandY, s, g.ch); }
      if ((hl && hl.x === x) || (this.flashLine && !this.flashLine.row && this.flashLine.i === x)) { ctx.fillStyle = C.hl; ctx.fillRect(X, g.bandY, s, g.ch); }
      const clue = this.cols[x].length ? this.cols[x] : [0], done = play && this.doneC[x];
      clue.forEach((n, i) => {
        const f = fontFor(n); if (f < 5) return;
        const cy = g.bandY + g.ch - (clue.length - i - .5) * slot;
        ctx.fillStyle = !n || (done && (done.all || done.mask[i])) ? C.faint : C.ink;
        ctx.font = `600 ${f}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(n, X + s / 2, cy + f * .04);
      });
    }
    ctx.restore();
    // left band (row clues)
    ctx.save(); ctx.beginPath(); ctx.rect(g.bandX, g.gy - 1, g.cw, H * s + 2); ctx.clip();
    ctx.fillStyle = C.bg; ctx.fillRect(g.bandX, g.gy - 1, g.cw, H * s + 2);
    for (let y = y0; y < y1; y++) {
      const Y = g.gy + y * s;
      if (y % 2 === 0) { ctx.fillStyle = C.band; ctx.fillRect(g.bandX, Y, g.cw, s); }
      if ((hl && hl.y === y) || (this.flashLine && this.flashLine.row && this.flashLine.i === y)) { ctx.fillStyle = C.hl; ctx.fillRect(g.bandX, Y, g.cw, s); }
      const clue = this.rows[y].length ? this.rows[y] : [0], done = play && this.doneR[y];
      clue.forEach((n, i) => {
        const f = fontFor(n); if (f < 5) return;
        const cx = g.bandX + g.cw - (clue.length - i - .5) * slot;
        ctx.fillStyle = !n || (done && (done.all || done.mask[i])) ? C.faint : C.ink;
        ctx.font = `600 ${f}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(n, cx, Y + s / 2 + f * .04);
      });
    }
    ctx.restore();
    // band edges and the corner: size, or the length of the current drag
    ctx.strokeStyle = C.line2; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(g.gx, g.bandY + g.ch - .5); ctx.lineTo(g.gx + W * s, g.bandY + g.ch - .5);
    ctx.moveTo(g.bandX + g.cw - .5, g.gy); ctx.lineTo(g.bandX + g.cw - .5, g.gy + H * s); ctx.stroke();
    ctx.fillStyle = C.bg; ctx.fillRect(g.bandX, g.bandY, g.cw, g.ch);
    const len = this.stroke && this.stroke.axis ? this.stroke.len : 0;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (len) {
      const f = Math.min(g.ch * .7, g.cw * .55, 44);
      ctx.fillStyle = C.acc; ctx.font = `800 ${f}px system-ui, sans-serif`; ctx.fillText(len, g.bandX + g.cw / 2, g.bandY + g.ch / 2);
    } else {
      const f = Math.min(g.ch * .3, g.cw * .22, 15);
      if (f >= 7) { ctx.fillStyle = C.faint; ctx.font = `600 ${f}px system-ui, sans-serif`; ctx.fillText(`${W}×${H}`, g.bandX + g.cw / 2, g.bandY + g.ch / 2); }
    }
  }

  // ----- input -----
  bind() {
    const c = this.c;
    c.addEventListener('pointerdown', e => this.down(e));
    c.addEventListener('pointermove', e => this.move(e));
    c.addEventListener('pointerup', e => this.up(e));
    c.addEventListener('pointercancel', e => { this.cancelStroke(); this.up(e); });
    c.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && this.hover) { this.hover = null; this.draw(); } });
    c.addEventListener('wheel', e => { e.preventDefault(); const r = c.getBoundingClientRect(); this.zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0015)), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
    c.addEventListener('contextmenu', e => e.preventDefault());
  }
  pos(e) { const r = this.c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  down(e) {
    if (!this.w) return;
    try { this.c.setPointerCapture(e.pointerId); } catch {}
    const p = this.pos(e); this.pointers.set(e.pointerId, p);
    if (this.pointers.size === 2) {
      this.cancelStroke(); this.pan = null;
      const [a, b] = [...this.pointers.values()];
      this.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, m: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, s: this.s, ox: this.ox, oy: this.oy };
      return;
    }
    if (this.pointers.size > 2 || this.pinch) return;
    const cell = this.mode === 'view' || (e.pointerType === 'mouse' && e.button === 1) ? null : this.cellAt(p.x, p.y);
    if (!cell) { this.pan = p; return; }
    this.beginStroke(cell, e.pointerType === 'mouse' && e.button === 2);
  }
  move(e) {
    const p = this.pos(e);
    if (!this.pointers.has(e.pointerId)) {
      if (e.pointerType === 'mouse' && this.mode !== 'view') { const c = this.cellAt(p.x, p.y); if ((c && c.x) !== (this.hover && this.hover.x) || (c && c.y) !== (this.hover && this.hover.y)) { this.hover = c; this.draw(); } }
      return;
    }
    this.pointers.set(e.pointerId, p);
    if (this.pinch) {
      if (this.pointers.size < 2) return;
      const [a, b] = [...this.pointers.values()], pi = this.pinch;
      const d = Math.hypot(a.x - b.x, a.y - b.y), m = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const ns = clamp(pi.s * d / pi.d, this.minS, this.maxS);
      this.ox = m.x - (pi.m.x - pi.ox) * ns / pi.s; this.oy = m.y - (pi.m.y - pi.oy) * ns / pi.s;
      this.s = ns; this.fitted = false; this.clampView(); this.draw();
      return;
    }
    if (this.pan) { this.ox += p.x - this.pan.x; this.oy += p.y - this.pan.y; this.pan = p; this.fitted = false; this.clampView(); this.draw(); return; }
    if (this.stroke) this.moveStroke(this.cellAt(p.x, p.y, true));
  }
  up(e) {
    this.pointers.delete(e.pointerId);
    if (this.pinch) { if (!this.pointers.size) this.pinch = null; return; }
    if (!this.pointers.size) { if (this.stroke) this.endStroke(); this.pan = null; }
  }
  beginStroke(cell, alt) {
    const i = cell.y * this.w + cell.x, cur = this.cells[i];
    let tool = this.tool;
    if (alt) tool = this.mode === 'edit' ? 'erase' : 'cross';
    let target;
    if (this.mode === 'edit') target = tool === 'erase' ? 0 : cur === 1 ? 0 : 1;
    else if (tool === 'fill') target = cur === 1 ? 0 : 1;
    else target = cur === 2 ? 0 : 2;
    const from = target === 0 ? cur : 0;            // a drag only changes cells like the first one, or blank ones
    this.stroke = { x0: cell.x, y0: cell.y, axis: null, target, can: v => v === from, changed: new Map([[i, cur]]), len: 1, cur: cell };
    this.cells[i] = target; this.flash = null; this.flashLine = null;
    this.computeDone(); this.onStrokeStart?.(target); this.onLive?.(); this.draw();
  }
  moveStroke(cell) {
    const st = this.stroke;
    if (cell.x === st.cur.x && cell.y === st.cur.y) return;
    st.cur = cell;
    if (!st.axis) { if (cell.x === st.x0 && cell.y === st.y0) return; st.axis = Math.abs(cell.x - st.x0) >= Math.abs(cell.y - st.y0) ? 'x' : 'y'; }
    const a = st.axis === 'x' ? cell.x : cell.y, a0 = st.axis === 'x' ? st.x0 : st.y0, lo = Math.min(a, a0), hi = Math.max(a, a0);
    const seg = new Set(); for (let k = lo; k <= hi; k++) seg.add(st.axis === 'x' ? st.y0 * this.w + k : k * this.w + st.x0);
    const first = st.y0 * this.w + st.x0;
    for (const [i, old] of st.changed) if (i !== first && !seg.has(i)) { this.cells[i] = old; st.changed.delete(i); }
    for (const i of seg) if (!st.changed.has(i) && st.can(this.cells[i])) { st.changed.set(i, this.cells[i]); this.cells[i] = st.target; }
    st.len = hi - lo + 1;
    this.computeDone(); this.onLive?.(); this.draw();
  }
  endStroke() {
    const st = this.stroke; this.stroke = null;
    const ch = [...st.changed].map(([i, o]) => [i, o, this.cells[i]]).filter(c => c[1] !== c[2]);
    if (ch.length) {
      this.computeDone();
      if (this.afterStroke) { const extra = this.afterStroke(ch); if (extra.length) { ch.push(...extra); this.computeDone(); } }
      this.push(ch); this.onChange(ch);
    }
    this.draw();
  }
  cancelStroke() {
    if (!this.stroke) return;
    for (const [i, o] of this.stroke.changed) this.cells[i] = o;
    this.stroke = null; this.computeDone(); this.onLive?.(); this.draw();
  }
  push(ch) { this.hist.push(ch); if (this.hist.length > 400) this.hist.shift(); this.fwd = []; }
  apply(ch) { for (const [i, , v] of ch) this.cells[i] = v; this.push(ch); this.computeDone(); this.onChange(ch); this.draw(); }
  undo() {
    const ch = this.hist.pop(); if (!ch) return false;
    for (let k = ch.length - 1; k >= 0; k--) this.cells[ch[k][0]] = ch[k][1];
    this.fwd.push(ch); this.computeDone(); this.onChange(null); this.draw(); return true;
  }
  redo() {
    const ch = this.fwd.pop(); if (!ch) return false;
    for (const [i, , v] of ch) this.cells[i] = v;
    this.hist.push(ch); this.computeDone(); this.onChange(null); this.draw(); return true;
  }
  flashCells(list, ms = 2200) { this.flash = list; this.draw(); clearTimeout(this.flashT); this.flashT = setTimeout(() => { this.flash = null; this.flashLine = null; this.draw(); }, ms); }
  // make sure a cell is on screen (for hints on big zoomed-in grids)
  reveal(i) {
    const x = i % this.w, y = (i - x) / this.w, g = this.geo();
    const px = g.gx + (x + .5) * g.s, py = g.gy + (y + .5) * g.s;
    if (px < g.bandX + g.cw || px > this.vw || py < g.bandY + g.ch || py > this.vh) {
      this.ox += (g.bandX + g.cw + this.vw) / 2 - px; this.oy += (g.bandY + g.ch + this.vh) / 2 - py;
      this.fitted = false; this.clampView(); this.draw();
    }
  }
}

matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { readColors(); boards.forEach(b => b.draw()); });

// =====================================================================
// Background worker (solving and generating without freezing the page)
// =====================================================================
let worker = null, jobId = 0;
const jobs = new Map();
function getWorker() {
  if (worker) return worker;
  try {
    worker = new Worker('worker.js');
    worker.onmessage = e => {
      const j = jobs.get(e.data.id); if (!j) return;
      if ('progress' in e.data) { j.onProgress?.(e.data.progress); return; }
      jobs.delete(e.data.id);
      e.data.ok ? j.res(e.data.out) : j.rej(new Error(e.data.error));
    };
    worker.onerror = () => { for (const j of jobs.values()) j.rej(new Error('worker failed')); jobs.clear(); worker = null; };
  } catch { worker = null; }
  return worker;
}
function runHere(cmd, args) {   // fallback when workers aren't available
  if (cmd === 'solve') {
    const r = NG.solve(args.w, args.h, args.rows, args.cols, { maxNodes: 60000, deadline: Date.now() + 15000 });
    return { status: r.status, lineSolvable: r.lineSolvable, solution: r.solution && Array.from(r.solution), diff: r.diff && Array.from(r.diff) };
  }
  return Array.from({ length: args.count || 1 }, () => { const r = NG.generate(args.w, args.h, args.level, 0, args.ms || 10000); return { grid: Array.from(r.grid), unique: r.unique }; });
}
function work(cmd, args, onProgress) {
  const w = getWorker();
  if (!w) return new Promise(res => setTimeout(() => res(runHere(cmd, args)), 30));
  return new Promise((res, rej) => { const id = ++jobId; jobs.set(id, { res, rej, onProgress }); w.postMessage({ id, cmd, args }); });
}
function cancelWork() {
  if (worker) { worker.terminate(); worker = null; }
  for (const j of jobs.values()) j.rej(new Error('cancelled'));
  jobs.clear();
}
// Shows a "working" sheet if the job takes more than a moment.
function busy(text, promise, withProgress) {
  let sh = null, bar = null;
  const t = setTimeout(() => {
    sh = openSheet(`<h3>${esc(text)}</h3><div class="spinner">${'<i></i>'.repeat(9)}</div>
      ${withProgress ? '<div class="progress"><i></i></div>' : ''}
      <p class="hint" style="text-align:center">Big grids can take a few seconds.</p>
      <button class="btn wide" data-cancel>Cancel</button>`, { noClose: true });
    bar = $('.progress i', sh);
    $('[data-cancel]', sh).onclick = () => { cancelWork(); closeSheet(); };
  }, 250);
  const done = () => { clearTimeout(t); if (sh && sheetEl === sh) closeSheet(); };
  promise.then(done, done);
  return { promise, progress: f => { if (bar) bar.style.width = Math.round(f * 100) + '%'; } };
}

// =====================================================================
// Sheets (bottom pop-ups)
// =====================================================================
let sheetEl = null;
function openSheet(html, opts = {}) {
  closeSheet();
  const veil = document.createElement('div'); veil.className = 'veil';
  veil.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  if (!opts.noClose) veil.addEventListener('pointerdown', e => { if (e.target === veil) closeSheet(); });
  $('#sheetHost').appendChild(veil);
  sheetEl = veil;
  $$('[data-close]', veil).forEach(b => b.onclick = () => closeSheet());
  return veil;
}
function closeSheet() { if (!sheetEl) return false; sheetEl.remove(); sheetEl = null; return true; }
const closeX = '<button class="ib" data-close aria-label="Close">✕</button>';
function chips(name, options, value) {
  return `<div class="chips" data-chips="${name}">${options.map(([v, l]) => `<button class="chip${String(v) === String(value) ? ' on' : ''}" data-v="${esc(v)}">${esc(l)}</button>`).join('')}</div>`;
}
function bindChips(root, name, onPick) {
  const box = $(`[data-chips="${name}"]`, root);
  box.addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; $$('.chip', box).forEach(c => c.classList.toggle('on', c === b)); onPick(b.dataset.v); });
}
const ICON = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  restart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.5-5.8"/><path d="M4 4v5h5"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M7 8V3h10v5"/><rect x="3" y="8" width="18" height="9" rx="2"/><path d="M7 14h10v7H7z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v13M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
  pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M5 3h11l3 3v15H5z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/></svg>',
  photo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="15" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M21 17l-5-5-8 8"/></svg>',
  size: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 10h16M10 4v16"/></svg>',
  invert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg>',
  text: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 6h14M12 6v13"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
};
const menuItem = (act, icon, label, cls = '') => `<button data-act="${act}" class="${cls}">${ICON[icon]}${esc(label)}</button>`;

// =====================================================================
// Navigation (Android back gesture returns to the previous screen)
// =====================================================================
const VIEWS = ['home', 'play', 'editor', 'clues', 'library'];
let current = 'home';
function show(v, push = true) {
  const same = current === v;
  if (current === 'play' && v !== 'play') leavePlay();
  VIEWS.forEach(n => $('#v-' + n).hidden = n !== v);
  current = v;
  if (push && v !== 'home' && !same) history.pushState({ v }, '');
  if (v === 'play') enterPlay();
  if (v === 'library') renderLibrary();
  if (v === 'home') updateLibCount();
  boards.forEach(b => b.resize());
}
window.addEventListener('popstate', e => {
  if (closeSheet()) { history.pushState({ v: current }, ''); return; }
  let v = (e.state && e.state.v) || 'home';
  if ((v === 'play' && !game) || (v === 'editor' && !ed)) v = 'home';
  show(v, false);
});
$$('[data-back]').forEach(b => b.onclick = () => { if (history.state && history.state.v) history.back(); else show('home', false); });

// =====================================================================
// PLAY
// =====================================================================
let game = null, saveT = 0, wakeLock = null;
const playBoard = new Board($('#playCanvas'), 'play', $('#playNote'));
playBoard.onStrokeStart = v => { tick(v); buzz(8); };
playBoard.afterStroke = ch => {
  if (!settings.autoCross) return [];
  const extra = [], w = game.w, h = game.h, c = game.state, rows = new Set(), cols = new Set();
  for (const [i] of ch) { rows.add(Math.floor(i / w)); cols.add(i % w); }
  const crossIn = (idxs) => { for (const i of idxs) if (c[i] === 0) { extra.push([i, 0, 2]); c[i] = 2; } };
  for (const y of rows) if (playBoard.doneR[y] && playBoard.doneR[y].all) crossIn(Array.from({ length: w }, (_, x) => y * w + x));
  for (const x of cols) if (playBoard.doneC[x] && playBoard.doneC[x].all) crossIn(Array.from({ length: h }, (_, y) => y * w + x));
  return extra;
};
playBoard.onChange = () => { if (!game) return; saveSoon(); updatePlayButtons(); checkWin(); };

function startGame(p) {
  game = p;
  playBoard.load(p.w, p.h, p.state, p.rows, p.cols);
  playBoard.solution = p.grid; playBoard.showMistakes = settings.mistakes;
  playBoard.tool = 'fill'; $$('#playTool button').forEach(b => b.classList.toggle('on', b.dataset.tool === 'fill'));
  $('#playTitle').textContent = p.title;
  $('#playMeta').textContent = `${p.w}×${p.h}` + (levelLabel(p) ? ' · ' + levelLabel(p) : '');
  $('#playTime').textContent = fmtTime(p.time);
  libSave(p);
  show('play');
  updatePlayButtons();
}
function enterPlay() {
  if ('wakeLock' in navigator) navigator.wakeLock.request('screen').then(l => wakeLock = l).catch(() => {});
}
function leavePlay() {
  if (game) { clearTimeout(saveT); libSave(game); }
  try { wakeLock?.release(); } catch {} wakeLock = null;
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { if (game && current === 'play') libSave(game); }
  else if (current === 'play') enterPlay();
});
function saveSoon() { clearTimeout(saveT); saveT = setTimeout(() => game && libSave(game), 800); }
function updatePlayButtons() {
  $('#playUndo').disabled = !playBoard.hist.length; $('#playRedo').disabled = !playBoard.fwd.length;
  $('#playHint').disabled = !game || game.solved;
}
setInterval(() => {
  if (current !== 'play' || !game || game.solved || document.hidden || sheetEl) return;
  game.time++; $('#playTime').textContent = fmtTime(game.time);
  if (game.time % 15 === 0) libSave(game);
}, 1000);

function checkWin() {
  if (!game || game.solved || !playBoard.allDone) return;
  game.solved = true; game.updated = Date.now();
  // cross out everything left, so the picture stands out
  for (let i = 0; i < game.state.length; i++) if (game.state[i] === 0) game.state[i] = 2;
  libSave(game); playBoard.draw(); updatePlayButtons();
  fanfare(); buzz([20, 40, 30]);
  setTimeout(() => winSheet(game), 450);
}

$('#playTool').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  playBoard.tool = b.dataset.tool; $$('#playTool button').forEach(x => x.classList.toggle('on', x === b));
});
$('#playUndo').onclick = () => playBoard.undo();
$('#playRedo').onclick = () => playBoard.redo();
$('#playHint').onclick = () => hint();
$$('[data-zoom]').forEach(b => b.onclick = () => { const bd = current === 'editor' ? edBoard : playBoard; bd.zoomStep(+b.dataset.zoom); });

function mistakesOf(p) { const out = []; for (let i = 0; i < p.state.length; i++) if ((p.state[i] === 1 && !p.grid[i]) || (p.state[i] === 2 && p.grid[i])) out.push(i); return out; }
function hint() {
  const p = game; if (!p || p.solved) return;
  const wrong = mistakesOf(p);
  if (wrong.length) {
    p.hints++; playBoard.reveal(wrong[0]); playBoard.flashCells(wrong, 2600);
    toast(wrong.length === 1 ? '1 mistake, shown in red' : `${wrong.length} mistakes, shown in red`); buzz(30); saveSoon(); return;
  }
  // find the line where logic gives the most new cells from what's on the board now
  const w = p.w, h = p.h, st = p.state, val = v => v === 1 ? 1 : v === 2 ? 0 : -1;
  let best = null;
  const tryLine = (clue, idxs, row, k) => {
    const line = Int8Array.from(idxs, i => val(st[i])), r = NG.solveLine(clue, line); if (!r) return;
    const found = []; for (let j = 0; j < idxs.length; j++) if (line[j] < 0 && r[j] >= 0) found.push([idxs[j], r[j]]);
    if (found.length && (!best || found.length > best.found.length)) best = { found, row, k };
  };
  for (let y = 0; y < h; y++) tryLine(p.rows[y], Array.from({ length: w }, (_, x) => y * w + x), true, y);
  for (let x = 0; x < w; x++) tryLine(p.cols[x], Array.from({ length: h }, (_, y) => y * w + x), false, x);
  let i, v, msg;
  if (best) {
    // prefer a cell that gets filled (more useful than a cross)
    const pick = best.found.find(f => f[1] === 1) || best.found[0];
    i = pick[0]; v = pick[1] ? 1 : 2;
    msg = `${best.row ? 'Row' : 'Column'} ${best.k + 1}: this cell can be worked out from the clue`;
    playBoard.flashLine = { row: best.row, i: best.k };
  } else {
    const open = []; for (let j = 0; j < st.length; j++) if (st[j] === 0) open.push(j);
    if (!open.length) return;
    i = open[Math.floor(Math.random() * open.length)]; v = p.grid[i] ? 1 : 2;
    msg = 'No single line gives more away here, so this cell is revealed';
  }
  p.hints++;
  playBoard.apply([[i, st[i], v]]); playBoard.reveal(i); playBoard.flashCells([i], 2600);
  toast(msg, 3200);
}

$('#playMenu').onclick = () => {
  const p = game; if (!p) return;
  const sh = openSheet(`<h3>${esc(p.title)}${closeX}</h3><div class="menuList">
    ${p.solved ? menuItem('again', 'restart', 'Play again') : menuItem('check', 'check', 'Check for mistakes') + menuItem('restart', 'restart', 'Start over')}
    ${menuItem('pdf', 'print', 'Print or save as PDF')}
    ${menuItem('challenge', 'share', 'Challenge a friend')}
    ${menuItem('copy', 'pen', 'Edit a copy')}
    ${menuItem('rename', 'text', 'Rename')}
    ${p.solved ? '' : menuItem('reveal', 'eye', 'Show the solution', 'danger')}
    ${menuItem('settings', 'gear', 'Settings')}
  </div>`);
  sh.addEventListener('click', e => {
    const a = e.target.closest('[data-act]')?.dataset.act; if (!a) return;
    closeSheet();
    if (a === 'check') { const n = mistakesOf(p).length; if (n) { playBoard.flashCells(mistakesOf(p), 2600); toast(n === 1 ? '1 mistake, shown in red' : `${n} mistakes, shown in red`); } else toast('No mistakes so far'); }
    if (a === 'restart' || a === 'again') {
      if (a === 'restart' && !confirm('Clear the board and start this puzzle again?')) return;
      p.state.fill(0); p.time = 0; p.hints = 0; p.solved = false; p.revealed = false;
      playBoard.load(p.w, p.h, p.state, p.rows, p.cols); libSave(p); updatePlayButtons(); $('#playTime').textContent = '0:00';
    }
    if (a === 'reveal') {
      if (!confirm('Show the whole picture? The puzzle will count as given up.')) return;
      for (let i = 0; i < p.state.length; i++) p.state[i] = p.grid[i] ? 1 : 2;
      p.solved = true; p.revealed = true; playBoard.hist = []; playBoard.fwd = []; playBoard.computeDone(); playBoard.draw(); libSave(p); updatePlayButtons();
      toast('Here is the picture');
    }
    if (a === 'pdf') pdfSheet([p]);
    if (a === 'challenge') challenge(p);
    if (a === 'copy') openEditor({ w: p.w, h: p.h, grid: p.grid.slice(), title: p.title + ' (copy)' });
    if (a === 'rename') { const t = prompt('Puzzle name', p.title); if (t && t.trim()) { p.title = t.trim().slice(0, 60); $('#playTitle').textContent = p.title; libSave(p); } }
    if (a === 'settings') settingsSheet();
  });
};

// ----- winning -----
function drawPicture(ctx, p, x, y, size, opts = {}) {
  const cell = Math.min(size / p.w, size / p.h), W = cell * p.w, H = cell * p.h;
  const ox = x + (size - W) / 2, oy = y + (size - H) / 2;
  ctx.fillStyle = opts.paper || '#fffdf8'; ctx.fillRect(ox, oy, W, H);
  ctx.fillStyle = opts.ink || '#1c1a26';
  const gap = cell > 8 ? cell * .06 : 0;
  for (let j = 0; j < p.h; j++) for (let i = 0; i < p.w; i++) if (p.grid[j * p.w + i]) ctx.fillRect(ox + i * cell + gap, oy + j * cell + gap, cell - 2 * gap, cell - 2 * gap);
  if (opts.frame !== false) { ctx.strokeStyle = opts.ink || '#1c1a26'; ctx.lineWidth = Math.max(2, size / 220); ctx.strokeRect(ox, oy, W, H); }
}
// recap picture for sharing (built when the win sheet opens, so the share sheet opens at once)
function buildRecap(p) {
  const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), font = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  x.fillStyle = '#f3efe6'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#6a4cff'; x.font = `800 30px ${font}`; x.textAlign = 'left'; x.fillText("DIANA'S NONOGRAM STUDIO", 80, 104);
  x.fillStyle = '#1c1a26'; x.font = `800 64px ${font}`;
  let t = p.title; while (x.measureText(t).width > 920 && t.length > 4) t = t.slice(0, -2);
  x.fillText(t === p.title ? t : t + '…', 80, 184);
  x.fillStyle = '#ffffff'; x.beginPath(); x.roundRect ? x.roundRect(80, 230, 920, 760, 36) : x.rect(80, 230, 920, 760); x.fill();
  drawPicture(x, p, 190, 260, 700, {});
  const stats = [[`${p.w}×${p.h}`, 'size'], [fmtTime(p.time), 'time'], [String(p.hints), p.hints === 1 ? 'hint' : 'hints']];
  stats.forEach(([v, l], i) => {
    const cx = 80 + 920 * (i + .5) / 3;
    x.textAlign = 'center'; x.fillStyle = '#1c1a26'; x.font = `800 72px ${font}`; x.fillText(v, cx, 1100);
    x.fillStyle = '#6d6a78'; x.font = `600 30px ${font}`; x.fillText(l, cx, 1146);
  });
  x.fillStyle = '#6d6a78'; x.font = `600 30px ${font}`; x.textAlign = 'center'; x.fillText(SHORT_URL, W / 2, 1270);
  return new Promise(res => c.toBlob(res, 'image/png'));
}
function winSheet(p) {
  const recap = buildRecap(p);
  const next = p.source === 'random' && p.level;
  const sh = openSheet(`<h3>${p.revealed ? 'Solution' : 'Solved!'} ${closeX}</h3>
    <canvas class="winPic" id="winPic"></canvas>
    <div class="stats"><div><b>${fmtTime(p.time)}</b><span>time</span></div><div><b>${p.hints}</b><span>${p.hints === 1 ? 'hint' : 'hints'}</span></div><div><b>${p.w}×${p.h}</b><span>size</span></div></div>
    <div class="btns" style="margin-bottom:8px">
      <button class="btn pri" data-a="share">Share ↗</button>
      <button class="btn" data-a="challenge">Challenge a friend</button>
    </div>
    <div class="btns">
      ${next ? `<button class="btn" data-a="next">Next ${p.w}×${p.h}</button>` : '<button class="btn" data-a="new">New puzzle</button>'}
      <button class="btn" data-a="pdf">PDF</button>
    </div>`);
  const cv = $('#winPic', sh), size = 260, dpr = Math.min(3, devicePixelRatio || 1);
  cv.width = size * dpr; cv.height = size * dpr; cv.style.width = size + 'px'; cv.style.height = size + 'px';
  const ctx = cv.getContext('2d'); ctx.scale(dpr, dpr); drawPicture(ctx, p, 14, 14, size - 28, { paper: C.paper, ink: C.ink, frame: false });
  sh.addEventListener('click', async e => {
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
    if (a === 'share') {
      const blob = await recap;
      shareThing({ title: "Diana's Nonogram Studio", text: `I solved “${p.title}” (${p.w}×${p.h}) in ${fmtTime(p.time)} on Diana's Nonogram Studio. Your turn:`, url: GAME_URL, blob, filename: 'nonogram-solved.png' });
    }
    if (a === 'challenge') challenge(p);
    if (a === 'next') { closeSheet(); newRandom(p.w, p.h, p.level); }
    if (a === 'new') { closeSheet(); newSheet(); }
    if (a === 'pdf') pdfSheet([p]);
  });
}

// ----- sharing -----
function downloadBlob(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
async function shareThing({ title, text, url, blob, filename }) {
  const full = text + ' ' + url;
  const file = blob && new File([blob], filename, { type: blob.type });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text: full, title });
    if (navigator.share) return await navigator.share({ title, text, url });
  } catch (e) { if (e && e.name === 'AbortError') return; }
  if (blob) downloadBlob(blob, filename);
  try { await navigator.clipboard.writeText(full); toast('Link copied'); } catch { toast(url, 5000); }
}
// picture of the empty puzzle (clues + grid) to send with a challenge link
function puzzleImage(p) {
  const W = 1080, M = 60;
  const ops = [], probe = [];
  const info = NGPDF.drawPuzzle(probe, p, { x: M, y: 150, w: W - 2 * M, h: 1600 }, 'puzzle', 60);
  const H = Math.ceil(info.bottom + 110);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
  NGPDF.drawPuzzle(ops, p, { x: M, y: 150, w: W - 2 * M, h: 1600 }, 'puzzle', 60);
  ops.unshift({ t: 'text', x: M, y: 96, s: 52, str: p.title, bold: true, fill: '#1b1a24' });
  ops.push({ t: 'text', x: M, y: H - 46, s: 28, str: `${p.w}×${p.h} nonogram · ${SHORT_URL}`, fill: '#6c6a78' });
  NGPDF.drawOps(x, ops, 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif');
  return new Promise(res => c.toBlob(res, 'image/png'));
}
async function challenge(p) {
  const blob = await puzzleImage(p);
  shareThing({ title: p.title, text: `Can you solve my ${p.w}×${p.h} nonogram “${p.title}”? Tap to play:`, url: puzzleLink(p), blob, filename: slugify(p.title) + '-puzzle.png' });
}
$('#shareApp').onclick = () => shareThing({ title: "Diana's Nonogram Studio", text: "Diana's Nonogram Studio: play, draw, solve and print picture logic puzzles of any size. Works offline:", url: GAME_URL });

// =====================================================================
// NEW RANDOM PUZZLE
// =====================================================================
const SIZES = [[5, 5], [10, 10], [15, 15], [20, 20], [25, 25], [30, 30], [50, 50]];
function sizeChooser(prefix, w, h) {
  const preset = SIZES.some(([a, b]) => a === w && b === h) ? `${w}x${h}` : 'custom';
  return `${chips(prefix + 'size', [...SIZES.map(([a, b]) => [`${a}x${b}`, `${a}×${b}`]), ['custom', 'Custom']], preset)}
    <div class="row" data-custom style="margin-top:10px${preset === 'custom' ? '' : ';display:none'}">
      <input type="number" data-w min="1" max="${MAX}" inputmode="numeric" value="${w}" aria-label="Columns"><span class="times">×</span>
      <input type="number" data-h min="1" max="${MAX}" inputmode="numeric" value="${h}" aria-label="Rows"></div>`;
}
function bindSize(sh, prefix) {
  const cust = $('[data-custom]', sh), wI = $('[data-w]', sh), hI = $('[data-h]', sh);
  bindChips(sh, prefix + 'size', v => {
    if (v === 'custom') { cust.style.display = ''; wI.focus(); return; }
    cust.style.display = 'none'; const [a, b] = v.split('x').map(Number); wI.value = a; hI.value = b;
  });
  return () => [clamp(Math.round(+wI.value) || 10, 1, MAX), clamp(Math.round(+hI.value) || 10, 1, MAX)];
}
function newSheet() {
  const last = store.get('lastNew', { w: 10, h: 10, level: 'medium' });
  let level = last.level;
  const sh = openSheet(`<h3>Random puzzle ${closeX}</h3>
    <div class="field"><label>Size</label>${sizeChooser('n', last.w, last.h)}</div>
    <div class="field"><label>Difficulty</label>${chips('lvl', Object.entries(LEVEL_NAMES), level)}</div>
    <p class="hint">Every puzzle has one answer. Easy and Medium can be solved by logic alone, line by line; Hard may need some trial and error. Very big grids (60+) take a few seconds to make.</p>
    <button class="btn pri wide" data-go>Play</button>`);
  const getSize = bindSize(sh, 'n');
  bindChips(sh, 'lvl', v => level = v);
  $('[data-go]', sh).onclick = () => { const [w, h] = getSize(); store.set('lastNew', { w, h, level }); closeSheet(); newRandom(w, h, level); };
}
async function newRandom(w, h, level) {
  const job = work('generate', { w, h, level, count: 1, ms: w * h > 3600 ? 12000 : 6000 });
  busy('Making a puzzle…', job);
  let r;
  try { r = (await job)[0]; } catch { return; }
  const n = (store.get('made', 0) || 0) + 1; store.set('made', n);
  const p = makePuzzle({ w, h, grid: r.grid, unique: r.unique, level, source: 'random', title: `${LEVEL_NAMES[level]} #${n}` });
  startGame(p);
  if (!r.unique) setTimeout(() => toast('Big grid: it may have more than one answer. Any picture that fits all the clues wins.', 5000), 400);
}

// =====================================================================
// EDITOR
// =====================================================================
let ed = null;
const edBoard = new Board($('#edCanvas'), 'edit', $('#edNote'));
edBoard.onStrokeStart = v => { tick(v); buzz(6); };
edBoard.onLive = () => { if (!ed) return; const c = NG.cluesOf(ed.grid, ed.w, ed.h); edBoard.rows = c.rows; edBoard.cols = c.cols; };
edBoard.onChange = () => { if (!ed) return; edBoard.mark = null; refreshClues(); saveDraft(); updateEdButtons(); };
function refreshClues() { const c = NG.cluesOf(ed.grid, ed.w, ed.h); edBoard.setClues(c.rows, c.cols); updateEdMeta(); }
function updateEdMeta() {
  const n = ed.grid.reduce((a, b) => a + b, 0);
  $('#edTitle').textContent = ed.title; $('#edMeta').textContent = `${ed.w}×${ed.h} · ${n} filled` + (ed.status ? ' · ' + ed.status : '');
}
function updateEdButtons() { $('#edUndo').disabled = !edBoard.hist.length; $('#edRedo').disabled = !edBoard.fwd.length; }
function saveDraft() { if (ed) store.set('draft', { w: ed.w, h: ed.h, g: packBits(ed.grid), t: ed.title, id: ed.id }); }
function openEditor(o) {
  if (!o) {
    const d = store.get('draft', null);
    o = d ? { w: d.w, h: d.h, grid: unpackBits(d.g, d.w * d.h), title: d.t, id: d.id } : { w: 15, h: 15 };
  }
  ed = { w: o.w, h: o.h, grid: o.grid ? Uint8Array.from(o.grid) : new Uint8Array(o.w * o.h), title: o.title || 'My picture', id: o.id || null, status: '' };
  const c = NG.cluesOf(ed.grid, ed.w, ed.h);
  edBoard.load(ed.w, ed.h, ed.grid, c.rows, c.cols);
  edBoard.tool = 'pen'; $$('#edTool button').forEach(b => b.classList.toggle('on', b.dataset.tool === 'pen'));
  updateEdMeta(); updateEdButtons(); saveDraft();
  show('editor');
}
$('#edTool').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; edBoard.tool = b.dataset.tool; $$('#edTool button').forEach(x => x.classList.toggle('on', x === b)); });
$('#edUndo').onclick = () => edBoard.undo();
$('#edRedo').onclick = () => edBoard.redo();
function edSet(newGrid) {   // whole-picture change as one undo step
  const ch = []; for (let i = 0; i < ed.grid.length; i++) if (ed.grid[i] !== newGrid[i]) ch.push([i, ed.grid[i], newGrid[i]]);
  if (ch.length) edBoard.apply(ch);
}
function resizeEditor(w, h, grid) {
  const g = new Uint8Array(w * h);
  if (grid) g.set(grid);
  else for (let y = 0; y < Math.min(h, ed.h); y++) for (let x = 0; x < Math.min(w, ed.w); x++) g[y * w + x] = ed.grid[y * ed.w + x];
  ed.w = w; ed.h = h; ed.grid = g; ed.status = '';
  const c = NG.cluesOf(g, w, h); edBoard.load(w, h, g, c.rows, c.cols); updateEdMeta(); updateEdButtons(); saveDraft();
}
$('#edTest').onclick = () => testEditor();
async function testEditor(thenPlay) {
  const c = NG.cluesOf(ed.grid, ed.w, ed.h);
  if (!ed.grid.some(v => v)) { toast('Draw something first'); return null; }
  const job = work('solve', { w: ed.w, h: ed.h, rows: c.rows, cols: c.cols });
  busy('Checking your puzzle…', job);
  let r; try { r = await job; } catch { return null; }
  edBoard.mark = null;
  if (r.status === 'unique') {
    ed.status = r.lineSolvable ? 'one answer' : 'one answer, tricky';
    if (!thenPlay) toast(r.lineSolvable ? 'Good puzzle: one answer, solvable by logic alone' : 'One answer, but it needs some trial and error (hard)', 3500);
  } else if (r.status === 'multiple') {
    ed.status = 'more than one answer';
    edBoard.mark = Uint8Array.from(r.diff); edBoard.draw();
    toast('More than one answer: the orange cells could go either way. Fill or clear some of them to fix it.', 5000);
  } else {
    ed.status = 'not checked';
    toast('Too big to check fully. It can still be played: any picture that fits the clues wins.', 4500);
  }
  updateEdMeta();
  return r;
}
function edPuzzle(unique) {
  const p = makePuzzle({ id: ed.id || undefined, w: ed.w, h: ed.h, grid: ed.grid, title: ed.title, source: 'made', unique });
  ed.id = p.id; saveDraft();
  return p;
}
$('#edMenu').onclick = () => {
  const sh = openSheet(`<h3>${esc(ed.title)}${closeX}</h3><div class="menuList">
    ${menuItem('play', 'play', 'Play it')}
    ${menuItem('save', 'save', 'Save to My puzzles')}
    ${menuItem('pdf', 'print', 'Print or save as PDF')}
    ${menuItem('share', 'share', 'Send it to a friend')}
    ${menuItem('rename', 'text', 'Rename')}
    ${menuItem('size', 'size', 'Change size')}
    ${menuItem('photo', 'photo', 'Make it from a photo')}
    ${menuItem('invert', 'invert', 'Invert')}
    ${menuItem('new', 'plus', 'New blank picture')}
    ${menuItem('clear', 'trash', 'Clear', 'danger')}
  </div>`);
  sh.addEventListener('click', async e => {
    const a = e.target.closest('[data-act]')?.dataset.act; if (!a) return;
    closeSheet();
    if (!ed.grid.some(v => v) && ['play', 'save', 'pdf', 'share'].includes(a)) { toast('Draw something first'); return; }
    if (a === 'play') {
      const r = await testEditor(true); if (!r) return;
      if (r.status === 'multiple' && !confirm('This picture has more than one answer (orange cells). Play it anyway?')) return;
      const p = edPuzzle(r.status === 'unique'); const old = libGet(p.id);
      if (old && old.grid.length === p.grid.length && old.grid.every((v, i) => v === p.grid[i])) { p.state = old.state; p.time = old.time; p.hints = old.hints; p.solved = old.solved; }
      startGame(p);
    }
    if (a === 'save') { const old = ed.id && libGet(ed.id); const p = edPuzzle(old ? old.unique : null); libSave(p); toast('Saved to My puzzles'); }
    if (a === 'pdf') pdfSheet([edPuzzle(null)]);
    if (a === 'share') { const p = edPuzzle(null); libSave(p); challenge(p); }
    if (a === 'rename') { const t = prompt('Name of your picture', ed.title); if (t && t.trim()) { ed.title = t.trim().slice(0, 60); updateEdMeta(); saveDraft(); } }
    if (a === 'size') sizeSheet();
    if (a === 'photo') photoSheet();
    if (a === 'invert') edSet(ed.grid.map(v => v ? 0 : 1));
    if (a === 'clear') edSet(new Uint8Array(ed.grid.length));
    if (a === 'new') { if (ed.grid.some(v => v) && !confirm('Start a new blank picture? (Save this one first if you want to keep it.)')) return; openEditor({ w: ed.w, h: ed.h }); }
  });
};
function sizeSheet() {
  const sh = openSheet(`<h3>Change size ${closeX}</h3>
    <div class="field"><label>Columns × rows</label>${sizeChooser('e', ed.w, ed.h)}</div>
    <p class="hint">Your drawing stays in the top-left corner. Any size from 1 to ${MAX} each way.</p>
    <button class="btn pri wide" data-go>Apply</button>`);
  const getSize = bindSize(sh, 'e');
  $('[data-go]', sh).onclick = () => { const [w, h] = getSize(); closeSheet(); resizeEditor(w, h); };
}
function photoSheet() {
  const sh = openSheet(`<h3>From a photo ${closeX}</h3>
    <p class="hint">Pick a photo with a clear shape, like a logo, an animal or a face. Dark parts become filled cells.</p>
    <input type="file" accept="image/*" data-file hidden>
    <button class="btn wide" data-pick>Choose a photo</button>
    <div data-opts hidden>
      <canvas class="winPic" data-prev style="margin-top:14px"></canvas>
      <div class="field"><label>Width in cells: <span data-wl class="num"></span></label><input type="range" min="5" max="100" value="${clamp(ed.w, 5, 100)}" data-wid></div>
      <div class="field"><label>Darkness cut-off</label><input type="range" min="1" max="254" value="128" data-thr></div>
      <label class="switch">Swap filled and empty<input type="checkbox" data-inv></label>
      <button class="btn pri wide" data-use style="margin-top:14px">Use this picture</button>
    </div>`);
  let img = null, lum = null, res = null;
  const file = $('[data-file]', sh), prev = $('[data-prev]', sh);
  $('[data-pick]', sh).onclick = () => file.click();
  file.onchange = () => {
    const f = file.files[0]; if (!f) return;
    const im = new Image(); im.onload = () => { img = im; $('[data-opts]', sh).hidden = false; sample(true); }; im.onerror = () => toast('Could not open that picture');
    im.src = URL.createObjectURL(f);
  };
  const sample = auto => {
    const w = +$('[data-wid]', sh).value, h = clamp(Math.round(w * img.naturalHeight / img.naturalWidth), 1, MAX);
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high';
    x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(img, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h).data; lum = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) lum[i] = .299 * d[i * 4] + .587 * d[i * 4 + 1] + .114 * d[i * 4 + 2];
    if (auto) $('[data-thr]', sh).value = Math.round(otsu(lum));
    res = { w, h }; $('[data-wl]', sh).textContent = `${w} × ${h}`; render();
  };
  const render = () => {
    const t = +$('[data-thr]', sh).value, inv = $('[data-inv]', sh).checked;
    res.grid = Uint8Array.from(lum, v => (v < t) !== inv ? 1 : 0);
    const size = 240, dpr = Math.min(3, devicePixelRatio || 1);
    prev.width = size * dpr; prev.height = size * dpr; prev.style.width = size + 'px'; prev.style.height = size + 'px';
    const ctx = prev.getContext('2d'); ctx.scale(dpr, dpr); ctx.clearRect(0, 0, size, size);
    drawPicture(ctx, res, 10, 10, size - 20, { paper: C.paper, ink: C.ink });
  };
  $('[data-wid]', sh).oninput = () => sample(false);
  $('[data-thr]', sh).oninput = render; $('[data-inv]', sh).onchange = render;
  $('[data-use]', sh).onclick = () => { closeSheet(); resizeEditor(res.w, res.h, res.grid); toast('Tidy it up with the pen and eraser, then tap Test'); };
}
function otsu(lum) {
  const hist = new Array(256).fill(0); for (const v of lum) hist[Math.min(255, Math.round(v))]++;
  const total = lum.length; let sum = 0; for (let i = 0; i < 256; i++) sum += i * hist[i];
  let sumB = 0, wB = 0, best = 0, t = 128;
  for (let i = 0; i < 256; i++) {
    wB += hist[i]; if (!wB) continue; const wF = total - wB; if (!wF) break;
    sumB += i * hist[i]; const mB = sumB / wB, mF = (sum - sumB) / wF, v = wB * wF * (mB - mF) ** 2;
    if (v > best) { best = v; t = i + .5; }
  }
  return clamp(t, 1, 254);
}

// =====================================================================
// SOLVE FROM CLUES
// =====================================================================
const clBoard = new Board($('#clCanvas'), 'view');
let clLast = null;
function parseClues(text) {
  const lines = text.replace(/\r/g, '').split('\n');
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  const out = [], bad = [];
  lines.forEach((l, i) => {
    const toks = l.trim().split(/[\s,;./|\-+]+/).filter(Boolean);
    if (!toks.length) { out.push([]); return; }
    const nums = toks.map(Number);
    if (nums.some(n => !Number.isInteger(n) || n < 0)) { bad.push(i + 1); out.push([]); return; }
    out.push(nums.filter(n => n > 0));
  });
  return { clues: out, bad };
}
function clueCheck() {
  const R = parseClues($('#clRows').value), K = parseClues($('#clCols').value);
  const h = R.clues.length, w = K.clues.length;
  $('#clSize').textContent = `${w} × ${h}`;
  $('#clRowsInfo').textContent = h ? `(${h})` : ''; $('#clColsInfo').textContent = w ? `(${w})` : '';
  store.set('clues', { r: $('#clRows').value, c: $('#clCols').value });
  const errs = [];
  if (R.bad.length) errs.push(`Row line ${R.bad.join(', ')}: only whole numbers, please.`);
  if (K.bad.length) errs.push(`Column line ${K.bad.join(', ')}: only whole numbers, please.`);
  if (w > MAX || h > MAX) errs.push(`Up to ${MAX} rows and ${MAX} columns.`);
  const tooLongR = R.clues.map((c, i) => NG.clueFits(c, w) ? 0 : i + 1).filter(Boolean);
  const tooLongC = K.clues.map((c, i) => NG.clueFits(c, h) ? 0 : i + 1).filter(Boolean);
  if (w && tooLongR.length) errs.push(`Row ${tooLongR.slice(0, 8).join(', ')} doesn't fit in ${w} columns.`);
  if (h && tooLongC.length) errs.push(`Column ${tooLongC.slice(0, 8).join(', ')} doesn't fit in ${h} rows.`);
  const sum = a => a.reduce((s, c) => s + c.reduce((t, v) => t + v, 0), 0), sr = sum(R.clues), sc = sum(K.clues);
  if (w && h && sr !== sc) errs.push(`The rows add up to ${sr} filled cells but the columns to ${sc}: one of the numbers is off.`);
  $('#clErr').textContent = errs.join(' ');
  return { ok: w > 0 && h > 0 && !errs.length, w, h, rows: R.clues, cols: K.clues };
}
$('#clRows').oninput = $('#clCols').oninput = () => { clueCheck(); };
$('#clClear').onclick = () => { $('#clRows').value = ''; $('#clCols').value = ''; $('#clResult').hidden = true; clueCheck(); };
$('#clExample').onclick = () => {
  const s = sampleGrid(3), c = NG.cluesOf(s.grid, s.w, s.h), txt = a => a.map(l => l.join(' ') || '0').join('\n');
  $('#clRows').value = txt(c.rows); $('#clCols').value = txt(c.cols); $('#clResult').hidden = true; clueCheck();
};
$('#clSolve').onclick = async () => {
  const q = clueCheck();
  if (!q.ok) { if (!q.w || !q.h) $('#clErr').textContent = 'Type at least one row clue and one column clue.'; return; }
  const job = work('solve', { w: q.w, h: q.h, rows: q.rows, cols: q.cols });
  busy('Solving…', job);
  let r; try { r = await job; } catch { return; }
  const st = $('#clStatus'); $('#clResult').hidden = false;
  const msg = {
    unique: ['good', 'Solved: one answer', r.lineSolvable ? 'It can be solved by logic alone, line by line.' : 'It needs some trial and error, so it\'s a hard one.'],
    multiple: ['warn', 'More than one answer', 'Here is one of them. The orange cells could also go the other way, so the clues don\'t pin the picture down. Check them for a typo.'],
    found: ['warn', 'Found an answer', 'It\'s a big puzzle, so I stopped before checking whether it\'s the only one.'],
    none: ['bad', 'No answer', 'These clues contradict each other. Usually it\'s one mistyped number: check the lines against the puzzle.'],
    timeout: ['bad', 'Gave up', 'This one is too big or too open to solve in time.'],
  }[r.status];
  st.className = 'status ' + msg[0]; st.innerHTML = `<b>${msg[1]}</b>${msg[2]}`;
  const has = !!r.solution;
  $$('#clResult .btns .btn').forEach(b => b.disabled = !has);
  $('#clResult .resultBoard').hidden = !has;
  if (has) {
    const grid = Uint8Array.from(r.solution, v => v === 1 ? 1 : 0);
    clLast = { w: q.w, h: q.h, grid, unique: r.status === 'unique', id: null };
    clBoard.load(q.w, q.h, grid, q.rows, q.cols);
    clBoard.mark = r.diff ? Uint8Array.from(r.diff) : null; clBoard.draw();
  } else clLast = null;
  setTimeout(() => $('#clResult').scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
};
function clPuzzle() {
  if (!clLast) return null;
  const p = makePuzzle({ id: clLast.id || undefined, w: clLast.w, h: clLast.h, grid: clLast.grid, unique: clLast.unique, source: 'clues', title: `From clues ${clLast.w}×${clLast.h}` });
  clLast.id = p.id; return p;
}
$('#clPlay').onclick = () => { const p = clPuzzle(); if (p) startGame(p); };
$('#clPdf').onclick = () => { const p = clPuzzle(); if (p) pdfSheet([p]); };
$('#clSave').onclick = () => { const p = clPuzzle(); if (p) { libSave(p); toast('Saved to My puzzles'); } };
$('#clShare').onclick = () => { const p = clPuzzle(); if (p) challenge(p); };
function openClues() {
  const d = store.get('clues', null);
  if (d && !$('#clRows').value && !$('#clCols').value) { $('#clRows').value = d.r || ''; $('#clCols').value = d.c || ''; }
  clueCheck(); show('clues');
}

// =====================================================================
// LIBRARY
// =====================================================================
function drawThumb(cv, p) {
  const size = 64, dpr = Math.min(3, devicePixelRatio || 1);
  cv.width = size * dpr; cv.height = size * dpr;
  const x = cv.getContext('2d'); x.scale(dpr, dpr);
  x.fillStyle = C.panel; x.fillRect(0, 0, size, size);
  const cell = (size - 10) / Math.max(p.w, p.h), ox = (size - cell * p.w) / 2, oy = (size - cell * p.h) / 2;
  x.fillStyle = C.paper; x.fillRect(ox, oy, cell * p.w, cell * p.h);
  x.fillStyle = C.ink;
  for (let j = 0; j < p.h; j++) for (let i = 0; i < p.w; i++) {
    const k = j * p.w + i, on = p.solved ? p.grid[k] : p.state[k] === 1;
    if (on) x.fillRect(ox + i * cell, oy + j * cell, Math.ceil(cell), Math.ceil(cell));
  }
  if (!p.solved && !p.state.some(v => v === 1)) {
    x.strokeStyle = C.line; x.lineWidth = 1; x.strokeRect(ox + .5, oy + .5, cell * p.w - 1, cell * p.h - 1);
    x.fillStyle = C.faint; x.font = '700 18px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('?', size / 2, size / 2 + 1);
  }
}
function itemHTML(p) {
  const total = p.grid.reduce((a, b) => a + b, 0) || 1;
  let right = 0; for (let i = 0; i < p.grid.length; i++) if (p.grid[i] && p.state[i] === 1) right++;
  const status = p.solved ? `<span class="badge done">${p.revealed ? 'Shown' : 'Solved ' + fmtTime(p.time)}</span>` : '';
  return `<div class="item" data-id="${esc(p.id)}">
    <canvas></canvas>
    <div class="meta"><b>${esc(p.title)}${status}</b><span>${p.w}×${p.h} · ${esc(levelLabel(p))}${p.unique === false ? ' · more than one answer' : ''}</span>
      ${p.solved ? '' : `<div class="bar2"><i style="width:${Math.round(100 * right / total)}%"></i></div>`}</div>
    <button class="ib small" data-more aria-label="More"><svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg></button>
  </div>`;
}
function renderLibrary() {
  const mine = lib.filter(x => x.src !== 'sample').map(deserialize).sort((a, b) => (b.updated || 0) - (a.updated || 0));
  const samples = SAMPLES.map((_, i) => libGet('sample-' + i) || samplePuzzle(i));
  const all = new Map([...mine, ...samples].map(p => [p.id, p]));
  const box = $('#libList');
  box.innerHTML = `<div class="group">Yours</div>${mine.length ? mine.map(itemHTML).join('') : '<p class="empty">Puzzles you play, draw or solve show up here.</p>'}
    <div class="group">Starter pack</div>${samples.map(itemHTML).join('')}
    <p class="hint" style="margin-top:14px">Saved on this phone only. To move a puzzle to another device, send it with “Challenge a friend”.</p>`;
  $$('.item', box).forEach(el => drawThumb($('canvas', el), all.get(el.dataset.id)));
  box.onclick = e => {
    const it = e.target.closest('.item'); if (!it) return;
    const p = all.get(it.dataset.id);
    if (e.target.closest('[data-more]')) itemMenu(p); else startGame(p);
  };
}
function itemMenu(p) {
  const sh = openSheet(`<h3>${esc(p.title)}${closeX}</h3><div class="menuList">
    ${menuItem('play', 'play', p.solved ? 'Open' : p.state.some(v => v) ? 'Continue' : 'Play')}
    ${menuItem('pdf', 'print', 'Print or save as PDF')}
    ${menuItem('challenge', 'share', 'Challenge a friend')}
    ${menuItem('copy', 'pen', 'Edit a copy')}
    ${p.source === 'sample' && !lib.some(x => x.id === p.id) ? '' : menuItem('delete', 'trash', p.source === 'sample' ? 'Reset progress' : 'Delete', 'danger')}
  </div>`);
  sh.addEventListener('click', e => {
    const a = e.target.closest('[data-act]')?.dataset.act; if (!a) return;
    closeSheet();
    if (a === 'play') startGame(p);
    if (a === 'pdf') pdfSheet([p]);
    if (a === 'challenge') challenge(p);
    if (a === 'copy') openEditor({ w: p.w, h: p.h, grid: p.grid.slice(), title: p.title + ' (copy)' });
    if (a === 'delete' && confirm(p.source === 'sample' ? 'Reset this puzzle?' : `Delete “${p.title}”?`)) { libDelete(p.id); if (game && game.id === p.id) game = null; renderLibrary(); }
  });
}

// =====================================================================
// PDF + PRINT
// =====================================================================
function pdfOptions(single) {
  return `<div class="field"><label>Paper</label>${chips('paper', [['a4', 'A4'], ['letter', 'US Letter']], settings.paper)}</div>
    <label class="switch"><span>Add the solution${single ? ' on a second page' : 's at the end'}<small>${single ? 'Handy to check your answer' : 'Four answers per page'}</small></span><input type="checkbox" data-sol ${store.get('pdfSol', true) ? 'checked' : ''}></label>
    <div class="btns" style="margin-top:16px">
      <button class="btn pri" data-a="download">Download PDF</button>
      ${navigator.canShare ? '<button class="btn" data-a="sharepdf">Share PDF</button>' : ''}
      <button class="btn" data-a="print">Print</button>
    </div>`;
}
function bindPdf(sh, getPages, name) {
  bindChips(sh, 'paper', v => { settings.paper = v; saveSettings(); });
  sh.addEventListener('click', async e => {
    const a = e.target.closest('[data-a]')?.dataset.a; if (!a || !['download', 'sharepdf', 'print'].includes(a)) return;
    const sol = $('[data-sol]', sh).checked; store.set('pdfSol', sol);
    const t0 = Date.now();
    const pages = await getPages({ paper: settings.paper, solution: sol, url: SHORT_URL });
    if (!pages) return;
    // sharing needs a fresh tap; after a long wait the phone would refuse it
    if (a === 'sharepdf' && Date.now() - t0 > 1500) { toast('Ready: tap Share PDF again'); return; }
    if (a === 'print') { printPages(pages); return; }
    const blob = new Blob([NGPDF.makePDF(pages, name)], { type: 'application/pdf' });
    const fname = slugify(name) + '.pdf';
    if (a === 'sharepdf') {
      const file = new File([blob], fname, { type: 'application/pdf' });
      try { if (navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], title: name }); return; } }
      catch (err) { if (err && err.name === 'AbortError') return; }
    }
    downloadBlob(blob, fname); toast('PDF saved to your downloads');
  });
}
function pdfSheet(list) {
  const p = list[0];
  const sh = openSheet(`<h3>Print or PDF ${closeX}</h3>
    <p class="hint"><b>${esc(p.title)}</b> · ${p.w}×${p.h}. Wide puzzles get a landscape page. ${Math.max(p.w, p.h) > 60 ? 'Very big grids print small on one sheet; zoom in on screen or print on A3.' : ''}</p>
    ${pdfOptions(true)}`);
  bindPdf(sh, async o => NGPDF.puzzlePages(Object.assign({}, p, { levelName: levelLabel(p) }), o), p.title);
}
function printPages(pages) {
  const area = $('#printArea');
  const W = pages[0].w, H = pages[0].h;
  let st = $('#pageStyle'); if (!st) { st = document.createElement('style'); st.id = 'pageStyle'; document.head.appendChild(st); }
  st.textContent = `@page { size: ${W}pt ${H}pt; margin: 0; } @media print { #printArea svg { width: ${W}pt; height: ${H - 1}pt; } }`;
  area.innerHTML = pages.map(NGPDF.pageToSVG).join('');
  const clear = () => { area.innerHTML = ''; window.removeEventListener('afterprint', clear); };
  window.addEventListener('afterprint', clear);
  setTimeout(() => window.print(), 60);
}
function bookSheet() {
  const last = store.get('lastBook', { w: 15, h: 15, level: 'medium', count: 10 });
  let level = last.level;
  const sh = openSheet(`<h3>Puzzle book ${closeX}</h3>
    <div class="field"><label>Size</label>${sizeChooser('b', last.w, last.h)}</div>
    <div class="field"><label>Difficulty</label>${chips('blvl', Object.entries(LEVEL_NAMES), level)}</div>
    <div class="field"><label>How many puzzles (1–30)</label><input type="number" min="1" max="30" value="${last.count}" inputmode="numeric" data-count></div>
    ${pdfOptions(false)}
    <p class="hint">Every puzzle is new and has one answer. One puzzle per page.</p>`);
  const getSize = bindSize(sh, 'b');
  bindChips(sh, 'blvl', v => level = v);
  let made = null, key = '';
  bindPdf(sh, async o => {
    const [w, h] = getSize(), count = clamp(Math.round(+$('[data-count]', sh).value) || 10, 1, 30);
    store.set('lastBook', { w, h, level, count });
    const k = [w, h, level, count].join(',');
    if (!made || key !== k) {
      const job = work('generate', { w, h, level, count, ms: w * h > 3600 ? 8000 : 4000 }, f => b.progress(f));
      const b = busy(`Making ${count} puzzle${count > 1 ? 's' : ''}…`, job, true);
      try { made = await job; key = k; } catch { return null; }
      openSheetAgain();
    }
    const list = made.map(r => { const g = Uint8Array.from(r.grid), c = NG.cluesOf(g, w, h); return { w, h, grid: g, rows: c.rows, cols: c.cols, levelName: LEVEL_NAMES[level] }; });
    return NGPDF.bookPages(list, Object.assign({ title: `Nonogram book · ${LEVEL_NAMES[level]} ${w}×${h}` }, o));
  }, 'Nonogram book');
  // the busy sheet replaces this one; put it back so the buttons stay at hand
  function openSheetAgain() { if (sheetEl !== sh) { closeSheet(); $('#sheetHost').appendChild(sh); sheetEl = sh; } }
}

// =====================================================================
// SETTINGS
// =====================================================================
function settingsSheet() {
  const sw = (k, label, sub) => `<label class="switch"><span>${label}<small>${sub}</small></span><input type="checkbox" data-k="${k}" ${settings[k] ? 'checked' : ''}></label>`;
  const sh = openSheet(`<h3>Settings ${closeX}</h3>
    ${sw('autoCross', 'Auto-cross finished lines', 'When a line matches its clue, the rest of it gets ✕')}
    ${sw('mistakes', 'Show mistakes right away', 'Wrong cells turn red as you play')}
    ${sw('sound', 'Sound', 'Soft clicks and a tune when you finish')}
    ${sw('vibrate', 'Vibration', 'A short buzz on each tap')}
    <div class="field" style="margin-top:16px"><label>Paper for PDFs</label>${chips('spaper', [['a4', 'A4'], ['letter', 'US Letter']], settings.paper)}</div>
    <p class="hint">How the solver works: it checks every way each line's clue can fit and keeps the cells that are the same in all of them, then repeats across rows and columns. When that stalls, it tries a cell both ways. Your puzzles are kept on this phone.</p>`);
  sh.addEventListener('change', e => {
    const k = e.target.dataset.k; if (!k) return;
    settings[k] = e.target.checked; saveSettings();
    playBoard.showMistakes = settings.mistakes; playBoard.draw();
  });
  bindChips(sh, 'spaper', v => { settings.paper = v; saveSettings(); });
}
$('#openSettings').onclick = settingsSheet;

// =====================================================================
// HOME
// =====================================================================
document.querySelector('#v-home .menu').addEventListener('click', e => {
  const a = e.target.closest('[data-act]')?.dataset.act; if (!a) return;
  audio();
  if (a === 'new') newSheet();
  if (a === 'editor') openEditor(null);
  if (a === 'clues') openClues();
  if (a === 'library') show('library');
  if (a === 'book') bookSheet();
});
// little self-solving picture in the header
(function heroArt() {
  const box = $('#heroPix'), order = [0, 2, 5, 3, 1];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let k = 0;
  function run() {
    const s = sampleGrid(order[k++ % order.length]), n = s.w * s.h;
    box.style.gridTemplateColumns = `repeat(${s.w}, 9px)`;
    box.innerHTML = '<i></i>'.repeat(n);
    $$('i', box).forEach(el => { el.style.width = el.style.height = '9px'; });
    const cells = $$('i', box);
    if (still) { cells.forEach((c, i) => c.classList.toggle('on', !!s.grid[i])); return; }
    const idx = [...Array(n).keys()].sort(() => Math.random() - .5);
    let j = 0;
    const t = setInterval(() => {
      if (current !== 'home' || document.hidden) return;
      for (let m = 0; m < 3 && j < n; m++, j++) { const i = idx[j]; cells[i].classList.add(s.grid[i] ? 'on' : 'x'); }
      if (j >= n) { clearInterval(t); setTimeout(run, 2600); }
    }, 70);
  }
  run();
})();

// keyboard (desktop)
document.addEventListener('keydown', e => {
  if (/INPUT|TEXTAREA/.test(document.activeElement?.tagName || '')) return;
  const bd = current === 'play' ? playBoard : current === 'editor' ? edBoard : null; if (!bd) return;
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? bd.redo() : bd.undo(); }
  else if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); bd.redo(); }
  else if (!mod && (e.key === 'x' || e.key === ' ')) {
    e.preventDefault();
    const seg = current === 'play' ? '#playTool' : '#edTool', btns = $$(seg + ' button'), on = btns.findIndex(b => b.classList.contains('on')), nb = btns[(on + 1) % btns.length];
    bd.tool = nb.dataset.tool; btns.forEach(b => b.classList.toggle('on', b === nb));
  } else if (e.key === '+' || e.key === '=') bd.zoomStep(1);
  else if (e.key === '-') bd.zoomStep(-1);
  else if (e.key === '0') bd.zoomStep(0);
});

// ---------- start ----------
updateLibCount();
(function openLink() {
  const q = parseLink(location.hash);
  if (!q) return;
  history.replaceState(null, '', location.pathname + location.search);
  const same = lib.map(deserialize).find(p => p.w === q.w && p.h === q.h && p.grid.every((v, i) => v === q.grid[i]));
  if (same) { startGame(same); return; }
  const c = NG.cluesOf(q.grid, q.w, q.h), r = NG.solve(q.w, q.h, c.rows, c.cols, { maxNodes: 3000, deadline: Date.now() + 1500 });
  startGame(makePuzzle({ w: q.w, h: q.h, grid: q.grid, title: q.title, source: 'shared', unique: r.status === 'unique' ? true : r.status === 'multiple' ? false : null }));
  toast('A friend sent you this puzzle. Good luck!');
})();
