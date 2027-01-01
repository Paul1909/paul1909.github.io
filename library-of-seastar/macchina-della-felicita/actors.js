// The cast, modelled on the pen drawings: Merlina, Gnammy, Frisky, the Bacon and the happiness machine.
import { THREE, INK, P, build, curve, ring, shape, slab, flat, disc, ball, box, cyl, rbox, pen, circ, spiral, word, MAT } from './ink.js';
import { WORDS } from './words.js';
const G = (...c) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
const ink = (pts, r, x = 0, y = 0, z = 0) => P(pen(pts, r), INK, x, y, z);
const dot = (rx, ry, x, y, z = 0, c = INK) => P(disc(rx, ry), c, x, y, z, { flat: true });
const face = parts => build(parts, { outline: false });

// Stick limb with an elbow; side -1 left, 1 right.
function limb(kind, side, len, r = .05) {
  const up = new THREE.Group(), lo = new THREE.Group(), h = len / 2;
  up.add(build([ink([[0, 0], [0, -h]], r)], { outline: false }));
  const end = kind === 'arm'
    ? [-.62, 0, .62].map(a => ink([[0, -h], [Math.sin(a) * len * .24, -h - Math.cos(a) * len * .24]], r * .9))
    : [ink([[0, -h], [side * .2, -h - .01, .06]], r * 1.25)];
  lo.add(build([ink([[0, 0], [0, -h]], r), ...end], { outline: false })); lo.position.y = -h; up.add(lo); up.lo = lo; up.side = side; return up;
}
const POSE = {
  rest: { l: [.45, .1], r: [.45, .1] }, up: { l: [2.5, .25], r: [2.5, .25] }, wave: { l: [.5, .2], r: [2.55, .3] }, wide: { l: [1.45, .25], r: [1.45, .25] },
  eyes: { l: [1.25, 2.35], r: [1.25, 2.35] }, hips: { l: [1.05, -1.7], r: [1.05, -1.7] }, belly: { l: [.75, -1.5], r: [.75, -1.5] }, throwR: { l: [.9, .2], r: [2.9, .2] }, hold: { l: [1.2, .3], r: [1.2, .3] },
  call: { l: [2.1, .9], r: [2.1, .9] },
};
export class Actor {
  constructor(name, o) {
    this.name = name; this.root = new THREE.Group(); this.bod = new THREE.Group(); this.root.add(this.bod); this.h = o.h; this.mid = o.mid; this.r = o.r;
    this.spin = G(); this.spin.position.y = o.mid; this.bod.add(this.spin); this.in = G(); this.in.position.y = -o.mid; this.spin.add(this.in);
    o.body.forEach(b => this.in.add(b));
    this.faces = o.faces; this.sets = o.sets; this.fz = new THREE.Group(); this.in.add(this.fz);
    for (const k in this.faces) { this.faces[k].visible = false; this.fz.add(this.faces[k]); }
    this.arm = {}; this.leg = {};
    for (const [k, s] of [['l', -1], ['r', 1]]) {
      const a = this.arm[k] = limb('arm', s, o.armLen, o.lr); a.position.set(o.arms[0] * s + (o.cx || 0), o.arms[1], o.armZ ?? .05); this.in.add(a);
      const l = this.leg[k] = limb('leg', s, o.legLen, o.lr); l.position.set(o.legs[0] * s + (o.cx || 0), o.legs[1], .0); l.base = o.splay || .06; this.in.add(l);
    }
    this.extra = o.extra || {}; this.shadow = new THREE.Mesh(new THREE.CircleGeometry(1, 24), MAT.shadow); this.shadow.rotation.x = -Math.PI / 2; this.shadow.position.y = .02; this.shadow.scale.set(o.r * 1.25, o.r * .7, 1); this.shadow.renderOrder = 1; this.root.add(this.shadow);
    this.root.userData.actor = this; this.ph = Math.random() * 6; this.reset();
  }
  reset() {
    this.cur = { l: [.45, .1], r: [.45, .1] }; this.walk = 0; this.turn = 0; this.yaw = 0; this.sq = 0; this.sv = 0; this.y = 0; this.tilt = 0; this.jolt = 0; this.blink = 2; this.lie = 0; this.lag = 0; this.lx = null;
    this.bod.rotation.set(0, 0, 0); this.spin.rotation.set(0, 0, 0); this.root.rotation.set(0, 0, 0); this.root.scale.setScalar(1); this.root.visible = true; this.shadow.visible = true; this.pose('rest'); this.look(Object.keys(this.sets)[0]); return this;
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
      const a = this.arm[s], l = this.leg[s], S = a.side, ph = s === 'l' ? 0 : Math.PI;
      for (const i of [0, 1]) this.cur[s][i] += (this.tgt[s][i] - this.cur[s][i]) * k;
      a.rotation.z = S * (this.cur[s][0] + Math.sin(t * 3 + this.ph + ph) * .05 + (w ? Math.sin(p + ph) * .35 : 0)); a.lo.rotation.z = S * this.cur[s][1];
      l.rotation.z = S * l.base + (w ? Math.sin(p + ph) * .62 : 0); l.lo.rotation.z = w ? -Math.max(0, Math.cos(p + ph)) * .7 * Math.sign(this.turn || 1) : 0;
    }
    if ((this.blink -= dt) < 0) this.blink = 2 + Math.random() * 3.5;
    const b = this.blink < .12 ? .12 : 1; for (const n in this.faces) if (n[0] === 'e' && this.faces[n].userData.open) this.faces[n].scale.y = b;
    const vx = this.lx === null ? 0 : (this.root.position.x - this.lx) / Math.max(dt, .001); this.lx = this.root.position.x;
    if (this.extra.sway) { this.lag += (Math.max(-.3, Math.min(.3, -vx * .07)) + this.sq * .3 - this.lag) * (1 - Math.exp(-dt * 7)); this.extra.sway.rotation.z = this.lag; this.extra.sway.scale.y = 1 + this.sq * .6; }
    const sh = Math.max(.25, 1 - this.root.position.y * .12); this.shadow.position.y = .02 - this.root.position.y; this.shadow.scale.set(this.r * 1.25 * sh, this.r * .7 * sh, 1);
  }
}
const eyes = (parts, y, open = true) => { const g = build(parts.map(p => { p.g.translate(0, -y, 0); return p; }), { outline: false }); g.position.y = y; g.userData.open = open; return g; };
const ringEye = (x, y, r, z, px = 0, py = 0) => [dot(r, r, x, y, z, '#ffffff'), P(pen(circ(r), .03, true), INK, x, y, z + .01), dot(r * .52, r * .56, x + px, y + py, z + .02), dot(r * .2, r * .2, x + px + r * .2, y + py + r * .24, z + .03, '#ffffff')];
const happyEye = (x, y, s, z, r = .035) => ink([[x - s, y - s * .5, z], [x, y + s * .55, z], [x + s, y - s * .5, z]], r);
const grin = (x, y, w, h, z, teeth = true, r = .03) => { const pts = [[-w, .5 * h], [-w * .8, -h * .25], [0, -h * .75], [w * .8, -h * .25], [w, .5 * h], [0, h * .42]]; const a = ring(pts);
  const out = [P(flat(shape(a)), '#7c0e17', x, y, z, { flat: true }), P(pen(a.map(p => [p.x, p.y]), r, true), INK, x, y, z + .01)];
  if (teeth) out.push(P(flat(shape([[-w * .92, h * .44], [w * .92, h * .44], [w * .86, .02], [-w * .86, .02]])), '#fff', x, y, z + .005, { flat: true })); else out.push(dot(w * .45, h * .22, x, y - h * .38, z + .005, '#ff8f9c'));
  return out; };
