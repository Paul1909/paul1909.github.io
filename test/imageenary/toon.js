// Toon shading + ink outlines. Everything in the game is built from simple shapes merged here.
import * as THREE from './three.min.js';
export { THREE };
export const INK = 0x17120f;

const g = new THREE.DataTexture(new Uint8Array([120, 190, 255]), 3, 1, THREE.RedFormat);
g.minFilter = g.magFilter = THREE.NearestFilter; g.needsUpdate = true;

// Shared uniforms: scenery between the camera and the hero is dotted away inside a circle.
export const U = { uHero: { value: new THREE.Vector3(0, 0, -1) }, uFadeR: { value: 1 }, uW: { value: 0.035 }, uPersp: { value: 0 } };
const FADE_PARS = 'uniform vec3 uHero; uniform float uFadeR;';
const FADE = `if (gl_FragCoord.z < uHero.z) { float fd = distance(gl_FragCoord.xy, uHero.xy) / uFadeR;
  if (fd < 1.0) { vec2 q = mod(floor(gl_FragCoord.xy / 2.0), 2.0); float th = (q.x * 2.0 + abs(q.x - q.y) + .5) / 4.0; if (th > fd * fd * fd - .05) discard; } }`;

export function toonMat({ color = 0xffffff, vc = true, fade = false, map = null, side = THREE.FrontSide, emissive = 0, transparent = false, opacity = 1 } = {}) {
  const m = new THREE.MeshToonMaterial({ color, vertexColors: vc, gradientMap: g, map, side, emissive, transparent, opacity });
  if (fade) {
    m.onBeforeCompile = s => {
      s.uniforms.uHero = U.uHero; s.uniforms.uFadeR = U.uFadeR;
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + FADE_PARS).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n' + FADE);
    };
    m.customProgramCacheKey = () => 'fade';
  }
  return m;
}
export function inkMat({ fade = false, color = INK, w = 1 } = {}) {
  return new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { uHero: U.uHero, uFadeR: U.uFadeR, uW: U.uW, uPersp: U.uPersp, uC: { value: new THREE.Color(color) }, uK: { value: w } },
    vertexShader: `attribute vec3 sn; uniform float uW, uPersp, uK; void main() {
      vec4 p = vec4(position, 1.0); vec3 n = sn;
      #ifdef USE_INSTANCING
        p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
      #endif
      vec4 mv = modelViewMatrix * p; n = normalMatrix * n; float l = length(n);
      if (l > .001) mv.xyz += n / l * uW * uK * mix(1.0, clamp(-mv.z * .07, .5, 6.0), uPersp);
      gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 uC; ${FADE_PARS} void main() { ${fade ? FADE.replace('uHero.z', 'uHero.z + .035') : ''} gl_FragColor = vec4(uC, 1.0); 
      #include <colorspace_fragment>
    }`,
  });
}
export const MAT = { toon: toonMat(), ink: inkMat(), toonF: toonMat({ fade: true }), inkF: inkMat({ fade: true }),
  flash: new THREE.MeshBasicMaterial({ color: 0xffffff }), hurt: new THREE.MeshBasicMaterial({ color: 0xff6a5a }) };

const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler();
// One part: geometry, colour, position, rotation, scale. flat = no outline around it.
export function P(geo, color, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1], flat = false) {
  if (typeof s === 'number') s = [s, s, s];
  return { geo, color, m: new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...s)), flat };
}
export const moved = (parts, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => {
  const k = P(null, 0, p, r, s).m; return parts.map(q => ({ ...q, m: k.clone().multiply(q.m) }));
};
export function merge(parts) {
  const pos = [], nor = [], col = [], sn = [], c = new THREE.Color(), v = new THREE.Vector3(), nm = new THREE.Matrix3();
  for (const q of parts) {
    const ge = q.geo.index ? q.geo.toNonIndexed() : q.geo, p = ge.attributes.position, n = ge.attributes.normal, n0 = pos.length / 3;
    nm.getNormalMatrix(q.m); const flip = q.m.determinant() < 0; c.set(q.color); const sum = new Map(), keys = [];
    for (let i = 0; i < p.count; i++) {
      const j = flip ? i - i % 3 + [0, 2, 1][i % 3] : i;
      v.fromBufferAttribute(p, j).applyMatrix4(q.m); pos.push(v.x, v.y, v.z);
      const k = (v.x * 500 | 0) + ',' + (v.y * 500 | 0) + ',' + (v.z * 500 | 0); keys.push(k);
      v.fromBufferAttribute(n, j).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z);
      const s = sum.get(k); if (s) s.add(v); else sum.set(k, v.clone());
      if (q.grad) { const t = q.grad(pos[pos.length - 2]); col.push(c.r * t, c.g * t, c.b * t); } else col.push(c.r, c.g, c.b);
    }
    for (let i = 0; i < p.count; i++) { const s = sum.get(keys[i]); if (q.flat) sn.push(0, 0, 0); else { const l = s.length() || 1; sn.push(s.x / l, s.y / l, s.z / l); } }
  }
  const o = new THREE.BufferGeometry();
  o.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  o.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); o.setAttribute('sn', new THREE.Float32BufferAttribute(sn, 3));
  o.computeBoundingSphere(); return o;
}
export function inked(geo, { fade = false, cast = true, receive = true } = {}) {
  const m = new THREE.Mesh(geo, fade ? MAT.toonF : MAT.toon), o = new THREE.Mesh(geo, fade ? MAT.inkF : MAT.ink);
  m.castShadow = cast; m.receiveShadow = receive; m.add(o); return m;
}
// Tapered curved tube through points: hair, tails, whiskers, grass.
export function strand(pts, r0, r1, seg = 8, rad = 5) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), t = new THREE.TubeGeometry(c, seg, 1, rad, false), p = t.attributes.position, v = new THREE.Vector3(), o = new THREE.Vector3();
  for (let i = 0; i <= seg; i++) { c.getPointAt(i / seg, o); const f = i / seg, r = typeof r1 === 'function' ? r1(f) : r0 + (r1 - r0) * f;
    for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j; v.fromBufferAttribute(p, k).sub(o).multiplyScalar(r).add(o); p.setXYZ(k, v.x, v.y, v.z); } }
  return t;
}
export function flatShape(pts, depth = .06, bevel = .02, curve = false) {
  const s = new THREE.Shape(); if (curve) s.setFromPoints(new THREE.SplineCurve(pts.map(p => new THREE.Vector2(...p))).getPoints(pts.length * 5)); else s.setFromPoints(pts.map(p => new THREE.Vector2(...p)));
  const e = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, steps: 1 }); e.translate(0, 0, -depth / 2); return e;
}
export const lathe = (pts, seg = 20) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), seg);
export const G = { sph: new THREE.SphereGeometry(1, 18, 12), sphL: new THREE.SphereGeometry(1, 10, 7), box: new THREE.BoxGeometry(1, 1, 1), cyl: new THREE.CylinderGeometry(1, 1, 1, 12), cylL: new THREE.CylinderGeometry(1, 1, 1, 7),
  cone: new THREE.ConeGeometry(1, 1, 10), blade: new THREE.ConeGeometry(1, 1, 4), ico: new THREE.IcosahedronGeometry(1, 1), rock: new THREE.DodecahedronGeometry(1, 0), ring: new THREE.TorusGeometry(1, .16, 7, 22), cap: new THREE.CapsuleGeometry(1, 1, 4, 10) };
