// The cast, modelled on the blue-pen page (faces, hat with the curl, swing) and on the coloured drawings (colours, clothes, animals).
import { THREE, INK, P, build, curve, ring, shape, slab, flat, disc, ball, box, cyl, rbox, pen, circ, spiral, word, MAT } from './ink.js';
const G = (...c) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
const ink = (pts, r, x = 0, y = 0, z = 0) => P(pen(pts, r), INK, x, y, z);
const dot = (rx, ry, x, y, z = 0, c = INK) => P(disc(rx, ry), c, x, y, z, { flat: true });
const poly = (pts, c, x = 0, y = 0, z = 0) => P(flat(shape(pts)), c, x, y, z, { flat: true });
const face = parts => build(parts, { outline: false });
const blob = (pts, d, b, c, x = 0, y = 0, z = 0, o) => P(slab(shape(ring(pts)), d, b, 3), c, x, y, z, o);
const BLACK = '#1b1a24', SKIN = '#fbe0bd';

function limb(side, h, up, lo) { const a = new THREE.Group(), b = new THREE.Group(); a.add(build(up)); b.add(build(lo)); b.position.y = -h; a.add(b); a.lo = b; a.side = side; return a; }
const POSE = {
  rest: { l: [.28, .1], r: [.28, .1] }, back: { l: [.42, -.95], r: [.42, -.95] }, up: { l: [2.5, .25], r: [2.5, .25] }, wave: { l: [.3, .1], r: [2.5, .3] }, wide: { l: [1.45, .25], r: [1.45, .25] },
  ropes: { l: [1.95, .95], r: [1.95, .95] }, hold: { l: [3.0, .05], r: [3.0, .05] }, sleep: { l: [.5, 1.6], r: [.9, 1.7] }, take: { l: [1.5, .2], r: [.5, .2] }, bite: { l: [.95, 2.3], r: [.5, .2] }, selfie: { l: [1.7, .2], r: [1.0, -1.7] },
  point: { l: [.9, -1.5], r: [1.15, .1] }, hips: { l: [.95, -1.7], r: [.95, -1.7] }, think: { l: [.95, -1.7], r: [.9, 2.3] }, guitar: { l: [1.05, .9], r: [.75, -1.35] }, strum: { l: [1.05, .9], r: [.35, -1.5] }, scared: { l: [1.2, 1.9], r: [1.2, 1.9] },
};
export class Actor {
  constructor(name, o) {
    this.name = name; this.root = new THREE.Group(); this.bod = new THREE.Group(); this.root.add(this.bod); this.h = o.h; this.mid = o.mid; this.r = o.r;
    this.spin = G(); this.spin.position.y = o.mid; this.bod.add(this.spin); this.in = G(); this.in.position.y = -o.mid; this.spin.add(this.in); o.body.forEach(b => this.in.add(b));
    this.faces = o.faces; this.sets = o.sets; this.fz = new THREE.Group(); this.in.add(this.fz); for (const k in this.faces) { this.faces[k].visible = false; this.fz.add(this.faces[k]); }
    this.arm = {}; this.leg = {};
    for (const [k, s] of [['l', -1], ['r', 1]]) {
      const a = this.arm[k] = o.mkArm(s); a.position.set(o.arms[0] * s, o.arms[1], o.armZ ?? .05); this.in.add(a);
      const l = this.leg[k] = o.mkLeg(s); l.position.set(o.legs[0] * s, o.legs[1], 0); l.base = o.splay ?? .03; this.in.add(l);
    }
    this.extra = o.extra || {}; this.shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 24), MAT.shadow); this.shadow.rotation.x = -Math.PI / 2; this.shadow.renderOrder = 1; this.root.add(this.shadow);
    this.root.userData.actor = this; this.ph = Math.random() * 6; this.reset();
  }
  reset() {
    this.cur = { l: [.28, .1], r: [.28, .1] }; this.walk = 0; this.turn = 0; this.yaw = 0; this.sq = 0; this.sv = 0; this.y = 0; this.tilt = 0; this.jolt = 0; this.blink = 2; this.lag = 0; this.lx = null; this.sit = 0; this.sitK = 0; this.kick = 0; this.hide = false;
    this.bod.rotation.set(0, 0, 0); this.spin.rotation.set(0, 0, 0); this.root.scale.setScalar(1); this.shadow.visible = true; this.pose('rest'); this.look(Object.keys(this.sets)[0]); return this;
  }
  at(x, y = 0, z = 0) { this.root.position.set(x, y, z); this.y = y; this.lx = x; return this; }
  pose(p) { this.tgt = POSE[p]; return this; }
  look(n) { for (const k in this.faces) this.faces[k].visible = this.sets[n].includes(k); this.mood = n; return this; }
  boing(v = 5) { this.sv += v; return this; }
  update(dt, t) {
    const k = 1 - Math.exp(-dt * 12);
    this.yaw += (this.turn - this.yaw) * (1 - Math.exp(-dt * 9)); this.root.rotation.y = this.yaw; this.sitK += (this.sit - this.sitK) * k;
    this.sv += (-this.sq * 260 - this.sv * 11) * dt; this.sq += this.sv * dt; this.sq = Math.max(-.45, Math.min(.5, this.sq));
    const br = Math.sin(t * 2.6 + this.ph) * .012, w = this.walk, p = t * 11;
    this.bod.scale.set(1 - this.sq * .6 - br, 1 + this.sq + br, 1 - this.sq * .4);
    this.root.position.y = this.y + (w ? Math.abs(Math.sin(p)) * .16 : 0);
    this.bod.rotation.z = this.tilt + (w ? Math.sin(p) * .06 : 0) + this.jolt * Math.sin(t * 46) * .05;
    for (const s of ['l', 'r']) {
      const a = this.arm[s], l = this.leg[s], S = a.side, ph = s === 'l' ? 0 : Math.PI;
      for (const i of [0, 1]) this.cur[s][i] += (this.tgt[s][i] - this.cur[s][i]) * k;
      a.rotation.z = S * (this.cur[s][0] + Math.sin(t * 3 + this.ph + ph) * .04 + (w ? Math.sin(p + ph) * .35 : 0) + this.kick * Math.sin(t * 17 + ph) * .5); a.lo.rotation.z = S * this.cur[s][1];
      l.rotation.z = S * l.base + (w ? Math.sin(p + ph) * .5 : 0) + this.kick * Math.sin(t * 15 + ph) * .55; l.lo.rotation.z = w ? -Math.max(0, Math.cos(p + ph)) * .6 * Math.sign(this.turn || 1) : 0;
      l.rotation.x = -1.25 * this.sitK; l.lo.rotation.x = (1.1 + Math.sin(t * 3 + ph) * .15) * this.sitK;
    }
    if ((this.blink -= dt) < 0) this.blink = 2 + Math.random() * 3.5;
    const b = this.blink < .12 ? .12 : 1; for (const n in this.faces) if (n[0] === 'e' && this.faces[n].userData.open) this.faces[n].scale.y = b;
    const vx = this.lx === null ? 0 : (this.root.position.x - this.lx) / Math.max(dt, .001); this.lx = this.root.position.x;
    if (this.extra.sway) { this.lag += (Math.max(-.35, Math.min(.35, -vx * .07)) + this.sq * .5 - this.lag) * (1 - Math.exp(-dt * 7)); for (const g of [].concat(this.extra.sway)) g.rotation.z = this.lag * (g.k ?? 1) + Math.sin(t * 2.3 + this.ph + (g.k ?? 1)) * .04; }
    this.tick?.(dt, t);
    const sh = Math.max(.25, 1 - this.root.position.y * .12); this.shadow.position.y = .02 - this.root.position.y / this.root.scale.y; this.shadow.scale.set(this.r * 1.25 * sh, this.r * .7 * sh, 1);
  }
}
const eyes = (parts, y, open = true) => { const g = build(parts.map(p => { p.g.translate(0, -y, 0); return p; }), { outline: false }); g.position.y = y; g.userData.open = open; return g; };
const ringEye = (x, y, r, z, px = 0, py = 0, pr = .5, k = 1.14) => [dot(r, r * k, x, y, z, '#ffffff'), P(pen(circ(r, 14, r * k), .03, true), INK, x, y, z + .01), dot(r * pr, r * pr * 1.1, x + px, y + py, z + .02, BLACK), dot(r * pr * .36, r * pr * .36, x + px + r * .16, y + py + r * .2, z + .03, '#ffffff')];
const happyEye = (x, y, s, z, r = .035) => ink([[x - s, y - s * .5, z], [x, y + s * .55, z], [x + s, y - s * .5, z]], r);
const grinM = (x, y, w, h, z, r = .022) => { const a = ring([[-w, .5 * h], [-w * .75, -h * .35], [0, -h * .7], [w * .75, -h * .35], [w, .5 * h], [0, h * .36]]); return [P(flat(shape(a)), '#8c1a2c', x, y, z, { flat: true }), P(pen(a.map(p => [p.x, p.y]), r, true), INK, x, y, z + .01), dot(w * .42, h * .2, x, y - h * .34, z + .005, '#ff8f9c')]; };
const tear = (x, y, z, s = 1) => [P(flat(shape(ring([[0, .16], [.085, -.02], [0, -.11], [-.085, -.02]]))), '#8fd6f5', x, y, z, { flat: true, s })];
const flower = (x, y, z, s = 1, c = '#d8321f') => [...Array.from({ length: 6 }, (_, i) => { const a = i / 6 * 6.283 + .3; return P(slab(shape(ring([[0, .02], [.085, .14], [0, .27], [-.085, .14]])), .03, .025, 1), c, x, y, z, { rz: a, s }); }), P(ball(.085, 12, 8), '#ffd321', x, y, z + .05, { s })];
const FX = .36; // where the faces sit

