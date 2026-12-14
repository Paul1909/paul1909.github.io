// Drawing: the testing machine with the specimen, and the stress–strain chart.
import { GEO, DX, XS, W0, field, positions, extension, residual, breakIndex, rng } from './model.js';

const NS = XS.length;
const JAW = GEO.L / 2 - GEO.B;
export const FONT_MONO = '"JetBrains Mono", ui-monospace, Menlo, Consolas, monospace';
export const FONT_HEAD = '"Barlow Condensed", Bahnschrift, "Arial Narrow", sans-serif';

// ---- colour helpers ----
export function turbo(x) {
  x = Math.max(0, Math.min(1, x));
  const r = 0.13572138 + x * (4.6153926 + x * (-42.66032258 + x * (132.13108234 + x * (-152.94239396 + x * 59.28637943))));
  const g = 0.09140261 + x * (2.19418839 + x * (4.84296658 + x * (-14.18503333 + x * (4.27729857 + x * 2.82956604))));
  const b = 0.1066733 + x * (12.64194608 + x * (-60.58204836 + x * (110.36276771 + x * (-89.90310912 + x * 27.34824973))));
  const c = v => Math.round(255 * Math.max(0, Math.min(1, v)));
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}
function hex(h) { h = h.replace('#', ''); return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); }
function mix(a, b, t) { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`; }
function shade(a, t) { return t >= 0 ? mix(a, '#ffffff', t) : mix(a, '#000000', -t); }

// ---- theme palettes for the canvases ----
export const PAL = {
  dark: { mbg: '#0c0e11', mgrid: 'rgba(255,255,255,0.035)', gauge: '#f0a020', gaugeBg: 'rgba(12,14,17,0.88)', scale: 'rgba(255,255,255,0.6)', mapLine: 'rgba(255,255,255,0.4)',
    bg: '#171a1f', grid: 'rgba(255,255,255,0.07)', tick: '#8f99a4', axis: 'rgba(255,255,255,0.4)', label: '#aab3bd', chip: 'rgba(23,26,31,0.9)', yieldC: '#c8d0d9',
    cur: '#f0a020', dot: '#ffffff', brk: '#e5484d', guide: 'rgba(255,255,255,0.28)', cmp: ['#4c9be0', '#e86fa8', '#5fd08a', '#b392f0', '#ff8f4d', '#e4dc6a'] },
  light: { mbg: '#d9dee3', mgrid: 'rgba(0,0,0,0.05)', gauge: '#b56a00', gaugeBg: 'rgba(240,243,246,0.92)', scale: 'rgba(20,28,36,0.7)', mapLine: 'rgba(0,0,0,0.35)',
    bg: '#ffffff', grid: 'rgba(0,0,0,0.07)', tick: '#5b6672', axis: 'rgba(0,0,0,0.45)', label: '#3d4752', chip: 'rgba(255,255,255,0.92)', yieldC: '#3d4752',
    cur: '#d98a00', dot: '#ffffff', brk: '#c62f35', guide: 'rgba(0,0,0,0.3)', cmp: ['#1f6fb2', '#c2185b', '#2e8b4a', '#6a4fc4', '#d2601a', '#7d7a12'] },
};

// ---- per-test cache: field at break, normalisers, texture dots ----
export function prepare(t) {
  const fb = field(t, t.A);
  let smax = 0, emax = 0;
  for (let i = 0; i < NS; i++) { smax = Math.max(smax, fb.sn[i] * (1 + fb.eps[i])); emax = Math.max(emax, fb.eps[i]); }
  const R = rng(t.fracSeed);
  // break path across the width (shared by both halves so they fit together)
  const f = t.mat.frac, K = 15, path = [];
  for (let k = 0; k <= K; k++) {
    const yn = -1 + 2 * k / K; let o = 0;
    if (f === 'flat' || f === 'snap') o = (R() - 0.5) * 0.35;
    else if (f === 'shatter') o = (R() - 0.5) * 1.2;
    else if (f === 'ductile') o = 0.55 * yn + (R() - 0.5) * 0.25;
    else if (f === 'shear') o = 1.0 * yn + (R() - 0.5) * 0.1;
    else if (f === 'chisel') o = (R() - 0.5) * 0.2;
    else if (f === 'splinter') o = (k % 2 ? 1 : -1) * (1 + R() * 5) + (R() - 0.5);
    else if (f === 'draw') o = (k % 2 ? 1 : -1) * (0.6 + R() * 2.5);
    path.push([yn, o]);
  }
  // texture points in original coordinates (they move with the material)
  const pat = t.mat.look.pat, dots = [];
  if (pat === 'speckle' || pat === 'beads' || pat === 'hex') {
    const n = pat === 'beads' ? 700 : 1600;
    for (let i = 0; i < n; i++) dots.push([(R() - 0.5) * GEO.L, R() * 2 - 1, R()]);
  }
  return { fb, smax, emax, path, dots, ib: breakIndex(t), resid: residual(t, fb), extB: extension(fb.eps) };
}

// Geometry of the piece(s) for the current state.
export function geometry(t, P, e, broken, rb) {
  if (!broken) {
    const fl = field(t, e);
    return { pieces: [{ i0: 0, i1: NS, eps: fl.eps, xs: positions(fl.eps), lat: fl.lat }], fl, ext: extension(fl.eps), sg: fl.sg };
  }
  const { fb, resid, ib, extB } = P;
  const ease = 1 - Math.pow(1 - rb, 3);
  const bounce = rb < 1 ? Math.sin(rb * Math.PI * 3) * (1 - rb) * 0.06 : 0;
  const k = Math.min(1, ease + bounce);
  const eps = new Float64Array(NS), lat = new Float64Array(NS);
  for (let i = 0; i < NS; i++) {
    eps[i] = fb.eps[i] + (resid[i] - fb.eps[i]) * k;
    const lr = 1 / Math.sqrt(1 + resid[i]);
    lat[i] = fb.lat[i] + (lr - fb.lat[i]) * k;
  }
  const over = 2.5 * ease;   // crosshead overtravel after the break, so the halves part visibly
  const xl = new Float64Array(NS), xr = new Float64Array(NS);
  // left half anchored at the left jaw
  let acc = 0;
  for (let i = 0; i < ib; i++) { if (XS[i] > -JAW) { acc += eps[i] * DX; xl[i] = XS[i] + acc - eps[i] * DX / 2; } else xl[i] = XS[i]; }
  // right half anchored at the moving jaw
  acc = 0;
  for (let i = NS - 1; i >= ib; i--) { if (XS[i] < JAW) { acc += eps[i] * DX; xr[i] = XS[i] + extB + over - acc + eps[i] * DX / 2; } else xr[i] = XS[i] + extB + over; }
  return { pieces: [{ i0: 0, i1: ib, eps, xs: xl, lat, cut: 'r' }, { i0: ib, i1: NS, eps, xs: xr, lat, cut: 'l' }], ext: extB + over, sg: 0, eps };
}

// ---- machine ----
export function drawMachine(cv, ctx, t, P, st, opt = {}) {
  const Wp = cv.width, Hp = cv.height, dpr = opt.dpr || 1;
  const g = geometry(t, P, st.e, st.broken, st.rb);
  const C = opt.pal || PAL.dark;
  ctx.save();
  ctx.fillStyle = C.mbg; ctx.fillRect(0, 0, Wp, Hp);
  // camera: keep both jaw edges in view, zoom out as it stretches
  const ext = g.ext;
  const half = Math.max(72, (100 + ext) / 2 + 16);
  // x zooms out to keep both jaws in view; the width is exaggerated (up to ~2×) so long stretches stay readable
  const s0 = Math.min(Wp / 150, Hp / 62), sx = Math.min(s0, Wp / (2 * half)), s = Math.max(sx, s0 * 0.55);
  const cx = Wp / 2, cy = Hp * (opt.cy || 0.54);
  const xm = ext / 2;
  const shake = st.shake || 0;
  ctx.translate(shake * (Math.random() - 0.5) * 6 * dpr, shake * (Math.random() - 0.5) * 6 * dpr);
  const X = x => cx + (x - xm) * sx, Y = y => cy + y * s;

  // bed grid
  ctx.strokeStyle = C.mgrid; ctx.lineWidth = 1;
  const step = 10 * s;
  if (step > 8) { const x0 = X(0) % step; for (let x = x0; x < Wp; x += step) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, Hp); ctx.stroke(); } }
  // lead screws (top and bottom), thread stripes move with the crosshead
  const jawH = GEO.C / 2 + 7;
  const rodY = [Y(-(jawH + 9)), Y(jawH + 9)], rodR = Math.max(3, 3.2 * s);
  for (const ry of rodY) {
    const gr = ctx.createLinearGradient(0, ry - rodR, 0, ry + rodR);
    gr.addColorStop(0, '#525c68'); gr.addColorStop(0.45, '#a8b3bf'); gr.addColorStop(1, '#2b323b');
    ctx.fillStyle = gr; ctx.fillRect(0, ry - rodR, Wp, rodR * 2);
    ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = Math.max(1, 0.5 * s);
    const ph = (ext * s * 0.5) % (3 * s);
    for (let x = -ph; x < Wp; x += 3 * s) { ctx.beginPath(); ctx.moveTo(x, ry - rodR); ctx.lineTo(x + 1.5 * s, ry + rodR); ctx.stroke(); }
  }

  // specimen pieces
  const mode = opt.mode || 'look';
  const stx = { ...st, fl: g.fl, C };
  for (const pc of g.pieces) drawPiece(ctx, t, P, pc, X, Y, s, mode, stx, dpr);

  // gauge length dimension (extensometer marks at ±25 mm)
  if (!st.broken || st.rb < 1) drawGauge(ctx, g, X, Y, s, dpr, st, C);

  // jaws on top of the specimen ends
  const lx0 = X(-GEO.L / 2 - 4), lx1 = X(-JAW);
  const rOff = g.ext;
  const rx0 = X(JAW + rOff), rx1 = X(GEO.L / 2 + 4 + rOff);
  drawJaw(ctx, lx0, lx1, Y(-jawH), Y(jawH), s, false);
  drawJaw(ctx, rx0, rx1, Y(-jawH), Y(jawH), s, true);
  // crosshead plates
  ctx.fillStyle = '#3a4350';
  ctx.fillRect(lx0 - 9 * s, rodY[0] - rodR * 1.8, 7 * s, rodY[1] - rodY[0] + rodR * 3.6);
  ctx.fillStyle = '#4a5462';
  ctx.fillRect(rx1 + 2 * s, rodY[0] - rodR * 1.8, 7 * s, rodY[1] - rodY[0] + rodR * 3.6);
  ctx.fillStyle = '#f0a020';
  ctx.fillRect(rx1 + 2 * s, rodY[0] - rodR * 1.8, 7 * s, 2.2 * s);
  ctx.fillRect(rx1 + 2 * s, rodY[1] + rodR * 1.8 - 2.2 * s, 7 * s, 2.2 * s);

  // particles
  if (st.parts) for (const p of st.parts) {
    ctx.globalAlpha = Math.max(0, p.life);
    ctx.fillStyle = p.c;
    ctx.save(); ctx.translate(X(p.x), Y(p.y)); ctx.rotate(p.r);
    if (p.k === 'fibre') { ctx.fillRect(-p.s * s * 1.5, -0.25 * s, p.s * s * 3, 0.5 * s); }
    else { ctx.beginPath(); ctx.moveTo(-p.s * s, -p.s * s * 0.6); ctx.lineTo(p.s * s, -p.s * s * 0.2); ctx.lineTo(0, p.s * s); ctx.closePath(); ctx.fill(); }
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  // scale bar
  if (!opt.noScale) {
    const bar = 10 * sx;
    ctx.fillStyle = C.scale;
    ctx.fillRect(10 * dpr, Hp - 12 * dpr, bar, 2 * dpr);
    ctx.font = `${10 * dpr}px ${FONT_MONO}`;
    ctx.fillText('10 mm' + (s / sx > 1.05 ? `  ·  width drawn ×${(s / sx).toFixed(1)}` : ''), 10 * dpr + bar + 6 * dpr, Hp - 8 * dpr);
  }
  ctx.restore();
  return g;
}

function drawJaw(ctx, x0, x1, y0, y1, s, moving) {
  const gr = ctx.createLinearGradient(0, y0, 0, y1);
  gr.addColorStop(0, moving ? '#5d6878' : '#555f6c'); gr.addColorStop(0.5, '#36404b'); gr.addColorStop(1, '#262d36');
  ctx.fillStyle = gr;
  const r = Math.min(4 * s, 10);
  ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x0, y0, x1 - x0, y1 - y0, r) : ctx.rect(x0, y0, x1 - x0, y1 - y0); ctx.fill();
  // serrated wedge faces
  ctx.strokeStyle = 'rgba(255,255,255,0.10)'; ctx.lineWidth = Math.max(1, 0.4 * s);
  for (let x = x0 + 2 * s; x < x1 - s; x += 2.4 * s) { ctx.beginPath(); ctx.moveTo(x, y0 + 3 * s); ctx.lineTo(x + 1.2 * s, y1 - 3 * s); ctx.stroke(); }
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(moving ? x0 : x1 - 1.2 * s, y0, 1.2 * s, y1 - y0);
  // bolt heads
  ctx.fillStyle = '#7d8896';
  for (const yy of [y0 + 3.5 * s, y1 - 3.5 * s]) { ctx.beginPath(); ctx.arc((x0 + x1) / 2, yy, 1.6 * s, 0, 7); ctx.fill(); }
}

function outline(ctx, t, P, pc, X, Y, s) {
  const { i0, i1, xs, lat, eps } = pc;
  const hw = i => W0[i] * lat[i];
  const L = i => xs[i] - (1 + eps[i]) * DX / 2, Rr = i => xs[i] + (1 + eps[i]) * DX / 2;
  ctx.beginPath();
  ctx.moveTo(X(L(i0)), Y(-hw(i0)));
  for (let i = i0; i < i1; i++) ctx.lineTo(X(xs[i]), Y(-hw(i)));
  const last = i1 - 1;
  // right end
  if (pc.cut === 'r') {
    const xb = Rr(last), h = hw(last);
    for (const [yn, o] of P.path) ctx.lineTo(X(xb + o * cutScale(t, h)), Y(yn * h));
  } else { ctx.lineTo(X(Rr(last)), Y(-hw(last))); ctx.lineTo(X(Rr(last)), Y(hw(last))); }
  for (let i = last; i >= i0; i--) ctx.lineTo(X(xs[i]), Y(hw(i)));
  if (pc.cut === 'l') {
    const xb = L(i0), h = hw(i0);
    for (let k = P.path.length - 1; k >= 0; k--) { const [yn, o] = P.path[k]; ctx.lineTo(X(xb + o * cutScale(t, h)), Y(yn * h)); }
  } else ctx.lineTo(X(L(i0)), Y(-hw(i0)));
  ctx.closePath();
}
function cutScale(t, h) {
  const f = t.mat.frac;
  if (f === 'ductile' || f === 'shear') return h;
  if (f === 'splinter') return 1;
  if (f === 'draw') return Math.max(0.4, h * 0.6);
  return Math.min(1, h * 0.2);
}

function drawPiece(ctx, t, P, pc, X, Y, s, mode, st, dpr) {
  const look = t.mat.look, { i0, i1, xs, lat, eps } = pc;
  const hw = i => W0[i] * lat[i];
  ctx.save();
  outline(ctx, t, P, pc, X, Y, s);
  ctx.save(); ctx.clip();
  const sl = i => X(xs[i] - (1 + eps[i]) * DX / 2), sr = i => X(xs[i] + (1 + eps[i]) * DX / 2) + 0.6;
  const yTop = Y(-GEO.C / 2 - 2), yBot = Y(GEO.C / 2 + 2);
  const xa = X(xs[i0] - 30), xb = X(xs[i1 - 1] + 30);
  if (mode === 'look') {
    const base = look.c, sh = look.sheen ?? 0.3;
    const gr = ctx.createLinearGradient(0, yTop, 0, yBot);
    gr.addColorStop(0, shade(base, 0.12 * sh)); gr.addColorStop(0.28, shade(base, 0.38 * sh));
    gr.addColorStop(0.42, shade(base, 0.05 * sh)); gr.addColorStop(1, shade(base, -0.32 * sh - 0.05));
    ctx.globalAlpha = 1 - (look.clear || 0) * 0.55;
    ctx.fillStyle = gr; ctx.fillRect(xa, yTop, xb - xa, yBot - yTop);
    ctx.globalAlpha = 1;
    texture(ctx, t, P, pc, X, Y, s);
    // stress whitening where polymers yielded and drew
    if (t.type === 'draw' || t.mat.id === 'ps') {
      const thr = t.type === 'draw' ? t.ey : t.A * 0.75;
      const span = t.type === 'draw' ? Math.max(0.3, t.ed * 0.5) : t.A * 0.25;
      for (let i = i0; i < i1; i++) {
        const w = Math.min(1, Math.max(0, (eps[i] - thr) / span));
        if (w > 0.02) { ctx.fillStyle = `rgba(255,255,255,${(0.6 * w).toFixed(3)})`; ctx.fillRect(sl(i), yTop, sr(i) - sl(i), yBot - yTop); }
      }
    }
    // plastic strain roughens a metal surface (matte "orange peel"): makes Lüders bands and necks visible
    if (t.type === 'metal' || t.type === 'lueders') {
      for (let i = i0; i < i1; i++) {
        const ep = eps[i] - (st.fl ? st.fl.sn[i] : 0) / t.E;
        const w = Math.min(1, Math.max(0, (ep - 0.003) / 0.03));
        if (w > 0.02) { ctx.fillStyle = `rgba(40,44,52,${(0.28 * w).toFixed(3)})`; ctx.fillRect(sl(i), yTop, sr(i) - sl(i), yBot - yTop); }
      }
    }
    // printed grid: lines across every 5 mm of the parallel length + two lines along
    ctx.strokeStyle = shade(base, lumOf(base) > 0.5 ? -0.55 : 0.55); ctx.globalAlpha = 0.45;
    ctx.lineWidth = Math.max(0.6, 0.18 * s);
    for (let i = i0; i < i1; i++) {
      const Xo = XS[i] + DX / 2;
      if (Math.abs(Xo) <= GEO.Lc / 2 + 0.01 && Math.abs(Xo / 5 - Math.round(Xo / 5)) < 1e-6) {
        const x = sr(i) - 0.6; ctx.beginPath(); ctx.moveTo(x, Y(-hw(i))); ctx.lineTo(x, Y(hw(i))); ctx.stroke();
      }
    }
    for (const fr of [-0.5, 0.5]) {
      ctx.beginPath();
      for (let i = i0; i < i1; i++) { const x = X(xs[i]), y = Y(fr * hw(i)); i === i0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  } else {
    const fl = st.broken ? null : st.fl;
    for (let i = i0; i < i1; i++) {
      let v;
      if (mode === 'strain') v = Math.log1p(Math.max(0, eps[i]) / 0.001) / Math.log1p((P.emax || 1) / 0.001);
      else { const sn = st.broken ? 0 : fl ? fl.sn[i] * (1 + eps[i]) : 0; v = sn / (P.smax || 1); }
      ctx.fillStyle = turbo(0.04 + 0.92 * v);
      ctx.fillRect(sl(i), yTop, sr(i) - sl(i), yBot - yTop);
    }
  }
  ctx.restore();
  // outline
  ctx.strokeStyle = mode === 'look' ? 'rgba(0,0,0,0.55)' : st.C.mapLine;
  ctx.lineWidth = Math.max(1, 0.25 * s);
  outline(ctx, t, P, pc, X, Y, s); ctx.stroke();
  ctx.restore();
}
function lumOf(h) { const [r, g, b] = hex(h); return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255; }

function texture(ctx, t, P, pc, X, Y, s) {
  const look = t.mat.look, pat = look.pat; if (!pat) return;
  const { i0, i1, xs, lat, eps } = pc;
  const idx = Xo => Math.max(i0, Math.min(i1 - 1, Math.round((Xo - XS[0]) / DX)));
  const dark = lumOf(look.c) > 0.5;
  if (pat === 'fibre' || pat === 'grain') {
    ctx.strokeStyle = dark ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.16)';
    ctx.lineWidth = Math.max(0.5, 0.15 * s);
    const n = pat === 'fibre' ? 13 : 9;
    for (let k = 0; k < n; k++) {
      const fr = -0.92 + 1.84 * (k + 0.5) / n;
      ctx.beginPath();
      for (let i = i0; i < i1; i += 2) {
        const w = pat === 'grain' ? 0.06 * Math.sin(XS[i] * 0.13 + k * 1.7) : 0;
        const x = X(xs[i]), y = Y((fr + w) * W0[i] * lat[i]);
        i === i0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  } else {
    const r = pat === 'beads' ? 1.1 : pat === 'hex' ? 0.22 : 0.35;
    ctx.fillStyle = pat === 'beads' ? 'rgba(0,0,0,0.10)' : dark ? 'rgba(0,0,0,0.28)' : 'rgba(255,255,255,0.22)';
    ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 0.5;
    for (const [Xo, yn, sz] of P.dots) {
      const i = idx(Xo); if (Xo < XS[i0] - 1 || Xo > XS[i1 - 1] + 1) continue;
      const x = X(xs[i] + (Xo - XS[i]) * (1 + eps[i])), y = Y(yn * W0[i] * lat[i]);
      ctx.beginPath(); ctx.arc(x, y, Math.max(0.6, r * (0.6 + sz) * s), 0, 7);
      pat === 'beads' ? ctx.stroke() : ctx.fill();
    }
  }
}

function drawGauge(ctx, g, X, Y, s, dpr, st, C) {
  const pc = g.pieces[0];
  if (g.pieces.length > 1) return;
  const at = Xo => { const i = Math.round((Xo - XS[0]) / DX); return pc.xs[i] + (Xo - XS[i]) * (1 + pc.eps[i]); };
  const xa = X(at(-25)), xb = X(at(25)), y = Y(-GEO.C / 2 - 4.5);
  ctx.strokeStyle = C.gauge; ctx.fillStyle = C.gauge; ctx.lineWidth = 1.2 * dpr;
  ctx.beginPath(); ctx.moveTo(xa, y); ctx.lineTo(xb, y); ctx.stroke();
  for (const x of [xa, xb]) {
    ctx.beginPath(); ctx.moveTo(x, y - 4 * dpr); ctx.lineTo(x, Y(-GEO.W / 2 + 0.5)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - 3.5 * dpr, Y(-GEO.W / 2 - 1.8)); ctx.lineTo(x + 3.5 * dpr, Y(-GEO.W / 2 - 1.8)); ctx.lineTo(x, Y(-GEO.W / 2 + 0.4)); ctx.closePath(); ctx.fill();
  }
  const L = GEO.L0 * (1 + st.e);   // extensometer reading (same as the curve's strain)
  ctx.font = `600 ${11 * dpr}px ${FONT_MONO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
  const txt = `L = ${L.toFixed(L < 100 ? 2 : 1)} mm`;
  const tw = ctx.measureText(txt).width + 10 * dpr;
  const tx = (xa + xb) / 2;
  ctx.fillStyle = C.gaugeBg; ctx.fillRect(tx - tw / 2, y - 18 * dpr, tw, 15 * dpr);
  ctx.fillStyle = C.gauge; ctx.fillText(txt, tx, y - 4 * dpr);
  ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

// ---- stress–strain chart ----
export function niceStep(range, n) {
  const raw = range / n, p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
  return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p;
}
// stress unit: 'MPa' (MPa/GPa) or 'N' (N/mm², same number as MPa)
let SU = 'MPa';
export function setStressUnit(u) { SU = u; }
export function stressUnit(big) { return SU === 'N' ? (big ? 'kN/mm²' : 'N/mm²') : (big ? 'GPa' : 'MPa'); }
export function fmtStress(v) {
  if (SU === 'N') {
    if (v >= 10000) return Math.round(v).toLocaleString('en').replace(/,/g, '\u2009') + ' N/mm²';
    if (v >= 100) return v.toFixed(0) + ' N/mm²';
    if (v >= 10) return v.toFixed(1) + ' N/mm²';
    return v.toFixed(2) + ' N/mm²';
  }
  if (v >= 10000) return (v / 1000).toFixed(v >= 100000 ? 0 : 1) + ' GPa';
  if (v >= 1000) return (v / 1000).toFixed(2) + ' GPa';
  if (v >= 100) return v.toFixed(0) + ' MPa';
  if (v >= 10) return v.toFixed(1) + ' MPa';
  return v.toFixed(2) + ' MPa';
}

export function drawCurve(cv, ctx, t, st, opt) {
  const W = cv.width, H = cv.height, d = opt.dpr || 1, C = opt.pal || PAL.dark, CMP_COLS = C.cmp;
  ctx.save();
  ctx.fillStyle = opt.bg || C.bg; ctx.fillRect(0, 0, W, H);
  const curves = [];
  if (opt.cmp) opt.cmpList.forEach((c, k) => { if (c.t !== t) curves.push({ t: c.t, col: CMP_COLS[k % CMP_COLS.length], label: c.label }); });
  const all = [t, ...curves.map(c => c.t)];
  // ranges
  let xMax = Math.max(...all.map(c => c.A)) * 1.04;
  let yMax = Math.max(...all.map(c => c.Rm * (opt.tru ? 1 + Math.min(c.eAtRm, c.A) : 1))) * 1.08;
  if (opt.tru) for (const c of all) if (c.type === 'rubber' || c.type === 'brittle') yMax = Math.max(yMax, c.sBreak * (1 + c.A) * 1.08);
  if (opt.zoom) {
    const ref = t.type === 'brittle' || t.type === 'rubber' ? t.A : t.type === 'draw' ? t.ey * 1.6 : (t.Ry / t.E) * 4 + 0.004;
    xMax = Math.min(t.A * 1.04, ref);
    let m = 0; for (const [e, s] of t.samples) if (e <= xMax) m = Math.max(m, s);
    for (const c of curves) for (const [e, s] of c.t.samples) if (e <= xMax) m = Math.max(m, s);
    yMax = m * 1.15 || 1;
  }
  const useG = yMax >= 5000, yu = useG ? 1000 : 1;   // big values in GPa or kN/mm²
  const L = 52 * d, Rm = 14 * d, T = 12 * d, B = 34 * d;
  const pw = W - L - Rm, ph = H - T - B;
  const log = opt.log;
  let yMin = 0;
  if (log) { const mins = all.map(c => Math.max(0.05, c.Rm / 2000)); yMin = Math.pow(10, Math.floor(Math.log10(Math.min(...mins)))); yMax = Math.pow(10, Math.ceil(Math.log10(yMax))); }
  const px = e => L + e / xMax * pw;
  const py = s => log ? T + ph - (Math.log10(Math.max(s, yMin)) - Math.log10(yMin)) / (Math.log10(yMax) - Math.log10(yMin)) * ph : T + ph - s / yMax * ph;
  // grid
  ctx.strokeStyle = C.grid; ctx.lineWidth = 1; ctx.fillStyle = C.tick;
  ctx.font = `${10.5 * d}px ${FONT_MONO}`;
  const xs = niceStep(xMax * 100, 5) / 100;
  ctx.textAlign = 'center';
  for (let e = 0; e <= xMax + 1e-12; e += xs) {
    ctx.beginPath(); ctx.moveTo(px(e), T); ctx.lineTo(px(e), T + ph); ctx.stroke();
    const lab = e * 100; ctx.fillText(lab >= 10 || lab === 0 ? lab.toFixed(0) : lab < 1 ? lab.toFixed(2).replace(/0$/, '') : lab.toFixed(1), px(e), T + ph + 14 * d);
  }
  ctx.textAlign = 'right';
  if (log) {
    for (let v = yMin; v <= yMax * 1.001; v *= 10) {
      ctx.beginPath(); ctx.moveTo(L, py(v)); ctx.lineTo(L + pw, py(v)); ctx.stroke();
      const vv = v / yu; ctx.fillText(vv >= 1 ? vv.toLocaleString('en') : String(+vv.toPrecision(1)), L - 6 * d, py(v) + 4 * d);
    }
  } else {
    const ys = niceStep(yMax / yu, 5) * yu;
    for (let v = 0; v <= yMax + 1e-9; v += ys) {
      ctx.beginPath(); ctx.moveTo(L, py(v)); ctx.lineTo(L + pw, py(v)); ctx.stroke();
      const vv = v / yu; ctx.fillText(vv >= 100 ? vv.toFixed(0) : +vv.toPrecision(3) + '', L - 6 * d, py(v) + 4 * d);
    }
  }
  ctx.strokeStyle = C.axis;
  ctx.beginPath(); ctx.moveTo(L, T); ctx.lineTo(L, T + ph); ctx.lineTo(L + pw, T + ph); ctx.stroke();
  ctx.fillStyle = C.label; ctx.textAlign = 'center';
  ctx.fillText('Strain ε (%)', L + pw / 2, H - 6 * d);
  ctx.save(); ctx.translate(12 * d, T + ph / 2); ctx.rotate(-Math.PI / 2);
  ctx.fillText(`Stress σ (${stressUnit(useG)})${opt.tru ? ' · dashed = true' : ''}`, 0, 0); ctx.restore();

  ctx.save(); ctx.beginPath(); ctx.rect(L, T - 4 * d, pw + 6 * d, ph + 4 * d); ctx.clip();
  const line = (c, upTo, col, w, dash) => {
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash(dash || []);
    ctx.beginPath(); let first = true;
    for (const [e, s] of c.samples) { if (e > upTo) break; const X = px(e), Y = py(s); first ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); first = false; }
    if (upTo < c.A) { const X = px(upTo), Y = py(c.eng(upTo)); first ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); }
    ctx.stroke(); ctx.setLineDash([]);
  };
  const trueLine = (c, upTo, col, w) => {
    const lim = c.type === 'rubber' || c.type === 'brittle' ? c.A : c.type === 'draw' ? c.ey : c.eAtRm;
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.setLineDash([5 * d, 4 * d]); ctx.beginPath(); let first = true;
    for (const [e, s] of c.samples) { if (e > Math.min(upTo, lim)) break; const X = px(e), Y = py(s * (1 + e)); first ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); first = false; }
    ctx.stroke(); ctx.setLineDash([]);
  };
  // comparison curves
  for (const c of curves) {
    line(c.t, c.t.A, c.col, 2 * d);
    if (opt.tru) trueLine(c.t, c.t.A, c.col, 1.5 * d);
    const e = c.t.A, s = c.t.sBreak;
    ctx.fillStyle = c.col; ctx.font = `600 ${10.5 * d}px ${FONT_MONO}`; ctx.textAlign = 'left';
    const lx = Math.min(px(e) + 4 * d, L + pw - ctx.measureText(c.label).width - 2 * d);
    ctx.fillText(c.label, lx, Math.max(T + 10 * d, py(s) - 5 * d));
  }
  // helper lines for the current material
  const upTo = st.broken ? t.A : Math.min(st.e, t.A);
  if ((t.type === 'metal' || t.type === 'lueders') && !log) {
    const sy = t.Ry;
    ctx.strokeStyle = C.guide; ctx.setLineDash([4 * d, 4 * d]); ctx.lineWidth = 1 * d;
    ctx.beginPath(); ctx.moveTo(px(0), py(0)); ctx.lineTo(px(sy * 1.15 / t.E), py(sy * 1.15)); ctx.stroke();
    if (t.type === 'metal' && opt.zoom) { ctx.beginPath(); ctx.moveTo(px(0.002), py(0)); ctx.lineTo(px(0.002 + sy * 1.15 / t.E), py(sy * 1.15)); ctx.stroke(); }
    ctx.setLineDash([]);
  }
  // current curve
  line(t, upTo, C.cur, 3 * d);
  if (opt.tru) trueLine(t, upTo, C.cur, 2 * d);
  if (st.broken) {
    ctx.strokeStyle = C.brk; ctx.setLineDash([3 * d, 3 * d]); ctx.lineWidth = 1.5 * d;
    ctx.beginPath(); ctx.moveTo(px(t.A), py(t.sBreak)); ctx.lineTo(px(t.A), py(log ? yMin : 0)); ctx.stroke(); ctx.setLineDash([]);
  }
  ctx.restore();
  // markers
  const mark = (e, s, txt, col, side) => {
    const X = px(e), Y = py(s);
    if (X < L - 1 || X > L + pw + 1 || Y < T - 2) return;
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X, Y, 4 * d, 0, 7); ctx.fill();
    ctx.font = `600 ${10.5 * d}px ${FONT_MONO}`; const w = ctx.measureText(txt).width;
    let tx = side === 'l' ? X - w - 8 * d : X + 8 * d; tx = Math.max(L + 2 * d, Math.min(tx, L + pw - w));
    let ty = Y - 8 * d; if (ty < T + 10 * d) ty = Y + 16 * d;
    ctx.fillStyle = C.chip; ctx.fillRect(tx - 3 * d, ty - 11 * d, w + 6 * d, 15 * d);
    ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.fillText(txt, tx, ty);
  };
  if (t.Ry && t.type !== 'brittle') {
    const ey = t.type === 'lueders' ? t.ey : t.type === 'draw' ? t.ey : t.Ry / t.E + 0.002;
    if (upTo >= ey) mark(ey, t.type === 'lueders' ? t.Ry : t.eng(ey), `${t.yieldName} ${fmtStress(t.Ry)}`, C.yieldC, 'r');
  }
  if (t.type !== 'brittle' && t.type !== 'rubber' && upTo >= t.eAtRm && t.eAtRm < t.A * 0.995) mark(t.eAtRm, t.Rm, `Rm ${fmtStress(t.Rm)}`, C.cur, 'r');
  if (st.broken) mark(t.A, t.sBreak, `break ${(t.A * 100).toFixed(t.A < 0.01 ? 2 : 1)} %`, C.brk, 'l');
  else if (st.e > 0) {
    const X = px(upTo), Y = py(t.eng(upTo));
    ctx.fillStyle = C.dot; ctx.beginPath(); ctx.arc(X, Y, 4.5 * d, 0, 7); ctx.fill();
    ctx.strokeStyle = C.cur; ctx.lineWidth = 2 * d; ctx.stroke();
  }
  ctx.restore();
}
