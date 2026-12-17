// Standing wheat, meadow grass and flowers round the camera. Every tuft is rooted to a cell of the country, not to
// the camera, so nothing swims; the vertex shader reads what grows there from the chunk's ground maps.
import * as THREE from 'three';
import { material } from './gfx.js';
import { createGrassAtlas, GRASS_CELLS } from './line/vegetation/grass-textures.js';
import { GROUND_COLS, GROUND_ROWS } from './line/world/config.js';

const LAYERS = 6, W = GROUND_COLS + 1, R = GROUND_ROWS;

export function createGrass(scene) {
  const tex = (Type, channels, format, type) => {
    const t = new THREE.DataArrayTexture(new Type(W * R * LAYERS * channels), W, R, LAYERS);
    t.format = format; t.type = type; t.minFilter = t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.unpackAlignment = 1;
    t.needsUpdate = true;
    return t;
  };
  const H = tex(Float32Array, 1, THREE.RedFormat, THREE.FloatType), C = tex(Uint8Array, 4, THREE.RGBAFormat, THREE.UnsignedByteType), T = tex(Uint8Array, 4, THREE.RGBAFormat, THREE.UnsignedByteType);
  const owner = new Array(LAYERS).fill(-1e9);
  const uOwner = { value: new Float32Array(LAYERS).fill(-1e9) };
  const atlas = createGrassAtlas();
  const rect = (r) => `vec4(${r.map((x) => x.toFixed(5)).join(', ')})`;

  // two crossed cards, each a strip of crop
  const card = new THREE.BufferGeometry();
  const pos = [], idx = [];
  for (let k = 0; k < 2; k++) { for (const [x, y] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) pos.push(x, y, k); const b = k * 4; idx.push(b, b + 1, b + 2, b, b + 2, b + 3); }
  card.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); card.setIndex(idx);

  const shared = { uH: { value: H }, uC: { value: C }, uT: { value: T }, uOwner, uTex: { value: atlas }, uTrueZ: { value: 0 }, uOrigin: { value: 0 } };
  const rings = [];
  function ring(cells, cell, r0, r1, size) {
    const u = { ...shared, uGrid: { value: new THREE.Vector4() }, uCell: { value: cell }, uReach: { value: new THREE.Vector4(r0, r1, size, 0) } };
    const mat = material({
      side: THREE.DoubleSide, uniforms: u, defines: { N: cells },
      vs: /* glsl */`
        uniform highp sampler2DArray uH, uC, uT; uniform float uOwner[${LAYERS}], uCell, uOrigin; uniform vec4 uGrid, uReach;
        varying vec2 vUv; varying vec3 vC; varying vec4 vK; varying float vHz;
        float h1(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
        void main(){
          gl_Position = vec4(0., 0., -9., 1.); vUv = vec2(0.); vC = vec3(0.); vK = vec4(0.); vHz = 0.; vW = vec3(0.); vN = vec3(0., 1., 0.);
          ivec2 g = ivec2(gl_InstanceID % N, gl_InstanceID / N);
          vec2 cellId = uGrid.xy + vec2(g);                      // (across, along) in cells; along counts from the chunk grid
          vec2 key = vec2(cellId.x, mod(cellId.y, 4096.));
          float r1 = h1(key + 3.1), r2 = h1(key + 17.7), r3 = h1(key + 41.3), r4 = h1(key + 77.9);
          float d = (cellId.x + r1) * uCell, zt = (cellId.y + r2) * uCell;   // zt is relative to uGrid.z (true z)
          if (abs(d) > 126.) return;
          float zz = uGrid.z + zt;                                // metres past chunk uGrid.w
          float ci = floor(zz / 200.);
          float row = (zz - ci * 200.) / 2.;
          int layer = int(mod(uGrid.w + ci, ${LAYERS}.));
          if (abs(uOwner[layer] - (uGrid.w + ci)) > .5) return;
          float col = d + 128.;
          ivec2 p = ivec2(col, row); vec2 f = vec2(col, row) - vec2(p);
          float a = texelFetch(uH, ivec3(p, layer), 0).r, b = texelFetch(uH, ivec3(p + ivec2(1, 0), layer), 0).r;
          float c = texelFetch(uH, ivec3(p + ivec2(0, 1), layer), 0).r, e = texelFetch(uH, ivec3(p + ivec2(1, 1), layer), 0).r;
          float y = mix(mix(a, b, f.x), mix(c, e, f.x), f.y);
          float X = mix(texelFetch(uH, ivec3(${GROUND_COLS}, p.y, layer), 0).r, texelFetch(uH, ivec3(${GROUND_COLS}, p.y + 1, layer), 0).r, f.y);
          ivec2 q = p + ivec2(step(.5, f));
          vec4 crop = texelFetch(uC, ivec3(q, layer), 0), tint = texelFetch(uT, ivec3(q, layer), 0);
          vec3 base = vec3(X + d, y, (uGrid.w + ci) * 200. + (zz - ci * 200.) - uOrigin);
          float dist = length(base.xz - cameraPosition.xz);
          float fade = smoothstep(uReach.y, uReach.y * .62, dist + r3 * uReach.y * .2) * step(uReach.x, dist + r4 * uReach.x * .15);
          fade *= smoothstep(.9, 2.6, length(base - cameraPosition));
          if (fade <= 0. || r4 * .9 + .05 > fade) return;
          bool wheat = crop.r > .35 && r3 < crop.r * 1.15;
          bool grass = !wheat && r4 < crop.g * 1.05;
          if (!wheat && !grass) return;
          if (wheat ? r1 < uSnow * 1.01 : fract(r1 * 7.7) < uSnow * .965) return;             // under the snow
          if (!wheat && abs(d) > 13. && cameraPosition.y - y > 5. + r1 * 3.) return;       // turf seen from the air is the ground's own texture
          float kind = floor(crop.b * 255. / 40. + .5);
          float s = uReach.z;
          float tall, wide;
          vec4 rc;
          if (wheat) { tall = (.86 + r1 * .3) ; wide = s * 1.15; rc = ${rect(GRASS_CELLS.wheatCard)}; }
          else {
            float verge = smoothstep(16., 4., abs(d));
            tall = mix(.22, .62, verge) * (.6 + r1 * .9) * (kind == 4. ? 1.35 : 1.) + .06; wide = s * (.75 + r2 * .4); rc = ${rect(GRASS_CELLS.grassCard)};
          }
          tall *= mix(.7, 1., fade) * (1. - uSnow * .35);
          float an = r2 * 6.283 + position.z * 1.6;
          vec3 dir = vec3(cos(an), 0., sin(an));
          float part = (.5 + floor(s * 1.2)) * .0 + min(.9, s * .42);
          float u0 = r3 * (1. - part);
          vUv = vec2(mix(rc.x, rc.z, u0 + (position.x * .5 + .5) * part), mix(rc.w, rc.y, position.y));
          float air = smoothstep(3., 12., cameraPosition.y - y);       // from above, stalks lean every way and hide their feet
          vec2 lean = vec2(cos(r4 * 31. + position.z * 2.4), sin(r4 * 31. + position.z * 2.4));
          vec3 w = base + dir * position.x * wide * .5 + vec3(0., position.y * tall - .03, 0.);
          w.xz += (lean * .5 + vec2(r3 - .5, r1 - .5)) * (position.z - .5) * uCell * 1.1;
          w.xz += lean * position.y * tall * mix(.1, .42, air);
          vec2 xz = base.xz;
          float gust = textureLod(uNoise, xz / 64. - vec2(.04, .023) * uTime, 0.).g;
          float sway = (gust - .35) * .5 + sin(uTime * 2.6 + xz.x * .7 + xz.y * .5) * .06;
          w.xz += vec2(.86, .51) * sway * position.y * position.y * tall;
          w.y -= abs(sway) * position.y * tall * .15;
          vW = w;
          vC = tint.rgb * tint.rgb * mix(.8, 1., fade);
          vK = vec4(wheat ? 1. : 0., mix(position.y, .45 + .55 * position.y, air * .8), r4, r1);
          vHz = tint.a * 1.5 - .25;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
        }`,
      fs: /* glsl */`
        uniform sampler2D uTex;
        varying vec2 vUv; varying vec3 vC; varying vec4 vK; varying float vHz;
        void main(){
          vec4 t = texture(uTex, vUv);
          if (t.a < .4) discard;
          float y = vK.y;
          vec3 c;
          if (vK.x > .5) c = mix(vC * vec3(.8, .72, .6), vec3(.5, .33, .1), t.g * .5 + vK.z * .15) * (t.r * 1.15 + .1) * mix(.5, 1., smoothstep(0., .8, y)) * (.72 + .28 * vK.w);
          else {
            c = mix(vC, vec3(.4, .3, .12), vK.z * .55 * smoothstep(.2, .9, y) + t.g * .4) * (t.r * 1.5 + .2) * mix(.45, 1.15, y);
            if (vK.w > .965 && y > .72) c = vK.z > .5 ? vec3(.55, .05, .03) : vec3(.75, .72, .62);
          }
          c = mix(c, SNOW * (t.r * .5 + .7), uSnow * mix(.6, .9, y));
          float hz = horizonVis(vHz);
          vec3 n = normalize(vec3(SUNF.x * .55, 1., SUNF.y * .55));
          float sh = hz > .004 ? hz * shadowAt(vW, n) : 0.;
          vec3 rd = normalize(vW - cameraPosition);
          vec3 o = c * (uSunC * sh / PI_ * (.34 + .34 * y) + amb(vec3(0., 1., 0.)) * uFill * mix(.45, 1., y));
          o += c * uSunC * sh * pow(max(dot(rd, uSunDir), 0.), 4.) * y * .5 * uSunVis;
          gl_FragColor = vec4(fogged(o), 1.);
          /*OUT*/
        }`,
    });
    const g = new THREE.InstancedBufferGeometry();
    g.setAttribute('position', card.attributes.position); g.setIndex(card.index);
    g.instanceCount = cells * cells;
    const mesh = new THREE.Mesh(g, mat);
    mesh.frustumCulled = false; mesh.renderOrder = 3;
    scene.add(mesh);
    rings.push({ mesh, u, cells, cell, r1 });
  }

  const data = new Map();
  const put = (t, layer, src, channels) => { t.image.data.set(src, layer * W * R * channels); t.addLayerUpdate(layer); t.needsUpdate = true; };
  return {
    rings,
    build(level) {
      for (const r of rings) { scene.remove(r.mesh); r.mesh.geometry.dispose(); r.mesh.material.dispose(); }
      rings.length = 0;
      if (level === 0) ring(56, 1.15, 0, 34, 1.5);
      else if (level === 1) { ring(64, 0.55, 0, 19, 0.95); ring(64, 1.5, 17, 52, 2.0); }
      else { ring(84, 0.5, 0, 23, 0.9); ring(84, 1.35, 21, 62, 1.8); ring(64, 3.2, 58, 112, 4.0); }
    },
    add(chunk) { data.set(chunk.index, chunk.grass); },
    remove(index) { data.delete(index); for (let l = 0; l < LAYERS; l++) if (owner[l] === index) { owner[l] = uOwner.value[l] = -1e9; } },
    update(cam, camera, originZ, trackX, visible) {
      const here = Math.floor(cam.z / 200);
      for (let i = here - 1; i <= here + 1; i++) {
        const l = ((i % LAYERS) + LAYERS) % LAYERS, g = data.get(i);
        if (owner[l] === i || !g) continue;
        put(H, l, g.h, 1); put(C, l, g.crop, 4); put(T, l, g.tint, 4);
        owner[l] = uOwner.value[l] = i;
      }
      shared.uOrigin.value = originZ;
      const e = camera.matrixWorld.elements, fl = Math.hypot(e[8], e[10]) || 1, fx = -e[8] / fl, fz = -e[10] / fl;
      const d = cam.x - trackX;
      for (const r of rings) {
        r.mesh.visible = visible;
        if (!visible) continue;
        const half = (r.cells * r.cell) / 2, push = Math.max(0, half - 3) * 0.86;
        const cx = Math.floor((d + fx * push - half) / r.cell), w = here - 1, zBase = w * 200;
        // along-line cells are numbered from the true start of the line, so a tuft keeps its cell for ever
        const cz = Math.floor((cam.z + fz * push - half) / r.cell);
        const off = cz * r.cell - zBase;
        r.u.uGrid.value.set(cx, 0, 0, w);
        r.u.uGrid.value.y = cz % 4096; r.u.uGrid.value.z = off - (cz % 4096) * r.cell;
      }
    },
  };
}
