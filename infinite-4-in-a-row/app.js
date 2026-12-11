'use strict';
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All games in the arcade share one localStorage, so every key gets this app's prefix.
const APP = 'infinite-4-in-a-row';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};

const { COLS, ROWS } = C4;
const $ = id => document.getElementById(id);
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const LEVEL_NAME = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };

let cfg = Object.assign({ opp: 'bot', level: 'medium', starter: 1, mode: 'classic', target: 3 }, store.get('cfg', {}));
let opts = Object.assign({ sound: true, vib: true, seenRules: false }, store.get('opts', {}));
let record = store.get('record', {}); // { easy: [wins, losses], ... }
let state = null, hist = [], recorded = false, busy = false, botReq = 0, cell = 48;
const HUMAN = 1, BOT = 2;
const grid = () => Array.from({ length: ROWS }, () => new Array(COLS).fill(null));
let els = grid();

/* ================= sound + vibration ================= */
let ac = null;
function audio() {
  if (!opts.sound) return null;
  try { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch { ac = null; }
  return ac;
}
function tone(freq, dur, type = 'sine', vol = .2, slideTo = 0, delay = 0) {
  const a = audio(); if (!a) return;
  const t = a.currentTime + delay, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur, vol = .15, from = 2000, to = 300) {
  const a = audio(); if (!a) return;
  const t = a.currentTime, n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  src.buffer = buf; f.type = 'bandpass'; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.value = vol; src.connect(f).connect(g).connect(a.destination); src.start(t);
}
const sfx = {
  land(r) { tone(170 + r * 26, .12, 'triangle', .28, 90); noise(.05, .12, 3000, 1200); },
  drain() { tone(520, .45, 'sine', .16, 90); noise(.45, .14, 1800, 200); },
  pop() { tone(440, .16, 'square', .07, 1300); tone(660, .2, 'sine', .14, 1760, .06); },
  win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, .32, 'triangle', .2, 0, i * .11)); },
  lose() { [392, 330, 262].forEach((f, i) => tone(f, .35, 'triangle', .16, 0, i * .14)); },
};
const buzz = p => { if (opts.vib) try { navigator.vibrate?.(p); } catch {} };

/* ================= layout ================= */
function layout() {
  const pa = $('playArea').getBoundingClientRect();
  const w = Math.min(window.innerWidth, 560) - 36;
  const hAvail = pa.height - 80; // room for the meter, its text and the stats
  cell = Math.max(30, Math.floor(Math.min(w / COLS, hAvail / (ROWS + 1.3))));
  document.documentElement.style.setProperty('--cell', cell + 'px');
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (els[r][c]) place(els[r][c], r, c);
  if (ghost) place(ghost, ROWS, ghostCol);
}
const xy = (r, c) => `translate(${c * cell}px, ${(ROWS - r) * cell}px)`; // row ROWS is the strip above the board
function place(el, r, c) { el.style.transform = xy(r, c); }
function makeChip(p, r, c) {
  const el = document.createElement('div'); el.className = 'chip p' + p; place(el, r, c);
  $('chips').appendChild(el); return el;
}
function renderAll() {
  $('chips').textContent = ''; els = grid(); ghost = null;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const p = state.b[r * COLS + c]; if (p) els[r][c] = makeChip(p, r, c);
  }
  if (state.winCells) for (const [r, c] of state.winCells) els[r][c]?.classList.add('win');
  updateUI(); idleGhost();
}

