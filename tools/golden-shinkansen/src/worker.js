// Builds the world in the background: 200 m chunks of terrain, crops and trees, and the water surfaces.
import { createWorld } from './line/world/world.js';
import { buildChunk, buildWater } from './line/world/chunk.js';
import { GROUND_COLS, GROUND_ROWS, GROUND_ROW_STEP } from './line/world/config.js';
import { createNoiseTextures } from './line/render/noise-textures.js';
import { createSurfaceTextures } from './line/structures/textures.js';

let world = null;
const b8 = (v) => (v <= 0 ? 0 : v >= 1 ? 255 : Math.round(v * 255));

function transferables(value, out = new Set()) {
  if (!value || typeof value !== 'object') return out;
  if (ArrayBuffer.isView(value)) { out.add(value.buffer); return out; }
  for (const key in value) transferables(value[key], out);
  return out;
}

/** Small integer attributes: a phone has better uses for its memory bandwidth. */
function pack(chunk) {
  const t = chunk.terrain, n = t.position.length / 3;
  const normal = new Int8Array(n * 4), color = new Uint8Array(n * 4), weights = new Uint8Array(n * 4), extra = new Uint8Array(n * 4), far = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 3; k++) {
      normal[i * 4 + k] = Math.round(t.normal[i * 3 + k] * 127);
      color[i * 4 + k] = b8(Math.sqrt(Math.max(0, t.color[i * 3 + k])));
      extra[i * 4 + k] = b8(t.extra[i * 4 + k]);
    }
    for (let k = 0; k < 4; k++) weights[i * 4 + k] = b8(t.weights[i * 4 + k]);
    extra[i * 4 + 3] = b8(t.furrows[i * 2]);
    far[i * 2] = t.extra[i * 4 + 3]; far[i * 2 + 1] = t.furrows[i * 2 + 1];
  }
  chunk.terrain = { position: t.position, normal, color, weights, extra, far, parts: t.parts };

  const g = chunk.ground, C = GROUND_COLS, R = GROUND_ROWS, W = C + 1;
  const h = new Float32Array(W * R), crop = new Uint8Array(W * R * 4), tint = new Uint8Array(W * R * 4);
  for (let j = 0; j < R; j++) {
    for (let i = 0; i < C; i++) {
      const s = (j * C + i) * 4, o = j * W + i;
      h[o] = g.data[s];
      const kind = Math.floor(g.data[s + 3]);
      crop[o * 4] = b8(g.data[s + 1]); crop[o * 4 + 1] = b8(g.data[s + 2]); crop[o * 4 + 2] = kind * 40; crop[o * 4 + 3] = b8(g.data[s + 3] - kind);
      for (let k = 0; k < 3; k++) tint[o * 4 + k] = b8(Math.sqrt(Math.max(0, g.albedo[s + k])));
      tint[o * 4 + 3] = b8((g.albedo[s + 3] + 0.25) / 1.5);
    }
    h[j * W + C] = world.track.X(chunk.z0 + j * GROUND_ROW_STEP);
  }
  chunk.grass = { h, crop, tint };
  return chunk;
}

self.onmessage = (event) => {
  const msg = event.data;
  try {
    let data;
    if (msg.type === 'init') { world = createWorld(msg.seed); return; }
    if (msg.type === 'noise') { const n = createNoiseTextures(); data = { noise: n.noise.image.data, normal: n.normal.image.data }; }
    else if (msg.type === 'surf') { const s = createSurfaceTextures(); data = { albedo: s.albedo.image.data, normal: s.normal.image.data }; }
    else if (msg.type === 'chunk') data = pack(buildChunk(world, msg.index));
    else data = buildWater(world, msg.index);
    self.postMessage({ id: msg.id, data }, [...transferables(data)]);
  } catch (error) {
    self.postMessage({ id: msg.id, error: `${error.message}\n${error.stack}` });
  }
};
