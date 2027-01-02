// The paper world: Jenny's garden, her house, the room inside, and far above it the planet.
// Scenery lies flat like a drawing and folds up like a pop-up book.
import { THREE, INK, U, MAT, mk, P, build, curve, ring, shape, slab, flat, disc, ball, box, cyl, rbox, pen, circ, word } from './ink.js';
import { WORDS } from './words.js';
import { Cat } from './actors.js';
let seed = 7; const rnd = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a); };
const ink = (pts, r, x = 0, y = 0, z = 0) => P(pen(pts, r), INK, x, y, z);
const PAPER = { on: false };
export const pops = [], clouds = [], suns = [];
export const scene = new THREE.Scene();
const pop = (g, x, z, y = 0) => { g.position.set(x, y, z); scene.add(g); pops.push(g); g.userData.up = 0; g.rotation.x = -Math.PI / 2; return g; };
export const HOUSE = 31, ROOM = 80;

{ // sky + ground
  const s = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), MAT.sky); s.frustumCulled = false; s.renderOrder = -10; scene.add(s);
  const q = new THREE.PlaneGeometry(260, 70).rotateX(-Math.PI / 2).translate(40, 0, 15); scene.add(build([P(q, '#8fce62', 0, 0, 0, { flat: true })], { on: false, outline: false, mat: MAT.ground }));
  const pts = []; for (let x = -90; x <= 170; x += 3) pts.push(new THREE.Vector3(x, rnd(-.05, .05), -20 + rnd(-.1, .1)));
  scene.add(build([P(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 260, .075, 5), INK)], { outline: false }));
  scene.add(build([P(new THREE.PlaneGeometry(HOUSE - 14, 1.7).rotateX(-Math.PI / 2), '#e9d3a4', (HOUSE + 12) / 2, .008, .4, { flat: true }), ...Array.from({ length: 9 }, (_, i) => [[14.6 + i * 1.75, .03, -.38 + (i % 3) * .1], [15.5 + i * 1.75, .03, -.38 + (i % 3) * .1]]).flatMap(l => [ink(l, .03), ink(l.map(([x, y, z]) => [x + .5, y, z + 1.55]), .03)])], PAPER)); // path
}
// Blades of grass: short pen strokes, as along the bottom of every panel.
const blades = (n, w) => build(Array.from({ length: n }, (_, i) => { const x = -w / 2 + w * i / (n - 1) + rnd(-.05, .05), h = rnd(.34, .62), l = rnd(-.06, .1); return P(flat(shape([[x - .028, 0], [x + .028, 0], [x + l + .018, h], [x + l - .018, h]])), INK); }), { outline: false });
for (let x = -24; x < 40; x += 3.1) { if (x < 24) pop(blades(13, 3), x, 2.1 + rnd(-.1, .1)); pop(blades(12, 3), x + 1, -2.4 + rnd(-.3, .3)); }
// Ears of wheat
const grain = (s, y, x) => P(slab(shape(ring([[0, 0], [.17, .1], [.3, .36], [.1, .28]])), .07, .03, 2), '#ffd766', x, y, 0, { sx: s });
const wheat = h => build([ink([[0, 0], [.03, h * .5], [0, h]], .04), ...Array.from({ length: 5 }, (_, i) => [grain(1, h - .25 + i * .24, .02), grain(-1, h - .25 + i * .24, -.02)]).flat(), P(slab(shape(ring([[0, 0], [.13, .2], [0, .46], [-.12, .2]])), .07, .03, 2), '#ffd766', 0, h + .9, 0)], { on: false });
export const ears = [[-2.2, -.5, 1.5], [1.45, .7, 1.35], [2.9, -1.1, 1.9], [-3.6, .5, 1.25], [-4.9, -.7, 1.7], [-.9, -1.9, 2.1], [9.6, .7, 1.7], [10.7, -.8, 2.1], [-6.4, .3, 1.5], [12, .6, 1.5], [4.9, -2, 2.1], [13.4, -1, 1.9], [-7.8, -1, 1.9], [7.1, -2.2, 2]].map(([x, z, h]) => pop(wheat(h), x, z));
// Trees, hills, clouds
const GREENS = ['#5db84b', '#79c553', '#4aa860', '#9ccf4f'];
const tree = (h, c) => build([P(rbox(.34, h, .3, .08), '#a8683a', 0, h / 2, 0), P(slab(shape(ring([[0, -1.1], [.9, -.85], [1.25, 0], [.85, .85], [0, 1.25], [-.9, .9], [-1.2, .05], [-.9, -.8]])), .5, .2, 3), c, 0, h + .8, 0), ink([[-.5, h + .7, .48], [-.2, h + 1, .5], [.1, h + .7, .5]], .035), ink([[.3, h + .7, .48], [.6, h + 1, .5], [.85, h + .7, .48]], .035)], PAPER);
const hill = (w, h) => slab(shape([...curve([[-w, 0], [-w * .8, h * .55], [-w * .35, h * .95], [.1 * w, h], [w * .6, h * .8], [w * .92, h * .35], [w, 0]], 14)]), .4, .12, 3);
for (let x = -30; x < 54; x += rnd(3, 5)) { const z = rnd(-16, -9); if (Math.abs(x - HOUSE) < 7 && z > -12) continue; pop(tree(rnd(1.2, 2.4), GREENS[rnd(4) | 0]), x, z); }
for (let x = -34; x < 54; x += rnd(12, 17)) pop(build([P(hill(rnd(6, 10), rnd(2.2, 4.2)), '#a6d873')], PAPER), x, -18.4);
const cloud = (x, y, z, s, v) => { const c = build([P(slab(shape(ring([[-1.9, 0], [-1.75, .55], [-1.05, .6], [-.75, 1.15], [0, 1.25], [.5, .85], [1.15, .95], [1.75, .5], [1.8, .0], [0, -.14]])), .3, .12, 2), '#ffffff', 0, 0, 0, { s })], PAPER); c.position.set(x, y, z); c.userData.v = v; c.userData.y = y; scene.add(c); clouds.push(c); return c; };
for (let x = -30; x < 48; x += rnd(9, 14)) cloud(x, rnd(6, 8.6), rnd(-17, -12), rnd(.6, 1), rnd(.1, .25));
for (const [x, y, z, s] of [[0, 17, -6, 1.5], [8, 22, -3, 1.2], [2, 28, -8, 1.8], [7, 35, -2, 1.3], [1, 42, -5, 1.6], [6, 50, -6, 1.4]]) cloud(x, y, z, s, .04);

