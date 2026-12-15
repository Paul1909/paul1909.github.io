// A vintage workshop instrument: tyre pressure gauges in rubber boots, air hose, flip-card counters and a chart
// recorder on a hammer-painted panel. All drawn on canvas, so the same code paints the app and the shared picture.
const TAU = Math.PI * 2, A0 = Math.PI * 5 / 6, SWEEP = Math.PI * 4 / 3;   // dial runs from 8 o'clock to 4 o'clock
const DIAL = '"Barlow Semi Condensed", "Arial Narrow", Arial, sans-serif', CARD = '"Barlow Condensed", "Arial Narrow", Arial, sans-serif', TYPED = '"Courier Prime", "Courier New", monospace';
export const FONTS = ['600 20px "Barlow Semi Condensed"', '600 20px "Barlow Condensed"', '400 20px "Courier Prime"', '700 20px "Courier Prime"'];

// `inner`: the second scale, in red, like the bar/psi pair on a tyre gauge. 8 megabits = 1 megabyte.
export const SPEED = { stops: [0, 1, 5, 10, 25, 50, 100, 250, 500, 1000], few: [0, 5, 25, 100, 500, 1000], unit: 'Mbps', inner: { unit: 'MB/s', by: 8, marks: [0, 1, 2.5, 5, 10, 25, 50, 100], shown: [1, 5, 10, 25, 50, 100] } };
export const PING = { stops: [0, 10, 20, 50, 100, 200, 500], few: [0, 10, 20, 50, 100, 200, 500], unit: 'ms', red: 100 };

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
const box = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); };
const ramp = (g, cols) => { cols.forEach(([p, k]) => g.addColorStop(p, k)); return g; };

function chrome(c, cx, cy, R, turn = 0) {               // a polished ring reflects a bright ceiling and a dark floor
  c.fillStyle = ramp(c.createConicGradient(-2.4 + turn, cx, cy), [[0, '#ffffff'], [.06, '#e3e6e6'], [.15, '#7d8383'], [.24, '#c9cdcd'], [.3, '#f6f7f7'], [.38, '#8d9393'], [.47, '#3c4141'], [.55, '#9aa0a0'], [.62, '#e8eaea'], [.7, '#707676'], [.8, '#b9bebe'], [.9, '#5d6363'], [1, '#ffffff']]);
  disc(c, cx, cy, R); c.fill();
}
function screw(c, x, y, r, a) {
  c.fillStyle = 'rgba(0,0,0,.35)'; disc(c, x, y + r * .18, r * 1.12); c.fill();
  c.fillStyle = ramp(c.createRadialGradient(x - r * .4, y - r * .45, r * .1, x, y, r), [[0, '#ffffff'], [.5, '#b4b9b8'], [1, '#5c6261']]); disc(c, x, y, r); c.fill();
  c.strokeStyle = '#2b2f2e'; c.lineWidth = r * .3; c.beginPath();
  c.moveTo(x - Math.cos(a) * r * .8, y - Math.sin(a) * r * .8); c.lineTo(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8); c.stroke();
}

/* ---------- flip cards ---------- */
// The counter under a gauge: four black cards and a white one for the tenths.
const N = 5;
export const counter = (cx, cy, R) => { const w = R * .255, h = R * .375, gap = R * .022, dot = R * .06; return { w, h, gap, dot, x: cx - (N * w + 3 * gap + dot) / 2, y: cy + R * .69 }; };
const cardX = (k, i) => k.x + i * (k.w + k.gap) + (i === N - 1 ? k.dot - k.gap : 0);
export const frameOf = k => { const p = k.w * .24; return { x: k.x - p, y: k.y - p, w: N * k.w + 3 * k.gap + k.dot + 2 * p, h: k.h + 2 * p, p }; };

