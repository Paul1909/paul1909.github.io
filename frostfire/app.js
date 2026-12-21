import * as THREE from './three.min.js';
import * as MODELS from './models.js';
/* Frostfire: fly a red starship at ~1000 km/h through an endless ice canyon. Shoot the glowing ice,
   dodge the dark ice, skim the walls to charge the boost. Everything is drawn with three.js (bundled). */

if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

const APP = 'frostfire';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, t) => a + (b - a) * t;
const R = (a, b) => a + Math.random() * (b - a), RI = (a, b) => Math.floor(R(a, b + 1)), smooth = t => t * t * (3 - 2 * t);
const settings = Object.assign({ sound: true, music: true, auto: false, invert: false, vibe: true, mode: 'infinite', diff: 'hard' }, store.get('settings', {}));
const saveSettings = () => store.set('settings', settings);
const vibrate = ms => { if (settings.vibe) try { navigator.vibrate?.(ms); } catch {} };
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
const isTouch = matchMedia('(pointer: coarse)').matches;
const { EffectComposer, RenderPass, UnrealBloomPass, OutputPass } = THREE;

/* ============================== noise + canyon shape ============================== */
function hash2(i, j) { const x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }
function vnoise(x) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash2(i, 0.5), hash2(i + 1, 0.5), u) * 2 - 1; }
function vnoise2(x, y) {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
  return lerp(lerp(hash2(i, j), hash2(i + 1, j), ux), lerp(hash2(i, j + 1), hash2(i + 1, j + 1), ux), uy) * 2 - 1;
}
// Centre line of the canyon. s = distance flown (metres); the world runs along -z.
const PX = s => 55 * Math.sin(s / 420) + 22 * Math.sin(s / 170 + 1.3) + 8 * Math.sin(s / 77 + 0.4);
const PY = s => 10 * Math.sin(s / 310 + 0.7) + 4 * Math.sin(s / 123 + 2.1);
const dPX = s => 55 / 420 * Math.cos(s / 420) + 22 / 170 * Math.cos(s / 170 + 1.3) + 8 / 77 * Math.cos(s / 77 + 0.4);
const dPY = s => 10 / 310 * Math.cos(s / 310 + 0.7) + 4 / 123 * Math.cos(s / 123 + 2.1);
const ddPX = s => -55 / 420 / 420 * Math.sin(s / 420) - 22 / 170 / 170 * Math.sin(s / 170 + 1.3) - 8 / 77 / 77 * Math.sin(s / 77 + 0.4);
const ddPY = s => -10 / 310 / 310 * Math.sin(s / 310 + 0.7) - 4 / 123 / 123 * Math.sin(s / 123 + 2.1);
const wpos = (s, x, y, v) => v.set(PX(s) + x, PY(s) + y, -s);

const FLOOR = -6, WALL_M = 2.0, SHIP_R = 1.4;
// Difficulty: how busy the canyon is, the speed range, how fast it ramps up, and how much a hit hurts.
const DIFFS = {
  easy:   { label: 'Easy',   gap: 1.9,  speed: [138, 205], start: 0,    ramp: 0.6, dmg: 0.7 },
  hard:   { label: 'Hard',   gap: 1,    speed: [160, 272], start: 0,    ramp: 1,   dmg: 1 },
  insane: { label: 'Insane', gap: 0.62, speed: [185, 325], start: 0.25, ramp: 1.6, dmg: 1.3 },
};
let DIFF = DIFFS[settings.diff] || DIFFS.hard;
const FINISH = 10400;   // Track mode: one lap of the four zones (4 × 2.6 km)
const trackMode = () => settings.mode === 'track';
const diff = s => clamp(DIFF.start + s * DIFF.ramp / 32000, 0, 1);
const zoneWM = s => { const z = zoneInfo(s); return lerp(BIOMES[z.a].wm || 1, BIOMES[z.b].wm || 1, z.t); };
const halfW = s => Math.max(11, (lerp(20, 15, diff(s)) + 3.6 * vnoise(s * 0.0045) + 1.8 * Math.sin(s * 0.0023)) * zoneWM(s));
const ceilY = c => lerp(15, 8.4, c);            // highest the ship may fly (canyon rim / cave roof)
function halfX(y, W, c) {                        // free half-width of the canyon at height y
  const a = W + Math.max(0, y - 5) * 0.28, yy = (y - 2) / 8;
  const b = y <= 2 ? W : W * Math.sqrt(Math.max(0, 1 - yy * yy));
  return lerp(a, b, c);
}
const roofAt = (x, W) => 2 + 8 * Math.sqrt(Math.max(0, 1 - (x / W) * (x / W)));   // cave roof height at x

/* ============================== zones (all ice) ============================== */
// Four tracks, each with four zones that loop. Colours are converted to THREE.Color below.
const TRACKS = {
  ice: { id: 'ice', label: 'Ice', place: 'ice canyon', wallName: 'ICE WALL', archName: 'ICE BRIDGE', water: false,
    mat: { crystal: [0xaeeeff, 0x2ab8ff], boulder: [0xe9f5ff, 0x1d6aa0], pillar: [0x3d6896, 0x06111f], block: [0xc8f2ff, 0x2aa0e0], rock: [0x7d8fa6, 0x0a1a2c], cap: 0xf4f8fc, deco: [0xc4f4ff, 0x3ccaff] },
    shard: ['#bfeeff', '#73c7ff'], glit: [[0.9, 1, 1], [0.25, 0.65, 1]], puff: [[0.86, 0.94, 1], [0.96, 0.98, 1]],
    zones: [
  { name: 'GLACIER GORGE', closure: 0, skyTop: '#3f7fd0', skyHor: '#d6ecfb', fog: '#c4dff3', fogNear: 150, fogFar: 660, sun: '#fff2dc', sunI: 2.4,
    hemiSky: '#e4f3ff', hemiGnd: '#5d80a6', hemiI: 1.2, wallA: '#f4fbff', wallB: '#8cc3ea', wallC: '#3a6fa6', glow: '#081626', aurora: 0, stars: 0,
    head: 0, streak: '#ffffff', streakA: 0.32, crystal: 0.5 },
  { name: 'BLUE ICE CAVES', closure: 1, skyTop: '#9fd0f0', skyHor: '#e0f4ff', sun: '#e8f8ff', sunI: 1.0, hemiSky: '#c4ecff', hemiGnd: '#3a6a98', hemiI: 1.0, wallA: '#c4e6fa', wallB: '#6eaedc', wallC: '#3a74ae', glow: '#0c2440', aurora: 0, stars: 0, head: 0.3, streak: '#ffffff', streakA: 0.35, crystal: 1.2 },
  { name: 'SUNLIT ICEFALL', closure: 0, skyTop: '#2a6fd0', skyHor: '#e6f4ff', sun: '#fff6e6', sunI: 2.5, hemiSky: '#eaf6ff', hemiGnd: '#6a90b6', hemiI: 1.25, wallA: '#ffffff', wallB: '#a4d4f4', wallC: '#5a8ec4', glow: '#0a1a2c', aurora: 0, stars: 0, head: 0, streak: '#ffffff', streakA: 0.3, crystal: 0.6, wm: 1.1 },
  { name: 'FROZEN GRAVEYARD', closure: 0, skyTop: '#8e9cab', skyHor: '#dfe5ea', fog: '#cfd7de', fogNear: 55, fogFar: 440, sun: '#ffffff', sunI: 1.4,
    hemiSky: '#f2f6fa', hemiGnd: '#5c6876', hemiI: 1.2, wallA: '#f5f7fa', wallB: '#aab9c8', wallC: '#5a6c80', glow: '#0a0f16', aurora: 0, stars: 0,
    head: 0.1, streak: '#ffffff', streakA: 0.75, crystal: 0.6 },
    ] },
  river: { id: 'river', label: 'River', place: 'river gorge', wallName: 'LOG DAM', archName: 'STONE BRIDGE', water: true, deco: false, pods: true,
    mat: { crystal: [0x9affe6, 0x16c8a0], boulder: [0x8c969e, 0x0a1418], pillar: [0x4a535c, 0x05080a], block: [0x8a5a30, 0x1a0c04], rock: [0x6e747c, 0x06080a], cap: 0x4f8a3a, deco: [0x6aa04a, 0x0f3a14] },
    shard: ['#8c969e', '#8a5a30'], glit: [[0.85, 1, 1], [0.3, 0.7, 0.95]], puff: [[0.85, 0.95, 1], [0.95, 0.98, 1]],
    zones: [
      { name: 'RAPIDS GORGE', closure: 0, skyTop: '#3f86d4', skyHor: '#cfe8f2', sun: '#fff3dc', sunI: 2.3, hemiSky: '#e2f0ff', hemiGnd: '#3d5646', hemiI: 1.15, wallA: '#7c9c5a', wallB: '#72808a', wallC: '#3e4850', glow: '#05090a', aurora: 0, stars: 0, head: 0, streak: '#e8f6ff', streakA: 0.3, crystal: 0.6 },
      { name: 'GROTTO FALLS', closure: 1, skyTop: '#a8dcd8', skyHor: '#e6f8f4', sun: '#e8fff8', sunI: 1.0, hemiSky: '#ccf2ee', hemiGnd: '#3a6a60', hemiI: 1.0, wallA: '#94c0a4', wallB: '#6a9092', wallC: '#3c5c62', glow: '#0a2428', aurora: 0, stars: 0, head: 0.3, streak: '#e8ffff', streakA: 0.35, crystal: 1.1 },
      { name: 'SUNSET BEND', closure: 0, skyTop: '#3b3f8c', skyHor: '#ff9e5e', sun: '#ffb070', sunI: 2.1, hemiSky: '#ffd2a8', hemiGnd: '#3a3040', hemiI: 1.05, wallA: '#8e9c5c', wallB: '#9c7c6a', wallC: '#4c3c42', glow: '#0a0604', aurora: 0, stars: 0, head: 0.2, streak: '#ffe2c0', streakA: 0.3, crystal: 1.0, wm: 1.1 },
      { name: 'GOLDEN RAPIDS', closure: 0, skyTop: '#3a86d8', skyHor: '#ffeac0', sun: '#fff0c8', sunI: 2.4, hemiSky: '#fff4dc', hemiGnd: '#5a6a40', hemiI: 1.2, wallA: '#a4b46a', wallB: '#a08a6e', wallC: '#5e5446', glow: '#0a0804', aurora: 0, stars: 0, head: 0, streak: '#fff4d8', streakA: 0.3, crystal: 0.6 },
    ] },
  desert: { id: 'desert', label: 'Desert', place: 'desert canyon', wallName: 'SANDSTONE WALL', archName: 'STONE ARCH', water: false,
    mat: { crystal: [0xffd27a, 0xff8a1a], boulder: [0xd8a070, 0x3a1a08], pillar: [0xb85a30, 0x1a0804], block: [0xe0b070, 0x3a2008], rock: [0xa0603a, 0x140804], cap: 0xf0d8a8, deco: [0xc87a4a, 0x2a1004] },
    shard: ['#e0b080', '#b8602e'], glit: [[1, 0.92, 0.6], [1, 0.5, 0.12]], puff: [[0.85, 0.68, 0.48], [0.92, 0.8, 0.64]],
    zones: [
      { name: 'RED MESA', closure: 0, skyTop: '#2f7fd8', skyHor: '#f3d9b0', sun: '#fff0d0', sunI: 2.6, hemiSky: '#ffe8c8', hemiGnd: '#8a5a3a', hemiI: 1.15, wallA: '#f0d2a0', wallB: '#d9773e', wallC: '#8f3a1e', glow: '#1a0a04', aurora: 0, stars: 0, head: 0, streak: '#ffe6c0', streakA: 0.35, crystal: 0.6 },
      { name: 'GLOWING CAVES', closure: 1, skyTop: '#ffcf90', skyHor: '#fff0d8', sun: '#ffe8c0', sunI: 1.0, hemiSky: '#ffe0b4', hemiGnd: '#7a3e1c', hemiI: 1.0, wallA: '#f4c486', wallB: '#dc8648', wallC: '#a04e22', glow: '#2a1206', aurora: 0, stars: 0, head: 0.3, streak: '#fff0d0', streakA: 0.35, crystal: 1.1 },
      { name: 'SLOT CANYON', closure: 0, skyTop: '#4a8ad8', skyHor: '#ffd8a0', sun: '#ffd8a0', sunI: 2.2, hemiSky: '#ffcf9a', hemiGnd: '#6a3018', hemiI: 1.0, wallA: '#f5b070', wallB: '#e0703a', wallC: '#a0401c', glow: '#140602', aurora: 0, stars: 0, head: 0.2, streak: '#ffe0b0', streakA: 0.4, crystal: 0.9, wm: 0.9 },
      { name: 'WHITE SANDS', closure: 0, skyTop: '#2a7ad8', skyHor: '#f6f0e4', sun: '#fffaf0', sunI: 2.6, hemiSky: '#fff8ec', hemiGnd: '#a08a70', hemiI: 1.25, wallA: '#fbf2e2', wallB: '#e4caa4', wallC: '#b8926a', glow: '#141008', aurora: 0, stars: 0, head: 0, streak: '#fff8e8', streakA: 0.35, crystal: 0.6 },
    ] },
  jungle: { id: 'jungle', label: 'Jungle', place: 'jungle gorge', wallName: 'VINE WALL', archName: 'FALLEN TREE', water: false, deco: true, pods: true,
    mat: { crystal: [0xff8ad8, 0xe0208a], boulder: [0x7a8a6a, 0x0a1a08], pillar: [0x6a5638, 0x0a0804], block: [0x4a8a2a, 0x0c2a04], rock: [0x6a6a5a, 0x0a0a06], cap: 0x3f8a2a, deco: [0x4a9a3a, 0x1a7a1a] },
    shard: ['#ff8ad8', '#6a5638'], glit: [[1, 0.85, 0.95], [0.95, 0.25, 0.6]], puff: [[0.45, 0.65, 0.3], [0.6, 0.72, 0.45]],
    zones: [
      { name: 'RAINFOREST GORGE', closure: 0, skyTop: '#5a9ad0', skyHor: '#d8f0e0', sun: '#fff6d8', sunI: 2.2, hemiSky: '#e8ffe0', hemiGnd: '#2a4a20', hemiI: 1.15, wallA: '#5aa040', wallB: '#4a6a3a', wallC: '#2a3a24', glow: '#040a04', aurora: 0, stars: 0, head: 0, streak: '#f0ffd0', streakA: 0.3, crystal: 0.7 },
      { name: 'EMERALD CAVES', closure: 1, skyTop: '#b8ecc0', skyHor: '#ecfff0', sun: '#f0fff0', sunI: 1.0, hemiSky: '#d4ffdc', hemiGnd: '#2e6a3a', hemiI: 1.0, wallA: '#86c48e', wallB: '#4c8c5a', wallC: '#285638', glow: '#0a2a12', aurora: 0, stars: 0, head: 0.3, streak: '#f0ffe0', streakA: 0.35, crystal: 1.1 },
      { name: 'TEMPLE RUINS', closure: 0, skyTop: '#6a9ac0', skyHor: '#f0e8c8', sun: '#fff0c0', sunI: 2.2, hemiSky: '#f0ffd8', hemiGnd: '#3a4a28', hemiI: 1.1, wallA: '#7aa050', wallB: '#8a8a6a', wallC: '#4a4a3a', glow: '#060604', aurora: 0, stars: 0, head: 0.1, streak: '#fff6d0', streakA: 0.3, crystal: 0.8 },
      { name: 'SUNNY HIGHLANDS', closure: 0, skyTop: '#3c8ce0', skyHor: '#e8f8ec', sun: '#fff8e0', sunI: 2.4, hemiSky: '#f0ffe8', hemiGnd: '#3a5a2a', hemiI: 1.2, wallA: '#78b850', wallB: '#6a8a54', wallC: '#3e5434', glow: '#060a04', aurora: 0, stars: 0, head: 0, streak: '#fffbe0', streakA: 0.3, crystal: 0.7, wm: 1.1 },
    ] },
};
for (const t of Object.values(TRACKS)) for (const b of t.zones) for (const k in b) if (typeof b[k] === 'string' && b[k][0] === '#') b[k] = new THREE.Color(b[k]);
let TRACK = TRACKS[settings.track] || TRACKS.ice, BIOMES = TRACK.zones;
const ZONE = 2600, TRANS = 300;
function zoneInfo(s) {
  const z = Math.max(0, Math.floor(s / ZONE)), loc = s - z * ZONE;
  const t = loc > ZONE - TRANS ? smooth((loc - (ZONE - TRANS)) / TRANS) : 0;
  return { a: z % 4, b: (z + 1) % 4, t, zone: z };
}
const closureAt = s => { const z = zoneInfo(s); return lerp(BIOMES[z.a].closure, BIOMES[z.b].closure, z.t); };
const biomeAt = s => { const z = zoneInfo(s); return z.t > 0.5 ? z.b : z.a; };

/* ============================== renderer + scene ============================== */
const canvas = $('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 0.95;
const PR_MAX = isTouch ? 1.6 : 2;
let pixelRatio = Math.min(devicePixelRatio || 1, PR_MAX);
renderer.setPixelRatio(pixelRatio);
const scene = new THREE.Scene();
scene.fog = null;   // no fog: see the whole canyon
const camera = new THREE.PerspectiveCamera(66, innerWidth / innerHeight, 0.3, 2400);
scene.add(camera);
const hemi = new THREE.HemisphereLight(0xe4f3ff, 0x5d80a6, 1.2); scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff2dc, 2.4); scene.add(sun); scene.add(sun.target);
const headLight = new THREE.PointLight(0xbfe6ff, 0, 140, 1); scene.add(headLight);
const boomLights = [0, 1].map(() => { const l = new THREE.PointLight(0xffa050, 0, 110, 1.2); scene.add(l); return { l, t: 1, dur: 1, I: 0, s: 0, x: 0, y: 0 }; });

// Sky dome: gradient, stars and aurora bands.
const skyMat = new THREE.ShaderMaterial({
  uniforms: { top: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, aurora: { value: 0 }, stars: { value: 0 }, time: { value: 0 } },
  vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }',
  fragmentShader: `uniform vec3 top; uniform vec3 hor; uniform float aurora; uniform float stars; uniform float time; varying vec3 vDir;
    float h(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,45.164))) * 43758.5453); }
    void main(){
      vec3 d = normalize(vDir); float y = d.y;
      vec3 col = mix(hor, top, smoothstep(-0.02, 0.55, y));
      if (stars > 0.0) { vec3 q = floor(d * 380.0); float s = h(q); float st = step(0.9968, s) * smoothstep(0.02, 0.25, y);
        col += vec3(st) * stars * (0.55 + 0.45 * sin(time * 3.0 + s * 90.0)); }
      if (aurora > 0.0) { float a = 0.0;
        for (int i = 0; i < 3; i++) { float fi = float(i);
          float band = sin(d.x * 3.0 + fi * 1.7 + time * 0.15 + sin(d.z * 4.0 + time * 0.3 + fi) * 0.8);
          float yy = y - (0.26 + 0.07 * fi + 0.05 * band);
          a += exp(-yy * yy * 110.0) * (0.55 + 0.45 * sin(d.x * 22.0 + d.z * 9.0 + time * 0.8 + fi)); }
        col += aurora * a * mix(vec3(0.05, 0.9, 0.5), vec3(0.55, 0.25, 1.0), smoothstep(0.22, 0.45, y)) * 0.7; }
      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
  side: THREE.BackSide, depthWrite: false, fog: false,
});
const sky = new THREE.Mesh(new THREE.SphereGeometry(1800, 32, 16), skyMat); sky.renderOrder = -1; sky.frustumCulled = false; scene.add(sky);

/* ============================== canyon chunks ============================== */
const CH = 90, STEP = 3, NR = CH / STEP + 1, K = 9, NP = 2 * K + 1;
const PROF_CANYON = [[0, 0, -6], [0.5, 0, -6], [0.88, 0, -5.6], [1, 0, -3.8], [1, 0.2, 1.5], [1, 0.8, 5], [1, 2.2, 10], [1, 5, 16], [1, 12, 26], [1, 28, 42]];
const PROF_CAVE = [[0, 0, -6], [0.5, 0, -6], [0.88, 0, -5.6], [1, 0, -3.8], [1, 0, 1.5], [0.97, 0, 4], [0.86, 0, 6.5], [0.66, 0, 8.4], [0.36, 0, 9.6], [0, 0, 10]];
const chunkMat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.42, metalness: 0.06, side: THREE.DoubleSide, emissive: 0x081626 });
const decoMat = new THREE.MeshStandardMaterial({ color: 0xc4f4ff, emissive: 0x3ccaff, emissiveIntensity: 0.5, roughness: 0.15, metalness: 0.1, flatShading: true });
const WATER_Y = 0.9;
const waterTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#2a84c4'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(10,50,110,${R(0.15, 0.35)})`; g.beginPath(); g.ellipse(R(0, 256), R(0, 256), R(6, 22), R(20, 60), 0, 0, 6.3); g.fill(); }
  for (let i = 0; i < 170; i++) { g.strokeStyle = `rgba(235,250,255,${R(0.35, 0.85)})`; g.lineWidth = R(1.2, 3); const x = R(0, 256), y = R(0, 256), l = R(10, 46);
    g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + R(-4, 4), y + l / 2, x + R(-3, 3), y + l); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const waterMat = new THREE.MeshStandardMaterial({ map: waterTex, roughness: 0.3, metalness: 0, transparent: true, opacity: 0.95, emissive: 0xffffff, emissiveMap: waterTex, emissiveIntensity: 0.3 });
function waterGeo(s0) {
  const NX = 7, pos = new Float32Array(NR * NX * 3), uv = new Float32Array(NR * NX * 2), idx = [];
  for (let r = 0; r < NR; r++) {
    const s = s0 + r * STEP, W = halfW(s) * 1.08, cx = PX(s), cy = PY(s) + FLOOR + WATER_Y;
    for (let i = 0; i < NX; i++) {
      const u = i / (NX - 1), o = r * NX + i;
      pos[o * 3] = cx + (u * 2 - 1) * W; pos[o * 3 + 1] = cy; pos[o * 3 + 2] = -(s - s0);
      uv[o * 2] = u * 2.5; uv[o * 2 + 1] = s / 22;
    }
  }
  for (let r = 0; r < NR - 1; r++) for (let i = 0; i < NX - 1; i++) { const a = r * NX + i, b = a + 1, c = a + NX, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
const decoBase = new THREE.ConeGeometry(0.55, 1, 5); if (decoBase.index) { const t = decoBase.toNonIndexed(); decoBase.copy(t); } decoBase.translate(0, 0.5, 0);
const sharedGeo = g => { g.userData.shared = true; return g; };
const scenery = {
  leaf: sharedGeo(new THREE.SphereGeometry(1, 7, 5)),
  palmTrunk: sharedGeo(new THREE.CylinderGeometry(0.22, 0.42, 1, 6)),
  treeTrunk: sharedGeo(new THREE.CylinderGeometry(0.18, 0.38, 1, 6)),
  pine: sharedGeo(new THREE.ConeGeometry(1, 1, 6)),
  spire: sharedGeo(new THREE.ConeGeometry(0.85, 1, 5)),
  snowHill: sharedGeo(new THREE.IcosahedronGeometry(1, 1)),
  mesa: sharedGeo(new THREE.CylinderGeometry(0.76, 1.08, 1, 7)),
  cactus: sharedGeo(new THREE.CylinderGeometry(0.32, 0.38, 1, 6)),
  waterfall: sharedGeo(new THREE.PlaneGeometry(1, 1)),
  vine: sharedGeo(new THREE.CylinderGeometry(0.09, 0.05, 1, 4)),
  cap: sharedGeo(new THREE.ConeGeometry(1, 0.55, 7)),
};
const sceneryMats = {
  trunk: new THREE.MeshStandardMaterial({ color: 0x765033, roughness: 0.95, flatShading: true }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3b963d, roughness: 0.82, flatShading: true }),
  leafLight: new THREE.MeshStandardMaterial({ color: 0x82c444, roughness: 0.8, flatShading: true }),
  pineDark: new THREE.MeshStandardMaterial({ color: 0x24563a, roughness: 0.88, flatShading: true }),
  snow: new THREE.MeshStandardMaterial({ color: 0xf1f8ff, roughness: 0.92, flatShading: true }),
  snowShade: new THREE.MeshStandardMaterial({ color: 0x9fc8e8, roughness: 0.96, flatShading: true }),
  iceSpire: new THREE.MeshStandardMaterial({ color: 0x9be2ff, emissive: 0x1668a8, emissiveIntensity: 0.35, roughness: 0.2, metalness: 0.12, flatShading: true }),
  icePeak: new THREE.MeshStandardMaterial({ color: 0x6f9ec4, roughness: 0.85, flatShading: true }),
  mesaRed: new THREE.MeshStandardMaterial({ color: 0xc25b32, roughness: 0.9, flatShading: true }),
  mesaSand: new THREE.MeshStandardMaterial({ color: 0xe3a86b, roughness: 0.88, flatShading: true }),
  cactus: new THREE.MeshStandardMaterial({ color: 0x3f8442, roughness: 0.85, flatShading: true }),
  rockDark: new THREE.MeshStandardMaterial({ color: 0x56626a, roughness: 0.92, flatShading: true }),
  rockMoss: new THREE.MeshStandardMaterial({ color: 0x5c7c4a, roughness: 0.88, flatShading: true }),
  waterfall: new THREE.MeshBasicMaterial({ color: 0xbef4ff, transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false }),
  foam: new THREE.MeshBasicMaterial({ color: 0xe8fbff, transparent: true, opacity: 0.72, depthWrite: false }),
  vine: new THREE.MeshStandardMaterial({ color: 0x2e6f28, roughness: 0.9, flatShading: true }),
  ruin: new THREE.MeshStandardMaterial({ color: 0x7c7e68, roughness: 0.92, flatShading: true }),
  bloomGlow: new THREE.MeshStandardMaterial({ color: 0xff9ae0, emissive: 0xd82088, emissiveIntensity: 0.55, roughness: 0.3, flatShading: true }),
};
const chunks = new Map();
const _c1 = new THREE.Color(), _c2 = new THREE.Color(), _c3 = new THREE.Color(), _cA = new THREE.Color(), _cB = new THREE.Color(), _cC = new THREE.Color();
const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _v2 = new THREE.Vector3(), _v3 = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);

