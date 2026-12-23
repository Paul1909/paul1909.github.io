// The two walkable places: the jungle (with the ruined village) and the golden castle.
import { THREE, INK, U, MAT, P, moved, merge, inked, strand, flatShape, lathe, G, toonMat, inkMat } from './toon.js';
import { makeChar, keyParts } from './models.js';
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export class Place {
  constructor() { this.group = new THREE.Group(); this.cells = new Map(); this.boxes = []; this.water = () => 9; this.t = 0; }
  circle(x, z, r, o = {}) { const c = { x, z, r, on: true, ...o }; for (let i = Math.floor((x - r) / 4); i <= Math.floor((x + r) / 4); i++) for (let j = Math.floor((z - r) / 4); j <= Math.floor((z + r) / 4); j++) { const k = i * 1000 + j; if (!this.cells.has(k)) this.cells.set(k, []); this.cells.get(k).push(c); } return c; }
  box(x0, z0, x1, z1) { const b = { x0, z0, x1, z1, on: true }; this.boxes.push(b); return b; }
  // Push a circle out of everything solid. Returns true if something was touched.
  solve(p, r) {
    let hit = false; const b = this.bounds;
    if (p.x < b[0] + r) { p.x = b[0] + r; hit = true; } if (p.x > b[2] - r) { p.x = b[2] - r; hit = true; } if (p.z < b[1] + r) { p.z = b[1] + r; hit = true; } if (p.z > b[3] - r) { p.z = b[3] - r; hit = true; }
    for (const c of this.cells.get(Math.floor(p.x / 4) * 1000 + Math.floor(p.z / 4)) || []) { if (!c.on) continue; const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), m = c.r + r; if (d < m) { const k = d > .001 ? m / d : 1; p.x = c.x + (d > .001 ? dx * k : m); p.z = c.z + dz * k; hit = true; } }
    for (const q of this.boxes) { if (!q.on) continue; const cx = Math.max(q.x0, Math.min(p.x, q.x1)), cz = Math.max(q.z0, Math.min(p.z, q.z1)), dx = p.x - cx, dz = p.z - cz, d = Math.hypot(dx, dz);
      if (d < r) { hit = true; if (d > .001) { p.x = cx + dx / d * r; p.z = cz + dz / d * r; } else { const a = [p.x - q.x0, q.x1 - p.x, p.z - q.z0, q.z1 - p.z], i = a.indexOf(Math.min(...a)); if (i === 0) p.x = q.x0 - r; else if (i === 1) p.x = q.x1 + r; else if (i === 2) p.z = q.z0 - r; else p.z = q.z1 + r; } } }
    return hit;
  }
  blocked(x, z, r = .1) { const p = { x, z }; this.solve(p, r); return Math.hypot(p.x - x, p.z - z) > .001; }
  // Many copies of one thing, in chunks so that only what's on screen is drawn.
  scatter(geo, items, { fade = true, chunk = 32, cast = true } = {}) {
    const by = new Map(); for (const it of items) { const k = Math.floor(it.x / chunk) + ',' + Math.floor(it.z / chunk); if (!by.has(k)) by.set(k, []); by.get(k).push(it); }
    const o = new THREE.Object3D(), c = new THREE.Color();
    for (const list of by.values()) {
      const m = new THREE.InstancedMesh(geo, fade ? MAT.toonF : MAT.toon, list.length), k = new THREE.InstancedMesh(geo, fade ? MAT.inkF : MAT.ink, list.length);
      list.forEach((it, i) => { o.position.set(it.x, it.y || 0, it.z); o.rotation.set(it.rx || 0, it.ry || 0, it.rz || 0); o.scale.setScalar(it.s || 1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (it.c) m.setColorAt(i, c.set(it.c)); });
      k.instanceMatrix = m.instanceMatrix; m.castShadow = cast; m.receiveShadow = false; m.computeBoundingSphere(); k.boundingSphere = m.boundingSphere; this.group.add(m, k);
    }
  }
  add(geo, x, z, ry = 0, y = 0, s = 1, fade = true) { const m = inked(geo, { fade }); m.position.set(x, y, z); m.rotation.y = ry; m.scale.setScalar(s); this.group.add(m); return m; }
  update(dt) { this.t += dt; }
}

function tickTexture(draw, n = 256) { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, n, n); x.strokeStyle = x.fillStyle = '#000'; x.lineCap = 'round'; draw(x, n); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; }

// ---------- Jungle ----------
export const SIZE = 80;
const RIVERS = [[[-90, 8], [-62, 14], [-42, 13], [-26, 24], [-18, 42], [-22, 62], [-14, 90]], [[-90, -34], [-62, -28], [-34, -22], [-14, -6], [6, 6], [24, 26], [50, 30], [90, 40]], [[-6, -90], [4, -62], [16, -44], [28, -30], [48, -20], [66, -22], [90, -10]]];
export const SPOTS = { village: [-52, 50], ship: [54, -52], stars: [[30, 56], [-54, -8], [-28, -56]] };

