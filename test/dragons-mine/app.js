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

const DRAGON_SVG = `<svg viewBox="0 0 64 64" width="100%" height="100%" aria-hidden="true">
  <path d="M10 38C10 22 20 12 34 12C45 12 54 19 56 30L49 28L53 38L44 37C41 46 33 52 22 52C15 52 10 46 10 38Z" fill="#ff5436" stroke="#290909" stroke-width="3" stroke-linejoin="round"/>
  <path d="M22 14L14 5L26 10M35 12L34 4L41 11" fill="#ffe074" stroke="#290909" stroke-width="2.5" stroke-linejoin="round"/>
  <circle cx="38" cy="24" r="4" fill="#ffe074"/>
  <circle cx="39" cy="24" r="1.8" fill="#1b0909"/>
  <path d="M51 34L61 31L56 37L62 41L50 40Z" fill="#ffd447"/>
</svg>`;

// ---- DOM refs ----
const $ = id => document.getElementById(id);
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
const cardIcon = $('cardIcon');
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

// ---- Preferences & Audio/Haptics ----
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
function ensureAudio() {
  if (!soundOn) return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
  return audioCtx;
}

function tone(freq, dur, type = 'triangle', gainVal = 0.14, delay = 0, slideTo = null) {
  const ctx = ensureAudio();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + dur + 0.02);
}

const sfx = {
  gold(streak = 1) {
    const base = 520 * Math.pow(1.08, Math.min(streak - 1, 8));
    tone(base, 0.12, 'triangle', 0.15, 0);
    tone(base * 1.25, 0.18, 'sine', 0.14, 0.07);
  },
  dragon() {
    tone(150, 0.35, 'sawtooth', 0.18, 0, 58);
    tone(95, 0.42, 'square', 0.12, 0.06, 42);
  },
  burn() {
    tone(240, 0.45, 'sawtooth', 0.18, 0, 52);
    tone(120, 0.5, 'sawtooth', 0.16, 0.12, 38);
  },
  step() {
    tone(330, 0.08, 'triangle', 0.12, 0, 440);
    tone(440, 0.1, 'triangle', 0.12, 0.07, 560);
  },
  swap() {
    tone(420, 0.12, 'sine', 0.14, 0, 680);
    tone(680, 0.14, 'sine', 0.14, 0.1, 460);
  },
  escape() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, 'triangle', 0.15, i * 0.08));
  },
  stop() {
    tone(392, 0.1, 'sine', 0.11, 0);
    tone(523, 0.14, 'sine', 0.12, 0.07);
  },
  tap() {
    tone(300, 0.05, 'sine', 0.06, 0);
  },
};

function buzz(pattern) {
  if (vibeOn) navigator.vibrate?.(pattern);
}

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
  soundBtn.textContent = soundOn ? '🔊' : '🔇';
  vibeBtn.setAttribute('aria-pressed', String(vibeOn));
  vibeBtn.textContent = vibeOn ? '📳' : '📴';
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
      toggle.textContent = seat.bot ? '🤖 Bot' : '👤 Human';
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
      tag.textContent = '👤 Human';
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
  for (let i = 0; i < 10; i++) deck.push({ kind: 'gold', value: 1, title: '+1 Gold Nugget', icon: '🪙' });
  for (let i = 0; i < 7; i++) deck.push({ kind: 'gold', value: 2, title: '+2 Gold Nuggets', icon: '💰' });
  for (let i = 0; i < 3; i++) deck.push({ kind: 'gold', value: 3, title: '+3 Gold Vein!', icon: '👑' });
  for (let i = 0; i < 8; i++) deck.push({ kind: 'dragon', value: 1, title: 'Dragon Awakens!', icon: '🐉' });
  return shuffle(deck);
}

