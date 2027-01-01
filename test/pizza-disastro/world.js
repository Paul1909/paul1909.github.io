// The paper world: one long sheet with four stops: hotel, kitchen, castle, restaurant. Scenery lies flat like a drawing and folds up like a pop-up book.
import { THREE, INK, U, MAT, P, build, curve, ring, shape, slab, flat, disc, ball, box, cyl, rbox, pen, circ, spiral, word } from './ink.js';
import { WORDS } from './words.js';
let seed = 7; const rnd = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a); };
const ink = (pts, r, x = 0, y = 0, z = 0) => P(pen(pts, r), INK, x, y, z);
const PAPER = { on: false };
export const pops = [], clouds = [], suns = [];
export const scene = new THREE.Scene();
const pop = (g, x, z, y = 0) => { g.position.set(x, y, z); scene.add(g); pops.push(g); g.userData.up = 0; g.rotation.x = -Math.PI / 2; return g; };

{ // sky + ground
  const s = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), MAT.sky); s.frustumCulled = false; s.renderOrder = -10; scene.add(s);
  const q = new THREE.PlaneGeometry(420, 70).rotateX(-Math.PI / 2).translate(90, 0, 15), g = build([P(q, '#a7d872', 0, 0, 0, { flat: true })], { on: false, outline: false, mat: MAT.ground }); scene.add(g);
  const pts = []; for (let x = -120; x <= 300; x += 3) pts.push([x, rnd(-.05, .05), -20 + rnd(-.1, .1)]);
  scene.add(build([P(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 400, .075, 5), INK)], { outline: false }));
  const road = (x0, x1, z, w) => scene.add(build([P(new THREE.PlaneGeometry(x1 - x0, w).rotateX(-Math.PI / 2), '#e9d3a4', (x0 + x1) / 2, .008, z, { flat: true }), ink([[x0, .02, z - w / 2], [(x0 + x1) / 2, .02, z - w / 2 + .06], [x1, .02, z - w / 2]], .04), ink([[x0, .02, z + w / 2], [(x0 + x1) / 2, .02, z + w / 2 - .06], [x1, .02, z + w / 2]], .04),
    ...Array.from({ length: Math.floor((x1 - x0) / 2.4) }, (_, i) => ink([[x0 + 1 + i * 2.4, .02, z], [x0 + 2 + i * 2.4, .02, z]], .035))], PAPER));
  road(-34, 33, .8, 3); road(63, 190, .8, 3);
}
const tree = (h, c) => build([P(rbox(.34, h, .3, .08), '#a8683a', 0, h / 2, 0), P(slab(shape(ring([[0, -1.1], [.9, -.85], [1.25, 0], [.85, .85], [0, 1.25], [-.9, .9], [-1.2, .05], [-.9, -.8]])), .5, .2, 3), c, 0, h + .8, 0), ink([[-.5, h + .7, .48], [-.2, h + 1, .5], [.1, h + .7, .5]], .035), ink([[.3, h + .7, .48], [.6, h + 1, .5], [.85, h + .7, .48]], .035), ink([[-.1, h + .42, .48], [.16, h + .28, .5], [.44, h + .42, .48]], .035)], PAPER);
const bush = s => build([P(slab(shape(ring([[-1.1, .05], [-1, .6], [-.5, .75], [-.1, 1.05], [.5, .8], [1, .65], [1.1, .05], [0, .0]])), .4, .12, 2), '#5fb04c', 0, 0, 0, { s })], PAPER);
export const hillGeo = (w, h, d = .8) => slab(shape([...curve([[-w, 0], [-w * .8, h * .55], [-w * .35, h * .95], [.1 * w, h], [w * .6, h * .8], [w * .92, h * .35], [w, 0]], 14)]), d, .12, 3);
const GREENS = ['#5db84b', '#79c553', '#4aa860', '#9ccf4f'];
for (let x = -34; x < 190; x += rnd(2.6, 4.6)) {
  const z = rnd(-16, -7.5); if ([[-6.5, 7], [32, 64], [91, 107], [145, 158]].some(r => x > r[0] && x < r[1]) && z > -13.5) continue;
  pop(rnd() < .72 ? tree(rnd(1.2, 2.4), GREENS[rnd(4) | 0]) : bush(rnd(.9, 1.5)), x, z);
}
for (let x = -40; x < 200; x += rnd(13, 19)) pop(build([P(hillGeo(rnd(6, 10), rnd(2.2, 4.4), .4), '#a6d873')], PAPER), x, -18.4);
for (let x = -36; x < 196; x += rnd(8, 13)) {
  const s = rnd(.6, 1.05), c = build([P(slab(shape(ring([[-1.9, 0], [-1.75, .55], [-1.05, .6], [-.75, 1.15], [0, 1.25], [.5, .85], [1.15, .95], [1.75, .5], [1.8, .0], [0, -.14]])), .3, .12, 2), '#ffffff', 0, 0, 0, { s })], PAPER);
  c.position.set(x, rnd(5.6, 8.4), rnd(-17, -12)); c.userData.v = rnd(.1, .3); c.userData.y = c.position.y; scene.add(c); clouds.push(c);
}
function sun(x, y, z, s = 1) { // spiral eyes and squiggly rays, as drawn
  const g = new THREE.Group(), rays = new THREE.Group(), body = build([P(slab(shape(ring(circ(1, 16))), .3, .1, 3), '#ffd23f'), ...[-.34, .3].flatMap(a => [P(disc(.27), '#fff', a, .18, .26, { flat: true, on: true }), P(pen(spiral(.27), .035), INK, a, .18, .28)]), ink([[-.06, -.1, .28], [.04, -.18, .28], [-.05, -.22, .28]], .035), ink([[-.34, -.36, .28], [-.05, -.56, .28], [.3, -.36, .28]], .05)], PAPER);
  for (let i = 0; i < 11; i++) { const r = build([ink([[1.35, 0], [1.65, .14], [1.95, -.12], [2.3, .06]], .055)], { outline: false }); r.rotation.z = i / 11 * 6.283 + .1; rays.add(r); }
  g.add(rays, body); g.scale.setScalar(s); g.position.set(x, y, z); g.userData.rays = rays; g.userData.sun = true; g.userData.spin = 0; scene.add(g); suns.push(g); return g;
}
sun(8.6, 7.9, -13, .8); sun(66.5, 6.4, -11, .8); sun(109, 7.6, -11, .9); export const sunE = sun(159.5, 7.8, -9, .95);

