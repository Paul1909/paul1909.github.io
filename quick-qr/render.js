// Turns a QR matrix + style into shapes, then into SVG, canvas or a vector PDF.
const Draw = (() => {
  const FONT = 'Arial, Helvetica, "Liberation Sans", sans-serif', C = 0.5523;
  const f = v => +v.toFixed(3);

  // rounded rectangle, radii [tl, tr, br, bl]
  function rr(o, x, y, w, h, r = 0) {
    const [a, b, c, d] = Array.isArray(r) ? r : [r, r, r, r], X = x + w, Y = y + h;
    o.push(['M', x + a, y], ['L', X - b, y]); if (b) o.push(['C', X - b + b * C, y, X, y + b - b * C, X, y + b]);
    o.push(['L', X, Y - c]); if (c) o.push(['C', X, Y - c + c * C, X - c + c * C, Y, X - c, Y]);
    o.push(['L', x + d, Y]); if (d) o.push(['C', x + d - d * C, Y, x, Y - d + d * C, x, Y - d]);
    o.push(['L', x, y + a]); if (a) o.push(['C', x, y + a - a * C, x + a - a * C, y, x + a, y]);
    o.push(['Z']);
  }
  const eyeRadii = (shape, s, i) => {
    if (shape === 'square') return 0;
    if (shape === 'round') return s * .27;
    if (shape === 'circle') return s / 2;
    const r = [s / 2, s / 2, s / 2, s / 2]; r[[2, 3, 1][i]] = s * .06; return r; // drop: the sharp corner points at the centre of the code
  };

  let mctx;
  const measure = (t, px) => { mctx ??= document.createElement('canvas').getContext('2d'); mctx.font = `bold ${px * 10}px ${FONT}`; return mctx.measureText(t).width / 10; };

  function build(q, s) {
    const n = q.n, m = +s.margin, W = n + 2 * m, items = [], R = s.round / 100;
    let H = W, label = null;
    const text = (s.label || '').trim();
    if (text && s.labelStyle !== 'none') {
      let px = W * s.labelSize / 100; const wide = measure(text, px), room = W * (s.labelStyle === 'pill' ? .8 : .9); if (wide > room) px *= room / wide;
      const tw = measure(text, px), bh = px * (s.labelStyle === 'below' ? 1.3 : 1.75), gap = m < 2 || s.labelStyle !== 'below' ? Math.max(1, 2 - m / 2) : 0, y = W + (s.labelStyle === 'below' ? gap - Math.min(m, 2) / 2 : s.labelStyle === 'box' ? 0 : gap - Math.min(m, 2) / 2);
      H = s.labelStyle === 'box' ? y + bh : y + bh + Math.max(1, Math.min(m, 2));
      label = { text, px, x: W / 2, y: y + bh / 2, tw, bh, top: y };
    }
    const cr = Math.min(W, H) * s.corner / 100 * .2;
    if (!s.clear) { const o = []; rr(o, 0, 0, W, H, cr); items.push({ id: 'bg', d: o, fill: s.back }); }

    // logo box
    let logo = null, hole = () => false;
    if (s.logo) {
      const w = n * s.logoW / 100, h = n * s.logoH / 100, p = 1; logo = { x: (W - w) / 2, y: (W - h) / 2, w, h, src: s.logo };
      if (s.logoPad === 'square') { const a = w / 2 + p, b = h / 2 + p; hole = (x, y) => Math.abs(x + .5 - n / 2) < a && Math.abs(y + .5 - n / 2) < b; }
      if (s.logoPad === 'circle') { const a = Math.hypot(w, h) / 2 * .86 + p; hole = (x, y) => Math.hypot(x + .5 - n / 2, y + .5 - n / 2) < a; }
    }
    const isEye = (x, y) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
    const on = (x, y) => x >= 0 && y >= 0 && x < n && y < n && q.mods[y * n + x] === 1 && !isEye(x, y) && !hole(x, y);

    const d = [];
    if (s.shape === 'barv' || s.shape === 'barh') {
      const v = s.shape === 'barv', t = .84, g = (1 - t) / 2, r = t / 2 * R;
      for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) {
        if (!(v ? on(a, b) : on(b, a))) continue;
        let e = b; while (v ? on(a, e + 1) : on(e + 1, a)) e++;
        v ? rr(d, m + a + g, m + b + g / 2, t, e - b + 1 - g, r) : rr(d, m + b + g / 2, m + a + g, e - b + 1 - g, t, r);
        b = e;
      }
    } else for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const X = m + x, Y = m + y, k = on(x, y);
      if (s.shape === 'dots' && k) rr(d, X, Y, 1, 1, R / 2);
      if (s.shape === 'diamond' && k) { const e = .06 + R * .1; d.push(['M', X + .5, Y - e], ['L', X + 1 + e, Y + .5], ['L', X + .5, Y + 1 + e], ['L', X - e, Y + .5], ['Z']); }
      if (s.shape === 'merge') {
        const N = on(x, y - 1), S = on(x, y + 1), L = on(x - 1, y), E = on(x + 1, y), r = R / 2;
        if (k) rr(d, X, Y, 1, 1, [N || L ? 0 : r, N || E ? 0 : r, S || E ? 0 : r, S || L ? 0 : r]);
        else if (r && !isEye(x, y) && x >= 0) { // soften inner corners
          const z = (cx, cy, sx, sy) => d.push(['M', cx, cy], ['L', cx + sx * r, cy], ['C', cx + sx * r * (1 - C), cy, cx, cy + sy * r * (1 - C), cx, cy + sy * r], ['Z']);
          if (N && L && on(x - 1, y - 1)) z(X, Y, 1, 1); if (N && E && on(x + 1, y - 1)) z(X + 1, Y, -1, 1);
          if (S && L && on(x - 1, y + 1)) z(X, Y + 1, 1, -1); if (S && E && on(x + 1, y + 1)) z(X + 1, Y + 1, -1, -1);
        }
      }
    }
    const grad = s.grad === 'none' ? null : { type: s.grad, a: s.code, b: s.code2, x: m, y: m, n };
    items.push({ id: 'dots', d, fill: grad || s.code });
    const outer = [], inner = [];
    [[0, 0], [n - 7, 0], [0, n - 7]].forEach(([x, y], i) => {
      rr(outer, m + x, m + y, 7, 7, eyeRadii(s.eyeOut, 7, i));
      rr(outer, m + x + 1, m + y + 1, 5, 5, s.eyeOut === 'round' ? 7 * .27 - 1 + .25 : eyeRadii(s.eyeOut, 5, i));
      rr(inner, m + x + 2, m + y + 2, 3, 3, eyeRadii(s.eyeIn, 3, i));
    });
    items.push({ id: 'eyes', d: outer, fill: grad && s.eye === s.code ? grad : s.eye, rule: 'evenodd' });
    items.push({ id: 'pupils', d: inner, fill: grad && s.pupil === s.code ? grad : s.pupil });
    if (label) {
      const o = [];
      if (s.labelStyle === 'pill') { const w = Math.min(W * .94, label.tw + label.px * 1.6); rr(o, (W - w) / 2, label.top, w, label.bh, label.bh / 2); }
      if (s.labelStyle === 'box') rr(o, 0, label.top, W, label.bh, [0, 0, cr, cr]);
      if (o.length) items.push({ id: 'label', d: o, fill: s.labelBack });
      label.fill = s.labelCol;
    }
    return { W, H, items, logo, label, style: s };
  }

  const toD = d => d.map(c => c[0] + c.slice(1).map(f).join(' ')).join('');
  const esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  function svg(g, px, id = 'g') {
    const gr = g.items.find(i => i.fill.type)?.fill;
    const stops = gr && `<stop offset="0" stop-color="${gr.a}"/><stop offset="1" stop-color="${gr.b}"/>`;
    const defs = !gr ? '' : '<defs>' + (gr.type === 'linear'
      ? `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${gr.x}" y1="${gr.y}" x2="${gr.x + gr.n}" y2="${gr.y + gr.n}">${stops}</linearGradient>`
      : `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${gr.x + gr.n / 2}" cy="${gr.y + gr.n / 2}" r="${f(gr.n * .68)}">${stops}</radialGradient>`) + '</defs>';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(g.W)} ${f(g.H)}"${px ? ` width="${px}" height="${Math.round(px * g.H / g.W)}"` : ''}>${defs}` +
      g.items.map(i => `<path fill="${i.fill.type ? `url(#${id})` : i.fill}"${i.rule ? ` fill-rule="${i.rule}"` : ''} d="${toD(i.d)}"/>`).join('') +
      (g.logo ? `<image href="${g.logo.src}" x="${f(g.logo.x)}" y="${f(g.logo.y)}" width="${f(g.logo.w)}" height="${f(g.logo.h)}" preserveAspectRatio="none"/>` : '') +
      (g.label ? `<text x="${f(g.label.x)}" y="${f(g.label.y + g.label.px * .36)}" text-anchor="middle" font-family="${esc(FONT)}" font-weight="bold" font-size="${f(g.label.px)}" fill="${g.label.fill}">${esc(g.label.text)}</text>` : '') + '</svg>';
  }

  function paint(g, px, logoImg, under) {
    const c = document.createElement('canvas'), k = px / g.W; c.width = px; c.height = Math.round(px * g.H / g.W);
    const x = c.getContext('2d', { willReadFrequently: true }); x.scale(k, k);
    if (under) { x.fillStyle = under; x.fillRect(0, 0, g.W, g.H); }
    for (const i of g.items) {
      let q = i.fill;
      if (q.type) { const G = q.type === 'linear' ? x.createLinearGradient(q.x, q.y, q.x + q.n, q.y + q.n) : x.createRadialGradient(q.x + q.n / 2, q.y + q.n / 2, 0, q.x + q.n / 2, q.y + q.n / 2, q.n * .68); G.addColorStop(0, q.a); G.addColorStop(1, q.b); q = G; }
      x.fillStyle = q; x.fill(new Path2D(toD(i.d)), i.rule || 'nonzero');
    }
    if (g.logo && logoImg) { x.imageSmoothingQuality = 'high'; x.drawImage(logoImg, g.logo.x, g.logo.y, g.logo.w, g.logo.h); }
    if (g.label) { x.fillStyle = g.label.fill; x.font = `bold ${g.label.px}px ${FONT}`; x.textAlign = 'center'; x.fillText(g.label.text, g.label.x, g.label.y + g.label.px * .36); }
    return c;
  }

  // PDF, 100 mm wide. Shapes stay vector; logo and label text go in as sharp pictures.
  function pdf(g, logoImg) {
    const k = 283.465 / g.W, PW = f(g.W * k), PH = f(g.H * k), objs = [], imgs = [];
    const rgb = h => [1, 3, 5].map(i => f(parseInt(h.slice(i, i + 2), 16) / 255)).join(' ');
    const add = o => objs.push(o);
    const path = d => d.map(c => c.slice(1).map(f).join(' ') + ' ' + ({ M: 'm', L: 'l', C: 'c', Z: 'h' })[c[0]]).join('\n');
    const pic = (box, back, fn) => {
      const c = document.createElement('canvas'), r = Math.min(40, 1600 / Math.max(box.w, box.h)); c.width = Math.ceil(box.w * r); c.height = Math.ceil(box.h * r);
      const x = c.getContext('2d'); x.fillStyle = back; x.fillRect(0, 0, c.width, c.height); x.scale(r, r); x.translate(-box.x, -box.y); fn(x);
      imgs.push({ box, w: c.width, h: c.height, data: atob(c.toDataURL('image/jpeg', .95).split(',')[1]) });
    };
    const back = g.style.clear ? '#ffffff' : g.style.back;
    if (g.logo && logoImg) pic(g.logo, back, x => x.drawImage(logoImg, g.logo.x, g.logo.y, g.logo.w, g.logo.h));
    if (g.label) { const l = g.label, st = g.style.labelStyle, h = l.px * 1.2; pic({ x: l.x - l.tw / 2 - .1, y: l.y - h / 2, w: l.tw + .2, h }, st === 'below' ? back : g.style.labelBack, x => { x.fillStyle = l.fill; x.font = `bold ${l.px}px ${FONT}`; x.textAlign = 'center'; x.fillText(l.text, l.x, l.y + l.px * .36); }); }
    const gr = g.items.find(i => i.fill.type)?.fill;
    let s = `q ${f(k)} 0 0 ${f(-k)} 0 ${PH} cm\n`;
    for (const i of g.items) s += (i.fill.type ? '/Pattern cs /G scn\n' : rgb(i.fill) + ' rg\n') + path(i.d) + (i.rule ? '\nf*\n' : '\nf\n');
    imgs.forEach((m, i) => { s += `q ${f(m.box.w)} 0 0 ${f(-m.box.h)} ${f(m.box.x)} ${f(m.box.y + m.box.h)} cm /I${i} Do Q\n`; });
    s += 'Q';
    add('<< /Type /Catalog /Pages 2 0 R >>'); add('<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    const first = 5, gi = first + imgs.length;
    add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Contents 4 0 R /Resources << /XObject << ${imgs.map((_, i) => `/I${i} ${first + i} 0 R`).join(' ')} >> ${gr ? `/Pattern << /G ${gi} 0 R >>` : ''} >> >>`);
    add(`<< /Length ${s.length} >>\nstream\n${s}\nendstream`);
    imgs.forEach(m => add(`<< /Type /XObject /Subtype /Image /Width ${m.w} /Height ${m.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${m.data.length} >>\nstream\n${m.data}\nendstream`));
    if (gr) { const c = gr.x + gr.n / 2; add(`<< /Type /Pattern /PatternType 2 /Matrix [${f(k)} 0 0 ${f(-k)} 0 ${PH}] /Shading << /ColorSpace /DeviceRGB /Extend [true true] /ShadingType ${gr.type === 'linear' ? 2 : 3} /Coords [${gr.type === 'linear' ? [gr.x, gr.y, gr.x + gr.n, gr.y + gr.n].join(' ') : [c, c, 0, c, c, f(gr.n * .68)].join(' ')}] /Function << /FunctionType 2 /Domain [0 1] /N 1 /C0 [${rgb(gr.a)}] /C1 [${rgb(gr.b)}] >> >> >>`); }
    let out = '%PDF-1.4\n%\xe2\xe3\xcf\xd3\n'; const at = [];
    objs.forEach((o, i) => { at.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
    const xr = out.length; out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + at.map(a => String(a).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`;
    return new Blob([Uint8Array.from(out, c => c.charCodeAt(0) & 255)], { type: 'application/pdf' });
  }
  return { build, svg, paint, pdf };
})();
