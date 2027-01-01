// The tree itself. Measured from the drawing: 100 px on paper = 1 unit here, trunk in the middle.
import { THREE, V, INK, PAPER, Pot, skin, pen, land, strand, rgb, marker, ink, inked, cap, egg, blend, limb } from './sdf.js';

const PI2 = Math.PI * 2, tab = (t, y) => { if (y <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (y <= t[i][0]) { const [a, A] = t[i - 1], [b, B] = t[i], f = (y - a) / (b - a); return A + (B - A) * f; } return t.at(-1)[1]; };
const SIDE = [[-1, 7.6], [0, 6.5], [.5, 5.75], [1, 5.05], [1.5, 4.4], [2, 3.85], [2.5, 3.4], [3, 3.05], [3.6, 2.72], [4.2, 2.46], [5, 2.2], [6, 2.0], [7, 1.86], [8.2, 1.7], [10, 1.58], [13, 1.5]];
const FRONT = [[-1, 3.5], [0, 3.15], [.6, 2.9], [1.2, 2.72], [2, 2.5], [3, 2.28], [4, 2.1], [5, 1.96], [6, 1.86], [7, 1.77], [8.2, 1.66], [10, 1.56], [13, 1.5]];
const ROOTS = [[0, 1, 5], [Math.PI, 1, 5], [-2.02, .62, 9], [-1.1, .5, 9]]; // angle, size, sharpness
const LEDGES = [egg([.15, 8.62, 1.72], [.85, .15, .5], INK, { k: .3, rot: .12 }), egg([.3, 3.52, 2.2], [.62, .13, .52], INK, { k: .25, rot: .3 }), egg([.85, 2.28, 2.42], [.68, .13, .52], INK, { k: .25, rot: .1 })];
const MOUND = egg([-.45, -.1, 2.5], [2.75, 1.45, 1.35], INK, { k: .5 }), CAVE = egg([-.3, -.05, 3.75], [2.1, 1.28, 1.7], INK), HOLE = egg([0, 6.28, 2.0], [.42, .8, .75], INK);
export function trunk(x, y, z) {
  const r = Math.sqrt(x * x + z * z), a = Math.atan2(z, x), R1 = tab(SIDE, y), R0 = tab(FRONT, y); let w = 0;
  for (const [t, s, p] of ROOTS) { const c = Math.cos(a - t); if (c > 0) w += s * Math.pow(c, p * (1 + .8 * Math.max(0, 2.5 - y))); }
  let d = (r - R0 - (R1 - R0) * Math.min(1, w)) * .62 - .03 * Math.sin(a * 7 + y * .8);
  for (const p of [...LEDGES, MOUND]) { const e = p.d(x, y, z), h = p.k - Math.abs(d - e); d = Math.min(d, e); if (h > 0) d -= h * h / (4 * p.k); }
  return Math.max(d, -CAVE.d(x, y, z), -HOLE.d(x, y, z));
}
trunk.solid = (x, y, z) => trunk(x, y, z);
// Crown: a wide mushroom, a bit hollow underneath where the trunk goes in.
export const CROWN = { c: [-.2, 12.95, 0], r: [4.75, 3.5, 4.5] };
export function crown(x, y, z) { const X = (x - CROWN.c[0]) / 4.75, Z = z / 4.5; let Y = (y - 12.95) / 3.5; if (Y < 0) { const q = X * X / (X * X + Z * Z + .05); Y = (y - 12.95) / (2.5 + .95 * q * q); } return (Math.sqrt(X * X + Y * Y + Z * Z) - 1) * 3; }
export const front = (x, y, out = 0) => { const h = land(trunk, V(x, y, 9), V(0, 0, -1), 12, .8); return h ? h.z + out : 0; };
export const ledge = (x, y, out) => { const z = front(x, y) + out, h = land(trunk, V(x, y, z), V(0, -1, 0), 2, .6); return [x, h ? h.y : y - .3, z]; };
export const crownTop = (x, z) => { const X = (x + .2) / 4.75, Z = z / 4.5; return 12.95 + 3.5 * Math.sqrt(Math.max(0, 1 - X * X - Z * Z)); };

export function buildTree(scene) {
  const pot = new Pot(), P4 = [...PAPER, 0];
  skin(pot, trunk, [-7.9, -.5, -6.4], [7.9, 11, 4.6], .15, () => P4, false);
  // her bark lines, then a few more around the back
  const px = (...q) => { const o = []; for (let i = 0; i < q.length; i += 2) o.push([(q[i] - 730) / 100, (2110 - q[i + 1]) / 100]); return o; };
  const L = [px(595, 1122, 612, 1140, 640, 1155, 665, 1158), px(610, 1100, 640, 1128, 690, 1132), px(770, 1355, 790, 1360, 820, 1340, 870, 1327), px(775, 1368, 800, 1373, 830, 1350, 875, 1338), px(572, 1385, 568, 1440, 595, 1490, 600, 1533), px(603, 1385, 605, 1430, 628, 1480, 628, 1522), px(568, 1718, 592, 1760, 582, 1800, 588, 1845), px(593, 1712, 622, 1750, 612, 1800, 626, 1848), px(723, 1800, 760, 1780, 790, 1730, 820, 1690), px(745, 1815, 790, 1780, 810, 1740, 832, 1700), px(752, 1902, 790, 1905, 830, 1880, 872, 1874), px(740, 1930, 780, 1945, 820, 1925, 850, 1900, 882, 1896)];
  for (const l of L) pen(pot, trunk, l, .023, { at: [0, 0, 0], back: 9 });
  let s = 11; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  const done = []; for (let i = 0; i < 90 && done.length < 15; i++) { const a = -.3 - R() * 2.5, y = 1.5 + R() * 7.6, h = .4 + R() * .45; if (done.some(([b, z]) => Math.hypot((a - b) * 2.2, y - z) < 1.5)) continue; done.push([a, y]); const dir = [-Math.cos(a), -.05, -Math.sin(a)]; for (const o of [0, .22 + R() * .1]) pen(pot, trunk, [[o, y - h], [o + .12, y - h * .3], [o - .04, y + h * .3], [o + .08, y + h]], .028, { dir, back: 9 }); }
  // dashes around the hole, rims of hole and den
  const ring = (cx, cy, rx, ry, a0, a1, r) => { const p = []; for (let i = 0; i <= 8; i++) { const a = a0 + (a1 - a0) * i / 8; p.push([cx + Math.cos(a) * rx * (1 + .05 * Math.sin(a * 5)), cy + Math.sin(a) * ry]); } pen(pot, trunk, p, r, { back: 9 }); };
  for (let i = 0; i < 9; i++) ring(0, 6.28, .56, .93, i * .698, i * .698 + .5, .022); ring(0, 6.28, .415, .79, 0, 6.28, .03);
  const arch = []; for (let i = 0; i <= 24; i++) { const a = .02 + i / 24 * 3.1, x = -.3 + Math.cos(a) * 1.93, y = Math.max(.02, Math.sin(a) * 1.17); const h = front(x, y); arch.push(V(x, y, h + .01)); }
  pot.add(strand(arch, () => .035, 60, 5), INK, false);
  // scratchy strokes on the den's roof
  for (let i = 0; i < 46; i++) { const x = -2.75 + i * .105 + R() * .08, t = (x + .3) / 2.1, y0 = Math.abs(t) < 1 ? Math.sqrt(1 - t * t) * 1.2 + .05 : .05, y1 = y0 + .2 + R() * .32; if (x > 2) break; pen(pot, trunk, [[x, y0], [x + .12 + R() * .06, (y0 + y1) / 2], [x + .26, y1]], .02, { back: 9 }); }
  // dark fuzzy moss where the moles sit
  for (let i = 0; i < 190; i++) { const x = -2.6 - R() * 1.85, z = (R() - .5) * (x < -3.5 ? .6 : .3), h = land(trunk, V(x, 9, z), V(0, -1, 0), 12, .8); if (!h) continue; pot.add(strand([[h.x, h.y - .03, h.z], [h.x - .07, h.y + .05, h.z + z * .2], [h.x - .17, h.y + .02, h.z + z * .5]], f => .017 * (1 - f * .8), 4, 4), INK, false); }
  // where the trunk meets the paper
  let run = []; const flush = () => { if (run.length > 3) pot.add(strand(run, () => .034, run.length * 2, 5), INK, false); run = []; };
  for (let i = 0; i <= 260; i++) { const a = PI2 * i / 260 - 1.57, h = land(trunk, V(Math.cos(a) * 9, .03, Math.sin(a) * 9), V(-Math.cos(a), 0, -Math.sin(a)), 9, .7); if (h && CAVE.d(h.x, h.y, h.z) > .06) run.push(h); else flush(); } flush();
  // little scribbled shadows under those who stand on the ledges
  for (const [x, y] of [[0, 9.2], [.34, 4.05], [.85, 2.85]]) for (let i = 0; i < 9; i++) { const q = [], z0 = front(x, y); for (let j = 0; j <= 3; j++) { const h = land(trunk, V(x - .34 + i * .075 + j * .06, y, z0 + .5 - j * .11), V(0, -1, 0), 1.6, .6); if (h) q.push(h); } if (q.length > 2) pot.add(strand(q, .011, 6, 4), [.42, .4, .45], false); }
  const cv = [CAVE, HOLE].flatMap(e => [new THREE.Vector4(...(e === CAVE ? [-.3, -.05, 3.75] : [0, 6.28, 2.0]), 0), new THREE.Vector4(...(e === CAVE ? [2.1, 1.28, 1.7] : [.42, .8, .75]), 0)]);
  const g = pot.build(), tr = new THREE.Group(); tr.add(new THREE.Mesh(g, marker({ scale: .42, cave: cv })), new THREE.Mesh(g, ink({ w: .035 }))); scene.add(tr);

  // branches: forked ends, as drawn
  const bp = new Pot(), branch = (pts, rs, end, up = 0) => { const a = pts.at(-1), q = blend([limb(pts, rs, P4, { k: .06 }), cap(a, [a[0] + end * .24, a[1] + .15 + up, a[2]], .1, .07, P4, { k: .05 }), cap(a, [a[0] + end * .2, a[1] - .2 + up, a[2]], .1, .07, P4, { k: .05 })]); const x = pts.map(p => p[0]), y = pts.map(p => p[1]); skin(bp, q, [Math.min(...x) - .5, Math.min(...y) - .5, -.3], [Math.max(...x) + .5, Math.max(...y) + .6, .3], .055, () => P4); return q; };
  branch([[-1.5, 8.68, 0], [-2.2, 8.62, 0], [-2.86, 8.6, 0]], [.12, .11, .1], -1);
  const bb = branch([[-1.7, 6.82, 0], [-3, 6.78, 0], [-3.9, 6.78, 0]], [.11, .1, .09], -1);
  const sb = branch([[1.5, 9.28, 0], [2.6, 9.25, 0], [3.5, 9.35, 0], [4.15, 9.62, 0]], [.16, .15, .14, .11], 1, .08);
  for (const [x, y] of [[2, 9.3], [2.7, 9.24], [3.2, 9.32]]) pen(bp, sb, [[x, y], [x + .25, y - .01], [x + .4, y + .03]], .014, { back: 3 });
  const bg = bp.build(); scene.add(new THREE.Mesh(bg, marker({ scale: .7 })), new THREE.Mesh(bg, ink({ w: .026 })));

  // swing
  const sw = new THREE.Group(), sp = new Pot(), BR = [...rgb(0x3a2a24), .55], BK = [...INK, .95]; sw.position.set(0, 9.28, 0);
  for (const [x, x2, y] of [[2.2, 2.32, -.02], [4.0, 4.08, .22]]) {
    sp.add(strand([[x, y + .1, 0], [(x + x2) / 2, -1.8, .01], [x2, -3.62, 0]], () => .055, 10, 7), BR);
    sp.add(strand(Array.from({ length: 9 }, (_, i) => [x + (i % 2 ? .03 : -.03), y + .02 + Math.cos(i * .785) * .19, Math.sin(i * .785) * .19]), () => .045, 24, 6), BR);
    for (const d of [-1, 1]) sp.add(strand([[x, y - .16, .1], [x + d * .1, y - .26, .17], [x + d * .17, y - .42, .15]], f => .025 * (1 - .5 * f), 6, 5), BR);
  }
  const box = new THREE.SphereGeometry(1, 6, 4), seat = blend([cap([2.35, -3.72, -.16], [4.12, -3.72, -.16], .13, .13, BK, { k: .3 }), cap([2.35, -3.72, .16], [4.12, -3.72, .16], .13, .13, BK, { k: .3 })]);
  skin(sp, seat, [2, -4.1, -.6], [4.5, -3.4, .6], .07, () => BK); const sg = sp.build(); sw.add(new THREE.Mesh(sg, marker({ scale: 1 })), new THREE.Mesh(sg, ink({ w: .024 }))); scene.add(sw);

  // crown: hundreds of little ovals, like on paper
  const N = 2050, lg = leafGeo(), lf = new Float32Array(N * 4), mat = marker({ scale: .8, leaf: true }), ol = ink({ w: .03, leaf: true }), A = new THREE.InstancedMesh(lg, mat, N), m = new THREE.Matrix4(), q = new THREE.Quaternion(), q2 = new THREE.Quaternion(); let n = 0;
  for (let i = 0; i < N; i++) {
    const t = 1 - 2 * (i + .5) / N, a = i * 2.39996, rr = Math.sqrt(1 - t * t), d = V(Math.cos(a) * rr, t, Math.sin(a) * rr); d.x += (R() - .5) * .06; d.y += (R() - .5) * .06; d.normalize();
    let lo = 1, hi = 6; for (let k = 0; k < 14; k++) { const mid = (lo + hi) / 2; crown(CROWN.c[0] + d.x * mid, CROWN.c[1] + d.y * mid, d.z * mid) < 0 ? lo = mid : hi = mid; }
    const p = V(CROWN.c[0] + d.x * lo, CROWN.c[1] + d.y * lo, d.z * lo), e = .05, nn = V(crown(p.x + e, p.y, p.z) - crown(p.x - e, p.y, p.z), crown(p.x, p.y + e, p.z) - crown(p.x, p.y - e, p.z), crown(p.x, p.y, p.z + e) - crown(p.x, p.y, p.z - e)).normalize();
    if (Math.hypot(p.x, p.z) < 1.35 && p.y < 12) continue;
    q.setFromUnitVectors(V(0, 0, 1), nn); const up = V(0, 1, 0).applyQuaternion(q), want = V(0, 1, 0).addScaledVector(nn, -nn.y), ang = want.lengthSq() > .01 ? Math.atan2(V().crossVectors(up, want).dot(nn), up.dot(want)) : 0;
    q2.setFromAxisAngle(V(0, 0, 1), ang + (R() - .5) * 1.1 + Math.sin(p.x * 1.1 + p.y) * .35); q.multiply(q2); q2.setFromAxisAngle(V(1, 0, 0), -.28 + (R() - .5) * .3); q.multiply(q2);
    const k = .85 + R() * .4; m.compose(p, q, V(.2 * k * (.85 + R() * .3), .3 * k, .13)); A.setMatrixAt(n, m); lf.set([R(), .82 + .18 * Math.min(1, Math.max(0, (p.y - 9.4) / 4)) - (R() < .12 ? .1 : 0), 0, 0], n * 4); n++;
  }
  A.count = n; lg.setAttribute('leaf', new THREE.InstancedBufferAttribute(lf, 4)); A.frustumCulled = false; const B = new THREE.InstancedMesh(lg, ol, n); B.instanceMatrix = A.instanceMatrix; B.frustumCulled = false; scene.add(A, B);
const cp = new Pot(); skin(cp, (x, y, z) => crown(x, y, z) + .16, [-5.4, 8.9, -5], [5, 16.9, 5], .4, () => [.2, .18, .2, .8]); scene.add(new THREE.Mesh(cp.build(), marker({ scale: .8 })));

  return { swing: sw };
}
function leafGeo() { const g = new THREE.SphereGeometry(1, 12, 5, 0, Math.PI * 2, 0, Math.PI * .56); g.rotateX(Math.PI / 2); const n = g.attributes.position.count, F = THREE.Float32BufferAttribute, c = [], w = []; for (let i = 0; i < n; i++) { c.push(...PAPER, 0); w.push(1, 0, 0, 0); } g.setAttribute('sn', g.attributes.position.clone()); g.setAttribute('col', new F(c, 4)); g.setAttribute('bw', new F(w, 4)); return g; }

// Ears of wheat: [foot, bend, top of the stem, tip of the ear]
const Y = [...rgb(0xf3d21f), 1];
export function wheat(scene) {
  const S = [[[-6.9, 0, .5], [-6.85, 1.5, .6], [-6.75, 2.9, .6], [-6.05, 5.4, .7]], [[-6.7, 0, .7], [-6.2, 1.2, 1], [-5.4, 2.1, 1.3], [-4.35, 3.65, 1.5]], [[5.9, 0, 1.4], [5.3, 1.1, 1.5], [4.75, 2.05, 1.55], [4.0, 3.4, 1.6]], [[6.3, 0, .7], [6.35, .8, .8], [6.35, 1.6, .9], [6.5, 2.9, .9]],
    [[-5.4, 0, -3.4], [-5.7, 1.3, -3.5], [-5.8, 2.5, -3.7], [-5.3, 4.6, -4]], [[4.4, 0, -4.6], [4.8, 1.2, -4.7], [5.1, 2.3, -4.9], [5.1, 4.2, -5.2]], [[4.9, 0, -4.2], [5.6, .9, -4.2], [6.2, 1.7, -4.3], [7, 2.8, -4.3]], [[.3, 0, -5.9], [.2, 1, -6], [0, 2, -6.1], [-.6, 3.6, -6.2]]];
  const out = [], sg = new THREE.SphereGeometry(1, 9, 7);
  for (const [f, b, t, e] of S) {
    const p = new Pot(), rel = q => V(q[0] - f[0], q[1], q[2] - f[2]), T = rel(t), E = rel(e), ax = E.clone().sub(T), L = ax.length(), K = Math.round(L / .17); ax.normalize(); const sd = V(ax.y, -ax.x, 0).normalize();
    p.add(strand([rel(f), rel(b), T, T.clone().lerp(E, .5), E], f => .045 * (1 - .5 * f), 20, 6), INK, false);
    for (let i = 0; i < K; i++) { const u = i / K, s = i % 2 ? 1 : -1, k = (1 - .45 * u) * .9, c = T.clone().addScaledVector(ax, u * L).addScaledVector(sd, s * .1 * k); c.z += (i % 4 < 2 ? .05 : -.05); const dir = ax.clone().addScaledVector(sd, s * .45).normalize(); p.add(sg, Y, true, new THREE.Matrix4().compose(c.addScaledVector(dir, .1), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), dir), V(.095 * k, .23 * k, .085 * k))); }
    const g = inked(p.build(), { scale: 1.6, w: .022 }); g.position.set(f[0], 0, f[2]); scene.add(g); out.push(g);
  }
  return out;
}

