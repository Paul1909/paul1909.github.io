// The cameras: drone chase, trackside, viaduct, window seat, tunnel exit, platform and driver's cab, and a director
// that cuts between them. Everything here works in true world metres; main.js takes off the floating origin.
import * as THREE from 'three';
import { clamp, lerp, smoothstep, smootherstep } from './line/core/math.js';
import { CABIN } from './train.js';

const V = () => new THREE.Vector3();

export function createCameras({ world, train }) {
  const { track, terrain, layout, noise } = world;
  const n1 = (t, k) => noise.noise1(t, k);
  const lineAt = (s) => terrain.lineStateAt(track.zOfS(s));
  const tunnelWithin = (a, b) => { for (let s = a; s <= b; s += 22) if (lineAt(s).tunnel) return true; return false; };
  const canopy = (z) => { const b = terrain.biomeAt(z); return Math.max(b.pine, b.tunnel * 0.8) * 19; };
  const groundAt = (p) => {
    const w = terrain.waterLevelAt(p.x, p.z), h = terrain.height(p.x, p.z, false);
    return w === null ? h : Math.max(h, w);
  };
  const next = (type, z) => layout.nextOfType(type, z);
  const rnd = (a, b) => a + (b - a) * Math.random();
  const sees = (a, b, margin = 1) => { for (let i = 1; i < 22; i++) { const t = i / 22; if (terrain.height(lerp(a.x, b.x, t), lerp(a.z, b.z, t), false) > lerp(a.y, b.y, t) - margin * (1 - t)) return false; } return true; };

  const shots = {
    drone: {
      label: 'Drone', secs: [8, 11], orbit: true,
      fits: (c) => !tunnelWithin(c.s - 120, c.s + c.v * 11 + 60),
      make(c) {
        const zz = track.zOfS(c.s), far = zz + c.v * 12 + 120, L = c.crowd(zz - 60, far, -46, -3), R = c.crowd(zz - 60, far, 3, 46);
        const side = c.opening ? -1 : Math.abs(L - R) < 4 ? (Math.random() < 0.65 ? -1 : 1) : L < R ? -1 : 1, a0 = c.opening ? 0.62 : rnd(0.5, 0.85), da = rnd(-0.16, 0.16), d0 = c.opening ? 46 : rnd(38, 58), r0 = c.opening ? 0.2 : rnd(0.17, 0.32);
        let lift = 0, checked = -1;
        return { update(c, t, dt, o, look) {
          const yaw = a0 + da * Math.sin(t * 0.11) + look.yaw, dist = d0 * (1 + 0.1 * Math.sin(t * 0.07 + 1)) / look.zoom, rise = clamp(r0 + 0.03 * Math.sin(t * 0.13) + look.pitch, 0.03, 1.3);
          // ahead of the nose, off to one side: the train runs back diagonally through the frame
          const ahead = Math.sin(yaw) * dist * Math.cos(rise * 0.7), deep = canopy(track.zOfS(c.s - 10)) / 19,
            across = Math.cos(yaw) * dist * Math.cos(rise * 0.7) * (1 - 0.72 * deep);        // in the woods, keep over the cutting
          train.pointAlong(c.s, 14, 0, 2.2, o.target);
          train.pointAlong(c.s + ahead, 14, side * across, 2 + dist * Math.sin(rise), o.pos);
          if (Math.abs(t - checked) > 0.12 || dt === 0) {
            checked = t;
            let need = 0;
            for (const k of [0, 0.35, 0.7]) { const p = V().lerpVectors(o.pos, o.target, k); need = Math.max(need, groundAt(p) + (k ? 1.5 : 3) + Math.max(canopy(p.z), canopy(p.z + c.v * 1.4)) * (k < 0.5 ? 1 : 0.4) - p.y); }
            this.need = need;
          }
          const want = Math.max(0, this.need);
          lift = dt === 0 ? want : lift + (want - lift) * (1 - Math.exp(-dt * (want > lift ? 2.6 : 0.7)));
          o.pos.y += lift;
          o.pos.x += 0.25 * n1(t * 0.35, 41); o.pos.y += 0.18 * n1(t * 0.4, 43);
          o.target.y += 0.5;
          // a wide screen has little height to spare: look up a little, so the summit and the moon stay in the frame
          const wide = smoothstep(1, 1.6, c.aspect), dist2 = Math.hypot(o.target.x - o.pos.x, o.target.z - o.pos.z), dip = (o.pos.y - o.target.y) / dist2;
          o.target.y += (dip - Math.max(0.04, dip - 0.22)) * dist2 * wide * (1 - smoothstep(0.15, 0.6, look.pitch));
          o.fov = 36 + 6 * wide; o.near = 0.6; o.roll = 0.004 * n1(t * 0.3, 47);
          o.shadow = { half: [26, 150], at: 0.9 };
        } };
      },
    },
    track: {
      label: 'Trackside', secs: [7, 9],
      fits: (c) => c.v > 8 && !tunnelWithin(c.s - 20, c.s + c.v * 8 + 60),
      make(c) {
        let spot = null, seed = rnd(0, 100);
        const set = (c, lead) => {
          for (let k = 0; k < 44; k++) {
            const s = c.s + Math.max(70, c.v * lead) + k * 16, z = track.zOfS(s), st = terrain.lineStateAt(z);
            if (st.bridge || st.tunnel) continue;
            const town = layout.inRange(z, z + 1).some((q) => q.type === 'town' && Math.abs(z - q.zc) < 80);
            if (town) continue;
            const side = -1, d = rnd(4.5, 5.8), p = train.pointAlong(s, 0, side * d, 0);
            const g = groundAt(p) - track.Y(z);
            if (g > 1.4 || g < -3.4) continue;
            return { s, d: side * d, h: Math.max(g + 1.35, rnd(0.6, 1.5)) };
          }
          return { s: c.s + c.v * lead, d: -6.5, h: 2.6 };
        };
        return { update(c, t, dt, o, look) {
          if (!spot || c.s - spot.s > train.length + c.v * 1.6 + 20 || spot.s - c.s > 1200) { spot = set(c, spot ? 3.2 : 2.6); spot.far = 0; }
          train.pointAlong(spot.s, 0, spot.d, spot.h, o.pos);
          const gone = c.s - spot.s;                            // metres the nose is past the lens
          // follow the nose in, let it go by, then watch the tail run off down the line
          const aim = gone < -14 ? clamp(gone + 4, -90, -14) : gone < train.length ? lerp(-14, 20, smootherstep(-14, 60, gone)) : Math.min(90, 20 + (gone - train.length) * 1.2);
          train.pointAlong(spot.s + aim, 0, lerp(0, spot.d * 0.1, 0.5), 1.9, o.target);
          const near = smoothstep(60, 0, Math.abs(gone - train.length * 0.45) - train.length * 0.5) * Math.min(1, c.v / 50);
          o.pos.x += 0.022 * near * n1(t * 13, seed); o.pos.y += 0.03 * near * n1(t * 16, seed + 2);
          o.fov = lerp(34, 48, smoothstep(-90, 10, gone)); o.near = 0.2; o.roll = 0.006 * near * n1(t * 9, seed + 4);
          o.free = true; o.shadow = { half: [22, 130], at: 0.6 };
        } };
      },
    },
    bridge: {
      label: 'Viaduct', secs: [10, 14], once: true,
      lead: (c) => 25 + c.v * 0.4,
      natural(c) { const g = next('viaduct', track.zOfS(c.s) - 100), a = track.sOfZ(terrain.bridgeSpan(g)[0]); return { start: a - this.lead(c), seg: g }; },
      make(c, seg) {
        const [a, b] = terrain.bridgeSpan(seg), f = terrain.features(seg), zm = (a + b) / 2, sa = track.sOfZ(a), sb = track.sOfZ(b);
        // look for a hillside from which the whole span shows
        let best = null;
        for (const side of [-1, 1]) for (const d of [120, 160, 205, 250]) for (const along of [-0.75, -0.45, 0.1, 0.5, 0.8]) for (const up of [-20, -6, 9]) {
          const z = zm + along * (b - a) * 0.5, p = new THREE.Vector3(track.X(z) + side * d, f.deckY + up, z);
          const g = groundAt(p) + 5; if (p.y < g) p.y = g;
          if (p.y > f.deckY + 26) continue;
          let score = 0;
          for (const t of [0.15, 0.35, 0.5, 0.65, 0.85]) { const zz = a + (b - a) * t; if (sees(p, new THREE.Vector3(track.X(zz), f.deckY - 4, zz), 9)) score += 1; }
          // toward the sun the valley glows
          score += side * 0.35 * -1 - Math.abs(p.y - f.deckY + 4) * 0.012 - Math.abs(d - 190) * 0.003 + (along < 0 ? 0.25 : 0);
          if (!best || score > best.score) best = { p, score };
        }
        const base = best.p;
        return { end: sb + train.length + 40, update(c, t, dt, o, look) {
          o.pos.copy(base); o.pos.y += 2.2 * smootherstep(0, 16, t); o.pos.x += 5 * smootherstep(0, 18, t);
          const m = clamp((c.s - 60 - sa) / (sb - sa), 0.12, 0.88), z = a + (b - a) * lerp(0.5, m, 0.6);
          o.target.set(track.X(z), f.deckY - 9, z); o.fov = 44; o.near = 1; o.free = true;
          o.shadow = { half: [70, 260], at: 1 };
        } };
      },
    },
    seat: {
      label: 'Window seat', secs: [9, 13], interior: true,
      fits: () => true,
      make(c) {
        const side = c.side ?? -1;
        return { update(c, t, dt, o, look) {
          const j = Math.min(1, c.v / 60), x = side * 1.0, y = 2.42 + 0.0035 * j * n1(t * 5, 5), z = 0.84;
          train.localToWorld(CABIN, x + 0.004 * n1(t * 0.6, 3), y, z, o.pos);
          const tall = clamp((1.5 - c.aspect) / 0.9, 0, 1);       // upright phones turn a little more to the window
          const yaw = side * (0.74 + 0.3 * tall + 0.04 * Math.sin(t * 0.09)) + look.yaw, pitch = -0.085 + 0.03 * tall + look.pitch;
          train.localToWorld(CABIN, x + Math.sin(yaw) * Math.cos(pitch) * 10, y + Math.sin(pitch) * 10, z + Math.cos(yaw) * Math.cos(pitch) * 10, o.target);
          o.up.set(0, 1, 0).applyQuaternion(train.vehicles[CABIN].quaternion);
          o.fov = 60 / look.zoom; o.near = 0.06; o.held = true; o.shadow = { half: [7, 120], at: 0.12, train: CABIN };
        } };
      },
    },
    tunnel: {
      label: 'Tunnel exit', secs: [8, 10], once: true,
      natural(c) {
        let g = next('tunnel', track.zOfS(c.s) - 700), out = track.sOfZ(terrain.tunnelSpan(g)[1]);
        while (out - c.s < 10) { g = next('tunnel', g.zc + 1); out = track.sOfZ(terrain.tunnelSpan(g)[1]); }
        return { start: out - Math.max(50, c.v * 2.7), seg: g };
      },
      make(c, seg) {
        const out = track.sOfZ(terrain.tunnelSpan(seg)[1]);
        const stand = 64, seed = rnd(0, 50);
        return { end: out + train.length + c.v * 1.1 + 60, update(c, t, dt, o) {
          const past = c.s - out;
          const hold = train.pointAlong(out + stand, 0, 5.6, 0), g = groundAt(hold) - track.Y(hold.z);
          train.pointAlong(out + stand + 2 * smoothstep(0, 10, t), 0, 5.6, Math.max(2.6, g + 1.5), o.pos);
          train.pointAlong(out + lerp(6, stand - 8, smoothstep(0, stand + 30, past)) + (past > train.length ? -smoothstep(0, 60, past - train.length) * 30 : 0), 0, lerp(-0.4, 0.9, smoothstep(0, 70, past)), 3.1, o.target);
          const near = smoothstep(10, 60, past) * smoothstep(train.length + 60, train.length, past) * Math.min(1, c.v / 50);
          o.pos.y += 0.028 * near * n1(t * 15, seed); o.target.y += 0.06 * near * n1(t * 12, seed + 3);
          o.fov = lerp(31, 46, smoothstep(-10, stand, past)); o.near = 0.25; o.free = true; o.shadow = { half: [34, 150], at: 0.8 };
        } };
      },
    },
    station: {
      label: 'Platform', secs: [8, 11], once: true,
      natural(c) {
        let g = next('town', track.zOfS(c.s) - 100), s = track.sOfZ(g.town.z);
        while (s - c.s < 30) { g = next('town', g.zc + 1); s = track.sOfZ(g.town.z); }
        return { start: s - Math.max(90, c.v * 3), seg: g };
      },
      make(c, seg) {
        const plan = terrain.features(seg).plan, s = track.sOfZ(plan.zc + 30), side = plan.side, seed = rnd(0, 50);
        return { end: s + train.length + c.v * 2, update(c, t, dt, o) {
          const past = c.s - s;
          train.pointAlong(s, 0, side * 6.1, 2.75, o.pos);
          train.pointAlong(s + (past < -10 ? clamp(past, -60, -12) : lerp(-12, 46, smoothstep(0, train.length * 1.15, past))), 0, side * 0.6, 2.35, o.target);
          const near = smoothstep(-20, 10, past) * smoothstep(train.length + 40, train.length, past);
          o.pos.y += 0.012 * near * n1(t * 11, seed);
          o.fov = 42; o.near = 0.15; o.free = true; o.shadow = { half: [24, 130], at: 0.7 };
        } };
      },
    },
    cab: {
      label: "Driver's cab", secs: [9, 12],
      fits: () => true,
      make() {
        return { update(c, t, dt, o, look) {
          const j = Math.min(1, c.v / 60);
          train.localToWorld(0, 0.0, 2.74 + 0.004 * j * n1(t * 6, 9), 4.5, o.pos);
          const yaw = look.yaw, pitch = -0.085 + look.pitch;
          train.localToWorld(0, Math.sin(yaw) * Math.cos(pitch) * 20, 2.74 + Math.sin(pitch) * 20, 4.5 + Math.cos(yaw) * Math.cos(pitch) * 20, o.target);
          o.up.set(0, 1, 0).applyQuaternion(train.vehicles[0].quaternion);
          o.fov = 58 / look.zoom; o.near = 0.08; o.held = true; o.shadow = { half: [30, 150], at: 0.5 };
        } };
      },
    },
  };
  for (const [id, s] of Object.entries(shots)) s.id = id;

  /** 0..1: how deep inside a bore a point lies. */
  function inBore(p) {
    const st = terrain.lineStateAt(p.z);
    if (!st.tunnel) return 0;
    if (Math.abs(p.x - track.X(p.z)) > 6.2 || p.y - track.Y(p.z) > 8.5) return 0;
    return smoothstep(0, 30, Math.min(p.z - st.span[0], st.span[1] - p.z));
  }
  return { shots, inBore, groundAt };
}
