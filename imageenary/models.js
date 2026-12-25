// Characters modelled from the paper drawings, plus rats, animals, aliens and the ship.
import { THREE, INK, MAT, P, moved, merge, strand, flatShape, lathe, G } from './toon.js';
const W = 0xfffaf0, B = 0x1a1512, GOLD = 0xffc62e;
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77);

// Tall joined eyes, pupils looking to the side: the family face of all four drawings.
const eyes = (w, h, x, y, z, side = 1, lean = 0) => [
  P(G.sph, W, [x - w * .92, y, z], [0, 0, lean], [w, h, w * .45]), P(G.sph, W, [x + w * .92, y + h * .06, z], [0, 0, lean], [w, h, w * .45]),
  P(G.sph, B, [x - w * .92 + side * w * .45, y - h * .02, z + w * .36], [0, 0, lean], [w * .3, h * .55, w * .16], true), P(G.sph, B, [x + w * .92 + side * w * .45, y + h * .05, z + w * .36], [0, 0, lean], [w * .3, h * .55, w * .16], true),
  P(G.sphL, W, [x - w * .92 + side * w * .5, y + h * .26, z + w * .5], [0, 0, 0], w * .1, true), P(G.sphL, W, [x + w * .92 + side * w * .5, y + h * .32, z + w * .5], [0, 0, 0], w * .1, true)];

export const keyParts = (color = GOLD, s = 1) => moved([ // hangs down from the ring
  P(new THREE.TorusGeometry(.17, .06, 6, 16), color, [0, 0, 0]), P(G.box, color, [0, -.46, 0], [0, 0, 0], [.1, .62, .1]),
  P(G.box, color, [-.12, -.72, 0], [0, 0, 0], [.18, .09, .09]), P(G.box, color, [-.1, -.54, 0], [0, 0, 0], [.14, .08, .09])], [0, 0, 0], [0, 0, 0], s);
export const crownParts = (s = 1) => { const a = [P(new THREE.CylinderGeometry(.36, .32, .2, 12, 1, false), GOLD, [0, 0, 0])];
  for (let i = 0; i < 6; i++) { const t = i / 6 * 6.283; a.push(P(G.cone, GOLD, [Math.cos(t) * .3, .22, Math.sin(t) * .3], [0, 0, 0], [.11, .3, .11]), P(G.sphL, 0xff4f6d, [Math.cos(t) * .3, .4, Math.sin(t) * .3], [0, 0, 0], .06)); }
  return moved(a, [0, 0, 0], [0, 0, 0], s); };

