// Iron–Carbon Explorer: procedural optical micrographs (nital-etched look) and lattice drawings.
'use strict';

const MN = 256;   // micrograph resolution (pixels)
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hash2(x, y, s = 0) { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function vnoise(x, y, s = 0) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi, s), b = hash2(xi + 1, yi, s), c = hash2(xi, yi + 1, s), d = hash2(xi + 1, yi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function worley(x, y, cell, s) {
  const cx = Math.floor(x / cell), cy = Math.floor(y / cell); let best = 1e9;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) {
    const gx = cx + i, gy = cy + j;
    const px = (gx + 0.15 + 0.7 * hash2(gx, gy, s)) * cell, py = (gy + 0.15 + 0.7 * hash2(gx, gy, s + 7)) * cell;
    const d = (x - px) ** 2 + (y - py) ** 2; if (d < best) best = d;
  }
  return Math.sqrt(best);
}
const fbm = (x, y, s) => vnoise(x, y, s) * 0.55 + vnoise(x * 2.1, y * 2.1, s + 1) * 0.3 + vnoise(x * 4.3, y * 4.3, s + 2) * 0.15;

// Poisson-disk-like seeds: random sizes, no two too close
function seedsFor(count, minD, r) {
  const out = []; let tries = 0;
  while (out.length < count && tries < count * 400) {
    tries++;
    const x = r() * MN, y = r() * MN, md = minD * (0.6 + 0.8 * r());
    if (out.every(s => (s.x - x) ** 2 + (s.y - y) ** 2 > md * md)) out.push({ x, y });
  }
  return out;
}
// nearest + second-nearest seed with a bucket grid, on warped coordinates
function voronoi(seeds, X, Y) {
  const P = MN * MN, id = new Uint16Array(P), gap = new Float32Array(P), d1 = new Float32Array(P);
  const cs = 24, gw = Math.ceil(MN / cs) + 2, buckets = Array.from({ length: gw * gw }, () => []);
  seeds.forEach((s, k) => { const bx = clamp(Math.floor(s.x / cs) + 1, 0, gw - 1), by = clamp(Math.floor(s.y / cs) + 1, 0, gw - 1); buckets[by * gw + bx].push(k); });
  for (let p = 0; p < P; p++) {
    const x = X[p], y = Y[p], bx = clamp(Math.floor(x / cs) + 1, 0, gw - 1), by = clamp(Math.floor(y / cs) + 1, 0, gw - 1);
    let a = 1e12, b = 1e12, ai = 0, bi = 0;
    for (let rad = 1; rad <= 4; rad++) {
      for (let j = by - rad; j <= by + rad; j++) for (let i = bx - rad; i <= bx + rad; i++) {
        if (i < 0 || j < 0 || i >= gw || j >= gw || (Math.abs(i - bx) < rad && Math.abs(j - by) < rad && rad > 1)) continue;
        for (const k of buckets[j * gw + i]) {
          const s = seeds[k], d = (x - s.x) ** 2 + (y - s.y) ** 2;
          if (d < a) { b = a; bi = ai; a = d; ai = k; } else if (d < b) { b = d; bi = k; }
        }
      }
      if (b < ((rad - 0.5) * cs) ** 2) break;
    }
    const s = seeds[ai], s2 = seeds[bi];
    id[p] = ai; d1[p] = Math.sqrt(a);
    gap[p] = (b - a) / (2 * Math.max(1e-6, Math.hypot(s.x - s2.x, s.y - s2.y)));
  }
  return { id, gap, d1 };
}

