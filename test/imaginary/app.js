if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

const APP = 'imaginary';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const installed = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;
void installed;

const $ = id => document.getElementById(id);
const canvas = $('game');
const ctx = canvas.getContext('2d');
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

const HEROES = {
  lampy: { id: 'lampy', name: 'Lampy', sex: 'M', art: 'art/lampy.png', skill: 'Cloud' },
  angel: { id: 'angel', name: 'Angel', sex: 'M', art: 'art/angel.png', skill: 'Shield' },
  flyer: { id: 'flyer', name: 'Flyer', sex: 'F', art: 'art/flyer.png', skill: 'Wind' },
};

const TILE = { VOID: 0, GRASS: 1, DIRT: 2, WATER: 3, TREE: 4, WALL: 5, RUIN: 6, GATE: 7, SHIP: 8, KEYTREE: 9, DOOR: 10, STONE: 11, PATH: 12 };

const imgs = {};
let heroPick = store.get('hero', 'lampy');
let muted = store.get('muted', false);
let vibeOn = store.get('vibe', true);
let audioCtx = null;
let recap = null;
let lastResult = null;

let W = 0, H = 0, dpr = 1;
let mode = 'title'; // title pick story play pause end
let area = 'village';
let map = [], mw = 0, mh = 0;
let player, foes, shots, bits, drops, trees;
let cam = { x: 0, y: 0 };
let keysGot = 0, keysNeed = 3, doorOpen = false, score = 0, kills = 0;
let ship = null;
let hint = '';
let lastT = 0;
let stick = { x: 0, y: 0, id: null };
let holdAtk = false, holdSkill = false;
let pausedFrom = 'play';
let wakeLock = null;

function show(id) {
  for (const s of document.querySelectorAll('.screen')) s.classList.toggle('on', s.id === id);
}
function setPlayUi(on) {
  $('hud').classList.toggle('on', on);
  $('pad').classList.toggle('on', on);
}
function say(t) { hint = t; $('msg').textContent = t; }
function buzz(ms) { if (vibeOn) try { navigator.vibrate?.(ms); } catch {} }

function audio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
}
function beep(freq, dur, delay = 0, type = 'square', vol = 0.05) {
  if (muted || !audioCtx) return;
  const t = audioCtx.currentTime + delay;
  const o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g); g.connect(audioCtx.destination); o.start(t); o.stop(t + dur);
}

function loadImages() {
  return Promise.all(['lampy', 'angel', 'flyer', 'key'].map(n => new Promise(res => {
    const im = new Image(); im.onload = () => { imgs[n] = im; res(); }; im.onerror = res; im.src = 'art/' + n + '.png';
  })));
}

function resize() {
  dpr = Math.min(devicePixelRatio || 1, 2);
  W = canvas.clientWidth; H = canvas.clientHeight;
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
addEventListener('resize', resize);

/* -------------------- maps -------------------- */
function blank(w, h, fill) { return Array.from({ length: h }, () => Array(w).fill(fill)); }
function put(m, x, y, t) { if (m[y] && m[y][x] !== undefined) m[y][x] = t; }
function rect(m, x, y, w, h, t) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(m, x + i, y + j, t); }

function villageMap() {
  const w = 16, h = 14, m = blank(w, h, TILE.DIRT);
  rect(m, 0, 0, w, 1, TILE.WALL); rect(m, 0, h - 1, w, 1, TILE.WALL);
  rect(m, 0, 0, 1, h, TILE.WALL); rect(m, w - 1, 0, 1, h, TILE.WALL);
  rect(m, 3, 2, 3, 2, TILE.RUIN); rect(m, 9, 10, 3, 2, TILE.RUIN); rect(m, 4, 10, 2, 2, TILE.RUIN);
  for (let x = 2; x <= 14; x++) put(m, x, 7, TILE.PATH);
  for (let y = 2; y <= 7; y++) put(m, 14, y, TILE.PATH);
  put(m, 14, 1, TILE.GATE); put(m, 13, 1, TILE.GATE); put(m, 14, 2, TILE.GATE); put(m, 12, 1, TILE.GATE);
  return { m, w, h, spawn: { x: 2.5, y: 7.4 }, foes: [] };
}
function jungleMap() {
  const w = 22, h = 18, m = blank(w, h, TILE.GRASS);
  rect(m, 0, 0, w, 1, TILE.TREE); rect(m, 0, h - 1, w, 1, TILE.TREE);
  rect(m, 0, 0, 1, h, TILE.TREE); rect(m, w - 1, 0, 1, h, TILE.TREE);
  for (const [x, y] of [[4, 3], [5, 3], [8, 5], [12, 2], [15, 4], [3, 12], [7, 14], [11, 11], [16, 13], [18, 8], [9, 8], [13, 15]]) put(m, x, y, TILE.TREE);
  for (let x = 2; x < 20; x++) { put(m, x, 6, TILE.WATER); put(m, x, 7, TILE.WATER); }
  put(m, 10, 6, TILE.PATH); put(m, 10, 7, TILE.PATH); put(m, 11, 6, TILE.PATH); put(m, 11, 7, TILE.PATH);
  for (let x = 2; x < 20; x++) { put(m, x, 12, TILE.WATER); }
  put(m, 5, 12, TILE.PATH); put(m, 16, 12, TILE.PATH);
  for (let y = 2; y < 17; y++) { put(m, 18, y, TILE.PATH); put(m, 19, y, TILE.PATH); put(m, 20, y, TILE.PATH); }
  for (let x = 2; x < 21; x++) put(m, x, 16, TILE.PATH);
  put(m, 19, 16, TILE.SHIP); put(m, 19, 15, TILE.SHIP); put(m, 18, 16, TILE.SHIP); put(m, 20, 16, TILE.SHIP);
  const foes = [
    { k: 'gorilla', x: 6.5, y: 3.5 }, { k: 'cheetah', x: 14.2, y: 4.2 },
    { k: 'gorilla', x: 8.4, y: 9.5 }, { k: 'cheetah', x: 15.5, y: 10.2 },
    { k: 'gorilla', x: 12.2, y: 14.4 }, { k: 'cheetah', x: 4.8, y: 15.1 },
    { k: 'cheetah', x: 18.2, y: 14.6 },
  ];
  return { m, w, h, spawn: { x: 2.4, y: 2.6 }, foes };
}
function castleMap() {
  const w = 20, h = 18, m = blank(w, h, TILE.STONE);
  rect(m, 0, 0, w, 1, TILE.WALL); rect(m, 0, h - 1, w, 1, TILE.WALL);
  rect(m, 0, 0, 1, h, TILE.WALL); rect(m, w - 1, 0, 1, h, TILE.WALL);
  put(m, 4, 4, TILE.KEYTREE); put(m, 15, 5, TILE.KEYTREE); put(m, 6, 12, TILE.KEYTREE); put(m, 14, 13, TILE.KEYTREE);
  rect(m, 8, 8, 4, 1, TILE.WALL); put(m, 10, 8, TILE.DOOR);
  rect(m, 7, 1, 6, 1, TILE.WALL);
  const foes = [
    { k: 'soldier', x: 5.2, y: 7.2 }, { k: 'soldier', x: 14.4, y: 8.1 }, { k: 'soldier', x: 9.5, y: 14.2 },
    { k: 'ratB', x: 8.2, y: 4.4 }, { k: 'ratA', x: 12.5, y: 3.6 },
  ];
  return { m, w, h, spawn: { x: 2.6, y: 15.2 }, foes };
}
function throneMap() {
  const w = 16, h = 14, m = blank(w, h, TILE.STONE);
  rect(m, 0, 0, w, 1, TILE.WALL); rect(m, 0, h - 1, w, 1, TILE.WALL);
  rect(m, 0, 0, 1, h, TILE.WALL); rect(m, w - 1, 0, 1, h, TILE.WALL);
  const foes = [
    { k: 'ratC', x: 5.4, y: 5.2 }, { k: 'ratC', x: 8.0, y: 4.4 }, { k: 'ratC', x: 10.6, y: 5.2 },
    { k: 'key', x: 8.0, y: 2.8 },
  ];
  return { m, w, h, spawn: { x: 8.0, y: 11.4 }, foes };
}