export function buildJungle() {
  const w = new Place(), R = rng(11); w.kind = 'jungle'; w.bounds = [-SIZE + 3, -SIZE + 3, SIZE - 3, SIZE - 3];
  // Distance to the nearest river bank on a half-unit grid (negative = in the water).
  const N = 320, D = new Float32Array(N * N).fill(99); w.riverPts = [];
  for (const r of RIVERS) { const pts = new THREE.CatmullRomCurve3(r.map(p => V(p[0], 0, p[1]))).getSpacedPoints(330); w.riverPts.push(pts);
    pts.forEach((p, k) => { const hw = 1.55 + Math.sin(k * .13) * .22; const i0 = Math.round((p.x + SIZE) * 2), j0 = Math.round((p.z + SIZE) * 2); for (let j = Math.max(0, j0 - 14); j < Math.min(N, j0 + 15); j++) for (let i = Math.max(0, i0 - 14); i < Math.min(N, i0 + 15); i++) { const d = Math.hypot(i / 2 - SIZE - p.x, j / 2 - SIZE - p.z) - hw; if (d < D[j * N + i]) D[j * N + i] = d; } }); }
  w.water = (x, z) => { const i = Math.max(0, Math.min(N - 1.01, (x + SIZE) * 2)), j = Math.max(0, Math.min(N - 1.01, (z + SIZE) * 2)), a = i | 0, b = j | 0, f = i - a, g = j - b; return (D[b * N + a] * (1 - f) + D[b * N + a + 1] * f) * (1 - g) + (D[(b + 1) * N + a] * (1 - f) + D[(b + 1) * N + a + 1] * f) * g; };
  const px = new Uint8Array(N * N * 4); for (let i = 0; i < N * N; i++) { px[i * 4] = Math.max(0, Math.min(255, 128 + D[i] * 32)); px[i * 4 + 3] = 255; }
  const dt = new THREE.DataTexture(px, N, N); dt.magFilter = dt.minFilter = THREE.LinearFilter; dt.needsUpdate = true;
  const tick = tickTexture((x, n) => { x.lineWidth = 3.2; for (let i = 0; i < 17; i++) { const a = R() * n, b = R() * n; for (const dx of [0, n, -n]) for (const dy of [0, n, -n]) { x.beginPath(); x.moveTo(a + dx, b + dy); x.quadraticCurveTo(a - 1 + dx, b - 7 + dy, a - 7 + dx, b - 11 + dy); x.moveTo(a + 3 + dx, b + dy); x.lineTo(a + 4 + dx, b - 14 + dy); x.moveTo(a + 6 + dx, b + dy); x.quadraticCurveTo(a + 8 + dx, b - 6 + dy, a + 13 + dx, b - 9 + dy); x.stroke(); } } });
  const mat = toonMat({ vc: false }); w.uT = { value: 0 };
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uD: { value: dt }, uTick: { value: tick }, uT: w.uT, uVil: { value: new THREE.Vector4(...SPOTS.village, ...SPOTS.ship) } });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
      varying vec2 vW; uniform sampler2D uD, uTick; uniform float uT; uniform vec4 uVil;
      float riv(vec2 p) { return (texture2D(uD, (p + ${SIZE}.0 + .25) / ${SIZE * 2}.0).r * 255.0 - 128.0) / 32.0; }
      float hs(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 4375.5); }
      float ns(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hs(i), hs(i + vec2(1, 0)), f.x), mix(hs(i + vec2(0, 1)), hs(i + 1.0), f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
      { float d = riv(vW), n = ns(vW * .16) + ns(vW * .5) * .3; vec3 c = n > .82 ? vec3(.36, .68, .19) : n > .46 ? vec3(.45, .77, .23) : vec3(.60, .85, .30);
        float v = distance(vW, uVil.xy) + ns(vW * .7) * 3.0; if (v < 15.0) c = v < 9.0 ? vec3(.62, .47, .34) : vec3(.74, .62, .38);
        float sh = distance(vW, uVil.zw) + ns(vW * .7) * 3.0; if (sh < 9.0) c = vec3(.93, .80, .48);
        if (d < .62 + ns(vW * 1.4) * .3) c = vec3(.95, .82, .48);
        c *= mix(.42, 1.0, smoothstep(.3, .7, texture2D(uTick, vec2(vW.x - vW.y, -vW.x - vW.y) / 9.0).r));
        if (d < .1) c = vec3(.06, .045, .035);
        if (d < 0.0) { vec2 aw = vec2(-.7071); // looking down into the river bed: the far bank shows its wall
          float dp = riv(vW + aw * .62); if (dp > -.02) c = d < -.03 ? vec3(.52, .33, .18) : c; else { float fl = ns(vec2(dp * 3.0, 0.0) + vW * .55 + uT * vec2(.5, .35)); c = fl > .6 ? vec3(.30, .74, .95) : vec3(.20, .62, .90);
            float wv = sin((vW.x + vW.y) * 2.2 + sin((vW.x - vW.y) * 1.7) * 1.3 + uT * 3.0); if (wv > .955) c = vec3(.92, 1.0, 1.0); if (dp > -.16) c = vec3(.92, 1.0, 1.0); if (dp > -.07) c = vec3(.06, .045, .035); } }
        diffuseColor.rgb = pow(c, vec3(2.0)); }`);
  };
  mat.customProgramCacheKey = () => 'jungle';
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(SIZE * 2, SIZE * 2).rotateX(-Math.PI / 2), mat); ground.receiveShadow = true; w.group.add(ground);
  const under = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x2f6b2a })); under.position.y = -3; w.group.add(under);

  // --- plants
  const GR = [0x3fae3a, 0x5cc744, 0x2f9147], TR = 0x8a5a34;
  const trunk = (h, r, b = 0) => P(strand([[0, -.1, 0], [b * .4, h * .5, 0], [b, h, 0]], r * 1.25, r * .8, 5, 7), TR);
  const ball = (x, y, z, r, c, sy = .82) => P(G.ico, c, [x, y, z], [x, y, z], [r, r * sy, r]);
  const treeA = merge([trunk(2.6, .3), ball(0, 3.5, 0, 1.55, GR[1]), ball(1, 3, .4, 1, GR[0]), ball(-.9, 3.1, .5, 1.05, GR[0]), ball(.1, 2.9, -1, 1, GR[2]), ball(.2, 4.4, .1, .95, 0x86dc56)]);
  const treeB = merge([trunk(3, .22, .3), ...[0, 1, 2].map(i => P(lathe([[0, 0], [1.6 - i * .4, .1], [1.2 - i * .36, .5], [0, 1.35]], 9), GR[i % 2 ? 0 : 1], [.3, 1.9 + i * .95, 0], [0, i, 0]))]);
  const palm = merge([trunk(3.9, .24, .7), ...Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 6.283, l = 2.1; return P(strand([[0, 0, 0], [l * .35, .45, 0], [l * .75, .2, 0], [l, -.55, 0]], 0, f => .34 * Math.sin(Math.min(1, f * 1.2 + .12) * 3.14) + .02, 7, 4), i % 2 ? GR[0] : 0x74d34a, [.7, 3.95, 0], [0, a, 0], [1, .8, 1]); }), P(G.sph, 0x7a4a26, [.95, 3.65, .2], [0, 0, 0], .2), P(G.sph, 0x7a4a26, [.5, 3.62, .28], [0, 0, 0], .2)]);
  const bush = merge([ball(0, .4, 0, .75, GR[0]), ball(.55, .3, .2, .5, GR[1]), ball(-.5, .3, .25, .5, GR[2]), ...[[.2, .95, .35], [-.35, .72, .55], [.6, .66, .5]].map(p => P(G.sphL, 0xff5c7a, p, [0, 0, 0], .1))]);
  const fern = merge(Array.from({ length: 7 }, (_, i) => { const a = i / 7 * 6.283; return P(strand([[0, 0, 0], [.3, .65, 0], [.75, .7, 0], [1.05, .3, 0]], 0, f => .14 * Math.sin(Math.min(1, f + .15) * 3.0) + .015, 6, 4), i % 2 ? GR[2] : 0x4fc04a, [0, 0, 0], [0, a, 0]); }));
  const flower = c => merge([P(strand([[0, 0, 0], [.03, .3, 0], [0, .6, 0]], .035, .03, 3, 4), GR[2]), ...Array.from({ length: 5 }, (_, i) => { const a = i / 5 * 6.283; return P(G.sphL, c, [Math.cos(a) * .17, .64, Math.sin(a) * .17], [0, -a, .2], [.15, .05, .1]); }), P(G.sphL, 0xffd23f, [0, .68, 0], [0, 0, 0], .09)]);
  const rock = merge([P(G.rock, 0x9aa0a8, [0, .3, 0], [.4, .2, 0], [.8, .6, .7]), P(G.rock, 0xb4bac2, [.6, .15, .3], [0, 1, 0], .35)]);
  const mush = merge([P(G.cylL, 0xfff3dc, [0, .2, 0], [0, 0, 0], [.1, .45, .1]), P(lathe([[0, 0], [.4, 0], [.34, .18], [0, .34]], 12), 0xff5a4a, [0, .38, 0]), ...[[.15, .6, .18], [-.18, .58, .12], [0, .7, -.05]].map(p => P(G.sphL, 0xffffff, p, [0, 0, 0], .06, true))]);

  const free = (x, z, m) => w.water(x, z) > m && Math.hypot(x - SPOTS.village[0], z - SPOTS.village[1]) > 15 && Math.hypot(x - SPOTS.ship[0], z - SPOTS.ship[1]) > 9 && SPOTS.stars.every(s => Math.hypot(x - s[0], z - s[1]) > 6);
  const big = [], placed = []; const A = [], B = [], C = [];
  for (let n = 0; n < 5200 && placed.length < 470; n++) { const x = (R() * 2 - 1) * (SIZE - 2), z = (R() * 2 - 1) * (SIZE - 2); if (!free(x, z, 1.7)) continue; if (placed.some(p => Math.hypot(p[0] - x, p[1] - z) < 4.3)) continue; placed.push([x, z]); const it = { x, z, ry: R() * 6.28, s: .8 + R() * .35 }, near = w.water(x, z) < 6; (near && R() < .6 ? C : R() < .6 ? A : B).push(it); w.circle(x, z, .5 * it.s); }
  // a wall of trees around the edge of the map
  for (let i = 0; i < 4; i++) for (let t = -SIZE; t < SIZE; t += 2.7) { const o = SIZE - .5 + R() * 2; const [x, z] = [[t, -o], [t, o], [-o, t], [o, t]][i]; if (w.water(Math.max(-79, Math.min(79, x)), Math.max(-79, Math.min(79, z))) > .4) (R() < .7 ? A : B).push({ x, z, ry: R() * 6, s: 1 + R() * .4 }); }
  w.scatter(treeA, A); w.scatter(treeB, B); w.scatter(palm, C);
  const small = (n, m, s0 = .7, s1 = .7) => { const a = []; while (a.length < n) { const x = (R() * 2 - 1) * (SIZE - 3), z = (R() * 2 - 1) * (SIZE - 3); if (free(x, z, m)) a.push({ x, z, ry: R() * 6.28, s: s0 + R() * s1 }); } return a; };
  w.scatter(bush, small(230, .9)); w.scatter(fern, small(300, .5), { cast: false }); w.scatter(mush, small(110, .5, .7, .9), { cast: false });
  for (const c of [0xff7ab8, 0xffffff, 0xffa53c]) w.scatter(flower(c), small(130, .5, .8, .6), { cast: false });
  const rocks = small(100, .5, .6, .8); rocks.forEach(r => w.circle(r.x, r.z, .72 * r.s)); w.scatter(rock, rocks);

  // --- the ruined village
  const [vx, vz] = SPOTS.village, WALL = 0xd9b27a, BURNT = 0x3a302c, STRAW = 0xd8a63c;
  const wallRing = (cut, h) => { const a = []; for (let i = 0; i < 14; i++) { const t = i / 14 * 6.283; if (t < cut) continue; const hh = h * (.35 + .65 * Math.abs(Math.sin(i * 2.7 + h))); a.push(P(G.box, i % 4 ? WALL : BURNT, [Math.cos(t) * 2, hh / 2, Math.sin(t) * 2], [0, -t, 0], [.26, hh, .95])); } return a; };
  const beam = (x, y, z, rx, rz, l) => P(G.cylL, BURNT, [x, y, z], [rx, 0, rz], [.1, l, .1]);
  const ruins = [merge([...wallRing(1.2, 2.2), beam(-.6, 1.2, 0, .5, .9, 3.2), beam(.8, .8, -.6, 1.1, .3, 2.8), P(lathe([[0, .9], [1.55, 0], [1.4, .1], [0, 1.3]], 9), STRAW, [.8, .55, .4], [.5, 0, .7])]),
    merge([...wallRing(2.4, 1.5), beam(0, .9, .5, .9, -.7, 3), beam(.3, .5, -.9, 1.4, .4, 3.4), P(G.rock, 0x5a4a42, [-.6, .2, .3], [0, 0, 0], .5)]),
    merge([...wallRing(.9, 2.5), P(lathe([[0, 1.4], [2.5, 0], [2.2, .3], [0, 1.9]], 11), STRAW, [-.4, 1.7, .2], [.28, 0, .3]), beam(1.7, 1, 1.5, .4, -.5, 2.6)])];
  [[0, -8.5, 0], [8.5, -5, 1], [10, 4.5, 2], [-9, -4, 2], [-8.5, 5.5, 1], [3, 9.5, 0]].forEach(([x, z, k], i) => { w.add(ruins[k], vx + x, vz + z, i * 1.9, 0, 1.12); w.circle(vx + x, vz + z, 2.3); });
  const bed = merge([P(G.box, 0xa8713c, [0, .25, 0], [0, 0, 0], [1.6, .3, 2.6]), P(G.box, 0xfff6e6, [0, .5, -.75], [0, 0, 0], [1.2, .22, .6]), P(G.box, 0x4aa8ff, [0, .47, .45], [0, 0, 0], [1.64, .2, 1.5]), P(G.box, 0xa8713c, [0, .7, -1.3], [0, 0, 0], [1.6, 1, .14])]);
  w.add(bed, vx, vz + .2, .785); w.circle(vx, vz, .9, { bed: true }).on = false;
  const bigKey = merge(moved(keyParts(0xffc62e, 1), [0, 2.05, 0], [0, 0, .25], 3)); // Key's calling cards, stuck in the ground
  for (const [x, z, r] of [[4.5, 1.5, .4], [-4.5, 1, 2.2], [1, 5.2, 4], [-3, -4.5, 5]]) { w.add(bigKey, vx + x, vz + z, r); w.circle(vx + x, vz + z, .5); }
  const fence = merge([P(G.cylL, 0xa8713c, [0, .5, 0], [0, 0, .12], [.1, 1.1, .1]), P(G.cylL, 0xa8713c, [1, .4, 0], [.2, 0, -.2], [.1, .9, .1]), P(G.box, 0xc28a50, [.5, .55, 0], [0, 0, .2], [1.3, .14, .07])]);
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + .1; if (i % 5 === 0) continue; w.add(fence, vx + Math.cos(a) * 13.4, vz + Math.sin(a) * 13.4, -a + 1.57); }
  w.smoke = [[0, -8.5], [8.5, -5], [-8.5, 5.5]].map(p => V(vx + p[0], 1.5, vz + p[1]));

  // --- star batteries and the spaceship
  const starGeo = merge([P(flatShape(Array.from({ length: 10 }, (_, i) => { const a = i / 10 * 6.283 + 1.571, r = i % 2 ? .3 : .68; return [Math.cos(a) * r, Math.sin(a) * r]; }), .2, .06), 0xffe04a), P(G.sph, INK, [-.11, .06, .17], [0, 0, 0], [.05, .1, .03], true), P(G.sph, INK, [.11, .06, .17], [0, 0, 0], [.05, .1, .03], true)]);
  const altar = merge([P(G.cyl, 0xb4bac2, [0, .2, 0], [0, 0, 0], [1.3, .4, 1.3]), P(G.cyl, 0x9aa0a8, [0, .55, 0], [0, 0, 0], [.8, .4, .8]), ...[0, 1, 2, 3].map(i => P(G.rock, 0x9aa0a8, [Math.cos(i * 1.57) * 2.6, .5, Math.sin(i * 1.57) * 2.6], [i, i, 0], [.4, .9, .4]))]);
  w.stars = SPOTS.stars.map(([x, z], i) => { w.add(altar, x, z, i); w.circle(x, z, 1.25); for (let k = 0; k < 4; k++) { const a = k * 1.57 - i; w.circle(x + Math.cos(a) * 2.6, z + Math.sin(a) * 2.6, .4); } const m = w.add(starGeo, x, z, .785, 1.75, 1.15); return { x, z, m, got: false }; });
  const sh = makeChar('ship'); sh.root.position.set(SPOTS.ship[0], 1.25, SPOTS.ship[1]); sh.root.rotation.y = .5; sh.root.scale.setScalar(1.35); w.group.add(sh.root); w.ship = sh; w.shipSolid = w.circle(SPOTS.ship[0], SPOTS.ship[1], 2);
  const pad = merge([P(G.cyl, 0xb4bac2, [0, .06, 0], [0, 0, 0], [3.6, .14, 3.6]), ...[0, 1, 2, 3, 4, 5].map(i => P(G.sph, 0xffe04a, [Math.cos(i * 1.047) * 3.2, .2, Math.sin(i * 1.047) * 3.2], [0, 0, 0], .2))]); w.add(pad, ...SPOTS.ship, 0, 0, 1, false);
  w.update = dt => { w.t += dt; w.uT.value += dt; w.stars.forEach((s, i) => { s.m.visible = !s.got; s.m.position.y = 1.85 + Math.sin(w.t * 2.4 + i) * .15; s.m.rotation.y = .785 + Math.sin(w.t * 1.5 + i) * .6; }); };
  return w;
}

// ---------- Castle ----------
// Every door has a colour and a symbol, so colours alone are never the only clue.
export const LOCKS = { gate: { c: 0xffc62e, s: '★', n: 'star' }, blue: { c: 0x3d8bff, s: '●', n: 'blue' }, red: { c: 0xff4438, s: '▲', n: 'red' }, green: { c: 0x35c552, s: '■', n: 'green' }, orange: { c: 0xff8c2b, s: '◆', n: 'orange' }, purple: { c: 0xa257ff, s: '♥', n: 'purple' }, throne: { c: 0x2b2233, s: '♛', n: 'crown' } };
export function symbolTexture(s, bg, fg = '#fffaf0') { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#17120f'; x.beginPath(); x.arc(64, 64, 62, 0, 7); x.fill(); x.fillStyle = bg; x.beginPath(); x.arc(64, 64, 53, 0, 7); x.fill(); x.fillStyle = fg; x.strokeStyle = '#17120f'; x.lineWidth = 9; x.lineJoin = 'round'; x.font = 'bold 74px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.strokeText(s, 64, 68); x.fillText(s, 64, 68); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
export const hex = c => '#' + c.toString(16).padStart(6, '0');

export function buildCastle() {
  const w = new Place(), R = rng(5); w.kind = 'castle'; w.bounds = [-27.5, -65.5, 27.5, 21.5]; w.uT = { value: 0 };
  const GO = 0xffc83a, GO2 = 0xf2a81d, GO3 = 0xffe08a;
  const mat = toonMat({ vc: false });
  mat.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vW; float hs(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 4375.5); }')
      .replace('#include <color_fragment>', `#include <color_fragment>
      { vec3 c; vec2 q = vW / 2.0, f = abs(fract(q) - .5), id = floor(q); float ch = mod(id.x + id.y, 2.0);
        if (vW.y > 0.0) { c = mix(vec3(.50, .80, .28), vec3(.58, .86, .34), ch); if (abs(vW.x) < 2.2) c = mix(vec3(1.0, .86, .50), vec3(1.0, .80, .38), ch); if (abs(abs(vW.x) - 2.2) < .07) c = vec3(.08); }
        else { c = mix(vec3(1.0, .80, .30), vec3(1.0, .88, .52), ch); if (hs(id) > .93) c = vec3(1.0, .70, .20); if (max(f.x, f.y) > .475) c = vec3(.62, .36, .08);
          if (vW.y < -36.5 && abs(vW.x) < 2.6) { c = vec3(.82, .12, .23); if (abs(vW.x) > 2.2) c = vec3(1.0, .82, .3); if (abs(abs(vW.x) - 2.6) < .07 || abs(abs(vW.x) - 2.2) < .05) c = vec3(.08); } }
        diffuseColor.rgb = pow(c, vec3(2.0)); }`);
  };
  mat.customProgramCacheKey = () => 'castle';
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(56.6, 88).rotateX(-Math.PI / 2), mat); fl.position.set(0, 0, -22); fl.receiveShadow = true; w.group.add(fl);
  const cloud = merge([P(G.sph, 0xffffff, [0, 0, 0], [0, 0, 0], [4, 1.6, 3]), P(G.sph, 0xffffff, [3, .3, 1], [0, 0, 0], [3, 1.4, 2.4]), P(G.sph, 0xffffff, [-3, .1, .6], [0, 0, 0], [2.8, 1.2, 2.2])]);
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283; w.add(cloud, Math.cos(a) * (37 + R() * 9), -22 + Math.sin(a) * (53 + R() * 9), a, -3.4 - R() * 2, 1 + R() * .6, false); }

  // walls with openings; [axis, position, from, to, doors[], height]
  const parts = []; const T = .5;
  const wall = (ax, at, a, b, doors, h) => { let s = a; for (const d of [...doors.map(d => [d - 1.7, d + 1.7]), [b, b]]) { const l = d[0] - s; if (l > .1) { const m = s + l / 2; const seg = (o, y, hh, th, c) => ax === 'x' ? P(G.box, c, [at, y, m], [0, 0, 0], [th, hh, l]) : P(G.box, c, [m, y, at], [0, 0, 0], [l, hh, th]);
      parts.push([ax === 'x' ? at : m, ax === 'x' ? m : at, [seg(0, h / 2, h, T * 2, GO), seg(0, .2, .4, T * 2 + .16, GO2), seg(0, h + .08, .22, T * 2 + .2, GO3), ...Array.from({ length: Math.floor(l / 1.5) }, (_, i) => { const p = s + (i + .5) * l / Math.floor(l / 1.5); return ax === 'x' ? P(G.box, GO, [at, h + .4, p], [0, 0, 0], [T * 2, .5, .72]) : P(G.box, GO, [p, h + .4, at], [0, 0, 0], [.72, .5, T * 2]); })]]);
      ax === 'x' ? w.box(at - T, s, at + T, d[0]) : w.box(s, at - T, d[0], at + T); } s = d[1]; } };
  const H = 1.9, HO = 3.4;
  wall('z', 0, -28, 28, [0], 2.4); wall('z', -18, -28, 28, [0], H); wall('z', -36, -28, 28, [0], 2.4);
  wall('x', -10, -18, 0, [-9], H); wall('x', -10, -36, -18, [-27], H); wall('x', 10, -18, 0, [-9], H); wall('x', 10, -36, -18, [-27], H);
  wall('x', -28, -36, 0, [], HO); wall('x', 28, -36, 0, [], 1.3); wall('x', -16, 0, 22, [], 1.6); wall('x', 16, 0, 22, [], 1); wall('z', 22, -16, 16, [], .8); wall('x', -18, -66, -36, [], HO); wall('x', 18, -66, -36, [], 1.3); wall('z', -66, -18, 18, [], HO);
  for (const [, , ps] of parts) { const m = inked(merge(ps), { fade: true }); w.group.add(m); }
  const tower = merge([P(G.cyl, GO, [0, 2.4, 0], [0, 0, 0], [1.5, 4.8, 1.5]), P(G.cyl, GO3, [0, 4.8, 0], [0, 0, 0], [1.75, .4, 1.75]), P(G.cone, 0xd21f3c, [0, 6.2, 0], [0, 0, 0], [1.9, 2.6, 1.9]), P(G.sph, GO3, [0, 7.6, 0], [0, 0, 0], .24), P(G.cyl, INK, [0, 3.4, 1.42], [1.57, 0, 0], [.26, .2, .26], true), P(G.box, INK, [0, 2.95, 1.46], [0, 0, 0], [.2, .7, .16], true)]);
  for (const [x, z] of [[-28, 0], [-16, 22], [-28, -36], [-18, -66], [18, -66], [-28, -18], [28, -36], [28, 0]]) { w.add(tower, x, z, .785); w.circle(x, z, 1.5); }
  // decoy doors on the walls: the rats burst out of these
  const decoy = merge([P(G.box, 0x8a4b22, [0, 1.05, 0], [0, 0, 0], [1.4, 2.1, .14]), P(G.box, GO3, [-.78, 1.1, 0], [0, 0, 0], [.18, 2.3, .22]), P(G.box, GO3, [.78, 1.1, 0], [0, 0, 0], [.18, 2.3, .22]), P(G.box, GO3, [0, 2.25, 0], [0, 0, 0], [1.75, .2, .24]), P(G.cyl, INK, [.4, 1.15, .08], [1.57, 0, 0], [.09, .06, .09], true), P(G.box, INK, [.4, .97, .08], [0, 0, 0], [.06, .26, .06], true)]);
  w.holes = [];
  const hole = (x, z, r) => { w.add(decoy, x, z, r); w.holes.push([x + Math.sin(r) * 1.2, z + Math.cos(r) * 1.2]); };
  for (const z of [-5, -14, -23, -32]) hole(-27.4, z, 1.57); for (const x of [-24, -14, 14, 24]) { hole(x, -17.4 - 0, 0); hole(x, -35.4, 0); } for (const x of [-6, 6]) { hole(x, -17.4, 0); hole(x, -35.4, 0); } for (const z of [-42, -50, -58]) hole(-17.4, z, 1.57); for (const x of [-13, -8, 8, 13]) hole(x, -65.4, 0); for (const z of [-4, -14]) hole(10.6, z, 1.57); for (const z of [-22, -32]) { hole(10.6, z, 1.57); hole(-9.4, z, 1.57); }

  // locked doors
  const leaf = merge([P(G.box, 0xffffff, [0, 1.35, 0], [0, 0, 0], [3.3, 2.7, .34])]), frame = merge([P(G.box, GO3, [-1.95, 1.7, 0], [0, 0, 0], [.6, 3.4, 1.3]), P(G.box, GO3, [1.95, 1.7, 0], [0, 0, 0], [.6, 3.4, 1.3]), P(G.box, GO3, [0, 3.2, 0], [0, 0, 0], [4.5, .55, 1.3]), P(G.sph, GO, [-1.95, 3.6, 0], [0, 0, 0], .34), P(G.sph, GO, [1.95, 3.6, 0], [0, 0, 0], .34)]);
  w.doors = [['gate', 0, 0, 0], ['red', -10, -9, 1], ['blue', 10, -9, 1], ['green', 0, -18, 0], ['purple', -10, -27, 1], ['orange', 10, -27, 1], ['throne', 0, -36, 0]].map(([id, x, z, v]) => {
    const L = LOCKS[id], g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = v ? 1.571 : 0; w.group.add(g); const f = inked(frame, { fade: true }); g.add(f);
    const lf = inked(leaf.clone(), { fade: true }); lf.material = toonMat({ color: L.c, fade: true }); g.add(lf); const tex = symbolTexture(L.s, hex(L.c));
    for (const s of [1, -1]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: tex, transparent: true })); p.position.set(0, 1.45, s * .19); if (s < 0) p.rotation.y = Math.PI; lf.add(p); }
    const top = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true })); top.position.set(0, 4.35, 0); top.scale.setScalar(1.1); g.add(top);
    return { id, x, z, v, leaf: lf, top, open: false, k: 0, box: v ? w.box(x - .4, z - 1.7, x + .4, z + 1.7) : w.box(x - 1.7, z - .4, x + 1.7, z + .4) }; });

  // key trees
  w.trees = [['gate', -9, 9], ['gate', 9, 7], ['gate', -10, 17], ['gate', 10, 16], ['blue', -6.5, -4.5], ['red', 21, -9], ['green', -20, -10], ['orange', 6.5, -31.5], ['purple', 21, -28], ['throne', -20, -27]].map(([id, x, z], n) => {
    const L = LOCKS[id], c = id === 'throne' ? 0xd9b8ff : L.c, ps = [P(strand([[0, -.1, 0], [.08, .8, 0], [0, 1.7, 0]], .34, .22, 5, 8), 0xb8752c), P(G.ico, 0x57c94a, [0, 2.7, 0], [0, 0, 0], [1.35, 1.1, 1.35]), P(G.ico, 0x7be05a, [.5, 3.2, .3], [1, 0, 0], .85), P(G.ico, 0x3fae3a, [-.6, 2.4, .4], [0, 1, 0], .85), P(G.cyl, GO3, [0, .12, 0], [0, 0, 0], [.9, .3, .9])];
    for (let i = 0; i < 18; i++) { const a = i * 2.4, y = 2.15 + (i % 5) * .3, r = y > 2.9 ? 1.32 : 1.52; ps.push(...moved(keyParts(i % 2 ? c : GO, .72), [Math.cos(a) * r, y, Math.sin(a) * r], [0, -a + 1.57, 0])); }
    const m = w.add(merge(ps), x, z, 0); w.circle(x, z, .75); return { id, x, z, m, kicks: 0, shake: 0, n }; });
  const col = merge([P(G.cyl, GO3, [0, 1.6, 0], [0, 0, 0], [.42, 3.2, .42]), P(G.cyl, GO2, [0, .15, 0], [0, 0, 0], [.62, .3, .62]), P(G.cyl, GO2, [0, 3.2, 0], [0, 0, 0], [.62, .3, .62]), P(G.sph, 0xff6a3c, [0, 3.6, 0], [0, 0, 0], [.26, .4, .26])]);
  for (const [x, z] of [[-6, -13], [6, -13], [-6, -23], [6, -23], [-11, -42], [11, -42], [-11, -52], [11, -52], [-15, -62], [15, -62]]) { w.add(col, x, z); w.circle(x, z, .5); }
  const vase = merge([P(lathe([[0, 0], [.3, 0], [.5, .4], [.3, .85], [.4, 1], [0, .95]], 12), 0x3d8bff), P(G.ico, 0x57c94a, [0, 1.25, 0], [0, 0, 0], .45), P(G.sphL, 0xff5c7a, [.2, 1.55, .25], [0, 0, 0], .13)]);
  for (const [x, z] of [[-25, -3], [25, -15], [14, -4], [-13, -34], [25, -34], [-13, 3], [13, 3], [-3.6, 2.2], [3.6, 2.2]]) { w.add(vase, x, z); w.circle(x, z, .5); }
  const throne = merge([P(G.box, GO2, [0, .25, 0], [0, 0, 0], [6, .5, 4]), P(G.box, GO, [0, .7, -.3], [0, 0, 0], [4.2, .5, 3]), P(G.box, 0xd21f3c, [0, 1.35, -.6], [0, 0, 0], [2.2, .8, 1.8]), P(G.box, GO3, [0, 2.8, -1.6], [0, 0, 0], [2.6, 3.8, .4]), P(G.box, GO3, [-1.25, 1.7, -.6], [0, 0, 0], [.35, 1.3, 1.9]), P(G.box, GO3, [1.25, 1.7, -.6], [0, 0, 0], [.35, 1.3, 1.9]), ...moved(keyParts(GO2, 1.6), [0, 5.9, -1.6])]);
  w.add(throne, 0, -62.4); w.throneSolid = w.box(-3, -64.6, 3, -60.4);
  const sh = makeChar('ship'); sh.root.position.set(0, 1.3, 18.4); sh.root.rotation.y = Math.PI; w.group.add(sh.root); w.circle(0, 18.6, 1.9);
  w.update = dt => { w.t += dt; for (const d of w.doors) { d.k += ((d.open ? 1 : 0) - d.k) * Math.min(1, dt * 5); d.leaf.position.y = -d.k * 2.9; d.leaf.visible = d.k < .97; d.top.visible = !d.open; d.top.position.y = 4.35 + Math.sin(w.t * 3 + d.x) * .12; } for (const t of w.trees) { t.shake = Math.max(0, t.shake - dt * 2); t.m.rotation.z = Math.sin(w.t * 38) * t.shake * .13; } };
  return w;
}
export const ROOMS = [['garden', -16, 0, 16, 22], ['hall1', -10, -18, 10, 0], ['L1', -28, -18, -10, 0], ['R1', 10, -18, 28, 0], ['hall2', -10, -36, 10, -18], ['L2', -28, -36, -10, -18], ['R2', 10, -36, 28, -18], ['throne', -18, -66, 18, -36]];
export const RATS = { hall1: 'AAA', R1: 'AAB', L1: 'AAAA', hall2: 'ABB', R2: 'BBB', L2: 'BBAA' };
export const roomAt = (x, z) => (ROOMS.find(r => x > r[1] && x < r[3] && z > r[2] && z < r[4]) || [''])[0];
