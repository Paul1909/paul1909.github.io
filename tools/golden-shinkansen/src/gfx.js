// Shared uniforms and GLSL for every material. One atmosphere drives sky, haze, ambient light and reflections,
// so distant land fades into exactly the colour of the sky behind it. Plain WebGL 2: no WebGPU, no compute.
// The atmosphere model is a GLSL port of The Golden Line's (MIT, see LICENSE).
import * as THREE from 'three';
import { SUN_AZIMUTH } from './line/world/config.js';
import { deg } from './line/core/math.js';

const u = (value) => ({ value });
const col = () => u(new THREE.Color());
const blank = (v) => {
  const t = new THREE.DataTexture(new Uint8Array(v), 1, 1);
  t.needsUpdate = true;
  return t;
};

export const U = {
  uTime: u(0), uSunDir: u(new THREE.Vector3(0, 0.2, 1)), uLDir: u(new THREE.Vector3(0, 0.2, 1)), uSunTan: u(0.2), uSunC: col(), uSunVis: u(1),
  uZen: col(), uMid: col(), uHorS: col(), uHorA: col(), uGlow: col(), uFogS: col(), uFogA: col(),
  uFogD: u(0.0002), uValD: u(0.0018), uValB: u(-30), uValF: u(1 / 19), uHaze: u(1),
  uCloudL: col(), uCloudS: col(), uCloudA: u(0.45), uCloudSh: u(new THREE.Vector2()), uStars: u(0), uLamps: u(0),
  uHemiS: col(), uHemiG: col(), uEnvU: col(), uEnvD: col(), uGround: col(), uBounce: col(), uFill: u(1),
  uNoise: u(blank([128, 128, 128, 128])), uSlope: u(blank([128, 128, 128, 128])),
  uSh0: u(null), uSh1: u(null), uShM0: u(new THREE.Matrix4()), uShM1: u(new THREE.Matrix4()), uShOn: u(0), uShT: u(1 / 1536),
  uTunIn: u(1e7), uTunOut: u(1e7 + 1), uInside: u(0), uPix: u(0.001), uHead: u(new THREE.Vector3(0, -1000, 0)), uHeadDir: u(new THREE.Vector3(0, 0, 1)), uHeadOn: u(0),
  uFuji: u(new THREE.Vector2(0, -1)), uPeakC: col(), uMoonDir: u(new THREE.Vector3(0, 0.24, -1)), uMoonC: col(),
  uSnow: u(0),      // Christmas mode, 0..1: snow on the land and every light switched on
};

const f2 = (x) => x.toFixed(6);
export const SUN_FLAT = [Math.sin(SUN_AZIMUTH), Math.cos(SUN_AZIMUTH)];

export const COMMON = /* glsl */`
precision highp sampler2DArray;
precision highp sampler2DShadow;
#define PI_ 3.14159265
#define SUNF vec2(${f2(SUN_FLAT[0])}, ${f2(SUN_FLAT[1])})
uniform float uTime, uSunTan, uSunVis, uFogD, uValD, uValB, uValF, uHaze, uCloudA, uStars, uLamps, uFill, uShOn, uShT, uTunIn, uTunOut, uInside, uPix, uHeadOn, uSnow;
uniform vec3 uSunDir, uLDir, uSunC, uZen, uMid, uHorS, uHorA, uGlow, uFogS, uFogA, uCloudL, uCloudS, uHemiS, uHemiG, uEnvU, uEnvD, uGround, uBounce, uHead, uHeadDir;
uniform vec2 uCloudSh, uFuji;
uniform vec3 uPeakC, uMoonDir, uMoonC;
uniform sampler2D uNoise, uSlope;
float sat(float x){ return clamp(x, 0., 1.); }
vec3 lin(vec3 c){ return c * c * (c * .305306 + .682171) + c * .012523; }
const vec3 SNOW = vec3(.69, .735, .82);
/** How much snow lies here: on whatever faces the sky, ragged at the rim. */
float snowOn(vec3 n, vec3 w){ return uSnow * smoothstep(.34, .62, n.y + (textureLod(uNoise, w.xz / 3. + w.y * .21, 0.).g - .5) * .4); }
vec3 bulbColour(float h){ return h < .24 ? vec3(1., .07, .04) : h < .46 ? vec3(1., .5, .1) : h < .66 ? vec3(.08, .85, .16) : h < .82 ? vec3(.1, .3, 1.) : vec3(1., .78, .46); }
float horizonVis(float h){ return smoothstep(h - .014, h + .03, uSunTan); }
`;