// Paper floor with pencil-hatched shadows, and her signature.
export function floor(scene, blobs, sign) {
  const fl = new THREE.Mesh(new THREE.CircleGeometry(160, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(...PAPER) })); fl.rotation.x = -Math.PI / 2; scene.add(fl);
  const S = 1536, W = 26, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), k = S / W; let s = 5; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  const hit = (X, Z) => blobs.some(([a, b, r, q = r]) => ((X - a) / r) ** 2 + ((Z - b) / q) ** 2 < 1);
  x.strokeStyle = '#3c3742'; x.lineCap = 'round';
  for (let i = -W; i < W; i += .1) { let on = null; const j = (R() - .5) * .12; for (let t = -W; t < W; t += .07) { const X = t, Z = t * .55 + i + j, h = Math.abs(X) < W / 2 && Math.abs(Z) < W / 2 && hit(X + (R() - .5) * .25, Z + (R() - .5) * .25);
    if (h && !on) on = [X, Z]; else if (!h && on) { if (Math.hypot(X - on[0], Z - on[1]) > .2) { x.globalAlpha = .2 + R() * .22; x.lineWidth = 1.6 + R() * 1.5; x.beginPath(); x.moveTo((on[0] + W / 2) * k, (on[1] + W / 2) * k); x.lineTo((X + W / 2) * k, (Z + W / 2) * k); x.stroke(); } on = null; } } }
  const flat = (map, w, h, px, pz) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(px, .012, pz); m.renderOrder = -1; scene.add(m); return m; };
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; flat(t, W, W, 0, 0);
  sign.colorSpace = THREE.NoColorSpace; sign.anisotropy = 8; flat(sign, 6.6, 3.4, .3, 6.5).position.y = .016;
}
