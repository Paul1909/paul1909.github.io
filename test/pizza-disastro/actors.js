// The cast, modelled on the pen drawings: Chomey, Giga Arancio, Peletto, Principessa Ciquita, and the props.
import { THREE, INK, P, build, curve, ring, shape, slab, flat, disc, ball, box, cyl, rbox, pen, circ, spiral, word, MAT, mk } from './ink.js';
import { WORDS } from './words.js';
const G = (...c) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
const ink = (pts, r, x = 0, y = 0, z = 0) => P(pen(pts, r), INK, x, y, z);
const dot = (rx, ry, x, y, z = 0, c = INK) => P(disc(rx, ry), c, x, y, z, { flat: true });
const face = parts => build(parts, { outline: false });
const poly = (pts, c, x = 0, y = 0, z = 0) => P(flat(shape(pts)), c, x, y, z, { flat: true });

// A limb hangs down from its joint; up = first half, lo = second half (with hand or foot), h = length of a half.
function limb(side, h, up, lo, mat) { const a = new THREE.Group(), b = new THREE.Group(); a.add(build(up, { mat })); b.add(build(lo, { mat })); b.position.y = -h; a.add(b); a.lo = b; a.side = side; return a; }
const POSE = {
  rest: { l: [.4, .1], r: [.4, .1] }, up: { l: [2.5, .25], r: [2.5, .25] }, wave: { l: [.5, .2], r: [2.5, .3] }, wide: { l: [1.45, .25], r: [1.45, .25] }, carry: { l: [2.75, .1], r: [2.75, .1] },
  eyes: { l: [1.25, 2.2], r: [1.25, 2.2] }, hips: { l: [.95, -1.7], r: [.95, -1.7] }, belly: { l: [.7, -1.4], r: [.7, -1.4] }, hold: { l: [1.2, .3], r: [1.2, .3] }, offer: { l: [.5, .2], r: [1.5, .2] },
  takeL: { l: [1.5, .2], r: [.9, -1.6] }, biteL: { l: [.95, 2.35], r: [.9, -1.6] }, swingL: { l: [-1.1, .1], r: [.9, -1.6] }, kiss: { l: [.95, 2.3], r: [.9, -1.6] }, monster: { l: [2.05, .95], r: [2.05, .95] },
};
export class Actor {
  constructor(name, o) {
    this.name = name; this.root = new THREE.Group(); this.bod = new THREE.Group(); this.root.add(this.bod); this.h = o.h; this.mid = o.mid; this.r = o.r; this.mat = o.mat; this.mouth = o.mouth;
    this.spin = G(); this.spin.position.y = o.mid; this.bod.add(this.spin); this.in = G(); this.in.position.y = -o.mid; this.spin.add(this.in); o.body.forEach(b => this.in.add(b));
    this.faces = o.faces; this.sets = o.sets; this.fz = new THREE.Group(); this.in.add(this.fz); for (const k in this.faces) { this.faces[k].visible = false; this.fz.add(this.faces[k]); }
    this.arm = {}; this.leg = {};
    for (const [k, s] of [['l', -1], ['r', 1]]) {
      const a = this.arm[k] = o.mkArm(s); a.position.set(o.arms[0] * s + (o.cx || 0), o.arms[1], o.armZ ?? .05); this.in.add(a);
      const l = this.leg[k] = o.mkLeg(s); l.position.set(o.legs[0] * s + (o.cx || 0), o.legs[1], 0); l.base = o.splay ?? .04; this.in.add(l);
    }
    this.extra = o.extra || {}; this.shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 24), MAT.shadow); this.shadow.rotation.x = -Math.PI / 2; this.shadow.renderOrder = 1; this.root.add(this.shadow);
    this.root.userData.actor = this; this.ph = Math.random() * 6; this.reset();
  }
  reset() {
    this.cur = { l: [.4, .1], r: [.4, .1] }; this.walk = 0; this.turn = 0; this.yaw = 0; this.sq = 0; this.sv = 0; this.y = 0; this.tilt = 0; this.jolt = 0; this.blink = 2; this.lag = 0; this.lx = null; this.hide = false;
    this.bod.rotation.set(0, 0, 0); this.spin.rotation.set(0, 0, 0); this.root.scale.setScalar(1); this.shadow.visible = true; if (this.mat) this.mat.uniforms.uDrain.value = 0; this.pose('rest'); this.look(Object.keys(this.sets)[0]); return this;
  }
  at(x, y = 0, z = 0) { this.root.position.set(x, 0, z); this.y = y; this.lx = x; return this; }
  pose(p) { this.tgt = POSE[p]; return this; }
  look(n) { for (const k in this.faces) this.faces[k].visible = this.sets[n].includes(k); this.mood = n; return this; }
  boing(v = 5) { this.sv += v; return this; }
  update(dt, t) {
    const k = 1 - Math.exp(-dt * 12);
    this.yaw += (this.turn - this.yaw) * (1 - Math.exp(-dt * 9)); this.root.rotation.y = this.yaw;
    this.sv += (-this.sq * 260 - this.sv * 11) * dt; this.sq += this.sv * dt; this.sq = Math.max(-.45, Math.min(.5, this.sq));
    const br = Math.sin(t * 2.6 + this.ph) * .012, w = this.walk, p = t * 11;
    this.bod.scale.set(1 - this.sq * .6 - br, 1 + this.sq + br, 1 - this.sq * .4);
    this.root.position.y = this.y + (w ? Math.abs(Math.sin(p)) * .16 : 0);
    this.bod.rotation.z = this.tilt + (w ? Math.sin(p) * .07 : 0) + this.jolt * Math.sin(t * 46) * .05;
    for (const s of ['l', 'r']) {
      const a = this.arm[s], l = this.leg[s], S = a.side, ph = s === 'l' ? 0 : Math.PI, still = this.tgt === POSE.carry;
      for (const i of [0, 1]) this.cur[s][i] += (this.tgt[s][i] - this.cur[s][i]) * k;
      a.rotation.z = S * (this.cur[s][0] + Math.sin(t * 3 + this.ph + ph) * .05 + (w && !still ? Math.sin(p + ph) * .35 : 0)); a.lo.rotation.z = S * this.cur[s][1];
      l.rotation.z = S * l.base + (w ? Math.sin(p + ph) * .5 : 0); l.lo.rotation.z = w ? -Math.max(0, Math.cos(p + ph)) * .6 * Math.sign(this.turn || 1) : 0;
    }
    if ((this.blink -= dt) < 0) this.blink = 2 + Math.random() * 3.5;
    const b = this.blink < .12 ? .12 : 1; for (const n in this.faces) if (n[0] === 'e' && this.faces[n].userData.open) this.faces[n].scale.y = b;
    const vx = this.lx === null ? 0 : (this.root.position.x - this.lx) / Math.max(dt, .001); this.lx = this.root.position.x;
    if (this.extra.sway) { this.lag += (Math.max(-.35, Math.min(.35, -vx * .07)) + this.sq * .5 - this.lag) * (1 - Math.exp(-dt * 7)); this.extra.sway.rotation.z = this.lag + Math.sin(t * 2.3 + this.ph) * .05; }
    const sh = Math.max(.25, 1 - this.root.position.y * .12); this.shadow.position.y = .02 - this.root.position.y / this.root.scale.y; this.shadow.scale.set(this.r * 1.25 * sh, this.r * .7 * sh, 1);
  }
}
const eyes = (parts, y, open = true) => { const g = build(parts.map(p => { p.g.translate(0, -y, 0); return p; }), { outline: false }); g.position.y = y; g.userData.open = open; return g; };
const ringEye = (x, y, r, z, px = 0, py = 0, pr = .5, k = 1.14) => [dot(r, r * k, x, y, z, '#ffffff'), P(pen(circ(r, 14, r * k), .03, true), INK, x, y, z + .01), dot(r * pr, r * pr * 1.1, x + px, y + py, z + .02), dot(r * pr * .36, r * pr * .36, x + px + r * .16, y + py + r * .2, z + .03, '#ffffff')];
const happyEye = (x, y, s, z, r = .05) => ink([[x - s, y - s * .5, z], [x, y + s * .55, z], [x + s, y - s * .5, z]], r);
const spiralEye = (x, y, r, z) => [dot(r, r, x, y, z, '#fff'), P(pen(spiral(r), .026), INK, x, y, z + .01)];
const tear = (x, y, z, s = 1) => [P(flat(shape(ring([[0, .16], [.085, -.02], [0, -.11], [-.085, -.02]]))), '#8fd6f5', x, y, z, { flat: true, s }), P(pen([[0, .16], [.085, -.02], [0, -.11], [-.085, -.02]], .018, true), INK, x, y, z + .005, { s })];
// A mouth full of zigzag teeth: top edge a saw, bottom edge a bowl.
function zig(x, y, w, h, z, n = 6) {
  const top = Array.from({ length: n * 2 + 1 }, (_, i) => [-w + w * i / n, i % 2 ? .1 * h : .42 * h]), bot = curve([[w, .42 * h], [w * .62, -.42 * h], [0, -.6 * h], [-w * .62, -.42 * h], [-w, .42 * h]], 8).map(p => [p.x, p.y]);
  const out = [poly([...top, ...bot.slice(1, -1)], '#7c0e17', x, y, z), ink([...bot], .035, x, y, z + .01)];
  for (let i = 0; i < n; i++) out.push(poly([[-w + 2 * w * i / n, .46 * h], [-w + 2 * w * (i + 1) / n, .46 * h], [-w + 2 * w * (i + .5) / n, .02]], '#fff', x, y, z + .006), ink([[-w + 2 * w * i / n, .44 * h], [-w + 2 * w * (i + .5) / n, .02]], .022, x, y, z + .012), ink([[-w + 2 * w * (i + .5) / n, .02], [-w + 2 * w * (i + 1) / n, .44 * h]], .022, x, y, z + .012));
  return out;
}
// Giga's square mouth, teeth above and below.
function gate(x, y, w, h, z) {
  const out = [P(rbox(w * 2, h * 2, .02, .04), '#7c0e17', x, y, z, { flat: true }), ink([[-w, h], [w, h]], .035, x, y, z + .03), ink([[-w, -h], [w, -h]], .035, x, y, z + .03), ink([[-w, -h], [-w, h]], .035, x, y, z + .03), ink([[w, -h], [w, h]], .035, x, y, z + .03)];
  for (const s of [1, -1]) for (let i = 0; i < 4; i++) { const a = -w + w * i / 2, b = a + w / 2, m = (a + b) / 2; out.push(poly(s > 0 ? [[a, h], [m, h * .1], [b, h]] : [[a, -h], [b, -h], [m, -h * .1]], '#fff', x, y, z + .04), ink([[a, s * h], [m, s * h * .1]], .02, x, y, z + .05), ink([[m, s * h * .1], [b, s * h]], .02, x, y, z + .05)); }
  return out;
}
// Peletto's wavy mouth with two square teeth. bend > 0 smiles, < 0 frowns.
function wavy(y, z, open, bend) {
  const n = 16, f = x => bend * (x * x * 1.25 - .1) + Math.sin((x + .52) * 15) * .045, xs = Array.from({ length: n + 1 }, (_, i) => -.52 + 1.04 * i / n), up = xs.map(x => [x, f(x)]), lo = xs.map(x => [x, f(x) - open * Math.min(1, (.27 - x * x) * 7)]).reverse(), a = ring([...up, ...lo.slice(1, -1)]);
  const tooth = x => { const v = f(x) - open * .95 - .08; return [P(rbox(.19, .22, .02, .02), '#fff', x, y + v, z + .012, { flat: true }), ink([[-.095, .1], [-.095, -.11], [.095, -.11], [.095, .1]], .026, x, y + v, z + .04)]; };
  return [poly(a, '#7c0e17', 0, y, z), P(pen([...up, ...lo.slice(1, -1)], .03, true), INK, 0, y, z + .03), ...tooth(-.3), ...tooth(.24)];
}

