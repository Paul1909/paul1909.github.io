// Drawing kit: soft shapes melted together (signed distance fields turned into meshes),
// pen lines laid onto their surface, and the marker-pen + ink-outline materials.
import * as THREE from './three.min.js';
THREE.ColorManagement.enabled = false;
export const PAPER = [0.957, 0.945, 0.922], INK = [0.09, 0.075, 0.08];
export const rgb = h => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255];
const V = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- shapes ----------
// Each prim: signed distance, colour [r,g,b,marker], bone index, k = how softly it melts into the rest.
const bb = (...q) => { const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (const [p, r] of q) for (let i = 0; i < 3; i++) { const e = r.length ? r[i] : r; lo[i] = Math.min(lo[i], p[i] - e); hi[i] = Math.max(hi[i], p[i] + e); } return { lo, hi }; };
export function cap(a, b, ra, rb, col, o = {}) { // tapered limb; flat < 1 squashes it in depth (ears, wings)
  const bx = b[0] - a[0], by = b[1] - a[1], f = o.flat || 1, bz = (b[2] - a[2]) / f, L = bx * bx + by * by + bz * bz || 1e-6;
  return { ...bb([a, ra], [b, rb]), col, bone: o.bone || 0, k: o.k ?? .08, pts: [[...a, ra], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, (ra + rb) / 2], [...b, rb]],
    d(x, y, z) { x -= a[0]; y -= a[1]; z = (z - a[2]) / f; let h = (x * bx + y * by + z * bz) / L; h = h < 0 ? 0 : h > 1 ? 1 : h; const X = x - bx * h, Y = y - by * h, Z = z - bz * h; return (Math.sqrt(X * X + Y * Y + Z * Z) - ra - (rb - ra) * h) * (f < 1 ? .5 + f / 2 : 1); } };
}
export function egg(c, r, col, o = {}) {
  const ca = Math.cos(o.rot || 0), sa = Math.sin(o.rot || 0), m = Math.max(...r);
  return { ...bb([c, m]), col, bone: o.bone || 0, k: o.k ?? .08, pts: [[...c, (r[0] + r[1]) / 2]],
    d(x, y, z) { x -= c[0]; y -= c[1]; z -= c[2]; const X = (x * ca + y * sa) / r[0], Y = (y * ca - x * sa) / r[1], Z = z / r[2], k0 = Math.sqrt(X * X + Y * Y + Z * Z), a = X / r[0], b = Y / r[1], d = Z / r[2], k1 = Math.sqrt(a * a + b * b + d * d); return k1 < 1e-5 ? -Math.min(...r) : k0 * (k0 - 1) / k1; } };
}
export const limb = (pts, rs, col, o) => pts.slice(1).map((p, i) => cap(pts[i], p, rs[i], rs[i + 1], col, o));
export function blend(prims) {
  prims = prims.flat();
  const f = (x, y, z) => { let d = 1e9; for (const p of prims) { const e = p.d(x, y, z), k = p.k, h = k - Math.abs(d - e); d = Math.min(d, e); if (h > 0 && d < 1e8) d -= h * h / (4 * k); } return d; };
  f.prims = prims; return f;
}
export function gradient(f, x, y, z, e = .004) { const g = V(f(x + e, y, z) - f(x - e, y, z), f(x, y + e, z) - f(x, y - e, z), f(x, y, z + e) - f(x, y, z - e)); return g.normalize(); }

// ---------- geometry pot: everything of one object ends up in a single mesh ----------
export class Pot {
  constructor() { this.pos = []; this.nor = []; this.sn = []; this.col = []; this.bw = []; this.idx = []; this.weigh = null; }
  get n() { return this.pos.length / 3; }
  v(p, n, s, c) { this.pos.push(p.x, p.y, p.z); this.nor.push(n.x, n.y, n.z); this.sn.push(s.x, s.y, s.z); this.col.push(c[0], c[1], c[2], c[3] || 0); const w = this.weigh ? this.weigh(p) : [1, 0, 0, 0]; this.bw.push(...w); }
  add(geo, c, outline = true, m = null) { // any three.js geometry
    const g = geo, b = this.n, p = g.attributes.position, n = g.attributes.normal, a = V(), q = V(), z = V(0, 0, 0), nm = m && new THREE.Matrix3().getNormalMatrix(m);
    for (let i = 0; i < p.count; i++) { a.fromBufferAttribute(p, i); q.fromBufferAttribute(n, i); if (m) { a.applyMatrix4(m); q.applyMatrix3(nm).normalize(); } this.v(a, q, outline ? q : z, c); }
    const ix = g.index ? g.index.array : [...Array(p.count).keys()]; for (const i of ix) this.idx.push(b + i);
  }
  build() { const g = new THREE.BufferGeometry(), F = THREE.Float32BufferAttribute; g.setAttribute('position', new F(this.pos, 3)); g.setAttribute('normal', new F(this.nor, 3)); g.setAttribute('sn', new F(this.sn, 3)); g.setAttribute('col', new F(this.col, 4)); g.setAttribute('bw', new F(this.bw, 4)); g.setIndex(this.idx); g.computeBoundingSphere(); return g; }
}

