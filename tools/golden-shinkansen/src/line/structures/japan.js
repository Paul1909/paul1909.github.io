// The buildings and wayside things of the Japanese countryside: roofs that sweep up at the corners, plaster and dark
// timber houses, a thatched farmhouse, a storehouse, the five-storey pagoda, torii, stone lanterns and the station.
// Local frame of a house: front toward +Z, ground at y = 0.
import { KIND } from './materials.js';
import { builtWriter, paint, wallFrame, panel, relief, walls, gableRoof, leanTo, setHorizon } from './buildkit.js';

const DEG = Math.PI / 180;
export const KAWARA = 0x4b535f, WOOD = 0x4a3526, PLASTER = 0xe9e4d6, VERMILION = 0xc93a1c;

const faces = (cx, cz, sx, sz) => ({
  front: wallFrame(cx, 0, cz + sz / 2, 0), back: wallFrame(cx, 0, cz - sz / 2, Math.PI),
  right: wallFrame(cx + sx / 2, 0, cz, Math.PI / 2), left: wallFrame(cx - sx / 2, 0, cz, -Math.PI / 2),
});

/**
 * A hipped roof whose slopes steepen toward the ridge and whose corners lift. (hx, hz) are the half sizes at the eaves,
 * (tx, tz) at the top. gable: from that fraction up, the ends turn into gables (irimoya). Ridge along x.
 */
export function sweepRoof(w, { cx = 0, cz = 0, hx, hz, tx, tz = 0.12, y0, rise, lift = 0.45, gable = 0, kind = KIND.SLATE, colour = KAWARA, mode = 0, rows = 4, cols = 6, thick = 0.2, ridge = true, wall = PLASTER, trim = 0x3b3f47, under = 0x5b4634 }) {
  const HX = (t) => (gable ? (t < gable ? hx + (tx - hx) * (t / gable) : tx) : hx + (tx - hx) * t);
  const HZ = (t) => hz + (tz - hz) * t;
  const Y = (t, s) => y0 + rise * (t * 0.7 + t * t * 0.3) + lift * Math.pow(Math.abs(s), 3.2) * (1 - t) * (1 - t);
  const at = (side, s, t) => (side < 2 ? [cx + s * HX(t), Y(t, s), cz + (side ? -1 : 1) * HZ(t)] : [cx + (side === 3 ? -1 : 1) * HX(t), Y(t, s), cz + s * HZ(t)]);
  const T = []; for (let i = 0; i <= rows; i++) T.push(i / rows);
  if (gable) { let k = 1; while (k < rows - 1 && T[k] < gable - 0.01) k++; T[k] = gable; }
  const up = (a, b, c) => {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const l = (Math.hypot(...n) || 1) * (n[1] < 0 ? -1 : 1);
    return n.map((q) => q / l);
  };
  const slope = Math.hypot(rise, hz - tz);
  for (let side = 0; side < 4; side++) {
    paint(w, kind, colour, { mode });
    const out = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0]][side], n = side < 2 ? cols : Math.max(2, Math.round((cols * hz) / hx));
    for (let i = 0; i < rows; i++) {
      if (gable && side > 1 && T[i] >= gable - 1e-3) break;
      for (let j = 0; j < n; j++) {
        const s0 = (j / n) * 2 - 1, s1 = ((j + 1) / n) * 2 - 1, q = [at(side, s0, T[i]), at(side, s1, T[i]), at(side, s1, T[i + 1]), at(side, s0, T[i + 1])];
        const k = side < 2 ? 0 : 2, uv = q.map((p, m) => [p[k], (m < 2 ? T[i] : T[i + 1]) * slope]);
        w.quad(q[0], q[1], q[2], q[3], up(q[0], q[1], Math.abs(q[2][0] - q[1][0]) + Math.abs(q[2][2] - q[1][2]) > 0.02 ? q[2] : q[3]), uv);
      }
    }
    // the edge of the eaves and the boards beneath
    for (let j = 0; j < n; j++) {
      const s0 = (j / n) * 2 - 1, s1 = ((j + 1) / n) * 2 - 1, a = at(side, s0, 0), b = at(side, s1, 0), a1 = [a[0], a[1] - thick, a[2]], b1 = [b[0], b[1] - thick, b[2]];
      paint(w, KIND.PAINT, trim); w.quad(a1, b1, b, a, out);
      const inn = (p) => [cx + (p[0] - cx) * 0.62, y0 + rise * 0.1, cz + (p[2] - cz) * 0.62];
      paint(w, KIND.TIMBER, under); w.quad(a1, b1, inn(b), inn(a), [out[0] * -0.2, -0.98, out[2] * -0.2]);
    }
  }
  if (gable) {
    paint(w, KIND.PLASTER, wall);
    for (const e of [-1, 1]) {
      const x = cx + e * (tx - 0.35), y = Y(gable, 0) + 0.05, h = HZ(gable) * 0.86;
      w.poly([[x, y, cz - h], [x, y, cz + h], [x, Y(1, 0) - 0.2, cz]], [e, 0, 0]);
      paint(w, KIND.TIMBER, 0x33261b);
      for (const s of [-1, 1]) w.beam([cx + e * tx, y + 0.02, cz + s * HZ(gable)], [cx + e * tx, Y(1, 0) + 0.04, cz], 0.12, 0.26);
      paint(w, KIND.PLASTER, wall);
    }
  }
  if (ridge) {
    paint(w, KIND.LEAD, trim);
    w.box(cx - tx - 0.12, Y(1, 0) - 0.06, cz - 0.17, cx + tx + 0.12, Y(1, 0) + 0.34, cz + 0.17);
    for (const e of [-1, 1]) w.frustum(cx + e * (tx + 0.06), Y(1, 0) + 0.26, cz, 0.26, 0.42, 0.14, 0.1, 0.42);
    for (const ex of [-1, 1]) for (const ez of [-1, 1]) {
      const P = (t) => [cx + ex * HX(t), Y(t, 1) + 0.07, cz + ez * HZ(t)], end = gable || 1;
      for (let k = 0; k < 3; k++) w.beam(P((k / 3) * end), P(((k + 1) / 3) * end), 0.2, 0.17);
    }
  }
  return Y(1, 0);
}

