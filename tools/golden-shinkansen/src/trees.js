// Woods, hedges and lone trees. The ten kinds are grown in code (The Golden Line's tree grower), photographed from
// eight headings at load, and drawn as those photographs beyond a few dozen metres. The nearest stand as real meshes.
import * as THREE from 'three';
import { material, U, FRAG } from './gfx.js';
import { PROTOS, buildPrototype } from './line/vegetation/treegen.js';
import { createFoliageAtlas, createBarkTexture } from './line/vegetation/textures.js';
import { PALETTES, SPECIES_PROTOS } from './line/vegetation/palette.js';
import { terrainSampler } from './line/vegetation/ground.js';
import { CASTER } from './shadow.js';
import { hash32 } from './line/core/rng.js';

const VIEWS = 8, CW = 128, CH = 192, TILT = THREE.MathUtils.degToRad(9);

const PALETTE = /* glsl */`
uniform vec3 uPal[80]; uniform float uAut[10];
/** Two leaf colours for one tree, drifting in tone across whole stands. */
void leafColours(int p, float tint, float rnd, vec2 at, out vec3 A, out vec3 B){
  int f = p * 8;
  float t1 = smoothstep(0., .55, tint), t2 = smoothstep(.55, 1., tint);
  A = mix(mix(uPal[f], uPal[f + 2], t1), uPal[f + 4], t2);
  B = mix(mix(uPal[f + 1], uPal[f + 3], t1), uPal[f + 5], t2);
  if (fract(rnd * 13.71) < uAut[p]) { A = uPal[f + 6]; B = uPal[f + 7]; }
  vec4 d = textureLod(uNoise, at / 256., 0.);
  float br = (fract(rnd * 29.37) * .34 + .82) * ((d.g - .5) * .9 + 1.);
  vec3 w = (1. + vec3(.3, .1, -.12) * (d.r - .5)) * br;
  A *= w; B *= w;
  // winter: firs and pines deepen, broad-leaved trees stand white with hoar frost
  float f2 = p >= 4 ? 1. : 0.;
  A = mix(A, mix(A * vec3(.85, 1.25, 1.2), vec3(.26, .29, .35) * (br * .5 + .5), f2), uSnow);
  B = mix(B, mix(B * vec3(.75, 1.15, 1.1), vec3(.5, .55, .64) * (br * .5 + .5), f2), uSnow);
}
`;
const LEAFLIT = /* glsl */`
/** Fairy lights: one bulb per cell of the foliage, never smaller than a pixel. */
vec3 fairy(vec2 q, float seed, float dist){
  vec2 g = q / .78, id = floor(g);
  vec2 h = fract(sin(vec2(dot(id + seed * 61., vec2(127.1, 311.7)), dot(id + seed * 61., vec2(269.5, 183.3)))) * 43758.5453);
  float d = length(g - id - .14 - h * .72) * .78, px = dist * uPix, r = max(.075, px * 1.1);
  if (fract(h.x * 91.7) < .34) return vec3(0.);
  float tw = .72 + .28 * sin(uTime * (2. + h.x * 3.) + h.y * 40.);
  float k = smoothstep(r, r * .25, d) * min(1., .16 / px) * 5.5 + exp(d * d * -22.) * .3;
  return bulbColour(fract(h.x * 7.3 + h.y * 3.1)) * k * tw * (.45 + uLamps * .75) * uSnow;
}
vec3 leafLight(vec3 alb, vec3 n, float ao, float outer, float hz){
  float sh = hz > .004 ? hz * shadowAt(vW + uLDir * .8, n) : 0.;
  vec3 rd = normalize(vW - cameraPosition);
  float nl = dot(n, uLDir);
  vec3 sun = uSunC * sh / PI_;
  vec3 o = alb * (sun * max((nl + .22) / 1.22, 0.) + amb(n) * (ao * .6 + .4));
  o += alb * vec3(1.5, 1.2, .42) * (outer * .65 + .35) * .42 * sun * max(-nl * .8 + .2, 0.);
  o += alb * vec3(2.1, 1.45, .42) * uSunC * .2 * sh * pow(max(dot(rd, uSunDir), 0.), 5.) * outer * .85;
  o += alb * (uMid + uGround * .5) * (ao * .7 + .3) * .42;
  return o;
}
`;