function nearKind(kind, r) {
  for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) {
    if (map[y][x] === kind && Math.hypot(player.x - (x + 0.5), player.y - (y + 0.5)) < r) return true;
  }
  return false;
}
function tileAtSafeWater() {
  // If a jump ends over the river, keep the tile walkable until the hero steps off.
  return !(player && tileAt(player.x, player.y) === TILE.WATER);
}
function tileAt(x, y) {
  const ix = Math.floor(x), iy = Math.floor(y);
  if (iy < 0 || ix < 0 || iy >= mh || ix >= mw) return TILE.WALL;
  return map[iy][ix];
}
function solid(t, jumping) {
  if (t === TILE.WATER) return !jumping && tileAtSafeWater();
  return t === TILE.TREE || t === TILE.WALL || t === TILE.RUIN || t === TILE.KEYTREE || (t === TILE.DOOR && !doorOpen);
}

function makeFoe(spec) {
  const table = {
    gorilla: { hp: 5, spd: 1.15, dmg: 1, r: 0.42, rate: 0.9 },
    cheetah: { hp: 3, spd: 2.15, dmg: 1, r: 0.34, rate: 0.7 },
    soldier: { hp: 4, spd: 1.35, dmg: 1, r: 0.36, rate: 0.8 },
    ratA: { hp: 8, spd: 1.55, dmg: 2, r: 0.4, rate: 0.65 },
    ratB: { hp: 6, spd: 1.7, dmg: 1, r: 0.36, rate: 0.6 },
    ratC: { hp: 7, spd: 1.85, dmg: 2, r: 0.36, rate: 0.55 },
    key: { hp: 22, spd: 1.05, dmg: 1, r: 0.46, rate: 1.15 },
  };
  const s = table[spec.k];
  return { ...spec, ...s, max: s.hp, cd: 0.4, burn: 0, kx: 0, ky: 0, dead: false, flash: 0 };
}

function loadArea(name) {
  area = name;
  doorOpen = name === 'throne';
  const pack = name === 'village' ? villageMap() : name === 'jungle' ? jungleMap() : name === 'castle' ? castleMap() : throneMap();
  map = pack.m; mw = pack.w; mh = pack.h;
  foes = pack.foes.map(makeFoe);
  shots = []; bits = []; drops = [];
  trees = [];
  for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) if (map[y][x] === TILE.KEYTREE) trees.push({ x, y, left: 2 });
  player.x = pack.spawn.x; player.y = pack.spawn.y; player.vx = 0; player.vy = 0;
  player.jump = 0; player.inv = 0.6;
  ship = null;
  const labels = { village: 'Village', jungle: 'Jungle', castle: 'Castle', throne: 'Key\'s hall' };
  $('areaChip').textContent = labels[name] || name;
  if (name === 'village') { $('useBtn').textContent = 'Jump'; say('The village is ruined. Walk to the gold gate.'); }
  if (name === 'jungle') { $('useBtn').textContent = 'Jump'; say('Gorillas and cheetahs ahead. Jump the rivers. Find the spaceship.'); }
  if (name === 'castle') {
    $('useBtn').textContent = 'Kick';
    say('Soldiers guard the castle. Kick a key tree, then open the door. Keys: ' + keysGot + '/' + keysNeed);
  }
  if (name === 'throne') {
    $('useBtn').textContent = 'Jump';
    say('Class C twins protect Key. Beat them, then Key.');
  }
  cam.x = player.x; cam.y = player.y;
}

function startShip() {
  area = 'ship';
  ship = {
    x: 0, y: 0, hp: player.hp, torp: 5, dist: 0, need: 24, spawn: 0.4, laser: 0, hurt: 0,
    foes: [], shots: [], booms: [],
  };
  player.hp = Math.max(player.hp, 4);
  $('areaChip').textContent = 'Spaceship';
  $('useBtn').textContent = 'Bomb';
  say('You are driving. Lasers are unlimited. You have 5 torpedoes.');
}