/** Paper screens behind a timber lattice; lit from inside after dark. */
export function shoji(w, F, u, v, width, height, { id = 1, panes = Math.max(2, Math.round(width / 0.85)), rows = 3, wood = 0x3a291c, slats = false } = {}) {
  paint(w, KIND.GLASS, 0xcfc4a8, { id });
  panel(w, F, u - width / 2, v, u + width / 2, v + height, 0.03);
  paint(w, KIND.TIMBER, wood);
  const b = (a, c, d, e, n = 0.08) => relief(w, F, a, c, d, e, 0.02, n);
  b(u - width / 2 - 0.09, v - 0.09, u + width / 2 + 0.09, v, 0.14); b(u - width / 2 - 0.09, v + height, u + width / 2 + 0.09, v + height + 0.11, 0.14);
  for (let i = 0; i <= panes; i++) { const x = u - width / 2 + (width * i) / panes; b(x - 0.04, v, x + 0.04, v + height, 0.1); }
  if (slats) { const n = Math.round(width / 0.16); for (let i = 1; i < n; i++) { const x = u - width / 2 + (width * i) / n; b(x - 0.02, v, x + 0.02, v + height, 0.075); } } else for (let i = 1; i < rows; i++) { const y = v + (height * i) / rows; b(u - width / 2, y - 0.018, u + width / 2, y + 0.018, 0.065); }
}

/** Posts and rails of a timber frame on the plaster. */
function frame(w, F, width, y0, y1, posts, hex = WOOD) {
  paint(w, KIND.TIMBER, hex);
  for (let i = 0; i <= posts; i++) { const u = -width / 2 + (width * i) / posts; relief(w, F, Math.max(-width / 2, u - 0.09), y0, Math.min(width / 2, u + 0.09), y1, 0, 0.05); }
  for (const y of [y0, y1 - 0.18]) relief(w, F, -width / 2, y, width / 2, y + 0.18, 0, 0.06);
}
const base = (w, sx, sz, cx = 0, cz = 0) => { paint(w, KIND.STONE, 0x8a867e); w.box(cx - sx / 2 - 0.15, -1.15, cz - sz / 2 - 0.15, cx + sx / 2 + 0.15, 0.28, cz + sz / 2 + 0.15, { bottom: true }); };

/** Two storeys of white plaster and dark boards under grey tiles, with a skirt roof between. */
function townHouse(w) {
  const sx = 8.2, sz = 6; base(w, sx, sz);
  paint(w, KIND.TIMBER, 0x4d382a); walls(w, 0, 0, sx, sz, 0, 1.25);
  paint(w, KIND.PLASTER, PLASTER, { mode: 1 }); walls(w, 0, 0, sx, sz, 1.25, 3.1); walls(w, 0, -0.35, 7, 4.9, 3.1, 5.7);
  const F = faces(0, 0, sx, sz), U = faces(0, -0.35, 7, 4.9);
  for (const k of ['front', 'back']) frame(w, F[k], sx, 0.2, 3.1, 5); for (const k of ['left', 'right']) frame(w, F[k], sz, 0.2, 3.1, 3);
  shoji(w, F.front, -1.7, 0.35, 3.3, 2.0, { id: 1 }); shoji(w, F.front, 2.2, 0.15, 1.8, 2.2, { id: 2, slats: true });
  shoji(w, F.back, 1.2, 0.9, 2.4, 1.3, { id: 3 }); shoji(w, F.right, 0.6, 0.9, 1.8, 1.3, { id: 4 });
  shoji(w, U.front, -1.5, 3.95, 2.6, 1.15, { id: 5, rows: 2 }); shoji(w, U.front, 1.8, 3.95, 1.8, 1.15, { id: 6, rows: 2 }); shoji(w, U.back, 0, 3.95, 2.8, 1.1, { id: 7, rows: 2 }); shoji(w, U.left, 0, 3.95, 1.5, 1.1, { id: 8, rows: 2 });
  sweepRoof(w, { hx: sx / 2 + 0.8, hz: sz / 2 + 0.8, tx: 3.5, tz: 2.45, cz: 0, y0: 2.95, rise: 0.75, lift: 0.16, rows: 1, cols: 4, mode: 3, ridge: false });
  sweepRoof(w, { cz: -0.35, hx: 4.45, hz: 3.4, tx: 2.6, y0: 5.55, rise: 1.95, lift: 0.28, gable: 0.42, rows: 3, cols: 4, mode: 3 });
}