const K = 1 / 135;
export function Chomey() {
  const X = x => (x - 165) * K, Y = y => (575 - y) * K, z = .43, GREEN = '#86d957';
  const o = [...curve([[80, 447], [85, 380], [100, 320], [130, 268], [175, 246], [215, 256], [240, 284], [249, 335], [248, 447]].map(p => [X(p[0]), Y(p[1])]), 10)];
  const sway = G(build([ink([[0, 0], [-.22, .4]], .03), ink([[0, 0], [-.5, .03]], .03), P(ball(.1, 12, 9), '#ff5d4d', -.24, .44, 0), P(ball(.1, 12, 9), '#ff5d4d', -.56, .03, 0)])); sway.position.set(X(133), Y(262), 0);
  const e = y => Y(y), L = X(135), R = X(204);
  return new Actor('Chomey', { h: 2.5, mid: 1.55, r: .8, arms: [.6, 1.3], legs: [.29, .95], armZ: .1, splay: .03, extra: { sway }, mouth: [0, 1.32, .5],
    mkArm: s => limb(s, .48, [ink([[0, .04], [0, -.48]], .045)], [ink([[0, 0], [0, -.46]], .045), P(ball(.11, 12, 9), '#ff5d4d', 0, -.52, 0)]),
    mkLeg: s => limb(s, .46, [P(cyl(.085, .085, .46, 12), '#fff3cf', 0, -.23, 0), ...[-.12, -.32].map(y => P(cyl(.092, .092, .05, 12), INK, 0, y, 0))], [P(cyl(.085, .085, .42, 12), '#fff3cf', 0, -.2, 0), ...[-.06, -.24].map(y => P(cyl(.092, .092, .05, 12), INK, 0, y, 0)), ...[-.75, 0, .75].map(a => P(slab(shape([[-.05, 0], [.05, 0], [0, -.26]]), .06, .02, 1), '#ffb629', 0, -.34, .04, { rz: a, rx: -.5 }))]),
    body: [sway, build([P(slab(shape(o), .56, .14, 4), GREEN), P(slab(shape([...curve([[238, 292], [266, 262], [279, 210]].map(p => [X(p[0]), Y(p[1])]), 8), ...curve([[284, 250], [272, 288], [244, 318]].map(p => [X(p[0]), Y(p[1])]), 8)]), .12, .05, 2), '#fff3cf'), ...[[100, 350, .07], [228, 352, .09], [170, 272, .06], [192, 264, .04]].map(([x, y, r]) => dot(r, r * 1.2, X(x), Y(y), z - .005, '#5fb83a'))])],
    faces: { eRing: eyes([...ringEye(L, e(312), .165, z, .0, 0, .34, 1.1), ...ringEye(R, e(315), .165, z, 0, 0, .34, 1.1)], e(313)), eBig: eyes([...ringEye(L, e(312), .2, z, 0, 0, .3, 1.15), ...ringEye(R, e(315), .2, z, 0, 0, .3, 1.15)], e(313)), eJoy: eyes([happyEye(L, e(313), .15, z), happyEye(R, e(313), .15, z)], e(313), false), eX: eyes([...spiralEye(L, e(312), .17, z), ...spiralEye(R, e(312), .17, z)], e(312), false), brow: face([ink([[L - .19, e(286), z + .02], [L + .14, e(292), z + .02]], .04), ink([[R - .14, e(292), z + .02], [R + .19, e(286), z + .02]], .04)]),
      mZig: face([...zig(X(167), Y(405), .5, .36, z), ...[[-.38, .5], [.34, -.5]].map(([x, r]) => P(flat(shape([[-.07, .05], [.08, .05], [.0, -.13]])), INK, X(167) + x, Y(424), z + .02, { rz: r, flat: true }))]), mBig: face(zig(X(167), Y(398), .52, .62, z)), mChew: face([ink([[-.4, 0, z], [-.25, .07, z], [-.08, -.05, z], [.1, .07, z], [.27, -.05, z], [.42, .04, z]], .05, X(167), Y(405), 0), P(ball(.13, 12, 9), GREEN, X(167) + .36, Y(400), z - .06)]), mFlat: face([ink([[-.34, -.05, z], [-.17, .05, z], [0, -.05, z], [.17, .05, z], [.34, -.05, z]], .045, X(167), Y(405), 0)]) },
    sets: { zig: ['eRing', 'mZig'], hungry: ['eRing', 'mFlat'], joy: ['eJoy', 'mBig'], roar: ['eBig', 'brow', 'mBig'], chew: ['eJoy', 'mChew'], oh: ['eBig', 'mZig'], dizzy: ['eX', 'mFlat'] } });
}
export function Giga() {
  const OR = '#ff8a2b', HD = '#ffa04a', z = .5, ey = 3.27, my = 2.87;
  const ear = s => [P(slab(shape(s < 0 ? [[-.56, 3.6], [-.98, 3.56], [-.56, 3.3]] : [[.56, 3.6], [.56, 3.3], [.98, 3.56]]), .2, .04, 1), '#fff3cf'), ...[.68, .8].map(x => ink([[s * x, 3.59 - (x - .56) * .1, .17], [s * x, 3.32 + (x - .56) * .6, .17]], .025))];
  return new Actor('Giga', { h: 3.75, mid: 1.95, r: .8, arms: [.5, 2.42], legs: [.28, 1.0], armZ: 0, splay: .02, mouth: [0, 2.87, .55],
    mkArm: s => limb(s, .7, [P(slab(shape([[-.13, .08], [.13, .08], [.12, -.72], [-.12, -.72]]), .18, .05, 2), OR)], [P(slab(shape([[-.12, .04], [.12, .04], [.09, -.56], [-.09, -.56]]), .16, .05, 2), OR), P(slab(shape(ring([[-.12, -.5], [.12, -.5], [.17, -.68], [.12, -.8], [-.12, -.8], [-.17, -.68]])), .12, .05, 2), HD), ...[-.1, -.02, .06, .13].map(x => P(rbox(.075, .18, .14, .03), HD, x, -.84, 0))]),
    mkLeg: s => limb(s, .46, [P(rbox(.36, .6, .46, .05), '#4b86d9', 0, -.2, 0)], [P(rbox(.34, .5, .44, .05), '#4b86d9', 0, -.2, 0), P(rbox(.44, .16, .62, .07), '#ffffff', s * .03, -.46, .08)]),
    body: [build([P(rbox(1.15, 1.11, .92, .07), HD, 0, 3.09, 0), ...ear(-1), ...ear(1), P(slab(shape([[-.5, 2.56], [.5, 2.56], [.38, 2.1], [.4, 1.02], [-.44, 1.02], [-.38, 2.1]]), .44, .08, 2), OR), P(rbox(.9, .22, .58, .06), '#4b86d9', -.01, 1.02, 0), P(word(WORDS.giga, .56, .03), INK, 0, 2.02, .31), P(word(WORDS.aran, .56, .03), INK, -.02, 1.73, .31), P(word(WORDS.cio, .38, .03), INK, .02, 1.45, .31)])],
    faces: { eRing: eyes([...ringEye(-.27, ey, .14, z, 0, 0, .5, 1.25), ...ringEye(.27, ey, .14, z, 0, 0, .5, 1.25)], ey), eBig: eyes([...ringEye(-.27, ey, .18, z, 0, 0, .36, 1.2), ...ringEye(.27, ey, .18, z, 0, 0, .36, 1.2)], ey), eJoy: eyes([happyEye(-.27, ey, .15, z), happyEye(.27, ey, .15, z)], ey, false), eX: eyes([...spiralEye(-.27, ey, .16, z), ...spiralEye(.27, ey, .16, z)], ey, false), brow: face([ink([[-.46, ey + .29, z], [-.1, ey + .17, z]], .045), ink([[.1, ey + .17, z], [.46, ey + .29, z]], .045)]),
      mGate: face(gate(0, my, .34, .2, z)), mBig: face(gate(0, my - .04, .42, .28, z)), mFlat: face([ink([[-.3, 0, z], [-.15, .06, z], [0, 0, z], [.15, .06, z], [.3, 0, z]], .045, 0, my, 0)]), mChew: face([ink([[-.3, 0, z], [-.1, -.07, z], [.1, .05, z], [.3, 0, z]], .05, 0, my, 0), P(ball(.15, 12, 9), HD, .34, my, z - .05)]) },
    sets: { gate: ['eRing', 'mGate'], hungry: ['eRing', 'mFlat'], joy: ['eJoy', 'mBig'], roar: ['eBig', 'brow', 'mBig'], chew: ['eJoy', 'mChew'], oh: ['eBig', 'mGate'], dizzy: ['eX', 'mFlat'] } });
}
export function Peletto() {
  const FUR = '#9a86f2', DARK = '#7562d6', mat = mk(), X = x => (x - 232) * K, Y = y => (930 - y) * K, z = .44, ey = 1.8;
  const q = a => a.map(p => [X(p[0]), Y(p[1])]), top = curve(q([[126, 690], [150, 645], [190, 627], [235, 622], [280, 627], [318, 645], [350, 695]]), 10).map(p => [p.x, p.y]);
  const o = [...top, ...q([[356, 722], [341, 712], [353, 765], [337, 752], [354, 796], [333, 780], [347, 838], [328, 828], [332, 888], [312, 870], [300, 890], [283, 872], [264, 892], [247, 876], [232, 895], [214, 878], [196, 896], [178, 880], [160, 896], [146, 880], [122, 896], [126, 846], [106, 852], [126, 806], [102, 806], [128, 760], [104, 764], [133, 712], [112, 722]])];
  const tuft = (x, y, s = 1) => ink([[-.1 * s, .07 * s, z], [-.05 * s, -.09 * s, z], [0, .04 * s, z], [.06 * s, -.1 * s, z], [.11 * s, .06 * s, z]], .022, x, y, 0);
  const e = (L, R, r = .2, pr = .55) => [...ringEye(-.27, ey, r, z, ...L, pr), ...ringEye(.33, ey, r, z, ...R, pr)];
  const sweat = [...tear(-.66, 1.66, z, 1.1), ...tear(-.6, 1.28, z), ...tear(.66, 1.95, z, 1.25), ...tear(.72, 1.38, z)];
  return new Actor('Peletto', { h: 2.3, mid: 1.25, r: .95, mat, arms: [.78, 1.3], legs: [.42, .36], armZ: .12, splay: 0, mouth: [0, 1.05, .5],
    mkArm: s => limb(s, .3, [P(slab(shape([[-.14, .08], [.14, .08], [.17, -.1], [.12, -.16], [.16, -.34], [-.13, -.34], [-.18, -.2], [-.12, -.14]]), .14, .05, 2), FUR)], [P(slab(shape([[-.13, .06], [.14, .06], [.2, -.22], [.27, -.52], [.13, -.38], [.1, -.68], [.0, -.42], [-.09, -.7], [-.12, -.4], [-.27, -.54], [-.19, -.2]]), .12, .05, 2), FUR), ink([[.06, -.16, .12], [.08, -.3, .12]], .02), ink([[-.05, -.14, .12], [-.06, -.3, .12]], .02)], mat),
    mkLeg: s => limb(s, .1, [P(rbox(.34, .2, .4, .06), '#3a3160', 0, 0, .05)], [P(slab(shape([[-.24, .06], [.24, .06], [.27, -.24], [.17, -.17], [.1, -.27], [0, -.18], [-.09, -.27], [-.16, -.17], [-.27, -.24]]), .4, .05, 1), '#3a3160', 0, 0, .1), ...[-.13, 0, .13].map(x => ink([[x, .02, .37], [x + .03, -.14, .37]], .022))], mat),
    body: [build([P(slab(shape(o), .56, .14, 3), FUR), P(slab(shape(o.map(p => [-p[0] * 1.06, .1 + p[1] * 1.0])), .2, .1, 2), DARK, .03, 0, -.34), tuft(-.58, .62), tuft(.55, .6, 1.1), tuft(.02, .5), tuft(-.28, .72, .8), tuft(.3, .78, .8), tuft(.0, 2.1, .8)], { mat })],
    faces: { eRing: eyes(e([.01, -.01], [.01, -.01]), ey), eSide: eyes(e([.05, .03], [.06, -.02], .22), ey), eDown: eyes([...e([0, -.07], [0, -.07], .21, .5), ink([[-.5, ey + .3, z], [-.14, ey + .4, z]], .045), ink([[.2, ey + .4, z], [.56, ey + .3, z]], .045)], ey), eJoy: eyes([happyEye(-.27, ey, .18, z, .055), happyEye(.33, ey, .18, z, .055)], ey, false), sweat: face(sweat), tears: face([...tear(-.34, 1.42, z + .01, 1.1), ...tear(.42, 1.42, z + .01, 1.1), ...tear(-.5, 1.12, z + .01, .8), ...tear(.58, 1.12, z + .01, .8)]),
      mGrin: face(wavy(1.06, z, .2, .9)), mJoy: face(wavy(1.06, z, .36, 1)), mFlat: face(wavy(1.06, z, .1, .05)), mSad: face(wavy(.98, z, .14, -.95)) },
    sets: { grin: ['eRing', 'mGrin'], joy: ['eJoy', 'mJoy'], smile: ['eRing', 'mJoy'], panic: ['eSide', 'sweat', 'mGrin'], hungry: ['eRing', 'mFlat'], sad: ['eDown', 'mSad'], poor: ['eDown', 'tears', 'mSad'], oh: ['eSide', 'mFlat'] } });
}
export function Ciquita(boots = false) {
  const k = 1 / 190, X = x => (x - 495) * k, Y = y => (890 - y) * k, q = a => a.map(p => [X(p[0]), Y(p[1])]), SKIN = '#ffd0a8', PINK = '#ff82b4', DP = '#e85795', HAIR = '#7a3f22', fx = X(512), Z = .36, ey = Y(283), my = Y(324), W = .5;
  const hair = ring(q([[414, 255], [430, 295], [440, 320], [418, 355], [404, 392], [430, 425], [512, 432], [590, 425], [600, 385], [580, 350], [574, 318], [592, 285], [606, 250], [600, 222], [565, 198], [512, 192], [455, 200], [424, 222]]));
  const sk = [[330, 725], [352, 640], [392, 580], [436, 525], [450, 495], [448, 430], [458, 368], [512, 392], [556, 368], [562, 430], [564, 495], [594, 545], [622, 630], [634, 725]], edge = (y, s) => { const a = s < 0 ? sk.slice(0, 7) : sk.slice(8); for (let i = 1; i < a.length; i++) { const [p, r] = [a[i - 1], a[i]]; if ((p[1] - y) * (r[1] - y) <= 0) return p[0] + (r[0] - p[0]) * (y - p[1]) / (r[1] - p[1] || 1); } return s < 0 ? 330 : 634; };
  const wave = (y, r = .024) => { const a = edge(y, -1) + 5, b = edge(y, 1) - 5, n = 7; return ink(Array.from({ length: n }, (_, i) => [X(a + (b - a) * i / (n - 1)), Y(y + (i % 2 ? 9 : -3)), W]), r); };
  const band = (y0, y1) => { const n = 8, L = [], R = []; for (let i = 0; i <= n; i++) { const u = i / n, w = (i % 2 ? 7 : -3); L.push([X(edge(y0, -1) + 4 + (edge(y0, 1) - edge(y0, -1) - 8) * u), Y(y0 + w)]); R.unshift([X(edge(y1, -1) + 4 + (edge(y1, 1) - edge(y1, -1) - 8) * u), Y(y1 + w)]); } return poly([...L, ...R], DP, 0, 0, W - .015); };
  const lid = s => [dot(.085, .07, fx + s * .11, ey, Z, '#fff'), dot(.05, .06, fx + s * .11, ey - .005, Z + .01), ink([[fx + s * .03, ey + .03, Z + .02], [fx + s * .2, ey + .09, Z + .02]], .034), ink([[fx + s * .02, ey + .12, Z + .02], [fx + s * .17, ey + .17, Z + .02]], .024)];
  return new Actor('Ciquita', { h: 4, mid: 2.1, r: 1, arms: [.32, 2.6], legs: [.2, .9], cx: .08, armZ: .34, splay: .02, mouth: [fx, my, .5],
    mkArm: s => limb(s, .52, [P(cyl(.075, .07, .56, 12), SKIN, 0, -.25, 0), P(ball(.14, 14, 10), DP, 0, .02, 0)], [P(cyl(.07, .055, .5, 12), SKIN, 0, -.23, 0), ...[-.45, -.15, .15, .45].map(a => P(pen([[0, -.44], [Math.sin(a) * .2, -.46 - Math.cos(a) * .19]], .032), SKIN))]),
    mkLeg: s => limb(s, .44, [P(cyl(.085, .08, .5, 12), SKIN, 0, -.2, 0)], boots ? [P(slab(shape([[-.13, .12], [-.3, .42], [.02, .2], [.3, .42], [.15, .1], [.13, -.2], [.28, -.46], [-.04, -.46], [-.2, -.46], [-.18, -.2]]), .2, .04, 1), '#3a3440'), ...[-.06, .03].map(x => ink([[x, .1, .15], [x + .02, -.3, .15]], .02))] : [P(cyl(.08, .065, .42, 12), SKIN, 0, -.2, 0), P(rbox(.2, .12, .36, .05), DP, s * .02, -.42, .06)]),
    body: [build([P(slab(shape(hair), .26, .1, 3), HAIR, 0, 0, -.12), P(slab(shape(q([[460, 240], [488, 250], [512, 236], [537, 250], [564, 240], [562, 282], [542, 322], [512, 352], [483, 324], [464, 285]])), .2, .06, 2), SKIN, 0, 0, .2), P(cyl(.11, .13, .34, 14), SKIN, fx, Y(372), .1), P(slab(shape(sk.map(p => [X(p[0]), Y(p[1])])), .76, .1, 2), PINK), band(432, 462), band(512, 548), band(600, 628), band(668, 696), ...[430, 463, 511, 549, 599, 629, 667, 697].map(y => wave(y)),
      ...[[[440, 260], [452, 300], [436, 345], [432, 395]], [[584, 258], [572, 300], [588, 345], [590, 395]]].map(a => ink(q(a).map(p => [...p, .1]), .022))]),
      build([P(slab(shape(q([[452, 222], [470, 148], [496, 180], [516, 140], [538, 180], [566, 148], [578, 222]])), .36, .05, 2), '#ffd321', 0, 0, .05), ...[[470, 143], [516, 135], [566, 143]].map(([x, y]) => P(ball(.065, 12, 9), INK, X(x), Y(y), .05)), P(rbox(.72, .09, .5, .03), '#ffe572', X(515), Y(214), .05)])],
    faces: { eLid: eyes([...lid(-1), ...lid(1)], ey), eJoy: eyes([happyEye(fx - .11, ey, .09, Z, .032), happyEye(fx + .12, ey, .09, Z, .032)], ey, false), eTight: eyes([ink([[fx - .2, ey + .06, Z], [fx - .05, ey, Z], [fx - .2, ey - .06, Z]], .03), ink([[fx + .21, ey + .06, Z], [fx + .06, ey, Z], [fx + .21, ey - .06, Z]], .03)], ey, false), green: face([dot(.07, .05, fx - .15, ey - .13, Z - .003, '#8fcf5f'), dot(.07, .05, fx + .16, ey - .13, Z - .003, '#8fcf5f')]), blush: face([dot(.06, .045, fx - .16, ey - .12, Z - .003, '#ff9fae'), dot(.06, .045, fx + .17, ey - .12, Z - .003, '#ff9fae')]),
      mKiss: face([P(disc(.08, .075), '#d8283f', fx, my, Z, { flat: true }), P(pen(circ(.085, 12, .08), .018, true), INK, fx, my, Z + .01), ink([[fx - .04, my, Z + .02], [fx + .04, my, Z + .02]], .014)]), mJoy: face([poly(ring([[-.14, .05], [-.09, -.07], [0, -.11], [.09, -.07], [.14, .05], [0, .03]]), '#a3152c', fx, my + .03, Z), P(pen([[-.14, .05], [-.09, -.07], [0, -.11], [.09, -.07], [.14, .05], [0, .03]], .018, true), INK, fx, my + .03, Z + .01)]), mYuck: face([ink([[fx - .12, my - .03, Z], [fx - .05, my + .05, Z], [fx + .03, my, Z], [fx + .12, my + .05, Z]], .026), P(flat(shape(ring([[-.05, .05], [.05, .05], [.055, -.09], [0, -.13], [-.055, -.09]]))), '#ff7d8f', fx + .02, my - .04, Z + .005, { flat: true }), ink([[fx - .035, my, Z + .01], [fx - .035, my - .13, Z + .01], [fx + .02, my - .17, Z + .01], [fx + .075, my - .13, Z + .01], [fx + .075, my, Z + .01]], .016)]), mChew: face([ink([[fx - .08, my, Z], [fx, my - .03, Z], [fx + .09, my + .01, Z]], .03), P(ball(.07, 10, 8), SKIN, fx + .13, my + .02, Z - .04)]), mOh: face([P(disc(.075, .1), '#a3152c', fx, my, Z, { flat: true }), P(pen(circ(.08, 12, .105), .018, true), INK, fx, my, Z + .01)]) },
    sets: { snob: ['eLid', 'mKiss'], joy: ['eJoy', 'blush', 'mJoy'], yuck: ['eTight', 'green', 'mYuck'], chew: ['eLid', 'mChew'], oh: ['eLid', 'mOh'], kiss: ['eJoy', 'blush', 'mKiss'] } });
}
// --- props ---
let seed = 11; const rnd = (a = 1, b) => { seed = (seed * 16807) % 2147483647; const r = seed / 2147483647; return b === undefined ? r * a : a + r * (b - a); };
export function Snail() { // two big eyes on stalks, as on the shelf in the comic
  const g = G(build([P(slab(shape(ring([[-.34, .02], [-.4, .2], [-.3, .36], [-.05, .38], [.2, .28], [.42, .2], [.72, .02], [.4, .0], [0, -.02]])), .2, .07, 3), '#c3cf52'), ink([[-.26, .14, .18], [-.18, .22, .18], [-.11, .12, .18], [-.03, .22, .18], [.05, .14, .18]], .024)]));
  const st = G(); st.position.set(-.16, .3, 0); for (const s of [-1, 1]) st.add(build([P(cyl(.045, .055, .5, 10), '#c3cf52', s * .2, .22, 0, { rz: -s * .68 }), P(ball(.17, 16, 12), '#ffffff', s * .4, .46, 0), dot(.07, .08, s * .4, .46, .18), dot(.024, .024, s * .4 + .03, .49, .19, '#fff')])); g.add(st); g.st = st;
  return { g, update(t) { st.rotation.z = Math.sin(t * 2.4) * .12; g.scale.y = (g.userData.s ?? 1) * (1 + Math.sin(t * 4) * .03); } };
}
export const SLICE = Math.PI / 4;
export function Pizza() {
  const g = new THREE.Group(), lay = new THREE.Group(), R = 1.22, H = SLICE / 2; lay.rotation.x = -Math.PI / 2; g.add(lay);
  const at = (r, a) => [Math.cos(a) * r, Math.sin(a) * r], wedge = (r0, r1, h, w = 0) => { const a = [at(r0, 0)]; for (let i = 0; i <= 7; i++) { const u = -h + 2 * h * i / 7; a.push(at(r1 + (i % 2 ? w : -w), u)); } return a; };
  const squig = (x, y, a, s = 1) => pen([[-.16, .03], [-.06, .09], [.02, -.05], [.1, .03], [.17, -.05]].map(([u, v]) => [x + (u * Math.cos(a) - v * Math.sin(a)) * s, y + (u * Math.sin(a) + v * Math.cos(a)) * s, .16]), .035);
  const slices = Array.from({ length: 8 }, (_, i) => {
    const s = new THREE.Group(); s.rotation.z = (i + .5) * SLICE; lay.add(s);
    s.base = build([P(slab(shape(wedge(.02, R, H - .012)), .07, .02, 1), '#e8b15f', 0, 0, .05), P(slab(shape(wedge(.05, R - .14, H - .03, .03)), .03, .01, 1), i % 3 ? '#f7a928' : '#f2c14a', 0, 0, .11), P(pen(Array.from({ length: 6 }, (_, j) => [...at(R + rnd(-.03, .05), -H + .06 + (2 * H - .12) * j / 5), .1 + rnd(-.02, .04)]), .115), '#c98339')]);
    const k1 = rnd(.5, .7), k2 = rnd(.85, .98);
    s.tops = { ketchup: build([P(squig(k1, rnd(-.07, .07), rnd(3)), '#e0281f'), P(squig(k2, rnd(-.2, .2), rnd(3), .9), '#e0281f')]), miele: build([P(slab(shape(ring(circ(rnd(.11, .15), 9, rnd(.14, .2)))), .03, .015, 1), '#ffd23f', k2 - .1, rnd(-.18, .18), .145), P(slab(shape(ring(circ(.07, 7, .09))), .03, .015, 1), '#ffd23f', .4, 0, .145)]), sugar: build(Array.from({ length: 2 }, (_, j) => P(box(.11, .11, .11), '#ffffff', rnd(.5, .95), rnd(-.2, .2), .19, { rz: rnd(3), rx: rnd(-.3, .3) }))) };
    for (const n in s.tops) s.add(s.tops[n]); s.add(s.base); s.home = s.rotation.z; return s;
  });
  const dough = build([P(slab(shape(ring(circ(R + .03, 15, R))), .1, .06, 2), '#fbeecb', 0, 0, .07)]); lay.add(dough);
  const snail = Snail(); snail.g.position.y = .16; snail.g.scale.setScalar(.8); snail.g.userData.s = .8; g.add(snail.g);
  const steam = new THREE.Group(); for (let i = 0; i < 3; i++) { const w = build([ink([[0, 0], [.16, .25], [-.06, .55], [.18, .85], [.06, 1.1], [-.14, 1.08]], .035)], { outline: false }); w.position.x = (i - 1) * .75; steam.add(w); } steam.position.y = .35; g.add(steam);
  return { g, lay, slices, dough, snail, steam, R,
    full() { slices.forEach(s => { if (s.parent !== lay) lay.add(s); s.position.set(0, 0, 0); s.rotation.set(0, 0, s.home); s.scale.setScalar(1); s.visible = s.base.visible = true; for (const n in s.tops) s.tops[n].visible = true; }); dough.visible = false; snail.g.visible = true; snail.g.rotation.x = 0; steam.visible = true; g.rotation.set(0, 0, 0); g.scale.setScalar(1); g.visible = true; return this; },
    raw() { this.full(); slices.forEach(s => { s.base.visible = false; for (const n in s.tops) s.tops[n].visible = false; }); dough.visible = true; snail.g.visible = steam.visible = false; return this; },
    top(n) { slices.forEach(s => { s.tops[n].visible = true; }); },
    update(t) { snail.update(t); steam.children.forEach((w, i) => { const k = (t * .45 + i / 3) % 1; w.position.y = k * .7; w.scale.set(1, .5 + k * .6, 1); w.visible = k < .88; w.rotation.z = Math.sin(t * 2 + i) * .1; }); } };
}
export const items = {
  farina: () => build([P(slab(shape([...curve([[-.42, .0], [-.46, .5], [-.44, 1.06]], 6), ...curve([[.44, 1.06], [.48, .5], [.42, 0]], 6)]), .5, .07, 2), '#fff7e4', 0, .05, 0), P(disc(.37, .09), '#ffffff', 0, 1.1, .335, { flat: true }), P(pen(circ(.38, 14, .09), .024, true), INK, 0, 1.1, .34), P(word(WORDS.farina, .72, .03), INK, 0, .58, .33)]),
  ketchup: () => build([...[.16, .42, .66].map((y, i) => P(ball(.27 - i * .03, 20, 12), '#e0281f', 0, y, 0, { sy: .72 })), P(cyl(.04, .13, .26, 12), '#ffffff', 0, .92, 0)]),
  miele: () => build([P(rbox(.84, .72, .6, .12), '#ffc52e', 0, .36, 0), P(slab(shape([[-.48, 1.0], [.48, 1.0], [.5, .66], [.38, .78], [.28, .62], [.14, .76], [0, .62], [-.14, .76], [-.28, .62], [-.4, .76], [-.5, .62]]), .6, .05, 2), '#ffffff'), P(word(WORDS.miele, .68, .03), INK, 0, .32, .31)]),
  zucchero: () => build([[-.3, .13, 0], [0, .13, .05], [.3, .13, 0], [-.15, .39, 0], [.15, .39, .03], [0, .65, 0]].map(([x, y, z], i) => P(rbox(.25, .25, .25, .03), '#ffffff', x, y, z, { ry: i * .13 - .3 }))),
};
export function Cloche() {
  const g = new THREE.Group(), dome = build([P(new THREE.SphereGeometry(.92, 28, 12, 0, 6.2832, 0, Math.PI / 2), '#d4dbe2', 0, 0, 0, { sy: .82 }), P(ball(.11, 14, 10), '#ffd321', 0, .84, 0), ink([[-.5, .25, .72], [-.42, .48, .66], [-.25, .62, .6]], .035)]), plate = build([P(cyl(1.16, .9, .1, 36), '#ffffff', 0, .05, 0), P(pen(circ(.82, 22), .018, true), INK, 0, .11, 0, { rx: -Math.PI / 2 })]), snail = Snail();
  dome.position.y = .1; snail.g.position.y = .1; snail.g.scale.setScalar(.62); snail.g.userData.s = .62; const rays = new THREE.Group(); for (let i = 0; i < 9; i++) { const r = build([ink([[.78, 0], [1.1, 0]], .04)], { outline: false }); r.rotation.z = .25 + i / 8 * (Math.PI - .5); rays.add(r); } rays.position.y = .35; g.add(plate, snail.g, dome, rays); return { g, dome, snail, rays };
}
// The bill: a paper ribbon that keeps coming.
export function Bill(pts) {
  const g = new THREE.Group(), c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), L = c.getLength(), n = Math.round(L / .44), seg = [];
  for (let i = 0; i < n; i++) { const s = build([P(box(.47, .74, .03), '#ffffff'), ...[-.13, .09].map(x => ink(Array.from({ length: 6 }, (_, j) => [x + (j % 2 ? .025 : -.025), -.28 + j * (.4 + rnd(.12)) / 5, .025]), .017)), dot(.035, .035, .0, .3, .022)], { outline: false }); const e = build([ink([[-.24, .37], [.24, .37]], .022), ink([[-.24, -.37], [.24, -.37]], .022)], { outline: false }); s.add(e); const u = (i + .5) / n, p = c.getPointAt(u), t = c.getTangentAt(u); s.position.copy(p); s.home = p; s.y0 = p.y; s.rotation.z = Math.atan2(t.y, t.x); s.visible = false; g.add(s); seg.push(s); }
  return { g, seg, n, update(t) { seg.forEach((s, i) => { if (s.visible) s.position.y = s.home.y + Math.sin(t * 2.4 - i * .4) * .07; }); } };
}
export function Bulb() {
  const g = new THREE.Group(), glass = (c) => build([P(slab(shape([...curve([[-.28, -.55], [-.34, -.2], [-.72, .2], [-.78, .7], [-.4, 1.15], [0, 1.27], [.4, 1.15], [.78, .7], [.72, .2], [.34, -.2], [.28, -.55]], 12)]), .34, .12, 3), c), P(rbox(.62, .5, .42, .08), '#c9d0d6', 0, -.78, 0), ink([[-.14, -.5, .3], [-.18, .1, .3], [-.24, .5, .3], [0, .72, .3], [.24, .5, .3], [.18, .1, .3], [.14, -.5, .3]], .045), ink([[-.08, .2, .3], [0, .5, .3], [.08, .2, .3]], .04)]);
  const off = glass('#eef1ec'), on = glass('#ffe25a'), rays = new THREE.Group();
  for (let i = 0; i < 7; i++) { const r = build([ink([[0, 1.05], [0, 1.5]], .065)], { outline: false }); r.rotation.z = -1.5 + i * .5; rays.add(r); } rays.position.y = .5; on.visible = rays.visible = false; g.add(off, on, rays);
  return { g, rays, set(v) { off.visible = !v; on.visible = rays.visible = v; } };
}