export function createTrees({ renderer, scene, origin, world }) {
  const protos = PROTOS.map(buildPrototype);
  const foliage = createFoliageAtlas(), bark = createBarkTexture();
  const palette = {
    uPal: { value: PALETTES.flatMap((p) => p.pairs.map((c) => new THREE.Vector3(...c))) },
    uAut: { value: PALETTES.map((p) => p.autumn) },
  };
  const frames = protos.map((p) => new THREE.Vector3(p.radius * 1.03, p.height * 0.5 * Math.cos(TILT) + p.radius * Math.sin(TILT) * 0.8 + 0.15, p.height * 0.5));

  // ---------------------------------------------------------------- photographs
  const target = new THREE.WebGLRenderTarget(CW * VIEWS, CH * protos.length, {
    count: 2, samples: 4, type: THREE.UnsignedByteType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter,
  });
  for (const t of target.textures) { t.colorSpace = THREE.NoColorSpace; t.anisotropy = 2; }
  const shot = (wood) => new THREE.ShaderMaterial({
    glslVersion: THREE.GLSL3, side: THREE.DoubleSide, uniforms: { uTex: { value: wood ? bark : foliage } }, defines: wood ? { WOOD: 1 } : {},
    vertexShader: /* glsl */`
      in vec4 aData; in vec3 aColor; out vec2 vUv; out vec4 vD; out vec3 vC, vNo;
      void main(){ vUv = uv; vD = aData; vC = aColor; vNo = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,
    fragmentShader: /* glsl */`
      in vec2 vUv; in vec4 vD; in vec3 vC, vNo; uniform sampler2D uTex;
      layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
      void main(){
        vec4 t = texture(uTex, vUv);
        float lum, yel = 0., brk = 1.;
        #ifdef WOOD
        lum = (t.r * 1.1 + .3) * mix(.45, 1., vD.x);
        #else
        if (t.a < .45) discard;
        brk = step(.5, t.b);
        lum = (t.r * 1.55 + .14) * mix(.5, 1., vD.x) + vC.y * .07;
        yel = clamp(t.g + vC.x * .2, 0., 1.);
        #endif
        o0 = vec4(lum * .5, yel, brk, 1.);
        o1 = vec4(normalize(vNo) * .5 + .5, 1.);
      }`,
  });
  {
    const leafM = shot(false), woodM = shot(true), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
    const col = renderer.getClearColor(new THREE.Color()), alpha = renderer.getClearAlpha(), auto = renderer.autoClear;
    renderer.setClearColor(0, 0); renderer.autoClear = false;
    renderer.setRenderTarget(target); renderer.clear();
    const temp = new THREE.Scene();
    protos.forEach((p, row) => {
      const f = frames[row];
      temp.clear();
      for (const [g, m] of [[p.geometries.leaf, leafM], [p.geometries.wood, woodM]]) { const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; temp.add(mesh); }
      cam.left = -f.x; cam.right = f.x; cam.top = f.y; cam.bottom = -f.y; cam.updateProjectionMatrix();
      for (let v = 0; v < VIEWS; v++) {
        const a = (v / VIEWS) * Math.PI * 2;
        cam.position.set(Math.sin(a) * Math.cos(TILT) * 80, Math.sin(TILT) * 80 + f.z, Math.cos(a) * Math.cos(TILT) * 80);
        cam.lookAt(0, f.z, 0); cam.updateMatrixWorld();
        target.viewport.set(v * CW, row * CH, CW, CH); target.scissor.copy(target.viewport); target.scissorTest = true;
        renderer.setRenderTarget(target);
        renderer.render(temp, cam);
      }
    });
    target.scissorTest = false;
    renderer.setRenderTarget(null); renderer.setClearColor(col, alpha); renderer.autoClear = auto;
    leafM.dispose(); woodM.dispose();
    for (const p of protos) { for (const k of ['leaf', 'wood', 'caster', 'silhouette']) p.geometries[k].dispose(); }
  }

  // ---------------------------------------------------------------- far trees: one photograph each
  const near = { value: new THREE.Vector4(0, 0, 0, 0) };   // centre (render space) and radius of the real meshes
  const card = new THREE.BufferGeometry();
  card.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  card.setIndex([0, 1, 2, 0, 2, 3]);
  const farMat = material({
    uniforms: { ...palette, uAlb: { value: target.textures[0] }, uNor: { value: target.textures[1] }, uFrame: { value: frames }, uNear: near },
    vs: PALETTE + /* glsl */`
      attribute vec4 iA, iB; uniform vec3 uFrame[10]; uniform vec4 uNear;
      varying vec2 vUv, vRot; varying vec3 vCA, vCB, vFx; varying float vHz, vTop;
      void main(){
        vec3 base = (modelMatrix * vec4(iA.xyz, 1.)).xyz;
        int p = int(iB.z); float rnd = fract(iB.z);
        vec3 f = uFrame[p];
        vec2 to = cameraPosition.xz - base.xz;
        vec3 q = base - uNear.xyz; q.y *= .3;
        float flag = floor(iB.x / 10. + .01), yaw = iB.x - flag * 10.;      // 1: wears lights, 2: stands only at Christmas
        if (iA.w < .01 || length(q) < uNear.w || (flag > 1.5 && uSnow < .02)) { gl_Position = vec4(0., 0., -9., 1.); return; }
        vec2 d = normalize(to);
        float wide = fract(rnd * 7.31) * .24 + .88;
        // the photograph taken from nearest to where we stand
        float head = atan(d.x, d.y) - yaw;
        float view = mod(floor(head / 6.28318 * 8. + .5), 8.);
        vec3 right = vec3(d.y, 0., -d.x);
        vW = base + right * position.x * f.x * iA.w * wide + vec3(0., (position.y * f.y + f.z) * iA.w * (flag > 1.5 ? uSnow : 1.), 0.);
        vN = vec3(d.x, 0., d.y);
        vUv = vec2((view + (position.x * .5 + .5) * .97 + .015) / 8., (float(p) + (position.y * .5 + .5) * .98 + .01) / 10.);
        vRot = vec2(cos(yaw), sin(yaw));
        vFx = vec3(position.x * f.x * iA.w * wide, (position.y * f.y + f.z) * iA.w, flag > .5 ? rnd + 1. : 0.);
        vHz = iB.w; vTop = position.y * .5 + .5;
        leafColours(p, iB.y, rnd, base.xz, vCA, vCB);
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
      }`,
    fs: LEAFLIT + /* glsl */`
      uniform sampler2D uAlb, uNor;
      varying vec2 vUv, vRot; varying vec3 vCA, vCB, vFx; varying float vHz, vTop;
      void main(){
        vec4 t = texture(uAlb, vUv);
        float lod = max(0., log2(max(length(dFdx(vUv) * vec2(1024., 1920.)), length(dFdy(vUv) * vec2(1024., 1920.))))) ;
        if (t.a * (1. + lod * .28) < .45) discard;
        t.rgb /= max(t.a, .05);
        vec3 nt = texture(uNor, vUv).rgb / max(t.a, .05) * 2. - 1.;
        vec3 n = normalize(vec3(nt.x * vRot.x + nt.z * vRot.y, nt.y, nt.z * vRot.x - nt.x * vRot.y));
        vec3 leaf = mix(vCA, vCB, t.g) * t.r * 2.;
        vec3 c = mix(leaf, vec3(.1, .075, .052) * t.r * 2., t.b);
        c = mix(c, SNOW * (t.r * .5 + .62), uSnow * smoothstep(.18, .62, n.y + (t.r - .5) * .5) * .88);
        vec3 o = leafLight(c, n, clamp(t.r * 1.6, .25, 1.), 1. - t.b, horizonVis(vHz));
        if (vFx.z > .5 && uSnow > .01) o += fairy(vFx.xy, vFx.z, length(vW - cameraPosition)) * (1. - t.b * .7);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`,
  });

  // ---------------------------------------------------------------- near trees: real meshes
  const nearMat = material({
    side: THREE.DoubleSide, uniforms: { ...palette, uTex: { value: foliage } },
    vs: PALETTE + /* glsl */`
      attribute vec4 aData, iT; attribute vec3 aColor;
      varying vec2 vUv; varying vec4 vD; varying vec3 vCA, vCB, vJ, vFx; varying float vHz;
      void main(){
        vUv = uv; vD = aData; vJ = aColor; vHz = iT.w;
        float sc = length(instanceMatrix[1].xyz);
        vFx = vec3(atan(position.x, position.z) * (1.2 + length(position.xz) * .5) * sc, position.y * sc, fract(iT.x) > .25 ? iT.z + 1. : 0.);
        mat4 m = modelMatrix * instanceMatrix;
        vec3 w = (m * vec4(position, 1.)).xyz;
        float ph = iT.z * 40. + w.x * .13 + w.z * .17;
        float h = position.y * .06;
        w.x += (sin(uTime * 1.12 + ph) * .5 + sin(uTime * 2.37 + ph * 1.7) * .25) * h * h * .22 + sin(uTime * 5.1 + ph + w.y * 3.) * aData.y * (1. - aData.w) * .03;
        vW = w; vN = normalize(mat3(m) * normal);
        leafColours(int(iT.x), iT.y, iT.z, vec2(m[3].x, m[3].z), vCA, vCB);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
      }`,
    fs: LEAFLIT + /* glsl */`
      uniform sampler2D uTex;
      varying vec2 vUv; varying vec4 vD; varying vec3 vCA, vCB, vJ, vFx; varying float vHz;
      void main(){
        vec4 t = texture(uTex, vUv);
        if (t.a < .45) discard;
        float lens = length(vW - cameraPosition);                                            // twigs right at the lens dissolve
        if (lens < 6. && smoothstep(2.6, 6., lens) < fract(dot(floor(gl_FragCoord.xy), vec2(.7548, .5698)))) discard;
        vec3 leaf = mix(vCA, vCB, clamp(t.g + vJ.x * .2, 0., 1.)) * (t.r * 1.55 + .14 + vJ.y * .07);
        vec3 c = mix(leaf, vec3(.075, .05, .03) * (t.r * 1.4 + .2), step(.5, t.b));
        c = mix(c, vJ * (t.r * .9 + .45), vD.w);
        c *= mix(.5, 1., vD.x);
        vec3 nw = normalize(vN);
        c = mix(c, SNOW * (t.r * .45 + .6), uSnow * smoothstep(.2, .66, nw.y + (t.r - .5) * .45) * mix(.9, .5, vD.w));
        vec3 o = leafLight(c, nw, vD.x, vD.z * (1. - vD.w), horizonVis(vHz));
        if (vFx.z > .5 && uSnow > .01) o += fairy(vFx.xy, vFx.z, length(vW - cameraPosition)) * (1. - vD.w);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`,
  });
  const CAP = 90, FARCAP = 260;
  const inst = (g, m, cap, cast, extra) => {
    const geo = new THREE.BufferGeometry();
    for (const [k, v] of Object.entries(g.attributes)) geo.setAttribute(k, v);
    geo.setIndex(g.index);
    if (extra) geo.setAttribute('iT', new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4));
    const mesh = new THREE.InstancedMesh(geo, m, cap);
    mesh.count = 0; mesh.frustumCulled = false; mesh.matrixAutoUpdate = false;
    if (cast) { mesh.castShadow = true; mesh.layers.set(CASTER); }
    scene.add(mesh);
    return mesh;
  };
  const dummy = new THREE.MeshBasicMaterial();
  const sets = protos.map((p) => ({
    mid: inst(p.geometries.mid, nearMat, CAP, false, true),
    cast: inst(p.geometries.casterFar, dummy, CAP, true),
    coarse: inst(p.geometries.casterCoarse, dummy, FARCAP, true),
  }));

  const chunks = new Map();
  const last = new THREE.Vector3(1e9, 0, 1e9);
  let dirty = false, lastOrigin = 0;
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), sc = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0);

  function put(mesh, i, x, y, z, yaw, w, h, a, b, c, d) {
    q.setFromAxisAngle(Y, yaw); pos.set(x, y, z); sc.set(w, h, w);
    m4.compose(pos, q, sc).toArray(mesh.instanceMatrix.array, i * 16);
    if (a !== undefined) { const t = mesh.geometry.attributes.iT.array; t[i * 4] = a; t[i * 4 + 1] = b; t[i * 4 + 2] = c; t[i * 4 + 3] = d; }
  }

  /** Christmas trees of our own planting: beside the line, between the houses, and a tall one facing every station. */
  function festive(data, height) {
    const out = [], { track, terrain, layout } = world, z1 = data.z0 + 200;
    const place = (d, z, scale, r) => {
      if (z < data.z0 || z >= z1 || Math.abs(d) > 120) return;
      const x = track.X(z) + d, y = height(d, z - data.z0), w = terrain.waterLevelAt(x, z);
      if (w !== null && y < w + 0.3) return;
      out.push({ x, y: y - 0.1, z, d, scale, r, horizon: -0.1 });
    };
    const rand = (i) => (hash32(data.index & 0xffff, i) >>> 0) / 4294967296;
    let town = null;
    for (const s of layout.inRange(data.z0 - 260, z1 + 260)) if (s.type === 'town') town = terrain.features(s).plan;
    for (let i = 0; i < 4; i++) {
      const z = data.z0 + 14 + i * 50 + rand(i) * 22, side = rand(i + 9) < 0.5 ? -1 : 1, d = side * (12.5 + rand(i + 20) * 11);
      const st = terrain.lineStateAt(z);
      if (st.tunnel || st.bridge || (town && Math.abs(z - town.zc) < 150)) continue;
      const rise = height(d, z - data.z0) - track.Y(z);
      if (rise > 7 || rise < -7) continue;
      place(d, z, 0.38 + rand(i + 30) * 0.34, rand(i + 40));
    }
    if (town) {
      place(-town.side * 13.5, town.zc + 8, 0.92, 0.3);
      town.houses.forEach((h, i) => { const n = town.houses[i + 1]; if (n && i % 2 === 0 && Math.abs(h.d - n.d) < 2.5 && Math.abs(h.z - n.z) > 11 && Math.abs(h.z - n.z) < 19) place((h.d + n.d) / 2, (h.z + n.z) / 2, 0.24 + h.tint * 0.1, h.tint); });
    }
    return out;
  }

  return {
    material: farMat,
    protos,
    settings: { near: 62, cast: 170 },
    add(data) {
      const src = data.trees.data, height = terrainSampler(data), n0 = src.length / 8, extra = festive(data, height), room = n0 + extra.length;
      const A = new Float32Array(room * 4), B = new Float32Array(room * 4);
      let n = 0, lo = 1e9, hi = -1e9;
      // ours come first, so the lighter settings never thin them out
      for (const e of extra) {
        const k = n++;
        A.set([e.x, e.y, e.z - data.z0, e.scale], k * 4); B.set([e.r * 6 + 20, 0.1, (e.r > 0.5 ? 1 : 0) + ((e.r * 17.3) % 1) * 0.985, e.horizon], k * 4);
      }
      for (const cell of data.trees.cells) {
        for (let s = 0; s < 5; s++) {
          const [first, share] = SPECIES_PROTOS[s], start = cell.ranges[s * 2], count = cell.ranges[s * 2 + 1];
          for (let i = start; i < start + count; i++) {
            const o = i * 8;
            let scale = src[o + 3];
            if (scale < 0.01) continue;
            const x = src[o], zl = src[o + 2], seed = src[o + 6], z = data.z0 + zl;
            const proto = first + ((seed * 91.73) % 1 < share ? 1 : 0), off = x - world.track.X(z), d = Math.abs(off);
            const y = Math.min(src[o + 1] + 0.1, height(off, zl)) - 0.12 - (d > 300 ? 0.35 * scale : 0);
            if (d < 16 && y + protos[proto].height * scale > world.track.Y(z) - 1) scale = Math.min(scale, Math.max(0.34, (d - 3.9) / (protos[proto].radius * 1.08)));
            // scattered through the list, so a shortened list thins the woods evenly
            const k = n++;
            A[k * 4] = x; A[k * 4 + 1] = y; A[k * 4 + 2] = zl; A[k * 4 + 3] = scale;
            B[k * 4] = (src[o + 4] % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) + (proto < 4 && d < 70 && (seed * 37.7) % 1 < 0.16 ? 10 : 0); B[k * 4 + 1] = src[o + 5]; B[k * 4 + 2] = proto + ((seed * 17.31) % 1) * 0.985; B[k * 4 + 3] = src[o + 7];
            if (y < lo) lo = y; if (y > hi) hi = y;
          }
        }
      }
      for (let i = n - 1; i > extra.length; i--) {
        const j = extra.length + (Math.imul(i, 48271) >>> 0) % (i + 1 - extra.length);
        for (let k = 0; k < 4; k++) { let t = A[i * 4 + k]; A[i * 4 + k] = A[j * 4 + k]; A[j * 4 + k] = t; t = B[i * 4 + k]; B[i * 4 + k] = B[j * 4 + k]; B[j * 4 + k] = t; }
      }
      const g = new THREE.InstancedBufferGeometry();
      g.setAttribute('position', card.attributes.position); g.setIndex(card.index);
      g.setAttribute('iA', new THREE.InstancedBufferAttribute(A.slice(0, n * 4), 4));
      g.setAttribute('iB', new THREE.InstancedBufferAttribute(B.slice(0, n * 4), 4));
      g.instanceCount = n;
      const mesh = new THREE.Mesh(g, farMat);
      mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.renderOrder = 4;
      origin.anchor(mesh, data.z0);
      scene.add(mesh);
      chunks.set(data.index, { extra, mesh, n, z0: data.z0, A: g.attributes.iA.array, B: g.attributes.iB.array });
      dirty = true;
    },
    remove(index) {
      const c = chunks.get(index);
      if (!c) return;
      origin.release(c.mesh); scene.remove(c.mesh); c.mesh.geometry.dispose(); chunks.delete(index); dirty = true;
    },
    /** How many real trees stand in a strip beside the line: the drone flies on the clearer side. */
    crowd(z0, z1, d0, d1) {
      let n = 0;
      for (const c of chunks.values()) {
        if (c.z0 > z1 || c.z0 + 200 < z0) continue;
        for (let i = 0; i < c.n; i++) {
          if (c.B[i * 4 + 2] >= 8) continue;
          const z = c.A[i * 4 + 2] + c.z0; if (z < z0 || z > z1) continue;
          const d = c.A[i * 4] - world.track.X(z); if (d > d0 && d < d1) n++;
        }
      }
      return n;
    },
    /** focus: where the wide shadow map is centred (true coordinates) */
    update(cam, focus, camera, originZ, force) {
      const fz = camera.matrixWorld.elements[10] < 0 ? 1 : -1;
      for (const c of chunks.values()) {
        const ahead = (c.z0 + 100 - cam.z) * 1;
        // a chunk wholly behind the lens costs nothing
        const dir = -camera.matrixWorld.elements[10], side = -camera.matrixWorld.elements[8];
        const back = ahead * dir + Math.abs(side) * 2400 < -240;
        c.mesh.visible = !back;
        const far = Math.abs(ahead);
        c.mesh.geometry.instanceCount = Math.floor(c.n * (far > 1500 ? 0.55 : far > 900 ? 0.8 : 1) * this.density);
      }
      if (!force && !dirty && lastOrigin === originZ && last.distanceToSquared(cam) < 64) return;
      dirty = false; lastOrigin = originZ; last.copy(cam);
      const R = this.settings.near, C = this.settings.cast;
      const counts = protos.map(() => [0, 0]);
      let limit = R;
      const cx = cam.x, cy = cam.y, cz = cam.z, sx = focus.x, sz = focus.z;
      for (const c of chunks.values()) {
        const dz = Math.max(c.z0 - cz, cz - c.z0 - 200, 0), ds = Math.max(c.z0 - sz, sz - c.z0 - 200, 0);
        if (dz > R && ds > C) continue;
        const { A, B, n } = c;
        for (let i = 0; i < n; i++) {
          const o = i * 4, x = A[o], z = A[o + 2] + c.z0;
          const flag = B[o] >= 20 ? 2 : B[o] >= 10 ? 1 : 0, yaw = B[o] - flag * 10;
          if (flag === 2 && !this.fest) continue;
          const ex = x - cx, ez = z - cz, ey = (A[o + 1] - cy) * 0.3, d2 = ex * ex + ez * ez + ey * ey;
          const p = B[o + 2] | 0, rnd = B[o + 2] - p, wide = ((rnd * 7.31) % 1) * 0.24 + 0.88;
          if (d2 < R * R) {
            const k = counts[p][0];
            if (k < CAP) {
              const s = sets[p];
              put(s.mid, k, x, A[o + 1], z - originZ, yaw, A[o + 3] * wide, A[o + 3], p + (flag ? 0.5 : 0), B[o + 1], rnd, B[o + 3]);
              put(s.cast, k, x, A[o + 1], z - originZ, yaw, A[o + 3] * wide, A[o + 3]);
              counts[p][0]++;
              continue;
            }
          }
          const fx = x - sx, fzz = z - sz;
          if (fx * fx + fzz * fzz < C * C && counts[p][1] < FARCAP && (p < 8 || fx * fx + fzz * fzz < 6400)) {
            put(sets[p].coarse, counts[p][1]++, x, A[o + 1], z - originZ, yaw, A[o + 3] * wide, A[o + 3]);
          }
        }
      }
      sets.forEach((s, p) => {
        s.mid.count = s.cast.count = counts[p][0]; s.coarse.count = counts[p][1];
        for (const m of [s.mid, s.cast, s.coarse]) { m.visible = m.count > 0; m.instanceMatrix.needsUpdate = true; }
        s.mid.geometry.attributes.iT.needsUpdate = true;
      });
      near.value.set(cx, cy, cz - originZ, limit);
    },
    density: 1,
    fest: false,
    refresh() { dirty = true; },
    /** The Christmas trees near a place, for their stars. */
    festive(z0, z1) { const out = []; for (const c of chunks.values()) for (const e of c.extra) if (e.z > z0 && e.z < z1) out.push(e); return out; },
  };
}