/** A long low farmhouse, ochre walls, a veranda all along the front. */
function farmHouse(w) {
  const sx = 10, sz = 6.2; base(w, sx, sz);
  paint(w, KIND.PLASTER, 0xcdb48a, { mode: 1 }); walls(w, 0, 0, sx, sz, 0, 3);
  const F = faces(0, 0, sx, sz);
  for (const k of ['front', 'back']) frame(w, F[k], sx, 0.2, 3, 6); for (const k of ['left', 'right']) frame(w, F[k], sz, 0.2, 3, 3);
  for (const [u, i] of [[-3.3, 1], [0, 2], [3.3, 3]]) shoji(w, F.front, u, 0.5, 2.8, 1.95, { id: i });
  shoji(w, F.back, -2, 1.1, 2, 1.1, { id: 4 }); shoji(w, F.right, 0, 1, 1.8, 1.2, { id: 5 });
  paint(w, KIND.TIMBER, 0x7a5c40); w.box(-sx / 2, 0.3, sz / 2, sx / 2, 0.44, sz / 2 + 1.05, { bottom: false });
  for (let i = 0; i <= 5; i++) w.box(-sx / 2 + i * 2 - 0.06, -0.7, sz / 2 + 0.9, -sx / 2 + i * 2 + 0.06, 2.75, sz / 2 + 1.02);
  sweepRoof(w, { hx: sx / 2 + 1.1, hz: sz / 2 + 1.25, tx: 3.6, y0: 2.75, rise: 2.7, lift: 0.4, gable: 0.5, rows: 4, cols: 5, mode: 3 });
}

/** A kura: a fireproof storehouse, thick white walls over a dark tiled foot. */
function storehouse(w) {
  const sx = 6, sz = 4.8, e = 5; base(w, sx, sz);
  paint(w, KIND.PLASTER, 0xf1eee6); walls(w, 0, 0, sx, sz, 1.7, e);
  paint(w, KIND.SLATE, 0x343940); walls(w, 0, 0, sx + 0.12, sz + 0.12, 0, 1.7);
  const F = faces(0, 0, sx, sz);
  paint(w, KIND.PLASTER, 0xf1eee6); relief(w, F.front, -1, 0.1, 1, 2.75, 0, 0.22);
  paint(w, KIND.TIMBER, 0x2b2019); relief(w, F.front, -0.72, 0.1, 0.72, 2.45, 0.2, 0.25);
  for (const [f, i] of [[F.front, 1], [F.back, 2], [F.right, 3], [F.left, 4]]) { paint(w, KIND.PLASTER, 0xf1eee6); relief(w, f, -0.6, 3.35, 0.6, 4.45, 0, 0.16); shoji(w, wallFrame(f(0, 0, 0.16)[0], 0, f(0, 0, 0.16)[2], f.yaw), 0, 3.5, 0.75, 0.75, { id: i, panes: 3, rows: 1 }); }
  gableRoof(w, { cx: 0, cz: 0, sx, sz, eaves: e, pitch: 30 * DEG, over: 0.65, verge: 0.5, colour: KAWARA, mode: 3, gable: { kind: KIND.PLASTER, colour: 0xf1eee6 }, barge: 0xeeeae0, ridge: 0x3b3f47, gutter: false });
  leanTo(w, [-1.5, 3.1, sz / 2], [1.5, 3.1, sz / 2], [1.5, 2.8, sz / 2 + 1], [-1.5, 2.8, sz / 2 + 1], { colour: KAWARA });
}