const DEF = {
  lampy() {
    const Y = 0xffcb2b, F = 0xfff0cc, BL = 0x54c8ff;
    const prof = [[0, .86], [.5, .84], [.7, .88], [.75, .98], [.7, 1.14], [.55, 1.36], [.41, 1.6], [.33, 1.86], [.29, 2.1], [.27, 2.18], [0, 2.18]];
    const radAt = y => { for (let i = 3; i < prof.length - 1; i++) if (y <= prof[i][1]) { const a = prof[i - 1], b = prof[i], t = (y - a[1]) / (b[1] - a[1]); return a[0] + (b[0] - a[0]) * t; } return .27; };
    const slab = (x0, y0, w0, x1, y1, w1) => { const g = new THREE.BoxGeometry(1, 1, .07, 3, 8, 1), p = g.attributes.position; // a slab bent around the hat
      for (let i = 0; i < p.count; i++) { const f = p.getY(i) + .5, w = w0 + (w1 - w0) * f, x = x0 + (x1 - x0) * f + p.getX(i) * w, y = y0 + (y1 - y0) * f - p.getX(i) * w * .45, r = radAt(y) + .03 + p.getZ(i), a = x / (radAt(y) + .02); p.setXYZ(i, Math.sin(a) * r, y, Math.cos(a) * r); } g.computeVertexNormals(); return g; };
    const bolt = r => [P(slab(-.5, 1.0, .03, .02, 1.55, .3), BL, [0, 0, 0], [0, r, 0]), P(slab(-.1, 1.42, .3, .3, 2.02, .2), BL, [0, 0, 0], [0, r, 0])];
    const arm = s => [P(G.cylL, B, [s * .2, -.16, 0], [0, 0, s * .85], [.045, .55, .045], true), P(G.cylL, B, [s * .3, -.24, 0], [0, 0, -s * .75], [.035, .34, .035], true)];
    return { h: 2.3, r: .6, bones: [
      ['body', null, [0, 0, 0], [P(lathe([[0, .1], [.4, .13], [.6, .26], [.68, .5], [.68, .92], [0, .95]]), F), P(G.sph, 0xff9d8a, [-.42, .5, .5], [0, -.7, 0], [.1, .1, .05]), P(G.sph, 0xff9d8a, [.5, .5, .43], [0, .85, 0], [.1, .1, .05]),
        P(flatShape([[-.16, -.08], [.02, -.1], [.17, .1], [.02, .05], [-.12, 0]], .03, .01), B, [.12, .33, .615], [.25, .15, 0], [1.1, 1.1, 1], true)]],
      ['eyes', 'body', [.04, .64, .62], eyes(.135, .2, 0, 0, 0)],
      ['hat', 'body', [0, 0, 0], [P(lathe(prof), Y), ...bolt(.1), ...bolt(2.2), ...bolt(4.3), P(G.sph, W, [-.03, 2.36, 0], [0, 0, .3], [.2, .25, .2])]],
      ['armL', 'body', [-.68, .7, .1], arm(-1)], ['armR', 'body', [.68, .7, .1], arm(1)],
      ['cloud', null, [0, 0, 0], [P(G.sph, W, [-.18, 2.92, 0], [0, 0, .2], [.17, .23, .17]), P(G.sph, W, [-.38, 3.44, 0], [0, 0, .1], [.2, .27, .2])]],
      ['puffs', null, [0, 0, 0], [0, 1, 2, 3, 4, 5].map(i => { const a = i / 6 * 6.283; return P(G.sph, 0xe8f8ff, [Math.cos(a) * .72, .04 + .05 * (i % 2), Math.sin(a) * .72], [0, 0, 0], [.36, .2, .36]); })]] };
  },
  angel() {
    const S = 0xfffdf6, WG = 0xfff3c9, F = 0xffd97a;
    const tuft = (n, dx, spread, len) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1) - .5, a = dx + t * spread, l = len * (1 - Math.abs(t) * .7); return P(G.blade, i % 3 === 1 ? B : S, [Math.sin(a) * l * .5, Math.cos(a) * l * .5, (i % 2) * .09 - .04], [0, .5, -a], [.13, l, .1]); });
    const wing = s => { const sh = flatShape([[0, .05], [.05, .28], [.16, .47], [.3, .57], [.46, .6], [.62, .55], [.75, .42], [.83, .2], [.85, -.1], [.8, -.6], [.68, -.5], [.58, -.68], [.46, -.52], [.34, -.68], [.22, -.5], [.1, -.62], [.02, -.3]], .1, .04);
      return moved([P(sh, WG), ...[.2, .38, .56, .7].flatMap((x, i) => [1, -1].map(z => P(G.box, B, [x, .02 - i * .02, z * .1], [0, 0, .05], [.022, .62 - i * .06, .012], true)))], [0, 0, 0], [0, 0, 0], [s, 1, 1]); };
    return { h: 2, r: .6, bones: [
      ['body', null, [0, 0, 0], [P(lathe([[0, .16], [.6, .18], [.64, .4], [.61, .75], [.5, 1.08], [.3, 1.3], [.12, 1.38], [0, 1.39]]), S), P(G.sph, 0xffc9a8, [.02, .72, .64], [0, 0, 0], [.27, .17, .16]), P(G.sph, B, [0, .5, .625], [-.05, 0, 0], [.26, .065, .05], true)]],
      ['eyes', 'body', [.08, 1.02, .52], moved(eyes(.13, .24, 0, 0, 0), [0, 0, 0], [-.36, 0, 0])],
      ['tuftL', 'body', [-.14, 1.28, -.05], tuft(7, -.25, .75, 1.15)], ['tuftR', 'body', [.14, 1.28, -.05], tuft(7, .85, .7, 1.05)],
      ['wingL', 'body', [-.5, .95, -.14], wing(-1)], ['wingR', 'body', [.5, .95, -.14], wing(1)],
      ['footL', null, [-.3, .14, .22], [P(G.sph, F, [-.06, 0, .06], [0, -.35, 0], [.25, .15, .46])]], ['footR', null, [.3, .14, .22], [P(G.sph, F, [.06, 0, .06], [0, .35, 0], [.25, .15, .46])]],
      ['halo', 'body', [.16, 2.42, 0], [P(new THREE.TorusGeometry(.38, .055, 7, 24), GOLD, [0, 0, 0], [1.57, 0, 0])]]] };
  },
  flyer() {
    const F = 0xff9fc8, L = 0xb79bff, H = 0x8d86a8, C = 0xfff2f6;
    const ear = s => [P(strand([[0, 0, 0], [s * .02, .4, 0], [s * .1 + .1, .8, -.02], [s * .12 + .28, 1.18, -.05]], 0, f => .2 * (1 - f) ** .75 + .004, 9, 8), F, [0, 0, 0], [0, 0, 0], [1, 1, .55]), P(strand([[0, .06, .1], [s * .02, .36, .1], [s * .08 + .07, .64, .06], [s * .1 + .16, .9, .02]], 0, f => .1 * (1 - f) ** .8 + .002, 7, 6), 0xffd9e8, [0, 0, .02], [0, 0, 0], [1, 1, .6], true)];
    const hair = []; for (const s of [-1, 1]) for (let i = 0; i < 9; i++) { const z = -.34 + i * .075, k = .8 + rnd() * .35; hair.push(P(strand([[0, 1.72, z * .5], [s * .3, 1.76 + rnd() * .08, z], [s * .56 * k, 1.44, z * 1.1], [s * .7 * k, .98 + rnd() * .16, z * 1.1]], .075, .01, 7, 4), i % 3 ? H : 0xa59fc0)); }
    for (let i = 0; i < 7; i++) hair.push(P(G.cone, H, [(i - 3) * .06, 1.84, -.08], [0, 0, -(i - 3) * .24], [.05, .34, .05]));
    const tails = s => Array.from({ length: 4 }, (_, i) => { const a = .15 + i * .3, l = 1.5 - Math.abs(i - 1.2) * .14, x = s * Math.cos(a), y = Math.sin(a); const pt = f => [x * l * f + s * .0, y * l * f * .55 + f * f * .55, -.12 - i * .05 - Math.sin(f * 3) * .1];
      return [P(strand([pt(0), pt(.35), pt(.7), pt(1)], 0, f => .13 * Math.sin(Math.min(1, f * 1.6 + .25) * 1.57) * (1 - f) ** .5 + .004, 9, 6), i % 2 ? L : 0xd3c2ff), P(strand([pt(.82), pt(.92), pt(1.03)], .062, .003, 3, 6), B, [0, 0, 0], [0, 0, 0], [1, 1, 1], true)]; }).flat();
    const arm = s => [P(strand([[0, 0, 0], [s * .2, -.22, .06], [s * .38, -.46, .1]], .1, .085, 5, 7), F), P(G.ring, B, [s * .16, -.18, .04], [1.1, 0, s * .8], [.095, .095, .14], true), P(G.ring, B, [s * .26, -.3, .07], [1.1, 0, s * .8], [.092, .092, .14], true), P(G.sph, C, [s * .42, -.52, .11], [0, 0, 0], .15), ...[[-.06, .03], [.06, .03], [0, -.05]].map(([x, y]) => P(G.sphL, 0xff6fa5, [s * .42 + x, -.52 + y, .24], [0, 0, 0], .04, true))];
    const foot = s => [P(G.sph, C, [s * .05, 0, .1], [0, s * .4, 0], [.2, .13, .34]), ...[-.1, 0, .1].map(x => P(G.box, B, [s * .05 + x + s * .1, .02, .38 - Math.abs(x) * .3], [-.5, 0, 0], [.018, .1, .02], true))];
    return { h: 2.1, r: .5, bones: [
      ['body', null, [0, 0, 0], [P(lathe([[0, .14], [.26, .18], [.42, .4], [.46, .7], [.42, 1.0], [.44, 1.25], [.43, 1.5], [.32, 1.7], [0, 1.78]]), F), P(G.sph, C, [0, .58, .14], [0, 0, 0], [.35, .4, .35]),
        P(strand([[-.32, 1.14, .38], [-.5, 1.18, .42], [-.62, 1.24, .4]], .014, .004, 3, 4), B, [0, 0, 0], [0, 0, 0], [1, 1, 1], true), P(strand([[-.32, 1.08, .38], [-.5, 1.07, .42], [-.64, 1.1, .4]], .014, .004, 3, 4), B, [0, 0, 0], [0, 0, 0], [1, 1, 1], true),
        P(strand([[.32, 1.14, .38], [.5, 1.18, .42], [.62, 1.24, .4]], .014, .004, 3, 4), B, [0, 0, 0], [0, 0, 0], [1, 1, 1], true), P(strand([[.32, 1.08, .38], [.5, 1.07, .42], [.64, 1.1, .4]], .014, .004, 3, 4), B, [0, 0, 0], [0, 0, 0], [1, 1, 1], true),
        P(G.sphL, B, [0, 1.17, .46], [0, 0, 0], [.055, .035, .03], true), P(flatShape([[0, .1], [.1, -.06], [-.1, -.06]], .03, .015), B, [0, 1.03, .455], [0, 0, 0], [1, 1, 1], true), P(G.sphL, 0xff5f86, [0, .995, .485], [0, 0, 0], [.045, .03, .015], true)]],
      ['eyes', 'body', [.02, 1.42, .4], eyes(.125, .22, 0, 0, 0)], ['earL', 'body', [-.24, 1.62, 0], ear(-1)], ['earR', 'body', [.24, 1.62, 0], ear(1)], ['hair', 'body', [0, 0, 0], hair],
      ['tailL', 'body', [-.18, .42, -.32], tails(-1)], ['tailR', 'body', [.18, .42, -.32], tails(1)], ['armL', 'body', [-.38, .95, .08], arm(-1)], ['armR', 'body', [.38, .95, .08], arm(1)],
      ['footL', null, [-.22, .12, .04], foot(-1)], ['footR', null, [.22, .12, .04], foot(1)]] };
  },
  key() {
    const S = 0xfff0e2, D = 0xd21f3c, HC = [0x2b2233, 0x1d1722, 0x46355a];
    const hair = s => { const a = []; for (let i = 0; i < 26; i++) { const z = -.5 + rnd() * .75, k = .75 + rnd() * .55, up = .28 + rnd() * .5, dn = -.35 - rnd() * .95;
      a.push(P(strand([[0, 0, z * .3], [s * .34 * k, up, z * .7], [s * .85 * k, up * .7, z], [s * 1.02 * k, dn * .4, z * 1.05], [s * (.92 * k + rnd() * .12), dn, z]], .085, .006, 9, 4), HC[i % 3])); } return a; };
    const cap = []; for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283; if (Math.sin(a) > .75) continue; cap.push(P(strand([[0, 2.55, 0], [Math.cos(a) * .42, 2.46, Math.sin(a) * .4], [Math.cos(a) * .66, 2.05, Math.sin(a) * .62], [Math.cos(a) * .67, 1.75, Math.sin(a) * .63]], .13, .05, 6, 4), HC[i % 3])); }
    const lk = (x, y) => moved(keyParts(GOLD, .62), [x, y, Math.sqrt(.62 * .62 - x * x)], [-.3, x * 1.3, 0]);
    return { h: 2.6, r: .6, bones: [
      ['body', null, [0, 0, 0], [P(lathe([[0, .22], [.66, .22], [.67, .28], [.5, .8], [.36, 1.2], [.2, 1.42], [0, 1.45]]), D), P(lathe([[.52, .82], [.44, 1.06], [.38, 1.2], [.22, 1.44], [0, 1.46]]), 0xffe3a0, [0, .02, .02]), ...lk(-.24, .78), ...lk(0, .74), ...lk(.24, .78)]],
      ['head', 'body', [0, 0, 0], [P(G.sph, S, [0, 1.98, 0], [0, 0, 0], [.6, .66, .58]), P(flatShape([[-.32, .1], [-.2, -.02], [0, -.06], [.2, -.02], [.32, .12], [.2, -.2], [0, -.28], [-.2, -.2]], .03, .012), B, [0, 1.7, .52], [.32, 0, 0], [1, 1, 1], true), P(G.sph, 0xffc2ae, [0, 1.71, .6], [0, 0, 0], [.07, .09, .07]), ...cap]],
      ['eyes', 'head', [0, 2.08, .5], eyes(.17, .36, 0, 0, 0)], ['hairL', 'head', [-.12, 2.5, 0], hair(-1)], ['hairR', 'head', [.12, 2.5, 0], hair(1)],
      ['armL', 'body', [-.36, 1.16, .05], [P(G.sph, 0x2a2024, [-.12, -.2, .04], [0, 0, -.45], [.12, .27, .12])]], ['armR', 'body', [.36, 1.16, .05], [P(G.sph, 0x2a2024, [.12, -.2, .04], [0, 0, .45], [.12, .27, .12]), ...moved(keyParts(GOLD, .95), [.32, -.4, .08], [0, 0, 1.9])]],
      ['footL', null, [-.24, .14, .05], [P(G.sph, 0x2a2024, [0, 0, .06], [0, 0, 0], [.17, .15, .24])]], ['footR', null, [.24, .14, .05], [P(G.sph, 0x2a2024, [0, 0, .06], [0, 0, 0], [.17, .15, .24])]]] };
  },
};
const rat = cls => () => {
  const F = cls === 'A' ? 0xe23a2e : 0x322d3c, F2 = cls === 'A' ? 0xff8a66 : 0x4b4458, PK = 0xff9fb0, band = { A: 0x241c22, B: 0x9a5cff, C: 0xffffff }[cls];
  const sword = [P(G.box, 0xeef4fa, [0, .55, 0], [0, 0, 0], [.09, .85, .03]), P(G.blade, 0xeef4fa, [0, 1.06, 0], [0, .78, 0], [.06, .18, .03]), P(G.box, GOLD, [0, .1, 0], [0, 0, 0], [.26, .07, .09]), P(G.cylL, 0x5a3a20, [0, -.02, 0], [0, 0, 0], [.035, .2, .035])];
  const nun = [P(G.cylL, 0x17151c, [0, .2, 0], [0, 0, 0], [.06, .5, .06]), P(G.cylL, 0xe8e8f0, [.1, .5, 0], [0, 0, -.9], [.018, .26, .018]), P(G.cylL, 0x17151c, [.42, .5, 0], [0, 0, -1.2], [.06, .5, .06])];
  const hand = cls === 'A' ? moved(sword, [0, -.42, .12], [1.1, 0, 0]) : cls === 'B' ? moved(nun, [0, -.42, .1], [.6, 0, 0], 1.15) : [P(G.sph, 0xffffff, [0, -.4, .04], [0, 0, 0], .13)];
  const arm = (s, h) => [P(strand([[0, 0, 0], [s * .12, -.2, .03], [s * .02, -.4, .1]], .085, .075, 4, 6), F), ...(h ? moved(hand, [s * .04, 0, .02]) : [P(G.sph, cls === 'C' ? 0xffffff : F2, [s * .02, -.42, .1], [0, 0, 0], .1)])];
  return { h: 1.8, r: .5, bones: [
    ['body', null, [0, 0, 0], [P(G.sph, F, [0, .62, 0], [0, 0, 0], [.42, .5, .38]), P(G.sph, F2, [0, .58, .1], [0, 0, 0], [.32, .38, .31]), P(G.ring, cls === 'C' ? 0xffffff : band, [0, .5, .02], [1.57, 0, 0], [.4, .37, .4]), P(G.box, cls === 'C' ? 0xffffff : band, [.1, .38, .4], [.1, 0, .3], [.09, .26, .04]), P(G.box, cls === 'C' ? 0xffffff : band, [-.04, .38, .4], [.1, 0, -.2], [.09, .22, .04])]],
    ['head', 'body', [0, 1.12, 0], [P(G.sph, F, [0, .16, 0], [0, 0, 0], [.4, .36, .38]), P(G.cone, F, [0, .06, .44], [1.57, 0, 0], [.22, .46, .2]), P(G.sph, PK, [0, .07, .68], [0, 0, 0], .075), P(G.box, W, [0, -.05, .58], [.2, 0, 0], [.1, .1, .03]),
      ...[-1, 1].flatMap(s => [P(G.sph, F, [s * .34, .5, -.04], [0, s * .3, 0], [.23, .23, .07]), P(G.sph, PK, [s * .34, .5, .02], [0, s * .3, 0], [.15, .15, .04], true), P(strand([[s * .1, .04, .6], [s * .3, .08, .62], [s * .44, .14, .58]], .012, .004, 3, 4), W, [0, 0, 0], [0, 0, 0], [1, 1, 1], true)]),
      P(new THREE.TorusGeometry(.4, .055, 5, 18), band, [0, .3, 0], [1.57, 0, 0], [1, .96, 1.6]), P(G.box, band, [.12, .24, -.5], [.5, .3, .4], [.1, .34, .03]), P(G.box, band, [-.02, .22, -.5], [.6, -.2, -.2], [.1, .3, .03]),
      ...eyes(.1, .14, 0, .2, .35, .5), P(G.box, B, [-.11, .345, .42], [0, 0, -.4], [.22, .05, .05], true), P(G.box, B, [.11, .35, .42], [0, 0, .4], [.22, .05, .05], true)]],
    ['tail', 'body', [0, .3, -.32], [P(strand([[0, 0, 0], [.1, -.08, -.35], [-.1, .1, -.7], [.1, .4, -.9]], .06, .012, 9, 5), PK)]],
    ['armL', 'body', [-.36, .88, .06], arm(-1, cls !== 'B')], ['armR', 'body', [.36, .88, .06], arm(1, true)],
    ['footL', null, [-.18, .1, .02], [P(G.sph, F2, [0, 0, .08], [0, 0, 0], [.14, .1, .24])]], ['footR', null, [.18, .1, .02], [P(G.sph, F2, [0, 0, .08], [0, 0, 0], [.14, .1, .24])]]] };
};
DEF.ratA = rat('A'); DEF.ratB = rat('B'); DEF.ratC = rat('C');
DEF.gorilla = () => { const F = 0x4a4f63, S = 0xc9a48a, F2 = 0x5f6680;
  const arm = s => [P(strand([[0, 0, 0], [s * .28, -.4, .08], [s * .16, -.95, .2]], .27, .23, 5, 8), F), P(G.sph, F2, [s * .16, -1.02, .24], [0, 0, 0], [.27, .22, .28])];
  return { h: 2.4, r: .95, bones: [
    ['body', null, [0, 0, 0], [P(G.sph, F, [0, 1.15, -.1], [.35, 0, 0], [.85, .82, .72]), P(G.sph, S, [0, 1.12, .28], [.2, 0, 0], [.55, .52, .42]), P(G.sph, F, [0, .62, -.2], [0, 0, 0], [.6, .45, .5])]],
    ['head', 'body', [0, 1.8, .42], [P(G.sph, F, [0, .14, 0], [0, 0, 0], [.46, .5, .42]), P(G.sph, F, [0, .52, -.08], [0, 0, 0], [.24, .24, .3]), P(G.sph, S, [0, -.08, .24], [0, 0, 0], [.36, .24, .26]), P(G.sph, B, [-.07, 0, .49], [0, 0, 0], [.04, .03, .02], true), P(G.sph, B, [.07, 0, .49], [0, 0, 0], [.04, .03, .02], true), P(flatShape([[-.2, 0], [.2, 0], [.16, -.12], [-.16, -.12]], .03, .01), B, [0, -.12, .47], [.2, 0, 0], [1, 1, 1], true), P(G.box, W, [-.1, -.14, .5], [0, 0, 0], [.06, .07, .03], true), P(G.box, W, [.1, -.14, .5], [0, 0, 0], [.06, .07, .03], true),
      ...eyes(.105, .14, 0, .2, .36, .3), P(G.box, B, [0, .37, .4], [0, 0, 0], [.5, .09, .12], true), P(G.sph, S, [-.46, .12, 0], [0, 0, 0], [.08, .13, .1]), P(G.sph, S, [.46, .12, 0], [0, 0, 0], [.08, .13, .1])]],
    ['armL', 'body', [-.72, 1.42, .12], arm(-1)], ['armR', 'body', [.72, 1.42, .12], arm(1)],
    ['footL', null, [-.38, .16, 0], [P(G.sph, F2, [0, .02, .06], [0, 0, 0], [.27, .2, .36])]], ['footR', null, [.38, .16, 0], [P(G.sph, F2, [0, .02, .06], [0, 0, 0], [.27, .2, .36])]]] }; };