const D = (w, h, x, y, z, c = '#bfe6f2') => [P(rbox(w, h, .08, .06), c, x, y, z)];
const cross = (w, h, x, y, z) => [ink([[x - w / 2, y, z], [x + w / 2, y, z]], .035), ink([[x, y - h / 2, z], [x, y + h / 2, z]], .035)];
const star = (x, y, z, r = .34) => P(slab(shape(Array.from({ length: 10 }, (_, i) => { const a = Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .45 : r; return [Math.cos(a) * q, Math.sin(a) * q]; })), .1, .03, 1), '#ffd321', x, y, z);
const awning = (n, y, z, w = .8) => Array.from({ length: n }, (_, i) => P(slab(shape([[-w / 2, .35], [w / 2, .35], [w / 2, -.2], [w * .31, -.4], [0, -.46], [-w * .31, -.4], [-w / 2, -.2]]), .1, .02, 1), i % 2 ? '#ffffff' : '#e8574a', (i - (n - 1) / 2) * w, y, z, { rx: .5 }));
// 1. The hotel: lies flat on the ground until somebody lifts it. Three balconies, one per friend.
export const hotel = new THREE.Group(); hotel.position.set(.2, 0, -5.8); scene.add(hotel);
export const BALC = [[-2.5, 3.02], [0, 3.02], [2.5, 3.02]];
hotel.add(build([P(rbox(8.4, 6.5, 2.4, .12), '#ffe3b8', 0, 3.25, 0), P(rbox(8.9, .4, 2.9, .1), '#e8574a', 0, 6.65, 0), P(rbox(4.9, 1.5, .24, .14), '#ffffff', 0, 7.7, .7), P(word(WORDS.hotel, 3.9, .08), INK, 0, 7.72, .83), ink([[-1.9, 6.95, .7], [-1.9, 6.8, .7]], .06), ink([[1.9, 6.95, .7], [1.9, 6.8, .7]], .06),
  ...BALC.flatMap(([x]) => [...D(1.5, 2.5, x, 4.35, 1.23), ...cross(1.5, 2.5, x, 4.35, 1.31)]), ...[-2.7, 2.7].flatMap(x => [...D(1.5, 1.3, x, 1.5, 1.23), ...cross(1.5, 1.3, x, 1.5, 1.31)]), P(rbox(1.5, 2.1, .1, .06), '#8a4b36', 0, 1.07, 1.23), P(ball(.07, 10, 8), INK, .5, 1.05, 1.32), ...awning(3, 2.45, 1.65, .72)], PAPER));