function profilePoint(j, sigma, W, c, out) {
  const A = PROF_CANYON[j], B = PROF_CAVE[j];
  out[0] = sigma * (lerp(A[0], B[0], c) * W + lerp(A[1], B[1], c)); out[1] = lerp(A[2], B[2], c);
}
function buildChunk(k) {
  const s0 = k * CH, pos = new Float32Array(NR * NP * 3), col = new Float32Array(NR * NP * 3), deco = [];
  const tid = TRACK.id;
  for (let r = 0; r < NR; r++) {
    const s = s0 + r * STEP, W = halfW(s), c = closureAt(s), zi = zoneInfo(s), A = BIOMES[zi.a], B = BIOMES[zi.b];
    _cA.copy(A.wallA).lerp(B.wallA, zi.t); _cB.copy(A.wallB).lerp(B.wallB, zi.t); _cC.copy(A.wallC).lerp(B.wallC, zi.t);
    const cx = PX(s), cy = PY(s), ring = [];
    for (let i = 0; i < NP; i++) { const p = [0, 0]; profilePoint(Math.abs(i - K), i < K ? -1 : 1, W, c, p); ring.push(p); }
    for (let i = 0; i < NP; i++) {
      const j = Math.abs(i - K), a = ring[Math.max(0, i - 1)], b = ring[Math.min(NP - 1, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      const nx = ty, ny = -tx; // outward, into the rock
      const amp = j <= 2 ? 0.42 : j <= 6 ? 1.35 : 2.9;
      let d = (i === 0 || i === NP - 1) ? 0 : amp * (0.75 * vnoise2(s * 0.07, i * 0.9) + 0.38 * vnoise2(s * 0.21, i * 2.3 + 5));
      if (j >= 3 && i > 0 && i < NP - 1) {
        if (tid === 'desert') d += Math.sin(ring[i][1] * 0.78) * 0.72; // stepped sandstone strata
        else if (tid === 'ice') d += (Math.abs(vnoise2(s * 0.09, i * 1.15)) - 0.5) * 1.35; // sharp glacial facets
        else if (tid === 'river') d += Math.sin(s * 0.045 + i * 0.7) * 0.55; // carved river gorge ledges
        else if (tid === 'jungle') d += vnoise2(s * 0.13, i * 1.6) * 0.9; // mossy crags
      }
      const px = ring[i][0] + nx * d, py = ring[i][1] + ny * d, o = (r * NP + i) * 3;
      pos[o] = cx + px; pos[o + 1] = cy + py; pos[o + 2] = -(s - s0);
      const band = vnoise2(s * 0.015, py * 0.25);
      if (j <= 2) {
        _c1.copy(_cA).lerp(_cB, 0.14 + 0.18 * band);
        if (tid === 'ice') _c1.lerp(_cC, Math.max(0, -band) * 0.18);
      } else {
        const strata = tid === 'desert' ? 0.5 + 0.5 * Math.sin(py * 1.15 + band * 1.6) : 0.5 + 0.5 * Math.sin(py * 0.85 + band * 2.5);
        _c1.copy(_cB).lerp(_cC, strata * strata);
        if (tid === 'river' && py < FLOOR + WATER_Y + 2.2) _c1.lerp(_cC, 0.45); // wet dark riverbank rock
        if (py > 10.5) _c1.lerp(_cA, smooth(clamp((py - 10.5) / 13, 0, 1)) * (1 - c));
        if (j >= 7 && c > 0.5) _c1.lerp(_cB, 0.35);
      }
      const jit = 0.91 + 0.16 * hash2(i * 3.1, Math.floor(s));
      col[o] = _c1.r * jit; col[o + 1] = _c1.g * jit; col[o + 2] = _c1.b * jit;
      const decoChance = tid === 'jungle' ? lerp(0.06, 0.17, c) : tid === 'ice' ? lerp(0.045, 0.15, c) : lerp(0.025, 0.12, c);
      if (r % 3 === 1 && j >= 3 && j <= 8 && hash2(s * 0.37, i * 1.7) < decoChance) deco.push([px, py, -nx, -ny, s, j]);
    }
  }
  const idx = [];
  for (let r = 0; r < NR - 1; r++) for (let i = 0; i < NP - 1; i++) {
    const a = r * NP + i, b = a + 1, c = a + NP, d = c + 1; idx.push(a, c, b, b, c, d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setIndex(idx); geo.computeVertexNormals(); geo.computeBoundingSphere();
  const group = new THREE.Group(); group.position.z = -s0;
  group.add(new THREE.Mesh(geo, chunkMat));

  // Procedural track-specific terrain landmarks, rim foliage, waterfalls, spires & distant skylines.
  const sr = (n, salt) => hash2(n * 1.37 + salt, salt * 13.7);
  const rimY = dx => dx <= 2.2 ? lerp(5, 10, clamp((dx - 0.8) / 1.4, 0, 1))
    : dx <= 5 ? lerp(10, 16, (dx - 2.2) / 2.8)
    : dx <= 12 ? lerp(16, 26, (dx - 5) / 7)
    : dx <= 28 ? lerp(26, 42, (dx - 12) / 16) : 42 + (dx - 28) * 0.12;
  const addM = (g, mat, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(g, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz);
    if (rx || ry || rz) m.rotation.set(rx, ry, rz); group.add(m); return m;
  };
  for (let j = 0; j < 14; j++) {
    const id = k * 14 + j;
    const s = s0 + 4 + j * 6.3 + sr(id, 3) * 4;
    const c = closureAt(s), W = halfW(s), cx = PX(s), cy = PY(s), z = -(s - s0);
    const side = j % 2 === 0 ? -1 : 1;
    if (c > 0.58) {
      // Inside caves: rim stalactites & floor stalagmites tucked along the outer edges
      if (j % 2 === 0) {
        const x = cx + side * (W * R(0.88, 1.02)), h = 2.4 + sr(id, 41) * 3.0;
        addM(scenery.spire, tid === 'ice' ? sceneryMats.iceSpire : tid === 'desert' ? sceneryMats.mesaSand : sceneryMats.rockDark,
          x, cy + FLOOR + h * 0.45, z, 0.8 + sr(id, 42) * 0.7, h, 0.8 + sr(id, 43) * 0.7, 0, sr(id, 44) * 6, 0);
      }
      continue;
    }
    const tier = sr(id, 12);
    const dx = 3.2 + tier * 16;
    const x = cx + side * (W + dx);
    const baseY = cy + rimY(dx) - 1.2;
    const pick = sr(id, 19);

    if (tid === 'ice') {
      if (pick < 0.4) {
        // Towering glacial ice spire cluster on the slope/rim
        const h = 11 + sr(id, 25) * 14, r = 2.4 + sr(id, 26) * 2.4;
        addM(scenery.spire, sceneryMats.iceSpire, x, baseY + h * 0.45, z, r, h, r, 0, sr(id, 27) * 6, side * -0.14);
        addM(scenery.spire, sceneryMats.snowShade, x + side * r * 0.8, baseY + h * 0.28, z + 1.2, r * 0.65, h * 0.62, r * 0.65, 0, sr(id, 28) * 6, side * 0.16);
      } else if (pick < 0.76) {
        // Snowy alpine pine tree perched on the canyon slope
        const h = 8.5 + sr(id, 29) * 7;
        addM(scenery.treeTrunk, sceneryMats.trunk, x, baseY + 1.8, z, 1.0, 3.8, 1.0);
        addM(scenery.pine, sceneryMats.pineDark, x, baseY + h * 0.48 + 1.2, z, 3.0, h * 0.6, 3.0);
        addM(scenery.pine, sceneryMats.snow, x, baseY + h * 0.82 + 1.2, z, 2.2, h * 0.45, 2.2);
      } else {
        // Sculpted snowdrift ridge along the upper rim (never poking through lower wall)
        const h = 7 + sr(id, 31) * 9, sx = cx + side * (W + Math.max(dx, 9));
        const sy = cy + rimY(Math.max(dx, 9)) - 1.5;
        addM(scenery.snowHill, j % 2 ? sceneryMats.snow : sceneryMats.snowShade, sx, sy + h * 0.35, z, 6.5, h * 0.75, 11 + sr(id, 32) * 8);
        addM(scenery.snowHill, sceneryMats.snow, sx - side * 1.4, sy + h * 0.7, z - 1.5, 3.5, h * 0.45, 6.5);
      }
    } else if (tid === 'river') {
      if (pick < 0.18 && tier < 0.5) {
        // Foaming waterfall pouring down the canyon cliff into the river
        const wx = cx + side * (W + 0.7), wh = 17 + sr(id, 33) * 8, ww = 2.8 + sr(id, 34) * 2.2;
        addM(scenery.waterfall, sceneryMats.waterfall, wx, cy + FLOOR + WATER_Y + wh * 0.48, z, ww, wh, 1, 0, side * Math.PI * 0.5, 0);
        addM(scenery.snowHill, sceneryMats.foam, wx - side * 0.3, cy + FLOOR + WATER_Y + 0.4, z, ww * 0.55, 0.9, ww * 0.8);
      } else if (pick < 0.72) {
        // Alpine pine & riverside broadleaf forest lining the canyon ledges
        const h = 9.5 + sr(id, 35) * 8;
        addM(scenery.treeTrunk, sceneryMats.trunk, x, baseY + h * 0.28, z, 1.1, h * 0.56, 1.1, 0, 0, side * 0.05);
        if (j % 3 === 0) {
          addM(scenery.leaf, sceneryMats.leaf, x, baseY + h * 0.65, z, 3.4, 2.6, 3.4);
          addM(scenery.leaf, sceneryMats.leafLight, x - side * 1.3, baseY + h * 0.82, z + 0.8, 2.5, 2.0, 2.5);
        } else {
          addM(scenery.pine, sceneryMats.pineDark, x, baseY + h * 0.52, z, 3.2, h * 0.58, 3.2);
          addM(scenery.pine, sceneryMats.leaf, x, baseY + h * 0.85, z, 2.3, h * 0.44, 2.3);
        }
      } else {
        // Mossy riverbank rock outcrop tucked right at the water's edge
        const bx = cx + side * (W + 0.6), r = 1.6 + sr(id, 37) * 1.4;
        addM(scenery.snowHill, sceneryMats.rockDark, bx, cy + FLOOR + WATER_Y + r * 0.4, z, r * 1.1, r * 0.75, r * 1.4, 0, sr(id, 38) * 6, 0);
        addM(scenery.snowHill, sceneryMats.rockMoss, bx, cy + FLOOR + WATER_Y + r * 0.82, z, r * 0.85, r * 0.32, r * 1.1);
      }
    } else if (tid === 'desert') {
      if (pick < 0.34) {
        // Oasis palm tree on the sandstone ledges
        const h = 9 + sr(id, 18) * 7.5;
        addM(scenery.palmTrunk, sceneryMats.trunk, x, baseY + h * 0.48, z, 1.15, h, 1.15, 0, 0, side * -0.1);
        const crown = new THREE.Group(); crown.position.set(x + side * 0.7, baseY + h - 0.3, z); group.add(crown);
        for (let f = 0; f < 7; f++) {
          const a = f * Math.PI * 2 / 7, frond = new THREE.Mesh(scenery.leaf, f % 2 ? sceneryMats.leaf : sceneryMats.leafLight);
          frond.position.set(Math.cos(a) * 2.8, -0.35 - (f % 3) * 0.18, Math.sin(a) * 2.8);
          frond.scale.set(3.0, 0.25, 0.72); frond.rotation.y = -a; frond.rotation.z = -0.26; crown.add(frond);
        }
      } else if (pick < 0.68) {
        // Saguaro cactus with arms
        const h = 7 + sr(id, 22) * 5.5;
        addM(scenery.cactus, sceneryMats.cactus, x, baseY + h * 0.48, z, 1.35, h, 1.35);
        addM(scenery.cactus, sceneryMats.cactus, x + 1.3, baseY + h * 0.58, z, 0.9, h * 0.38, 0.9, 0, 0, -0.45);
        addM(scenery.cactus, sceneryMats.cactus, x - 1.2, baseY + h * 0.48, z + 0.2, 0.82, h * 0.34, 0.82, 0, 0, 0.48);
      } else {
        // Sandstone hoodoo / stepped red-rock pillar
        const h = 10 + sr(id, 24) * 12, r = 2.6 + sr(id, 25) * 2.8;
        addM(scenery.mesa, sceneryMats.mesaRed, x, baseY + h * 0.45, z, r, h, r, 0, sr(id, 26) * 6, 0);
        addM(scenery.mesa, sceneryMats.mesaSand, x, baseY + h * 0.96, z, r * 1.18, h * 0.24, r * 1.18);
      }
    } else if (tid === 'jungle') {
      const ruinsZone = biomeAt(s) === 2;
      if ((ruinsZone && pick < 0.38) || pick < 0.16) {
        // Ancient mossy temple ruins / stepped stone pillars
        const h = 10 + sr(id, 45) * 11, r = 2.6 + sr(id, 46) * 2.4;
        addM(scenery.mesa, sceneryMats.ruin, x, baseY + h * 0.42, z, r * 1.2, h * 0.8, r * 1.2, 0, 0.4, 0);
        addM(scenery.mesa, sceneryMats.rockMoss, x, baseY + h * 0.88, z, r * 0.85, h * 0.28, r * 0.85, 0, 0.4, 0);
      } else if (pick < 0.78) {
        // Multi-tiered rainforest tree + hanging vine draping toward the gorge
        const h = 10 + sr(id, 21) * 10;
        addM(scenery.treeTrunk, sceneryMats.trunk, x, baseY + h * 0.46, z, 1.25, h, 1.25, 0, 0, side * 0.06);
        for (let l = 0; l < 4; l++) {
          addM(scenery.leaf, l % 2 ? sceneryMats.leaf : sceneryMats.leafLight,
            x + (l - 1.5) * 1.7, baseY + h + (l % 2) * 1.4, z + (l % 2) * 1.8, 3.6, 2.4, 3.4);
        }
        if (sr(id, 47) < 0.55) addM(scenery.vine, sceneryMats.vine, x - side * 2.6, baseY + h * 0.4, z, 1.4, h * 0.85, 1.4);
      } else {
        // Giant glowing jungle mushroom / bloom on the lower shaded bank
        const bx = cx + side * (W + 0.5), h = 2.2 + sr(id, 49) * 2.0;
        addM(scenery.treeTrunk, sceneryMats.ruin, bx, cy + FLOOR + h * 0.5, z, 0.65, h, 0.65);
        addM(scenery.cap, sceneryMats.bloomGlow, bx, cy + FLOOR + h + 0.4, z, 1.9 + sr(id, 50) * 1.0, 1.5, 1.9 + sr(id, 50) * 1.0);
      }
    }
  }
  // Distant skyline formations rising boldly above the canyon rim
  for (let m = 0; m < 4; m++) {
    const id = k * 4 + m, s = s0 + 12 + m * 22 + sr(id, 61) * 10;
    if (closureAt(s) > 0.45) continue;
    const side = m % 2 === 0 ? -1 : 1, W = halfW(s), cx = PX(s), cy = PY(s), z = -(s - s0);
    const dx = 28 + sr(id, 62) * 24, px = cx + side * (W + dx), by = cy + rimY(dx) - 4;
    const h = 34 + sr(id, 63) * 32, r = 15 + sr(id, 64) * 15;
    if (tid === 'ice') {
      addM(scenery.spire, sceneryMats.icePeak, px, by + h * 0.48, z, r, h, r, 0, sr(id, 65) * 6, 0);
      addM(scenery.spire, sceneryMats.snow, px, by + h * 0.8, z, r * 0.56, h * 0.45, r * 0.56, 0, sr(id, 65) * 6, 0);
    } else if (tid === 'desert') {
      addM(scenery.mesa, sceneryMats.mesaRed, px, by + h * 0.42, z, r * 1.1, h * 0.8, r * 1.1, 0, sr(id, 66) * 6, 0);
      addM(scenery.mesa, sceneryMats.mesaSand, px, by + h * 0.86, z, r * 0.78, h * 0.25, r * 0.78, 0, sr(id, 66) * 6, 0);
    } else if (tid === 'river') {
      addM(scenery.snowHill, sceneryMats.rockMoss, px, by + h * 0.36, z, r * 1.35, h * 0.75, r * 1.4, 0, sr(id, 67) * 6, 0);
      addM(scenery.pine, sceneryMats.pineDark, px - side * 5, by + h * 0.72, z, 6.5, 18, 6.5);
    } else {
      addM(scenery.snowHill, sceneryMats.pineDark, px, by + h * 0.4, z, r * 1.2, h * 0.82, r * 1.25, 0, sr(id, 68) * 6, 0);
      addM(scenery.leaf, sceneryMats.leaf, px - side * 5, by + h * 0.76, z, r * 0.65, r * 0.42, r * 0.65);
    }
  }
  // glowing crystal / mineral clusters growing out of the walls (decoration only)
  if (deco.length) {
    const src = decoBase.attributes.position.array, n = src.length / 3, out = new Float32Array(deco.length * 3 * n * 3);
    let o = 0;
    for (const [px, py, ix, iy, s, j] of deco) {
      const base = new THREE.Vector3(PX(s) + px, PY(s) + py, -(s - s0)), dir = new THREE.Vector3(ix, iy, 0).normalize();
      for (let m = 0; m < 3; m++) {
        const len = R(1.2, 3.6) * (m === 0 ? 1.3 : 0.8), w = R(0.7, 1.2);
        const d2 = dir.clone().add(new THREE.Vector3(R(-0.5, 0.5), R(-0.5, 0.5), R(-0.5, 0.5))).normalize();
        _q.setFromUnitVectors(_up, d2); _m4.compose(base.clone().addScaledVector(new THREE.Vector3(R(-1, 1), R(-1, 1), R(-1, 1)), 0.6), _q, new THREE.Vector3(w, len, w));
        for (let v = 0; v < n; v++) { _v.set(src[v * 3], src[v * 3 + 1], src[v * 3 + 2]).applyMatrix4(_m4); out[o++] = _v.x; out[o++] = _v.y; out[o++] = _v.z; }
      }
    }
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(out, 3)); dg.computeVertexNormals();
    group.add(new THREE.Mesh(dg, decoMat));
  }
  if (TRACK.water) group.add(new THREE.Mesh(waterGeo(s0), waterMat));
  scene.add(group);
  return group;
}
function disposeChunk(g) { scene.remove(g); g.traverse(o => { if (o.geometry && !o.geometry.userData?.shared) o.geometry.dispose(); }); }
function updateChunks(s) {
  const k0 = Math.floor((s - 60) / CH), k1 = Math.floor((s + 1150) / CH);
  for (const [k, g] of chunks) if (k < k0 || k > k1 + 1) { disposeChunk(g); chunks.delete(k); }
  let built = 0;
  for (let k = k0; k <= k1; k++) if (!chunks.has(k)) { chunks.set(k, buildChunk(k)); if (++built >= 3 && chunks.size > 6) break; }
}
function clearChunks() { for (const [, g] of chunks) disposeChunk(g); chunks.clear(); }

/* ============================== obstacle art ============================== */
function jitterGeo(g, a) {
  g = g.index ? g.toNonIndexed() : g; const p = g.attributes.position, seen = new Map();
  for (let i = 0; i < p.count; i++) {
    const key = p.getX(i).toFixed(3) + ',' + p.getY(i).toFixed(3) + ',' + p.getZ(i).toFixed(3);
    if (!seen.has(key)) seen.set(key, [R(-a, a), R(-a, a), R(-a, a)]);
    const d = seen.get(key); p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2]);
  }
  g.computeVertexNormals(); return g;
}
const GEO = {
  gatePanel: new THREE.PlaneGeometry(1, 1),
  shard: (() => { const g = new THREE.ConeGeometry(0.8, 1, 5); g.translate(0, 0.5, 0); return g; })(),
  boulder: jitterGeo(new THREE.IcosahedronGeometry(1, 1), 0.17),
  mine: new THREE.IcosahedronGeometry(1, 0),
  spike: (() => { const g = new THREE.ConeGeometry(0.2, 1.0, 5); g.translate(0, 1.2, 0); return g; })(),
  eye: new THREE.SphereGeometry(0.42, 12, 8),
  pillar: jitterGeo(new THREE.CylinderGeometry(1, 1.18, 1, 7, 8), 0.06),
  block: jitterGeo(new THREE.BoxGeometry(1, 1, 1, 2, 2, 1), 0.05),
  box: new THREE.BoxGeometry(1, 1, 1),
  hull: (() => { const g = new THREE.CylinderGeometry(1, 1, 1, 9, 3); g.rotateX(Math.PI / 2); return jitterGeo(g, 0.03); })(),
  ring: new THREE.TorusGeometry(1, 0.18, 6, 14),
  icicle: (() => { const g = new THREE.ConeGeometry(0.5, 1, 6); g.rotateX(Math.PI); g.translate(0, -0.5, 0); return g; })(),
};
const MAT = {
  gatePost: new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.4, 2.6) }),
  crystal: new THREE.MeshStandardMaterial({ color: 0xaeeeff, emissive: 0x2ab8ff, emissiveIntensity: 0.6, roughness: 0.12, metalness: 0.1, flatShading: true }),
  boulder: new THREE.MeshStandardMaterial({ color: 0xe9f5ff, emissive: 0x1d6aa0, emissiveIntensity: 0.45, roughness: 0.45, flatShading: true }),
  mine: new THREE.MeshStandardMaterial({ color: 0x2a2f3a, metalness: 0.75, roughness: 0.35, flatShading: true }),
  eye: new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 0.35, 0.15) }),
  pillar: new THREE.MeshStandardMaterial({ color: 0x3d6896, emissive: 0x06111f, roughness: 0.3, metalness: 0.15, flatShading: true }),
  block: new THREE.MeshStandardMaterial({ color: 0xc8f2ff, emissive: 0x2aa0e0, emissiveIntensity: 0.5, roughness: 0.2, flatShading: true }),
  wreck: new THREE.MeshStandardMaterial({ color: 0x3b424c, metalness: 0.6, roughness: 0.55, flatShading: true }),
  rust: new THREE.MeshStandardMaterial({ color: 0x8a3320, metalness: 0.3, roughness: 0.7, flatShading: true }),
  snow: new THREE.MeshStandardMaterial({ color: 0xf4f8fc, roughness: 0.85, flatShading: true }),
  rock: new THREE.MeshStandardMaterial({ color: 0x7d8fa6, emissive: 0x0a1a2c, roughness: 0.75, metalness: 0.05, flatShading: true }),
};

