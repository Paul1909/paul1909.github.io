// Every structure material in WebGL 2 GLSL: walls, roofs and glass; weathered masonry; ballast and rails; the inside
// of a tunnel; wires; ivy; straw; turf; station signs; pools of lamp light.
import * as THREE from 'three';
import { SURF, SURF_METRES } from './textures.js';
import { lin } from '../core/math.js';
import { material, U } from '../../gfx.js';

export const KIND = {
  PLASTER: 0, BRICK: 1, ASHLAR: 2, SLATE: 3, TILE: 4, PAINT: 5, GLASS: 6, IRON: 7, TIMBER: 8, SLEEPER: 9,
  RUST: 10, LAMP: 11, PAVING: 12, WHITE: 13, STONE: 14, STRAW: 15, SIGNAL: 16, COPING: 17, GRAVEL: 18, LEAD: 19,
};
export const rgb = (hex) => lin(hex);

// surface layer, tone and grain amplitude, joint colour and amount, bump, cavity, hue and weathering, metres per tile
const K = (layer, tone, grain, joint, jointAmount, bump, ao, hue, weather, metres) => ({ layer, tone, grain, joint, jointAmount, bump, ao, hue, weather, metres: metres ?? SURF_METRES[layer] });
const P = SURF.PLASTER;
const KINDS = [
  K(P, 0.16, 0.14, 0x8a8274, 0, 0.9, 0, 0.1, 0.35), K(SURF.BRICK, 0.34, 0.3, 0xa89a86, 0.85, 1, 0.6, 0.55, 0.35),
  K(SURF.ASHLAR, 0.28, 0.32, 0xaa9d87, 0.8, 1, 0.75, 0.45, 0.45), K(SURF.SLATE, 0.3, 0.2, 0x23252a, 0.75, 1, 0.85, 0.35, 0.3),
  K(SURF.TILE, 0.36, 0.28, 0x4a2c1e, 0.7, 1, 0.8, 0.5, 0.5), K(P, 0.05, 0.06, 0, 0, 0.2, 0, 0, 0.2),
  K(P, 0, 0, 0, 0, 0.12, 0, 0, 0), K(P, 0.1, 0.12, 0, 0, 0.3, 0, 0.1, 0.25),
  K(SURF.TIMBER, 0.28, 0.4, 0x14100c, 0.85, 1, 0.6, 0.2, 0.35), K(SURF.TIMBER, 0.12, 0.62, 0x080605, 0.9, 1.2, 0.7, 0.25, 0.5, 1.3),
  K(P, 0.35, 0.3, 0, 0, 0.6, 0, 0.4, 0.5, 1), K(P, 0, 0.05, 0, 0, 0, 0, 0, 0),
  K(SURF.PAVING, 0.2, 0.32, 0x4c463c, 0.85, 1, 0.5, 0.25, 0.45), K(P, 0.05, 0.1, 0, 0, 0.2, 0, 0, 0.3),
  K(SURF.BALLAST, 0.22, 0.4, 0, 0, 0.7, 0.25, 0.3, 0.3, 0.7), K(SURF.TIMBER, 0.25, 0.55, 0x5a431a, 0.55, 1.3, 0.55, 0.3, 0.35, 0.9),
  K(P, 0, 0, 0, 0, 0, 0, 0, 0), K(SURF.PAVING, 0.14, 0.34, 0x5a5348, 0.5, 0.8, 0.35, 0.2, 0.45, 2.4),
  K(SURF.BALLAST, 0.3, 0.3, 0x2a241c, 0.35, 0.8, 0.45, 0.3, 0.45, 0.7), K(P, 0.2, 0.2, 0, 0, 0.4, 0, 0.1, 0.4),
];
const v3 = (hex) => { const c = lin(hex); return `vec3(${c.map((x) => x.toFixed(5)).join(', ')})`; };
const pal = (list) => list.map((h) => new THREE.Vector3(...lin(h)));

const BUMP = /* glsl */`
vec3 bumped(vec2 slope, float k){
  vec3 n = normalize(vN);
  bool flatN = abs(n.y) > .93;
  vec3 t = normalize(flatN ? vec3(1., 0., 0.) : vec3(n.z, 0., -n.x) + vec3(1e-5, 0., 0.));
  vec3 b = flatN ? vec3(0., 0., 1.) : cross(n, t);
  vec2 s = (slope - .5) * k * 4.;
  return normalize(n + t * s.x + b * s.y);
}
`;

