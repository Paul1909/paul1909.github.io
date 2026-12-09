// Nonogram Studio: clues, solver and puzzle generator.
// Shared by the page (app.js) and the background worker (worker.js).
// Grid cells while solving: -1 unknown, 0 empty, 1 filled.
(function (G) {
'use strict';

// ---------- clues ----------
function runs(get, n) {
  const out = []; let r = 0;
  for (let i = 0; i < n; i++) {
    if (get(i) === 1) r++;
    else if (r) { out.push(r); r = 0; }
  }
  if (r) out.push(r);
  return out;
}
function cluesOf(grid, w, h) {
  const rows = [], cols = [];
  for (let y = 0; y < h; y++) rows.push(runs(i => grid[y * w + i], w));
  for (let x = 0; x < w; x++) cols.push(runs(i => grid[i * w + x], h));
  return { rows, cols };
}
function sameClue(a, b) {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}
// Is a clue possible in a line of length n? (blocks + one gap between each)
function clueFits(clue, n) {
  if (!clue.length) return true;
  let s = clue.length - 1;
  for (const c of clue) { if (!(c >= 1)) return false; s += c; }
  return s <= n;
}

// ---------- line solver ----------
// Finds every cell that is the same in all ways the clue can be placed in this line.
// Returns the improved line, or null when the clue cannot fit what is already known.
function solveLine(clue, line) {
  const n = line.length, k = clue.length, W = k + 1;
  const z = new Int32Array(n + 1), o = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) { z[i + 1] = z[i] + (line[i] === 0); o[i + 1] = o[i] + (line[i] === 1); }
  const can = (i, c) => i + c <= n && z[i + c] === z[i];
  // f[i][j]: cells i.. can still take blocks j..
  const f = new Uint8Array((n + 2) * W);
  for (let i = 0; i <= n; i++) f[i * W + k] = o[n] === o[i] ? 1 : 0;
  for (let j = k - 1; j >= 0; j--) {
    const c = clue[j];
    for (let i = n - 1; i >= 0; i--) {
      let ok = line[i] !== 1 && f[(i + 1) * W + j];
      if (!ok && can(i, c)) {
        const e = i + c;
        if (e === n) ok = j === k - 1;
        else ok = line[e] !== 1 && f[(e + 1) * W + j + 1];
      }
      f[i * W + j] = ok ? 1 : 0;
    }
  }
  if (!f[0]) return null;
  // walk forwards through the reachable states and note what each cell can be
  const g = new Uint8Array((n + 2) * W); g[0] = 1;
  const fill = new Int32Array(n + 1), empty = new Uint8Array(n);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j <= k; j++) {
      const s = i * W + j;
      if (!g[s] || !f[s]) continue;
      if (line[i] !== 1 && f[s + W]) { empty[i] = 1; g[s + W] = 1; }
      if (j < k && can(i, clue[j])) {
        const e = i + clue[j];
        if (e === n) { if (j === k - 1) { fill[i]++; fill[e]--; } }
        else if (line[e] !== 1 && f[(e + 1) * W + j + 1]) { fill[i]++; fill[e]--; empty[e] = 1; g[(e + 1) * W + j + 1] = 1; }
      }
    }
  }
  const out = new Int8Array(n); let run = 0;
  for (let i = 0; i < n; i++) {
    run += fill[i];
    const F = run > 0, E = empty[i] === 1;
    if (F && !E) out[i] = 1; else if (E && !F) out[i] = 0; else if (F && E) out[i] = -1; else return null;
  }
  return out;
}

// ---------- whole-grid logic ----------
// Applies line logic to rows and columns until nothing changes. False on contradiction.
// `start` lists the lines to look at first (rows 0..h-1, columns h..h+w-1); default all.
function propagate(st, w, h, rc, cc, start) {
  const L = h + w, inQ = new Uint8Array(L), q = [];
  const push = l => { if (!inQ[l]) { inQ[l] = 1; q.push(l); } };
  if (start) start.forEach(push); else for (let l = 0; l < L; l++) push(l);
  const bufR = new Int8Array(w), bufC = new Int8Array(h);
  while (q.length) {
    const l = q.pop(); inQ[l] = 0;
    if (l < h) {
      const y = l; for (let x = 0; x < w; x++) bufR[x] = st[y * w + x];
      const r = solveLine(rc[y], bufR); if (!r) return false;
      for (let x = 0; x < w; x++) if (r[x] !== bufR[x]) { st[y * w + x] = r[x]; push(h + x); }
    } else {
      const x = l - h; for (let y = 0; y < h; y++) bufC[y] = st[y * w + x];
      const r = solveLine(cc[x], bufC); if (!r) return false;
      for (let y = 0; y < h; y++) if (r[y] !== bufC[y]) { st[y * w + x] = r[y]; push(y); }
    }
  }
  return true;
}
function countUnknown(st) { let u = 0; for (let i = 0; i < st.length; i++) if (st[i] < 0) u++; return u; }

