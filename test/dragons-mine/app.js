if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All games in the repo share one localStorage, so every key gets this app's prefix.
const APP = 'dragons-mine';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};

const installed = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;

// ---- Constants ----
const ROOMS = 9;         // 0 = Dragon start, 4 = Miners start, 8 = Exit
const START_ROOM = 4;
const EXIT_ROOM = 8;
const COLORS = ['#38d9f5', '#ff5c93', '#52e58a', '#b57cff'];
const DEFAULT_NAMES = ['Miner 1', 'Miner 2', 'Miner 3', 'Miner 4'];

// ---- Bespoke Illustrated SVG Artwork ----
const ART = {
  goldCoin: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 15L9 6L16 5L20 12L17 19L8 19Z" fill="#ffd95e" stroke="#854d06" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M9 6L12 12L16 5M12 12L17 19M12 12L5 15" stroke="#fff6cc" stroke-width="1.2" opacity=".7"/>
  </svg>`,

  dragonToken: `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
    <defs>
      <linearGradient id="dtScale" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ff6b3d"/><stop offset="60%" stop-color="#d4261c"/><stop offset="100%" stop-color="#7a0d12"/>
      </linearGradient>
      <linearGradient id="dtFire" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#fff4a3"/><stop offset="55%" stop-color="#ff9924"/><stop offset="100%" stop-color="#ff3b1f"/>
      </linearGradient>
    </defs>
    <path d="M18 16L8 4L25 11Z M31 13L29 2L38 11Z" fill="#ffe79e" stroke="#42110b" stroke-width="2" stroke-linejoin="round"/>
    <path d="M8 38C8 21 19 11 34 11C45 11 54 18 56 29L48 28L53 38L44 37C41 47 33 54 21 54C13 54 8 47 8 38Z" fill="url(#dtScale)" stroke="#380909" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M14 34Q24 30 33 34" stroke="#ff9c66" stroke-width="2" fill="none" opacity=".55"/>
    <path d="M32 21L43 19L39 27Z" fill="#ffe77a"/>
    <circle cx="38" cy="23" r="1.8" fill="#1e0606"/>
    <path d="M49 32L63 27L56 35L64 41L48 40Z" fill="url(#dtFire)"/>
  </svg>`,

  minerToken(color, short) {
    return `<svg viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill="${color}"/>
      <path d="M10 23C10 14 16 9 24 9C32 9 38 14 38 23Z" fill="#fff6e0" stroke="#1e1326" stroke-width="2.2"/>
      <rect x="8" y="21" width="32" height="5" rx="2.5" fill="#1e1326"/>
      <circle cx="31" cy="17" r="4.2" fill="#ffe77a" stroke="#1e1326" stroke-width="1.6"/>
      <text x="24" y="38" text-anchor="middle" font-family="system-ui,sans-serif" font-size="13" font-weight="900" fill="#130c1a">${short}</text>
    </svg>`;
  },

  pickaxe: `<svg viewBox="0 0 80 80" fill="none">
    <path d="M18 64L56 26" stroke="#a86d3b" stroke-width="7" stroke-linecap="round"/>
    <path d="M18 64L56 26" stroke="#d99a62" stroke-width="2" stroke-linecap="round"/>
    <path d="M30 14C45 14 58 22 66 38L57 42C51 31 41 24 28 24Z" fill="#dce6f2" stroke="#2a2238" stroke-width="3" stroke-linejoin="round"/>
    <path d="M40 17C48 19 56 25 61 34" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>
    <circle cx="22" cy="30" r="3" fill="#ffe584"/>
    <circle cx="62" cy="56" r="2.5" fill="#ffe584"/>
  </svg>`,

  bot: `<svg viewBox="0 0 80 80" fill="none">
    <rect x="18" y="22" width="44" height="36" rx="12" fill="#465878" stroke="#9ceeff" stroke-width="3"/>
    <path d="M40 10V22" stroke="#9ceeff" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="40" cy="10" r="5" fill="#ffe584"/>
    <rect x="26" y="33" width="10" height="10" rx="3" fill="#9ceeff"/>
    <rect x="44" y="33" width="10" height="10" rx="3" fill="#9ceeff"/>
    <path d="M30 50H50" stroke="#9ceeff" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  gold1: `<svg viewBox="0 0 80 80" fill="none">
    <defs><linearGradient id="g1a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff5b8"/><stop offset="50%" stop-color="#f5b82e"/><stop offset="100%" stop-color="#a86407"/></linearGradient></defs>
    <circle cx="40" cy="42" r="28" fill="rgba(255,215,90,0.18)"/>
    <path d="M20 50L28 24L48 20L62 36L54 58L28 60Z" fill="url(#g1a)" stroke="#613704" stroke-width="3" stroke-linejoin="round"/>
    <path d="M28 24L40 40L48 20M40 40L62 36M40 40L54 58M40 40L20 50" stroke="#fff7d1" stroke-width="2" opacity=".7"/>
    <path d="M60 16L62 22L68 24L62 26L60 32L58 26L52 24L58 22Z" fill="#fff7cc"/>
  </svg>`,

  gold2: `<svg viewBox="0 0 80 80" fill="none">
    <defs><linearGradient id="g2a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff7c2"/><stop offset="55%" stop-color="#f5b82e"/><stop offset="100%" stop-color="#9e5d06"/></linearGradient></defs>
    <circle cx="40" cy="44" r="30" fill="rgba(255,215,90,0.22)"/>
    <path d="M12 52L20 30L36 28L46 42L40 60L18 60Z" fill="url(#g2a)" stroke="#5c3304" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M36 44L44 22L62 22L70 38L62 58L42 58Z" fill="url(#g2a)" stroke="#5c3304" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M44 22L54 38L62 22M20 30L30 44L36 28" stroke="#fff9d6" stroke-width="2" opacity=".75"/>
    <path d="M18 14L20 19L25 21L20 23L18 28L16 23L11 21L16 19Z" fill="#fff7cc"/>
    <path d="M66 12L67.5 16L72 17.5L67.5 19L66 23L64.5 19L60 17.5L64.5 16Z" fill="#fff7cc"/>
  </svg>`,

  gold3: `<svg viewBox="0 0 80 80" fill="none">
    <defs><linearGradient id="g3a" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fffbe0"/><stop offset="45%" stop-color="#ffd24c"/><stop offset="100%" stop-color="#b86b06"/></linearGradient></defs>
    <circle cx="40" cy="40" r="34" fill="rgba(255,224,102,0.28)"/>
    <path d="M40 10L52 34L40 58L28 34Z" fill="url(#g3a)" stroke="#613704" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M14 54L24 28L38 42L32 64L16 62Z" fill="url(#g3a)" stroke="#613704" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M66 54L56 28L42 42L48 64L64 62Z" fill="url(#g3a)" stroke="#613704" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M40 14L40 52" stroke="#ffffff" stroke-width="2.2" opacity=".8"/>
    <path d="M16 16L18 22L24 24L18 26L16 32L14 26L8 24L14 22Z" fill="#fffbe0"/>
    <path d="M64 14L66 20L72 22L66 24L64 30L62 24L56 22L62 20Z" fill="#fffbe0"/>
  </svg>`,

  dragonCard: `<svg viewBox="0 0 80 80" fill="none">
    <defs>
      <linearGradient id="dcBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff7a3d"/><stop offset="55%" stop-color="#d4221a"/><stop offset="100%" stop-color="#6e0a0e"/></linearGradient>
      <linearGradient id="dcFire" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff7b8"/><stop offset="50%" stop-color="#ff9924"/><stop offset="100%" stop-color="#ff381e"/></linearGradient>
    </defs>
    <circle cx="40" cy="42" r="32" fill="rgba(255,84,48,0.28)"/>
    <path d="M24 26C14 18 11 10 14 5C22 9 28 14 33 22Z M56 26C66 18 69 10 66 5C58 9 52 14 47 22Z" fill="#ffe79e" stroke="#470e09" stroke-width="2.2"/>
    <path d="M40 16L56 24L64 40L56 58L40 52L24 58L16 40L24 24Z" fill="url(#dcBody)" stroke="#3d0909" stroke-width="2.8" stroke-linejoin="round"/>
    <path d="M24 34L36 39L31 45Z M56 34L44 39L49 45Z" fill="#ffe77a"/>
    <path d="M40 54L52 66L40 76L28 66Z" fill="url(#dcFire)"/>
  </svg>`,

  step1: `<svg viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="40" r="30" fill="rgba(62,229,152,0.18)"/>
    <path d="M20 58H60" stroke="#9cffcf" stroke-width="4" stroke-linecap="round"/>
    <path d="M28 50L34 26H46L52 50Z" fill="#3ee598" stroke="#0d2e24" stroke-width="2.8" stroke-linejoin="round"/>
    <circle cx="40" cy="38" r="7" fill="#fff7b8"/>
    <path d="M35 26C35 19 45 19 45 26" stroke="#ffe584" stroke-width="3" fill="none"/>
    <path d="M54 38H68M62 32L68 38L62 44" stroke="#9cffcf" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  step2: `<svg viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="40" r="30" fill="rgba(62,229,152,0.22)"/>
    <path d="M10 34H24M8 44H20" stroke="#9cffcf" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M24 30H64L59 52H29Z" fill="#3ee598" stroke="#0c2b21" stroke-width="3" stroke-linejoin="round"/>
    <path d="M32 30L39 19L49 24L57 18L60 30Z" fill="#ffe584" stroke="#663c05" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="34" cy="57" r="6" fill="#dce6f2" stroke="#0c2b21" stroke-width="2.5"/>
    <circle cx="54" cy="57" r="6" fill="#dce6f2" stroke="#0c2b21" stroke-width="2.5"/>
  </svg>`,

  swap: `<svg viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="40" r="30" fill="rgba(56,217,245,0.18)"/>
    <path d="M18 30H58M49 21L59 30L49 39" stroke="#ffe584" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M62 50H22M31 41L21 50L31 59" stroke="#3ee598" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  all1: `<svg viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="40" r="30" fill="rgba(62,229,152,0.2)"/>
    <path d="M16 48H64" stroke="#9cffcf" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="24" cy="36" r="9" fill="#38d9f5" stroke="#0d261f" stroke-width="2.2"/>
    <circle cx="42" cy="34" r="9" fill="#ff5c93" stroke="#0d261f" stroke-width="2.2"/>
    <circle cx="58" cy="36" r="9" fill="#ffe584" stroke="#0d261f" stroke-width="2.2"/>
    <path d="M28 58H62M54 51L62 58L54 65" stroke="#9cffcf" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  shield: `<svg viewBox="0 0 80 80" fill="none">
    <path d="M40 12L64 22V40C64 55 53 65 40 70C27 65 16 55 16 40V22Z" fill="#f5b82e" stroke="#5e3604" stroke-width="3" stroke-linejoin="round"/>
    <path d="M30 41L37 48L52 32" stroke="#1e1304" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,

  escape: `<svg viewBox="0 0 80 80" fill="none">
    <circle cx="40" cy="40" r="32" fill="rgba(62,229,152,0.28)"/>
    <path d="M18 64V36C18 22 28 14 40 14C52 14 62 22 62 36V64Z" fill="#9cffcf" stroke="#5c3a21" stroke-width="5" stroke-linejoin="round"/>
    <path d="M40 22V44M28 32L52 54M52 32L28 54" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity=".75"/>
    <path d="M12 64H68" stroke="#5c3a21" stroke-width="5" stroke-linecap="round"/>
  </svg>`,
};

// ---- DOM refs ----
const $ = id => document.getElementById(id);
const bgCanvas = $('bgCanvas');
const fxCanvas = $('fxCanvas');
const setupScreen = $('setupScreen');
const gameScreen = $('gameScreen');
const endScreen = $('endScreen');
const turnPill = $('turnPill');
const turnDot = $('turnDot');
const turnLabel = $('turnLabel');
const soundBtn = $('soundBtn');
const vibeBtn = $('vibeBtn');
const rulesBtn = $('rulesBtn');
const menuBtn = $('menuBtn');
const bestBadge = $('bestBadge');
const bestVal = $('bestVal');
const seatsList = $('seatsList');
const startBtn = $('startBtn');
const setupRulesBtn = $('setupRulesBtn');
const setupShareBtn = $('setupShareBtn');
const boardWrap = $('boardWrap');
const mineTrack = $('mineTrack');
const roster = $('roster');
const turnBanner = $('turnBanner');
const turnBannerText = $('turnBannerText');
const revealCard = $('revealCard');
const cardKicker = $('cardKicker');
const cardArt = $('cardArt');
const cardTitle = $('cardTitle');
const cardSub = $('cardSub');
const swapPicker = $('swapPicker');
const stopBtn = $('stopBtn');
const mineDeckBtn = $('mineDeckBtn');
const exitDeckBtn = $('exitDeckBtn');
const mineCountEl = $('mineCount');
const exitCountEl = $('exitCount');
const exitHintEl = $('exitHint');
const endHeadline = $('endHeadline');
const endSub = $('endSub');
const resultsList = $('resultsList');
const playAgainBtn = $('playAgainBtn');
const endShareBtn = $('endShareBtn');
const changePlayersBtn = $('changePlayersBtn');
const rulesDialog = $('rulesDialog');
const pauseDialog = $('pauseDialog');
const resumeBtn = $('resumeBtn');
const restartMatchBtn = $('restartMatchBtn');
const backSetupBtn = $('backSetupBtn');

// ---- Preferences & Rich Procedural Web Audio Engine ----
let soundOn = store.get('sound', true);
let vibeOn = store.get('vibe', true);
let soloBest = store.get('soloBest', 0);
let setupConfig = store.get('setup', {
  count: 2,
  seats: [
    { name: 'Miner 1', bot: false },
    { name: 'Miner 2', bot: true },
    { name: 'Miner 3', bot: true },
    { name: 'Miner 4', bot: true },
  ],
});

let audioCtx = null;
let noiseBuf = null;

function ensureAudio() {
  if (!soundOn) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  if (audioCtx && !noiseBuf) {
    const len = audioCtx.sampleRate * 1.2;
    noiseBuf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  }
  return audioCtx;
}

function playTone(freq, dur, type = 'triangle', gainVal = 0.14, delay = 0, slideTo = null) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gainVal, t + Math.min(0.015, dur * 0.25));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.03);
}

function playNoise(dur, filterType, freqStart, freqEnd, q, gainVal, delay = 0) {
  const ctx = ensureAudio();
  if (!ctx || !noiseBuf) return;
  const t = ctx.currentTime + delay;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const flt = ctx.createBiquadFilter();
  flt.type = filterType;
  flt.Q.value = q;
  flt.frequency.setValueAtTime(freqStart, t);
  if (freqEnd) flt.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gainVal, t + Math.min(0.02, dur * 0.2));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(flt);
  flt.connect(g);
  g.connect(ctx.destination);
  src.start(t);
  src.stop(t + dur + 0.03);
}

const sfx = {
  tap() {
    playTone(340, 0.045, 'triangle', 0.07, 0, 220);
  },
  flip() {
    playNoise(0.09, 'bandpass', 1800, 700, 1.8, 0.11, 0);
    playTone(220, 0.05, 'sine', 0.05, 0.02, 150);
  },
  shuffle() {
    for (let i = 0; i < 6; i++) {
      playNoise(0.045, 'bandpass', 1400 + i * 140, 900, 2.2, 0.07, i * 0.042);
    }
  },
  gold(value = 1, streak = 1) {
    sfx.flip();
    const mult = Math.pow(1.06, Math.min(streak - 1, 8));
    const notes = value === 3 ? [587, 740, 880, 1175] : value === 2 ? [587, 740, 880] : [587, 880];
    notes.forEach((f, idx) => {
      const d = 0.05 + idx * 0.065;
      playTone(f * mult, 0.22, 'triangle', 0.13, d);
      // Metallic coin overtone shimmer
      playTone(f * mult * 2.52, 0.14, 'sine', 0.055, d);
    });
  },
  dragon() {
    // Subterranean stomp + rock crumble + fiery dragon roar
    playTone(92, 0.34, 'sine', 0.26, 0, 28);
    playNoise(0.32, 'lowpass', 380, 90, 0.8, 0.22, 0);
    playTone(138, 0.52, 'sawtooth', 0.14, 0.08, 62);
    playTone(144, 0.50, 'sawtooth', 0.12, 0.10, 56);
    playNoise(0.55, 'bandpass', 620, 1650, 1.4, 0.18, 0.12);
  },
  burn() {
    // Intense flame burst + ominous descending minor brass
    playNoise(0.75, 'bandpass', 1400, 320, 0.9, 0.28, 0);
    playNoise(0.5, 'highpass', 2200, 900, 1.0, 0.12, 0.06);
    [220, 207, 174, 130].forEach((f, i) => {
      playTone(f, 0.34, 'sawtooth', 0.11, 0.08 + i * 0.11, f * 0.92);
    });
  },
  step(steps = 1) {
    sfx.flip();
    for (let i = 0; i < steps; i++) {
      const d = 0.06 + i * 0.14;
      playNoise(0.06, 'bandpass', 1100, 480, 2.0, 0.12, d);
      playTone(360 + i * 95, 0.11, 'triangle', 0.12, d, 480 + i * 110);
    }
  },
  allStep() {
    sfx.flip();
    // Playful mine-whistle + rail clacks
    playTone(784, 0.16, 'sine', 0.11, 0.04, 880);
    playTone(988, 0.22, 'sine', 0.10, 0.12, 1046);
    playNoise(0.08, 'bandpass', 950, 420, 1.6, 0.12, 0.14);
    playNoise(0.08, 'bandpass', 1100, 460, 1.6, 0.12, 0.26);
  },
  swap() {
    sfx.flip();
    playTone(392, 0.16, 'sine', 0.13, 0.05, 784);
    playTone(784, 0.18, 'sine', 0.13, 0.17, 523);
    playNoise(0.24, 'bandpass', 900, 2400, 2.5, 0.09, 0.05);
  },
  stop() {
    // Leather pouch clink + warm resolving fifth
    playTone(1320, 0.09, 'sine', 0.06, 0);
    playTone(1760, 0.09, 'sine', 0.05, 0.04);
    playTone(392, 0.16, 'triangle', 0.12, 0.03);
    playTone(587, 0.24, 'triangle', 0.13, 0.10);
  },
  escape() {
    // Triumphant major fanfare + sparkle
    [523, 659, 784, 1046].forEach((f, i) => {
      const d = i * 0.085;
      playTone(f, 0.32, 'triangle', 0.14, d);
      playTone(f * 2, 0.2, 'sine', 0.05, d + 0.02);
    });
  },
};

function buzz(pattern) {
  if (vibeOn) navigator.vibrate?.(pattern);
}

// ---- Ambient Cavern & Particle FX Engine ----
const bgCtx = bgCanvas.getContext('2d');
const fxCtx = fxCanvas.getContext('2d');
let viewW = 0, viewH = 0;
const motes = [];
const fxParts = [];

function resizeCanvases() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  viewW = window.innerWidth;
  viewH = window.innerHeight;
  for (const [c, ctx] of [[bgCanvas, bgCtx], [fxCanvas, fxCtx]]) {
    c.width = Math.floor(viewW * dpr);
    c.height = Math.floor(viewH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
}
window.addEventListener('resize', resizeCanvases);
resizeCanvases();

for (let i = 0; i < 34; i++) {
  motes.push({
    x: Math.random() * (viewW || 400),
    y: Math.random() * (viewH || 800),
    vx: (Math.random() - 0.35) * 14,
    vy: -8 - Math.random() * 18,
    r: 1.2 + Math.random() * 2.4,
    phase: Math.random() * Math.PI * 2,
    ember: i < 14,
  });
}

function spawnBurst(kind, originEl) {
  const rect = originEl ? originEl.getBoundingClientRect() : { left: viewW * 0.5, top: viewH * 0.5, width: 0, height: 0 };
  const cx = rect.left + rect.width * 0.5;
  const cy = rect.top + rect.height * 0.5;
  const count = kind === 'escape' ? 42 : kind === 'dragon' ? 32 : kind === 'burn' ? 36 : 24;
  for (let i = 0; i < count; i++) {
    const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const spd = (kind === 'dragon' ? 140 : 90) + Math.random() * 210;
    let color = '#ffe584';
    if (kind === 'gold') color = i % 3 === 0 ? '#fff9d6' : i % 2 === 0 ? '#ffd24c' : '#f59f18';
    else if (kind === 'dragon' || kind === 'burn') color = i % 3 === 0 ? '#fff099' : i % 2 === 0 ? '#ff6a2b' : '#e02819';
    else if (kind === 'escape') color = i % 3 === 0 ? '#9cffcf' : i % 2 === 0 ? '#ffe584' : '#3ee598';
    else if (kind === 'exit') color = i % 2 === 0 ? '#9cffcf' : '#3ee598';
    fxParts.push({
      x: cx + (Math.random() - 0.5) * 30,
      y: cy + (Math.random() - 0.5) * 20,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - (kind === 'gold' || kind === 'escape' ? 95 : 40),
      g: kind === 'dragon' ? 120 : 320,
      r: 2.5 + Math.random() * 3.8,
      life: 0.65 + Math.random() * 0.5,
      age: 0,
      color,
      star: kind === 'gold' || kind === 'escape',
    });
  }
}

let lastAnimTs = performance.now();
function animateCanvases(ts) {
  const dt = Math.min(0.05, Math.max(0.001, (ts - lastAnimTs) / 1000));
  lastAnimTs = ts;

  if (!document.hidden) {
    bgCtx.clearRect(0, 0, viewW, viewH);
    const heat = state ? 0.6 + (state.dragonPos / EXIT_ROOM) * 0.9 : 0.7;

    for (const m of motes) {
      m.phase += dt * 2.2;
      m.x += (m.vx + Math.sin(m.phase) * 8) * dt * (m.ember ? heat : 1);
      m.y += m.vy * dt * (m.ember ? heat : 0.75);
      if (m.y < -12) { m.y = viewH + 10; m.x = m.ember ? Math.random() * viewW * 0.55 : Math.random() * viewW; }
      if (m.x < -12) m.x = viewW + 10;
      if (m.x > viewW + 12) m.x = -10;
      const alpha = (0.18 + 0.26 * (0.5 + 0.5 * Math.sin(m.phase))) * (m.ember ? Math.min(1, heat) : 0.75);
      bgCtx.fillStyle = m.ember ? `rgba(255, 118, 48, ${alpha.toFixed(3)})` : `rgba(255, 224, 132, ${alpha.toFixed(3)})`;
      bgCtx.beginPath();
      bgCtx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      bgCtx.fill();
    }

    if (fxParts.length > 0) {
      fxCtx.clearRect(0, 0, viewW, viewH);
      for (let i = fxParts.length - 1; i >= 0; i--) {
        const p = fxParts[i];
        p.age += dt;
        if (p.age >= p.life) { fxParts.splice(i, 1); continue; }
        p.vy += p.g * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const a = 1 - p.age / p.life;
        fxCtx.globalAlpha = a;
        fxCtx.fillStyle = p.color;
        if (p.star) {
          fxCtx.save();
          fxCtx.translate(p.x, p.y);
          fxCtx.rotate(p.age * 5);
          fxCtx.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9);
          fxCtx.fillRect(-p.r * 0.45, -p.r, p.r * 0.9, p.r * 2);
          fxCtx.restore();
        } else {
          fxCtx.beginPath();
          fxCtx.arc(p.x, p.y, p.r * a + 0.8, 0, Math.PI * 2);
          fxCtx.fill();
        }
      }
      fxCtx.globalAlpha = 1;
      if (fxParts.length === 0) fxCtx.clearRect(0, 0, viewW, viewH);
    }
  }
  requestAnimationFrame(animateCanvases);
}
requestAnimationFrame(animateCanvases);

// ---- Wake Lock & Back Gesture ----
let wakeLock = null;
async function requestWakeLock() {
  if (!('wakeLock' in navigator) || gameScreen.hidden) return;
  try { wakeLock = await navigator.wakeLock.request('screen'); } catch {}
}
function releaseWakeLock() {
  try { wakeLock?.release(); } catch {}
  wakeLock = null;
}
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && !gameScreen.hidden) requestWakeLock();
});

let pushedGameState = false;
window.addEventListener('popstate', () => {
  if (!gameScreen.hidden) {
    pushedGameState = false;
    openPause();
  }
});

// ---- Setup UI ----
function syncPrefButtons() {
  soundBtn.setAttribute('aria-pressed', String(soundOn));
  soundBtn.querySelector('.snd-waves').hidden = !soundOn;
  soundBtn.querySelector('.snd-off').hidden = soundOn;
  vibeBtn.setAttribute('aria-pressed', String(vibeOn));
}

function renderSetup() {
  if (soloBest > 0) {
    bestVal.textContent = soloBest;
    bestBadge.hidden = false;
  } else {
    bestBadge.hidden = true;
  }

  document.querySelectorAll('.count-btn').forEach(btn => {
    const active = Number(btn.dataset.count) === setupConfig.count;
    btn.setAttribute('aria-pressed', String(active));
  });

  seatsList.innerHTML = '';
  for (let i = 0; i < setupConfig.count; i++) {
    const seat = setupConfig.seats[i] || { name: DEFAULT_NAMES[i], bot: i > 0 };
    setupConfig.seats[i] = seat;
    if (i === 0) seat.bot = false;

    const row = document.createElement('div');
    row.className = 'seat-row';

    const swatch = document.createElement('div');
    swatch.className = 'seat-swatch';
    swatch.style.background = COLORS[i];
    swatch.textContent = 'P' + (i + 1);

    const input = document.createElement('input');
    input.className = 'seat-name';
    input.type = 'text';
    input.maxLength = 14;
    input.value = seat.name;
    input.setAttribute('aria-label', `Player ${i + 1} name`);
    input.addEventListener('input', () => {
      seat.name = input.value.trim() || DEFAULT_NAMES[i];
      store.set('setup', setupConfig);
    });

    row.append(swatch, input);

    if (i > 0) {
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'seat-type-btn' + (seat.bot ? ' is-bot' : '');
      toggle.textContent = seat.bot ? 'Bot AI' : 'Human';
      toggle.addEventListener('click', () => {
        seat.bot = !seat.bot;
        store.set('setup', setupConfig);
        sfx.tap();
        renderSetup();
      });
      row.append(toggle);
    } else {
      const tag = document.createElement('span');
      tag.className = 'seat-type-btn';
      tag.textContent = 'Human';
      row.append(tag);
    }

    seatsList.append(row);
  }
}

document.querySelectorAll('.count-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    setupConfig.count = Number(btn.dataset.count);
    store.set('setup', setupConfig);
    sfx.tap();
    renderSetup();
  });
});

// ---- Deck Helpers ----
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildMineDeck() {
  const deck = [];
  for (let i = 0; i < 10; i++) deck.push({ kind: 'gold', value: 1, title: '+1 Gold Nugget', art: ART.gold1 });
  for (let i = 0; i < 7; i++) deck.push({ kind: 'gold', value: 2, title: '+2 Gold Nuggets', art: ART.gold2 });
  for (let i = 0; i < 3; i++) deck.push({ kind: 'gold', value: 3, title: '+3 Gold Vein!', art: ART.gold3 });
  for (let i = 0; i < 8; i++) deck.push({ kind: 'dragon', value: 1, title: 'Dragon Awakens!', art: ART.dragonCard });
  return shuffle(deck);
}

function buildExitDeck(playerCount) {
  const deck = [];
  if (playerCount === 1) {
    for (let i = 0; i < 11; i++) deck.push({ kind: 'step', steps: 1, title: '+1 Step Forward', art: ART.step1 });
    for (let i = 0; i < 8; i++) deck.push({ kind: 'step', steps: 2, title: '+2 Steps Sprint!', art: ART.step2 });
    for (let i = 0; i < 5; i++) deck.push({ kind: 'all', steps: 1, title: 'Mine Cart Surge', art: ART.all1 });
  } else {
    for (let i = 0; i < 9; i++) deck.push({ kind: 'step', steps: 1, title: '+1 Step Forward', art: ART.step1 });
    for (let i = 0; i < 6; i++) deck.push({ kind: 'step', steps: 2, title: '+2 Steps Sprint!', art: ART.step2 });
    for (let i = 0; i < 5; i++) deck.push({ kind: 'swap', title: 'Swap Places', art: ART.swap });
    for (let i = 0; i < 4; i++) deck.push({ kind: 'all', steps: 1, title: 'All Miners +1 Step', art: ART.all1 });
  }
  return shuffle(deck);
}

// ---- Game State ----
let state = null;
let matchGen = 0;

function startMatch() {
  matchGen++;
  const count = setupConfig.count;
  const players = [];
  for (let i = 0; i < count; i++) {
    const cfg = setupConfig.seats[i] || { name: DEFAULT_NAMES[i], bot: i > 0 };
    players.push({
      id: i,
      name: (cfg.name || DEFAULT_NAMES[i]).trim() || DEFAULT_NAMES[i],
      short: 'P' + (i + 1),
      color: COLORS[i],
      bot: i > 0 && !!cfg.bot,
      pos: START_ROOM,
      gold: 0,
      status: 'active',
      escapeOrder: null,
    });
  }

  state = {
    players,
    dragonPos: 0,
    turnIndex: 0,
    turnMode: 'idle',
    turnGold: 0,
    turnStreak: 0,
    escapeCounter: 0,
    mineDeck: buildMineDeck(),
    mineDiscard: [],
    exitDeck: buildExitDeck(count),
    exitDiscard: [],
    swapTargets: [],
  };

  exitHintEl.textContent = count === 1
    ? '+1 or +2 Steps toward Exit · 1 card'
    : '+1/+2 Steps, Swap, or All +1 · 1 card';

  showScreen('game');
  if (!pushedGameState) {
    try { history.pushState({ inGame: true }, ''); pushedGameState = true; } catch {}
  }
  requestWakeLock();
  sfx.shuffle();
  beginTurn();
}

function showScreen(which) {
  setupScreen.hidden = which !== 'setup';
  gameScreen.hidden = which !== 'game';
  endScreen.hidden = which !== 'end';
  turnPill.hidden = which !== 'game';
  menuBtn.hidden = which !== 'game';
  if (which !== 'game') releaseWakeLock();
}

function currentPlayer() {
  return state.players[state.turnIndex];
}

function drawFromMine() {
  if (state.mineDeck.length === 0) {
    state.mineDeck = shuffle(state.mineDiscard);
    state.mineDiscard = [];
    sfx.shuffle();
  }
  const card = state.mineDeck.pop();
  state.mineDiscard.push(card);
  return card;
}

function drawFromExit() {
  if (state.exitDeck.length === 0) {
    state.exitDeck = shuffle(state.exitDiscard);
    state.exitDiscard = [];
    sfx.shuffle();
  }
  const card = state.exitDeck.pop();
  state.exitDiscard.push(card);
  return card;
}

function setCardDisplay(kind, kicker, artSvg, title, sub) {
  revealCard.className = 'reveal-card' + (kind ? ' kind-' + kind : '');
  void revealCard.offsetWidth;
  revealCard.classList.add('pop');
  cardKicker.textContent = kicker;
  cardArt.innerHTML = artSvg;
  cardTitle.textContent = title;
  cardSub.textContent = sub;
}

function renderAll() {
  if (!state) return;
  const cur = currentPlayer();
  const isHumanTurn = cur && !cur.bot && state.turnMode !== 'resolving' && state.turnMode !== 'over';

  if (cur) {
    turnDot.style.background = cur.color;
    turnDot.style.color = cur.color;
    turnLabel.textContent = cur.name + (cur.bot ? ' (Bot)' : '');
  }

  // 9-Room Mine Track
  mineTrack.innerHTML = '';
  for (let i = 0; i < ROOMS; i++) {
    const room = document.createElement('div');
    room.className = 'room';
    if (i === START_ROOM) room.classList.add('is-start');
    if (i === EXIT_ROOM) room.classList.add('is-exit');
    if (i < state.dragonPos) room.classList.add('is-scorched');
    if (i === state.dragonPos) room.classList.add('has-dragon');

    const minersHere = state.players.filter(p => p.status === 'active' && p.pos === i);
    if (i === state.dragonPos + 1 && minersHere.length > 0) {
      room.classList.add('is-danger');
    }

    const num = document.createElement('div');
    num.className = 'room-num';
    num.textContent = String(i + 1);

    const tokens = document.createElement('div');
    tokens.className = 'room-tokens';

    if (i === state.dragonPos) {
      const d = document.createElement('div');
      d.className = 'dragon-token';
      d.title = 'Dragon';
      d.innerHTML = ART.dragonToken;
      tokens.append(d);
    }

    for (const p of minersHere) {
      const isTarget = state.turnMode === 'swap' && state.swapTargets.includes(p.id);
      const tok = document.createElement(isTarget ? 'button' : 'div');
      if (isTarget) tok.type = 'button';
      tok.className = 'miner-token'
        + (cur && p.id === cur.id && state.turnMode !== 'over' ? ' is-current' : '')
        + (isTarget ? ' is-swap-target' : '');
      tok.innerHTML = ART.minerToken(p.color, p.short);
      tok.title = `${p.name} (${p.gold} gold)`;
      if (isTarget) {
        tok.setAttribute('aria-label', `Swap with ${p.name} in Room ${p.pos + 1}`);
        tok.addEventListener('click', () => resolveSwapWith(p.id));
      }
      tokens.append(tok);
    }

    const tag = document.createElement('div');
    tag.className = 'room-tag';
    if (i === 0 && state.dragonPos === 0) tag.textContent = 'Lair';
    else if (i === START_ROOM) tag.textContent = 'Start';
    else if (i === EXIT_ROOM) tag.textContent = 'Exit';
    else tag.textContent = '';

    room.append(num, tokens, tag);
    mineTrack.append(room);
  }

  // Player Roster
  roster.innerHTML = '';
  for (const p of state.players) {
    const card = document.createElement('div');
    card.className = 'p-card'
      + (cur && p.id === cur.id && state.turnMode !== 'over' ? ' is-current' : '')
      + (p.status === 'escaped' ? ' is-escaped' : '')
      + (p.status === 'burned' ? ' is-burned' : '');
    card.style.setProperty('--pcolor', p.color);

    const statusText = p.status === 'escaped'
      ? 'Escaped ✓'
      : p.status === 'burned'
        ? 'Burned'
        : `Room ${p.pos + 1}`;

    card.innerHTML = `
      <div class="p-top">
        <span class="p-name"><span class="p-dot" style="background:${p.color}"></span>${escapeHtml(p.name)}</span>
      </div>
      <div class="p-stats">
        <span class="p-gold">${ART.goldCoin}${p.gold}</span>
        <span class="p-status">${statusText}</span>
      </div>`;
    roster.append(card);
  }

  // Turn haul banner
  if (state.turnGold > 0 && state.turnMode === 'mining') {
    turnBanner.hidden = false;
    turnBannerText.textContent = `${cur.name}'s Turn Haul: +${state.turnGold} Gold`;
  } else {
    turnBanner.hidden = true;
  }

  // Swap picker
  if (state.turnMode === 'swap' && isHumanTurn) {
    swapPicker.hidden = false;
    swapPicker.innerHTML = '';
    for (const targetId of state.swapTargets) {
      const target = state.players[targetId];
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swap-btn';
      b.style.setProperty('--pcolor', target.color);
      b.textContent = `Swap with ${target.name} (Room ${target.pos + 1})`;
      b.addEventListener('click', () => resolveSwapWith(target.id));
      swapPicker.append(b);
    }
  } else {
    swapPicker.hidden = true;
    swapPicker.innerHTML = '';
  }

  mineCountEl.textContent = String(state.mineDeck.length);
  exitCountEl.textContent = String(state.exitDeck.length);

  const canDrawMine = isHumanTurn && (state.turnMode === 'idle' || state.turnMode === 'mining');
  const canDrawExit = isHumanTurn && state.turnMode === 'idle';
  const canStop = isHumanTurn && state.turnMode === 'mining';

  mineDeckBtn.disabled = !canDrawMine;
  exitDeckBtn.disabled = !canDrawExit;
  stopBtn.hidden = !canStop;
  if (canStop) {
    stopBtn.textContent = `Stop & Keep +${state.turnGold} Gold (End Turn)`;
  }
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