// Katy's face; also used on the candle, one size up or down.
function girlFaces(y, z, { eye = '#8d929c', k = 1, dark = false } = {}) {
  const E = .215 * k, ey = y + .0, my = y - .29 * k, lash = s => { const q = (a, b) => [s * (E + a * k), ey + b * k, z + .03]; return [ink([q(-.13, .09), q(0, .145), q(.13, .09), q(.2, .12)], .03 * k), ink([q(.1, .1), q(.17, .19)], .022 * k)]; };
  const ep = s => [...(dark ? [dot(.19 * k, .15 * k, s * E, ey - .005, z - .005, BLACK)] : []), dot(.125 * k, .135 * k, s * E, ey, z, '#ffffff'), dot(.1 * k, .115 * k, s * E, ey, z + .01, eye), dot(.05 * k, .062 * k, s * E, ey, z + .02, BLACK), dot(.026 * k, .026 * k, s * E + .035 * k, ey + .045 * k, z + .03, '#ffffff'), ...lash(s)];
  const line = (pts, r = .03) => ink(pts.map(([a, b]) => [a * k, b * k, z]), r * k, 0, 0, 0);
  const at = (pts, oy) => pts.map(([a, b]) => [a, b + oy / k]);
  return {
    eOpen: eyes([...ep(-1), ...ep(1)], ey), eWide: eyes([...ringEye(-E, ey, .14 * k, z, 0, 0, .34, 1.2), ...ringEye(E, ey, .14 * k, z, 0, 0, .34, 1.2), line(at([[-.34, .22], [-.16, .28]], ey), .028), line(at([[.16, .28], [.34, .22]], ey), .028)], ey),
    eShut: eyes([...[-1, 1].flatMap(s => [ink([[s * (E - .12 * k), ey + .02 * k, z], [s * E, ey - .035 * k, z], [s * (E + .12 * k), ey + .03 * k, z], [s * (E + .2 * k), ey + .12 * k, z]], .034 * k), ink([[s * (E + .02 * k), ey - .1 * k, z], [s * (E + .13 * k), ey - .095 * k, z]], .014 * k), ink([[s * (E - .01 * k), ey - .145 * k, z], [s * (E + .1 * k), ey - .14 * k, z]], .014 * k)])], ey, false),
    eJoy: eyes([happyEye(-E, ey, .115 * k, z), happyEye(E, ey, .115 * k, z)], ey, false), eSad: eyes([...ep(-1), ...ep(1), ...tear(-E * 1.15, ey - .22 * k, z + .02, k), ...tear(E * 1.15, ey - .22 * k, z + .02, k)], ey),
    blush: face([dot(.075 * k, .05 * k, -.33 * k, y - .155 * k, z - .004, '#ffa49a'), dot(.075 * k, .05 * k, .33 * k, y - .155 * k, z - .004, '#ffa49a')]), nose: face([line(at([[.01, .05], [-.012, -.05]], y - .12 * k), .018)]), green: face([dot(.11 * k, .08 * k, -.31 * k, y - .16 * k, z - .002, '#a4cf5a'), dot(.11 * k, .08 * k, .31 * k, y - .16 * k, z - .002, '#a4cf5a')]),
    mSmile: face([line(at([[-.1, .035], [0, -.025], [.1, .035]], my))]), mJoy: face(grinM(0, my + .01, .15 * k, .2 * k, z)), mOh: face([P(disc(.065 * k, .09 * k), '#8c1a2c', 0, my, z, { flat: true }), P(pen(circ(.068 * k, 12, .092 * k), .018 * k, true), INK, 0, my, z + .01)]), mSad: face([line(at([[-.1, -.03], [0, .03], [.1, -.03]], my))]), mYuck: face([line(at([[-.14, 0], [-.07, .04], [0, -.02], [.07, .04], [.14, 0]], my))]), mChew: face([line(at([[-.09, .0], [0, -.02], [.06, .02]], my)), P(ball(.1 * k, 10, 8), SKIN, .24 * k, my + .05 * k, z - .07)]),
  };
}
const GIRL = { calm: ['eShut', 'nose', 'mSmile', 'blush'], smile: ['eOpen', 'nose', 'mSmile', 'blush'], joy: ['eJoy', 'nose', 'mJoy', 'blush'], oh: ['eWide', 'nose', 'mOh'], sad: ['eSad', 'nose', 'mSad'], sleep: ['eShut', 'nose', 'mOh', 'blush'], yuck: ['eWide', 'green', 'mYuck'], chew: ['eJoy', 'nose', 'mChew', 'blush'], cool: ['eOpen', 'mSmile'] };
const arms = (c, r = .068, hand = []) => s => limb(s, .42, [P(cyl(r, r, .46, 12), SKIN, 0, -.2, 0), ...c], [P(cyl(r * .95, r * .8, .4, 12), SKIN, 0, -.18, 0), P(ball(r * 1.15, 12, 9), SKIN, 0, -.4, 0), P(rbox(.05, .12, .05, .02), SKIN, -s * .06, -.42, .02, { rz: -s * .6 }), ...hand]);

