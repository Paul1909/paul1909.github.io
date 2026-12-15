'use strict';
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All apps in the arcade share one localStorage, so every key gets this app's prefix.
const APP = 'game-of-life';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = s => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const SPEEDS = [0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 90, 120, 180, 240];
const SIZES = [64, 128, 256];
const TRAIL = 10;           // generations a dead cell keeps glowing
const PLACED_AGE = 6;       // colour of cells you place by hand
const S = Object.assign({ theme: 'auto', size: 128, wrap: true, lines: true, age: true, trails: true, haptics: true, speed: 9, tool: 'move', rot: 0, flip: false, hinted: false },
  store.get('settings', {}));
if (!SIZES.includes(S.size)) S.size = 128;
S.speed = clamp(S.speed | 0, 0, SPEEDS.length - 1);
const saveSettings = () => store.set('settings', S);
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');

/* ================= patterns ================= */
for (const p of PATTERNS) {
  p.cells = [];
  p.rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] === 'O') p.cells.push([x, y]); });
}
const PAT = Object.fromEntries(PATTERNS.map(p => [p.id, p]));
function normalize(cells) {
  let mx = Infinity, my = Infinity, Mx = -Infinity, My = -Infinity;
  for (const [x, y] of cells) { mx = Math.min(mx, x); my = Math.min(my, y); Mx = Math.max(Mx, x); My = Math.max(My, y); }
  if (!cells.length) return { cells: [], w: 0, h: 0 };
  return { cells: cells.map(([x, y]) => [x - mx, y - my]), w: Mx - mx + 1, h: My - my + 1 };
}
function orient(cells, rot, flip) {
  let c = cells.map(([x, y]) => [flip ? -x : x, y]);
  for (let i = 0; i < rot; i++) c = c.map(([x, y]) => [-y, x]);
  return normalize(c);
}

/* ================= colours (dark + light themes) ================= */
const THEMES = {
  dark: {
    stops: [[0, [255, 168, 76]], [1, [255, 247, 218]], [2, [255, 228, 150]], [4, [255, 198, 92]], [8, [255, 168, 76]], [40, [255, 108, 108]], [150, [214, 84, 190]], [255, [140, 96, 255]]],
    trail: [150, 110, 255], trailA: 1, meta: '#0a0d1c',
    void: '#070914', board: '#0f1330', grid: 'rgba(7,9,20,.9)', guide: 'rgba(255,181,71,.08)',
    wrap: 'rgba(255,181,71,.35)', wall: 'rgba(255,93,115,.6)', ghost: 'rgba(238,240,255,.62)', ghostBad: 'rgba(255,93,115,.55)', ghostBox: 'rgba(238,240,255,.5)',
    sel: '#ffb547', selFill: 'rgba(255,181,71,.08)', thumb: '#ffb547', prev: '#070914',
    svgDead: '#1a2045', svgTint: '#2d3570', svgLive: '#ffb547', svgBorn: '#fff4d1', svgFocus: '#eef0ff', svgDie: '#ff5d73', svgOn: '#2a1600', svg3: '#ffe3a3', svgDim: '#a0a7cc',
    rc0: '#141938', rc1: '#070914', rcBoard: '#070914', rcLine: '#262c52', rcGrid: 'rgba(255,181,71,.07)', rcInk: '#eef0ff', rcAcc: '#ffb547', rcDim: '#a0a7cc',
  },
  light: {
    stops: [[0, [232, 116, 48]], [1, [247, 181, 0]], [2, [245, 160, 20]], [4, [240, 138, 36]], [8, [232, 116, 48]], [40, [214, 64, 96]], [150, [150, 62, 190]], [255, [86, 70, 210]]],
    trail: [130, 100, 230], trailA: 0.6, meta: '#f5f2ea',
    void: '#e8e2d4', board: '#fffdf8', grid: 'rgba(150,132,105,.22)', guide: 'rgba(190,110,0,.14)',
    wrap: 'rgba(190,110,0,.45)', wall: 'rgba(209,51,79,.6)', ghost: 'rgba(31,28,48,.42)', ghostBad: 'rgba(209,51,79,.5)', ghostBox: 'rgba(31,28,48,.4)',
    sel: '#d98200', selFill: 'rgba(245,165,36,.1)', thumb: '#e8862a', prev: '#fbf8f1',
    svgDead: '#ebe4d6', svgTint: '#f8dca8', svgLive: '#f5a524', svgBorn: '#ffd24d', svgFocus: '#1f1c30', svgDie: '#d1334f', svgOn: '#2a1600', svg3: '#a85f00', svgDim: '#6c6780',
    rc0: '#fffdf8', rc1: '#efe8da', rcBoard: '#fffdf8', rcLine: '#d2c7b3', rcGrid: 'rgba(150,132,105,.18)', rcInk: '#1f1c30', rcAcc: '#b06300', rcDim: '#6c6780',
  },
};
let TH = THEMES.dark;
const LUT = new Uint8Array(256 * 3);
const TRA = new Uint8Array(TRAIL + 1);
function buildColours() {
  const st = TH.stops;
  for (let a = 0; a < 256; a++) {
    let k = 0; while (k < st.length - 2 && a > st[k + 1][0]) k++;
    const [a0, c0] = st[k], [a1, c1] = st[k + 1], t = a1 === a0 ? 0 : clamp((a - a0) / (a1 - a0), 0, 1);
    for (let j = 0; j < 3; j++) LUT[a * 3 + j] = Math.round(c0[j] + (c1[j] - c0[j]) * t);
  }
  for (let t = 0; t <= TRAIL; t++) TRA[t] = Math.round(255 * TH.trailA * (0.04 + 0.26 * t / TRAIL));
}
const cellRGB = a => `rgb(${LUT[a * 3]},${LUT[a * 3 + 1]},${LUT[a * 3 + 2]})`;
const darkMQ = matchMedia('(prefers-color-scheme: light)');
function themeName() { return S.theme === 'auto' ? (darkMQ.matches ? 'light' : 'dark') : S.theme; }
function applyTheme(rebuild) {
  const name = themeName();
  TH = THEMES[name]; buildColours();
  document.documentElement.dataset.theme = name;
  document.querySelector('meta[name="theme-color"]').setAttribute('content', TH.meta);
  if (!rebuild) return;
  version++; dirty = true; recap = null;
  redrawThumbs(); buildRules(); previews.forEach(drawPreview);
}
applyTheme(false);

/* ================= the world ================= */
const canvas = $('#board'), ctx = canvas.getContext('2d'), arena = $('#arena');
const off = document.createElement('canvas'), octx = off.getContext('2d');
let W = 0, H = 0, cur, nxt, age, trail, own, img;
let gen = 0, pop = 0, nextId = 1, ownersLive = false, version = 0, drawnVersion = -1;
let running = false, setup = null, sel = null, ghost = null, dirty = true;
const undoStack = [];

