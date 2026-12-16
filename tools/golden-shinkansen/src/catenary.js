// The overhead line a bullet train needs: steel masts with cantilevers, a carrying wire, a contact wire and droppers.
import * as THREE from 'three';
import { KIND } from './line/structures/materials.js';
import { builtWriter, paint } from './line/structures/buildkit.js';
import { instancedPrefab, fillInstances } from './line/structures/instances.js';
import { WIRE_Y } from './train.js';

const SPAN = 50, OFF = 3.32, CARRY = 6.35;

export function createCatenary({ scene, origin, world, materials, helpers }) {
  const { terrain, layout } = world;
  const w = builtWriter();
  // prefab: mast on the -x side, arms reaching toward the track
  paint(w, KIND.PAINT, 0x8b9296);
  w.cylinder(-OFF, -3.2, 0, 0.14, 0.1, 10.6, 8);
  paint(w, KIND.IRON, 0x6a7175);
  w.beam([-OFF, 6.95, 0], [-0.1, CARRY + 0.22, 0], 0.055); w.beam([-OFF, 5.2, 0], [-0.75, 6.4, 0], 0.055);
  w.beam([-OFF, 5.45, 0], [0.35, 5.45, 0], 0.045); w.beam([0.2, 5.45, 0], [-0.2, WIRE_Y + 0.02, 0], 0.025);
  w.beam([0, CARRY + 0.22, 0], [0, CARRY, 0], 0.03);
  paint(w, KIND.PAINT, 0x7a3d2a);
  for (const y of [6.93, 5.28, 5.45]) w.cylinder(-OFF + 0.28, y - 0.07, 0, 0.07, 0.07, 0.14, 7);
  const masts = instancedPrefab(w.geometry(), materials.builtInst, 48, { name: 'masts' });
  masts.castShadow = true; scene.add(masts);

  const CAP = 420, g = new THREE.InstancedBufferGeometry(), N = 8, pos = [], idx = [];
  for (let i = 0; i <= N; i++) for (const s of [-1, 1]) pos.push(i / N, s, 0);
  for (let i = 0; i < N; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  const A = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4), B = new THREE.InstancedBufferAttribute(new Float32Array(CAP * 4), 4);
  g.setAttribute('iA', A); g.setAttribute('iB', B); g.instanceCount = 0;
  const wires = new THREE.Mesh(g, materials.wire);
  wires.frustumCulled = false; wires.matrixAutoUpdate = false; wires.renderOrder = 12; scene.add(wires);

  const cache = new Map();
  function post(k) {
    let p = cache.get(k);
    if (p) return p;
    let z = k * SPAN;
    let side = -1;
    for (const s of layout.inRange(z - 500, z + 500)) {
      if (s.type !== 'town') continue;
      const plan = terrain.features(s).plan;
      if (Math.abs(z - plan.zc) < 70) side = -plan.side;
      if (Math.abs(z - plan.station.crossingZ) < 7) z += 11;
    }
    const st = terrain.lineStateAt(z), f = helpers.lineAt(z, {});
    p = { f, z, side, tunnel: st.tunnel, horizon: st.tunnel ? 0 : helpers.horizonTan(f.x, f.y + 5, z) };
    cache.set(k, p);
    if (cache.size > 400) cache.delete(cache.keys().next().value);
    return p;
  }
  let last = -1e9, lastO = -1;
  return {
    masts, wires,
    update(camZ, originZ, force) {
      if (!force && Math.abs(camZ - last) < 40 && lastO === originZ) return;
      last = camZ; lastO = originZ;
      const anchor = Math.round(camZ / 512) * 512, k0 = Math.floor((camZ - 700) / SPAN), items = [];
      let n = 0;
      const a = A.array, b = B.array;
      const strand = (p, q, sag, thick) => {
        if (n >= CAP) return;
        const o = n++ * 4;
        a[o] = p[0]; a[o + 1] = p[1]; a[o + 2] = p[2] - anchor; a[o + 3] = sag;
        b[o] = q[0]; b[o + 1] = q[1]; b[o + 2] = q[2] - anchor; b[o + 3] = thick;
      };
      const at = (p, d, h) => [p.f.x + p.f.sx * d, p.f.y + h, p.f.z + p.f.sz * d];
      for (let k = k0; k < k0 + 42; k++) {
        const p = post(k), q = post(k + 1), sp = k % 2 ? 0.2 : -0.2;
        if (!p.tunnel) items.push({ x: p.f.x, y: p.f.y, z: p.z, yaw: p.f.heading + (p.side > 0 ? Math.PI : 0), d0: 0.5, d1: p.horizon, d2: 0, d3: 0 });
        const low = p.tunnel && q.tunnel ? 0.9 : 0;
        strand(at(p, sp, WIRE_Y), at(q, -sp, WIRE_Y), 0.03, 0.014);
        const ca = p.tunnel ? CARRY - 0.5 : CARRY, cb = q.tunnel ? CARRY - 0.5 : CARRY, sag = low ? 0.35 : 0.72;
        strand(at(p, 0, ca), at(q, 0, cb), sag, 0.014);
        if (Math.abs(p.z - camZ) < 260) {
          for (let i = 1; i < 8; i++) {
            const t = i / 8, d = sp * (1 - 2 * t), top = ca + (cb - ca) * t - sag * t * (1 - t) * 4;
            const x = p.f.x + (q.f.x - p.f.x) * t, y = p.f.y + (q.f.y - p.f.y) * t, z = p.f.z + (q.f.z - p.f.z) * t;
            strand([x, y + top, z], [x + p.f.sx * d, y + WIRE_Y - 0.03, z + 0.01], 0, 0.008);
          }
        }
      }
      fillInstances(masts, items, items.length, anchor);
      origin.anchor(masts, anchor);
      g.instanceCount = n; A.needsUpdate = B.needsUpdate = true;
      origin.anchor(wires, anchor);
    },
  };
}
