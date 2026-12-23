// The ride itself: streams the country, moves the train, works the cameras and draws the frame.
import * as THREE from 'three';
import { U, applyHour } from './gfx.js';
import { createSky } from './sky.js';
import { createGround } from './ground.js';
import { createWater } from './water.js';
import { createTrees } from './trees.js';
import { createGrass } from './grass.js';
import { createShadows } from './shadow.js';
import { createTrain, CABIN } from './train.js';
import { createCabin } from './cabin.js';
import { createCatenary } from './catenary.js';
import { createChristmas } from './christmas.js';
import { createDream } from './dream.js';
import { createCameras } from './cameras.js';
import { createStreamer } from './streamer.js';
import { createWorld } from './line/world/world.js';
import { START_Z } from './line/world/config.js';
import { createOrigin } from './line/render/origin.js';
import { createTimeOfDay } from './line/render/timeofday.js';
import { create as createStructures } from './line/structures/index.js';
import { clamp, lerp, smoothstep } from './line/core/math.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
export const MAX_KMH = 320;

export async function createRide({ canvas, quality = 1, christmas = false, workerUrl = 'worker.js', start = {}, progress = () => {} }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: false });
  if (!renderer.capabilities.isWebGL2 && renderer.capabilities.isWebGL2 !== undefined) throw new Error('WebGL 2');
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x14110c, 1);
  renderer.info.autoReset = false;
  const scene = new THREE.Scene();
  scene.matrixWorldAutoUpdate = true;
  const camera = new THREE.PerspectiveCamera(40, 1, 0.3, 6000);

  const world = createWorld();
  const { track, terrain, layout } = world;
  const origin = createOrigin();
  const tod = createTimeOfDay({ start: start.time ?? 0.1, speed: start.daySpeed ?? 1 });
  const streamer = createStreamer(world, { url: workerUrl });
  progress(0.04, 'Laying the track');
  const s0 = start.s ?? track.sOfZ(START_Z);
  // the stretch we start in is worked on while textures are painted
  const texJobs = Promise.all([streamer.run('noise'), streamer.run('surf')]);
  streamer.setFocus(track.zOfS(s0));
  await wait(0);

  const tex2 = (data) => {
    const t = new THREE.DataTexture(data, 512, 512, THREE.RGBAFormat, THREE.UnsignedByteType);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
    return t;
  };
  const [noise, surf] = await texJobs;
  U.uNoise.value = tex2(noise.noise); U.uSlope.value = tex2(noise.normal);
  const arr = (data) => {
    const t = new THREE.DataArrayTexture(data, 512, 512, data.length / (512 * 512 * 4));
    t.format = THREE.RGBAFormat; t.type = THREE.UnsignedByteType; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true;
    return t;
  };
  progress(0.15, 'Waiting for the blossom'); await wait(0);
  applyHour(tod.params);

  const train = createTrain(scene, track);
  const cabin = createCabin(train);
  const sky = createSky(scene);
  const ground = createGround(scene, origin);
  const water = createWater(scene, origin, world);
  const trees = createTrees({ renderer, scene, origin, world });
  progress(0.3, 'Flooding the paddies'); await wait(0);
  const grass = createGrass(scene);
  const shadows = createShadows(renderer, scene, quality > 1 ? 2048 : 1536);
  const ctx = {
    scene, origin, world, camera, surf: { albedo: arr(surf.albedo), normal: arr(surf.normal) },
    atmosphere: { uniforms: { lamps: U.uLamps } },
    consist: { localToWorld: (i, x, y, z, out) => train.localToWorld(i, x, y, z, out), vehicles: train.vehicles },
  };
  const structures = createStructures(ctx);
  const catenary = createCatenary({ scene, origin, world, materials: ctx.materials, helpers: ctx.helpers });
  const xmas = createChristmas({ scene, origin, world, train, cabin, trees, helpers: ctx.helpers });
  const dream = createDream(scene, train);
  const cams = createCameras({ world, train });

  streamer.onChunk({
    add(d) { structures.addChunk(d); ground.add(d); grass.add(d); trees.add(d); d.terrain = null; },
    remove(i) { structures.removeChunk(i); ground.remove(i); grass.remove(i); trees.remove(i); },
  });
  streamer.onSegment({ add(seg, w) { structures.addSegment(seg); water.add(seg, w); }, remove(seg) { structures.removeSegment(seg); water.remove(seg); } });

  // ------------------------------------------------------------------ state
  const state = {
    s: s0, v: (start.kmh ?? 210) / 3.6, want: (start.kmh ?? 210) / 3.6, time: 0, shot: null, shotId: 'drone', shotTime: 0, cut: 0, rig: null,
    auto: false, next: 0, busy: false, level: -1, scale: 1, eye: 1, snap: true, valley: null, stall: 0, inside: 0, frames: 0, christmas, snow: christmas ? 1 : 0,
  };
  const out = { pos: new THREE.Vector3(), target: new THREE.Vector3(0, 0, 1), up: new THREE.Vector3(0, 1, 0), fov: 40, near: 0.3, roll: 0, shadow: { half: [26, 150], at: 0.9 }, held: false, free: false };
  const look = { yaw: 0, pitch: 0, zoom: 1, ty: 0, tp: 0, tz: 1, idle: 0 };
  const c = { side: -1, crowd: (...a) => trees.crowd(...a), get aspect() { return size.w / size.h; }, get s() { return state.s; }, get v() { return Math.max(1, state.v); }, opening: false };
  const frame = { dt: 0, cameraTrue: new THREE.Vector3(), camera, originZ: 0, jumped: true, interior: false, tunnelFactor: 0, clearPoles: null, dazzle: 0 };
  const size = { w: 1, h: 1, dpr: 1 };

  function applyQuality(level) {
    if (level === state.level) return;
    state.level = level;
    trees.settings.near = [38, 58, 78][level]; trees.settings.cast = [95, 150, 200][level]; trees.density = [0.6, 0.85, 1][level];
    grass.build(level); xmas.quality(level); dream.quality(level);
  }
  applyQuality(quality);

  function resize(w, h, dpr = window.devicePixelRatio || 1) {
    size.w = w; size.h = h; size.dpr = dpr;
    const most = [1.1, 1.6, 2][state.level];
    renderer.setPixelRatio(clamp(Math.min(dpr, most) * state.scale, 0.5, 3));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
  }

  resize(canvas.clientWidth || 1, canvas.clientHeight || 1);

  function cutTo(id, seg = null) {
    const shot = cams.shots[id];
    state.shot = shot; state.shotId = id; state.shotTime = 0; state.cut++; state.snap = true;
    look.yaw = look.pitch = look.ty = look.tp = 0; look.zoom = look.tz = 1;
    out.held = out.free = false; out.roll = 0; out.up.set(0, 1, 0);
    state.rig = shot.make(c, seg); c.opening = false;
    state.next = lerp(shot.secs[0], shot.secs[1], Math.random());
    frame.clearPoles = null;
    if (id === 'tunnel') { const z = terrain.tunnelSpan(seg)[1]; frame.clearPoles = [z - 8, z + 260]; }
    if (id === 'seat') cabin.sit(c.side ?? -1);
    cabin.show(id === 'seat' ? 'seat' : id === 'cab' ? 'cab' : '');
    frame.jumped = true;
    events.cut?.(id);
  }
  const events = {};

  /** Load the country round an arc position while the picture is covered, then stand the train there. */
  async function travel(s, behind = 450, ahead = 900) {
    state.busy = true;
    const z = track.zOfS(s);
    streamer.setFocus(z);
    while (!streamer.isReady(z, behind, ahead)) { streamer.apply(3); await wait(12); }
    state.s = s;
    settle();
    const q = structures.debug.queue, t0 = performance.now();
    while (q.length && performance.now() - t0 < 9000) { q.run(24, z); await wait(0); }
    state.busy = false;
  }
  function settle() {
    train.update(state.s, state.time, state.v, origin.z);
    origin.update(train.vehicles[0].position.z);
    frame.jumped = true; frame.cameraTrue.copy(train.vehicles[0].position); frame.originZ = origin.z;
    structures.onJump(frame);
  }

  /** Change camera. Viaducts, tunnels and stations are places: if none is coming up soon, we travel to the next. */
  async function show(id, { cover = async () => {}, uncover = () => {} } = {}) {
    const shot = cams.shots[id];
    if (!shot || state.busy) return;
    if (!shot.natural) { cutTo(id); return; }
    const { start: at, seg } = shot.natural(c), lead = at - state.s;
    if (lead > -c.v * 1.2 && lead < c.v * 3.5) { cutTo(id, seg); return; }
    state.busy = true;
    await cover(shot.label);
    await travel(at);
    cutTo(id, seg);
    draw(0);
    uncover();
  }

  function direct() {
    // set pieces are taken when the line brings them up; otherwise a fresh angle every few seconds
    for (const id of ['tunnel', 'bridge', 'station']) {
      if (state.shotId === id || (id === 'station' && Math.random() < 0.985)) continue;
      const { start: at, seg } = cams.shots[id].natural(c), lead = at - state.s;
      if (Math.abs(lead) < c.v * 0.12 && state.shotTime > 2.5) { cutTo(id, seg); return; }
    }
    if (state.shotTime < state.next) return;
    if (state.rig.end && state.s < state.rig.end) return;
    const dark = lineDark(state.s + c.v * 3) || lineDark(state.s);
    const pool = (dark ? ['seat', 'cab'] : ['drone', 'drone', 'track', 'track', 'seat', 'cab']).filter((id) => id !== state.shotId && cams.shots[id].fits(c));
    cutTo(pool[Math.floor(Math.random() * pool.length)] ?? 'seat');
  }
  const lineDark = (s) => terrain.lineStateAt(track.zOfS(s)).tunnel;

  const eyeP = new THREE.Vector3(), eyeT = new THREE.Vector3(), q = new THREE.Quaternion(), fwd = new THREE.Vector3(), nearC = new THREE.Vector3(), farC = new THREE.Vector3(), E = new THREE.Euler(0, 0, 0, 'YXZ');

  function aim(dt) {
    look.idle += dt;
    const k = 1 - Math.exp(-dt * 9);
    if (look.idle > 5 && !out.held) { look.ty *= 1 - k * 0.12; look.tp *= 1 - k * 0.12; }
    look.yaw += (look.ty - look.yaw) * k; look.pitch += (look.tp - look.pitch) * k; look.zoom += (look.tz - look.zoom) * k;
    state.rig.update(c, state.shotTime, dt, out, look);
    const a = size.w / size.h;
    // a tall phone screen takes a taller view, so the train keeps its place in the country
    const base = THREE.MathUtils.degToRad(out.fov), kf = Math.pow(1.78 / Math.min(a, 2.2), a < 1.78 ? (state.shotId === 'cab' ? 0.36 : 0.5) : 1) * (out.free ? 1 / look.zoom : 1);
    camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(base / 2) * kf));
    camera.near = out.near; camera.far = out.near < 0.2 ? 4200 : 6000;
    camera.updateProjectionMatrix();
    eyeP.copy(out.pos); eyeT.copy(out.target); eyeP.z -= origin.z; eyeT.z -= origin.z;
    camera.position.copy(eyeP); camera.up.copy(out.up); camera.lookAt(eyeT);
    if (out.free && (look.yaw || look.pitch)) { E.setFromQuaternion(camera.quaternion); E.y -= look.yaw * 0.8; E.x = clamp(E.x + look.pitch * 0.8, -1.3, 1.3); camera.quaternion.setFromEuler(E); }
    if (out.roll) camera.rotateZ(out.roll);
    camera.updateMatrixWorld(); camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    frame.cameraTrue.copy(out.pos);
  }

  function draw(dt) {
    train.update(state.s, state.time, state.v, origin.z);
    const trainZ = train.vehicles[0].position.z;
    if (origin.update(trainZ)) train.update(state.s, state.time, state.v, origin.z);
    aim(dt);
    const cam = frame.cameraTrue, inside = cams.inBore(cam);
    state.inside = inside;
    if (tod.wantsNewDay && inside > 0.9) tod.newDay();
    const p = tod.params;
    applyHour(p, state.snow);
    U.uTime.value = state.time;
    const base = track.Y(trainZ) - 33;
    state.valley = state.valley === null || frame.jumped ? base : state.valley + (base - state.valley) * (1 - Math.exp(-dt * 0.4));
    U.uValB.value = state.valley; U.uHaze.value = 1 - inside * 0.9;

    // the eye opens in the dark of a bore and is dazzled for a moment on the way out
    const interior = state.shotId === 'seat';
    const target = interior ? 1.12 + inside * 0.7 : 1 + inside * 2.4;
    state.eye = state.snap ? target : state.eye + (target - state.eye) * (1 - Math.exp(-dt / (target > state.eye ? 0.9 : 0.55)));
    state.snap = false;
    renderer.toneMappingExposure = p.exposure * state.eye;

    frame.dt = dt; frame.originZ = origin.z; frame.interior = interior; frame.tunnelFactor = inside;
    structures.update(frame);
    U.uInside.value = smoothstep(0, 0.06, inside);

    // lamps and the light they throw
    const bore = train.vehicles[0].position.z > U.uTunIn.value + origin.z && train.vehicles[0].position.z < U.uTunOut.value + origin.z ? 1 : 0;
    const lamps = Math.max(p.lamps, bore * 0.8, state.snow * 0.35);
    train.shared.uBeam.value += (lamps - train.shared.uBeam.value) * (dt ? 1 - Math.exp(-dt * 4) : 1);
    U.uHeadOn.value = train.shared.uBeam.value * 0.75;
    U.uHeadDir.value.set(0, -0.045, 1).normalize().applyQuaternion(train.vehicles[0].quaternion);
    const camBore = interior ? inside : 0;
    cabin.uniforms.uLight.value = 0.2 + 0.2 * Math.max(p.lamps, camBore);
    train.shared.uHz.value = horizonHere(trainZ);

    // fine detail nobody can see from a moving train is left to the bigger machines
    if (state.frames % 24 === 0) for (const o of scene.children) if (o.name === 'rail-fittings' || o.name === 'ballast-grit-far' || o.name === 'ballast-toe-far') o.layers[state.level > 1 ? 'enable' : 'disable'](0);
    catenary.update(cam.z, origin.z, frame.jumped);
    xmas.update(frame, { dt, snow: state.snow, time: state.time, s: state.s, v: state.v, shot: state.shotId, shotTime: state.shotTime, side: c.side ?? -1, cam, inside });
    dream.update(frame, { dt, shot: state.shotId, v: state.v, snow: state.snow, lamps: p.lamps, land: state.valley + 33 - 4 });
    sky.update(dt, cam, camera, size.h * renderer.getPixelRatio(), state.cut, size.w / size.h, state.shotId === 'seat' ? c.side ?? -1 : 0, p.t);
    const X = track.X(cam.z);
    grass.update(cam, camera, origin.z, X, cam.y - track.Y(cam.z) < 60 && inside < 0.5);

    // shadow maps: one on what the lens is looking at, one on the country round it
    camera.getWorldDirection(fwd);
    const sh = out.shadow, d = out.pos.distanceTo(out.target);
    if (sh.train !== undefined) nearC.copy(train.vehicles[sh.train].group.position).setY(train.vehicles[sh.train].group.position.y + 2).addScaledVector(q.set(0, 0, 0, 1) && fwd, 0).add(tmp.set(0.4, 0, 3).applyQuaternion(train.vehicles[sh.train].quaternion));
    else nearC.copy(camera.position).addScaledVector(fwd, Math.min(d, sh.half[0] * 1.1) * sh.at);
    if (state.shotId === 'drone' || state.shotId === 'tunnel' || state.shotId === 'bridge') nearC.lerpVectors(camera.position, eyeT, Math.min(1, sh.at));
    farC.copy(camera.position).addScaledVector(fwd, sh.half[1] * 0.7);
    if (state.shotId === 'bridge') farC.copy(eyeT);
    tmp.copy(farC); tmp.z += origin.z;
    trees.update(cam, tmp, camera, origin.z, frame.jumped);
    renderer.info.reset();
    shadows.render({ centre: nearC, half: sh.half[0] }, (state.frames & 1) === 0 || frame.jumped || state.level > 1 ? { centre: farC, half: sh.half[1] } : null);
    renderer.render(scene, camera);
    frame.jumped = false;
    state.frames++;
  }
  const tmp = new THREE.Vector3();

  let hzAt = -1e9, hz0 = -1, hz1 = -1;
  function horizonHere(z) {
    if (Math.abs(z - hzAt) > 25) { hz0 = hzAt < -1e8 ? ctx.helpers.horizonTan(track.X(z), track.Y(z) + 2, z) : hz1; hz1 = ctx.helpers.horizonTan(track.X(z + 25), track.Y(z + 25) + 2, z + 25); if (Math.abs(z - hzAt) > 60) hz0 = hz1; hzAt = z; }
    return lerp(hz0, hz1, clamp((z - hzAt) / 25, 0, 1));
  }

  let focusClock = 0;
  function step(dt) {
    if (state.busy) return;
    dt = Math.min(dt, 0.08);
    state.time += dt;
    const dv = state.want - state.v;
    state.v += clamp(dv, -dt * 9, dt * 6);
    // never outrun the country
    const z = track.zOfS(state.s);
    if (state.v > 0.5 && !streamer.isReady(z, 0, 260 + state.v * 1.2)) { state.stall = Math.min(1, state.stall + dt * 2); } else state.stall = Math.max(0, state.stall - dt);
    state.s += state.v * (1 - state.stall * 0.97) * dt;
    state.shotTime += dt;
    const winter = state.christmas ? 1 : 0;
    if (state.snow !== winter) { state.snow = clamp(state.snow + Math.sign(winter - state.snow) * dt / 2.6, 0, 1); }
    tod.update(dt);
    if ((focusClock -= dt) < 0) { focusClock = 0.3; streamer.setFocus(track.zOfS(state.s)); }
    streamer.apply(1);
    if (state.auto) direct();
    else if (state.rig.end && state.s > state.rig.end) cutTo('drone');
    draw(dt);
  }

  // ------------------------------------------------------------------ the first stretch
  {
    const z = track.zOfS(s0), [a, b] = [Math.floor((z - 260) / 200), Math.floor((z + 1000) / 200)], total = b - a + 1;
    let placed = 0;
    while (!streamer.isReady(z, 260, 1000)) {
      placed += streamer.apply(2);
      progress(0.35 + 0.5 * Math.min(1, placed / (total + 3)), 'Raising the viaducts');
      await wait(10);
    }
  }
  progress(0.9, 'Boarding'); await wait(0);
  settle();
  { const q = structures.debug.queue; while (q.length) { q.run(30, track.zOfS(s0)); await wait(0); } }
  c.opening = !start.shot;
  cutTo(start.shot && cams.shots[start.shot] && !cams.shots[start.shot].natural ? start.shot : 'drone');

  progress(0.95, 'Boarding');
  // build every shader before the curtain goes up
  draw(0);
  try { await Promise.race([renderer.compileAsync(scene, camera), wait(9000)]); } catch {}
  progress(1, 'Ready');

  return {
    renderer, scene, camera, state, tod, look, train, cabin, world, cams, events, frame, out, c, streamer, structures,
    step, draw, show, cutTo, travel, resize, applyQuality, settle,
    xmas,
    /** Christmas on or off; `now` skips the snowfall that brings it in. */
    setChristmas(on, now) { state.christmas = !!on; if (now) state.snow = on ? 1 : 0; },
    setScale(x) { state.scale = x; resize(size.w, size.h, size.dpr); },
    nextStation() { const z = track.zOfS(state.s), g = layout.nextOfType('town', z); return { name: g.town.name, kanji: g.town.kanji, metres: track.sOfZ(g.town.z) - state.s }; },
    inTunnel: () => lineDark(state.s - 40),
    onBridge: () => { const st = terrain.lineStateAt(track.zOfS(state.s - 60)); return st.bridge; },
    place: () => layout.segmentAt(track.zOfS(state.s)).type,
    CABIN,
  };
}
