// The paper world: one long sheet with five stops: wheat field, wise tree, the cat, the pig and the puddle, the stage. Scenery lies flat like a drawing and folds up like a pop-up book.
import { THREE, INK, U, MAT, P, build, curve, ring, shape, slab, flat, disc, ball, box, cyl, rbox, pen, circ, spiral, word } from './ink.js';
import { WORDS } from './words.js';
let seed = 7; const rnd = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a); };
const ink = (pts, r, x = 0, y = 0, z = 0) => P(pen(pts, r), INK, x, y, z);
const PAPER = { on: false };
export const pops = [], clouds = [], suns = [];
export const scene = new THREE.Scene(), wheatField = [];
const pop = (g, x, z, y = 0) => { g.position.set(x, y, z); scene.add(g); pops.push(g); g.userData.up = 0; g.rotation.x = -Math.PI / 2; return g; };
export const X = { field: 0, tree: 60, cat: 130, pig: 178, pool: 186, stage: 245 };

{ // sky + ground: gold for the wheat, green for the forest, grape for the danger, gold again
  const s = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), MAT.sky); s.frustumCulled = false; s.renderOrder = -10; scene.add(s);
  for (const [a, b, c] of [[-120, 30, '#f8dc3e'], [30, 95, '#cfe08a'], [95, 212, '#8f7ad6'], [212, 360, '#f8dc3e']]) scene.add(build([P(new THREE.PlaneGeometry(b - a, 70).rotateX(-Math.PI / 2).translate((a + b) / 2, 0, 15), c, 0, 0, 0, { flat: true })], { on: false, outline: false, mat: MAT.ground }));
  const pts = []; for (let x = -120; x <= 360; x += 3) pts.push([x, rnd(-.05, .05), -20 + rnd(-.1, .1)]);
  scene.add(build([P(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 460, .075, 5), INK)], { outline: false }));
}
const leafG = new THREE.CircleGeometry(1, 7), leaf = (rx, ry, c, x, y, z, rz) => P(leafG, c, x, y, z, { sx: rx, sy: ry, rz, flat: true });
// One ear of wheat, as in the first drawing: a thin stem and fat grains.
function ear(h, lean = .2, on = false) { const p = [], top = [lean, h], n = 5; for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const y = h - .1 - i * .15, x = lean * (y / h) ** 2; for (const [k, c, z] of [[1.28, INK, 0], [1, '#f4cf22', .012]]) p.push(leaf(.062 * k, .115 * k, c, x + s * .068, y, z, -s * .5)); } for (const [k, c, z] of [[1.28, INK, 0], [1, '#f4cf22', .012]]) p.push(leaf(.055 * k, .12 * k, c, top[0], top[1] + .08, z, 0)); return [ink([[0, 0], [lean * .25, h * .5], [lean * .8, h * .9]], .018), ...p]; }
const wheat = (x, z, h = rnd(1, 1.7)) => pop(build(ear(h, rnd(-.3, .3)), { on: false, outline: false }), x, z);
const tree = (h, c) => build([P(rbox(.34, h, .3, .08), '#a8683a', 0, h / 2, 0), P(slab(shape(ring([[0, -1.1], [.9, -.85], [1.25, 0], [.85, .85], [0, 1.25], [-.9, .9], [-1.2, .05], [-.9, -.8]])), .5, .2, 3), c, 0, h + .8, 0), ...[[-.5, .5], [.2, .9], [.5, .3], [-.3, 1.2], [.1, .1]].map(([x, y]) => P(pen(circ(.14, 8, .19), .025, true), INK, x, h + y + .1, .47))], PAPER);
const bush = s => build([P(slab(shape(ring([[-1.1, .05], [-1, .6], [-.5, .75], [-.1, 1.05], [.5, .8], [1, .65], [1.1, .05], [0, .0]])), .4, .12, 2), '#7ec35a', 0, 0, 0, { s })], PAPER);
const hillGeo = (w, h, d = .8) => slab(shape([...curve([[-w, 0], [-w * .8, h * .55], [-w * .35, h * .95], [.1 * w, h], [w * .6, h * .8], [w * .92, h * .35], [w, 0]], 14)]), d, .12, 3);
const GREENS = ['#5db84b', '#79c553', '#4aa860', '#9ccf4f'];
for (let x = 30; x < 93; x += rnd(2.2, 3.6)) { const z = rnd(-16, -8); if (x > 53 && x < 67 && z > -13) continue; pop(rnd() < .78 ? tree(rnd(1.4, 3), GREENS[rnd(4) | 0]) : bush(rnd(.9, 1.5)), x, z); }
for (let x = -28; x < 29; x += rnd(1.1, 2.1)) { const z = rnd(-9, .6); wheat(x, Math.abs(x) < 1.5 ? -3 : z); }
for (const [x, z] of [[-1.5, .5], [1.45, .25], [2.5, 1], [-2.7, .9]]) wheat(x, z, 1.5);
for (const [x, h] of [[-5.6, 2.3], [-4.9, 1.7], [5.7, 1.8], [6.4, 2.4], [-6.6, 1.5], [7.2, 1.6]]) wheat(X.tree + x, 1.4 + rnd(-.5, .8), h);
for (let x = 219; x < 272; x += rnd(1.6, 2.8)) { const z = rnd(-12, 1); wheat(x, Math.abs(x - X.stage) < 9 ? -9.5 : z); }
for (let x = -44; x < 95; x += rnd(13, 19)) pop(build([P(hillGeo(rnd(6, 10), rnd(2, 3.6), .4), x < 28 ? '#f3c433' : '#a6d873')], PAPER), x, -18.4);
for (let x = 216; x < 278; x += rnd(13, 19)) pop(build([P(hillGeo(rnd(6, 10), rnd(2, 3.2), .4), '#f3c433')], PAPER), x, -18.4);
const cloudAt = (g, x, x0, y = rnd(6, 9)) => { g.position.set(x, y, rnd(-17, -12)); g.userData.v = rnd(.1, .3); g.userData.y = y; g.userData.x0 = x0; scene.add(g); clouds.push(g); };
for (const [x0, a, b] of [[0, -34, 36], [60, 32, 92], [X.stage, 216, 276]]) for (let x = a; x < b; x += rnd(9, 14)) cloudAt(build([P(slab(shape(ring([[-1.9, 0], [-1.75, .55], [-1.05, .6], [-.75, 1.15], [0, 1.25], [.5, .85], [1.15, .95], [1.75, .5], [1.8, .0], [0, -.14]])), .3, .12, 2), '#ffffff', 0, 0, 0, { s: rnd(.6, 1.05) })], PAPER), x, x0);
for (let x = 100; x < 212; x += rnd(5, 9)) cloudAt(build(rnd() < .5 ? [ink(spiral(rnd(.5, .9)).map(p => [...p, 0]), .05)] : [P(slab(shape(Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 6.283, r = i % 2 ? .16 : .5; return [Math.cos(a) * r, Math.sin(a) * r]; })), .06, .02, 1), '#6b5bc4')], { on: true }), x, 155, rnd(5, 11));
function sun(x, y, z, s = 1) { // the big plain sun of the first drawing, with the felt-tip strokes
  const g = new THREE.Group(), rays = new THREE.Group(), body = build([P(new THREE.CylinderGeometry(1, 1, .3, 44).rotateX(Math.PI / 2), '#ffe11a'), ...[-.62, -.3, .02, .34, .64].map((a, i) => ink([[a, -Math.sqrt(1 - a * a) * .8, .2], [a + .05, 0, .2], [a, Math.sqrt(1 - a * a) * .8, .2]], .012))], PAPER);
  for (let i = 0; i < 16; i++) { const r = build([P(slab(shape([[1.18, -.05], [1.18, .05], [i % 2 ? 1.5 : 1.75, 0]]), .08, .02, 1), '#ffe11a')], PAPER); r.rotation.z = i / 16 * 6.283; rays.add(r); }
  g.add(rays, body); g.scale.setScalar(s); g.position.set(x, y, z); g.userData.rays = rays; g.userData.sun = true; g.userData.spin = 0; scene.add(g); suns.push(g); return g;
}
export const sole = sun(3.4, 6.3, -7, 1.75); sun(X.tree + 12, 11, -14, 1.6); sun(X.stage - 11, 9.5, -14, 1.6);

