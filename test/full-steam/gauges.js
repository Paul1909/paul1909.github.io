// Everything brass: dials, needles, drum counters, pipes, gears, the paper strip. All drawn on canvas,
// so the same code paints the app and the picture that gets shared.
const TAU = Math.PI * 2, A0 = Math.PI * 5 / 6, SWEEP = Math.PI * 4 / 3;   // dial runs from 8 o'clock to 4 o'clock
const SERIF = '"Besley", "Clarendon", Georgia, serif', SCRIPT = '"Pinyon Script", "Snell Roundhand", cursive';

export const SPEED = { stops: [0, 1, 5, 10, 25, 50, 100, 250, 500, 1000], few: [0, 5, 25, 100, 500], unit: 'Mbps', long: 'megabits per second', red: null };
export const PING = { stops: [0, 10, 20, 50, 100, 200, 500], few: [0, 10, 20, 50, 100, 200, 500], unit: 'ms', long: 'milliseconds', red: 100 };

// Dial position 0..1 for a value; the needle stops on a pin just past the last mark.
export function fraction(scale, v) {
  const s = scale.stops, n = s.length - 1;
  if (!(v > 0)) return 0;
  for (let i = 0; i < n; i++) if (v <= s[i + 1]) return (i + (v - s[i]) / (s[i + 1] - s[i])) / n;
  return 1.035;
}

let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const at = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const disc = (c, x, y, r) => { c.beginPath(); c.arc(x, y, r, 0, TAU); };

function brassRing(c, cx, cy, R, dark = 0) {
  // polished metal seen from the front: the light catches it in a few places around the ring
  const g = c.createConicGradient(-2.2, cx, cy);
  const stops = [['#fff0b8', 0], ['#d9ad55', .07], ['#8a5f22', .2], ['#c99a45', .3], ['#f3d58a', .38], ['#a87832', .47], ['#6d4617', .6], ['#b98838', .7], ['#eac878', .8], ['#93692a', .88], ['#fff0b8', 1]];
  for (const [col, p] of stops) g.addColorStop(p, col);
  c.fillStyle = g; disc(c, cx, cy, R); c.fill();
  if (dark) { c.fillStyle = `rgba(30,16,4,${dark})`; disc(c, cx, cy, R); c.fill(); }
}

function screw(c, x, y, r, a) {
  const g = c.createRadialGradient(x - r * .4, y - r * .4, r * .1, x, y, r);
  g.addColorStop(0, '#ffeab0'); g.addColorStop(.6, '#b5853a'); g.addColorStop(1, '#4f3210');
  c.fillStyle = 'rgba(20,10,2,.6)'; disc(c, x, y + r * .15, r * 1.2); c.fill();
  c.fillStyle = g; disc(c, x, y, r); c.fill();
  c.strokeStyle = '#3a230a'; c.lineWidth = r * .32; c.beginPath();
  c.moveTo(x - Math.cos(a) * r * .75, y - Math.sin(a) * r * .75); c.lineTo(x + Math.cos(a) * r * .75, y + Math.sin(a) * r * .75); c.stroke();
}