const tear = (x, y, z) => P(flat(shape(ring([[0, .13], [.07, -.02], [0, -.09], [-.07, -.02]]))), '#6cc4ec', x, y, z, { flat: true });

export function Merlina() {
  const k = 1 / 124, X = x => (x - 362) * k, Y = y => (862 - y) * k + .45;
  const o = ring([[305, 597], [350, 607], [385, 635], [432, 642], [472, 666], [486, 708], [463, 755], [462, 802], [438, 852], [398, 860], [350, 853], [314, 853], [290, 802], [284, 768], [255, 735], [235, 690], [241, 640], [264, 610]].map(p => [X(p[0]), Y(p[1])]));
  const cx = X(345), cy = Y(746), z = .53, e = n => X(345 + n), y = n => Y(746 + n);
  return new Actor('Merlina', { h: 2.6, mid: 1.45, r: .95, armLen: .62, legLen: .5, arms: [.82, Y(754)], legs: [.33, .5], splay: .05, cx: 0, lr: .045,
    body: [build([P(slab(shape(o), .34, .13, 4), '#ffffff'), P(slab(shape(ring(circ(.47, 16))), .2, .1, 4), '#ffb629', cx, cy, .3)])],
    faces: { eDot: eyes([dot(.062, .085, e(-20), y(-18), z), dot(.062, .085, e(10), y(-18), z)], y(-18)), eJoy: eyes([happyEye(e(-20), y(-16), .09, z), happyEye(e(14), y(-16), .09, z)], y(-16), false), eSad: eyes([dot(.06, .07, e(-20), y(-16), z), dot(.06, .07, e(12), y(-16), z), ink([[e(-32), y(-30), z], [e(-12), y(-38), z]], .03), ink([[e(6), y(-38), z], [e(26), y(-30), z]], .03)], y(-16)), eAngry: eyes([dot(.062, .07, e(-18), y(-14), z), dot(.062, .07, e(12), y(-14), z), ink([[e(-32), y(-36), z], [e(-8), y(-26), z]], .035), ink([[e(2), y(-26), z], [e(26), y(-36), z]], .035)], y(-14)),
      mFlat: face([ink([[e(-26), y(24), z], [e(-5), y(22), z], [e(20), y(25), z]], .04)]), mSmile: face([ink([[e(-22), y(14), z], [e(-3), y(28), z], [e(18), y(14), z]], .04)]), mJoy: face(grin(e(-3), y(18), .2, .26, z, false)), mOh: face([dot(.09, .12, e(-3), y(22), z)]), mSad: face([ink([[e(-20), y(28), z], [e(-3), y(17), z], [e(16), y(28), z]], .04)]) },
    sets: { hungry: ['eDot', 'mFlat'], smile: ['eDot', 'mSmile'], joy: ['eJoy', 'mJoy'], sad: ['eSad', 'mSad'], angry: ['eAngry', 'mFlat'], oh: ['eDot', 'mOh'], chew: ['eJoy', 'mSmile'] } });
}
export function Gnammy() {
  const k = 1 / 205, X = x => (x - 972) * k, Y = y => (870 - y) * k + .55, C = a => curve(a.map(p => [X(p[0]), Y(p[1])]), 12);
  const o = [...C([[970, 357], [957, 395], [985, 435], [1025, 452], [1052, 448]]), ...C([[1052, 462], [1052, 485], [1078, 506], [1110, 511], [1134, 508]]), ...C([[1134, 520], [1138, 540], [1160, 552], [1188, 543], [1206, 525]]), ...C([[1217, 590], [1206, 680], [1160, 765], [1090, 830], [1010, 864], [930, 862], [850, 835], [780, 772], [737, 690], [728, 600], [752, 510], [802, 430], [870, 380], [930, 360]])];
  const z = .36, chip = (x, y, r, a = 0) => P(slab(shape(ring([[-.9 * r * k, .2 * r * k], [-.2 * r * k, r * k], [.8 * r * k, .6 * r * k], [r * k, -.3 * r * k], [.1 * r * k, -r * k], [-.8 * r * k, -.6 * r * k]])), .1, .04, 2), '#7a3a24', X(x), Y(y), .31, { rz: a, flat: true });
  return new Actor('Gnammy', { h: 2.95, mid: Y(615), r: 1.1, armLen: .8, legLen: .78, arms: [1.13, Y(600)], legs: [.72, .78], splay: .28, lr: .05,
    body: [build([P(slab(shape(o), .42, .14, 4), '#e3a862'), chip(897, 430, 28), chip(1158, 607, 30, 1), chip(768, 677, 21, 2), chip(1127, 721, 26, .6), chip(907, 813, 27, 2.2), chip(1024, 790, 13)]),],
    faces: { eRing: eyes([...ringEye(X(880), Y(570), .18, z + .03, .0, .02), ...ringEye(X(1050), Y(575), .16, z + .03, .0, .02)], Y(572)), brow: face([ink([[X(858), Y(517), z + .05], [X(908), Y(508), z + .05]], .045), ink([[X(1022), Y(510), z + .05], [X(1075), Y(512), z + .05]], .045)]), browA: face([ink([[X(845), Y(505), z + .05], [X(915), Y(535), z + .05]], .05), ink([[X(1012), Y(535), z + .05], [X(1082), Y(505), z + .05]], .05)]), eJoy: eyes([happyEye(X(880), Y(570), .16, z + .03, .05), happyEye(X(1050), Y(572), .16, z + .03, .05)], Y(570), false),
      mGrin: face(grin(X(975), Y(706), .29, .36, z + .03)), mJoy: face(grin(X(975), Y(712), .32, .46, z + .03, false)), mFlat: face([ink([[X(930), Y(725), z + .03], [X(975), Y(708), z + .03], [X(1020), Y(725), z + .03]], .05)]), mOh: face([dot(.13, .17, X(972), Y(715), z + .03)]) },
    sets: { grin: ['eRing', 'brow', 'mGrin'], joy: ['eJoy', 'mJoy'], angry: ['eRing', 'browA', 'mFlat'], oh: ['eRing', 'brow', 'mOh'] } });
}
export const fry = (h = 1, w = .17) => build([P(rbox(w, h, w, .03), '#ffd23f')]);
export function Frisky() {
  const Z = .49, b = [...curve([[-.9, 2.06], [-.6, 1.78], [-.05, 1.66], [.55, 1.77], [.9, 2.06]], 12), ...curve([[.95, 1.6], [.9, .95], [.78, .58], [.4, .5], [-.4, .5], [-.78, .58], [-.9, .95], [-.95, 1.6]], 12)];
  const sway = G(); sway.position.y = 1.5; const fr = [[-.72, .95, -.1, .14], [-.52, 1.28, .02, .07], [-.34, 1.05, .14, .0], [-.18, 1.4, -.12, .05], [.0, 1.08, .1, -.05], [.16, 1.32, -.06, -.02], [.34, 1.1, .12, -.07], [.5, 1.36, -.08, -.06], [.7, 1.0, .06, -.13], [-.42, 1.0, -.2, .1], [.24, .95, -.22, -.1]];
  sway.add(build(fr.map(([x, h, z, a]) => P(rbox(.19, h, .19, .03), '#ffd23f', x - a * .3, h / 2 - .12, z, { rz: a }))));
  const e = (x, y) => [x, y, Z];
  return new Actor('Frisky', { h: 2.95, mid: 1.35, r: 1.0, armLen: .95, legLen: .56, arms: [.93, 1.35], legs: [.48, .55], splay: .1, armZ: .3, lr: .05, extra: { sway },
    body: [sway, build([P(slab(shape(b), .72, .1, 3), '#79d3ca')])],
    faces: { eRing: eyes([...ringEye(-.34, 1.38, .17, Z), ...ringEye(.34, 1.38, .17, Z)], 1.38), browS: face([ink([e(-.5, 1.6), e(-.2, 1.7)], .04), ink([e(.2, 1.7), e(.5, 1.6)], .04)]), browA: face([ink([e(-.54, 1.66), e(-.16, 1.52)], .05), ink([e(.16, 1.52), e(.54, 1.66)], .05)]), eCry: eyes([ink([e(-.5, 1.3), e(-.34, 1.23), e(-.16, 1.34)], .045), ink([e(.16, 1.34), e(.34, 1.23), e(.5, 1.3)], .045), ink([e(-.52, 1.5), e(-.2, 1.6)], .04), ink([e(.2, 1.6), e(.52, 1.5)], .04), tear(-.42, 1.06, Z + .01), tear(.42, 1.06, Z + .01)], 1.3, false), eJoy: eyes([happyEye(-.34, 1.36, .15, Z, .05), happyEye(.34, 1.36, .15, Z, .05)], 1.36, false), eX: eyes([...spiralEye(-.34, 1.36, .17, Z), ...spiralEye(.34, 1.36, .17, Z)], 1.36, false),
      mBox: face([P(rbox(.5, .2, .02, .07), '#7c0e17', 0, .93, Z, { flat: true }), P(pen([[-.27, .04], [-.2, .12], [.2, .12], [.27, -.08], [-.27, -.1]], .035, true), INK, 0, .93, Z + .03)]), mSad: face([P(flat(shape(ring([[-.2, -.1], [-.13, .08], [0, .14], [.13, .08], [.2, -.1], [0, -.05]]))), '#7c0e17', 0, .9, Z, { flat: true }), ink([[-.21, .8, Z + .02], [-.13, .98, Z + .02], [0, 1.04, Z + .02], [.13, .98, Z + .02], [.21, .8, Z + .02]], .035)]), mJoy: face(grin(0, .92, .3, .4, Z, false)), mSmile: face([ink([e(-.24, .98), e(0, .84), e(.24, .98)], .045)]), mFlat: face([ink([e(-.2, .88), e(0, .96), e(.2, .88)], .045)]) },
    sets: { worried: ['eRing', 'browS', 'mBox'], cry: ['eCry', 'mSad'], angry: ['eRing', 'browA', 'mFlat'], joy: ['eJoy', 'mJoy'], smile: ['eRing', 'mSmile'], dizzy: ['eX', 'mBox'] } });
}
function spiralEye(x, y, r, z) { return [dot(r, r, x, y, z, '#fff'), P(pen(spiral(r), .026), INK, x, y, z + .01)]; }