DEF.cheetah = () => { const F = 0xffb93a, C = 0xfff1cf; const spots = []; for (let i = 0; i < 26; i++) { const a = -.3 + rnd() * 3.7, z = -.62 + rnd() * 1.15, x = Math.cos(a), y = Math.sin(a); if (y < -.1) continue; spots.push(P(G.sphL, B, [x * .325, .78 + y * .325, z], [0, 0, a], [.02, .07, .07], true)); }
  const leg = [P(strand([[0, 0, 0], [0, -.25, .04], [0, -.54, 0]], .1, .07, 4, 6), F), P(G.sph, C, [0, -.56, .05], [0, 0, 0], [.1, .07, .14])];
  return { h: 1.5, r: .65, bones: [
    ['body', null, [0, 0, 0], [P(G.cap, F, [0, .78, -.05], [1.57, 0, 0], [.31, .75, .31]), P(G.sph, C, [0, .68, .1], [0, 0, 0], [.24, .25, .6]), ...spots]],
    ['head', 'body', [0, 1.06, .72], [P(G.sph, F, [0, .08, 0], [0, 0, 0], [.34, .3, .3]), P(G.sph, C, [0, -.03, .22], [0, 0, 0], [.19, .13, .15]), P(G.sphL, B, [0, .04, .36], [0, 0, 0], [.06, .04, .03], true), P(G.sph, F, [-.25, .34, -.04], [0, 0, 0], [.12, .13, .06]), P(G.sph, F, [.25, .34, -.04], [0, 0, 0], [.12, .13, .06]), ...eyes(.085, .13, 0, .15, .26, .3), P(strand([[-.1, .06, .3], [-.13, -.05, .33], [-.1, -.13, .32]], .02, .012, 3, 4), B, [0, 0, 0], [0, 0, 0], [1, 1, 1], true), P(strand([[.1, .06, .3], [.13, -.05, .33], [.1, -.13, .32]], .02, .012, 3, 4), B, [0, 0, 0], [0, 0, 0], [1, 1, 1], true), P(G.cone, W, [-.07, -.15, .3], [3.14, 0, 0], [.03, .1, .03], true), P(G.cone, W, [.07, -.15, .3], [3.14, 0, 0], [.03, .1, .03], true),
      P(G.box, B, [-.1, .29, .28], [0, 0, -.4], [.18, .04, .04], true), P(G.box, B, [.1, .295, .28], [0, 0, .4], [.18, .04, .04], true)]],
    ['tail', 'body', [0, .92, -.72], [P(strand([[0, 0, 0], [0, -.02, -.4], [0, .3, -.7], [0, .7, -.72]], .07, .05, 8, 6), F), P(G.sph, B, [0, .72, -.72], [0, 0, 0], [.07, .12, .07], true)]],
    ['legFL', 'body', [-.18, .62, .42], leg], ['legFR', 'body', [.18, .62, .42], leg], ['legBL', 'body', [-.18, .62, -.5], leg], ['legBR', 'body', [.18, .62, -.5], leg]] }; };
