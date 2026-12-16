// A scribe's sheet: dials, numbers and a chart drawn with a reed pen on papyrus, in the colours an Egyptian scribe had:
// lamp black, red ochre, Egyptian blue, malachite green, yellow ochre. All drawn on canvas, so the same code paints
// the app and the shared picture.
const TAU = Math.PI * 2, A0 = Math.PI * 5 / 6, SWEEP = Math.PI * 4 / 3;   // dial runs from 8 o'clock to 4 o'clock
export const HAND = '"Mansalva", "Segoe Print", "Bradley Hand", cursive', SIGNS = '"Scribe Signs", "Noto Sans Egyptian Hieroglyphs", "Segoe UI Historic", serif';
export const FONTS = [['400 20px "Mansalva"', 'Nile 0123'], ['400 20px "Scribe Signs"', '\u{13362}']];
export const INK = '#2a190d', RED = '#8e2614', BLUE = '#2b5a6c', GREEN = '#4c6d45', OCHRE = '#c08a2b', REED = '#c79f58', SHEET = '#dcc28c';

// `signs`: how the scribe wrote the idea. Boat = travel downstream, ship under sail = travel upstream, legs out and back = ping.
// `marks`: scale values that are a single Egyptian numeral: 1 stroke, 10 hobble, 100 coil of rope, 1000 lotus.
export const SPEED = { stops: [0, 1, 5, 10, 25, 50, 100, 250, 500, 1000], few: [0, 5, 25, 100, 500, 1000], unit: 'Mbps', marks: [1, 10, 100, 1000] };
export const PING = { stops: [0, 10, 20, 50, 100, 200, 500], few: [0, 10, 20, 50, 100, 200, 500], unit: 'ms', red: 100 };
export const SIGN = { down: '\u{1329B}', up: '\u{1329D}', ping: '\u{130BB}\u{130BD}', eye: '\u{13080}' };

// Dial position 0..1 for a value; the pointer stops just past the last mark.
export function fraction(scale, v) {
  const s = scale.stops, n = s.length - 1;
  if (!(v > 0)) return 0;
  for (let i = 0; i < n; i++) if (v <= s[i + 1]) return (i + (v - s[i]) / (s[i + 1] - s[i])) / n;
  return 1.03;
}
// Egyptian numerals: lotus 1000, coil 100, hobble 10, stroke 1, largest first. Account books wrote nothing-left as the sign nefer.
export function numeral(v) {
  const n = Math.min(9999, Math.round(v)); if (n === 0) return '\u{13124}';
  return [[1000, 0x131BC], [100, 0x13362], [10, 0x13386], [1, 0x133FA]].map(([p, u]) => { const d = Math.floor(n / p) % 10; return d ? String.fromCodePoint(u + d - 1) : ''; }).join('');
}