// ---- Turn Engine ----
function beginTurn() {
  if (!state) return;
  if (checkAllDone()) return finishGame();

  if (currentPlayer().status !== 'active') {
    advanceTurnIndex();
    if (checkAllDone()) return finishGame();
  }

  const cur = currentPlayer();
  state.turnMode = 'idle';
  state.turnGold = 0;
  state.turnStreak = 0;
  state.swapTargets = [];

  const gap = cur.pos - state.dragonPos;
  const dangerMsg = gap === 1
    ? 'The Dragon is right behind you! Consider an Exit card.'
    : `Room ${cur.pos + 1} · Dragon is ${gap} room${gap === 1 ? '' : 's'} away.`;

  setCardDisplay('', cur.bot ? `${cur.name} (BOT)` : `${cur.name}'S TURN`, cur.bot ? ART.bot : ART.pickaxe,
    cur.bot ? `${cur.name} is thinking…` : 'Choose a Pile', dangerMsg);
  renderAll();

  if (cur.bot) {
    const gen = matchGen;
    setTimeout(() => { if (gen === matchGen) runBotStep(); }, 650);
  }
}

function advanceTurnIndex() {
  const n = state.players.length;
  for (let step = 1; step <= n; step++) {
    const idx = (state.turnIndex + step) % n;
    if (state.players[idx].status === 'active') {
      state.turnIndex = idx;
      return;
    }
  }
}