/* ================= UI state ================= */
const isBotGame = () => cfg.opp === 'bot';
const nameOf = p => isBotGame() ? (p === HUMAN ? 'You' : LEVEL_NAME[cfg.level] + ' bot') : (p === 1 ? 'Red' : 'Yellow');
const humanTurn = () => state && !state.winner && (!isBotGame() || state.turn === HUMAN);
let thinking = false;
function updateUI() {
  $('name1').textContent = nameOf(1); $('name2').textContent = nameOf(2);
  const mara = state.mode !== 'classic';
  $('sc1').textContent = mara ? state.score[1] : ''; $('sc2').textContent = mara ? state.score[2] : '';
  $('pl1').classList.toggle('on', !state.winner && state.turn === 1);
  $('pl2').classList.toggle('on', !state.winner && state.turn === 2);
  const st = $('status');
  st.classList.toggle('think', thinking);
  if (state.winner) st.textContent = isBotGame() ? (state.winner === HUMAN ? 'You win!' : 'Bot wins') : nameOf(state.winner) + ' wins!';
  else if (thinking) st.textContent = 'Thinking';
  else if (isBotGame()) st.textContent = 'Your turn';
  else st.textContent = nameOf(state.turn) + "'s turn";
  $('targetTxt').style.display = mara ? '' : 'none'; $('targetN').textContent = state.target;
  $('drained').textContent = state.cleared; $('movesN').textContent = state.moves;
  // Bottom-row meter: one bar per column.
  const filled = state.h.filter(x => x > 0).length;
  const m = $('meter');
  if (!m.children.length) for (let c = 0; c < COLS; c++) m.appendChild(document.createElement('i'));
  [...m.children].forEach((i, c) => { i.className = state.h[c] > 0 ? 'f' : (filled === COLS - 1 ? 'last' : ''); });
  $('meterTxt').textContent = filled === COLS - 1 ? 'Last empty column: a chip there drains the bottom row'
    : `Bottom row ${filled}/${COLS}`;
  $('floorLine').classList.toggle('hot', filled === COLS - 1);
  $('undoBtn').disabled = busy || !hist.length;
  $('soundBtn').innerHTML = opts.sound
    ? '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>'
    : '<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
}
function flash(text) { const f = $('flash'); f.textContent = text; f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }
let toastT = 0;
function toast(t) { const el = $('toast'); el.textContent = t; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200); }