export function sun(x, y, z, s = 1, lit = false) { // a big hot arc with straight rays
  const mat = lit ? mk({ lit: 1 }) : MAT.fill, g = new THREE.Group(), rays = new THREE.Group(), body = build([P(slab(shape(ring(circ(1, 20))), .3, .1, 3), '#ffcf33'), P(disc(.1, .13), INK, -.3, .14, .28, { flat: true }), P(disc(.1, .13), INK, .3, .14, .28, { flat: true }), ink([[-.34, -.2, .28], [-.05, -.42, .28], [.32, -.2, .28]], .045), P(disc(.13, .09), '#ff8f78', -.55, -.1, .27, { flat: true }), P(disc(.13, .09), '#ff8f78', .55, -.1, .27, { flat: true })], { mat });
  for (let i = 0; i < 12; i++) { const r = build([ink([[1.35, 0], [i % 2 ? 1.75 : 2.05, .03]], .055)], { outline: false }); r.rotation.z = i / 12 * 6.283 + .1; rays.add(r); }
  g.add(rays, body); g.scale.setScalar(s); g.position.set(x, y, z); g.userData.rays = rays; g.userData.sun = true; g.userData.spin = 0; scene.add(g); suns.push(g); return g;
}
export const sunE = sun(6.4, 7.4, -9, 1.75);
export const moon = (() => { const g = build([P(slab(shape([...curve([[.25, 1], [-.5, .85], [-1, 0], [-.5, -.85], [.25, -1]], 14), ...curve([[.25, -1], [-.25, -.55], [-.42, 0], [-.25, .55], [.25, 1]], 14).slice(1, -1)]), .26, .09, 3), '#ffe9a0'), ink([[-.76, .2, .24], [-.66, .13, .24], [-.56, .2, .24]], .035), ink([[-.7, -.22, .24], [-.6, -.3, .24], [-.48, -.27, .24]], .03)], { mat: mk({ lit: 1 }) }); scene.add(g); return g; })();