// 2. The wise tree. Black and white, as she drew it: only the animals have colours.
export const albero = pop((() => {
  const g = new THREE.Group(), T = [[-3.6, 0], [-2.5, .8], [-1.75, 2], [-1.4, 3.6], [-1.22, 5.2], [-1.15, 6.9]];
  const wob = (x, y, s = 1) => ink([[x, y + .5 * s, .78], [x + .1 * s, y + .2 * s, .78], [x - .03 * s, y - .1 * s, .78], [x + .08 * s, y - .45 * s, .78]], .022), br = (x0, x1, y, r = .11) => [P(pen([[x0, y, 0], [(x0 + x1) / 2, y + .05, 0], [x1, y - .02, 0]], r), '#ffffff'), P(pen([[x1, y, 0], [x1 + Math.sign(x1 - x0) * .3, y + .24, 0]], r * .8), '#ffffff'), P(pen([[x1, y, 0], [x1 + Math.sign(x1 - x0) * .28, y - .2, 0]], r * .7), '#ffffff')];
  g.add(build([...br(-.8, -2.9, 5.75), ...br(-.9, -3.2, 4.35), ...br(.8, 4.7, 6.35, .13), P(slab(shape([...curve(T, 12), ...curve(T.map(p => [-p[0], p[1]]).reverse(), 12)]), 1.1, .2, 4), '#ffffff'),
    P(flat(shape(ring(circ(.36, 12, .56)))), '#26212e', .05, 4.0, .77, { flat: true }), P(pen(circ(.48, 12, .7), .025, true), INK, .05, 4.0, .78), P(pen(circ(.37, 12, .57), .035, true), INK, .05, 4.0, .79), wob(-.95, 4.9), wob(.85, 5.0, .8), wob(-1.1, 2.9), wob(1.0, 3.2), wob(-1.35, 1.6), wob(1.5, 1.5, .8), wob(-.6, 1.9, .7),
    P(flat(shape([...curve([[-1.7, .02], [-1.3, .6], [-.3, 1.02], [.8, .9], [1.6, .4], [1.9, .02]], 12)])), '#26212e', 0, 0, .8, { flat: true }), P(pen([[-1.7, .02, 0], [-1.3, .6, 0], [-.3, 1.02, 0], [.8, .9, 0], [1.6, .4, 0], [1.9, .02, 0]], .045), INK, 0, 0, .82)], PAPER));
  return g; })(), X.tree, -3.2);