/** A machiya: narrow, deep, latticed, with an indigo curtain at the door. */
function machiya(w) {
  const sx = 6.4, sz = 8.6; base(w, sx, sz);
  paint(w, KIND.TIMBER, 0x3f2d21); walls(w, 0, 0, sx, sz, 0, 3); paint(w, KIND.PLASTER, 0xd9c7a0, { mode: 1 }); walls(w, 0, -0.6, sx, sz - 1.2, 3, 5.2);
  const F = faces(0, 0, sx, sz), U = faces(0, -0.6, sx, sz - 1.2);
  shoji(w, F.front, -1.1, 0.5, 3.4, 1.9, { id: 1, slats: true }); shoji(w, F.front, 2.1, 0.1, 1.4, 2.3, { id: 2, rows: 2 });
  paint(w, KIND.PAINT, 0x24365e); for (let i = 0; i < 3; i++) panel(w, F.front, 1.42 + i * 0.47, 1.65, 1.84 + i * 0.47, 2.45, 0.24);
  frame(w, U.front, sx, 3.1, 5.2, 4); shoji(w, U.front, 0, 3.9, 4.4, 0.85, { id: 3, slats: true });
  for (const f of [F.left, F.right]) shoji(w, f, 1.2, 1, 1.8, 1.2, { id: 4 }); shoji(w, F.back, 0, 0.9, 2.6, 1.4, { id: 5 });
  leanTo(w, [-sx / 2 - 0.25, 3.35, sz / 2 - 1.25], [sx / 2 + 0.25, 3.35, sz / 2 - 1.25], [sx / 2 + 0.25, 2.7, sz / 2 + 0.95], [-sx / 2 - 0.25, 2.7, sz / 2 + 0.95], { colour: KAWARA });
  gableRoof(w, { cx: 0, cz: -0.6, sx, sz: sz - 1.2, eaves: 5.2, pitch: 25 * DEG, over: 0.85, verge: 0.35, colour: KAWARA, mode: 3, gable: { kind: KIND.PLASTER, colour: 0xd9c7a0, mode: 1 }, barge: 0x33271c, ridge: 0x3b3f47, gutter: false });
}

/** Praying hands: the great steep thatch of a gassho farmhouse. */
function gassho(w) {
  const sx = 11, sz = 7.6, e = 2.5; base(w, sx, sz);
  paint(w, KIND.TIMBER, 0x57412f); walls(w, 0, 0, sx, sz, 0, e);
  const F = faces(0, 0, sx, sz);
  for (const u of [-3.6, 0, 3.6]) shoji(w, F.front, u, 0.45, 2.9, 1.7, { id: 2 + u }); shoji(w, F.back, 1.5, 0.8, 2.6, 1.2, { id: 9 });
  for (const f of [F.left, F.right]) shoji(w, f, 0, 0.5, 3.2, 1.6, { id: 10 });
  gableRoof(w, { cx: 0, cz: 0, sx, sz, eaves: e, pitch: 57 * DEG, over: 0.75, verge: 0.55, kind: KIND.STRAW, colour: 0x7f6b4c, mode: 0, gable: { kind: KIND.TIMBER, colour: 0x5a4432 }, barge: 0x5c4c36, ridge: 0x5a4a34, gutter: false });
  for (const [f, i] of [[F.left, 20], [F.right, 24]]) { shoji(w, f, 0, 3.0, 3.6, 0.95, { id: i, rows: 2 }); shoji(w, f, 0, 4.9, 1.7, 0.85, { id: i + 1, rows: 2 }); }
}

/** A boarded barn with a rack of rice sheaves drying under its eaves. */
function barn(w) {
  const sx = 9, sz = 5.4, e = 3.3; base(w, sx, sz);
  paint(w, KIND.TIMBER, 0x5a4535); walls(w, 0, 0, sx, sz, 0, e);
  const F = faces(0, 0, sx, sz); paint(w, KIND.TIMBER, 0x2c2018); panel(w, F.front, -2.2, 0.1, 1.2, 2.6, 0.05);
  shoji(w, F.front, 3, 1.4, 1.3, 0.9, { id: 1 });
  paint(w, KIND.TIMBER, 0x6b523a); w.beam([-4.2, 1.9, 3.5], [4.2, 1.9, 3.5], 0.1); for (const x of [-4.1, 0, 4.1]) w.beam([x, -0.6, 3.5], [x, 2.05, 3.5], 0.1);
  paint(w, KIND.STRAW, 0xc9a655); for (let i = 0; i < 17; i++) w.frustum(-4 + i * 0.5, 0.85, 3.5, 0.44, 0.62, 0.3, 0.16, 1.14, { bottom: true });
  gableRoof(w, { cx: 0, cz: 0, sx, sz, eaves: e, pitch: 28 * DEG, over: 0.8, verge: 0.5, colour: 0x59606b, mode: 3, gable: { kind: KIND.PLASTER, colour: 0xd8cfba }, barge: 0x3b2d20, ridge: 0x3b3f47, gutter: false });
}