export function createMaterials(ctx, surf, ivyTexture, signs) {
  const S = { uA: { value: surf.albedo }, uB: { value: surf.normal } };
  const SU = 'uniform sampler2DArray uA, uB;\n';

  // ---------------------------------------------------------------- built things
  const tables = {
    uK0: { value: KINDS.map((k) => new THREE.Vector4(k.layer, 1 / k.metres, k.tone, k.grain)) },
    uK1: { value: KINDS.map((k) => new THREE.Vector4(...lin(k.joint), k.jointAmount)) },
    uK2: { value: KINDS.map((k) => new THREE.Vector4(k.bump, k.ao, k.hue, k.weather)) },
    uRender: { value: pal([0xe4dccb, 0xd9c7a0, 0xcfab74, 0xc7a291, 0xaeb29c, 0xe9e6de, 0xbfa98c, 0xd6d0c2]) },
    uBrick: { value: pal([0x9a4f34, 0x8a4a35, 0xa9603c, 0x7c4636, 0x93593f, 0xa05a45, 0x86503a, 0x995038]) },
    uRoof: { value: pal([0x93543e, 0x7d4636, 0x59606b, 0x9a6548, 0x4c525c, 0x765045, 0x626772, 0x876152]) },
    uDoor: { value: pal([0x234a37, 0x6d2621, 0x233a5e, 0xd8d2c0, 0x3b3028, 0x2c5551, 0x5a1f2b, 0x1d3026]) },
  };
  const makeBuilt = (inst) => material({
    uniforms: { ...S, ...tables },
    defines: inst ? { INST: 1 } : {},
    vs: /* glsl */`
      attribute vec3 aColor; attribute vec4 aInfo;
      #ifdef INST
      attribute vec4 iData;
      #endif
      varying vec2 vUv; varying vec3 vCol; varying vec4 vInfo; varying vec4 vDat;
      void main(){
        vUv = uv; vCol = aColor; vInfo = aInfo;
        #ifdef INST
        vDat = iData;
        vec3 p = position;
        if (iData.z > .97 && uInside < .5) p *= 0.;
        place(p, normal);
        #else
        vDat = vec4(0., aInfo.w, 0., 0.);
        place(position, normal);
        #endif
      }`,
    fs: SU + BUMP + /* glsl */`
      varying vec2 vUv; varying vec3 vCol; varying vec4 vInfo; varying vec4 vDat;
      uniform vec4 uK0[20], uK1[20], uK2[20];
      uniform vec3 uRender[8], uBrick[8], uRoof[8], uDoor[8];
      int pick(float key, float o){ return int(fract(key * 7.31 + o) * 7.999); }
      void main(){
        int k = int(vInfo.x + .5);
        vec4 p0 = uK0[k], p1 = uK1[k], p2 = uK2[k];
        vec3 st = vec3(vUv * p0.y, p0.x);
        vec4 a = texture(uA, st), b = texture(uB, st);
        vec3 c = vCol;
        float seed = floor(vDat.x * 997. + .5);
        #ifdef INST
        float key = floor(vDat.w * 997. + .5) / 997.;
        int mode = int(vInfo.z + .5);
        if (mode == 1) c = uRender[pick(key, 0.)];
        else if (mode == 2) c = uBrick[pick(key, .37)];
        else if (mode == 3) c = uRoof[pick(key, .61)];
        else if (mode == 4) c = uDoor[pick(key, .83)];
        else if (mode == 5) c = mix(c, ${v3(0x8d8980)}, smoothstep(.0, .4, fract(vDat.x * 7.7)) * .85);
        c *= (fract(vDat.x * 13.7) - .5) * .2 + 1.;
        #endif
        float wx = texture(uNoise, (vW.xz + vec2(vW.y * .8, vW.y * .37)) / 8.).g - .5;
        c *= (a.r - .5) * p0.z * 2. + 1.;
        c *= (a.b - .5) * p0.w * 2. + 1.;
        c *= 1. + vec3(.34, .04, -.3) * (b.z - .5) * p2.z;
        c = mix(c, p1.rgb, a.g * p1.a);
        c *= mix(1., a.a, p2.y);
        c *= wx * p2.w + 1.;
        vec3 n = bumped(b.xy, p2.x);
        float tun = vDat.z;
        float sn = (k == 6 || k == 11 || k == 16) ? 0. : snowOn(normalize(vN), vW) * (1. - tun) * (k == 9 ? .7 : 1.);
        c = mix(c, SNOW, sn * .95); n = normalize(mix(n, normalize(vN), sn * .8));
        float ao = 1. - tun * .9;
        vec3 o = lit(c, n, ao, horizonVis(vDat.y) * (1. - tun), 0.);
        if (tun > .01) o += c * (boreSpill(vW.z) * .55 * tun + tun * .011);
        vec3 V = normalize(cameraPosition - vW);
        float h1 = fract(sin(floor(vInfo.y + .5) * 12.9898 + seed * .7853) * 43758.5453);
        if (k == 6) {
          float h2 = fract(h1 * 17.31 + .27);
          float fr = .04 + .96 * pow(1. - max(dot(n, V), 0.), 5.);
          o = o * .3 + mirrorAt(reflect(-V, normalize(vN))) * (fr * .9 + .1);
          float drape = texture(uNoise, vUv * vec2(.19, .11) + vec2(h2, h1)).r;
          o += mix(vec3(1., .47, .14), vec3(1., .66, .3), h2) * (drape * .9 + .45) * (h2 * .8 + .5) * step(h1, .46) * uLamps * 1.05;
        } else if (k == 11) o += vec3(1., .6, .22) * uLamps * 5.5;
        else if (k == 16) o += vCol * (uLamps * 3.2 + .25);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`,
  });
  const built = makeBuilt(false), builtInst = makeBuilt(true);

  // hay bales: wound strands, and a fringe of loose ends that lights up against the sun
  const hay = material({
    side: THREE.DoubleSide,
    vs: /* glsl */`
      attribute vec3 aColor; attribute vec4 iData; varying vec2 vUv; varying vec3 vCol; varying vec4 vDat;
      void main(){ vUv = uv; vCol = aColor; vDat = iData; place(position, normal); }`,
    fs: /* glsl */`
      varying vec2 vUv; varying vec3 vCol; varying vec4 vDat;
      void main(){
        vec3 n = normalize(vN), V = normalize(cameraPosition - vW);
        float wound = texture(uNoise, vUv * vec2(1.7, .23) + vec2(vDat.x, vDat.x * 3.7)).b;
        float cl = texture(uNoise, vUv * vec2(.55, .4) + vec2(vDat.x * 5.1, vDat.x)).g;
        vec3 c = vCol * ((wound - .5) * 1.25 + 1.) * ((cl - .5) * .55 + 1.) * ((fract(vDat.x * 13.7) - .5) * .3 + 1.);
        c = mix(c, SNOW, snowOn(n, vW));
        float hz = horizonVis(vDat.y);
        vec3 o = lit(c, n, 1., hz, .05);
        float gr = 1. - abs(dot(n, V)); gr *= gr;
        o += c * uSunC * .2 * pow(max(dot(-V, uSunDir), 0.), 3.) * gr * hz * uSunVis * 1.9 + c * uBounce * 1.05 + c * uHorS * .09;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`,
  });
  const grit = material({
    vs: /* glsl */`
      attribute vec3 aColor; attribute vec4 iData; varying vec3 vCol; varying vec4 vDat;
      void main(){ vCol = aColor; vDat = iData; place(position, normal); }`,
    fs: /* glsl */`
      varying vec3 vCol; varying vec4 vDat;
      void main(){
        vec3 c = vCol * (fract(vDat.x * 17.3) * .5 + .72);
        vec3 o = lit(c, normalize(vN), 1., horizonVis(vDat.y), 0.) + c * (uBounce * .8 + uMid * .13);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`,
  });

  // ---------------------------------------------------------------- weathered masonry
  const masonry = material({
    uniforms: S,
    vs: /* glsl */`
      attribute vec4 aStone; attribute vec3 aWall; varying vec2 vUv; varying vec4 vS; varying vec3 vWl;
      void main(){ vUv = uv; vS = aStone; vWl = aWall; place(position, normal); }`,
    fs: SU + BUMP + /* glsl */`
      varying vec2 vUv; varying vec4 vS; varying vec3 vWl;
      bool is(float k){ return abs(vWl.z - k) < .5; }
      void main(){
        bool reveal = is(5.), dressed = is(1.) || reveal, coping = is(2.), deck = is(3.), pitched = is(4.), rubble = is(7.);
        vec2 st = rubble ? vUv * .31 : deck ? vUv : pitched ? vUv * vec2(.074, .148) : (dressed || coping) ? vUv * .19 : vUv * .25;
        float layer = (deck || pitched || rubble) ? ${SURF.BALLAST}. : (dressed || coping) ? ${SURF.PAVING}. : ${SURF.ASHLAR}.;
        vec4 a = texture(uA, vec3(st, layer)), b = texture(uB, vec3(st, layer));
        vec3 c = mix(${v3(0x858279)}, ${v3(0x8f8272)}, vWl.x);
        c *= (a.r - .5) * (rubble ? .3 : dressed ? .34 : pitched ? .95 : .62) + 1.;
        c *= (a.b - .5) * .62 + 1.;
        c *= 1. + vec3(.22, .03, -.2) * (b.z - .5) * .55;
        c = mix(c, c * vec3(1.12, .86, .66), smoothstep(.84, .95, b.z) * .6);
        c = mix(c, c * .55, smoothstep(.82, .95, a.r) * .8);
        bool rough = pitched || rubble;
        c = mix(c, rough ? ${v3(0x5a5340)} : ${v3(0xaaa598)}, a.g * (rubble ? .22 : dressed ? .4 : pitched ? .42 : .68));
        c *= mix(1., a.a, rough ? .44 : .72);
        if (dressed) c *= 1.3;
        vec2 fl = vec2(vW.x + vW.z * .71, vW.y);
        float big = texture(uNoise, fl / 32.).g;
        float mid = texture(uNoise, fl / 8. + vec2(.37, .19)).g;
        float huge = texture(uNoise, (vW.xz + vec2(vW.y * .31, 0.)) / 128.).r;
        if (rubble) c = mix(c * vec3(.47, .43, .35), ${v3(0x33351a)}, smoothstep(.5, .67, mid) * .85);
        c *= (huge - .5) * .42 + 1.;
        c = mix(c, c * vec3(.55, .52, .5), smoothstep(.52, .76, big) * .75);
        c = mix(c, ${v3(0xb3ae98)}, smoothstep(.66, .84, mid) * smoothstep(.35, .65, 1. - big) * .42);
        float run = vUv.x + vW.x * .13;
        float sA = texture(uNoise, vec2(run / 5.2, vW.y / 48.)).g, sB = texture(uNoise, vec2(run / 2.9 + .43, vW.y / 24.)).b;
        bool wall = vWl.z < .5;
        float under = wall ? exp(vS.x * -.085) : 0.;
        c = mix(c, c * .4, smoothstep(.5, .7, sB * .7 + sA * .3) * (under * .8 + .12) * .85);
        bool portal = abs(vWl.z - .3) < .1;
        c = mix(c, ${v3(0xc9c5b8)}, smoothstep(.52, .72, sA * .65 + sB * .35) * under * (portal ? .34 : .7));
        if (wall) c *= 1. - exp(vS.x * -1.9) * .42;
        if (pitched) {
          c *= .62;
          float sod = mid * .5 + big * .35 + a.g * .2 + a.b * .1;
          c = mix(c, mix(${v3(0x34351a)}, ${v3(0x756a36)}, a.b), smoothstep(.42, .66, sod) * .9);
        }
        float moss = mid * .6 + a.b * .4;
        float upw = smoothstep(.55, .9, vN.y), foot = smoothstep(4.5, .3, vS.y);
        float cap = (coping ? .34 : 0.) + upw * .5;
        float mk = smoothstep(.66, .84, moss + cap * .2 + foot * .2 + smoothstep(1.2, .1, vS.x) * .09);
        if (!deck) c = mix(c, mix(${v3(0x343620)}, ${v3(0x5d582e)}, moss), clamp(mk * max(max(cap, foot), smoothstep(2.5, .2, vS.x) * .45), 0., .8));
        if (!deck) c = mix(c, c * .62, upw * smoothstep(.4, .7, mid) * .7);
        if (deck) c = ${v3(0x514a42)} * ((a.r - .5) * .7 + 1.) * a.a;
        c = mix(c, vec3(.012, .011, .01), clamp(vS.w * (mid * .7 + .5) * .6, 0., .9));
        c *= vS.z;
        vec3 n = bumped(b.xy, rubble ? .5 : pitched ? .62 : 1.15);
        c = mix(c, SNOW, snowOn(normalize(vN), vW) * (deck ? .6 : .95));
        if (pitched) c = mix(c, SNOW, uSnow * smoothstep(.42, .6, a.b * .5 + mid * .5) * .7);
        vec3 o = lit(c, n, vS.z, reveal ? 0. : horizonVis(vWl.y), 0.);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`,
  });

  // ---------------------------------------------------------------- permanent way
  const track = material({
    uniforms: S,
    vs: /* glsl */`
      attribute vec4 aTrack; attribute vec2 aSide; varying vec2 vUv; varying vec4 vT; varying float vWide;
      void main(){
        vUv = uv; vT = aTrack;
        float vz = -(viewMatrix * modelMatrix * vec4(position, 1.)).z;
        float px = max(vz, .5) * uPix;
        float w = clamp(px * .85 / .075, 1., 3.4);
        vWide = w;
        place(position + vec3(aSide.x, 0., aSide.y) * (w - 1.), normal);
      }`,
    fs: SU + BUMP + /* glsl */`
      varying vec2 vUv; varying vec4 vT; varying float vWide;
      void main(){
        float kind = floor(vT.x + .5), d = vT.w, tun = vT.z;
        bool bal = kind < .5, top = kind == 1.;
        float yards = min(abs(uTunOut - vW.z), abs(vW.z - uTunIn));
        bool inBore = vW.z > uTunIn && vW.z < uTunOut;
        if (inBore && uInside < .5 && yards > (bal ? 18. : 30.)) discard;
        float dist = length(vW - cameraPosition);
        vec3 V = (cameraPosition - vW) / dist, n = normalize(vN), c, o;
        float hz = horizonVis(vT.y) * (1. - tun), ao = 1. - tun * .9;
        float seen = 1. - smoothstep(.1, .85, tun) * (1. - uInside) * .93;
        if (bal) {
          vec4 a = texture(uA, vec3(vUv, ${SURF.BALLAST}.)), b = texture(uB, vec3(vUv, ${SURF.BALLAST}.));
          float edge = abs(d) + (texture(uNoise, vW.xz / 2.).g - .5) * 1.1 - (a.a - .6) * .22;
          if (edge > 3.02 && !(tun > .0005 && abs(d) < 2.95)) discard;
          float broad = texture(uNoise, vW.xz / 16.).g;
          vec4 dr = texture(uNoise, vW.xz / 4. + vec2(.17, .71));
          c = ${v3(0x9c9389)} * ((a.r - .5) * .92 + 1.) * ((a.b - .5) * .5 + 1.) * ((dr.b - .5) * .7 + 1.) * ((dr.a - .45) * .6 + 1.);
          c *= 1. + vec3(.3, .05, -.25) * (b.z - .5);
          c = mix(c, c * vec3(1.05, .78, .6), smoothstep(.55, .06, abs(abs(d) - .75)) * .6);
          c *= smoothstep(1.55, 2.3, abs(d)) * .16 + 1.;
          c *= (a.a * .86 + .14) * ((broad - .5) * .34 + 1.);
          float ph = vUv.x / .65, bl = fwidth(ph);
          float bar = mix(step(fract(ph), .39), .39, smoothstep(.18, .55, bl));
          c = mix(c, ${v3(0x77746d)}, bar * step(abs(d), 1.28) * smoothstep(300., 380., dist));
          float lies = smoothstep(.3, .5, dr.g * .5 + broad * .3 + a.r * .25 + smoothstep(1., 2.6, abs(d)) * .25 - smoothstep(.25, .0, abs(abs(d) - .75)) * .3);
          c = mix(c, SNOW, uSnow * lies * (1. - smoothstep(.0, .25, tun)) * .9);
          float face = clamp((b.x - .5) * 1.5 + (b.z - .5) * .7 + .46, .04, .9) * (1. - tun);
          o = lit(c, bumped(b.xy, 1.2), ao * (uFill * .7 + .3), hz, face);
          if (tun > .001) o += c * (boreSpill(vW.z) * .6 + .006) * tun;
        } else {
          float grime = texture(uNoise, vec2(vW.x * 2., vW.z) / 4.).g;
          vec3 rust = mix(${v3(0x5c3822)}, ${v3(0x7c4a28)}, grime);
          vec3 steel = mix(${v3(0xcdc4b6)}, ${v3(0xa8998a)}, smoothstep(.45, .75, grime));
          c = top ? steel : kind == 4. ? mix(rust, ${v3(0x9a8c7c)}, .5) : kind == 5. ? mix(rust, ${v3(0x80654e)}, .4) : kind == 3. ? rust * .62 : kind == 6. ? rust * .3 : rust;
          bool head = kind == 4. || kind == 5.;
          float far = smoothstep(1.05, 1.9, vWide);
          if (head) c = mix(c, steel * .8, far);
          float share = top ? 1. : head ? far * .35 : 0.;
          o = lit(c * (1. - share * .75), n, ao, hz, 0.);
          vec3 R = reflect(-V, vec3(0., 1., 0.));
          o += mirrorAt(R) * share * .42 * (1. - tun);
          vec3 h = normalize(V + uSunDir);
          float gl = exp(h.z * h.z * -120.) + exp(h.z * h.z * -9.) * .16;
          gl *= smoothstep(.92, .35, abs(h.x)) * step(0., h.y) * (pow(1. - clamp(V.y, 0., 1.), 2.) * .8 + .2);
          o += uSunC * gl * .46 * uSunVis * hz * share * (hz > .01 && share > 0. ? shadowAt(vW, n) : 0.);
          if (tun > .001) o += (boreSpill(vW.z) * .7 + (mix(uFogA, uFogS, .55) + uHorS * .22) * exp(max(uTunOut - vW.z, 0.) * -.018) * .2) * tun * (top ? 1.1 : .05);
        }
        gl_FragColor = vec4(fogged(o * seen), 1.);
        /*OUT*/
      }`,
  });

  // ---------------------------------------------------------------- inside the bore
  const lining = material({
    uniforms: S,
    side: THREE.DoubleSide,
    vs: /* glsl */`
      attribute vec4 aLine; attribute float aPart; varying vec2 vUv; varying vec4 vL; varying float vP;
      void main(){ vUv = uv; vL = aLine; vP = aPart; place(position, normal); }`,
    fs: SU + BUMP + /* glsl */`
      varying vec2 vUv; varying vec4 vL; varying float vP;
      bool is(float k){ return abs(vP - k) < .5; }
      void main(){
        vec4 a = texture(uA, vec3(vUv * .5, ${SURF.BRICK}.)), b = texture(uB, vec3(vUv * .5, ${SURF.BRICK}.));
        float big = texture(uNoise, vUv / vec2(16., 8.)).g, blotch = texture(uNoise, vUv / vec2(11., 17.) + vec2(.37, .71)).r;
        float wet = smoothstep(.54, .72, texture(uNoise, vec2(vUv.x / 6.2, vUv.y / 46.) + vec2(.21, .4)).g);
        vec3 c = ${v3(0x5d564f)} * ((a.r - .5) * 1.05 + 1.) * ((a.b - .5) * .55 + 1.);
        c = mix(c, ${v3(0x5f5a52)}, a.g * .42) * mix(1., a.a, .9);
        c = mix(c, c * vec3(1.4, .95, .6), smoothstep(.55, .78, blotch) * .5);
        c = mix(c, vec3(.02), clamp(smoothstep(2.6, 7.4, vL.w) * .4 + smoothstep(.42, .72, big) * .4 + smoothstep(.5, -.6, vL.w) * .4, 0., .8));
        c *= 1. - wet * .5;
        if (is(1.) || is(6.)) c = mix(c, ${v3(0x6e665a)} * (blotch * .9 + .55), .8);
        if (is(2.)) c = ${v3(0x3c352e)} * (texture(uNoise, vUv).a * .9 + .5);
        if (is(7.)) c = ${v3(0x50545a)} * (big * .5 + .5);
        if (is(3.)) c = ${v3(0x25211f)};
        if (is(4.)) c *= .18;
        vec3 nw = normalize(vN), n = is(2.) || is(7.) ? nw : bumped(b.xy, .65);
        vec3 V = normalize(cameraPosition - vW), R = reflect(-V, normalize(mix(nw, n, .35)));
        vec3 sky = mix(uFogA, uFogS, .55) * .9 + uHorS * .22;
        vec3 o = c * vec3(.0088, .0092, .011);
        for (int i = 0; i < 2; i++) {
          float dd = max(i == 0 ? vL.y : vL.x, 0.), fw = i == 0 ? 1. : -1., st = i == 0 ? 1. : .45;
          vec3 m = normalize(vec3(-vL.z * .8, (3.6 - vL.w) * .8, fw * (dd + 2.5)));
          float near = 40. / (dd * dd * 1.6 + 40.);
          float diff = (near * .5 + exp(dd * -.03) * .08) * clamp(dot(n, m) * .85 + .22, 0., 1.) + exp(dd * -.14) * .04;
          float sp = pow(max(dot(R, m), 0.), 18.) * (wet * .9 + .1) * (near * .17 + exp(dd * -.022) * .1);
          o += sky * (c * diff + sp * .16) * st;
        }
        float run = max(vL.y, 0.) / max(uSunDir.z, .3), sx = vL.z + uSunDir.x * run, sy = vL.w + uSunDir.y * run;
        float arch = sy < 3. ? 5. - abs(sx) : 5. - length(vec2(sx, sy - 3.)), so = run * .02 + .16;
        o += uSunC / PI_ * smoothstep(-so, so, arch) * uSunVis * exp(max(vL.y, 0.) * -.06) * c * max(dot(n, uSunDir), 0.) * .5;
        float yd = cameraPosition.z > uTunOut ? vL.y : cameraPosition.z < uTunIn ? vL.x : min(vL.x, vL.y);
        float deep = smoothstep(.6, 6.5, yd);
        vec3 cold = vec3(.0068, .0105, .0172) * (blotch * .9 + .55) * mix(1.3, .45, smoothstep(2., 30., yd)) * deep * (1. - uLamps * .86);
        o = mix(o, o * mix(vec3(.8), vec3(.075, .09, .12), deep) + cold, 1. - uInside);
        // lamps along the wall, then the train's own lights
        float cell = floor(vL.x / 36.), ls = fract(cell * .5) * 4. - 1., dz = (fract(vL.x / 36.) - .5) * 36.;
        float on = (ls < 0. && vL.y + dz < 100.) ? 0. : 1.;
        float lx = vL.z - ls * 4.72, ly = vL.w - 2.55, r2 = lx * lx + ly * ly + dz * dz;
        o += (c + .012) * vec3(1., .82, .55) * (.45 / (r2 * r2 * .35 + r2 * .5 + .32)) * on;
        vec3 h = vW - uHead; float rr = max(dot(h, uHeadDir), 0.);
        float spread = length(h - uHeadDir * rr) / (rr * .42 + 2.4);
        o += c * vec3(1., .95, .85) * smoothstep(1.1, .2, spread) * smoothstep(.5, 5., rr) * exp(rr * -.03) * 1.1 * step(uTunIn - 6., uHead.z) * step(uHead.z, uTunOut + 6.);
        if (is(5.)) o = vec3(1., .8, .5) * 1.1;
        vec3 v = vW - cameraPosition; float ds = length(v);
        float T = exp(-airDepth(v / ds, ds) * uHaze);
        o = mix(o, haze(v / ds), (1. - T) * .4 * (1. - deep));
        gl_FragColor = vec4(o, 1.);
        /*OUT*/
      }`,
  });

  // ---------------------------------------------------------------- wires: a sagging ribbon never thinner than a pixel
  const wire = material({
    side: THREE.DoubleSide, transparent: true, depthWrite: false,
    vs: /* glsl */`
      attribute vec4 iA, iB; varying float vC;
      void main(){
        float t = position.x;
        vec3 p = mix(iA.xyz, iB.xyz, t) - vec3(0., iA.w * t * (1. - t) * 4., 0.);
        vec3 d = iB.xyz - iA.xyz - vec3(0., iA.w * (1. - 2. * t) * 4., 0.);
        vec3 w = (modelMatrix * vec4(p, 1.)).xyz;
        vec3 s = normalize(cross(d, cameraPosition - w) + vec3(0., 1e-5, 0.));
        float px = max(-(viewMatrix * vec4(w, 1.)).z, .3) * uPix;
        float h = max(iB.w * .5, px * .6);
        vC = clamp(iB.w / (h * 2.), 0., 1.);
        vW = w + s * position.y * h; vN = vec3(0., .8, -.6);
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
      }`,
    fs: /* glsl */`
      varying float vC;
      void main(){
        vec3 o = ${v3(0x2e2a26)} * (uSunC * .16 + amb(vec3(0., .6, 0.))) + skyBase(vec3(0., .5, -.8)) * .03;
        gl_FragColor = vec4(fogged(o), vC);
        /*OUT*/
      }`,
  });

  // ---------------------------------------------------------------- ivy, hanging grass, turf
  const ivy = material({
    side: THREE.DoubleSide, uniforms: { uTex: { value: ivyTexture } },
    vs: 'attribute vec2 aLeaf; varying vec2 vUv, vL; void main(){ vUv = uv; vL = aLeaf; place(position, normal); }',
    fs: /* glsl */`
      uniform sampler2D uTex; varying vec2 vUv, vL;
      void main(){
        vec4 t = texture(uTex, vUv);
        if (t.a < .45) discard;
        vec3 g = mix(vec3(.62, .68, .55), vec3(1.14, .93, .56), clamp(vL.x, 0., 1.));
        vec3 c = t.rgb * mix(g, vec3(1.75, .76, .32), clamp(vL.x - 1., 0., 1.)) * .7;
        c = mix(c, SNOW * .7, uSnow * smoothstep(.3, .7, t.g * 2.5) * .5);
        float hz = horizonVis(vL.y), into = pow(max(dot(normalize(vW - cameraPosition), uSunDir), 0.), 4.);
        vec3 o = lit(c, normalize(vN), 1., hz, .08) + c * vec3(1.4, 1.05, .35) * uSunC * (into * .75 + .02) * .3 * uSunVis * hz;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`,
  });
  const straw = material({
    side: THREE.DoubleSide,
    vs: 'attribute vec4 aStraw; varying vec4 vS; varying float vA; void main(){ vS = aStraw; vA = uv.y; place(position, normal); }',
    fs: /* glsl */`
      varying vec4 vS; varying float vA;
      void main(){
        vec3 c = mix(clamp(vS.rgb, 0., 1.), SNOW * .8, uSnow * .6);
        float hz = horizonVis(vS.w), into = pow(max(dot(normalize(vW - cameraPosition), uSunDir), 0.), 3.);
        vec3 o = lit(c, normalize(vN), 1., hz, .1) + c * uSunC * (into * .9 + .04) * clamp(vA, 0., 1.) * .3 * uSunVis * hz;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`,
  });
  const turf = material({
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
    vs: 'attribute vec2 aTurf; varying vec2 vUv, vT; void main(){ vUv = uv; vT = aTurf; place(position, normal); }',
    fs: BUMP + /* glsl */`
      varying vec2 vUv, vT;
      void main(){
        vec2 bent = vUv + (texture(uNoise, vUv / vec2(1.7, 2.3)).rg - .5) * .9;
        float broad = texture(uNoise, vUv / vec2(11., 7.) + vec2(.17, .53)).g, mid = texture(uNoise, vUv / vec2(2.2, 1.6) + vec2(.31, .77)).g;
        vec4 th = texture(uNoise, bent / .78);
        if (vT.x + (mid - .5) * 1.5 + (th.b - .5) * .5 < .42) discard;
        vec3 c = mix(${v3(0x2e2314)}, ${v3(0x7c6836)}, smoothstep(.34, .66, mid + (th.b - .5) * .5));
        c = mix(c, mix(${v3(0x1c2610)}, ${v3(0x56602a)}, th.b), smoothstep(.47, .6, broad + (mid - .5) * .45));
        c *= ((th.b - .5) * .35 + 1.) * (smoothstep(.05, .75, th.a) * .75 + .5);
        c = mix(c, SNOW, uSnow * smoothstep(.3, .5, mid + (th.a - .5) * .3) * .9);
        vec3 o = lit(c, bumped(texture(uSlope, bent / 1.3).xy, 1.1), 1., horizonVis(vT.y), .1);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`,
  });

  const signMaterials = signs.map((s) => material({
    uniforms: { uTex: { value: s.texture } },
    vs: 'varying vec2 vUv; void main(){ vUv = uv; place(position, normal); }',
    fs: /* glsl */`
      uniform sampler2D uTex; varying vec2 vUv;
      void main(){
        vec3 c = texture(uTex, vUv).rgb;
        vec3 o = lit(c * .78, normalize(vN), 1., 1., 0.) + c * vec3(1., .7, .4) * uLamps * .16;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`,
  }));
  const glow = material({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
    vs: 'varying vec2 vUv; void main(){ vUv = uv; place(position, normal); }',
    fs: /* glsl */`
      varying vec2 vUv;
      void main(){
        vec2 q = vUv * 2. - 1.;
        float k = pow(max(1. - dot(q, q), 0.), 2.2);
        gl_FragColor = vec4(vec3(1., .55, .2) * k * uLamps * .13, 1.);
        /*OUT*/
      }`,
  });

  const tunnelU = {
    zIn: U.uTunIn, zOut: U.uTunOut, inside: U.uInside,
    cab: { value: new THREE.Vector3() }, head: U.uHead, engine: { value: 0 }, floor: { value: 1 },
  };
  return { built, builtInst, hay, grit, masonry, track, lining, wire, ivy, straw, turf, glow, signMaterials, tunnelU };
}