// The parts of a gauge that never move.
export function drawDial(c, cx, cy, R, { scale, label, main = false }) {
  seed = 7 + Math.round(R) + label.length * 31;
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle';
  c.save(); c.shadowColor = 'rgba(0,0,0,.65)'; c.shadowBlur = R * .16; c.shadowOffsetY = R * .07;
  c.fillStyle = '#3a240c'; disc(c, cx, cy, R); c.fill(); c.restore();
  brassRing(c, cx, cy, R, .18);
  if (main) {                                           // knurled rim
    c.strokeStyle = 'rgba(40,22,6,.55)'; c.lineWidth = R * .008;
    for (let i = 0; i < 150; i++) { const a = i / 150 * TAU, [x, y] = at(cx, cy, R * .999, a), [u, v] = at(cx, cy, R * .972, a); c.beginPath(); c.moveTo(x, y); c.lineTo(u, v); c.stroke(); }
  }
  c.strokeStyle = 'rgba(30,16,4,.8)'; c.lineWidth = R * .012; disc(c, cx, cy, R * .965); c.stroke();
  brassRing(c, cx, cy, R * .955);
  if (main) for (let i = 0; i < 8; i++) { const [x, y] = at(cx, cy, R * .905, (i + .5) / 8 * TAU); screw(c, x, y, R * .026, rnd() * TAU); }
  const F = R * (main ? .855 : .84);
  c.fillStyle = '#2b1806'; disc(c, cx, cy, F * 1.022); c.fill();
  // enamel
  const e = c.createRadialGradient(cx, cy - F * .2, F * .1, cx, cy, F);
  e.addColorStop(0, '#f8efd6'); e.addColorStop(.65, '#eddfb9'); e.addColorStop(.92, '#d3bd88'); e.addColorStop(1, '#9d8250');
  c.fillStyle = e; disc(c, cx, cy, F); c.fill();
  c.save(); disc(c, cx, cy, F); c.clip();
  for (let i = 0; i < 70; i++) {                        // foxing
    const [x, y] = at(cx, cy, F * Math.sqrt(rnd()), rnd() * TAU), r = F * (.004 + rnd() * .012);
    c.fillStyle = `rgba(120,78,30,${.06 + rnd() * .16})`; disc(c, x, y, r); c.fill();
  }
  for (let i = 0; i < 3; i++) {
    const [x, y] = at(cx, cy, F * (.7 + rnd() * .3), rnd() * TAU), r = F * (.2 + rnd() * .25), s = c.createRadialGradient(x, y, 0, x, y, r);
    s.addColorStop(0, 'rgba(130,84,32,.16)'); s.addColorStop(1, 'rgba(130,84,32,0)'); c.fillStyle = s; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  c.restore();
  // scale
  const ink = '#1d1a17', n = scale.stops.length - 1, rT = F * .93;
  c.strokeStyle = ink; c.lineCap = 'butt';
  if (scale.red != null) {
    c.strokeStyle = '#a3241a'; c.lineWidth = F * .055; c.beginPath(); c.arc(cx, cy, F * .905, A0 + SWEEP * fraction(scale, scale.red), A0 + SWEEP); c.stroke(); c.strokeStyle = ink;
  }
  c.lineWidth = F * .009; c.beginPath(); c.arc(cx, cy, rT, A0, A0 + SWEEP); c.stroke();
  const sub = main ? 10 : 5;
  for (let i = 0; i <= n * sub; i++) {
    const a = A0 + SWEEP * i / (n * sub), big = i % sub === 0, mid = main && i % 5 === 0;
    const len = big ? .12 : mid ? .075 : .045;
    c.lineWidth = F * (big ? .022 : .009) * (main ? 1 : 1.25);
    const [x, y] = at(cx, cy, rT, a), [u, v] = at(cx, cy, rT - F * len, a); c.beginPath(); c.moveTo(x, y); c.lineTo(u, v); c.stroke();
  }
  c.fillStyle = ink; c.font = `700 ${F * (main ? .112 : .15)}px ${SERIF}`;
  const shown = main ? scale.stops : scale.few;
  scale.stops.forEach((s, i) => {
    if (!shown.includes(s) && !(i === n)) return;
    const a = A0 + SWEEP * i / n, wide = String(s).length, [x, y] = at(cx, cy, F * (main ? .7 : .655) - (wide > 3 ? F * .035 : 0), a);
    c.fillText(s, x, y + F * .008);
  });
  // lettering
  if (main) { c.font = `400 ${F * .15}px ${SCRIPT}`; c.fillText('Paolo’s Arcade', cx, cy - F * .4); }
  c.font = `900 ${F * (main ? .092 : .118)}px ${SERIF}`;
  spaced(c, label.toUpperCase(), cx, cy - F * (main ? .23 : .29), F * (main ? .012 : .008));
  c.font = `500 ${F * (main ? .062 : .1)}px ${SERIF}`;
  c.fillText(main ? scale.long : scale.unit, cx, cy + F * (main ? .8 : .815));
  // counter window
  const w = windowBox(cx, cy, F);
  c.fillStyle = '#7a5520'; round(c, w.x - F * .035, w.y - F * .035, w.w + F * .07, w.h + F * .07, F * .04); c.fill();
  const b = c.createLinearGradient(0, w.y - F * .035, 0, w.y + w.h + F * .035);
  b.addColorStop(0, '#5a3a12'); b.addColorStop(.5, '#d7ad5c'); b.addColorStop(1, '#fff0bb');
  c.strokeStyle = b; c.lineWidth = F * .02; c.stroke();
  c.fillStyle = '#0c0a08'; c.fillRect(w.x, w.y, w.w, w.h);
  // pins at both ends of the scale
  for (const f of [-.035, 1.06]) { const [x, y] = at(cx, cy, F * .8, A0 + SWEEP * f); screw(c, x, y, F * .02, 0); }
  c.restore();
}
function spaced(c, t, x, y, gap) {
  if ('letterSpacing' in c) { c.letterSpacing = gap * 2 + 'px'; c.fillText(t, x + gap, y); c.letterSpacing = '0px'; } else c.fillText(t, x, y);
}
function round(c, x, y, w, h, r) { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); }
const faceR = (R, main) => R * (main ? .855 : .84);
function windowBox(cx, cy, F) { const w = F * .94, h = F * .235; return { x: cx - w / 2, y: cy + F * .45, w, h }; }