// Full solve: line logic, then guessing. Stops after `limit` solutions or `maxNodes` guesses.
// status: 'unique' | 'multiple' | 'none' | 'found' (one found, out of time to prove it's the only one)
function solve(w, h, rc, cc, opts) {
  opts = opts || {};
  const limit = opts.limit || 2, maxNodes = opts.maxNodes || 20000, deadline = opts.deadline || Infinity;
  for (const c of rc) if (!clueFits(c, w)) return { status: 'none' };
  for (const c of cc) if (!clueFits(c, h)) return { status: 'none' };
  const sum = a => a.reduce((s, c) => s + c.reduce((t, v) => t + v, 0), 0);
  if (sum(rc) !== sum(cc)) return { status: 'none' };
  const st = new Int8Array(w * h).fill(-1);
  if (!propagate(st, w, h, rc, cc)) return { status: 'none' };
  const logic = st.slice();
  const lineSolvable = countUnknown(st) === 0;
  const sols = []; let nodes = 0, aborted = false;
  // guess in the line with the fewest unknown cells, it settles fastest
  function pick(s) {
    let best = -1, bestU = 1e9;
    for (let y = 0; y < h; y++) {
      let u = 0, first = -1;
      for (let x = 0; x < w; x++) if (s[y * w + x] < 0) { u++; if (first < 0) first = y * w + x; }
      if (u && u < bestU) { bestU = u; best = first; if (u <= 2) break; }
    }
    return best;
  }
  const stack = [st];
  while (stack.length && sols.length < limit) {
    const s = stack.pop();
    const idx = pick(s);
    if (idx < 0) { sols.push(s); continue; }
    if (++nodes > maxNodes || (nodes % 64 === 0 && Date.now() > deadline)) { aborted = true; break; }
    const y = Math.floor(idx / w), x = idx % w;
    for (const v of [0, 1]) {         // pushed 0 first so 1 is tried first
      const s2 = s.slice(); s2[idx] = v;
      if (propagate(s2, w, h, rc, cc, [y, h + x])) stack.push(s2);
    }
  }
  const res = { lineSolvable, logic, nodes };
  if (sols.length >= 2) {
    const a = sols[0], b = sols[1], diff = new Uint8Array(w * h);
    for (let i = 0; i < a.length; i++) diff[i] = a[i] !== b[i] ? 1 : 0;
    return Object.assign(res, { status: 'multiple', solution: a, other: b, diff });
  }
  if (sols.length === 1) return Object.assign(res, { status: aborted ? 'found' : 'unique', solution: sols[0] });
  return Object.assign(res, { status: aborted ? 'timeout' : 'none' });
}

// ---------- generator ----------
function rng(seed) {
  let a = seed >>> 0 || 1;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const LEVELS = {
  easy:   { density: .6,  detail: .12, needLogic: true },
  medium: { density: .55, detail: .3,  needLogic: true },
  hard:   { density: .5,  detail: .5,  needLogic: false },
};
// Blobby random picture: layers of smooth noise (big shapes + finer detail), cut at the right density.
function picture(w, h, lv, rand) {
  const v = new Float32Array(w * h);
  const big = Math.max(2, Math.round(Math.min(w, h) / 4));
  const layers = [];
  for (let c = big, wt = 1; c >= 2; c = Math.floor(c / 2), wt *= .55) layers.push([c, wt]);
  // fine detail makes huge grids ambiguous, so it fades out past ~50 cells
  layers.push([1, lv.detail * Math.min(1, 50 / Math.max(w, h))]);
  const sm = t => t * t * (3 - 2 * t);
  for (const [cell, wt] of layers) {
    const gw = Math.ceil(w / cell) + 2, gh = Math.ceil(h / cell) + 2;
    const n = new Float32Array(gw * gh).map(() => rand());
    const ox = rand() * cell, oy = rand() * cell;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const fx = (x + ox) / cell, fy = (y + oy) / cell, ix = Math.floor(fx), iy = Math.floor(fy);
      const tx = sm(fx - ix), ty = sm(fy - iy);
      const a = n[iy * gw + ix], b = n[iy * gw + ix + 1], c = n[(iy + 1) * gw + ix], d = n[(iy + 1) * gw + ix + 1];
      v[y * w + x] += wt * ((a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty);
    }
  }
  const sorted = Array.from(v).sort((a, b) => a - b);
  const cut = sorted[Math.min(sorted.length - 1, Math.floor((1 - lv.density) * sorted.length))];
  const g = new Uint8Array(w * h);
  for (let i = 0; i < g.length; i++) g[i] = v[i] >= cut ? 1 : 0;
  return g;
}
// Makes a puzzle with exactly one answer: flips cells the logic can't decide until it can.
function generate(w, h, level, seed, budgetMs) {
  const lv = LEVELS[level] || LEVELS.medium, rand = rng(seed || (Date.now() ^ (Math.random() * 1e9)));
  const end = Date.now() + (budgetMs || 6000);
  let best = null;
  for (let attempt = 0; attempt < 50; attempt++) {
    const g = picture(w, h, lv, rand);
    const maxFix = Math.max(20, w * h);
    for (let fix = 0; fix <= maxFix; fix++) {
      const { rows, cols } = cluesOf(g, w, h);
      const st = new Int8Array(w * h).fill(-1);
      propagate(st, w, h, rows, cols);
      const unknown = [];
      for (let i = 0; i < st.length; i++) if (st[i] < 0) unknown.push(i);
      if (!unknown.length) return { grid: g, unique: true, lineSolvable: true };
      if (!lv.needLogic && unknown.length < w * h * .6) {
        const r = solve(w, h, rows, cols, { maxNodes: 4000, deadline: Math.min(end, Date.now() + 1500) });
        if (r.status === 'unique') return { grid: g, unique: true, lineSolvable: false };
      }
      if (!best || unknown.length < best.u) best = { grid: g.slice(), u: unknown.length };
      if (Date.now() > end) return { grid: best.grid, unique: best.u === 0, lineSolvable: best.u === 0 };
      // flip a few undecided cells
      const flips = Math.max(1, Math.round(unknown.length / 40));
      for (let f = 0; f < flips; f++) {
        const i = unknown[Math.floor(rand() * unknown.length)];
        g[i] ^= 1;
      }
    }
  }
  return { grid: best.grid, unique: best.u === 0, lineSolvable: best.u === 0 };
}

G.NG = { runs, cluesOf, sameClue, clueFits, solveLine, propagate, solve, generate, picture, rng, LEVELS };
})(typeof self !== 'undefined' ? self : this);