// ---------- fixed fields, computed once ----------
let FIELD = null;
function field() {
  if (FIELD) return FIELD;
  const r = rng(1909), P = MN * MN;
  const X = new Float32Array(P), Y = new Float32Array(P), nz = new Float32Array(P), fine = new Float32Array(P), band = new Float32Array(P);
  for (let y = 0; y < MN; y++) for (let x = 0; x < MN; x++) {
    const p = y * MN + x;
    X[p] = x + 9 * (fbm(x / 40, y / 40, 51) - 0.5) + 2.2 * (vnoise(x / 7, y / 7, 52) - 0.5);
    Y[p] = y + 9 * (fbm(x / 40, y / 40, 53) - 0.5) + 2.2 * (vnoise(x / 7, y / 7, 54) - 0.5);
    nz[p] = fbm(x / 22, y / 22, 3);
    fine[p] = vnoise(x / 2.2, y / 2.2, 5);
    band[p] = vnoise(x / 70, y / 9, 61) * 0.72 + vnoise(x / 20, y / 4.5, 62) * 0.28;
  }
  const mk = (n, minD) => {
    const seeds = seedsFor(n, minD, r);
    seeds.forEach(s => Object.assign(s, { rank: r(), ang: r() * Math.PI, twin: r() < 0.7, toff: r(), tper: 9 + r() * 14, ph: r() * 6.28, b: (r() - 0.5) * 26 }));
    seeds.slice().sort((a, b) => a.rank - b.rank).forEach((s, k) => { s.rank = (k + 0.5) / seeds.length; });
    return { seeds, ...voronoi(seeds, X, Y) };
  };
  const coarse = mk(80, 26), small = mk(200, 16);
  // pearlite colonies
  const cseeds = seedsFor(420, 9, r);
  cseeds.forEach(c => { const a = r() * Math.PI; Object.assign(c, { ca: Math.cos(a), sa: Math.sin(a), sp: 2.5 + r() * 1.8, res: r() < 0.62, b: (r() - 0.5) * 30 }); });
  const col = voronoi(cseeds, X, Y);
  // solidification shapes (dendritic blobs) and primary cementite plates
  const blob = new Float32Array(P), plate = new Float32Array(P);
  const plates = []; for (let k = 0; k < 11; k++) plates.push({ x: r() * MN, y: r() * MN, a: r() * Math.PI, L: 40 + r() * 60, W: 3 + r() * 3 });
  for (let p = 0; p < P; p++) {
    const x = p % MN, y = (p / MN) | 0, s = coarse.seeds[coarse.id[p]];
    const th = Math.atan2(Y[p] - s.y, X[p] - s.x);
    blob[p] = coarse.d1[p] / (1 + 0.22 * Math.cos(6 * th + s.ph) + 0.08 * Math.cos(13 * th));
    let m = 1e9;
    for (const q of plates) {
      const dx = X[p] - q.x, dy = Y[p] - q.y, u = dx * Math.cos(q.a) + dy * Math.sin(q.a), v = -dx * Math.sin(q.a) + dy * Math.cos(q.a);
      const mm = Math.max(Math.abs(u) / q.L, Math.abs(v) / (q.W * (1 - 0.6 * (u / q.L) ** 2))); if (mm < m) m = mm;
    }
    plate[p] = m;
  }
  const sorted = a => Float32Array.from(a).sort();
  FIELD = { X, Y, nz, fine, band, coarse, small, cseeds, col, blob, plate, sBlob: sorted(blob), sPlate: sorted(plate), sNz: sorted(nz), tex: {} };
  return FIELD;
}
const quant = (arr, q) => q <= 0 ? -1 : q >= 1 ? 1e9 : arr[Math.min(arr.length - 1, Math.floor(q * arr.length))];