// One card. `to` and `p` (0..1) describe a flip under way: the top half falls forward and shows the next digit.
export function drawCard(c, x, y, w, h, ch, white = false, to = ch, p = 0) {
  const mid = y + h / 2, slit = Math.max(.8, h * .022), r = w * .09;
  const half = (t, top, sy) => {
    c.save(); c.translate(0, mid); c.scale(1, sy); c.translate(0, -mid);
    box(c, x, top ? y : mid, w, h / 2, top ? [r, r, 0, 0] : [0, 0, r, r]); c.clip();
    const k = white ? (top ? ['#ffffff', '#e9e7df'] : ['#f6f4ec', '#d8d5ca']) : (top ? ['#2d2d2c', '#1b1b1a'] : ['#232322', '#0f0f0f']);
    c.fillStyle = ramp(c.createLinearGradient(0, top ? y : mid, 0, top ? mid : y + h), [[0, k[0]], [1, k[1]]]); c.fillRect(x, y, w, h);
    if (t !== ' ') {
      c.fillStyle = white ? '#141413' : '#f7f5ee';
      if (t === '–') c.fillRect(x + w * .28, mid - h * .035, w * .44, h * .07);
      else { c.font = `600 ${h * .94}px ${CARD}`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(t, x + w / 2, y + h * .835); }
    }
    if (sy < 1) { c.fillStyle = `rgba(0,0,0,${(1 - sy) * .5})`; c.fillRect(x, y, w, h); }
    c.restore();
  };
  half(p > 0 ? to : ch, true, 1); half(ch, false, 1);
  if (p > 0) p < .5 ? half(ch, true, Math.max(.02, Math.cos(p * Math.PI))) : half(to, false, Math.max(.02, -Math.cos(p * Math.PI)));
  const tiny = h < 24;                                  // on very small cards a dark slit would turn an 8 into a 0
  c.fillStyle = `rgba(0,0,0,${tiny ? .35 : .85})`; c.fillRect(x, mid - slit / 2, w, slit); if (tiny) return;
  c.fillStyle = '#8d9392'; c.fillRect(x, mid - h * .06, w * .045, h * .12); c.fillRect(x + w * .955, mid - h * .06, w * .045, h * .12);   // hinge pins
}
const RING = ' 0123456789';
export const blankCards = () => Array.from({ length: N }, () => ({ ch: ' ', to: ' ', p: 0 }));
export function wanted(v) {                             // what the five cards should read; null = nothing measured, blank cards
  if (v == null) return ' '.repeat(N);
  const t = Math.min(99999, Math.round(v * 10)), s = String(t).padStart(2, '0');
  return s.slice(0, -1).padStart(4, ' ') + s.slice(-1);
}
// Moves the cards on by dt seconds. Like a station board they roll through the digits in between, two at most.
export function rollCards(cards, v, dt, instant) {
  const goal = wanted(v); let busy = false;
  cards.forEach((k, i) => {
    const g = goal[i]; if (instant) { k.ch = k.to = g; k.p = 0; return; }
    let left = dt / .1;
    while (left > 0) {
      if (k.p === 0) {
        if (k.ch === g) break;
        const a = RING.indexOf(k.ch), b = RING.indexOf(g), far = (b - a + RING.length) % RING.length;
        k.to = RING[(far > 3 ? b - 2 + RING.length : a + 1) % RING.length];
      }
      const step = Math.min(left, 1 - k.p); k.p += step; left -= step;
      if (k.p >= .999) { k.ch = k.to; k.p = 0; }
    }
    if (k.ch !== g || k.p) busy = true;
  });
  return busy;
}
export function drawCards(c, k, cards) {
  cards.forEach((d, i) => drawCard(c, cardX(k, i), k.y, k.w, k.h, d.ch, i === N - 1, d.to, d.p));
  c.fillStyle = '#f7f5ee'; disc(c, k.x + 4 * (k.w + k.gap) - k.gap + k.dot / 2, k.y + k.h * .84, k.dot * .27); c.fill();
}
// A row of cards that stands still. Returns its width. White cards after a decimal point.
export function drawText(c, x, y, h, text) {
  const w = h * .66, x0 = x; let white = false;
  for (const ch of text) { if (ch === '.') { c.fillStyle = '#141413'; disc(c, x + h * .07, y + h * .84, h * .06); c.fill(); x += h * .16; white = true; } else { drawCard(c, x, y, w, h, ch, white); x += w + h * .06; } }
  return x - x0;
}