export const chioma = new THREE.Group(); chioma.position.y = 9.25; albero.add(chioma);
{ const rx = 4.1, ry = 2.75, rz = 2.1, p = [P(ball(1, 30, 20), '#ffffff', 0, 0, 0, { sx: rx, sy: ry, sz: rz })], N = 620, rg = new THREE.RingGeometry(.78, 1, 9), n = new THREE.Vector3(), q = new THREE.Quaternion(), zz = new THREE.Vector3(0, 0, 1), e = new THREE.Euler();
  for (let i = 0; i < N; i++) { const v = 1 - 2 * (i + .5) / N, a = i * 2.39996 + rnd(.3), r = Math.sqrt(1 - v * v); n.set(Math.cos(a) * r, v, Math.sin(a) * r); if (n.z < -.25) continue; const k = 1.02 + rnd(.05), x = n.x * rx * k, y = n.y * ry * k, z = n.z * rz * k; n.set(n.x / rx, n.y / ry, n.z / rz).normalize(); q.setFromUnitVectors(zz, n); e.setFromQuaternion(q); const w = rnd(.19, .27); p.push(P(rg, INK, x, y, z, { rx: e.x, ry: e.y, rz: e.z + rnd(-.5, .5), sx: w, sy: w * rnd(1.2, 1.7), flat: true })); }
  chioma.add(build(p, PAPER)); }
