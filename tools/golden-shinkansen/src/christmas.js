// Christmas mode: snow in the air, strings of lights on the train, the viaducts and the streets, stars on the trees,
// and Santa Claus with nine reindeer who keeps the train company. All shapes here are our own, built from tubes and eggs.
import * as THREE from 'three';
import { material } from './gfx.js';
import { CARS, CABIN, trainSkin } from './train.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const V = () => new THREE.Vector3();
const COLOURS = [[1, 0.05, 0.03], [1, 0.46, 0.08], [0.06, 0.8, 0.13], [0.08, 0.26, 1], [1, 0.72, 0.36]];
const WARM = [1, 0.62, 0.24];

// ==================================================================== little lights
// kinds: 0 bulb, 1 star on a tree, 2 sparkle
const bulbMaterial = () => material({
  transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  vs: /* glsl */`
    attribute vec4 iP, iC; varying vec2 vQ; varying vec3 vC; varying vec2 vK;
    void main(){
      vQ = position.xy; vN = vec3(0.);
      vec3 w = (modelMatrix * vec4(iP.xyz, 1.)).xyz;
      vec3 to = cameraPosition - w; float dist = length(to);
      w += to / max(dist, .01) * min(iP.w * 1.6, dist * .3);
      vW = w;
      float kind = floor(iC.w), seed = fract(iC.w);
      float px = dist * uPix, r = max(min(iP.w, dist * .012), px * (kind > .5 ? 1.8 : 1.05));
      float tw = kind > .5 ? .9 + .1 * sin(uTime * 1.7 + seed * 40.) : .74 + .26 * sin(uTime * (1.4 + seed * 3.) + seed * 70.);
      vK = vec2(kind, seed);
      vC = iC.rgb * tw * uSnow * mix(.5, 1., smoothstep(.1, .9, uLamps)) * min(1., max(iP.w * 2.4, .12) / px);
      if (uSnow < .02 || dist > 1500.) { gl_Position = vec4(0., 0., -9., 1.); return; }
      vec4 v = viewMatrix * vec4(w, 1.);
      v.xy += position.xy * r * (kind > .5 ? 7. : 5.);
      gl_Position = projectionMatrix * v;
    }`,
  fs: /* glsl */`
    varying vec2 vQ; varying vec3 vC; varying vec2 vK;
    void main(){
      float r = length(vQ); if (r > 1.) discard;
      vec3 o;
      if (vK.x < .5) o = (vC * 2.7 + .45 * dot(vC, vec3(.34)) * smoothstep(.14, .0, r)) * smoothstep(.25, .13, r) + vC * (exp(r * r * -8.) * .5 * (1. - r));
      else {
        float a = atan(vQ.x, vQ.y), k = cos(a * 5.) * .5 + .5;                     // five points
        float edge = mix(.15, .34, k * k * .6 + k * .4);
        o = vC * smoothstep(edge, edge - .07, r) * 6. + vC * (exp(r * r * -10.) * .5 + pow(max(0., 1. - abs(vQ.x) * 14.), 3.) * (1. - r) * .5 + pow(max(0., 1. - abs(vQ.y) * 14.), 3.) * (1. - r) * .5) * (1. - r);
      }
      vec3 v = vW - cameraPosition; float dist = length(v);
      o *= exp(-airDepth(v / dist, dist) * uHaze * .6);
      gl_FragColor = vec4(o, 1.);
      /*OUT*/
    }`,
});
const QUAD = new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3);
function lightMesh(mat, cap) {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', QUAD); g.setIndex([0, 1, 2, 0, 2, 3]);
  const P = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4), C = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4);
  g.setAttribute('iP', P); g.setAttribute('iC', C); g.instanceCount = 0;
  const mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false; mesh.renderOrder = 14;
  let n = 0;
  return {
    mesh, clear() { n = 0; },
    add(x, y, z, size, colour, power = 1, kind = 0) {
      if (n >= cap) return;
      const o = n++ * 4, seed = (Math.sin(n * 12.9898 + x * 3.1) * 43758.5453) % 1;
      P.array[o] = x; P.array[o + 1] = y; P.array[o + 2] = z; P.array[o + 3] = size;
      C.array[o] = colour[0] * power; C.array[o + 1] = colour[1] * power; C.array[o + 2] = colour[2] * power; C.array[o + 3] = kind + Math.abs(seed) * 0.98;
    },
    done() { g.instanceCount = n; P.needsUpdate = C.needsUpdate = true; },
    get count() { return n; },
  };
}

