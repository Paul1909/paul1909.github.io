// Stress–strain curves and the deformation of the dog bone along its length.
// Everything is deterministic for a given test (material + random neck site + brittle strength draw),
// so the specimen can be drawn for any strain without keeping history.

// ---- ASTM E8/E8M sheet-type specimen (mm) ----
export const GEO = { L: 200, B: 50, C: 20, W: 12.5, T: 3, R: 12.5, Lc: 57, L0: 50 };
GEO.A0 = GEO.W * GEO.T;                                   // 37.5 mm²
GEO.trans = Math.sqrt(GEO.R ** 2 - (GEO.R - (GEO.C - GEO.W) / 2) ** 2);   // radius run-out ≈ 8.9 mm
export const DX = 0.25;                                   // slice length, mm
export const XS = [];                                      // slice centres, from grip end to grip end
for (let x = -GEO.L / 2 + DX / 2; x < GEO.L / 2; x += DX) XS.push(+x.toFixed(4));
const NS = XS.length;
export const W0 = XS.map(halfWidth0);                     // original half-width per slice
export function halfWidth0(X) {
  const a = Math.abs(X), h = GEO.Lc / 2;
  if (a <= h) return GEO.W / 2;
  if (a <= h + GEO.trans) return GEO.W / 2 + GEO.R - Math.sqrt(GEO.R ** 2 - (a - h) ** 2);
  return GEO.C / 2;
}
const JAW = GEO.L / 2 - GEO.B;                            // 50: grip jaws hold |X| > 50
const inPar = X => Math.abs(X) <= GEO.Lc / 2;

// ---- random numbers ----
export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
function gamma1(x) {   // Γ(1+x) for 0<x<1 (Lanczos-free approximation, good to ~1e-4)
  const z = 1 + x;
  return Math.sqrt(2 * Math.PI / z) * Math.pow((z + 1 / (12 * z - 1 / (10 * z))) / Math.E, z);
}
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : (1 - Math.cos(Math.PI * t)) / 2;
const sig = (z) => 1 / (1 + Math.exp(-z));
function jag(e, scale) {   // deterministic serration noise for yield plateaus
  return (Math.sin(e * 2900) * 0.6 + Math.sin(e * 7100 + 1.3) * 0.3 + Math.sin(e * 15700 + 0.4) * 0.2) * scale;
}