function checkAllDone() {
  return state.players.every(p => p.status !== 'active');
}

function handleMineDraw() {
  if (!state || (state.turnMode !== 'idle' && state.turnMode !== 'mining')) return;
  const cur = currentPlayer();
  const card = drawFromMine();

  if (card.kind === 'gold') {
    cur.gold += card.value;
    state.turnGold += card.value;
    state.turnStreak += 1;
    state.turnMode = 'mining';
    sfx.gold(card.value, state.turnStreak);
    buzz(15);

    setCardDisplay(
      'gold',
      `${cur.name} · MINE DECK`,
      card.art,
      card.title,
      cur.bot
        ? `${cur.name} now has ${cur.gold} gold.`
        : `Draw again for more gold, or Stop safely! (Total: ${cur.gold} gold)`
    );
    renderAll();
    spawnBurst('gold', revealCard);

    if (cur.bot) {
      const gen = matchGen;
      setTimeout(() => { if (gen === matchGen) runBotStep(); }, 800);
    }
  } else {
    state.turnMode = 'resolving';
    state.dragonPos = Math.min(EXIT_ROOM, state.dragonPos + 1);
    boardWrap.classList.remove('shake', 'heat-flash');
    void boardWrap.offsetWidth;
    boardWrap.classList.add('shake', 'heat-flash');

    const burnedNames = [];
    for (const p of state.players) {
      if (p.status === 'active' && p.pos <= state.dragonPos) {
        p.status = 'burned';
        p.gold = 0;
        burnedNames.push(p.name);
      }
    }

    if (burnedNames.length > 0) {
      sfx.burn();
      buzz([40, 40, 90]);
      spawnBurst('burn', boardWrap);
    } else {
      sfx.dragon();
      buzz(45);
      spawnBurst('dragon', revealCard);
    }

    const sub = burnedNames.length > 0
      ? `Dragon moved to Room ${state.dragonPos + 1} and burned ${burnedNames.join(', ')}! Turn over.`
      : `Dragon moved closer to Room ${state.dragonPos + 1}! ${cur.name}'s turn is over.`;

    setCardDisplay('dragon', `${cur.name} · DRAGON!`, card.art, 'Dragon Advances!', sub);
    renderAll();

    const gen = matchGen;
    setTimeout(() => {
      if (gen !== matchGen) return;
      if (checkAllDone()) finishGame();
      else { advanceTurnIndex(); beginTurn(); }
    }, burnedNames.length > 0 ? 1550 : 1200);
  }
}