function startRun() {
  const h = HEROES[heroPick] || HEROES.lampy;
  player = {
    hero: h.id, x: 0, y: 0, vx: 0, vy: 0, hp: 8, max: 8, face: 1,
    atk: 0, skill: 0, jump: 0, inv: 0, cloud: true, cloudT: 0, shield: false, burn: 0,
  };
  keysGot = 0; doorOpen = false; score = 0; kills = 0;
  $('useBtn').textContent = 'Jump';
  loadArea('village');
  mode = 'play';
  show('');
  setPlayUi(true);
  history.pushState({ imaginary: 1 }, '');
  keepAwake();
  updateHud();
}

function updateHud() {
  if (!player) return;
  const hp = area === 'ship' && ship ? ship.hp : player.hp;
  const extra = area === 'ship' && ship ? ' · Torp ' + ship.torp : area === 'castle' || area === 'throne' ? ' · Keys ' + keysGot : '';
  const cloud = player.hero === 'lampy' ? (player.cloud ? ' · Cloud ready' : ' · Cloud ' + Math.ceil(player.cloudT) + 's') : '';
  $('hpChip').textContent = HEROES[player.hero].name + '  ' + hp + '/' + player.max + extra + cloud;
}

/* -------------------- combat -------------------- */
function nearestFoe(maxD) {
  let best = null, bd = maxD;
  for (const f of foes) {
    if (f.dead) continue;
    const d = Math.hypot(f.x - player.x, f.y - player.y);
    if (d < bd) { bd = d; best = f; }
  }
  return best;
}
function hurtFoe(f, dmg, burn) {
  if (f.dead) return;
  f.hp -= dmg; f.flash = 0.12;
  if (burn) f.burn = Math.max(f.burn, 2.2);
  if (f.hp <= 0) {
    f.dead = true; kills++; score += f.k === 'key' ? 500 : f.k.startsWith('rat') ? 80 : 40;
    beep(220, 0.12, 0, 'sawtooth', 0.04);
    if (f.k === 'key') winGame();
  }
}
function splash(x, y, r, dmg, burn) {
  for (const f of foes) if (!f.dead && Math.hypot(f.x - x, f.y - y) <= r) hurtFoe(f, dmg, burn);
  bits.push({ t: 'ring', x, y, r, life: 0.28, c: burn ? '#ffe56a' : '#ffd27a' });
}
function hurtPlayer(dmg) {
  if (player.inv > 0) return;
  if (player.hero === 'lampy' && player.cloud) {
    player.cloud = false; player.cloudT = 5; player.inv = 0.45;
    say('The cloud soaked the hit. It recharges in 5 seconds.');
    beep(520, 0.1, 0, 'sine', 0.05); buzz(12); updateHud(); return;
  }
  if (player.hero === 'angel' && player.shield) dmg = Math.max(0, dmg - 2) || 0;
  if (dmg <= 0) { player.inv = 0.2; beep(300, 0.06, 0, 'triangle', 0.04); return; }
  player.hp -= dmg; player.inv = 0.7; buzz(18); beep(140, 0.14, 0, 'sawtooth', 0.05);
  if (area === 'ship' && ship) ship.hp = player.hp;
  updateHud();
  if (player.hp <= 0) loseGame();
}

function doAttack() {
  if (mode !== 'play' || !player) return;
  if (area === 'ship') { shipFire(); return; }
  if (player.atk > 0) return;
  const h = player.hero;
  if (h === 'lampy') {
    player.atk = 0.38;
    const t = nearestFoe(4.2);
    const ang = t ? Math.atan2(t.y - player.y, t.x - player.x) : (player.face > 0 ? 0 : Math.PI);
    shots.push({ k: 'bolt', x: player.x, y: player.y, vx: Math.cos(ang) * 7.2, vy: Math.sin(ang) * 7.2, life: 0.7, dmg: 2, splash: 1.15, burn: true });
    beep(880, 0.08, 0, 'sawtooth', 0.04);
  } else if (h === 'angel') {
    player.atk = 0.34;
    const t = nearestFoe(4.6);
    const ang = t ? Math.atan2(t.y - player.y, t.x - player.x) : (player.face > 0 ? 0 : Math.PI);
    shots.push({ k: 'crown', x: player.x, y: player.y, vx: Math.cos(ang) * 6.4, vy: Math.sin(ang) * 6.4, life: 0.85, dmg: 2, splash: 0, burn: false });
    beep(640, 0.07, 0, 'triangle', 0.04);
  } else {
    const t = nearestFoe(1.55);
    if (t) {
      player.atk = 0.32;
      splash(player.x + (t.x - player.x) * 0.4, player.y + (t.y - player.y) * 0.4, 1.2, 2, false);
      beep(300, 0.06, 0, 'square', 0.04);
    } else {
      player.atk = 0.4;
      const t2 = nearestFoe(5);
      const ang = t2 ? Math.atan2(t2.y - player.y, t2.x - player.x) : (player.face > 0 ? 0 : Math.PI);
      shots.push({ k: 'wind', x: player.x, y: player.y, vx: Math.cos(ang) * 5.2, vy: Math.sin(ang) * 5.2, life: 0.7, dmg: 1, splash: 0.9, burn: false, push: true });
      beep(420, 0.1, 0, 'sine', 0.04);
    }
  }
}
function doSkill(on) {
  if (!player || mode !== 'play') return;
  if (player.hero === 'angel') {
    player.shield = !!on;
    if (on) say('Wings tucked. The shield is up.');
  } else if (player.hero === 'flyer' && on) {
    doAttack();
  } else if (player.hero === 'lampy' && on) {
    say(player.cloud ? 'The cloud is ready and will soak the next hit.' : 'Cloud recharging: ' + Math.ceil(player.cloudT) + 's');
  }
}
function doUse() {
  if (mode !== 'play' || !player) return;
  if (area === 'ship') { shipTorp(); return; }
  // kick key tree
  if (area === 'castle') {
    for (const tr of trees) {
      if (tr.left > 0 && Math.hypot(player.x - (tr.x + 0.5), player.y - (tr.y + 0.5)) < 1.7) {
        tr.left--; keysGot++; score += 25;
        drops.push({ x: tr.x + 0.5, y: tr.y + 0.8, life: 8 });
        beep(500, 0.08, 0, 'triangle', 0.05); buzz(10);
        say('Keys fell from the tree. Keys: ' + keysGot + '/' + keysNeed);
        updateHud();
        return;
      }
    }
    if (tileAt(player.x, player.y) === TILE.DOOR || Math.hypot(player.x - 10.5, player.y - 8.5) < 1.7) {
      if (keysGot >= keysNeed) {
        doorOpen = true; say('The door opens. Key is inside.');
        loadAreaKeep();
      } else say('The door needs ' + keysNeed + ' keys. Kick the trees. You have ' + keysGot + '.');
      return;
    }
  }
  if (player.jump <= 0) {
    player.jump = 0.7; beep(360, 0.06, 0, 'sine', 0.03);
  }
}
function loadAreaKeep() {
  const hp = player.hp;
  loadArea('throne');
  player.hp = hp;
  updateHud();
}