// ---- curve ----
// Returns a test object with eng(ε) -> σ, inv(σ) (first crossing on the rising part), key points, stages.
export function makeTest(mat, seed = 1) {
  const R = rng(seed);
  const t = { mat, seed, type: mat.type };
  t.E = mat.type === 'rubber' ? mat.E0 : mat.E * 1000;   // MPa
  let f;   // σ(ε) on [0, A]
  if (mat.type === 'metal') {
    const { Rp, Ag, A, Z } = mat; let Rm = Math.max(mat.Rm, Rp * 1.005);
    const E = t.E, Agp = Math.max(Ag - Rm / E, 0.003);
    const shape = mat.shape || 'sat', m = mat.mexp || 2;
    const invH = shape === 'sat' ? s => 1 - Math.pow(1 - s, 1 / m) : shape === 'stiff' ? s => Math.pow(s, 1 / m) : s => s;
    const d0 = shape === 'sat' ? 1 / m : shape === 'lin' ? 1 : 50;
    const kk = clamp(Rp * (Agp - 0.002) * d0 / (0.002 * (Rm - Rp)), 6, 200);
    const ep = s => s <= Rp ? 0.002 * Math.pow(s / Rp, kk) : 0.002 + (Agp - 0.002) * invH(clamp((s - Rp) / (Rm - Rp), 0, 1));
    // table σ -> ε on the rising part (dense around the knee)
    const tb = []; const N = 1600;
    for (let i = 0; i <= N; i++) {
      const u = i / N; const s = u < 0.5 ? Rp * 0.995 * (u / 0.5) : Rp * 0.995 + (Rm - Rp * 0.995) * Math.pow((u - 0.5) / 0.5, 1.3);
      tb.push([s / E + ep(s), s]);
    }
    const agReal = tb[tb.length - 1][0];
    const sfr = Rm * (1 - 0.4 * Z);
    f = e => {
      if (e <= agReal) return interpTable(tb, e);
      if (A <= agReal + 1e-6) return Rm;
      const q = clamp((e - agReal) / (A - agReal), 0, 1);
      return Rm - (Rm - sfr) * q * q;
    };
    Object.assign(t, { A, Ag: agReal, Rm, Z, yieldName: 'Rp0.2', Ry: Rp, ey: Rp / E + 0.002, necks: A > agReal + 1e-4 });
  } else if (mat.type === 'lueders') {
    const { ReH, ReL, eL, Rm, Ag, A, Z } = mat, E = t.E;
    const e1 = ReH / E, e2 = e1 + 0.0015, m = 2.6, sfr = Rm * (1 - 0.4 * Z);
    f = e => {
      if (e <= e1) return E * e;
      if (e <= e2) return ReH - (ReH - ReL) * smooth((e - e1) / (e2 - e1));
      if (e <= eL) return ReL + jag(e, ReL * 0.012) * smooth((e - e2) / 0.002);
      if (e <= Ag) { const u = (e - eL) / (Ag - eL); return ReL + (Rm - ReL) * (1 - Math.pow(1 - u, m)); }
      const q = clamp((e - Ag) / (A - Ag), 0, 1); return Rm - (Rm - sfr) * q * q;
    };
    Object.assign(t, { A, Ag, Rm, Z, yieldName: 'ReH', Ry: ReH, ReL, eL, ey: e1, necks: true, lueders: true });
  } else if (mat.type === 'brittle') {
    const { k, n = 3, m } = mat;
    // Weibull draw: same mean as the catalogue value, scatter set by m
    const g = gamma1(1 / m);
    const u = clamp(R(), 1e-4, 1 - 1e-4);
    const w = m > 1e6 ? 1 : clamp(Math.pow(-Math.log(u), 1 / m) / g, 0.45, 1.6);
    const sf = mat.sf * w, E = t.E;
    const eps = s => s / E + k * Math.pow(s / mat.sf, n);
    const tb = []; for (let i = 0; i <= 600; i++) { const s = sf * i / 600; tb.push([eps(s), s]); }
    f = e => interpTable(tb, e);
    Object.assign(t, { A: eps(sf), Ag: eps(sf), Rm: sf, Z: 0, sfMean: mat.sf, wDraw: w, necks: false, ey: eps(sf) });
  } else if (mat.type === 'draw') {
    const { sy, ey, sd, sb } = mat; const E = t.E;
    const ed = Math.max(mat.ed, ey * 2.5);
    const A = mat.A;
    const p = Math.max(1.05, E * ey / sy);
    const dd = 0.25 * ey + 0.02;
    const sd2 = sd * 1.03;
    f = e => {
      if (e <= ey) return sy * (1 - Math.pow(1 - e / ey, p));
      if (e <= ey + dd) return sy - (sy - sd) * smooth((e - ey) / dd);
      if (e <= ed) return sd + (sd2 - sd) * (e - ey - dd) / (ed - ey - dd) + jag(e / 40, sd * 0.006);
      return sd2 + (sb - sd2) * Math.pow(clamp((e - ed) / (A - ed), 0, 1), 1.6);
    };
    // undrawn strain for a given stress: on the rising branch
    t.preInv = s => s >= sy ? ey : ey * (1 - Math.pow(1 - s / sy, 1 / p));
    Object.assign(t, { A, Ag: ey, Rm: 0, Z: 0, yieldName: 'σy', Ry: sy, ey, ed, dd, draws: true, necks: true });
  } else if (mat.type === 'rubber') {
    const { E0, sb, A } = mat; const lb = 1 + A, lc = 0.55 * lb;
    const base = l => E0 / 3 * (l - 1 / (l * l)) * (0.45 + 0.55 / l);
    const U = Math.max(0, (sb - base(lb)) / Math.pow(lb - lc, 3));
    f = e => { const l = 1 + e; return base(l) + U * Math.pow(Math.max(0, l - lc), 3); };
    Object.assign(t, { A, Ag: A, Rm: sb, Z: 0, ec: lc - 1, cryst: mat.id === 'nr', necks: false, ey: A });
  }
  t.eng = e => e <= 0 ? 0 : f(Math.min(e, t.A));
  // sampled curve for drawing and integrals
  const S = [];
  const M = 1400;
  const pts = new Set();
  for (let i = 0; i <= M; i++) pts.add(t.A * Math.pow(i / M, 1.6));
  // extra density in the elastic part and around yield
  const eyx = Math.min(t.A, (t.ey || t.A) * 3);
  for (let i = 0; i <= 400; i++) pts.add(eyx * i / 400);
  const es = [...pts].filter(e => e <= t.A).sort((a, b) => a - b);
  for (const e of es) S.push([e, t.eng(e)]);
  t.samples = S;
  let tough = 0, smax = 0, emax = 0;
  for (let i = 1; i < S.length; i++) {
    tough += (S[i][0] - S[i - 1][0]) * (S[i][1] + S[i - 1][1]) / 2;
    if (S[i][1] > smax) { smax = S[i][1]; emax = S[i][0]; }
  }
  t.tough = tough;                // MJ/m³ (MPa × strain)
  if (!t.Rm) t.Rm = smax;
  t.Rm = Math.max(t.Rm, smax);
  t.eAtRm = emax;
  t.sBreak = t.eng(t.A);
  // first-crossing inverse of the loading curve (for wider sections that carry lower stress)
  const env = []; let run = 0;
  for (const [e, s] of S) { if (s > run + 1e-12) { run = s; env.push([s, e]); } }
  t.inv = s => {
    if (s <= 0) return 0;
    if (s >= env[env.length - 1][0]) return env[env.length - 1][1];
    let lo = 0, hi = env.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (env[mid][0] < s) lo = mid; else hi = mid; }
    const [s0, e0] = env[lo], [s1, e1] = env[hi];
    return e0 + (e1 - e0) * (s - s0) / (s1 - s0 || 1);
  };
  // neck / break site inside the parallel length
  const spread = mat.type === 'brittle' ? 0.42 : 0.22;
  t.site = (R() * 2 - 1) * spread * GEO.Lc;
  t.fracSeed = Math.floor(R() * 1e9);
  setupNeck(t);
  t.timeline = makeTimeline(t);
  return t;
}