// Surface nets: turns a distance field into a smooth mesh.
export function skin(pot, f, lo, hi, cell, colour, skip = true) {
  const N = [0, 1, 2].map(i => Math.ceil((hi[i] - lo[i]) / cell) + 1), [nx, ny, nz] = N, D = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  const B = 4, far = cell * B * .9; // blocks far from the surface are filled without looking closer
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
    const c = f(lo[0] + (i + 1.5) * cell, lo[1] + (j + 1.5) * cell, lo[2] + (k + 1.5) * cell), full = !skip || Math.abs(c) < far;
    for (let c2 = k; c2 < Math.min(k + B, nz); c2++) for (let b = j; b < Math.min(j + B, ny); b++) for (let a = i; a < Math.min(i + B, nx); a++) D[id(a, b, c2)] = full ? f(lo[0] + a * cell, lo[1] + b * cell, lo[2] + c2 * cell) : c;
  }
  const at = new Int32Array(nx * ny * nz).fill(-1), e = [0, 0, 0];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let n = 0; e[0] = e[1] = e[2] = 0;
    for (let q = 0; q < 12; q++) { const ax = q >> 2, u = q & 1, v = q >> 1 & 1, o = ax === 0 ? [0, u, v] : ax === 1 ? [u, 0, v] : [u, v, 0], a = D[id(i + o[0], j + o[1], k + o[2])], o2 = [...o]; o2[ax] = 1; const b = D[id(i + o2[0], j + o2[1], k + o2[2])];
      if (a < 0 !== b < 0) { const t = a / (a - b); n++; for (let m = 0; m < 3; m++) e[m] += m === ax ? t : o[m]; } }
    if (!n) continue;
    let x = lo[0] + (i + e[0] / n) * cell, y = lo[1] + (j + e[1] / n) * cell, z = lo[2] + (k + e[2] / n) * cell, g = gradient(f, x, y, z);
    for (let s = 0; s < 2; s++) { const d = Math.max(-cell * .5, Math.min(cell * .5, f(x, y, z))); x -= g.x * d; y -= g.y * d; z -= g.z * d; }
    g = gradient(f, x, y, z); at[id(i, j, k)] = pot.n; pot.v(V(x, y, z), g, g, colour(x, y, z));
  }
  const quad = (a, b, c, d, flip) => flip ? pot.idx.push(a, c, b, a, d, c) : pot.idx.push(a, b, c, a, c, d);
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const a = D[id(i, j, k)] < 0;
    if (a !== D[id(i + 1, j, k)] < 0) quad(at[id(i, j - 1, k - 1)], at[id(i, j, k - 1)], at[id(i, j, k)], at[id(i, j - 1, k)], !a);
    if (a !== D[id(i, j + 1, k)] < 0) quad(at[id(i - 1, j, k - 1)], at[id(i - 1, j, k)], at[id(i, j, k)], at[id(i, j, k - 1)], !a);
    if (a !== D[id(i, j, k + 1)] < 0) quad(at[id(i - 1, j - 1, k)], at[id(i, j - 1, k)], at[id(i, j, k)], at[id(i - 1, j, k)], !a);
  }
}
// Follow a ray from outside until it touches the shape.
export function land(f, o, dir, max = 12, step = .8) { let t = 0; for (let i = 0; i < 160; i++) { const d = f(o.x + dir.x * t, o.y + dir.y * t, o.z + dir.z * t); if (d < .002) break; t += d * step; if (t > max) return null; } return o.clone().addScaledVector(dir, t); }