// ---------- textures drawn once with canvas primitives ----------
function canvasTex(draw, bg) {
  const c = document.createElement('canvas'); c.width = MN; c.height = MN;
  const x = c.getContext('2d'); x.fillStyle = bg; x.fillRect(0, 0, MN, MN); draw(x);
  const d = x.getImageData(0, 0, MN, MN).data, out = new Uint8Array(MN * MN);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4];
  return out;
}
const grey = v => `rgb(${v | 0},${v | 0},${v | 0})`;
function tex(name) {
  const F = field(); if (F.tex[name]) return F.tex[name];
  const r = rng(name.length * 977 + name.charCodeAt(0));
  const G = F.coarse, angAt = (x, y) => G.seeds[G.id[clamp(y | 0, 0, MN - 1) * MN + clamp(x | 0, 0, MN - 1)]].ang;
  let t;
  if (name === 'mart' || name === 'temper') {
    t = canvasTex(x => {
      // lenticular plates, big first, in families at 60° inside each prior austenite grain
      const sizes = name === 'mart' ? [[24, 40], [15, 160], [9, 520], [5, 1500], [3, 2500]] : [[12, 120], [7, 700], [4, 2600]];
      for (const [L, n] of sizes) for (let k = 0; k < n; k++) {
        const px = r() * MN, py = r() * MN, a = angAt(px, py) + Math.floor(r() * 3) * Math.PI / 3 + (r() - 0.5) * 0.18;
        const len = L * (0.6 + 0.6 * r()), w = Math.max(0.7, len * (0.12 + 0.1 * r()));
        const gv = name === 'mart' ? 60 + r() * 120 : 38 + r() * 70;
        x.fillStyle = grey(gv); x.strokeStyle = grey(name === 'mart' ? 40 : 25); x.lineWidth = 0.7;
        x.beginPath(); x.ellipse(px, py, len, w, a, 0, Math.PI * 2); x.fill(); if (len > 5) x.stroke();
        if (name === 'mart' && len > 9) { x.strokeStyle = grey(gv * 0.55); x.beginPath(); x.moveTo(px - Math.cos(a) * len * 0.8, py - Math.sin(a) * len * 0.8); x.lineTo(px + Math.cos(a) * len * 0.8, py + Math.sin(a) * len * 0.8); x.stroke(); }
      }
    }, name === 'mart' ? '#c8c8c8' : '#5a5a5a');
  } else if (name === 'bain') {
    t = canvasTex(x => {
      for (let k = 0; k < 420; k++) {
        const px = r() * MN, py = r() * MN, a = angAt(px, py) + (r() - 0.5) * 0.35, n = 5 + r() * 9, len = 8 + r() * 20;
        for (let i = 0; i < n; i++) {
          const o = (i - n / 2) * 1.9, ox = px - Math.sin(a) * o, oy = py + Math.cos(a) * o, l = len * (0.5 + 0.5 * r());
          x.strokeStyle = grey(25 + r() * 45); x.lineWidth = 0.8 + r() * 0.9;
          x.beginPath(); x.moveTo(ox, oy); x.lineTo(ox + Math.cos(a) * l, oy + Math.sin(a) * l); x.stroke();
        }
      }
    }, '#8a8a8a');
  } else if (name === 'flake') {
    t = canvasTex(x => {
      x.strokeStyle = '#fff'; x.lineCap = 'round';
      for (let k = 0; k < 70; k++) {
        let px = r() * MN, py = r() * MN, a = r() * Math.PI * 2; const segs = 3 + (r() * 5 | 0), w = 1.4 + r() * 2.4;
        for (let i = 0; i < segs; i++) {
          const l = 6 + r() * 12, nx = px + Math.cos(a) * l, ny = py + Math.sin(a) * l;
          x.lineWidth = Math.max(0.7, w * (1 - i / segs)); x.beginPath(); x.moveTo(px, py);
          x.quadraticCurveTo(px + Math.cos(a + 0.5) * l * 0.5, py + Math.sin(a + 0.5) * l * 0.5, nx, ny); x.stroke();
          if (r() < 0.3) { const b = a + (r() < 0.5 ? 1 : -1) * (0.6 + r() * 0.6); x.lineWidth *= 0.6; x.beginPath(); x.moveTo(nx, ny); x.lineTo(nx + Math.cos(b) * l * 0.7, ny + Math.sin(b) * l * 0.7); x.stroke(); }
          px = nx; py = ny; a += (r() - 0.5) * 0.9;
        }
      }
    }, '#000');
  } else if (name === 'nodule') {
    // nodules: mask + distance to the nearest nodule edge (for ferrite halos)
    const nod = seedsFor(30, 38, r).map(s => ({ ...s, rr: 5 + r() * 5, ph: r() * 6 }));
    t = new Uint8Array(MN * MN); const dist = new Float32Array(MN * MN);
    for (let p = 0; p < t.length; p++) {
      const px = p % MN, py = (p / MN) | 0; let best = 1e9, inside = 0;
      for (const n of nod) {
        const d = Math.hypot(px - n.x, py - n.y), th = Math.atan2(py - n.y, px - n.x), R = n.rr * (1 + 0.05 * Math.sin(3 * th + n.ph) + 0.08 * (vnoise(th * 3 + n.ph * 9, n.rr, 7) - 0.5));
        if (d < R) { inside = 1 + Math.min(254, (d / R) * 200); } best = Math.min(best, d - R);
      }
      t[p] = inside; dist[p] = best;
    }
    F.tex.noduleDist = dist;
  } else if (name === 'carbL') {
    t = canvasTex(x => {
      x.fillStyle = '#fff';
      for (let k = 0; k < 120; k++) {
        const bandY = (Math.floor(r() * 7) + 0.5) * MN / 7 + (r() - 0.5) * 16, px = r() * MN, py = bandY + (r() - 0.5) * 10, n = 5 + (r() * 3 | 0), R = 2 + r() * 6;
        x.beginPath();
        for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + r() * 0.6, rr = R * (0.5 + r() * 0.8); x[i ? 'lineTo' : 'moveTo'](px + Math.cos(a) * rr * 1.5, py + Math.sin(a) * rr); }
        x.closePath(); x.fill();
      }
    }, '#000');
  } else if (name === 'glob' || name === 'globS') {
    t = canvasTex(x => {
      const n = name === 'glob' ? 520 : 2600, rmax = name === 'glob' ? 2.4 : 1.1;
      for (let k = 0; k < n; k++) { const px = r() * MN, py = r() * MN, rr = 0.6 + r() * rmax; x.fillStyle = '#777'; x.beginPath(); x.arc(px, py, rr + 0.7, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.arc(px, py, rr, 0, 7); x.fill(); }
    }, '#000');
  } else if (name === 'carbF') {
    t = canvasTex(x => { x.fillStyle = '#fff'; for (let k = 0; k < 900; k++) { x.beginPath(); x.arc(r() * MN, r() * MN, 0.6 + r() * 1.1, 0, 7); x.fill(); } }, '#000');
  } else if (name === 'led') {
    // ledeburite: rows of dark rods in white cementite, aligned per colony
    t = canvasTex(x => {
      x.fillStyle = '#fff';
      for (let k = 0; k < 1700; k++) {
        const px = r() * MN, py = r() * MN, c = F.cseeds[F.col.id[(py | 0) * MN + (px | 0)]], a = Math.atan2(c.sa, c.ca);
        x.beginPath(); x.ellipse(px, py, 1.8 + r() * 2.6, 0.9 + r() * 1.1, a + (r() - 0.5) * 0.3, 0, 7); x.fill();
      }
    }, '#000');
  } else if (name === 'scratch') {
    t = canvasTex(x => {
      for (let k = 0; k < 7; k++) { x.strokeStyle = `rgba(255,255,255,${0.15 + r() * 0.25})`; x.lineWidth = 0.6 + r() * 0.8; const a = r() * Math.PI, cx = r() * MN, cy = r() * MN; x.beginPath(); x.moveTo(cx - Math.cos(a) * 400, cy - Math.sin(a) * 400); x.lineTo(cx + Math.cos(a) * 400, cy + Math.sin(a) * 400); x.stroke(); }
    }, '#000');
  }
  F.tex[name] = t; return t;
}