// A rasher of bacon between heights y0 and y1 (also used for the bites at the end).
export function rasher(y0, y1, parts = []) {
  const n = 26, cx = y => Math.sin(y * 2.5 + .5) * .13, hw = y => .56 + Math.sin(y * 4.1) * .05, zz = y => Math.sin(y * 3.1) * .12;
  const strip = (a, b) => { const L = [], R = []; for (let i = 0; i <= n; i++) { const y = y0 + (y1 - y0) * i / n; L.push([cx(y) + hw(y) * a, y]); R.unshift([cx(y) + hw(y) * b, y]); } return [...L, ...R]; };
  const bend = g => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + zz(p.getY(i))); g.computeVertexNormals(); return g; };
  const s = (a, b, c, z) => P(bend(slab(shape(strip(a, b)), .02, 0)), c, 0, 0, z, { flat: true });
  parts.push(P(bend(slab(shape(strip(-1, 1)), .2, .06, 2)), '#ee6b66'));
  for (const z of [.175, -.175]) parts.push(s(-.62, -.34, '#ffe6d4', z), s(.38, .66, '#ffe6d4', z), s(-.98, -.86, '#c9403f', z), s(.0, .1, '#ffd0bd', z));
  return parts;
}
export function Bacon() {
  const Z = .3, c = Math.sin(2.45 * 2.5 + .5) * .13, c2 = Math.sin(1.9 * 2.5 + .5) * .13, e = (x, y) => [x + c, y, Z], f = (x, y) => [x + c2, y, Z];
  const pl = (x, y, w, h) => P(rbox(w, h, .03, .1), '#ffe6d4', x, y, Z - .05, { flat: true });
  return new Actor('Bacon', { h: 3.5, mid: 1.9, r: .8, armLen: .9, legLen: .5, arms: [.55, 1.75], legs: [.3, .5], splay: .14, lr: .055,
    body: [build(rasher(.45, 3.45))],
    faces: { eEvil: eyes([ink([e(-.36, 2.72), e(-.06, 2.52)], .07), ink([e(.06, 2.52), e(.36, 2.72)], .07), dot(.1, .09, c - .2, 2.42, Z, '#fff'), dot(.1, .09, c + .2, 2.42, Z, '#fff'), dot(.065, .075, c - .18, 2.42, Z + .01), dot(.065, .075, c + .18, 2.42, Z + .01)], 2.5), eWide: eyes([...ringEye(c - .2, 2.48, .16, Z), ...ringEye(c + .2, 2.48, .16, Z), ink([e(-.34, 2.72), e(-.1, 2.78)], .05), ink([e(.1, 2.78), e(.34, 2.72)], .05)], 2.48), eX: eyes([...spiralEye(c - .2, 2.46, .16, Z), ...spiralEye(c + .2, 2.46, .16, Z)], 2.46, false),
      mLaugh: face(grin(c2, 1.98, .27, .36, Z, false, .04)), mSmirk: face([ink([f(-.24, 2.02), f(.02, 1.9), f(.28, 2.1)], .055)]), mOh: face([dot(.15, .2, c2, 1.95, Z), dot(.09, .07, c2, 1.86, Z + .01, '#ff8f9c')]), mYum: face([ink([f(-.26, 2.05), f(0, 1.9), f(.26, 2.05)], .055), P(flat(shape(ring([[-.08, .1], [.1, .1], [.1, -.1], [0, -.15], [-.08, -.1]]))), '#ff8f9c', c2 + .14, 1.88, Z + .01, { flat: true })]) },
    sets: { laugh: ['eEvil', 'mLaugh'], smirk: ['eEvil', 'mSmirk'], oh: ['eWide', 'mOh'], yum: ['eWide', 'mYum'], out: ['eX', 'mOh'] } });
}
export function Machine() {
  const g = new THREE.Group(), fly = new THREE.Group(); g.add(fly);
  const b = [...curve([[-2.45, .2], [-2.5, -.4], [-2.2, -1.15], [-1.5, -1.32], [.6, -1.32], [2.1, -1.15], [2.62, -.6], [3.0, .4], [3.56, 1.6]], 14), ...curve([[3.2, 1.66], [2.62, .86], [2.0, .36], [1.3, .2], [0, .2]], 10)];
  const hull = build([P(slab(shape(b), 1.84, .11, 4), '#ffd84a'), P(rbox(1.25, .9, 1.2, .25), '#f59a3c', -1.15, -1.65, 0), P(rbox(1.25, .9, 1.2, .25), '#f59a3c', 1.05, -1.65, 0),
    P(new THREE.SphereGeometry(1.72, 32, 14, 0, 6.2832, 0, Math.PI / 2), '#a9e3f5', -.4, .2, 0, { sz: .62 }), P(pen(circ(1.74, 24, 1.1), .05, true), INK, -.4, .22, 0, { rx: -Math.PI / 2, sz: 1 }),
    ...[[-1.35, .5], [-1.05, .66], [-.75, .8], [-.45, .9]].map(([x, y]) => { const q = (a, b) => [a, b, .03 + 1.07 * Math.sqrt(Math.max(0, 1 - ((a + .4) ** 2 + (b - .2) ** 2) / 2.96))]; return ink([q(x, y), q(x + .2, y + .28), q(x + .4, y + .56)], .05); }),
    P(word(WORDS.felicita3, 3.1, .08), INK, -.05, -.55, 1.04)]);
  fly.add(hull); fly.position.y = 2.1;
  const rays = new THREE.Group(); rays.position.set(-.4, .2, -.2);
  for (let i = 0; i < 13; i++) { const a = .12 + i / 12 * (Math.PI - .24), r = G(build([ink([[2.15, 0], [2.15 + (i % 2 ? .75 : 1.05), 0]], .075)], { outline: false })); r.rotation.z = a; rays.add(r); }
  fly.add(rays);
  const jets = new THREE.Group(); for (const x of [-1.15, 1.05]) for (let i = 0; i < 4; i++) { const j = build([ink([[-.42, -.12], [0, .1], [.42, -.12]], .06)], { outline: false }); j.position.set(x, -2.5 - i * .38, .2); j.userData.i = i; jets.add(j); } jets.visible = false; fly.add(jets);
  const sh = new THREE.Mesh(new THREE.CircleGeometry(1, 28), MAT.shadow); sh.rotation.x = -Math.PI / 2; sh.position.y = .02; sh.scale.set(3.1, 1.3, 1); sh.renderOrder = 1; g.add(sh);
  const fork = new THREE.Group(), rash = [build(rasher(0, .72)), build(rasher(.76, 1.4)), build(rasher(1.44, 2.1))]; fork.add(build([P(rbox(.11, 1.7, .1, .04), '#cfd6dc', 0, .85, 0), P(rbox(.62, .1, .1, .04), '#cfd6dc', 0, 1.7, 0), ...[-.25, 0, .25].map(x => P(rbox(.08, .55, .08, .03), '#cfd6dc', x, 1.95, 0))]));
  const rg = new THREE.Group(); rash.forEach(r => rg.add(r)); rg.position.set(-.12, 1.5, .14); rg.rotation.z = -.3; fork.add(rg); fork.visible = false; fly.add(fork);
  return { g, fly, rays, jets, sh, fork, rash, rg, glow: .4, power: 0,
    update(t) { rays.children.forEach((r, i) => { const s = this.glow * (.75 + .35 * Math.sin(t * 5 + i * 1.3)); r.children[0].scale.set(Math.max(.01, s), 1, 1); r.children[0].position.x = (1 - s) * 2.1; r.visible = s > .03; });
      jets.children.forEach(j => { const k = (j.userData.i / 4 + t * 1.6) % 1; j.position.y = -2.25 - k * 1.7; j.scale.setScalar(.65 + k * .6); j.visible = k < .92; });
      hull.rotation.z = Math.sin(t * 40) * .012 * this.power; const s = Math.max(.35, 1 - fly.position.y * .06 + .12); sh.scale.set(3.1 * s, 1.3 * s, 1); } };
}
export function Bulb() {
  const g = new THREE.Group(), glass = (c) => build([P(slab(shape([...curve([[-.28, -.55], [-.34, -.2], [-.72, .2], [-.78, .7], [-.4, 1.15], [0, 1.27], [.4, 1.15], [.78, .7], [.72, .2], [.34, -.2], [.28, -.55]], 12)]), .34, .12, 3), c), P(rbox(.62, .5, .42, .08), '#c9d0d6', 0, -.78, 0), ink([[-.14, -.5, .3], [-.18, .1, .3], [-.24, .5, .3], [0, .72, .3], [.24, .5, .3], [.18, .1, .3], [.14, -.5, .3]], .045), ink([[-.08, .2, .3], [0, .5, .3], [.08, .2, .3]], .04)]);
  const off = glass('#dfe5e1'), on = glass('#ffe25a'), rays = new THREE.Group();
  for (let i = 0; i < 7; i++) { const r = build([ink([[0, 1.05], [0, 1.5]], .065)], { outline: false }); r.rotation.z = -1.5 + i * .5; rays.add(r); } rays.position.y = .5; on.visible = rays.visible = false; g.add(off, on, rays);
  return { g, rays, set(v) { off.visible = !v; on.visible = rays.visible = v; } };
}
