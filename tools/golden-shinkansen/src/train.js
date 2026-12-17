// The Shinkansen: an eight-car bullet train of our own design, lofted from a handful of curves. Windows, doors,
// stripes and lights are drawn in the shader, so they stay crisp from the drone to the platform edge.
// Car frame: origin at rail height in the middle of the car, +Z forward, +X to the left looking forward (sun side).
import * as THREE from 'three';
import { material } from './gfx.js';

export const CARS = 8, NOSE_LEN = 27, CAR_LEN = 24.5, GAP = 0.5;
export const CABIN = 3;                        // the car with the window seat
export const WIRE_Y = 5.05;                    // height of the contact wire above the rail
const NZ = 2.5, NL = 11;                       // the nose runs from z = 2.5 to 13.5 in the end cars

// -------------------------------------------------------------------- curves
function curve(keys) {
  const n = keys.length, m = new Array(n);
  for (let i = 0; i < n; i++) {
    const a = keys[Math.max(0, i - 1)], b = keys[Math.min(n - 1, i + 1)];
    m[i] = (b[1] - a[1]) / (b[0] - a[0] || 1);
    if (i > 0 && i < n - 1 && (keys[i][1] - a[1]) * (b[1] - keys[i][1]) <= 0) m[i] = 0;
  }
  return (x) => {
    if (x <= keys[0][0]) return keys[0][1];
    if (x >= keys[n - 1][0]) return keys[n - 1][1];
    let i = 0;
    while (x > keys[i + 1][0]) i++;
    const h = keys[i + 1][0] - keys[i][0], t = (x - keys[i][0]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * keys[i][1] + (t3 - 2 * t2 + t) * h * m[i] + (3 * t2 - 2 * t3) * keys[i + 1][1] + (t3 - t2) * h * m[i + 1];
  };
}
const flank = curve([[0, 3.65], [0.1, 3.58], [0.2, 3.3], [0.32, 2.8], [0.45, 2.32], [0.6, 1.92], [0.75, 1.6], [0.88, 1.3], [0.96, 1.07], [1, 0.82]]);
const canopy = curve([[0, 0], [0.1, 0.06], [0.2, 0.28], [0.31, 0.5], [0.41, 0.42], [0.52, 0.17], [0.63, 0.035], [0.72, 0]]);
const half = curve([[0, 1.68], [0.22, 1.68], [0.42, 1.64], [0.6, 1.54], [0.75, 1.38], [0.88, 1.12], [0.96, 0.78], [1, 0.4]]);
const waist = curve([[0, 1.9], [0.4, 1.5], [0.7, 1.12], [1, 0.74]]);
const foot = curve([[0, 0.27], [0.6, 0.25], [0.86, 0.3], [1, 0.52]]);
const power = curve([[0, 3.4], [0.4, 2.7], [0.7, 2.35], [1, 2.1]]);

const UP = 44, LOW = 7, RING = UP + LOW * 2 + 1;
/** One cross-section as [x, y] pairs, from the left sill over the roof to the right sill. */
function section(s) {
  const hw = half(s), yw = waist(s), top = flank(s), yb = foot(s), n = power(s), c = canopy(s), out = [];
  const low = (k) => { const y = yb + (yw - yb) * k, d = 1 - k; return [hw * (1 - 0.115 * d ** 2.3), y]; };
  for (let i = 0; i < LOW; i++) out.push(low(i / LOW));
  for (let i = 0; i <= UP; i++) {
    const a = (i / UP) * Math.PI, cs = Math.cos(a), sn = Math.sin(a);
    const x = hw * Math.sign(cs) * Math.abs(cs) ** (2 / n);
    const bump = c * Math.exp(-((x / (0.6 * 1.68)) ** 4));
    out.push([x, yw + (top - yw) * Math.abs(sn) ** (2 / n) + bump * Math.min(1, sn * 3)]);
  }
  for (let i = LOW - 1; i >= 0; i--) { const [x, y] = low(i / LOW); out.push([-x, y]); }
  return out;
}

/** A point on the left flank: s 0..1 along the nose, t 0 (waist) .. 1 (top of the roof). */
export function trainSkin(s, t) {
  const a = (t * Math.PI) / 2, n = power(s), yw = waist(s);
  return [half(s) * Math.cos(a) ** (2 / n), yw + (flank(s) - yw) * Math.sin(a) ** (2 / n)];
}

/** Skin stretched over sections at the given [z, s, scale] stations. */
function loft(stations, cap) {
  const pos = [], idx = [], nor = [];
  const rows = stations.map(([z, s, k = 1]) => section(s).map(([x, y]) => [x * k, 1.9 + (y - 1.9) * k, z]));
  rows.forEach((row, j) => {
    const a = rows[Math.max(0, j - 1)], b = rows[Math.min(rows.length - 1, j + 1)];
    for (let i = 0; i < RING; i++) {
      pos.push(...row[i]);
      const l = row[Math.max(0, i - 1)], r = row[Math.min(RING - 1, i + 1)];
      const ux = r[0] - l[0], uy = r[1] - l[1], vx = b[i][0] - a[i][0], vy = b[i][1] - a[i][1], vz = b[i][2] - a[i][2];
      // along the ring × along the car
      const nx = uy * vz, ny = -ux * vz, nz = ux * vy - uy * vx, q = Math.hypot(nx, ny, nz) || 1;
      nor.push(-nx / q, -ny / q, -nz / q);
    }
  });
  // which way did that come out? the roof must point up
  const roof = (Math.floor(RING / 2)) * 3 + 1, flip = nor[roof] < 0 ? -1 : 1;
  if (flip < 0) for (let i = 0; i < nor.length; i++) nor[i] = -nor[i];
  const up = stations[stations.length - 1][0] > stations[0][0];
  for (let j = 0; j < rows.length - 1; j++) {
    for (let i = 0; i < RING - 1; i++) {
      const a = j * RING + i, b = a + RING, c = a + 1, d = b + 1;
      if (up) idx.push(a, c, b, c, d, b); else idx.push(a, b, c, c, b, d);
    }
  }
  if (cap) {
    for (const end of cap) {
      const j = end < 0 ? 0 : rows.length - 1, base = pos.length / 3, row = rows[j];
      row.forEach((p) => { pos.push(...p); nor.push(0, 0, end); });
      pos.push(0, 1.4 * (j ? 1 : 1), row[0][2]); nor.push(0, 0, end);
      if (j && stations[j][1] > 0.9) pos[pos.length - 2] = 0.68;
      for (let i = 0; i < RING - 1; i++) { if (end < 0) idx.push(base + RING, base + i + 1, base + i); else idx.push(base + RING, base + i, base + i + 1); }
      if (end < 0) idx.push(base + RING, base, base + RING - 1); else idx.push(base + RING, base + RING - 1, base);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  g.computeBoundingSphere(); g.computeBoundingBox();
  return g;
}

/** Plain boxes and beams merged into one geometry with a colour each. */
export class Kit {
  constructor() { this.p = []; this.n = []; this.c = []; this.k = []; this.i = []; }
  face(q, n, col, kind = 0) {
    const b = this.p.length / 3;
    for (const v of q) { this.p.push(...v); this.n.push(...n); this.c.push(...col); this.k.push(kind); }
    const ux = q[1][0] - q[0][0], uy = q[1][1] - q[0][1], uz = q[1][2] - q[0][2], vx = q[2][0] - q[0][0], vy = q[2][1] - q[0][1], vz = q[2][2] - q[0][2];
    const s = (uy * vz - uz * vy) * n[0] + (uz * vx - ux * vz) * n[1] + (ux * vy - uy * vx) * n[2];
    if (s >= 0) this.i.push(b, b + 1, b + 2, b, b + 2, b + 3); else this.i.push(b, b + 2, b + 1, b, b + 3, b + 2);
  }
  box(x0, y0, z0, x1, y1, z1, col, kind = 0) {
    this.face([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0], col, kind);
    this.face([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0], col, kind);
    this.face([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0], col, kind);
    this.face([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0], col, kind);
    this.face([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [0, 0, -1], col, kind);
    this.face([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], [0, 0, 1], col, kind);
  }
  beam(a, b, w, col, kind = 0) {
    const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
    const s = new THREE.Vector3().crossVectors(d, Math.abs(d.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0)).normalize(), t = new THREE.Vector3().crossVectors(d, s);
    const at = (p, i, j) => [p[0] + (s.x * i + t.x * j) * w, p[1] + (s.y * i + t.y * j) * w, p[2] + (s.z * i + t.z * j) * w];
    for (const [i, j, n] of [[1, 0, s], [-1, 0, s], [0, 1, t], [0, -1, t]]) {
      const g = i + j, e = i ? [[i, -1], [i, 1]] : [[-1, j], [1, j]];
      this.face([at(a, ...e[0]), at(b, ...e[0]), at(b, ...e[1]), at(a, ...e[1])], [n.x * g, n.y * g, n.z * g], col, kind);
    }
  }
  /** A box with soft edges: the seats and fittings of the saloon. */
  soft(cx, cy, cz, sx, sy, sz, r, col, kind = 0, tilt = 0) {
    const b = this.p.length / 3, N = 4, ct = Math.cos(tilt), st = Math.sin(tilt);
    const axes = [[0, 1, 2], [1, 2, 0], [2, 0, 1]], h = [sx / 2, sy / 2, sz / 2];
    let v = b;
    for (const [a, u, w] of axes) for (const s of [-1, 1]) {
      for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
        const q = [0, 0, 0];
        const edge = (k, H) => { const t = [-1, -0.8, 0, 0.8, 1][k]; return Math.abs(t) === 1 ? t * H : Math.sign(t) * Math.max(0, H - r); };
        q[a] = s * h[a]; q[u] = edge(i, h[u]); q[w] = edge(j, h[w]);
        const c = q.map((x, k) => Math.max(-h[k] + r, Math.min(h[k] - r, x)));
        const d = q.map((x, k) => x - c[k]), l = Math.hypot(...d) || 1, n = d.map((x) => x / l);
        const p = c.map((x, k) => x + n[k] * r);
        this.p.push(cx + p[0], cy + p[1] * ct - p[2] * st, cz + p[1] * st + p[2] * ct);
        this.n.push(n[0], n[1] * ct - n[2] * st, n[1] * st + n[2] * ct); this.c.push(...col); this.k.push(kind);
        if (i < N && j < N) { const o = v; if (s > 0) this.i.push(o, o + 1, o + N + 2, o, o + N + 2, o + N + 1); else this.i.push(o, o + N + 2, o + 1, o, o + N + 1, o + N + 2); }
        v++;
      }
    }
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('aCol', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('aKind', new THREE.Float32BufferAttribute(this.k, 1));
    g.setIndex(this.i);
    g.computeBoundingSphere();
    return g;
  }
}

/** Light for anything on the train: daylight outside, only the mouths and the lamps in a bore. */
export const ONBOARD = /* glsl */`
vec3 onboard(vec3 alb, vec3 n, float ao, float hz){
  float b = borePos(vW.z);
  float sh = (1. - b) * hz;
  sh = sh > .004 ? sh * shadowAt(vW, n) : 0.;
  vec3 c = alb * (uSunC * (max(dot(n, uLDir), 0.) * sh / PI_) + amb(n) * ao * (1. - b * .95));
  return c + alb * (boreSpill(vW.z) * .5 + vec3(.03, .028, .024)) * b;
}
`;

const PAINT_V = /* glsl */`
varying vec3 vP, vPn, vLv;
void main(){ vP = position; vPn = normal; place(position, normal); vLv = (cameraPosition - vW) * mat3(modelMatrix); }`;

const PAINT_F = ONBOARD + /* glsl */`
varying vec3 vP, vPn, vLv;
uniform float uEnd, uTail, uSeed, uHz, uBeam;     // uEnd 1: this car has a nose
float box(vec2 p, vec2 h, float r){ vec2 q = abs(p) - h + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float aa(float d){ float w = max(fwidth(d), 1e-4); return smoothstep(w, -w, d); }
void main(){
  vec3 n = normalize(vN), V = normalize(cameraPosition - vW);
  float x = vP.x, y = vP.y, z = vP.z, ax = abs(x);
  float nose = uEnd > .5 ? sat((z - ${NZ.toFixed(2)}) / ${NL.toFixed(2)}) : 0.;
  float flatSide = smoothstep(.55, .8, abs(vPn.x));
  vec3 white = vec3(.83, .845, .86), blue = vec3(.012, .045, .2), gold = vec3(.72, .42, .08), grey = vec3(.2, .215, .235);
  vec3 c = white;
  float gloss = 1.;
  // livery: a deep blue sweep under the windows that swells along the bill, with a fine gold line above it
  float lineTop = mix(1.72, .98, smoothstep(.0, 1., nose)) + .42 * smoothstep(.1, .45, nose) * (1. - smoothstep(.55, 1., nose));
  float lineLow = mix(1.36, .62, smoothstep(.25, 1., nose));
  float rise = y - lineTop;
  c = mix(c, blue, aa(rise) * aa(lineLow - y));
  c = mix(c, gold, aa(abs(y - lineTop - .075) - .022));
  c = mix(c, grey, aa(y - .74 + .1 * nose));
  // roof: soft grey with shallow ribs
  float roof = smoothstep(.72, .86, vPn.y) * (1. - smoothstep(.02, .12, nose)) * step(3.2, y);
  c = mix(c, vec3(.5, .52, .55) * (1. - .12 * smoothstep(.35, .5, abs(fract(x * 4.) - .5))), roof);
  // panel seams
  float seam = aa(abs(fract(z / 4.9 + .13) - .5) * 4.9 - .006) * step(nose, .001) * .35;
  c *= 1. - seam * step(y, 3.2);

  vec3 glow = vec3(0.);
  float glass = 0.;
  // saloon windows
  float endZ = uEnd > .5 ? ${(NZ - 1.9).toFixed(2)} : 9.9;
  float wz = fract(z / 1.04 + .5) - .5;
  float inRow = step(z, endZ) * step(-9.9, z);
  float win = box(vec2(wz * 1.04, y - 2.33), vec2(.335, .33), .11);
  float w1 = aa(win) * inRow * flatSide;
  float frame = aa(win - .035) * inRow * flatSide;
  c = mix(c, vec3(.06), frame);
  // doors at the ends of each car
  float dz = uEnd > .5 ? min(abs(z + 11.3), abs(z - 1.55)) : abs(abs(z) - 11.05);
  float door = box(vec2(dz, y - 2.12), vec2(.41, .95), .09);
  c = mix(c, c * .25, aa(abs(door) - .011) * flatSide);
  float dw = box(vec2(dz, y - 2.4), vec2(.17, .27), .08);
  float w2 = aa(dw) * flatSide;
  // windscreen: one dark wraparound pane on the canopy, and the driver's side window
  float w3 = 0.;
  if (nose > .05) {
    float zz = (z - 6.55) / 1.72;
    float ws = length(vec2(zz, x / mix(1.16, .78, sat(zz * .5 + .5)))) - 1.;
    w3 = aa(ws * .8) * smoothstep(.12, .3, vPn.y);
    c = mix(c, vec3(.02), aa(ws * .8 - .05) * smoothstep(.12, .3, vPn.y));
    float sd = box(vec2(z - 4.55 + (y - 2.5) * .55, y - 2.5), vec2(.5, .24), .12);
    w3 = max(w3, aa(sd) * flatSide);
    // lamps: slim slots low on the cheeks
    vec2 lp = vec2(z - 10.15 - (ax - .9) * 1.5, ax - .93);
    float slot = box(vec2(lp.x * .86 + lp.y * .2, lp.y - lp.x * -.24), vec2(.62, .085), .08);
    float up = smoothstep(.1, .3, vPn.y + vPn.z * .4);
    c = mix(c, vec3(.03), aa(slot - .045) * up);
    float led = aa(slot + .012) * up * (.75 + .25 * smoothstep(.1, .3, abs(fract(lp.x * 5.) - .5)));
    float on = .16 + uBeam;
    glow += led * (uTail > .5 ? vec3(1., .02, .01) * (.4 + uBeam * 1.2) : vec3(1., .95, .86) * on * 5.);
    // coupler cover seam
    c *= 1. - .5 * aa(abs(length(vec2(x, y - .78)) - .36) - .006) * smoothstep(.93, .97, nose);
  }
  // running gear in the shade of the skirts
  float bz = abs(abs(z) - 8.75);
  float arch = box(vec2(bz, y - .42), vec2(1.65, .36), .22);
  float gear = aa(arch) * smoothstep(.5, .7, abs(vPn.x)) * step(nose, .42);
  vec3 under = vec3(.018) + vec3(.1, .1, .105) * aa(length(vec2(abs(bz - .0) - 1.22, y - .43)) - .4) * (.6 + .4 * aa(length(vec2(bz - 1.22, y - .43)) - .16)) + vec3(.05) * aa(box(vec2(bz, y - .55), vec2(1.2, .07), .05));
  c = mix(c, under, gear);
  gloss *= 1. - gear;

  glass = max(max(w1, w2), w3);
  float ao = mix(.35, 1., smoothstep(.2, 1.1, y));
  float hz = horizonVis(uHz);
  vec3 o = onboard(c, n, ao, hz) + glow;
  float b = borePos(vW.z);
  vec3 R = reflect(-V, n);
  vec3 env = mirrorAt(R) * (1. - b) + (boreSpill(vW.z) * smoothstep(.2, 1., abs(R.z)) * .6 + .012) * b;
  float fr = pow(1. - max(dot(n, V), 0.), 5.);
  float lampsOn = max(uLamps, b);
  if (glass > .01) {
    // a lit saloon behind the pane: bright ceiling, a row of seat backs, the far windows
    vec3 g = vec3(.008, .01, .012);
    float room = w1 + w2 * .6;
    if (room > .01) {
      vec3 ld = -normalize(vLv);                    // ray into the car, car frame
      float t = 3.1 / max(abs(ld.x), .12);
      float hy = y + ld.y * t, hz2 = z + ld.z * t;
      float ts = (1.2 + .5 * step(.5, fract(uSeed))) / max(abs(ld.x), .12), sy = y + ld.y * ts, sz = z + ld.z * ts;
      vec3 wall = mix(vec3(.62, .55, .44), vec3(1., .93, .8) * 1.5, smoothstep(2.9, 3.3, hy));
      float ow = box(vec2((fract(hz2 / 1.04 + .5) - .5) * 1.04, hy - 2.33), vec2(.33, .33), .1);
      wall = mix(wall, vec3(.05, .06, .09) + uMid * .25, step(ow, 0.));
      float seat = box(vec2((fract(sz / 1.04 + .1) - .5) * 1.04, sy - 1.9), vec2(.17, .62), .12);
      wall = mix(wall, vec3(.05, .09, .2), step(seat, 0.));
      float who = fract(sin(floor(sz / 1.04 + .1) * 12.9 + uSeed * 7.1 + step(0., x) * 3.3) * 4375.5);
      float head = length(vec2((fract(sz / 1.04 + .1) - .28) * 1.04, sy - 2.48)) - .12;
      if (who < .4) wall = mix(wall, vec3(.04, .03, .025), step(head, 0.));
      g += wall * (.035 + .62 * lampsOn) * room;
    }
    float gf = .05 + .95 * fr;
    vec3 go = g + env * min(gf * 1.15 + .05, 1.) + uSunC * sunSpec(n, V, .08) * .05 * hz * (1. - b) * shadowAt(vW, n);
    o = mix(o, go, glass);
  }
  float coat = (.04 + .6 * fr) * gloss * (1. - glass) * (1. - .7 * roof);
  o = mix(o, env, coat);
  float sv = hz * (1. - b);
  if (sv > .01) o += uSunC * sunSpec(n, V, .2) * .045 * gloss * (1. - glass) * sv * shadowAt(vW, n);
  gl_FragColor = vec4(fogged(o), 1.);
  /*OUT*/
}`;

export function createTrain(scene, track) {
  const shared = { uHz: { value: -1 }, uBeam: { value: 0 } };
  const paint = (end, tail, seed) => material({ uniforms: { ...shared, uEnd: { value: end }, uTail: { value: tail }, uSeed: { value: seed } }, vs: PAINT_V, fs: PAINT_F });

  const noseStations = [[-13.5, 0, 0.985], [-13.42, 0]];
  for (const z of [-9, -4, 0, NZ]) noseStations.push([z, 0]);
  for (let i = 1; i <= 46; i++) { const t = i / 46, s = 1 - (1 - t) ** 1.35 * 1; noseStations.push([NZ + NL * s, s]); }
  // the very tip: rounded over
  noseStations.push([13.56, 1, 0.97], [13.62, 1, 0.9]);
  const nose = loft(noseStations, [-1, 1]);
  const mid = loft([[-12.25, 0, 0.985], [-12.17, 0], [-6, 0], [0, 0], [6, 0], [12.17, 0], [12.25, 0, 0.985]], [-1, 1]);
  const bellows = loft([[-0.5, 0, 0.93], [0.5, 0, 0.93]]);

  // ---- bolted-on things: roof gear, pantographs
  const part = material({
    uniforms: shared,
    vs: 'attribute vec3 aCol; varying vec3 vC; void main(){ vC = aCol; place(position, normal); }',
    fs: ONBOARD + 'varying vec3 vC; void main(){ vec3 n = normalize(vN); gl_FragColor = vec4(fogged(onboard(vC, n, 1., horizonVis(uHz))), 1.);\n/*OUT*/\n}'.replace('void main', 'uniform float uHz; void main'),
  });
  const roofKit = new Kit();
  const metal = [0.3, 0.31, 0.33], dark = [0.05, 0.052, 0.058];
  for (const z of [-6.2, 5.4]) roofKit.soft(0, 3.68, z, 1.7, 0.2, 3.2, 0.09, [0.42, 0.44, 0.47]);
  const roofGear = roofKit.geometry();
  const p = new Kit();
  for (const s of [-1, 1]) {
    p.soft(s * 1.12, 3.86, 0, 0.07, 0.62, 5.2, 0.03, [0.78, 0.8, 0.82]);                              // noise shields
    p.beam([s * 0.42, 3.75, -0.9], [s * 0.42, 3.92, -0.9], 0.07, [0.5, 0.2, 0.12]);
    p.beam([s * 0.42, 3.75, 0.9], [s * 0.42, 3.92, 0.9], 0.07, [0.5, 0.2, 0.12]);
  }
  p.box(-0.55, 3.9, -1, 0.55, 3.97, 1, metal);
  p.beam([0, 4.0, -0.8], [0, 4.5, 0.85], 0.045, dark); p.beam([0, 4.5, 0.85], [0, WIRE_Y - 0.06, -0.25], 0.032, dark);
  p.beam([-0.62, WIRE_Y - 0.04, -0.25], [0.62, WIRE_Y - 0.04, -0.25], 0.035, [0.2, 0.2, 0.2]);
  for (const s of [-1, 1]) p.beam([s * 0.62, WIRE_Y - 0.04, -0.25], [s * 0.86, WIRE_Y - 0.2, -0.25], 0.025, [0.2, 0.2, 0.2]);
  const panto = p.geometry();

  // ---- the consist
  let offset = 0;
  const vehicles = [];
  for (let i = 0; i < CARS; i++) {
    const end = i === 0 || i === CARS - 1, length = end ? NOSE_LEN : CAR_LEN;
    const group = new THREE.Group();
    const body = new THREE.Mesh(end ? nose : mid, paint(end ? 1 : 0, i === CARS - 1 ? 1 : 0, i * 1.37));
    if (i === CARS - 1) body.rotation.y = Math.PI;
    body.castShadow = true;
    group.add(body);
    const extras = [];
    const add = (g, m, z, flip) => { const mesh = new THREE.Mesh(g, m); mesh.position.z = z; if (flip) mesh.rotation.y = Math.PI; mesh.castShadow = true; group.add(mesh); extras.push(mesh); };
    if (!end) add(roofGear, part, 0);
    if (i === 1 || i === CARS - 2) add(panto, part, i === 1 ? -0.6 : 0.6, i !== 1);
    if (i > 0) add(bellows, bellowMat(), length / 2 + GAP / 2);
    scene.add(group);
    vehicles.push({ index: i, length, front: offset, pivotFront: length / 2 - 8.75, pivotRear: length / 2 + 8.75, group, body, extras, position: new THREE.Vector3(), quaternion: new THREE.Quaternion(), curvature: 0 });
    offset += length + GAP;
  }
  function bellowMat() {
    return (bellowMat.m ??= material({
      uniforms: shared, vs: 'varying vec3 vP; void main(){ vP = position; place(position, normal); }',
      fs: ONBOARD + 'uniform float uHz; varying vec3 vP; void main(){ float r = .5 + .5 * cos(vP.z * 60.); gl_FragColor = vec4(fogged(onboard(vec3(.035, .037, .04) * (.5 + r), normalize(vN), .7, horizonVis(uHz))), 1.);\n/*OUT*/\n}',
    }));
  }
  const length = offset - GAP;

  // ---- glare in front of the lamps
  const flareGeo = new THREE.PlaneGeometry(2, 2);
  const flares = [];
  const flareMat = (colour, size) => material({
    transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending,
    uniforms: { uCol: { value: new THREE.Vector3(...colour) }, uSize: { value: size }, uAmt: shared.uBeam, uDir: { value: new THREE.Vector3(0, 0, 1) } },
    vs: /* glsl */`uniform float uSize; uniform vec3 uDir; varying vec2 vQ; varying float vF;
      void main(){ vec4 c = modelMatrix * vec4(0., 0., 0., 1.); vec3 to = normalize(cameraPosition - c.xyz); vF = smoothstep(.05, .9, dot(to, uDir));
        vec4 v = viewMatrix * vec4(c.xyz + to * .6, 1.); float s = uSize * (1. + min(-v.z, 400.) * .018); v.xy += position.xy * s; vQ = position.xy; vW = c.xyz; vN = vec3(0.); gl_Position = projectionMatrix * v; }`,
    fs: /* glsl */`uniform vec3 uCol; uniform float uAmt; varying vec2 vQ; varying float vF;
      void main(){ float r = length(vQ); float g = pow(max(1. - r, 0.), 3.) + exp(-r * r * 60.) * 2.2; gl_FragColor = vec4(uCol * g * vF * uAmt * .5, 1.); }`,
  });
  for (const s of [-1, 1]) {
    const a = new THREE.Mesh(flareGeo, flareMat([1, 0.93, 0.8], 1.5)), b = new THREE.Mesh(flareGeo, flareMat([1, 0.06, 0.03], 0.6));
    a.position.set(s * 0.95, 1.5, 10.3); b.position.set(s * 0.95, 1.5, -10.3);
    a.renderOrder = b.renderOrder = 20;
    vehicles[0].group.add(a); vehicles[CARS - 1].group.add(b);
    flares.push([a, 0, 1], [b, CARS - 1, -1]);
  }

  const a = {}, b = {}, m = new THREE.Matrix4(), q = new THREE.Quaternion();
  const X = new THREE.Vector3(), Y = new THREE.Vector3(), Z = new THREE.Vector3(), UPV = new THREE.Vector3(0, 1, 0), RZ = new THREE.Vector3(0, 0, 1);
  function update(sFront, time, speed, originZ) {
    const life = Math.min(1, speed / 30);
    for (const v of vehicles) {
      track.frameAt(sFront - v.front - v.pivotFront, a); track.frameAt(sFront - v.front - v.pivotRear, b);
      v.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
      Z.set(a.x - b.x, a.y - b.y, a.z - b.z).normalize(); X.crossVectors(UPV, Z).normalize(); Y.crossVectors(Z, X);
      v.quaternion.setFromRotationMatrix(m.makeBasis(X, Y, Z));
      v.curvature = (a.curvature + b.curvature) / 2;
      const ph = v.index * 2.37;
      // a bullet train leans gently into its curves and barely stirs
      q.setFromAxisAngle(RZ, life * 0.0016 * Math.sin(time * 1.9 + ph) - v.curvature * Math.min(speed * speed, 3600) * 0.0045);
      v.quaternion.multiply(q);
      v.position.y += life * 0.003 * Math.sin(time * 7.4 + ph);
      v.group.position.set(v.position.x, v.position.y, v.position.z - originZ);
      v.group.quaternion.copy(v.quaternion);
    }
    for (const [mesh, i, s] of flares) { mesh.material.uniforms.uDir.value.set(0, 0, s).applyQuaternion(vehicles[i].quaternion); mesh.visible = shared.uBeam.value > 0.01; }
  }
  const f = {};
  return {
    vehicles, length, shared, update, partMaterial: part,
    localToWorld(i, x, y, z, out = new THREE.Vector3()) { const v = vehicles[i]; return out.set(x, y, z).applyQuaternion(v.quaternion).add(v.position); },
    pointAlong(sFront, back, lateral, height, out = new THREE.Vector3()) { track.frameAt(sFront - back, f); return out.set(f.x + f.sx * lateral, f.y + height, f.z + f.sz * lateral); },
  };
}