hotel.add(build(BALC.flatMap(([x]) => [P(rbox(2.05, .16, 1, .05), '#f2c48b', x, 2.92, 1.7), P(rbox(2.1, .11, .1, .04), '#ffffff', x, 3.72, 2.14), ...Array.from({ length: 8 }, (_, i) => ink([[x - .92 + i * .263, 3, 2.14], [x - .92 + i * .263, 3.68, 2.14]], .028))]), PAPER));
// 2. The kitchen: tiled wall, shelf, worktop, oven; the dining table is next door.
const tiles = []; for (let y = .9; y < 4; y += .62) tiles.push(ink([[-7.6, y, .16], [7.6, y, .16]], .014)); for (let x = -7.4; x < 7.6; x += .62) tiles.push(ink([[x, .3, .16], [x, 3.9, .16]], .014));
pop(build([P(rbox(15.6, 6.6, .25, .1), '#fdf3dd', 0, 3.3, 0), P(rbox(15.6, .2, .34, .05), '#e8574a', 0, 4.05, .02), ...tiles, ...D(2.3, 1.7, -3.2, 5.25, .15), ...cross(2.3, 1.7, -3.2, 5.25, .22), ink([[-.9, 5.9, .25], [4.9, 5.9, .25]], .05),
  ...[[0, .5, 1], [1.5, .42, .85], [2.9, .55, .7], [4.2, .4, 1]].flatMap(([x, r, l]) => [ink([[x, 5.9, .25], [x, 5.9 - l + .35, .25]], .05), P(cyl(r, r, .16, 24), '#9aa7b2', x, 5.55 - l + .35 - r * .6, .3, { rx: Math.PI / 2 })])], PAPER), 41.8, -2.9);
export const shelf = pop(build([P(rbox(.16, 4.1, 1, .04), '#d98b55', -1.72, 2.05, 0), P(rbox(.16, 4.1, 1, .04), '#d98b55', 1.72, 2.05, 0), P(rbox(3.4, 4, .1, .04), '#f7dcb4', 0, 2.05, -.42), ...[.14, 1.38, 2.62, 3.98].map(y => P(rbox(3.6, .14, 1.06, .04), '#d98b55', 0, y, 0)), P(word(WORDS.ketchup, 1.75, .04), INK, .55, 3.2, -.34), P(word(WORDS.sugar, 1.3, .04), INK, -.75, .8, -.34)], PAPER), 42.7, -1.1);
export const SPOT = { farina: [.55, 4.05, .1], ketchup: [-1.1, 2.69, .12], miele: [-.95, 1.45, .12], lumaca: [.7, 1.45, .2], zucchero: [.75, .21, .15] };
const tbl = (w, d, c = '#f2c48b') => [P(rbox(w, .18, d, .06), c, 0, 1.22, 0), ...[-1, 1].flatMap(a => [-1, 1].map(b => P(rbox(.2, 1.15, .2, .05), '#d98b55', a * (w / 2 - .25), .57, b * (d / 2 - .22))))];
pop(build(tbl(3.1, 1.9), PAPER), 39.1, .5);
export const oven = pop(build([P(slab(shape([...curve([[-1.85, 0], [-1.85, 1.9], [-1.5, 2.9], [-.7, 3.5], [0, 3.6], [.7, 3.5], [1.5, 2.9], [1.85, 1.9], [1.85, 0]], 12)]), 1.7, .15, 3), '#e9977a'), P(rbox(.9, 1.6, .9, .08), '#e9977a', 0, 4.1, -.1), P(rbox(1.15, .22, 1.1, .05), '#d9534a', 0, 4.95, -.1), P(rbox(3, .22, .5, .05), '#d9534a', 0, 1.02, 1.1),
  ...[[-1.4, .5], [-.6, .4], [.35, .55], [1.2, .42], [-1.45, 2.2], [1.4, 2.35], [-1, 3], [.9, 3.05], [0, 3.3]].map(([x, y]) => ink([[x - .2, y, 1.01], [x + .2, y, 1.01], [x + .2, y - .18, 1.01], [x - .2, y - .18, 1.01], [x - .2, y, 1.01]], .018))], PAPER), 46.9, -1.3);
