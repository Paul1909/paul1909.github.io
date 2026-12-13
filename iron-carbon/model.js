// Iron–Carbon Explorer: geometry, lever rule, microstructure model and TTT simulation.
'use strict';

// ---------- geometry ----------
function pip(poly, x, y) {
  let ins = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins;
  }
  return ins;
}
const REGION_ORDER = ['Ld', 'd', 'dg', 'a', 'ag', 'Lc', 'Lg', 'gc', 'ac', 'g', 'L'];
function regionAt(c, T) {
  if (c < 0 || c > FE3C || T < 0) return null;
  for (const id of REGION_ORDER) if (pip(REGIONS[id].poly, c, T)) return id;
  return T > 1500 ? 'L' : null;
}
// x where a polyline crosses temperature T (null if it doesn't)
function xAt(pts, T) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    if ((T - y1) * (T - y2) <= 0 && y1 !== y2) return x1 + (x2 - x1) * (T - y1) / (y2 - y1);
  }
  return null;
}
function yAt(pts, c) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
    if ((c - x1) * (c - x2) <= 0 && x1 !== x2) return y1 + (y2 - y1) * (c - x1) / (x2 - x1);
  }
  return null;
}
// ends of the tie line through (c, T) inside a two-phase region
function tieLine(id, c, T) {
  const poly = REGIONS[id].poly, xs = [];
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [x1, y1] = poly[j], [x2, y2] = poly[i];
    if (y1 === y2) continue;
    if ((T - y1) * (T - y2) <= 0) xs.push(x1 + (x2 - x1) * (T - y1) / (y2 - y1));
  }
  let l = -Infinity, r = Infinity;
  for (const x of xs) { if (x <= c + 1e-9 && x > l) l = x; if (x >= c - 1e-9 && x < r) r = x; }
  if (!isFinite(l)) l = c; if (!isFinite(r)) r = c;
  return [l, r];
}
function phasesAt(c, T, id = regionAt(c, T)) {
  if (!id) return null;
  const R = REGIONS[id];
  if (R.phases) return { id, list: [{ p: R.phases[0], f: 1, x: c }] };
  const [l, r] = tieLine(id, c, T);
  const fr = r - l > 1e-9 ? (c - l) / (r - l) : 0.5;
  return { id, tie: [l, r], list: [{ p: R.left, f: 1 - fr, x: l }, { p: R.right, f: fr, x: r }] };
}
const atomicPct = w => w <= 0 ? 0 : (w / 12.011) / (w / 12.011 + (100 - w) / 55.845) * 100;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ---------- constituents (what you'd see) ----------
const CCOL = {
  ferrite: COL.a, 'δ ferrite': COL.d, austenite: COL.g, pearlite: '#b48ad8', liquid: COL.L,
  'secondary cementite': '#fff0a6', 'primary cementite': COL.c, 'tertiary cementite': '#fff0a6',
  ledeburite: '#ff9e64', 'transformed ledeburite': '#e3906a', 'proeutectoid ferrite': COL.a,
};
const SECII_E = (2.06 - 0.8) / (FE3C - 0.8);   // secondary cementite share of primary austenite
function constituentsAt(c, T) {
  const id = regionAt(c, T); if (!id) return [];
  const out = [];
  const add = (n, f) => { if (f > 0.0005) out.push({ n, f, col: CCOL[n] }); };
  if (id === 'ac' || (id === 'a' && T < 723)) {
    if (c <= 0.02) { add('ferrite', 1); if (c > 0.009 && T < 700) out[0].note = 'with a trace of tertiary cementite'; }
    else if (c < 0.8) { const fp = (c - 0.02) / 0.78; add('proeutectoid ferrite', 1 - fp); add('pearlite', fp); }
    else if (c <= 2.06) { const s = (c - 0.8) / (FE3C - 0.8); add('pearlite', 1 - s); add('secondary cementite', s); }
    else if (c < 4.3) { const led = (c - 2.06) / 2.24, pr = 1 - led; add('pearlite', pr * (1 - SECII_E)); add('secondary cementite', pr * SECII_E); add('transformed ledeburite', led); }
    else { const pc = (c - 4.3) / (FE3C - 4.3); add('primary cementite', pc); add('transformed ledeburite', 1 - pc); }
    return out;
  }
  if (id === 'gc') {
    const xs = clamp(xAt(CV.SE, T) ?? 2.06, 0.8, 2.06), sh = (2.06 - xs) / (FE3C - xs);
    if (c <= 2.06) { const s = (c - xs) / (FE3C - xs); add('austenite', 1 - s); add('secondary cementite', s); }
    else if (c < 4.3) { const led = (c - 2.06) / 2.24, pr = 1 - led; add('austenite', pr * (1 - sh)); add('secondary cementite', pr * sh); add('ledeburite', led); }
    else { const pc = (c - 4.3) / (FE3C - 4.3); add('primary cementite', pc); add('ledeburite', 1 - pc); }
    return out;
  }
  const ph = phasesAt(c, T, id);
  const nm = { L: 'liquid', d: 'δ ferrite', g: 'austenite', a: 'ferrite', c: 'primary cementite' };
  for (const p of ph.list) add(id === 'ag' && p.p === 'a' ? 'proeutectoid ferrite' : nm[p.p], p.f);
  return out;
}

// ---------- microstructure spec for the renderer ----------
// hold = { kind: 'peritectic'|'eutectic'|'eutectoid', p } while an invariant reaction runs
function microAt(c, T, hold) {
  const id = regionAt(c, T), ph = id && phasesAt(c, T, id);
  const f = k => (ph?.list.find(x => x.p === k)?.f) || 0;
  const s = { T };
  if (!id) return { grains: [['cem', 1]], T };
  const cast = c > 2.06;
  const gE = c < 4.3 ? (4.3 - c) / 2.24 : (c - 4.3) / (FE3C - 4.3);   // primary fraction at the eutectic
  if (hold?.kind === 'eutectoid') {
    const p = hold.p;
    if (cast) return { prim: c < 4.3 ? 'gamma' : 'cem', g: gE, eut: 1, cold: p > 0.5, grains: [['pearlite', p], ['austenite', 1 - p]], net: c < 4.3 ? 0.35 : 0, T };
    if (c < 0.8) { const fp = (c - 0.02) / 0.78; return { grains: [['ferrite', 1 - fp], ['pearlite', fp * p], ['austenite', fp * (1 - p)]], T }; }
    return { grains: [['pearlite', p], ['austenite', 1 - p]], net: Math.min(1, (c - 0.8) * 2.2), T };
  }
  if (hold?.kind === 'eutectic') return { prim: c < 4.3 ? 'gamma' : 'cem', g: gE, eut: hold.p, grains: [['austenite', 1]], T };
  if (hold?.kind === 'peritectic') {
    const p = hold.p;
    if (c < 0.16) return { grains: [['delta', 1 - p * 0.6], ['austenite', p * 0.6]], T };
    return { prim: 'gamma', g: 0.55 + 0.25 * p, grains: [['austenite', p], ['delta', 1 - p]], T };
  }
  switch (id) {
    case 'L': return { prim: null, g: 0, liq: true, T };
    case 'Ld': return { prim: 'delta', g: f('d'), liq: true, grains: [['delta', 1]], T };
    case 'Lg': return { prim: 'gamma', g: f('g'), liq: true, grains: [['austenite', 1]], T };
    case 'Lc': return { prim: 'cem', g: f('c') / (FE3C - 4.3) * (FE3C - 4.3), liq: true, T };
    case 'd': return { grains: [['delta', 1]], T };
    case 'dg': return { grains: [['delta', f('d')], ['austenite', f('g')]], T };
    case 'g': return { grains: [['austenite', 1]], T };
    case 'ag': return { grains: [['ferrite', f('a')], ['austenite', f('g')]], T };
    case 'a': return { grains: [['ferrite', 1]], tert: c > 0.009 && T < 680, T };
    case 'gc': {
      if (cast) return { prim: c < 4.3 ? 'gamma' : 'cem', g: gE, eut: 1, grains: [['austenite', 1]], net: c < 4.3 ? clamp((1147 - T) / 424, 0, 1) * 0.45 : 0, T };
      return { grains: [['austenite', 1]], net: Math.min(1, f('c') * 4.6), T };
    }
    case 'ac': {
      if (cast) return { prim: c < 4.3 ? 'gamma' : 'cem', g: gE, eut: 1, cold: true, grains: [['pearlite', 1]], net: c < 4.3 ? 0.45 : 0, T };
      if (c <= 0.02) return { grains: [['ferrite', 1]], tert: true, T };
      if (c < 0.8) { const fp = (c - 0.02) / 0.78; return { grains: [['ferrite', 1 - fp], ['pearlite', fp]], T }; }
      return { grains: [['pearlite', 1]], net: Math.min(1, (c - 0.8) * 2.2), T };
    }
  }
  return s;
}

// ---------- heat glow ----------
const GLOW = [
  [480, null, 'no visible glow'], [580, '#3a0703', 'faint dark red'], [680, '#6a0d05', 'dark red'], [780, '#a3170a', 'cherry red'],
  [880, '#d42a10', 'bright cherry red'], [980, '#ff4c14', 'orange-red'], [1080, '#ff7d22', 'orange'], [1180, '#ffab3a', 'yellow-orange'],
  [1280, '#ffd35f', 'yellow'], [1400, '#fff0b5', 'light yellow'], [9999, '#ffffff', 'white'],
];
function glowAt(T) { for (const [t, col, name] of GLOW) if (T < t) return { col, name }; return { col: '#fff', name: 'white' }; }

// ---------- TTT simulation (eutectoid steel) ----------
function logInterp(arr, T) {
  if (T >= arr[0][0]) return Infinity;
  const n = arr.length;
  if (T <= arr[n - 1][0]) return arr[n - 1][1];
  for (let i = 0; i < n - 1; i++) {
    const [T1, t1] = arr[i], [T2, t2] = arr[i + 1];
    if (T <= T1 && T >= T2) { const k = (T1 - T) / (T1 - T2); return Math.exp(Math.log(t1) + k * (Math.log(t2) - Math.log(t1))); }
  }
  return Infinity;
}
function linInterp(arr, T) {
  if (T >= arr[0][0]) return arr[0][1];
  for (let i = 0; i < arr.length - 1; i++) {
    const [T1, v1] = arr[i], [T2, v2] = arr[i + 1];
    if (T <= T1 && T >= T2) return v1 + (v2 - v1) * (T1 - T) / (T1 - T2);
  }
  return arr[arr.length - 1][1];
}
const coolT = (tau, t) => 20 + 730 * Math.exp(-t / tau);   // from 750 °C towards 20 °C
const coolTime = (tau, T) => tau * Math.log(730 / Math.max(1e-6, T - 20));
function productAt(T, tau) {
  if (T >= 680) return tau > 2e4 ? 'spheroid' : 'pearlite';
  if (T >= 600) return 'pearlite-fine';
  if (T >= 500) return 'troostite';
  return 'bainite';
}
const PRODUCT_NAME = { spheroid: 'globular pearlite', pearlite: 'coarse pearlite', 'pearlite-fine': 'fine pearlite', troostite: 'troostite (very fine pearlite)', bainite: 'bainite', martensite: 'martensite' };
const PRODUCT_COL = { spheroid: '#9fb7ff', pearlite: '#b48ad8', 'pearlite-fine': '#c58adf', troostite: '#ee7fbf', bainite: '#ffb347', martensite: '#5ef0ff' };
function simulateCooling(tau, shift = 1) {
  const prods = {}; let X = 0, T = 750, hard = 0;
  const LN = Math.log(Math.log(0.01) / Math.log(0.99));
  while (T > TTT.Ms) {
    const T2 = T - 0.5, dt = tau * Math.log((T - 20) / (T2 - 20)), Tm = T - 0.25;
    if (Tm < TTT.A1 && X < 0.9995) {
      const ts = logInterp(TTT.start, Tm) * shift, tf = logInterp(TTT.finish, Tm) * shift;
      if (isFinite(ts)) {
        const n = LN / Math.log(tf / ts), b = -Math.log(0.99) / Math.pow(ts, n);
        const tst = X > 0 ? Math.pow(-Math.log(1 - X) / b, 1 / n) : 0;
        const Xn = 1 - Math.exp(-b * Math.pow(tst + dt, n)), dX = Math.max(0, Xn - X);
        if (dX > 0) { const k = productAt(Tm, tau); prods[k] = (prods[k] || 0) + dX; hard += dX * linInterp(TTT.hard, Tm); }
        X = Math.min(1, Xn);
      }
    }
    T = T2;
  }
  const m = Math.max(0, 1 - X);
  if (m > 0.0005) { prods.martensite = m; hard += m * TTT.martHard; }
  return { prods, mart: m, hard };
}
// critical rates: Vs = slowest cooling with ≥99 % martensite, Vi = fastest with ≤1 %
function criticalTaus(shift = 1) {
  const find = (target, cmp) => {
    let lo = Math.log(0.05), hi = Math.log(1e7);
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (cmp(simulateCooling(Math.exp(mid), shift).mart, target)) lo = mid; else hi = mid; }
    return Math.exp(lo);
  };
  return { Vs: find(0.99, (m, t) => m >= t), Vi: find(0.01, (m, t) => m > t) };
}
