// Lakes and rivers: wind ripples, a mirrored sky with a dark far bank, depth-tinted body, and the sun's glitter.
import * as THREE from 'three';
import { material } from './gfx.js';

export function createWater(scene, origin, world) {
  const mat = material({
    transparent: true,
    vs: /* glsl */`
      attribute vec4 aWt; varying vec4 vA;
      void main(){ vA = aWt; place(position, vec3(0., 1., 0.)); }`,
    fs: /* glsl */`
      varying vec4 vA;
      void main(){
        vec2 xz = vW.xz;
        vec3 to = cameraPosition - vW; float dist = length(to); vec3 V = to / dist;
        float depth = vA.x;
        vec2 fl = vA.yz * uTime * .5;
        float gust = texture(uNoise, vec2((xz.x + xz.y * 3.) / 1024., (xz.x * 3. - xz.y) / 256.) - vec2(.002, .006) * uTime).r * .6
          + texture(uNoise, vec2(xz.x + xz.y * 2., xz.x * 2. - xz.y) / 512. - vec2(.004, .003) * uTime).g * .4;
        float wind = smoothstep(.5, .68, gust) * smoothstep(.2, 2.6, depth);
        vec2 a = texture(uSlope, (xz - fl) / 4. + vec2(.021, .034) * uTime).xy - .5;
        vec2 b = texture(uSlope, vec2(xz.x + xz.y, xz.y - xz.x) / 16. - (fl / 8.) - vec2(.013, .006) * uTime).xy - .5;
        vec2 d = texture(uSlope, vec2(xz.x * 2. - xz.y, xz.y * 2. + xz.x) / 64. + vec2(.004, .007) * uTime).xy - .5;
        float foot = dist * uPix / max(V.y, .006);
        float k = mix(1., .3, smoothstep(.4, 5., foot));
        vec2 s = ((a * .35 + b * .4) * k + d * .25) * mix(.035, .24, wind);
        vec3 N = normalize(vec3(-s.x, 1., -s.y));
        float nv = max(dot(N, V), 0.);
        vec3 R = reflect(-V, N); R.y = abs(R.y) + .004 + wind * .03; R = normalize(R);
        vec3 sky = mirrorSky(R);
        vec2 proj = R.xz / (R.y + .11);
        float cl = texture(uNoise, proj * .115 + uCloudSh).r * .7 + texture(uNoise, proj * .36 + uCloudSh).g * .3;
        sky = mix(sky, mix(uCloudS, uCloudL, .6), smoothstep(.58, .8, cl) * smoothstep(.03, .25, R.y) * .7);
        float line = texture(uNoise, R.xz * 1.9 + vec2(.21, .63)).g * .1;
        sky = mix(sky, haze(R) * vec3(.3, .3, .26), smoothstep(line + .02, line - .015, R.y) * .85);
        float fr = .16 + .84 * pow(1. - max(nv, wind * .1), 4.);
        float hz = horizonVis(vA.w);
        vec3 deep = mix(vec3(.092, .066, .027), vec3(.0095, .022, .027), 1. - exp(max(depth, 0.) * -1.15));
        vec3 light = uMid * .72 + uZen * .38 + uHorA * .18 + uSunC * (max(uSunDir.y, 0.) * .6 + .025) * hz * uSunVis;
        float through = exp(-max(depth, 0.) * 2.2);
        vec3 o = sky * fr + deep * light * (1. - fr) * (1. - through);
        // glitter: a torn column of light under the sun
        vec3 h = normalize(V + uSunDir);
        vec2 miss = -h.xz / max(h.y, .05) - s;
        float var = .0012 + wind * .0035;
        float lobe = exp(dot(miss, miss) / (var * -2.)) * (.6 + wind);
        float fac = pow(texture(uNoise, xz / 2. + vec2(.05, .08) * uTime).b * texture(uNoise, xz / 1.3 - vec2(.07, .03) * uTime).b * 2.4, 4.);
        float up = smoothstep(-.008, .028, uSunDir.y) * uSunVis * hz;
        o += min(uSunC * lobe * (fac * 1.6 + .25) * up * .55, vec3(14.));
        // and a silver road under the moon
        vec3 hm = normalize(V + uMoonDir); vec2 mm = -hm.xz / max(hm.y, .05) - s;
        o += uMoonC * exp(dot(mm, mm) / (var * -3.)) * (fac * 1.5 + .2) * (.25 + uStars * .5);
        // the lake is frozen, half under snow; the river only at its edges
        float still = uSnow * (1. - smoothstep(.05, .35, length(vA.yz)) * smoothstep(.3, 1.1, depth));
        if (still > .01) {
          float drift = texture(uNoise, xz / 32.).g * .55 + texture(uNoise, xz / 8.).r * .3 + texture(uNoise, xz / 2.).b * .15;
          float lie = smoothstep(.43, .56, drift + smoothstep(.8, .1, depth) * .2);
          vec3 up = vec3(0., 1., 0.);
          float sh = hz * shadowAt(vW, up);
          vec3 L = uSunC * max(uLDir.y, 0.) * sh / PI_ + amb(up);
          float fi = .05 + .95 * pow(1. - V.y, 5.);
          vec3 Ri = normalize(vec3(-V.x, V.y, -V.z) + vec3(a.x, 0., a.y) * .03);
          float crack = smoothstep(.035, .0, abs(texture(uNoise, xz / 21. + .3).g - .5)) * .3;
          vec3 ice = (vec3(.1, .19, .24) + crack) * L + mix(haze(Ri) * vec3(.5, .52, .55), skyBase(Ri), smoothstep(.0, .12, Ri.y)) * fi * .75;
          o = mix(o, mix(ice, SNOW * L, lie), still);
          through = mix(through, 0., still);
        }
        float shore = smoothstep(.0, .22, depth + (texture(uNoise, xz / 8.).g - .5) * .1);
        float alpha = (1. - (1. - fr) * through * .74) * shore;
        gl_FragColor = vec4(fogged(o), alpha);
        /*OUT*/
      }`,
  });
  const live = new Map();
  return {
    add(seg, w) {
      if (!w || !w.indices.length) return;
      const n = w.position.length / 3, a = new Float32Array(n * 4);
      for (let i = 0; i < n; i++) { a[i * 4] = w.depth[i]; a[i * 4 + 1] = w.flow[i * 2]; a[i * 4 + 2] = w.flow[i * 2 + 1]; a[i * 4 + 3] = -0.1; }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(w.position, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3).fill(0), 3));
      g.setAttribute('aWt', new THREE.BufferAttribute(a, 4));
      g.setIndex(new THREE.BufferAttribute(w.indices, 1));
      g.computeBoundingSphere();
      const mesh = new THREE.Mesh(g, mat);
      mesh.matrixAutoUpdate = false; mesh.renderOrder = 8;
      origin.anchor(mesh, w.zRef);
      scene.add(mesh);
      live.set(seg.index, mesh);
    },
    remove(seg) {
      const mesh = live.get(seg.index);
      if (!mesh) return;
      origin.release(mesh); scene.remove(mesh); mesh.geometry.dispose(); live.delete(seg.index);
    },
  };
}
