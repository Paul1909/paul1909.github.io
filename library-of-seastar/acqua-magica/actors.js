// The cast, modelled on the pen drawings: Jenny, the cat in the frame, her plants, and the props.
import { THREE, INK, P, build, curve, ring, shape, slab, flat, disc, ball, box, cyl, rbox, pen, circ, word, MAT, mk } from './ink.js';
import { WORDS } from './words.js';
const G = (...c) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
const ink = (pts, r, x = 0, y = 0, z = 0) => P(pen(pts, r), INK, x, y, z);
const dot = (rx, ry, x, y, z = 0, c = INK) => P(disc(rx, ry), c, x, y, z, { flat: true });
const face = parts => build(parts, { outline: false });
const poly = (pts, c, x = 0, y = 0, z = 0) => P(flat(shape(pts)), c, x, y, z, { flat: true });
const HAIR = '#14705a', SKIN = '#ffd9bd', DRESS = '#ff8f78', STRAW = '#ffd766', PINK = '#ff82b4', BLUE = '#2f9be8';

// A limb hangs down from its joint; up = first half, lo = second half (with hand or foot), h = length of a half.
function limb(side, h, up, lo, mat) { const a = new THREE.Group(), b = new THREE.Group(); a.add(build(up, { mat })); b.add(build(lo, { mat })); b.position.y = -h; a.add(b); a.lo = b; a.side = side; return a; }
const POSE = {
  rest: { l: [.3, .08], r: [.3, .08] }, up: { l: [2.5, .25], r: [2.5, .25] }, wave: { l: [.4, .2], r: [2.5, .3] }, wide: { l: [1.15, .15], r: [1.15, .15] }, hips: { l: [.95, -1.7], r: [.95, -1.7] },
  eyes: { l: [1.05, 2.45], r: [1.05, 2.45] }, read: { l: [.62, -1.35], r: [.62, -1.35] }, can: { l: [.35, .1], r: [.4, .1] }, pour: { l: [.5, .2], r: [1.45, .15] }, run: { l: [.9, .8], r: [.9, .8] }, show: { l: [.4, .2], r: [2.2, .1] }, throwL: { l: [2.7, .1], r: [.4, .1] }, drop: { l: [.55, .2], r: [1.25, -.35] },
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
      const a = this.arm[s], l = this.leg[s], S = a.side, ph = s === 'l' ? 0 : Math.PI, still = this.tgt === POSE.can || this.tgt === POSE.pour;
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
export function Hat() {
  const g = G(build([P(cyl(.84, .84, .13, 30), STRAW, 0, 0, 0, { sz: .78 }), P(slab(shape(ring([[-.5, .04], [-.47, .42], [-.36, .78], [-.17, .86], [.02, .72], [.2, .86], [.4, .76], [.49, .4], [.52, .04]])), .56, .14, 3), STRAW), P(rbox(1.04, .14, .86, .05), PINK, 0, .15, 0), ink([[.02, .7, .43], [.06, .56, .44]], .026)]));
  g.add(Flower('#ffffff', .3, [-.58, .1, .5])); return g;
}
export function Flower(c = '#ffffff', s = .3, at = [0, 0, 0]) { // six loops round a button, as on the hat
  const g = build([...Array.from({ length: 6 }, (_, i) => P(slab(shape(ring([[0, .1], [.17, .3], [.13, .58], [0, .68], [-.13, .58], [-.17, .3]])), .1, .04, 2), c, 0, 0, 0, { s: s * 1.5, rz: i * 1.047 })), P(ball(.3, 12, 9), '#ffb629', 0, 0, .05, { s })]); g.position.set(...at); return g;
}
export function Jenny() {
  const hy = 2.66, z = .33, ey = hy - .03, my = hy - .3, EX = .195;
  const zigzag = (x0, x1, y, h, n) => Array.from({ length: n * 2 + 1 }, (_, i) => [x0 + (x1 - x0) * i / (n * 2), y + (i % 2 ? -h : 0)]);
  const bob = G(build([
    P(slab(shape([...curve([[.62, hy - .3], [.66, hy + .15], [.5, hy + .52], [0, hy + .66], [-.5, hy + .52], [-.66, hy + .15], [-.62, hy - .3]], 14), ...zigzag(-.66, -.3, hy - .42, .2, 3), [-.24, hy - .2], [.24, hy - .2], ...zigzag(.3, .66, hy - .42, .2, 3)]), .34, .09, 3), HAIR, 0, 0, -.1),
    P(slab(shape([...curve([[.5, hy + .2], [.46, hy + .48], [0, hy + .62], [-.46, hy + .48], [-.5, hy + .2]], 10), ...zigzag(-.46, .46, hy + .22, .09, 6)]), .1, .05, 2), HAIR, 0, 0, .26),
    ...[-.34, -.17, 0, .17, .34].map(x => poly([[x - .012, hy + .5], [x + .012, hy + .5], [x * 1.12, hy + .26]], '#0b4f3d', 0, 0, .375))]));
  const spikes = [[-.5, .55, -.1], [-.33, 1.15, -.06], [-.17, 1.35, -.02], [0, 1.25, .02], [.17, 1.4, .03], [.33, 1.2, .07], [.5, .6, .12]];
  const boom = G(build([...spikes.map(([x, h, a]) => P(slab(shape([[-.15, 0], [-.04, h * .6], [0, h], [.05, h * .55], [.15, 0]]), .2, .05, 2), HAIR, x, hy + .22, .05, { rz: -a * 1.6 })), ...[-1, 1].flatMap(s => [[.25, 1.9, .55], [0, 1.65, .7], [-.25, 1.35, .6]].map(([y, a, h]) => P(slab(shape([[-.14, 0], [0, h], [.14, 0]]), .18, .05, 2), HAIR, s * .36, hy + y, -.05, { rz: -s * a }))), P(slab(shape([...curve([[.47, hy + .1], [.44, hy + .42], [0, hy + .56], [-.44, hy + .42], [-.47, hy + .1]], 10), ...zigzag(-.44, .44, hy + .2, .1, 4)]), .12, .05, 2), HAIR, 0, 0, .25)])); boom.visible = false;
  const hat = Hat(); hat.position.set(0, hy + .46, .04); hat.rotation.z = .03;
  const lash = (s, y = 0) => poly([[s * .05, ey + .1 + y], [s * .24, ey + .21 + y], [s * .13, ey + .02 + y]], INK, s * EX, 0, z + .006);
  const bigEye = (s, w = .1, h = .135, y = 0) => [dot(w, h, s * EX, ey + y, z), dot(w * .34, h * .3, s * EX + .035, ey + y + .05, z + .01, '#ffffff'), dot(w * .18, h * .16, s * EX - .03, ey + y - .05, z + .01, '#ffffff'), lash(s, y)];
  const brow = (a, b) => [-1, 1].flatMap(s => ink([[s * .06, ey + a, z + .012], [s * .32, ey + b, z + .012]], .024));
  const J = new Actor('Jenny', { h: 3.2, mid: 1.7, r: .62, arms: [.3, 2.02], legs: [.13, .98], armZ: .06, splay: .02, mouth: [0, my, .4],
    mkArm: s => limb(s, .5, [P(cyl(.07, .06, .52, 12), SKIN, 0, -.25, 0), P(ball(.125, 14, 10), DRESS, 0, .01, 0)], [P(cyl(.06, .05, .44, 12), SKIN, 0, -.21, 0), ...[-.5, -.17, .17, .5].map(a => P(pen([[0, -.41], [Math.sin(a) * .18, -.43 - Math.cos(a) * .16]], .028), SKIN))]),
    mkLeg: s => limb(s, .46, [P(cyl(.085, .075, .48, 12), '#ffffff', 0, -.22, 0), ...[-.08, -.2, -.32].map(y => P(cyl(.088, .088, .045, 12), INK, 0, y, 0))], [P(cyl(.075, .06, .4, 12), '#ffffff', 0, -.19, 0), ...[-.0, -.12, -.24].map(y => P(cyl(.078, .074, .045, 12), INK, 0, y, 0)), P(rbox(.2, .13, .34, .05), '#3f8fd0', s * .02, -.44, .06)]),
    body: [build([P(cyl(.085, .1, .3, 12), SKIN, 0, 2.17, .02), P(slab(shape([...curve([[.3, 2.08], [.27, 1.85], [.2, 1.6], [.3, 1.25], [.5, .88]], 10), ...curve([[.5, .88], [.25, .82], [0, .87], [-.25, .82], [-.5, .88]], 6).slice(1), ...curve([[-.5, .88], [-.3, 1.25], [-.2, 1.6], [-.27, 1.85], [-.3, 2.08]], 10).slice(1), [0, 1.96]]), .34, .09, 3), DRESS), P(rbox(.5, .1, .6, .03), '#ffffff', 0, 1.58, 0), ...[[-.22, 1.1], [.05, 1.22], [.24, 1.03], [-.05, .98]].map(([x, y]) => dot(.045, .045, x, y, .265, '#ffe9a8'))]),
      build([P(slab(shape(ring([[0, hy - .47], [.24, hy - .36], [.42, hy - .05], [.43, hy + .25], [.25, hy + .46], [0, hy + .5], [-.25, hy + .46], [-.43, hy + .25], [-.42, hy - .05], [-.24, hy - .36]])), .34, .12, 4), SKIN), ink([[0, hy - .07, z], [.015, hy - .15, z + .02]], .018)]), bob, boom, hat],
    faces: { eBig: eyes([...bigEye(-1), ...bigEye(1)], ey), eWide: eyes([...[-1, 1].flatMap(s => [dot(.15, .17, s * EX, ey, z - .002, '#ffffff'), P(pen(circ(.15, 14, .17), .02, true), INK, s * EX, ey, z), dot(.06, .07, s * EX, ey, z + .012), lash(s, .05)])], ey), eJoy: eyes([-1, 1].flatMap(s => [ink([[s * EX - .1, ey - .02, z], [s * EX, ey - .07, z], [s * EX + .1, ey - .02, z]], .028), ...[.05, .1].map(d => ink([[s * (EX + d), ey - .04, z], [s * (EX + d + .06), ey + .03, z]], .02))]), ey, false), browA: face(brow(.15, .24)), browS: face(brow(.27, .2)), eCry: eyes([-1, 1].flatMap(s => [ink([[s * EX - .1, ey + .02, z], [s * EX, ey - .05, z], [s * EX + .1, ey + .02, z]], .03), ...tear(s * (EX + .03), ey - .18, z + .01, .75)]), ey, false), blush: face([-1, 1].map(s => dot(.07, .045, s * .3, ey - .19, z - .003, '#ff9fae'))), sweat: face([...tear(.42, hy + .1, z + .05, .9)]),
      mSmile: face([ink([[-.11, my + .03, z], [0, my - .03, z], [.11, my + .03, z]], .026)]), mSad: face([ink([[-.09, my - .03, z], [0, my + .02, z], [.09, my - .03, z]], .026)]), mOh: face([dot(.075, .095, 0, my - .01, z, '#7c0e17'), P(pen(circ(.078, 12, .098), .018, true), INK, 0, my - .01, z + .004)]), mJoy: face([poly(ring([[-.15, .05], [-.09, -.08], [0, -.12], [.09, -.08], [.15, .05], [0, .02]]), '#a3152c', 0, my, z), P(pen([[-.15, .05], [-.09, -.08], [0, -.12], [.09, -.08], [.15, .05], [0, .02]], .02, true), INK, 0, my, z + .006)]) },
    sets: { smile: ['eBig', 'blush', 'mSmile'], sing: ['eJoy', 'blush', 'mOh'], joy: ['eJoy', 'blush', 'mJoy'], hot: ['eBig', 'browS', 'sweat', 'mOh'], oh: ['eWide', 'mOh'], sad: ['eBig', 'browS', 'mSad'], angry: ['eBig', 'browA', 'mSad'], cry: ['eCry', 'browS', 'mSad'], grin: ['eBig', 'blush', 'mJoy'], boom: ['eWide', 'mSad'] } });
  J.hat = hat; J.hair = v => { bob.visible = v !== 'boom'; boom.visible = v === 'boom'; return J; };
  J.hand = (s = 'r') => J.arm[s].lo.localToWorld(new THREE.Vector3(0, -.52, 0)); return J;
}
// Watering can: the origin is the top of the handle, the spout points right.
export function Can() {
  const g = G(build([P(cyl(.36, .42, .72, 24), '#8fd3d6', 0, -.72, 0, { sz: .8 }), P(cyl(.38, .38, .07, 24), '#6fb9bf', 0, -.35, 0, { sz: .8 }), P(pen([[-.34, -.38], [-.26, -.08], [0, .02], [.26, -.08], [.34, -.38]], .05), '#6fb9bf'), P(pen([[.34, -.92], [.62, -.72], [.95, -.36]], .07), '#8fd3d6'), P(cyl(.2, .09, .16, 16), '#6fb9bf', 1.0, -.3, 0, { rz: -.85 })]));
  const magic = G(build([P(cyl(.33, .33, .05, 24), BLUE, 0, -.31, 0, { sz: .8, flat: true })], { mat: mk({ lit: 1 }) })), bub = [0, 1, 2, 3].map(i => { const b = build([P(ball(.07 + i * .015, 12, 9), i % 2 ? '#7cc8ff' : BLUE)], { mat: mk({ lit: 1 }) }); magic.add(b); return b; }); magic.visible = false; g.add(magic);
  return { g, magic, tip: () => g.localToWorld(new THREE.Vector3(1.08, -.24, 0)), update(t) { if (magic.visible) bub.forEach((b, i) => { const k = (t * .7 + i * .25) % 1; b.position.set(Math.sin(i * 2.4) * .18 + Math.sin(t * 3 + i) * .04, -.3 + k * .75, 0); b.scale.setScalar(Math.sin(k * 3.14) + .01); }); } };
}
// A plant on a stem that can bend right over: droop 0 stands up, 1 has its head on the ground. life 1 = in bloom.
export function Plant(kind, dir = 1, c = PINK, n = 6, len = .42) {
  const g = new THREE.Group(), seg = [], dry = [], live = []; let p = g;
  for (let i = 0; i < n; i++) {
    const s = new THREE.Group(), a = build([ink([[0, 0], [0, len]], .05)], { outline: false }), b = build([P(cyl(.065, .07, len * 1.1, 10), '#56b94c', 0, len / 2, 0), ...(i === 1 || i === 3 ? [P(slab(shape(ring([[0, 0], [.22, .2], [.56, .24], [.3, .0]])), .06, .03, 2), '#79cf57', 0, .1, 0, { rz: .35, sx: i === 1 ? 1 : -1 })] : [])]);
    s.add(a, b); dry.push(a); live.push(b); s.position.y = i ? len : 0; p.add(s); seg.push(s); p = s;
  }
  const head = new THREE.Group(); head.position.y = len; p.add(head);
  const bud = build([P(slab(shape([...curve([[-.14, 0], [-.24, .22], [-.2, .5]], 8), [-.13, .72], [-.07, .52], [0, .8], [.07, .52], [.15, .7], ...curve([[.2, .48], [.24, .22], [.14, 0]], 8)]), .16, .06, 2), '#c69a63'), ink([[-.06, .12, .15], [-.07, .4, .15]], .018), ink([[.07, .14, .15], [.06, .38, .15]], .018)]);
  const fl = kind === 'tulip' ? build([P(slab(shape([...curve([[0, 0], [-.36, .12], [-.46, .5], [-.4, .95]], 10), [-.24, .7], [-.12, 1], [0, .7], [.14, 1], [.25, .7], ...curve([[.4, .95], [.46, .5], [.36, .12], [0, 0]], 10).slice(0, -1)]), .3, .12, 3), c)]) : G(build([...Array.from({ length: 5 }, (_, i) => P(ball(.24, 16, 12), c, Math.sin(i * 1.257) * .32, .42 + Math.cos(i * 1.257) * .32, 0, { sz: .5 })), P(ball(.2, 16, 12), '#ffb629', 0, .42, .1)]));
  head.add(bud, fl); g.userData.plant = true;
  const o = { g, head, droop: .2, life: 0, wob: 0, v: 0, ph: Math.random() * 6,
    update(dt, t) { o.v += (-o.wob * 120 - o.v * 5) * dt; o.wob += o.v * dt; const a = -dir * (o.droop * 2.95 / n + o.wob * .25) + Math.sin(t * 1.5 + o.ph) * .012; seg.forEach((s, i) => { s.rotation.z = a * (.35 + i * 1.3 / (n - 1)); }); const L = Math.max(.001, o.life), d = o.life > .5; dry.forEach(q => { q.visible = !d; }); live.forEach(q => { q.visible = d; }); bud.visible = o.life < .5; bud.scale.setScalar(Math.max(.01, 1 - o.life * 1.6)); fl.visible = o.life > .3; fl.scale.setScalar(Math.max(.01, (L - .3) / .7)); head.rotation.y = d ? Math.sin(t * 1.1 + o.ph) * .25 : 0; },
    tip: () => head.localToWorld(new THREE.Vector3(0, .4, .1)) };
  return o;
}
// The portrait over the watering can: a cat with very tall ears.
export function Cat() {
  const g = new THREE.Group(), w = (a, b, n) => { const o = []; const e = (x0, y0, x1, y1) => { for (let i = 0; i < n; i++) { const k = i / n, s = Math.sin(k * Math.PI * 5) * .09, dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy); o.push([x0 + dx * k + dy / l * s, y0 + dy * k - dx / l * s]); } }; e(-a, -b, a, -b); e(a, -b, a, b); e(a, b, -a, b); e(-a, b, -a, -b); return o; };
  g.add(build([P(slab(shape(w(1.5, 1.5, 24)), .12, .07, 2), '#f0b64a', 0, 0, 0), P(rbox(2.25, 2.25, .06, .03), '#bfe5ef', 0, 0, .1), ...[[0, 1.32], [0, -1.32], [1.32, 0], [-1.32, 0]].flatMap(([x, y]) => [P(ball(.09, 12, 9), '#ff6f5e', x, y, .13), ...[-1, 1].map(s => ink(x ? [[x, y + s * .17, .15], [x, y + s * .33, .15]] : [[x + s * .17, y, .15], [x + s * .33, y, .15]], .022))])]));
  const cat = new THREE.Group(); cat.position.set(.05, -.1, .16); g.add(cat);
  const tail = build([P(pen([[-.28, -.78], [-.62, -.62], [-.86, -.3], [-.9, .05]], .085), '#f7f2e8'), P(pen([[-.88, -.14], [-.9, .05], [-.88, .16]], .1), HAIR)]); cat.add(tail);
  cat.add(build([P(slab(shape(ring([[-.28, -.92], [-.3, -.5], [-.14, -.25], [.14, -.25], [.3, -.5], [.28, -.92]])), .1, .04, 2), '#f7f2e8', 0, 0, .02), P(slab(shape([[-.16, -.26], [.16, -.26], [.1, -.5], [0, -.66], [-.1, -.5]]), .05, .03, 1), HAIR, 0, 0, .1), ...[-1, 1].flatMap(s => [P(slab(shape([[s * .12, .34], [s * .27, 1.08], [s * .44, .26]]), .1, .04, 2), s < 0 ? HAIR : '#f7f2e8', 0, 0, .0), P(slab(shape([[s * .32, .3], [s * .5, .1], [s * .62, -.2], [s * .5, -.16], [s * .48, -.44], [s * .38, -.26], [s * .3, -.4], [s * .26, 0]]), .08, .03, 1), HAIR, 0, 0, .02)]), P(slab(shape(ring([[0, -.34], [.3, -.16], [.4, .12], [.3, .36], [0, .4], [-.3, .36], [-.4, .12], [-.3, -.16]])), .16, .06, 3), '#f7f2e8', 0, 0, .1)]));
  const Z = .26, lids = [], pup = []; for (const s of [-1, 1]) { cat.add(build([dot(.15, .15, s * .17, .17, Z, '#ffffff'), P(pen(circ(.15), .022, true), INK, s * .17, .17, Z + .004)], { outline: false })); const p = build([dot(.08, .09, 0, 0, 0), dot(.03, .03, .03, .035, .006, '#fff')], { outline: false }); p.position.set(s * .17, .17, Z + .012); cat.add(p); pup.push(p); const l = build([ink([[-.14, 0, 0], [0, -.05, 0], [.14, 0, 0]], .03), dot(.16, .16, 0, 0, -.006, '#f7f2e8')], { outline: false }); l.position.set(s * .17, .17, Z + .03); l.visible = false; cat.add(l); lids.push(l); }
  cat.add(build([poly([[-.05, .0], [.05, .0], [0, -.06]], INK, 0, 0, Z), ink([[0, -.06, Z], [0, -.12, Z], [-.09, -.16, Z], [-.13, -.12, Z]], .02), ink([[0, -.12, Z], [.09, -.16, Z], [.13, -.12, Z]], .02), ...[-1, 1].flatMap(s => [ink([[s * .2, -.06, Z], [s * .42, -.02, Z]], .013), ink([[s * .2, -.1, Z], [s * .42, -.12, Z]], .013)])], { outline: false }));
  const o = { g, hop: 0, wink: 0, lookX: 0, lookY: 0, update(dt, t) { o.hop *= Math.exp(-dt * 4); o.wink -= dt; tail.rotation.z = Math.sin(t * 1.8) * .1 + o.hop * Math.sin(t * 20) * .2; cat.position.y = -.1 + Math.abs(Math.sin(t * 12)) * o.hop * .14; const b = Math.sin(t * .9) > .985; lids[0].visible = b || o.wink > 0; lids[1].visible = b; pup.forEach((p, i) => { p.visible = !lids[i].visible; p.position.x = (i ? 1 : -1) * .17 + o.lookX * .055; p.position.y = .17 + o.lookY * .05; }); } };
  return o;
}
// The open recipe: her own words on the pages.
export function Tome() {
  const g = new THREE.Group(), u = .0072; const line = (ks, y, x0, s = 1) => { let x = x0; return ks.map(k => { const w = WORDS[k].w * u * s, h = (WORDS[k].t + WORDS[k].b) / 2 * u * s, q = P(word(WORDS[k], w, .02), INK, x + w / 2, y - h, .09); x += w + .13 * s; return q; }); };
  const page = (side, parts) => { const p = G(build([P(rbox(1.95, 2.75, .12, .03), '#fffdf4', side * .98, 0, 0), P(rbox(2.06, 2.95, .08, .04), BLUE, side * 1.0, 0, -.1), ...parts])); p.rotation.y = -side * .3; g.add(p); };
  page(-1, [...line(['aqua2'], .32, -1.68, 1.35), ...line(['magica'], -.55, -1.74, 1.2)]);
  page(1, [...line(['uno', 'pianta'], .78, .26), ...line(['cossi', 'di'], .33, .58, .8), ...line(['tre', 'zuchero'], -.05, .2, .95), ...line(['uno2', 'gocca'], -.56, .2), ...line(['di2', 'aqua3'], -1.08, .2, .98)]);
  return g;
}
export function Book(c = '#ff8f78', label) { // closed book; label = a traced word on the cover
  const g = G(build([P(rbox(.95, 1.25, .28, .05), c), P(rbox(.9, 1.15, .2, .03), '#fffdf4', .05, 0, 0), ...(label ? [P(rbox(.74, .36, .03, .03), '#fffdf4', .02, .2, .15), P(word(WORDS[label], .62, .02), INK, .02, .2, .2)] : [ink([[-.25, .25, .16], [.27, .25, .16]], .022), ink([[-.25, .1, .16], [.2, .1, .16]], .022)])])); return g;
}
export function OpenBook(label) { // held in front of Jenny: we see the covers
  const g = new THREE.Group(); for (const s of [-1, 1]) { const p = G(build([P(rbox(.72, .92, .09, .03), label ? '#7ccf6a' : '#ffb629', s * .37, 0, 0), ...(label && s < 0 ? [P(rbox(.6, .28, .02, .03), '#fffdf4', s * .37, .08, .05), P(word(WORDS[label], .5, .02), INK, s * .37, .08, .08)] : [.18, .04, -.1, -.24].map(y => ink([[s * .37 - .2, y, .07], [s * .37 + .2, y + .02, .07]], .018)))])); p.rotation.y = s * .42; g.add(p); } return g;
}
export function Cauldron() {
  const g = new THREE.Group(), C = '#5c7287'; const body = G(build([P(ball(1.72, 36, 22), C, 0, 1.45, 0, { sy: .82, sz: .8 }), P(new THREE.TorusGeometry(1.5, .2, 12, 40).rotateX(Math.PI / 2), '#6f879d', 0, 2.45, 0, { sz: .8 }), ...[-1, 1].flatMap(s => [P(cyl(.14, .1, .5, 10), C, s * .9, .18, .3)]), ...[-1, 1].map(s => P(new THREE.TorusGeometry(.25, .06, 8, 20), '#6f879d', s * 1.72, 1.9, 0, { ry: .5 })), ink([[-1.05, 1.9, 1.2], [-1.2, 1.5, 1.13], [-1.1, 1.05, 1.12]], .035)])); g.add(body);
  const lit = mk({ lit: 1 }), liq = ['#cfe3df', '#b9dfcf', '#8fd6d2', '#6fc8e6', '#4eb2f0', BLUE].map(c => { const q = build([P(cyl(1.42, 1.42, .06, 36), c, 0, 2.5, 0, { sz: .8, flat: true }), ...[[-.95, .2, .3], [-.45, .5, .38], [.15, .45, .34], [.65, .55, .36], [1.05, .1, .28], [-.2, -.3, .4], [.5, -.35, .36]].map(([x, z, r]) => P(ball(r, 16, 10), c, x, 2.42, z))], { mat: lit }); q.visible = false; g.add(q); return q; });
  const bubs = Array.from({ length: 7 }, (_, i) => { const b = build([P(ball(.13 + (i % 3) * .04, 12, 9), ['#ffffff', '#9fdcff', '#d6f3ff'][i % 3])], { mat: lit }); g.add(b); return b; });
  const fire = build([-1, -.5, 0, .5, 1].map((x, i) => P(slab(shape(ring([[-.2, 0], [-.22, .25], [0, .6 + (i % 2) * .2], [.22, .25], [.2, 0]])), .1, .04, 2), i % 2 ? '#ffb629' : '#ff7a3c', x, .02, .95)), { mat: lit }); g.add(fire);
  const o = { g, body, heat: .4, stage: 0, set(n) { o.stage = n; liq.forEach((q, i) => { q.visible = i === n; }); }, update(dt, t) { fire.scale.y = .85 + Math.sin(t * 13) * .12 + o.heat * .25; liq[o.stage].position.y = Math.sin(t * 3) * .03; liq[o.stage].rotation.y = Math.sin(t * .8) * .3; body.rotation.z = Math.sin(t * 30) * .012 * o.heat; bubs.forEach((b, i) => { const k = (t * (.35 + o.heat * .6) + i * .143) % 1; b.position.set((i % 2 ? 1 : -1) * (.72 + (i * .37) % .6), 2.45 + k * (1 + o.heat * 1.6), Math.cos(i * 1.7) * .5); b.scale.setScalar(Math.max(.01, Math.sin(k * 3.1416) * (.5 + o.heat * .6))); }); } };
  o.set(0); return o;
}
export const sugar = () => build([P(box(.46, .46, .46), '#ffffff'), ...[[-.1, .08], [.08, -.06], [.02, .13], [-.07, -.12]].map(([x, y]) => dot(.022, .022, x, y, .235))]);
export const drop = (s = 1) => build([P(slab(shape(ring([[0, .5], [.17, .16], [.27, -.1], [.17, -.3], [0, -.36], [-.17, -.3], [-.27, -.1], [-.17, .16]])), .14, .1, 3), '#5cc0ff', 0, 0, 0, { s }), P(pen([[-.13, -.06], [-.1, -.2]], .03), '#ffffff', 0, 0, .18, { flat: true, s })], { mat: mk({ lit: 1 }) });
export function Note(two) { // the notes she sings
  return build(two ? [dot(.13, .1, -.2, -.25), dot(.13, .1, .24, -.17), ink([[-.09, -.25], [-.09, .28]], .032), ink([[.35, -.17], [.35, .36]], .032), ink([[-.09, .28], [.35, .36]], .05)] : [dot(.14, .11, 0, -.26), ink([[.12, -.26], [.12, .3]], .034), ink([[.12, .3], [.28, .18], [.3, 0]], .034)], { outline: false });
}
export function Mark(k) { // the "!?" over her head
  const g = G(build(k === '!' ? [ink([[0, .5], [0, -.05]], .07), P(ball(.085, 12, 9), INK, 0, -.28, 0)] : [ink([[-.2, .32], [-.1, .5], [.12, .5], [.2, .3], [.02, .08], [0, -.06]], .06), P(ball(.085, 12, 9), INK, 0, -.28, 0)], { outline: false })); return g;
}
export const puff = (c, s = 1) => build([P(slab(shape(ring([[-.1, -.5], [.6, -.62], [.45, -.34], [1.05, -.3], [.75, -.02], [1.2, .18], [.72, .28], [.95, .62], [.35, .5], [-.1, .5]])), .3, .1, 2), c, 0, 0, 0, { s })]);
// The blue planet. The map is drawn here, by hand, longitude by latitude.
const LAND = [[[-168, 66], [-156, 71], [-125, 70], [-95, 73], [-82, 68], [-94, 60], [-80, 52], [-78, 62], [-64, 58], [-56, 51], [-70, 44], [-76, 35], [-81, 26], [-84, 30], [-97, 27], [-97, 19], [-88, 21], [-83, 10], [-78, 8], [-92, 14], [-106, 21], [-113, 31], [-123, 39], [-125, 49], [-140, 60], [-158, 56]], [[-78, 8], [-62, 10], [-50, 1], [-35, -7], [-40, -21], [-52, -32], [-65, -42], [-68, -54], [-75, -49], [-71, -30], [-70, -18], [-81, -5]], [[-45, 60], [-20, 70], [-20, 81], [-50, 82], [-70, 77], [-54, 70]],
  [[-16, 14], [-17, 22], [-6, 35], [10, 37], [20, 32], [32, 31], [43, 12], [51, 12], [40, -4], [40, -15], [33, -27], [20, -35], [12, -17], [9, 4], [-8, 5]], [[-9, 37], [-9, 43], [-1, 44], [-4, 48], [8, 54], [10, 58], [5, 60], [14, 67], [28, 71], [60, 69], [80, 73], [105, 77], [140, 73], [178, 69], [162, 59], [156, 51], [142, 58], [135, 44], [122, 39], [121, 28], [108, 20], [106, 9], [100, 4], [98, 16], [90, 22], [80, 7], [73, 20], [60, 25], [57, 18], [44, 12], [35, 29], [36, 36], [27, 37], [30, 41], [23, 37], [19, 41], [13, 45], [18, 40], [16, 38], [9, 44], [3, 43], [-2, 36]], [[114, -22], [114, -34], [130, -32], [140, -38], [150, -38], [153, -27], [143, -11], [136, -15], [130, -12]], [[-5, 50], [1, 51], [-2, 56], [-5, 58]], [[131, 32], [140, 36], [143, 43], [137, 37]], [[96, 5], [106, -6], [120, -9], [118, 3], [140, -3], [146, -8], [130, -6], [110, -7]], [[44, -25], [50, -15], [47, -25]], [[-180, -72], [-120, -73], [-60, -65], [0, -70], [80, -67], [150, -67], [180, -72], [180, -90], [-180, -90]]];