function buildExitDeck(playerCount) {
  const deck = [];
  if (playerCount === 1) {
    for (let i = 0; i < 11; i++) deck.push({ kind: 'step', steps: 1, title: '+1 Step Forward', icon: '🥾', sub: 'Move 1 room toward the Exit.' });
    for (let i = 0; i < 8; i++) deck.push({ kind: 'step', steps: 2, title: '+2 Steps Sprint!', icon: '💨', sub: 'Move 2 rooms toward the Exit.' });
    for (let i = 0; i < 5; i++) deck.push({ kind: 'all', steps: 1, title: 'Mine Cart Surge', icon: '🛒', sub: 'Move 1 room toward the Exit.' });
  } else {
    for (let i = 0; i < 9; i++) deck.push({ kind: 'step', steps: 1, title: '+1 Step Forward', icon: '🥾', sub: 'Move 1 room toward the Exit.' });
    for (let i = 0; i < 6; i++) deck.push({ kind: 'step', steps: 2, title: '+2 Steps Sprint!', icon: '💨', sub: 'Move 2 rooms toward the Exit.' });
    for (let i = 0; i < 5; i++) deck.push({ kind: 'swap', title: 'Swap Places', icon: '🔄', sub: 'Trade rooms with another miner!' });
    for (let i = 0; i < 4; i++) deck.push({ kind: 'all', steps: 1, title: 'All Miners +1 Step', icon: '🛒', sub: 'Every miner moves 1 room toward the Exit.' });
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
      status: 'active', // 'active' | 'escaped' | 'burned'
      escapeOrder: null,
    });
  }

  state = {
    players,
    dragonPos: 0,
    turnIndex: 0,
    turnMode: 'idle', // 'idle' | 'mining' | 'swap' | 'resolving' | 'over'
    turnGold: 0,
    turnStreak: 0,
    escapeCounter: 0,
    mineDeck: buildMineDeck(),
    mineDiscard: [],
    exitDeck: buildExitDeck(count),
    exitDiscard: [],
    lastCard: null,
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
  sfx.tap();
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
  }
  const card = state.mineDeck.pop();
  state.mineDiscard.push(card);
  return card;
}

function drawFromExit() {
  if (state.exitDeck.length === 0) {
    state.exitDeck = shuffle(state.exitDiscard);
    state.exitDiscard = [];
  }
  const card = state.exitDeck.pop();
  state.exitDiscard.push(card);
  return card;
}

function setCardDisplay(kind, kicker, icon, title, sub) {
  revealCard.className = 'reveal-card' + (kind ? ' kind-' + kind : '');
  void revealCard.offsetWidth; // trigger pop animation
  revealCard.classList.add('pop');
  cardKicker.textContent = kicker;
  cardIcon.textContent = icon;
  cardTitle.textContent = title;
  cardSub.textContent = sub;
}

function renderAll() {
  if (!state) return;
  const cur = currentPlayer();
  const isHumanTurn = cur && !cur.bot && state.turnMode !== 'resolving' && state.turnMode !== 'over';

  // Top turn pill
  if (cur) {
    turnDot.style.background = cur.color;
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
      d.innerHTML = DRAGON_SVG;
      tokens.append(d);
    }

    for (const p of minersHere) {
      const isTarget = state.turnMode === 'swap' && state.swapTargets.includes(p.id);
      const tok = document.createElement(isTarget ? 'button' : 'div');
      if (isTarget) tok.type = 'button';
      tok.className = 'miner-token'
        + (cur && p.id === cur.id && state.turnMode !== 'over' ? ' is-current' : '')
        + (isTarget ? ' is-swap-target' : '');
      tok.style.background = p.color;
      tok.textContent = p.short;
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
        ? 'Burned 🔥'
        : `Room ${p.pos + 1}`;

    card.innerHTML = `
      <div class="p-top">
        <span class="p-name"><span class="p-dot" style="background:${p.color}"></span>${escapeHtml(p.name)}</span>
      </div>
      <div class="p-stats">
        <span class="p-gold">🪙 ${p.gold}</span>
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

  // Swap picker buttons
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

  // Deck counts & button enabled states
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

  // Ensure current player is active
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
    ? '⚠️ The Dragon is right behind you! Consider an Exit card.'
    : `Room ${cur.pos + 1} · Dragon is ${gap} room${gap === 1 ? '' : 's'} away.`;

  setCardDisplay('', cur.bot ? `${cur.name} (BOT)` : `${cur.name}'S TURN`, cur.bot ? '🤖' : '⛏️',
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
    sfx.gold(state.turnStreak);
    buzz(15);

    setCardDisplay(
      'gold',
      `${cur.name} · MINE DECK`,
      card.icon,
      card.title,
      cur.bot
        ? `${cur.name} now has ${cur.gold} gold.`
        : `Draw again for more gold, or Stop safely! (Total: ${cur.gold} gold)`
    );
    renderAll();

    if (cur.bot) {
      const gen = matchGen;
      setTimeout(() => { if (gen === matchGen) runBotStep(); }, 780);
    }
  } else {
    // Dragon card!
    state.turnMode = 'resolving';
    state.dragonPos = Math.min(EXIT_ROOM, state.dragonPos + 1);
    boardWrap.classList.remove('shake');
    void boardWrap.offsetWidth;
    boardWrap.classList.add('shake');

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
      buzz([40, 40, 80]);
    } else {
      sfx.dragon();
      buzz(45);
    }

    const sub = burnedNames.length > 0
      ? `Dragon moved to Room ${state.dragonPos + 1} and burned ${burnedNames.join(', ')}! Turn over.`
      : `Dragon moved closer to Room ${state.dragonPos + 1}! ${cur.name}'s turn is over.`;

    setCardDisplay('dragon', `${cur.name} · DRAGON!`, '🐉', 'Dragon Advances!', sub);
    renderAll();

    const gen = matchGen;
    setTimeout(() => {
      if (gen !== matchGen) return;
      if (checkAllDone()) finishGame();
      else { advanceTurnIndex(); beginTurn(); }
    }, burnedNames.length > 0 ? 1500 : 1150);
  }
}

