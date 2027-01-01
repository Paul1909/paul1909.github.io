// The girl in the red dress. Shapes and pose are traced from the drawing (100 photo pixels = 1 unit, her feet at y = 0).
import { THREE, V, INK, rgb, Pot, cap, egg, limb, blend, skin, pen, spot, strand, land, marker, ink } from './sdf.js';
import { at } from './shapes.js';

const C = (h, a = 1) => [...rgb(h), a], PI = Math.PI, E = (x, y, z = 0) => [...at(x, y), z];
const SKIN = C(0xf8e2bb, .3), HAIR = [...INK, .36], LEGS = [...INK, .95], DARK = [...INK, 0], BLACK = [...INK, .2], RED = C(0xd8262c, .32), LINING = C(0x8a1c22, .5), BEAD = C(0x4f8fd0, .35);
const mix = (a, b, f) => a + (b - a) * f, ease = f => f <= 0 ? 0 : f >= 1 ? 1 : f * f * f * (f * (6 * f - 15) + 10), hump = (a, T) => a > 0 && a < T ? Math.sin(a / T * PI) : 0;
const CELL = .05;

// Cloth: a grid of points, one colour per patch so the edges of the stripes stay sharp. Points run so that the outside faces out.
function cloth(pot, fn, us, vs, col, inside, weigh) {
  const n = us.length, b = pot.n, e = .004, z = V(0, 0, 0);
  for (const v of vs) for (const u of us) {
    const p = fn(u, v), du = fn(u + e, v).sub(fn(u - e, v)), dv = fn(u, v + e).sub(fn(u, v - e)), q = du.cross(dv).normalize(); if (inside) q.negate(), p.addScaledVector(q, .045);
    pot.weigh = () => weigh(v); pot.v(p, q, inside ? z : q, col);
  }
  for (let j = 0; j + 1 < vs.length; j++) for (let i = 0; i + 1 < n; i++) { const a = b + j * n + i, c = a + 1, d = a + n, f = d + 1; inside ? pot.idx.push(a, d, c, c, d, f) : pot.idx.push(a, c, d, c, f, d); }
}
const range = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => mix(a, b, i / n));

// Top of the dress: v 0 = waist, 1 = top edge. u = angle, 0 = her left side, PI / 2 = front.
const bodice = (u, v) => { const w = .45 + .33 * Math.pow(Math.max(0, v), 1.5) + .1 * Math.pow(1 - Math.min(1, v), 4), y = mix(7.82, 9.24, v) + .05 * Math.pow(Math.abs(Math.cos(u)), 6) * Math.max(0, v), cx = mix(.02, -.12, v); return V(cx + Math.cos(u) * w, y, Math.sin(u) * (w * .5 + .17 + .06 * v)); };
// Skirt: v 0 = waist, 1 = hem. It swings a little to her left, as she drew it.
const skirt = (u, v) => { const k = Math.max(0, v), w = .62 + 2.66 * Math.pow(k, .93), c = Math.cos(u), fold = 1 + .05 * k * k * Math.sin(u * 9 + .6) + .018 * k * Math.sin(u * 5), y = mix(7.95, 4.48, v) + c * .13 * Math.sin(Math.min(1, k) * PI) + k * k * (.07 * Math.sin(u * 9 + 2.1) + (c > 0 ? c * c * .2 : 0)); return V(.05 + .6 * k + c * w * fold, y, Math.sin(u) * (.46 + 2.25 * k) * fold); };
const BANDS = [0, .115, .185, .295, .385, .495, .565, .655, .72, .815, .85, .925, .955, 1]; // black, red, black, ...

