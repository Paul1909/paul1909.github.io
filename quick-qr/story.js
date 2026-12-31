// The Story tab: history told with stones on a 21 x 21 Go board, and a code built step by step.
const Story = (() => {
  const N = 21, $ = s => document.querySelector(s), calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = $('#goban'), g = cv.getContext('2d');

  /* ---------- pictures: 1 black stone, 2 white stone ---------- */
  const board = fn => { const b = new Uint8Array(N * N); fn((x, y, w = 1, h = 1, v = 1) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (i >= 0 && j >= 0 && i < N && j < N) b[j * N + i] = v; }, b); return b; };
  const art = rows => board((r) => rows.forEach((s, y) => [...s].forEach((c, x) => { if (c === '#') r(x, y); if (c === 'o') r(x, y, 1, 1, 2); })));
  const eye = (r, x, y) => { r(x, y, 7, 7); r(x + 1, y + 1, 5, 5, 2); r(x + 2, y + 2, 3, 3); };
  const HIST = [
    { y: 'Early 1990s', h: 'Ten barcodes on one box', t: 'Japanese car-part factories stick up to ten barcodes on a single box. Scanning them all slows the line down.',
      b: board(r => { for (const y of [2, 12]) for (let i = 0; i < 5; i++) { const x = 1 + i * 4; r(x, y, 1, 7); r(x + 1, y, 1, 7, 2); r(x + 2, y, 1, 7); } }) },
    { y: '1992–94', h: 'A game of Go', t: 'Masahiro Hara, at the parts maker Denso, plays Go. Black and white stones on a grid could carry data in two directions instead of one.',
      b: art(['', '', '...#......o....#', '..#.#.....oo..#.o', '...#o......#oo##o', '....o.......##o', '', '.....................', '..o......#..........', '..oo....##o.....#', '...#....#o.o....#o', '..##.....o......#o', '................oo', '', '....................', '...o#......#....#', '..o.o#....#oo..#o', '..oo##.....o#.#.o', '...o........o.#o', '']) },
    { y: '1992–94', h: 'A tower from the train', t: 'Scanners keep losing the code among other print. Then Hara sees a skyscraper standing out from the city: the code needs a landmark.',
      b: board(r => { r(0, 20, 21, 1); r(0, 16, 3, 4); r(3, 14, 3, 6); r(6, 17, 2, 3); r(13, 15, 3, 5); r(16, 17, 2, 3); r(18, 14, 3, 6); r(8, 3, 5, 17); r(10, 0, 1, 3); for (let y = 5; y < 19; y += 2) { r(9, y, 1, 1, 2); r(11, y, 1, 1, 2); } r(4, 16, 1, 1, 2); r(4, 18, 1, 1, 2); r(19, 16, 1, 1, 2); r(19, 18, 1, 1, 2); r(14, 17, 1, 1, 2); }) },
    { y: '1992–94', h: 'The rarest pattern in print', t: "Cross an eye through its middle, at any angle: 1 black, 1 white, 3 black, 1 white, 1 black. The team found this rhythm to be the rarest in print, so a scanner hardly ever mistakes it for something else.",
      b: board(r => { r(3, 1, 14, 14); r(5, 3, 10, 10, 2); r(7, 5, 6, 6); }), over: true },
    { y: '1994', h: 'Quick Response', t: 'The QR code is out: about 7,000 digits, read over ten times faster than other codes. The one on this board says "1994".', qr: '1994' },
    { y: '1994', h: 'Free for everyone', t: 'Denso Wave keeps the patent but promises not to use it against anyone. That is why the whole world could adopt it.',
      b: board(r => { r(4, 10, 13, 10); r(9, 13, 3, 2, 2); r(10, 15, 1, 3, 2); r(12, 2, 5, 2); r(11, 3, 2, 7); r(11, 3, 2, 2); r(16, 3, 2, 5); }) },
    { y: '2000', h: 'A world standard', t: 'ISO approves it, so a code printed in one country reads in every other.',
      b: board(r => { r(1, 6, 5, 1); r(3, 6, 1, 9); r(1, 14, 5, 1); r(8, 6, 5, 1); r(8, 6, 1, 5); r(8, 10, 5, 1); r(12, 10, 1, 5); r(8, 14, 5, 1); r(15, 6, 5, 9); r(16, 7, 3, 7, 0); r(0, 3, 21, 1, 2); r(0, 17, 21, 1, 2); }) },
    { y: '2002', h: 'Into the pocket', t: 'Phones in Japan get a QR reader, and the public starts scanning. On iPhones the camera reads codes by itself from 2017.',
      b: board(r => { r(5, 0, 11, 21); r(6, 2, 9, 10, 2); eye(r, 7, 3); for (let y = 14; y < 20; y += 2) for (let x = 7; x < 15; x += 3) r(x, y, 1, 1, 2); r(9, 1, 3, 1, 2); }) },
    { y: '2020', h: 'Menus, tickets, passes', t: 'In the pandemic people avoid touching menus. QR codes land on restaurant tables, and in 2021 on EU COVID certificates.',
      b: board(r => { for (const x of [3, 5, 7]) r(x, 1, 1, 6); r(3, 7, 5, 2); r(5, 9, 1, 11); r(14, 1, 2, 11); r(16, 2, 1, 10); r(17, 4, 1, 7); r(14, 12, 2, 8); }) },
    { y: '2027', h: 'Next, the checkout', t: 'Shops worldwide aim to read QR-style codes at the till by the end of 2027, beside the old barcode.',
      b: board(r => { r(0, 3, 4, 1); r(3, 4, 1, 2); r(4, 6, 16, 1); r(4, 7, 15, 6, 2); r(4, 7, 1, 4); r(5, 10, 1, 4); r(19, 7, 1, 2); r(18, 9, 1, 2); r(17, 11, 1, 2); r(6, 13, 12, 1); r(7, 14, 1, 2); r(7, 15, 11, 1); r(7, 17, 3, 3); r(15, 17, 3, 3); r(8, 18, 1, 1, 2); r(16, 18, 1, 1, 2); r(8, 7, 1, 6); r(11, 7, 1, 6); r(14, 7, 1, 6); r(4, 11, 1, 2, 0); r(18, 11, 1, 2, 0); }) },
  ];

  /* ---------- how it's made ---------- */
  const EXAMPLE = 'https://paul1909.github.io/';
  let q, mine = false;
  const HOW = [
    { h: 'Letters become bits', t: () => `${mine ? 'Your' : 'This'} text is ${q.bytes.length} bytes. Each byte is a number from 0 to 255, written as eight squares: black is 1, white is 0.`, d: 'bytes' },
    { h: 'Spare parts', t: () => `Maths adds <i class="r">${q.words.length - q.dataCount} repair bytes</i> to the <i class="d">${q.dataCount} data bytes</i>. Up to about ${{ L: 7, M: 15, Q: 25, H: 30 }[q.ecc]}% of the code can be dirty or torn and it still reads.`, d: 'words' },
    { h: 'Three eyes', t: () => 'The scanner looks for 1 black, 1 white, 3 black, 1 white, 1 black in a row. It works from any angle. Three corners, not four, tell it which way is up.', d: 'eyes' },
    { h: 'Rulers', t: () => q.version > 1 ? 'Two dotted lines count the rows and columns. The small square corrects for a tilted or curved surface.' : 'Two dotted lines count the rows and columns.', d: 'rulers' },
    { h: 'Pour in the bits', t: () => 'From the bottom right, two columns at a time, up and down. <i class="d">Data</i> first, then <i class="r">repair</i>.', d: 'pour' },
    { h: 'Shake it up', t: () => `Big blobs confuse scanners, so a mask flips some squares. Of eight masks, the one with the cleanest mix wins: here it is number ${q.mask}.`, d: 'mask' },
    { h: 'Note the recipe', t: () => 'A strip by the eyes says which mask and repair level were used. It is written twice, in case one gets damaged.', d: 'format' },
    { h: 'Leave it room', t: () => `Done: ${q.n} × ${q.n} squares. The empty margin, four squares wide, keeps it apart from what is around it.`, d: 'done' },
  ];

  /* ---------- drawing ---------- */
  let W = 0, H = 0, raf = 0, mode = 'hist', at = { hist: 0, how: 0 }, from = new Uint8Array(N * N), to = from, t0 = 0, shown = false;
  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const ease = t => 1 - (1 - t) ** 3;

  function stone(x, y, r, v) {
    if (r < .3) return;
    g.beginPath(); g.arc(x + r * .07, y + r * .16, r, 0, 7); g.fillStyle = 'rgba(40,20,0,.32)'; g.fill();
    const s = g.createRadialGradient(x - r * .35, y - r * .4, r * .08, x, y, r);
    v === 1 ? (s.addColorStop(0, '#6d747c'), s.addColorStop(.45, '#26292d'), s.addColorStop(1, '#0c0d0f')) : (s.addColorStop(0, '#fff'), s.addColorStop(.6, '#f7f7f4'), s.addColorStop(1, '#cfd0cc'));
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = s; g.fill();
  }
  function drawBoard(now) {
    const c = Math.min(W, H) / (N + .4), x0 = (W - c * (N - 1)) / 2, y0 = (H - c * (N - 1)) / 2, el = now - t0;
    g.strokeStyle = css('--rule'); g.lineWidth = 1; g.beginPath();
    const L = Math.ceil(x0 / c), T = Math.ceil(y0 / c);
    for (let i = -L; i < N + L; i++) { const x = Math.round(x0 + i * c) + .5; g.moveTo(x, 0); g.lineTo(x, H); }
    for (let i = -T; i < N + T; i++) { const y = Math.round(y0 + i * c) + .5; g.moveTo(0, y); g.lineTo(W, y); }
    g.stroke();
    let busy = false;
    for (let i = 0; i < N * N; i++) {
      const x = i % N, y = Math.floor(i / N), a = from[i], b = to[i]; if (!a && !b) continue;
      const k = calm() ? 1 : Math.max(0, Math.min(1, (el - (x + y) * 14) / 260)); if (k < 1) busy = true;
      const px = x0 + x * c, py = y0 + y * c;
      if (a === b) stone(px, py, c * .475, b);
      else if (k < .5) a && stone(px, py, c * .475 * (1 - ease(k * 2)), a);
      else b && stone(px, py, c * .475 * ease(k * 2 - 1), b);
    }
    if (HIST[at.hist].over && scanEye(x0, y0, c, calm() ? 1e6 : el - 900)) busy = true;
    return busy;
  }
  // a line reads across the eye and lays its stones out below with the counts, then turns to show that every angle gives the same
  function scanEye(x0, y0, c, el) {
    if (el < 0) return true;
    const p = Math.min(1, el / 2600), turn = Math.max(0, Math.min(1, (el - 3000) / 4200)), X = x => x0 + x * c, Y = y => y0 + y * c, head = 2.5 + p * 14, ink = document.documentElement.dataset.theme === 'dark' ? '#fff' : '#17191c';
    let at = 3;
    for (const [n, v] of [[1, 1], [1, 2], [3, 1], [1, 2], [1, 1]]) {
      for (let i = 0; i < n * 2; i++) if (head >= at + i + .4) stone(X(at + i), Y(16.6), c * .475, v);
      if (head >= at + n * 2 - .55) {
        g.strokeStyle = g.fillStyle = ink; g.lineWidth = Math.max(1.5, c * .12); g.beginPath(); g.moveTo(X(at - .35), Y(17.5)); g.lineTo(X(at + n * 2 - .65), Y(17.5)); g.stroke();
        g.font = `700 ${c * 1.75}px Zen, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, X(at + n - .5), Y(18.75));
      }
      at += n * 2;
    }
    const a = (turn < .5 ? 2 * turn * turn : 1 - 2 * (1 - turn) ** 2) * Math.PI, half = 7 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) + .7;
    g.save(); g.translate(X(9.5), Y(7.5)); g.rotate(a); g.lineCap = 'round';
    for (const [col, w] of [['#fff', .5], ['#e0341b', .26]]) { g.strokeStyle = col; g.lineWidth = c * w; g.beginPath(); g.moveTo(-half * c, 0); g.lineTo((p < 1 ? head - 9.5 : half) * c, 0); g.stroke(); }
    g.restore();
    return el < 7300;
  }

  const INK = '#17191c', DATA = '#1d5fbf', FIX = '#c8432a', DIM = '#c4c8cd', EMPTY = '#eceef0';
  function card(w, h) { const k = Math.min((W - 24) / w, (H - 24) / h), x = (W - w * k) / 2, y = (H - h * k) / 2; g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x + 1, y + 4, w * k, h * k); g.fillStyle = '#fff'; g.fillRect(x, y, w * k, h * k); return { x, y, k }; }
  const cell = (c, x, y, col, s = 1) => { g.fillStyle = col; const e = (1 - s) / 2; const a = Math.round(c.x + (x + e) * c.k), b = Math.round(c.y + (y + e) * c.k); g.fillRect(a, b, Math.round(c.x + (x + 1 - e) * c.k) - a, Math.round(c.y + (y + 1 - e) * c.k) - b); };
  function drawHow(now) {
    const s = HOW[at.how].d, el = calm() ? 1e6 : now - t0, n = q.n, K = QR.K;
    if (s === 'bytes') {
      const rows = Math.min(8, q.bytes.length), c = card(15.5, rows + 1), chars = []; for (const ch of q.text) for (let i = new TextEncoder().encode(ch).length; i--;) chars.push(ch);
      g.textBaseline = 'middle';
      for (let r = 0; r < rows; r++) {
        const y = r + .5, k = Math.min(1, Math.max(0, (el - r * 130) / 260)); if (!k) continue; g.globalAlpha = k;
        g.fillStyle = INK; g.textAlign = 'center'; g.font = `700 ${c.k * .72}px Zen, sans-serif`; g.fillText(chars[r] === ' ' ? '␣' : chars[r], c.x + 1.3 * c.k, c.y + (y + .5) * c.k);
        g.textAlign = 'right'; g.fillStyle = '#555b63'; g.font = `500 ${c.k * .58}px Zen, sans-serif`; g.fillText(q.bytes[r], c.x + 4.7 * c.k, c.y + (y + .5) * c.k);
        for (let b = 0; b < 8; b++) { cell(c, 6 + b * 1.08, y, INK, .86); if (!((q.bytes[r] >> (7 - b)) & 1)) cell(c, 6 + b * 1.08, y, '#fff', .74); }
      }
      g.globalAlpha = 1; return el < rows * 130 + 300;
    }
    if (s === 'words') {
      const t = q.words.length, cols = Math.ceil(Math.sqrt(t * 1.15)), rows = Math.ceil(t / cols), c = card(cols + 1, rows + 1);
      for (let i = 0; i < t; i++) { if (el < i * 1400 / t) break; const x = i % cols + .5, y = Math.floor(i / cols) + .5; cell(c, x, y, i < q.dataCount ? DATA : FIX, .86); if (c.k > 21) { g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 ${c.k * .4}px Zen, sans-serif`; g.fillText(q.words[i], c.x + (x + .5) * c.k, c.y + (y + .54) * c.k); } }
      return el < 1500;
    }
    const M = 4, c = card(n + 2 * M, n + 2 * M), order = {}; if (s === 'pour') q.path.forEach((i, o) => { order[i] = o; });
    const step = HOW.findIndex(x => x.d === s), flip = Math.min(1, Math.max(0, (el - 900) / 900));
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const i = y * n + x, k = q.kind[i], dark = q.mods[i]; let col = null;
      if (k === K.FINDER) col = dark ? INK : null;
      else if (k === K.GAP) col = null;
      else if (k === K.TIMING || k === K.ALIGN) col = step < 3 ? EMPTY : dark ? (step === 3 ? DATA : INK) : null;
      else if (k === K.FORMAT || k === K.VERSION) col = step < 6 ? EMPTY : step === 6 ? (dark ? FIX : '#f7ddd6') : dark ? INK : null;
      else if (step < 4) col = EMPTY;
      else if (s === 'pour') { const o = order[i], lim = el / 3200 * q.path.length, isD = o < q.dataCount * 8; col = o > lim ? EMPTY : q.plain[i] ? (isD ? DATA : FIX) : (isD ? '#dbe7f7' : '#f7ddd6'); }
      else if (s === 'mask') { const f = q.flips(i), done = (x + y) / (2 * n) < flip; col = done ? (dark ? INK : null) : (q.plain[i] ? (f ? DATA : INK) : (f ? '#b9d0f0' : null)); }
      else if (s === 'format') col = dark ? DIM : null;
      else col = dark ? INK : null;
      if (s === 'eyes' && k === K.FINDER && el < 900) { const p = Math.min(1, el / 900) * 3.6, cx = x < 7 ? 3 : n - 4, cy = y < 7 ? 3 : n - 4; if (Math.max(Math.abs(x - cx), Math.abs(y - cy)) > p) col = EMPTY; }
      if (col) cell(c, x + M, y + M, col);
    }
    if (s === 'eyes') { const y = 3; g.strokeStyle = FIX; g.lineWidth = Math.max(2, c.k * .35); g.beginPath(); g.moveTo(c.x + (M - 1.5) * c.k, c.y + (M + y + .5) * c.k); g.lineTo(c.x + (M + 8.5) * c.k, c.y + (M + y + .5) * c.k); g.stroke(); }
    if (s === 'done') { g.strokeStyle = FIX; g.setLineDash([c.k * .8, c.k * .6]); g.lineWidth = Math.max(1.5, c.k * .16); g.strokeRect(c.x + (M - .15) * c.k, c.y + (M - .15) * c.k, (n + .3) * c.k, (n + .3) * c.k); g.setLineDash([]); }
    return el < ({ pour: 3300, mask: 1900, eyes: 950 }[s] || 0);
  }
  function draw(now = performance.now()) {
    cancelAnimationFrame(raf); if (!shown || !W) return;
    const r = devicePixelRatio || 1; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
    if (mode === 'hist' ? drawBoard(now) : drawHow(now)) raf = requestAnimationFrame(draw);
  }
  new ResizeObserver(() => { const b = cv.getBoundingClientRect(), r = devicePixelRatio || 1; W = b.width; H = b.height; cv.width = W * r; cv.height = H * r; draw(); }).observe(cv);

  /* ---------- text and steps ---------- */
  const list = () => mode === 'hist' ? HIST : HOW;
  function show(i, instant) {
    const l = list(); i = Math.max(0, Math.min(l.length - 1, i)); at[mode] = i; const s = l[i];
    if (mode === 'hist') { from = to; to = s.b ||= (() => { const c = QR.encode(s.qr, { ecc: 'H' }); return Uint8Array.from(c.mods, m => m ? 1 : 2); })(); }
    t0 = instant ? -1e6 : performance.now();
    $('#when').textContent = mode === 'hist' ? s.y : `Step ${i + 1} of ${l.length}`; $('#head').textContent = s.h; mode === 'hist' ? $('#txt').textContent = s.t : $('#txt').innerHTML = s.t();
    cv.setAttribute('aria-label', s.h); $('#credits').hidden = mode !== 'hist';
    document.querySelectorAll('#dots button').forEach((b, k) => k === i ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
    $('#prev').disabled = i === 0; $('#next').disabled = i === l.length - 1; draw();
  }
  function setMode(m) {
    mode = m; cv.parentElement.classList.toggle('wood', m === 'hist'); document.querySelectorAll('#which button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === m));
    $('#dots').innerHTML = list().map((s, i) => `<button data-i="${i}" aria-label="${s.h}"><span>${s.h}</span></button>`).join(''); show(at[m]);
  }
  $('#which').onclick = e => { const v = e.target.dataset.v; if (v && v !== mode) setMode(v); };
  $('#dots').onclick = e => { const b = e.target.closest('[data-i]'); if (b) show(+b.dataset.i); };
  $('#prev').onclick = () => show(at[mode] - 1); $('#next').onclick = () => show(at[mode] + 1);
  cv.onclick = () => { if (mode === 'hist' && HIST[at.hist].over) { from = to; t0 = performance.now() - 700; draw(); } }; // tap to replay
  let sx = null, sy; const st = $('#story');
  st.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  st.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) show(at[mode] + (dx < 0 ? 1 : -1)); });
  addEventListener('keydown', e => { if (shown && !document.querySelector('dialog[open]') && /^Arrow(Left|Right)$/.test(e.key)) show(at[mode] + (e.key === 'ArrowRight' ? 1 : -1)); });

  return {
    open(current) { shown = true; mine = !!current && current.mode === 'byte' && current.version <= 6; q = mine ? current : QR.encode(EXAMPLE, { ecc: 'M' }); setMode(mode); },
    close() { shown = false; cancelAnimationFrame(raf); }, redraw: () => draw(),
  };
})();