function grainType(list, rank) {
  let acc = 0;
  for (const [t, f] of list) { acc += f; if (rank < acc + 1e-9) return t; }
  return list.length ? list[list.length - 1][0] : 'ferrite';
}

// grey value (0–255) of a grain type at pixel p
function pat(type, p, s, F) {
  const x = p % MN, y = (p / MN) | 0, n = F.nz[p], f = F.fine[p];
  switch (type) {
    case 'ferrite': case 'delta': return 214 + s.b * 0.6 + 8 * n + 4 * f - (hash2(x, y, 9) < 0.0005 ? 120 : 0);
    case 'austenite': {
      let v = 206 + s.b * 0.8 + 6 * n;
      if (s.twin) {
        const u = (F.X[p] * Math.cos(s.ang) + F.Y[p] * Math.sin(s.ang)) / s.tper + s.toff, k = Math.floor(u), fr = u - k;
        const w = 0.18 + 0.3 * hash2(k, s.rank * 1000 | 0, 3);
        const on = hash2(k, 7, s.rank * 999 | 0) < 0.5;
        if (on && fr < w) v += (s.b > 0 ? -30 : 26);
        if (on && (fr < 0.03 || Math.abs(fr - w) < 0.03)) v -= 70;
      }
      return v;
    }
    case 'pearlite': case 'pearlite-fine': {
      const c = F.cseeds[F.col.id[p]], finer = type === 'pearlite-fine';
      if (c.res && !(finer && c.b > -5)) {
        const sp = (finer ? 0.65 : 0.95) * c.sp, u = (F.X[p] * c.ca + F.Y[p] * c.sa) / sp + 3 * n + 0.8 * vnoise(x / 7, y / 7, 8), fr = u - Math.floor(u);
        return (fr < 0.45 ? 52 : 158) + c.b * 0.6 + 8 * f - (finer ? 16 : 0);
      }
      return 82 + c.b + 26 * f + 14 * n - (finer ? 14 : 0);
    }
    case 'troostite': { const m = fbm(x / 9, y / 9, 23); return m > 0.47 ? 38 + 30 * f + 20 * n : 118 + 40 * n + 20 * f; }
    case 'bainite': return tex('bain')[p] * 0.9 + 6 * f;
    case 'martensite': return tex('mart')[p] - 6 + 10 * f;
    case 'temper': return tex('temper')[p] + 10 * f + 10 * n;
    case 'sorbite': case 'spheroid': {
      const t = tex(type === 'sorbite' ? 'globS' : 'glob')[p];
      if (type === 'sorbite') return t > 200 ? 205 : t > 60 ? 70 : 140 + s.b * 0.5 + 25 * n + 10 * f;
      return t > 200 ? 236 : t > 60 ? 95 : 208 + s.b * 0.5 + 8 * n;
    }
    case 'cem': return 240;
  }
  return 200;
}