function handleStopTurn() {
  if (!state || state.turnMode !== 'mining') return;
  const cur = currentPlayer();
  state.turnMode = 'resolving';
  sfx.stop();
  buzz(12);
  setCardDisplay('gold', `${cur.name} STOPPED`, ART.shield, `Banked +${state.turnGold} Gold`, `Safe stop! ${cur.name} now holds ${cur.gold} gold.`);
  renderAll();

  const gen = matchGen;
  setTimeout(() => {
    if (gen !== matchGen) return;
    advanceTurnIndex();
    beginTurn();
  }, 850);
}

function moveMiner(p, steps) {
  p.pos = Math.min(EXIT_ROOM, p.pos + steps);
  if (p.pos >= EXIT_ROOM) {
    p.status = 'escaped';
    state.escapeCounter += 1;
    p.escapeOrder = state.escapeCounter;
    return true;
  }
  return false;
}

function handleExitDraw() {
  if (!state || state.turnMode !== 'idle') return;
  const cur = currentPlayer();
  const card = drawFromExit();

  if (card.kind === 'step') {
    state.turnMode = 'resolving';
    const escaped = moveMiner(cur, card.steps);
    if (escaped) { sfx.escape(); buzz([20, 30, 40]); spawnBurst('escape', boardWrap); }
    else { sfx.step(card.steps); buzz(15); spawnBurst('exit', revealCard); }

    const sub = escaped
      ? `${cur.name} reached the Exit and escaped with ${cur.gold} gold!`
      : `${cur.name} moved to Room ${cur.pos + 1}.`;
    setCardDisplay('exit', `${cur.name} · EXIT DECK`, escaped ? ART.escape : card.art, escaped ? 'Escaped!' : card.title, sub);
    renderAll();
    endTurnAfterDelay(escaped ? 1450 : 1000);
  } else if (card.kind === 'all') {
    state.turnMode = 'resolving';
    const escapedNames = [];
    for (const p of state.players) {
      if (p.status === 'active') {
        if (moveMiner(p, card.steps)) escapedNames.push(p.name);
      }
    }
    if (escapedNames.length > 0) { sfx.escape(); buzz([20, 30, 40]); spawnBurst('escape', boardWrap); }
    else { sfx.allStep(); buzz(15); spawnBurst('exit', revealCard); }

    const sub = escapedNames.length > 0
      ? `All miners stepped forward! Escaped: ${escapedNames.join(', ')}.`
      : 'Every active miner stepped 1 room closer to the Exit!';
    setCardDisplay('exit', `${cur.name} · EXIT DECK`, card.art, card.title, sub);
    renderAll();
    endTurnAfterDelay(escapedNames.length > 0 ? 1450 : 1050);
  } else if (card.kind === 'swap') {
    const candidates = state.players
      .filter(p => p.id !== cur.id && p.status === 'active' && p.pos !== cur.pos)
      .map(p => p.id);

    if (candidates.length === 0) {
      state.turnMode = 'resolving';
      const escaped = moveMiner(cur, 1);
      if (escaped) { sfx.escape(); buzz([20, 30, 40]); spawnBurst('escape', boardWrap); }
      else { sfx.step(1); buzz(15); spawnBurst('exit', revealCard); }
      setCardDisplay(
        'exit',
        `${cur.name} · SWAP → +1 STEP`,
        escaped ? ART.escape : ART.step1,
        escaped ? 'Escaped!' : 'No Swap Target → +1 Step',
        escaped
          ? `${cur.name} stepped out of the mine with ${cur.gold} gold!`
          : `Nobody in another room to swap with, so ${cur.name} moves to Room ${cur.pos + 1}.`
      );
      renderAll();
      endTurnAfterDelay(1150);
    } else if (candidates.length === 1 || cur.bot) {
      let targetId = candidates[0];
      if (cur.bot && candidates.length > 1) {
        candidates.sort((a, b) => state.players[b].pos - state.players[a].pos);
        targetId = candidates[0];
      }
      resolveSwapWith(targetId);
    } else {
      state.turnMode = 'swap';
      state.swapTargets = candidates;
      sfx.flip();
      setCardDisplay('exit', `${cur.name} · SWAP PLACES`, ART.swap, 'Choose a Miner to Swap', 'Tap a glowing miner on the board or below.');
      renderAll();
    }
  }
}