/* ---------- gauges ---------- */
const faceR = R => R * .79;
export function drawDial(c, cx, cy, R, { scale, label, main = false }) {
  seed = 7 + Math.round(R) + label.length * 31;
  const F = faceR(R), k = counter(cx, cy, R), f = frameOf(k);
  c.save(); c.textAlign = 'center'; c.textBaseline = 'middle';
  // rubber boot with moulded grip
  c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = R * .17; c.shadowOffsetY = R * .08; c.fillStyle = '#161616'; disc(c, cx, cy, R); c.fill(); c.restore();
  c.fillStyle = ramp(c.createRadialGradient(cx, cy, R * .84, cx, cy, R), [[0, '#0b0b0b'], [.35, '#3b3b3a'], [.65, '#262626'], [1, '#0d0d0d']]); disc(c, cx, cy, R); c.fill();
  const ribs = main ? 72 : 48;
  for (let i = 0; i < ribs; i++) {
    const a = i / ribs * TAU, [x, y] = at(cx, cy, R * .995, a), [u, v] = at(cx, cy, R * .935, a);
    c.strokeStyle = 'rgba(0,0,0,.85)'; c.lineWidth = R * .022; c.beginPath(); c.moveTo(x, y); c.lineTo(u, v); c.stroke();
  }
  c.strokeStyle = 'rgba(255,255,255,.2)'; c.lineWidth = R * .014; c.beginPath(); c.arc(cx, cy, R * .915, Math.PI * 1.05, Math.PI * 1.7); c.stroke();
  // chrome bezel, two steps
  c.fillStyle = '#0a0a0a'; disc(c, cx, cy, R * .88); c.fill();
  chrome(c, cx, cy, R * .87); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = R * .006; disc(c, cx, cy, R * .835); c.stroke(); chrome(c, cx, cy, R * .832, 2.6);
  c.fillStyle = '#1a1b1b'; disc(c, cx, cy, F * 1.012); c.fill();
  // white-painted tin face, slightly yellowed
  c.fillStyle = ramp(c.createRadialGradient(cx, cy - F * .15, F * .1, cx, cy, F), [[0, '#fbf9f0'], [.75, '#f3efe0'], [.95, '#e2dbc4'], [1, '#bfb698']]); disc(c, cx, cy, F); c.fill();
  for (let i = 0; i < 26; i++) { const [x, y] = at(cx, cy, F * Math.sqrt(rnd()) * .98, rnd() * TAU); c.fillStyle = `rgba(110,90,50,${.05 + rnd() * .12})`; disc(c, x, y, F * (.003 + rnd() * .007)); c.fill(); }
  // scale
  const ink = '#151515', red = '#c3271b', n = scale.stops.length - 1, rT = F * .95;
  const tick = (a, r, len, w) => { c.lineWidth = w; const [x, y] = at(cx, cy, r, a), [u, v] = at(cx, cy, r - len, a); c.beginPath(); c.moveTo(x, y); c.lineTo(u, v); c.stroke(); };
  if (scale.red != null) { c.strokeStyle = red; c.lineWidth = F * .07; c.beginPath(); c.arc(cx, cy, F * .915, A0 + SWEEP * fraction(scale, scale.red), A0 + SWEEP); c.stroke(); }
  c.strokeStyle = ink;
  const sub = main ? 10 : 5;
  for (let i = 0; i <= n * sub; i++) {
    const big = i % sub === 0, mid = main && i % 5 === 0;
    tick(A0 + SWEEP * i / (n * sub), rT, F * (big ? .13 : mid ? .09 : .055), F * (big ? .032 : mid ? .016 : .01) * (main ? 1 : 1.2));
  }
  c.fillStyle = ink; c.font = `600 ${F * (main ? .15 : .2)}px ${DIAL}`;
  scale.stops.forEach((s, i) => {
    if (!main && !scale.few.includes(s)) return;
    const a = A0 + SWEEP * i / n, [x, y] = at(cx, cy, F * ((main ? .745 : .7) - (main ? .024 : .042) * (String(s).length - 1) * Math.abs(Math.cos(a))), a); c.fillText(s, x, y + F * .01);
  });
  if (main && scale.inner) {
    const q = scale.inner, rI = F * .52; c.strokeStyle = c.fillStyle = red;
    c.lineWidth = F * .012; c.beginPath(); c.arc(cx, cy, rI, A0, A0 + SWEEP * fraction(scale, q.marks.at(-1) * q.by)); c.stroke();
    c.font = `600 ${F * .085}px ${DIAL}`;
    for (const m of q.marks) { const a = A0 + SWEEP * fraction(scale, m * q.by); tick(a, rI, F * .05, F * .018); if (q.shown.includes(m)) { const [x, y] = at(cx, cy, F * .41, a); c.fillText(m, x, y + F * .006); } }
  }
  // lettering
  c.fillStyle = ink; c.font = `600 ${F * (main ? .092 : .15)}px ${DIAL}`;
  spaced(c, label.toUpperCase(), cx, cy - F * (main ? .19 : .27), F * .004);
  if (main) {
    c.font = `600 ${F * .1}px ${DIAL}`; c.fillText(scale.unit, cx - F * .17, cy + F * .26); c.fillStyle = red; c.fillText(scale.inner.unit, cx + F * .17, cy + F * .26);
  } else { c.font = `600 ${F * .15}px ${DIAL}`; c.fillText(scale.unit, cx, cy + F * .36); }
  for (const p of [-.04, 1.06]) { const [x, y] = at(cx, cy, F * .84, A0 + SWEEP * p); c.fillStyle = '#333'; disc(c, x, y, F * .016); c.fill(); }
  // counter housing the gauge is screwed into
  c.save(); c.shadowColor = 'rgba(0,0,0,.55)'; c.shadowBlur = R * .1; c.shadowOffsetY = R * .05; c.fillStyle = '#111'; box(c, f.x, f.y, f.w, f.h, f.p); c.fill(); c.restore();
  c.fillStyle = ramp(c.createLinearGradient(0, f.y, 0, f.y + f.h), [[0, '#ffffff'], [.07, '#cfd3d2'], [.45, '#8f9594'], [.55, '#5d6362'], [.93, '#b7bcbb'], [1, '#4a4f4e']]); box(c, f.x, f.y, f.w, f.h, f.p); c.fill();
  const i = f.p * .42; c.fillStyle = '#050505'; box(c, f.x + i, f.y + i, f.w - 2 * i, f.h - 2 * i, f.p * .6); c.fill();
  c.restore();
}
function spaced(c, t, x, y, gap) {
  if ('letterSpacing' in c) { c.letterSpacing = gap * 2 + 'px'; c.fillText(t, x + gap, y); c.letterSpacing = '0px'; } else c.fillText(t, x, y);
}
// Limits drawing to the part of the face that isn't behind the counter.
export function clipFace(c, cx, cy, R) {
  const f = frameOf(counter(cx, cy, R)); c.beginPath(); c.rect(cx - R, cy - R, R * 2, f.y - cy + R); c.clip(); disc(c, cx, cy, faceR(R)); c.clip();
}
export function drawNeedle(c, cx, cy, R, frac) {
  const F = faceR(R), a = A0 + SWEEP * frac;
  c.save(); clipFace(c, cx, cy, R);
  const shape = () => { c.beginPath(); c.moveTo(F * .87, 0); c.lineTo(F * .74, F * .02); c.lineTo(0, F * .034); c.lineTo(-F * .27, F * .05); c.lineTo(-F * .27, -F * .05); c.lineTo(0, -F * .034); c.lineTo(F * .74, -F * .02); c.closePath(); };
  c.save(); c.translate(cx + F * .015, cy + F * .04); c.rotate(a); c.fillStyle = 'rgba(40,30,10,.25)'; shape(); c.fill(); c.restore();
  c.save(); c.translate(cx, cy); c.rotate(a); c.fillStyle = '#131313'; shape(); c.fill(); c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = F * .008; c.beginPath(); c.moveTo(-F * .25, 0); c.lineTo(F * .8, 0); c.stroke(); c.restore();
  c.fillStyle = 'rgba(0,0,0,.3)'; disc(c, cx, cy + F * .02, F * .1); c.fill();
  c.fillStyle = ramp(c.createRadialGradient(cx - F * .04, cy - F * .05, F * .01, cx, cy, F * .1), [[0, '#6a6a69'], [.45, '#242424'], [1, '#0b0b0b']]); disc(c, cx, cy, F * .095); c.fill();
  // domed glass
  c.fillStyle = ramp(c.createLinearGradient(cx - F * .7, cy - F, cx + F * .1, cy + F * .1), [[0, 'rgba(255,255,255,.55)'], [.6, 'rgba(255,255,255,.06)'], [1, 'rgba(255,255,255,0)']]);
  c.beginPath(); c.arc(cx, cy, F * .97, Math.PI * .98, Math.PI * 1.62); c.quadraticCurveTo(cx - F * .25, cy - F * .5, cx - F * .97, cy + F * .06); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = F * .035; disc(c, cx, cy, F * .995); c.stroke();
  c.restore();
}

