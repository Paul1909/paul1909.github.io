// The sky dome: gradient, low sun, cloud bars, cumulus, cirrus, stars, Mount Fuji and four far ridge lines.
// GLSL port of The Golden Line's sky (MIT, see LICENSE), trimmed for phone GPUs.
import * as THREE from 'three';
import { U, FRAG, COMMON, OUT, SUN_FLAT } from './gfx.js';

const RIDGES = [
  { ring: 0.52, tile: 9200, drift: 0.5, base: 0.040, rise: 0.038, air: 0.31, woods: 0.0030, at: [0.13, 0.71] },
  { ring: 0.60, tile: 11500, drift: 0.4, base: 0.056, rise: 0.046, air: 0.53, woods: 0.0017, at: [0.57, 0.23] },
  { ring: 0.46, tile: 15000, drift: 0.32, base: 0.071, rise: 0.056, air: 0.72, woods: 0, at: [0.31, 0.47] },
  { ring: 0.40, tile: 19000, drift: 0.26, base: 0.084, rise: 0.068, air: 0.86, woods: 0, at: [0.83, 0.05] },
];
const f = (x) => x.toFixed(5);

export function createSky(scene) {
  const shift = { value: RIDGES.map((r) => new THREE.Vector2(...r.at)) };
  const ridge = (i) => {
    const r = RIDGES[i];
    return /* glsl */`{
      vec2 p = fl * ${f(r.ring)} + uShift[${i}];
      vec4 s = textureLod(uNoise, p, ${i < 2 ? '1.0' : '1.4'});
      float pk = 1. - abs(s.g * 2. - 1.);
      float hgt = ((smoothstep(.22, .8, s.r) * .78 + pk * pk * .22) * ${f(r.rise)} + ${f(r.base)}) * saddle * (1. - plain * ${f([0.3, 0.42, 0.56, 0.62][i])});
      float top = hgt ${r.woods ? `+ (textureLod(uNoise, p * 7., .6).b - .45) * ${f(r.woods * 2.2)} * (smoothstep(.34, .62, s.g) * .75 + .25)` : ''};
      float under = hgt - el;
      float cover = smoothstep(-uPix, uPix, top - el);
      if (cover > 0.) {
        vec3 b = mix(land, air, ${f(r.air)} + nearSun * ${f((1 - r.air) * 0.42)});
        float patchy = textureLod(uNoise, p * 2.3 + vec2(el * 5., el * -11.), 1.2).r * .7 + .65;
        b = mix(b, air * 1.06, sat(smoothstep(.003, ${f(0.03 + i * 0.004)}, under) * ${f([0.46, 0.6, 0.72, 0.74][i])} * patchy));
        b += uGlow * pow(mu, 22.) * exp(max(under, 0.) * -420.) * ${f((1 - r.air) * 0.42)};
        b = mix(b, air, smoothstep(.011, -.002, el));
        c = mix(c, b, cover);
      }
    }`;
  };
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    vertexShader: COMMON + /* glsl */`
      varying vec3 vD; varying vec3 vW; varying vec3 vN;
      void main(){ vD = position; vW = position; vN = vec3(0.); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }`,
    fragmentShader: FRAG + /* glsl */`
      varying vec3 vD;
      uniform vec2 uShift[4]; uniform vec2 uFuji;
      void main(){
        vec3 rd = normalize(vD);
        float el = rd.y, up = max(el, 0.);
        vec2 fl = normalize(rd.xz + vec2(1e-5, 0.));
        float toward = dot(fl, SUNF);
        float side = pow(max(toward * .5 + .5, 0.), 3.2);
        vec3 c = mix(mix(uHorA, uHorS, side), uMid, smoothstep(0., .24, up));
        c = mix(c, uZen, smoothstep(.08, .78, up));
        float mu = max(dot(rd, uSunDir), 0.);
        c += uGlow * (pow(mu, 5.) * .2 + pow(mu, 28.) * .42 + pow(mu, 240.) * 1.1);
        c += uGlow * exp(up * -13.) * side * .22;
        if (el > 0.) {
          vec2 proj = rd.xz / (up + .11);
          vec2 p = proj * .115 + uCloudSh;
          float d0 = texture(uNoise, p).r * .68 + texture(uNoise, p * 3.17 + vec2(.31, .77)).g * .24 + texture(uNoise, p * 9.3).b * .08;
          vec2 q0 = p + SUNF * .012;
          float d1 = texture(uNoise, q0).r * .68 + texture(uNoise, q0 * 3.17 + vec2(.31, .77)).g * .32;
          float body = smoothstep(.74 - uCloudA * .34, .9 - uCloudA * .26, d0);
          float li = clamp((d0 - d1) * 7. + .45, 0., 1.);
          vec3 cu = mix(uCloudS, uCloudL, li) + uGlow * (pow(mu, 10.) * body * (1. - body) * 6. + pow(mu, 3.) * .1);
          c = mix(c, cu, body * smoothstep(.012, .2, up) * .92);
          vec2 q = proj * vec2(.032, .115) + uCloudSh * .4 + vec2(.37, .13);
          float st = texture(uNoise, q).g * .7 + texture(uNoise, q * 4.1).b * .3;
          float veil = smoothstep(.56, .86, st) * smoothstep(.05, .3, up) * .5 * (1. - body);
          c = mix(c, uCloudL * 1.08 + uGlow * pow(mu, 4.) * .35, veil);
          float reach = up + .085;
          float al = dot(rd.xz, SUNF) / reach, ac = (rd.x * SUNF.y - rd.z * SUNF.x) / reach;
          float fd = texture(uNoise, vec2(ac * .042, al * .21) + uCloudSh * .55).g * .68 + texture(uNoise, vec2(ac * .15, al * .62) + uCloudSh * .88 + vec2(.43, .29)).b * .32;
          float band = smoothstep(.03, .085, up) * smoothstep(.46, .17, up);
          vec3 burn = uCloudL * 1.1 + uGlow * (pow(mu, 3.) * .42 + pow(mu, 16.) * .75);
          c = mix(c, mix(mix(c, uCloudS, .42), burn, smoothstep(.6, .76, fd)), smoothstep(.545, .72, fd) * band * .78);
        }
        vec3 air = haze(rd);
        c = mix(air, c, smoothstep(0., .075, up));
        float ang = length(rd - uSunDir);
        vec3 tint = mix(uSunC / max(uSunC.r, .001), vec3(1., .93, .82), exp(ang * -70.) * .55);
        c += tint * (exp(-ang * ang / (.0105 * .0105)) * 24. + exp(-ang / .024) * 3.2 + exp(-ang / .085) * .5) * uSunVis * smoothstep(-.004, .006, el);
        if (uStars > .01 && up > .06) {
          vec3 cell = rd * 300.;
          float h = fract(sin(dot(floor(cell), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          float dt = smoothstep(.42, 0., length(fract(cell) - .5));
          c += vec3(.75, .82, 1.) * smoothstep(.9965, 1., h) * dt * (sin(uTime * 2.3 + h * 400.) * .25 + .75) * uStars * smoothstep(.06, .35, up) * 2.2;
        }
        if (el < .175) {
          float nearSun = pow(max(toward, 0.), 5.);
          float saddle = 1. - exp((toward - 1.) * 16.) * .46;
          vec3 land = uGround * .42 + uFogA * .07;
          // Mount Fuji, far beyond the hills: broad concave slopes, a short flat crater rim, a white cap that reaches
          // down in long fingers, ridges running out from the summit, and a deep blue foot
          float fa = atan(fl.x * uFuji.y - fl.y * uFuji.x, dot(fl, uFuji)), fx = abs(fa) / .5;
          float plain = exp(fa * fa * -7.);                       // the near hills part in front of it
          if (fx < 1.) {
            float H = .168, rim = .03;
            float x = max(fx - rim, 0.) / (1. - rim);
            float hgt = H * (pow(1. - x, 1.9) * .8 + (1. - x) * .2);
            hgt += (textureLod(uNoise, vec2(fa * 3.1, .37), 0.).r - .5) * .0014 * smoothstep(.12, 0., fx);   // crater teeth
            hgt += .0035 * exp(pow((fa - .14) / .045, 2.) * -1.);                                         // the shoulder of the 1707 crater
            float cover = smoothstep(-uPix, uPix, hgt - el);
            if (cover > 0.) {
              float u = clamp(el / H, 0., 1.), down = 1. - u;
              float ray = fa / max(down + .06, .06);              // runs straight down from the summit
              vec2 perp = vec2(uFuji.y, -uFuji.x) * sign(fa);
              float slope = mix(.4, 1.25, u * u);
              float rib = textureLod(uNoise, vec2(ray * 1.9, u * .25 + .5), 0.).g - .5;      // ribs and gullies
              float fine = textureLod(uNoise, vec2(ray * 6.5, u * .4 + .2), 0.).b - .5;
              vec3 n = normalize(vec3(perp.x * slope - uFuji.x * .6, .8, perp.y * slope - uFuji.y * .6) + vec3(-perp.y, 0., perp.x) * sign(fa) * rib * .9);
              float lobe = textureLod(uNoise, vec2(ray * .7, .21), 0.).r * .7 + textureLod(uNoise, vec2(ray * 2.3, .47), 0.).g * .3, finger = textureLod(uNoise, vec2(ray * 1.7, u * .12 + .63), 0.).b;
              float line = mix(.53, .3, uSnow) + (.5 - lobe) * .32 - smoothstep(.62, .92, finger) * .24 + (.5 - textureLod(uNoise, vec2(ray * 9., u * 1.5), 0.).g) * .07;
              float snow = smoothstep(line - .012, line + .012, u);
              snow = max(snow, smoothstep(.7, .76, finger + fine * .15) * smoothstep(line - .12, line - .03, u) * .75);   // streaks of snow below the cap
              snow *= 1. - smoothstep(.1, .16, rib) * smoothstep(.3, .75, down) * .85;     // bare rock along the ribs
              float sh = max(dot(n, uLDir), 0.);
              vec3 sun = uSunC * sh * uSunVis * .42;
              vec3 sky = amb(n);
              float lee = dot(sign(fa) * perp, normalize(uLDir.xz + vec2(1e-4))) * -.5 + .5;   // the flank turned away from the sun
              vec3 white = vec3(.93, .95, 1.) * (sky * 1.15 + sun * 1.3) * mix(1.06, .8, lee);
              white = mix(white, white * vec3(.6, .68, .86), sat(smoothstep(.0, .22, -rib) * .45 + smoothstep(.08, .22, -fine) * .2) * mix(.5, 1., lee) * smoothstep(.02, .3, down));
              vec3 foot = vec3(.055, .07, .16) * (sky * 2.4 + sun * .5) * (1. - (rib + .5) * .25);
              vec3 b = mix(foot, white, snow);
              b = mix(b, air, mix(.55, .08, smoothstep(.0, .55, u)) * (1. - nearSun * .2));      // only its foot is in the haze
              b += uGlow * pow(mu, 22.) * .15;
              b = mix(b, air, smoothstep(.011, -.002, el));
              c = mix(c, b, cover);
            }
          }
          ${[3, 2, 1, 0].map(ridge).join('\n')}
          c += uGlow * (pow(mu, 60.) * .16 + pow(mu, 12.) * .035) * uSunVis;
        }
        gl_FragColor = vec4(c, 1.);
        ${OUT}
      }`,
  });
  const fuji = { value: new THREE.Vector2(0.7, 0.7) };
  m.uniforms = { ...U, uShift: shift, uFuji: fuji };
  let aimed = -1;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), m);
  dome.frustumCulled = false;
  dome.renderOrder = 1000;
  scene.add(dome);
  return {
    dome,
    /** Mount Fuji is too far away to move, so on every cut it is set where this shot will show it. */
    aimFuji(camera, aspect, right = false) {
      const e = camera.matrixWorld.elements, look = Math.atan2(-e[8], -e[10]);
      const half = Math.atan(Math.tan((camera.fov * Math.PI) / 360) * aspect);
      const sun = Math.atan2(SUN_FLAT[0], SUN_FLAT[1]), off = Math.min(0.45, half * 0.5);
      const gap = (a) => Math.abs(Math.atan2(Math.sin(a - sun), Math.cos(a - sun)));
      const a = right ? look - half * 0.38 : [look + off, look - off].sort((p, q) => gap(q) - gap(p))[gap(look + off) > 0.3 && gap(look - off) > 0.3 ? (Math.random() < 0.5 ? 0 : 1) : 0];
      fuji.value.set(Math.sin(a), Math.cos(a));
    },
    update(dt, camTrue, camera, height, cut = 0, aspect = 1, seat = false) {
      if (cut !== aimed) { aimed = cut; this.aimFuji(camera, aspect, seat); }
      U.uCloudSh.value.x += dt * 0.00042; U.uCloudSh.value.y += dt * 0.00017;
      RIDGES.forEach((r, i) => {
        const x = (camTrue.x * r.drift) / r.tile + r.at[0], z = (camTrue.z * r.drift) / r.tile + r.at[1];
        shift.value[i].set(x - Math.floor(x), z - Math.floor(z));
      });
      U.uPix.value = (Math.tan((camera.fov * Math.PI) / 360) * 2) / Math.max(1, height);
    },
  };
}