/* ============================== the red starship ============================== */
function makeShip() {
  const root = new THREE.Group(), model = new THREE.Group(), body = new THREE.Group();
  root.add(model); model.add(body); body.scale.setScalar(0.62);
  const red = new THREE.MeshPhysicalMaterial({ color: 0xd80c08, metalness: 0.3, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12, emissive: 0x4a0000 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x1b1f27, metalness: 0.8, roughness: 0.35 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf2f4f8, metalness: 0.2, roughness: 0.35 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x0b1a2e, metalness: 0.9, roughness: 0.05, emissive: 0x0a3a5a, emissiveIntensity: 0.8, clearcoat: 1 });
  const add = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); body.add(o); return o; };
  const prof = [[0.001, -2.8], [0.5, -2.8], [0.62, -2.7], [0.82, -2.0], [0.9, -0.8], [0.82, 0.6], [0.62, 2.2], [0.32, 3.6], [0.001, 4.3]].map(([r, h]) => new THREE.Vector2(r, h));
  const fus = new THREE.LatheGeometry(prof, 14); fus.rotateX(-Math.PI / 2); fus.scale(1, 0.72, 1);
  add(fus, red);
  const can = new THREE.SphereGeometry(1, 18, 10); can.scale(0.48, 0.4, 1.35); add(can, glass, 0, 0.42, -1.1);
  const wing = side => {
    const pts = [[0.6, -1.4], [3.7, 1.0], [3.9, 2.1], [0.6, 2.3]].map(([x, z]) => new THREE.Vector2(x * side, z));
    if (side < 0) pts.reverse();
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts), { depth: 0.14, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 1 });
    g.rotateX(Math.PI / 2); g.translate(0, 0.05, 0); return g;
  };
  add(wing(1), red); add(wing(-1), red);
  for (const sd of [-1, 1]) {
    const st = add(new THREE.BoxGeometry(0.22, 0.06, 2.2), white, sd * 2.75, 0.1, 1.15); st.rotation.y = -sd * 0.1;
    const can2 = new THREE.CylinderGeometry(0.13, 0.17, 2.7, 8); can2.rotateX(Math.PI / 2); add(can2, dark, sd * 3.8, 0, 0.5);
    add(new THREE.SphereGeometry(0.16, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 0.6, 0.3) }), sd * 3.8, 0, -0.88);
    const fin = add(new THREE.BoxGeometry(0.12, 1.3, 1.5), red, sd * 0.55, 0.78, 2.05); fin.rotation.z = -sd * 0.38;
    const tip = add(new THREE.BoxGeometry(0.13, 0.3, 1.0), white, sd * 0.78, 1.32, 2.2); tip.rotation.z = -sd * 0.38;
    const nac = new THREE.CylinderGeometry(0.42, 0.5, 2.4, 12); nac.rotateX(Math.PI / 2); add(nac, dark, sd * 1.0, -0.12, 1.75);
  }
  const nozzleMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 0.55, 0.2) });
  const flameMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.35, 0.1), transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
  const flames = [];
  for (const sd of [-1, 1]) {
    const nz = new THREE.CylinderGeometry(0.36, 0.36, 0.1, 12); nz.rotateX(Math.PI / 2); add(nz, nozzleMat, sd * 1.0, -0.12, 2.96);
    const fg = new THREE.ConeGeometry(0.34, 1, 12, 1, true); fg.rotateX(Math.PI / 2); fg.translate(0, 0, 0.5);
    const f = add(fg, flameMat, sd * 1.0, -0.12, 3.0); flames.push(f);
  }
  const { missiles } = MODELS.addShipParts(THREE, body, { red, dark, white, glass });   // tail plate + 6 missiles on pylons
  for (const m of missiles) m.traverse(o => { if (o.name === 'flame') o.visible = false; });   // motors are off on the rails
  scene.add(root);
  return { root, model, flames, nozzleMat, flameMat, red, missiles };
}
const ship = makeShip();

/* ============================== particles (in canyon space) ============================== */
const sprTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t;
})();
function makePS(blending, cap, boost) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(cap * 3), pcol = new Float32Array(cap * 4), psize = new Float32Array(cap);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('pcol', new THREE.BufferAttribute(pcol, 4).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('psize', new THREE.BufferAttribute(psize, 1).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.ShaderMaterial({
    uniforms: { map: { value: sprTex }, scale: { value: 500 }, boost: { value: boost } },
    vertexShader: 'attribute float psize; attribute vec4 pcol; uniform float scale; varying vec4 vC; void main(){ vC=pcol; vec4 mv=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=min(900.0, psize*scale/max(0.5,-mv.z)); }',
    fragmentShader: 'uniform sampler2D map; uniform float boost; varying vec4 vC; void main(){ float a=texture2D(map,gl_PointCoord).a*vC.a; if(a<0.01) discard; gl_FragColor=vec4(pow(vC.rgb, vec3(2.2))*boost,a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}',
    transparent: true, depthWrite: false, blending,
  });
  const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; scene.add(pts);
  const F = n => new Float32Array(n);
  return { pts, geo, mat, pos, pcol, psize, cap, idx: 0, cx: F(cap), cy: F(cap), cs: F(cap), vx: F(cap), vy: F(cap), vs: F(cap),
    life: F(cap), max: F(cap), s0: F(cap), s1: F(cap), grav: F(cap), c0: F(cap * 3), c1: F(cap * 3), a0: F(cap), drag: F(cap) };
}
const FX = makePS(THREE.AdditiveBlending, 2600, 1.6), SMK = makePS(THREE.NormalBlending, 900, 1);
SMK.pts.renderOrder = 1; FX.pts.renderOrder = 2;
function emit(ps, s, x, y, vs, vx, vy, life, s0, s1, grav, c0, c1, a0 = 1, drag = 0.6) {
  const i = ps.idx; ps.idx = (ps.idx + 1) % ps.cap;
  ps.cs[i] = s; ps.cx[i] = x; ps.cy[i] = y; ps.vs[i] = vs; ps.vx[i] = vx; ps.vy[i] = vy;
  ps.life[i] = ps.max[i] = life; ps.s0[i] = s0; ps.s1[i] = s1; ps.grav[i] = grav; ps.a0[i] = a0; ps.drag[i] = drag;
  ps.c0[i * 3] = c0[0]; ps.c0[i * 3 + 1] = c0[1]; ps.c0[i * 3 + 2] = c0[2];
  ps.c1[i * 3] = c1[0]; ps.c1[i * 3 + 1] = c1[1]; ps.c1[i * 3 + 2] = c1[2];
}
function updatePS(ps, dt) {
  const { pos, life, max, pcol, psize, cx, cy, cs, vx, vy, vs } = ps;
  for (let i = 0; i < ps.cap; i++) {
    if (life[i] <= 0) { if (psize[i] !== 0) { psize[i] = 0; pcol[i * 4 + 3] = 0; } continue; }
    life[i] -= dt; const t = 1 - Math.max(0, life[i]) / max[i], dr = Math.max(0, 1 - ps.drag[i] * dt);
    vx[i] *= dr; vy[i] = vy[i] * dr - ps.grav[i] * dt; vs[i] *= dr;
    cx[i] += vx[i] * dt; cy[i] += vy[i] * dt; cs[i] += vs[i] * dt;
    if (cy[i] < FLOOR && ps.grav[i] > 0) { cy[i] = FLOOR; vy[i] *= -0.3; }
    const s = cs[i];
    pos[i * 3] = PX(s) + cx[i]; pos[i * 3 + 1] = PY(s) + cy[i]; pos[i * 3 + 2] = -s;
    psize[i] = life[i] > 0 ? ps.s0[i] + (ps.s1[i] - ps.s0[i]) * t : 0;
    pcol[i * 4] = ps.c0[i * 3] + (ps.c1[i * 3] - ps.c0[i * 3]) * t;
    pcol[i * 4 + 1] = ps.c0[i * 3 + 1] + (ps.c1[i * 3 + 1] - ps.c0[i * 3 + 1]) * t;
    pcol[i * 4 + 2] = ps.c0[i * 3 + 2] + (ps.c1[i * 3 + 2] - ps.c0[i * 3 + 2]) * t;
    pcol[i * 4 + 3] = life[i] > 0 ? ps.a0[i] * (1 - t * t) : 0;
  }
  ps.geo.attributes.position.needsUpdate = true; ps.geo.attributes.pcol.needsUpdate = true; ps.geo.attributes.psize.needsUpdate = true;
}
const clearPS = ps => ps.life.fill(0);
const COL = {
  white: [1, 1, 1], flashB: [0.8, 0.95, 1], fire0: [1, 0.78, 0.32], fire1: [0.95, 0.22, 0.02], fire2: [1, 0.5, 0.12], ember: [0.5, 0.06, 0.01],
  ice0: [0.9, 1, 1], ice1: [0.25, 0.65, 1], spark0: [1, 0.96, 0.7], spark1: [1, 0.35, 0.05],
  smoke0: [0.1, 0.1, 0.12], smoke1: [0.3, 0.3, 0.33], snow0: [0.86, 0.94, 1], snow1: [0.96, 0.98, 1],
  laser0: [1, 0.55, 0.4], laser1: [1, 0.08, 0.03], eng0: [1, 0.6, 0.25], eng1: [0.9, 0.15, 0.03], engB0: [0.6, 0.9, 1], engB1: [0.15, 0.4, 1],
};

// Shards and chunks that tumble, bounce on the floor and fade.
const DEB = (() => {
  const cap = 420, geo = new THREE.OctahedronGeometry(1, 0);
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.25, metalness: 0.25, flatShading: true, emissive: 0x0a2236 });
  const im = new THREE.InstancedMesh(geo, mat, cap); im.frustumCulled = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const F = n => new Float32Array(n);
  const d = { im, cap, idx: 0, x: F(cap), y: F(cap), s: F(cap), vx: F(cap), vy: F(cap), vs: F(cap), ax: F(cap * 3), ang: F(cap), av: F(cap),
    sx: F(cap), sy: F(cap), sz: F(cap), life: F(cap), max: F(cap) };
  const c = new THREE.Color(1, 1, 1); for (let i = 0; i < cap; i++) { im.setColorAt(i, c); _m4.makeScale(0, 0, 0); im.setMatrixAt(i, _m4); }
  scene.add(im); return d;
})();
function debris(s, x, y, vs, vx, vy, size, color, life = R(1.4, 2.4)) {
  const D = DEB, i = D.idx; D.idx = (D.idx + 1) % D.cap;
  D.s[i] = s; D.x[i] = x; D.y[i] = y; D.vs[i] = vs; D.vx[i] = vx; D.vy[i] = vy;
  _v.set(R(-1, 1), R(-1, 1), R(-1, 1)).normalize(); D.ax[i * 3] = _v.x; D.ax[i * 3 + 1] = _v.y; D.ax[i * 3 + 2] = _v.z;
  D.ang[i] = R(0, 6); D.av[i] = R(-14, 14);
  D.sx[i] = size * R(0.35, 0.7); D.sy[i] = size * R(0.8, 1.6); D.sz[i] = size * R(0.35, 0.7);
  D.life[i] = D.max[i] = life; D.im.setColorAt(i, color); D.im.instanceColor.needsUpdate = true;
}
const _sc = new THREE.Vector3(), _ax = new THREE.Vector3();
function updateDebris(dt) {
  const D = DEB; let any = false;
  for (let i = 0; i < D.cap; i++) {
    if (D.life[i] <= 0) { if (D.max[i] > 0) { D.max[i] = 0; _m4.makeScale(0, 0, 0); D.im.setMatrixAt(i, _m4); any = true; } continue; }
    D.life[i] -= dt; any = true;
    const dr = Math.max(0, 1 - 0.5 * dt);
    D.vx[i] *= dr; D.vs[i] *= Math.max(0, 1 - 0.9 * dt); D.vy[i] = D.vy[i] * dr - 26 * dt;
    D.x[i] += D.vx[i] * dt; D.y[i] += D.vy[i] * dt; D.s[i] += D.vs[i] * dt; D.ang[i] += D.av[i] * dt;
    if (D.y[i] < FLOOR + 0.2) { D.y[i] = FLOOR + 0.2; D.vy[i] = Math.abs(D.vy[i]) * 0.35; D.vx[i] *= 0.6; D.vs[i] *= 0.7; D.av[i] *= 0.6; }
    const W = halfW(D.s[i]); if (Math.abs(D.x[i]) > W + 2) { D.x[i] = Math.sign(D.x[i]) * (W + 2); D.vx[i] *= -0.4; }
    const f = Math.min(1, D.life[i] / 0.5);
    wpos(D.s[i], D.x[i], D.y[i], _v);
    _ax.set(D.ax[i * 3], D.ax[i * 3 + 1], D.ax[i * 3 + 2]); _q.setFromAxisAngle(_ax, D.ang[i]);
    _sc.set(D.sx[i] * f, D.sy[i] * f, D.sz[i] * f);
    _m4.compose(_v, _q, _sc); D.im.setMatrixAt(i, _m4);
  }
  if (any) D.im.instanceMatrix.needsUpdate = true;
}
const clearDebris = () => { DEB.life.fill(0); };

// Shockwave rings
const RINGS = Array.from({ length: 7 }, () => {
  const m = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  m.visible = false; scene.add(m); return { m, t: 1, dur: 0.5, size: 10, s: 0, x: 0, y: 0, vs: 0 };
});
let ringIdx = 0;
function ring(s, x, y, size, color, dur = 0.5, vs = 0) {
  const r = RINGS[ringIdx]; ringIdx = (ringIdx + 1) % RINGS.length;
  Object.assign(r, { t: 0, dur, size, s, x, y, vs }); r.m.material.color.setRGB(color[0] * 1.3, color[1] * 1.3, color[2] * 1.3); r.m.visible = true;
}
function updateRings(dt) {
  for (const r of RINGS) {
    if (!r.m.visible) continue;
    r.t += dt; r.s += r.vs * dt; r.vs *= Math.max(0, 1 - 2 * dt);
    const k = r.t / r.dur; if (k >= 1) { r.m.visible = false; continue; }
    wpos(r.s, r.x, r.y, r.m.position); r.m.quaternion.copy(camera.quaternion);
    const e = 1 - Math.pow(1 - k, 3); r.m.scale.setScalar(0.5 + r.size * e); r.m.material.opacity = 0.8 * (1 - k) * (1 - k);
  }
}
function boomLight(s, x, y, color, I, dur) {
  const b = boomLights[0].t / boomLights[0].dur > boomLights[1].t / boomLights[1].dur ? boomLights[0] : boomLights[1];
  Object.assign(b, { s, x, y, t: 0, dur, I }); b.l.color.setRGB(color[0], color[1], color[2]);
}
function updateBoomLights(dt) {
  for (const b of boomLights) {
    b.t += dt; const k = clamp(b.t / b.dur, 0, 1);
    b.l.intensity = b.I * (1 - k) * (1 - k);
    wpos(b.s, b.x, b.y, b.l.position);
  }
}

// Speed streaks (ice dust / snow flying past)
const STREAKS = (() => {
  const n = 150, geo = new THREE.BufferGeometry(), pos = new Float32Array(n * 6);
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  const mat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false });
  const lines = new THREE.LineSegments(geo, mat); lines.frustumCulled = false; scene.add(lines);
  const F = k => new Float32Array(k);
  return { n, geo, pos, mat, lines, x: F(n), y: F(n), s: F(n) };
})();
function updateStreaks(dt) {
  const S = STREAKS, sp = game.speed, len = clamp(sp * 0.045, 0.5, 16), sh = game.s;
  for (let i = 0; i < S.n; i++) {
    if (S.s[i] < sh - 6 || S.s[i] > sh + 260) {
      S.s[i] = sh + R(20, 250); const a = R(0, Math.PI * 2), r = R(2.5, 13);
      S.x[i] = game.x + Math.cos(a) * r; S.y[i] = clamp(game.y + Math.sin(a) * r * 0.7, FLOOR + 0.3, 30);
    }
    S.y[i] -= dt * 2.5;
    const s = S.s[i], o = i * 6;
    S.pos[o] = PX(s) + S.x[i]; S.pos[o + 1] = PY(s) + S.y[i]; S.pos[o + 2] = -s;
    const s2 = s + len; S.pos[o + 3] = PX(s2) + S.x[i]; S.pos[o + 4] = PY(s2) + S.y[i]; S.pos[o + 5] = -s2;
  }
  S.geo.attributes.position.needsUpdate = true;
}

/* ============================== lasers ============================== */
// Each pulse: white-hot core, thick red glow and a bright head; materials per pulse so they can fade in near the ship.
const boltCore = new THREE.BoxGeometry(0.2, 0.2, 9), boltGlow = new THREE.BoxGeometry(0.85, 0.85, 11), boltHead = new THREE.SphereGeometry(0.6, 12, 8);
boltHead.translate(0, 0, 4.6);
const bolts = [];
function makeBolt() {
  const g = new THREE.Group(), add = THREE.AdditiveBlending;
  const core = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.8, 1.6), transparent: true, opacity: 1 });
  const glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 0.25, 0.35), transparent: true, opacity: 0.7, blending: add, depthWrite: false });
  const head = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.6, 1.2), transparent: true, opacity: 1, blending: add, depthWrite: false });
  g.add(new THREE.Mesh(boltCore, core)); g.add(new THREE.Mesh(boltGlow, glow)); g.add(new THREE.Mesh(boltHead, head));
  g.visible = false; scene.add(g); return { g, live: false, core, glow, head };
}
for (let i = 0; i < 48; i++) bolts.push(makeBolt());