const arch = (w, h) => shape([[-w, 0], ...curve([[-w, h * .45], [-w * .7, h * .85], [0, h], [w * .7, h * .85], [w, h * .45]], 12), [w, 0]]);
export const mouth = build([P(flat(arch(.98, 1.35)), '#3a2420', 0, 1.14, 1.02, { flat: true }), P(pen([[-.98, 1.14], [-.98, 1.74], [-.69, 2.29], [0, 2.49], [.69, 2.29], [.98, 1.74], [.98, 1.14]], .045), INK, 0, 0, 1.03)]); oven.add(mouth);
export const fire = new THREE.Group(); for (const [x, s, c] of [[-.5, .8, '#ff7a1f'], [.48, .85, '#ff7a1f'], [0, 1.1, '#ff5320'], [-.22, .65, '#ffd321'], [.25, .7, '#ffd321']]) { const f = build([P(flat(shape(ring([[0, 1], [.2, .55], [.33, .2], [.2, 0], [-.2, 0], [-.33, .2], [-.18, .6]]))), c, 0, 0, 0, { flat: true })]); f.position.set(x, 1.16, 1.05 + s * .01); f.userData.s = s; fire.add(f); } fire.visible = false; oven.add(fire);
pop(build([...tbl(3.3, 1.9, '#ffffff'), ...Array.from({ length: 5 }, (_, i) => P(box(.32, .02, 1.86), '#e8574a', -1.3 + i * .65, 1.315, 0, { flat: true }))], PAPER), 57.4, .2);
pop(build([P(rbox(.16, 5, .16, .05), '#d98b55', -4.6, 2.5, 0), P(rbox(.16, 5, .16, .05), '#d98b55', 4.6, 2.5, 0), ink(Array.from({ length: 9 }, (_, i) => [-4.6 + i * 1.15, 4.9 - Math.sin(i / 8 * Math.PI) * .9]), .03), ...Array.from({ length: 8 }, (_, i) => { const x = -4.05 + i * 1.157, y = 4.82 - Math.sin((i + .5) / 8 * Math.PI) * .9; return P(slab(shape([[-.27, .02], [.27, .02], [0, -.5]]), .04, .01, 1), ['#e8574a', '#ffffff', '#5fb04c'][i % 3], x, y, .02); })], PAPER), 57.4, -2.6);
// 3. Princess Ciquita's castle
const tower = (x, w, h, c, z = 0) => [P(rbox(w, h, 1.6, .08), c, x, h / 2, z), P(slab(shape([[-w * .72, 0], [w * .72, 0], [0, w * 1.35]]), 1.5, .08, 2), '#d977ad', x, h, z), ink([[x, h + w * 1.35, z], [x, h + w * 1.35 + .9, z]], .035), P(slab(shape([[0, 0], [.75, -.2], [0, -.42]]), .05, .01, 1), '#ffd321', x + .02, h + w * 1.35 + .88, z), P(flat(arch(.26, .85)), '#bfe6f2', x, h * .68, z + .9, { flat: true }), P(pen([[-.26, 0], [-.26, .38], [-.18, .72], [0, .85], [.18, .72], [.26, .38], [.26, 0], [-.26, 0]], .03), INK, x, h * .68, z + .91)];
export const castle = pop(build([...tower(-4.3, 2, 5.4, '#f3dff0'), ...tower(4.3, 2, 5.4, '#f3dff0'), ...tower(0, 2.4, 7.4, '#f8eaf5', -1), P(rbox(6.8, 4.3, 1.8, .06), '#fbeff7', 0, 2.15, .2), ...Array.from({ length: 6 }, (_, i) => P(rbox(.72, .6, 1.8, .05), '#fbeff7', -3 + i * 1.2, 4.5, .2)), P(rbox(3.6, .95, .16, .12), '#ffffff', 0, 3.62, 1.2), P(word(WORDS.ciquita, 3, .06), INK, 0, 3.62, 1.3),
  ...[-2.5, 2.5].flatMap(x => [P(flat(arch(.42, 1.3)), '#bfe6f2', x, 1.35, 1.16, { flat: true }), P(pen([[-.42, 0], [-.42, .6], [-.28, 1.1], [0, 1.3], [.28, 1.1], [.42, .6], [.42, 0], [-.42, 0]], .035), INK, x, 1.35, 1.18)]), P(flat(arch(1.05, 2.75)), '#3a2230', 0, .02, 1.16, { flat: true }), P(pen([[-1.05, 0], [-1.05, 1.24], [-.73, 2.34], [0, 2.75], [.73, 2.34], [1.05, 1.24], [1.05, 0]], .05), INK, 0, .02, 1.18)], PAPER), 99.2, -4.6);