function handleStopTurn() {
  if (!state || state.turnMode !== 'mining') return;
  const cur = currentPlayer();
  state.turnMode = 'resolving';
  sfx.stop();
  buzz(12);
  setCardDisplay('gold', `${cur.name} STOPPED`, '🛡️', `Banked +${state.turnGold} Gold`, `Safe stop! ${cur.name} now holds ${cur.gold} gold.`);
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
    if (escaped) { sfx.escape(); buzz([20, 30, 40]); }
    else { sfx.step(); buzz(15); }

    const sub = escaped
      ? `${cur.name} reached the Exit and escaped with ${cur.gold} gold!`
      : `${cur.name} moved to Room ${cur.pos + 1}.`;
    setCardDisplay('exit', `${cur.name} · EXIT DECK`, escaped ? '🎉' : card.icon, escaped ? 'Escaped!' : card.title, sub);
    renderAll();
    endTurnAfterDelay(escaped ? 1400 : 1000);
  } else if (card.kind === 'all') {
    state.turnMode = 'resolving';
    const escapedNames = [];
    for (const p of state.players) {
      if (p.status === 'active') {
        if (moveMiner(p, card.steps)) escapedNames.push(p.name);
      }
    }
    if (escapedNames.length > 0) { sfx.escape(); buzz([20, 30, 40]); }
    else { sfx.step(); buzz(15); }

    const sub = escapedNames.length > 0
      ? `All miners stepped forward! Escaped: ${escapedNames.join(', ')}.`
      : 'Every active miner stepped 1 room closer to the Exit!';
    setCardDisplay('exit', `${cur.name} · EXIT DECK`, card.icon, card.title, sub);
    renderAll();
    endTurnAfterDelay(escapedNames.length > 0 ? 1400 : 1050);
  } else if (card.kind === 'swap') {
    const candidates = state.players
      .filter(p => p.id !== cur.id && p.status === 'active' && p.pos !== cur.pos)
      .map(p => p.id);

    if (candidates.length === 0) {
      // No other active miner in a different room -> helpful +1 Step fallback
      state.turnMode = 'resolving';
      const escaped = moveMiner(cur, 1);
      if (escaped) { sfx.escape(); buzz([20, 30, 40]); }
      else { sfx.step(); buzz(15); }
      setCardDisplay(
        'exit',
        `${cur.name} · SWAP → +1 STEP`,
        '🥾',
        escaped ? 'Escaped!' : 'No Swap Target → +1 Step',
        escaped
          ? `${cur.name} stepped out of the mine with ${cur.gold} gold!`
          : `Nobody in another room to swap with, so ${cur.name} moves to Room ${cur.pos + 1}.`
      );
      renderAll();
      endTurnAfterDelay(1150);
    } else if (candidates.length === 1 || cur.bot) {
      // Pick best target for bot (furthest toward exit), or the sole candidate
      let targetId = candidates[0];
      if (cur.bot && candidates.length > 1) {
        candidates.sort((a, b) => state.players[b].pos - state.players[a].pos);
        targetId = candidates[0];
      }
      resolveSwapWith(targetId);
    } else {
      // Human chooses among 2+ targets
      state.turnMode = 'swap';
      state.swapTargets = candidates;
      sfx.tap();
      setCardDisplay('exit', `${cur.name} · SWAP PLACES`, '🔄', 'Choose a Miner to Swap', 'Tap a glowing miner on the board or below.');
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
  setCardDisplay(
    'exit',
    `${cur.name} · SWAP PLACES`,
    '🔄',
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
    // Decide between Mine Deck and Exit Deck
    if (gap <= 1) {
      handleExitDraw();
      return;
    }
    if (gap === 2 && (bot.gold >= 4 || distToExit <= 2)) {
      handleExitDraw();
      return;
    }
    if (bot.gold >= 9 && distToExit <= 3) {
      handleExitDraw();
      return;
    }
    handleMineDraw();
  } else if (state.turnMode === 'mining') {
    // Push-your-luck stop heuristic
    const maxStreak = gap >= 4 ? 3 : gap === 3 ? 2 : 1;
    const stopChance = state.turnStreak >= maxStreak ? 0.78 : (gap <= 2 ? 0.55 : 0.25);
    if (Math.random() < stopChance) {
      handleStopTurn();
    } else {
      handleMineDraw();
    }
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
  }

  endHeadline.textContent = headline;
  endSub.textContent = sub;

  resultsList.innerHTML = '';
  const topGold = escaped.length ? escaped[0].gold : -1;
  ranked.forEach((p, idx) => {
    const isWinner = p.status === 'escaped' && p.gold === topGold;
    const row = document.createElement('div');
    row.className = 'res-row' + (isWinner ? ' is-winner' : '') + (p.status === 'burned' ? ' is-burned' : '');
    const rankIcon = isWinner ? '🏆' : p.status === 'burned' ? '🔥' : `#${idx + 1}`;
    row.innerHTML = `
      <div class="res-left">
        <span class="res-rank">${rankIcon}</span>
        <span class="p-dot" style="background:${p.color};width:12px;height:12px"></span>
        <div>
          <div class="res-name">${escapeHtml(p.name)}</div>
          <div class="res-tag">${p.status === 'escaped' ? 'Escaped the mine' : 'Burned by the dragon'}</div>
        </div>
      </div>
      <div class="res-gold">${p.status === 'escaped' ? `🪙 ${p.gold}` : '0 Gold'}</div>`;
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

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#1e1529');
  bg.addColorStop(1, '#110b17');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle glow accents
  const g1 = ctx.createRadialGradient(160, 120, 20, 160, 120, 340);
  g1.addColorStop(0, 'rgba(255, 84, 54, 0.24)');
  g1.addColorStop(1, 'transparent');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, W, H);

  const g2 = ctx.createRadialGradient(920, 140, 20, 920, 140, 340);
  g2.addColorStop(0, 'rgba(62, 224, 146, 0.18)');
  g2.addColorStop(1, 'transparent');
  ctx.fillStyle = g2;
  ctx.fillRect(0, 0, W, H);

  // Outer card frame
  ctx.strokeStyle = 'rgba(245, 184, 46, 0.35)';
  ctx.lineWidth = 4;
  roundRect(ctx, 36, 36, W - 72, H - 72, 28);
  ctx.stroke();

  // Header
  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5b82e';
  ctx.font = '800 26px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText("DRAGON'S MINE", W / 2, 108);

  ctx.fillStyle = '#ffe074';
  ctx.font = '900 54px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText(headline, W / 2, 182);

  ctx.fillStyle = '#b5a6be';
  ctx.font = '600 24px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.fillText(sub, W / 2, 228);

  // Results rows
  const startY = 278;
  const rowH = 82;
  ranked.forEach((p, idx) => {
    const y = startY + idx * (rowH + 14);
    const isWinner = p.status === 'escaped' && p.gold === topGold;

    ctx.fillStyle = isWinner ? 'rgba(245, 184, 46, 0.16)' : 'rgba(255, 255, 255, 0.05)';
    roundRect(ctx, 96, y, W - 192, rowH, 18);
    ctx.fill();

    ctx.strokeStyle = isWinner ? '#f5b82e' : 'rgba(255, 224, 170, 0.14)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Color dot
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(146, y + rowH / 2, 16, 0, Math.PI * 2);
    ctx.fill();

    // Name + status
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f7efe2';
    ctx.font = '800 30px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(p.name, 182, y + 38);

    ctx.fillStyle = p.status === 'escaped' ? '#3ee092' : '#ff8570';
    ctx.font = '700 20px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(p.status === 'escaped' ? 'Escaped the mine' : 'Burned by the dragon', 182, y + 66);

    // Gold
    ctx.textAlign = 'right';
    ctx.fillStyle = p.status === 'escaped' ? '#ffe074' : '#ff8570';
    ctx.font = '900 34px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.fillText(p.status === 'escaped' ? `${p.gold} Gold` : 'Burned', W - 126, y + 52);
  });

  // Footer URL
  ctx.textAlign = 'center';
  ctx.fillStyle = '#b5a6be';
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