/* ============================== audio ============================== */
const AU = { ctx: null };
function makeNoiseBuf(ctx, kind) {
  const sr = ctx.sampleRate, len = sr * 3, fade = 2048;
  const raw = new Float32Array(len + fade);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, br = 0, peak = 0.001;
  for (let i = 0; i < raw.length; i++) {
    const w = Math.random() * 2 - 1;
    let v = w;
    if (kind === 'pink') {
      b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.96900 * b2 + w * 0.1538520; b3 = 0.86650 * b3 + w * 0.3104856;
      b4 = 0.55000 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.0168980;
      v = b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362; b6 = w * 0.115926;
    } else if (kind === 'brown') {
      br = (br + 0.025 * w) / 1.025; v = br;
    }
    raw[i] = v;
    if (i >= fade) { const a = Math.abs(v); if (a > peak) peak = a; }
  }
  const buf = ctx.createBuffer(1, len, sr), d = buf.getChannelData(0), inv = 0.9 / peak;
  for (let i = 0; i < len; i++) {
    let s = raw[i + fade];
    if (i < fade) { const k = i / fade; s = raw[i] * (1 - k) + s * k; }   // seamless loop crossfade
    d[i] = s * inv;
  }
  return buf;
}
function audioInit() {
  if (AU.ctx) { if (AU.ctx.state === 'suspended') AU.ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  const ctx = AU.ctx = new AC();
  const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.knee.value = 12; comp.ratio.value = 4; comp.attack.value = 0.004; comp.release.value = 0.22; comp.connect(ctx.destination);
  AU.sfx = ctx.createGain(); AU.sfx.gain.value = settings.sound ? 0.88 : 0; AU.sfx.connect(comp);
  // one-shot effects go through a warm canyon reverb (low-passed impulse with short pre-delay, no files)
  AU.fx = ctx.createGain(); AU.fx.connect(AU.sfx);
  const irLen = Math.floor(ctx.sampleRate * 1.8), pre = Math.floor(ctx.sampleRate * 0.012);
  const ir = ctx.createBuffer(2, irLen, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch); let lp = 0;
    for (let i = 0; i < irLen; i++) {
      if (i < pre) { d[i] = 0; continue; }
      const p = (i - pre) / (irLen - pre);
      lp += 0.28 * ((Math.random() * 2 - 1) - lp);
      d[i] = lp * Math.pow(1 - p, 3.2) * (i - pre < 80 ? (i - pre) / 80 : 1);
    }
  }
  const rev = ctx.createConvolver(); rev.buffer = ir;
  const revF = ctx.createBiquadFilter(); revF.type = 'lowpass'; revF.frequency.value = 3200;
  AU.rev = ctx.createGain(); AU.rev.gain.value = 0.22;
  AU.fx.connect(AU.rev); AU.rev.connect(rev); rev.connect(revF); revF.connect(AU.sfx);
  AU.noise = makeNoiseBuf(ctx, 'white');
  AU.pink = makeNoiseBuf(ctx, 'pink');
  AU.brown = makeNoiseBuf(ctx, 'brown');
  const loopBuf = buf => { const n = ctx.createBufferSource(); n.buffer = buf; n.loop = true; n.start(0, Math.random() * 2); return n; };

  // Realistic, restrained starship jet engine on its own sub-bus:
  // 1) Deep exhaust thrust (brown noise -> lowpass)
  AU.eng = ctx.createGain(); AU.eng.gain.value = 1; AU.eng.connect(AU.sfx);
  AU.eSubF = ctx.createBiquadFilter(); AU.eSubF.type = 'lowpass'; AU.eSubF.frequency.value = 130; AU.eSubF.Q.value = 0.7;
  AU.eSubG = ctx.createGain(); AU.eSubG.gain.value = 0;
  loopBuf(AU.brown).connect(AU.eSubF); AU.eSubF.connect(AU.eSubG); AU.eSubG.connect(AU.eng);

  // 2) Smooth turbofan spool (triangle fundamental + sine 2nd harmonic + faint sine blade whine)
  AU.t1 = ctx.createOscillator(); AU.t1.type = 'triangle'; AU.t1.frequency.value = 72;
  AU.t2 = ctx.createOscillator(); AU.t2.type = 'sine'; AU.t2.frequency.value = 144;
  AU.t3 = ctx.createOscillator(); AU.t3.type = 'sine'; AU.t3.frequency.value = 362;
  const t2G = ctx.createGain(); t2G.gain.value = 0.45;
  const t3G = ctx.createGain(); t3G.gain.value = 0.12;
  AU.tF = ctx.createBiquadFilter(); AU.tF.type = 'lowpass'; AU.tF.frequency.value = 320; AU.tF.Q.value = 0.9;
  AU.tG = ctx.createGain(); AU.tG.gain.value = 0;
  AU.t1.connect(AU.tF); AU.t2.connect(t2G); t2G.connect(AU.tF); AU.t3.connect(t3G); t3G.connect(AU.tF);
  AU.tF.connect(AU.tG); AU.tG.connect(AU.eng); AU.t1.start(); AU.t2.start(); AU.t3.start();

  // 3) Jet exhaust rush & afterburner flutter (pink noise -> bandpass -> subtle LFO mod on boost)
  AU.jF = ctx.createBiquadFilter(); AU.jF.type = 'bandpass'; AU.jF.frequency.value = 460; AU.jF.Q.value = 0.85;
  AU.jG = ctx.createGain(); AU.jG.gain.value = 0;
  AU.jMod = ctx.createGain(); AU.jMod.gain.value = 1;
  AU.abLfo = ctx.createOscillator(); AU.abLfo.type = 'sine'; AU.abLfo.frequency.value = 21;
  AU.abD = ctx.createGain(); AU.abD.gain.value = 0;
  AU.abLfo.connect(AU.abD); AU.abD.connect(AU.jMod.gain); AU.abLfo.start();
  loopBuf(AU.pink).connect(AU.jF); AU.jF.connect(AU.jG); AU.jG.connect(AU.jMod); AU.jMod.connect(AU.eng);

  // 4) Aerodynamic skim / banking air-whoosh (pink noise -> smooth bandpass)
  AU.wF = ctx.createBiquadFilter(); AU.wF.type = 'bandpass'; AU.wF.frequency.value = 900; AU.wF.Q.value = 1.4;
  AU.wG = ctx.createGain(); AU.wG.gain.value = 0;
  loopBuf(AU.pink).connect(AU.wF); AU.wF.connect(AU.wG); AU.wG.connect(AU.eng);

  // 5) Wall scrape friction (pink noise -> controlled resonant bandpass)
  AU.sF = ctx.createBiquadFilter(); AU.sF.type = 'bandpass'; AU.sF.frequency.value = 1600; AU.sF.Q.value = 2.2;
  AU.sG = ctx.createGain(); AU.sG.gain.value = 0;
  loopBuf(AU.pink).connect(AU.sF); AU.sF.connect(AU.sG); AU.sG.connect(AU.eng);
}
function setLevels() {
  if (AU.ctx) {
    const t = AU.ctx.currentTime;
    AU.sfx.gain.setTargetAtTime(settings.sound ? 0.88 : 0, t, 0.05);
  }
  MUSIC.apply();
}
function tone(type, f0, f1, dur, vol, when = 0, pan = 0, dest = AU.fx, lpf = 0, atk = 0.005) {
  const c = AU.ctx; if (!c) return; const t = c.currentTime + when, o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(Math.max(1, f0), t); o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + Math.min(atk, dur * 0.4)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  let node = o;
  if (lpf > 0) { const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.setValueAtTime(lpf, t); fl.Q.value = 0.8; node.connect(fl); node = fl; }
  node.connect(g);
  let out = g; if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); g.connect(p); out = p; }
  out.connect(dest); o.start(t); o.stop(t + dur + 0.05);
}
function noiseBurst(dur, vol, type, f0, f1, when = 0, q = 0.8, dest = AU.fx, buf = AU.noise, pan = 0, atk = 0.004) {
  const c = AU.ctx; if (!c || !buf) return; const t = c.currentTime + when, src = c.createBufferSource(); src.buffer = buf; src.loop = true;
  const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(Math.max(20, f0), t); f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur); f.Q.value = q;
  const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + Math.min(atk, dur * 0.4)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(g);
  let out = g; if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); g.connect(p); out = p; }
  out.connect(dest); src.start(t, Math.random() * 2.2); src.stop(t + dur + 0.05);
}
const crackle = (dur, n, vol, when = 0) => {
  for (let i = 0; i < n; i++) noiseBurst(R(0.012, 0.035), vol * R(0.35, 1), 'bandpass', R(2400, 5200), R(1200, 2200), when + R(0, dur), 1.4, AU.fx, AU.noise, R(-0.65, 0.65));
};
const bell = (f, dur, vol, when = 0, pan = 0) => {
  for (const [m, a] of [[1, 1], [2.32, 0.42], [4.18, 0.2]]) tone('sine', f * m, f * m * 0.996, dur / m ** 0.35, vol * a, when, pan);
};
const SFX = {
  laser(pan, over = false) {   // punchy plasma pulse: filtered sweep, sub body, crisp bolt transient
    const p = R(0.95, 1.05);
    tone('sawtooth', 1480 * p, 185, 0.085, 0.052, 0, pan, AU.fx, 2900, 0.003);
    tone('sine', 350 * p, 72, 0.068, 0.085, 0, pan, AU.fx, 0, 0.003);
    noiseBurst(0.02, 0.045, 'bandpass', 4200, 1500, 0, 1.4, AU.fx, AU.pink, pan, 0.002);
    if (over) tone('triangle', 2250 * p, 640, 0.09, 0.035, 0, pan, AU.fx, 4500, 0.003);
  },
  shatter(v) {   // ice / crystal / rock smash: tight thump, mid crunch, glassy shards, stereo tail
    tone('sine', 138, 38, 0.22, 0.36 * v, 0, 0, AU.fx, 0, 0.004);
    noiseBurst(0.16, 0.3 * v, 'bandpass', 1450, 280, 0, 1.1, AU.fx, AU.pink);
    noiseBurst(0.24, 0.2 * v, 'highpass', 4200, 1600, 0, 0.7, AU.fx, AU.noise);
    for (let i = 0; i < 6; i++) bell(R(1500, 3800), R(0.18, 0.45), 0.025 * v, R(0.01, 0.12), R(-0.7, 0.7));
    crackle(0.28, 6, 0.08 * v, 0.02);
  },
  boom(size, v) {   // cinematic canyon blast: crack, sub shockwave, blooming roar, rolling tail
    noiseBurst(0.055, 0.34 * v, 'bandpass', 2200, 380, 0, 0.9, AU.fx, AU.noise, 0, 0.002);
    tone('sine', 105, 26, 0.75 * size, 0.62 * v, 0, 0, AU.fx, 0, 0.004);
    tone('triangle', 64, 24, 0.85 * size, 0.28 * v, 0, 0, AU.fx, 180, 0.006);
    noiseBurst(0.95 * size, 0.54 * v, 'lowpass', 2400, 95, 0, 0.9, AU.fx, AU.pink, 0, 0.006);
    noiseBurst(1.25 * size, 0.42 * v, 'lowpass', 340, 55, 0.12, 0.7, AU.fx, AU.brown, 0, 0.04);
    crackle(0.75 * size, 10, 0.11 * v, 0.04);
  },
  tink() {   // laser ricochet / deflect off dark rock
    const p = R(0.9, 1.12), pan = R(-0.35, 0.35);
    noiseBurst(0.032, 0.06, 'bandpass', 3800, 1600, 0, 1.8, AU.fx, AU.noise, pan, 0.002);
    tone('sine', 1900 * p, 2750 * p, 0.075, 0.038, 0, pan, AU.fx, 0, 0.003);
    tone('triangle', 2900 * p, 1650 * p, 0.11, 0.028, 0.005, pan, AU.fx, 4000, 0.003);
  },
  rumble() {   // geological rockslide breaking loose
    noiseBurst(1.15, 0.42, 'lowpass', 360, 65, 0, 0.8, AU.fx, AU.brown, 0, 0.04);
    tone('sine', 58, 26, 0.95, 0.26, 0, 0, AU.fx, 0, 0.03);
    for (let i = 0; i < 4; i++) noiseBurst(R(0.08, 0.18), R(0.08, 0.15), 'bandpass', R(900, 1600), R(400, 750), 0.08 + i * R(0.12, 0.2), 1.2, AU.fx, AU.pink, R(-0.5, 0.5));
  },
  hit() {   // heavy metallic hull impact
    tone('sine', 130, 34, 0.26, 0.42, 0, 0, AU.fx, 0, 0.003);
    tone('triangle', 198, 172, 0.34, 0.14, 0, -0.25, AU.fx, 1400, 0.003);
    tone('triangle', 317, 282, 0.28, 0.1, 0, 0.25, AU.fx, 1400, 0.003);
    tone('triangle', 495, 430, 0.22, 0.06, 0.005, 0, AU.fx, 1600, 0.003);
    noiseBurst(0.26, 0.36, 'lowpass', 2200, 200, 0, 0.9, AU.fx, AU.pink, 0, 0.003);
    crackle(0.22, 6, 0.09, 0.02);
  },
  boost() {   // jet afterburner ignition: whump, turbine spool-up, thrust sweep
    tone('sine', 95, 42, 0.28, 0.34, 0, 0, AU.fx, 0, 0.006);
    noiseBurst(0.32, 0.32, 'lowpass', 480, 110, 0, 0.8, AU.fx, AU.brown, 0, 0.01);
    tone('triangle', 120, 440, 0.72, 0.075, 0.02, 0, AU.fx, 1300, 0.04);
    tone('sine', 240, 880, 0.65, 0.038, 0.02, 0, AU.fx, 0, 0.05);
    noiseBurst(0.85, 0.26, 'bandpass', 260, 2200, 0.02, 1.1, AU.fx, AU.pink, 0, 0.03);
  },
  alarm() {   // sleek cockpit avionics low-hull warning
    tone('triangle', 784, 784, 0.09, 0.06, 0, 0, AU.fx, 2200, 0.008);
    tone('sine', 1568, 1568, 0.085, 0.022, 0, 0, AU.fx, 0, 0.008);
    tone('triangle', 587, 587, 0.11, 0.06, 0.13, 0, AU.fx, 2200, 0.008);
    tone('sine', 1175, 1175, 0.1, 0.022, 0.13, 0, AU.fx, 0, 0.008);
  },
  ready() {   // crisp avionics confirmation chime
    tone('sine', 784, 784, 0.09, 0.055, 0); tone('triangle', 1568, 1568, 0.07, 0.02, 0);
    tone('sine', 1175, 1175, 0.16, 0.06, 0.075); tone('triangle', 2349, 2349, 0.12, 0.022, 0.075);
  },
  ui() {   // tactile cockpit button click
    tone('sine', 660, 920, 0.042, 0.042, 0, 0, AU.fx, 0, 0.003);
    noiseBurst(0.014, 0.028, 'bandpass', 3200, 2000, 0, 2, AU.fx, AU.noise, 0, 0.002);
  },
  zone() {   // wide atmospheric chime when entering a new zone
    noiseBurst(0.35, 0.07, 'bandpass', 600, 1800, 0, 1.6, AU.fx, AU.pink, 0, 0.06);
    [[392, -0.45, 0], [587, 0, 0.06], [784, 0.45, 0.12]].forEach(([f, pan, w]) => {
      tone('sine', f, f, 0.48, 0.055, w, pan, AU.fx, 0, 0.015);
      tone('triangle', f * 2, f * 2, 0.32, 0.018, w, pan, AU.fx, 3000, 0.015);
    });
  },
  finish() {   // checkered-gate victory fanfare
    tone('sine', 131, 262, 0.4, 0.12, 0, 0, AU.fx, 0, 0.02);
    [523, 659, 784, 1047].forEach((f, i) => {
      const w = i * 0.085, pan = (i - 1.5) * 0.25;
      tone('triangle', f, f, 0.55 - i * 0.04, 0.075, w, pan, AU.fx, 3200, 0.008);
      tone('sine', f * 2, f * 2, 0.42, 0.028, w, pan, AU.fx, 0, 0.01);
    });
    bell(2093, 0.75, 0.035, 0.28, 0);
  },
  dry() {   // mechanical empty-trigger click
    tone('sine', 160, 75, 0.04, 0.055, 0, 0, AU.fx, 0, 0.002);
    noiseBurst(0.024, 0.055, 'bandpass', 1800, 900, 0, 2.5, AU.fx, AU.pink, 0, 0.002);
  },
  missile(pan) {   // rail release clunk, rocket ignition pop, roaring flight whoosh
    noiseBurst(0.05, 0.24, 'lowpass', 1500, 260, 0, 1.1, AU.fx, AU.pink, pan, 0.002);
    tone('sine', 160, 65, 0.065, 0.16, 0, pan, AU.fx, 0, 0.002);
    tone('sine', 95, 38, 0.22, 0.28, 0.1, pan, AU.fx, 0, 0.004);
    noiseBurst(0.11, 0.32, 'lowpass', 1100, 220, 0.1, 0.9, AU.fx, AU.brown, pan, 0.004);
    noiseBurst(0.85, 0.28, 'bandpass', 380, 2600, 0.1, 1.1, AU.fx, AU.pink, pan, 0.02);
    tone('triangle', 140, 460, 0.65, 0.045, 0.1, pan, AU.fx, 1600, 0.02);
  },
  glass() {   // unchosen power-up barrier shattering
    noiseBurst(0.3, 0.16, 'highpass', 4600, 1800, 0, 0.8, AU.fx, AU.noise);
    for (let i = 0; i < 7; i++) bell(R(1900, 4400), R(0.18, 0.42), 0.02, R(0, 0.22), R(-0.85, 0.85));
  },
  gate(kind) {   // flying through a power-up wall
    noiseBurst(0.42, 0.24, 'bandpass', 2400, 420, 0, 1.3, AU.fx, AU.pink, 0, 0.01);
    tone('sine', 180, 70, 0.25, 0.18, 0, 0, AU.fx, 0, 0.006);
    if (kind === 'energy') {
      tone('triangle', 260, 1600, 0.34, 0.06, 0, 0, AU.fx, 3000, 0.01);
      [659, 988, 1319, 1976].forEach((f, i) => {
        tone('sine', f, f, 0.22, 0.045, 0.04 + i * 0.045, (i - 1.5) * 0.3);
        tone('triangle', f, f, 0.14, 0.02, 0.04 + i * 0.045, (i - 1.5) * 0.3, AU.fx, 3400);
      });
      bell(2637, 0.55, 0.038, 0.22);
    } else if (kind === 'missile') {
      [0, 0.065, 0.13, 0.195, 0.26, 0.325].forEach((w, i) => {   // six missiles locking onto the rails
        const pan = i % 2 ? 0.55 : -0.55;
        noiseBurst(0.028, 0.22, 'bandpass', 2200, 1100, w, 2.6, AU.fx, AU.pink, pan, 0.002);
        tone('sine', 190, 95, 0.038, 0.08, w, pan, AU.fx, 0, 0.002);
      });
      [196, 294, 392].forEach((f, i) => tone('triangle', f, f, 0.45, 0.048, 0.38, (i - 1) * 0.3, AU.fx, 1400, 0.01));
    } else {
      tone('sine', 262, 262, 0.72, 0.095, 0, 0, AU.fx, 0, 0.02);
      [523, 659, 784, 988, 1047].forEach((f, i) => tone('sine', f, f, 0.65 - i * 0.06, 0.06, i * 0.055, (i - 2) * 0.28, AU.fx, 0, 0.012));
      bell(2093, 0.7, 0.032, 0.26);
    }
  },
  lock() { tone('sine', 1660, 1980, 0.045, 0.035, 0, 0, AU.fx, 0, 0.003); },
};
function setEngine(dt) {
  if (!AU.ctx) return;
  const t = AU.ctx.currentTime, st = game.state;
  const active = st === 'play' || st === 'menu' || st === 'won';
  const f = clamp(game.speed / 300, 0, 1.5);
  const b = clamp(game.boostMul - 1, 0, 0.6);
  const bank = clamp(Math.hypot(game.vx, game.vy) / 32, 0, 1);
  const modeScale = st === 'play' ? 1 : st === 'won' ? 0.45 : st === 'menu' ? 0.24 : 0;

  // Dynamic canyon/cave reverb depth
  const cav = closureAt(game.s);
  AU.rev.gain.setTargetAtTime(0.20 + 0.24 * cav, t, 0.25);

  // 1) Deep exhaust thrust (warm sub-rumble, opens smoothly with speed & afterburner)
  AU.eSubF.frequency.setTargetAtTime(95 + 125 * f + 240 * b, t, 0.12);
  AU.eSubG.gain.setTargetAtTime(active ? (0.045 + 0.035 * f + 0.11 * b) * modeScale : 0, t, 0.14);

  // 2) Smooth turbofan spool (reacts to speed, banking load, and boost)
  const baseHz = 66 + 48 * f + 34 * b + 7 * bank;
  AU.t1.frequency.setTargetAtTime(baseHz, t, 0.1);
  AU.t2.frequency.setTargetAtTime(baseHz * 2.0, t, 0.1);
  AU.t3.frequency.setTargetAtTime(baseHz * 5.02, t, 0.12);
  AU.tF.frequency.setTargetAtTime(st === 'menu' ? 200 : 220 + 420 * f + 560 * b, t, 0.12);
  AU.tG.gain.setTargetAtTime(active ? (0.016 + 0.012 * f + 0.018 * b) * modeScale : 0, t, 0.14);

  // 3) Jet exhaust airflow & afterburner flutter
  AU.jF.frequency.setTargetAtTime(320 + 620 * f + 720 * b, t, 0.12);
  AU.jG.gain.setTargetAtTime(active ? (0.014 + 0.02 * f + 0.14 * b) * modeScale : 0, t, 0.12);
  AU.abD.gain.setTargetAtTime(st === 'play' ? clamp(b * 0.45, 0, 0.26) : 0, t, 0.12);

  // 4) Wall-skim & banking air-whoosh
  AU.wF.frequency.setTargetAtTime(620 + 920 * game.skimK + 360 * f, t, 0.08);
  AU.wG.gain.setTargetAtTime(st === 'play' ? game.skimK * 0.095 + bank * 0.02 * f : 0, t, 0.06);

  // 5) Wall scrape friction
  AU.sF.frequency.setTargetAtTime(1350 + 550 * f, t, 0.05);
  AU.sG.gain.setTargetAtTime(st === 'play' && game.scrape > 0 ? 0.055 : 0, t, 0.04);
  void dt;
}
// Music: "Brass and Synthesizers" on the intro page, "Crown of Circuitry" on the track.
const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
const MUSIC = {
  files: { intro: 'music-intro.mp3', track: 'music-track.mp3' },
  vols: { intro: 0.55, track: 0.45 },
  els: {}, blobs: {}, loading: {}, primed: {}, want: null, held: false, volScale: 1,
  init() {
    if (this.els.intro) return;
    for (const k of ['intro', 'track']) {
      const a = new Audio(); a.loop = true; a.preload = 'auto';
      this.els[k] = a;
    }
    this.load('intro').then(() => this.load('track'));
    this.apply();
  },
  get intro() { return this.els.intro || null; },
  get track() { return this.els.track || null; },
  load(k) {
    if (this.blobs[k]) return Promise.resolve(this.blobs[k]);
    if (this.loading[k]) return this.loading[k];
    this.loading[k] = fetch(this.files[k])
      .then(r => { if (!r.ok) throw new Error(r.status); return r.blob(); })
      .then(blob => {
        const url = URL.createObjectURL(blob);
        this.blobs[k] = url;
        const a = this.els[k];
        if (a) { a.src = url; a.loop = true; }
        if (this.want === k && !this.held && settings.music) this.apply();
        return url;
      })
      .catch(() => { delete this.loading[k]; return null; });
    return this.loading[k];
  },
  apply() {
    if (!this.els.intro) return;
    for (const k of ['intro', 'track']) {
      const a = this.els[k];
      a.volume = this.vols[k] * (k === this.want ? this.volScale : 1);
      a.muted = !settings.music;
    }
    if (!settings.music || this.held || !this.want) {
      this.els.intro.pause(); this.els.track.pause();
    } else {
      const other = this.els[this.want === 'intro' ? 'track' : 'intro'];
      other.pause();
      const cur = this.els[this.want];
      if (this.blobs[this.want]) {
        if (cur.src !== this.blobs[this.want]) { cur.src = this.blobs[this.want]; cur.loop = true; }
        if (cur.paused) cur.play().catch(() => {});
      } else {
        this.load(this.want);
      }
    }
  },
  play(which, fromStart = false, volScale = 1) {
    this.init();
    this.want = which;
    this.held = false;
    this.volScale = volScale;
    const other = this.els[which === 'intro' ? 'track' : 'intro'];
    other.pause();
    const a = this.els[which];
    a.volume = this.vols[which] * volScale;
    a.muted = !settings.music;
    if (this.blobs[which]) {
      if (a.src !== this.blobs[which]) { a.src = this.blobs[which]; a.loop = true; }
      if (fromStart) { try { a.currentTime = 0; } catch {} }
      if (settings.music) a.play().catch(() => {});
    } else {
      if (settings.music && !this.primed[which]) {
        this.primed[which] = true;
        a.src = SILENT_WAV; a.loop = false;
        a.play().catch(() => { this.primed[which] = false; });
      }
      this.load(which);
    }
  },
  duck(scale) {
    this.volScale = scale;
    if (this.want && this.els[this.want]) this.els[this.want].volume = this.vols[this.want] * scale;
  },
  hold() {
    this.held = true;
    if (this.els.intro) { this.els.intro.pause(); this.els.track.pause(); }
  },
  resume() {
    this.held = false;
    this.apply();
  },
};

/* ============================== game state ============================== */
const game = {
  state: 'menu', t: 0, s: 0, startS: 0, speed: 110, x: 0, y: 0, vx: 0, vy: 0, hull: 100, boost: 0, boosting: false, boostMul: 1,
  pts: 0, kills: 0, combo: 0, lastKill: -9, mult: 1, bestCombo: 0, topKmh: 0, lastHit: -9, fireCd: 0, energy: 100, energyLock: false, freeShots: 0, lastShot: -9, missiles: 6, mslCd: 0, nextPickup: 0, invuln: 0, lastHealthS: 0, cannon: 1, freeze: 0, slow: 1,
  trauma: 0, nextSpawn: 0, biome: 0, zone: 0, deadT: 0, skimK: 0, scrape: 0, wasTouching: false, timers: [], lock: null, deathS: 0, snapAt: -1, snap: null,
  maxZone: 0, warn: [], tipT: 0, lowAlarm: 0, prevS: 0,
};
const obs = [];
const cam = { x: 0, y: 0, fov: 66, shakeX: 0, shakeY: 0 };

// Ice wall blocks share one instanced mesh.
const BLK = (() => {
  const cap = 160, im = new THREE.InstancedMesh(GEO.block, MAT.block, cap); im.frustumCulled = false;
  _m4.makeScale(0, 0, 0); for (let i = 0; i < cap; i++) im.setMatrixAt(i, _m4);
  scene.add(im); return { im, cap, free: Array.from({ length: cap }, (_, i) => cap - 1 - i) };
})();

function addObs(o) {
  o.pend = 0; o.dead = false; o.hitShip = false; o.punch = 0;
  o.hx = o.hx ?? o.r; o.hy = o.hy ?? o.r; o.hz = o.hz ?? o.r;
  if (o.mesh) { wpos(o.s, o.x, o.y, o.mesh.position); scene.add(o.mesh); }
  obs.push(o); return o;
}
function removeObsMesh(o) {
  if (o.mesh) { scene.remove(o.mesh); o.mesh = null; }
  if (o.slot != null) { _m4.makeScale(0, 0, 0); BLK.im.setMatrixAt(o.slot, _m4); BLK.im.instanceMatrix.needsUpdate = true; BLK.free.push(o.slot); o.slot = null; }
}
function clearObs() { for (const o of obs) removeObsMesh(o); obs.length = 0; }

function crystalMesh(dirX, dirY, size) {
  const g = new THREE.Group(), n = RI(3, 5);
  if (TRACK.pods) {   // round glowing pods instead of spikes
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(GEO.boulder, MAT.crystal), r = size * R(0.7, 1.15) * (i === 0 ? 1.3 : 1);
      m.scale.set(r, r * R(0.8, 1.2), r); m.position.set(dirX * 1.2 + R(-1, 1), dirY * 1.2 + R(-0.8, 0.8), R(-0.9, 0.9)); g.add(m);
    }
    return g;
  }
  for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(GEO.shard, MAT.crystal), len = size * R(1.6, 3.2) * (i === 0 ? 1.35 : 1);
    m.scale.set(size * R(0.55, 0.9), len, size * R(0.55, 0.9));
    _v.set(dirX + R(-0.55, 0.55), dirY + R(-0.55, 0.55), R(-0.5, 0.5)).normalize(); m.quaternion.setFromUnitVectors(_up, _v);
    g.add(m);
  }
  return g;
}
function mineMesh() {
  const g = new THREE.Group(); g.add(new THREE.Mesh(GEO.mine, MAT.mine));
  const dirs = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1], [0.7, 0.7, 0], [-0.7, -0.7, 0], [0.7, -0.7, 0], [-0.7, 0.7, 0]];
  for (const d of dirs) { const sp = new THREE.Mesh(GEO.spike, MAT.mine); sp.quaternion.setFromUnitVectors(_up, _v.set(...d).normalize()); g.add(sp); }
  const eye = new THREE.Mesh(GEO.eye, MAT.eye); eye.position.z = 0.75; g.add(eye);
  const eye2 = eye.clone(); eye2.position.z = -0.75; g.add(eye2);
  g.scale.setScalar(1.05); return g;
}

/* ---------- spawning ---------- */
const PATTERNS = [
  { crystals: 2.6, boulders: 1.8, pillars: 2, arch: 2.1, beams: 1.5, ledges: 1.7, mines: 1, wall: 0.7, rocks: 1.8 },
  { crystals: 2.6, icicles: 2.2, pillars: 1.5, arch: 1.5, ledges: 1.6, mines: 1.2, wall: 1.0, boulders: 0.6, rocks: 1.4 },
  { crystals: 2, boulders: 1.8, pillars: 1.9, arch: 2.1, beams: 1.6, ledges: 1.7, mines: 2.1, wall: 0.7, rocks: 1.4 },
  { wreck: 2.3, boulders: 1.5, mines: 1.6, crystals: 1.5, pillars: 1.1, arch: 1.8, beams: 1.3, ledges: 1.5, wall: 0.7, rocks: 1.8 },
];
function pickPattern(s) {
  const c = closureAt(s), bi = biomeAt(s), early = s - game.startS;
  const w = Object.assign({}, PATTERNS[bi]);
  if (c > 0.05 && c < 0.95) { for (const k of ['pillars', 'arch', 'beams', 'ledges', 'wall', 'wreck', 'icicles']) delete w[k]; }
  if (c > 0.5) delete w.beams;
  if (early < 600) { delete w.mines; delete w.rocks; delete w.arch; delete w.ledges; }
  if (early < 950) { delete w.pillars; delete w.beams; delete w.wreck; }
  if (early < 1800) delete w.wall;
  let tot = 0; for (const k in w) tot += w[k];
  let r = Math.random() * tot; for (const k in w) { r -= w[k]; if (r <= 0) return k; }
  return 'crystals';
}
function floorCrystal(s, W) { const x = R(-W + 3, W - 3); return addObs({ type: 'crystal', s, x, y: FLOOR + 1.8, r: 2.0, hp: 1, destr: true, mesh: crystalMesh(0, 1, 0.9), anchorY: FLOOR }); }
function wallCrystal(s, W, c) {
  const sd = Math.random() < 0.5 ? -1 : 1, y = R(-3.5, c > 0.5 ? 3 : 6), hx = halfX(y, W, c);
  const o = addObs({ type: 'crystal', s, x: sd * (hx - 2.0), y, r: 2.0, hp: 1, destr: true, mesh: crystalMesh(-sd, 0.2, 0.85) });
  o.meshOff = [sd * 1.8, 0]; wpos(s, o.x + sd * 1.8, y, o.mesh.position); return o;
}
function ceilCrystal(s, W) {
  const x = R(-W * 0.45, W * 0.45), top = roofAt(x, W) - 0.3;
  const o = addObs({ type: 'icicle', s, x, y: top - 2.0, r: 1.9, hp: 1, destr: true, mesh: crystalMesh(0, -1, 0.85) });
  o.meshOff = [0, 2.0]; wpos(s, x, top, o.mesh.position); return o;
}
function floatBoulder(s, W, c) {
  const top = ceilY(c) - 2, r = R(1.8, 2.6), m = new THREE.Mesh(GEO.boulder, MAT.boulder); m.scale.setScalar(r);
  m.rotation.set(R(0, 6), R(0, 6), 0);
  return addObs({ type: 'boulder', s, x: R(-W + 3.5, W - 3.5), y: R(-3.5, Math.min(top, 7)), r: r + 0.2, hp: r > 2.3 ? 3 : 2, destr: true, mesh: m,
    spin: [R(-1, 1), R(-1, 1)], drift: [R(-1.5, 1.5), R(-0.6, 0.6)] });
}
function fallingRock(s, W, c) {
  const r = R(1.8, 2.8), m = new THREE.Mesh(GEO.boulder, MAT.rock); m.scale.setScalar(r); m.rotation.set(R(0, 6), R(0, 6), 0);
  const sd = Math.random() < 0.5 ? -1 : 1, cave = c > 0.5;
  const y0 = cave ? 8.2 - r * 0.4 : R(17, 24), x0 = cave ? R(-W * 0.4, W * 0.4) : sd * (halfX(y0, W, c) - r * 0.4);
  const xEnd = R(-W + 4, W - 4), tF = Math.sqrt(2 * (y0 - (FLOOR + r)) / 34);
  return addObs({ type: 'rock', s, x: x0, y: y0, r: r + 0.2, hp: 2, destr: true, mesh: m, falling: false, vy: 0, vxF: (xEnd - x0) / tF,
    tFall: Math.sqrt(2 * Math.max(1, y0 - 0.5) / 34) * 1.05, land: FLOOR + r * 0.8, spin: [0, 0] });
}
function mine(s, x, y) { return addObs({ type: 'mine', s, x, y, r: 1.7, hp: 1, destr: true, mesh: mineMesh(), spin: [R(-1.5, 1.5), R(-1.5, 1.5)], bob: R(0, 6) }); }
function makeBeam(s, W, x, y, span, hy, full = true, warnText = null) {
  const g = new THREE.Group(), len = full ? 2 * W + 26 : span + 6;
  const b = new THREE.Mesh(GEO.pillar, MAT.pillar); b.rotation.z = Math.PI / 2; b.scale.set(hy * 1.05, len, 3.2); g.add(b);
  const cap = new THREE.Mesh(GEO.box, MAT.snow); cap.scale.set(len, 0.7, 4); cap.position.y = hy * 0.95; g.add(cap);
  const halfSpan = full ? W : span * 0.46;
  if (TRACK.id === 'ice') {
    const n = full ? 9 : 5;
    for (let i = 0; i < n; i++) { const ic = new THREE.Mesh(GEO.icicle, MAT.crystal); ic.scale.set(R(0.6, 1), R(1.2, 2.8), R(0.6, 1)); ic.position.set(R(-halfSpan, halfSpan), -hy * 0.9, R(-1.4, 1.4)); g.add(ic); }
  } else if (TRACK.id === 'jungle') {
    const n = full ? 6 : 3;
    for (let i = 0; i < n; i++) {
      const vn = new THREE.Mesh(scenery.vine, sceneryMats.vine); vn.scale.set(1.4, R(2.0, 4.2), 1.4);
      vn.position.set(R(-halfSpan, halfSpan), -hy - 1.2, R(-1.1, 1.1)); g.add(vn);
    }
  }
  addObs({ type: 'arch', s, x, y, r: 3, hx: full ? 99 : span / 2, hy: hy + 0.35, hz: 2.4, hp: 1, destr: false, mesh: g });
  if (warnText) game.warn.push({ s, text: warnText });
}