function interpTable(tb, e) {
  if (e <= tb[0][0]) return tb[0][1];
  let lo = 0, hi = tb.length - 1;
  if (e >= tb[hi][0]) return tb[hi][1];
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (tb[mid][0] < e) lo = mid; else hi = mid; }
  const [e0, s0] = tb[lo], [e1, s1] = tb[hi];
  return s0 + (s1 - s0) * (e - e0) / (e1 - e0 || 1);
}

// Neck shape for metals: a diffuse part (≈ specimen width) plus a local part, sized so that
// the extra elongation matches A and the strain at the neck centre matches the reduction of area Z.
function setupNeck(t) {
  if (!(t.type === 'metal' || t.type === 'lueders') || !t.necks) return;
  const Lc = GEO.Lc, T1 = (t.A - t.Ag) * Lc, SP = Math.sqrt(Math.PI);
  const peak = Math.min(1 / (1 - Math.min(t.Z, 0.97)) - 1, 4.5) - t.Ag;
  let d = 0.9 * GEO.W, l = 0.25 * GEO.W;
  let bf = (peak * d - T1 / SP) / (d - l), af = peak - bf;
  if (bf < 0) { bf = 0; af = T1 / (SP * d); }
  if (af < 0) { af = 0; bf = Math.max(peak, 1e-3); l = T1 / (SP * bf); }
  t.neck = { d, l, af, bf, T1 };
}