// ==================================================================== snow in the air
function createSnowfall(scene, train) {
  const uCar = { value: new THREE.Matrix4() }, uVel = { value: V() }, uWind = { value: V() }, uShell = { value: 0 };
  const mat = material({
    transparent: true, depthWrite: false,
    uniforms: { uCar, uVel, uWind, uShell },
    vs: /* glsl */`
      attribute vec4 iR; uniform mat4 uCar; uniform vec3 uVel, uWind; uniform float uShell;
      varying vec3 vQ; varying float vA;
      void main(){
        // flakes hang in a box that is carried along with the lens, but each one keeps its place in the world
        float B = iR.w < .62 ? 32. : 64.;
        vec3 drift = uWind + vec3(sin(uTime * .9 + iR.x * 50.) * .3, -1.15 - iR.w * .7, cos(uTime * .7 + iR.y * 50.) * .3) * vec3(1., uTime, 1.);
        vec3 p = mod(iR.xyz * B + drift - cameraPosition, B) - B * .5;
        vec3 w = cameraPosition + p;
        vW = w; vN = vec3(0., 1., 0.); vA = 0.; vQ = vec3(0.);
        gl_Position = vec4(0., 0., -9., 1.);
        float dist = length(p);
        float a = smoothstep(B * .5, B * .34, dist) * smoothstep(.25, 1.1, dist) * uSnow;
        a *= 1. - smoothstep(0., 12., min(w.z - uTunIn, uTunOut - w.z)) * step(.001, uInside);
        if (uShell > .5) { vec3 c = (uCar * vec4(w, 1.)).xyz; if (abs(c.x) < 1.85 && c.y < 3.9 && abs(c.z) < 13.6) a = 0.; }
        if (a < .01) return;
        // one shutter's worth of travel past the lens draws each flake out into a streak
        vec3 v1 = (viewMatrix * vec4(w, 1.)).xyz, v0 = v1 - mat3(viewMatrix) * uVel * .013;
        if (v1.z > -.2 || v0.z > -.2) return;
        vec2 s = v1.xy / -v1.z - v0.xy / -v0.z; float len = length(s);
        vec2 d = len > 1e-5 ? s / len : vec2(1., 0.), n = vec2(-d.y, d.x);
        float r = (.022 + fract(iR.w * 7.3) * .022) * (B > 40. ? 1.9 : 1.), px = -v1.z * uPix, rr = max(r, px * .8);
        vec3 q = mix(v0, v1, position.x * .5 + .5);
        q.xy += (d * position.x + n * position.y) * rr * 1.5;
        float stretch = len * -v1.z * .5 / (rr * 1.5);
        vQ = vec3(position.x * (stretch + 1.), position.y, stretch);
        vA = a * min(1., r / rr) * (.22 + .78 * rr / (rr + len * -v1.z * .16));
        gl_Position = projectionMatrix * vec4(q, 1.);
      }`,
    fs: /* glsl */`
      varying vec3 vQ; varying float vA;
      void main(){
        float f = smoothstep(1., .15, length(vec2(max(abs(vQ.x) - vQ.z, 0.), vQ.y)));
        vec3 c = SNOW * (amb(vec3(0., 1., 0.)) * 2.3 + uSunC * .16 * uSunVis + vec3(.05, .045, .04) * uLamps);
        gl_FragColor = vec4(fogged(c), f * vA * .92);
        /*OUT*/
      }`,
  });
  const CAP = 8200, R = new Float32Array(CAP * 4);
  for (let i = 0; i < R.length; i++) R[i] = Math.random();
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', QUAD); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iR', new THREE.InstancedBufferAttribute(R, 4));
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 15; mesh.visible = false;
  scene.add(mesh);
  const last = V(); let had = false;
  return {
    mesh,
    quality(level) { g.instanceCount = [3000, 5400, CAP][level]; },
    update(frame, o) {
      mesh.visible = o.snow > 0.01;
      const seated = o.shot === 'seat' ? CABIN : o.shot === 'cab' ? 0 : -1;
      uShell.value = seated < 0 ? 0 : 1;
      if (seated >= 0) uCar.value.copy(train.vehicles[seated].group.matrixWorld).invert();
      uWind.value.set(o.time * 0.75, 0, o.time * 0.3);
      const c = frame.cameraTrue;
      if (o.dt > 1e-4 && had && !frame.jumped) uVel.value.lerp(tmp.copy(c).sub(last).divideScalar(o.dt).clampLength(0, 95), 0.5);
      else if (o.dt > 1e-4 || !had) uVel.value.set(0, 0, 0);
      // seen from a camera that rides along, the air rushes by even on the first frame
      if ((seated >= 0 || o.shot === 'drone') && uVel.value.lengthSq() < 1) uVel.value.set(0, 0, o.v);
      tmp.copy(uVel.value); tmp.y += 1.4;                            // flake against lens
      uVel.value.copy(uVel.value);
      last.copy(c); had = true;
    },
  };
}
const tmp = V();

// ==================================================================== shapes for Santa's team
class Clay {
  constructor() { this.p = []; this.n = []; this.c = []; this.k = []; this.l = []; this.i = []; this.leg = [0, 0, 0, 0]; }
  grid(rows, cols, at) {
    const b = this.p.length / 3;
    for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) { const [p, n, c, k] = at(i / cols, j / rows); this.p.push(...p); this.n.push(...n); this.c.push(...c); this.k.push(k); this.l.push(...this.leg); }
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = b + j * (cols + 1) + i, d = a + cols + 1; this.i.push(a, a + 1, d, a + 1, d + 1, d); }
  }
  /** An egg: centre, radii, colour, kind, tilt about X and Z. */
  egg(c, r, col, kind = 0, tx = 0, tz = 0, fine = 10) {
    const e = new THREE.Euler(tx, 0, tz), v = V(), m = V();
    this.grid(Math.max(5, Math.round(fine * 0.7)), fine, (u, w) => {
      const a = u * Math.PI * 2, b = w * Math.PI, sx = Math.sin(b) * Math.cos(a), sy = Math.cos(b), sz = Math.sin(b) * Math.sin(a);
      v.set(sx * r[0], sy * r[1], sz * r[2]).applyEuler(e); m.set(sx / r[0], sy / r[1], sz / r[2]).normalize().applyEuler(e);
      return [[c[0] + v.x, c[1] + v.y, c[2] + v.z], [m.x, m.y, m.z], col, kind];
    });
  }
  /** A tube through points [x, y, z, radius]. */
  tube(pts, col, kind = 0, sides = 6) {
    const P = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])), N = [], ref = V();
    P.forEach((p, i) => {
      const d = P[Math.min(i + 1, P.length - 1)].clone().sub(P[Math.max(i - 1, 0)]).normalize();
      if (!i) ref.set(0, 1, 0).addScaledVector(d, -d.y); if (!i && ref.lengthSq() < 0.01) ref.set(1, 0, 0);
      ref.addScaledVector(d, -ref.dot(d)).normalize(); N.push([ref.clone(), V().crossVectors(d, ref)]);
    });
    this.grid(P.length - 1, sides, (u, w) => {
      const i = Math.round(w * (P.length - 1)), a = u * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), [x, y] = N[i], r = pts[i][3];
      const n = [x.x * c + y.x * s, x.y * c + y.y * s, x.z * c + y.z * s];
      return [[P[i].x + n[0] * r, P[i].y + n[1] * r, P[i].z + n[2] * r], n, col, kind];
    });
  }
  box(c, h, col, kind = 0, yaw = 0) {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    for (const [a, u, v] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]]) for (const s of [-1, 1]) this.grid(1, 1, (i, j) => {
      const q = [0, 0, 0], n = [0, 0, 0]; q[a] = s * h[a]; n[a] = s; q[u] = (i * 2 - 1) * h[u]; q[v] = (j * 2 - 1) * h[v];
      return [[c[0] + q[0] * cy + q[2] * sy, c[1] + q[1], c[2] - q[0] * sy + q[2] * cy], [n[0] * cy + n[2] * sy, n[1], -n[0] * sy + n[2] * cy], col, kind];
    });
  }
  geometry() {
    const g = new THREE.BufferGeometry(), f = (a, n) => new THREE.Float32BufferAttribute(a, n);
    g.setAttribute('position', f(this.p, 3)); g.setAttribute('normal', f(this.n, 3)); g.setAttribute('aCol', f(this.c, 3)); g.setAttribute('aKind', f(this.k, 1)); g.setAttribute('aLeg', f(this.l, 4));
    g.setIndex(this.i);
    return g;
  }
}
const FUR = [0.2, 0.105, 0.05], DARK = [0.085, 0.045, 0.024], CREAM = [0.56, 0.46, 0.34], HORN = [0.42, 0.29, 0.16], RED = [0.43, 0.01, 0.014], GOLD = [0.85, 0.5, 0.12], WHITE = [0.82, 0.82, 0.8], SKIN = [0.66, 0.34, 0.22], BLACK = [0.015, 0.014, 0.014], GREEN = [0.02, 0.2, 0.06];

