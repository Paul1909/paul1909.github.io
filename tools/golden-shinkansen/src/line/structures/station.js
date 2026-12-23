// The country station: a long platform with its yellow line, a tiled timber hall, name boards, benches, lanterns,
// vending machines, a small shrine and a level crossing. Heights are measured from the rail.
import { Writer } from './writer.js';
import { KIND } from './materials.js';
import {
  builtWriter, paint, setHorizon, wallFrame, relief,
} from './buildkit.js';
import { writeStationHall, writeShrine, writeTorii, writeToro } from './japan.js';

export const PLATFORM_Y = 0.92;

/** A timber lamp post with a paper-lantern head. Returns nothing; the caller adds its pool of light. */
export function writeLamp(w, x, y, z, height = 3.1) {
  paint(w, KIND.TIMBER, 0x2e2119);
  w.box(x - 0.07, y - 0.4, z - 0.07, x + 0.07, y + height + 0.02, z + 0.07);
  w.cube(x, y + height, z, 0.46, 0.05, 0.46);
  paint(w, KIND.LAMP, 0xe4d2a6);
  w.frustum(x, y + height + 0.03, z, 0.3, 0.3, 0.38, 0.38, 0.46);
  paint(w, KIND.TIMBER, 0x2e2119);
  for (const a of [-1, 1]) for (const b of [-1, 1]) w.beam([x + a * 0.155, y + height + 0.02, z + b * 0.155], [x + a * 0.195, y + height + 0.5, z + b * 0.195], 0.035);
  w.frustum(x, y + height + 0.49, z, 0.66, 0.66, 0.1, 0.1, 0.2);
}

function bench(w) {
  // local: seat faces +X, length along Z
  paint(w, KIND.IRON, 0x1c2a22);
  for (const z of [-0.82, 0.82]) {
    w.beam([-0.22, 0, z], [-0.26, 0.92, z], 0.07, 0.05);
    w.beam([0.27, 0, z], [0.23, 0.62, z], 0.06, 0.05);
    w.beam([-0.24, 0.42, z], [0.27, 0.42, z], 0.06, 0.05);
    w.beam([-0.22, 0.64, z], [0.25, 0.62, z], 0.075, 0.06);
  }
  paint(w, KIND.TIMBER, 0x8a5a34);
  for (const x of [-0.14, 0.03, 0.2]) w.cube(x, 0.455, 0, 0.14, 0.035, 1.82);
  for (const [x, y] of [[-0.245, 0.66], [-0.262, 0.8]]) w.cube(x, y, 0, 0.032, 0.115, 1.82);
}

/** A colour-light signal, facing -Z (toward oncoming trains). */
export function writeSignal(w, x, y, z, { clear = true, height = 5.6 } = {}) {
  paint(w, KIND.STONE, 0xa5a39e); w.cube(x, y - 0.1, z, 0.6, 1, 0.6);
  paint(w, KIND.IRON, 0x8d9196); w.cylinder(x, y, z, 0.09, 0.075, height, 8);
  paint(w, KIND.IRON, 0x15161a); w.box(x - 0.3, y + height - 1.5, z - 0.16, x + 0.3, y + height + 0.2, z - 0.1); w.box(x - 0.15, y + height - 1.35, z - 0.3, x + 0.15, y + height + 0.05, z - 0.12);
  [[-0.17, 0x23d47a, clear], [-0.65, 0xe8a020, false], [-1.13, 0xf02a18, !clear]].forEach(([h, hex, on]) => { paint(w, on ? KIND.SIGNAL : KIND.IRON, on ? hex : 0x1a1a1c); w.box(x - 0.1, y + height + h - 0.1, z - 0.33, x + 0.1, y + height + h + 0.1, z - 0.3); });
}