// ---- deformation along the specimen ----
// Returns per-slice engineering strain, nominal stress and a lateral (width) factor.
export function field(t, e) {
  const eps = new Float64Array(NS), sn = new Float64Array(NS), lat = new Float64Array(NS);
  const E = t.E, sg = t.eng(e), W = GEO.W / 2;
  const nu = t.mat.nu;
  for (let i = 0; i < NS; i++) {
    const X = XS[i], ax = Math.abs(X);
    if (ax > JAW) { sn[i] = 0; eps[i] = 0; lat[i] = 1; continue; }
    const s = sg * W / W0[i]; sn[i] = s;
    let ei;
    if (inPar(X)) ei = gaugeStrain(t, X, e, sg);
    else if (t.necks && e > t.Ag && !t.draws) {
      const smax = t.Rm * W / W0[i];
      ei = Math.max(0, t.inv(smax) - (smax - s) / E);
    } else ei = t.inv(s);
    eps[i] = ei;
    if (t.type === 'rubber') lat[i] = 1 / Math.sqrt(1 + ei);
    else {
      const ee = Math.min(ei, s / E), ep = Math.max(0, ei - ee);
      lat[i] = (1 - nu * ee) / Math.sqrt(1 + ep);
    }
  }
  return { eps, sn, lat, sg };
}

function gaugeStrain(t, X, e, sg) {
  const E = t.E;
  if (t.lueders && e > t.ey && e < t.eL) {
    // Lüders band starts at the left end of the parallel length and sweeps right
    const ee = t.ReL / E;
    const f = clamp((e - ee) / (t.eL - ee), 0, 1);
    const front = -GEO.Lc / 2 + f * GEO.Lc;
    const g = sig((front - X) / 0.6);
    return ee + (t.eL - ee) * g + (sg - t.ReL) / E;
  }
  if (t.draws && e > t.ey) {
    const eu = t.preInv(sg);
    const f = clamp((e - eu) / (t.ed - eu), 0, 1);
    if (f >= 1) return e;
    const len = f * GEO.Lc;
    let a = t.site - len / 2, b = t.site + len / 2;
    if (a < -GEO.Lc / 2) { b += -GEO.Lc / 2 - a; a = -GEO.Lc / 2; }
    if (b > GEO.Lc / 2) { a -= b - GEO.Lc / 2; b = GEO.Lc / 2; }
    const tau = 0.9;
    const g = len < 0.05 ? 0 : sig((X - a) / tau) * sig((b - X) / tau);
    return eu + (t.ed - eu) * g;
  }
  if (t.neck && e > t.Ag) {
    const N = t.neck, p = clamp((e - t.Ag) / (t.A - t.Ag), 0, 1);
    const SP = Math.sqrt(Math.PI);
    const T = p * N.T1;
    const b = N.bf * p * p;
    const a = Math.max(0, (T - b * SP * N.l) / (SP * N.d));
    const dx = X - t.site;
    return t.Ag - (t.Rm - sg) / E + a * Math.exp(-((dx / N.d) ** 2)) + b * Math.exp(-((dx / N.l) ** 2));
  }
  return e;
}

// Deformed x of every slice boundary (anchored at the left jaw edge = 0 or the right jaw edge = xr).
export function positions(eps) {
  const xs = new Float64Array(NS);
  // left jaw edge at X = -50 is x = 0; slices left of it are rigid
  let i0 = XS.findIndex(X => X > -JAW);
  let x = 0;
  for (let i = i0; i < NS; i++) { x += eps[i] * DX; xs[i] = XS[i] + JAW + x - eps[i] * DX / 2 - JAW; }
  for (let i = 0; i < i0; i++) xs[i] = XS[i];
  // xs[i] = X + accumulated extension up to the slice centre
  return xs;
}

export function extension(eps) { let s = 0; for (let i = 0; i < NS; i++) s += eps[i] * DX; return s; }
export function breakIndex(t) {
  let best = 0, bd = 1e9;
  for (let i = 0; i < NS; i++) { const d = Math.abs(XS[i] - t.site); if (d < bd) { bd = d; best = i; } }
  return best;
}