function spawnPattern(s) {
  const W = halfW(s), c = closureAt(s), top = ceilY(c), d = diff(s), kind = pickPattern(s);
  let len = 0;
  if (kind === 'crystals') {
    const n = s - game.startS < 1500 ? RI(1, 3) : RI(2, 5);
    for (let i = 0; i < n; i++) {
      const ss = s + R(-12, 12), r = Math.random();
      if (c > 0.6 && r < 0.3) ceilCrystal(ss, W); else if (r < 0.62) floorCrystal(ss, W); else wallCrystal(ss, W, c);
    }
    if (Math.random() < 0.35) floatBoulder(s + 25, W, c);
  } else if (kind === 'boulders') {
    const n = RI(2, 4 + Math.round(d * 2)); for (let i = 0; i < n; i++) floatBoulder(s + i * R(10, 22), W, c); len = n * 16;
  } else if (kind === 'mines') {
    if (Math.random() < 0.5) mine(s, R(-W + 4, W - 4), R(-3, Math.min(top - 2, 6)));
    else { const x = R(-W + 6, W - 6), y = R(-2, Math.min(top - 3, 5)); for (let i = 0; i < 3; i++) mine(s + i * 7, x + R(-5, 5), y + R(-2.5, 2.5)); len = 20; }
    if (Math.random() < 0.5) floorCrystal(s + 10, W);
  } else if (kind === 'icicles') {
    const n = RI(3, 6); for (let i = 0; i < n; i++) ceilCrystal(s + i * R(6, 12), W);
    len = n * 9; if (Math.random() < 0.5) floorCrystal(s + 8, W);
  } else if (kind === 'pillars') {
    const n = W > 15 && Math.random() < 0.5 + d * 0.3 ? 2 : 1, xs = [];
    if (n === 1) xs.push(R(-W + 5, W - 5)); else { xs.push(R(-W + 3, -2)); xs.push(R(2, W - 3)); }
    for (const x of xs) {
      const r = R(2.4, 3.6), m = new THREE.Mesh(GEO.pillar, MAT.pillar); m.scale.set(r, 80, r); m.rotation.y = R(0, 6);
      const o = addObs({ type: 'pillar', s: s + R(-4, 4), x, y: 32, r, hx: r * 0.92, hy: 99, hz: r * 0.92, hp: 1, destr: false, mesh: m });
      void o;
    }
    for (let i = 0; i < 2; i++) floorCrystal(s + R(15, 30), W);
    len = 20;
  } else if (kind === 'arch') {
    const low = Math.random() < 0.5;
    const yc = c > 0.5 ? (low ? R(-2.4, -1.2) : R(3.2, 4.4)) : (low ? R(-1.8, 1.5) : R(4.5, Math.min(top - 4.5, 8)));
    const hy = c > 0.5 ? 1.5 : 2.2;
    makeBeam(s, W, 0, yc, 2 * W, hy, true, TRACK.archName + (yc < 2.2 ? ' · GO OVER' : ' · GO UNDER'));
    len = 30;
  } else if (kind === 'beams') {
    const firstLow = Math.random() < 0.5, gap = R(30, 40), hy = 1.85;
    const y1 = firstLow ? R(-2.2, 0.4) : R(4.8, Math.min(top - 4.0, 8.0));
    const y2 = firstLow ? R(4.8, Math.min(top - 4.0, 8.0)) : R(-2.2, 0.4);
    makeBeam(s, W, 0, y1, 2 * W, hy, true, TRACK.archName + (firstLow ? ' · OVER THEN UNDER' : ' · UNDER THEN OVER'));
    makeBeam(s + gap, halfW(s + gap), 0, y2, 2 * halfW(s + gap), hy, true);
    len = gap + 32;
  } else if (kind === 'ledges') {
    const n = RI(2, 3), step = R(22, 30), hy = c > 0.5 ? 1.45 : 1.7;
    let sd = Math.random() < 0.5 ? -1 : 1;
    for (let i = 0; i < n; i++) {
      const ss = s + i * step, Wi = halfW(ss), span = Wi * R(1.05, 1.32);
      const x = sd * (Wi + 2 - span / 2);
      const y = c > 0.5 ? R(-2.0, 3.6) : R(-2.0, Math.min(top - 3.5, 7.2));
      makeBeam(ss, Wi, x, y, span, hy, false);
      sd = -sd;
    }
    if (Math.random() < 0.5) floorCrystal(s + step * 0.5, W);
    len = n * step + 16;
  } else if (kind === 'wall') {
    const cell = c > 0.5 ? 3.6 : 4.3, rows = [];
    for (let y = FLOOR + cell / 2; y < top + cell * 0.6; y += cell) rows.push(y);
    const blocks = [];
    for (const y of rows) {
      const hx = c > 0.5 ? Math.min(halfX(y, W, c), W) : halfX(y, W, c) + 1;
      const nC = Math.max(1, Math.ceil((2 * hx) / cell)), x0 = -nC * cell / 2 + cell / 2;
      for (let i = 0; i < nC; i++) blocks.push([x0 + i * cell, y]);
    }
    const gap = d < 0.35 ? RI(0, blocks.length - 1) : -1;
    blocks.forEach(([x, y], i) => {
      if (i === gap || !BLK.free.length) return;
      const slot = BLK.free.pop(), sc = cell * R(0.93, 1.0);
      wpos(s, x, y, _v); _q.setFromEuler(new THREE.Euler(R(-0.08, 0.08), R(-0.1, 0.1), R(-0.08, 0.08))); _m4.compose(_v, _q, _sc.set(sc, sc, 2.6));
      BLK.im.setMatrixAt(slot, _m4);
      addObs({ type: 'block', s, x, y, r: cell / 2, hx: cell / 2, hy: cell / 2, hz: 1.3, hp: 1, destr: true, slot, cell });
    });
    BLK.im.instanceMatrix.needsUpdate = true;
    game.warn.push({ s, text: TRACK.wallName + ' · BLAST THROUGH' });
    len = 60;
  } else if (kind === 'rocks') {
    const n = RI(1, 2 + Math.round(d * 2)); for (let i = 0; i < n; i++) fallingRock(s + i * R(20, 38), W, c); len = n * 28;
  } else if (kind === 'wreck') {
    const sd = Math.random() < 0.5 ? -1 : 1, wid = W * R(0.85, 1.05), r = wid / 2, cx = sd * (W - r + 1), g = new THREE.Group();
    const hull = new THREE.Mesh(GEO.hull, MAT.wreck); hull.scale.set(r, r * 0.8, 26); hull.rotation.z = R(-0.3, 0.3); g.add(hull);
    const fin = new THREE.Mesh(GEO.box, MAT.rust); fin.scale.set(0.6, 6, 6); fin.position.set(sd * r * 0.5, r * 0.6 + 2, 6); fin.rotation.z = sd * 0.4; g.add(fin);
    const eng = new THREE.Mesh(GEO.ring, MAT.rust); eng.scale.setScalar(r * 0.7); eng.position.z = 13; g.add(eng);
    const drift = new THREE.Mesh(GEO.boulder, MAT.snow); drift.scale.set(r * 0.95, r * 0.35, 12); drift.position.y = r * 0.6; g.add(drift);
    const yb = FLOOR + r * 0.8 * 0.45, top2 = yb + r * 0.8 + r * 0.25;
    const o = addObs({ type: 'wreck', s, x: cx, y: (FLOOR + top2) / 2, r, hx: r * 0.95, hy: (top2 - FLOOR) / 2, hz: 13, hp: 1, destr: false, mesh: g });
    o.meshOff = [0, yb - o.y]; wpos(s, cx, yb, g.position);
    if (Math.random() < 0.6) mine(s + R(20, 35), -sd * R(0, W - 5), R(-2, 4));
    if (Math.random() < 0.6) floatBoulder(s - 18, W, c);
    len = 36;
  }
  return len;
}
function spawnAhead() {
  while (game.nextSpawn < game.s + 950) {
    const s = game.nextSpawn, len = spawnPattern(s) || 0, d = diff(s), early = s - game.startS < 2000 ? 1.15 : 1;
    game.nextSpawn += (len + lerp(205, 85, d) * early * R(0.8, 1.2)) * DIFF.gap;
    if (trackMode() && game.nextSpawn > game.startS + FINISH - 160) game.nextSpawn = Infinity;   // clear run-in to the finish
  }
}

/* ---------- explosions ---------- */
const ICE_COL = new THREE.Color(0.75, 0.93, 1), ICE_COL2 = new THREE.Color(0.45, 0.78, 1), METAL = new THREE.Color(0.18, 0.2, 0.24), REDC = new THREE.Color(1, 0.12, 0.08), HOT = new THREE.Color(1, 0.45, 0.1);
function setTrack(id) {
  TRACK = TRACKS[id] || TRACKS.ice; BIOMES = TRACK.zones; settings.track = TRACK.id; saveSettings();
  const m = TRACK.mat, set = (mt, v) => { mt.color.setHex(v[0]); mt.emissive.setHex(v[1]); };
  set(MAT.crystal, m.crystal); set(MAT.boulder, m.boulder); set(MAT.pillar, m.pillar); set(MAT.block, m.block); set(MAT.rock, m.rock); set(decoMat, m.deco);
  for (const mt of [MAT.boulder, MAT.rock, MAT.block]) mt.emissive.setHex(m.crystal[1]);   // anything you can shoot glows
  MAT.snow.color.setHex(m.cap);
  ICE_COL.set(TRACK.shard[0]); ICE_COL2.set(TRACK.shard[1]);
  COL.ice0 = TRACK.glit[0]; COL.ice1 = TRACK.glit[1]; COL.snow0 = TRACK.puff[0]; COL.snow1 = TRACK.puff[1];
}
const bestKey = () => settings.mode !== 'track' && DIFF === DIFFS.hard ? (TRACK.id === 'ice' ? 'best' : 'best_' + TRACK.id) : `best_${TRACK.id}_${settings.mode || 'infinite'}_${settings.diff}`;
function nearCam(s) { return clamp(1 - Math.abs(s - game.s) / 260, 0, 1); }
function iceBoom(o, big = 1) {
  const { s, x, y } = o, vsB = game.speed * R(0.35, 0.55), n = big;
  emit(FX, s, x, y, vsB, 0, 0, 0.12, 6 * n, 10 * n, 0, COL.ice0, COL.ice1, 0.9, 0);
  for (let i = 0; i < 12 * n; i++) emit(FX, s, x, y, vsB + R(-10, 10), R(-9, 9), R(-6, 9), R(0.3, 0.6), R(1.4, 2.2) * n, R(3.5, 6) * n, -2, COL.fire2, COL.fire1, 0.75, 2.2);
  for (let i = 0; i < 46 * n; i++) { const a = R(0, 6.28), sp = R(10, 42); emit(FX, s, x, y, vsB + R(-30, 30), Math.cos(a) * sp, Math.sin(a) * sp + 6, R(0.45, 1.1), R(0.35, 0.7), 0.08, 18, COL.ice0, COL.ice1, 1, 1.2); }
  for (let i = 0; i < 5 * n; i++) emit(SMK, s, x, y, vsB * 0.6, R(-5, 5), R(-2, 4), R(0.7, 1.2), R(1.5, 2.5) * n, R(5, 8) * n, -1, COL.snow0, COL.snow1, 0.32, 1.4);
  const nd = Math.round(18 * n);
  for (let i = 0; i < nd; i++) { const a = R(0, 6.28), sp = R(8, 30); debris(s, x + R(-1, 1), y + R(-1, 1), vsB + R(-25, 25), Math.cos(a) * sp, Math.sin(a) * sp + 8, R(0.25, 0.9) * n, i % 3 ? ICE_COL : ICE_COL2); }
  ring(s, x, y, 9 * n, [0.55, 0.9, 1], 0.45, vsB);
  boomLight(s, x, y, [0.4, 0.75, 1], 35 * n, 0.35);
  game.trauma = Math.min(1, game.trauma + 0.18 * n * nearCam(s));
  SFX.shatter(clamp(0.45 + 0.55 * nearCam(s), 0.3, 1) * Math.min(1.2, n));
}
function fireBoom(s, x, y, size = 1, vsB = game.speed * 0.45, debrisCol = METAL) {
  emit(FX, s, x, y, vsB, 0, 0, 0.16, 9 * size, 16 * size, 0, COL.fire0, COL.fire2, 0.9, 0);
  for (let i = 0; i < 34 * size; i++) { const a = R(0, 6.28), sp = R(2, 16) * size; emit(FX, s, x, y, vsB + R(-12, 12), Math.cos(a) * sp, Math.sin(a) * sp, R(0.45, 1.0), R(2, 3.5) * size, R(6, 10) * size, -3, i % 2 ? COL.fire0 : COL.fire2, COL.ember, 0.7, 2.4); }
  for (let i = 0; i < 70 * size; i++) { const a = R(0, 6.28), sp = R(15, 60); emit(FX, s, x, y, vsB + R(-30, 30), Math.cos(a) * sp, Math.sin(a) * sp + 5, R(0.5, 1.3), R(0.35, 0.6), 0.06, 22, COL.spark0, COL.spark1, 1, 0.9); }
  for (let i = 0; i < 18 * size; i++) emit(SMK, s, x + R(-2, 2), y + R(-2, 2), vsB * 0.55, R(-4, 4), R(0, 5), R(1.4, 2.6), R(3, 5) * size, R(10, 16) * size, -1.5, COL.smoke0, COL.smoke1, 0.75, 1.3);
  for (let i = 0; i < 16 * size; i++) { const a = R(0, 6.28), sp = R(10, 34); debris(s, x, y, vsB + R(-25, 25), Math.cos(a) * sp, Math.sin(a) * sp + 10, R(0.3, 0.8) * size, i % 4 ? debrisCol : HOT); }
  ring(s, x, y, 14 * size, [1, 0.55, 0.2], 0.55, vsB); ring(s, x, y, 7 * size, [1, 0.9, 0.6], 0.3, vsB);
  boomLight(s, x, y, [1, 0.5, 0.15], 80 * size, 0.6);
  const nc = nearCam(s); game.trauma = Math.min(1, game.trauma + 0.35 * size * nc);
  if (nc > 0.6) flash(0.15 * size * nc);
  SFX.boom(size, clamp(0.5 + 0.5 * nc, 0.4, 1));
}
function flash(a) { const f = $('flash'); f.style.transition = 'none'; f.style.opacity = Math.min(0.85, a); requestAnimationFrame(() => { f.style.transition = 'opacity .35s'; f.style.opacity = 0; }); }

const POINTS = { crystal: 100, icicle: 100, boulder: 150, rock: 150, mine: 250, block: 40, pillar: 350, arch: 350, wreck: 400 };
const ROUND = { crystal: 1, icicle: 1, boulder: 1, mine: 1, rock: 1 };
const popups = [];
function targetPoint(o, rx, ry) {
  if (o.type === 'pillar') return [o.x, clamp(ry, FLOOR + 2.5, 11)];
  if (o.type === 'arch') {
    const lim = Math.min(o.hx - 0.8, halfW(o.s) - 2);
    return [clamp(rx, o.x - Math.max(0, lim), o.x + Math.max(0, lim)), o.y];
  }
  return [o.x, o.y];
}
function destroy(o, how = 'laser', hx = null, hy = null) {
  if (o.dead) return; o.dead = true; removeObsMesh(o);
  if (o.type === 'mine') {
    fireBoom(o.s, o.x, o.y, 1.15);
    game.freeze = Math.max(game.freeze, 0.07); vibrate([30, 20, 40]);
    for (const p of obs) if (!p.dead && p.destr && p !== o && Math.hypot(p.s - o.s, p.x - o.x, p.y - o.y) < 16) {
      const q = p; game.timers.push({ t: game.t + R(0.05, 0.16), fn: () => destroy(q, 'chain') });
    }
    if (game.state === 'play' && Math.hypot(game.s - o.s, game.x - o.x, game.y - o.y) < 9) damage(22);
  } else if (o.type === 'pillar') {
    const iy = hy ?? clamp(game.y, FLOOR + 3, 10), vsB = game.speed * 0.4;
    fireBoom(o.s, o.x, iy, 1.5, vsB, ICE_COL2);
    for (const dy of [-5, 7, 15]) {
      for (let i = 0; i < 10; i++) { const a = R(0, 6.28), sp = R(10, 34); debris(o.s + R(-1.5, 1.5), o.x + R(-2, 2), iy + dy, vsB + R(-20, 20), Math.cos(a) * sp, Math.sin(a) * sp + 8, R(0.45, 1.25), i % 3 ? ICE_COL2 : METAL); }
      emit(SMK, o.s, o.x, iy + dy, vsB * 0.5, R(-4, 4), R(0, 5), R(1.1, 2.0), R(3, 5), R(9, 14), -1, COL.smoke0, COL.smoke1, 0.65, 1.2);
    }
    ring(o.s, o.x, iy + 5, 15, COL.fire0, 0.5, vsB);
    game.freeze = Math.max(game.freeze, 0.08); vibrate([35, 20, 45]);
  } else if (o.type === 'arch') {
    const span = Math.min(o.hx, halfW(o.s)), ix = hx ?? clamp(game.x, o.x - span, o.x + span), vsB = game.speed * 0.4;
    fireBoom(o.s, ix, o.y, 1.45, vsB, ICE_COL2);
    for (const dx of [-span * 0.55, 0, span * 0.55]) {
      const px = o.x + dx;
      for (let i = 0; i < 9; i++) { const a = R(0, 6.28), sp = R(8, 30); debris(o.s + R(-1.5, 1.5), px + R(-2, 2), o.y + R(-1.5, 1.5), vsB + R(-20, 20), Math.cos(a) * sp, Math.sin(a) * sp + 6, R(0.4, 1.15), i % 3 ? ICE_COL : ICE_COL2); }
      emit(FX, o.s, px, o.y, vsB, R(-6, 6), R(-4, 6), R(0.35, 0.7), R(2, 3.5), R(6, 10), -2, COL.fire2, COL.ember, 0.75, 2);
    }
    ring(o.s, ix, o.y, 14, COL.fire0, 0.48, vsB);
    game.freeze = Math.max(game.freeze, 0.07); vibrate([30, 20, 40]);
  } else if (o.type === 'wreck') {
    const vsB = game.speed * 0.4;
    fireBoom(o.s, o.x, o.y, 1.75, vsB, METAL);
    for (const ds of [-7, 7]) {
      for (let i = 0; i < 10; i++) { const a = R(0, 6.28), sp = R(12, 36); debris(o.s + ds, o.x + R(-3, 3), o.y + R(-2, 2), vsB + R(-20, 20), Math.cos(a) * sp, Math.sin(a) * sp + 10, R(0.45, 1.2), i % 3 ? METAL : HOT); }
    }
    game.freeze = Math.max(game.freeze, 0.09); vibrate([40, 20, 50]);
  } else if (o.type === 'block') {
    iceBoom(o, 0.6);
  } else {
    iceBoom(o, o.type === 'boulder' || o.type === 'rock' ? 1.15 : 1);
    if (how !== 'chain') game.freeze = Math.max(game.freeze, 0.03);
    vibrate(12);
  }
  if (game.state !== 'play') return;
  game.combo = game.t - game.lastKill < 2.6 ? game.combo + 1 : 1; game.lastKill = game.t;
  game.mult = Math.min(8, 1 + Math.floor((game.combo - 1) / 3)); game.bestCombo = Math.max(game.bestCombo, game.combo);
  let p = (POINTS[o.type] || 100) * game.mult; if (how === 'ram') p = Math.round(p * 1.5);
  game.pts += p; game.kills++;
}
function hitObs(o, b) {
  if (!o.destr) { // dark ice: the laser just chips it
    for (let i = 0; i < 8; i++) emit(FX, b.s, b.x, b.y, game.speed * 0.3, R(-12, 12), R(-12, 12), R(0.2, 0.45), 0.4, 0.05, 10, COL.spark0, COL.spark1, 1, 1);
    if (nearCam(o.s) > 0.3) SFX.tink(); return;
  }
  o.hp--;
  if (o.hp <= 0) destroy(o);
  else {
    o.punch = 1; SFX.tink();
    for (let i = 0; i < 14; i++) emit(FX, o.s, o.x, o.y, game.speed * 0.3, R(-14, 14), R(-14, 14), R(0.3, 0.6), 0.5, 0.06, 14, COL.ice0, COL.ice1, 1, 1);
    for (let i = 0; i < 4; i++) debris(o.s, o.x, o.y, game.speed * 0.3, R(-12, 12), R(-6, 14), R(0.2, 0.45), ICE_COL);
  }
}

/* ---------- damage + death ---------- */
function damage(n) {
  if (game.state !== 'play' || game.t < game.invuln) return;
  game.invuln = game.t + 0.8; n *= DIFF.dmg;
  game.hull -= n; game.lastHit = game.t;
  game.trauma = Math.min(1, game.trauma + 0.45 + n / 120);
  const dm = $('dmg'); dm.style.transition = 'none'; dm.style.opacity = clamp(n / 40, 0.35, 0.9);
  requestAnimationFrame(() => { dm.style.transition = 'opacity .5s'; dm.style.opacity = 0; });
  SFX.hit(); vibrate(n > 30 ? 120 : 50);
  for (let i = 0; i < 24; i++) emit(FX, game.s + 1, game.x, game.y, game.speed * 0.8, R(-15, 15), R(-8, 15), R(0.3, 0.7), 0.5, 0.06, 18, COL.spark0, COL.spark1, 1, 1);
  if (game.hull <= 0) die();
}
function die() {
  game.hull = 0; game.state = 'dying'; game.deadT = 0; game.deathS = game.s; game.slow = 0.3; game.boosting = false; game.fireHeld = false;
  const v = game.speed * 0.4;
  fireBoom(game.s, game.x, game.y, 1.8, v, REDC);
  for (let i = 0; i < 30; i++) { const a = R(0, 6.28), sp = R(8, 30); debris(game.s, game.x, game.y, v + R(-30, 30), Math.cos(a) * sp, Math.sin(a) * sp + 10, R(0.3, 1.1), i % 3 ? REDC : METAL, R(2, 3.5)); }
  game.timers.push({ t: game.t + 0.12, fn: () => fireBoom(game.deathS + 6, game.x + R(-2, 2), game.y + R(-1, 2), 1.2, v * 0.8, REDC) });
  game.timers.push({ t: game.t + 0.3, fn: () => fireBoom(game.deathS + 12, game.x + R(-3, 3), game.y + R(-1, 3), 1.0, v * 0.6, METAL) });
  ship.root.visible = false; flash(0.5); game.trauma = 1; vibrate([80, 40, 160]);
  game.snapAt = 0.45; game.speed = 0;
  releaseWake();
}