function shipFire() {
  if (!ship || ship.laser > 0) return;
  ship.laser = 0.12;
  ship.shots.push({ x: ship.x, y: ship.y - 18, vy: -420, r: 4, foe: false, dmg: 1 });
  beep(760, 0.04, 0, 'square', 0.03);
}
function shipTorp() {
  if (!ship || ship.torp <= 0) { say('No torpedoes left.'); return; }
  ship.torp--;
  ship.shots.push({ x: ship.x, y: ship.y - 20, vy: -260, r: 7, foe: false, dmg: 3, torp: true });
  beep(180, 0.12, 0, 'sawtooth', 0.05);
  say('Torpedo away. Left: ' + ship.torp);
  updateHud();
}

/* -------------------- update -------------------- */
function blocked(nx, ny, jumping) {
  const r = 0.28;
  for (const [dx, dy] of [[-r, -r], [r, -r], [-r, r], [r, r], [0, 0]]) {
    if (solid(tileAt(nx + dx, ny + dy), jumping)) return true;
  }
  return false;
}

function updateWorld(dt) {
  player.atk = Math.max(0, player.atk - dt);
  player.inv = Math.max(0, player.inv - dt);
  player.jump = Math.max(0, player.jump - dt);
  if (player.hero === 'lampy' && !player.cloud) {
    player.cloudT -= dt;
    if (player.cloudT <= 0) { player.cloud = true; player.cloudT = 0; say('The cloud is ready again.'); }
  }
  if (holdAtk) doAttack();

  let mx = stick.x, my = stick.y;
  if (keys.l) mx -= 1; if (keys.r) mx += 1; if (keys.u) my -= 1; if (keys.d) my += 1;
  const mag = Math.hypot(mx, my);
  if (mag > 1) { mx /= mag; my /= mag; }
  const spd = (player.shield ? 2.1 : 3.1) * (player.jump > 0 ? 1.35 : 1);
  // Stick up walks toward the top of the isometric view.
  const wx = mx + my;
  const wy = my - mx;
  const wmag = Math.hypot(wx, wy) || 1;
  const dx = mag ? (wx / wmag) * spd * dt * Math.min(1, mag) : 0;
  const dy = mag ? (wy / wmag) * spd * dt * Math.min(1, mag) : 0;
  if (Math.abs(mx) > 0.15) player.face = mx > 0 ? 1 : -1;
  const jumping = player.jump > 0;
  if (!blocked(player.x + dx, player.y, jumping)) player.x += dx;
  if (!blocked(player.x, player.y + dy, jumping)) player.y += dy;

  const standing = tileAt(player.x, player.y);
  if (area === 'village' && nearKind(TILE.GATE, 1.35)) {
    loadArea('jungle'); updateHud(); return;
  }
  if (area === 'jungle' && nearKind(TILE.SHIP, 1.15)) {
    startShip(); updateHud(); return;
  }

  for (const s of shots) {
    s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt;
    for (const f of foes) {
      if (f.dead) continue;
      if (Math.hypot(f.x - s.x, f.y - s.y) < f.r + 0.22) {
        if (s.splash) splash(s.x, s.y, s.splash, s.dmg, s.burn);
        else hurtFoe(f, s.dmg, s.burn);
        if (s.push) { f.kx += Math.sign(s.vx) * 2.4; f.ky += Math.sign(s.vy) * 2.4; }
        s.life = 0; break;
      }
    }
  }
  shots = shots.filter(s => s.life > 0);

  for (const f of foes) {
    if (f.dead) continue;
    f.flash = Math.max(0, f.flash - dt);
    if (f.burn > 0) { f.burn -= dt; f.hp -= dt * 0.7; if (f.hp <= 0) hurtFoe(f, 0.1, false); }
    f.cd -= dt;
    const d = Math.hypot(player.x - f.x, player.y - f.y);
    let tx = player.x - f.x, ty = player.y - f.y;
    const n = Math.hypot(tx, ty) || 1;
    const aggro = f.k === 'key' ? 9 : 6.5;
    if (d < aggro) {
      const step = f.spd * dt;
      const nx = f.x + tx / n * step + f.kx * dt, ny = f.y + ty / n * step + f.ky * dt;
      if (!solid(tileAt(nx, f.y), false) && tileAt(nx, f.y) !== TILE.WATER) f.x = nx;
      if (!solid(tileAt(f.x, ny), false) && tileAt(f.x, ny) !== TILE.WATER) f.y = ny;
    }
    f.kx *= 0.86; f.ky *= 0.86;
    if (f.k === 'key' && f.cd <= 0 && d < 7) {
      f.cd = f.rate;
      const ang = Math.atan2(player.y - f.y, player.x - f.x);
      shots.push({ k: 'keyshot', foe: true, x: f.x, y: f.y, vx: Math.cos(ang) * 3.6, vy: Math.sin(ang) * 3.6, life: 1.6, dmg: 1, splash: 1.05 });
      beep(240, 0.08, 0, 'square', 0.04);
    } else if (d < f.r + 0.38 && f.cd <= 0 && f.k !== 'key') {
      f.cd = f.rate; hurtPlayer(f.dmg);
    } else if (f.k === 'key' && d < f.r + 0.4 && f.cd <= 0) {
      f.cd = 0.8; hurtPlayer(1);
    }
  }
  for (const s of shots) {
    if (!s.foe) continue;
    if (Math.hypot(s.x - player.x, s.y - player.y) < 0.4) {
      splashPlayer(s); s.life = 0;
    }
  }
  shots = shots.filter(s => s.life > 0);
  bits.forEach(b => b.life -= dt); bits = bits.filter(b => b.life > 0);
  drops.forEach(d => d.life -= dt); drops = drops.filter(d => d.life > 0);

  cam.x += (player.x - cam.x) * Math.min(1, dt * 6);
  cam.y += (player.y - cam.y) * Math.min(1, dt * 6);
  updateHud();
}
function splashPlayer(s) {
  hurtPlayer(s.dmg);
  bits.push({ t: 'ring', x: player.x, y: player.y, r: s.splash || 0.6, life: 0.25, c: '#ffb347' });
  beep(160, 0.1, 0, 'sawtooth', 0.05);
}