export const swingAt = [3.05, 6.3, .1]; // on the right branch
// 3-4. The world of danger: bare trees, thorns, mushrooms and eyes in the dark
const bare = (h, s) => build([P(pen([[0, 0, 0], [s * .1, h * .4, 0], [-s * .1, h * .75, 0], [s * .2, h, 0]], .16), '#4b3d80'), ...[[.45, .9, .8], [.6, -.9, .9], [.78, .7, .5]].map(([y, d, l]) => P(pen([[0, h * y, 0], [d * s * .5, h * y + l * .6, 0], [d * s, h * y + l * .7, 0], [d * s * 1.1, h * y + l * 1.2, 0]], .085), '#4b3d80'))]);
const thorn = s => build([...[-.8, -.35, .1, .5, .85].map((x, i) => P(slab(shape([[x - .2, 0], [x + .2, 0], [x + (i - 2) * .16, .7 + (i % 2) * .5]]), .16, .04, 1), i % 2 ? '#6b4fc0' : '#5840a6', 0, 0, i * .04, { s }))]);
const occhi = () => build([P(slab(shape(ring([[-1, .05], [-.9, .7], [-.3, 1], [.3, .95], [.9, .65], [1, .05]])), .3, .1, 2), '#2c2358'), ...[-.3, .3].flatMap(x => [P(disc(.17, .2), '#f7e94b', x, .58, .27, { flat: true }), P(disc(.05, .15), '#1b1a24', x, .58, .28, { flat: true })])]);
const mini = (k, c) => build([P(cyl(.1, .14, .5, 10), '#e9e2ff', 0, .25, 0, { s: k }), P(new THREE.SphereGeometry(.42, 18, 8, 0, 6.2832, 0, Math.PI / 2), c, 0, .42 * k, 0, { s: k, sy: .8 })]);
for (let x = 100; x < 210; x += rnd(1.9, 3.3)) { const z = rnd(-14, -5.5), r = rnd(); if (x > 121 && x < 140 && z > -9) continue; pop(r < .36 ? bare(rnd(2.6, 5), rnd() < .5 ? -1 : 1) : r < .62 ? thorn(rnd(.8, 1.7)) : r < .8 ? occhi() : mini(rnd(1, 2), ['#dc2430', '#e05ab4', '#3fb6a8'][rnd(3) | 0]), x, z); }
// the puddle
export const pozza = new THREE.Group(); { const o = ring([[-2.1, .1], [-1.5, .75], [-.3, .95], [.9, .8], [1.9, .45], [2.2, -.15], [1.3, -.75], [0, -.9], [-1.2, -.75], [-2, -.4]]); pozza.add(build([P(flat(shape(o)), '#3c9be0', 0, 0, 0, { rx: -Math.PI / 2, flat: true }), P(pen(o.map(p => [p.x, p.y, 0]), .05, true), INK, 0, .01, 0, { rx: -Math.PI / 2 }), ...[[-.9, .2, .6], [.5, -.3, .5], [.9, .35, .35]].map(([x, z, w]) => P(pen([[x - w, .02, z], [x, .02, z + .07], [x + w, .02, z]], .025), '#d8f1ff'))], { outline: false })); } pozza.position.set(X.pool, .03, .6); scene.add(pozza);
// the hole in the sky, back to the real world
export const buco = new THREE.Group(); { const o = ring([[-3.3, .1], [-2.6, 1.9], [-.7, 2.7], [1.5, 2.5], [3.1, 1.3], [3.4, -.4], [2.3, -1.9], [.2, -2.5], [-2, -2.1], [-3.2, -1.1]]); buco.add(build([P(flat(shape(o)), '#bfe9fb', 0, 0, 0, { flat: true }), P(flat(shape(ring([[-2.4, .1], [-1.7, 1.3], [0, 1.8], [1.7, 1.2], [2.3, 0], [1.4, -1.3], [0, -1.6], [-1.5, -1.3]]))), '#fff3b0', .1, .1, .02, { flat: true }), P(pen(o.map(p => [p.x, p.y, 0]), .09, true), INK, 0, 0, .03)], { outline: false })); buco.add(build([P(slab(shape(ring([[-3.5, -.9], [-3.0, -.2], [-2.3, -.55], [-1.6, .05], [-.7, -.4], [.1, .1], [1, -.35], [1.8, .1], [2.6, -.45], [3.3, -.2], [3.6, -1], [2.4, -2.4], [0, -2.9], [-2.3, -2.5]])), .4, .15, 3), '#ffffff', 0, 0, 1.0)])); } buco.position.set(X.pool, 14.5, -1.6); scene.add(buco);
// 5. The stage
export const palco = pop(build([P(rbox(9.6, 1, 4.2, .1), '#35b4ec', 0, .5, 0), P(rbox(9.9, .16, 4.5, .05), '#ffffff', 0, 1.03, 0), ...Array.from({ length: 9 }, (_, i) => P(slab(shape(ring(circ(.24, 10))), .05, .03, 1), ['#d8303a', '#f9d933', '#ee5a9a', '#7fd06a'][i % 4], -4 + i, .48, 2.14)), ...[-1, 1].flatMap(s => [P(rbox(.2, 7.6, .2, .05), '#8d93a3', s * 4.6, 4.7, -1.5), P(rbox(1.3, 1.9, 1, .08), '#2a2733', s * 4.1, 2.05, .2), P(disc(.42), '#8d93a3', s * 4.1, 1.72, .72, { flat: true }), P(pen(circ(.43, 14), .035, true), INK, s * 4.1, 1.72, .74), P(disc(.24), '#8d93a3', s * 4.1, 2.5, .72, { flat: true }), P(pen(circ(.25, 12), .035, true), INK, s * 4.1, 2.5, .74)]), P(rbox(9.4, .22, .22, .05), '#8d93a3', 0, 8.4, -1.5), ...[-3, -1, 1, 3].flatMap(x => [P(cyl(.2, .36, .6, 14), '#f9d933', x, 8.05, -1.3, { rx: -.5 })])], PAPER), X.stage, -3.4);
export const insegna = build([P(rbox(8.2, 1.35, .2, .14), '#ffffff', 0, 0, 0), P(word(WORDS.rockstar, 4.1, .08), INK, -1.75, .02, .13), P(word(WORDS.azzura, 2.9, .08), INK, 2.25, .0, .13)], PAPER); insegna.position.set(0, 9.2, -1.3); insegna.visible = false; palco.add(insegna);
{ // the wheat grows with the colours
  const src = build(ear(1.25, .22), { outline: false }).fill.geometry; for (const [cx, n, hw] of [[0, 430, 25], [X.stage, 300, 26]]) { const im = new THREE.InstancedMesh(src, MAT.grow, n), m = new THREE.Matrix4(); for (let i = 0; i < n; i++) { const s = rnd(.75, 1.35); let x = rnd(-hw, hw), z = rnd(-14, 1.4); if (cx ? Math.abs(x) < 9.5 && z > -7 : Math.abs(x) < 1.2 && z > -2) z = -8 - rnd(6); m.makeScale(rnd() < .5 ? s : s * 1.1, s, s); m.setPosition(cx + x, 0, z); im.setMatrixAt(i, m); } im.frustumCulled = false; im.userData.cx = cx; scene.add(im); wheatField.push(im); }
}
// Crumbs and confetti
const N = 220, bits = Array.from({ length: N }, () => ({ l: 0 })), hide = new THREE.Matrix4().makeScale(0, 0, 0), bm = new THREE.InstancedMesh(new THREE.BoxGeometry(.16, .16, .05), new THREE.MeshBasicMaterial({ color: 0xffffff }), N);
bm.frustumCulled = false; for (let i = 0; i < N; i++) { bm.setMatrixAt(i, hide); bm.setColorAt(i, new THREE.Color('#fff')); } scene.add(bm);
let bi = 0; const C = new THREE.Color(), O = new THREE.Object3D();
export function burst(x, y, z, n, cols, { v = 5, up = 3, s = 1, g = 12, life = 1.4 } = {}) {
  for (let i = 0; i < n; i++) { const b = bits[bi], a = Math.random() * 6.283, e = Math.random(); Object.assign(b, { x, y, z, vx: Math.cos(a) * v * e, vy: up + Math.random() * v, vz: Math.sin(a) * v * e * .6, l: life * (.6 + Math.random() * .7), r: Math.random() * 6, w: (Math.random() - .5) * 14, s: s * (.5 + Math.random()), g }); bm.setColorAt(bi, C.set(cols[i % cols.length])); bi = (bi + 1) % N; }
  bm.instanceColor.needsUpdate = true;
}
export function updateBits(dt) {
  let any = false; for (let i = 0; i < N; i++) { const b = bits[i]; if (b.l <= 0) continue; any = true; b.l -= dt; b.vy -= b.g * dt; if (b.g < 6) { b.vy = Math.max(b.vy, -2.2); b.vx *= .98; b.vz *= .98; } b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.r += b.w * dt; if (b.y < .05) { b.y = .05; b.vy *= -.35; b.vx *= .6; b.vz *= .6; b.w *= .5; }
    O.position.set(b.x, b.y, b.z); O.rotation.set(b.r, b.r * .7, b.r * .4); O.scale.setScalar(b.l > 0 ? b.s * Math.min(1, b.l * 3) : 0); O.updateMatrix(); bm.setMatrixAt(i, O.matrix); }
  if (any) bm.instanceMatrix.needsUpdate = true;
}