/** A reindeer facing +Z, hooves at y = 0, about two metres to the antler tips. */
function reindeer(leader) {
  const k = new Clay();
  k.egg([0, 1.14, -0.02], [0.25, 0.29, 0.6], FUR, 0, 0.04, 0, 14); k.egg([0, 1.19, 0.4], [0.235, 0.32, 0.32], FUR, 0, 0, 0, 12); k.egg([0, 1.18, -0.42], [0.232, 0.282, 0.31], FUR, 0, 0, 0, 10);
  k.egg([0, 0.98, 0], [0.19, 0.2, 0.5], CREAM);
  k.tube([[0, 1.22, 0.48, 0.2], [0, 1.42, 0.66, 0.165], [0, 1.62, 0.82, 0.125], [0, 1.74, 0.93, 0.11]], FUR, 0, 9);
  k.tube([[0, 1.0, 0.6, 0.12], [0, 1.2, 0.74, 0.15], [0, 1.42, 0.83, 0.11], [0, 1.58, 0.92, 0.06]], CREAM, 0, 8);
  k.egg([0, 1.77, 1.02], [0.105, 0.12, 0.2], FUR, 0, 0.35); k.egg([0, 1.69, 1.22], [0.072, 0.075, 0.13], DARK, 0, 0.4); k.egg([0, 1.67, 1.3], [0.062, 0.06, 0.06], CREAM);
  k.egg([0, 1.695, 1.365], leader ? [0.062, 0.058, 0.055] : [0.032, 0.026, 0.02], leader ? [1, 0.03, 0.02] : BLACK, leader ? 3 : 0);
  k.egg([0, 1.28, -0.74], [0.065, 0.12, 0.06], WHITE, 0, 0.6, 0, 7);
  for (const s of [-1, 1]) {
    k.egg([s * 0.092, 1.82, 1.1], [0.02, 0.025, 0.025], BLACK, 0, 0, 0, 6);
    k.egg([s * 0.17, 1.84, 0.92], [0.085, 0.035, 0.045], FUR, 0, 0, s * 0.35, 7);
    k.tube([[s * 0.05, 1.87, 0.95, 0.024], [s * 0.16, 2.02, 0.86, 0.023], [s * 0.3, 2.22, 0.76, 0.02], [s * 0.33, 2.44, 0.8, 0.016], [s * 0.25, 2.6, 0.92, 0.007]], HORN, 0, 5);
    k.tube([[s * 0.1, 1.94, 0.91, 0.02], [s * 0.12, 2.04, 1.08, 0.015], [s * 0.1, 2.16, 1.18, 0.006]], HORN, 0, 4);
    k.tube([[s * 0.28, 2.18, 0.78, 0.017], [s * 0.42, 2.32, 0.7, 0.012], [s * 0.45, 2.46, 0.68, 0.005]], HORN, 0, 4);
    k.tube([[s * 0.33, 2.36, 0.78, 0.015], [s * 0.42, 2.52, 0.84, 0.005]], HORN, 0, 4);
    // legs: the shader swings them from the hip (aLeg: hip height, hip z, phase, 1 + knee height)
    for (const [z, ph, hind] of [[0.42, s * 0.28, 0], [-0.44, Math.PI * 0.82 + s * 0.28, 1]]) {
      k.leg = [1.02, z, ph, 1.5 + hind * 0.04];
      k.tube([[s * 0.13, 1.1, z, hind ? 0.12 : 0.09], [s * 0.135, 0.84, z - hind * 0.03, 0.07], [s * 0.13, 0.54, z - hind * 0.08, 0.042], [s * 0.13, 0.34, z - hind * 0.05, 0.032], [s * 0.13, 0.12, z, 0.032]], FUR, 0, 6);
      k.egg([s * 0.13, 0.06, z + 0.015], [0.042, 0.065, 0.055], BLACK, 0, 0, 0, 6);
      k.leg = [0, 0, 0, 0];
    }
  }
  // harness: red straps with brass bells
  const ring = (y, z, rx, ry, tilt) => Array.from({ length: 17 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return [Math.cos(a) * rx, y + Math.sin(a) * ry, z + Math.sin(a) * tilt, 0.02]; });
  k.tube(ring(1.15, 0.24, 0.262, 0.315, 0.02), RED, 1, 5); k.tube(ring(1.27, 0.56, 0.225, 0.26, -0.18), RED, 1, 5);
  for (const s of [-1, 1]) { k.tube([[s * 0.26, 1.2, 0.5, 0.016], [s * 0.27, 1.17, 0, 0.016], [s * 0.23, 1.14, -0.5, 0.016]], RED, 1, 4); for (const z of [0.36, 0.1, -0.16]) k.egg([s * 0.275, 1.15, z], [0.028, 0.028, 0.028], GOLD, 2, 0, 0, 6); }
  k.egg([0, 1.0, 0.8], [0.045, 0.045, 0.045], GOLD, 2, 0, 0, 7);
  return k.geometry();
}