const alien = [P(G.sph, 0x9a4dff, [0, .5, 0], [0, 0, 0], [.46, .5, .42]), P(G.sph, 0xb985ff, [-.5, .72, 0], [0, 0, .5], [.22, .1, .1]), P(G.sph, 0xb985ff, [.5, .72, 0], [0, 0, -.5], [.22, .1, .1]), ...moved(eyes(.13, .2, 0, .6, .36, .2)), P(flatShape([[-.16, .04], [0, -.02], [.16, .04], [.08, -.1], [-.08, -.1]], .03, .01), B, [0, .32, .41], [0, 0, 0], [1, 1, 1], true),
  P(strand([[-.1, .9, 0], [-.16, 1.15, 0], [-.28, 1.25, 0]], .03, .02, 4, 5), 0x9a4dff), P(strand([[.1, .9, 0], [.16, 1.15, 0], [.28, 1.25, 0]], .03, .02, 4, 5), 0x9a4dff), P(G.sphL, 0xff5fd2, [-.3, 1.27, 0], [0, 0, 0], .08), P(G.sphL, 0xff5fd2, [.3, 1.27, 0], [0, 0, 0], .08)];
const saucer = (c1, c2) => [P(lathe([[0, -.42], [.5, -.4], [1.3, -.05], [1.55, .08], [1.3, .2], [.7, .32], [0, .34]], 22), c1), P(lathe([[.7, .3], [.62, .44], [0, .44]], 18), c2), ...Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 6.283; return P(G.sphL, i % 2 ? 0xfff27a : 0x7af6ff, [Math.cos(a) * 1.42, .1, Math.sin(a) * 1.42], [0, 0, 0], .11); }), P(G.cone, c2, [0, -.52, 0], [3.14, 0, 0], [.4, .3, .4])];
DEF.ufo = () => ({ h: 1.6, r: 1.6, bones: [['body', null, [0, 0, 0], saucer(0x6b3fd1, 0x3b2288)], ['alien', 'body', [0, .28, 0], alien]] });
DEF.ufo2 = () => ({ h: 1.6, r: 1.7, bones: [['body', null, [0, 0, 0], [...saucer(0xff4f9a, 0x7a1f6b), P(G.cylL, 0x3b2288, [-1.1, -.1, .9], [1.57, 0, 0], [.12, .9, .12]), P(G.cylL, 0x3b2288, [1.1, -.1, .9], [1.57, 0, 0], [.12, .9, .12])]], ['alien', 'body', [0, .28, 0], alien]] });
DEF.mother = () => ({ h: 6, r: 6, bones: [['body', null, [0, 0, 0], moved([...saucer(0x4b2a9e, 0x2a1560), P(G.ring, GOLD, [0, .1, 0], [1.57, 0, 0], [1.6, 1.6, .5])], [0, 0, 0], [0, 0, 0], 4)], ['alien', 'body', [0, 1.4, 0], moved(alien, [0, 0, 0], [0, 0, 0], 3.2)], ...[0, 1, 2, 3].map(i => ['gun' + i, 'body', [Math.cos(i * 1.57 + .78) * 4.6, -.6, Math.sin(i * 1.57 + .78) * 4.6], [P(G.sph, 0xff5fd2, [0, 0, 0], [0, 0, 0], .8), P(G.cyl, 0x2a1560, [0, 0, .8], [1.57, 0, 0], [.3, 1, .3])]])] });
// Rocket engines: a riveted nacelle with fuel lines, and a bell nozzle that swivels at its throat.
const STEEL = 0xaab2bd, DARK = 0x4a4d57, COPPER = 0xc97a45, band = (r, z, c, w = .05) => P(new THREE.TorusGeometry(r, w, 6, 22), c, [0, 0, z]);
const nacelle = s => [P(lathe([[0, -1.5], [.3, -1.5], [.4, -1.36], [.43, -.9], [.43, -.25], [.36, .1], [.2, .4], [0, .52]], 20), STEEL, [0, 0, 0], [1.571, 0, 0]), band(.435, -.3, DARK, .035), band(.44, -.82, DARK, .035), band(.415, -1.3, 0xff7a3c, .05),
  ...Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 6.283 + .39; return P(G.box, DARK, [Math.cos(a) * .43, Math.sin(a) * .43, -1.06], [0, 0, a], [.03, .13, .3], true); }),
  ...[.5, 1.3, 2.1].map(a => P(strand([[Math.cos(a) * .42, Math.sin(a) * .42, -.2], [Math.cos(a) * .52, Math.sin(a) * .52, -.6], [Math.cos(a) * .5, Math.sin(a) * .5, -1.2], [Math.cos(a) * .3, Math.sin(a) * .3, -1.58]], .042, .042, 9, 6), COPPER)), P(G.box, DARK, [-s * .34, .06, -.6], [0, 0, 0], [.4, .16, 1])];