export function Planet(R = 5) {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const x = c.getContext('2d'), X = a => (a + 180) / 360 * 2048, Y = b => (90 - b) / 180 * 1024; x.fillStyle = '#3aa3ee'; x.fillRect(0, 0, 2048, 1024);
  x.lineCap = x.lineJoin = 'round'; x.strokeStyle = '#2c8fdc'; x.lineWidth = 5; for (let i = -1024; i < 2048; i += 22) { x.beginPath(); x.moveTo(i, 1024); x.lineTo(i + 1024, 0); x.stroke(); }
  for (const l of LAND) { const q = curve(l.map(([a, b]) => [X(a), Y(b)]), 10, true); x.beginPath(); q.forEach((p, i) => i ? x.lineTo(p.x, p.y) : x.moveTo(p.x, p.y)); x.closePath(); const ice = l.every(p => Math.abs(p[1]) > 58 && p[0] < -15) || l[0][1] < -70; x.fillStyle = ice ? '#ffffff' : '#8fd65f'; x.fill(); x.save(); x.clip(); x.strokeStyle = ice ? '#d8ecf5' : '#63b948'; x.lineWidth = 6; for (let i = -1024; i < 2048; i += 20) { x.beginPath(); x.moveTo(i, 1024); x.lineTo(i + 1024, 0); x.stroke(); } x.restore(); x.strokeStyle = INK; x.lineWidth = 8; x.stroke(); }
  const tex = new THREE.CanvasTexture(c); tex.anisotropy = 4; const geo = new THREE.SphereGeometry(R, 72, 48), g = new THREE.Group(), spin = new THREE.Group();
  spin.add(new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: { map: { value: tex } }, vertexShader: 'varying vec2 vU; varying vec3 vN; void main(){ vU = uv; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: 'varying vec2 vU; varying vec3 vN; uniform sampler2D map; void main(){ vec3 c = texture2D(map, vU).rgb; float s = 1. - smoothstep(-.02, .02, dot(vN, normalize(vec3(.42, .6, .68))) - .12); gl_FragColor = vec4(mix(c, c * vec3(.66, .72, .9), s), 1.); }' })));
  spin.add(build([P(ball(R, 48, 32), '#3aa3ee')]).children[1]); // ink outline only
  g.add(spin); return { g, spin, R };
}