// Tapered tube through points.
export function strand(pts, r, seg = 0, rad = 6) {
  pts = pts.map(p => p.isVector3 ? p : V(...p)); seg = seg || Math.max(4, pts.length * 4); const c = new THREE.CatmullRomCurve3(pts), t = new THREE.TubeGeometry(c, seg, 1, rad, false), p = t.attributes.position, v = V(), o = V(), rr = typeof r === 'function' ? r : f => r * (.45 + .55 * Math.min(1, 6 * Math.min(f, 1 - f)));
  for (let i = 0; i <= seg; i++) { c.getPointAt(i / seg, o); for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j; v.fromBufferAttribute(p, k).sub(o).multiplyScalar(rr(i / seg)).add(o); p.setXYZ(k, v.x, v.y, v.z); } }
  return t;
}
// Pen line on a surface. pts are [x,y] seen from direction "from" (default: the front, +z).
export function pen(pot, f, pts, r = .015, o = {}) {
  const dir = V(...(o.dir || [0, 0, -1])).normalize(), up = V(0, 1, 0), side = V().crossVectors(dir, up).normalize(), u2 = V().crossVectors(side, dir), c = V(...(o.at || [0, 0, 0]));
  const fine = pts.length > 2 ? new THREE.CatmullRomCurve3(pts.map(p => V(p[0], p[1], 0)), !!o.loop).getPoints(pts.length * 3) : pts.map(p => V(p[0], p[1], 0)), out = [];
  for (const p of fine) { const s = c.clone().addScaledVector(side, p.x).addScaledVector(u2, p.y).addScaledVector(dir, -(o.back || 6)), h = land(f, s, dir, 14, o.step); if (h && !(o.lim && h.clone().sub(c).dot(dir) > o.lim)) out.push(h); }
  const runs = [[]]; out.forEach((h, i) => { if (i && h.distanceTo(out[i - 1]) > .3 + .9 * fine[Math.min(i, fine.length - 1)].distanceTo(fine[i - 1]) * 2) runs.push([]); runs.at(-1).push(h); }); // no threads across gaps
  for (const q of runs) if (q.length > 1) pot.add(strand(q, r, q.length * 2, 5), o.col || INK, false);
}
// Coloured blob on a surface (spots, eyes, noses), with a pen line around it.
export function spot(pot, f, at, dir, rx, ry, col, line = .012, rot = 0) {
  dir = V(...dir).normalize(); const up = Math.abs(dir.y) > .9 ? V(1, 0, 0) : V(0, 1, 0), side = V().crossVectors(dir, up).normalize(), u2 = V().crossVectors(side, dir), c = V(...at), b = pot.n, z = V(0, 0, 0), rim = [], n = 14;
  for (let q = 0; q <= 2; q++) for (let i = 0; i < (q ? n : 1); i++) {
    const a = i / n * 6.283, w = q / 2 * (1 + .07 * Math.sin(a * 3 + at[0] * 40)), x0 = Math.cos(a) * rx * w, y0 = Math.sin(a) * ry * w, x = x0 * Math.cos(rot) - y0 * Math.sin(rot), y = x0 * Math.sin(rot) + y0 * Math.cos(rot);
    const s = c.clone().addScaledVector(side, x).addScaledVector(u2, y).addScaledVector(dir, -3), h = land(f, s, dir, 9) || c.clone(), g = gradient(f, h.x, h.y, h.z); h.addScaledVector(g, .006); pot.v(h, g, z, col); if (q === 2) rim.push(h.clone());
  }
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; pot.idx.push(b, b + 1 + i, b + 1 + j, b + 1 + i, b + 1 + n + j, b + 1 + j, b + 1 + i, b + 1 + n + i, b + 1 + n + j); }
  if (line) { rim.push(rim[0].clone()); pot.add(strand(rim, () => line, 28, 5), INK, false); }
}