function alloc(w, h) {
  W = w; H = h;
  cur = new Uint8Array(w * h); nxt = new Uint8Array(w * h); age = new Uint8Array(w * h);
  trail = new Uint8Array(w * h); own = new Uint16Array(w * h);
  off.width = w; off.height = h; img = octx.createImageData(w, h);
  pop = 0; version++;
}
const wrapX = x => ((x % W) + W) % W, wrapY = y => ((y % H) + H) % H;
const wrapDelta = (d, n) => { d = ((d % n) + n) % n; return d > n / 2 ? d - n : d; };
function idx(x, y) {
  if (S.wrap) return wrapY(y) * W + wrapX(x);
  return x < 0 || y < 0 || x >= W || y >= H ? -1 : y * W + x;
}
function setCell(i, v, id = 0) {
  if (i < 0) return;
  if (v) { if (!cur[i]) { cur[i] = 1; pop++; } age[i] = PLACED_AGE; own[i] = id; trail[i] = 0; }
  else { if (cur[i]) { cur[i] = 0; pop--; } age[i] = 0; own[i] = 0; trail[i] = 0; }
}
function edited() { version++; dirty = true; stats(); scheduleSave(); }

function snapshot() { return { W, H, gen, cur: cur.slice(), own: own.slice(), age: age.slice() }; }
function restore(s) {
  if (s.W !== W || s.H !== H) alloc(s.W, s.H);
  cur.set(s.cur); own.set(s.own); age.set(s.age); trail.fill(0);
  pop = 0; for (let i = 0; i < cur.length; i++) pop += cur[i];
  gen = s.gen; ownersLive = true; sel = null; edited();
}
function pushUndo() { undoStack.push(snapshot()); if (undoStack.length > 40) undoStack.shift(); ui(); }

function step() {
  const w = W, h = H, c = cur, n = nxt, A = age, T = trail, wrap = S.wrap;
  let p = 0, changed = false;
  for (let y = 0; y < h; y++) {
    const ru = y > 0 ? (y - 1) * w : (wrap ? (h - 1) * w : -1);
    const rm = y * w;
    const rd = y < h - 1 ? (y + 1) * w : (wrap ? 0 : -1);
    for (let x = 0; x < w; x++) {
      const xl = x > 0 ? x - 1 : (wrap ? w - 1 : -1);
      const xr = x < w - 1 ? x + 1 : (wrap ? 0 : -1);
      let s = 0;
      if (ru >= 0) { s += c[ru + x]; if (xl >= 0) s += c[ru + xl]; if (xr >= 0) s += c[ru + xr]; }
      if (rd >= 0) { s += c[rd + x]; if (xl >= 0) s += c[rd + xl]; if (xr >= 0) s += c[rd + xr]; }
      if (xl >= 0) s += c[rm + xl];
      if (xr >= 0) s += c[rm + xr];
      const i = rm + x, a = c[i];
      if (s === 3 || (s === 2 && a)) {
        n[i] = 1; p++;
        if (a) { if (A[i] < 255) A[i]++; } else { A[i] = 1; T[i] = 0; changed = true; }
      } else {
        n[i] = 0;
        if (a) { A[i] = 0; T[i] = TRAIL; changed = true; } else if (T[i]) T[i]--;
      }
    }
  }
  cur = n; nxt = c; pop = p; gen++;
  if (ownersLive) { own.fill(0); ownersLive = false; }
  sel = null; version++;
  return changed;
}

/* ================= view ================= */
let cw = 1, ch = 1, dpr = 1, z = 10, ox = 0, oy = 0;
const fitZ = () => Math.min(cw / W, ch / H);   // the whole board fits the screen
const minZ = () => fitZ();                       // no point zooming out further than that
function clampView() {
  z = clamp(z, minZ(), 60);
  // a side that fits on screen stays centred; a side bigger than the screen can't be pulled past its edges
  const bw = W * z, bh = H * z;
  ox = bw <= cw + 0.5 ? (cw - bw) / 2 : clamp(ox, cw - bw, 0);
  oy = bh <= ch + 0.5 ? (ch - bh) / 2 : clamp(oy, ch - bh, 0);
  dirty = true;
}
function fit() { z = fitZ(); ox = (cw - W * z) / 2; oy = (ch - H * z) / 2; clampView(); }
function focus(cx, cy, zz) { z = clamp(zz, minZ(), 60); ox = cw / 2 - cx * z; oy = ch / 2 - cy * z; clampView(); }
function zoomAt(f, sx, sy) {
  const nz = clamp(z * f, minZ(), 60);
  ox = sx - (sx - ox) * nz / z; oy = sy - (sy - oy) * nz / z; z = nz; clampView();
}
function resize() {
  const r = arena.getBoundingClientRect();
  const first = cw === 1;
  const wx = (cw / 2 - ox) / z, wy = (ch / 2 - oy) / z;     // keep the middle of the view in the middle (F11, rotation)
  cw = Math.max(1, r.width); ch = Math.max(1, r.height); dpr = Math.min(window.devicePixelRatio || 1, 2.5);
  canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
  if (first) homeView(); else { ox = cw / 2 - wx * z; oy = ch / 2 - wy * z; clampView(); }
}
function liveBox() {
  let x0 = W, y0 = H, x1 = -1, y1 = -1;
  for (let y = 0; y < H; y++) { const r = y * W; for (let x = 0; x < W; x++) if (cur[r + x]) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; y1 = y; } }
  return x1 < 0 ? null : { x0, y0, x1, y1, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}
function homeView() {
  const b = liveBox();
  if (b) focus(b.x0 + b.w / 2, b.y0 + b.h / 2, Math.min(cw / (b.w + 14), ch / (b.h + 14), 22));
  else focus(W / 2, H / 2, Math.max(fitZ(), Math.min(cw / 38, 16)));
}
const cellAt = (sx, sy) => [Math.floor((sx - ox) / z), Math.floor((sy - oy) / z)];

