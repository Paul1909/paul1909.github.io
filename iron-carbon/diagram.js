// Iron–Carbon Explorer: the zoomable, tappable Fe–Fe3C diagram (SVG, redrawn in screen space).
'use strict';

const HOME = { x0: -0.12, x1: 7.0, y0: 470, y1: 1620 };
const PRESETS = {
  all: HOME,
  steel: { x0: -0.06, x1: 2.25, y0: 520, y1: 1250 },
  peri: { x0: -0.02, x1: 0.62, y0: 1360, y1: 1560 },
  eutectoid: { x0: -0.03, x1: 1.25, y0: 640, y1: 960 },
  ferrite: { x0: -0.004, x1: 0.05, y0: 0, y1: 940 },
  cast: { x0: 1.6, x1: 7.0, y0: 640, y1: 1600 },
  treat: { x0: -0.06, x1: 2.25, y0: 60, y1: 1280 },
};
const PT_OFF = { A: [7, -6], B: [4, -9], H: [-3, -10], I: [-2, 15], N: [7, 4], C: [-5, -10], D: [-15, -4], E: [-16, -6], F: [-14, -7], G: [7, 4], S: [-4, 15], P: [9, 14], K: [-14, -7], Q: [6, -6], M: [7, 13] };
const PAIR = { Ld: ['d', 'L'], dg: ['d', 'g'], Lg: ['g', 'L'], Lc: ['L', 'c'], ag: ['a', 'g'], gc: ['g', 'c'], ac: ['a', 'c'] };

function niceStep(span, n) {
  const raw = span / n, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
  return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p;
}
const fmt = (v, step) => { const d = Math.max(0, -Math.floor(Math.log10(step) + 1e-9)); return v.toFixed(Math.min(4, d)); };
function distSeg(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy;
  const t = L ? Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / L)) : 0;
  return Math.hypot(px - x1 - t * dx, py - y1 - t * dy);
}

class DiagramView {
  constructor(host, opts = {}) {
    this.host = host;
    this.o = Object.assign({ labels: 'phase', atomic: true, stable: false, glow: true, points: true, band: null, quiz: false, onPick: null }, opts);
    this.v = { ...HOME };
    this.sel = null; this.cool = null; this.mark = null;
    host.classList.add('dia');
    host.innerHTML = '<svg class="dsvg" xmlns="http://www.w3.org/2000/svg"></svg>';
    this.svg = host.firstChild;
    this.ptrs = new Map(); this.lastTap = 0;
    this.bind();
    new ResizeObserver(() => this.draw()).observe(host);
  }
  get W() { return this.host.clientWidth || 360; }
  get H() { return this.host.clientHeight || 400; }
  get m() { return { l: 46, r: 10, t: this.o.atomic ? 26 : 20, b: this.o.quiz ? 28 : 46 }; }
  sx(c) { const m = this.m; return m.l + (c - this.v.x0) / (this.v.x1 - this.v.x0) * (this.W - m.l - m.r); }
  sy(T) { const m = this.m; return m.t + (this.v.y1 - T) / (this.v.y1 - this.v.y0) * (this.H - m.t - m.b); }
  ix(px) { const m = this.m; return this.v.x0 + (px - m.l) / (this.W - m.l - m.r) * (this.v.x1 - this.v.x0); }
  iy(py) { const m = this.m; return this.v.y1 - (py - m.t) / (this.H - m.t - m.b) * (this.v.y1 - this.v.y0); }
  path(pts, close) { return 'M' + pts.map(p => this.sx(p[0]).toFixed(1) + ',' + this.sy(p[1]).toFixed(1)).join('L') + (close ? 'Z' : ''); }