export function buildGirl() {
  const pot = new Pot(), W = [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]], only = i => { pot.weigh = () => W[i]; };
  const mesh = (f, cell = CELL) => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], P = f.prims; for (const p of P) for (let i = 0; i < 3; i++) lo[i] = Math.min(lo[i], p.lo[i]), hi[i] = Math.max(hi[i], p.hi[i]); skin(pot, f, lo.map(v => v - cell * 3), hi.map(v => v + cell * 3), cell, (x, y, z) => { let d = 1e9, q; for (const p of P) { const e = p.d(x, y, z); if (e < d) d = e, q = p; } return q.col; }); };
  const softly = (f, soft) => { pot.weigh = v => { const d = [1e3, 1e3, 1e3, 1e3]; for (const p of f.prims) d[p.bone] = Math.min(d[p.bone], p.d(v.x, v.y, v.z)); const m = Math.min(...d), w = d.map(e => Math.exp(-(e - m) / soft)), s = w[0] + w[1] + w[2] + w[3]; return w.map(e => e / s); }; };

  // legs in black boots with heels, toes pointing in
  const S = { k: .1 }, legs = blend([
    limb([[-.3, 7.1, 0], [-.63, 4.3, 0], E(486, 1350, .04), E(468, 1480, -.02), E(459, 1575, -.06)], [.36, .32, .27, .235, .17], LEGS, S), limb([E(460, 1578, -.02), E(478, 1625, .18), E(509, 1656, .5)], [.17, .14, .07], LEGS, { k: .07 }), cap(E(457, 1590, -.1), E(455, 1658, -.16), .13, .045, LEGS, { k: .05 }),
    limb([[.45, 7.1, 0], [.82, 4.3, 0], E(642, 1350, .04), E(634, 1480, -.02), E(622, 1585, -.06)], [.36, .32, .28, .24, .17], LEGS, S), limb([E(621, 1588, -.02), E(600, 1628, .18), E(561, 1657, .5)], [.17, .14, .07], LEGS, { k: .07 }), cap(E(624, 1600, -.1), E(625, 1658, -.16), .13, .045, LEGS, { k: .05 })]);
  only(0); mesh(legs, .06);

  // shoulders, neck, arms, hands
  const a = 2, b = 3, finger = (from, to, bone) => cap(from, to, .062, .045, SKIN, { k: .022, bone });
  const body = blend([egg([-.12, 9.0, 0], [.56, .56, .36], SKIN, { k: .06 }), cap([-.13, 9.35, -.02], [-.12, 10.25, 0], .24, .2, SKIN, { k: .2 }), cap([-.3, 9.46, 0], [-1.06, 9.3, 0], .22, .23, SKIN, { k: .08 }), cap([.1, 9.46, 0], [.76, 9.3, 0], .22, .21, SKIN, { k: .08 }),
    limb([[-1.16, 9.15, 0], E(454, 840, -.05), E(446, 920, .12), E(426, 972, .26)], [.24, .25, .2, .14], SKIN, { k: .1, bone: a }), cap(E(422, 978, .28), E(400, 1003, .36), .13, .14, SKIN, { k: .08, bone: a, flat: .7 }),
    ...[[404, 1003, 413, 1038], [398, 1006, 395, 1044], [392, 1004, 377, 1043], [388, 1000, 361, 1036], [390, 992, 350, 1018]].map(q => finger(E(q[0], q[1], .37), E(q[2], q[3], .46), a)),
    limb([[.84, 9.15, 0], E(648, 840, -.05), E(672, 890, .1), E(698, 926, .24)], [.21, .23, .18, .14], SKIN, { k: .1, bone: b }), cap(E(702, 932, .26), E(738, 963, .34), .13, .14, SKIN, { k: .08, bone: b, flat: .7 }),
    ...[[733, 970, 735, 1012], [740, 972, 751, 1017], [746, 970, 770, 1008], [750, 964, 786, 990], [748, 956, 796, 973]].map(q => finger(E(q[0], q[1], .35), E(q[2], q[3], .44), b))]);
  softly(body, .11); mesh(body, .042);
  const band = (p, q, r, bone) => { only(bone); const A = V(...p), B = V(...q); pot.add(strand([A, A.clone().lerp(B, .5), B], f => r * (f < .01 || f > .99 ? .8 : 1), 12, 16), DARK, true); };
  band(E(428, 966, .24), E(418, 984, .27), .185, a); band(E(690, 917, .21), E(706, 934, .27), .185, b);
  only(0); const col = [-.13, 9.78, 0]; for (let i = 0; i < 14; i++) { // blue beads, lying around her neck
    const t = (i + .5) / 14 * 2 * PI, o = V(col[0] + Math.cos(t) * 1.4, 9.86 - .07 * Math.sin(t), Math.sin(t) * 1.4), h = land(body, o, V(-Math.cos(t), 0, -Math.sin(t)), 1.4, .7); if (!h) continue;
    pot.add(new THREE.SphereGeometry(1, 10, 8), BEAD, true, new THREE.Matrix4().compose(h.add(V(Math.cos(t) * .035, 0, Math.sin(t) * .035)), new THREE.Quaternion(), V(.053, .08, .053)));
  }

  // face
  only(1); const fx = -.06, face = blend([egg([fx, 10.98, 0], [.57, .6, .5], SKIN, { k: .1 }), limb([[fx, 10.84, .0], [fx - .01, 10.56, .1], [fx - .03, 10.29, .2]], [.5, .4, .25], SKIN, { k: .12 })]); mesh(face, .042);
  for (const s of [-1, 1]) { spot(pot, face, [fx + s * .3, 10.93, 0], [-s * .1, 0, -1], .19, .16, DARK, 0); pen(pot, face, [[fx + s * .2, 11.055], [fx + s * .34, 11.06], [fx + s * .45, 11.03]], .024, { back: 3 }); }
  pen(pot, face, [[fx - .44, 11.0], [fx - .455, 11.12], [fx - .44, 11.25]], .026, { back: 3 }); pen(pot, face, [[fx + .4, 11.02], [fx + .43, 11.1], [fx + .46, 11.22]], .034, { back: 3 }); pen(pot, face, [[fx + .44, 11.02], [fx + .5, 10.95], [fx + .53, 10.89]], .022, { back: 3 });
  for (let i = 0; i < 17; i++) { const x = fx - .49 + i * .06, j = Math.sin(i * 5.1) * .025; pen(pot, face, [[x - .045, 10.65 + j], [x, 10.71], [x + .05, 10.78 + j]], .013, { back: 3 }); }
  pen(pot, face, [[fx - .06, 10.64], [fx, 10.78], [fx + .01, 10.86]], .017, { back: 3 }); pen(pot, face, [[fx - .14, 10.37], [fx - .06, 10.325], [fx + .03, 10.325], [fx + .11, 10.375]], .024, { back: 3 });

  // hair: one big shape, cut open for the face, with the fringe and its little point
  const H = { k: .12 }, blob = blend([egg([-.02, 11.17, -.08], [.78, .87, .7], HAIR, H), cap([-.05, 11.0, -.2], [-.1, 9.3, -.24], .76, .88, HAIR, { k: .15, flat: .48 }), cap([-.64, 11.0, -.04], [-.8, 9.3, 0], .18, .23, HAIR, H), cap([.58, 11.0, -.04], [.64, 9.3, 0], .18, .22, HAIR, H)]);
  const hair = (x, y, z) => { const fringe = 11.31 - .17 * Math.exp(-(((x - .11) / .13) ** 2)) - .05 * Math.exp(-(((x + .2) / .12) ** 2)), side = Math.abs(x - fx) - (.5 + .55 * Math.max(0, z - .08)), cut = Math.max(y - fringe, -(z - .03), side), end = 9.63 + .05 * Math.sin(x * 13) + .03 * Math.sin(x * 31 + z * 9) - y; return Math.max(blob(x, y, z), -cut * .8, end * .8); };
  hair.prims = blob.prims.map(p => ({ ...p, lo: [p.lo[0], Math.max(p.lo[1], 9.5), p.lo[2]] })); mesh(hair, .045);

  // dress: top
  const full = (x, y) => range(x, y, Math.ceil((y - x) / .13)), q = .889, top = () => W[0]; only(0);
  for (const [u0, u1, c] of [[q, PI - q, RED], [PI - q, PI + q, BLACK], [PI + q, 2 * PI - q, RED], [-q, q, BLACK]]) { cloth(pot, (u, v) => bodice(-u, v), full(-u1, -u0), range(0, .91, 10), c, false, top); cloth(pot, (u, v) => bodice(-u, v), full(-u1, -u0), [.91, .96, 1], BLACK, false, top); }

  // dress: skirt, on its own so it can swing and flare
  const sk = new Pot(), around = range(0, 2 * PI, 108), w2 = v => [1 - v, v, 0, 0];
  for (let i = 0; i + 1 < BANDS.length; i++) cloth(sk, skirt, around, range(BANDS[i], BANDS[i + 1], Math.max(2, Math.round((BANDS[i + 1] - BANDS[i]) / .035))), i % 2 ? RED : BLACK, false, w2);
  cloth(sk, skirt, range(0, 2 * PI, 72), range(.05, 1, 12), LINING, true, w2);
  sk.weigh = () => [0, 1, 0, 0]; const hem = []; for (const u of around) hem.push(skirt(u, 1)); sk.add(strand(hem, () => .035, 216, 6), DARK, false);

  const mats = [0, 1, 2, 3].map(() => new THREE.Matrix4()), flare = [0, 1, 2, 3].map(() => new THREE.Matrix4()), inner = new THREE.Group(), g = new THREE.Group(), geo = pot.build(), geo2 = sk.build();
  inner.add(new THREE.Mesh(geo, marker({ scale: 1, turn: .12, bones: mats })), new THREE.Mesh(geo, ink({ w: .022, bones: mats })), new THREE.Mesh(geo2, marker({ scale: .55, turn: 1.2, bones: flare })), new THREE.Mesh(geo2, ink({ w: .024, bones: flare }))); for (const m of inner.children) m.frustumCulled = false; g.add(inner);

  const PIVOT = [0, [-.12, 9.95, 0], [-1.02, 9.25, 0], [.7, 9.25, 0]], Eu = new THREE.Euler(), Q = new THREE.Quaternion(), M = new THREE.Matrix4(), ONE = V(1, 1, 1), sc = V(), bone = (m, p, x, y, z, s = ONE, dy = 0) => m.compose(V(p[0], p[1] + dy, p[2]), Q.setFromEuler(Eu.set(x, y, z)), s).multiply(M.makeTranslation(-p[0], -p[1], -p[2]));
  const balls = [...legs.prims, ...body.prims, ...blob.prims].flatMap(p => p.pts).map(p => ({ l: V(p[0], p[1], p[2]), c: V(), r: p[3] })); for (let v = 0; v <= 1; v += .2) for (let i = 0; i < 12; i++) { const p = skirt(i / 12 * 2 * PI, v); balls.push({ l: V(p.x * .8 + .1, p.y, p.z * .8), c: V(), r: .35 + .3 * v }); }
  const o = { id: 'girl', name: 'La ragazza con il vestito rosso', g, tap: 99, balls, centre: V(.05, 8.0, 0), view: [0, 1.46, 17.6], az: [-1e9, 1e9] };
  let lag = 0; // the skirt and the hair of someone turning arrive a little later
  o.step = (t, dt) => {
    o.tap += dt; const a = o.tap, T = 2.6, f = a / T, open = hump(a, T + .5), turn = ease(f) * 4 * PI, speed = f > 0 && f < 1 ? 30 * f * f * (1 - f) * (1 - f) / 1.875 : 0; lag += (speed - lag) * Math.min(1, dt * 5);
    inner.rotation.y = turn + Math.sin(t * .4) * .05; inner.position.y = (t ? Math.sin(t * .9) * .1 : 0) + open * .25;
    bone(mats[1], PIVOT[1], -.03 * open, Math.sin(t * .5) * .09, Math.sin(t * .7) * .045 - speed * .06); bone(mats[2], PIVOT[2], 0, 0, -Math.abs(Math.sin(t * .8)) * .03 - open * 1.0); bone(mats[3], PIVOT[3], 0, 0, Math.abs(Math.sin(t * .8 + .4)) * .03 + open * .78);
    sc.set(1 + lag * .3, 1 - lag * .28, 1 + lag * .42); bone(flare[1], [.1, 7.9, 0], Math.sin(t * .75) * .025, -lag * .35 + Math.sin(t * .6) * .03, Math.sin(t * .9 + 1) * .022, sc);
  };
  o.sync = () => { inner.updateWorldMatrix(true, false); for (const b of o.balls) b.c.copy(b.l).applyMatrix4(inner.matrixWorld); };
  return o;
}