/* ================= rendering ================= */
function drawCells() {
  const d = img.data, n = W * H, useAge = S.age, tr = S.trails, tc = TH.trail;
  for (let i = 0, j = 0; i < n; i++, j += 4) {
    if (cur[i]) { const k = (useAge ? age[i] : 8) * 3; d[j] = LUT[k]; d[j + 1] = LUT[k + 1]; d[j + 2] = LUT[k + 2]; d[j + 3] = 255; }
    else if (tr && trail[i]) { d[j] = tc[0]; d[j + 1] = tc[1]; d[j + 2] = tc[2]; d[j + 3] = TRA[trail[i]]; }
    else d[j + 3] = 0;
  }
  octx.putImageData(img, 0, 0);
  drawnVersion = version;
}
function render() {
  dirty = false;
  if (drawnVersion !== version) drawCells();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.fillStyle = TH.void; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(dpr * z, 0, 0, dpr * z, dpr * ox, dpr * oy);
  ctx.fillStyle = TH.board; ctx.fillRect(0, 0, W, H);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(off, 0, 0);
  const x0 = Math.max(0, Math.floor(-ox / z)), x1 = Math.min(W, Math.ceil((cw - ox) / z));
  const y0 = Math.max(0, Math.floor(-oy / z)), y1 = Math.min(H, Math.ceil((ch - oy) / z));
  if (S.lines && z >= 6) {
    ctx.beginPath();
    for (let x = x0; x <= x1; x++) { ctx.moveTo(x, y0); ctx.lineTo(x, y1); }
    for (let y = y0; y <= y1; y++) { ctx.moveTo(x0, y); ctx.lineTo(x1, y); }
    ctx.lineWidth = Math.min(0.14, 1.6 / z); ctx.strokeStyle = TH.grid; ctx.stroke();
    if (z >= 10) { // faint guide every 10 cells
      ctx.beginPath();
      for (let x = Math.ceil(x0 / 10) * 10; x <= x1; x += 10) { ctx.moveTo(x, y0); ctx.lineTo(x, y1); }
      for (let y = Math.ceil(y0 / 10) * 10; y <= y1; y += 10) { ctx.moveTo(x0, y); ctx.lineTo(x1, y); }
      ctx.lineWidth = 1 / z; ctx.strokeStyle = TH.guide; ctx.stroke();
    }
  }
  ctx.lineWidth = 2 / z;
  ctx.strokeStyle = S.wrap ? TH.wrap : TH.wall;
  ctx.setLineDash(S.wrap ? [6 / z, 5 / z] : []); ctx.strokeRect(0, 0, W, H); ctx.setLineDash([]);

  if (ghost) {
    for (const [x, y] of ghost.cells) {
      const inside = S.wrap || (x >= 0 && y >= 0 && x < W && y < H);
      ctx.fillStyle = inside ? TH.ghost : TH.ghostBad;
      const gx = S.wrap ? wrapX(x) : x, gy = S.wrap ? wrapY(y) : y;
      ctx.fillRect(gx + .06, gy + .06, .88, .88);
    }
    const b = ghost.box;
    ctx.lineWidth = 1.5 / z; ctx.strokeStyle = TH.ghostBox; ctx.setLineDash([4 / z, 3 / z]);
    ctx.strokeRect(b.x - .5, b.y - .5, b.w + 1, b.h + 1); ctx.setLineDash([]);
  }
  const tools = $('#selTools');
  if (sel && !ghost) {
    ctx.lineWidth = 2 / z; ctx.strokeStyle = TH.sel; ctx.setLineDash([5 / z, 4 / z]);
    ctx.strokeRect(sel.x - .45, sel.y - .45, sel.w + .9, sel.h + .9); ctx.setLineDash([]);
    ctx.fillStyle = TH.selFill; ctx.fillRect(sel.x - .45, sel.y - .45, sel.w + .9, sel.h + .9);
    let tx = (sel.x + sel.w / 2) * z + ox, ty = (sel.y - .45) * z + oy - 8;
    tx = clamp(tx, 100, cw - 100);
    if (ty < 56) ty = (sel.y + sel.h + .45) * z + oy + 56;
    ty = clamp(ty, 56, ch - 8);
    tools.style.left = tx + 'px'; tools.style.top = ty + 'px';
    tools.classList.add('on');
  } else tools.classList.remove('on');
}

/* ================= groups (shapes on the board) ================= */
function groupFromPoints(pts, id) {
  const n = normalize(pts);
  let mx = Infinity, my = Infinity; for (const [x, y] of pts) { mx = Math.min(mx, x); my = Math.min(my, y); }
  return { x: S.wrap ? wrapX(mx) : mx, y: S.wrap ? wrapY(my) : my, rel: n.cells, w: n.w, h: n.h, id };
}
function groupById(id, ax, ay) {
  const pts = [];
  for (let i = 0; i < W * H; i++) if (cur[i] && own[i] === id) {
    let x = i % W, y = (i / W) | 0;
    if (S.wrap) { x = ax + wrapDelta(x - ax, W); y = ay + wrapDelta(y - ay, H); }
    pts.push([x, y]);
  }
  return pts.length ? groupFromPoints(pts, id) : null;
}
function groupAt(cx, cy) {
  const i0 = idx(cx, cy);
  if (i0 < 0 || !cur[i0]) return null;
  if (own[i0]) return groupById(own[i0], cx, cy);
  // not a placed shape (e.g. after running): take the cells that touch, with gaps of up to one cell
  const seen = new Set([i0]), q = [[cx, cy]], pts = [];
  while (q.length && pts.length < 20000) {
    const [x, y] = q.pop(); pts.push([x, y]);
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
      if (!dx && !dy) continue;
      const i = idx(x + dx, y + dy);
      if (i >= 0 && cur[i] && !own[i] && !seen.has(i)) { seen.add(i); q.push([x + dx, y + dy]); }
    }
  }
  return groupFromPoints(pts, 0);
}
function inGroup(g, cx, cy) {
  if (!g) return false;
  const i = idx(cx, cy);
  return g.rel.some(([dx, dy]) => idx(g.x + dx, g.y + dy) === i);
}
function eraseGroup(g) { for (const [dx, dy] of g.rel) setCell(idx(g.x + dx, g.y + dy), 0); }
function stamp(rel, x, y) {
  const id = nextId++; if (nextId > 65000) nextId = 1;
  for (const [dx, dy] of rel) setCell(idx(x + dx, y + dy), 1, id);
  ownersLive = true;
  return groupById(id, x, y);
}
function buzz(ms = 12) { if (S.haptics) try { navigator.vibrate?.(ms); } catch {} }

/* selection tools */
function selOp(kind) {
  if (!sel) return;
  const g = sel; pushUndo();
  if (kind === 'del') { eraseGroup(g); sel = null; edited(); return; }
  if (kind === 'copy') { sel = stamp(g.rel, g.x + g.w + 2, g.y); edited(); buzz(); return; }
  eraseGroup(g);
  if (kind === 'rot') {
    const rel = g.rel.map(([x, y]) => [g.h - 1 - y, x]);
    sel = stamp(rel, g.x + Math.floor((g.w - g.h) / 2), g.y + Math.floor((g.h - g.w) / 2));
  } else if (kind === 'flip') {
    sel = stamp(g.rel.map(([x, y]) => [g.w - 1 - x, y]), g.x, g.y);
  }
  edited();
}
$('#sRot').onclick = () => selOp('rot');
$('#sFlip').onclick = () => selOp('flip');
$('#sCopy').onclick = () => selOp('copy');
$('#sDel').onclick = () => selOp('del');

/* ================= board input ================= */
const pts = new Map();
let gest = null, pinch = null;
function local(e) { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
function paintLine(a, b, v) {
  let [x0, y0] = a; const [x1, y1] = b;
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let err = dx + dy;
  for (;;) {
    setCell(idx(x0, y0), v);
    if (x0 === x1 && y0 === y1) break;
    const e2 = 2 * err;
    if (e2 >= dy) { err += dy; x0 += sx; }
    if (e2 <= dx) { err += dx; y0 += sy; }
  }
}
function startDraw(g) {
  pushUndo();
  const i = idx(g.cell[0], g.cell[1]);
  g.type = 'draw'; g.val = i >= 0 && !cur[i] ? 1 : 0; g.last = g.cell;
  sel = null; paintLine(g.cell, g.cell, g.val); edited(); hideHint();
}
function pinchStart() {
  const [a, b] = [...pts.values()];
  pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, z, ox, oy };
}
function endMove(commit) {
  if (!gest || gest.type !== 'move') return;
  const g = gest.g;
  const dx = commit ? gest.dx : 0, dy = commit ? gest.dy : 0;
  sel = stamp(g.rel, g.x + dx, g.y + dy);
  ghost = null; edited();
  if (dx || dy) buzz(8);
}