export const HOUSE_COUNT = 6;
export function createHousePrefabs() {
  return [townHouse, farmHouse, storehouse, machiya, gassho, barn].map((make) => { const w = builtWriter(); make(w); return w.geometry(); });
}

/** The five-storey pagoda, some thirty metres to the tip of its spire. */
export function* writePagoda(w) {
  paint(w, KIND.STONE, 0x9a958b); w.frustum(0, -1.2, 0, 11.6, 11.6, 10.6, 10.6, 2.1);
  let y = 0.9;
  for (let k = 0; k < 5; k++) {
    const h = 3.15 - k * 0.12, s = 6.2 - k * 0.62, F = faces(0, 0, s, s);
    paint(w, KIND.PLASTER, 0xeee8da); walls(w, 0, 0, s, s, y, y + h);
    let id = k * 5 + 1;
    for (const f of Object.values(F)) {
      paint(w, KIND.PAINT, VERMILION);
      for (const u of [-0.5, -0.17, 0.17, 0.5]) relief(w, f, u * s - 0.12, y, u * s + 0.12, y + h, 0, 0.1);
      relief(w, f, -s / 2, y + h - 0.45, s / 2, y + h - 0.2, 0, 0.12); relief(w, f, -s / 2, y, s / 2, y + 0.2, 0, 0.12);
      shoji(w, f, 0, y + 0.35, s * 0.26, h - 1.05, { id: id++, wood: 0x2f4a3a, panes: 2 });
      paint(w, KIND.PAINT, 0x2f5a46); for (const u of [-0.335, 0.335]) for (let i = -2; i <= 2; i++) relief(w, f, u * s + i * 0.17 - 0.035, y + 0.6, u * s + i * 0.17 + 0.035, y + h - 0.7, 0, 0.05);
      if (k) { paint(w, KIND.PAINT, VERMILION); const r = s / 2 + 0.55; for (const v of [0.42, 0.78]) relief(w, f, -r, y + v, r, y + v + 0.07, 0.5, 0.57); for (let i = 0; i <= 6; i++) { const u = -r + (2 * r * i) / 6; relief(w, f, u - 0.035, y, u + 0.035, y + 0.85, 0.5, 0.57); } }
      paint(w, KIND.TIMBER, 0x8a3a24); for (let i = 0; i <= 7; i++) { const u = -s / 2 + (s * i) / 7; relief(w, f, u - 0.1, y + h - 0.2, u + 0.1, y + h + 0.12, 0, 0.8); }
    }
    const top = k === 4, over = 2.0 - k * 0.08;
    sweepRoof(w, { hx: s / 2 + over, hz: s / 2 + over, tx: top ? 0.35 : s / 2 - 0.32, tz: top ? 0.35 : s / 2 - 0.32, y0: y + h - 0.02, rise: top ? 2.1 : 1.05, lift: 0.62, rows: top ? 4 : 2, cols: 6, colour: 0x454d59, ridge: false, under: 0x9c4428, trim: 0x52332a });
    paint(w, KIND.LEAD, 0x3b3f47); const ty = y + h + (top ? 2.05 : 1.0), tr = top ? 0.35 : s / 2 - 0.32, r0 = s / 2 + over;
    for (const a of [-1, 1]) for (const b of [-1, 1]) w.beam([a * r0, y + h + 0.68, b * r0], [a * (r0 + tr) / 2, y + h + (ty - y - h) * 0.47 + 0.16, b * (r0 + tr) / 2], 0.2), w.beam([a * (r0 + tr) / 2, y + h + (ty - y - h) * 0.47 + 0.16, b * (r0 + tr) / 2], [a * tr, ty + 0.08, b * tr], 0.2);
    y += h + (top ? 2.0 : 0.95);
    yield;
  }
  paint(w, KIND.RUST, 0x8a7a48);
  w.cube(0, y + 0.25, 0, 0.9, 0.6, 0.9); w.cylinder(0, y + 0.5, 0, 0.42, 0.3, 0.35, 8); w.beam([0, y, 0], [0, y + 8.6, 0], 0.14);
  for (let i = 0; i < 9; i++) w.cylinder(0, y + 1.3 + i * 0.58, 0, 0.56 - i * 0.025, 0.56 - i * 0.025, 0.09, 10, { capBottom: true });
  w.cylinder(0, y + 6.9, 0, 0.1, 0.34, 0.5, 6); w.cylinder(0, y + 8.3, 0, 0.16, 0.02, 0.5, 6);
}