  // ---------- view changes ----------
  setView(v, anim = true) {
    if (!anim) { this.v = { ...v }; this.clampV(); return this.draw(); }
    const a = { ...this.v }, b = { ...v }, t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / 320), e = 1 - Math.pow(1 - k, 3);
      for (const key of ['x0', 'x1', 'y0', 'y1']) this.v[key] = a[key] + (b[key] - a[key]) * e;
      this.draw(); if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  clampV() {
    const v = this.v, minX = 0.012, minY = 6, maxX = 8, maxY = 1800;
    let w = Math.min(maxX, Math.max(minX, v.x1 - v.x0)), h = Math.min(maxY, Math.max(minY, v.y1 - v.y0));
    let cx = (v.x0 + v.x1) / 2, cy = (v.y0 + v.y1) / 2;
    cx = Math.max(-0.4 + w / 2 * 0.2, Math.min(7.4 - w / 2 * 0.2, cx)); cy = Math.max(-40 + h * 0.1, Math.min(1720 - h * 0.1, cy));
    Object.assign(v, { x0: cx - w / 2, x1: cx + w / 2, y0: cy - h / 2, y1: cy + h / 2 });
  }
  zoomAt(px, py, k) {
    const c = this.ix(px), T = this.iy(py), v = this.v;
    v.x0 = c - (c - v.x0) / k; v.x1 = c + (v.x1 - c) / k; v.y0 = T - (T - v.y0) / k; v.y1 = T + (v.y1 - T) / k;
    this.clampV(); this.draw();
  }
  zoomBy(k) { const m = this.m; this.zoomAt(m.l + (this.W - m.l - m.r) / 2, m.t + (this.H - m.t - m.b) / 2, k); }

  bind() {
    const el = this.svg;
    el.addEventListener('pointerdown', e => {
      el.setPointerCapture(e.pointerId);
      this.ptrs.set(e.pointerId, { x: e.offsetX, y: e.offsetY, x0: e.offsetX, y0: e.offsetY });
      this.moved = this.ptrs.size > 1 ? true : false; this.pinch = null;
    });
    el.addEventListener('pointermove', e => {
      const p = this.ptrs.get(e.pointerId); if (!p) return;
      const px = e.offsetX, py = e.offsetY;
      if (this.ptrs.size === 1) {
        if (!this.moved && Math.hypot(px - p.x0, py - p.y0) > 7) this.moved = true;
        if (this.moved && !this.o.quiz) {
          const kx = (this.v.x1 - this.v.x0) / (this.W - this.m.l - this.m.r), ky = (this.v.y1 - this.v.y0) / (this.H - this.m.t - this.m.b);
          const dx = (px - p.x) * kx, dy = (py - p.y) * ky;
          this.v.x0 -= dx; this.v.x1 -= dx; this.v.y0 += dy; this.v.y1 += dy; this.clampV(); this.draw();
        }
        p.x = px; p.y = py;
      } else if (this.ptrs.size === 2 && !this.o.quiz) {
        p.x = px; p.y = py;
        const [a, b] = [...this.ptrs.values()], d = Math.hypot(a.x - b.x, a.y - b.y), cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2;
        if (this.pinch) {
          const k = d / Math.max(10, this.pinch.d);
          // pan with the midpoint, then zoom around it
          const kx = (this.v.x1 - this.v.x0) / (this.W - this.m.l - this.m.r), ky = (this.v.y1 - this.v.y0) / (this.H - this.m.t - this.m.b);
          const dx = (cx - this.pinch.cx) * kx, dy = (cy - this.pinch.cy) * ky;
          this.v.x0 -= dx; this.v.x1 -= dx; this.v.y0 += dy; this.v.y1 += dy;
          this.zoomAt(cx, cy, k);
        }
        this.pinch = { d, cx, cy };
      }
    });
    const up = e => {
      const p = this.ptrs.get(e.pointerId); this.ptrs.delete(e.pointerId);
      if (this.ptrs.size < 2) this.pinch = null;
      if (!p || this.moved || e.type === 'pointercancel') { if (this.ptrs.size === 0) this.moved = false; return; }
      const now = performance.now();
      if (!this.o.quiz && now - this.lastTap < 300 && Math.hypot(p.x - this.lastXY[0], p.y - this.lastXY[1]) < 30) { this.zoomAt(p.x, p.y, 2); this.lastTap = 0; return; }
      this.lastTap = now; this.lastXY = [p.x, p.y];
      this.tap(p.x, p.y);
    };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('wheel', e => { if (this.o.quiz) return; e.preventDefault(); this.zoomAt(e.offsetX, e.offsetY, Math.exp(-e.deltaY * 0.0016)); }, { passive: false });
  }