canvas.addEventListener('pointerdown', e => {
  if (e.button > 0) return;
  canvas.setPointerCapture?.(e.pointerId);
  const p = local(e); pts.set(e.pointerId, p);
  if (pts.size === 2) {
    if (gest?.type === 'move') endMove(true);
    gest = null; pinchStart(); return;
  }
  if (pts.size > 2) return;
  const cell = cellAt(p.x, p.y), i = idx(cell[0], cell[1]);
  gest = { type: S.tool === 'draw' ? 'drawpending' : 'pending', sx: p.x, sy: p.y, cell, hit: i >= 0 && !!cur[i], t: performance.now() };
  if (gest.type === 'drawpending') {
    const g = gest;
    setTimeout(() => { if (gest === g && g.type === 'drawpending' && pts.size === 1) startDraw(g); }, 110);
  }
});
canvas.addEventListener('pointermove', e => {
  if (!pts.has(e.pointerId)) return;
  const p = local(e); pts.set(e.pointerId, p);
  if (pinch && pts.size >= 2) {
    const [a, b] = [...pts.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y) || 1, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const wx = (pinch.mx - pinch.ox) / pinch.z, wy = (pinch.my - pinch.oy) / pinch.z;
    z = clamp(pinch.z * d / pinch.d, minZ(), 60); ox = mx - wx * z; oy = my - wy * z; clampView();
    return;
  }
  const g = gest; if (!g) return;
  const moved = Math.hypot(p.x - g.sx, p.y - g.sy);
  if (g.type === 'drawpending' && moved > 4) startDraw(g);
  if (g.type === 'draw') {
    const c = cellAt(p.x, p.y);
    if (c[0] !== g.last[0] || c[1] !== g.last[1]) { paintLine(g.last, c, g.val); g.last = c; edited(); }
  } else if (g.type === 'pending' && moved > 6) {
    if (g.hit) {
      const grp = inGroup(sel, g.cell[0], g.cell[1]) ? sel : groupAt(g.cell[0], g.cell[1]);
      if (grp) {
        if (running) setRunning(false);
        pushUndo(); eraseGroup(grp); edited();
        Object.assign(g, { type: 'move', g: grp, dx: 0, dy: 0 }); sel = null;
      }
    } else Object.assign(g, { type: 'pan', ox0: ox, oy0: oy });
  }
  if (g.type === 'pan') { ox = g.ox0 + p.x - g.sx; oy = g.oy0 + p.y - g.sy; clampView(); }
  if (g.type === 'move') {
    const c = cellAt(p.x, p.y);
    g.dx = c[0] - g.cell[0]; g.dy = c[1] - g.cell[1];
    const gg = g.g, cells = gg.rel.map(([x, y]) => [gg.x + g.dx + x, gg.y + g.dy + y]);
    ghost = { cells, box: { x: gg.x + g.dx, y: gg.y + g.dy, w: gg.w, h: gg.h } };
    dirty = true;
  }
});
function pointerEnd(e) {
  if (!pts.has(e.pointerId)) return;
  pts.delete(e.pointerId);
  if (pinch) { if (pts.size < 2) pinch = null; if (!pts.size) gest = null; return; }
  const g = gest; gest = null; if (!g) return;
  if (g.type === 'drawpending') { if (e.type === 'pointerup') { startDraw(g); } }
  else if (g.type === 'move') { gest = g; endMove(e.type === 'pointerup'); gest = null; }
  else if (g.type === 'pending' && e.type === 'pointerup') {
    if (g.hit) sel = inGroup(sel, g.cell[0], g.cell[1]) ? null : groupAt(g.cell[0], g.cell[1]);
    else sel = null;
    dirty = true;
  }
  if (g.type === 'draw' || g.type === 'drawpending') scheduleSave();
}
canvas.addEventListener('pointerup', pointerEnd);
canvas.addEventListener('pointercancel', pointerEnd);
canvas.addEventListener('wheel', e => { e.preventDefault(); const p = local(e); zoomAt(Math.exp(-e.deltaY * 0.0015), p.x, p.y); }, { passive: false });
canvas.addEventListener('contextmenu', e => e.preventDefault());
$('#zIn').onclick = () => zoomAt(1.4, cw / 2, ch / 2);
$('#zOut').onclick = () => zoomAt(1 / 1.4, cw / 2, ch / 2);
$('#zFit').onclick = () => fit();

/* ================= tray: drag shapes onto the board ================= */
const ORDER = ['glider', 'lwss', 'blinker', 'pulsar', 'pentadecathlon', 'gosper', 'eater', 'block', 'rpent', 'acorn'];
for (const p of PATTERNS) if (!ORDER.includes(p.id)) ORDER.push(p.id);
const strip = $('#strip'), dragChip = $('#dragChip');