function resolveSwapWith(targetId) {
  if (!state) return;
  const cur = currentPlayer();
  const target = state.players[targetId];
  if (!target || target.status !== 'active') return;

  state.turnMode = 'resolving';
  state.swapTargets = [];
  const tmp = cur.pos;
  cur.pos = target.pos;
  target.pos = tmp;

  sfx.swap();
  buzz(20);
  spawnBurst('exit', revealCard);
  setCardDisplay(
    'exit',
    `${cur.name} · SWAP PLACES`,
    ART.swap,
    `Swapped with ${target.name}!`,
    `${cur.name} is now in Room ${cur.pos + 1}, and ${target.name} is in Room ${target.pos + 1}.`
  );
  renderAll();
  endTurnAfterDelay(1200);
}

function endTurnAfterDelay(ms) {
  const gen = matchGen;
  setTimeout(() => {
    if (gen !== matchGen) return;
    if (checkAllDone()) finishGame();
    else { advanceTurnIndex(); beginTurn(); }
  }, ms);
}

// ---- Bot AI ----
function runBotStep() {
  if (!state || state.turnMode === 'over' || state.turnMode === 'resolving') return;
  const bot = currentPlayer();
  if (!bot || !bot.bot) return;

  const gap = bot.pos - state.dragonPos;
  const distToExit = EXIT_ROOM - bot.pos;

  if (state.turnMode === 'idle') {
    if (gap <= 1) { handleExitDraw(); return; }
    if (gap === 2 && (bot.gold >= 4 || distToExit <= 2)) { handleExitDraw(); return; }
    if (bot.gold >= 9 && distToExit <= 3) { handleExitDraw(); return; }
    handleMineDraw();
  } else if (state.turnMode === 'mining') {
    const maxStreak = gap >= 4 ? 3 : gap === 3 ? 2 : 1;
    const stopChance = state.turnStreak >= maxStreak ? 0.78 : (gap <= 2 ? 0.55 : 0.25);
    if (Math.random() < stopChance) handleStopTurn();
    else handleMineDraw();
  }
}