/** A vermilion torii of height H; one walks through it along its local z. */
export function writeTorii(w, H, foot = -1.5) {
  const s = H / 6, half = 2.05 * s;
  for (const e of [-1, 1]) {
    paint(w, KIND.PAINT, VERMILION);
    const x0 = e * (half + 0.22 * s), x1 = e * half;
    w.cylinder(x0, foot, 0, 0.31 * s, 0.3 * s, -foot + 0.1, 12, { cap: false });
    for (let k = 0; k < 4; k++) { const a = k / 4, b = (k + 1) / 4, x = x0 + (x1 - x0) * ((a + b) / 2); w.cylinder(x, 0.1 + a * (H * 0.84), 0, (0.3 - a * 0.06) * s, (0.3 - b * 0.06) * s, H * 0.21, 12, { cap: false }); }
    paint(w, KIND.PAINT, 0x1c1a1c); w.cylinder(x0, 0, 0, 0.38 * s, 0.36 * s, 0.62 * s, 12);
  }
  paint(w, KIND.PAINT, VERMILION);
  w.box(-2.75 * s, H * 0.665, -0.13 * s, 2.75 * s, H * 0.725, 0.13 * s);
  for (const e of [-1, 1]) w.cube(e * (half + 0.28 * s), H * 0.695, 0, 0.12 * s, 0.5 * s, 0.4 * s);
  w.box(-0.17 * s, H * 0.725, -0.12 * s, 0.17 * s, H * 0.85, 0.12 * s);
  const P = (u) => [u * 3.25 * s, H * 0.87 + Math.pow(Math.abs(u), 2.4) * 0.34 * s, 0], N = 8;
  for (let i = 0; i < N; i++) {
    const a = P((i / N) * 2 - 1), b = P(((i + 1) / N) * 2 - 1), up = (p, d) => [p[0], p[1] + d, 0];
    paint(w, KIND.PAINT, VERMILION); w.beam(a, b, 0.36 * s, 0.3 * s);
    paint(w, KIND.PAINT, 0x25262c); w.beam(up(a, 0.28 * s), up(b, 0.28 * s), 0.52 * s, 0.25 * s);
  }
  paint(w, KIND.PAINT, 0x25262c); w.cube(0, H * 0.79, 0.16 * s, 0.62 * s, 0.86 * s, 0.07 * s); paint(w, KIND.PAINT, 0xc9a24a); w.cube(0, H * 0.79, 0.2 * s, 0.44 * s, 0.66 * s, 0.03 * s);
}

/** A stone lantern with its flame lit. */
export function writeToro(w, x, y, z, k = 1) {
  const S = 0x9c988e;
  paint(w, KIND.STONE, S);
  w.cylinder(x, y - 0.4, z, 0.42 * k, 0.36 * k, 0.4 + 0.22 * k, 6, { smooth: false });
  w.cylinder(x, y + 0.2 * k, z, 0.17 * k, 0.14 * k, 0.95 * k, 8); w.cylinder(x, y + 1.13 * k, z, 0.17 * k, 0.38 * k, 0.17 * k, 6, { smooth: false });
  paint(w, KIND.LAMP, 0xd9c79c); w.cube(x, y + 1.48 * k, z, 0.34 * k, 0.34 * k, 0.34 * k);
  paint(w, KIND.STONE, S); for (const a of [-1, 1]) for (const b of [-1, 1]) w.cube(x + a * 0.17 * k, y + 1.48 * k, z + b * 0.17 * k, 0.09 * k, 0.37 * k, 0.09 * k);
  w.cylinder(x, y + 1.65 * k, z, 0.52 * k, 0.12 * k, 0.28 * k, 6, { smooth: false, capBottom: true }); w.cylinder(x, y + 1.92 * k, z, 0.12 * k, 0.03 * k, 0.22 * k, 6);
}

/** A little wayside shrine on stilts. Front toward +Z. */
export function writeShrine(w) {
  paint(w, KIND.STONE, 0x8f8b82); w.box(-2.3, -1.3, -2, 2.3, 0.35, 2.4, { bottom: true }); for (let i = 0; i < 3; i++) w.box(-0.9, -0.8, 2.4 + i * 0.35, 0.9, 0.23 - i * 0.14, 2.75 + i * 0.35, { bottom: true });
  paint(w, KIND.PLASTER, 0xefe9db); walls(w, 0, -0.3, 2.8, 2.4, 0.7, 2.7);
  const F = faces(0, -0.3, 2.8, 2.4); for (const f of Object.values(F)) frame(w, f, f === F.left || f === F.right ? 2.4 : 2.8, 0.7, 2.7, 2, VERMILION);
  shoji(w, F.front, 0, 0.95, 1.5, 1.35, { id: 1, slats: true });
  paint(w, KIND.PAINT, VERMILION); w.box(-1.8, 0.55, -1.85, 1.8, 0.7, 1.75); for (const a of [-1, 1]) w.box(a * 1.55 - 0.09, 0.3, 1.5, a * 1.55 + 0.09, 2.65, 1.68);
  paint(w, KIND.STRAW, 0xcdb374); w.beam([-1.5, 2.45, 1.72], [1.5, 2.45, 1.72], 0.17); paint(w, KIND.WHITE, 0xf4f1e8); for (const u of [-0.9, -0.3, 0.3, 0.9]) w.box(u - 0.07, 1.95, 1.7, u + 0.07, 2.4, 1.73);
  sweepRoof(w, { cz: 0.1, hx: 2.35, hz: 2.5, tx: 1.75, y0: 2.6, rise: 1.6, lift: 0.3, gable: 0.4, rows: 4, cols: 4, colour: 0x5b4a3a, wall: 0xefe9db });
}