/** The sleigh with its driver, facing +Z. */
function sleigh() {
  const k = new Clay(), mix = (t, a) => { let i = 0; while (i < a.length - 2 && t > a[i + 1][0]) i++; return lerp(a[i][1], a[i + 1][1], ease((t - a[i][0]) / (a[i + 1][0] - a[i][0]))); };
  const rim = (z) => mix(z, [[-1.25, 1.75], [-0.75, 1.62], [0.05, 1.12], [0.75, 1.1], [1.35, 1.52]]), low = (z) => mix(z, [[-1.25, 0.82], [-0.9, 0.52], [0.7, 0.5], [1.1, 0.74], [1.35, 1.2]]), wide = (z) => mix(z, [[-1.25, 0.6], [-0.6, 0.72], [0.5, 0.7], [1.35, 0.42]]);
  // the tub: a bent sheet from rim to rim
  for (const inner of [0, 1]) k.grid(20, 18, (u, w) => {
    const z = -1.25 + w * 2.6, y1 = rim(z), y0 = low(z), g = wide(z) - inner * 0.04, a = (u * 2 - 1), s = Math.sign(a) * Math.min(1, Math.abs(a) * 1.0), t = Math.abs(s);
    const x = g * Math.sign(s) * Math.min(1, t * 1.9) ** 0.75, y = t < 0.45 ? y0 + inner * 0.04 + 0.06 * (t / 0.45) ** 3 : lerp(y0 + 0.06, y1, (t - 0.45) / 0.55);
    const side = ease((t - 0.3) / 0.25) * Math.sign(s), n = [side, -(1 - Math.abs(side)), z > 0.8 ? 0.5 * (1 - Math.abs(side)) : 0], f = inner ? -1 : 1, q = Math.hypot(...n) || 1;
    return [[x, y, z], n.map((v) => (v / q) * f), inner ? [0.2, 0.05, 0.03] : RED, 1];
  });
  for (const z of [-1.25, 1.35]) k.grid(6, 8, (u, w) => [[(u * 2 - 1) * wide(z) * (w < 0.2 ? 0.85 : 1), lerp(low(z), rim(z) + 0.12 * Math.cos((u - 0.5) * Math.PI), w), z], [0, 0, Math.sign(z)], RED, 1]);
  for (const s of [-1, 1]) {
    k.tube(Array.from({ length: 21 }, (_, i) => { const z = -1.25 + (i / 20) * 2.6; return [s * wide(z), rim(z) + 0.015, z, 0.035]; }), GOLD, 2, 6);
    k.tube([...Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.55 - i * 0.16); return [s * 0.42, 1.66 + Math.sin(a) * 0.14, 1.4 + Math.cos(a) * 0.14, 0.028]; })], GOLD, 2, 6);
    // scroll on the side, and the runner
    k.tube(Array.from({ length: 22 }, (_, i) => { const a = i * 0.42, r = 0.24 * (1 - i / 25); return [s * (wide(-0.4) + 0.012), 0.98 + Math.sin(a) * r, -0.45 + Math.cos(a) * r, 0.016]; }), GOLD, 2, 4);
    k.tube([[s * 0.62, 0.24, -1.6, 0.03], [s * 0.62, 0.16, -1.3, 0.036], [s * 0.62, 0.14, -0.3, 0.036], [s * 0.62, 0.14, 0.8, 0.036], ...Array.from({ length: 15 }, (_, i) => { const a = -Math.PI / 2 + i * 0.3, r = 0.5 - i * 0.021; return [s * 0.62, 0.64 + Math.sin(a) * r, 1.3 + Math.cos(a) * r, 0.036 - i * 0.0011]; })], GOLD, 2, 7);
    for (const z of [-0.85, 0, 0.75]) k.tube([[s * 0.62, 0.14, z, 0.024], [s * 0.56, 0.56, z - 0.06, 0.024]], GOLD, 2, 5);
  }
  // the sack, spilling presents
  k.egg([0, 1.5, -0.78], [0.56, 0.62, 0.44], [0.27, 0.15, 0.07], 0, -0.1, 0, 14); k.egg([0.05, 2.1, -0.82], [0.2, 0.14, 0.18], [0.2, 0.11, 0.05], 0, 0, 0, 8);
  const gift = (c, h, col, rib, yaw) => { k.box(c, h, col, 1, yaw); k.box(c, [h[0] * 1.02, h[1] * 1.02, 0.03], rib, 2, yaw); k.box(c, [0.03, h[1] * 1.02, h[2] * 1.02], rib, 2, yaw); k.egg([c[0], c[1] + h[1] + 0.03, c[2]], [0.07, 0.04, 0.04], rib, 2, 0, 0, 6); };
  gift([0.4, 1.86, -0.62], [0.16, 0.13, 0.16], GREEN, GOLD, 0.4); gift([-0.36, 1.92, -0.72], [0.15, 0.17, 0.13], [0.08, 0.14, 0.6], WHITE, -0.3); gift([0.04, 2.08, -0.56], [0.13, 0.1, 0.13], RED, GOLD, 0.2); gift([0.44, 1.62, -1.0], [0.14, 0.16, 0.14], WHITE, RED, 0.1);
  // Santa
  k.box([0, 0.86, -0.12], [0.6, 0.1, 0.26], [0.16, 0.04, 0.02], 0);
  k.egg([0, 1.28, -0.04], [0.37, 0.43, 0.34], RED, 0, 0.05, 0, 16); k.egg([0, 1.6, -0.06], [0.31, 0.22, 0.24], RED, 0, 0, 0, 12);
  k.tube(Array.from({ length: 17 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return [Math.cos(a) * 0.375, 1.19, -0.04 + Math.sin(a) * 0.35, 0.04]; }), BLACK, 0, 5); k.box([0, 1.19, 0.315], [0.07, 0.055, 0.02], GOLD, 2);
  k.tube([[0, 1.02, 0.28, 0.04], [0, 1.25, 0.315, 0.04], [0, 1.45, 0.28, 0.04]], WHITE, 0, 6);
  for (const s of [-1, 1]) { k.tube([[s * 0.18, 1.0, 0.1, 0.15], [s * 0.2, 1.02, 0.46, 0.125], [s * 0.2, 0.78, 0.58, 0.1]], RED, 0, 8); k.tube([[s * 0.2, 0.8, 0.58, 0.115], [s * 0.2, 0.62, 0.6, 0.1]], BLACK, 0, 8); k.egg([s * 0.2, 0.6, 0.68], [0.09, 0.07, 0.15], BLACK, 0, 0, 0, 7); }
  k.egg([0, 1.9, 0], [0.165, 0.18, 0.165], SKIN, 0, 0, 0, 12); k.egg([0, 1.88, 0.165], [0.035, 0.032, 0.035], [0.75, 0.28, 0.2], 0, 0, 0, 7);
  for (const s of [-1, 1]) { k.egg([s * 0.062, 1.94, 0.15], [0.016, 0.02, 0.012], BLACK, 0, 0, 0, 5); k.egg([s * 0.085, 1.865, 0.135], [0.04, 0.03, 0.03], [0.78, 0.26, 0.18], 0, 0, 0, 6); k.egg([s * 0.055, 1.835, 0.17], [0.07, 0.026, 0.03], WHITE, 0, 0, s * -0.35, 7); }
  k.egg([0, 1.74, 0.12], [0.165, 0.2, 0.12], WHITE, 0, 0.25, 0, 11); k.egg([0, 1.58, 0.2], [0.1, 0.14, 0.08], WHITE, 0, 0.2, 0, 8);
  k.egg([0, 2.0, -0.02], [0.195, 0.055, 0.19], WHITE, 0, -0.12, 0, 11);
  k.tube([[0, 2.02, -0.03, 0.17], [0, 2.15, -0.07, 0.13], [0.02, 2.25, -0.18, 0.085], [0.05, 2.24, -0.32, 0.05], [0.07, 2.14, -0.41, 0.03]], RED, 0, 9); k.egg([0.08, 2.1, -0.43], [0.062, 0.062, 0.062], WHITE, 0, 0, 0, 8);
  // right arm on the reins, left arm waving (aLeg.w < 0 marks it)
  k.tube([[-0.3, 1.6, 0, 0.12], [-0.4, 1.38, 0.2, 0.1], [-0.26, 1.34, 0.48, 0.085]], RED, 0, 8); k.egg([-0.24, 1.34, 0.52], [0.095, 0.095, 0.05], WHITE, 0, 0, 0, 8); k.egg([-0.22, 1.34, 0.6], [0.07, 0.07, 0.08], BLACK, 0, 0, 0, 7);
  k.leg = [1.6, 0, 0, -1];
  k.tube([[0.3, 1.6, -0.02, 0.12], [0.5, 1.72, 0.02, 0.1], [0.58, 1.98, 0.05, 0.085]], RED, 0, 8); k.egg([0.59, 2.02, 0.05], [0.095, 0.05, 0.095], WHITE, 0, 0, 0, 8); k.egg([0.6, 2.12, 0.05], [0.075, 0.09, 0.055], WHITE, 0, 0, 0, 8); k.egg([0.53, 2.1, 0.07], [0.03, 0.05, 0.03], WHITE, 0, 0, 0.6, 6);
  k.leg = [0, 0, 0, 0];
  // lanterns fore and aft
  for (const s of [-1, 1]) { k.tube([[s * 0.5, 1.5, 1.2, 0.018], [s * 0.52, 1.72, 1.26, 0.018]], GOLD, 2, 5); k.egg([s * 0.52, 1.8, 1.26], [0.06, 0.085, 0.06], [1, 0.66, 0.28], 3, 0, 0, 7); }
  return k.geometry();
}