// ---- Game Over & Recap Canvas ----
let lastResultSummary = '';
let recap = null;

function rankPlayers() {
  return [...state.players].sort((a, b) => {
    if (a.status === 'escaped' && b.status !== 'escaped') return -1;
    if (b.status === 'escaped' && a.status !== 'escaped') return 1;
    if (b.gold !== a.gold) return b.gold - a.gold;
    return (a.escapeOrder ?? 99) - (b.escapeOrder ?? 99);
  });
}

function finishGame() {
  state.turnMode = 'over';
  const ranked = rankPlayers();
  const escaped = ranked.filter(p => p.status === 'escaped');
  const solo = state.players.length === 1;

  let headline = '';
  let sub = '';

  if (escaped.length === 0) {
    headline = 'The Dragon Wins!';
    sub = solo
      ? `Caught in Room ${state.dragonPos + 1}. No gold escaped the mine.`
      : `All miners were burned! The Dragon reached Room ${state.dragonPos + 1}.`;
    lastResultSummary = solo
      ? `I got burned by the dragon in Room ${state.dragonPos + 1} in Dragon's Mine!`
      : `The dragon burned all ${state.players.length} miners in Dragon's Mine!`;
    sfx.burn();
  } else {
    const topGold = escaped[0].gold;
    const winners = escaped.filter(p => p.gold === topGold);
    if (solo) {
      const isNewBest = topGold > soloBest;
      if (isNewBest) {
        soloBest = topGold;
        store.set('soloBest', soloBest);
      }
      headline = `Escaped with ${topGold} Gold!`;
      sub = isNewBest
        ? `New Solo Best! Dragon stopped at Room ${state.dragonPos + 1}.`
        : `Solo Best: ${soloBest} Gold · Dragon stopped at Room ${state.dragonPos + 1}.`;
      lastResultSummary = `I escaped with ${topGold} gold in Dragon's Mine!`;
    } else if (winners.length === 1) {
      headline = `${winners[0].name} Wins!`;
      sub = `Escaped with ${topGold} Gold · Dragon reached Room ${state.dragonPos + 1}.`;
      lastResultSummary = `${winners[0].name} won Dragon's Mine with ${topGold} gold!`;
    } else {
      headline = 'Shared Victory!';
      sub = `${winners.map(w => w.name).join(' & ')} tied with ${topGold} Gold!`;
      lastResultSummary = `${winners.map(w => w.name).join(' & ')} tied with ${topGold} gold in Dragon's Mine!`;
    }
    sfx.escape();
    spawnBurst('escape', endScreen);
  }

  endHeadline.textContent = headline;
  endSub.textContent = sub;

  resultsList.innerHTML = '';
  const topGold = escaped.length ? escaped[0].gold : -1;
  ranked.forEach((p, idx) => {
    const isWinner = p.status === 'escaped' && p.gold === topGold;
    const row = document.createElement('div');
    row.className = 'res-row' + (isWinner ? ' is-winner' : '') + (p.status === 'burned' ? ' is-burned' : '');
    const rankIcon = isWinner ? '★' : p.status === 'burned' ? '✕' : `#${idx + 1}`;
    row.innerHTML = `
      <div class="res-left">
        <span class="res-rank" style="color:${isWinner ? '#ffe584' : p.status === 'burned' ? '#ff8c75' : '#b9a7c2'}">${rankIcon}</span>
        <span class="p-dot" style="background:${p.color};width:12px;height:12px"></span>
        <div>
          <div class="res-name">${escapeHtml(p.name)}</div>
          <div class="res-tag">${p.status === 'escaped' ? 'Escaped the mine' : 'Burned by the dragon'}</div>
        </div>
      </div>
      <div class="res-gold">${p.status === 'escaped' ? `${ART.goldCoin}${p.gold}` : 'Burned'}</div>`;
    resultsList.append(row);
  });

  showScreen('end');
  recap = buildRecap(headline, sub, ranked, topGold);
}