  hitTest(px, py) {
    const m = this.m;
    if (px < m.l - 4 || px > this.W - m.r + 4 || py < m.t - 4 || py > this.H - m.b + 4) return null;
    if (this.o.points) {
      let best = null, bd = 16;
      for (const k in POINTS) { const [c, T] = PT[k]; const d = Math.hypot(this.sx(c) - px, this.sy(T) - py); if (d < bd) { bd = d; best = k; } }
      if (best) return { kind: 'point', id: best };
    }
    let bl = null, bd = 9;
    for (const L of LINES) for (let i = 0; i < L.pts.length - 1; i++) {
      const d = distSeg(px, py, this.sx(L.pts[i][0]), this.sy(L.pts[i][1]), this.sx(L.pts[i + 1][0]), this.sy(L.pts[i + 1][1]));
      if (d < (L.dot ? Math.min(bd, 5) : bd)) { bd = d; bl = L.id; }
    }
    const c = clamp(this.ix(px), 0, FE3C), T = this.iy(py);
    if (bl) return { kind: 'line', id: bl, c, T };
    const r = regionAt(c, T);
    return r ? { kind: 'pos', c, T, region: r } : null;
  }
  tap(px, py) { const h = this.hitTest(px, py); if (this.o.onPick) this.o.onPick(h, px, py); }

