// Two shadow maps that follow the camera: a sharp one close by and a wide one for the long evening shadows.
import * as THREE from 'three';
import { U } from './gfx.js';

export const CASTER = 1;   // layer of everything that throws a shadow

export function createShadows(renderer, scene, size = 1536) {
  const depth = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, colorWrite: false,
    vertexShader: `void main(){
      #ifdef USE_INSTANCING
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      #else
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      #endif
    }`,
    fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }',
    polygonOffset: true, polygonOffsetFactor: 1.6, polygonOffsetUnits: 3,
  });
  const bias = new THREE.Matrix4().set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  const make = () => {
    const target = new THREE.WebGLRenderTarget(size, size, { depthBuffer: true, stencilBuffer: false, generateMipmaps: false });
    const d = new THREE.DepthTexture(size, size, THREE.UnsignedIntType);
    d.compareFunction = THREE.LessEqualCompare;
    d.minFilter = d.magFilter = THREE.LinearFilter;
    target.depthTexture = d;
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 2000);
    cam.layers.set(CASTER);
    return { target, cam };
  };
  const maps = [make(), make()];
  U.uSh0.value = maps[0].target.depthTexture; U.uSh1.value = maps[1].target.depthTexture; U.uShT.value = 1 / size;
  const mats = [U.uShM0.value, U.uShM1.value];
  const right = new THREE.Vector3(), up = new THREE.Vector3(), c = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);

  function draw(i, centre, half) {
    const { target, cam } = maps[i], L = U.uLDir.value;
    right.crossVectors(Y, L).normalize(); up.crossVectors(L, right);
    // whole texels only, so edges never crawl
    const texel = (half * 2) / size;
    const r = Math.round(centre.dot(right) / texel) * texel, v = Math.round(centre.dot(up) / texel) * texel, l = centre.dot(L);
    c.set(0, 0, 0).addScaledVector(right, r).addScaledVector(up, v).addScaledVector(L, l);
    cam.position.copy(c).addScaledVector(L, 700);
    cam.up.copy(up);
    cam.lookAt(c);
    cam.left = -half; cam.right = half; cam.top = half; cam.bottom = -half; cam.near = 1; cam.far = 1500;
    cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    mats[i].multiplyMatrices(bias, cam.projectionMatrix).multiply(cam.matrixWorldInverse);
    renderer.setRenderTarget(target);
    renderer.clear(false, true, false);
    renderer.render(scene, cam);
  }

  return {
    maps,
    /** near/far: { centre: Vector3 in render space, half: metres } */
    render(near, far) {
      scene.traverse((o) => { if (o.castShadow) o.layers.enable(CASTER); else o.layers.disable(CASTER); });
      const keep = scene.overrideMaterial, auto = renderer.autoClear;
      scene.overrideMaterial = depth;
      renderer.autoClear = false;
      U.uShOn.value = 0;
      if (near) draw(0, near.centre, near.half);
      if (far) draw(1, far.centre, far.half);
      scene.overrideMaterial = keep;
      renderer.autoClear = auto;
      renderer.setRenderTarget(null);
      U.uShOn.value = 1;
    },
  };
}