function updateShip(dt) {
  ship.hurt = Math.max(0, ship.hurt - dt);
  ship.laser = Math.max(0, ship.laser - dt);
  ship.dist += dt * (holdAtk ? 1.15 : 1);
  let mx = stick.x, my = stick.y;
  if (keys.l) mx -= 1; if (keys.r) mx += 1; if (keys.u) my -= 1; if (keys.d) my += 1;
  ship.x = clamp(ship.x + mx * 220 * dt, 36, W - 36);
  ship.y = clamp(ship.y + my * 180 * dt, H * 0.45, H - 90);
  if (holdAtk) shipFire();
  ship.spawn -= dt;
  if (ship.spawn <= 0) {
    ship.spawn = 0.7 + Math.random() * 0.55;
    const kind = Math.random() < 0.45 ? 'alien' : 'ufo';
    ship.foes.push({ kind, x: 40 + Math.random() * (W - 80), y: -20, hp: kind === 'ufo' ? 3 : 2, vy: 70 + Math.random() * 50, cd: 0.6 });
  }
  for (const f of ship.foes) {
    f.y += f.vy * dt; f.cd -= dt;
    if (f.cd <= 0 && f.y > 0) {
      f.cd = 1.1;
      ship.shots.push({ x: f.x, y: f.y + 10, vy: 180, r: 4, foe: true, dmg: 1 });
    }
    if (Math.hypot(f.x - ship.x, f.y - ship.y) < 28) { hurtPlayer(1); ship.hp = player.hp; f.hp = 0; }
  }
  for (const s of ship.shots) {
    s.y += s.vy * dt;
    if (!s.foe) {
      for (const f of ship.foes) {
        if (f.hp > 0 && Math.hypot(f.x - s.x, f.y - s.y) < 22) {
          f.hp -= s.dmg; s.dead = true;
          if (s.torp) {
            ship.booms.push({ x: s.x, y: s.y, life: 0.3 });
            for (const g of ship.foes) if (Math.hypot(g.x - s.x, g.y - s.y) < 70) g.hp -= 3;
          }
          if (f.hp <= 0) { kills++; score += 30; }
          break;
        }
      }
    } else if (Math.hypot(s.x - ship.x, s.y - ship.y) < 22 && ship.hurt <= 0) {
      ship.hurt = 0.6; hurtPlayer(s.dmg); ship.hp = player.hp; s.dead = true;
    }
  }
  ship.foes = ship.foes.filter(f => f.hp > 0 && f.y < H + 30);
  ship.shots = ship.shots.filter(s => !s.dead && s.y > -20 && s.y < H + 20);
  ship.booms.forEach(b => b.life -= dt); ship.booms = ship.booms.filter(b => b.life > 0);
  if (player.hp <= 0) return;
  if (ship.dist >= ship.need) {
    player.hp = Math.max(2, player.hp);
    $('useBtn').textContent = 'Jump';
    loadArea('castle');
    say('The ship lands by the castle. Find keys and open the door.');
    updateHud();
  } else {
    say('Flight ' + Math.min(100, Math.floor(ship.dist / ship.need * 100)) + '%  ·  purple aliens and enemy ships');
    updateHud();
  }
}
function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