export function Katy() {
  const HAT = '#f29a2e', HAIR = '#7a3a2a', BLUE = '#2038b0', hy = 2.36;
  const tails = [-1, 1].map(s => { const g = G(build([blob([[0, .06], [s * .1, .0], [s * .2, -.22], [s * .14, -.5], [s * .02, -.34], [-s * .03, -.1]], .16, .06, HAIR), P(rbox(.1, .17, .2, .03), '#d8321f', s * .01, .0, 0)])); g.position.set(s * .5, hy + .09, -.02); g.k = 1.2; return g; });
  const crown = [[-.42, 2.66], [-.43, 2.95], [-.36, 3.22], [-.19, 3.33], [-.02, 3.22], [.14, 3.34], [.33, 3.25], [.42, 2.98], [.42, 2.66]];
  return new Actor('Katy', { h: 3.4, mid: 1.5, r: .62, arms: [.3, 1.68], legs: [.14, .88], armZ: 0, extra: { sway: tails },
    mkArm: arms([P(ball(.125, 14, 10), BLUE, 0, .0, 0)]), mkLeg: s => limb(s, .42, [P(cyl(.082, .075, .5, 12), SKIN, 0, -.19, 0)], [P(cyl(.073, .06, .4, 12), SKIN, 0, -.18, 0), P(rbox(.17, .11, .32, .05), '#8a4a2c', s * .015, -.41, .06)]),
    body: [...tails, build([
      P(slab(shape([...curve([[-.3, 1.72], [-.22, 1.42], [-.235, 1.22], [-.34, .76]], 8), ...curve([[.34, .76], [.235, 1.22], [.22, 1.42], [.3, 1.72]], 8), [.14, 1.78], [0, 1.7], [-.14, 1.78]]), .26, .08, 3), BLUE), P(rbox(.5, .07, .44, .03), '#182a86', 0, 1.33, 0), P(cyl(.085, .1, .26, 12), SKIN, 0, 1.84, 0),
      blob([[-.56, 2.5], [-.6, 2.2], [-.5, 1.98], [-.34, 2.02], [.34, 2.02], [.5, 1.98], [.6, 2.2], [.56, 2.5], [.3, 2.76], [-.3, 2.76]], .3, .1, HAIR, 0, 0, -.1),
      blob([[-.46, 2.5], [-.45, 2.25], [-.3, 2.0], [0, 1.87], [.3, 2.0], [.45, 2.25], [.46, 2.5], [0, 2.7]], .42, .12, SKIN), P(slab(shape([[-.5, 2.74], [.5, 2.74], [.52, 2.48], [.4, 2.56], [.28, 2.5], [.14, 2.57], [0, 2.5], [-.15, 2.57], [-.28, 2.5], [-.4, 2.56], [-.52, 2.47]]), .62, .04, 2), HAIR, 0, 0, .05),
      P(ball(.86, 30, 10), HAT, 0, 2.7, .06, { sy: .1, sz: .82 }), P(slab(shape(curve(crown, 12)), .44, .15, 4), HAT, 0, 0, 0), P(rbox(.9, .1, .78, .04), '#c9721a', 0, 2.79, 0), ...flower(-.56, 2.86, .36, 1.05)])],
    faces: girlFaces(hy - .03, FX), sets: GIRL });
}
// The dark witch: pale, all in black, with the curled hat of the blue-pen page.
export function Strega() {
  const hat = G(build([P(slab(shape([...curve([[-.4, 0], [-.36, .34], [-.1, .66], [.26, .76], [.62, .62], [.78, .34], [.66, .1], [.46, .12], [.44, .3], [.56, .38]], 12), ...curve([[.5, .46], [.34, .34], [.38, .06], [.3, 0]], 6)]), .3, .08, 3), '#4c2b7d'), P(rbox(.95, .15, .62, .05), '#6b41a8', -.03, .02, 0), ink([[.5, .25, .26], [.58, .18, .26], [.66, .27, .26], [.58, .38, .26], [.48, .34, .26]], .025)])); hat.position.y = 2.7; hat.k = .5;
  const f = girlFaces(2.33, FX, { dark: true, eye: '#b04be0' });
  f.brow = face([ink([[-.37, 2.58, FX + .03], [-.1, 2.46, FX + .03]], .04), ink([[.1, 2.46, FX + .03], [.37, 2.58, FX + .03]], .04)]); f.mEvil = face([...grinM(0, 2.06, .2, .2, FX), poly([[-.1, .075], [-.03, .07], [-.065, -.03]], '#fff', 0, 2.06, FX + .012), poly([[.1, .075], [.03, .07], [.065, -.03]], '#fff', 0, 2.06, FX + .012)]);
  return new Actor('Strega', { h: 3.5, mid: 1.5, r: .6, arms: [.3, 1.66], legs: [.13, .85], extra: { sway: hat },
    mkArm: s => limb(s, .42, [P(cyl(.09, .085, .46, 12), BLACK, 0, -.2, 0)], [P(cyl(.1, .16, .34, 12), BLACK, 0, -.16, 0), P(ball(.075, 12, 9), '#f4f1ea', 0, -.38, 0), ...[-.35, 0, .35].map(a => P(pen([[0, -.4], [Math.sin(a) * .18, -.4 - Math.cos(a) * .19]], .024), '#f4f1ea'))]),
    mkLeg: s => limb(s, .42, [P(cyl(.075, .07, .5, 12), BLACK, 0, -.19, 0)], [P(cyl(.07, .06, .4, 12), BLACK, 0, -.18, 0), P(slab(shape(ring([[-.1, .05], [.12, .05], [.34, -.02], [.44, .12], [.36, -.1], [-.1, -.1]])), .1, .04, 2), BLACK, 0, -.38, .05)]),
    body: [build([P(slab(shape([...curve([[-.28, 1.74], [-.2, 1.4], [-.3, 1.0], [-.46, .62]], 8), [-.3, .72], [-.16, .58], [0, .7], [.16, .58], [.3, .72], ...curve([[.46, .62], [.3, 1.0], [.2, 1.4], [.28, 1.74]], 8)]), .26, .08, 3), BLACK), P(rbox(.46, .08, .44, .03), '#6b41a8', 0, 1.36, 0), P(cyl(.08, .1, .26, 12), '#f4f1ea', 0, 1.84, 0),
      blob([[-.52, 2.7], [-.62, 2.3], [-.64, 1.8], [-.44, 1.62], [-.3, 1.9], [.3, 1.9], [.44, 1.62], [.64, 1.8], [.62, 2.3], [.52, 2.7], [0, 2.86]], .28, .1, BLACK, 0, 0, -.12), blob([[-.44, 2.5], [-.43, 2.25], [-.28, 2.0], [0, 1.86], [.28, 2.0], [.43, 2.25], [.44, 2.5], [0, 2.7]], .42, .12, '#f4f1ea'), P(slab(shape([[-.5, 2.76], [.5, 2.76], [.53, 2.3], [.43, 2.52], [0, 2.62], [-.43, 2.52], [-.53, 2.3]]), .6, .04, 2), BLACK, 0, 0, .05)]), hat],
    faces: f, sets: { evil: ['eOpen', 'brow', 'mEvil'], sleepy: ['eShut', 'nose', 'mSmile'], oh: ['eWide', 'mOh'], sulk: ['eOpen', 'brow', 'mSad'], joy: ['eJoy', 'mJoy'] } });
}
// "La rockstar Azzurra": the girl of the fourth drawing, with a light-blue guitar.
export function Azzurra() {
  const H = '#16151f', RED = '#e0202c', e = (y, s) => s * (.27 + (1.42 - y) * (1.42 - y) * .75 + Math.max(0, 1.42 - y) * .42), band = (y0, y1, c) => { const L = [], R = []; for (const y of [y0, (y0 + y1) / 2, y1]) { L.push([e(y, -1), y + .0]); R.unshift([e(y, 1), y]); } return P(slab(shape([...L, ...curve([[e(y1, -1), y1], [0, y1 - .05], [e(y1, 1), y1]], 8), ...R, ...curve([[e(y0, 1), y0], [0, y0 - .05], [e(y0, -1), y0]], 8)]), .34 + (1.42 - y0) * .35, .03, 2), c); };
  const ys = [1.42, 1.32, 1.22, 1.13, 1.03, .94, .84, .75, .66, .58], skirt = ys.slice(1).map((y, i) => band(ys[i], y, i % 2 ? RED : BLACK));
  const gt = G(build([blob([[-.1, .2], [-.3, .26], [-.42, .04], [-.34, -.2], [-.1, -.26], [.06, -.2], [.26, -.28], [.42, -.06], [.34, .22], [.12, .14]], .12, .04, '#35b4ec'), dot(.1, .1, .02, -.02, .11, BLACK), P(rbox(.95, .1, .07, .02), '#8a4a2c', .78, .02, .03), P(rbox(.26, .17, .08, .03), '#35b4ec', 1.34, .02, .03), ...[-.03, 0, .03].map(y => ink([[-.22, y, .12], [1.3, y + .02, .12]], .008)), P(rbox(.05, .18, .05, .01), '#ffffff', -.22, 0, .11)])); gt.position.set(-.02, 1.22, .5); gt.rotation.z = .42;
  const f = girlFaces(2.34, FX, { dark: true, eye: '#35b4ec' });
  const A = new Actor('Azzurra', { h: 3, mid: 1.5, r: .8, arms: [.29, 1.66], legs: [.15, .88], armZ: .2, extra: {},
    mkArm: arms([], .066, [P(cyl(.082, .08, .07, 12), BLACK, 0, -.28, 0)]), mkLeg: s => limb(s, .42, [P(cyl(.1, .09, .5, 12), BLACK, 0, -.19, 0)], [P(cyl(.1, .085, .4, 12), BLACK, 0, -.16, 0), P(rbox(.2, .14, .34, .05), BLACK, s * .015, -.39, .06), P(rbox(.08, .1, .08, .02), BLACK, 0, -.42, -.12)]),
    body: [build([...skirt, P(slab(shape([...curve([[-.24, 1.72], [-.19, 1.55], [-.25, 1.4]], 6), ...curve([[.25, 1.4], [.19, 1.55], [.24, 1.72]], 6), [0, 1.66]]), .24, .07, 2), RED), P(slab(shape(ring([[-.3, 1.74], [-.12, 1.82], [.12, 1.82], [.3, 1.74], [.24, 1.6], [-.24, 1.6]])), .18, .05, 2), SKIN), P(cyl(.08, .09, .26, 12), SKIN, 0, 1.86, 0), ...Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (.12 + .76 * i / 6); return P(ball(.034, 9, 7), '#2b6fe0', Math.cos(a) * .14, 1.83 - Math.sin(a) * .05, Math.sin(a) * .15); }),
      blob([[-.5, 2.6], [-.58, 2.2], [-.56, 1.7], [-.4, 1.5], [-.26, 1.64], [.26, 1.64], [.4, 1.5], [.56, 1.7], [.58, 2.2], [.5, 2.6], [.26, 2.85], [-.26, 2.85]], .26, .1, H, 0, 0, -.14), blob([[-.43, 2.5], [-.42, 2.25], [-.27, 2.0], [0, 1.87], [.27, 2.0], [.42, 2.25], [.43, 2.5], [0, 2.7]], .42, .12, SKIN), P(slab(shape([...curve([[-.52, 2.3], [-.5, 2.62], [-.27, 2.84], [0, 2.89], [.27, 2.84], [.5, 2.62], [.52, 2.3]], 10), [.42, 2.3], [.42, 2.52], [-.42, 2.52], [-.42, 2.3]]), .56, .05, 2), H, 0, 0, .05)]), gt],
    faces: f, sets: { cool: ['eOpen', 'mSmile'], joy: ['eJoy', 'mJoy', 'blush'], oh: ['eWide', 'mOh'] } });
  A.gt = gt; return A;
}
export function Maialino() {
  const PINK = '#ec4a86', z = .4, y = 1.75, f = { eRing: eyes([...ringEye(-.2, y + .14, .12, z, .03, 0, .45, 1.4), ...ringEye(.2, y + .14, .12, z, .03, 0, .45, 1.4)], y + .14), eJoy: eyes([happyEye(-.2, y + .14, .11, z), happyEye(.2, y + .14, .11, z)], y + .14, false), eWink: eyes([...ringEye(-.2, y + .14, .12, z, .03, 0, .45, 1.4), ink([[.08, y + .12, z], [.2, y + .18, z], [.32, y + .1, z]], .035)], y + .14),
    mSmile: face([ink([[-.14, y - .24, z], [0, y - .3, z], [.14, y - .24, z]], .028)]), mJoy: face(grinM(0, y - .27, .17, .18, z)), mKiss: face([P(ball(.055, 10, 8), '#b3184a', .02, y - .27, z)]) };
  const tail = G(build([P(pen(Array.from({ length: 14 }, (_, i) => [.06 + i * .022, Math.sin(i * .9) * .1, Math.cos(i * .9) * .08]), .035), PINK)])); tail.position.set(.38, .8, -.1);
  const phone = G(build([P(rbox(.26, .42, .05, .05), BLACK), P(rbox(.19, .3, .02, .02), '#ffd94a', 0, .02, -.04, { flat: true }), dot(.045, .045, -.05, .12, .04, '#ffd321')]));
  const A = new Actor('Maialino', { h: 2.3, mid: 1.1, r: .62, arms: [.4, 1.22], legs: [.2, .5], armZ: .12, splay: .12, extra: { sway: tail },
    mkArm: s => limb(s, .3, [P(cyl(.1, .09, .34, 12), PINK, 0, -.13, 0)], [P(cyl(.09, .085, .26, 12), PINK, 0, -.12, 0), P(ball(.1, 12, 8), BLACK, 0, -.28, 0)]), mkLeg: s => limb(s, .22, [P(cyl(.16, .14, .3, 12), PINK, 0, -.1, 0)], [P(cyl(.14, .12, .2, 12), PINK, 0, -.08, 0), P(rbox(.25, .12, .3, .04), BLACK, 0, -.22, .03)]),
    body: [tail, build([blob([[-.38, 1.3], [-.42, .9], [-.34, .48], [0, .42], [.34, .48], [.42, .9], [.38, 1.3], [0, 1.42]], .36, .12, PINK), blob([[-.48, 1.85], [-.47, 1.5], [-.3, 1.3], [0, 1.25], [.3, 1.3], [.47, 1.5], [.48, 1.85], [.3, 2.08], [0, 2.12], [-.3, 2.08]], .46, .15, PINK), ...[-1, 1].map(s => P(slab(shape([[s * .16, 2.02], [s * .46, 1.92], [s * .46, 2.34]].sort((a, b) => s * (a[0] - b[0]))), .12, .04, 2), PINK)), P(cyl(.18, .18, .14, 20), '#f77fab', 0, y - .09, z + .02, { rx: Math.PI / 2, sx: 1.15 }), dot(.035, .05, -.07, y - .09, z + .1, BLACK), dot(.035, .05, .07, y - .09, z + .1, BLACK)])],
    faces: f, sets: { smile: ['eRing', 'mSmile'], joy: ['eJoy', 'mJoy'], kiss: ['eWink', 'mKiss'] } });
  phone.position.set(0, -.44, .1); A.arm.l.lo.add(phone); A.phone = phone; return A;
}
// Katy as a candle. melt: 1 tall, .3 nearly gone.
export function Candela() {
  const W = '#fffaf0', z = .44, flame = G(build([P(flat(shape(ring([[0, .62], [.13, .36], [.19, .14], [0, -.04], [-.19, .14], [-.11, .36]]))), '#e23a1e', 0, 0, 0, { flat: true }), P(flat(shape(ring([[0, .4], [.07, .2], [.09, .08], [0, .0], [-.09, .08], [-.06, .2]]))), '#ffc52e', 0, 0, .02, { flat: true }), P(pen([[0, .62], [.13, .36], [.19, .14], [0, -.04], [-.19, .14], [-.11, .36]], .022, true), INK, 0, 0, .01)]));
  const wick = G(build([P(cyl(.03, .03, .2, 8), BLACK, 0, .06, 0)])), pud = build([blob([[-.8, 0], [-.55, .3], [0, .36], [.6, .28], [.82, 0], [.5, -.32], [-.1, -.36], [-.6, -.26]], .05, .04, W, 0, 0, 0, { rx: -Math.PI / 2 })]); pud.position.y = .04;
  const drip = (x, y, l, zz = .4) => P(slab(shape(ring([[-.1, 0], [-.12, -l * .6], [0, -l], [.12, -l * .6], [.1, 0]])), .08, .06, 2), W, x, y, zz);
  const A = new Actor('Candela', { h: 3, mid: 1.2, r: .8, arms: [.6, 1.25], legs: [0, .1], armZ: .1, extra: {}, mkArm: s => limb(s, .4, [ink([[0, .04], [0, -.4]], .045)], [ink([[0, 0], [0, -.34]], .045), P(ball(.1, 12, 9), W, 0, -.4, 0)]), mkLeg: () => limb(1, .1, [], []),
    body: [build([P(slab(shape([...curve([[-.6, .04], [-.57, 1.2], [-.56, 2.3]], 8), ...curve([[-.5, 2.42], [-.3, 2.34], [-.05, 2.3], [.2, 2.36], [.42, 2.28], [.54, 2.36]], 10), ...curve([[.56, 2.2], [.57, 1.2], [.6, .04]], 8)]), .62, .14, 4), W), drip(-.58, 2.3, .62, .1), drip(.58, 2.25, .95, .12), drip(.34, 2.34, .5), drip(-.3, 2.34, .3), ink([[-.34, .5, .47], [-.1, .38, .47], [.12, .44, .47], [.32, .32, .47]], .02)]), flame, wick],
    faces: girlFaces(1.5, z, { k: 1.05 }), sets: GIRL });
  A.in.add(pud); for (const s of ['l', 'r']) { A.fz.add(A.arm[s]); A.arm[s].position.y = 1.15; } const fl = build([...flower(0, 0, 0, 1.1)]); A.fz.add(fl); fl.position.set(-.47, 1.92, .44);
  Object.assign(A, { melt: 1, lit: 1, flame, wick, pud }); const rs = A.reset; A.reset = function () { this.melt = 1; this.lit = 1; return rs.call(this); };
  A.tick = (dt, t) => { const m = A.melt, k = Math.max(.55, Math.min(1, m * 1.5)); A.in.scale.y = m; A.fz.scale.set(k, k / m, 1); A.fz.position.y = 1.5 - 1.5 * k / m + (1 - m) * .25; A.arm.l.position.x = -.64 / k; A.arm.r.position.x = .64 / k; flame.position.set(0, 2.44, .05); wick.position.set(0, 2.34, .04); flame.scale.set(A.lit * (1 + Math.sin(t * 13) * .06), A.lit / m * (1.05 + Math.sin(t * 9) * .1), 1); flame.rotation.z = Math.sin(t * 7) * .09; wick.scale.y = 1 / m; flame.visible = A.lit > .02; pud.scale.set(.75 + (1 - m) * .75, 1 / m, .8 + (1 - m) * .8); };
  return A;
}