/** Torii out in the lake, and shrines with a path of torii in the open country. */
export function* buildSite({ helpers, materials }, seg, emit) {
  const { track, terrain } = helpers;
  const f = terrain.features(seg);
  const place = (d, z) => { const x = track.X(z) + d; return [x, terrain.height(x, z, false)]; };
  const w = builtWriter();
  if (seg.type === 'lake') {
    // as near the line as the water is deep enough, and square to it, so that every train looks through
    let best = null;
    for (let k = 0.86; k > 0.2 && !best; k -= 0.06) { const x = f.cx - f.side * f.rx * k, z = f.cz + 12, h = terrain.height(x, z, false); if (h < f.level - 0.9) best = [x, z, h]; }
    if (!best) return;
    const [x, z, h] = best;
    setHorizon(w, -0.1);
    w.at(x, f.level, z - seg.zc, Math.PI / 2); writeTorii(w, 13.5, h - f.level - 1); w.pop();
    yield; emit(w.geometry(), materials.built, seg.zc, { cast: true, name: 'torii' });
    return;
  }
  const r = (k) => { const s = Math.sin(seg.seed * 0.0001 + k * 78.233) * 43758.5453; return s - Math.floor(s); };
  for (let tries = 0; tries < 14; tries++) {
    const z = seg.z0 + (0.15 + 0.7 * r(tries)) * (seg.z1 - seg.z0), side = r(tries + 40) < 0.5 ? -1 : 1, d0 = 15 + r(tries + 80) * 8;
    if (z < 2200) continue;
    const st = terrain.lineStateAt(z); if (st.tunnel || st.bridge || terrain.townInfluence(track.X(z) + side * 30, z)) continue;
    const pts = []; for (let i = 0; i < 9; i++) pts.push(place(side * (d0 + i * 2.6), z)); const end = place(side * (d0 + 28), z);
    const all = [...pts, end].map((p) => p[1]); if (Math.max(...all) - Math.min(...all) > 3 || Math.abs(all[0] - track.Y(z)) > 3.5) continue;
    if ([...pts, end].some(([x, y]) => { const l = terrain.waterLevelAt(x, z); return l !== null && y < l + 0.4; })) continue;
    setHorizon(w, helpers.horizonTan(end[0], end[1] + 2, z));
    paint(w, KIND.GRAVEL, 0xb3aca0);
    for (let i = 0; i < 9; i++) { const [xa, ya] = pts[i], [xb, yb] = i < 8 ? pts[i + 1] : end; w.quad([xa, ya + 0.1, z - 1.1 - seg.zc], [xa, ya + 0.1, z + 1.1 - seg.zc], [xb, yb + 0.1, z + 1.1 - seg.zc], [xb, yb + 0.1, z - 1.1 - seg.zc], [0, 1, 0]); }
    pts.forEach(([x, y], i) => { w.at(x, y, z - seg.zc, Math.PI / 2); writeTorii(w, i ? 3.6 : 5.6, -1); w.pop(); if (i % 3 === 0) for (const e of [-1, 1]) writeToro(w, x - side * 1.2, y, z + e * 2.5 - seg.zc, 0.95); });
    yield;
    w.at(end[0], end[1], z - seg.zc, side > 0 ? -Math.PI / 2 : Math.PI / 2); writeShrine(w); w.pop();
    yield; emit(w.geometry(), materials.built, seg.zc, { cast: true, name: 'shrine' });
    return;
  }
}