const bell = () => { const L = (pts, c, flat) => P(lathe(pts, 26), c, [0, 0, 0], [1.571, 0, 0], [1, 1, 1], flat); // open at the back; y is forward
  return [P(G.sph, DARK, [0, 0, 0], [0, 0, 0], .21), L([[.43, -.78], [.4, -.6], [.33, -.36], [.23, -.14], [.17, 0]], 0x8b8f99), L([[.47, -.8], [.48, -.74], [.43, -.7]], STEEL), L([[0, -.12], [.15, -.14], [.26, -.34], [.35, -.58], [.41, -.79], [.47, -.8]], 0x2b2529, true),
    band(.255, -.2, STEEL, .025), band(.335, -.38, COPPER, .03), band(.395, -.56, STEEL, .025), ...Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.283; return P(strand([[Math.cos(a) * .2, Math.sin(a) * .2, -.1], [Math.cos(a) * .345, Math.sin(a) * .345, -.38], [Math.cos(a) * .435, Math.sin(a) * .435, -.74]], .012, .012, 4, 4), DARK, [0, 0, 0], [0, 0, 0], [1, 1, 1], true); })]; };
DEF.ship = () => { const T = 0x18b6b0, O = 0xff7a3c, C = 0xfff3da;
  const fin = flatShape([[0, .5], [0, -.7], [.95, -1.15], [1.05, -.75], [.5, .1]], .1, .03);
  return { h: 2, r: 1.8, bones: [['body', null, [0, 0, 0], [
    P(lathe([[0, -1.7], [.55, -1.62], [.95, -1], [1.12, 0], [.95, .95], [.55, 1.7], [.2, 2.12], [0, 2.2]], 20), T, [0, 0, 0], [1.57, 0, 0], [1, 1, .78]), P(lathe([[.99, .8], [.6, 1.6], [.215, 2.16], [0, 2.25]], 20), O, [0, 0, .02], [1.57, 0, 0], [1, 1, .8]),
    P(lathe([[1.14, -.2], [1.17, 0], [1.14, .2]], 20), C, [0, 0, 0], [1.57, 0, 0], [1.01, 1, .8]),
    P(fin, O, [.75, -.1, -.4], [1.57, 0, 0]), P(fin, O, [-.75, -.1, -.4], [1.57, 0, 0], [-1, 1, 1]), P(fin, O, [0, .55, -.6], [1.57, 0, 1.57], [.9, .9, 1]),
    ...[-1, 1].flatMap(s => [...moved(nacelle(s), [s * .78, -.14, 0]), P(G.cyl, C, [s * 1.62, -.12, -.3], [1.57, 0, 0], [.1, 1.5, .1]), P(G.sph, W, [s * .62, .22, 1.35], [0, s * .5, 0], [.16, .26, .16]), P(G.sph, B, [s * .66, .23, 1.49], [0, s * .5, 0], [.06, .15, .06], true)]),
    P(G.ring, 0x3a3340, [0, .62, .1], [1.57, 0, 0], [.74, .86, .6])]], ['engL', 'body', [-.78, -.14, -1.56], bell()], ['engR', 'body', [.78, -.14, -1.56], bell()]] }; };

