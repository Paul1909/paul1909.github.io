// The sky dome: gradient, low sun, the moon, clouds, stars, Mount Fuji over a sea of cloud, and four far ridge lines.
// GLSL port of The Golden Line's sky (MIT, see LICENSE), trimmed for phone GPUs.
import * as THREE from 'three';
import { U, FRAG, COMMON, OUT, SUN_FLAT } from './gfx.js';

const RIDGES = [
  { ring: 0.52, tile: 9200, drift: 0.5, base: 0.026, rise: 0.034, air: 0.36, woods: 0.0030, at: [0.13, 0.71] },
  { ring: 0.60, tile: 11500, drift: 0.4, base: 0.036, rise: 0.044, air: 0.58, woods: 0.0017, at: [0.57, 0.23] },
  { ring: 0.46, tile: 15000, drift: 0.32, base: 0.046, rise: 0.054, air: 0.75, woods: 0, at: [0.31, 0.47] },
  { ring: 0.40, tile: 19000, drift: 0.26, base: 0.055, rise: 0.064, air: 0.88, woods: 0, at: [0.83, 0.05] },
];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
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
      uniform vec2 uShift[4];
      // the ground at p, in kilometres from the summit; x runs to the right as we see it, y away from us
      float relief(vec2 p){ vec2 q = p - vec2(2.75, -1.25); return fujiH(length(p)) + .2 * exp(dot(q, q) * -2.2); }
      float ribs(float a, float r){ return (texture(uNoise, vec2(a * .42, r * .011 + .3)).g - .5) * .3 + (texture(uNoise, vec2(a * 1.35, r * .02 + .7)).b - .5) * .13; }
      float blot(vec2 q, vec2 c, float r){ q -= c; return smoothstep(r * 1.5, r * .35, length(q)); }
      vec3 moonFace(vec3 rd){
        vec3 r = normalize(cross(vec3(0., 1., 0.), uMoonDir)), u = cross(uMoonDir, r);
        vec2 q = vec2(dot(rd, r), dot(rd, u)) / MOON_R; q.x = -q.x;
        q = mat2(.80, .60, -.60, .80) * q;                          // as it stands over Japan while it climbs
        float g = texture(uNoise, q * .11 + .37).g - .5, fine = texture(uNoise, q * .4).b - .5;
        vec2 w = q + (vec2(texture(uNoise, q * .16).r, texture(uNoise, q * .16 + .4).r) - .5) * .62;
        // the seas: Imbrium, Serenitatis, Tranquillitatis, Crisium, Fecunditatis, Nectaris, Procellarum, Humorum, Nubium
        float sea = blot(w, vec2(-.27, .53), .3); sea = max(sea, blot(w, vec2(.27, .45), .2)); sea = max(sea, blot(w, vec2(.45, .13), .25));
        sea = max(sea, blot(w, vec2(.8, .28), .12) * .9); sea = max(sea, blot(w, vec2(.72, -.1), .17) * .85); sea = max(sea, blot(w, vec2(.5, -.24), .12) * .8);
        sea = max(sea, blot(w * vec2(1., .55), vec2(-.62, .08), .27) * .95); sea = max(sea, blot(w, vec2(-.58, -.4), .13)); sea = max(sea, blot(w, vec2(-.22, -.35), .22) * .85);
        vec2 ty = q - vec2(-.1, -.7); float a = atan(ty.x, ty.y), d = length(ty);
        float rays = smoothstep(.55, .8, texture(uNoise, vec2(a * .5, .13)).g) * exp(d * -1.7) + smoothstep(.12, .05, d) * .6;
        float al = .86 + g * .2 + fine * .16 - sea * (.36 + g * .5) + rays * .22;
        return vec3(1., .97, .92) * al * al * 1.15 * mix(.8, 1., sqrt(max(0., 1. - dot(q, q))));
      }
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
        float mm = max(dot(rd, uMoonDir), 0.), mAng = length(rd - uMoonDir);
        c += uMoonC * (exp(mAng * -22.) * .24 + exp(mAng * -6.) * .1);
        if (mAng < MOON_R * 1.05) {
          vec2 md = moonDisc(rd);
          float rim = smoothstep(MOON_R, MOON_R - uPix * 1.6, mAng);
          c += moonFace(rd) * uMoonC * (md.x * mix(1.5, .8, uStars) + .07) * rim;
        }
        vec3 clear = c;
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
        c = mix(c, clear, exp(mAng * mAng * -90.) * .72);            // the clouds draw aside for the moon
        vec3 air = haze(rd);
        c = mix(air, c, smoothstep(0., .075, up));
        float ang = length(rd - uSunDir);
        vec3 tint = mix(uSunC / max(uSunC.r, .001), vec3(1., .93, .82), exp(ang * -70.) * .55);
        c += tint * (exp(-ang * ang / (.0105 * .0105)) * 24. + exp(-ang / .024) * 3.2 + exp(-ang / .085) * .5) * uSunVis * smoothstep(-.004, .006, el);
        if (uStars > .01 && up > .06) {
          vec3 cell = rd * 300.;
          float h = fract(sin(dot(floor(cell), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          float dt = smoothstep(.42, 0., length(fract(cell) - .5));
          c += vec3(.75, .82, 1.) * smoothstep(.9935, 1., h) * dt * (sin(uTime * 2.3 + h * 400.) * .25 + .75) * uStars * smoothstep(.06, .35, up) * 5. * smoothstep(MOON_R, .3, mAng);
          // the Milky Way, faint and wide
          float mw = dot(rd, vec3(.62, -.36, .7)), dust = texture(uNoise, rd.xy * .9 + rd.z * .35).g;
          c += mix(vec3(.42, .46, .8), vec3(.8, .55, .75), dust) * exp(mw * mw * -16.) * smoothstep(.34, .8, dust * .6 + texture(uNoise, rd.zx * 2.1 + rd.y).r * .4) * uStars * uStars * .16 * smoothstep(.05, .4, up);
        }
        if (el < .175) {
          float nearSun = pow(max(toward, 0.), 5.);
          float saddle = 1. - exp((toward - 1.) * 16.) * .46;
          vec3 land = uGround * .42 + uFogA * .07;
          float fc = dot(fl, uFuji), fs = fl.y * uFuji.x - fl.x * uFuji.y, fa = atan(fs, fc);
          float plain = exp(fa * fa * -5.);                       // the near hills part in front of it
          if (fc > .8) {
            // the line of sight, followed through the mountain until it meets the ground
            float te = rd.y / length(rd.xz), t0 = FUJI_D * fc, off = FUJI_D * fs, step_ = 1.15;
            float best = -9., hit = 1e3, last = -9., lt = t0 - 11.5;
            for (int i = 0; i <= 10; i++) {
              float t = t0 - 11.5 + float(i) * step_, d = relief(vec2(off, t - t0)) - t * te;
              best = max(best, d);
              if (d > 0. && hit > 900.) hit = i == 0 ? t : mix(lt, t, last / (last - d));
              last = d; lt = t;
            }
            float tr = t0 - sqrt(max(.1296 - off * off, 0.)), dr = relief(vec2(off, tr - t0)) - tr * te;
            if (dr > 0. && hit > 900.) hit = tr;
            best = max(best, dr) + (texture(uNoise, vec2(off * .23, .37)).r - .5) * .1 * smoothstep(1., .2, abs(off));      // the teeth of the crater rim
            float cover = smoothstep(-uPix * 14., uPix * 14., best);
            if (cover > 0.) {
              if (hit > 900.) hit = tr;
              for (int i = 0; i < 3; i++) hit -= (relief(vec2(off, hit - t0)) - hit * te) * .8;
              vec2 p = vec2(off, hit - t0); float r = max(length(p), .3), km = clamp(hit * te, 0., 3.8);
              float a = atan(p.x, -p.y);
              // ridges and ravines that run straight down from the rim
              const float E = .012; float env = smoothstep(.3, 1.3, r) * smoothstep(13., 3., r);
              float rib = ribs(a, r), dRib = (ribs(a + E, r) - ribs(a - E, r)) / (2. * E);
              vec2 g = vec2(relief(p + vec2(.06, 0.)) - relief(p - vec2(.06, 0.)), relief(p + vec2(0., .06)) - relief(p - vec2(0., .06))) / .12;
              vec2 et = vec2(-p.y, p.x) / r;
              g += et * dRib * env * .62 / r;
              // the crater of 1707, low on the right-hand flank
              vec2 q = p - vec2(1.95, -2.05); float pit = exp(dot(q, q) * -4.5);
              g += q * pit * 3.4;
              vec2 right = vec2(-uFuji.y, uFuji.x);
              vec2 gw = right * g.x + uFuji * g.y;
              vec3 n = normalize(vec3(-gw.x, 1., -gw.y));
              // spring snow: a full cap, long fingers in the ravines, bare rock on the ridges and in the crater
              float line = mix(2.42, 1.5, uSnow) + rib * 3.6 + (texture(uNoise, vec2(a * 3.1, r * .05)).r - .5) * .5 + pit * 1.3 * (1. - uSnow);
              float white = smoothstep(line - .1, line + .16, km) * (1. - smoothstep(.05, .13, rib) * smoothstep(3.55, 2.5, km) * .7);
              vec3 rock = mix(vec3(.045, .062, .075), vec3(.115, .078, .082), smoothstep(1.5, 2.5, km)) * (1. + (texture(uNoise, vec2(a * 2.3, r * .13)).g - .5) * .7);
              vec3 alb = mix(rock, vec3(.88, .9, .95), white);
              float sunny = max(dot(n, uSunDir), 0.) * sunAtHeight(km), moonlit = max(dot(n, uMoonDir), 0.);
              vec3 fill = mix(uHemiG * .25, uHemiS, n.y * .5 + .5) * .36 + uHorA * .05 + mix(uZen, uHorS, max(dot(n.xz, SUNF), 0.)) * .1;
              vec3 b = alb * (uPeakC * sunny / PI_ * 1.3 + fill + uMoonC * moonlit * .12 * uStars);
              // 25 km of air: thick at the foot, almost none at the summit
              float T = exp(-(.16 + 1.5 * exp(km * -1.35)));
              b = b * T + mix(air, mix(uHorA, uHorS, side), .35) * (1. - T);
              b += uGlow * pow(mu, 22.) * .15;
              c = mix(c, b, cover);
            }
            // a cap cloud, the mountain's straw hat
            for (int i = 0; i < 3; i++) {
              float k = float(i), wide = .092 - k * .022, x = (fa - .012 - k * .007) / wide, y = (el - .1615 - k * .0098 + x * x * .0045) / (.0062 - k * .0007);
              float puff = texture(uNoise, vec2(fa * 2.2 + uTime * .0016, .2 + k * .31 + el * 3.)).g;
              float a2 = smoothstep(1., .35, x * x + y * y * (y < 0. ? 1.8 : .8)) * smoothstep(.18, .62, puff + .22);
              c = mix(c, mix(uCloudL, uCloudS, sat(.45 - y * .32)) * 1.05 + uPeakC * .035 * (1. - sat(y)), a2 * .78);
            }
          }
          // a sea of cloud lies round its foot
          float az = atan(fl.x, fl.y), drift = uTime * .0009;
          for (int i = 0; i < 2; i++) {
            float k = float(i), nz = texture(uNoise, vec2(az * (1.1 + k * .7) + drift * (1. + k), .19 + k * .37)).r, nf = texture(uNoise, vec2(az * (3.7 + k) - drift, el * 5. + k * .4)).g;
            float top = .064 - k * .017 + (nz - .5) * .036 + (nf - .5) * .015;
            float body = smoothstep(top + .003, top - .007, el);
            vec3 lit2 = mix(uCloudL, uCloudS, sat((top - el) * 26. + (nf - .5) * .9)) ;
            c = mix(c, mix(lit2, air, .38 - k * .1), body * (.86 - k * .12));
          }
          ${[3, 2, 1, 0].map(ridge).join('\n')}
          c += uGlow * (pow(mu, 60.) * .16 + pow(mu, 12.) * .035) * uSunVis;
        }
        gl_FragColor = vec4(c, 1.);
        ${OUT}
      }`,
  });
  const fuji = U.uFuji, moon = { az: 0, up: 0.24 };
  m.uniforms = { ...U, uShift: shift };
  let aimed = -1;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 16), m);
  dome.frustumCulled = false;
  dome.renderOrder = 1000;
  scene.add(dome);
  return {
    dome,
    /** Mount Fuji is too far away to move, so on every cut it is set where this shot will show it. */
    aimFuji(camera, aspect, side = 0) {
      const e = camera.matrixWorld.elements, look = Math.atan2(-e[8], -e[10]);
      const half = Math.atan(Math.tan((camera.fov * Math.PI) / 360) * aspect);
      const sun = Math.atan2(SUN_FLAT[0], SUN_FLAT[1]), off = Math.min(0.45, half * 0.5);
      const gap = (a) => Math.abs(Math.atan2(Math.sin(a - sun), Math.cos(a - sun)));
      const a = side ? look + side * half * 0.36 : [look + off, look - off].sort((p, q) => gap(q) - gap(p))[gap(look + off) > 0.3 && gap(look - off) > 0.3 ? (Math.random() < 0.5 ? 0 : 1) : 0];
      fuji.value.set(Math.sin(a), Math.cos(a));
      // the moon keeps it company, on the side of the frame the mountain leaves open
      const d = Math.atan2(Math.sin(a - look), Math.cos(a - look));
      moon.az = side ? a - side * half * 0.36 : a - Math.sign(d || 1) * clamp(half * 0.95, 0.2, 0.46);
    },
    update(dt, camTrue, camera, height, cut = 0, aspect = 1, seat = 0, hour = 0) {
      if (cut !== aimed) { aimed = cut; this.aimFuji(camera, aspect, seat); }
      const up = (seat ? 0.195 : 0.205) + 0.02 * hour;                                  // it climbs as the evening passes
      U.uMoonDir.value.set(Math.sin(moon.az) * Math.cos(up), Math.sin(up), Math.cos(moon.az) * Math.cos(up));
      U.uCloudSh.value.x += dt * 0.00042; U.uCloudSh.value.y += dt * 0.00017;
      RIDGES.forEach((r, i) => {
        const x = (camTrue.x * r.drift) / r.tile + r.at[0], z = (camTrue.z * r.drift) / r.tile + r.at[1];
        shift.value[i].set(x - Math.floor(x), z - Math.floor(z));
      });
      U.uPix.value = (Math.tan((camera.fov * Math.PI) / 360) * 2) / Math.max(1, height);
    },
  };
}
