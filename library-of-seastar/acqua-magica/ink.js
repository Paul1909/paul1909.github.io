// Ink-on-paper look: toon fill with pen hatching, wobbly green outlines, and the colour "flood" of the magic water.
import * as THREE from './three.min.js';
THREE.ColorManagement.enabled = false;
export { THREE };
export const INK = '#0f7a5c';
export const U = {
  uT: { value: 0 }, uPx: { value: .001 }, uLine: { value: 2.6 },
  uFlood: { value: new THREE.Vector4(3, 0, .5, 0) },            // centre + radius of the colour
  uSky: { value: new THREE.Vector4(.5, .5, 0, 1) },              // same on screen: centre, radius, aspect
  uOff: { value: new THREE.Vector2() }, uCell: { value: 24 }, uRes: { value: new THREE.Vector2(1, 1) }, uNight: { value: 0 }, uDark: { value: 0 },          // night sky; uDark also dims the paper
};
const COMMON = `
  const vec3 INK = vec3(.0588,.4784,.3608), PAPER = vec3(.945,.925,.9), GRID = vec3(.7,.67,.62);
  float ln(float x, float w){ float f = fwidth(x); float d = abs(fract(x - .5) - .5); return (1. - smoothstep(w - f*.5, w + f, d)) * (1. - smoothstep(.25, .6, f)); }
  float h1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
  float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h1(i), h1(i+vec2(1,0)), f.x), mix(h1(i+vec2(0,1)), h1(i+vec2(1,1)), f.x), f.y); }`;
const VERT = `
  attribute vec4 col; varying vec4 vC; varying vec3 vN, vW, vP; uniform vec4 uFlood; uniform float uGrow;
  void main(){ vec4 p = vec4(position, 1.); vec3 n = normal;
    #ifdef USE_INSTANCING
      if (uGrow > .5) { vec3 o = (modelMatrix * instanceMatrix[3]).xyz; float g = clamp((uFlood.w - distance(o.xz, uFlood.xz)) * .25, 0., 1.); g = g * (1. + sin(g * 3.1416) * .7); p.xyz *= g; }
      p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
    #endif
    vec4 w = modelMatrix * p; vW = w.xyz; vP = position; vC = col; vN = normalize(mat3(modelMatrix) * n);
    gl_Position = projectionMatrix * viewMatrix * w; }`;
const FRAG = `
  varying vec4 vC; varying vec3 vN, vW, vP; uniform vec4 uFlood; uniform float uT, uGround, uDrain, uDark, uLit; ${COMMON}
  void main(){
    float e = ns(vW.xz * .9) * 2.2, d = distance(vW.xz, uFlood.xz) + e;
    float fl = step(d, uFlood.w), edge = (1. - smoothstep(0., .22, abs(d - uFlood.w))) * step(.1, uFlood.w);
    float k = max(vC.a, fl) * (1. - uDrain);
    vec3 paper = PAPER * 1.03;
    vec3 c = vC.rgb;
    if (uGround > .5) { // squared paper, then meadow
      float g = max(ln(vW.x / .42, .035), ln(vW.z / .42, .035));
      paper = mix(PAPER, GRID, g * .8);
      c = mix(c, c * 1.09, step(.52, ns(vW.xz * .35))); c = mix(c, c * .93, step(.66, ns(vW.xz * 2.1 + 9.)));
    }
    float nl = dot(normalize(vN), normalize(vec3(.42, .78, .62)));
    float sh = 1. - smoothstep(.16, .2, nl);
    float ha = ln((vP.x + vP.y * .9 + vP.z * .7) * 3.6, .1);
    float st = ns(vec2((vP.x - vP.y * .8) * 9., (vP.x + vP.y) * .9));
    c *= 1. - .07 * st;                                   // felt-tip streaks
    c = mix(c, c * vec3(.86, .8, .86), sh);
    vec3 o = mix(paper, c, k);
    float ink = step(distance(vC.rgb, INK), .02);
    if (uGround < .5) o = mix(o, INK, sh * ha * (1. - ink) * mix(.75, .28, k));
    o = mix(o, INK, edge * (1. - vC.a));
    o *= mix(vec3(1.), vec3(.5, .56, .8), uDark * (1. - uLit));
    gl_FragColor = vec4(o, 1.); }`;