/* ---------- the pen ---------- */
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const hash = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const wave = (s, t) => { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return (hash(s * 31 + i) * (1 - u) + hash(s * 31 + i + 1) * u) * 2 - 1; };   // smooth noise, -1..1
const at = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
export const arc = (cx, cy, r, a, b) => { const n = Math.max(3, Math.ceil(Math.abs(b - a) * Math.max(4, r / 5))); return Array.from({ length: n + 1 }, (_, i) => at(cx, cy, r, a + (b - a) * i / n)); };
const line = (x0, y0, x1, y1) => { const n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 6)); return Array.from({ length: n + 1 }, (_, i) => [x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]); };
// Outline of one pen stroke along `pts`: the hand shakes a little, the line swells and thins, the ends are blunt.
export function stroke(pts, w, s = 1, shake = 1) {
  const L = [], R = []; let d = 0; const j = Math.min(1.3, .35 + w * .16) * shake;
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], m = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / m, ny = (b[0] - a[0]) / m;
    if (i) d += Math.hypot(p[0] - a[0], p[1] - a[1]);
    const o = wave(s, d / 26) * j, h = w / 2 * (1 + .3 * wave(s + 5, d / 15) + .12 * wave(s + 9, d / 4)) * (i === 0 || i === pts.length - 1 ? .75 : 1);
    L.push([p[0] + nx * (o + h), p[1] + ny * (o + h)]); R.push([p[0] + nx * (o - h), p[1] + ny * (o - h)]);
  });
  return L.concat(R.reverse());
}
export function pen(c, pts, w, col = INK, s = 1, shake = 1) {
  const q = stroke(pts, w, s, shake); c.fillStyle = col; c.beginPath(); q.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fill();
}
export function ovalPts(x, y, w, h, r) {                 // rounded box, starting and ending a little past the same corner, as a hand would
  return [...line(x + r, y, x + w - r, y), ...arc(x + w - r, y + r, r, -Math.PI / 2, 0), ...line(x + w, y + r, x + w, y + h - r), ...arc(x + w - r, y + h - r, r, 0, Math.PI / 2),
    ...line(x + w - r, y + h, x + r, y + h), ...arc(x + r, y + h - r, r, Math.PI / 2, Math.PI), ...line(x, y + h - r, x, y + r), ...arc(x + r, y + r, r, Math.PI, Math.PI * 1.5 + .1)];
}
function wash(c, pts, col, alpha) { c.save(); c.globalAlpha = alpha; c.fillStyle = col; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.fill(); c.restore(); }
export function write(c, text, x, y, size, col = INK, align = 'center', max) { c.font = `400 ${size}px ${HAND}`; c.textAlign = align; c.textBaseline = 'alphabetic'; c.fillStyle = col; c.fillText(text, x, y + size * .33, max); }
export function sign(c, text, x, y, size, col = INK) {   // hieroglyphs; a fine outline gives the thin type the weight of a pen
  c.font = `400 ${size}px ${SIGNS}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillStyle = c.strokeStyle = col; c.lineWidth = Math.max(.8, size * (col === RED ? .06 : .024)); c.lineJoin = 'round'; c.fillText(text, x, y + size * .33); c.strokeText(text, x, y + size * .33);
}

/* ---------- papyrus ---------- */
// Ragged outline of a sheet, `m` in from the edge of the picture.
export function tornEdge(W, H, m, s = 3, rough = 1) {
  const p = [], step = 5, o = (k, t) => m + (wave(s + k, t / 46) * 4 + wave(s + k + 3, t / 9) * 1.8 + (hash(s * 7 + k + Math.floor(t / 5)) > .93 ? 4 : 0)) * rough;
  for (let x = m; x < W - m; x += step) p.push([x, o(1, x)]); for (let y = m; y < H - m; y += step) p.push([W - o(2, y), y]);
  for (let x = W - m; x > m; x -= step) p.push([x, H - o(4, x)]); for (let y = H - m; y > m; y -= step) p.push([o(8, y), y]);
  return p;
}
export function drawPapyrus(c, W, H, { m = 7, bare = false } = {}) {
  seed = 99; const edge = tornEdge(W, H, m), path = () => { c.beginPath(); edge.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); };
  if (!bare) {
    c.fillStyle = '#24170c'; c.fillRect(0, 0, W, H);
    c.lineWidth = .8; for (let i = 0; i < (W + H) / 5; i++) {   // loose fibres along the torn edge
      const p = edge[Math.floor(rnd() * edge.length)], h = Math.abs(p[0] - W / 2) / W > Math.abs(p[1] - H / 2) / H, d = 3 + rnd() * 7; c.strokeStyle = `rgba(205,172,112,${.3 + rnd() * .5})`; c.beginPath(); c.moveTo(...p);
      h ? c.lineTo(p[0] + Math.sign(p[0] - W / 2) * d, p[1] + rnd() * 4 - 2) : c.lineTo(p[0] + rnd() * 4 - 2, p[1] + Math.sign(p[1] - H / 2) * d); c.stroke();
    }
  }
  c.save(); if (!bare) { c.save(); c.shadowColor = 'rgba(0,0,0,.7)'; c.shadowBlur = 9; c.fillStyle = SHEET; path(); c.fill(); c.restore(); path(); c.clip(); }
  c.fillStyle = SHEET; c.fillRect(0, 0, W, H);
  const tone = a => rnd() > .5 ? `rgba(250,232,188,${a})` : `rgba(138,96,44,${a})`;
  for (let x = 0; x < W;) { const w = 16 + rnd() * 26; c.fillStyle = tone(.04 + rnd() * .1); c.fillRect(x, 0, w, H); c.fillStyle = 'rgba(110,74,32,.13)'; c.fillRect(x, 0, .8, H); x += w; }   // strips of pith, laid upright behind
  for (let y = 0; y < H;) { const h = 14 + rnd() * 22; c.fillStyle = tone(.05 + rnd() * .13); c.fillRect(0, y, W, h); c.fillStyle = 'rgba(110,74,32,.2)'; c.fillRect(0, y, W, .8); y += h; }       // and across in front
  for (let i = 0; i < W * H / 70; i++) {                 // fibres
    const across = rnd() > .22, l = 14 + rnd() * 120, x = rnd() * W - 20, y = rnd() * H - 10; c.fillStyle = rnd() > .45 ? `rgba(120,80,34,${.05 + rnd() * .17})` : `rgba(255,240,202,${.06 + rnd() * .2})`;
    across ? c.fillRect(x, y, l, .5 + rnd() * .7) : c.fillRect(x, y, .5 + rnd() * .6, l);
  }
  for (let i = 0; i < Math.max(6, W * H / 60000); i++) {  // stains
    const x = rnd() * W, y = rnd() * H, r = 40 + rnd() * 120, g = c.createRadialGradient(x, y, r * .1, x, y, r), a = .05 + rnd() * .12; g.addColorStop(0, `rgba(126,80,30,${a})`); g.addColorStop(.8, `rgba(126,80,30,${a * .8})`); g.addColorStop(1, 'rgba(126,80,30,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  if (!bare) {
    for (const [w, a] of [[46, .07], [26, .09], [12, .14], [4, .3]]) { c.strokeStyle = `rgba(92,54,18,${a})`; c.lineWidth = w; path(); c.stroke(); }   // darker, brittle edge
    for (let i = 0; i < 5; i++) { const left = rnd() > .5, y = H * (.1 + rnd() * .8), l = 14 + rnd() * 26, x = left ? m : W - m, s = left ? 1 : -1; pen(c, line(x - s * 6, y, x + s * l, y + rnd() * 5), 1.6, '#2c1c0f', i + 40, 2); }   // cracks
  }
  c.restore();
}
// The ink has flaked along the fibres: scratch fine gaps into a finished drawing.
export function wear(c, W, H) {
  seed = 41; c.save(); c.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < W * H / 42; i++) { c.fillStyle = `rgba(0,0,0,${.15 + rnd() * .4})`; const l = 4 + rnd() * 30; rnd() > .2 ? c.fillRect(rnd() * W, rnd() * H, l, .35 + rnd() * .7) : c.fillRect(rnd() * W, rnd() * H, .35 + rnd() * .5, l * .6); }
  c.restore();
}
export function drawWater(c, x0, x1, y, h) {             // the Nile: three zigzag lines
  const step = h * .34; for (let k = 0; k < 3; k++) { const p = []; for (let x = x0, i = 0; x <= x1; x += step, i++) p.push([x, y + k * h * .42 + (i % 2 ? 0 : step * .62)]); if (p.length > 2) pen(c, p, Math.max(1.1, h * .075), BLUE, k + 60, .5); }
}

/* ---------- dials ---------- */
const faceR = R => R * .885, BAND = .13;                 // how far the painted border runs past the scale
export const TALL = 2.1;                                 // height of a dial with its cartouche, in radii
export const frameOf = (cx, cy, R) => ({ x: cx - R * .76, y: cy + R * .655, w: R * 1.44, h: R * .4 });   // the cartouche
export function drawDial(c, cx, cy, R, { scale, label, main = false, sign: pic }) {
  const F = faceR(R), a = A0 - BAND, b = A0 + SWEEP + BAND, u = Math.max(1, R * .012), s0 = Math.round(cx);
  wash(c, arc(cx, cy, R * .99, a, b), '#fff3d2', .34);
  // border of coloured blocks, as around tomb paintings
  const cols = [BLUE, RED, GREEN, OCHRE], n = main ? 44 : 28;
  for (let i = 0; i < n; i++) {
    const p = a + (b - a) * (i + .13) / n, q = a + (b - a) * (i + .87) / n, o = .006 * wave(s0, i * 3.3);
    wash(c, [...arc(cx, cy, R * (.987 + o), p, q), ...arc(cx, cy, R * (.913 - o), q, p)], cols[i % 4], .74 + .18 * hash(i + s0));
    if (i) pen(c, line(...at(cx, cy, R * .905, a + (b - a) * i / n), ...at(cx, cy, R * .995, a + (b - a) * i / n)), u * .7, INK, i + s0);
  }
  pen(c, arc(cx, cy, R, a - .02, b + .01), u * 1.7, INK, s0 + 1); pen(c, arc(cx, cy, R * .9, a, b + .02), u * 1.3, INK, s0 + 2);
  for (const e of [a, b]) pen(c, line(...at(cx, cy, R * .89, e), ...at(cx, cy, R * 1.01, e)), u * 1.5, INK, s0 + e);
  // scale
  const k = scale.stops.length - 1, sub = 5;
  if (scale.red != null) { const p = A0 + SWEEP * fraction(scale, scale.red), q = A0 + SWEEP; wash(c, [...arc(cx, cy, F * .985, p, q), ...arc(cx, cy, F * .9, q, p)], RED, .8); }
  for (let i = 0; i <= k * sub; i++) { const g = A0 + SWEEP * i / (k * sub), big = i % sub === 0; pen(c, line(...at(cx, cy, F * .985, g), ...at(cx, cy, F * (big ? .85 : .92), g)), F * (big ? .03 : .014) * (main ? 1 : 1.15), INK, i + s0 + 100); }
  scale.stops.forEach((s, i) => {
    if (!main && !scale.few.includes(s)) return; const g = A0 + SWEEP * i / k, r = F * ((main ? .74 : .69) - (main ? .022 : .036) * (String(s).length - 1) * Math.abs(Math.cos(g))), [x, y] = at(cx, cy, r, g); write(c, s, x, y, F * (main ? .135 : .185));
    if (main && scale.marks.includes(s)) { const [v, w] = at(cx, cy, F * (s === 1000 ? .5 : .53), g - (s === 1000 ? .12 : 0)); sign(c, numeral(s), v, w, F * .14, RED); }
  });
  // what it measures
  sign(c, pic, cx, cy - F * (main ? .42 : .385), F * (main ? .3 : .27), INK);
  write(c, label, cx, cy - F * (main ? .19 : .195), F * (main ? .13 : .17), RED);
  write(c, scale.unit, cx, cy + F * (main ? .23 : .27), F * (main ? .11 : .16));
  // cartouche for the number: the loop of rope that held a royal name, tied at one end
  const f = frameOf(cx, cy, R), r = f.h * .46; wash(c, ovalPts(f.x, f.y, f.w, f.h, r), '#fff3d2', .5);
  pen(c, ovalPts(f.x, f.y, f.w, f.h, r), u * 2.3, INK, s0 + 7); pen(c, ovalPts(f.x + u * 3.2, f.y + u * 3.2, f.w - u * 6.4, f.h - u * 6.4, r * .88), u * .9, RED, s0 + 8);
  pen(c, line(f.x + f.w + u * 4, f.y + f.h * .06, f.x + f.w + u * 4, f.y + f.h * .96), u * 2.8, INK, s0 + 9);
}
const inFace = (c, cx, cy, R) => { c.beginPath(); c.rect(cx - R, cy - R, R * 2, R * 1.64); c.clip(); c.beginPath(); c.arc(cx, cy, faceR(R), 0, TAU); c.clip(); };
export const clipFace = inFace;
// The moving part: a reed pen pointing at the scale, and the reading in Egyptian numerals (in red, null = nothing yet).
export function drawPointer(c, cx, cy, R, frac, value) {
  const F = faceR(R); c.save(); inFace(c, cx, cy, R);
  if (value != null) sign(c, numeral(value), cx, cy + F * .515, F * .21, RED);
  c.save(); c.translate(cx, cy); c.rotate(A0 + SWEEP * frac);
  const h = F * .03, body = [[-F * .15, -h], [F * .6, -h], [F * .7, -h * .55], [F * .84, 0], [F * .7, h * .55], [F * .6, h], [-F * .15, h]], o = Math.max(.9, F * .014);
  wash(c, body, REED, 1); wash(c, [[F * .63, -h * .85], [F * .7, -h * .55], [F * .85, 0], [F * .7, h * .55], [F * .63, h * .85]], INK, 1);
  pen(c, line(-F * .15, -h, F * .62, -h), o, INK, 3, .5); pen(c, line(-F * .15, h, F * .62, h), o, INK, 4, .5); pen(c, line(-F * .15, -h * 1.2, -F * .15, h * 1.2), o, INK, 5, .3);
  for (const x of [-.11, .22, .44]) pen(c, line(F * x, -h, F * x, h), o * .8, INK, 6, .3);
  c.restore(); wash(c, arc(cx, cy, F * .085, 0, TAU), RED, 1); pen(c, arc(cx, cy, F * .085, 0, TAU + .2), o * 1.3, INK, 8, .6); c.restore();   // the sun disc
}

/* ---------- handwritten numbers ---------- */
export const wanted = v => v == null ? '' : (Math.min(99999, Math.round(v * 10)) / 10).toFixed(1);
// `cells` is what stands in the cartouche now. A changed digit is written anew, left to right; resolves one stroke at a time.
export function rewrite(cells, v, dt, instant) {
  const goal = wanted(v); let busy = false;
  if (cells.length !== goal.length) { cells.length = 0; for (const ch of goal) cells.push({ ch, p: 0 }); }
  cells.forEach((k, i) => { if (instant) { k.ch = goal[i]; k.p = 1; return; } if (k.p >= 1 && k.ch !== goal[i]) { k.ch = goal[i]; k.p = 0; } if (k.p < 1) k.p = Math.min(1, k.p + dt / .22); if (k.p < 1 || k.ch !== goal[i]) busy = true; });
  return busy;
}
export const written = v => [...wanted(v)].map(ch => ({ ch, p: 1 }));
export function drawNumber(c, cx, cy, R, cells) {
  const f = frameOf(cx, cy, R), h = f.h * .86, w = h * .6, dot = h * .3, all = cells.reduce((n, k) => n + (k.ch === '.' ? dot : w), 0); let x = f.x + f.w / 2 - all / 2;
  cells.forEach((k, i) => {
    const cw = k.ch === '.' ? dot : w; c.save(); if (k.p < 1) { c.beginPath(); c.rect(x - w * .1, f.y, cw * 1.2 * k.p, f.h); c.clip(); }
    c.translate(x + cw / 2, f.y + f.h / 2 + h * .025 * wave(17, i * 2.3)); c.rotate(.045 * wave(23, i * 1.7)); write(c, k.ch, 0, 0, h, INK); c.restore(); x += cw;
  });
}

/* ---------- chart ---------- */
export function drawGrid(c, x, y, w, h) {                // squared in red, the way draughtsmen laid out a picture
  const top = y + 3, gh = h - 6, n = Math.round(w / (gh / 5)); for (let i = 1; i < n; i++) pen(c, line(x + w * i / n, top, x + w * i / n, top + gh), .7, 'rgba(142,38,20,.42)', i + 200, .7);
  for (let i = 1; i < 5; i++) pen(c, line(x, top + gh * i / 5, x + w, top + gh * i / 5), .7, 'rgba(142,38,20,.42)', i + 300, .9);
  pen(c, line(x - 5, y, x + w + 4, y + 1), 2, INK, 311); pen(c, line(x - 3, y + h, x + w + 6, y + h - 1), 2, INK, 312); pen(c, line(x, y - 3, x, y + h + 3), 2, INK, 313); pen(c, line(x + w, y - 4, x + w, y + h + 2), 2, INK, 314); pen(c, line(x + w / 2, y, x + w / 2, y + h), 1.4, INK, 315);
}
export function drawStrip(c, x, y, w, h, trace) {        // the speed at each moment, download then upload
  const top = y + 3, gh = h - 6, peak = Math.max(.75, ...trace.down.map(p => p[1]), ...trace.up.map(p => p[1])) * 1.6, e10 = 10 ** Math.floor(Math.log10(peak)), max = [1, 2, 3, 4, 5, 6, 8, 10].find(m => m * e10 >= peak) * e10;   // round number, with room above the line for the names
  const fs = Math.max(13, Math.min(17, h * .2)); write(c, 'Download', x + 8, top + fs * .62, fs, INK, 'left'); write(c, 'Upload', x + w / 2 + 8, top + fs * .62, fs, BLUE, 'left');
  if (trace.down.length) write(c, `${max >= 1 ? Math.round(max) : max.toFixed(1)} Mbps`, x + w - 7, top + fs * .62, fs, RED, 'right');   // what the top line stands for
  const plot = (pts, off, col, s) => {
    if (!pts.length) return null; const q = pts.map(([t, v]) => [x + w * off + 2 + (w / 2 - 4) * Math.min(1, t / 10.5), top + gh - gh * Math.min(1, v / max)]), fine = [q[0]];
    for (let i = 1; i < q.length; i++) fine.push(...line(...q[i - 1], ...q[i]).slice(1)); if (fine.length > 1) pen(c, fine, Math.max(2, h * .032), col, s, .5); return q.at(-1);
  };
  const a = plot(trace.down, 0, INK, 400), b = plot(trace.up, .5, BLUE, 401), tip = trace.pen && (trace.up.length ? b : a);
  if (tip) { const [u, v] = tip, l = Math.min(34, v - y + 5), d = l * .75; wash(c, [[u, v], [u + d * .3, v - l * .22], [u + d + 3, v - l], [u + d - 2, v - l - 2], [u + d * .16, v - l * .34]], REED, 1); pen(c, line(u, v, u + d * .28, v - l * .3), 2.6, INK, 9, .3); pen(c, line(u + d * .3, v - l * .22, u + d + 3, v - l), 1, INK, 10, .3); pen(c, line(u + d * .16, v - l * .34, u + d - 2, v - l - 2), 1, INK, 11, .3); }
}