function buildRecap(headline, sub, ranked, topGold) {
  const W = 1080, H = 720;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#20152d');
  bg.addColorStop(1, '#100a17');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const g1 = ctx.createRadialGradient(160, 120, 20, 160, 120, 360);
  g1.addColorStop(0, 'rgba(255, 84, 48, 0.28)');
  g1.addColorStop(1, 'transparent');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  const g2 = ctx.createRadialGradient(920, 140, 20, 920, 140, 360);
  g2.addColorStop(0, 'rgba(62, 229, 152, 0.22)');
  g2.addColorStop(1, 'transparent');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, W, H);

  ctx.strokeStyle = 'rgba(245, 184, 46, 0.42)';
  ctx.lineWidth = 4;
  roundRect(ctx, 36, 36, W - 72, H - 72, 28);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5b82e';
  ctx.font = '800 26px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText("DRAGON'S MINE", W / 2, 108);

  ctx.fillStyle = '#ffe584';
  ctx.font = '900 54px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText(headline, W / 2, 182);

  ctx.fillStyle = '#b9a7c2';
  ctx.font = '600 24px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText(sub, W / 2, 228);

  const startY = 278;
  const rowH = 82;
  ranked.forEach((p, idx) => {
    const y = startY + idx * (rowH + 14);
    const isWinner = p.status === 'escaped' && p.gold === topGold;

    ctx.fillStyle = isWinner ? 'rgba(245, 184, 46, 0.18)' : 'rgba(255, 255, 255, 0.05)';
    roundRect(ctx, 96, y, W - 192, rowH, 18);
    ctx.fill();

    ctx.strokeStyle = isWinner ? '#f5b82e' : 'rgba(255, 224, 170, 0.16)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(146, y + rowH / 2, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#fbf3e6';
    ctx.font = '800 30px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(p.name, 182, y + 38);

    ctx.fillStyle = p.status === 'escaped' ? '#3ee598' : '#ff8c75';
    ctx.font = '700 20px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(p.status === 'escaped' ? 'Escaped the mine' : 'Burned by the dragon', 182, y + 66);

    ctx.textAlign = 'right';
    ctx.fillStyle = p.status === 'escaped' ? '#ffe584' : '#ff8c75';
    ctx.font = '900 34px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(p.status === 'escaped' ? `${p.gold} Gold` : 'Burned', W - 126, y + 52);
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = '#b9a7c2';
  ctx.font = '600 20px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText(GAME_URL.replace(/^https?:\/\//, ''), W / 2, H - 58);

  return new Promise(resolve => c.toBlob(blob => resolve(blob), 'image/png'));
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// ---- Share Button & Panel ----
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

async function share(includeRecap = true) {
  const text = includeRecap && lastResultSummary
    ? `${lastResultSummary} Play Dragon's Mine: ${GAME_URL}`
    : `Play Dragon's Mine — a push-your-luck card game for 1–4 miners: ${GAME_URL}`;
  const blob = includeRecap && recap ? await recap.catch(() => null) : null;
  const file = blob && new File([blob], 'dragons-mine-score.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: "Dragon's Mine", text, url: GAME_URL });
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
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: "Dragon's Mine", text, url: GAME_URL }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}

// ---- Dialogs & Events ----
function openPause() {
  if (!pauseDialog.open) pauseDialog.showModal();
}

[rulesDialog, pauseDialog].forEach(dlg => {
  dlg.addEventListener('click', e => {
    if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
  });
});

soundBtn.addEventListener('click', () => {
  soundOn = !soundOn;
  store.set('sound', soundOn);
  syncPrefButtons();
  if (soundOn) sfx.tap();
});

vibeBtn.addEventListener('click', () => {
  vibeOn = !vibeOn;
  store.set('vibe', vibeOn);
  syncPrefButtons();
  if (vibeOn) buzz(15);
});

rulesBtn.addEventListener('click', () => { sfx.tap(); rulesDialog.showModal(); });
setupRulesBtn.addEventListener('click', () => { sfx.tap(); rulesDialog.showModal(); });
menuBtn.addEventListener('click', () => { sfx.tap(); openPause(); });
resumeBtn.addEventListener('click', () => { sfx.tap(); pauseDialog.close(); });
restartMatchBtn.addEventListener('click', () => { pauseDialog.close(); startMatch(); });
backSetupBtn.addEventListener('click', () => {
  matchGen++;
  pauseDialog.close();
  renderSetup();
  showScreen('setup');
});

startBtn.addEventListener('click', startMatch);
mineDeckBtn.addEventListener('click', handleMineDraw);
exitDeckBtn.addEventListener('click', handleExitDraw);
stopBtn.addEventListener('click', handleStopTurn);
playAgainBtn.addEventListener('click', startMatch);
changePlayersBtn.addEventListener('click', () => {
  sfx.tap();
  renderSetup();
  showScreen('setup');
});
setupShareBtn.addEventListener('click', () => share(false));
endShareBtn.addEventListener('click', () => share(true));

// ---- Init ----
syncPrefButtons();
renderSetup();
showScreen('setup');