const cache = {};
export function makeChar(type) {
  const d = cache[type] ||= (() => { const q = DEF[type](); return { ...q, bones: q.bones.map(([n, p, o, parts]) => [n, p, o, merge(parts)]) }; })();
  const root = new THREE.Group(), b = {}, meshes = [];
  for (const [n, p, o, geo] of d.bones) {
    const m = new THREE.Mesh(geo, MAT.toon), k = new THREE.Mesh(geo, MAT.ink); m.castShadow = true; m.receiveShadow = false;
    m.add(k); m.position.set(...o); m.userData.p0 = m.position.clone(); (p ? b[p] : root).add(m); b[n] = m; meshes.push(m);
  }
  return { type, root, b, meshes, h: d.h, r: d.r, t: Math.random() * 9, flashT: 0, flash(hurt) { this.flashT = .1; for (const m of meshes) m.material = hurt ? MAT.hurt : MAT.flash; },
    tick(dt) { this.t += dt; if (this.flashT > 0 && (this.flashT -= dt) <= 0) for (const m of meshes) m.material = MAT.toon; } };
}
const L = THREE.MathUtils.lerp, sin = Math.sin, cos = Math.cos;
// st: { move 0..1, air bool, atk 0..1 (1 = just started), wind 0..1, shield bool, kick 0..1, cloud bool, sleep bool }
export function pose(c, dt, st = {}) {
  c.tick(dt); const { b, type } = c, t = c.t, mv = st.move || 0, atk = st.atk || 0, air = st.air, run = t * (st.rate || 13), q = Math.min(1, dt * 14);
  const at = (n, p) => { const m = b[n]; if (m) for (const k in p) { const ax = k[1]; if (k[0] === 'r') m.rotation[ax] = L(m.rotation[ax], p[k], q); else if (k[0] === 'p') m.position[ax] = L(m.position[ax], m.userData.p0[ax] + p[k], q); else m.scale[ax] = L(m.scale[ax], p[k], q); } };
  if (b.eyes) { const bl = st.sleep ? .12 : (t % 3.4 < .12 ? .12 : 1); b.eyes.scale.y = bl; }
  const bob = mv * Math.abs(sin(run)) * .1 + (1 - mv) * sin(t * 2.6) * .02;
  const feet = () => { const s = air ? .5 : sin(run) * mv; at('footL', { pz: s * .32, py: Math.max(0, air ? .1 : cos(run) * mv) * .24, rx: 0 }); at('footR', { pz: st.kick ? .8 : -s * .32, py: st.kick ? .45 : Math.max(0, air ? .06 : -cos(run) * mv) * .24, rx: st.kick ? -1 : 0 }); };
  if (type === 'lampy') { const hop = Math.abs(sin(run * .7)); b.body.position.y = mv * hop * .34; const sq = 1 - (1 - hop) * mv * .16 + (1 - mv) * sin(t * 2.6) * .02; b.body.scale.set(2 - sq, sq, 2 - sq);
    at('body', { rx: st.kick ? -.5 : mv * .14 + (air ? -.15 : 0), rz: 0 }); at('hat', { rz: sin(t * 2.2) * .04 - mv * sin(run * .7) * .06, rx: -mv * .12 - atk * .4 }); at('armL', { rz: air ? -1.2 : atk ? -1.6 : sin(run * .7) * mv * .5 }); at('armR', { rz: air ? 1.2 : atk ? 1.6 : -sin(run * .7) * mv * .5 });
    const on = st.cloud !== false; b.puffs.scale.setScalar(L(b.puffs.scale.x, on ? 1 : .001, q * .6)); b.puffs.rotation.y = t * .7; b.puffs.position.y = .12 + sin(t * 2) * .04; b.cloud.position.y = sin(t * 2.3) * .08 + b.body.position.y; b.cloud.scale.setScalar(L(b.cloud.scale.x, on ? 1 : .001, q)); }
  if (type === 'angel') { at('body', { py: bob, rx: mv * .1, rz: sin(run) * mv * .07 }); feet(); const fl = air ? sin(t * 28) * .7 : sin(t * 3) * .07 + mv * sin(run) * .12;
    if (st.shield) { at('wingL', { ry: 2.8, rz: 0, pz: .9, px: -.32, sx: 1.05, sy: 1.2 }); at('wingR', { ry: -2.8, rz: 0, pz: 1, px: .32, sx: 1.05, sy: 1.2 }); } else { at('wingL', { ry: .35, rz: -fl - (air ? .4 : 0), pz: 0, px: 0, sx: 1, sy: 1 }); at('wingR', { ry: -.35, rz: fl + (air ? .4 : 0), pz: 0, px: 0, sx: 1, sy: 1 }); }
    at('halo', { rz: -.22 + sin(t * 1.7) * .06, py: sin(t * 2.4) * .06 }); at('tuftL', { rz: sin(t * 2) * .04 + atk * .3, rx: -mv * .2 }); at('tuftR', { rz: sin(t * 2 + 1) * .04 - atk * .3, rx: -mv * .2 }); }
  if (type === 'flyer') { at('body', { py: bob, rx: st.wind ? .3 : mv * .16, rz: sin(run) * mv * .05 }); feet(); const wag = sin(t * 3) * .12, gl = st.glide ? sin(t * 34) * .5 : 0;
    at('tailL', { ry: atk ? 1.5 : .1, rz: wag + (atk ? .1 : 0) - gl, rx: 0, sx: atk ? 1.75 : 1, sy: atk ? .8 : 1 }); at('tailR', { ry: atk ? -1.5 : -.1, rz: -wag - (atk ? .1 : 0) + gl, rx: 0, sx: atk ? 1.75 : 1, sy: atk ? .8 : 1 });
    at('earL', { rx: -mv * .35, rz: sin(t * 1.3) * .05 }); at('earR', { rx: -mv * .35, rz: sin(t * 1.3 + 1) * .05 }); at('armL', { rx: st.wind ? -1.4 : -sin(run) * mv * .7, rz: air ? -.8 : 0 }); at('armR', { rx: st.wind ? -1.4 : sin(run) * mv * .7, rz: air ? .8 : 0 }); }
  if (type === 'key') { at('body', { py: bob + (st.fly || 0), rx: atk * .25, rz: sin(run) * mv * .06 }); feet(); at('hairL', { rz: sin(t * 2.4) * .06 + (st.fly ? -.2 : 0), rx: -mv * .15 }); at('hairR', { rz: -sin(t * 2.4 + .6) * .06 + (st.fly ? .2 : 0), rx: -mv * .15 }); at('head', { rz: sin(t * 1.6) * .04 }); at('armR', { rx: atk ? -2.4 : sin(run) * mv * .5, rz: 0 }); at('armL', { rx: st.cast ? -2.6 : -sin(run) * mv * .5 }); }
  if (type.startsWith('rat')) { feet(); at('head', { rz: sin(t * 2.3) * .05, rx: mv * .1 }); at('tail', { ry: sin(t * 4) * .5 }); at('body', { py: bob, rx: st.fk ? -.7 : mv * .2, ry: 0 });
    if (type === 'ratA') { at('armL', { rx: st.tel ? -2.6 : atk ? -.5 : -.7, rz: atk ? -1.3 : -.25 }); at('armR', { rx: st.tel ? -2.6 : atk ? -.5 : -.7, rz: atk ? 1.3 : .25 }); }
    else if (type === 'ratB') { b.armR.rotation.x = st.tel ? -2.4 + sin(t * 30) * .4 : atk ? t * 26 % 6.283 : -.9 + sin(t * 5) * .2; at('armL', { rx: -.8 }); }
    else { at('armL', { rx: st.fk ? .6 : -1.3 + sin(t * 5) * .12, rz: -.2 }); at('armR', { rx: atk ? -1.9 : -.9 + sin(t * 5 + 1) * .12, rz: .3 }); if (st.fk) { at('footR', { pz: .75, py: .5, rx: -1.2 }); } } }
  if (type === 'gorilla') { feet(); at('body', { py: bob * 1.5, rx: atk ? .45 : mv * .15, rz: sin(run) * mv * .08 }); const beat = !mv && !atk && !st.tel ? 0 : 0; at('armL', { rx: st.tel ? -2.9 : atk ? -.7 : sin(run) * mv * .7 + beat, rz: st.tel ? .3 : 0 }); at('armR', { rx: st.tel ? -2.9 : atk ? -.7 : -sin(run) * mv * .7 + beat, rz: st.tel ? -.3 : 0 }); at('head', { rx: st.tel ? -.4 : 0 }); }
  if (type === 'cheetah') { const g = air ? 1 : sin(run) * mv; at('body', { py: st.tel ? -.2 : mv * Math.abs(cos(run)) * .14, rx: air ? -.15 : 0 }); at('legFL', { rx: -g * .95 }); at('legFR', { rx: -g * .85 + .1 * mv }); at('legBL', { rx: g * .95 }); at('legBR', { rx: g * .85 }); at('tail', { ry: sin(t * 3) * .3, rx: mv * -.5 }); at('head', { rx: st.tel ? .2 : 0 }); }
  if (type === 'ufo' || type === 'ufo2' || type === 'mother') { b.body.rotation.z = sin(t * 2) * .1; b.alien.rotation.y = sin(t * 1.5) * .3; b.alien.position.y = b.alien.userData.p0.y + sin(t * 5) * .04; }
}
