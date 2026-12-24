// Kawaii Maker art 1/5: drawing helpers and faces.
// Every character is built from layered vector parts. Ground is y = 0 and up is negative.
// These files share their top-level names, so they load in order: face, animals, wear, objects, rig.
const OL = '#4b3446', PINK = '#ffb3c1';
let LINE = false, uid = 0;   // LINE = colouring-page mode: white shapes, black lines

// ---------- colour ----------
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return hex(A.map((v, i) => v + (B[i] - v) * t)); };
const dk = (c, t = .18) => mix(c, OL, t), lt = (c, t = .4) => mix(c, '#ffffff', t);
const lum = c => { const [r, g, b] = rgb(c); return (r * .3 + g * .59 + b * .11) / 255; };
const INK = '#222222';
const col = c => !LINE || c === 'none' ? c : c === OL ? INK : '#ffffff';

// ---------- shapes: w = outline width, 0 = flat marking without outline ----------
const st = (w, c = OL) => ` stroke="${LINE ? INK : c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const edge = (w, f) => w ? st(w) : LINE && f !== OL && f !== '#fff' && f !== 'none' ? st(2.2) : '';
const P = (d, f, w = 5) => `<path d="${d}" fill="${col(f)}"${edge(w, f)}/>`;
const E = (x, y, rx, ry, f, w = 5, r = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${col(f)}"${edge(w, f)}${r ? ` transform="rotate(${r} ${x} ${y})"` : ''}/>`;
const C = (x, y, r, f, w = 5) => E(x, y, r, r, f, w);
const R = (x, y, w, h, r, f, s = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${col(f)}"${edge(s, f)}/>`;
const L = (d, w = 4, c = OL) => LINE && c !== OL
  ? `<path d="${d}" fill="none"${st(Math.min(w, 2.2))}/>` : `<path d="${d}" fill="none"${st(w, c)}/>`;
const PIPE = (d, w, c) => L(d, w) + (LINE ? `<path d="${d}" fill="none" stroke="#ffffff" stroke-width="${w - 10}" stroke-linecap="round" stroke-linejoin="round"/>` : L(d, w - 10, c));
const GL = (d, o = .45) => LINE ? '' : `<path d="${d}" fill="#fff" opacity="${o}"/>`;
const G = (t, s) => `<g transform="${t}">${s}</g>`;
const both = s => s + G('scale(-1 1)', s);
const clip = (d, s) => { const id = 'k' + (++uid); return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${s}</g>`; };
const n1 = v => +v.toFixed(1);
const scallop = (cx, cy, rx, ry, n) => {
  const r = n1(Math.PI * (rx + ry) / 2 / n * 1.12); let d = '';
  for (let i = 0; i <= n; i++) { const a = i / n * 2 * Math.PI, x = n1(cx + rx * Math.cos(a)), y = n1(cy + ry * Math.sin(a)); d += i ? `A${r} ${r} 0 0 1 ${x} ${y}` : `M${x} ${y}`; }
  return d + 'Z';
};
const spikes = (cx, cy, R1, r1, n) => { let d = ''; for (let i = 0; i < 2 * n; i++) { const r = i % 2 ? r1 : R1, a = (-90 + i * 180 / n) * Math.PI / 180; d += (i ? 'L' : 'M') + n1(cx + r * Math.cos(a)) + ' ' + n1(cy + r * Math.sin(a)); } return d + 'Z'; };
const starD = (x, y, r) => spikes(x, y, r, r * .5, 5);
const heartD = (x, y, r) => `M${x} ${y + r * .9}C${x - r * 1.5} ${y - r * .1} ${x - r * .8} ${y - r * 1.1} ${x} ${y - r * .35}C${x + r * .8} ${y - r * 1.1} ${x + r * 1.5} ${y - r * .1} ${x} ${y + r * .9}Z`;
const flower = (x, y, r, c, m = '#ffd45e') => [0, 1, 2, 3, 4].map(i => { const a = i * 72 * Math.PI / 180 - 1.57; return C(n1(x + r * .72 * Math.cos(a)), n1(y + r * .72 * Math.sin(a)), n1(r * .5), c, 3); }).join('') + C(x, y, n1(r * .42), m, 3);
const bow = (x, y, s, c) => G(`translate(${x} ${y}) scale(${s})`, P('M0 0Q-34 -30 -40 -14Q-44 6 -36 18Q-24 22 0 0ZM0 0Q34 -30 40 -14Q44 6 36 18Q24 22 0 0Z', c, 4.5) + E(0, 0, 9, 10, dk(c), 4.5));
const ff = v => ((v ?? 50) - 50) / 50;   // slider 0..100 -> -1..1

// ---------- eyes, drawn around 0,0 with iris colour i ----------
const W = '#fff';
const EYES = {
  sparkle: i => E(0, 0, 14, 18, OL, 0) + E(0, 6, 10.5, 10, i, 0) + E(0, 2, 6, 8, OL, 0) + C(-5, -7, 5.5, W, 0) + C(5, 7, 3, W, 0),
  anime: i => E(0, 0, 17, 20, W, 0) + E(0, 2, 13, 17, i, 0) + E(0, 0, 7.5, 11, OL, 0) + C(-5, -8, 5.5, W, 0) + C(5, 9, 3.2, W, 0) + L('M-17 -8Q-8 -23 4 -21Q16 -18 18 -4', 5.5) + L('M-9 19Q0 22 9 19', 2.5),
  oval: () => E(0, 0, 9.5, 14, OL, 0) + C(-3, -6, 3.8, W, 0),
  dot: () => C(0, 0, 7.5, OL, 0) + C(-2.5, -2.5, 2.4, W, 0),
  big: i => C(0, 0, 21, OL, 0) + C(0, 3, 17, i, 0) + C(0, 1, 11, OL, 0) + C(-7, -8, 7, W, 0) + C(8, 8, 4, W, 0),
  slit: i => E(0, 0, 16, 17, i, 4.5) + E(0, 0, 4.5, 13, OL, 0) + C(-6, -6, 4.2, W, 0),
  round: i => C(0, 0, 16, W, 4) + C(0, 0, 9.5, i, 0) + C(0, 0, 5.5, OL, 0) + C(-3, -4, 3, W, 0),
  almond: i => P('M-18 3Q-6 -16 10 -13Q18 -9 20 -4Q14 13 0 13Q-11 12 -18 3Z', W, 0) + E(1, 0, 10, 12.5, i, 0) + E(1, 0, 5.5, 7.5, OL, 0) + C(-3, -5, 3.6, W, 0) + L('M-18 3Q-6 -16 10 -13Q18 -9 20 -4', 5),
  sleepy: i => E(0, 3, 14, 14, OL, 0) + E(0, 7, 10, 8, i, 0) + C(-5, 4, 3.5, W, 0) + L('M-18 -3Q0 -7 18 -3', 6),
  fierce: i => E(0, 2, 14, 15, OL, 0) + E(0, 6, 10, 9, i, 0) + E(0, 3, 5, 7, OL, 0) + C(-4, -2, 4, W, 0) + L('M-18 -3L16 -14', 6),
  happy: () => L('M-14 6Q0 -18 14 6', 6),
  closed: () => L('M-14 -3Q0 14 14 -3', 6),
  squeeze: () => L('M10 -11L-9 0L10 11', 6),
  wink: i => EYES.sparkle(i),
  star: i => C(0, 0, 17, OL, 0) + P(starD(0, 1, 14), i, 0) + C(-5, -6, 3, W, 0),
  heart: i => P(heartD(0, 0, 16), i, 4) + C(-6, -5, 3.2, W, 0),
  teary: i => E(0, 0, 15, 18, OL, 0) + E(0, 6, 11, 10, i, 0) + C(-5, -7, 6, W, 0) + C(5, 3, 4, W, 0) + E(1, 13, 9, 4.5, '#bfe8ff', 0) + E(14, 20, 5, 7, '#9ddcff', 2.5),
  button: i => C(0, 0, 14, i, 4) + [[-4, -4], [4, -4], [-4, 4], [4, 4]].map(([x, y]) => C(x, y, 2, OL, 0)).join(''),
  dizzy: () => L('M0 0Q5 -5 7 1Q6 9 -2 9Q-12 6 -10 -4Q-6 -14 5 -13Q15 -10 15 1', 4),
};
const lineEyes = { happy: 1, closed: 1, squeeze: 1, dizzy: 1 }, mirrorEyes = { squeeze: 1, almond: 1, teary: 1, fierce: 1 };
const lashes = n => n ? L(['M11 -13L19 -20', 'M11 -13L19 -20M14 -7L23 -11', 'M8 -16L14 -25M12 -12L21 -19M15 -6L25 -9'][n - 1], 3.6) : '';
const LASHES = [0, 1, 2, 3];

// eyebrows for the right side; the inner end is on the left
const BROWS = {
  none: () => '', soft: c => L('M-13 3Q0 -7 14 1', 5, c), thin: c => L('M-14 3Q0 -8 15 2', 2.8, c), thick: c => L('M-13 2Q0 -5 13 0', 9, c), flat: c => L('M-13 0H13', 6, c), short: c => L('M-6 0H6', 7, c),
  arched: c => P('M-15 5Q-2 -14 17 2Q0 -5 -15 5Z', c, 2.5), angry: c => L('M-14 6L13 -4', 6.5, c), worried: c => L('M-13 -5Q2 -5 13 5', 5.5, c), dots: c => E(0, 0, 7, 5, c, 0),
  bushy: c => P('M-17 4Q-14 -10 0 -10Q14 -10 18 2Q14 5 10 3Q5 8 0 4Q-6 9 -9 4Q-14 9 -17 4Z', c, 2.5), wavy: c => L('M-14 1Q-7 -7 0 0Q7 5 14 -3', 4.5, c),
};
// noses: c = skin or nose colour, l = line colour
const NOSES = {
  none: () => '', dot: (c, l) => C(0, 0, 2.6, l, 0), button: c => E(0, 0, 7, 5.5, dk(c, .16), 0) + GL('M-5 -2Q-3 -5 0 -4Q-2 -1 -5 -2Z', .7), curve: (c, l) => L('M-6 0Q0 6 6 0', 3.6, l), corner: (c, l) => L('M2 -10Q-8 3 3 3', 3.6, l),
  pointy: (c, l) => L('M0 -12L9 2Q4 5 -2 3', 3.6, l), long: (c, l) => L('M-4 -20Q-8 4 0 5Q7 5 6 -1', 3.6, l), nostrils: (c, l) => C(-5, 0, 2.2, l, 0) + C(5, 0, 2.2, l, 0), big: c => P('M-6 -10Q-15 2 -7 6Q0 10 7 6Q15 2 6 -10', dk(c, .06), 3.6), round: c => C(0, 0, 10, dk(c, .1), 3.6),
  cat: c => P('M-8 -5Q0 -8 8 -5Q6 3 0 5Q-6 3 -8 -5Z', c, 3), dog: c => P('M-13 -7Q0 -12 13 -7Q15 4 0 8Q-15 4 -13 -7Z', c, 3) + GL('M-8 -6Q-3 -9 2 -7Q-3 -3 -8 -6Z', .7), heart: c => P(heartD(0, 0, 8), c, 3),
  oval: c => E(0, 0, 9, 13, c, 3.5) + GL('M-5 -5Q-2 -11 2 -9Q-3 -4 -5 -5Z', .6), small: c => E(0, 0, 6, 4.5, c, 2.5),
};
const petNose = { cat: 1, dog: 1, heart: 1, oval: 1, small: 1 };
const inM = '#a8324e', tong = '#ff8fa3';
const MOUTHS = {
  smile: l => L('M-12 -2Q0 11 12 -2', 4, l), cat: l => L('M-15 0Q-8 10 0 0Q8 10 15 0', 4, l), tiny: l => L('M-6 0Q0 6 6 0', 4, l), wide: l => L('M-24 -5Q0 18 24 -5', 4, l), flat: l => L('M-10 2H10', 4, l), smirk: l => L('M-10 3Q4 7 13 -4', 4, l),
  open: () => P('M-15 -3Q0 2 15 -3Q14 17 0 17Q-14 17 -15 -3Z', inM, 4) + E(0, 12, 7, 4, tong, 0),
  laugh: () => P('M-22 -6Q0 0 22 -6Q21 22 0 22Q-21 22 -22 -6Z', inM, 4) + P('M-17 -4Q0 1 17 -4L15 2Q0 6 -15 2Z', W, 0) + E(0, 16, 10, 5, tong, 0),
  grin: () => P('M-20 -4Q0 3 20 -4Q17 13 0 13Q-17 13 -20 -4Z', W, 4) + L('M-18 4Q0 9 18 4M-7 0V12M7 0V12', 2), o: () => E(0, 3, 7, 9, inM, 4),
  tongue: l => P('M0 4Q-2 18 7 18Q16 17 12 3Z', tong, 3) + L('M-14 -2Q0 10 16 -2', 4, l), fang: l => P('M5 4L9 13L13 1Z', W, 2.5) + L('M-15 -1Q0 10 16 -2', 4, l),
  fangs: () => P('M-17 -3Q0 2 17 -3Q16 16 0 16Q-16 16 -17 -3Z', inM, 4) + P('M-13 -1L-9 7L-5 0ZM13 -1L9 7L5 0Z', W, 0), buck: l => R(-6, 2, 6, 9, 1.5, W, 2.4) + R(0, 2, 6, 9, 1.5, W, 2.4) + L('M-15 -1Q0 7 15 -1', 4, l),
  kiss: l => L('M-2 -5Q8 -3 0 2Q9 5 -2 9', 3.8, l), wobble: l => L('M-14 3Q-9 -4 -5 2Q0 8 5 2Q9 -4 14 3', 4, l), sad: l => L('M-12 6Q0 -7 12 6', 4, l), lips: () => P('M-13 1Q-6 -6 0 -2Q6 -6 13 1Q0 13 -13 1Z', '#e8627c', 3) + L('M-12 1Q0 4 12 1', 2.2),
};
const frk = c => [[-7, 0], [1, 4], [6, -3]].map(([x, y]) => C(x, y, 2.3, dk(c, .35), 0)).join('');
const CHEEKS = {
  none: () => '', blush: c => E(0, 0, 13, 8, c, 0), round: c => C(0, 0, 11, c, 0), lines: c => L('M-8 4L-4 -5M-1 4L3 -5M6 4L10 -5', 3, c), hearts: c => P(heartD(0, 0, 9), c, 0), stars: c => P(starD(0, 0, 11), c, 0),
  swirl: c => L('M0 0Q4 -3 5 2Q3 8 -4 6Q-10 1 -5 -6Q3 -11 10 -4', 3, c), freckles: frk, both: c => E(0, 0, 13, 8, c, 0) + frk(c),
};
const BEARDS = { // c = beard colour, s = skin around the mouth
  none: () => '', moustache: c => P('M0 24Q-14 18 -26 30Q-12 38 0 31Q12 38 26 30Q14 18 0 24Z', c, 3), curly: c => P('M0 25Q-16 18 -28 30Q-38 34 -36 24Q-46 36 -30 40Q-12 40 0 31Q12 40 30 40Q46 36 36 24Q38 34 28 30Q16 18 0 25Z', c, 3),
  goatee: c => P('M-13 62Q0 56 13 62Q12 86 0 96Q-12 86 -13 62Z', c, 3.5), stubble: c => LINE ? '' : `<path d="M-88 14Q-70 34 -40 26Q0 14 40 26Q70 34 88 14Q80 77 0 77Q-80 77 -88 14Z" fill="${c}" opacity=".22"/>`,
  short: (c, s) => P('M-91 4Q-76 34 -34 27Q0 14 34 27Q76 34 91 4Q90 90 0 92Q-90 90 -91 4Z', c) + E(0, 45, 20, 13, s, 0),
  long: (c, s) => P('M-91 4Q-76 34 -34 27Q0 14 34 27Q76 34 91 4Q92 84 48 112Q22 140 0 144Q-22 140 -48 112Q-92 84 -91 4Z', c) + E(0, 45, 20, 13, s, 0) + L('M-30 88Q-24 108 -12 118M30 88Q24 108 12 118M0 90V124', 3, dk(c)),
};
const sideRect = (x, c, d) => `<path d="${d}" fill="#fff" fill-opacity=".25" stroke="${LINE ? INK : c}" stroke-width="6" stroke-linejoin="round"/>`;
const GLASSES = { // x = distance of each eye from the middle
  none: () => '', round: (c, x) => [-x, x].map(v => sideRect(v, c, `M${v - 25} 0a25 25 0 1 0 50 0a25 25 0 1 0 -50 0Z`)).join('') + L(`M${-x + 25} -3Q0 -9 ${x - 25} -3`, 5, c), square: (c, x) => [-x, x].map(v => sideRect(v, c, `M${v - 25} -20h50v32q0 9 -9 9h-32q-9 0 -9 -9Z`)).join('') + L(`M${-x + 25} -6H${x - 25}`, 5, c),
  cateye: (c, x) => both(sideRect(x, c, `M${x - 24} -14Q${x} -20 ${x + 34} -28Q${x + 32} 18 ${x} 20Q${x - 24} 18 ${x - 24} -14Z`)) + L(`M${-x + 24} -6H${x - 24}`, 5, c), sun: (c, x) => both(P(`M${x - 28} -18H${x + 30}Q${x + 28} 22 ${x} 22Q${x - 26} 20 ${x - 28} -18Z`, '#4a4458') + GL(`M${x - 16} -10H${x}L${x - 10} 10Z`, .3)) + L(`M${-x + 28} -14H${x - 28}`, 7, c),
  hearts: (c, x) => both(P(heartD(x, 0, 25), c) + GL(heartD(x - 7, -6, 7), .55)) + L(`M${-x + 22} -8H${x - 22}`, 5), stars: (c, x) => both(P(starD(x, 0, 32), c)) + L(`M${-x + 22} -8H${x - 22}`, 5), patch: (c, x) => L(`M-90 -36L${x} 0L90 -20`, 5) + P(`M${x - 22} -14Q${x} -22 ${x + 22} -14Q${x + 20} 20 ${x} 22Q${x - 20} 20 ${x - 22} -14Z`, '#4a4458', 4),
  mask: (c, x) => `<path fill-rule="evenodd" d="M0 -14Q40 -34 88 -22Q90 26 ${x} 28Q14 26 0 10Q-14 26 ${-x} 28Q-90 26 -88 -22Q-40 -34 0 -14ZM${x - 20} 0a20 20 0 1 0 40 0a20 20 0 1 0 -40 0ZM${-x - 20} 0a20 20 0 1 0 40 0a20 20 0 1 0 -40 0Z" fill="${col(c)}"${st(4.5)}/>`,
  monocle: (c, x) => sideRect(x, '#d9a634', `M${x - 25} 0a25 25 0 1 0 50 0a25 25 0 1 0 -50 0Z`) + L(`M${x + 20} 16Q${x + 34} 40 ${x + 26} 70`, 3, '#d9a634'), goggles: (c, x) => PIPE('M-92 -4H92', 17, c) + both(R(x - 27, -26, 54, 48, 18, c, 4.5) + `<rect x="${x - 19}" y="-18" width="38" height="32" rx="12" fill="#dff4ff"${st(3.5)}/>`),
};