/* ---------- fire ---------- */
function aheadTarget() {
  for (const o of obs) {
    if (o.dead || !o.destr) continue;
    const ds = o.s - game.s; if (ds < 25 || ds > 320) continue;
    if (Math.hypot(o.x - game.x, o.y - game.y) < (o.r || 2) + 1.2) return o;
  }
  return null;
}
function pickTarget(s, x, y, minDs = 20) {
  let best = null, bv = 1e9;
  for (const o of obs) {
    if (o.dead || !o.destr || o.pend >= o.hp) continue;
    const ds = o.s - s; if (ds < minDs || ds > 480) continue;
    const lat = Math.hypot(o.x - x, o.y - y), cone = 6 + ds * 0.1;
    if (lat > cone) continue;
    const v = lat / cone + ds * 0.0015; if (v < bv) { bv = v; best = o; }
  }
  return best;
}
const LASER = { cost: 4.5, regen: 22, delay: 0.35, unlock: 25, rate: 0.1 };   // energy 0..100
function fire() {
  if (game.energyLock || game.energy < LASER.cost && !game.freeShots) { game.energyLock = true; SFX.dry(); return false; }
  const b = bolts.find(q => !q.live); if (!b) return false;
  if (!game.freeShots) game.energy = Math.max(0, game.energy - LASER.cost);
  game.lastShot = game.t;
  game.cannon = -game.cannon; const sd = game.cannon, roll = ship.model.rotation.z;
  const x0 = game.x + sd * 2.35 * Math.cos(roll), y0 = game.y + sd * 2.35 * Math.sin(roll), s0 = game.s + 1.5, vs = game.speed + 700;
  b.live = true; b.s = s0; b.x = x0; b.y = y0; b.vs = vs; b.life = 0.75; b.tgt = null;
  // dead straight in world space along the ship's nose (the canyon tangent here), parallel from each cannon
  b.s0 = s0; b.wx = PX(s0) + x0; b.wy = PY(s0) + y0; b.kx = dPX(s0); b.ky = dPY(s0); b.vx = 0; b.vy = 0;
  b.g.visible = false;
  emit(FX, s0 + 0.8, x0, y0, game.speed + 30, 0, 0, 0.06, 0.55, 0.2, 0, COL.laser0, COL.laser1, 0.55, 0);   // small muzzle flash
  SFX.laser(sd * 0.5, game.freeShots > 0);
  return true;
}
function updateEnergy(dt) {
  if (game.freeShots > 0) { game.freeShots = Math.max(0, game.freeShots - dt); game.energy = 100; game.energyLock = false; return; }
  if (game.t - game.lastShot > LASER.delay) game.energy = Math.min(100, game.energy + LASER.regen * dt);
  if (game.energyLock && game.energy >= LASER.unlock) { game.energyLock = false; SFX.ready(); }
}
function updateBolts(dt) {
  for (const b of bolts) {
    if (!b.live) continue;
    const s0 = b.s, x0 = b.x, y0 = b.y;
    b.s += b.vs * dt; b.life -= dt;
    b.x = b.wx + b.kx * (b.s - b.s0) - PX(b.s); b.y = b.wy + b.ky * (b.s - b.s0) - PY(b.s);
    b.vx = (b.kx - dPX(b.s)) * b.vs; b.vy = (b.ky - dPY(b.s)) * b.vs;
    let hit = null, hs = 1e9;
    for (const o of obs) {
      if (o.dead || o.s + o.hz < s0 || o.s - o.hz > b.s) continue;
      const f = clamp((o.s - s0) / (b.s - s0 || 1), 0, 1), bx = x0 + (b.x - x0) * f, by = y0 + (b.y - y0) * f, pad = 1.0;
      const inside = ROUND[o.type]
        ? Math.hypot(bx - o.x, by - o.y) < o.r + pad : Math.abs(bx - o.x) < o.hx + pad * 0.5 && Math.abs(by - o.y) < o.hy + pad * 0.5;
      if (inside && o.s < hs) { hs = o.s; hit = o; }
    }
    if (hit) { b.s = hit.s; hitObs(hit, b); killBolt(b); continue; }
    const W = halfW(b.s), c = closureAt(b.s);
    const gy = FLOOR + (TRACK.water ? WATER_Y : 0);
    if (b.y < gy) { if (b.s - game.s > 35) groundHit(b, gy); killBolt(b); continue; }
    if (Math.abs(b.x) > halfX(b.y, W, c) + 0.5 || (c > 0.5 && b.y > roofAt(b.x, W))) {
      if (b.s - game.s > 35) for (let i = 0; i < 6; i++) emit(FX, b.s, b.x, b.y, game.speed * 0.4, R(-8, 8), R(-4, 10), R(0.2, 0.4), 0.45, 0.05, 14, COL.spark0, COL.spark1, 1, 1);
      killBolt(b); continue;
    }
    if (b.life <= 0) { killBolt(b); continue; }
    wpos(b.s, b.x, b.y, b.g.position);
    // visible from the cannon, but faded in over the first ~30 m so it never glares in front of the ship
    const ahead = b.s - game.s, f = clamp((ahead - 3) / 28, 0.25, 1); b.g.visible = ahead > 2.5;
    b.core.opacity = 0.55 + 0.45 * f; b.glow.opacity = 0.75 * f; b.head.opacity = f; b.g.children[2].scale.setScalar(0.55 + 0.45 * f);
    if (ahead > 9) emit(FX, b.s - 4, b.x, b.y, game.speed * 0.55, 0, 0, 0.2, 1.1 * f, 0.15, 0, COL.laser0, COL.laser1, 0.85 * f, 0);
    _v2.set(dPX(b.s) + b.vx / b.vs, dPY(b.s) + b.vy / b.vs, -1).normalize();
    b.g.lookAt(_v3.copy(b.g.position).add(_v2));
  }
}
function groundHit(b, gy) {
  const vs = game.speed * 0.35, near = nearCam(b.s);
  emit(FX, b.s, b.x, gy + 0.3, vs, 0, 0, 0.1, 2.2, 3.5, 0, COL.laser0, COL.laser1, 0.9, 0);
  for (let i = 0; i < 10; i++) emit(FX, b.s, b.x, gy + 0.2, vs, R(-9, 9), R(4, 16), R(0.25, 0.5), 0.4, 0.05, 22, COL.spark0, COL.spark1, 1, 1);
  for (let i = 0; i < 4; i++) emit(SMK, b.s, b.x + R(-0.6, 0.6), gy + 0.4, vs * 0.5, R(-2, 2), R(1, 4), R(0.5, 0.9), 0.9, 3, -1, COL.snow0, COL.snow1, 0.45, 1.5);
  if (TRACK.water) for (let i = 0; i < 8; i++) emit(FX, b.s, b.x, gy, vs, R(-4, 4), R(6, 14), R(0.3, 0.55), 0.35, 0.1, 26, [0.9, 0.97, 1], [0.5, 0.75, 1], 0.8, 0.8);
  if (near > 0.5 && Math.random() < 0.5) noiseBurst(0.12, 0.08, 'lowpass', 1600, 300);
}
function killBolt(b) { if (b.tgt) b.tgt.pend = Math.max(0, b.tgt.pend - 1); b.tgt = null; b.live = false; b.g.visible = false; }
function clearBolts() { for (const b of bolts) { b.live = false; b.g.visible = false; b.tgt = null; } }

/* ---------- homing missiles (6 max, 3 under each wing) ---------- */
const MSL = { max: 6, cd: 0.35, splash: 16.5, range: 560 };
const missiles = [];
const SLOT_ORDER = [0, 1, 2, 3, 4, 5];   // outer-left, outer-right, mid-left, mid-right, inner-left, inner-right
const SLOT_X = [-3.2, 3.2, -2.55, 2.55, -1.9, 1.9].map(x => x * 0.62);
function makeMissileFallback() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.8, 8).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xf2f4f8, metalness: 0.3, roughness: 0.4 }));
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 8).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xff5a1a, emissive: 0x401000 }));
  nose.position.z = -0.51; g.add(body, nose);
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.8, 8, 1, true).rotateX(-Math.PI / 2).translate(0, 0, 0.4),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 1.4, 0.4), transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
  flame.name = 'flame'; flame.position.z = 0.4; g.add(flame);
  return g;
}
function makeMissileObj() {
  const g = (MODELS.makeMissile ? MODELS.makeMissile(THREE) : makeMissileFallback());
  const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.3, 0.4), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), glowMat); glow.position.z = 0.62; glow.visible = false; g.add(glow);
  g.visible = false; scene.add(g);
  return { g, flame: g.getObjectByName('flame'), glow, glowMat, live: false };
}
function wingMissiles() {   // show the ones still on the rails
  const m = ship.missiles; if (!m) return;
  for (let i = 0; i < m.length; i++) m[SLOT_ORDER[i]].visible = i >= MSL.max - game.missiles;
}
function missileTarget() {
  let best = null, bv = 1e9;
  for (const o of obs) {
    if (o.dead || o.mtgt) continue;
    const ds = o.s - game.s; if (ds < 30 || ds > (o.type === 'block' ? 280 : MSL.range)) continue;
    const [tx, ty] = targetPoint(o, game.x, game.y);
    if (o.type === 'block' && Math.hypot(tx - game.x, ty - game.y) > 8) continue;
    const lat = Math.hypot(tx - game.x, ty - game.y), cone = 7 + ds * 0.11;
    if (lat > cone) continue;
    const v = lat / cone + ds * 0.0012 - (o.type === 'mine' ? 0.25 : 0) - (!o.destr ? 0.18 : 0) - (o.hp > 1 ? 0.15 : 0) + (o.type === 'block' ? 0.1 : 0);
    if (v < bv) { bv = v; best = o; }
  }
  return best;
}
function fireMissile() {
  if (game.state !== 'play' || game.mslCd > 0) return;
  if (game.missiles <= 0) { SFX.dry(); game.mslCd = 0.3; return; }
  let m = missiles.find(q => !q.live); if (!m) { m = makeMissileObj(); missiles.push(m); }
  const slot = SLOT_ORDER[MSL.max - game.missiles], roll = ship.model.rotation.z, sx = SLOT_X[slot];
  game.missiles--; game.mslCd = MSL.cd; wingMissiles();
  m.live = true; m.age = 0; m.life = 3.2;
  m.s = game.s - 0.4; m.x = game.x + sx * Math.cos(roll); m.y = game.y + sx * Math.sin(roll) - 0.35;
  m.vs = game.speed + 20; m.vx = game.vx + Math.sign(sx) * 5; m.vy = game.vy - 7;
  m.tgt = missileTarget(); if (m.tgt) m.tgt.mtgt = m;
  m.g.scale.setScalar(2.2); m.ignited = false;
  m.g.visible = true; SFX.missile(Math.sign(sx) * 0.5); vibrate(20);
}
function killMissile(m) { if (m.tgt && m.tgt.mtgt === m) m.tgt.mtgt = null; m.tgt = null; m.live = false; m.g.visible = false; if (m.glow) m.glow.visible = false; }
function missileBlast(m, hit, hx = m.x, hy = m.y) {
  const s = hit ? hit.s : m.s, x = hit ? hx : m.x, y = hit ? hy : m.y;
  fireBoom(s, x, y, 1.5, game.speed * 0.4, METAL); ring(s, x, y, 14, COL.fire2, 0.5);
  game.freeze = Math.max(game.freeze, 0.06); game.trauma = Math.min(1, game.trauma + 0.22);
  if (hit) destroy(hit, 'missile', x, y);
  for (const o of obs) {
    if (o.dead || o === hit) continue;
    const [tx, ty] = targetPoint(o, x, y);
    if (Math.hypot(o.s - s, tx - x, ty - y) < MSL.splash) {
      const q = o, qx = tx, qy = ty;
      game.timers.push({ t: game.t + R(0.04, 0.12), fn: () => destroy(q, 'chain', qx, qy) });
    }
  }
  killMissile(m);
}
function updateMissiles(dt) {
  for (const m of missiles) {
    if (!m.live) continue;
    m.age += dt; m.life -= dt;
    const s0 = m.s, x0 = m.x, y0 = m.y;
    // drop off the rail for a moment, then light the motor and accelerate
    const lit = m.age > 0.16;
    if (lit) m.vs = Math.min(game.speed + 560, m.vs + 960 * dt);
    else { m.vy -= 20 * dt; }
    if (m.tgt && (m.tgt.dead || m.tgt.s < m.s - 2)) { if (m.tgt.mtgt === m) m.tgt.mtgt = null; m.tgt = null; }
    if (!m.tgt && lit && m.age < 2) { m.tgt = missileTarget(); if (m.tgt) m.tgt.mtgt = m; }
    if (lit && m.tgt) {
      const [tx, ty] = targetPoint(m.tgt, m.x, m.y);
      const tr = Math.max(0.03, (m.tgt.s - m.s) / Math.max(60, m.vs)), k = Math.min(1, dt * 10);
      m.vx += ((tx - m.x) / tr - m.vx) * k; m.vy += ((ty - m.y) / tr - m.vy) * k;
    } else if (lit) { m.vx *= 1 - Math.min(1, dt * 2); m.vy *= 1 - Math.min(1, dt * 2); }
    m.s += m.vs * dt; m.x += m.vx * dt; m.y += m.vy * dt;
    // hit test along the path
    let hit = null, hs = 1e9, hx = m.x, hy = m.y;
    for (const o of obs) {
      if (o.dead || o.s + (o.hz || 0) < s0 || o.s - (o.hz || 0) > m.s) continue;
      const f = clamp((o.s - s0) / (m.s - s0 || 1), 0, 1), bx = x0 + (m.x - x0) * f, by = y0 + (m.y - y0) * f;
      const inside = ROUND[o.type] ? Math.hypot(bx - o.x, by - o.y) < o.r + 1.2 : Math.abs(bx - o.x) < o.hx + 0.8 && Math.abs(by - o.y) < o.hy + 0.8;
      if (inside && o.s < hs) { hs = o.s; hit = o; hx = bx; hy = by; }
    }
    if (hit) { m.s = hit.s; missileBlast(m, hit, hx, hy); continue; }
    const W = halfW(m.s), c = closureAt(m.s), gy = FLOOR + (TRACK.water ? WATER_Y : 0);
    if (m.y < gy || Math.abs(m.x) > halfX(m.y, W, c) + 0.5 || (c > 0.5 && m.y > roofAt(m.x, W)) || m.life <= 0) { missileBlast(m, null); continue; }
    wpos(m.s, m.x, m.y, m.g.position);
    _v2.set(dPX(m.s) + m.vx / m.vs, dPY(m.s) + m.vy / m.vs, -1).normalize();
    m.g.lookAt(_v3.copy(m.g.position).add(_v2));
    const ahead = m.s - game.s, f = clamp((ahead - 2) / 20, 0.35, 1);   // full brightness once clear of the ship
    if (m.flame) { m.flame.visible = lit; m.flame.scale.set(1.6, 1.6, lit ? R(1.6, 2.6) : 0.01); }
    m.glow.visible = lit; m.glowMat.opacity = 0.9 * f; m.glow.scale.setScalar(R(0.9, 1.25) * (0.6 + 0.4 * f));
    if (lit && !m.ignited) {   // ignition flash
      m.ignited = true;
      for (let i = 0; i < 8; i++) emit(FX, m.s - 1, m.x, m.y, game.speed * 0.6, R(-5, 5), R(-4, 4), R(0.12, 0.22), R(0.6, 1.0), 0.1, 0, [1, 0.85, 0.5], [1, 0.3, 0.05], 0.7 * f, 1.5);
      for (let i = 0; i < 4; i++) emit(SMK, m.s - 1.5, m.x, m.y, game.speed * 0.5, R(-2, 2), R(-1, 2), R(0.6, 1), 1, 3, 0, COL.snow0, COL.snow1, 0.45, 1.5);
    }
    if (lit) {
      const back = m.s - 1.6;
      emit(SMK, back, m.x, m.y, game.speed * 0.1, R(-0.8, 0.8), R(-0.3, 1), R(0.9, 1.4), 0.8, 3.4, -0.6, [0.97, 0.97, 1], [0.8, 0.8, 0.85], 0.65, 1.1);
      if (ahead > 4) { emit(FX, back, m.x, m.y, game.speed * 0.35, 0, 0, 0.22, 1.5 * f, 0.3, 0, [1, 0.75, 0.35], [1, 0.25, 0.05], 0.85 * f, 0);
        emit(FX, back - 2, m.x, m.y, game.speed * 0.3, 0, 0, 0.3, 0.9 * f, 0.2, 0, [1, 0.6, 0.25], [0.9, 0.15, 0.03], 0.6 * f, 0); }
    }
  }
}
function clearMissiles() { for (const m of missiles) killMissile(m); for (const o of obs) o.mtgt = null; }

/* ---------- power-up gates: a see-through wall split in two, fly through the side you want ---------- */
const GATE = {
  missile: { short: '+6 MISSILES', label: ['+6', 'MISSILES'], sub: 'FULL RACK', col: '#ff9a2a', rgb: [1, 0.6, 0.15] },
  health: { short: 'HULL 100%', label: ['HULL', '100%'], sub: 'FULL REPAIR', col: '#3dff66', rgb: [0.35, 1, 0.45] },
  energy: { short: 'LASER MAX', label: ['LASER', 'OVERDRIVE'], sub: 'FULL + 6 S FREE FIRE', col: '#3fe6ff', rgb: [0.4, 0.95, 1] },
};
const pickups = [];   // live gates
const gateTex = {};
function gateTexture(type) {
  if (gateTex[type]) return gateTex[type];
  const G = GATE[type], c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, 0, 512); grd.addColorStop(0, G.col + '18'); grd.addColorStop(0.5, G.col + '55'); grd.addColorStop(1, G.col + '18');
  g.fillStyle = grd; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = G.col; g.lineWidth = 14; g.globalAlpha = 0.95; g.strokeRect(7, 7, 498, 498); g.globalAlpha = 1;
  g.strokeStyle = G.col + '66'; g.lineWidth = 3; for (let y = 40; y < 512; y += 28) { g.beginPath(); g.moveTo(14, y); g.lineTo(498, y); g.stroke(); }   // scan lines
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  const big = Math.max(...G.label.map(t => t.length)) <= 8 ? 88 : 56;
  G.label.forEach((t, i) => {
    g.font = `900 ${i === 0 ? big + 18 : big}px 'FF Display', 'Arial Black', sans-serif`;
    const y = 300 + i * (big + 14);
    g.lineWidth = 12; g.strokeStyle = 'rgba(0,10,24,.75)'; g.strokeText(t, 256, y, 470);
    g.fillStyle = '#ffffff'; g.fillText(t, 256, y, 470);
  });
  g.font = `900 30px 'FF Display', sans-serif`; g.fillStyle = G.col; g.fillText(G.sub, 256, 470, 470);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return (gateTex[type] = tex);
}
function pickGatePair() {
  const w = {
    health: game.hull >= 100 ? 0.15 : game.hull < 50 ? 1.4 : 0.6,
    missile: game.missiles >= MSL.max ? 0.15 : game.missiles <= 2 ? 1.2 : 0.6,
    energy: game.energy > 80 ? 0.35 : 0.6,
  };
  const draw = ex => { let tot = 0; for (const k in w) if (k !== ex) tot += w[k]; let r = Math.random() * tot; for (const k in w) { if (k === ex) continue; r -= w[k]; if (r <= 0) return k; } return Object.keys(w).find(k => k !== ex); };
  let a = draw(null), b = draw(a);
  if (game.hull <= 35 && a !== 'health' && b !== 'health') b = 'health';   // never leave a wreck without hope
  return Math.random() < 0.5 ? [a, b] : [b, a];
}
function spawnGate(s) {
  // clear the approach so the choice is about steering, not dodging
  for (const o of obs) if (!o.dead && o.s > s - 70 && o.s < s + 30) { o.dead = true; removeObsMesh(o); }
  for (let i = game.warn.length - 1; i >= 0; i--) if (Math.abs(game.warn[i].s - s) < 80) game.warn.splice(i, 1);
  const types = pickGatePair(), c = closureAt(s), W = halfW(s), gy = FLOOR + (TRACK.water ? WATER_Y : 0);
  const yTop = c > 0.5 ? 10.4 : 19, hgt = yTop - gy, yMid = (gy + yTop) / 2, wide = halfX(4, W, c) + 3;
  const root = new THREE.Group(); scene.add(root);
  wpos(s, 0, yMid, root.position); _tan.set(dPX(s), dPY(s), -1).normalize(); root.lookAt(_v.copy(root.position).sub(_tan));
  const panels = types.map((type, i) => {
    const sd = i === 0 ? -1 : 1, pw = wide - 0.5;
    const mat = new THREE.MeshBasicMaterial({ map: gateTexture(type), transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false });
    const m = new THREE.Mesh(GEO.gatePanel, mat); m.scale.set(pw, hgt, 1); m.position.x = sd * (pw / 2 + 0.5); root.add(m);
    const icon = MODELS.makePickup(THREE, type); icon.scale.setScalar(2.6); icon.position.set(m.position.x, Math.min(hgt * 0.18, 4.5), 0.3); root.add(icon);
    return { type, sd, m, icon, mat, gone: 0 };
  });
  const post = new THREE.Mesh(GEO.box, MAT.gatePost); post.scale.set(0.5, hgt, 0.5); root.add(post);
  pickups.push({ s, root, panels, post, done: false, said: false, t: 0 });
}
function collectGate(type, gt) {
  const G = GATE[type];
  if (type === 'energy') { game.energy = 100; game.energyLock = false; game.freeShots = 6; }
  else if (type === 'missile') { game.missiles = MSL.max; wingMissiles(); }
  else game.hull = 100;
  game.pts += 300 * game.mult;
  SFX.gate(type); vibrate([20, 30, 40]);
  for (let i = 0; i < 60; i++) emit(FX, gt.s + R(-1, 1), game.x + R(-6, 6), game.y + R(-5, 5), game.speed * 0.85, R(-18, 18), R(-14, 18), R(0.35, 0.7), 0.7, 0.08, 6, G.rgb, [1, 1, 1], 1, 1);
  ring(gt.s, game.x, game.y, 10, G.rgb, 0.5, game.speed * 0.9);
  const f = $('flash'); f.style.background = G.col; flash(0.3); setTimeout(() => { f.style.background = '#fff'; }, 400);
  popups.push({ s: gt.s + 6, x: game.x, y: game.y + 2, t: 0, text: G.label.join(' '), hot: true });
  banner(G.label.join(' '), G.sub, false, 1.4);
}
function updatePickups(dt) {
  if (game.state === 'play') {
    while (game.nextPickup < game.s + 900) { if (trackMode() && game.nextPickup > game.startS + FINISH - 400) { game.nextPickup = Infinity; break; } spawnGate(game.nextPickup); game.nextPickup += R(1000, 1400); }
  }
  for (let i = pickups.length - 1; i >= 0; i--) {
    const gt = pickups[i]; gt.t += dt;
    if (gt.s < game.s - 40) { scene.remove(gt.root); gt.panels.forEach(p => p.mat.dispose()); pickups.splice(i, 1); continue; }
    for (const p of gt.panels) {
      p.icon.userData.update?.(game.t, dt);
      if (!gt.done) p.mat.opacity = 0.72 + 0.12 * Math.sin(game.t * 5 + p.sd);
      else if (p.gone > 0) { p.gone = Math.min(1, p.gone + dt * (p.won ? 3 : 1.6)); p.mat.opacity = 0.85 * (1 - p.gone); p.m.scale.z = 1; p.icon.visible = p.gone < 0.5; if (p.won) p.m.position.z = -p.gone * 4; }
    }
    if (game.state !== 'play' || gt.done) continue;
    const ahead = gt.s - game.s;
    if (!gt.said && ahead < 520) {
      gt.said = true; const [L, Rt] = gt.panels;
      banner(`◀ ${GATE[L.type].short} · ${GATE[Rt.type].short} ▶`, 'PICK A SIDE', true, 2.2); SFX.ready();
    }
    if (gt.s > game.prevS && gt.s <= game.s) {
      gt.done = true;
      const pick = gt.panels[game.x < 0 ? 0 : 1];
      for (const p of gt.panels) { p.gone = 0.001; p.won = p === pick; }
      collectGate(pick.type, gt);
      const other = gt.panels.find(p => p !== pick);   // the other side shatters
      for (let k = 0; k < 40; k++) emit(FX, gt.s, other.sd * R(1, 14), R(-5, 10), game.speed * 0.5, R(-6, 6), R(-4, 6), R(0.4, 0.9), 0.5, 0.1, 12, GATE[other.type].rgb, [1, 1, 1], 0.8, 0.8);
      SFX.glass();
    }
  }
}
function clearPickups() { for (const g of pickups) scene.remove(g.root); pickups.length = 0; }