// ---------- marker pen ----------
function hatchTexture() {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  x.fillStyle = '#000'; x.fillRect(0, 0, S, S); x.lineCap = 'round';
  for (let i = 0; i < 150; i++) { const X = i / 150 * S + (R() - .5) * 7, y = R() * S, l = S * (.35 + R() * .5), g = 165 + R() * 90 | 0, lean = (R() - .5) * 16; x.strokeStyle = `rgba(${g},${g},${g},.8)`; x.lineWidth = 3.2 + R() * 5;
    for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { x.beginPath(); x.moveTo(X + dx, y + dy); x.quadraticCurveTo(X + dx + lean, y + dy + l / 2, X + dx + lean * .4, y + dy + l); x.stroke(); } }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; t.colorSpace = THREE.NoColorSpace; return t;
}
export const U = { uHatch: { value: null }, uTime: { value: 0 }, uBoil: { value: 0 }, uSun: { value: new THREE.Vector3() }, uTap: { value: new THREE.Vector3(0, 99, 0) }, uTapT: { value: 9 }, uPx: { value: .002 } };
const rest = () => [0, 1, 2, 3].map(() => new THREE.Matrix4());
const VERT = `attribute vec3 sn; attribute vec4 col, bw; uniform mat4 uB[4]; uniform float uTime, uTapT; uniform vec3 uTap;
varying vec3 vP, vN, vW, vO; varying vec4 vC;
#ifdef LEAF
attribute vec4 leaf;
vec3 sway(vec3 w, vec3 c) { float d = distance(c, uTap), t = uTapT - d * .11, k = t > 0. ? exp(-t * 2.6) * sin(t * 11.) * exp(-d * .22) : 0.; return w + normalize(c - vec3(-.2, 12., 0.)) * (k * .42 + sin(uTime * 1.3 + leaf.x * 6.3 + c.x * .8) * .018); }
#endif
`;
const MOVE = `mat4 m = uB[0] * bw.x + uB[1] * bw.y + uB[2] * bw.z + uB[3] * bw.w; vec4 p = m * vec4(position, 1.); vec3 n = mat3(m) * NN;
#ifdef LEAF
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n; vec3 c0 = instanceMatrix[3].xyz; p.xyz = sway(p.xyz, c0);
#endif
`;
export function marker({ scale = 1, gap = .9, leaf = false, cave = false, turn = .45, bones = rest() } = {}) {
  return new THREE.ShaderMaterial({ defines: { ...(leaf && { LEAF: 1 }), ...(cave && { CAVE: 1 }) }, uniforms: { ...U, uB: { value: bones }, uS: { value: scale }, uTurn: { value: turn }, uGap: { value: gap }, uCave: { value: cave || [] } },
    vertexShader: VERT + ` void main() { ${MOVE.replace('NN', 'normal')} vP = position; vO = normal; vN = normalize(mat3(modelMatrix) * n); vec4 w = modelMatrix * p; vW = w.xyz; vC = col;
    #ifdef LEAF
      vC.rgb *= leaf.y; vP += leaf.x * 7.;
    #endif
    gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform vec3 uSun; uniform sampler2D uHatch; uniform float uS, uGap, uTurn; varying vec3 vP, vN, vW, vO; varying vec4 vC;
    #ifdef CAVE
      uniform vec4 uCave[4];
    #endif
    float hatch(float s, float turn) { vec3 a = pow(abs(normalize(vO)), vec3(6.)); a /= a.x + a.y + a.z; mat2 r = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)); vec3 q = vP * s; return texture2D(uHatch, r * q.zy).r * a.x + texture2D(uHatch, r * q.xz).r * a.y + texture2D(uHatch, r * q.xy).r * a.z; }
    void main() { vec3 N = normalize(vN), paper = vec3(.957, .945, .922); vec4 c = vC;
      #ifdef CAVE
        for (int i = 0; i < 2; i++) if (length((vP - uCave[i * 2].xyz) / uCave[i * 2 + 1].xyz) < 1.015) c = vec4(.085, .075, .085, .95);
      #endif
      float h = hatch(uS, uTurn), g = c.a * uGap; vec3 L = uSun; vec3 col = mix(c.rgb, mix(paper, c.rgb, smoothstep(.10, .62, h)), g);
      col = mix(col, col * (.86 + .2 * h), step(.01, g));
      float l = dot(N, L), h2 = hatch(uS * 1.35, -.6), sh = smoothstep(.14, -.14, l + (h2 - .62) * .55);
      float deep = smoothstep(-.35, -.75, l + (h - .6) * .4);
      col *= mix(vec3(1.), vec3(.79, .785, .83), sh * .9); col *= mix(vec3(1.), vec3(.86, .85, .9), deep);
      col *= .93 + .07 * smoothstep(0., 2.2, vW.y);
      #ifdef LEAF
        col = mix(col, vec3(1.), .25); float e = normalize(vO).z + .05 * sin(atan(vO.y, vO.x) * 3. + vP.x), w = fwidth(e) + .02; col = mix(vec3(.09, .075, .08), col, smoothstep(.38 - w, .38 + w, e));
      #endif
      gl_FragColor = vec4(col, 1.); }` });
}
export function ink({ w = .03, leaf = false, col = INK, bones = rest() } = {}) {
  return new THREE.ShaderMaterial({ side: THREE.BackSide, defines: leaf ? { LEAF: 1 } : {}, uniforms: { ...U, uB: { value: bones }, uW: { value: w }, uInk: { value: col } },
    vertexShader: VERT + ` uniform float uW, uBoil, uPx; void main() { ${MOVE.replace('NN', 'sn')} vec4 mv = modelViewMatrix * p; vec3 k = normalMatrix * n; float L = length(k);
      float j = 1. + .32 * sin(dot(position, vec3(9., 7., 8.)) / (uW * 14.) + uBoil * 2.4);
      if (L > .001) mv.xyz += k / L * max(uW, -mv.z * uPx) * j; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: 'uniform vec3 uInk; void main() { gl_FragColor = vec4(uInk, 1.); }' });
}
export function setup(renderer) { U.uHatch.value = hatchTexture(); renderer.outputColorSpace = THREE.LinearSRGBColorSpace; }
export function inked(geo, o = {}) { const g = new THREE.Group(), m = new THREE.Mesh(geo, marker(o)), k = new THREE.Mesh(geo, ink(o)); g.add(m, k); return g; }
export { THREE, V };