function createSanta({ scene, train, world, lights }) {
  const { track, terrain } = world, SCALE = 1.7, GAIT = 7.4;
  const mat = material({
    side: THREE.DoubleSide, uniforms: { uGo: { value: 1 } },
    vs: /* glsl */`
      attribute vec3 aCol; attribute float aKind; attribute vec4 aLeg; varying vec3 vC; varying float vK; uniform float uGo;
      void main(){
        vec3 p = position, n = normal; vC = aCol; vK = aKind;
        float id = 0.;
        #ifdef USE_INSTANCING
          id = float(gl_InstanceID);
        #endif
        if (aLeg.w > .5) {
          float t = uTime * ${GAIT.toFixed(1)} + aLeg.z + id * 1.7, knee = aLeg.w - 1.;
          if (p.y < knee + .04) { float b = -max(0., sin(t + 1.3)) * 1.25 * smoothstep(knee + .04, knee - .06, p.y), c = cos(b), s = sin(b); vec2 q = vec2(p.y - knee, p.z - aLeg.y); p.yz = vec2(q.x * c - q.y * s, q.x * s + q.y * c) + vec2(knee, aLeg.y); n.yz = vec2(n.y * c - n.z * s, n.y * s + n.z * c); }
          float a = (sin(t) * .72 - .12) * smoothstep(aLeg.x + .12, aLeg.x - .16, position.y), c = cos(a), s = sin(a);
          vec2 q = p.yz - aLeg.xy; p.yz = vec2(q.x * c + q.y * s, -q.x * s + q.y * c) + aLeg.xy; n.yz = vec2(n.y * c + n.z * s, -n.y * s + n.z * c);
        }
        if (aLeg.w < -.5) { float a = sin(uTime * 4.6) * .34 * smoothstep(.3, .5, position.x), c = cos(a), s = sin(a); vec2 q = p.xy - vec2(.46, 1.7); p.xy = vec2(q.x * c - q.y * s, q.x * s + q.y * c) + vec2(.46, 1.7); }
        place(p, n);
      }`,
    fs: /* glsl */`
      varying vec3 vC; varying float vK;
      void main(){
        vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
        vec3 V = normalize(cameraPosition - vW);
        int k = int(vK + .5);
        // a little light of their own, so they read against a dark sky
        vec3 o = lit(vC, n, 1., 1., .12) + vC * (uMid * .22 + vec3(.2, .15, .1) * (.25 + uLamps)) * (n.y * .25 + .75);
        float rim = pow(1. - max(dot(n, V), 0.), 3.);
        o += (uHorS * .06 + vec3(.05, .04, .03)) * rim * (vC + .15);
        if (k == 1 || k == 2) { vec3 R = reflect(-V, n); vec3 e = mirrorAt(R) + uSunC * sunSpec(n, V, .3) * .05; o = k == 2 ? o * .45 + e * vC * 1.1 + vC * .12 * (.3 + uLamps) : o + e * (.04 + .35 * rim); }
        if (k == 3) o = vC * 4.5;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`,
  });
  const herd = new THREE.InstancedMesh(reindeer(false), mat, 8), lead = new THREE.InstancedMesh(reindeer(true), mat, 1), sled = new THREE.Mesh(sleigh(), mat);
  const group = new THREE.Group(); group.visible = false;
  for (const m of [herd, lead, sled]) { m.frustumCulled = false; m.matrixAutoUpdate = false; group.add(m); }
  const rein = new THREE.BufferGeometry(), RP = new THREE.Float32BufferAttribute(new Float32Array(2 * 5 * 2 * 3), 3);
  rein.setAttribute('position', RP);
  const reins = new THREE.LineSegments(rein, material({ vs: 'void main(){ place(position, vec3(0., 1., 0.)); }', fs: 'void main(){ gl_FragColor = vec4(fogged(vec3(.16, .03, .02) * (uMid + .2)), 1.);\n/*OUT*/\n}' }));
  reins.frustumCulled = false; group.add(reins);
  scene.add(group);

  // sparkles left hanging in the air behind the runners
  const uAt = { value: V() }, uBack = { value: V() }, N = 170;
  const dust = new THREE.InstancedBufferGeometry();
  dust.setAttribute('position', QUAD); dust.setIndex([0, 1, 2, 0, 2, 3]);
  dust.setAttribute('iR', new THREE.InstancedBufferAttribute(Float32Array.from({ length: N * 4 }, Math.random), 4)); dust.instanceCount = N;
  const trail = new THREE.Mesh(dust, material({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uAt, uBack },
    vs: /* glsl */`attribute vec4 iR; uniform vec3 uAt, uBack; varying vec2 vQ; varying vec3 vC;
      void main(){
        float L = 1.5 + iR.w * .9, f = fract(uTime / L + iR.x), a = f * f * .6 + f * .4, r = fract(iR.x * 97. + floor(uTime / L + iR.x) * .618);
        vec3 w = uAt + uBack * a + vec3((r - .5), (iR.y - .5) * .8 - a * .5, (iR.z - .5)) * (1. + a * 5.);
        vec3 to = cameraPosition - w; float px = length(to) * uPix, s = (.05 + iR.w * .07) * (1. - f * .5), ss = max(s, px * 1.1);
        vW = w; vN = vec3(0.); vQ = position.xy;
        float tw = pow(.5 + .5 * sin(uTime * (9. + iR.y * 9.) + iR.z * 40.), 2.);
        vC = mix(vec3(1., .62, .2), vec3(.75, .86, 1.), step(.6, iR.z)) * (1. - f) * smoothstep(0., .04, f) * (.25 + tw) * min(1., s * 2.2 / px) * uSnow;
        vec4 v = viewMatrix * vec4(w, 1.); v.xy += position.xy * ss * 5.; gl_Position = projectionMatrix * v;
      }`,
    fs: /* glsl */`varying vec2 vQ; varying vec3 vC;
      void main(){ float r = length(vQ); if (r > 1.) discard; float c = max(0., 1. - abs(vQ.x) * 9.) + max(0., 1. - abs(vQ.y) * 9.);
        gl_FragColor = vec4(vC * (smoothstep(.2, .05, r) * 5. + exp(r * r * -9.) * .4 + c * c * .6 * (1. - r)) * (1. - r), 1.);
        /*OUT*/
      }`,
  }));
  trail.frustumCulled = false; trail.renderOrder = 16; group.add(trail);
  const glow = lightMesh(lights, 4); group.add(glow.mesh);

  // Where he flies, in metres behind the nose, to the left of the line, and above the rail, for each camera.
  const w = (t, p, k = 0) => Math.sin((t / p) * Math.PI * 2 + k);
  const ROUTES = {
    drone: (t) => [38 + 22 * w(t, 23, -0.9), 11 * w(t, 17, 0.3), 12.5 + 2.6 * w(t, 11)],
    track: (t) => [16 + 14 * w(t, 19, 1), 5 + 5 * w(t, 13), 9.5 + 1.5 * w(t, 9)],
    bridge: (t) => [40 + 60 * w(t, 29, -1), 14 * w(t, 21), 17 + 5 * w(t, 13)],
    seat: (t, o) => [track0(o) + 14 * w(t, 21, 2.4), o.side * (35 + 6 * w(t, 15, 1)), 4 + 1.3 * w(t, 12, 0.6)],
    cab: (t) => [-72 + 22 * w(t, 19, 1.2), 12 * w(t, 14, 0.4), 15 + 4 * w(t, 11)],
    tunnel: (t) => [-8 + 10 * w(t, 17), 5 * w(t, 13), 11 + 1.5 * w(t, 9)],
    station: (t) => [10 + 16 * w(t, 19, 1), -2 + 5 * w(t, 13), 11 + 1.5 * w(t, 9)],
  };
  const seatBack = train.vehicles[CABIN].front + train.vehicles[CABIN].length / 2 - 9, track0 = () => seatBack;
  const now = [0, 0, 0], vel = [0, 0, 0], was = [0, 0, 0], path = V(), P = V(), P2 = V(), X = V(), Y = V(), Z = V(), m4 = new THREE.Matrix4(), one = V().setScalar(SCALE), q = new THREE.Quaternion();
  let lift = 0, probe = -1, need = 0, shot = '';
  const groundTop = (s) => { let h = -1e9; for (let k = -20; k <= 90; k += 18) { const z = track.zOfS(s + k), a = terrain.height(track.X(z) + now[1], z, false) - track.Y(z), st = terrain.biomeAt(z); h = Math.max(h, a + Math.max(st.pine, st.tunnel) * 15); } return h; };
  const at = (back, side, up, originZ, out) => { train.pointAlong(cur.s, back, side, up, out); out.z -= originZ; return out; };
  const cur = { s: 0 };
  return {
    group, where: path,
    update(frame, o) {
      const hidden = o.snow < 0.35 || o.inside > 0.5;
      group.visible = !hidden;
      if (hidden) { shot = ''; return; }
      const cut = shot !== o.shot || frame.jumped; shot = o.shot; cur.s = o.s;
      const want = (ROUTES[o.shot] ?? ROUTES.drone)(o.time, o);
      // he comes swooping down out of the sky when Christmas is switched on
      const drop = (1 - ease((o.snow - 0.35) / 0.65)) * 60; want[2] += drop;
      for (let i = 0; i < 3; i++) { const to = cut ? want[i] : now[i] + (want[i] - now[i]) * (1 - Math.exp(-o.dt * 1.6)); if (o.dt > 1e-4) vel[i] = cut ? 0 : lerp(vel[i], (to - was[i]) / o.dt, 1 - Math.exp(-o.dt * 4)); now[i] = was[i] = to; }
      if ((probe -= o.dt) < 0 || cut) { probe = 0.15; need = Math.max(0, groundTop(o.s - now[0]) + 4 - now[2]); }
      lift = cut ? need : lift + (need - lift) * (1 - Math.exp(-o.dt * (need > lift ? 2.2 : 0.8)));
      const up = now[2] + lift, oz = frame.originZ, lean = clamp(vel[1] * 0.05, -0.5, 0.5), climb = clamp(vel[2] * 0.06, -0.35, 0.35);
      const gap = 2.35 * SCALE, spots = [];
      // each pair follows the leader's line a moment later, so the team snakes gently
      const row = (i, dx, M) => {
        const along = i * gap, wob = Math.sin(o.time * 1.5 + i * 0.75);
        at(now[0] - along, now[1] + lean * along * 0.6 + wob * 0.28, up + climb * along + Math.sin(o.time * 1.9 + i * 0.8) * 0.28, oz, P);
        at(now[0] - along - 2, now[1] + lean * (along + 2) * 0.6 + Math.sin(o.time * 1.5 + i * 0.75 + 0.3) * 0.28, up + climb * (along + 2) + Math.sin(o.time * 1.9 + i * 0.8 + 0.3) * 0.28, oz, P2);
        Z.copy(P2).sub(P).normalize(); X.set(0, 1, 0).cross(Z).normalize(); Y.crossVectors(Z, X);
        m4.makeBasis(X, Y, Z); q.setFromRotationMatrix(m4); q.multiply(tq.setFromAxisAngle(AZ, -lean * 0.8 + Math.sin(o.time * 1.1 + i) * 0.04));
        if (dx) P.addScaledVector(X, dx * SCALE);
        if (i) P.y += Math.abs(Math.sin(o.time * GAIT * 0.5 + i * 1.7 + (dx > 0 ? 0.8 : 0))) * 0.12 * SCALE;
        M.compose(P, q, one); return P;
      };
      path.copy(row(0, 0, sled.matrix)); sled.matrixWorld.copy(sled.matrix);
      spots.push(m4b.copy(sled.matrix));
      for (let i = 0; i < 4; i++) for (const s of [0, 1]) { row(i + 1.35, s ? 0.46 : -0.46, mm); herd.setMatrixAt(i * 2 + s, mm); }
      row(5.35, 0, mm); lead.setMatrixAt(0, mm); const nose = P2.set(0, 1.695, 1.42).applyMatrix4(mm);
      glow.clear(); glow.add(nose.x, nose.y, nose.z, 0.13, [1, 0.05, 0.03], 1.5);
      for (const s of [-1, 1]) { P.set(s * 0.52, 1.8, 1.26).applyMatrix4(sled.matrix); glow.add(P.x, P.y, P.z, 0.12, WARM, 0.9); }
      glow.done();
      // reins from Santa's glove along both files to the leader
      let n = 0; const put = (v) => RP.setXYZ(n++, v.x, v.y, v.z);
      for (const s of [0, 1]) {
        P.set(-0.22, 1.34, 0.62).applyMatrix4(sled.matrix);
        for (let i = 0; i < 5; i++) { if (i < 4) herd.getMatrixAt(i * 2 + s, mm); else lead.getMatrixAt(0, mm); put(P); P.set((s ? 1 : -1) * (i < 4 ? 0.23 : 0.2), 1.3, 0.45).applyMatrix4(mm); put(P); }
      }
      RP.needsUpdate = true; herd.instanceMatrix.needsUpdate = lead.instanceMatrix.needsUpdate = true;
      uAt.value.set(0, 0.4, -1.5).applyMatrix4(sled.matrix);
      at(now[0] + 40, now[1] - lean * 12, up - climb * 14, oz, P2).sub(path).normalize();
      // against a camera that rides along, the trail streams away; a standing camera sees it hang in the air
      uBack.value.copy(P2).multiplyScalar(26 + Math.min(o.v, 88) * 0.35);
    },
  };
}
const AZ = new THREE.Vector3(0, 0, 1), tq = new THREE.Quaternion(), mm = new THREE.Matrix4(), m4b = new THREE.Matrix4();

