// The coloured shapes around her. Corners are traced from the drawing in photo pixels (px: x, y, x, y, ...);
// each flat shape becomes a cut stone floating at its own depth (z), and from the front they line up with the paper again.
import { THREE, V, Pot, rgb, skin, marker, ink } from './sdf.js';

export const MID = [1.5, 5.55], FAR = 48; // centre of the page, and the distance from which everything lines up
export const at = (x, y) => [(x - 555) / 100, (1665 - y) / 100]; // photo pixels -> units, her feet at y = 0
const S = [
  { id: 'yellow', name: 'Giallo', col: 0xf3d722, z: -3.6, yaw: .3, px: [113, 172, 260, 232, 388, 350, 238, 425, 190, 375, 118, 413, 102, 330] },
  { id: 'blue', name: 'Blu', col: 0x1c40b4, z: -2.9, yaw: -.2, turn: -.9, px: [787, 148, 735, 262, 500, 415, 200, 625, 95, 678, 220, 565, 440, 365, 570, 250, 690, 182] },
  { id: 'grey', name: 'Grigio', col: 0x848b92, z: -2.2, yaw: .22, px: [846, 368, 1083, 348, 1025, 500, 972, 715, 1207, 626, 1120, 720, 880, 852, 868, 720, 815, 610, 682, 489, 862, 494] },
  { id: 'purple', name: 'Viola', col: 0x4d1c9e, z: 2.4, yaw: -.3, px: [1339, 192, 1336, 330, 1315, 560, 1278, 705, 1276, 540, 1280, 330, 1293, 262] },
  { id: 'pink', name: 'Rosa', col: 0xd6247f, z: 1.9, yaw: -.25, px: [1166, 770, 1130, 885, 1090, 970, 905, 1038, 974, 930, 880, 892, 960, 822, 1060, 790] },
  { id: 'sky', name: 'Azzurro', col: 0x2389cc, z: -1.9, yaw: -.3, turn: -.25, px: [1279, 833, 1255, 1110, 1335, 1315, 1190, 1240, 1003, 1345, 1100, 1180, 1205, 1040, 1212, 990, 1052, 1090] },
  { id: 'red', name: 'Rosso', col: 0xd22532, z: 1.7, yaw: .2, px: [767, 1327, 940, 1450, 1100, 1622, 1292, 1586, 1215, 1800, 1130, 2013, 1060, 1850, 1010, 1660, 900, 1740, 738, 1866, 840, 1700, 900, 1565, 830, 1450] },
  { id: 'orange', name: 'Arancione', col: 0xf47b18, z: 4.2, yaw: -.3, px: [876, 1830, 900, 1910, 918, 1990, 985, 2062, 880, 2012, 868, 1890] },
  { id: 'teal', name: 'Verde scuro', col: 0x117a5e, z: 3.4, yaw: .25, turn: -1, px: [808, 1632, 775, 1668, 640, 1745, 475, 1809, 590, 1735, 670, 1685] },
  { id: 'green', name: 'Verde', col: 0x58ba4b, z: -1.0, yaw: .28, px: [122, 1352, 235, 1510, 400, 1815, 605, 1905, 412, 1990, 190, 1845, 150, 1530] },
  { id: 'brown', name: 'Marrone', col: 0x94512f, z: 3.1, yaw: .3, px: [200, 693, 222, 1215, 170, 1030, 100, 815] },
];
const PI = Math.PI, ease = f => f <= 0 ? 0 : f >= 1 ? 1 : f * f * f * (f * (6 * f - 15) + 10);

// Signed distance to a flat outline.
function outline(p) { const n = p.length; return (x, y) => { let d = 1e9, s = 1; for (let i = 0, j = n - 1; i < n; j = i++) { const ex = p[j][0] - p[i][0], ey = p[j][1] - p[i][1], wx = x - p[i][0], wy = y - p[i][1], h = Math.min(1, Math.max(0, (wx * ex + wy * ey) / (ex * ex + ey * ey))), bx = wx - ex * h, by = wy - ey * h; d = Math.min(d, bx * bx + by * by); const c1 = y >= p[i][1], c2 = y < p[j][1], c3 = ex * wy > ey * wx; if (c1 && c2 && c3 || !c1 && !c2 && !c3) s = -s; } return s * Math.sqrt(d); }; }