// --- the house ---
const WALL = '#ffe2b8', ROOF = '#e8574a', D = (w, h, x, y, z, c) => P(rbox(w, h, .08, .06), c, x, y, z);
export const house = pop(new THREE.Group(), HOUSE, -3);
export const hBody = new THREE.Group(), roof = new THREE.Group(); house.add(hBody);
hBody.add(build([P(rbox(4.6, 5, 3, .1), WALL, 0, 2.5, 0), P(rbox(1.32, 2.5, .1, .05), '#0b4f3d', -1.15, 1.6, 1.5, { on: true }), D(1.75, 1.75, 1.05, 2.9, 1.52, '#ffffff'), P(rbox(1.9, .34, 1.1, .05), '#d9c7a8', -1.15, .17, 2), P(rbox(1.5, .32, .7, .05), '#e6d7bb', -1.15, .46, 1.8)], PAPER));
export const glow = (() => { const a = build([P(rbox(1.5, 1.5, .03, .03), '#bfe6f2', 1.05, 2.9, 1.57, { flat: true })], PAPER), b = build([P(rbox(1.5, 1.5, .03, .03), '#ffd84a', 1.05, 2.9, 1.57, { flat: true })], { mat: mk({ lit: 1 }) }), c = build([ink([[.3, 2.85, 1.65], [1.8, 2.87, 1.65]], .035), ink([[.3, 2.97, 1.65], [1.8, 2.99, 1.65]], .035), ink([[1.0, 2.15, 1.65], [1.0, 3.65, 1.65]], .035), ink([[1.12, 2.15, 1.65], [1.12, 3.65, 1.65]], .035)], { outline: false }); hBody.add(a, b, c); return v => { b.visible = v; a.visible = !v; }; })(); glow(false);
roof.add(build([P(slab(shape([[-2.9, 0], [2.9, 0], [.1, 3.3]]), 3.5, .12, 2), ROOF, 0, 0, 0), ...[[-1.3, .6], [.1, .55], [1.4, .6], [-.6, 1.35], [.8, 1.35], [.1, 2.1]].map(([x, y]) => ink([[x - .3, y + .1, 1.78], [x, y - .1, 1.8], [x + .3, y + .1, 1.78]], .035)), P(rbox(.6, 1.5, .6, .06), '#c98f6a', 1.5, 2, -.4)], PAPER)); roof.position.y = 5; hBody.add(roof);
export const door = new THREE.Group(); door.add(build([P(rbox(1.25, 2.4, .12, .05), '#1b7d64', .62, 0, 0), P(ball(.09, 12, 9), '#ffffff', 1.05, -.05, .12), ...[.25, .5, .75].map(x => ink([[x, -1.0, .1], [x, 1.0, .1]], .022))], PAPER)); door.position.set(-1.77, 1.63, 1.6); hBody.add(door);

// --- the room ---
export const room = pop(build([P(new THREE.BoxGeometry(62, 20, .3), '#ffeecb', 0, 10, 0), P(rbox(62, .5, .3, .05), '#c98f6a', 0, .25, .2), ink([[-31, .52, .36], [0, .55, .36], [31, .52, .36]], .03),
  ...Array.from({ length: 150 }, (_, i) => { const x = -29 + (i % 30) * 2 + ((i / 30 | 0) % 2), y = 1.6 + (i / 30 | 0) * 2.1; return P(flat(shape([[x, y - .13], [x + .05, y], [x, y + .13], [x - .05, y]])), INK, 0, 0, .17); })], PAPER), ROOM, -3.2);