/** A crossing barrier, striped yellow and black, standing open beside its warning lights. */
function writeGate(w, x, y, z0, z1) {
  const z = z0 - 0.35;
  for (let i = 0; i < 9; i++) { paint(w, KIND.PAINT, i % 2 ? 0x1b1b1d : 0xe8b820); w.box(x - 0.1, y - 0.4 + i * 0.36, z - 0.1, x + 0.1, y - 0.04 + i * 0.36, z + 0.1); }
  paint(w, KIND.IRON, 0x17181a); w.box(x - 0.12, y + 2.05, z - 0.5, x + 0.12, y + 2.4, z + 0.5);
  paint(w, KIND.SIGNAL, 0x8c1410); for (const e of [-1, 1]) for (const s of [-1, 1]) w.box(x + s * 0.13 - 0.01, y + 2.12, z + e * 0.3 - 0.1, x + s * 0.13 + 0.01, y + 2.32, z + e * 0.3 + 0.1);
  for (let i = 0; i < 10; i++) { paint(w, KIND.PAINT, i % 2 ? 0x1b1b1d : 0xe8b820); w.beam([x, y + 0.9 + i * 0.5, z1 + 0.4 + i * 0.05], [x, y + 1.4 + i * 0.5, z1 + 0.45 + i * 0.05], 0.07); }
  paint(w, KIND.IRON, 0x3a3d42); w.box(x - 0.18, y - 0.4, z1 + 0.22, x + 0.18, y + 1, z1 + 0.58);
}

/**
 * Builds the whole station. Yields between parts. Calls back with finished geometry.
 * pools: array that receives [x, y, z, radius] (mesh coords) of lamp light.
 */