function build(c, i) {
  const q = []; for (let k = 0; k < c.px.length; k += 2) q.push(at(c.px[k], c.px[k + 1]));
  const xs = q.map(p => p[0]), ys = q.map(p => p[1]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2, w = Math.max(...xs) - mx, h = Math.max(...ys) - my;
  const p = q.map(a => [a[0] - mx, a[1] - my]), sd = outline(p), SL = .66, N = 1 / Math.hypot(1, SL), R = .035, f = (x, y, z) => (sd(x, y) + Math.abs(z) / SL) * SL * N - R; // a ridge along the middle, like a cut stone
  let deep = 0; const balls = [], st = .22; for (let x = -w; x <= w; x += st) for (let y = -h; y <= h; y += st) { const d = -sd(x, y); if (d > .02) { deep = Math.max(deep, d); balls.push([x, y, Math.max(.12, d)]); } }
  const pot = new Pot(), cell = .05, D = deep * SL + .25, col = [...rgb(c.col), 1]; skin(pot, f, [-w - .2, -h - .2, -D], [w + .2, h + .2, D], cell, () => col);
  for (let i = 0; i < pot.n; i++) { const t = .9 - .42 * pot.nor[i * 3] + .34 * pot.nor[i * 3 + 1]; for (let j = 0; j < 3; j++) { const v = pot.col[i * 4 + j]; pot.col[i * 4 + j] = t < 1 ? v * t : v + (1 - v) * (t - 1) * .8; } } // every cut gets its own tone
  const geo = pot.build(), dark = rgb(c.col).map(v => v * .62), g = new THREE.Group(), inner = new THREE.Group();
  for (const m of [marker({ scale: .62, gap: .8, turn: c.turn ?? .06 }), ink({ w: .026, col: dark })]) inner.add(new THREE.Mesh(geo, m));
  const k = (FAR - c.z) / FAR; g.add(inner); g.position.set(MID[0] + (mx - MID[0]) * k, MID[1] + (my - MID[1]) * k, c.z); g.scale.setScalar(k); inner.rotation.y = c.yaw; g.updateMatrixWorld(true);
  // longest direction = the axis it spins around
  let far = 0, ax = V(0, 1, 0); for (const a of p) for (const b of p) { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (d > far) far = d, ax = V(a[0] - b[0], a[1] - b[1], 0).normalize(); }
  const E = new THREE.Euler(), Q = new THREE.Quaternion(), home = g.position.clone();
  const o = { ...c, g, tap: 99, balls: balls.map(b => ({ l: V(b[0], b[1], 0), c: V(), r: b[2] * k })), centre: home.clone(), view: [c.yaw * .9, 1.45, Math.max(h * 1.25, w * 1.15, 1.1) / .268 * 1.12 + D], az: [-1e9, 1e9], size: [w, h] };
  o.step = (t, dt) => { o.tap += dt; const s = ease(o.tap / 1.5) * 2 * PI, j = i * 1.9; inner.quaternion.setFromAxisAngle(ax, s).multiply(Q.setFromEuler(E.set(Math.sin(t * .5 + j) * .05, c.yaw + Math.sin(t * .37 + j) * .12, Math.sin(t * .43 + j * 2) * .025))); g.position.y = home.y + (t ? Math.sin(t * .6 + j) * .11 : 0); };
  o.sync = () => { inner.updateWorldMatrix(true, false); for (const b of o.balls) b.c.copy(b.l).applyMatrix4(inner.matrixWorld); };
  return o;
}
export const SHAPES = S.map((c, i) => () => build(c, i));