export const mk = (o = {}) => new THREE.ShaderMaterial({ uniforms: { ...U, uGround: { value: o.ground ? 1 : 0 }, uGrow: { value: o.grow ? 1 : 0 }, uDrain: { value: 0 }, uLit: { value: o.lit ? 1 : 0 } }, vertexShader: VERT, fragmentShader: FRAG, side: o.side ?? THREE.DoubleSide });
export const MAT = {
  fill: mk(), ground: mk({ ground: 1 }), grow: mk({ grow: 1 }),
  line: new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: U,
    vertexShader: `attribute vec3 sn; uniform float uT, uPx, uLine;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); vec3 n = normalMatrix * sn; float l = length(n);
        float b = sin(dot(position, vec3(3.1, 4.7, 2.3)) * 1.9 + floor(uT * 6.) * 2.4);  // the line "boils" like hand-drawn animation
        if (l > .0001) mv.xyz += n / l * uPx * uLine * -mv.z * (.95 + .33 * b);
        gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `void main(){ gl_FragColor = vec4(.0588,.4784,.3608, 1.); }` }),
  shadow: new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: U,
    vertexShader: `varying vec2 v; varying vec3 vW; void main(){ v = position.xy; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying vec2 v; varying vec3 vW; uniform vec4 uFlood; ${COMMON}
      void main(){ float r = length(v) + (ns(vW.xz * 4.) - .5) * .25; float a = step(r, .92); float h = ln((vW.x + vW.z * 1.3) * 3.2, .12);
        float f = step(distance(vW.xz, uFlood.xz), uFlood.w); gl_FragColor = vec4(mix(INK, vec3(.1,.3,.16), f), a * mix(h * .8, .3, f)); }` }),
  sky: new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: U,
    vertexShader: `varying vec2 v; void main(){ v = position.xy * .5 + .5; gl_Position = vec4(position.xy, .9999, 1.); }`,
    fragmentShader: `varying vec2 v; uniform vec4 uSky; uniform vec2 uOff, uRes; uniform float uCell, uT, uNight; ${COMMON}
      void main(){ vec2 q = (v * uRes + uOff) / uCell; float g = max(ln(q.x, .035), ln(q.y, .035));
        vec3 p = mix(PAPER, GRID, g * .62); p *= .985 + .03 * ns(v * uRes * .35);
        vec2 s = (v - uSky.xy) * vec2(uSky.w, 1.); float an = atan(s.y, s.x), d = length(s) + (ns(v * 9.) - .5) * .12;
        float f = step(d, uSky.z) * step(.001, uSky.z), e = (1. - smoothstep(0., .008, abs(d - uSky.z))) * step(.01, uSky.z);
        float ray = step(.5, fract(an * 2.5464 + uT * .02));
        vec3 c = mix(vec3(.86, .97, .98), vec3(.36, .7, .95), smoothstep(.15, .95, v.y)); c = mix(c, vec3(1.), ray * .1);
        vec3 o = mix(mix(p, c, f), INK, e);
        vec2 sq = q * .5, si = floor(sq), sf = fract(sq) - .5; float hh = h1(si); // pen stars, one in a few squares
        vec2 so = (vec2(h1(si + 3.7), h1(si + 9.1)) - .5) * .5; vec2 sp = abs(sf - so); float sz = .1 + .12 * h1(si + 5.) + .03 * sin(uT * 2. + hh * 40.);
        float star = step(.72, hh) * step(pow(sp.x, .5) + pow(sp.y, .5), pow(sz, .5));
        vec3 n = mix(vec3(.09, .2, .42), vec3(.04, .09, .24), v.y); n = mix(n, n * 1.5, g * .5); n = mix(n, vec3(1., .96, .78), star);
        gl_FragColor = vec4(mix(o, n, uNight), 1.); }` }),
};
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E3 = new THREE.Euler(), V = (x, y, z) => new THREE.Vector3(x, y, z);
// One piece: geometry, colour, position, options (rx ry rz s sx sy sz, flat = no outline, on = coloured before the finale).
export function P(g, c, x = 0, y = 0, z = 0, o = {}) {
  const s = o.s ?? 1; g = g.index ? g.toNonIndexed() : g.clone();
  g.applyMatrix4(M4.compose(V(x, y, z), Q.setFromEuler(E3.set(o.rx || 0, o.ry || 0, o.rz || 0)), V(s * (o.sx ?? 1), s * (o.sy ?? 1), s * (o.sz ?? 1))));
  if ((o.sx ?? 1) * (o.sy ?? 1) * (o.sz ?? 1) < 0) for (const k in g.attributes) { const a = g.attributes[k], n = a.itemSize, v = a.array; for (let i = 0; i < a.count; i += 3) for (let j = 0; j < n; j++) { const p = (i + 1) * n + j, q = (i + 2) * n + j, t = v[p]; v[p] = v[q]; v[q] = t; } } // mirrored: keep the faces pointing out
  return { g, c, flat: !!o.flat || c === INK, on: o.on };
}
// Merge pieces into one mesh plus its ink outline.
export function build(parts, { on = true, outline = true, mat = MAT.fill } = {}) {
  const n = parts.reduce((a, p) => a + p.g.attributes.position.count, 0);
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 4), sn = new Float32Array(n * 3);
  const C = new THREE.Color(); let o = 0;
  for (const p of parts) {
    const a = p.g.attributes.position, b = p.g.attributes.normal, map = new Map(), keys = []; C.set(p.c); const al = (p.on ?? on) || p.c === INK ? 1 : 0;
    for (let i = 0; i < a.count; i++) {
      const x = a.getX(i), y = a.getY(i), z = a.getZ(i), k = Math.round(x * 400) + ',' + Math.round(y * 400) + ',' + Math.round(z * 400); keys.push(k);
      const nx = b.getX(i), ny = b.getY(i), nz = b.getZ(i), s = map.get(k); if (s) { s[0] += nx; s[1] += ny; s[2] += nz; } else map.set(k, [nx, ny, nz]);
      pos.set([x, y, z], (o + i) * 3); nor.set([nx, ny, nz], (o + i) * 3); col.set([C.r, C.g, C.b, al], (o + i) * 4);
    }
    if (!p.flat) for (let i = 0; i < a.count; i++) sn.set(map.get(keys[i]), (o + i) * 3);
    o += a.count;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.setAttribute('col', new THREE.BufferAttribute(col, 4)); g.setAttribute('sn', new THREE.BufferAttribute(sn, 3));
  const r = new THREE.Group(), m = new THREE.Mesh(g, mat); r.add(m); r.fill = m;
  if (outline && parts.some(p => !p.flat)) r.add(new THREE.Mesh(g, MAT.line));
  return r;
}
// --- shapes ---
export const curve = (pts, n = 14, closed = false) => new THREE.CatmullRomCurve3(pts.map(p => V(p[0], p[1], p[2] || 0)), closed).getPoints(pts.length * n / 2 | 0);
export const ring = pts => { const p = curve(pts, 10, true); p.pop(); return p; };
export const shape = pts => new THREE.Shape(pts.map(p => new THREE.Vector2(p.x ?? p[0], p.y ?? p[1])));
export function slab(sh, depth = .3, bevel = .08, seg = 3) {
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: seg, curveSegments: 10 });
  g.translate(0, 0, -depth / 2); return g;
}
export const flat = sh => new THREE.ShapeGeometry(sh, 10);
export const disc = (rx, ry = rx) => new THREE.CircleGeometry(1, 28).scale(rx, ry, 1);
export const ball = (r, a = 24, b = 16) => new THREE.SphereGeometry(r, a, b);
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (a, b, h, n = 18) => new THREE.CylinderGeometry(a, b, h, n);
export function rbox(w, h, d, r = .15) { const a = w / 2, b = h / 2, s = new THREE.Shape(); s.moveTo(-a + r, -b); s.lineTo(a - r, -b); s.quadraticCurveTo(a, -b, a, -b + r); s.lineTo(a, b - r); s.quadraticCurveTo(a, b, a - r, b); s.lineTo(-a + r, b); s.quadraticCurveTo(-a, b, -a, b - r); s.lineTo(-a, -b + r); s.quadraticCurveTo(-a, -b, -a + r, -b); return slab(s, Math.max(.01, d - .12), .06, 2); }
// A pen stroke: round tube with round ends.
export function pen(pts, r = .045, closed = false) {
  const c = new THREE.CatmullRomCurve3(pts.map(p => V(p[0], p[1], p[2] || 0)), closed);
  const t = new THREE.TubeGeometry(c, Math.max(4, pts.length * 7), r, 6, closed).toNonIndexed(); if (closed) return t;
  const gs = [t, ball(r, 8, 6).toNonIndexed().translate(...c.getPoint(0).toArray()), ball(r, 8, 6).toNonIndexed().translate(...c.getPoint(1).toArray())];
  const g = new THREE.BufferGeometry();
  for (const k of ['position', 'normal']) { const a = gs.map(q => q.attributes[k].array), f = new Float32Array(a.reduce((s, q) => s + q.length, 0)); let o = 0; for (const q of a) { f.set(q, o); o += q.length; } g.setAttribute(k, new THREE.BufferAttribute(f, 3)); }
  return g;
}
export const circ = (r, n = 14, ry = r) => Array.from({ length: n }, (_, i) => [Math.cos(i / n * 6.2832) * r, Math.sin(i / n * 6.2832) * ry]);
export const spiral = (r, t = 2.2, n = 22) => Array.from({ length: n }, (_, i) => { const k = i / (n - 1); return [Math.cos(k * t * 6.283) * r * (1 - k * .9), Math.sin(k * t * 6.283) * r * (1 - k * .9)]; });
// Handwritten word (from the comic) as 3D letters, centred, width w.
export function word(o, w, depth = .06) {
  const k = w / o.w, polys = o.p.map(q => { const a = []; for (let i = 0; i < q.length; i += 2) a.push(new THREE.Vector2(q[i], -q[i + 1])); return a; });
  const inside = (p, q) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) if ((q[i].y > p.y) !== (q[j].y > p.y) && p.x < (q[j].x - q[i].x) * (p.y - q[i].y) / (q[j].y - q[i].y) + q[i].x) c = !c; return c; };
  const par = polys.map((p, i) => polys.findIndex((q, j) => i !== j && inside(p[0], q))), sh = polys.map((p, i) => par[i] < 0 ? new THREE.Shape(p) : null);
  polys.forEach((p, i) => { if (par[i] >= 0 && sh[par[i]]) sh[par[i]].holes.push(new THREE.Path(p)); });
  const g = new THREE.ExtrudeGeometry(sh.filter(Boolean), { depth: depth / k, bevelEnabled: false });
  g.translate(-o.w / 2, (o.t + o.b) / 2, 0); g.scale(k, k, k); return g;
}
