// Iron–Carbon Explorer: procedural "micrographs" and lattice drawings.
'use strict';

const MN = 220;   // micrograph resolution (pixels)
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

// ---------- fixed field, computed once ----------
let FIELD = null;
function field() {
  if (FIELD) return FIELD;
  const r = rng(1909), G = 6, sp = MN / G, seeds = [];
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++)
    seeds.push({ x: (i + 0.15 + 0.7 * r()) * sp, y: (j + 0.15 + 0.7 * r()) * sp, rank: r(), ang: r() * Math.PI, twin: r() < 0.55, toff: r(), ph: r() * 6.28 });
  // ranks spread evenly so fractions map well to area
  seeds.slice().sort((a, b) => a.rank - b.rank).forEach((s, k) => { s.rank = (k + 0.5) / seeds.length; });
  const plates = [];
  for (let k = 0; k < 11; k++) plates.push({ x: r() * MN, y: r() * MN, a: r() * Math.PI, L: 40 + r() * 55, W: 3.2 + r() * 2.5 });
  const needles = [];
  for (let k = 0; k < 340; k++) { const o = Math.floor(r() * 3); needles.push({ x: r() * MN, y: r() * MN, a: o * Math.PI / 3 + (r() - 0.5) * 0.25 + 0.3, L: 5 + r() * 13, W: 0.9 + r() * 1.3 }); }
  const P = MN * MN, id = new Uint8Array(P), d1 = new Float32Array(P), gap = new Float32Array(P), blob = new Float32Array(P), plate = new Float32Array(P), nz = new Float32Array(P);
  for (let y = 0; y < MN; y++) for (let x = 0; x < MN; x++) {
    let a = 1e9, b = 1e9, ai = 0, bi = 0;
    for (let k = 0; k < seeds.length; k++) {
      const s = seeds[k], d = (x - s.x) ** 2 + (y - s.y) ** 2;
      if (d < a) { b = a; bi = ai; a = d; ai = k; } else if (d < b) { b = d; bi = k; }
    }
    const p = y * MN + x, s = seeds[ai], s2 = seeds[bi], da = Math.sqrt(a);
    id[p] = ai; d1[p] = da;
    gap[p] = (b - a) / (2 * Math.hypot(s.x - s2.x, s.y - s2.y));   // distance to the grain boundary
    const th = Math.atan2(y - s.y, x - s.x);
    blob[p] = da / (1 + 0.2 * Math.cos(6 * th + s.ph) + 0.08 * Math.cos(11 * th));
    let m = 1e9;
    for (const q of plates) {
      const dx = x - q.x, dy = y - q.y, u = dx * Math.cos(q.a) + dy * Math.sin(q.a), v = -dx * Math.sin(q.a) + dy * Math.cos(q.a);
      const mm = Math.max(Math.abs(u) / q.L, Math.abs(v) / q.W); if (mm < m) m = mm;
    }
    plate[p] = m;
    nz[p] = vnoise(x / 14, y / 14, 3) * 0.65 + vnoise(x / 5, y / 5, 4) * 0.35;
  }
  const sorted = a => Float32Array.from(a).sort();
  FIELD = { seeds, needles, id, d1, gap, blob, plate, nz, sBlob: sorted(blob), sPlate: sorted(plate), sNz: sorted(nz) };
  return FIELD;
}
const quant = (arr, q) => q <= 0 ? -1 : q >= 1 ? 1e9 : arr[Math.min(arr.length - 1, Math.floor(q * arr.length))];

const TINT = { delta: [176, 124, 255], austenite: [47, 193, 174], ferrite: null };
function grainType(list, rank) {
  let acc = 0;
  for (const [t, f] of list) { acc += f; if (rank < acc + 1e-9) return t; }
  return list.length ? list[list.length - 1][0] : 'ferrite';
}