function drawThumb(cv, o, pad = 1) {
  const c = cv.getContext('2d'), s = Math.min(cv.width / (o.w + pad * 2), cv.height / (o.h + pad * 2));
  const x0 = (cv.width - o.w * s) / 2, y0 = (cv.height - o.h * s) / 2, g = s > 6 ? s * 0.12 : 0;
  c.clearRect(0, 0, cv.width, cv.height);
  c.fillStyle = TH.thumb;
  for (const [x, y] of o.cells) c.fillRect(x0 + x * s + g / 2, y0 + y * s + g / 2, s - g, s - g);
}
const oriented = p => orient(p.cells, S.rot, S.flip);
function buildTray() {
  strip.innerHTML = '';
  for (const id of ORDER) {
    const p = PAT[id];
    const b = document.createElement('button');
    b.className = 'chip'; b.dataset.id = id; b.title = p.name;
    b.innerHTML = `<canvas width="100" height="100"></canvas><span>${p.short || p.name}</span>`;
    strip.appendChild(b);
    trayDrag(b, p);
  }
  const more = document.createElement('button');
  more.className = 'chip more';
  more.innerHTML = `<svg class="i"><use href="#i-book"/></svg><span>All shapes</span>`;
  more.onclick = () => showSheet('lexSheet');
  strip.appendChild(more);
  redrawThumbs();
}
function redrawThumbs() {
  for (const b of strip.querySelectorAll('.chip[data-id]')) drawThumb(b.querySelector('canvas'), oriented(PAT[b.dataset.id]));
}
let press = null;
const wideLayout = () => matchMedia('(min-width: 900px) and (min-aspect-ratio: 1/1), (max-height: 520px) and (min-aspect-ratio: 4/3)').matches;
function trayDrag(b, p) {
  b.addEventListener('pointerdown', e => {
    if (e.button > 0) return;
    if (e.pointerType === 'mouse') e.preventDefault();
    const st = { id: e.pointerId, x: e.clientX, y: e.clientY, type: e.pointerType, p, b, started: false, lx: e.clientX, ly: e.clientY };
    press = st;
    st.timer = setTimeout(() => { if (press === st && !st.started) beginDrag(st); }, 320);
  });
  b.addEventListener('contextmenu', e => e.preventDefault());
}
strip.addEventListener('touchmove', e => { if (press?.started) e.preventDefault(); }, { passive: false });
strip.addEventListener('wheel', e => { if (!wideLayout() && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { strip.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
function beginDrag(st) {
  st.started = true; clearTimeout(st.timer);
  st.o = oriented(st.p);
  st.b.classList.add('lift');
  drawThumb(dragChip.querySelector('canvas'), st.o);
  buzz(10); hideHint();
  dragMove(st.lx, st.ly);
}
function dragMove(x, y) {
  const st = press; st.lx = x; st.ly = y;
  const lift = st.type === 'mouse' ? 0 : 64;          // keep the shape visible above the finger
  const px = x, py = y - lift;
  const r = canvas.getBoundingClientRect();
  const over = px >= r.left && px <= r.right && py >= r.top && py <= r.bottom;
  if (over) {
    const c = cellAt(px - r.left, py - r.top), o = st.o;
    const tx = c[0] - Math.floor(o.w / 2), ty = c[1] - Math.floor(o.h / 2);
    ghost = { cells: o.cells.map(([a, b]) => [tx + a, ty + b]), box: { x: tx, y: ty, w: o.w, h: o.h }, tx, ty, rel: o.cells };
    dragChip.classList.remove('on');
  } else {
    ghost = null;
    dragChip.style.transform = `translate(${px - 32}px, ${py - 32}px)`;
    dragChip.classList.add('on');
  }
  dirty = true;
}
function dragFinish(drop) {
  const st = press; press = null;
  st.b.classList.remove('lift'); dragChip.classList.remove('on');
  if (drop && ghost) {
    pushUndo();
    sel = stamp(ghost.rel, ghost.tx, ghost.ty);
    edited(); buzz(18); markHinted();
  }
  ghost = null; dirty = true;
}
window.addEventListener('pointermove', e => {
  const st = press; if (!st || e.pointerId !== st.id) return;
  const dx = e.clientX - st.x, dy = e.clientY - st.y;
  st.lx = e.clientX; st.ly = e.clientY;
  if (!st.started) {
    const any = Math.hypot(dx, dy);
    if (st.type === 'mouse' || wideLayout() ? any > 5 : (dy < -10 && Math.abs(dy) > Math.abs(dx) * 1.1)) beginDrag(st);
    else if (Math.abs(dx) > 12) { clearTimeout(st.timer); press = null; }   // the tray is being scrolled
  }
  if (st.started) dragMove(e.clientX, e.clientY);
});
window.addEventListener('pointerup', e => {
  const st = press; if (!st || e.pointerId !== st.id) return;
  clearTimeout(st.timer);
  if (st.started) dragFinish(true);
  else { press = null; placeCentered(st.p); }
});
window.addEventListener('pointercancel', e => {
  const st = press; if (!st || e.pointerId !== st.id) return;
  clearTimeout(st.timer);
  if (st.started) dragFinish(false); else press = null;
});
function placeCentered(p) {
  const o = oriented(p);
  const cx = Math.floor((cw / 2 - ox) / z), cy = Math.floor((ch / 2 - oy) / z);
  let tx = cx - Math.floor(o.w / 2), ty = cy - Math.floor(o.h / 2);
  if (!S.wrap) { tx = clamp(tx, 0, Math.max(0, W - o.w)); ty = clamp(ty, 0, Math.max(0, H - o.h)); }
  pushUndo();
  sel = stamp(o.cells, tx, ty);
  // make sure it's on screen and big enough to grab
  if (z * Math.max(o.w, o.h) > Math.min(cw, ch) * 0.9 || z < 6) focus(tx + o.w / 2, ty + o.h / 2, Math.min(cw / (o.w + 10), ch / (o.h + 10), 16));
  edited(); buzz(18); hideHint(); markHinted();
}
$('#bRot').onclick = () => { S.rot = (S.rot + 1) % 4; saveSettings(); redrawThumbs(); };
$('#bFlip').onclick = () => { S.flip = !S.flip; saveSettings(); redrawThumbs(); };

/* ================= play controls ================= */
let acc = 0, wl = null;
async function wake() { try { wl = await navigator.wakeLock?.request('screen'); } catch {} }
function releaseWake() { try { wl?.release(); } catch {} wl = null; }
function setRunning(on) {
  if (on && pop === 0) { toast('The board is empty. Drag in a shape first.'); return; }
  running = on;
  if (on) { acc = 0.999; sel = null; ghost = null; wake(); ensureGuard(); hideHint(); }
  else { releaseWake(); saveBoard(); }
  dirty = true; ui();
}
function advance() {
  if (gen === 0) { setup = snapshot(); pushUndo(); }   // Undo after a run brings the setup back
  const changed = step();
  if (pop === 0) { if (running) setRunning(false); toast(`Everything died out at generation ${gen.toLocaleString('en')}.`); }
  else if (!changed) { if (running) setRunning(false); toast(`Stable at generation ${gen.toLocaleString('en')}: nothing changes any more.`); }
}
$('#bPlay').onclick = () => setRunning(!running);
$('#bStep').onclick = () => { if (running) setRunning(false); if (pop === 0) return toast('The board is empty.'); advance(); dirty = true; stats(); ui(); scheduleSave(); };
$('#bReset').onclick = () => {
  if (!setup) return;
  if (running) setRunning(false);
  pushUndo(); restore(setup); ui(); toast('Back to your setup');
};
$('#bUndo').onclick = () => {
  if (!undoStack.length) return;
  if (running) setRunning(false);
  restore(undoStack.pop());
  ui();
};
$('#bClear').onclick = () => {
  if (pop === 0 && gen === 0) return;
  if (running) setRunning(false);
  pushUndo(); cur.fill(0); own.fill(0); age.fill(0); trail.fill(0); pop = 0; gen = 0; setup = null; sel = null;
  edited(); ui(); showHint();
};
$('#bRandom').onclick = () => {
  if (running) setRunning(false);
  pushUndo(); trail.fill(0); own.fill(0); pop = 0;
  for (let i = 0; i < cur.length; i++) { const v = Math.random() < 0.28 ? 1 : 0; cur[i] = v; age[i] = v ? PLACED_AGE : 0; pop += v; }
  gen = 0; setup = null; sel = null; edited(); ui(); hideHint();
};
const speedIn = $('#speed');
function speedLabel() { const v = SPEEDS[S.speed]; $('#speedOut').textContent = (v < 1 ? '½' : v) + ' gen/s'; }
speedIn.value = S.speed; speedLabel();
speedIn.addEventListener('input', () => { S.speed = +speedIn.value; speedLabel(); saveSettings(); });

for (const b of document.querySelectorAll('#tools button')) b.onclick = () => { S.tool = b.dataset.tool; saveSettings(); ui(); };

/* ================= UI state ================= */
let shownGen = -1, shownPop = -1;
function stats() {
  if (gen !== shownGen) { $('#gen').textContent = gen.toLocaleString('en'); shownGen = gen; }
  if (pop !== shownPop) { $('#pop').textContent = pop.toLocaleString('en'); shownPop = pop; }
}
function ui() {
  const pb = $('#bPlay');
  pb.classList.toggle('on', running);
  pb.querySelector('use').setAttribute('href', running ? '#i-pause' : '#i-play');
  pb.setAttribute('aria-label', running ? 'Pause' : 'Play');
  const badge = $('#badge');
  badge.textContent = running ? 'RUNNING' : gen === 0 ? 'SETUP' : 'PAUSED';
  badge.classList.toggle('run', running);
  $('#bUndo').disabled = !undoStack.length;
  $('#bReset').disabled = !setup || gen === 0;
  for (const b of document.querySelectorAll('#tools button')) b.classList.toggle('on', b.dataset.tool === S.tool);
  canvas.style.cursor = S.tool === 'draw' ? 'crosshair' : 'grab';
  stats();
}
function hideHint() { $('#hint').classList.add('off'); }
function showHint() { if (pop === 0) $('#hint').classList.remove('off'); }
function markHinted() { if (!S.hinted) { S.hinted = true; saveSettings(); } }

/* ================= toast ================= */
let toastT = 0;
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
}

/* ================= save / load (RLE) ================= */
function encodeRLE() {
  const b = liveBox(); if (!b) return null;
  const rows = [];
  for (let y = b.y0; y <= b.y1; y++) {
    let line = '', val = -1, run = 0;
    const flush = () => { if (run) line += (run > 1 ? run : '') + (val ? 'o' : 'b'); };
    for (let x = b.x0; x <= b.x1; x++) { const v = cur[y * W + x]; if (v === val) run++; else { flush(); val = v; run = 1; } }
    if (val === 1) flush();
    rows.push(line);
  }
  let s = rows[0], gap = 1;
  for (const r of rows.slice(1)) { if (r === '') gap++; else { s += (gap > 1 ? gap : '') + '$' + r; gap = 1; } }
  return { ...b, rle: s + '!' };
}
function decodeRLE(str) {
  const cells = []; let x = 0, y = 0, n = '';
  for (const ch of str) {
    if (ch >= '0' && ch <= '9') { n += ch; continue; }
    const k = n ? parseInt(n, 10) : 1; n = '';
    if (ch === 'b' || ch === '.') x += k;
    else if (ch === '$') { y += k; x = 0; }
    else if (ch === '!') break;
    else if (/[a-zA-Z]/.test(ch)) { for (let i = 0; i < k; i++) cells.push([x + i, y]); x += k; }
    if (cells.length > 70000) break;
  }
  return normalize(cells);
}
function loadCells(o, sizeHint) {
  const need = Math.max(o.w, o.h) + 16, floor = sizeHint ? 0 : 128;   // shared boards get room to grow
  const size = sizeHint && SIZES.includes(sizeHint) && sizeHint >= need ? sizeHint : (SIZES.find(s => s >= Math.max(need, floor)) || 256);
  if (size !== S.size) { S.size = size; saveSettings(); }
  alloc(size, size);
  const tx = Math.floor((W - o.w) / 2), ty = Math.floor((H - o.h) / 2);
  const id = nextId++;
  for (const [x, y] of o.cells) setCell(idx(tx + x, ty + y), 1, id);
  ownersLive = true;
}
let saveT = 0;
function scheduleSave() { clearTimeout(saveT); if (!running) saveT = setTimeout(saveBoard, 700); }
function saveBoard() {
  const e = encodeRLE();
  store.set('board', e && e.rle.length < 400000 ? { size: W, rle: e.rle, x: e.x0, y: e.y0, gen } : { size: W, rle: '', gen: 0 });
}
function restoreBoard() {
  const b = store.get('board', null);
  alloc(S.size, S.size);
  if (!b || !b.rle) return;
  const o = decodeRLE(b.rle);
  if (b.size === W && b.x + o.w <= W && b.y + o.h <= H) {
    for (const [x, y] of o.cells) setCell(idx(b.x + x, b.y + y), 1, 0);
    gen = b.gen | 0;
  } else loadCells(o, S.size);
}
function loadFromHash() {
  const m = location.hash.match(/rle=([0-9bo$!.]+)/i);
  if (!m) return false;
  const o = decodeRLE(m[1]);
  history.replaceState(null, '', location.pathname + location.search);
  if (!o.cells.length) return false;
  loadCells(o, 0); gen = 0;
  return true;
}

/* ================= share ================= */
function shareLink() { const e = encodeRLE(); return e && e.rle.length <= 6000 ? GAME_URL + '#rle=' + e.rle : GAME_URL; }
function buildRecap() {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
  const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, 1350); bg.addColorStop(0, TH.rc0); bg.addColorStop(1, TH.rc1);
  g.fillStyle = bg; g.fillRect(0, 0, 1080, 1350);
  const F = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  g.fillStyle = TH.rcInk; g.font = `800 66px ${F}`; g.textBaseline = 'alphabetic';
  g.fillText("Conway's Game of Life", 60, 120);
  g.fillStyle = TH.rcAcc; g.font = `600 32px ${F}`; g.fillText("Paolo's Arcade", 60, 170);
  // board
  const bx = 60, by = 215, bs = 960;
  g.fillStyle = TH.rcBoard; g.strokeStyle = TH.rcLine; g.lineWidth = 3;
  g.beginPath(); g.roundRect ? g.roundRect(bx, by, bs, bs, 28) : g.rect(bx, by, bs, bs); g.fill(); g.stroke();
  g.save(); g.beginPath(); g.roundRect ? g.roundRect(bx + 2, by + 2, bs - 4, bs - 4, 26) : g.rect(bx, by, bs, bs); g.clip();
  const b = liveBox();
  if (b) {
    const span = Math.max(b.w, b.h, 14) + 6;
    const s = Math.min(bs / span, 64);
    const x0 = bx + (bs - b.w * s) / 2, y0 = by + (bs - b.h * s) / 2, gp = s >= 8 ? s * 0.1 : 0;
    if (s >= 10) {
      g.strokeStyle = TH.rcGrid; g.lineWidth = 1; g.beginPath();
      for (let x = x0 % s; x < bx + bs; x += s) { g.moveTo(x, by); g.lineTo(x, by + bs); }
      for (let y = y0 - Math.ceil((y0 - by) / s) * s; y < by + bs; y += s) { g.moveTo(bx, y); g.lineTo(bx + bs, y); }
      g.stroke();
    }
    for (let y = b.y0; y <= b.y1; y++) for (let x = b.x0; x <= b.x1; x++) {
      const i = y * W + x; if (!cur[i]) continue;
      g.fillStyle = cellRGB(S.age ? age[i] : 8);
      g.fillRect(x0 + (x - b.x0) * s + gp / 2, y0 + (y - b.y0) * s + gp / 2, s - gp, s - gp);
    }
  }
  g.restore();
  g.fillStyle = TH.rcInk; g.font = `700 44px ${F}`;
  g.fillText(gen ? `Generation ${gen.toLocaleString('en')}` : 'My setup, ready to run', 60, 1250);
  g.fillStyle = TH.rcDim; g.font = `500 34px ${F}`; g.textAlign = 'right';
  g.fillText(`${pop.toLocaleString('en')} cells alive`, 1020, 1250);
  g.textAlign = 'left'; g.fillStyle = TH.rcAcc; g.font = `600 30px ${F}`;
  g.fillText(GAME_URL.replace(/^https?:\/\//, ''), 60, 1305);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
let recap = null;
function ensureRecap() {
  const key = version + ':' + S.age + ':' + themeName();
  if (!recap || recap.key !== key) recap = { key, p: pop ? buildRecap() : Promise.resolve(null) };
  return recap.p;
}
async function share() {
  const blob = await ensureRecap();
  const link = pop ? shareLink() : GAME_URL;
  const text = !pop ? `Play Conway's Game of Life: ${link}`
    : gen ? `Generation ${gen.toLocaleString('en')} of my Game of Life, ${pop.toLocaleString('en')} cells still alive. Open my board and press play: ${link}`
    : `I built this in Conway's Game of Life. Open it and press play: ${link}`;
  const file = blob && new File([blob], 'game-of-life.png', { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: "Conway's Game of Life", text, url: link });
  } catch (e) { if (e?.name === 'AbortError') return; }
  if (blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'game-of-life.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  try { await navigator.clipboard.writeText(text); toast('Link copied'); } catch { toast(link.length < 120 ? link : 'Picture saved'); }
}
$('#bShare').addEventListener('pointerdown', () => ensureRecap());   // build the picture before the tap ends
$('#bShare').addEventListener('click', share);

/* ================= sheets + back gesture ================= */
let openSheet = null, guard = false;
function ensureGuard() { if (!guard) { try { history.pushState({ gol: 1 }, ''); guard = true; } catch {} } }
function showSheet(id) {
  if (openSheet) hideSheet();
  openSheet = $('#' + id); openSheet.classList.add('on');
  openSheet.querySelector('.sh-body').scrollTop = 0;
  ensureGuard();
  if (id === 'lexSheet') lexStart();
  if (id === 'setSheet') syncSettings();
}
function hideSheet() { if (!openSheet) return; openSheet.classList.remove('on'); openSheet = null; lexStop(); }
for (const b of document.querySelectorAll('[data-close]')) b.onclick = hideSheet;
$('#setSheet').addEventListener('click', e => { if (e.target.id === 'setSheet') hideSheet(); });
$('#bRules').onclick = () => showSheet('rulesSheet');
$('#bLex').onclick = () => showSheet('lexSheet');
$('#bSet').onclick = () => showSheet('setSheet');
window.addEventListener('popstate', () => {
  guard = false;
  if (openSheet) { hideSheet(); ensureGuard(); }
  else if (running) { setRunning(false); ensureGuard(); }
  else if (sel) { sel = null; dirty = true; ensureGuard(); }
});

/* settings */
function syncSettings() {
  for (const t of document.querySelectorAll('.tog')) t.classList.toggle('on', !!S[t.dataset.set]);
  for (const b of document.querySelectorAll('#sizes button')) b.classList.toggle('on', +b.dataset.size === W);
  for (const b of document.querySelectorAll('#themes button')) b.classList.toggle('on', b.dataset.theme === S.theme);
}
for (const b of document.querySelectorAll('#themes button')) b.onclick = () => { S.theme = b.dataset.theme; saveSettings(); syncSettings(); applyTheme(true); };
darkMQ.addEventListener?.('change', () => { if (S.theme === 'auto') applyTheme(true); });
for (const t of document.querySelectorAll('.tog')) t.onclick = () => {
  const k = t.dataset.set; S[k] = !S[k]; saveSettings(); syncSettings(); version++; dirty = true;
  if (k === 'haptics' && S.haptics) buzz(20);
};
for (const b of document.querySelectorAll('#sizes button')) b.onclick = () => {
  const n = +b.dataset.size; if (n === W) return;
  if (running) setRunning(false);
  const old = { W, H, cur: cur.slice(), age: age.slice() };
  alloc(n, n);
  const dx = Math.floor((n - old.W) / 2), dy = Math.floor((n - old.H) / 2);
  for (let y = 0; y < old.H; y++) for (let x = 0; x < old.W; x++) {
    const i = y * old.W + x; if (!old.cur[i]) continue;
    const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= n || Y >= n) continue;
    const j = Y * n + X; cur[j] = 1; age[j] = old.age[i]; pop++;
  }
  S.size = n; saveSettings();
  undoStack.length = 0; setup = null; sel = null; gen = 0;
  edited(); fit(); syncSettings(); ui();
  toast(`Board is now ${n} × ${n}`);
};

/* ================= small simulator for pictures + previews ================= */
class Mini {
  constructor(w, h) { this.w = w; this.h = h; this.a = new Uint8Array(w * h); this.b = new Uint8Array(w * h); }
  put(cells, tx, ty) { for (const [x, y] of cells) this.a[((y + ty + this.h) % this.h) * this.w + ((x + tx + this.w) % this.w)] = 1; }
  step() {
    const { w, h, a, b } = this;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let s = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx || dy) s += a[((y + dy + h) % h) * w + ((x + dx + w) % w)];
      const i = y * w + x; b[i] = s === 3 || (s === 2 && a[i]) ? 1 : 0;
    }
    this.a = b; this.b = a;
  }
  grid() { const g = []; for (let y = 0; y < this.h; y++) g.push([...this.a.slice(y * this.w, y * this.w + this.w)]); return g; }
}
function counts(g) {
  return g.map((r, y) => r.map((_, x) => {
    let s = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if ((dx || dy) && g[y + dy]?.[x + dx]) s++; return s;
  }));
}

/* ================= rules page pictures ================= */
function svgGrid(g, o = {}) {
  const R = g.length, C = g[0].length, s = o.cell || 24, gap = Math.max(2, s * 0.12), Wd = C * s, Hd = R * s;
  const isF = (x, y) => o.focus && o.focus[0] === x && o.focus[1] === y;
  let out = `<svg viewBox="-3 -3 ${Wd + 6} ${Hd + 6}" width="${Wd + 6}" height="${Hd + 6}" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,-apple-system,Segoe UI,Roboto,sans-serif">`;
  for (let y = 0; y < R; y++) for (let x = 0; x < C; x++) {
    const v = g[y][x], X = x * s + gap / 2, Y = y * s + gap / 2, w = s - gap, f = isF(x, y);
    let fill = v ? TH.svgLive : TH.svgDead;
    if (!f && o.tint && !v) fill = TH.svgTint;
    if (f && o.born) fill = TH.svgBorn;
    const op = o.dim && !f ? 0.4 : 1;
    out += `<rect x="${X}" y="${Y}" width="${w}" height="${w}" rx="${s * 0.16}" fill="${fill}" opacity="${op}"/>`;
    if (f) out += `<rect x="${X - 1.5}" y="${Y - 1.5}" width="${w + 3}" height="${w + 3}" rx="${s * 0.2}" fill="none" stroke="${o.died ? TH.svgDie : TH.svgFocus}" stroke-width="2.5"/>`;
    if (f && o.born) out += `<rect x="${X - 5}" y="${Y - 5}" width="${w + 10}" height="${w + 10}" rx="${s * 0.26}" fill="none" stroke="${TH.svgLive}" stroke-opacity=".6" stroke-width="2"/>`;
    if (f && o.died) { const m = w * 0.28; out += `<path d="M${X + m} ${Y + m}L${X + w - m} ${Y + w - m}M${X + w - m} ${Y + m}L${X + m} ${Y + w - m}" stroke="${TH.svgDie}" stroke-width="3" stroke-linecap="round"/>`; }
    const label = o.labels ? o.labels[y][x] : o.nums ? (o.numsAll || f ? o.nums[y][x] : '') : '';
    if (label !== '' && label !== 0 && label != null) {
      const col = v ? TH.svgOn : (o.nums && label === 3 ? TH.svg3 : TH.svgDim);
      out += `<text x="${X + w / 2}" y="${Y + w / 2}" dy=".35em" text-anchor="middle" font-size="${s * 0.46}" font-weight="700" fill="${col}">${label}</text>`;
    }
  }
  return out + '</svg>';
}
function buildRules() {
  for (const id of ['figNbhd', 'figBlinker', 'figGlider']) for (const el of [...$('#' + id).children]) if (el.tagName !== 'FIGCAPTION') el.remove();
  const nb = [[1, 2, 3], [4, '', 5], [6, 7, 8]];
  $('#figNbhd').insertAdjacentHTML('afterbegin', svgGrid([[0, 0, 0], [0, 1, 0], [0, 0, 0]], { cell: 40, focus: [1, 1], tint: true, labels: nb }));
  const RULES = [
    ['die', 'Too lonely', 'A live cell with <b>0 or 1</b> live neighbours dies.', [[0, 0, 0], [0, 1, 0], [0, 0, 1]], 0],
    ['live', 'Just right', 'A live cell with <b>2 or 3</b> live neighbours lives on to the next generation.', [[1, 0, 0], [0, 1, 1], [0, 0, 0]], 1],
    ['die', 'Too crowded', 'A live cell with <b>4 or more</b> live neighbours dies.', [[1, 0, 1], [0, 1, 0], [1, 0, 1]], 0],
    ['live', 'Birth', 'A dead cell with <b>exactly 3</b> live neighbours comes alive.', [[0, 1, 0], [0, 0, 1], [1, 0, 0]], 1],
  ];
  let html = '';
  for (const [cls, h, p, g, after] of RULES) {
    const g2 = g.map(r => r.slice()); g2[1][1] = after;
    const n = counts(g);
    const before = svgGrid(g, { cell: 26, focus: [1, 1], nums: n });
    const aft = svgGrid(g2, { cell: 26, focus: [1, 1], dim: true, died: !after, born: after && !g[1][1] });
    html += `<div class="rule ${cls}"><div class="pic">${before}<span class="to">→</span>${aft}</div><div><h4>${h}</h4><p>${p}</p></div></div>`;
  }
  $('#ruleList').innerHTML = html;

  const m = new Mini(5, 5); m.put([[0, 0], [1, 0], [2, 0]], 1, 2);
  const g0 = m.grid(); m.step(); const g1 = m.grid();
  $('#figBlinker').insertAdjacentHTML('afterbegin',
    svgGrid(g0, { cell: 25, nums: counts(g0), numsAll: true }) + '<span class="to">→</span>' + svgGrid(g1, { cell: 25 }));

  const gl = new Mini(6, 6); gl.put(PAT.glider.cells, 0, 0);
  let frames = '';
  for (let i = 0; i <= 4; i++) { frames += `<div class="gl">${svgGrid(gl.grid().slice(0, 5).map(r => r.slice(0, 5)), { cell: 13 })}<span>Gen ${i}</span></div>`; gl.step(); }
  $('#figGlider').insertAdjacentHTML('afterbegin', frames);
}

/* ================= lexicon page ================= */
const previews = [];
function buildLexicon() {
  const body = $('#lexBody');
  for (const [cat, [title, about]] of Object.entries(CATS)) {
    body.insertAdjacentHTML('beforeend', `<div class="lex-cat"><h3>${title}</h3><p>${about}</p></div>`);
    for (const p of PATTERNS.filter(q => q.cat === cat)) {
      const el = document.createElement('div');
      el.className = 'entry';
      el.innerHTML = `<canvas width="224" height="168"></canvas><div><h4>${p.name}</h4><div class="tag">${p.tag}</div><p>${p.info}</p>
        <button class="tb"><svg class="i"><use href="#i-plus"/></svg>Place on board</button></div>`;
      el.querySelector('button').onclick = () => { hideSheet(); placeCentered(p); };
      body.appendChild(el);
      const pad = { still: [2, 2], oscillator: [4, 4], spaceship: [10, 4], gun: [10, 14], methuselah: [18, 14] }[cat];
      let w = p.rows[0].length + pad[0] * 2, h = p.rows.length + pad[1] * 2;
      if (p.id === 'glider') { w = 12; h = 9; }
      if (p.id === 'copperhead') { w = 14; h = 26; }
      // fill the 4:3 box
      if (w / h < 4 / 3) w = Math.round(h * 4 / 3); else h = Math.round(w * 3 / 4);
      const m = new Mini(w, h);
      const pv = { p, m, cv: el.querySelector('canvas'), w, h, gen: 0, visible: false,
        reset: cat === 'gun' ? (p.id === 'simkin' ? 420 : 200) : cat === 'methuselah' ? 160 : 0,
        gps: cat === 'gun' ? 18 : cat === 'methuselah' ? 14 : cat === 'spaceship' ? 8 : 4 };
      pv.init = () => { pv.m.a.fill(0); pv.m.put(p.cells, Math.floor((w - p.rows[0].length) / 2), Math.floor((h - p.rows.length) / 2)); pv.gen = 0; };
      pv.init(); previews.push(pv); drawPreview(pv);
    }
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => { for (const e of es) { const pv = previews.find(q => q.cv === e.target); if (pv) pv.visible = e.isIntersecting; } }, { root: body });
    previews.forEach(pv => io.observe(pv.cv));
  } else previews.forEach(pv => pv.visible = true);
}
function drawPreview(pv) {
  const c = pv.cv.getContext('2d'), s = Math.min(pv.cv.width / pv.w, pv.cv.height / pv.h);
  const x0 = (pv.cv.width - pv.w * s) / 2, y0 = (pv.cv.height - pv.h * s) / 2, gp = s > 6 ? s * 0.12 : 0;
  c.fillStyle = TH.prev; c.fillRect(0, 0, pv.cv.width, pv.cv.height);
  c.fillStyle = TH.thumb;
  const a = pv.m.a;
  for (let y = 0; y < pv.h; y++) for (let x = 0; x < pv.w; x++) if (a[y * pv.w + x]) c.fillRect(x0 + x * s + gp / 2, y0 + y * s + gp / 2, s - gp, s - gp);
}
let lexRaf = 0, lexLast = 0;
function lexStart() {
  cancelAnimationFrame(lexRaf); lexLast = performance.now();
  const tick = t => {
    const dt = Math.min(200, t - lexLast); lexLast = t;
    for (const pv of previews) {
      if (!pv.visible || pv.p.cat === 'still') continue;
      pv.acc = (pv.acc || 0) + dt / 1000 * pv.gps;
      let n = 0;
      while (pv.acc >= 1 && n < 4) { pv.m.step(); pv.gen++; pv.acc--; n++; if (pv.reset && pv.gen >= pv.reset) pv.init(); }
      if (n) drawPreview(pv);
    }
    lexRaf = requestAnimationFrame(tick);
  };
  lexRaf = requestAnimationFrame(tick);
}
function lexStop() { cancelAnimationFrame(lexRaf); }

/* ================= keyboard ================= */
// buttons drop focus after a tap/click, so Space always means play/pause (not "press the last button again")
document.addEventListener('pointerup', () => { const a = document.activeElement; if (a && a.tagName === 'BUTTON') a.blur(); });
window.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' && e.key !== ' ') return;
  if (openSheet) { if (e.key === 'Escape') hideSheet(); return; }
  const k = e.key.toLowerCase();
  if (k === ' ') { e.preventDefault(); setRunning(!running); }
  else if (k === 'n' || k === 'arrowright') $('#bStep').click();
  else if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); $('#bUndo').click(); }
  else if (k === 'r') sel ? selOp('rot') : $('#bRot').click();
  else if (k === 'f') sel ? selOp('flip') : $('#bFlip').click();
  else if (k === 'delete' || k === 'backspace') { if (sel) selOp('del'); }
  else if (k === 'escape') { sel = null; dirty = true; }
});

/* ================= main loop ================= */
let last = performance.now();
function frame(t) {
  const dt = Math.min(250, t - last); last = t;
  if (running) {
    acc += dt / 1000 * SPEEDS[S.speed];
    let n = 0; const maxN = 8;
    while (acc >= 1 && n < maxN && running) { advance(); acc -= 1; n++; }
    if (n === maxN) acc = Math.min(acc, 1);
    if (n) { dirty = true; stats(); }
  }
  if (dirty) render();
  requestAnimationFrame(frame);
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') saveBoard();
  else if (running) wake();
});
window.addEventListener('pagehide', saveBoard);

/* ================= start ================= */
const shared = loadFromHash();
if (!shared) restoreBoard();
buildTray(); buildRules(); buildLexicon();
new ResizeObserver(resize).observe(arena);
resize();
if (shared) { sel = null; toast('Shared board loaded. Press ▶ to run it.'); }
if (pop > 0 || gen > 0) hideHint();
if (!S.hinted) [...strip.children].slice(0, 3).forEach(c => c.classList.add('pulse'));
ui(); edited();
requestAnimationFrame(frame);