/* ---------- air hose, panel, chart recorder ---------- */
// Black rubber hose along a curve [x0,y0, ax,ay, bx,by, x1,y1], with a chrome ferrule at each end.
export function drawHose(c, p, w) {
  const [x0, y0, ax, ay, bx, by, x1, y1] = p, path = () => { c.beginPath(); c.moveTo(x0, y0); c.bezierCurveTo(ax, ay, bx, by, x1, y1); };
  c.save(); c.lineCap = 'butt';
  c.save(); c.shadowColor = 'rgba(0,0,0,.5)'; c.shadowBlur = w * .7; c.shadowOffsetY = w * .45; c.strokeStyle = '#111'; c.lineWidth = w; path(); c.stroke(); c.restore();
  for (const [k, s] of [['#0e0e0e', 1], ['#1e1e1e', .78], ['#2c2c2b', .5]]) { c.strokeStyle = k; c.lineWidth = w * s; path(); c.stroke(); }
  c.translate(-w * .12, -w * .16); c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = w * .1; path(); c.stroke(); c.translate(w * .12, w * .16);
  for (const [x, y, u, v] of [[x0, y0, ax, ay], [x1, y1, bx, by]]) {
    c.save(); c.translate(x, y); c.rotate(Math.atan2(v - y, u - x));
    c.fillStyle = ramp(c.createLinearGradient(0, -w * .7, 0, w * .7), [[0, '#5d6362'], [.25, '#ffffff'], [.5, '#a5abaa'], [.8, '#4b504f'], [1, '#8d9392']]);
    box(c, -w * .2, -w * .68, w * 1.15, w * 1.36, w * .12); c.fill(); c.strokeStyle = 'rgba(0,0,0,.45)'; c.lineWidth = w * .07; for (const q of [.3, .6]) { c.beginPath(); c.moveTo(w * q, -w * .68); c.lineTo(w * q, w * .68); c.stroke(); }
    c.restore();
  }
  c.restore();
}