// --- the animal friends: cut-outs, as drawn ---
export class Pet {
  constructor(name, body, { r = .6, h = 1, sway = null, shadow = true, sfx = 'boing' } = {}) { this.name = name; this.root = new THREE.Group(); this.bod = G(...body); this.root.add(this.bod); this.h = h; this.r = r; this.sway = sway; this.snd = sfx; this.ph = Math.random() * 6; if (sway) this.bod.add(sway);
    this.shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 20), MAT.shadow); this.shadow.rotation.x = -Math.PI / 2; this.shadow.renderOrder = 1; this.hasSh = this.sh0 = shadow; this.root.add(this.shadow); this.root.userData.actor = this; this.reset(); }
  reset() { this.y = this.sq = this.sv = this.tilt = this.jolt = this.turn = this.walk = this.yaw = 0; this.root.scale.setScalar(1); this.root.rotation.set(0, 0, 0); this.shadow.visible = this.hasSh; return this; }
  at(x, y = 0, z = 0) { this.root.position.set(x, y, z); this.y = y; return this; } pose() { return this; } look() { return this; } boing(v = 5) { this.sv += v; return this; }
  update(dt, t) { this.sv += (-this.sq * 260 - this.sv * 11) * dt; this.sq += this.sv * dt; this.sq = Math.max(-.45, Math.min(.5, this.sq)); const br = Math.sin(t * 2.4 + this.ph) * .016; this.bod.scale.set(1 - this.sq * .6 - br, 1 + this.sq + br, 1); this.yaw += (this.turn - this.yaw) * (1 - Math.exp(-dt * 9)); this.root.rotation.y = this.yaw;
    this.root.position.y = this.y; this.bod.rotation.z = this.tilt + Math.sin(t * 1.9 + this.ph) * .025 + this.jolt * Math.sin(t * 40) * .08; if (this.sway) this.sway.rotation.z = Math.sin(t * 3.4 + this.ph) * .22 - this.sq; this.shadow.position.y = .03 - (this.hasSh ? this.y : 0); this.shadow.scale.set(this.r, this.r * .5, 1); }
}
const pin = (x, y, z, r = .045) => [dot(r, r * 1.15, x, y, z, BLACK), dot(r * .35, r * .35, x + r * .3, y + r * .35, z + .01, '#fff')];
const BROWN = '#8a4b31', FOX = '#f4741f', GREY = '#8c939d', YEL = '#f6d43a';
export const pets = {
  bird: () => new Pet('bird', [build([blob([[-.3, .28], [-.16, .1], [.14, .1], [.32, .32], [.28, .58], [.1, .7], [-.14, .56]], .2, .08, '#2444c4'), P(slab(shape([[.28, .58], [.58, .56], [.28, .46]]), .08, .03, 1), '#35353f'), blob([[-.2, .44], [-.44, .12], [-.56, -.08], [-.24, -.02], [.0, .2], [.0, .4]], .1, .05, '#1a2f96', 0, 0, .12), ink([[-.06, .08, 0], [-.07, -.1, 0], [.02, -.1, .08]], .025), ink([[.1, .08, 0], [.1, -.1, 0], [.19, -.1, .08]], .025), ...pin(.16, .54, .2)])], { shadow: false, h: .7, sfx: 'chirp' }),
  fox: () => { const tail = G(build([blob([[0, 0], [.34, -.12], [.66, .08], [.72, .48], [.56, .56], [.5, .26], [.26, .14]], .14, .06, FOX), blob([[.72, .48], [.56, .56], [.64, .7], [.74, .6]], .12, .05, '#ffffff', 0, 0, .02)])); tail.position.set(.1, .3, -.1); return new Pet('fox', [build([blob([[-.2, .9], [-.24, .5], [-.16, .2], [.12, .2], [.2, .5], [.16, .9]], .2, .08, FOX), P(slab(shape([[-.16, .3], [-.02, .24], [-.2, -.14], [-.38, -.12]]), .12, .05, 1), FOX), P(slab(shape([[.0, .24], [.16, .28], [.3, -.1], [.12, -.14]]), .12, .05, 1), FOX), P(slab(shape([[-.18, .84], [-.5, 1.12], [-.58, 1.02], [-.2, .62]]), .1, .05, 1), FOX), P(slab(shape([[.12, .84], [.42, .66], [.46, .76], [.14, .98]]), .1, .05, 1), FOX), P(slab(shape([[-.3, 1.52], [-.22, 1.24], [-.24, 1.0], [.02, .84], [.36, 1.02], [.22, 1.24], [.24, 1.5], [.1, 1.36], [-.12, 1.36]]), .24, .06, 2), FOX), blob([[-.1, .8], [-.1, .4], [0, .3], [.08, .4], [.08, .8]], .05, .03, '#fff3e2', 0, 0, .18), dot(.05, .04, .33, 1.03, .17, BLACK), ...pin(-.08, 1.16, .2), ...pin(.12, 1.16, .2), ink([[.1, .96, .2], [.2, .92, .2], [.28, .97, .2]], .018)])], { sway: tail, h: 1.5, r: .5, shadow: false }); },
  bear: () => new Pet('bear', [build([blob([[-.34, -.5], [-.4, -1.1], [-.26, -1.6], [.22, -1.6], [.36, -1.1], [.3, -.5]], .24, .1, BROWN), ...[-1, 1].map(s => P(slab(shape(ring([[s * .1, -.5], [s * .2, -.1], [s * .22, .12], [s * .38, .12], [s * .42, -.2], [s * .34, -.66]])), .16, .06, 2), BROWN)), ...[-1, 1].map(s => blob([[s * .04, -1.5], [s * .06, -1.84], [s * .26, -1.84], [s * .28, -1.5]], .14, .05, BROWN)), blob([[-.24, -.5], [-.2, -.84], [0, -.94], [.2, -.84], [.24, -.5], [.24, -.34], [.12, -.4], [-.12, -.4], [-.24, -.34]], .2, .08, '#6e3820', 0, 0, .12), dot(.11, .085, 0, -.73, .32, '#c48a63'), dot(.045, .035, 0, -.7, .33, BLACK), ...pin(-.1, -.58, .32), ...pin(.1, -.58, .32), ink([[-.16, -1.0, .24], [0, -1.16, .24], [.16, -1.0, .24]], .016)])], { shadow: false, h: 1, sfx: 'grumble' }),
  mole: () => new Pet('mole', [build([blob([[-.56, .02], [-.6, .4], [-.36, .78], [.04, .9], [.3, .84], [.62, .74], [.66, .66], [.36, .56], [.4, .2], [.3, .02]], .3, .12, GREY), P(ball(.055, 9, 7), BLACK, .66, .7, 0), ...[.08, -.08].map(x => P(slab(shape(ring([[x, .84], [x - .07, 1.04], [x + .1, .94]])), .05, .02, 1), '#6c727c')), ...pin(.3, .72, .28), ink([[.3, .26, .28], [.52, .2, .28]], .035), ink([[-.5, .3, .28], [-.3, .5, .28], [-.1, .4, .28]], .014)])], { h: .9, shadow: false, sfx: 'squeak' }),
  mouse: () => { const tail = G(build([P(pen([[0, 0], [.16, .05], [.2, .2], [.3, .32]], .032), '#f0609a')])); tail.position.set(.2, .1, 0); return new Pet('mouse', [build([blob([[-.28, .06], [-.12, .24], [.12, .24], [.24, .08], [.1, .0], [-.14, .0]], .12, .05, GREY), P(ball(.075, 10, 8), '#f49ac0', -.08, .27, .03), P(ball(.03, 8, 6), '#f0609a', -.3, .07, .02), ...pin(-.17, .14, .13, .03)])], { sway: tail, h: .3, shadow: false, sfx: 'squeak' }); },
  tall: (k = 1) => { const sp = [[-.14, .5], [.12, .68], [-.08, .95], [.16, 1.2], [-.14, 1.36], [.1, .3], [.1, 1.6], [-.2, .2]]; return new Pet('tall', [build([blob([[-.34, .02], [-.4, .3], [-.26, .6], [-.26, 1.5], [-.3, 1.86], [.3, 1.9], [.32, 1.5], [.3, .6], [.36, .02]], .26, .1, YEL), ...[-1, 1].map(s => P(ball(.1, 10, 8), BROWN, s * .24, 1.94, 0)), blob([[-.36, 1.64], [-.44, 1.4], [-.32, 1.34], [-.26, 1.6]], .1, .04, BROWN), blob([[.36, 1.64], [.44, 1.4], [.32, 1.34], [.26, 1.6]], .1, .04, BROWN), ...sp.map(([x, y]) => dot(.06, .08, x, y, .24, BROWN)), dot(.12, .085, 0, 1.56, .245, '#fff3c9'), dot(.045, .035, 0, 1.6, .25, BLACK), ...pin(-.12, 1.75, .25, .055), ...pin(.12, 1.75, .25, .055), ink([[-.06, 1.52, .255], [0, 1.49, .255], [.06, 1.52, .255]], .015)])], { h: 2, r: .5, sfx: 'up' }); },
  deer: () => { const an = s => [[[.0, 0], [s * .16, .5], [s * .34, 1.0]], [[s * .1, .34], [s * .34, .5]], [[s * .2, .62], [s * .08, .92]], [[s * .27, .8], [s * .5, .96]]].map(p => P(pen(p, .05), BROWN, s * .14, 1.62, 0)); return new Pet('deer', [build([blob([[-.5, .04], [-.62, .4], [-.4, .7], [0, .78], [.44, .56], [.9, .3], [1.0, .06]], .3, .12, BROWN), blob([[-.28, .6], [-.26, 1.1], [.2, 1.1], [.3, .6]], .22, .08, BROWN), blob([[-.28, 1.62], [-.26, 1.3], [-.1, 1.04], [.1, 1.04], [.26, 1.3], [.28, 1.62], [0, 1.74]], .28, .1, BROWN, 0, 0, .06), blob([[-.28, 1.56], [-.6, 1.66], [-.54, 1.46]], .08, .04, BROWN), blob([[.28, 1.56], [.6, 1.66], [.54, 1.46]], .08, .04, BROWN), ...an(-1), ...an(1), dot(.13, .09, 0, 1.15, .325, '#c48a63'), dot(.05, .045, 0, 1.18, .335, BLACK), ...pin(-.13, 1.42, .335, .06), ...pin(.13, 1.42, .335, .06), P(rbox(.5, .14, .16, .06), BROWN, .7, .08, .2)])], { h: 2.6, r: .9 }); },
  den: () => { const tail = G(build([blob([[0, 0], [-.36, .1], [-.62, .0], [-.6, -.16], [-.3, -.18]], .12, .05, FOX), blob([[-.56, .02], [-.74, -.04], [-.6, -.16]], .1, .04, '#ffffff', 0, 0, .02)])); tail.position.set(-.5, .24, .1); return new Pet('den', [build([blob([[-.66, .02], [-.6, .3], [-.1, .46], [.4, .36], [.5, .02]], .22, .1, FOX), P(slab(shape([[.16, .56], [.24, .36], [.18, .14], [.42, .0], [.86, .06], [.62, .26], [.66, .54], [.5, .42], [.32, .42]]), .2, .05, 2), FOX, 0, 0, .14), ink([[.28, .26, .32], [.35, .21, .32], [.42, .26, .32]], .02), ink([[.52, .26, .32], [.58, .21, .32], [.64, .25, .32]], .02), dot(.04, .035, .84, .07, .3, BLACK)])], { sway: tail, h: .5, shadow: false }); },
};
// The angry cat: ears, eyes and one big paw, as in the third drawing, plus a soft body to wake up on.
export function Gatto() {
  const g = G(), O = '#f5822b', D = '#d9621a', Z = 1.15, soft = (rx, ry, x, y, z, c = O, sz = .8) => P(ball(1, 30, 18), c, x, y, z, { sx: rx, sy: ry, sz: sz * Math.min(rx, ry) });
  const body = G(build([soft(5.2, 2.5, 0, 1.1, 0, O, 1), ...[-3.3, -2.2, -1.1].map(x => ink([[x, 3.3 - Math.abs(x + 1) * .18, .9], [x + .1, 2.7 - Math.abs(x + 1) * .2, 1.55], [x + .05, 2.1 - Math.abs(x + 1) * .2, 2.0]], .07))])); body.position.y = -.1;
  const tail = G(build([P(pen([[0, 0, 0], [-1, .1, 0], [-1.9, .9, 0], [-1.9, 2.1, 0], [-1.2, 2.7, 0]], .42), O), P(ball(.46, 14, 10), '#ffffff', -1.15, 2.74, 0)])); tail.position.set(-4.4, .7, -.6);
  const head = G(), ear = s => { const e = G(build([P(slab(shape([...curve([[-.85, 0], [-.45, .95], [.25, 1.75]], 8), ...curve([[.5, 1.0], [.85, 0]], 6)].map(p => [p.x * s, p.y])), .5, .1, 3), O), P(slab(shape([...curve([[-.42, .1], [-.15, .7], [.18, 1.15]], 8), ...curve([[.3, .7], [.42, .1]], 6)].map(p => [p.x * s, p.y])), .05, .03, 1), '#f56fa6', 0, 0, .36)])); e.position.set(s * 1.3, 1.35, 0); return e; }, ears = [ear(-1), ear(1)]; // built for the left, mirrored for the right
  head.add(build([soft(2.3, 1.95, 0, 0, 0, O, .62), soft(.72, .5, -.5, -.72, 1.0, '#ffffff', .7), soft(.72, .5, .5, -.72, 1.0, '#ffffff', .7), P(slab(shape(ring([[-.24, .1], [.24, .1], [0, -.16]])), .1, .05, 2), '#f56fa6', 0, -.38, 1.42), ...[-.45, 0, .45].map(x => ink([[x * .9, 1.72 - Math.abs(x) * .12, .72], [x, 1.15, 1.03]], .07)), ...[-1, 1].flatMap(s => [-.08, .16].map(a => ink([[s * 1.15, -.7 + a, 1.2], [s * 2.5, -.75 + a * 3.6, 1.1]], .03)))]), ...ears);
  const E = { shut: build([-1, 1].map(s => ink([[s * 1.35, .3, Z + .08], [s * .9, .1, Z + .26], [s * .45, .22, Z + .3]], .075)), { outline: false }), open: build([-1, 1].flatMap(s => [P(slab(shape(ring([[s * .36, .05], [s * .55, -.12], [s * 1.0, -.16], [s * 1.36, .2], [s * 1.3, .46], [s * .8, .34]])), .05, .03, 1), '#d9f26a', 0, 0, Z + .24), P(disc(.1, .24), BLACK, s * .86, .1, Z + .36, { flat: true }), ink([[s * 1.48, .72, Z + .2], [s * .9, .46, Z + .36], [s * .3, .1, Z + .38]], .1)]), { outline: false }), calm: build([-1, 1].flatMap(s => [P(disc(.36, .4), '#d9f26a', s * .86, .2, Z + .28, { flat: true }), P(pen(circ(.37, 16, .41), .045, true), INK, s * .86, .2, Z + .29), P(disc(.2, .28), BLACK, s * .86, .2, Z + .3, { flat: true }), P(disc(.07, .07), '#fff', s * .86 + .08, .32, Z + .31, { flat: true })]), { outline: false }) };
  const M = { sleep: build([ink([[-.4, -.78, 1.5], [-.18, -.9, 1.52], [0, -.72, 1.52], [.18, -.9, 1.52], [.4, -.78, 1.5]], .05)], { outline: false }), roar: build([P(slab(shape(ring([[-.66, -.66], [-.5, -1.35], [0, -1.55], [.5, -1.35], [.66, -.66], [0, -.78]])), .05, .03, 1), '#8c1a2c', 0, 0, 1.5), ...[-.42, .42].flatMap(x => [P(slab(shape([[x - .13, -.68], [x + .13, -.68], [x, -1.08]]), .05, .01, 1), '#fff', 0, 0, 1.58)]), P(disc(.28, .16), '#ff8f9c', 0, -1.32, 1.56, { flat: true })], { outline: false }) };
  for (const k in E) head.add(E[k]); for (const k in M) head.add(M[k]); head.position.set(3.1, 2.3, 1.2);
  const arm = G(), pad = (x, y, rx, ry, a = 0) => P(slab(shape(ring(circ(rx, 10, ry))), .06, .04, 2), '#ea5b97', x, y, .5, { rz: a });
  arm.add(build([P(slab(shape([[-.72, -6], [.72, -6], [.66, 2.6], [-.66, 2.6]]), .6, .2, 4), O), ...[.3, 1.1, 1.9].map(y => ink([[-.72, y, .42], [-.2, y - .12, .52]], .06)), blob([[-.7, 2.5], [-.95, 3.1], [-.8, 3.75], [-.45, 4.05], [0, 4.2], [.45, 4.1], [.85, 3.75], [.92, 3.1], [.7, 2.5], [0, 2.42]], .6, .2, '#ffffff'), pad(-.58, 3.2, .17, .24, .3), pad(-.38, 3.66, .16, .22, .1), pad(0, 3.84, .16, .22), pad(.38, 3.72, .16, .22, -.15), pad(.66, 3.42, .13, .18, -.4), blob([[-.3, 3.02], [-.12, 3.3], [.1, 3.34], [.34, 3.06], [.26, 2.84], [0, 2.94], [-.2, 2.82]], .06, .04, '#ea5b97', .02, .02, .5)]));
  g.add(body, tail, head, arm); g.userData.cat = true;
  const c = { g, body, tail, head, arm, ears, roar: 0, mad: 0, look(n) { E.shut.visible = n === 'sleep'; E.open.visible = n === 'mad' || n === 'roar'; E.calm.visible = n === 'calm'; M.roar.visible = n === 'roar'; M.sleep.visible = n !== 'roar'; c.mood = n; return c; },
    update(t) { const s = c.mood === 'sleep' ? 1.6 : 2.6; body.scale.set(1, 1 + Math.sin(t * s) * .022, 1); head.scale.setScalar(1 + Math.sin(t * s + .5) * .012 + c.roar * .12); head.rotation.z = Math.sin(t * .9) * .03 + c.roar * Math.sin(t * 50) * .03; tail.rotation.z = Math.sin(t * (c.mood === 'sleep' ? .9 : 3)) * .13; ears.forEach((e, i) => { e.rotation.z = (i ? -1 : 1) * (c.mood === 'mad' || c.mood === 'roar' ? .28 : 0) + Math.max(0, Math.sin(t * 2.1 + i * 2) - .93) * 2.4; }); } };
  return c.look('sleep');
}
// --- props ---
export function Fungo(k = 1) { const g = G(build([P(slab(shape([...curve([[-.3, .02], [-.16, .4], [-.18, .95]], 8), ...curve([[.18, .95], [.16, .4], [.3, .02]], 8)]), .22, .08, 3), '#fffdf5'), P(slab(shape(curve([[-.72, .86], [-.62, 1.2], [-.3, 1.46], [.1, 1.5], [.48, 1.34], [.7, 1.06], [.72, .86]], 12)), .4, .12, 4), '#dc2430'), ...[[-.4, 1.08, .13], [-.02, 1.26, .12], [.3, 1.02, .11], [-.12, .96, .07], [.5, 1.2, .08]].map(([x, y, r]) => dot(r, r, x, y, .325, '#ffffff')), P(slab(shape([[-.5, 0], [-.44, .16], [-.34, .06], [-.24, .2], [-.12, .06], [0, .18], [.12, .06], [.24, .2], [.34, .06], [.46, .15], [.52, 0]]), .3, .03, 1), '#5db84b', 0, 0, .06)])); g.scale.setScalar(k); return g; }
// Balloons: 0 the big pink heart, 1 blue, 2 yellow. They hang from the knot.
export function Palloncino(i) {
  const c = ['#ee5a9a', '#2f8fe0', '#f9d933'][i], s = i ? .62 : 1.05, g = G(), top = build([i ? blob([[0, -.5], [.3, -.16], [.44, .26], [.24, .6], [0, .68], [-.24, .6], [-.44, .26], [-.3, -.16]], .34, .2, c, 0, .5 * s, 0, { s }) : blob([[0, -.62], [.5, -.1], [.78, .36], [.66, .76], [.34, .86], [0, .56], [-.34, .86], [-.66, .76], [-.78, .36], [-.5, -.1]], .36, .2, c, 0, .62 * s, 0, { s }), P(slab(shape([[0, .08], [.09, -.06], [-.09, -.06]]), .06, .03, 1), c, 0, -.06, 0), ink([[-.22 * s, .78 * s, .4 * s], [-.3 * s, .96 * s, .36 * s], [-.24 * s, 1.1 * s, .34 * s]], .028)]);
  const tail = G(build([P(pen([[0, -.06, 0], [.08, -.5, 0], [-.07, -1, 0], [.05, -1.5, 0], [0, -1.9, 0]], .028), i ? c : '#d83a80', 0, 0, 0, { flat: true })], { outline: false })); g.add(top, tail); g.top = top; g.tail = tail; g.i = i; return g;
}
// The coloured splinters of the fourth drawing. Each keeps its place around the singer.
const SH = [['#f3dc4c', [[1090, 952], [1165, 945], [1207, 1027], [1160, 1022], [1140, 1062], [1125, 1040], [1085, 1057]]], ['#2c52c9', [[1383, 937], [1365, 985], [1250, 1060], [1077, 1172], [1225, 1030]]], ['#6a2bb4', [[1633, 957], [1628, 1050], [1607, 1190], [1610, 1050]]], ['#9a9fa8', [[1412, 1030], [1518, 1022], [1487, 1100], [1478, 1180], [1577, 1152], [1550, 1180], [1432, 1252], [1405, 1150], [1338, 1090], [1413, 1097]]], ['#a0614a', [[1120, 1182], [1140, 1415], [1105, 1310], [1078, 1240]]], ['#d8308f', [[1430, 1272], [1455, 1240], [1485, 1245], [1560, 1216], [1530, 1308], [1443, 1335], [1470, 1295]]], ['#41a8e4', [[1608, 1245], [1600, 1370], [1638, 1460], [1565, 1440], [1492, 1474], [1540, 1385], [1512, 1360], [1590, 1300]]], ['#7fd06a', [[1100, 1480], [1215, 1685], [1323, 1724], [1210, 1758], [1145, 1700]]], ['#1f7d55', [[1408, 1605], [1390, 1625], [1260, 1682], [1350, 1622]]], ['#d8303a', [[1387, 1466], [1535, 1600], [1620, 1580], [1550, 1768], [1500, 1640], [1380, 1708], [1450, 1600]]], ['#f0782a', [[1440, 1690], [1460, 1755], [1490, 1790], [1447, 1765]]]];
export const SHARD_COLORS = SH.map(s => s[0]);
export const schegge = () => SH.map(([c, p]) => { const q = p.map(([x, y]) => [(x - 1357) / 78, (1650 - y) / 78]), n = q.length, cx = q.reduce((a, b) => a + b[0], 0) / n, cy = q.reduce((a, b) => a + b[1], 0) / n, pts = q.map(([x, y]) => [x - cx, y - cy]); if (THREE.ShapeUtils.area(pts.map(a => new THREE.Vector2(...a))) < 0) pts.reverse(); const g = build([P(slab(shape(pts), .12, .03, 1), c)]); g.home = [cx, cy]; return g; });
export function Altalena() { const g = G(build([ink([[-.62, 0, 0], [-.6, -1.6, 0], [-.62, -3.5, 0]], .045), ink([[.62, 0, 0], [.6, -1.6, 0], [.62, -3.5, 0]], .045)], { outline: false })), seat = build([P(rbox(1.6, .16, .62, .05), '#3a3340', 0, -3.55, 0), ...[-.5, -.2, .1, .4].map(x => ink([[x, -3.6, .33], [x + .18, -3.5, .33]], .02))]); g.add(seat); g.seat = seat; return g; }