/* ---------- per-frame game update ---------- */
function updateShip(dt, inp) {
  const d = diff(game.s);
  if (game.boosting) {
    game.boost -= dt * 0.26;
    if (game.boost <= 0) { game.boost = 0; game.boosting = false; }
  }
  game.boostMul = lerp(game.boostMul, game.boosting ? 1.45 : 1, 1 - Math.exp(-dt * (game.boosting ? 3 : 1.4)));
  game.brakeMul = lerp(game.brakeMul ?? 1, 1 - 0.45 * (inp.brake || 0), 1 - Math.exp(-dt * 2.5));   // pull back to slow down
  game.speed = lerp(DIFF.speed[0], DIFF.speed[1], d) * game.boostMul * game.brakeMul;
  game.topKmh = Math.max(game.topKmh, game.speed * 3.6);
  const tvx = inp.x * 30, tvy = inp.y * 17;
  game.vx += (tvx - game.vx) * Math.min(1, dt * 7); game.vy += (tvy - game.vy) * Math.min(1, dt * 7);
  const v2 = game.speed * game.speed;
  game.vx -= ddPX(game.s) * v2 * 0.12 * dt; game.vy -= ddPY(game.s) * v2 * 0.06 * dt;
  game.x += game.vx * dt; game.y += game.vy * dt;
  game.prevS = game.s; game.s += game.speed * dt;
  // walls, floor, roof
  const W = halfW(game.s), c = closureAt(game.s), top = ceilY(c), floor = FLOOR + 1.3 + (TRACK.water ? WATER_Y : 0);
  let touching = false, hitV = 0;
  if (game.y < floor) { hitV = Math.max(hitV, -game.vy); game.y = floor; game.vy = Math.abs(game.vy) * 0.3; touching = true; }
  if (game.y > top) { if (c > 0.5) { hitV = Math.max(hitV, game.vy); touching = true; } game.y = top; game.vy = -Math.abs(game.vy) * 0.3; }
  const hx = halfX(game.y, W, c) - WALL_M;
  if (Math.abs(game.x) > hx) { const sg = Math.sign(game.x); hitV = Math.max(hitV, game.vx * sg); game.x = sg * hx; game.vx = -sg * Math.abs(game.vx) * 0.35; touching = true; }
  game.scrape = touching ? 1 : 0;
  if (touching && game.state === 'play') {
    if (!game.wasTouching) game.trauma = Math.min(1, game.trauma + clamp(hitV / 60, 0.05, 0.3));
    if (Math.random() < 0.6) emit(FX, game.s - 1.5, game.x + Math.sign(game.x) * 1.8, game.y, game.speed * 0.8, R(-5, 5), R(-2, 7), R(0.15, 0.3), 0.22, 0.04, 20, COL.spark0, COL.spark1, 0.6, 1);
  }
  game.wasTouching = touching;
  // skimming
  const dist = Math.min(hx - Math.abs(game.x), game.y - floor, c > 0.5 ? top - game.y : 99);
  const k = touching ? 1 : clamp(1 - dist / 3.2, 0, 1);
  game.skimK = lerp(game.skimK, k, 1 - Math.exp(-dt * 10));
  if (game.state === 'play' && k > 0) {
    if (!game.boosting) { const before = game.boost; game.boost = Math.min(1, game.boost + k * 0.3 * dt); if (before < 0.25 && game.boost >= 0.25) SFX.ready(); }
    game.pts += k * 70 * dt * game.mult;
    const side = (hx - Math.abs(game.x)) < (game.y - floor) ? Math.sign(game.x) * 2.4 : 0, sy = side ? 0 : -1.2;
    if (Math.random() < k * 0.6) emit(FX, game.s - 1, game.x + side, game.y + sy, game.speed * 0.8, side * 2, R(0, 4), R(0.12, 0.25), 0.25, 0.05, 6, COL.ice0, COL.ice1, 0.35, 1);
  }
}
function shipCollisions() {
  for (const o of obs) {
    if (o.dead || o.hitShip) continue;
    if (o.s + o.hz < game.prevS - 0.5 || o.s - o.hz > game.s + 0.5) continue;
    let inside;
    if (ROUND[o.type]) inside = Math.hypot(game.x - o.x, game.y - o.y) < o.r + SHIP_R;
    else inside = Math.abs(game.x - o.x) < o.hx + (o.type === 'block' ? 0.9 : SHIP_R) && Math.abs(game.y - o.y) < o.hy + (o.type === 'block' ? 0.9 : SHIP_R * 0.8);
    if (!inside) continue;
    o.hitShip = true;
    if (o.destr) {
      if (game.boosting) { destroy(o, 'ram'); game.trauma = Math.min(1, game.trauma + 0.3); }
      else { destroy(o, 'crash'); damage(o.type === 'mine' || o.type === 'boulder' || o.type === 'rock' ? 22 : 15); }
    } else {
      damage(35);
      const sg = Math.sign(game.x - o.x) || 1;
      if (o.type === 'arch') game.vy = (game.y > o.y ? 1 : -1) * 14; else game.vx = sg * 22;
      fireBoom(game.s + 2, game.x, game.y, 0.5, game.speed * 0.6, ICE_COL);
    }
    if (game.state !== 'play') return;
  }
}
function updateObs(dt) {
  const t = game.t;
  for (let i = obs.length - 1; i >= 0; i--) {
    const o = obs[i];
    if (o.dead || o.s < game.s - 40) { if (!o.dead) removeObsMesh(o); obs.splice(i, 1); continue; }
    if (!o.mesh) continue;
    if (o.drift) { o.x += o.drift[0] * dt; o.y += o.drift[1] * dt; }
    if (o.type === 'rock') {
      if (!o.falling && game.state === 'play' && o.s - game.s < game.speed * o.tFall) {
        o.falling = true; o.spin = [R(-4, 4), R(-4, 4)];
        for (let k = 0; k < 8; k++) emit(SMK, o.s, o.x, o.y, 0, R(-3, 3), R(-1, 3), R(0.8, 1.4), 2, 6, -1, COL.snow0, COL.snow1, 0.5, 1.2);
        if (nearCam(o.s) > 0.1) SFX.rumble();
      }
      if (o.falling) {
        o.vy -= 34 * dt; o.y += o.vy * dt; o.x += o.vxF * dt;
        if (Math.random() < 0.5) emit(SMK, o.s, o.x, o.y + 1, 0, R(-1, 1), R(0, 2), 0.6, 1.2, 3, 0, COL.snow0, COL.snow1, 0.35, 1);
        if (o.y <= o.land) { o.dead = true; removeObsMesh(o); iceBoom(o, 0.75); continue; }
      }
      wpos(o.s, o.x, o.y, o.mesh.position);
    }
    if (o.type === 'mine') { o.y += Math.sin(t * 2 + o.bob) * dt * 0.8; }
    if (o.spin) { o.mesh.rotation.x += o.spin[0] * dt; o.mesh.rotation.y += o.spin[1] * dt; }
    if (o.drift || o.type === 'mine') wpos(o.s, o.x + (o.meshOff?.[0] || 0), o.y + (o.meshOff?.[1] || 0), o.mesh.position);
    if (o.punch > 0) { o.punch = Math.max(0, o.punch - dt * 6); const sc = (o.type === 'boulder' || o.type === 'rock' ? o.r - 0.2 : 1) * (1 + o.punch * 0.18); o.mesh.scale.setScalar(sc); }
  }
  MAT.eye.color.setRGB((Math.sin(t * 9) > 0 ? 7 : 1.5), 0.3, 0.12);
  MAT.crystal.emissiveIntensity = (0.45 + 0.25 * Math.sin(t * 4)) * envGlow;
  MAT.boulder.emissiveIntensity = 0.35 + 0.15 * Math.sin(t * 4 + 1); MAT.rock.emissiveIntensity = 0.4 + 0.15 * Math.sin(t * 4 + 2); MAT.block.emissiveIntensity = 0.45 + 0.12 * Math.sin(t * 4);
}

/* ============================== environment blend ============================== */
let envGlow = 1;
const _fogC = new THREE.Color();
function updateEnv(s, t) {
  const z = zoneInfo(s), A = BIOMES[z.a], B = BIOMES[z.b], k = z.t, L = (p) => lerp(A[p], B[p], k);
  skyMat.uniforms.top.value.copy(A.skyTop).lerp(B.skyTop, k); skyMat.uniforms.hor.value.copy(A.skyHor).lerp(B.skyHor, k);
  skyMat.uniforms.aurora.value = L('aurora'); skyMat.uniforms.stars.value = L('stars'); skyMat.uniforms.time.value = t;
  hemi.color.copy(A.hemiSky).lerp(B.hemiSky, k); hemi.groundColor.copy(A.hemiGnd).lerp(B.hemiGnd, k); hemi.intensity = L('hemiI');
  sun.color.copy(A.sun).lerp(B.sun, k); sun.intensity = L('sunI');
  chunkMat.emissive.copy(A.glow).lerp(B.glow, k);
  waterTex.offset.y += (game.state === 'paused' ? 0 : 0.012);
  envGlow = L('crystal'); decoMat.emissiveIntensity = 0.35 * envGlow + 0.1 * Math.sin(t * 2);
  headLight.intensity = L('head') * 60;
  STREAKS.mat.color.copy(A.streak).lerp(B.streak, k);
  STREAKS.mat.opacity = L('streakA') * clamp(game.speed / 200, 0.2, 1.4) * (game.state === 'menu' ? 0.5 : 1);
  void _fogC;
}

/* ============================== camera ============================== */
const _look = new THREE.Vector3(), _tan = new THREE.Vector3();
function placeShip(dt) {
  const s = game.s;
  wpos(s, game.x, game.y, ship.root.position);
  _tan.set(dPX(s), dPY(s), -1).normalize();
  ship.root.lookAt(_v.copy(ship.root.position).sub(_tan));
  ship.model.visible = !(game.state === 'play' && game.t < game.invuln && Math.floor(game.t * 16) % 2);
  const rollT = clamp(-game.vx * 0.032, -0.95, 0.95) + (game.state === 'menu' ? Math.sin(game.t * 0.7) * 0.15 : 0);
  ship.model.rotation.z = lerp(ship.model.rotation.z, rollT, 1 - Math.exp(-dt * 8));
  ship.model.rotation.x = lerp(ship.model.rotation.x, clamp(game.vy * 0.022, -0.4, 0.4), 1 - Math.exp(-dt * 8));
  const hurt = game.state === 'play' && game.hull < 35 ? (35 - game.hull) / 35 : 0;
  ship.model.position.set(Math.sin(game.t * 31) * 0.04 * hurt, Math.sin(game.t * 27) * 0.04 * hurt, 0);
  const b = game.boostMul - 1, fl = 0.9 + 0.2 * Math.random();
  const br = 1 - (game.brakeMul ?? 1); for (const f of ship.flames) f.scale.set(0.8 + b * 0.4, 0.8 + b * 0.4, Math.max(0.25, (0.9 + b * 4) * fl - br * 1.4));
  ship.flameMat.color.setRGB(lerp(1, 0.6, b * 2), lerp(0.35, 0.9, b * 2), lerp(0.1, 1.4, b * 2));
  ship.nozzleMat.color.setRGB(lerp(1.6, 1.1, b * 2), lerp(0.55, 1.4, b * 2), lerp(0.2, 2, b * 2));
  if (ship.root.visible) {
    const boosting = game.boostMul > 1.05;
    if (boosting) for (const sd of [-1, 1]) emit(FX, s - 2.0, game.x + sd * 0.62 * Math.cos(ship.model.rotation.z), game.y - 0.08 + sd * 0.62 * Math.sin(ship.model.rotation.z), game.speed * 0.88, R(-0.3, 0.3), R(-0.3, 0.3), boosting ? 0.16 : 0.08, boosting ? 0.32 : 0.18, 0.04, 0, boosting ? COL.engB0 : COL.eng0, boosting ? COL.engB1 : COL.eng1, 0.25, 0);
    if (hurt > 0.3 && Math.random() < hurt) emit(SMK, s - 1.5, game.x, game.y + 0.3, game.speed * 0.8, R(-1, 1), R(1, 3), R(0.5, 0.9), 0.8, 3, -1, COL.smoke0, COL.smoke1, 0.6, 1);
  }
  wpos(s + 30, game.x * 0.3, Math.min(game.y, 2) + 2, headLight.position);   // kept near the middle so it never hot-spots a wall
}
function updateCamera(dt, rdt) {
  const st = game.state;
  const portrait = innerHeight > innerWidth * 1.05;
  const baseFov = portrait ? 80 : 64, b = game.boostMul - 1;
  if (st === 'menu') {
    const s = game.s, a = game.t * 0.25;
    const cs = s + 9 + Math.sin(a) * 3, cx = game.x + Math.cos(a * 1.3) * 7, cy = game.y + 2.2 + Math.sin(a * 0.7) * 1.2;
    camera.position.set(PX(cs) + cx, PY(cs) + cy, -cs);
    wpos(s - 1, game.x, game.y, _look); camera.up.set(0, 1, 0); camera.lookAt(_look);
    cam.fov = lerp(cam.fov, portrait ? 62 : 48, 1 - Math.exp(-rdt * 3));
  } else {
    const dying = st === 'dying' || st === 'over';
    const s = dying ? game.deathS : game.s;
    const back = dying ? 13 + Math.min(10, game.deadT * 4) : lerp(8.6, 11, b * 2), up = dying ? 3.5 + game.deadT * 1.5 : 2.3;
    cam.x = lerp(cam.x, game.x * 0.82, 1 - Math.exp(-dt * 9)); cam.y = lerp(cam.y, game.y * 0.78, 1 - Math.exp(-dt * 9));
    const cs = s - back;
    { const cW = halfW(cs), cc = closureAt(cs), lim = Math.max(0, halfX(cam.y + up, cW, cc) - 2.2); cam.x = clamp(cam.x, -lim, lim);
      if (cc > 0.5) cam.y = Math.min(cam.y, roofAt(cam.x, cW) - up - 1.2); }
    camera.position.set(PX(cs) + cam.x, PY(cs) + cam.y + up, -cs);
    const ls = dying ? s + 6 : s + 40;
    _look.set(PX(ls) + game.x * 0.6, PY(ls) + game.y * 0.6 + (dying ? 0 : 1.1), -ls);
    camera.up.set(0, 1, 0); camera.lookAt(_look);
    camera.rotateZ(clamp(-game.vx * 0.004, -0.12, 0.12) * (dying ? 0 : 1));
    cam.fov = lerp(cam.fov, baseFov + b * 30 - (1 - (game.brakeMul ?? 1)) * 14, 1 - Math.exp(-rdt * 4));
  }
  // shake
  game.trauma = Math.max(0, game.trauma - rdt * 1.6);
  const sh = game.trauma * game.trauma, tt = performance.now() / 1000;
  if (sh > 0) {
    camera.translateX((vnoise(tt * 25) * 0.9) * sh); camera.translateY((vnoise(tt * 25 + 50) * 0.7) * sh);
    camera.rotateZ(vnoise(tt * 20 + 99) * 0.05 * sh);
  }
  if (Math.abs(camera.fov - cam.fov) > 0.01) { camera.fov = cam.fov; camera.updateProjectionMatrix(); resizeParticles(); }
  sky.position.copy(camera.position);
  sun.position.copy(camera.position).add(_v.set(-120, 260, 80)); sun.target.position.copy(camera.position);
}

/* ============================== HUD canvas ============================== */
const hud = $('hud'), hctx = hud.getContext('2d');
let hudW = 1, hudH = 1, hudPR = 1;
function project(s, x, y, out) { wpos(s, x, y, _v).project(camera); if (_v.z > 1 || _v.z < -1) return false; out.x = (_v.x + 1) / 2 * hudW; out.y = (1 - _v.y) / 2 * hudH; return true; }
const _p = { x: 0, y: 0 };
function drawHud(rdt) {
  hctx.setTransform(hudPR, 0, 0, hudPR, 0, 0); hctx.clearRect(0, 0, hudW, hudH);
  if (game.state !== 'play' && game.state !== 'dying') { popups.length = 0; return; }
  // score popups
  hctx.textAlign = 'center';
  for (let i = popups.length - 1; i >= 0; i--) {
    const p = popups[i]; p.t += rdt; if (p.t > 1.1) { popups.splice(i, 1); continue; }
    if (p.k === undefined) { p.k = 0; for (const q of popups) if (q !== p && q.k !== undefined && q.t < 0.6) p.k = Math.max(p.k, q.k + 1); p.k %= 5; }
    if (!project(p.s, p.x, p.y, _p)) continue;
    const a = p.t < 0.8 ? 1 : 1 - (p.t - 0.8) / 0.3, sc = 1 + Math.max(0, 0.25 - p.t) * 2;
    hctx.font = `900 ${Math.round(17 * sc)}px 'FF Display', system-ui, sans-serif`;
    hctx.fillStyle = p.hot ? `rgba(255,210,80,${a})` : `rgba(220,250,255,${a})`;
    hctx.strokeStyle = `rgba(0,10,30,${a * 0.7})`; hctx.lineWidth = 3;
    const py = _p.y - 20 - p.t * 46 - p.k * 22;
    hctx.strokeText(p.text, _p.x, py); hctx.fillText(p.text, _p.x, py);
  }
}

/* ============================== DOM HUD ============================== */
const el = { score: $('score'), mult: $('mult'), kmh: $('kmh'), dist: $('dist'), hull: $('hullBar').firstElementChild, boost: $('boostBar').firstElementChild,
  boostBar: $('boostBar'), boostBtn: $('boostBtn'), energy: $('energyBar').firstElementChild, energyBar: $('energyBar'), msl: [...$('msl').children], mslBtn: $('mslBtn'), banner: $('banner'), tip: $('tip'), skimL: $('skimL'), skimR: $('skimR') };
const totalScore = () => Math.floor(Math.max(0, game.s - game.startS) + game.pts);
let bannerT = 0, lastTxt = {};
const setTxt = (k, v) => { if (lastTxt[k] !== v) { lastTxt[k] = v; el[k].textContent = v; } };
function banner(text, sub = '', warn = false, dur = 2.4) {
  el.banner.innerHTML = (sub ? `<small>${sub}</small>` : '') + text; el.banner.className = 'show' + (warn ? ' warn' : ''); bannerT = dur;
}
function updateDomHud(rdt) {
  if (game.state !== 'play') return;
  setTxt('score', totalScore().toLocaleString('en-US'));
  setTxt('mult', game.mult > 1 && game.t - game.lastKill < 2.6 ? '×' + game.mult : '');
  const kmh = Math.round(game.speed * 3.6); setTxt('kmh', String(kmh)); el.kmh.classList.toggle('fast', kmh >= 1000);
  setTxt('dist', ((game.s - game.startS) / 1000).toFixed(1) + (trackMode() ? ' / ' + (FINISH / 1000).toFixed(1) : ''));
  el.hull.style.transform = `scaleX(${clamp(game.hull / 100, 0, 1)})`;
  el.boost.style.transform = `scaleX(${game.boost})`;
  el.energy.style.transform = `scaleX(${game.energy / 100})`;
  el.energyBar.classList.toggle('low', game.energy < 30 && !game.freeShots); el.energyBar.classList.toggle('lock', game.energyLock); el.energyBar.classList.toggle('free', game.freeShots > 0);
  el.msl.forEach((m, i) => m.classList.toggle('off', i >= game.missiles)); el.mslBtn.classList.toggle('empty', game.missiles <= 0);
  const ready = game.boost >= 0.25 && !game.boosting;
  el.boostBar.classList.toggle('ready', ready); el.boostBar.classList.toggle('on', game.boosting);
  el.boostBtn.classList.toggle('ready', ready); el.boostBtn.classList.toggle('on', game.boosting);
  const sk = game.skimK > 0.05 ? game.skimK : 0, left = game.x < 0;
  el.skimL.style.opacity = left ? sk * 0.35 : 0; el.skimR.style.opacity = left ? 0 : sk * 0.35;
  if (bannerT > 0) { bannerT -= rdt; if (bannerT <= 0) el.banner.classList.remove('show'); }
  if (game.tipT > 0) { game.tipT -= rdt; if (game.tipT <= 0) el.tip.style.opacity = 0; }
}

/* ============================== input ============================== */
const keys = {};
const stick = { id: null, ox: 0, oy: 0, x: 0, y: 0 };
const stickEl = $('stick'), knob = $('knob');
addEventListener('keydown', e => {
  keys[e.code] = true;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyK') && !e.repeat) tryBoost();
  if ((e.code === 'KeyE' || e.code === 'KeyL' || e.code === 'KeyM') && !e.repeat) fireMissile();
  if ((e.code === 'Escape' || e.code === 'KeyP') && !e.repeat) { if (game.state === 'play') pauseGame(); else if (game.state === 'paused') resumeGame(); }
  if (e.code === 'Enter' && !e.repeat && (game.state === 'menu' || game.state === 'over')) startRun();
});
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; game.fireHeld = false; });
const touchLayer = $('touch');
addEventListener('pointerdown', e => {   // computer: click = lasers, right-click = missile, anywhere outside buttons
  if (e.pointerType !== 'mouse' || !document.body.classList.contains('desk') || game.state !== 'play' || e.target.closest('button, .screen')) return;
  if (e.button === 2) fireMissile(); else if (e.button === 0) game.fireHeld = true;
});
addEventListener('pointerup', e => { if (e.pointerType === 'mouse' && e.button === 0 && document.body.classList.contains('desk')) game.fireHeld = false; });
addEventListener('contextmenu', e => { if (game.state === 'play' || game.state === 'paused') e.preventDefault(); });
function useTouchUI() { if (document.body.classList.contains('desk')) document.body.classList.remove('desk'); }
if (onComputer() && !isTouch) document.body.classList.add('desk');
touchLayer.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse') { if (e.button === 2) fireMissile(); else game.fireHeld = true; return; }
  useTouchUI();
  if (stick.id !== null) return;
  stick.id = e.pointerId; stick.ox = e.clientX; stick.oy = e.clientY; stick.x = stick.y = 0;
  stickEl.style.left = e.clientX + 'px'; stickEl.style.top = e.clientY + 'px'; stickEl.classList.add('on'); knob.style.transform = '';
  $('stickHint').classList.add('hidden');
  try { touchLayer.setPointerCapture(e.pointerId); } catch {}
});
touchLayer.addEventListener('pointermove', e => {
  if (e.pointerId !== stick.id) return;
  let dx = e.clientX - stick.ox, dy = e.clientY - stick.oy; const m = Math.hypot(dx, dy), max = 56;
  if (m > max) { stick.ox += dx * (1 - max / m); stick.oy += dy * (1 - max / m); dx *= max / m; dy *= max / m; stickEl.style.left = stick.ox + 'px'; stickEl.style.top = stick.oy + 'px'; }
  const f = v => Math.sign(v) * Math.min(1, Math.pow(Math.abs(v), 1.15));
  stick.x = f(dx / max); stick.y = f(-dy / max);
  knob.style.transform = `translate(${dx}px,${dy}px)`;
});
const endStick = e => { if (e.pointerType === 'mouse') { if (e.button !== 2) game.fireHeld = false; return; } if (e.pointerId !== stick.id) return; stick.id = null; stick.x = stick.y = 0; stickEl.classList.remove('on'); };
touchLayer.addEventListener('pointerup', endStick); touchLayer.addEventListener('pointercancel', endStick);
touchLayer.addEventListener('contextmenu', e => e.preventDefault());
const fireBtn = $('fireBtn');
fireBtn.addEventListener('pointerdown', e => { e.preventDefault(); useTouchUI(); game.fireHeld = true; fireBtn.classList.add('on'); try { fireBtn.setPointerCapture(e.pointerId); } catch {} });
const fireUp = () => { game.fireHeld = false; fireBtn.classList.remove('on'); };
fireBtn.addEventListener('pointerup', fireUp); fireBtn.addEventListener('pointercancel', fireUp); fireBtn.addEventListener('lostpointercapture', fireUp);
$('boostBtn').addEventListener('pointerdown', e => { e.preventDefault(); tryBoost(); });
$('mslBtn').addEventListener('pointerdown', e => { e.preventDefault(); useTouchUI(); fireMissile(); });
function tryBoost() {
  if (game.state !== 'play' || game.boosting) return;
  if (game.boost < 0.25) { SFX.tink(); return; }
  game.boosting = true; SFX.boost(); vibrate(30); game.trauma = Math.min(1, game.trauma + 0.25);
  ring(game.s + 3, game.x, game.y, 6, [0.7, 0.9, 1], 0.4, game.speed);
}
function getInput() {
  const kx = (keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0);
  const ky = (keys.ArrowUp || keys.KeyW ? 1 : 0) - (keys.ArrowDown || keys.KeyS ? 1 : 0);
  const inv = settings.invert ? -1 : 1;
  const pull = clamp(-(stick.y + ky), 0, 1);   // stick pulled back = brake (and dive)
  return { x: clamp(stick.x + kx, -1, 1), y: clamp((stick.y + ky) * inv, -1, 1), brake: pull, fire: game.fireHeld || keys.Space || keys.KeyJ };
}