// Hammer-finish paint, as on old workshop machines, with a screw in each corner.
export function drawPanel(c, W, H) {
  seed = 99; c.fillStyle = '#75867c'; c.fillRect(0, 0, W, H);
  const T = 180, t = document.createElement('canvas'); t.width = t.height = T * 2; const k = t.getContext('2d'); k.scale(2, 2);
  for (let i = 0; i < 2600; i++) {                      // small dimples, lit from the top left; wraps round so the tile repeats
    const x = rnd() * T, y = rnd() * T, r = 1.6 + rnd() * 3.2, l = rnd() > .48;
    for (const ox of [0, T, -T]) for (const oy of [0, T, -T]) {
      const u = x + ox, v = y + oy; if (u < -6 || v < -6 || u > T + 6 || v > T + 6) continue;
      k.fillStyle = l ? 'rgba(214,228,218,.085)' : 'rgba(28,42,35,.085)'; k.beginPath(); k.ellipse(u, v, r * 1.25, r * .8, x, 0, TAU); k.fill();
    }
  }
  c.save(); const pat = c.createPattern(t, 'repeat'); c.scale(.5, .5); c.fillStyle = pat; c.fillRect(0, 0, W * 2, H * 2); c.restore();
  c.fillStyle = ramp(c.createLinearGradient(0, 0, W * .5, H), [[0, 'rgba(255,255,255,.14)'], [.4, 'rgba(255,255,255,0)'], [1, 'rgba(10,20,15,.3)']]); c.fillRect(0, 0, W, H);
  const e = 5; c.strokeStyle = 'rgba(20,30,25,.5)'; c.lineWidth = 1.5; box(c, e, e, W - 2 * e, H - 2 * e, 12); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.22)'; c.lineWidth = 1; box(c, e + 1.5, e + 1.5, W - 2 * e - 3, H - 2 * e - 3, 11); c.stroke();
  [[17, 17, .5], [W - 17, 17, 2.1], [17, H - 17, 1.2], [W - 17, H - 17, 2.7]].forEach(([x, y, a]) => screw(c, x, y, 5.5, a));
}