export const gate = new THREE.Group(); gate.add(build([P(slab(arch(1, 2.68), .08, .02, 1), '#c9805a', 1, 0, 0), ...[.5, 1, 1.5].map(x => ink([[x, .05, .08], [x, 2.05, .08]], .024)), P(pen(circ(.16, 12), .035, true), INK, 1.62, 1.1, .12)], PAPER)); gate.position.set(-1, .03, 1.24); castle.add(gate);
// 4. The restaurant with the stars
pop(build([P(rbox(7.6, 4.3, 2.2, .12), '#e4dcf7', 0, 2.15, 0), P(rbox(8.1, .36, 2.6, .1), '#5b4a9a', 0, 4.4, 0), P(rbox(6, 1.95, .22, .14), '#ffffff', 0, 5.6, .7), P(word(WORDS.ristorante, 4.6, .07), INK, 0, 6.02, .83), P(word(WORDS.michelin, 3, .07), INK, 0, 5.16, .83), ...[-.95, 0, .95].map((x, i) => star(x, i === 1 ? 7.2 : 7.05, .7, .42)),
  ...[-2.5, 2.5].flatMap(x => [...D(1.9, 1.9, x, 1.75, 1.14, '#ffe9a8'), ...cross(1.9, 1.9, x, 1.75, 1.22)]), P(rbox(1.5, 2.7, .1, .06), '#5b4a9a', 0, 1.37, 1.13), P(ball(.08, 10, 8), '#ffd321', .5, 1.3, 1.24), ...awning(9, 3.25, 1.5)], PAPER), 151.2, -4.4);
pop(build([P(cyl(1.3, 1.3, .1, 32), '#ffffff', 0, 1.3, 0), P(new THREE.CylinderGeometry(1.3, 1.55, .85, 22, 1, true), '#ffffff', 0, .85, 0), P(cyl(.14, .4, .7, 14), '#5b4a9a', 0, .3, 0), ...Array.from({ length: 9 }, (_, i) => { const a = .2 + i / 8 * 2.75; return ink([[Math.cos(a) * 1.33, 1.2, Math.sin(a) * 1.33], [Math.cos(a) * 1.56, .46, Math.sin(a) * 1.56]], .02); })], PAPER), 151, .1);
for (const x of [145.9, 156.4]) pop(build([P(rbox(.16, 4, .16, .05), '#4d5a66', 0, 2, 0), P(rbox(.7, .6, .5, .15), '#ffe25a', 0, 4.2, 0), P(slab(shape([[-.5, 0], [.5, 0], [0, .45]]), .5, .04, 1), '#4d5a66', 0, 4.5, 0)], PAPER), x, -2.6);
{ // flowers and grass appear with the colours
  const col = ['#ff6fa3', '#ffffff', '#ffd23f', '#b07cf0', '#ff8a4c'];
  col.forEach((c, ci) => { const src = build([P(rbox(.06, .5, .05, .02), '#3c8f3f', 0, .25, 0, { flat: true }), ...Array.from({ length: 5 }, (_, i) => P(disc(.13, .13), c, Math.cos(i * 1.257) * .14, .58 + Math.sin(i * 1.257) * .14, .03, { flat: true })), P(disc(.085), ci === 2 ? '#e8574a' : '#ffb629', 0, .58, .045, { flat: true })]).fill.geometry;
    const im = new THREE.InstancedMesh(src, MAT.grow, 150), m = new THREE.Matrix4(); for (let i = 0; i < 150; i++) { const s = rnd(.7, 1.4), x = rnd(132, 172), z = rnd(-14, 7); m.makeScale(s, s, s); m.setPosition(x, 0, x > 145 && x < 157 && z > -3 && z < 3.4 ? z - 11 : z); im.setMatrixAt(i, m); } im.frustumCulled = false; scene.add(im); });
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