export function* buildStation({ helpers, materials, signs }, plan, zRef, emit, pools, signSlot) {
  const { track, terrain } = helpers;
  const st = plan.station;
  const S = st.side;
  const zc = st.zc;
  const baseY = track.Y(zc);
  const X = (z) => track.X(z);
  /** mesh coords from (d, height above rail, true z) */
  const P = (d, y, z) => [X(z) + d, track.Y(z) + y, z - zRef];
  const groundRel = (d, z) => terrain.height(X(z) + d, z) - track.Y(z);
  const horizon = helpers.horizonTan(X(zc), baseY + 4, zc);

  let w = builtWriter();
  setHorizon(w, horizon);
  const bz = st.building.z;
  const half = st.platformLen / 2;
  const z0 = zc - half, z1 = zc + half;
  const inner = st.platformInner, outer = st.platformOuter;
  const Y = PLATFORM_Y;

  const strip = (za, zb, d0, d1, y0, y1, normal, uvScale = 1) => {
    const n = Math.max(1, Math.ceil((zb - za) / 4));
    for (let i = 0; i < n; i++) {
      const a = za + ((zb - za) * i) / n, b = za + ((zb - za) * (i + 1)) / n;
      const q = [P(S * d0, y0, a), P(S * d0, y0, b), P(S * d1, y1, b), P(S * d1, y1, a)];
      const uvs = Math.abs(normal[1]) > 0.7
        ? [[a * uvScale, d0], [b * uvScale, d0], [b * uvScale, d1], [a * uvScale, d1]]
        : [[a, y0], [b, y0], [b, y1], [a, y1]];
      w.quad(q[0], q[1], q[2], q[3], normal, uvs);
    }
  };
  // coping stones along the edge, each a separate slab, with the painted white line
  for (let z = z0; z < z1 - 0.05; z += 1.22) {
    const zb = Math.min(z1, z + 1.2);
    paint(w, KIND.COPING, 0xaca492);
    const q = (d, y, zz) => P(S * d, y, zz);
    w.hexa(
      [q(inner - 0.09, Y - 0.15, z), q(inner + 0.52, Y - 0.15, z), q(inner + 0.52, Y - 0.15, zb), q(inner - 0.09, Y - 0.15, zb)],
      [q(inner - 0.09, Y, z), q(inner + 0.52, Y, z), q(inner + 0.52, Y, zb), q(inner - 0.09, Y, zb)],
    );
  }
  paint(w, KIND.WHITE, 0xe9e4d4);
  strip(z0, z1, inner - 0.05, inner + 0.08, Y + 0.018, Y + 0.018, [0, 1, 0]);
  paint(w, KIND.PAINT, 0xe6b422);                       // raised yellow blocks to keep behind
  strip(z0, z1, inner + 0.95, inner + 1.27, Y + 0.012, Y + 0.012, [0, 1, 0]);
  paint(w, KIND.STONE, 0x99968f);
  strip(z0, z1, inner + 0.07, inner + 0.07, -0.95, Y - 0.14, [-S, 0, 0]);
  paint(w, KIND.PAVING, 0xa5a29b);
  strip(z0, z1, inner + 0.5, outer, Y - 0.004, Y - 0.004, [0, 1, 0]);
  paint(w, KIND.STONE, 0x99968f);
  const buildingFront = Math.abs(st.building.d) - 3.75;
  strip(z0, bz - 13, outer, outer, -1.2, Y, [S, 0, 0]);
  strip(bz + 13, z1, outer, outer, -1.2, Y, [S, 0, 0]);
  // the paving runs back to the doors of the station house
  paint(w, KIND.PAVING, 0xa5a29b);
  strip(bz - 13, bz + 13, outer - 0.01, buildingFront + 0.35, Y - 0.006, Y - 0.006, [0, 1, 0]);
  paint(w, KIND.STONE, 0x99968f);
  for (const [zz, nz] of [[bz - 13, -1], [bz + 13, 1]]) w.quad(P(S * outer, -1.2, zz), P(S * (buildingFront + 0.35), -1.2, zz), P(S * (buildingFront + 0.35), Y, zz), P(S * outer, Y, zz), [0, 0, nz]);
  // ramps at either end
  for (const [end, dir] of [[z0, -1], [z1, 1]]) {
    const far = end + dir * 7.5;
    const low = Math.max(-0.62, Math.min(-0.45, groundRel(S * 5, far)));
    paint(w, KIND.PAVING, 0x9a978f);
    w.quad(P(S * inner, Y - 0.005, end), P(S * outer, Y - 0.005, end), P(S * outer, low, far), P(S * inner, low, far), [0, 0.985, dir * 0.17]);
    paint(w, KIND.STONE, 0x99968f);
    for (const [d, n] of [[inner, -S], [outer, S]]) w.poly([P(S * d, -1.2, end), P(S * d, Y - 0.01, end), P(S * d, low, far), P(S * d, -1.2, far)], [n, 0, 0]);
  }
  yield;
  emit(w.geometry(), materials.built, zRef, { cast: true, name: 'station-platform' });
  w = builtWriter();
  setHorizon(w, horizon);
  yield;

  // ---- fence behind the platform ----
  paint(w, KIND.TIMBER, 0xa08a55);
  for (const [a, b] of [[z0, bz - 13.2], [bz + 13.2, z1]]) {
    for (let z = a + 0.1; z < b; z += 0.19) {
      const p = P(S * (outer - 0.12), Y, z);
      w.box(p[0] - 0.012, p[1], p[2] - 0.045, p[0] + 0.012, p[1] + 0.98, p[2] + 0.045, { bottom: true, side0: true, side2: true });
      w.poly([[p[0], p[1] + 0.98, p[2] - 0.045], [p[0], p[1] + 0.98, p[2] + 0.045], [p[0], p[1] + 1.08, p[2]]], [-S, 0, 0]);
    }
    for (let z = a; z < b - 0.5; z += 2.4) {
      const e = Math.min(b, z + 2.4);
      for (const h of [0.3, 0.78]) w.beam(P(S * (outer - 0.085), Y + h, z), P(S * (outer - 0.085), Y + h, e), 0.03, 0.07);
      w.beam(P(S * (outer - 0.07), Y, z), P(S * (outer - 0.07), Y + 1.12, z), 0.1);
    }
  }
  yield;

  yield;
  // ---- furniture ----
  const onPlatform = (d, z, yaw, fn) => {
    const p = P(S * d, Y, z);
    w.at(p[0], p[1], p[2], yaw);
    fn(w);
    w.pop();
  };
  for (const z of [zc - 37, zc - 26.6, zc + 13, zc + 31]) onPlatform(6.9, z, S > 0 ? Math.PI : 0, bench);
  // flower tubs along the fence
  for (const z of [zc - 41, zc - 33.6, zc + 21.5, zc + 26, zc + 41]) {
    const p = P(S * 7.05, Y, z);
    paint(w, KIND.TIMBER, 0x55391f);
    w.cylinder(p[0], p[1], p[2], 0.28, 0.35, 0.42, 9);
    paint(w, KIND.PLASTER, 0x2f4a1e);
    w.cylinder(p[0], p[1] + 0.4, p[2], 0.33, 0.16, 0.24, 7, { smooth: false });
    for (let k = 0; k < 11; k++) {
      paint(w, KIND.PAINT, k % 3 === 0 ? 0xc8457a : k % 3 === 1 ? 0xe59ab8 : 0xf3e3ea);
      const a = k * 2.4, r = 0.07 + (k % 4) * 0.065;
      w.cube(p[0] + Math.cos(a) * r, p[1] + 0.66 - r * 0.38, p[2] + Math.sin(a) * r, 0.065, 0.05, 0.065);
    }
  }
  // lamps along the platform, clear of the canopy
  for (const lamp of plan.lamps) {
    if (lamp.kind !== 'platform' || (lamp.z > bz - 14.5 && lamp.z < bz + 13.5)) continue;
    const p = P(lamp.d, Y, lamp.z);
    writeLamp(w, p[0], p[1], p[2], 2.85);
    const g = P(lamp.d - S * 0.9, Y + 0.025, lamp.z);
    pools.push({ x: g[0], y: g[1], z: g[2], r: 3.1, flat: true });
  }
  yield;

  // ---- running-in boards ----
  const signQuads = new Writer({});
  const board = (centre, yaw, width, height) => {
    const F = wallFrame(centre[0], centre[1], centre[2], yaw);
    signQuads.quad(F(-width / 2, -height / 2, 0.082), F(width / 2, -height / 2, 0.082), F(width / 2, height / 2, 0.082), F(-width / 2, height / 2, 0.082), F.normal, [[0, 0], [1, 0], [1, 1], [0, 1]]);
    paint(w, KIND.IRON, 0x6d7279);
    relief(w, F, -width / 2 - 0.07, -height / 2 - 0.07, width / 2 + 0.07, height / 2 + 0.07, -0.05, 0.045);
  };
  const facing = S > 0 ? -Math.PI / 2 : Math.PI / 2;
  for (const z of [zc - 30.3, zc + 18]) {
    const c = P(S * 6.75, Y + 1.72, z);
    board(c, facing, 3.2, 1.2);
    paint(w, KIND.IRON, 0x8d9196);
    for (const o of [-1.72, 1.72]) {
      w.beam(P(S * 6.82, Y, z + o), P(S * 6.82, Y + 2.42, z + o), 0.11);
      w.cylinder(P(S * 6.82, Y + 2.42, z + o)[0], P(S * 6.82, Y + 2.42, z + o)[1], z + o - zRef, 0.075, 0.01, 0.14, 8);
    }
  }
  // a board on the station house under the canopy and one over the cross wing doors
  board(P(S * (buildingFront - 0.3), Y + 3.3, bz), facing, 1.9, 0.71);
  yield;

  emit(w.geometry(), materials.built, zRef, { cast: true, name: 'station-furniture' });
  yield;
  emit(signQuads.geometry(), materials.signMaterials[signSlot], zRef, { cast: false, name: 'station-signs' });
  yield;
  signs[signSlot].draw(plan, -S);
  yield;

  // ---- the station house ----
  w = builtWriter();
  setHorizon(w, horizon);
  const origin = P(st.building.d, Y, bz);
  const yaw = S > 0 ? 0 : Math.PI;
  w.at(origin[0], origin[1], origin[2], yaw);
  const lanterns = yield* writeStationHall(w);
  w.pop();
  for (const [lx, , lz] of lanterns) {
    const c = Math.cos(yaw);
    pools.push({ x: origin[0] + lx * c, y: origin[1] + 0.03, z: origin[2] + lz * c, r: 3.4, flat: true });
  }
  yield;
  emit(w.geometry(), materials.built, zRef, { cast: true, name: 'station-house' });

  // ---- the shrine by the line ----
  w = builtWriter();
  const place = (d, z, fn, turn = 0, lift = null) => {
    const x = X(z) + d;
    const y = lift ?? terrain.height(x, z);
    setHorizon(w, helpers.horizonTan(x, y + 4, z));
    w.at(x, y, z - zRef, turn);
    fn(w);
    w.pop();
  };
  // a shrine to Inari behind the platform's end, with its row of torii
  const sb = st.signalBox, far = Math.sign(sb.d);
  place(sb.d + far * 9, sb.z, writeShrine, far > 0 ? -Math.PI / 2 : Math.PI / 2);
  for (let i = 0; i < 5; i++) place(sb.d + far * (4.6 - i * 1.25), sb.z, (ww) => writeTorii(ww, i === 4 ? 4.2 : 3.1, -1), Math.PI / 2);
  for (const e of [-1, 1]) place(sb.d + far * 0.4, sb.z + e * 2.6, (ww) => writeToro(ww, 0, 0, 0, 0.95));
  yield;
  // signals on the driver's side, clear of the platform
  for (const [z, clear] of [[zc - 112, true], [zc + 78, true], [zc + 150, false]]) {
    const d = 3.95;
    const y = track.Y(z) - 0.7;
    setHorizon(w, horizon);
    writeSignal(w, X(z) + d, y, z - zRef, { clear, side: 1 });
  }
  yield;

  // ---- level crossing ----
  const cz = st.crossingZ;
  setHorizon(w, helpers.horizonTan(X(cz), track.Y(cz) + 1, cz));
  const roadHalf = 2.5;
  // timber baulks between and beside the rails, leaving the flangeways open
  for (const [da, db] of [[-0.64, 0.64], [-3.3, -0.87], [0.87, 3.3]]) {
    const planks = Math.round((db - da) / 0.27);
    for (let i = 0; i < planks; i++) {
      const a = da + ((db - da) * i) / planks, b = da + ((db - da) * (i + 1)) / planks - 0.02;
      paint(w, KIND.TIMBER, i % 3 === 0 ? 0x52463a : 0x463a2e);
      const q = (d, y, z) => P(d, y, z);
      w.hexa([q(a, -0.2, cz - roadHalf), q(b, -0.2, cz - roadHalf), q(b, -0.2, cz + roadHalf), q(a, -0.2, cz + roadHalf)],
        [q(a, -0.012, cz - roadHalf), q(b, -0.012, cz - roadHalf), q(b, -0.012, cz + roadHalf), q(a, -0.012, cz + roadHalf)], { bottom: true });
    }
  }
  // road ramps down to the lane on either side
  for (const s of [-1, 1]) {
    const levels = [3.3, 4.3, 5.8, 7.6, 9.6];
    for (let i = 0; i < levels.length - 1; i++) {
      const height = (d, k) => (k === 0 ? -0.025 : k === levels.length - 1 ? groundRel(s * d, cz) + 0.02 : Math.max(groundRel(s * d, cz) + 0.06, -0.03 - (d - 3.3) * 0.13));
      const ya = height(levels[i], i), yb = height(levels[i + 1], i + 1);
      paint(w, KIND.GRAVEL, 0x9a8a6e);
      w.quad(P(s * levels[i], ya, cz - roadHalf), P(s * levels[i], ya, cz + roadHalf), P(s * levels[i + 1], yb, cz + roadHalf), P(s * levels[i + 1], yb, cz - roadHalf), [0, 1, 0]);
      for (const e of [-1, 1]) w.quad(P(s * levels[i], -0.9, cz + e * roadHalf), P(s * levels[i + 1], -0.9, cz + e * roadHalf), P(s * levels[i + 1], yb, cz + e * roadHalf), P(s * levels[i], ya, cz + e * roadHalf), [0, 0, e]);
    }
    const gx = X(cz) + s * 3.85;
    writeGate(w, gx, track.Y(cz) - 0.1, cz - roadHalf + 0.05 - zRef, cz + roadHalf - 0.05 - zRef);
    writeLamp(w, X(cz) + s * 4.6, track.Y(cz) - 0.45, cz - s * (roadHalf + 0.9) - zRef, 2.7);
    pools.push({ x: X(cz) + s * 4.6, y: track.Y(cz) - 0.02, z: cz - s * (roadHalf + 0.9) - zRef, r: 3.0, flat: true });
  }
  emit(w.geometry(), materials.built, zRef, { cast: true, name: 'station-yard' });
}