/** The station house in its own frame: +X away from the line, +Z along it, y = 0 on the platform. Returns its lanterns. */
export function* writeStationHall(w) {
  const hd = 3.75, L = 21, H = 3.7;
  paint(w, KIND.STONE, 0x8d8a84); w.box(-hd - 0.1, -2.1, -L / 2 - 0.1, hd + 0.1, 0.3, L / 2 + 0.1, { bottom: true });
  paint(w, KIND.PLASTER, 0xefeadd); walls(w, 0, 0, hd * 2, L, 0, H);
  const front = wallFrame(-hd, 0, 0, -Math.PI / 2), back = wallFrame(hd, 0, 0, Math.PI / 2), ends = [wallFrame(0, 0, L / 2, 0), wallFrame(0, 0, -L / 2, Math.PI)];
  frame(w, front, L, 0.15, H, 10); frame(w, back, L, 0.15, H, 10); for (const e of ends) frame(w, e, hd * 2, 0.15, H, 4);
  let id = 1;
  for (const u of [-8.4, -5.9, 5.9, 8.4]) { shoji(w, front, u, 0.8, 1.9, 1.9, { id: id++ }); shoji(w, back, u, 0.8, 1.9, 1.9, { id: id++ }); }
  for (const e of ends) for (const u of [-1.9, 1.9]) shoji(w, e, u, 0.8, 1.7, 1.8, { id: id++ });
  // the way through to the town, behind an indigo curtain
  for (const f of [front, back]) {
    paint(w, KIND.LAMP, 0xe8d3a4); panel(w, f, -2.5, 0.05, 2.5, 2.75, 0.06); paint(w, KIND.TIMBER, WOOD); for (const u of [-2.6, -0.85, 0.85, 2.6]) relief(w, f, u - 0.1, 0, u + 0.1, 2.95, 0, 0.16); relief(w, f, -2.75, 2.8, 2.75, 3.05, 0, 0.2);
    paint(w, KIND.PAINT, 0x22366a); for (let i = 0; i < 6; i++) panel(w, f, -2.45 + i * 0.83, 1.85, -1.7 + i * 0.83, 2.75, 0.19); paint(w, KIND.WHITE, 0xf2eee2); for (const u of [-1.66, 0, 1.66]) panel(w, f, u - 0.14, 2.16, u + 0.14, 2.44, 0.2);
  }
  yield;
  w.at(0, 0, 0, Math.PI / 2);
  sweepRoof(w, { hx: L / 2 + 1.2, hz: hd + 1.1, tx: 7.6, y0: H - 0.05, rise: 3.1, lift: 0.5, gable: 0.48, rows: 5, cols: 10, colour: KAWARA });
  w.pop();
  yield;
  // the platform roof on timber posts
  const ex = -8.1, hi = 3.72, lo = 3.2;
  leanTo(w, [-hd - 1, hi - 0.1, -L / 2], [-hd - 1, hi - 0.1, L / 2], [ex, lo, L / 2], [ex, lo, -L / 2], { colour: KAWARA, mode: 0 });
  paint(w, KIND.TIMBER, 0x5d4430); const lanterns = [];
  for (let z = -10; z <= 10.01; z += 4) { w.box(-7.62, 0, z - 0.11, -7.4, lo + 0.05, z + 0.11); w.beam([ex + 0.1, lo - 0.02, z], [-hd, hi - 0.2, z], 0.14, 0.2); for (const e of [-1, 1]) w.beam([-7.5, lo - 0.75, z], [-7.5, lo - 0.05, z + e * 0.75], 0.09); }
  w.beam([-7.5, lo - 0.02, -10.3], [-7.5, lo - 0.02, 10.3], 0.16, 0.2);
  for (const z of [-8, -4, 0, 4, 8]) {                                                                          // red paper lanterns
    paint(w, KIND.IRON, 0x1b1b1b); w.beam([-6.3, 3.4, z], [-6.3, 2.95, z], 0.02);
    paint(w, KIND.SIGNAL, 0xd8502c); w.cylinder(-6.3, 2.4, z, 0.13, 0.24, 0.14, 10); w.cylinder(-6.3, 2.54, z, 0.24, 0.24, 0.24, 10); w.cylinder(-6.3, 2.78, z, 0.24, 0.13, 0.14, 10);
    paint(w, KIND.IRON, 0x17171a); w.cylinder(-6.3, 2.92, z, 0.12, 0.12, 0.05, 8); w.cylinder(-6.3, 2.35, z, 0.12, 0.12, 0.05, 8);
    if (z % 8 === 0) lanterns.push([-6.3, 2.6, z]);
  }
  // vending machines: no platform is without them
  [[4.35, 0xb92a24], [3.35, 0xe9ecef], [-3.6, 0x2b62ad]].forEach(([z, hex]) => {
    const f = wallFrame(-hd - 0.8, 0, z, -Math.PI / 2);
    paint(w, KIND.PAINT, hex); w.box(-hd - 0.8, 0.05, z - 0.45, -hd - 0.12, 1.88, z + 0.45);
    paint(w, KIND.SIGNAL, 0xdfeaf2); panel(w, f, -0.38, 0.95, 0.38, 1.76, 0.012);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { paint(w, KIND.PAINT, [0x2c7a3e, 0xc8372b, 0xe0a52c, 0x3a5fae, 0x6b4327, 0xd9d9d2][(c * 5 + r * 2) % 6]); w.cylinder(-hd - 0.84, 1.0 + r * 0.25, z - 0.31 + c * 0.125, 0.035, 0.035, 0.16, 6); }
    paint(w, KIND.IRON, 0x23252a); panel(w, f, -0.3, 0.25, 0.3, 0.5, 0.012);
  });
  return lanterns;
}