  // ---------- drawing ----------
  draw() {
    if (this._raf) return;
    this._raf = requestAnimationFrame(() => { this._raf = 0; this.render(); });
  }
  render() {
    const W = this.W, H = this.H, m = this.m, v = this.v, o = this.o;
    const out = [];
    const u = this.uid();
    out.push(`<defs><clipPath id="clp${u}"><rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}"/></clipPath>
      <linearGradient id="liqG${u}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff4d1f"/><stop offset="1" stop-color="#ffc04d"/></linearGradient>`);
    for (const id in PAIR) {
      const [A, B] = PAIR[id], ca = A === 'L' ? '#ff6a2a' : COL[A], cb = B === 'L' ? '#ff6a2a' : COL[B];
      out.push(`<pattern id="h${id}${u}" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="12" height="12" fill="${ca}"/><rect width="6" height="12" fill="${cb}"/></pattern>`);
    }
    out.push('</defs>');
    out.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="transparent"/>`);
    out.push(`<g clip-path="url(#clp${this._uid})">`);
    out.push(`<rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}" fill="#11151b"/>`);
    // regions
    const selR = this.sel && (this.sel.kind === 'pos' ? this.sel.region : this.sel.kind === 'region' ? this.sel.id : null);
    for (const id of REGION_ORDER) {
      const R = REGIONS[id], fill = id === 'L' ? `url(#liqG${u})` : PAIR[id] ? `url(#h${id}${u})` : COL[R.phases[0]];
      const op = (o.quiz ? 0.26 : 0.3) + (selR === id ? 0.3 : 0);
      out.push(`<path d="${this.path(R.poly, true)}" fill="${fill}" fill-opacity="${op}"/>`);
    }
    if (selR) out.push(`<path d="${this.path(REGIONS[selR].poly, true)}" fill="${o.quiz ? '#4be38a' : 'none'}" fill-opacity=".45" stroke="${o.quiz ? '#4be38a' : '#fff'}" stroke-opacity=".9" stroke-width="2.4" stroke-linejoin="round"/>`);
    // treatment band
    if (o.band) out.push(this.bandSVG(o.band));
    // grid
    const sxStep = niceStep(v.x1 - v.x0, Math.max(3, (W - m.l - m.r) / 70)), syStep = niceStep(v.y1 - v.y0, Math.max(3, (H - m.t - m.b) / 46));
    for (let x = Math.ceil(v.x0 / sxStep) * sxStep; x <= v.x1; x += sxStep) out.push(`<line x1="${this.sx(x)}" x2="${this.sx(x)}" y1="${m.t}" y2="${H - m.b}" stroke="#fff" stroke-opacity=".05"/>`);
    for (let y = Math.ceil(v.y0 / syStep) * syStep; y <= v.y1; y += syStep) out.push(`<line y1="${this.sy(y)}" y2="${this.sy(y)}" x1="${m.l}" x2="${W - m.r}" stroke="#fff" stroke-opacity=".05"/>`);
    // structure dividers (dash-dot)
    if (!o.quiz) for (const [c, top] of [[0.8, 723], [2.06, 1147], [4.3, 1147]])
      out.push(`<line x1="${this.sx(c)}" x2="${this.sx(c)}" y1="${this.sy(top)}" y2="${this.sy(0)}" stroke="#cfd8e3" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="7 3 1.5 3"/>`);
    // stable system
    if (o.stable) for (const s of STABLE) {
      out.push(`<path d="${this.path(s.pts)}" fill="none" stroke="#9aa6b2" stroke-width="1.6" stroke-dasharray="6 5"/>`);
      if (s.lab) { const [c, T] = s.pts[s.pts.length - 1]; out.push(`<text x="${this.sx(c) - 4}" y="${this.sy(T) - 5}" class="tl dim" text-anchor="end">${s.lab}</text>`); }
    }
    // lines
    const selL = this.sel && this.sel.kind === 'line' ? this.sel.id : null;
    for (const L of LINES) {
      const sel = L.id === selL;
      out.push(`<path d="${this.path(L.pts)}" fill="none" stroke="${sel ? '#ffb347' : '#e8eef5'}" stroke-width="${sel ? 4 : L.id === 'FE3C' ? 2.4 : 1.8}" stroke-linejoin="round"${L.dash ? ' stroke-dasharray="7 5"' : L.dot ? ' stroke-dasharray="2 4"' : ''}/>`);
    }
    // 1200 °C limit for heat treatment
    if (o.band) out.push(`<line x1="${this.sx(0)}" x2="${this.sx(2.06)}" y1="${this.sy(1200)}" y2="${this.sy(1200)}" stroke="#ff5f5f" stroke-width="1.5" stroke-dasharray="5 4"/><text x="${this.sx(2.06) - 4}" y="${this.sy(1200) - 5}" class="tl warn" text-anchor="end">1200 °C: grain growth above</text>`);
    // labels
    if (o.labels !== 'none') for (const lb of (o.labels === 'struct' ? LABELS_STRUCT : LABELS_PHASE)) {
      const lines = lb.t.split('\n'), fs = 12.5, wpx = Math.max(...lines.map(s => s.length)) * fs * 0.64, hpx = lines.length * fs * 1.15;
      if (lb.w / (v.x1 - v.x0) * (W - m.l - m.r) < wpx * 0.95 || lb.h / (v.y1 - v.y0) * (H - m.t - m.b) < hpx * 1.1) continue;
      const x = this.sx(lb.at[0]), y = this.sy(lb.at[1]) - (lines.length - 1) * fs * 0.55;
      out.push(`<text x="${x}" y="${y}" class="rl" text-anchor="middle"${lb.col ? ` fill="${lb.col}"` : ''}>${lines.map((s, i) => `<tspan x="${x}" dy="${i ? fs * 1.15 : 0}">${s}</tspan>`).join('')}</text>`);
    }
    // temperature annotations on invariant lines
    if (!o.quiz) {
      const ann = [[[0.2, 1493], '1493 °C'], [[3.0, 1147], '1147 °C'], [[3.0, 723], '723 °C'], [[0.02, 911], '911 °C'], [[0.02, 1392], '1392 °C'], [[0.04, 769], '769 °C']];
      for (const [[c, T], t] of ann) { const x = this.sx(c), y = this.sy(T); if (T === 1493 && this.sx(0.51) - this.sx(0.16) < 80) continue; if (x > m.l + 20 && x < W - m.r - 40) out.push(`<text x="${x + 4}" y="${y - 5}" class="tl dim">${t}</text>`); }
    }
    // tap marker + tie line
    if (this.sel && (this.sel.kind === 'pos' || this.sel.kind === 'line') && !o.quiz) {
      const { c, T } = this.sel, x = this.sx(c), y = this.sy(T);
      const ph = this.sel.kind === 'pos' && phasesAt(c, T, this.sel.region);
      if (ph && ph.tie) {
        const [l, r] = ph.tie;
        out.push(`<line x1="${this.sx(l)}" x2="${this.sx(r)}" y1="${y}" y2="${y}" stroke="#fff" stroke-width="2.2" stroke-dasharray="1 0"/>`);
        for (const [xx, k] of [[l, ph.list[0].p], [r, ph.list[1].p]]) out.push(`<circle cx="${this.sx(xx)}" cy="${y}" r="4.5" fill="${PHASE[k].col}" stroke="#fff" stroke-width="1.5"/>`);
      }
      if (this.sel.kind === 'pos') out.push(`<line x1="${x}" x2="${x}" y1="${m.t}" y2="${H - m.b}" stroke="#fff" stroke-opacity=".28" stroke-dasharray="3 4"/><line x1="${m.l}" x2="${W - m.r}" y1="${y}" y2="${y}" stroke="#fff" stroke-opacity=".28" stroke-dasharray="3 4"/>
        <circle cx="${x}" cy="${y}" r="9" fill="none" stroke="#fff" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`);
    }
    // cooling path
    if (this.cool && this.cool.idle) {
      const x = this.sx(this.cool.c);
      out.push(`<line x1="${x}" x2="${x}" y1="${m.t}" y2="${H - m.b}" stroke="#ffb347" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M${x - 6},${m.t + 1}L${x + 6},${m.t + 1}L${x},${m.t + 9}Z" fill="#ffb347"/>`);
    } else if (this.cool) {
      const x = this.sx(this.cool.c), y = this.sy(this.cool.T);
      out.push(`<line x1="${x}" x2="${x}" y1="${this.sy(1620)}" y2="${this.sy(0)}" stroke="#ffb347" stroke-opacity=".6" stroke-width="1.5" stroke-dasharray="4 4"/>`);
      out.push(`<line x1="${x}" x2="${x}" y1="${this.sy(1620)}" y2="${y}" stroke="#ffb347" stroke-width="2.5"/>`);
      const g = glowAt(this.cool.T);
      out.push(`<circle cx="${x}" cy="${y}" r="11" fill="${g.col || '#555'}" fill-opacity=".45"/><circle cx="${x}" cy="${y}" r="6" fill="${g.col || '#888'}" stroke="#fff" stroke-width="2"/>`);
    }
    // quiz marks
    if (this.mark) {
      const { x, y, ok } = this.mark;
      out.push(`<circle cx="${x}" cy="${y}" r="12" fill="none" stroke="${ok ? '#4be38a' : '#ff5f6d'}" stroke-width="3"/>`);
    }
    if (this.reveal) out.push(this.reveal);
    // points
    if (o.points) {
      const selP = this.sel && this.sel.kind === 'point' ? this.sel.id : null;
      for (const k in POINTS) {
        const [c, T] = PT[k], x = this.sx(c), y = this.sy(T);
        if (x < m.l - 10 || x > W - m.r + 10 || y < m.t - 10 || y > H - m.b + 10) continue;
        const sel = k === selP;
        out.push(`<circle cx="${x}" cy="${y}" r="${sel ? 6.5 : 3.6}" fill="${sel ? '#ffb347' : '#e8eef5'}" stroke="#0b0e12" stroke-width="1.4"/>`);
        if (!o.quiz) { const [dx, dy] = PT_OFF[k] || [6, -6]; out.push(`<text x="${x + dx}" y="${y + dy}" class="pl${sel ? ' on' : ''}" text-anchor="middle">${k}</text>`); }
      }
    }
    out.push('</g>');
    // frame + axes
    out.push(`<rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}" fill="none" stroke="#3a4552"/>`);
    if (o.glow) for (let T = Math.max(480, Math.floor(v.y0 / 20) * 20); T < Math.min(1700, v.y1); T += 20) {
      const g = glowAt(T + 10); if (!g.col) continue;
      const y1 = Math.max(m.t, this.sy(T + 20)), y2 = Math.min(H - m.b, this.sy(T));
      if (y2 > y1) out.push(`<rect x="${m.l - 6}" y="${y1}" width="5" height="${y2 - y1 + 0.5}" fill="${g.col}"/>`);
    }
    for (let x = Math.ceil(v.x0 / sxStep) * sxStep; x <= v.x1 + 1e-9; x += sxStep) {
      if (x < -1e-9 || x > 7.001 || this.sx(x) > W - m.r - 50) continue;
      out.push(`<line x1="${this.sx(x)}" x2="${this.sx(x)}" y1="${H - m.b}" y2="${H - m.b + 4}" stroke="#6b7887"/><text x="${this.sx(x)}" y="${H - m.b + 15}" class="ax" text-anchor="middle">${fmt(x, sxStep)}</text>`);
    }
    for (let y = Math.ceil(v.y0 / syStep) * syStep; y <= v.y1; y += syStep)
      out.push(`<text x="${m.l - 9}" y="${this.sy(y) + 4}" class="ax" text-anchor="end">${fmt(y, syStep)}</text>`);
    out.push(`<text x="${m.l - 9}" y="${m.t - 8}" class="ax u" text-anchor="end">°C</text><text x="${W - m.r}" y="${H - m.b + 15}" class="ax u" text-anchor="end">wt% C</text>`);
    if (!o.quiz) {
      // steels / cast irons band
      const yb = H - m.b + 22, xa = Math.max(m.l, this.sx(0)), xe = Math.min(W - m.r, Math.max(m.l, this.sx(2.06))), xf = Math.min(W - m.r, this.sx(FE3C));
      if (xe > xa + 4) out.push(`<rect x="${xa}" y="${yb}" width="${xe - xa}" height="16" rx="4" fill="#2b3b4f"/>${xe - xa > 46 ? `<text x="${(xa + xe) / 2}" y="${yb + 12}" class="bd" text-anchor="middle">STEELS</text>` : ''}`);
      if (xf > xe + 4) out.push(`<rect x="${xe + 1}" y="${yb}" width="${xf - xe - 1}" height="16" rx="4" fill="#4a2e22"/>${xf - xe > 60 ? `<text x="${(xe + xf) / 2}" y="${yb + 12}" class="bd" text-anchor="middle">CAST IRONS</text>` : ''}`);
    }
    if (o.atomic) {
      const a0 = atomicPct(Math.max(0, v.x0)), a1 = atomicPct(Math.min(7, v.x1)), st = niceStep(a1 - a0, Math.max(3, (W - m.l - m.r) / 70));
      for (let a = Math.ceil(a0 / st) * st; a <= a1 + 1e-9; a += st) {
        // invert atomic % → wt %
        const w = 100 * (a * 12.011) / (a * 12.011 + (100 - a) * 55.845), x = this.sx(w);
        if (x < m.l || x > W - m.r - 44) continue;
        out.push(`<line x1="${x}" x2="${x}" y1="${m.t}" y2="${m.t - 4}" stroke="#6b7887"/><text x="${x}" y="${m.t - 7}" class="ax at" text-anchor="middle">${fmt(a, st)}</text>`);
      }
      out.push(`<text x="${W - m.r}" y="${m.t - 7}" class="ax at u" text-anchor="end">at% C</text>`);
    }
    this.svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    this.svg.innerHTML = out.join('');
  }
  uid() { if (!this._uid) this._uid = Math.random().toString(36).slice(2, 7); return this._uid; }

  bandSVG(kind) {
    const A3 = c => c < 0.8 ? yAt(CV.GS, c) : 723, Acm = c => c <= 0.8 ? yAt(CV.GS, c) : yAt(CV.SE, Math.min(2.06, c));
    const band = (lo, hi, from = 0, to = 2.06, n = 50) => {
      const top = [], bot = [];
      for (let i = 0; i <= n; i++) { const c = from + (to - from) * i / n; top.push([c, hi(c)]); bot.push([c, lo(c)]); }
      return top.concat(bot.reverse());
    };
    const col = { anneal: '#ffb547', normal: '#7ec8ff', quench: '#5ef0ff', temper: '#c39bff', carb: '#ffd84d', nitr: '#8bffb0' }[kind];
    let poly, lab, at;
    if (kind === 'anneal') { poly = band(c => A3(c) + 20, c => A3(c) + 50); lab = 'full annealing'; at = [1.2, 800]; }
    if (kind === 'normal') { poly = band(c => Math.min(1000, Acm(c) + 30), c => Math.min(1050, Acm(c) + 60)); lab = 'normalising'; at = [1.2, 1010]; }
    if (kind === 'quench') { poly = band(c => A3(c) + 25, c => A3(c) + 55); lab = 'hardening (quench) range'; at = [1.25, 795]; }
    if (kind === 'temper') { poly = band(() => 150, () => 650); lab = 'tempering 150–650 °C'; at = [1.0, 400]; }
    if (kind === 'carb') { poly = band(() => 880, () => 950, 0.05, 0.9); lab = 'carburising ≈900 °C: surface 0.1 → 0.8–0.9 wt% C'; at = [0.9, 980]; }
    if (kind === 'nitr') { poly = band(() => 480, () => 530, 0.2, 0.5); lab = 'nitriding ≈500 °C'; at = [0.9, 560]; }
    let s = `<path d="${this.path(poly, true)}" fill="${col}" fill-opacity=".35" stroke="${col}" stroke-width="1.5"/>`;
    s += `<text x="${this.sx(at[0])}" y="${this.sy(at[1])}" class="rl" fill="${col}" text-anchor="middle">${lab}</text>`;
    if (kind === 'carb') s += `<path d="M${this.sx(0.15)},${this.sy(915)} L${this.sx(0.82)},${this.sy(915)}" stroke="#fff" stroke-width="2" marker-end=""/><polygon points="${this.sx(0.85)},${this.sy(915)} ${this.sx(0.8)},${this.sy(915) - 5} ${this.sx(0.8)},${this.sy(915) + 5}" fill="#fff"/>`;
    return s;
  }
}
