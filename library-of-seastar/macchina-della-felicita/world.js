// The paper world: one long sheet with five stops. Scenery lies flat like a drawing and folds up like a pop-up book.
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
  const q = new THREE.PlaneGeometry(420, 70).rotateX(-Math.PI / 2).translate(90, 0, 15), g = build([P(q, '#8fce62', 0, 0, 0, { flat: true })], { on: false, outline: false, mat: MAT.ground }); scene.add(g);
  const pts = []; for (let x = -120; x <= 300; x += 3) pts.push([x, rnd(-.05, .05), -20 + rnd(-.1, .1)]);
  scene.add(build([P(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 400, .075, 5), INK)], { outline: false }));
  const road = (x0, x1, z, w) => scene.add(build([P(new THREE.PlaneGeometry(x1 - x0, w).rotateX(-Math.PI / 2), '#e9d3a4', (x0 + x1) / 2, .008, z, { flat: true }), ink([[x0, .02, z - w / 2], [(x0 + x1) / 2, .02, z - w / 2 + .06], [x1, .02, z - w / 2]], .04), ink([[x0, .02, z + w / 2], [(x0 + x1) / 2, .02, z + w / 2 - .06], [x1, .02, z + w / 2]], .04),
    ...Array.from({ length: Math.floor((x1 - x0) / 2.4) }, (_, i) => ink([[x0 + 1 + i * 2.4, .02, z], [x0 + 2 + i * 2.4, .02, z]], .035))], PAPER));
  road(-30, 60, 0, 2.6); road(96, 136, 0, 2.6);
}
const tree = (h, c) => build([P(rbox(.34, h, .3, .08), '#a8683a', 0, h / 2, 0), P(slab(shape(ring([[0, -1.1], [.9, -.85], [1.25, 0], [.85, .85], [0, 1.25], [-.9, .9], [-1.2, .05], [-.9, -.8]])), .5, .2, 3), c, 0, h + .8, 0), ink([[-.5, h + .7, .48], [-.2, h + 1, .5], [.1, h + .7, .5]], .035), ink([[.3, h + .7, .48], [.6, h + 1, .5], [.85, h + .7, .48]], .035), ink([[-.1, h + .42, .48], [.16, h + .28, .5], [.44, h + .42, .48]], .035)], PAPER);
const bush = s => build([P(slab(shape(ring([[-1.1, .05], [-1, .6], [-.5, .75], [-.1, 1.05], [.5, .8], [1, .65], [1.1, .05], [0, .0]])), .4, .12, 2), '#5fb04c', 0, 0, 0, { s })], PAPER);
export const hillGeo = (w, h, d = .8) => slab(shape([...curve([[-w, 0], [-w * .8, h * .55], [-w * .35, h * .95], [.1 * w, h], [w * .6, h * .8], [w * .92, h * .35], [w, 0]], 14)]), d, .12, 3);
const GREENS = ['#5db84b', '#79c553', '#4aa860', '#9ccf4f'];
for (let x = -34; x < 190; x += rnd(2.6, 4.6)) {
  const z = rnd(-16, -7.5); if ([[9, 21], [53, 60], [67, 79], [146, 170]].some(r => x > r[0] && x < r[1]) && z > -13) continue;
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
sun(8.6, 5.3, -11, .75); sun(47.5, 6.1, -11, .8); sun(83.4, 6.6, -11, .9); sun(126.5, 7.2, -11, .9); export const sunE = sun(146.6, 7.2, -9, 1);
// the hatched tile that floats in the sky of the comic
export const tile = build([P(slab(shape([[-1.5, -.45], [1.1, -.45], [1.7, .45], [-.7, .45]]), .14, .03, 1), '#3f6fd1'), ...[-.75, -.35, .05, .45, .85].map(x => ink([[x - .1, -.25, .12], [x + .22, .25, .12]], .045))], PAPER); tile.position.set(151.5, 6.2, -6); scene.add(tile);

// 1. Restaurant "A"
const D = (w, h, x, y, z, c = '#bfe6f2') => [P(rbox(w, h, .08, .06), c, x, y, z)];
export const resto = pop(build([P(rbox(6.4, 4.2, 2.6, .12), '#ffe9c2', 0, 2.1, 0), P(rbox(6.9, .4, 3, .1), '#e8574a', 0, 4.35, 0), ...D(1.7, 1.5, -1.95, 1.9, 1.34), ink([[-2.8, 1.9, 1.42], [-1.1, 1.9, 1.42]], .04), ink([[-1.95, 1.15, 1.42], [-1.95, 2.65, 1.42]], .04),
  ...Array.from({ length: 8 }, (_, i) => P(slab(shape([[-.4, .35], [.4, .35], [.4, -.2], [.25, -.4], [0, -.46], [-.25, -.4], [-.4, -.2]]), .1, .02, 1), i % 2 ? '#ffffff' : '#e8574a', -2.8 + i * .8, 3.1, 1.75, { rx: .5 })),
  P(rbox(4.5, 1.0, .2, .1), '#ffffff', -.5, 5.2, .9), P(word(WORDS.ristorante, 3.9, .08), INK, -.5, 5.2, 1.02),
  P(rbox(1.5, 1.7, .22, .2), '#ffd84a', 2.75, 5.65, .9), P(word(WORDS.A, .85, .08), INK, 2.75, 5.65, 1.03), P(rbox(1.35, 2.5, .1, .06), '#7c3b2b', 1.5, 1.27, 1.3)], PAPER), 15.4, -3);
export const door = new THREE.Group(); door.add(build([P(rbox(1.3, 2.45, .1, .06), '#59b3a6', .65, 0, 0), P(rbox(.7, .8, .04, .05), '#dff4fa', .65, .45, .07), P(ball(.08, 10, 8), INK, 1.1, -.2, .12)], PAPER)); door.position.set(.85, 1.27, 1.42); resto.add(door);
// 2. Park gate
pop(build([P(rbox(.5, 4.2, .5, .08), '#d98b55', -2.3, 2.1, 0), P(rbox(.5, 4.2, .5, .08), '#d98b55', 2.3, 2.1, 0), P(ball(.38), '#ffd23f', -2.3, 4.5, 0), P(ball(.38), '#ffd23f', 2.3, 4.5, 0), P(rbox(4.6, 1.25, .25, .12), '#ffffff', 0, 3.75, .1), P(word(WORDS.parco2, 3.2, .08), INK, 0, 3.75, .25)], PAPER), 54, -2.2);
for (const s of [-1, 1]) for (let i = 0; i < 6; i++) pop(build([P(rbox(.26, 1.3, .16, .06), '#f2c48b', 0, .65, 0), P(rbox(1.05, .13, .1, .03), '#f2c48b', 0, .85, -.08)], PAPER), 54 + s * (3.2 + i), -2.3);
// 3. Elephant slide (the trunk is the slide)
export const eleph = pop((() => {
  const c = '#a9b9dc', d = '#8ea2cf', g = new THREE.Group();
  g.add(build([P(rbox(.75, 2.6, 1, .2), c, -1.5, 1.3, 0), P(rbox(.75, 2.6, 1, .2), c, .35, 1.3, 0), P(rbox(3.3, .35, 1.9, .1), '#f59a3c', -.55, 2.5, 0),
    P(slab(shape(ring(circ(1.72, 20, 1.62))), 1, .3, 4), c, -.5, 4.25, 0), P(rbox(4.2, .42, 2, .12), '#e8574a', -.5, 6.15, 0),
    P(slab(shape(ring([[0, 1.1], [.25, 0], [-.1, -1.15], [-.8, -.9], [-1.15, .1], [-.85, .95]])), .2, .1, 3), d, -2.35, 4.4, .45, { ry: .35 }),
    P(disc(.95, 1.0), '#7c0e17', -.6, 3.95, .83, { flat: true, on: true }), P(pen(circ(.97, 20, 1.02), .06, true), INK, -.6, 3.95, .84), ...[-1.05, .1].flatMap(x => [P(disc(.2, .24), '#fff', x, 5.3, .84, { flat: true, on: true }), P(disc(.1, .13), INK, x + .05, 5.28, .86, { flat: true }), P(pen(circ(.21, 12, .25), .03, true), INK, x, 5.3, .86)])], PAPER));
  const top = [[.9, 4.1], [1.9, 3.9], [2.7, 2.9], [3.5, 1.6], [4.6, .75], [5.8, .55]], bot = top.map(([x, y], i) => [x - .25 - (i < 4 ? .3 : 0), y - .75 + (i > 3 ? .3 : 0)]).reverse();
  g.add(build([P(slab(shape([...curve(top, 12), ...curve(bot, 12)]), 1.3, .12, 3), c), ...[[1.55, 3.75], [2.35, 2.95], [3.05, 1.9], [3.9, 1.0]].map(([x, y]) => ink([[x - .15, y - .1, .72], [x + .02, y - .38, .72]], .04)), P(slab(shape([...curve(top, 12), ...curve(top.map(p => [p[0] + .02, p[1] + .32]).reverse(), 12)]), .14, .03, 1), d, 0, 0, .68)], PAPER));
  return g; })(), 73.2, -1.2);
export const TRUNK = [[.9, 4.1], [1.9, 3.9], [2.7, 2.9], [3.5, 1.6], [4.6, .75], [5.9, .5]].map(p => [p[0] + 73.2, p[1]]);
pop(build([P(rbox(.18, 3.6, .18, .05), '#e8574a', -1.9, 1.8, 0, { rz: -.16 }), P(rbox(.18, 3.6, .18, .05), '#e8574a', 1.9, 1.8, 0, { rz: .16 }), P(rbox(3.6, .18, .18, .05), '#e8574a', 0, 3.5, 0), ink([[-.5, 3.4], [-.5, 1]], .03), ink([[.5, 3.4], [.5, 1]], .03), P(rbox(1.3, .14, .6, .04), '#ffd23f', 0, 1, 0)], PAPER), 86.5, -6);
// 4. The street
for (const [x, h, c, r] of [[101, 4.4, '#ffd9c7', '#e8574a'], [106.6, 5.6, '#fff0b8', '#5a8fd6'], [112.4, 4.2, '#d8eeda', '#e8574a'], [118, 5.2, '#e7dcf6', '#4aa79b'], [123.6, 4.4, '#ffe3ba', '#5a8fd6']])
  pop(build([P(rbox(4.2, h, 2, .1), c, 0, h / 2, 0), P(slab(shape([[-2.5, 0], [2.5, 0], [1.5, 1.5], [-1.5, 1.5]]), 2.1, .1, 2), r, 0, h, 0), ...D(.95, 1.9, -1, .97, 1.05, '#a8683a'), ...D(1.1, 1.1, .85, 1.55, 1.05), ...(h > 5 ? [...D(1, 1, -1, 3.6, 1.05), ...D(1, 1, .85, 3.6, 1.05)] : D(1.1, .9, 0, 3.25, 1.05)), ink([[.3, 1.55, 1.14], [1.4, 1.55, 1.14]], .035), ink([[.85, 1.05, 1.14], [.85, 2.1, 1.14]], .035)], PAPER), x, -5.4);
for (const x of [103.8, 115.2]) pop(build([P(rbox(.16, 4, .16, .05), '#4d5a66', 0, 2, 0), P(rbox(.7, .6, .5, .15), '#ffe25a', 0, 4.2, 0)], PAPER), x, -2.4);
// 5. School, hill
pop(build([P(rbox(8.4, 4.4, 2, .12), '#ffd0b5', 0, 2.2, 0), P(slab(shape([[-4.8, 0], [4.8, 0], [0, 2.1]]), 2, .12, 2), '#d9534a', 0, 4.4, 0), ...[-3, -1.5, 1.5, 3].flatMap(x => [...D(.95, 1.1, x, 3.3, 1.05), ...D(.95, 1.1, x, 1.5, 1.05)]), ...D(1.2, 2, 0, 1.02, 1.05, '#a8683a'), P(rbox(3.6, 1.0, .14, .1), '#ffffff', 0, 4.75, 1.12), P(word(WORDS.scuola, 2.9, .08), INK, 0, 4.75, 1.22)], PAPER), 159.5, -11.5);
export const hill = pop(build([P(hillGeo(1.75, 1.95, 1.2), '#79c553')], PAPER), 146, -.3);
{ // flowers and grass appear with the colours
  const col = ['#ff6fa3', '#ffffff', '#ffd23f', '#b07cf0', '#ff8a4c'];
  col.forEach((c, ci) => { const src = build([P(rbox(.06, .5, .05, .02), '#3c8f3f', 0, .25, 0, { flat: true }), ...Array.from({ length: 5 }, (_, i) => P(disc(.13, .13), c, Math.cos(i * 1.257) * .14, .58 + Math.sin(i * 1.257) * .14, .03, { flat: true })), P(disc(.085), ci === 2 ? '#e8574a' : '#ffb629', 0, .58, .045, { flat: true })]).fill.geometry;
    const im = new THREE.InstancedMesh(src, MAT.grow, 150), m = new THREE.Matrix4(); for (let i = 0; i < 150; i++) { const s = rnd(.7, 1.4); m.makeScale(s, s, s); m.setPosition(rnd(i < 70 ? 138 : -25, 172), 0, rnd(-14, 6)); im.setMatrixAt(i, m); } im.frustumCulled = false; scene.add(im); });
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