/* ============================== screens ============================== */
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
function show(id) { for (const s of ['menu', 'pause', 'over']) $(s).classList.toggle('hidden', s !== id); }
function hudVisible(v) {
  $('hudui').classList.toggle('hidden', !v); $('touch').classList.toggle('hidden', !v); $('pad').classList.toggle('hidden', !v);
  $('stickHint').classList.toggle('hidden', !v);
  if (!v) { stickEl.classList.remove('on'); stick.id = null; stick.x = stick.y = 0; fireUp(); el.skimL.style.opacity = el.skimR.style.opacity = 0; }
}
function refreshToggles() {
  const map = { Sound: 'sound', Music: 'music', Auto: 'auto', Invert: 'invert', Vibe: 'vibe' };
  for (const p of ['t', 'p']) for (const k in map) { const b = $(p + k); if (b) { b.classList.toggle('on', !!settings[map[k]]); b.setAttribute('aria-pressed', settings[map[k]] ? 'true' : 'false'); } }
}
for (const p of ['t', 'p']) {
  const bind = (k, key) => $(p + k)?.addEventListener('click', () => { settings[key] = !settings[key]; saveSettings(); refreshToggles(); audioInit(); setLevels(); });
  bind('Sound', 'sound'); bind('Music', 'music'); bind('Auto', 'auto'); bind('Invert', 'invert'); bind('Vibe', 'vibe');
}
function menuText() {
  const desk = document.body.classList.contains('desk');
  $('controlsTxt').innerHTML = (desk
    ? '<b>WASD / arrows</b> steer (<b>S</b>/<b>down</b> also brakes) · <b>Space</b>/<b>click</b> lasers · <b>E</b>/<b>right-click</b> missile · <b>Shift</b> boost · <b>P</b> pause'
    : '<b>Drag</b> on the left to steer, <b>pull back</b> to brake · hold <b>FIRE</b> · tap <b>MISSILE</b> · tap <b>BOOST</b>')
    + '<br>Lasers fire straight and drain the <b>laser bar</b>. Your 6 <b>homing missiles</b> lock on and can even blast through dark rock, towers and bridges. Shoot anything that <b>glows</b> with lasers. At each <b>power-up wall</b>, steer left or right to pick missiles, hull or laser power. Brushing the walls charges your boost.';
  const best = store.get(bestKey(), 0);
  $('bestTxt').textContent = best ? `BEST ON ${TRACK.label.toUpperCase()} ${best.toLocaleString('en-US')}` : '';
  document.querySelectorAll('.trk[data-t]').forEach(b => { b.classList.toggle('on', b.dataset.t === TRACK.id); b.setAttribute('aria-pressed', b.dataset.t === TRACK.id ? 'true' : 'false'); });
  document.querySelectorAll('.trk[data-mode]').forEach(b => { const on = b.dataset.mode === (settings.mode || 'infinite'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  document.querySelectorAll('.trk[data-diff]').forEach(b => { const on = b.dataset.diff === settings.diff; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  const bt = store.get(`time_${TRACK.id}_${settings.diff}`, 0);
  if (trackMode() && bt) $('bestTxt').textContent += ` · BEST TIME ${fmtTime(bt)}`;
}
let wakeLock = null;
async function requestWake() { try { wakeLock = await navigator.wakeLock?.request('screen'); } catch {} }
function releaseWake() { try { wakeLock?.release(); } catch {} wakeLock = null; }

function resetWorld() {
  clearObs(); clearBolts(); clearMissiles(); clearPickups(); clearPS(FX); clearPS(SMK); clearDebris(); popups.length = 0; game.timers.length = 0; game.warn.length = 0;
  for (const r of RINGS) r.m.visible = false;
}
function startRun() {
  audioInit(); setLevels(); MUSIC.play('track', true);
  resetWorld(); clearChunks();
  Object.assign(game, { state: 'play', s: 0, startS: 0, prevS: 0, x: 0, y: 0, vx: 0, vy: 0, hull: 100, boost: 0.25, boosting: false, boostMul: 1, brakeMul: 1, pts: 0, kills: 0,
    combo: 0, lastKill: -9, mult: 1, bestCombo: 0, topKmh: 0, lastHit: -9, fireCd: 0, energy: 100, energyLock: false, freeShots: 0, lastShot: -9, missiles: 6, mslCd: 0, nextPickup: 900, invuln: 0, lastHealthS: 0, freeze: 0, slow: 1, trauma: 0, nextSpawn: 650, biome: 0, zone: 0,
    deadT: 0, skimK: 0, scrape: 0, wasTouching: false, lock: null, snap: null, snapAt: -1, maxZone: 0, tipT: 7, lowAlarm: 0, fireHeld: false, runT: 0, wonT: 0, finishBonus: 0, won: false });
  removeFinishGate(); if (trackMode()) finishGate = makeFinishGate();
  game.speed = 160; ship.root.visible = true; cam.x = cam.y = 0; wingMissiles();
  show(null); hudVisible(true); updateChunks(0);
  const desk = document.body.classList.contains('desk');
  el.tip.innerHTML = desk ? '<b>WASD</b> steer · <b>Space</b>/click lasers · <b>E</b>/right-click homing missile · skim the walls, then <b>Shift</b> to boost'
    : '<b>Drag</b> to steer · hold <b>FIRE</b> · tap <b>MISSILE</b> to lock on · skim the walls, then tap <b>BOOST</b>';
  el.tip.style.opacity = 1;
  banner(BIOMES[0].name, (trackMode() ? 'TRACK · ' : '') + DIFF.label.toUpperCase() + ' · ZONE 1');
  try { history.pushState({ ff: 1 }, ''); } catch {}
  requestWake(); Q.n = 0; Q.sum = 0; Q.t = 0;
}
function pauseGame() {
  if (game.state !== 'play') return;
  game.state = 'paused'; show('pause'); hudVisible(false); $('hudui').classList.remove('hidden'); refreshToggles(); releaseWake(); MUSIC.hold();
}
function resumeGame() {
  if (game.state !== 'paused') return;
  game.state = 'play'; show(null); hudVisible(true); $('stickHint').classList.add('hidden'); requestWake(); MUSIC.resume();
  try { history.pushState({ ff: 1 }, ''); } catch {}
}
function toMenu() {
  removeFinishGate(); resetWorld(); clearChunks(); game.state = 'menu'; game.s = 0; game.x = game.y = game.vx = game.vy = 0; game.speed = 110; game.boostMul = 1;
  ship.root.visible = true; show('menu'); hudVisible(false); refreshToggles(); menuText(); releaseWake(); MUSIC.play('intro');
}
document.querySelectorAll('.trk[data-mode]').forEach(b => b.addEventListener('click', () => { settings.mode = b.dataset.mode; saveSettings(); menuText(); audioInit(); SFX.ui(); }));
document.querySelectorAll('.trk[data-diff]').forEach(b => b.addEventListener('click', () => {
  settings.diff = b.dataset.diff; DIFF = DIFFS[settings.diff]; saveSettings(); resetWorld(); clearChunks(); game.s = 0; updateChunks(0); menuText(); audioInit(); SFX.ui();
}));
document.querySelectorAll('.trk[data-t]').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.t === TRACK.id) return;
  setTrack(b.dataset.t); resetWorld(); clearChunks(); game.s = 0; updateChunks(0); menuText(); audioInit(); SFX.ui();
}));
$('playBtn').onclick = startRun; $('againBtn').onclick = startRun; $('restartBtn').onclick = startRun;
$('resumeBtn').onclick = resumeGame; $('pauseBtn').onclick = pauseGame; $('quitBtn').onclick = toMenu; $('menuBtn').onclick = toMenu;
$('shareBtn').onclick = () => share(true); $('shareMenuBtn').onclick = () => share(false);
addEventListener('popstate', () => { if (game.state === 'play') pauseGame(); });
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { pauseGame(); MUSIC.hold(); AU.ctx?.suspend?.(); }
  else { AU.ctx?.resume?.(); if (game.state === 'menu' || game.state === 'over') MUSIC.resume(); else if (game.state === 'play') { requestWake(); MUSIC.resume(); } }
});
function unlockAudio(e) {
  audioInit();
  if (e?.type === 'pointerdown' && e.target?.closest?.('#playBtn, #againBtn, #restartBtn, #tMusic, #pMusic')) return;
  if (e?.type === 'keydown' && e.code === 'Enter' && (game.state === 'menu' || game.state === 'over')) return;
  if (game.state === 'menu' && settings.music && (!MUSIC.intro || MUSIC.intro.paused)) MUSIC.play('intro');
}
addEventListener('pointerdown', unlockAudio, true);
addEventListener('keydown', unlockAudio, true);

let finishGate = null;
function makeFinishGate() {
  const g = new THREE.Group(), s = FINISH, W = halfW(s), top = 13;
  const c = document.createElement('canvas'); c.width = 512; c.height = 64; const x = c.getContext('2d');
  for (let i = 0; i < 32; i++) for (let j = 0; j < 4; j++) { x.fillStyle = (i + j) % 2 ? '#111' : '#fff'; x.fillRect(i * 16, j * 16, 16, 16); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const span = 2 * (halfX(top, W, 0) + 4);
  const beam = new THREE.Mesh(new THREE.BoxGeometry(span, 2.4, 1.2), new THREE.MeshBasicMaterial({ map: tex })); beam.position.y = top; g.add(beam);
  const postMat = new THREE.MeshStandardMaterial({ color: 0xff2b2b, emissive: 0x500000, roughness: 0.4 });
  for (const sd of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(1.4, top - FLOOR + 2, 1.4), postMat); p.position.set(sd * (halfX(0, W, 0) - 0.6), (top + FLOOR) / 2, 0); g.add(p); }
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(span, top - FLOOR), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.2, 0.5), transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  glow.position.y = (top + FLOOR) / 2; g.add(glow);
  wpos(s, 0, 0, g.position); scene.add(g); return g;
}
function removeFinishGate() { if (finishGate) { scene.remove(finishGate); finishGate = null; } }
function finishRun() {
  game.state = 'won'; game.wonT = 0; game.deathS = game.startS + FINISH; game.boosting = false; game.fireHeld = false; game.snapAt = 0.7;
  const t = game.runT; game.finishBonus = Math.round(5000 + clamp(game.hull, 0, 100) * 30 + Math.max(0, 240 - t) * 40);
  game.pts += game.finishBonus;
  banner('FINISH!', TRACK.label.toUpperCase() + ' · ' + DIFF.label.toUpperCase(), false, 2.6); SFX.finish(); vibrate([40, 30, 40, 30, 80]);
  const cols = [[1, 0.3, 0.2], [0.3, 0.8, 1], [1, 0.85, 0.3], [0.6, 1, 0.4]];
  for (let i = 0; i < 9; i++) game.timers.push({ t: game.t + 0.15 + i * 0.22, fn: () => {
    const s = game.s + R(30, 70), x = R(-10, 10), y = R(4, 12), cc = cols[i % 4];
    for (let k = 0; k < 60; k++) { const a = R(0, 6.28), v = R(12, 30); emit(FX, s, x, y, game.speed * 0.6, Math.cos(a) * v, Math.sin(a) * v, R(0.6, 1.1), 0.6, 0.1, 10, cc, [cc[0] * 0.6, cc[1] * 0.6, cc[2] * 0.6], 1, 1); }
    ring(s, x, y, 10, cc, 0.5, game.speed * 0.6); if (nearCam(s) > 0.2) SFX.boom(0.5, 0.5);
  } });
  releaseWake();
}
function zoneName(won) { const b = BIOMES[game.biome]; return `${TRACK.label.toUpperCase()} · ${trackMode() ? 'TRACK' : 'INFINITE'} · ${DIFF.label.toUpperCase()}${won ? '' : ' · ZONE ' + (game.maxZone + 1) + ' · ' + b.name}`; }
const fmtTime = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
function showOver(won = false) {
  game.state = 'over';
  const score = totalScore(), best = store.get(bestKey(), 0), isBest = score > best;
  if (isBest) store.set(bestKey(), score);
  const tKey = `time_${TRACK.id}_${settings.diff}`, bestT = store.get(tKey, 0), isBestT = won && (!bestT || game.runT < bestT);
  if (isBestT) store.set(tKey, game.runT);
  game.result = { score, dist: (game.deathS - game.startS) / 1000, top: Math.round(game.topKmh), kills: game.kills, combo: game.bestCombo, zone: zoneName(won), isBest,
    won, time: game.runT, bestT: isBestT ? game.runT : bestT, mode: trackMode() ? 'track' : 'infinite', diff: DIFF.label };
  $('overTitle').textContent = won ? 'FINISHED!' : 'WRECKED';
  $('overScore').textContent = score.toLocaleString('en-US');
  $('overZone').textContent = game.result.zone;
  $('newBest').classList.toggle('hidden', !isBest);
  const extra = trackMode() ? (won ? [['Time', fmtTime(game.runT) + (isBestT ? ' ★' : '')], ['Best time', fmtTime(game.result.bestT)], ['Finish bonus', '+' + game.finishBonus.toLocaleString('en-US')]] : [['Reached', game.result.dist.toFixed(2) + ' / ' + (FINISH / 1000).toFixed(1) + ' km']]) : [];
  $('overStats').innerHTML = [...extra, ['Distance', game.result.dist.toFixed(2) + ' km'], ['Top speed', game.result.top + ' km/h'], ['Targets destroyed', game.kills], ['Best combo', game.bestCombo + '×'], ['Best ever', Math.max(best, score).toLocaleString('en-US')]]
    .map(([a, b]) => `<span>${a}</span><b>${b}</b>`).join('');
  hudVisible(false); show('over'); MUSIC.duck(0.45);
  recap = buildRecap(game.result);
}

/* ============================== share ============================== */
let recap = null;
async function buildRecap(r) {
  try { await document.fonts.load("900 40px 'FF Display'"); } catch {}
  const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#0b2a52'); bg.addColorStop(1, '#030914'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  if (game.snap) {
    const sw = game.snap.width, sh = game.snap.height, ph = 760, sc = Math.max(W / sw, ph / sh);
    g.drawImage(game.snap, (W - sw * sc) / 2, (ph - sh * sc) / 2, sw * sc, sh * sc);
    const fade = g.createLinearGradient(0, ph * 0.45, 0, ph); fade.addColorStop(0, 'rgba(3,9,20,0)'); fade.addColorStop(1, 'rgba(3,9,20,1)');
    g.fillStyle = fade; g.fillRect(0, 0, W, ph + 2);
  }
  g.textAlign = 'center';
  const tg = g.createLinearGradient(0, 70, 0, 170); tg.addColorStop(0, '#ffffff'); tg.addColorStop(0.5, '#bff1ff'); tg.addColorStop(0.52, '#ff3b2b'); tg.addColorStop(1, '#ff8a3b');
  g.font = "900 112px 'FF Display', Impact, sans-serif"; g.shadowColor = 'rgba(0,0,0,.7)'; g.shadowBlur = 24; g.fillStyle = tg; g.fillText('FROSTFIRE', W / 2, 170); g.shadowBlur = 0;
  g.fillStyle = '#9fe9ff'; g.font = '600 34px system-ui, sans-serif'; g.fillText(r.zone, W / 2, 690);
  g.fillStyle = '#fff'; g.font = "900 150px 'FF Display', Impact, sans-serif"; g.shadowColor = 'rgba(255,70,40,.8)'; g.shadowBlur = 40; g.fillText(r.score.toLocaleString('en-US'), W / 2, 850); g.shadowBlur = 0;
  if (r.isBest) { g.fillStyle = '#ffd24a'; g.font = "900 36px 'FF Display', sans-serif"; g.fillText('★ NEW BEST ★', W / 2, 910); }
  const rows = [['DISTANCE', r.dist.toFixed(2) + ' km'], ['TOP SPEED', r.top + ' km/h'], ['TARGETS DESTROYED', String(r.kills)], ['BEST COMBO', r.combo + '×']];
  rows.forEach(([a, b], i) => {
    const y = 990 + i * 70; g.fillStyle = 'rgba(160,230,255,.12)'; g.fillRect(120, y - 46, W - 240, 60);
    g.textAlign = 'left'; g.fillStyle = '#bfe9ff'; g.font = '700 32px system-ui, sans-serif'; g.fillText(a, 150, y);
    g.textAlign = 'right'; g.fillStyle = '#fff'; g.font = "900 34px 'FF Display', sans-serif"; g.fillText(b, W - 150, y);
  });
  g.textAlign = 'center'; g.fillStyle = 'rgba(234,247,255,.8)'; g.font = '600 30px system-ui, sans-serif';
  g.fillText('Your turn → ' + GAME_URL.replace(/^https?:\/\//, ''), W / 2, H - 50);
  return new Promise(res => c.toBlob(b => res(b), 'image/png'));
}
async function share(withScore) {
  const r = game.result;
  const text = withScore && r
    ? (r.won ? `I finished the ${TRACK.label} track on ${r.diff} in ${fmtTime(r.time)} with ${r.score.toLocaleString('en-US')} points in Frostfire. Beat that: ${GAME_URL}`
      : `I blasted through ${r.dist.toFixed(1)} km of ${TRACK.place} (${r.diff}) at ${r.top} km/h and scored ${r.score.toLocaleString('en-US')} in Frostfire. Your turn: ${GAME_URL}`)
    : `Frostfire: fly a red starship at 1000 km/h through ice, river, desert and jungle canyons and laser everything. ${GAME_URL}`;
  const blob = withScore && recap ? await recap.catch(() => null) : null;
  const file = blob && new File([blob], 'frostfire-score.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Frostfire', text, url: GAME_URL });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text);
}
function sharePanel(file, text) {
  document.querySelector('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog');
  d.id = 'sharePanel'; d.setAttribute('aria-label', 'Share');
  d.innerHTML = `<header><h2>Share</h2><button type="button" data-a="close" aria-label="Close">✕</button></header>
    ${src ? `<img src="${src}" alt="Picture to share">` : ''}
    <textarea readonly rows="3" aria-label="Text to share"></textarea>
    <div>${src ? '<button type="button" data-a="img">Copy picture</button>' : ''}<button type="button" data-a="txt">Copy text + link</button>${src ? '<button type="button" data-a="save">Download picture</button>' : ''}${navigator.share ? '<button type="button" data-a="more">More…</button>' : ''}</div>
    <p role="status">${src ? 'Copy the picture and paste it (Ctrl+V, ⌘V on a Mac) into a chat or an email. Then do the same with the text and link.' : 'Copy the text and paste it into a chat or an email.'}</p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; };
  box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Picture copied. Now paste it into your chat.'); } catch { save(); say("The picture can't be copied here, so it was downloaded."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Text and link copied.'); } catch { box.select(); say('Text selected: press Ctrl+C to copy it.'); }
    if (a === 'save') { save(); say('Picture downloaded.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Frostfire', text, url: GAME_URL }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}

/* ============================== graphics quality ============================== */
let composer = null;
const Q = { level: 2, lock: location.hash === '#hq', n: 0, sum: 0, t: 0 };
function makeComposer() {
  try {
    const gl = renderer.getContext(), fl = gl.getExtension('EXT_color_buffer_float'), hf = gl.getExtension('EXT_color_buffer_half_float');
    if (!fl && !hf) return;
    const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: fl ? 4 : 0 });
    composer = new EffectComposer(renderer, rt);
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.4, 1.05));
    composer.addPass(new OutputPass());
  } catch { composer = null; }
}
function applyQuality(level) {
  Q.level = level; Q.n = 0; Q.sum = 0;
  pixelRatio = Math.min(devicePixelRatio || 1, level === 2 ? PR_MAX : level === 1 ? 1.25 : 1);
  renderer.setPixelRatio(pixelRatio);
  if (level >= 2 && !composer) makeComposer();
  ship.red.clearcoat = level >= 1 ? 1 : 0;
  renderer.setRenderTarget(null); renderer.setScissorTest(false);
  resize(); renderer.setViewport(0, 0, innerWidth, innerHeight);
}
function resizeParticles() {
  const sc = innerHeight * renderer.getPixelRatio() / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
  FX.mat.uniforms.scale.value = SMK.mat.uniforms.scale.value = sc;
}
function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
  if (composer) { composer.setPixelRatio(pixelRatio); composer.setSize(w, h); }
  hudPR = Math.min(2, devicePixelRatio || 1); hudW = w; hudH = h; hud.width = w * hudPR; hud.height = h * hudPR;
  resizeParticles();
}
addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 200));

// ?debug exposes the game state for automated playtests
if (/[?&]debug/.test(location.search)) window.ff = { game, obs, pickups, missiles, spawnGate, fireMissile, settings, setQuality: l => applyQuality(l) };

/* ============================== main loop ============================== */
function step(dt, rdt) {
  const st = game.state;
  game.t += dt;
  if (st === 'menu') {
    game.speed = 110; game.s += game.speed * dt;
    const W = halfW(game.s);
    game.x = Math.sin(game.t * 0.45) * W * 0.35; game.y = Math.sin(game.t * 0.31) * 2.5;
    game.vx = Math.cos(game.t * 0.45) * 0.45 * W * 0.35; game.vy = 0;
  } else if (st === 'play') {
    const inp = getInput();
    updateShip(dt, inp);
    if (game.state === 'play') {
      spawnAhead();
      game.lock = null;
      game.fireCd -= dt;
      updateEnergy(dt); game.mslCd -= dt;
      const autoOk = settings.auto && (game.freeShots > 0 || game.energy > 30) && !!aheadTarget();
      const wantFire = inp.fire || autoOk;
      if (wantFire && game.fireCd <= 0) game.fireCd = fire() ? LASER.rate : 0.25;
      shipCollisions();
      // zone changes + warnings
      const zi = zoneInfo(game.s), bi = zi.t > 0.5 ? zi.b : zi.a, zn = zi.t > 0.5 ? zi.zone + 1 : zi.zone;
      if (zn !== game.maxZone) { game.maxZone = zn; game.biome = bi; banner(BIOMES[bi].name, 'ZONE ' + (zn + 1)); SFX.zone(); }
      for (let i = game.warn.length - 1; i >= 0; i--) { const w = game.warn[i]; if (w.s - game.s < 560) { if (w.s > game.s) banner(w.text, '', true, 1.8); game.warn.splice(i, 1); } }
      if (game.hull < 30 && game.state === 'play') { game.lowAlarm -= dt; if (game.lowAlarm <= 0) { SFX.alarm(); game.lowAlarm = 1.1; } }
      if (game.t - game.lastKill > 2.6) game.mult = 1;
      game.runT += dt;
      if (trackMode() && game.s >= game.startS + FINISH) finishRun();
    }
  } else if (st === 'won') {   // victory lap: coast through the gate, then the results
    game.wonT += rdt; if (game.snapAt > 0) game.snapAt -= rdt;
    game.speed = lerp(game.speed, 120, 1 - Math.exp(-dt * 1.2)); game.boostMul = lerp(game.boostMul, 1, 1 - Math.exp(-dt * 2));
    game.vx *= 1 - Math.min(1, dt * 3); game.vy *= 1 - Math.min(1, dt * 3); game.x *= 1 - Math.min(1, dt * 1.5);
    game.y = lerp(game.y, 2, 1 - Math.exp(-dt * 1.5)); game.prevS = game.s; game.s += game.speed * dt;
    if (game.wonT > 2.8) showOver(true);
  } else if (st === 'dying') {
    game.deadT += rdt;
    game.slow = lerp(0.3, 1, clamp((game.deadT - 0.8) / 1.0, 0, 1));
    if (game.snapAt > 0) game.snapAt -= rdt;
    if (game.deadT > 2.4) showOver();
  }
  if (st !== 'paused') {
    for (let i = game.timers.length - 1; i >= 0; i--) if (game.timers[i].t <= game.t) { const f = game.timers[i].fn; game.timers.splice(i, 1); f(); }
    updateBolts(dt); updateMissiles(dt); updatePickups(dt); updateObs(dt);
    updatePS(FX, dt); updatePS(SMK, dt); updateDebris(dt); updateRings(dt); updateBoomLights(dt);
  }
  const vs = st === 'dying' || st === 'over' ? game.deathS : game.s;
  updateChunks(vs);
  updateEnv(vs, performance.now() / 1000);
  if (st !== 'dying' && st !== 'over') placeShip(dt || 0.0001);
  updateStreaks(dt);
  updateCamera(dt, rdt);
  setEngine(dt);
}
let last = performance.now();
function frame(now) {
  requestAnimationFrame(frame);
  const rdt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now;
  let dt = rdt;
  if (game.freeze > 0) { game.freeze -= rdt; dt *= 0.06; }
  dt *= game.slow;
  if (game.state === 'paused') dt = 0;
  step(dt, rdt);
  if (composer && Q.level >= 2) composer.render(); else renderer.render(scene, camera);
  if ((game.state === 'dying' || game.state === 'won') && game.snapAt <= 0 && !game.snap) {
    try { const c = document.createElement('canvas'), sc = Math.min(1, 1080 / renderer.domElement.width); c.width = Math.round(renderer.domElement.width * sc); c.height = Math.round(renderer.domElement.height * sc); c.getContext('2d').drawImage(renderer.domElement, 0, 0, c.width, c.height); game.snap = c; } catch { game.snap = null; }
  }
  drawHud(rdt); updateDomHud(rdt);
  // adapt quality to the device
  if (game.state === 'play' && !Q.lock) {
    Q.t += rdt;
    if (Q.t > 2) { Q.sum += Math.min(rdt, 0.045); Q.n++; if (Q.n >= 90) { const avg = Q.sum / Q.n; Q.slow = avg > 1 / 42 ? (Q.slow || 0) + 1 : 0; if (Q.slow >= 2 && Q.level > 0) { Q.slow = 0; applyQuality(Q.level - 1); } Q.n = 0; Q.sum = 0; } }
  }
}
setTrack(TRACK.id);
applyQuality(2);
refreshToggles(); menuText(); updateChunks(0); MUSIC.play('intro');
requestAnimationFrame(frame);
// for automated checks
window.__ff = { game, obs, fallingRock, setTrack, TRACKS, startRun, destroy, fire, BIOMES, toMenu, damage, die, applyQuality, SFX, AU, audioInit, MUSIC };
