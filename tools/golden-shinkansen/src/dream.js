// What floats in the air of this country: cherry petals by day and paper lanterns, let go one after another, from dusk on.
import * as THREE from 'three';
import { material } from './gfx.js';
import { CABIN } from './train.js';

const QUAD = new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3);
function swarm(scene, cap, mat, order) {
  const R = new Float32Array(cap * 4), g = new THREE.InstancedBufferGeometry();
  for (let i = 0; i < R.length; i++) R[i] = Math.random();
  g.setAttribute('position', QUAD); g.setIndex([0, 1, 2, 0, 2, 3]); g.setAttribute('iR', new THREE.InstancedBufferAttribute(R, 4));
  const mesh = new THREE.Mesh(g, mat);
  mesh.frustumCulled = false; mesh.renderOrder = order; scene.add(mesh);
  return mesh;
}

export function createDream(scene, train) {
  const uCar = { value: new THREE.Matrix4() }, uVel = { value: new THREE.Vector3() }, uShell = { value: 0 }, uShift = { value: 0 }, uLand = { value: 0 }, uUp = { value: 0 };
  const petals = swarm(scene, 1500, material({
    transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uCar, uVel, uShell },
    vs: /* glsl */`
      attribute vec4 iR; uniform mat4 uCar; uniform vec3 uVel; uniform float uShell; varying vec3 vQ; varying float vA, vS;
      void main(){
        float B = iR.w < .5 ? 26. : 60., t = uTime * (.8 + iR.x * .5) + iR.y * 40.;
        vec3 drift = vec3(uTime * 1.1 + sin(t) * .8, uTime * -(.55 + iR.z * .4) + cos(t * 1.7) * .25, uTime * .5 + cos(t * .8) * .8);
        vec3 p = mod(iR.xyz * B + drift - cameraPosition, B) - B * .5, w = cameraPosition + p;
        vW = w; vN = vec3(0., 1., 0.); vA = 0.; vQ = vec3(0.); vS = iR.w; gl_Position = vec4(0., 0., -9., 1.);
        float dist = length(p), a = smoothstep(B * .5, B * .34, dist) * smoothstep(1.5, 5., dist) * (1. - uSnow);
        a *= smoothstep(.3, .52, textureLod(uNoise, w.xz / 512., 0.).r);                              // they come in drifts
        a *= 1. - smoothstep(0., 12., min(w.z - uTunIn, uTunOut - w.z)) * step(.001, uInside);
        if (uShell > .5) { vec3 c = (uCar * vec4(w, 1.)).xyz; if (abs(c.x) < 1.85 && c.y < 3.9 && abs(c.z) < 13.6) a = 0.; }
        if (a < .01) return;
        vec3 v1 = (viewMatrix * vec4(w, 1.)).xyz, v0 = v1 - mat3(viewMatrix) * uVel * .0025;
        if (v1.z > -.2 || v0.z > -.2) return;
        vec2 s = v1.xy / -v1.z - v0.xy / -v0.z; float len = length(s);
        float spin = t * 1.9; vec2 d = len > 2e-3 ? s / len : vec2(cos(spin), sin(spin)), n = vec2(-d.y, d.x);
        float r = (.019 + fract(iR.w * 7.3) * .013) * (B > 40. ? 1.7 : 1.), px = -v1.z * uPix, rr = max(r, px * .9);
        vec3 q = mix(v0, v1, position.x * .5 + .5);
        q.xy += (d * position.x + n * position.y * (.3 + .7 * abs(sin(t * 2.6)))) * rr;
        float stretch = len * -v1.z * .5 / rr;
        vQ = vec3(position.x * (stretch + 1.), position.y, stretch); vA = a * min(1., r / rr) * (.3 + .7 * rr / (rr + len * -v1.z * .2));
        gl_Position = projectionMatrix * vec4(q, 1.);
      }`,
    fs: /* glsl */`
      varying vec3 vQ; varying float vA, vS;
      void main(){
        vec2 q = vec2(max(abs(vQ.x) - vQ.z, 0.) * sign(vQ.x), vQ.y);
        float f = smoothstep(1., .75, length(q * vec2(1., 1.3 + q.x * .35)) + smoothstep(.55, 1., q.x) * smoothstep(.3, 0., abs(q.y)) * .5);
        vec3 c = mix(vec3(.9, .42, .56), vec3(.97, .72, .8), fract(vS * 13.)) * (amb(vec3(0., 1., 0.)) * 1.7 + uSunC * .2 * uSunVis);
        gl_FragColor = vec4(fogged(c), f * vA * .95);
        /*OUT*/
      }`,
  }), 15);

  const lanterns = swarm(scene, 210, material({
    transparent: true, depthWrite: false, uniforms: { uShift, uLand, uUp },
    vs: /* glsl */`
      attribute vec4 iR; uniform float uShift, uLand, uUp; varying vec2 vQ; varying vec2 vK;
      void main(){
        vec3 B = vec3(460., 95., 512.);
        vec3 at = cameraPosition + vec3(0., 0., uShift);
        vec3 p = mod(iR.xyz * B + vec3(uTime * .5, 0., uTime * .3) - vec3(at.x, 0., at.z), B) - B * .5;
        float h = fract(iR.y + uTime * (.006 + iR.w * .004));
        vec3 w = vec3(cameraPosition.x + p.x + sin(uTime * .35 + iR.w * 60.) * 1.5, uLand + 2. + h * B.y, cameraPosition.z + p.z);
        vW = w; vN = vec3(0.); vQ = position.xy; float dist = length(w - cameraPosition);
        float a = smoothstep(0., .08, h) * smoothstep(1., .7, h) * smoothstep(240., 180., length(p.xz)) * smoothstep(11., 22., dist) * uUp;
        vK = vec2(a, iR.w);
        if (a < .01) { gl_Position = vec4(0., 0., -9., 1.); return; }
        vec4 v = viewMatrix * vec4(w, 1.);
        float r = max(.8, dist * uPix * 1.6) * 3.2, tip = sin(uTime * .8 + iR.x * 30.) * .07;
        v.xy += mat2(cos(tip), sin(tip), -sin(tip), cos(tip)) * position.xy * r;
        vK.x *= min(1., .8 * 3.2 / r + .25);
        gl_Position = projectionMatrix * v;
      }`,
    fs: /* glsl */`
      varying vec2 vQ, vK;
      void main(){
        vec2 q = vQ * 3.2; float y = q.y, half_ = mix(.52, .74, smoothstep(-1., .7, y)) * smoothstep(1.22, .72, y);
        float paper = smoothstep(.06, -.04, max(abs(q.x) - half_, abs(y) - 1.12));
        float flick = .88 + .12 * sin(uTime * 6. + vK.y * 90.) * sin(uTime * 2.3 + vK.y * 40.);
        vec3 fire = mix(vec3(1., .3, .06), vec3(1., .68, .28), exp(-dot(q - vec2(0., -.8), q - vec2(0., -.8)) * .9)) * flick;
        vec3 o = fire * (1.1 + 1.5 * exp((y + 1.) * -1.3)) * (1. - .25 * smoothstep(.5, 1., abs(q.x) / max(half_, .01)));
        float halo = exp(dot(vQ, vQ) * -5.) * .2 * (1. - smoothstep(.7, 1., length(vQ)));
        float a = max(paper, halo) * vK.x;
        gl_FragColor = vec4(fogged(o), a);
        /*OUT*/
      }`,
  }), 13);

  const last = new THREE.Vector3(), tmp = new THREE.Vector3(); let had = false;
  return {
    quality(level) { petals.geometry.instanceCount = [500, 900, 1500][level]; lanterns.geometry.instanceCount = [90, 150, 210][level]; },
    update(frame, { dt, shot, v, snow, lamps, land }) {
      petals.visible = snow < 0.98;
      uUp.value = Math.max(0, Math.min(1, (lamps - 0.25) / 0.5)) * (1 - frame.tunnelFactor); lanterns.visible = uUp.value > 0.01;
      uLand.value = land; uShift.value = frame.originZ % 512;
      const seated = shot === 'seat' ? CABIN : shot === 'cab' ? 0 : -1, c = frame.cameraTrue;
      uShell.value = seated < 0 ? 0 : 1;
      if (seated >= 0) uCar.value.copy(train.vehicles[seated].group.matrixWorld).invert();
      if (dt > 1e-4 && had && !frame.jumped) uVel.value.lerp(tmp.copy(c).sub(last).divideScalar(dt).clampLength(0, 95), 0.5);
      if ((seated >= 0 || shot === 'drone') && uVel.value.lengthSq() < 1) uVel.value.set(0, 0, v); else if (frame.jumped) uVel.value.set(0, 0, 0);
      last.copy(c); had = true;
    },
  };
}