// spec: { liq, prim:'delta'|'gamma'|'cem'|null, g, eut, cold, grains:[[type,f]], net, tert, T,
//         fine (smaller grains), graphite:'flake'|'nodule', halo, carb:{L,F}, duplex }
function renderMicro(cv, spec) {
  const F = field(), ctx = cv.getContext('2d');
  cv.width = MN; cv.height = MN;
  const P = MN * MN, V = new Float32Array(P), L = new Uint8Array(P);   // grey + "liquid" flag
  const G = spec.fine ? F.small : F.coarse;
  const melt = spec.liq || spec.prim || spec.eut;
  const g = spec.g ?? 1, primCem = spec.prim === 'cem';
  const thr = spec.prim ? quant(primCem ? F.sPlate : F.sBlob, g) : -1;
  const eThr = quant(F.sNz, spec.eut || 0);
  const grains = spec.grains || [['ferrite', 1]];
  const net = spec.net || 0, netW = 0.8 + 5.5 * net;
  const led = (melt && spec.eut) ? tex('led') : null;
  const gr = spec.graphite === 'flake' ? tex('flake') : spec.graphite === 'nodule' ? tex('nodule') : null, nd = spec.graphite === 'nodule' ? F.tex.noduleDist : null;
  const cL = spec.carb?.L ? tex('carbL') : null, cF = spec.carb?.F ? tex('carbF') : null;
  for (let p = 0; p < P; p++) {
    const s = G.seeds[G.id[p]], gap = G.gap[p];
    let v, kind = 'grain', edge = 99;
    if (melt) {
      const m = primCem ? F.plate[p] : F.blob[p];
      if (spec.prim && m <= thr) { kind = primCem ? 'cem' : 'grain'; edge = (thr - m) * (primCem ? 4 : 1); }
      else if (spec.eut && F.nz[p] <= eThr) kind = 'led';
      else kind = 'liq';
    }
    if (kind === 'liq') { L[p] = 1; continue; }
    if (kind === 'led') {
      v = led[p] > 120 ? (spec.cold ? 70 + 50 * F.fine[p] : 175) : led[p] > 40 ? 120 : 236 + 8 * F.nz[p];
    } else if (kind === 'cem') {
      v = edge < 0.9 ? 100 : 238 + 8 * F.nz[p];
    } else if (spec.duplex) {
      const b = F.band[p], aus = b > 0.52;
      v = aus ? pat('austenite', p, s, F) : 150 + s.b * 0.6 + 10 * F.nz[p];
      if (Math.abs(b - 0.52) < 0.012) v = 70;
      else if (!aus && gap < 0.7) v *= 0.5;
    } else {
      const t = grainType(grains, s.rank);
      v = pat(t, p, s, F);
      const bnd = t === 'ferrite' || t === 'delta' || t === 'austenite' || t === 'sorbite' || t === 'spheroid';
      if (gap < 0.3) v *= bnd ? 0.3 : 0.7; else if (gap < 0.65 && bnd) v *= 0.7;
      if (net > 0 && t !== 'ferrite' && !melt) { if (gap < netW) v = gap > netW - 0.9 ? 105 : 238 + 6 * F.nz[p]; }
      if (melt && spec.prim && edge < 1.1) v = 70;
      else if (melt && net > 0 && edge < 1 + netW) v = edge < 1.9 ? 105 : 238;
      if (spec.tert && t === 'ferrite' && gap < 1.6) v = gap < 0.6 ? 70 : 236;
    }
    // second phases on top
    if (cF && cF[p] > 100 && hash2(p, 1, 4) < spec.carb.F * 6) v = 240;
    if (cL && cL[p] > 100) v = cL[p] > 200 ? 246 : 120;
    if (gr) { const x = p % MN, y = (p / MN) | 0;
      if (nd && spec.halo && nd[p] > 0 && nd[p] < 7 + 3 * F.nz[p] && gr[p] === 0) v = 214 + 8 * F.nz[p];
      if (gr[p] > 0 && spec.graphite === 'nodule') v = 34 + gr[p] * 0.22 + 16 * F.fine[p] + 10 * Math.sin(Math.atan2(y - 128, x - 128) * 9 + gr[p] * 0.2);
      else if (gr[p] > 60) v = 38 + 14 * F.fine[p];
    }
    V[p] = v;
  }
  // soften: 3-tap box blur (optics), solid pixels only
  const B = new Float32Array(P);
  for (let y = 0; y < MN; y++) for (let x = 0; x < MN; x++) { const p = y * MN + x; B[p] = (V[p] * 2 + V[x > 0 ? p - 1 : p] + V[x < MN - 1 ? p + 1 : p]) / 4; }
  for (let y = 0; y < MN; y++) for (let x = 0; x < MN; x++) { const p = y * MN + x; V[p] = (B[p] * 2 + B[y > 0 ? p - MN : p] + B[y < MN - 1 ? p + MN : p]) / 4; }
  const img = ctx.createImageData(MN, MN), D = img.data, sc = tex('scratch'), hot = Math.min(1, Math.max(0, ((spec.T || 1500) - 1100) / 500));
  for (let p = 0; p < P; p++) {
    const x = p % MN, y = (p / MN) | 0;
    if (L[p]) {
      const n = vnoise(x / 18 + 0.3 * Math.sin(y / 9), y / 22, 41);
      D[p * 4] = 255; D[p * 4 + 1] = 70 + 90 * n + 60 * hot; D[p * 4 + 2] = 20 + 40 * n + 90 * hot * hot; D[p * 4 + 3] = 255;
      continue;
    }
    // bright-field illumination: slightly uneven, warm etch tone, film grain, polishing scratches
    const dx = x / MN - 0.45, dy = y / MN - 0.42, light = 1.03 - 0.22 * (dx * dx + dy * dy);
    let v = V[p] * light + (hash2(x, y, 13) - 0.5) * 9 + sc[p] * 0.06;
    v = Math.max(0, Math.min(255, v));
    D[p * 4] = Math.min(255, v * 1.02 + 2); D[p * 4 + 1] = v * 0.97 + 1; D[p * 4 + 2] = v * 0.86 + 6; D[p * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const vg = ctx.createRadialGradient(MN / 2, MN / 2, MN * 0.3, MN / 2, MN / 2, MN * 0.5);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.3)');
  ctx.fillStyle = vg; ctx.fillRect(0, 0, MN, MN);
}

// ---------- lattice drawings (SVG) ----------
function latticeSVG(kind, size = 150) {
  const a = 70, cz = kind === 'bct' ? 1.22 : 1;
  const P = (x, y, z) => [40 + x * a + z * a * 0.42, 128 - y * a * cz - z * a * 0.3];
  const corners = [];
  for (const x of [0, 1]) for (const y of [0, 1]) for (const z of [0, 1]) corners.push([x, y, z]);
  const edges = [];
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
    const A = corners[i], B = corners[j];
    if (Math.abs(A[0] - B[0]) + Math.abs(A[1] - B[1]) + Math.abs(A[2] - B[2]) === 1) edges.push([A, B]);
  }
  let s = `<svg viewBox="0 0 170 160" width="${size}" height="${size * 160 / 170}" class="lat">`;
  for (const e of edges) { const [x1, y1] = P(...e[0]), [x2, y2] = P(...e[1]); s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#9fb0c4" stroke-opacity="${e[0][2] && e[1][2] ? .45 : .85}" stroke-width="1.5"${e[0][2] && e[1][2] ? ' stroke-dasharray="3 3"' : ''}/>`; }
  const atoms = [...corners.map(c => ({ c, k: 'fe' }))];
  if (kind === 'bcc' || kind === 'bct') atoms.push({ c: [0.5, 0.5, 0.5], k: 'fe' });
  if (kind === 'fcc') for (const c of [[0.5, 0.5, 0], [0.5, 0.5, 1], [0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0.5], [1, 0.5, 0.5]]) atoms.push({ c, k: 'fe' });
  if (kind === 'fcc') atoms.push({ c: [0.5, 0.5, 0.5], k: 'C' });
  if (kind === 'bct') for (const c of [[0.5, 0, 0.5], [0.5, 1, 0.5], [0, 0.5, 0], [1, 0.5, 1]]) atoms.push({ c, k: 'C' });
  if (kind === 'bcc') atoms.push({ c: [0.5, 0, 0.5], k: 'C', faint: true });
  atoms.sort((A, B) => B.c[2] - A.c[2]);
  for (const at of atoms) {
    const [x, y] = P(...at.c), r = at.k === 'C' ? 6.5 : (kind === 'fcc' ? 11 : 12.5);
    s += at.k === 'C'
      ? `<circle cx="${x}" cy="${y}" r="${r}" fill="#1b1b1b" stroke="#ff9a3c" stroke-width="2"${at.faint ? ' opacity=".55" stroke-dasharray="2 2"' : ''}/>`
      : `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#feG)" stroke="#0d1117" stroke-width="1"/>`;
  }
  return s.replace('class="lat">', 'class="lat"><defs><radialGradient id="feG" cx=".35" cy=".35"><stop offset="0" stop-color="#e8eef6"/><stop offset=".6" stop-color="#8fa3ba"/><stop offset="1" stop-color="#4b5b6e"/></radialGradient></defs>') + '</svg>';
}