/* -------------------- draw -------------------- */
function iso(x, y) {
  const tw = Math.min(62, W / 7.4), th = tw * 0.5;
  return {
    x: (x - y) * tw / 2 + W / 2 - (cam.x - cam.y) * tw / 2,
    y: (x + y) * th / 2 + H * 0.38 - (cam.x + cam.y) * th / 2,
    tw, th,
  };
}
function diamond(p, tw, th, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(p.x, p.y - th / 2); ctx.lineTo(p.x + tw / 2, p.y); ctx.lineTo(p.x, p.y + th / 2); ctx.lineTo(p.x - tw / 2, p.y); ctx.closePath();
  ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
}
function tileColor(t, x, y) {
  if (t === TILE.GRASS) return (x + y) % 2 ? '#3faf4a' : '#49c255';
  if (t === TILE.DIRT) return (x + y) % 2 ? '#8a6a42' : '#97764c';
  if (t === TILE.WATER) return (x + y) % 2 ? '#2f86d6' : '#3a97ea';
  if (t === TILE.PATH) return '#c2a36a';
  if (t === TILE.STONE) return (x + y) % 2 ? '#7d7a86' : '#8b8794';
  if (t === TILE.GATE) return '#f0b429';
  if (t === TILE.SHIP) return '#d9dde8';
  if (t === TILE.DOOR) return doorOpen ? '#6b4423' : '#4a2c14';
  return '#5a5348';
}
function drawSprite(name, x, y, h, flip) {
  const im = imgs[name]; if (!im) return;
  const w = h * (im.width / im.height);
  ctx.save();
  ctx.translate(x, y);
  if (flip) ctx.scale(-1, 1);
  ctx.drawImage(im, -w / 2, -h, w, h);
  ctx.restore();
}
function drawFoe(f, p) {
  const x = p.x, y = p.y;
  ctx.save();
  ctx.translate(x, y);
  if (f.flash) ctx.globalAlpha = 0.55;
  if (f.k === 'key') {
    drawSprite('key', 0, 10, Math.min(120, p.tw * 2.2), false);
  } else if (f.k === 'gorilla') {
    ctx.fillStyle = '#6b4a2b'; ctx.beginPath(); ctx.ellipse(0, -10, 16, 18, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#3b2716'; ctx.beginPath(); ctx.arc(-10, -16, 6, 0, 7); ctx.arc(10, -16, 6, 0, 7); ctx.fill();
    ctx.fillStyle = '#f2d2a2'; ctx.beginPath(); ctx.ellipse(0, -6, 8, 7, 0, 0, 7); ctx.fill();
  } else if (f.k === 'cheetah') {
    ctx.fillStyle = '#e0b13a'; ctx.beginPath(); ctx.ellipse(0, -8, 18, 10, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#3a2a10'; for (const [a, b] of [[-8, -10], [2, -6], [8, -11], [-2, -12]]) { ctx.beginPath(); ctx.arc(a, b, 2, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#e0b13a'; ctx.beginPath(); ctx.arc(14, -12, 6, 0, 7); ctx.fill();
  } else if (f.k === 'soldier') {
    ctx.fillStyle = '#5d6b78'; ctx.fillRect(-8, -24, 16, 22);
    ctx.fillStyle = '#c9b08a'; ctx.beginPath(); ctx.arc(0, -28, 7, 0, 7); ctx.fill();
    ctx.fillStyle = '#d0d5dc'; ctx.fillRect(-10, -22, 20, 6);
  } else {
    const red = f.k === 'ratA';
    ctx.fillStyle = red ? '#c43333' : '#1a1a1a';
    ctx.beginPath(); ctx.ellipse(0, -10, 13, 12, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(-8, -20, 5, 0, 7); ctx.arc(8, -20, 5, 0, 7); ctx.fill();
    ctx.fillStyle = '#f2d2a2'; ctx.beginPath(); ctx.arc(0, -8, 3, 0, 7); ctx.fill();
    ctx.strokeStyle = red ? '#eee' : f.k === 'ratB' ? '#444' : '#ddd';
    ctx.lineWidth = 3;
    if (f.k === 'ratA') { ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(-22, -18); ctx.moveTo(14, -8); ctx.lineTo(22, -18); ctx.stroke(); }
    if (f.k === 'ratB') { ctx.beginPath(); ctx.moveTo(-12, -6); ctx.lineTo(-20, 2); ctx.moveTo(12, -6); ctx.lineTo(20, 2); ctx.stroke(); }
  }
  // hp pip
  ctx.fillStyle = '#0008'; ctx.fillRect(-12, -34, 24, 4);
  ctx.fillStyle = '#7dffa0'; ctx.fillRect(-12, -34, 24 * Math.max(0, f.hp / f.max), 4);
  ctx.restore();
}

function drawWorld() {
  const sky = area === 'castle' || area === 'throne' ? ['#2a2438', '#4a3d58'] : area === 'village' ? ['#c9844a', '#6a8f4e'] : ['#7ec8ef', '#3faf4a'];
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, sky[0]); g.addColorStop(1, sky[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  const order = [];
  for (let y = 0; y < mh; y++) for (let x = 0; x < mw; x++) order.push({ x, y, z: x + y, tile: map[y][x] });
  order.sort((a, b) => a.z - b.z);
  for (const c of order) {
    const p = iso(c.x + 0.5, c.y + 0.5);
    if (p.x < -80 || p.x > W + 80 || p.y < -80 || p.y > H + 80) continue;
    diamond(p, p.tw, p.th, tileColor(c.tile, c.x, c.y), 'rgba(0,0,0,.08)');
    if (c.tile === TILE.TREE || c.tile === TILE.KEYTREE) {
      ctx.fillStyle = '#6a4320'; ctx.fillRect(p.x - 4, p.y - 22, 8, 18);
      ctx.fillStyle = c.tile === TILE.KEYTREE ? '#2f9a3a' : '#1f7a32';
      ctx.beginPath(); ctx.arc(p.x, p.y - 30, 16, 0, 7); ctx.fill();
      if (c.tile === TILE.KEYTREE) { ctx.fillStyle = '#f0b429'; ctx.fillRect(p.x - 3, p.y - 34, 6, 8); }
    }
    if (c.tile === TILE.WALL || c.tile === TILE.RUIN) {
      ctx.fillStyle = c.tile === TILE.RUIN ? '#6d5a4a' : '#5c5664';
      ctx.fillRect(p.x - p.tw * 0.28, p.y - 22, p.tw * 0.56, 22);
    }
    if (c.tile === TILE.DOOR && !doorOpen) {
      ctx.fillStyle = '#3a2412'; ctx.fillRect(p.x - 10, p.y - 28, 20, 26);
      ctx.fillStyle = '#f0b429'; ctx.beginPath(); ctx.arc(p.x + 5, p.y - 14, 2, 0, 7); ctx.fill();
    }
    if (c.tile === TILE.GATE) {
      ctx.fillStyle = '#ffe08a'; ctx.fillRect(p.x - 8, p.y - 26, 16, 22);
      ctx.fillStyle = '#8a5a10'; ctx.fillRect(p.x - 4, p.y - 18, 8, 14);
    }
    if (c.tile === TILE.SHIP) {
      ctx.fillStyle = '#cfd6e6'; ctx.beginPath(); ctx.ellipse(p.x, p.y - 8, 18, 8, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#7ad0ff'; ctx.fillRect(p.x - 4, p.y - 16, 8, 8);
    }
  }
  const folk = [];
  for (const f of foes) if (!f.dead) folk.push({ z: f.x + f.y, f });
  folk.push({ z: player.x + player.y, hero: true });
  folk.sort((a, b) => a.z - b.z);
  for (const it of folk) {
    if (it.hero) {
      const p = iso(player.x, player.y);
      ctx.fillStyle = 'rgba(0,0,0,.22)'; ctx.beginPath(); ctx.ellipse(p.x, p.y + 4, 16, 6, 0, 0, 7); ctx.fill();
      const hop = player.jump > 0 ? Math.sin((0.42 - player.jump) / 0.42 * Math.PI) * 18 : 0;
      if (player.inv > 0 && Math.floor(player.inv * 12) % 2) ctx.globalAlpha = 0.45;
      drawSprite(player.hero, p.x, p.y + 6 - hop, Math.min(78, p.tw * 1.45), player.face < 0);
      ctx.globalAlpha = 1;
      if (player.hero === 'lampy' && player.cloud) drawSprite('lampy', p.x + 28, p.y - 30, 28, false);
      if (player.shield) { ctx.strokeStyle = '#fff6c2'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(p.x, p.y - 24, 26, 30, 0, 0, 7); ctx.stroke(); }
    } else drawFoe(it.f, iso(it.f.x, it.f.y));
  }
  for (const s of shots) {
    const p = iso(s.x, s.y);
    if (s.k === 'bolt') { ctx.strokeStyle = '#fff36a'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(p.x - 6, p.y - 10); ctx.lineTo(p.x + 4, p.y - 18); ctx.lineTo(p.x - 2, p.y - 8); ctx.stroke(); }
    else if (s.k === 'crown') { ctx.fillStyle = '#f0b429'; ctx.beginPath(); ctx.arc(p.x, p.y - 12, 6, 0, 7); ctx.fill(); }
    else if (s.k === 'wind') { ctx.strokeStyle = '#dff6ff'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y - 10, 10, 0.2, 2.4); ctx.stroke(); }
    else { ctx.fillStyle = '#f0b429'; ctx.fillRect(p.x - 3, p.y - 16, 6, 10); }
  }
  for (const b of bits) {
    const p = iso(b.x, b.y);
    ctx.strokeStyle = b.c; ctx.globalAlpha = Math.max(0, b.life * 3); ctx.beginPath(); ctx.arc(p.x, p.y - 8, 10 + (0.3 - b.life) * 40, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
  }
}

function drawShip() {
  ctx.fillStyle = '#12081f'; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#fff';
  for (let i = 0; i < 40; i++) ctx.fillRect((i * 97 + ship.dist * 40) % W, (i * 53 + ship.dist * 80) % H, 2, 2);
  if (!ship.x) { ship.x = W / 2; ship.y = H - 120; }
  // hero ship
  ctx.fillStyle = '#dfe7f5'; ctx.beginPath(); ctx.moveTo(ship.x, ship.y - 26); ctx.lineTo(ship.x + 20, ship.y + 16); ctx.lineTo(ship.x - 20, ship.y + 16); ctx.closePath(); ctx.fill();
  drawSprite(player.hero, ship.x, ship.y + 8, 36, false);
  for (const f of ship.foes) {
    if (f.kind === 'alien') {
      ctx.fillStyle = '#9b4dff'; ctx.beginPath(); ctx.ellipse(f.x, f.y, 14, 16, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#1a0828'; ctx.beginPath(); ctx.arc(f.x - 4, f.y - 2, 3, 0, 7); ctx.arc(f.x + 4, f.y - 2, 3, 0, 7); ctx.fill();
    } else {
      ctx.fillStyle = '#6d3bbd'; ctx.beginPath(); ctx.ellipse(f.x, f.y, 22, 10, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#c9a6ff'; ctx.beginPath(); ctx.ellipse(f.x, f.y - 6, 10, 6, 0, 0, 7); ctx.fill();
    }
  }
  for (const s of ship.shots) {
    ctx.fillStyle = s.foe ? '#ff6ad5' : s.torp ? '#ffb347' : '#9ef0ff';
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7); ctx.fill();
  }
  for (const b of ship.booms) {
    ctx.strokeStyle = '#ffb347'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(b.x, b.y, 20 + (0.3 - b.life) * 80, 0, 7); ctx.stroke();
  }
}

function drawTitleBg() {
  ctx.fillStyle = '#16351f'; ctx.fillRect(0, 0, W, H);
  const names = ['lampy', 'angel', 'flyer', 'key'];
  names.forEach((n, i) => {
    const x = W * (0.18 + i * 0.22), y = H * 0.78;
    drawSprite(n, x, y, Math.min(160, H * 0.28), false);
  });
}

function frame(t) {
  const dt = Math.min(0.033, lastT ? (t - lastT) / 1000 : 0.016);
  lastT = t;
  if (mode === 'play') {
    if (area === 'ship') updateShip(dt); else updateWorld(dt);
  }
  if (mode === 'play' || mode === 'pause') {
    if (area === 'ship') drawShip(); else drawWorld();
  } else drawTitleBg();
  requestAnimationFrame(frame);
}

/* -------------------- end screens + share -------------------- */
function winGame() {
  mode = 'end'; setPlayUi(false);
  lastResult = { win: true, hero: HEROES[player.hero].name, score, kills };
  $('endTitle').textContent = 'Key is beaten';
  $('endText').textContent = HEROES[player.hero].name + ' got revenge. Score ' + score + '. Foes stopped: ' + kills + '.';
  $('endArt').src = HEROES[player.hero].art;
  recap = buildRecap(lastResult);
  show('end');
  beep(660, 0.12); beep(880, 0.16, 0.12);
}
function loseGame() {
  mode = 'end'; setPlayUi(false);
  lastResult = { win: false, hero: HEROES[player.hero].name, score, kills, area };
  $('endTitle').textContent = 'Knocked out';
  $('endText').textContent = HEROES[player.hero].name + ' fell in the ' + area + '. Score ' + score + '.';
  $('endArt').src = 'art/key.png';
  recap = buildRecap(lastResult);
  show('end');
}
function buildRecap(info) {
  const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1350;
  const c = cv.getContext('2d');
  c.fillStyle = '#16351f'; c.fillRect(0, 0, 1080, 1350);
  c.fillStyle = '#f0b429'; c.font = '800 84px system-ui, sans-serif'; c.textAlign = 'center';
  c.fillText('IMAGINARY', 540, 140);
  c.fillStyle = '#fff8e8'; c.font = '700 42px system-ui, sans-serif';
  c.fillText(info.win ? 'Key is beaten' : 'The chase goes on', 540, 220);
  const pic = imgs[info.win ? (heroPick) : 'key'];
  if (pic) c.drawImage(pic, 340, 280, 400, 400 * pic.height / pic.width);
  c.font = '700 40px system-ui, sans-serif';
  c.fillText(info.hero + '  ·  score ' + info.score, 540, 980);
  c.font = '600 32px system-ui, sans-serif';
  c.fillText('Foes stopped: ' + info.kills, 540, 1040);
  c.fillStyle = '#f0b429'; c.font = '700 30px system-ui, sans-serif';
  c.fillText(GAME_URL.replace(/^https?:\/\//, ''), 540, 1260);
  return new Promise(res => cv.toBlob(res, 'image/png'));
}
async function share() {
  const info = lastResult || { win: false, hero: 'a hero', score: 0 };
  const text = (info.win ? 'I beat Key as ' : 'I played Imaginary as ') + info.hero + '. Score ' + info.score + '. Your turn: ' + GAME_URL;
  const blob = recap ? await recap.catch(() => null) : null;
  const file = blob && new File([blob], 'imaginary-score.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Imaginary', text, url: GAME_URL });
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
    <p role="status">${src ? 'Copy the picture and paste it into a chat or an email. Then do the same with the text and link.' : 'Copy the text and paste it into a chat or an email.'}</p>`;
  const box = d.querySelector('textarea'), sayS = t => { d.querySelector('[role=status]').textContent = t; };
  box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); sayS('Picture copied. Now paste it into your chat.'); } catch { save(); sayS("The picture can't be copied here, so it was downloaded."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); sayS('Text and link copied.'); } catch { box.select(); sayS('Text selected: press Ctrl+C to copy it.'); }
    if (a === 'save') { save(); sayS('Picture downloaded.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Imaginary', text, url: GAME_URL }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}

/* -------------------- input -------------------- */
const keys = { l: 0, r: 0, u: 0, d: 0 };
addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.l = 1;
  if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.r = 1;
  if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keys.u = 1;
  if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keys.d = 1;
  if (e.key === ' ' || e.key === 'j' || e.key === 'J') { e.preventDefault(); holdAtk = true; doAttack(); }
  if (e.key === 'k' || e.key === 'K') doSkill(true);
  if (e.key === 'l' || e.key === 'L') doUse();
  if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') togglePause();
});
addEventListener('keyup', e => {
  if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') keys.l = 0;
  if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') keys.r = 0;
  if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') keys.u = 0;
  if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') keys.d = 0;
  if (e.key === ' ' || e.key === 'j' || e.key === 'J') holdAtk = false;
  if (e.key === 'k' || e.key === 'K') doSkill(false);
});

const stickEl = $('stick'), knob = $('knob');
function stickAt(cx, cy) {
  const r = stickEl.getBoundingClientRect();
  let x = cx - (r.left + r.width / 2), y = cy - (r.top + r.height / 2);
  const m = Math.hypot(x, y), max = 42;
  if (m > max) { x = x / m * max; y = y / m * max; }
  knob.style.transform = `translate(${x}px,${y}px)`;
  stick.x = x / max; stick.y = y / max;
}
stickEl.addEventListener('pointerdown', e => { stick.id = e.pointerId; stickEl.setPointerCapture(e.pointerId); stickAt(e.clientX, e.clientY); audio(); });
stickEl.addEventListener('pointermove', e => { if (stick.id === e.pointerId) stickAt(e.clientX, e.clientY); });
function stickEnd(e) { if (stick.id === e.pointerId) { stick.id = null; stick.x = stick.y = 0; knob.style.transform = ''; } }
stickEl.addEventListener('pointerup', stickEnd); stickEl.addEventListener('pointercancel', stickEnd);

$('atkBtn').addEventListener('pointerdown', e => { e.preventDefault(); holdAtk = true; audio(); doAttack(); });
$('atkBtn').addEventListener('pointerup', () => holdAtk = false);
$('atkBtn').addEventListener('pointercancel', () => holdAtk = false);
$('skillBtn').addEventListener('pointerdown', e => { e.preventDefault(); audio(); doSkill(true); });
$('skillBtn').addEventListener('pointerup', () => doSkill(false));
$('useBtn').addEventListener('pointerdown', e => { e.preventDefault(); audio(); doUse(); });

function togglePause() {
  if (mode === 'play') { pausedFrom = 'play'; mode = 'pause'; show('pause'); setPlayUi(false); }
  else if (mode === 'pause') { mode = 'play'; show(''); setPlayUi(true); }
}
$('pauseBtn').onclick = () => togglePause();
$('resumeBtn').onclick = () => togglePause();
$('quitBtn').onclick = () => { mode = 'title'; show('title'); setPlayUi(false); };
$('muteBtn').onclick = () => { muted = !muted; store.set('muted', muted); $('muteBtn').textContent = muted ? 'Muted' : 'Sound'; };
$('muteBtn').textContent = muted ? 'Muted' : 'Sound';

$('playBtn').onclick = () => { audio(); mode = 'pick'; show('pick'); refreshPick(); };
$('backBtn').onclick = () => { mode = 'title'; show('title'); };
$('goBtn').onclick = () => {
  audio(); store.set('hero', heroPick);
  $('storyArt').src = HEROES[heroPick].art;
  mode = 'story'; show('story');
};
$('storyBtn').onclick = () => { audio(); startRun(); };
$('againBtn').onclick = () => { mode = 'pick'; show('pick'); refreshPick(); };
$('shareBtn').onclick = () => share();
document.querySelectorAll('.hero').forEach(b => b.onclick = () => { heroPick = b.dataset.hero; refreshPick(); });
function refreshPick() {
  document.querySelectorAll('.hero').forEach(b => b.classList.toggle('pick', b.dataset.hero === heroPick));
  $('skillBtn').textContent = (HEROES[heroPick] || HEROES.lampy).skill;
}

addEventListener('popstate', () => { if (mode === 'play') togglePause(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') keepAwake(); });
async function keepAwake() { try { wakeLock = await navigator.wakeLock?.request('screen'); } catch {} }

refreshPick();
resize();
loadImages().then(() => requestAnimationFrame(frame));