// pattern for a solid pixel of a grain type, returns grey value (0–255)
function pat(type, x, y, s, F) {
  const n = F.nz[y * MN + x];
  switch (type) {
    case 'ferrite': case 'delta': return 226 + 14 * n - (hash2(x, y, 9) < 0.004 ? 110 : 0);
    case 'austenite': {
      let v = 220 + 12 * n;
      if (s.twin) { const u = (x * Math.cos(s.ang) + y * Math.sin(s.ang)) / 22 + s.toff, fr = u - Math.floor(u); if (fr < 0.2) v -= 22; if (Math.abs(fr - 0.2) < 0.03 || fr < 0.03) v = 120; }
      return v;
    }
    case 'pearlite': case 'pearlite-fine': {
      const spc = type === 'pearlite' ? 3.6 : 2.3;
      const u = (x * Math.cos(s.ang) + y * Math.sin(s.ang)) / spc + 1.6 * vnoise(x / 16, y / 16, 11), fr = u - Math.floor(u);
      return (fr < 0.42 ? 62 : 200) + 20 * n - (type === 'pearlite-fine' ? 25 : 0);
    }
    case 'troostite': { const w = worley(x, y, 9, 21); return w < 4.2 ? 45 + 30 * n : 120 + 60 * vnoise(x / 3, y / 3, 5); }
    case 'bainite': {
      const u = x * Math.cos(s.ang) + y * Math.sin(s.ang), v = -x * Math.sin(s.ang) + y * Math.cos(s.ang);
      const seg = Math.floor(u / 11), fr = ((v / 2.8 + 0.5 * hash2(seg, 1, 3)) % 1 + 1) % 1;
      return fr < 0.38 ? 48 + 25 * n : 150 + 40 * n;
    }
    case 'martensite': {
      for (const q of F.needles) {
        const dx = x - q.x, dy = y - q.y; if (dx * dx + dy * dy > q.L * q.L) continue;
        const u = dx * Math.cos(q.a) + dy * Math.sin(q.a), v = -dx * Math.sin(q.a) + dy * Math.cos(q.a);
        const w = q.W * (1 - (u / q.L) ** 2);
        if (Math.abs(u) < q.L && Math.abs(v) < w) return Math.abs(v) > w - 0.7 ? 85 : 222;
      }
      return 120 + 45 * n;
    }
    case 'sorbite': case 'spheroid': {
      const cell = type === 'sorbite' ? 5 : 8.5, rr = type === 'sorbite' ? 1.25 : 2.5, w = worley(x, y, cell, 31);
      return w < rr ? 250 : w < rr + 0.8 ? 95 : 214 + 12 * n;
    }
    case 'cem': return 248;
  }
  return 200;
}

// spec: { liq, prim:'delta'|'gamma'|'cem'|null, g, eut, cold, grains:[[type,f]], net, tert, T }
function renderMicro(cv, spec) {
  const F = field(), ctx = cv.getContext('2d');
  cv.width = MN; cv.height = MN;
  const img = ctx.createImageData(MN, MN), D = img.data;
  const melt = spec.liq || spec.prim || spec.eut;
  const g = spec.g ?? 1, primCem = spec.prim === 'cem';
  const thr = spec.prim ? quant(primCem ? F.sPlate : F.sBlob, g) : -1;
  const eThr = quant(F.sNz, spec.eut || 0);
  const grains = spec.grains || [['ferrite', 1]];
  const net = spec.net || 0, netW = 0.8 + 5.5 * net;
  const hasM = grains.some(t => t[0] === 'martensite');
  for (let y = 0; y < MN; y++) for (let x = 0; x < MN; x++) {
    const p = y * MN + x, s = F.seeds[F.id[p]], gap = F.gap[p];
    let v, tint = null, rgb = null, kind = 'grain', edge = 99;
    if (melt) {
      const m = primCem ? F.plate[p] : F.blob[p];
      if (spec.prim && m <= thr) { kind = primCem ? 'cem' : 'grain'; edge = (thr - m) * (primCem ? 4 : 1); }
      else if (spec.eut && F.nz[p] <= eThr) kind = 'led';
      else kind = 'liq';
    }
    if (kind === 'liq') {
      const n = vnoise(x / 18 + 0.3 * Math.sin(y / 9), y / 22, 41), hot = Math.min(1, Math.max(0, ((spec.T || 1500) - 1100) / 500));
      rgb = [255, 70 + 90 * n + 60 * hot, 20 + 40 * n + 90 * hot * hot];
    } else if (kind === 'led') {
      const w = worley(x * 1.15, y, 6.5, 17);
      if (w < 2.3) v = spec.cold ? 70 + 60 * vnoise(x / 2, y / 2, 2) : 200, tint = spec.cold ? null : TINT.austenite;
      else if (w < 3) v = 95; else v = 246;
    } else if (kind === 'cem') {
      v = edge < 0.9 ? 105 : 248;
    } else {
      const t = grainType(grains, s.rank);
      v = pat(t, x, y, s, F); tint = TINT[t] || null;
      if (gap < 0.75) v = Math.min(v, 55);
      if (net > 0 && t !== 'ferrite' && !melt) { if (gap < netW) v = gap > netW - 0.9 ? 110 : 250, tint = null; }
      if (melt && spec.prim && edge < 1.1) v = 70;
      else if (melt && net > 0 && edge < 1 + netW) { v = edge < 1.9 ? 110 : 250; tint = null; }
      if (spec.tert && t === 'ferrite' && gap < 1.7) v = gap < 0.6 ? 70 : 248;
    }
    if (!rgb) {
      rgb = [v, v, v];
      if (tint) for (let k = 0; k < 3; k++) rgb[k] = v * 0.8 + tint[k] * v / 255 * 0.2;
    }
    D[p * 4] = rgb[0]; D[p * 4 + 1] = rgb[1]; D[p * 4 + 2] = rgb[2]; D[p * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  // eyepiece vignette
  const gr = ctx.createRadialGradient(MN / 2, MN / 2, MN * 0.32, MN / 2, MN / 2, MN * 0.5);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.38)');
  ctx.fillStyle = gr; ctx.fillRect(0, 0, MN, MN);
  return hasM;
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