export const floor = build([P(new THREE.PlaneGeometry(62, 24).rotateX(-Math.PI / 2), '#e0b07c', ROOM, .012, 8.8, { flat: true }), ...Array.from({ length: 11 }, (_, i) => ink([[ROOM - 31, .03, -2.4 + i * 1.3], [ROOM, .03, -2.38 + i * 1.3], [ROOM + 31, .03, -2.4 + i * 1.3]], .022)), ...Array.from({ length: 60 }, (_, i) => { const x = ROOM - 28 + rnd(56), z = -2.4 + (rnd(10) | 0) * 1.3; return ink([[x, .03, z], [x, .03, z + 1.3]], .02); })], PAPER); scene.add(floor);
export const cat = Cat(); cat.g.position.set(-4.0, 6.1, .32); room.add(cat.g);
export const hook = new THREE.Object3D(); hook.position.set(-7.2, 4.1, .45); room.add(hook); hook.add(build([P(pen([[0, .05, -.25], [0, .1, .1], [0, .3, .2]], .06), '#8a5a3c')]));
// the tap and its basin
export const tapG = new THREE.Group(); tapG.position.set(-3.1, 0, 1.1); room.add(tapG); export const knob = new THREE.Group();
tapG.add(build([P(rbox(2.0, .9, 1.3, .1), '#d8eef0', 0, .45, 0), P(rbox(2.2, .2, 1.5, .06), '#ffffff', 0, .95, 0), P(pen([[0, 2.95, -.8], [0, 2.95, -.2], [0, 2.9, .1], [0, 2.62, .15]], .11), '#a9b8c2', 0, 0, 0, { on: true })], PAPER)); knob.position.set(0, 3.15, -.25); knob.add(build([P(rbox(.7, .15, .15, .05), '#ff6f5e'), P(cyl(.06, .06, .25, 10), '#a9b8c2', 0, -.1, 0)])); tapG.add(knob);
// shelf full of books
const SP = ['#ff8f78', '#5aa9e6', '#ffd766', '#7ccf6a', '#c9a2f0', '#ff82b4', '#4fb8a4'];
const shelfB = (() => { const p = [P(rbox(4.6, 6.6, .5, .08), '#b97c4e', 0, 3.3, 0), P(rbox(4.2, 6.1, .1, .04), '#8f5b36', 0, 3.3, .24)]; for (let r = 0; r < 4; r++) { const y = .35 + r * 1.52; p.push(P(rbox(4.3, .14, .8, .03), '#b97c4e', 0, y, .3)); let x = -1.95; while (x < 1.7) { const w = rnd(.2, .36), h = rnd(.85, 1.2); if (rnd() > .12) p.push(P(rbox(w, h, .5, .03), SP[rnd(7) | 0], x + w / 2, y + .08 + h / 2, .4, { rz: rnd() > .85 ? .12 : 0 })); x += w + .05; } } return pop(build(p, PAPER), ROOM + 6.4, -2.4); })();
export const table = pop(build([P(rbox(2.9, .2, 1.6, .07), '#c98f5c', 0, 1.3, 0), ...[[-1.2, -.5], [1.2, -.5], [-1.2, .5], [1.2, .5]].map(([x, z]) => P(rbox(.18, 1.3, .18, .04), '#b97c4e', x, .65, z))], PAPER), ROOM + 6.5, .1);
pop(build([P(rbox(2.6, 1.7, .1, .05), '#bfe6f2', 0, 4.6, 0), P(rbox(3, .2, .5, .05), '#b97c4e', 0, 3.65, .1), ink([[0, 3.8, .1], [0, 5.4, .1]], .04), ink([[-1.3, 4.6, .1], [1.3, 4.6, .1]], .04)], PAPER), ROOM + 21, -2.9);
export const stool = pop(build([P(rbox(1.7, .2, 1, .06), '#c98f5c', 0, 1.0, 0), ...[-.65, .65].map(x => P(rbox(.16, 1, .6, .04), '#b97c4e', x, .5, 0))], PAPER), ROOM + 16, -1);

{ // flowers appear with the colours, tulips and daisies as on the last page
  const col = ['#ff82b4', '#ffffff', '#ffd23f', '#b07cf0', '#ff8a4c'];
  col.forEach((c, ci) => { const tulip = ci % 2, src = build([P(rbox(.06, .5, .05, .02), '#3c8f3f', 0, .25, 0, { flat: true }), ...(tulip ? [P(flat(shape([[0, .45], [.16, .52], [.19, .85], [.09, .74], [0, .88], [-.09, .74], [-.19, .85], [-.16, .52]])), c === '#ffffff' ? '#ff5d6c' : c, 0, 0, .03, { flat: true })] : [...Array.from({ length: 5 }, (_, i) => P(disc(.13, .13), c, Math.cos(i * 1.257) * .14, .58 + Math.sin(i * 1.257) * .14, .03, { flat: true })), P(disc(.085), '#e8574a', 0, .58, .045, { flat: true })])]).fill.geometry;
    const im = new THREE.InstancedMesh(src, MAT.grow, 130), m = new THREE.Matrix4(); for (let i = 0; i < 130; i++) { const s = rnd(.8, 1.6); m.makeScale(s, s, s); m.setPosition(rnd(i < 90 ? -9 : -26, i < 90 ? 16 : 44), 0, i % 11 ? rnd(-15, -2.6) : rnd(2.3, 4.5)); im.setMatrixAt(i, m); } im.frustumCulled = false; scene.add(im); });
}
// Drops, dust and confetti
const N = 260, bits = Array.from({ length: N }, () => ({ l: 0 })), hide = new THREE.Matrix4().makeScale(0, 0, 0), bm = new THREE.InstancedMesh(new THREE.BoxGeometry(.16, .16, .05), new THREE.MeshBasicMaterial({ color: 0xffffff }), N);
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