// ==================================================================== everything together
export function createChristmas({ scene, origin, world, train, cabin, trees, helpers }) {
  const { terrain, layout, track } = world;
  const mat = bulbMaterial(), own = [];

  // ---- the train: a scalloped string under each roof edge, running out along the nose
  const wireMat = material({ vs: 'void main(){ place(position, vec3(0., 1., 0.)); }', fs: 'void main(){ if (uSnow < .3) discard; gl_FragColor = vec4(fogged(vec3(.01, .03, .015) * (uMid + .1)), 1.);\n/*OUT*/\n}' });
  for (const v of train.vehicles) {
    const end = v.index === 0 || v.index === CARS - 1, tail = v.index === CARS - 1, L = lightMesh(mat, 260), wire = [];
    const z0 = end ? -13 : -11.9, z1 = end ? 12.6 : 11.9, n = Math.round((z1 - z0) / 0.5), hook = 2.5;
    for (const s of [-1, 1]) {
      let last = null;
      for (let i = 0; i <= n; i++) {
        const z = lerp(z0, z1, i / n), u = ((z - z0) / hook) % 1, sag = 4 * u * (1 - u), nose = end ? clamp((z - 2.5) / 11, 0, 1) : 0;
        const [x, y] = trainSkin(nose, 0.45 - sag * 0.2 * (1 - nose) + nose * 0.08), f = tail ? -1 : 1, p = [s * (x + 0.035), y + 0.02, z * f];
        L.add(p[0], p[1], p[2], 0.05, COLOURS[(i + v.index * 2) % 5], 1);
        if (last) wire.push(...last, ...p); last = p;
      }
    }
    L.done(); v.group.add(L.mesh); own.push(L.mesh);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(wire, 3));
    const w = new THREE.LineSegments(g, wireMat); v.group.add(w); own.push(w);
  }
  // ---- in the saloon: a string along the top of the windows
  const inside = lightMesh(mat, 300);
  for (const s of [-1, 1]) for (let i = 0; i <= 120; i++) { const z = -9.6 + i * 0.16, u = ((z + 9.6) / 1.04) % 1; inside.add(s * 1.46, 2.86 - 4 * u * (1 - u) * 0.075, z, 0.011, COLOURS[i % 5], 0.75); }
  inside.done(); cabin.group.add(inside.mesh); own.push(inside.mesh);

  // ---- along the line: viaduct parapets, platforms, streets, and a star on every Christmas tree
  const far = lightMesh(mat, 2600); scene.add(far.mesh); own.push(far.mesh); far.mesh.matrixAutoUpdate = false;
  let seenZ = -1e9, seenO = -1, seenN = -1, wasOn = false;
  const f = {};
  function garland(anchor, z0, z1, d, h, step, sag, hook, size, colours) {
    const n = Math.round((z1 - z0) / step);
    for (let i = 0; i <= n; i++) { const z = lerp(z0, z1, i / n), u = ((z - z0) / hook) % 1; helpers.lineAt(z, f); far.add(f.x + f.sx * d, f.y + h - 4 * u * (1 - u) * sag, f.z + f.sz * d - anchor, size, colours[i % colours.length], 1); }
  }
  function rebuild(camZ) {
    const anchor = Math.round(camZ / 512) * 512;
    far.clear();
    const stars = trees.festive(camZ - 250, camZ + 900);
    seenN = stars.length;
    for (const e of stars) far.add(e.x, e.y + trees.protos[e.r > 0.5 ? 1 : 0].height * e.scale + 0.16, e.z - anchor, 0.2 + e.scale * 0.2, [1, 0.66, 0.2], 1.15, 1);
    for (const s of layout.inRange(camZ - 350, camZ + 950)) {
      if (s.type === 'town') {
        const t = terrain.features(s).plan, st = t.station, a = t.zc - st.platformLen / 2 + 2, b = t.zc + st.platformLen / 2 - 2;
        garland(anchor, a, b, st.side * 6.4, 3.55, 0.62, 0.55, 7.75, 0.05, COLOURS);
        for (const r of t.streets) {
          const ps = t.lamps.filter((l) => l.kind === 'street' && Math.abs(l.d - r.d - r.width / 2 - 0.6) < 0.01).sort((p, q2) => p.z - q2.z);
          for (let i = 0; i + 1 < ps.length; i++) for (let k = 0; k < 34; k++) {
            const u = k / 34, z = lerp(ps[i].z, ps[i + 1].z, u), x = track.X(z) + ps[i].d, h0 = ps[i].y ??= terrain.height(track.X(ps[i].z) + ps[i].d, ps[i].z), h1 = ps[i + 1].y ??= terrain.height(track.X(ps[i + 1].z) + ps[i + 1].d, ps[i + 1].z);
            far.add(x, lerp(h0, h1, u) + 3.35 - 4 * u * (1 - u) * 0.9, z - anchor, 0.055, COLOURS[(k + i) % 5], 1);
          }
        }
      }
      if (s.type === 'viaduct' || s.type === 'river') {
        const [a, b] = terrain.bridgeSpan(s);
        if (b > a) for (const d of [-1, 1]) garland(anchor, a, b, d * (s.type === 'viaduct' ? 4.15 : 4.3), s.type === 'viaduct' ? -0.35 : 0.5, 1.15, 0.75, 10.7, 0.075, [WARM, WARM, COLOURS[0], WARM, WARM, COLOURS[2]]);
      }
    }
    far.done(); origin.anchor(far.mesh, anchor);
  }

  const snowfall = createSnowfall(scene, train), santa = createSanta({ scene, train, world, lights: mat });
  return {
    santa, far,
    quality(level) { snowfall.quality(level); },
    update(frame, o) {
      const on = o.snow > 0.01;
      if (on !== wasOn) { wasOn = on; trees.fest = on; trees.refresh(); for (const m of own) m.visible = on; seenZ = -1e9; }
      snowfall.update(frame, o); santa.update(frame, o);
      if (!on) return;
      const z = frame.cameraTrue.z;
      if (Math.abs(z - seenZ) > 60 || seenO !== frame.originZ || frame.jumped) { seenZ = z; seenO = frame.originZ; rebuild(z); }
    },
  };
}