/* ================= animation ================= */
const wait = ms => new Promise(r => setTimeout(r, ms));
function anim(el, frames, o) { try { return el.animate(frames, o).finished.catch(() => {}); } catch { return wait(o.duration || 0); } }
async function animate(events) {
  for (const e of events) {
    if (e.t === 'drop') {
      const el = makeChip(e.p, e.r, e.c); els[e.r][e.c] = el;
      const dist = ROWS - e.r, dur = 170 + 52 * dist;
      const from = xy(ROWS, e.c), to = xy(e.r, e.c), up = `translate(${e.c * cell}px, ${(ROWS - e.r) * cell - cell * .12}px)`;
      setTimeout(() => { sfx.land(e.r); buzz(12); }, dur * .68);
      await anim(el, [
        { transform: from, easing: 'cubic-bezier(.5,0,1,.6)' },
        { transform: to, offset: .68, easing: 'ease-out' },
        { transform: up, offset: .84, easing: 'ease-in' },
        { transform: to }], { duration: dur });
    } else if (e.t === 'win') {
      if (e.cells) for (const [r, c] of e.cells) els[r][c]?.classList.add('win');
    } else if (e.t === 'pop') {
      await wait(120);
      sfx.pop(); buzz([20, 40, 20]);
      for (const l of e.lines) bumpScore(l.p);
      const n = e.lines.length;
      flash(n > 1 ? `+${n}  ${n === 2 ? 'Double' : 'Combo'}!` : '+1');
      await Promise.all(e.cells.map(([r, c]) => {
        const el = els[r][c]; els[r][c] = null; if (!el) return null;
        el.classList.add('win');
        return anim(el, [{ opacity: 1, scale: '1' }, { opacity: 1, scale: '1.25', offset: .5 }, { opacity: 0, scale: '.2' }],
          { duration: 420, easing: 'ease-in', fill: 'forwards' }).then(() => el.remove());
      }));
      updateScores(e.score);
    } else if (e.t === 'fall') {
      const moved = e.moves.map(m => ({ m, el: els[m.from][m.c] }));
      for (const { m } of moved) els[m.from][m.c] = null;
      await Promise.all(moved.map(({ m, el }) => {
        els[m.to][m.c] = el; if (!el) return null;
        const dur = 140 + 55 * (m.from - m.to);
        return anim(el, [{ transform: xy(m.from, m.c), easing: 'cubic-bezier(.5,0,1,.6)' }, { transform: xy(m.to, m.c) }], { duration: dur })
          .then(() => place(el, m.to, m.c));
      }));
      sfx.land(0);
    } else if (e.t === 'drain') {
      await wait(90);
      for (let c = 0; c < COLS; c++) els[0][c]?.classList.add('drain');
      await wait(560);
      sfx.drain(); buzz(35); flash('Row drained ↓');
      const all = [];
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const el = els[r][c]; if (!el) continue;
        all.push(anim(el, [{ transform: xy(r, c) }, { transform: xy(r - 1, c), opacity: r === 0 ? .2 : 1 }],
          { duration: 460, easing: 'cubic-bezier(.45,0,.3,1)', fill: 'forwards' }).then(() => {
          if (r === 0) el.remove(); else { place(el, r - 1, c); el.getAnimations?.().forEach(a => a.cancel()); }
        }));
      }
      await Promise.all(all);
      els.shift(); els.push(new Array(COLS).fill(null));
    }
  }
}
function bumpScore(p) { const el = $('sc' + p); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
function updateScores(sc) { $('sc1').textContent = sc[1]; $('sc2').textContent = sc[2]; }

/* ================= game flow ================= */
function save() { store.set('game', { s: state, hist: hist.slice(-80), recorded }); }
function newGame(starter) {
  if (starter) cfg.starter = starter;
  store.set('cfg', cfg);
  state = C4.newState(cfg.mode, +cfg.target, +cfg.starter);
  hist = []; recorded = false; botReq++; thinking = false; busy = false;
  closeAll(); renderAll(); save(); armBack(); keepAwake();
  recap = null;
  maybeBot();
}
async function playCol(c, byBot) {
  if (busy || !state || state.winner || state.h[c] >= ROWS) return;
  if (!byBot && !humanTurn()) return;
  busy = true; hideGhost();
  hist.push(C4.clone(state));
  const events = C4.play(state, c);
  $('undoBtn').disabled = true;
  await animate(events);
  busy = false; save(); updateUI(); idleGhost();
  if (state.winner) return finish();
  maybeBot();
}

let worker = null;
try { worker = new Worker('bot-worker.js'); } catch { worker = null; }
const pending = {};
if (worker) {
  worker.onmessage = e => { const f = pending[e.data.id]; delete pending[e.data.id]; f?.(e.data.col); };
  worker.onerror = () => { worker = null; };
}
function askBot(s, level) {
  const id = ++botReq;
  return new Promise(res => {
    if (worker) { pending[id] = col => res({ id, col }); worker.postMessage({ id, state: s, level }); }
    else setTimeout(() => res({ id, col: C4.choose(C4.clone(s), level) }), 30);
  });
}
async function maybeBot() {
  if (!isBotGame() || !state || state.winner || state.turn !== BOT || busy || thinking || anyOpen()) return;
  thinking = true; hideGhost(); updateUI();
  const t0 = Date.now();
  const { id, col } = await askBot(state, cfg.level);
  if (id !== botReq) return; // cancelled (undo / new game)
  const minWait = 450 - (Date.now() - t0);
  if (minWait > 0) await wait(minWait);
  if (id !== botReq) return;
  thinking = false;
  playCol(col, true);
}

function undo() {
  if (busy || !hist.length) return;
  botReq++; thinking = false;
  if (isBotGame()) {
    let s;
    do { s = hist.pop(); } while (hist.length && s.turn !== HUMAN);
    state = s;
  } else state = hist.pop();
  closeAll(); renderAll(); save();
  maybeBot();
}

function finish() {
  const w = state.winner;
  const humanWon = !isBotGame() || w === HUMAN;
  if (humanWon) { sfx.win(); buzz([30, 60, 30, 60, 80]); } else { sfx.lose(); buzz(120); }
  if (isBotGame() && !recorded) {
    const r = record[cfg.level] || [0, 0]; r[w === HUMAN ? 0 : 1]++; record[cfg.level] = r; store.set('record', record); recorded = true; save();
  }
  recap = buildRecap();
  setTimeout(showEnd, state.mode === 'classic' ? 1300 : 700);
}
function resultText() {
  const s = state, w = s.winner;
  if (isBotGame()) return w === HUMAN ? 'You win!' : `The ${LEVEL_NAME[cfg.level]} bot wins`;
  return (w === 1 ? 'Red' : 'Yellow') + ' wins!';
}
function subText() {
  const s = state, parts = [`${s.moves} moves`, `${s.cleared} row${s.cleared === 1 ? '' : 's'} drained`];
  if (s.mode !== 'classic') parts.unshift(`${s.score[1]}–${s.score[2]}`);
  return parts.join(' · ');
}
function showEnd() {
  if (!state.winner) return;
  const t = $('endTitle'); t.textContent = resultText(); t.className = 'p' + state.winner;
  $('endSub').textContent = subText() + (state.mode === 'classic' ? '' : ' · Marathon to ' + state.target);
  const r = record[cfg.level];
  $('endRecord').textContent = isBotGame() && r ? `Your record vs the ${LEVEL_NAME[cfg.level]} bot: ${r[0]} won, ${r[1]} lost` : '';
  open('endVeil');
}

/* ================= share ================= */
let recap = null;
function buildRecap() {
  const s = C4.clone(state), W = 1080, H = 1350, cv = document.createElement('canvas');
  cv.width = W; cv.height = H; const g = cv.getContext('2d');
  const bg = g.createRadialGradient(W / 2, 0, 50, W / 2, 0, H); bg.addColorStop(0, '#232a78'); bg.addColorStop(.6, '#0d1030'); bg.addColorStop(1, '#0d1030');
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.textAlign = 'center'; g.fillStyle = '#eef0ff';
  g.font = '900 80px system-ui, -apple-system, Roboto, sans-serif'; g.fillText('Infinite 4-in-a-row', W / 2, 140);
  g.fillStyle = s.winner === 1 ? '#ff3b55' : '#ffc527';
  g.font = '900 66px system-ui, -apple-system, Roboto, sans-serif'; g.fillText(resultText(), W / 2, 250);
  g.fillStyle = '#9aa0d0'; g.font = '500 38px system-ui, -apple-system, Roboto, sans-serif';
  g.fillText(subText() + (isBotGame() ? ' · vs ' + LEVEL_NAME[cfg.level] + ' bot' : ''), W / 2, 315);
  // board
  const cs = 128, bx = (W - cs * COLS) / 2, by = 380;
  g.fillStyle = '#1a2fa6'; rr(g, bx - 22, by - 22, cs * COLS + 44, cs * ROWS + 44, 40); g.fill();
  const bgB = g.createLinearGradient(0, by, 0, by + cs * ROWS); bgB.addColorStop(0, '#4766ff'); bgB.addColorStop(.4, '#2d4fe0'); bgB.addColorStop(1, '#1a2fa6');
  g.fillStyle = bgB; rr(g, bx, by, cs * COLS, cs * ROWS, 24); g.fill();
  const win = new Set((s.winCells || []).map(([r, c]) => r * COLS + c));
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const x = bx + c * cs + cs / 2, y = by + (ROWS - 1 - r) * cs + cs / 2, p = s.b[r * COLS + c];
    g.beginPath(); g.arc(x, y, cs * .4, 0, 7);
    if (!p) { g.fillStyle = '#0d1030'; g.fill(); continue; }
    const gr = g.createRadialGradient(x - cs * .12, y - cs * .14, 4, x, y, cs * .42);
    if (p === 1) { gr.addColorStop(0, '#ff9aa8'); gr.addColorStop(.45, '#ff3b55'); gr.addColorStop(1, '#c4122f'); }
    else { gr.addColorStop(0, '#fff0b0'); gr.addColorStop(.45, '#ffc527'); gr.addColorStop(1, '#d98e00'); }
    g.fillStyle = gr; g.fill();
    if (win.has(r * COLS + c)) { g.lineWidth = 10; g.strokeStyle = '#fff'; g.stroke(); }
  }
  g.fillStyle = '#eef0ff'; g.font = '700 40px system-ui, -apple-system, Roboto, sans-serif';
  g.fillText('The floor keeps falling. No draws, ever.', W / 2, by + cs * ROWS + 110);
  g.fillStyle = '#9aa0d0'; g.font = '500 34px system-ui, -apple-system, Roboto, sans-serif';
  g.fillText(GAME_URL.replace(/^https?:\/\//, ''), W / 2, H - 60);
  return new Promise(res => cv.toBlob(b => res(b), 'image/png'));
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function shareText() {
  const s = state, w = s.winner;
  let t;
  if (isBotGame()) t = w === HUMAN ? `I beat the ${LEVEL_NAME[cfg.level]} bot at Infinite 4-in-a-row` : `The ${LEVEL_NAME[cfg.level]} bot beat me at Infinite 4-in-a-row`;
  else t = `${w === 1 ? 'Red' : 'Yellow'} won our game of Infinite 4-in-a-row`;
  return `${t} (${subText()}). 4-in-a-row where the bottom row drains away, so it never ends. Your turn: ${GAME_URL}`;
}
async function share(withRecap) {
  const text = withRecap ? shareText() : `Infinite 4-in-a-row: the bottom row drains away, so no game is ever a draw. Play: ${GAME_URL}`;
  const blob = withRecap && recap ? await recap : null;
  const file = blob && new File([blob], 'infinite-4-in-a-row.png', { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Infinite 4-in-a-row', text, url: GAME_URL });
  } catch (e) { if (e?.name === 'AbortError') return; }
  if (blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'infinite-4-in-a-row.png'; a.click(); }
  try { await navigator.clipboard.writeText(text); toast('Link copied'); } catch { toast(GAME_URL); }
}

/* ================= input ================= */
let ghost = null, ghostCol = 3, pointerDown = false;
function colAt(ev) { const r = $('stage').getBoundingClientRect(); return Math.max(0, Math.min(COLS - 1, Math.floor((ev.clientX - r.left) / cell))); }
function showGhost(c) {
  if (!humanTurn() || busy || state.h[c] >= ROWS) { hideGhost(); return; }
  ghostCol = c;
  if (!ghost) { ghost = makeChip(state.turn, ROWS, c); ghost.classList.add('ghost'); }
  ghost.className = 'chip ghost p' + state.turn; place(ghost, ROWS, c);
}
function hideGhost() { ghost?.remove(); ghost = null; }
// The next chip hovers over the last-used column, showing whose turn it is.
function idleGhost() { if (humanTurn() && !busy) showGhost(ghostCol); else hideGhost(); }
const stage = $('stage');
stage.addEventListener('pointerdown', ev => {
  audio();
  if (state.winner && !busy) { showEnd(); return; }
  pointerDown = true; try { stage.setPointerCapture(ev.pointerId); } catch {}
  showGhost(colAt(ev));
});
stage.addEventListener('pointermove', ev => { if (pointerDown || ev.pointerType === 'mouse') showGhost(colAt(ev)); });
stage.addEventListener('pointerup', ev => {
  if (!pointerDown) return; pointerDown = false;
  const c = colAt(ev);
  playCol(c, false).then(() => { if (!busy) idleGhost(); });
});
stage.addEventListener('pointercancel', () => { pointerDown = false; idleGhost(); });
document.addEventListener('keydown', ev => {
  if (ev.key >= '1' && ev.key <= '7') playCol(+ev.key - 1, false);
  else if ((ev.ctrlKey || ev.metaKey) && ev.key === 'z') undo();
});

/* ================= sheets + menu ================= */
function open(id) { closeAll(); $(id).classList.add('open'); }
function closeAll() { document.querySelectorAll('.veil.open').forEach(v => v.classList.remove('open')); }
const anyOpen = () => !!document.querySelector('.veil.open');
document.querySelectorAll('.veil').forEach(v => v.addEventListener('click', ev => {
  if (ev.target !== v) return;
  if (v.id === 'menuVeil') leaveMenu(); else { v.classList.remove('open'); maybeBot(); }
}));
function seg(id, key, cast = x => x) {
  const el = $(id);
  const paint = () => [...el.children].forEach(b => b.classList.toggle('on', String(cfg[key]) === b.dataset.v));
  el.addEventListener('click', ev => { const b = ev.target.closest('button'); if (!b) return; cfg[key] = cast(b.dataset.v); paint(); menuVis(); });
  return paint;
}
const painters = [seg('segOpp', 'opp'), seg('segLevel', 'level'), seg('segStart', 'starter', Number), seg('segMode', 'mode'), seg('segTarget', 'target', Number)];
function menuVis() {
  $('botOpts').style.display = cfg.opp === 'bot' ? '' : 'none';
  $('targetOpts').style.display = cfg.mode === 'marathon' ? '' : 'none';
  $('resumeBtn').style.display = state && !state.winner && state.moves > 0 ? '' : 'none';
}
function openMenu() {
  painters.forEach(p => p()); menuVis();
  $('vibBtn').textContent = 'Vibration: ' + (opts.vib ? 'on' : 'off');
  open('menuVeil');
}
$('menuBtn').onclick = openMenu;
$('startBtn').onclick = () => newGame();
// Leaving the menu without starting keeps the running game's settings.
function leaveMenu() { cfg = Object.assign(cfg, store.get('cfg', {})); closeAll(); updateUI(); maybeBot(); }
$('resumeBtn').onclick = leaveMenu;
$('rulesBtn').onclick = () => open('rulesVeil');
$('rulesOk').onclick = () => { const first = !opts.seenRules; opts.seenRules = true; store.set('opts', opts); if (first && !state.moves) openMenu(); else { closeAll(); maybeBot(); } };
$('vibBtn').onclick = () => { opts.vib = !opts.vib; store.set('opts', opts); $('vibBtn').textContent = 'Vibration: ' + (opts.vib ? 'on' : 'off'); buzz(20); };
$('shareAppBtn').onclick = () => share(false);
$('soundBtn').onclick = () => { opts.sound = !opts.sound; store.set('opts', opts); updateUI(); if (opts.sound) tone(660, .1); };
$('undoBtn').onclick = undo;
$('shareBtn').onclick = () => share(true);
$('againBtn').onclick = () => newGame(cfg.starter === 1 ? 2 : 1);
$('endMenuBtn').onclick = openMenu;
$('endBoardBtn').onclick = () => { closeAll(); toast('Tap the board to see the result again'); };

// Android back swipe opens the menu instead of leaving the game.
let backArmed = false;
function armBack() { if (!backArmed) { history.pushState({ c4: 1 }, ''); backArmed = true; } }
window.addEventListener('popstate', () => {
  backArmed = false;
  if (anyOpen()) { closeAll(); armBack(); return; }
  openMenu(); armBack();
});

// Keep the screen on while a game is running.
let wake = null;
async function keepAwake() { try { if (!wake && document.visibilityState === 'visible') { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } } catch {} }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') keepAwake(); });

window.addEventListener('resize', layout);

/* ================= start ================= */
(function boot() {
  const saved = store.get('game', null);
  layout();
  if (saved && saved.s && Array.isArray(saved.s.b) && saved.s.b.length === COLS * ROWS) {
    state = saved.s; hist = saved.hist || []; recorded = !!saved.recorded;
    renderAll(); armBack(); keepAwake();
    if (state.winner) { recap = buildRecap(); showEnd(); } else maybeBot();
  } else {
    state = C4.newState(cfg.mode, +cfg.target, +cfg.starter);
    renderAll();
    if (!opts.seenRules) open('rulesVeil'); else openMenu();
  }
  requestAnimationFrame(layout);
})();