// Mechanical counter: four black drums and a white one for the tenths. null = nothing measured: dashes.
function drums(c, cx, cy, F, value) {
  const b = windowBox(cx, cy, F), n = 5, dw = b.w / n;
  c.save(); c.beginPath(); c.rect(b.x, b.y, b.w, b.h); c.clip();
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 ${b.h * .86}px ${SERIF}`;
  const t = value == null ? 0 : Math.min(99999, value * 10);
  for (let i = 0; i < n; i++) {
    const p = n - 1 - i, tenth = p === 0, x = b.x + i * dw;
    c.fillStyle = tenth ? '#efe4c8' : '#17130f'; c.fillRect(x + dw * .03, b.y, dw * .94, b.h);
    c.fillStyle = tenth ? '#a3241a' : '#f4e9cd';
    const mx = x + dw / 2, my = b.y + b.h * .53;
    if (value == null) { c.fillRect(mx - dw * .17, my - b.h * .05, dw * .34, b.h * .07); continue; }
    const step = 10 ** p, q = t / step, d = Math.floor(q + 1e-9) % 10, rest = q + 1e-9 - Math.floor(q + 1e-9);
    const roll = tenth ? (rest < 1e-6 ? 0 : rest) : Math.max(0, (rest - (1 - 1 / step)) * step);   // a drum only turns while the one to its right goes 9 → 0
    c.fillText(d, mx, my - roll * b.h); if (roll > .001) c.fillText((d + 1) % 10, mx, my + (1 - roll) * b.h);
  }
  const g = c.createLinearGradient(0, b.y, 0, b.y + b.h);
  g.addColorStop(0, 'rgba(0,0,0,.75)'); g.addColorStop(.3, 'rgba(0,0,0,.05)'); g.addColorStop(.5, 'rgba(255,255,255,.08)'); g.addColorStop(.75, 'rgba(0,0,0,.08)'); g.addColorStop(1, 'rgba(0,0,0,.7)');
  c.fillStyle = g; c.fillRect(b.x, b.y, b.w, b.h); c.restore();
}

// The moving parts of a gauge: counter, needle, glass.
export function drawLive(c, cx, cy, R, { main = false }, frac, value) {
  const F = faceR(R, main), a = A0 + SWEEP * frac;
  drums(c, cx, cy, F, value);
  const needle = () => {
    c.beginPath(); c.moveTo(F * .82, 0); c.lineTo(F * .5, F * .017); c.lineTo(0, F * .036); c.lineTo(-F * .16, F * .022);
    c.arc(-F * .23, 0, F * .062, .4, TAU - .4); c.lineTo(-F * .16, -F * .022); c.lineTo(0, -F * .036); c.lineTo(F * .5, -F * .017); c.closePath();
  };
  c.save(); c.translate(cx + F * .012, cy + F * .035); c.rotate(a); c.fillStyle = 'rgba(40,22,4,.28)'; needle(); c.fill(); c.restore();
  c.save(); c.translate(cx, cy); c.rotate(a);
  const g = c.createLinearGradient(0, -F * .036, 0, F * .036);       // blued steel
  g.addColorStop(0, '#5b7fb0'); g.addColorStop(.48, '#20375c'); g.addColorStop(.52, '#101d35'); g.addColorStop(1, '#1b2d4c');
  c.fillStyle = g; needle(); c.fill(); c.restore();
  c.fillStyle = 'rgba(30,16,4,.35)'; disc(c, cx, cy + F * .02, F * .092); c.fill();
  brassRing(c, cx, cy, F * .085); brassRing(c, cx, cy, F * .055, .12); screw(c, cx, cy, F * .032, a + .6);
  // glass
  c.save(); disc(c, cx, cy, F); c.clip();
  const s = c.createLinearGradient(cx - F, cy - F, cx + F * .2, cy + F * .3);
  s.addColorStop(0, 'rgba(255,255,255,.34)'); s.addColorStop(.42, 'rgba(255,255,255,.05)'); s.addColorStop(.43, 'rgba(255,255,255,0)');
  c.fillStyle = s; c.beginPath(); c.arc(cx, cy, F * .98, Math.PI * .92, Math.PI * 1.72); c.quadraticCurveTo(cx - F * .1, cy - F * .42, cx - F * .95, cy + F * .25); c.fill();
  c.strokeStyle = 'rgba(40,22,4,.4)'; c.lineWidth = F * .03; disc(c, cx, cy, F * .995); c.stroke();
  c.restore();
}

// A tube between two points, shaded as a cylinder, with a flange at each end listed in `flanges`.
export function drawPipe(c, x0, y0, x1, y1, w, flanges = []) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy);
  c.save(); c.translate(x0, y0); c.rotate(Math.atan2(dy, dx));
  const upright = Math.abs(dy) > Math.abs(dx);          // light comes from the top left
  const tube = (h) => { const g = c.createLinearGradient(0, -h, 0, h); const s = ['#3a1a0b', '#8d4522', '#f0ab7c', '#c06a3c', '#7a3a1c', '#2c1308']; (upright ? s.reverse() : s).forEach((k, i) => g.addColorStop(i / 5, k)); return g; };
  c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = w * .6; c.shadowOffsetY = w * .25;
  c.fillStyle = tube(w / 2); c.fillRect(0, -w / 2, L, w);
  for (const f of flanges) { const p = f * L; c.fillStyle = tube(w * .74); round(c, p - w * .22, -w * .74, w * .44, w * 1.48, w * .08); c.fill(); }
  c.restore();
}

export function makeGear(R, teeth, dpr) {
  const cv = document.createElement('canvas'), S = Math.ceil(R * 2.1 * dpr); cv.width = cv.height = S;
  const c = cv.getContext('2d'); c.scale(dpr, dpr); c.translate(S / dpr / 2, S / dpr / 2);
  c.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a = i / teeth * TAU, s = TAU / teeth;
    for (const [r, o] of [[.86, 0], [1, .14], [1, .4], [.86, .54]]) c.lineTo(R * r * Math.cos(a + s * o), R * r * Math.sin(a + s * o));
  }
  c.closePath();
  for (let i = 0; i < 5; i++) {                         // openings between the spokes
    const a = i / 5 * TAU + .16, b = (i + 1) / 5 * TAU - .16;
    c.moveTo(R * .68 * Math.cos(a), R * .68 * Math.sin(a)); c.arc(0, 0, R * .68, a, b); c.arc(0, 0, R * .28, b - .12, a + .12, true); c.closePath();
  }
  const g = c.createLinearGradient(-R, -R, R, R); g.addColorStop(0, '#a98138'); g.addColorStop(.5, '#6d4b1b'); g.addColorStop(1, '#3f290d');
  c.fillStyle = g; c.fill('evenodd'); c.strokeStyle = 'rgba(255,224,150,.28)'; c.lineWidth = 1; c.stroke();
  c.fillStyle = '#2b1a07'; disc(c, 0, 0, R * .1); c.fill();
  return { cv, size: S / dpr };
}
export function drawGear(c, g, x, y, a) { c.save(); c.translate(x, y); c.rotate(a); c.drawImage(g.cv, -g.size / 2, -g.size / 2, g.size, g.size); c.restore(); }

// Riveted boiler plate behind everything.
export function drawPlate(c, W, H) {
  seed = 99;
  const g = c.createLinearGradient(0, 0, W * .4, H); g.addColorStop(0, '#38403e'); g.addColorStop(.45, '#262c2b'); g.addColorStop(1, '#161a1a');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < W * H / 260; i++) { const l = rnd() > .5; c.fillStyle = l ? `rgba(190,205,195,${rnd() * .07})` : `rgba(0,0,0,${rnd() * .22})`; c.fillRect(rnd() * W, rnd() * H, 1 + rnd() * 2, 1 + rnd() * 2); }
  for (let i = 0; i < 16; i++) {                        // rust runs
    const x = rnd() * W, y = rnd() * H, h = 40 + rnd() * 160, s = c.createLinearGradient(0, y, 0, y + h);
    s.addColorStop(0, 'rgba(150,78,34,.16)'); s.addColorStop(1, 'rgba(150,78,34,0)'); c.fillStyle = s; c.fillRect(x, y, 1 + rnd() * 2.5, h);
  }
  const v = c.createRadialGradient(W / 2, H * .4, Math.min(W, H) * .3, W / 2, H * .5, Math.hypot(W, H) * .6);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  const m = 13, r = 4.2, nx = Math.max(3, Math.round(W / 46)), ny = Math.max(3, Math.round(H / 46));
  const rivet = (x, y) => {
    c.fillStyle = 'rgba(0,0,0,.5)'; disc(c, x, y + 1.6, r + 1.2); c.fill();
    const q = c.createRadialGradient(x - r * .4, y - r * .5, 0, x, y, r); q.addColorStop(0, '#a6b1ab'); q.addColorStop(.5, '#4c5653'); q.addColorStop(1, '#20262a'); c.fillStyle = q; disc(c, x, y, r); c.fill();
  };
  for (let i = 0; i <= nx; i++) { const x = m + (W - 2 * m) * i / nx; rivet(x, m); rivet(x, H - m); }
  for (let j = 1; j < ny; j++) { const y = m + (H - 2 * m) * j / ny; rivet(m, y); rivet(W - m, y); }
}

// Chart-recorder strip: the rate at each moment of the run, download then upload.
const DOWN_INK = '#1c3560', UP_INK = '#9b2a1b';
export function drawStrip(c, x, y, w, h, trace) {
  const roll = h * .16, px = x + roll * .7, pw = w - roll * 1.4;
  c.save(); c.shadowColor = 'rgba(0,0,0,.6)'; c.shadowBlur = 10; c.shadowOffsetY = 4; c.fillStyle = '#eadcb6'; c.fillRect(px, y, pw, h); c.restore();
  const g = c.createLinearGradient(px, 0, px + pw, 0); g.addColorStop(0, 'rgba(70,44,12,.6)'); g.addColorStop(roll * 1.3 / pw, 'rgba(70,44,12,0)'); g.addColorStop(1 - roll * 1.3 / pw, 'rgba(70,44,12,0)'); g.addColorStop(1, 'rgba(70,44,12,.6)');
  const edge = Math.max(7, h * .11), top = y + edge, gh = h - 2 * edge, ix = px + roll * .6, iw = pw - roll * 1.2;
  c.strokeStyle = 'rgba(74,112,84,.38)'; c.lineWidth = .7; c.beginPath();
  for (let i = 0; i <= 20; i++) { const u = ix + iw * i / 20; c.moveTo(u, top); c.lineTo(u, top + gh); }
  for (let i = 0; i <= 4; i++) { const v = top + gh * i / 4; c.moveTo(ix, v); c.lineTo(ix + iw, v); }
  c.stroke();
  c.fillStyle = '#2a2219'; for (let u = px + 9; u < px + pw - 4; u += 13) { disc(c, u, y + edge * .48, edge * .2); c.fill(); disc(c, u, y + h - edge * .48, edge * .2); c.fill(); }
  const peak = Math.max(.75, ...trace.down.map(p => p[1]), ...trace.up.map(p => p[1]))  * 1.35, e10 = 10 ** Math.floor(Math.log10(peak)), max = [1, 2, 3, 4, 5, 6, 8, 10].find(m => m * e10 >= peak) * e10;   // round number, with room above the line for the names
  const fs = Math.max(9, h * .13); c.font = `700 ${fs}px ${SERIF}`; c.textBaseline = 'top';
  const plot = (pts, off, ink, name) => {
    const ox = ix + iw * off, halfW = iw / 2;
    c.fillStyle = ink; c.textAlign = 'left'; c.fillText(name, ox + 7, top + 3);
    if (!pts.length) return null;
    c.strokeStyle = ink; c.lineWidth = Math.max(1.6, h * .022); c.lineJoin = c.lineCap = 'round'; c.beginPath();
    let last; pts.forEach(([t, v], i) => { last = [ox + halfW * Math.min(1, t / 10.5), top + gh - gh * v / max]; i ? c.lineTo(...last) : c.moveTo(...last); }); c.stroke(); return last;
  };
  c.strokeStyle = 'rgba(42,34,25,.5)'; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(ix + iw / 2, top); c.lineTo(ix + iw / 2, top + gh); c.stroke(); c.setLineDash([]);
  const a = plot(trace.down, 0, DOWN_INK, 'Download'), b = plot(trace.up, .5, UP_INK, 'Upload');
  if (trace.down.length) { c.fillStyle = '#4a3d2a'; c.textAlign = 'right'; c.font = `500 ${fs * .95}px ${SERIF}`; c.fillText(`${max} Mbps`, ix + iw - 4, top + 3); }
  c.fillStyle = g; c.fillRect(px, y, pw, h);
  const pen = trace.pen && (trace.up.length ? b : a);
  if (pen) {
    c.strokeStyle = '#c99a45'; c.lineWidth = 3; c.beginPath(); c.moveTo(pen[0] + 2, pen[1]); c.lineTo(pen[0] + 16, y - 5); c.stroke();
    c.fillStyle = '#2a2219'; disc(c, pen[0], pen[1], 3); c.fill();
  }
  for (const rx of [x, x + w - roll * 1.4]) {           // brass rollers
    const q = c.createLinearGradient(rx, 0, rx + roll * 1.4, 0); ['#4c310f', '#c99a45', '#fff0b8', '#b98838', '#4c310f'].forEach((k, i) => q.addColorStop(i / 4, k));
    c.fillStyle = q; round(c, rx, y - 5, roll * 1.4, h + 10, 4); c.fill();
    c.fillStyle = 'rgba(40,22,6,.5)'; c.fillRect(rx, y + 2, roll * 1.4, 1.5); c.fillRect(rx, y + h - 4, roll * 1.4, 1.5);
  }
}
export { SERIF, SCRIPT };