const DOWN_INK = '#151515', UP_INK = '#c3271b';
export function drawStrip(c, x, y, w, h, trace) {       // the speed at each moment, download then upload
  const roll = Math.max(9, h * .17), px = x + roll * .6, pw = w - roll * 1.2, edge = Math.max(6, h * .1), top = y + edge, gh = h - 2 * edge, ix = px + roll * .9, iw = pw - roll * 1.8;
  c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 8; c.shadowOffsetY = 3; c.fillStyle = '#f5f2e6'; c.fillRect(px, y, pw, h); c.restore();
  c.strokeStyle = 'rgba(60,130,100,.36)'; c.lineWidth = .7; c.beginPath();
  for (let i = 0; i <= 40; i++) { const u = ix + iw * i / 40; c.moveTo(u, top); c.lineTo(u, top + gh); }
  for (let i = 0; i <= 8; i++) { const v = top + gh * i / 8; c.moveTo(ix, v); c.lineTo(ix + iw, v); } c.stroke();
  c.fillStyle = '#3b4641'; for (let u = px + 9; u < px + pw - 4; u += 11) { disc(c, u, y + edge * .5, edge * .19); c.fill(); disc(c, u, y + h - edge * .5, edge * .19); c.fill(); }
  const peak = Math.max(.75, ...trace.down.map(p => p[1]), ...trace.up.map(p => p[1])) * 1.5, e10 = 10 ** Math.floor(Math.log10(peak)), max = [1, 2, 3, 4, 5, 6, 8, 10].find(m => m * e10 >= peak) * e10;   // round number, with room above the line for the names
  const fs = Math.max(10.5, h * .15), clear = (u, v, ww, hh) => { c.fillStyle = '#f5f2e6'; c.fillRect(u, v, ww, hh); };
  const plot = (pts, off, ink) => {
    if (!pts.length) return null; const ox = ix + iw * off; let last;
    c.strokeStyle = ink; c.lineWidth = Math.max(1.6, h * .022); c.lineJoin = c.lineCap = 'round'; c.beginPath();
    pts.forEach(([t, v], i) => { last = [ox + iw / 2 * Math.min(1, t / 10.5), top + gh - gh * v / max]; i ? c.lineTo(...last) : c.moveTo(...last); }); c.stroke(); return last;
  };
  c.strokeStyle = 'rgba(30,30,30,.45)'; c.lineWidth = 1; c.setLineDash([3, 3]); c.beginPath(); c.moveTo(ix + iw / 2, top); c.lineTo(ix + iw / 2, top + gh); c.stroke(); c.setLineDash([]);
  c.font = `700 ${fs}px ${TYPED}`; c.textBaseline = 'middle'; c.textAlign = 'left';
  for (const [n, off, ink] of [['Download', 0, DOWN_INK], ['Upload', .5, UP_INK]]) { clear(ix + iw * off + 3, top + 2, c.measureText(n).width + 4, fs * 1.15); c.fillStyle = ink; c.fillText(n, ix + iw * off + 5, top + 2 + fs * .62); }
  if (trace.down.length) {                              // what the top line stands for
    const s = max >= 1 ? String(Math.round(max)) : max.toFixed(1), ch = Math.min(fs * 1.5, gh * .34), cw = s.length * ch * .72; c.font = `400 ${fs * .9}px ${TYPED}`; const uw = c.measureText('Mbps').width, x1 = ix + iw - uw - 3;
    clear(x1 - cw - 5, top + 1, cw + uw + 8, ch + 2); c.fillStyle = '#222'; c.fillText('Mbps', x1, top + 2 + ch / 2); drawText(c, x1 - cw - 2, top + 2, ch, s);
  }
  const a = plot(trace.down, 0, DOWN_INK), b = plot(trace.up, .5, UP_INK), pen = trace.pen && (trace.up.length ? b : a);
  c.fillStyle = ramp(c.createLinearGradient(px, 0, px + pw, 0), [[0, 'rgba(0,0,0,.4)'], [roll * 1.5 / pw, 'rgba(0,0,0,0)'], [1 - roll * 1.5 / pw, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.4)']]); c.fillRect(px, y, pw, h);
  if (pen) { c.strokeStyle = '#8d9392'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(...pen); c.lineTo(pen[0] + 13, y + h + 5); c.stroke(); c.fillStyle = trace.up.length ? UP_INK : DOWN_INK; disc(c, ...pen, 3); c.fill(); }
  for (const rx of [x, x + w - roll * 1.2]) {
    c.fillStyle = ramp(c.createLinearGradient(rx, 0, rx + roll * 1.2, 0), [[0, '#070707'], [.3, '#5a5a59'], [.45, '#3a3a39'], [1, '#050505']]); box(c, rx, y - 4, roll * 1.2, h + 8, 3); c.fill();
    c.fillStyle = '#c3c8c7'; c.fillRect(rx + roll * .15, y - 4, roll * .9, 2.5); c.fillRect(rx + roll * .15, y + h + 1.5, roll * .9, 2.5);
  }
}
// Engraved plastic label: black with white letters.
export function drawPlate(c, x, y, w, h) {
  c.save(); c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = h * .08; c.shadowOffsetY = h * .03; c.fillStyle = '#f2f0e8'; box(c, x, y, w, h, h * .06); c.fill(); c.restore();
  const b = Math.max(1.5, h * .018); c.fillStyle = '#191919'; box(c, x + b, y + b, w - 2 * b, h - 2 * b, h * .045); c.fill();
}
export { DIAL, CARD, TYPED };