// Strains left after fracture (elastic part springs back; rubber nearly all of it).
export function residual(t, fl) {
  const out = new Float64Array(NS);
  for (let i = 0; i < NS; i++) {
    const e = fl.eps[i], s = fl.sn[i];
    if (t.type === 'rubber') out[i] = e * 0.04;
    else if (t.type === 'brittle') out[i] = 0;
    else if (t.draws) out[i] = Math.max(0, (e - s / t.E) * 0.92);
    else out[i] = Math.max(0, e - s / t.E);
  }
  return out;
}

// ---- stages for the label above the machine ----
export function stage(t, e, broken) {
  if (broken) return 'Fractured';
  if (e <= 0) return 'Ready';
  const m = t.mat;
  switch (t.type) {
    case 'brittle': return e > t.A * 0.9 ? 'Elastic' : 'Elastic';
    case 'rubber': return t.cryst && e > t.ec ? 'Strain crystallising' : e < 0.2 ? 'Elastic' : 'Chains uncoiling';
    case 'lueders':
      if (e < t.ey * 0.95) return 'Elastic';
      if (e < t.ey + 0.0015) return 'Upper yield point';
      if (e < t.eL) return 'Lüders band travelling';
      if (e < t.Ag) return 'Work hardening';
      return 'Necking';
    case 'draw':
      if (e < t.ey * 0.6) return 'Elastic';
      if (e < t.ey) return 'Yielding';
      if (e < t.ey + t.dd) return 'Neck forming';
      if (e < t.ed) return 'Cold drawing';
      return 'Strain hardening';
    default:
      if (e < m.Rp / t.E * 0.9) return 'Elastic';
      if (e < t.ey + 0.003) return 'Yielding';
      if (!t.necks || e < t.Ag) return 'Work hardening';
      return 'Necking';
  }
}

// ---- timeline: test progress (seconds at 1×) -> strain ----
function makeTimeline(t) {
  const k = [[0, 0]];
  const A = t.A;
  const push = (e, d) => { const last = k[k.length - 1]; if (e > last[1] + 1e-9) k.push([last[0] + d, Math.min(e, A)]); };
  if (t.type === 'brittle') { push(A * 0.7, 2.6); push(A, 2.6); }
  else if (t.type === 'rubber') { push(A * 0.25, 2.2); push(A * 0.7, 2.8); push(A, 2.4); }
  else if (t.type === 'draw') {
    push(t.ey * 0.6, 1.4); push(t.ey + t.dd, 1.6);
    push(Math.min(t.ed, A), 3.6); push(A, 1.8);
  } else {
    const ye = t.lueders ? t.ey : (t.Ry / t.E);
    push(ye * 0.95, 1.6);
    if (t.lueders) push(t.eL, 1.8); else push(t.ey + 0.004, 1.2);
    push(t.Ag, 2.8);
    push(A, 2.2);
  }
  return { keys: k, dur: k[k.length - 1][0] };
}
export function strainAt(t, time) {
  const k = t.timeline.keys;
  if (time <= 0) return 0;
  for (let i = 1; i < k.length; i++) {
    if (time <= k[i][0]) { const [t0, e0] = k[i - 1], [t1, e1] = k[i]; return e0 + (e1 - e0) * (time - t0) / (t1 - t0); }
  }
  return t.A;
}

// ---- catalogue numbers for rankings (mean strength, no scatter) ----
export function stats(mat) {
  const t = makeTest(mat.type === 'brittle' ? { ...mat, m: 1e9 } : mat, 7);
  const g = 9.81;
  return {
    Rm: t.Rm, Ry: t.Ry || null, E: mat.type === 'rubber' ? mat.E0 / 1000 : mat.E, A: t.A, Z: t.Z,
    spec: t.Rm / mat.rho, km: t.Rm / (mat.rho * g), tough: t.tough, rho: mat.rho,
  };
}