export const VERT = COMMON + /* glsl */`
varying vec3 vW;
varying vec3 vN;
mat4 objMat(){
#ifdef USE_INSTANCING
  return modelMatrix * instanceMatrix;
#else
  return modelMatrix;
#endif
}
void place(vec3 p, vec3 n){
  mat4 m = objMat();
  vec4 w = m * vec4(p, 1.);
  vW = w.xyz;
  vN = normalize(mat3(m) * n);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`;

export const FRAG = COMMON + /* glsl */`
uniform sampler2DShadow uSh0, uSh1;
uniform mat4 uShM0, uShM1;
varying vec3 vW;
varying vec3 vN;

vec3 haze(vec3 rd){
  vec2 flatd = normalize(rd.xz + vec2(1e-5, 0.));
  float toward = max(dot(flatd, SUNF), 0.);
  vec3 c = mix(uFogA, uFogS, toward * toward * toward);
  float mu = max(dot(rd, uSunDir), 0.);
  return c + uGlow * (pow(mu, 7.) * .2 + pow(mu, 48.) * .45);
}
float airDepth(vec3 rd, float dist){
  float x = max(uValF * rd.y * dist, -40.);
  float f = abs(x) < 1e-3 ? 1. - x * .5 : (1. - exp(-x)) / x;
  float eye = exp(min(-uValF * (cameraPosition.y - uValB), 2.2));
  return uFogD * max(dist - 35., 0.) + uValD * eye * dist * f * smoothstep(20., 220., dist);
}
vec3 fogged(vec3 c){
  vec3 v = vW - cameraPosition;
  float dist = length(v);
  vec3 rd = v / max(dist, 1e-4);
  vec3 T = exp(-vec3(.9, 1., 1.16) * (airDepth(rd, dist) * uHaze));
  return c * T + haze(rd) * (1. - T);
}
float tap(sampler2DShadow s, vec3 p, float r){
  float t = uShT * r;
  return (texture(s, p) * 2. + texture(s, p + vec3(t, t * .4, 0.)) + texture(s, p + vec3(-t * .4, t, 0.)) + texture(s, p + vec3(-t, -t * .4, 0.)) + texture(s, p + vec3(t * .4, -t, 0.))) / 6.;
}
float shadowAt(vec3 w, vec3 n){
  if (uShOn < .5) return 1.;
  vec3 a = (uShM0 * vec4(w + n * .05 + uLDir * .04, 1.)).xyz;
  vec2 e0 = abs(a.xy - .5);
  float k0 = smoothstep(.49, .44, max(e0.x, e0.y));
  float s = 1.;
  if (k0 < 1.) {
    vec3 b = (uShM1 * vec4(w + n * .55 + uLDir * .9, 1.)).xyz;
    vec2 e1 = abs(b.xy - .5);
    float k1 = smoothstep(.49, .42, max(e1.x, e1.y));
    if (k1 > 0. && b.z < 1.) s = mix(1., tap(uSh1, b, 1.1), k1);
  }
  if (k0 > 0. && a.z < 1.) s = mix(s, tap(uSh0, a, 1.3), k0);
  return s;
}
/** Sky fill plus the light the sunlit country throws back. */
vec3 amb(vec3 n){
  float h = n.y * .5 + .5;
  vec3 c = mix(uHemiG, uHemiS, h) / PI_ + mix(uEnvD, uEnvU, h);
  float toward = max(dot(n.xz, SUNF), 0.);
  return c + uGlow * toward * .07 + uBounce * (1. - h) * .5;
}
vec3 headLight(vec3 n){
  if (uHeadOn < .01) return vec3(0.);
  vec3 d = vW - uHead;
  float r = length(d);
  vec3 l = d / max(r, .01);
  float cone = smoothstep(.86, .985, dot(l, uHeadDir));
  return vec3(1., .93, .8) * (cone * max(dot(n, -l), .12) * uHeadOn * 260. / (60. + r * r * .5));
}
vec3 lit(vec3 alb, vec3 n, float ao, float hz, float lift){
  float sh = hz > .004 ? hz * shadowAt(vW, n) : 0.;
  float face = max(max(dot(n, uLDir), 0.), lift);
  return alb * (uSunC * (face * sh / PI_) + amb(n) * ao + headLight(n));
}
/** The clear sky, cheap enough for paint, glass and water to look at. */
vec3 skyBase(vec3 rd){
  float up = max(rd.y, 0.);
  vec2 fl = normalize(rd.xz + vec2(1e-5, 0.));
  float side = pow(max(dot(fl, SUNF) * .5 + .5, 0.), 3.2);
  vec3 c = mix(mix(uHorA, uHorS, side), uMid, smoothstep(0., .24, up));
  c = mix(c, uZen, smoothstep(.08, .78, up));
  float mu = max(dot(rd, uSunDir), 0.);
  c += uGlow * (pow(mu, 5.) * .2 + pow(mu, 28.) * .42 + exp(up * -13.) * side * .22);
  c = mix(haze(rd), c, smoothstep(0., .075, up));
  return c;
}
// Mount Fuji by its real figures, in kilometres: 3.776 high, the summit rim 0.7 across, flanks that fall away as a
// logarithmic curve (35 degrees under the rim, almost nothing 16 km out), seen from 25 km, as from Shin-Fuji station.
#define FUJI_D 25.
float fujiH(float r){ return 3.98 * exp(-max(r - .36, 0.) / 5.3) - .204; }
/** The sun leaves the summit last: how much of its disc still clears the Earth's edge at height h (km). */
float sunAtHeight(float h){ float e = asin(clamp(uSunDir.y, -1., 1.)), dip = .01772 * sqrt(max(h, 0.)) + .0098; return smoothstep(-dip - .005, -dip + .009, e); }
/** The moon as a ball lit by the real sun, so its phase is always right for where it stands. x: sunlit, y: on the disc. */
#define MOON_R .044
vec2 moonDisc(vec3 rd){
  vec3 r = normalize(cross(vec3(0., 1., 0.), uMoonDir)), u = cross(uMoonDir, r);
  vec2 q = vec2(dot(rd, r), dot(rd, u)) / MOON_R; float d2 = dot(q, q);
  if (d2 > 1. || dot(rd, uMoonDir) < 0.) return vec2(0.);
  vec3 n = r * q.x + u * q.y - uMoonDir * sqrt(1. - d2);
  return vec2(smoothstep(-.06, .22, dot(n, uSunDir)), 1.);
}
/** Still water: the sky with the mountain and the moon standing on their heads in it. */
vec3 mirrorSky(vec3 rd){
  vec3 c = skyBase(rd);
  float mu = max(dot(rd, uMoonDir), 0.), ang = acos(min(mu, 1.));
  vec2 m = moonDisc(rd);
  c += uMoonC * (m.y * (m.x * .9 + .07) + exp(ang * -16.) * .16);
  vec2 fl = normalize(rd.xz + vec2(1e-5, 0.));
  float ca = dot(fl, uFuji);
  if (ca > .7) {
    float sa = fl.x * uFuji.y - fl.y * uFuji.x, te = rd.y / max(length(rd.xz), .01), h = te * FUJI_D * ca;
    float top = fujiH(abs(sa) * FUJI_D), k = smoothstep(-.12, .12, top - h);
    if (k > 0.) {
      vec2 perp = vec2(uFuji.y, -uFuji.x) * clamp(sa * 14., -1., 1.);
      float face = max(dot(normalize(vec3(perp.x * .5 - uFuji.x * .35, .8, perp.y * .5 - uFuji.y * .35)), uSunDir), 0.) * sunAtHeight(h);
      vec3 l = uPeakC * face / PI_ + uHemiS * .34;
      vec3 b = l * mix(vec3(.06, .085, .13), vec3(.86, .9, .98), smoothstep(2.0, 2.7, h + sin(sa * 190.) * .16));
      c = mix(c, mix(haze(rd), b, smoothstep(-.1, 1.9, h) * .85), k);
    }
  }
  return c;
}
/** What a polished thing sees: sky above, lit country below. */
vec3 mirrorAt(vec3 rd){
  vec3 c = skyBase(vec3(rd.x, max(rd.y, .02), rd.z));
  vec3 g = uGround * .55 + haze(rd) * .22;
  return mix(g, c, smoothstep(-.05, .03, rd.y));
}
float sunSpec(vec3 n, vec3 v, float rough){
  vec3 h = normalize(v + uLDir);
  float a = rough * rough, d = max(dot(n, h), 0.);
  float k = d * d * (a * a - 1.) + 1.;
  return a * a / (PI_ * k * k) * max(dot(n, uLDir), 0.);
}
/** 0 in the open, 1 a few metres inside the nearest bore. */
float borePos(float z){ return smoothstep(0., 12., min(z - uTunIn, uTunOut - z)); }
/** Daylight that reaches into a bore from its two mouths. */
vec3 boreSpill(float z){
  float o = max(uTunOut - z, 0.), i = max(z - uTunIn, 0.);
  return (mix(uFogA, uFogS, .55) * .9 + uHorS * .22) * (70. / (o * o * 1.1 + 70.) + 30. / (i * i * 1.5 + 30.));
}
`;
export const OUT = /* glsl */`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;

export function material({ vs, fs, uniforms = {}, ...rest }) {
  const m = new THREE.ShaderMaterial({
    vertexShader: VERT + vs,
    fragmentShader: FRAG + fs.replace('/*OUT*/', OUT),
    ...rest,
  });
  m.uniforms = { ...U, ...uniforms };          // shared by reference: set once a frame, read by all
  return m;
}

const dir = new THREE.Vector3();
function towardSun(elevation, out) {
  const e = deg(elevation);
  return out.set(Math.sin(SUN_AZIMUTH) * Math.cos(e), Math.sin(e), Math.cos(SUN_AZIMUTH) * Math.cos(e));
}

/** Copy one moment of the time-of-day track into the shared uniforms. */
export function applyHour(p, snow = 0) {
  towardSun(p.sunElevation, dir);
  U.uSunDir.value.copy(dir);
  towardSun(Math.max(p.sunElevation, 1.8), U.uLDir.value);
  U.uSunTan.value = Math.tan(deg(p.sunElevation));
  U.uSunVis.value = Math.max(0, Math.min(1, (p.sunElevation + 1) / 2));
  U.uSunC.value.copy(p.sunColor).multiplyScalar(p.sunIntensity);
  U.uZen.value.copy(p.skyZenith); U.uMid.value.copy(p.skyMid);
  U.uHorS.value.copy(p.skyHorizonSun).multiplyScalar(1.12); U.uHorA.value.copy(p.skyHorizonAway);
  U.uGlow.value.copy(p.skyGlow).multiplyScalar(p.glow);
  U.uFogS.value.copy(p.fogSun); U.uFogA.value.copy(p.fogAway);
  U.uFogD.value = p.fogDensity; U.uValD.value = p.valleyDensity;
  U.uCloudL.value.copy(p.cloudLit); U.uCloudS.value.copy(p.cloudShade); U.uCloudA.value = p.cloudAmount;
  U.uStars.value = p.stars; U.uLamps.value = p.lamps;
  U.uHemiS.value.copy(p.hemiSky).multiplyScalar(p.hemiIntensity);
  U.uHemiG.value.copy(p.hemiGround).multiplyScalar(p.hemiIntensity);
  U.uGround.value.copy(p.hemiGround).multiplyScalar(0.8);
  const e = U.uEnvU.value, t = new THREE.Color();
  e.copy(p.skyZenith).multiplyScalar(0.3).add(t.copy(p.skyMid).multiplyScalar(0.42)).add(t.copy(p.skyHorizonSun).multiplyScalar(0.16)).add(t.copy(p.skyHorizonAway).multiplyScalar(0.12)).multiplyScalar(0.55);
  U.uEnvD.value.copy(U.uGround.value).multiplyScalar(0.55);
  U.uBounce.value.copy(p.sunColor).multiplyScalar(p.sunIntensity * 0.036 * U.uSunVis.value);
  U.uFill.value = p.groundFill;
  // light on the summit: it goes on burning after the land has gone dark, redder as the sun's path through the air lengthens
  const low = Math.max(0, Math.min(1, (2.2 - p.sunElevation) / 4));
  U.uPeakC.value.copy(p.sunColor).multiplyScalar(p.sunIntensity).lerp(t.setRGB(3.3, 0.72, 0.36), low);
  U.uMoonC.value.copy(p.moonColor).multiplyScalar(p.moon);
  U.uSnow.value = snow;
  if (snow > 0) {                                  // white land throws the sky back up; the air fills with flakes
    const h = U.uHemiS.value, g = h.r * 0.3 + h.g * 0.5 + h.b * 0.2;      // a colder dusk: less violet in the shade
    h.lerp(t.setRGB(g * 0.8, g * 0.98, g * 1.3), snow * 0.6);
    U.uHemiG.value.lerp(t.copy(U.uHemiS.value).multiplyScalar(0.62), snow * 0.75);
    U.uGround.value.lerp(t.copy(U.uHemiS.value).multiplyScalar(0.36), snow * 0.8);
    U.uEnvD.value.lerp(t.copy(e).multiplyScalar(0.6), snow * 0.7);
    U.uFogD.value *= 1 + snow * 0.7; U.uCloudA.value = Math.min(0.9, U.uCloudA.value + snow * 0.12);
    U.uLamps.value = Math.max(U.uLamps.value, snow * 0.42);
  }
}
