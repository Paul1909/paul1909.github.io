if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
const APP = 'cube-dojo';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = s => document.querySelector(s), pretty = n => n.replace("'", '′');
const icon = n => `<svg class="i"><use href="#i-${n}"/></svg>`;
const keyHTML = (n, x = '') => `<button class="k" data-f="${n[0]}" data-n="${n}" aria-label="${spoken(n)}" ${x}>${pretty(n)}</button>`;
const WORD = { U: 'Up', D: 'Down', L: 'Left', R: 'Right', F: 'Front', B: 'Back', M: 'Middle', E: 'Equator', S: 'Standing', x: 'Whole cube', y: 'Whole cube', z: 'Whole cube' };
const LIKE = { M: 'L', E: 'D', S: 'F', x: 'R', y: 'U', z: 'F' };
function spoken(n) { return `${WORD[n[0]]}, ${n.includes('2') ? 'half turn' : n.includes("'") ? 'anticlockwise' : 'clockwise'}`; }

// ---- sound ----
let ac = null, sound = store.get('sound', true);
addEventListener('pointerdown', () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch {} }, { passive: true });
function click(loud = 1) {
  if (!sound) return; navigator.vibrate?.(6); if (!ac || ac.state !== 'running') return;
  const t = ac.currentTime, len = ac.sampleRate * .035 | 0, b = ac.createBuffer(1, len, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 5;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = b; f.type = 'bandpass'; f.frequency.value = 1500 + Math.random() * 700; f.Q.value = 1.2; g.gain.value = .5 * loud; s.connect(f).connect(g).connect(ac.destination); s.start(t);
}
function chime(notes = [523, 659, 784, 1047]) {
  if (!sound || !ac || ac.state !== 'running') return;
  notes.forEach((h, i) => { const t = ac.currentTime + i * .08, o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = h; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + .5); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .55); });
}

// ---- which cube is on stage ----
const PLAIN = Cube.solved().map(Cube.faceOf);
const cube = { play: { st: store.get('state', null) || Cube.solved(), base: PLAIN }, solve: { st: Cube.solved(), base: store.get('paint', null) || PLAIN.map((c, i) => i % 9 === 4 ? c : -1) }, learn: { st: Cube.solved(), base: PLAIN, mask: null } };
let mode = 'play', cur = cube.play, token = 0;
const colours = c => c.st.map(i => c.base[i]);
const show = (glow) => View.paint(cur.st.map(i => cur.mask && !cur.mask.has(Cube.pieceAt[i]) ? 'dim' : cur.base[i]), glow);
// Turn the cube on stage. False means the person moved on, so stop.
async function turn(n, ms) {
  const t = token, c = cur, ok = await View.turn(n, ms); if (!ok || t !== token) return false;
  c.st = Cube.apply(c.st, n); show(); click(ms < 120 ? .5 : 1); return true;
}
const halt = () => { token++; View.cancel(); View.still(); };
const wait = ms => new Promise(r => setTimeout(r, ms));

// ---- solver ----
const worker = new Worker('solver.js'); let asks = 0; const waiting = {};
worker.onmessage = e => { waiting[e.data.id]?.(e.data.moves); delete waiting[e.data.id]; };
setTimeout(() => worker.postMessage(null), 700);
const ask = (cols, ms = 1100) => new Promise(r => { const id = ++asks; waiting[id] = r; worker.postMessage({ id, text: Cube.letters(cols), ms }); });

// ---- tabs and back gesture ----
let deep = false;                                                    // inside a sub-page
function screen(id) { document.querySelectorAll('#panel>section').forEach(s => s.hidden = s.id !== id); }
function dive() { if (!deep) { deep = true; history.pushState({ deep: 1 }, ''); } }
addEventListener('popstate', () => { deep = false; if (Scan.on) return Scan.close(null); if (!$('#steps').hidden) openEdit(); else if (!$('#loop').hidden || !$('#step').hidden) openLearn(); });
function go(m) {
  halt(); playing = false; looping = false; if (deep) { deep = false; history.replaceState(null, ''); }
  mode = m; cur = cube[m]; View.arrow(null); View.look(); document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.m === m));
  $('#clock').hidden = m !== 'play';
  if (m === 'play') { screen('play'); show(); drawPlay(); } else if (m === 'solve') openEdit(); else openLearn();
}
$('#tabs').onclick = e => { const m = e.target.closest('[data-m]')?.dataset.m; if (m) go(m); };

// ================= Play =================
const P = { hist: store.get('hist', []), redo: [], moves: store.get('moves', 0), time: store.get('time', 0), live: store.get('live', false), start: store.get('start', null), hints: store.get('hints', 0), depth: store.get('depth', 20), queue: [], busy: false, hint: null };
const clockText = s => `${s / 60 | 0}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
$('#pad').innerHTML = ['R', 'L', 'U', 'D', 'F', 'B'].map(n => keyHTML(n)).join('') + ['R', 'L', 'U', 'D', 'F', 'B'].map(n => keyHTML(n + "'")).join('');
$('#depth').innerHTML = [3, 6, 20].map(n => `<button data-d="${n}" aria-label="${n} turns">${n}</button>`).join('');
function drawPlay() {
  $('#undo').disabled = !P.hist.length; $('#redo').disabled = !P.redo.length; const s = Cube.isSolved(cube.play.st); $('#hint').disabled = $('#solveit').disabled = s;
  document.querySelectorAll('#depth button').forEach(b => { b.classList.toggle('on', +b.dataset.d === P.depth); b.setAttribute('aria-pressed', +b.dataset.d === P.depth); }); drawClock();
}
function drawClock() { $('#clock').innerHTML = P.live || P.moves ? `${P.start ? clockText(P.time) : ''}<span>${P.moves} move${P.moves === 1 ? '' : 's'}</span>` : ''; }
let sec = -1; View.ticks.push(dt => { if (mode === 'play' && P.live && P.moves && !document.hidden) { P.time += dt; if ((P.time | 0) !== sec) { sec = P.time | 0; drawClock(); if (sec % 5 === 0) store.set('time', P.time); } } });
function savePlay() { store.set('state', cube.play.st); store.set('hist', P.hist.slice(-400)); for (const k of ['moves', 'time', 'live', 'start', 'hints']) store.set(k, P[k]); }
function logMove(n, how) {
  const whole = 'xyz'.includes(n[0]);
  if (how === 'undo') { P.hist.pop(); P.redo.push(n); if (!whole) P.moves = Math.max(0, P.moves - 1); } else { P.hist.push(n); if (how !== 'redo') P.redo = []; else P.redo.pop(); if (!whole) P.moves++; }
  View.arrow(null); P.hint = null; savePlay(); drawPlay(); if (P.live && Cube.isSolved(cube.play.st)) won();
}
async function pump() {
  if (P.busy) return; P.busy = true;
  while (P.queue.length) { const j = P.queue.shift(); if (!await turn(j.do, P.queue.length ? 80 : 180)) { P.queue = []; break; } logMove(j.log, j.how); }
  P.busy = false;
}
const act = (n, how) => { if (mixing) return; P.queue.push({ do: how === 'undo' ? Cube.inverse(n) : n, log: n, how }); pump(); };
$('#pad').onclick = e => { const n = e.target.closest('.k')?.dataset.n; if (n) act(n); };
$('#undo').onclick = () => { if (!P.busy && P.hist.length) act(P.hist.at(-1), 'undo'); };
$('#redo').onclick = () => { if (!P.busy && P.redo.length) act(P.redo.at(-1), 'redo'); };
$('#depth').onclick = e => { const d = e.target.closest('[data-d]')?.dataset.d; if (d) { P.depth = +d; store.set('depth', P.depth); drawPlay(); } };
$('#reset').onclick = () => { halt(); mixing = false; P.queue = []; Object.assign(P, { hist: [], redo: [], moves: 0, time: 0, live: false, start: null, hints: 0 }); cube.play.st = Cube.solved(); View.arrow(null); View.look(); show(); savePlay(); drawPlay(); };
let mixing = false;
$('#mix').onclick = async () => {
  halt(); P.queue = []; await 0; cube.play.st = Cube.solved(); show(); View.arrow(null); View.look();
  Object.assign(P, { hist: [], redo: [], moves: 0, time: 0, live: false, start: null, hints: 0 }); drawPlay(); mixing = true; const t = token; let last = '', prev = ''; const axis = f => 'URFDLB'.indexOf(f) % 3;
  for (let i = 0; i < P.depth; i++) {
    let f; do f = 'URFDLB'[Math.random() * 6 | 0]; while (f === last || last && axis(f) === axis(last) && (f === prev || P.depth < 7)); prev = last; last = f;
    if (!await turn(f + ['', "'", '2'][Math.random() * 3 | 0], P.depth > 10 ? 65 : 150)) { if (t === token) mixing = false; else if (mode !== 'play') mixing = false; savePlay(); return; }
  }
  mixing = false; P.live = true; P.start = colours(cube.play); savePlay(); drawPlay();
};
$('#hint').onclick = async () => { if (mixing || View.busy) return; const t = token, s = cube.play.st; const m = await ask(colours(cube.play), 300); if (t !== token || s !== cube.play.st || !m[0]) return; if (P.hint !== m[0]) P.hints++; P.hint = m[0]; View.arrow(m[0]); };
$('#solveit').onclick = () => { if (mixing || View.busy) return; const c = level(cube.play.st).map(Cube.faceOf); go('solve'); setPaint(c); startSolve(); };
// roll the whole cube until white is up and green is in front
function level(s) { for (const a of ['', 'x', 'x2', "x'", 'z', "z'"]) for (const b of ['', 'y', 'y2', "y'"]) { const r = Cube.run(s, [a, b].filter(Boolean)); if (Cube.faceOf(r[4]) === 0 && Cube.faceOf(r[22]) === 2) return r; } return s; }
View.on.canTwist = () => mode === 'play' ? !mixing && !P.busy : mode === 'learn' && !$('#step').hidden && !H.busy;
View.on.twist = async (n, done) => {
  if (mode === 'learn') return dragStep(n, done);
  P.busy = true; const t = token, ok = await done; P.busy = false; if (!ok || t !== token) return; if (n) { cube.play.st = Cube.apply(cube.play.st, n); show(); click(); logMove(n); } pump();
};
let winShare = null;
function finale(title, big, small, start, text, again) {
  const recap = recapPicture(start, title, big, small); winShare = () => shareIt(text, recap); $('#wt').textContent = title; $('#w1').textContent = big; $('#w2').textContent = small; $('#wagain').onclick = () => { $('#win').close(); again(); };
  chime(); View.cheer(); const t = token; setTimeout(() => { if (t === token && !$('#win').open) $('#win').showModal(); }, 1100);
}
function won() {
  P.live = false; savePlay(); const key = 'best' + P.depth, best = store.get(key, null), time = clockText(P.time), record = !P.hints && (best === null || P.time < best); if (record) store.set(key, P.time);
  finale(record && best !== null ? 'New best' : 'Solved', time, `${P.moves} moves${P.hints ? ` · ${P.hints} hint${P.hints > 1 ? 's' : ''}` : best !== null && !record ? ` · best ${clockText(best)}` : ''}`, P.start || PLAIN, `I solved the cube in ${time} with ${P.moves} moves. Your turn:`, () => $('#mix').click());
}
$('#wshare').onclick = () => winShare?.();
$('#win').onclick = e => { if (e.target === $('#win')) $('#win').close(); };

// ================= Solve: enter colours =================
let brush = 0, face = 2, solving = false; const VIEW = [[.02, 1.15], [Math.PI / 2, .28], [0, .28], [.02, -1.15], [-Math.PI / 2, .28], [Math.PI, .28]], TOUR = [2, 1, 5, 4, 0, 3];
$('#pal').innerHTML = [0, 3, 1, 4, 2, 5].map(f => `<button class="k" data-f="${Cube.FACES[f]}" data-c="${f}"></button>`).join('');
$('#faces').innerHTML = TOUR.map(f => `<button data-v="${f}" aria-label="${['White', 'Red', 'Green', 'Yellow', 'Orange', 'Blue'][f]} face"><i data-f="${Cube.FACES[f]}"></i></button>`).join('');
const seeFace = f => { face = f; View.look(...VIEW[f]); drawEdit(); };
function setPaint(c) { cube.solve.base = c; cube.solve.st = Cube.solved(); store.set('paint', c); }
function openEdit() { halt(); solving = playing = false; View.arrow(null); screen('edit'); cube.solve.st = Cube.solved(); show(); View.on.tap = dab; if (cube.solve.base.includes(-1)) seeFace(face); else { View.look(); drawEdit(); } }
function drawEdit(msg) {
  const c = cube.solve.base, left = [0, 1, 2, 3, 4, 5].map(f => 9 - c.filter(x => x === f).length), empty = c.filter(x => x < 0).length;
  document.querySelectorAll('#pal .k').forEach(b => { const f = +b.dataset.c; b.textContent = left[f] || (left[f] === 0 ? '✓' : ''); b.classList.toggle('on', f === brush); b.classList.toggle('over', left[f] < 0); b.setAttribute('aria-label', `${['White', 'Red', 'Green', 'Yellow', 'Orange', 'Blue'][f]}, ${left[f]} left`); });
  document.querySelectorAll('#faces button').forEach(b => b.classList.toggle('on', +b.dataset.v === face));
  $('#wipe').disabled = empty === 48; $('#copy').disabled = Cube.isSolved(cube.play.st);
  let r = null; if (!empty) r = left.some(n => n < 0) ? { ok: false, why: 'Too many of one colour', bad: [] } : Cube.check(Cube.letters(c));
  const g = $('#go'), home = r?.ok && c.every((x, i) => x === (i / 9 | 0)); g.disabled = !r?.ok || solving || home; g.classList.toggle('main', !!r?.ok);
  g.style.opacity = r?.ok ? '' : 1; g.style.color = r && !r.ok ? '#ff8cc4' : '';
  g.textContent = msg || (solving ? '…' : empty ? (empty === 48 ? 'White up, green front' : `${empty} to go`) : r.ok ? (home ? 'Already solved' : 'Solve') : r.why);
  show(r?.bad || []);
}
function dab(i) {
  if (mode !== 'solve' || $('#edit').hidden || solving) return; const c = cube.solve.base.slice(); if (i % 9 === 4) { brush = i / 9 | 0; return drawEdit(); }
  const f = i / 9 | 0, was = c.slice(f * 9, f * 9 + 9).includes(-1); c[i] = c[i] === brush ? -1 : brush; setPaint(c); click(.6); drawEdit();
  if (was && !c.slice(f * 9, f * 9 + 9).includes(-1)) { const n = [...TOUR.slice(TOUR.indexOf(f)), ...TOUR].find(k => c.slice(k * 9, k * 9 + 9).includes(-1)); if (n !== undefined) setTimeout(() => mode === 'solve' && !$('#edit').hidden && seeFace(n), 260); }
}
$('#pal').onclick = e => { const b = e.target.closest('.k'); if (b) { brush = +b.dataset.c; drawEdit(); } };
$('#faces').onclick = e => { const b = e.target.closest('button'); if (b) seeFace(+b.dataset.v); };
const hop = d => seeFace(TOUR[(TOUR.indexOf(face) + d + 6) % 6]); $('#fprev').onclick = () => hop(-1); $('#fnext').onclick = () => hop(1);
$('#wipe').onclick = () => { setPaint(PLAIN.map((c, i) => i % 9 === 4 ? c : -1)); seeFace(2); };
$('#copy').onclick = () => { setPaint(level(cube.play.st).map(Cube.faceOf)); View.look(); drawEdit(); };
$('#scanit').onclick = async () => {
  dive(); let c; try { c = await Scan.open(); } catch { if (deep) history.back(); return drawEdit('No camera: tap the colours in'); }
  if (deep) { deep = false; history.back(); } if (c) { setPaint(c); View.look(); drawEdit(); }
};

// ================= Solve: follow the moves =================
const G = { moves: [], i: 0, speed: 1 }; let playing = false, lock = null;
$('#go').onclick = startSolve;
async function startSolve() {
  const start = colours(cube.solve); solving = true; drawEdit(); const t = token, m = await ask(start); solving = false; if (t !== token) return; if (!m.length) return drawEdit();
  G.moves = m; G.i = 0; G.start = start; dive(); screen('steps'); View.on.tap = null; View.look(); $('#sstrip').innerHTML = m.map((n, i) => keyHTML(n, `data-i="${i}"`)).join(''); drawSteps();
}
async function awake(on) { try { if (on && !lock) lock = await navigator.wakeLock.request('screen'); else if (!on) { await lock?.release(); lock = null; } } catch {} }
document.addEventListener('visibilitychange', () => { lock = null; if (!document.hidden && !$('#steps').hidden) awake(true); });
function drawSteps() {
  const { moves, i } = G, n = moves[i], end = i >= moves.length; awake(!end);
  $('#scount').innerHTML = `<b>${Math.min(i + 1, moves.length)}</b> / ${moves.length}`;
  $('#sstrip').querySelectorAll('.k').forEach((k, j) => { k.classList.toggle('past', j < i); k.classList.toggle('on', j === i); }); centre($('#sstrip'), i);
  $('#now').innerHTML = end ? `<div style="text-align:center"><b>Solved</b></div>` : `<span class="k" data-f="${n[0]}">${pretty(n)}</span><div><b>${WORD[n[0]]}</b>${n.includes('2') ? 'half turn' : n.includes("'") ? 'anticlockwise' : 'clockwise'}</div>`;
  $('#sprev').disabled = !i; $('#snext').disabled = end; $('#splay').disabled = end; $('#splay').innerHTML = icon(playing ? 'pause' : 'play'); $('#splay').setAttribute('aria-label', playing ? 'Pause' : 'Play'); $('#speed').textContent = G.speed + '×'; View.arrow(end ? null : n);
}
function centre(s, i) { const k = s.children[i]; if (k) s.scrollTo({ left: k.offsetLeft - s.offsetLeft - s.clientWidth / 2 + k.clientWidth / 2, behavior: 'smooth' }); }
async function step(d) {
  if (View.busy) return false; const n = G.moves[d > 0 ? G.i : G.i - 1]; if (!n) return false; if (d < 0) View.arrow(null);
  if (!await turn(d > 0 ? n : Cube.inverse(n), 420 / G.speed)) return false; G.i += d; if (G.i >= G.moves.length) playing = false; drawSteps();
  if (G.i >= G.moves.length) finale('Solved', `${G.moves.length}`, 'moves', G.start, `Cube Dojo solved my cube in ${G.moves.length} moves. Try yours:`, () => { if (deep) history.back(); else openEdit(); });
  return true;
}
$('#snext').onclick = () => { playing = false; step(1); }; $('#sprev').onclick = () => { playing = false; step(-1); };
$('#splay').onclick = async () => { playing = !playing; drawSteps(); if (View.busy) return; while (playing) { if (!await step(1)) break; const t = token; await wait(420 / G.speed); if (t !== token) return; } };
$('#speed').onclick = () => { G.speed = { 1: 2, 2: .5, .5: 1 }[G.speed]; $('#speed').textContent = G.speed + '×'; };
$('#sstrip').onclick = e => { const k = e.target.closest('.k'); if (!k) return; halt(); playing = false; G.i = +k.dataset.i; cube.solve.st = Cube.run(Cube.solved(), G.moves.slice(0, G.i)); show(); drawSteps(); };
$('#sback').onclick = $('#lback').onclick = $('#mback').onclick = () => { if (deep) history.back(); else go(mode); };

// ================= Learn =================
let page = store.get('tab', 'intro'), suffix = '';
$('#ltabs').innerHTML = [['intro', 'Start'], ['moves', 'Moves'], ['method', 'Steps'], ['list', 'Tricks'], ['quiz', 'Quiz']].map(([k, t]) => `<button data-p="${k}">${t}</button>`).join('');
$('#ltabs').onclick = e => { const p = e.target.closest('button')?.dataset.p; if (p) { page = p; store.set('tab', p); openLearn(); } };
function openLearn() {
  halt(); looping = false; screen('learn'); View.on.tap = null; View.arrow(null); View.look(); cur = cube.learn; cur.st = Cube.solved(); cur.mask = null; show();
  for (const p of ['intro', 'moves', 'method', 'list', 'quiz']) $('#' + p).hidden = p !== page; document.querySelectorAll('#ltabs button').forEach(b => { b.classList.toggle('on', b.dataset.p === page); b.setAttribute('aria-pressed', b.dataset.p === page); });
  if (page === 'intro') intro(); if (page === 'moves') { drawMoves(); $('#msay').textContent = 'Tap a move'; } if (page === 'quiz') { Q.n = null; quiz(); }
}
// moves
const MOVES = ['R', 'L', 'U', 'D', 'F', 'B', 'M', 'E', 'S', 'x', 'y', 'z'];
$('#mod').innerHTML = [['', '↻'], ["'", '′ ↺'], ['2', '2']].map(([k, t], i) => `<button data-s="${k}" aria-label="${['Clockwise', 'Anticlockwise', 'Half turn'][i]}">${t}</button>`).join('');
function drawMoves() { for (const [id, a, b] of [['#mkeys', 0, 6], ['#mmore', 6, 12]]) $(id).innerHTML = MOVES.slice(a, b).map(m => keyHTML(m + suffix)).join(''); document.querySelectorAll('#mod button').forEach(b => { b.classList.toggle('on', b.dataset.s === suffix); b.setAttribute('aria-pressed', b.dataset.s === suffix); }); }
$('#mod').onclick = e => { const b = e.target.closest('button'); if (b) { suffix = b.dataset.s; drawMoves(); } };
async function demo(n, name = true) {
  halt(); const t = token; cur.st = Cube.solved(); show(); const f = n[0], side = LIKE[f] || f; View.lookAt(side); View.arrow(n);
  if (name) $('#msay').innerHTML = `<b>${pretty(n)}</b> ${WORD[f].toLowerCase()}, ${n.includes('2') ? 'half turn' : n.includes("'") ? 'anticlockwise' : 'clockwise'}${LIKE[f] ? `, like ${LIKE[f]}` : ''}`;
  await wait(550); if (t !== token) return; await turn(n, 650); if (t === token) View.arrow(null);
}
$('#mkeys').onclick = $('#mmore').onclick = e => { const b = e.target.closest('.k'); if (b) { document.querySelectorAll('#moves .k').forEach(k => k.classList.toggle('on', k === b)); demo(b.dataset.n); } };
// quiz
const Q = { n: null, run: 0, best: store.get('streak', 0) };
const score = () => { $('#qscore').innerHTML = `<b>${Q.run}</b> in a row${Q.best ? ` · best ${Q.best}` : ''}`; };
async function quiz() {
  halt(); const t = token, pool = [...'RLUDFB'].flatMap(f => Q.run < 4 ? [f, f + "'"] : [f, f + "'", f + '2']).concat(Q.run >= 8 ? ['M', "M'", 'E', "E'", 'S', "S'"] : []), old = Q.n; do Q.n = pool[Math.random() * pool.length | 0]; while (Q.n === old);
  const f = Q.n[0], opts = new Set([Q.n, Q.n.includes("'") ? f : f + "'"]); while (opts.size < 4) opts.add(pool[Math.random() * pool.length | 0]);
  $('#qkeys').innerHTML = [...opts].sort(() => Math.random() - .5).map(n => keyHTML(n).replace(/data-f="."/, 'data-f="M"')).join(''); $('#qsay').textContent = 'Which move?'; score(); Q.done = false; replay(t);
}
async function replay() { halt(); const t = token; cur.st = Cube.solved(); show(); View.arrow(null); View.look(); await wait(450); if (t !== token) return; if (await turn(Q.n, 800)) return; }
$('#qagain').onclick = () => { if (!Q.done) replay(); };
$('#qkeys').onclick = async e => {
  const b = e.target.closest('.k'); if (!b || Q.done) return; Q.done = true; const ok = b.dataset.n === Q.n; document.querySelectorAll('#qkeys .k').forEach(k => { if (k.dataset.n === Q.n) { k.dataset.f = Q.n[0]; k.classList.add('on'); } else k.style.opacity = .3; });
  Q.run = ok ? Q.run + 1 : 0; if (Q.run > Q.best) store.set('streak', Q.best = Q.run); score(); $('#qsay').innerHTML = ok ? '<b>Yes</b>' : `It was <b>${pretty(Q.n)}</b>`; if (ok) chime([659, 988]);
  const n = Q.n; if (!ok) await demo(n, false); const t = token; await wait(ok ? 750 : 900); if (t === token && page === 'quiz' && mode === 'learn') quiz();
};

// loops
const X = { name: '', seq: [], k: 0, i: 0, N: 1, eff: null, eye: store.get('eye', true), fill: [], own: false }; let looping = false;
const thumb = seq => { const e = Cube.effect(seq), s = Cube.run(Cube.solved(), seq); return isoSVG(s.map(i => e.touched.has(Cube.pieceAt[i]) ? Cube.faceOf(i) : 'dim')); };
$('#list').innerHTML = LESSONS.map(([g, L], a) => `<h2>${g}</h2><div>${L.map(([n, s, use], b) => `<button class="card" data-l="${a},${b}">${thumb(Cube.parse(s))}${n}<em>${use ? use + ' · ' : ''}×${Cube.order(Cube.parse(s))}</em></button>`).join('')}</div>`).join('')
  + `<h2>Yours</h2><div><button class="card" data-l="own">${isoSVG(Array(54).fill(-1))}Make one<em>× ?</em></button></div>`;
$('#own').innerHTML = [...'RLUDFBMES'].map(n => keyHTML(n)).join('') + `<button class="k" data-m="'" aria-label="Anticlockwise">′</button><button class="k" data-m="2" aria-label="Half turn">2</button><button class="k" data-m="del" aria-label="Delete">${icon('del')}</button>`;
$('#list').onclick = e => { const l = e.target.closest('.card')?.dataset.l; if (!l) return; if (l === 'own') return openLoop('Yours', store.get('own', ['R', 'U']), true); const [a, b] = l.split(','), [n, s] = LESSONS[a][1][b]; openLoop(n, Cube.parse(s)); };
function openLoop(name, seq, own = false) { X.name = name; X.own = own; dive(); screen('loop'); $('#loop').classList.toggle('own', own); $('#own').hidden = !own; $('#lname').textContent = name; View.look(); load(seq); }
function load(seq) {
  halt(); looping = false; X.seq = seq; X.k = X.i = 0; X.N = seq.length ? Cube.order(seq) : 1; X.eff = Cube.effect(seq); const one = Cube.run(Cube.solved(), seq), all = one.map((id, i) => id !== i), n = Cube.PLACE.map((_, i) => i).filter(i => X.eff.touched.has(Cube.pieceAt[i]));
  X.fill = []; let s = Cube.solved(); for (let k = 0; k < X.N; k++) { s = one.map(i => s[i]); X.fill.push(n.filter(i => s[i] === i).length / (n.length || 1)); }
  $('#lstrip').innerHTML = seq.map((m, i) => keyHTML(m, `data-i="${i}" tabindex="-1"`)).join('') || '<span class="say">Tap moves</span>'; $('#fx').textContent = X.eff.words.join(' · '); cur.st = Cube.solved(); drawLoop(true);
}
function drawLoop(full) {
  const rest = !X.i && !looping && !View.busy; cur.mask = X.eye && X.seq.length ? X.eff.touched : null; show(); if (full || rest) View.effect(X.eye && rest ? X.eff : null);
  $('#lcount').innerHTML = X.seq.length ? `<b>${X.k}</b> / ${X.N}` : ''; $('#lstrip').querySelectorAll('.k').forEach((k, i) => { k.classList.toggle('past', i < X.i); k.classList.toggle('on', i === X.i && (X.i > 0 || looping)); });
  $('#lrun').innerHTML = icon(looping ? 'pause' : 'loop') + (looping ? 'Pause' : 'Loop'); $('#eye').classList.toggle('on', X.eye); $('#eye').setAttribute('aria-pressed', X.eye); for (const b of ['#lrun', '#lonce', '#lstep']) $(b).disabled = !X.seq.length; bars();
}
// one bar per repeat: how much of the cube is back home. The last one is always full.
function bars() {
  const c = $('#bars'), w = c.clientWidth, h = c.clientHeight; if (!w) return; const r = Math.min(devicePixelRatio || 1, 2); c.width = w * r; c.height = h * r; const x = c.getContext('2d'); x.scale(r, r);
  if (!X.seq.length) return; const n = X.N, gap = n < 60 ? 4 : n < 130 ? 1 : 0, bw = Math.min(56, (w - gap * (n - 1)) / n), x0 = (w - bw * n - gap * (n - 1)) / 2;
  X.fill.forEach((f, i) => { const H = Math.max(3, f * h), done = i < X.k; x.fillStyle = i === n - 1 ? (done ? '#17c264' : '#0a5a30') : done ? '#eceef0' : '#3a3e47'; x.beginPath(); const X0 = x0 + i * (bw + gap); if (bw > 8 && x.roundRect) { x.roundRect(X0, h - H, bw, H, 4); x.fill(); } else x.fillRect(X0, h - H, Math.max(bw, .6), H); });
}
new ResizeObserver(() => { if (!$('#loop').hidden) bars(); }).observe($('#bars'));
function wrapUp() { X.i = 0; X.k++; if (X.k === X.N) { looping = false; chime(); } }
async function advance(ms) { if (X.k >= X.N) { X.k = 0; } View.effect(null); if (!await turn(X.seq[X.i], ms)) return false; if (++X.i >= X.seq.length) wrapUp(); return true; }
$('#lstep').onclick = async () => { looping = false; if (View.busy) return; if (await advance(420)) drawLoop(); };
$('#lonce').onclick = async () => { looping = false; if (View.busy) return; const t = token; do { if (!await advance(260)) return; if (X.i) drawLoop(); } while (X.i && t === token); drawLoop(); };
$('#lrun').onclick = async () => {
  if (looping) { looping = false; return drawLoop(); } if (View.busy) return; looping = true; if (X.k >= X.N) X.k = 0; drawLoop(true); const t = token, total = X.N * X.seq.length, top = Math.max(7, total / 11); let v = 4, acc = 0, was = performance.now(), snd = 0;
  while (looping && t === token) {
    v = Math.min(top, v * 1.045);
    if (v < 28) { if (!await advance(1000 / v)) return; if (looping) drawLoop(); }
    else { // too fast to draw every turn: jump several per frame
      await new Promise(requestAnimationFrame); if (t !== token) return; const now = performance.now(); acc += v * Math.min(.25, (now - was) / 1000); was = now;
      while (acc >= 1 && looping) { acc--; cur.st = Cube.apply(cur.st, X.seq[X.i]); if (++X.i >= X.seq.length) wrapUp(); } if (now - snd > 55) { snd = now; click(.35); } if (looping) drawLoop();
    }
    if (v < 28) was = performance.now();
  }
  if (t === token) { drawLoop(); if (X.k === X.N) View.cheer(); }
};
$('#lzero').onclick = () => { halt(); looping = false; X.k = X.i = 0; cur.st = Cube.solved(); View.look(); drawLoop(true); };
$('#eye').onclick = () => { X.eye = !X.eye; store.set('eye', X.eye); drawLoop(true); };
$('#own').onclick = async e => {
  const b = e.target.closest('.k'); if (!b) return; const s = X.seq.slice(), l = s.at(-1); let play = null;
  if (b.dataset.n) { if (s.length >= 24) return; s.push(play = b.dataset.n); } else if (b.dataset.m === 'del') s.pop(); else if (l) { const m = b.dataset.m; s[s.length - 1] = l.endsWith(m) ? l[0] : l[0] + m; } else return;
  store.set('own', s); load(s); $('#lstrip').scrollLeft = 1e4;
};

// start: the cube in eight pictures
const kinds = k => new Set(Cube.PIECES.map((_, i) => i).filter(i => Cube.PIECES[i].kind === k || (k !== 'centre' && Cube.PIECES[i].kind === 'centre')));
const INTRO = [
  ['6 centres', 'They never swap. Each one names its side', { mask: 'centre' }], ['12 edges', 'Two colours each', { mask: 'edge' }], ['8 corners', 'Three colours each', { mask: 'corner' }],
  ['A letter turns one side', 'R is right: a quarter turn clockwise', { seq: 'R' }], ['′ turns it back', 'Anticlockwise', { seq: "R'" }], ['2 is a half turn', 'Same both ways', { seq: 'R2' }],
  ['Clockwise as you face it', 'So L looks opposite to R', { seq: 'L' }], ['Read left to right', 'Four moves make your first trick', { seq: "R U R' U'" }],
];
let ip = 0;
$('#idots').innerHTML = '<i></i>'.repeat(INTRO.length);
async function intro() {
  halt(); const t = token, [a, b, o] = INTRO[ip]; $('#isay').innerHTML = `<b>${a}</b>${b}`; [...$('#idots').children].forEach((d, i) => d.classList.toggle('on', i === ip)); $('#iprev').disabled = !ip; $('#inext').textContent = ip < INTRO.length - 1 ? 'Next' : 'Solve it';
  const seq = o.seq ? Cube.parse(o.seq) : []; $('#ikeys').innerHTML = seq.map(n => keyHTML(n)).join(''); $('#ikeys').hidden = !seq.length; cur.st = Cube.solved(); cur.mask = o.mask ? kinds(o.mask) : null; show(); View.arrow(null); if (seq[0] === 'L') View.lookAt('L'); else View.look();
  while (seq.length) {
    for (let i = 0; i < seq.length; i++) { [...$('#ikeys').children].forEach((k, j) => k.classList.toggle('on', i === j)); View.arrow(seq[i]); await wait(650); if (t !== token || !await turn(seq[i], 600)) return; View.arrow(null); }
    [...$('#ikeys').children].forEach(k => k.classList.remove('on')); await wait(1300); if (t !== token) return; cur.st = Cube.solved(); show(); await wait(500); if (t !== token) return;
  }
}
$('#ikeys').onclick = intro;
$('#iprev').onclick = () => { ip--; intro(); }; $('#inext').onclick = () => { if (ip < INTRO.length - 1) { ip++; intro(); } else { ip = 0; page = 'method'; store.set('tab', page); openLearn(); } };

// the eight steps, on a practice cube that carries on from step to step
const H = { n: 0, hist: [], busy: false, st: null, was: false }, flip = Cube.apply(Cube.solved(), 'z2');
const goalView = (() => {
  const petals = Cube.run(flip, ['F2', 'R2', 'B2', 'L2']), twisted = Cube.run(flip, Cube.parse(LESSONS[1][1][4][1]));
  return n => { const m = Method.care(n), s = n === 0 ? petals : n === 6 ? twisted : flip; return s.map((id, i) => !m.has(Cube.pieceAt[id]) || n === 4 && i > 8 && Cube.faceOf(id) !== 3 && Cube.PIECES[Cube.pieceAt[i]].p[1] === 1 ? 'dim' : Cube.faceOf(id)); };
})();
$('#method').innerHTML = STEPS.map(([n], i) => `<button class="card" data-n="${i}">${isoSVG(goalView(i))}<span><b>${i + 1}</b> ${n}</span></button>`).join('') + '<div class="say">These 8 steps solve any cube</div>';
$('#method').onclick = e => { const c = e.target.closest('.card'); if (c) openStep(+c.dataset.n); };
const tint = n => Cube.FACES[Cube.faceOf(cur.st['URFDLB'.indexOf(n[0]) * 9 + 4])];                 // keys follow the centres when the cube is turned
function openStep(n, st) { halt(); dive(); screen('step'); View.arrow(null); View.look(); Object.assign(H, { n, hist: [], busy: false, tip: null, was: false }); cur.st = st || Method.start(n); cur.mask = Method.care(n); H.was = Method.done[n](cur.st); drawStep(); }
function drawStep() {
  const [name, goal, tr] = STEPS[H.n], ok = Method.done[H.n](cur.st), lost = !ok && !Method.ready(cur.st, H.n), a = ok || lost ? null : Method.next(cur.st, H.n), line = H.tip && a ? a : null, m = line ? line.m.join(' ') : '';
  $('#mname').innerHTML = `<em>${H.n + 1}</em>${name}`; const g = $('#mgoal'); g.className = 'say' + (ok ? ' good' : lost ? ' off' : ''); g.textContent = ok ? 'Done ✓' : lost ? 'Mid-trick, or off track: undo' : line ? line.why : goal;
  $('#mtricks').innerHTML = tr.map(([k, t]) => `<button data-t="${k}" class="${m === Method.T[k] ? 'hint' : ''}">${t}<span>${Cube.parse(Method.T[k]).map(n => `<i data-f="${tint(n)}">${pretty(n)}</i>`).join('')}</span></button>`).join('');
  const free = H.n < 2, keys = free ? ['R', 'L', 'U', 'D', 'F', 'B', "R'", "L'", "U'", "D'", "F'", "B'"] : ['U', "U'", 'y', "y'"], first = line && !line.m.join(' ').includes(' ') ? m : line && free ? line.m[0] : '';
  $('#mpad').style.gridTemplateColumns = free ? '' : 'repeat(4,1fr)';
  $('#mpad').innerHTML = keys.map(n => { const w = n[0] === 'y'; return `<button class="k ${first && (first === n || first === n + '2' || first === n[0] + '2' && n === n[0]) ? 'hint' : ''}" data-f="${w ? 'y' : tint(n)}" data-n="${n}" aria-label="${w ? 'Turn the whole cube ' + (n === 'y' ? 'left' : 'right') : spoken(n)}">${w ? (n === 'y' ? '← Cube' : 'Cube →') : pretty(n)}</button>`; }).join('');
  $('#mundo').disabled = !H.hist.length; $('#mshow').disabled = ok; $('#mshow').lastChild.textContent = lost ? 'Undo' : 'Show me'; $('#mnext').classList.toggle('main', ok); $('#mshow').classList.toggle('main', !ok); $('#mnext').textContent = H.n === 7 ? 'Again' : 'Next step';
  // pink = the piece to work on and the gap it goes to
  show(a && H.n < 4 ? a.focus.flatMap(k => Cube.PIECES[k].s) : []);
}
function settle() {
  const ok = Method.done[H.n](cur.st); if (ok && !H.was) { H.tip = null; const n = H.n; if (n < 7) chime([659, 988]); else finale('Any cube, solved', '8', 'steps', flip.map(Cube.faceOf), 'I learned to solve any cube in 8 steps:', () => openStep(0)); } H.was = ok; H.busy = false; drawStep();
}
// play one or more turns on the practice cube; each press is one undo
async function doStep(m, ms = 260, log = true) { if (H.busy || View.busy) return; H.busy = true; for (const n of m) { View.arrow(m.length < 3 ? n : null); if (!await turn(n, ms)) { H.busy = false; return; } } View.arrow(null); if (log) H.hist.push(m); settle(); }
async function dragStep(n, done) { H.busy = true; const t = token, ok = await done; H.busy = false; if (!ok || t !== token) return; if (n) { cur.st = Cube.apply(cur.st, n); H.hist.push([n]); H.tip = null; click(); settle(); } else show(); }
const undoStep = () => { if (!H.busy && H.hist.length) { H.tip = null; doStep(H.hist.pop().slice().reverse().map(Cube.inverse), 160, false); } };
$('#mtricks').onclick = e => { const k = e.target.closest('button')?.dataset.t; if (k) { H.tip = null; doStep(Cube.parse(Method.T[k]), 240); } };
$('#mpad').onclick = e => { const n = e.target.closest('.k')?.dataset.n; if (n) { H.tip = null; doStep([n]); } };
$('#mundo').onclick = undoStep; $('#mnew').onclick = () => openStep(H.n);
$('#mnext').onclick = () => { if (H.n === 7) return openStep(0); const s = cur.st, ok = Method.done[H.n](s); openStep(H.n + 1, ok ? s : null); };
$('#mshow').onclick = async () => {
  if (H.busy || View.busy) return; if (!Method.ready(cur.st, H.n)) return undoStep(); const a = Method.next(cur.st, H.n); if (!a) return;
  H.tip = true; drawStep(); H.busy = true; const t = token; if (a.m.length < 3) View.arrow(a.m[0]); await wait(900); if (t !== token) return; H.busy = false; H.tip = true; await doStep(a.m, 380);
};

// ---- top bar, keyboard ----
let abc = store.get('letters', true);
const drawTop = () => { $('#abc').setAttribute('aria-pressed', abc); $('#snd').setAttribute('aria-pressed', sound); View.setLetters(abc); };
$('#abc').onclick = () => { store.set('letters', abc = !abc); drawTop(); }; $('#snd').onclick = () => { store.set('sound', sound = !sound); drawTop(); click(); };
$('#shr').onclick = () => shareIt('Play, solve and learn the 3×3×3 cube:');
addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]') || Scan.on || e.altKey) return; const k = e.key;
  if (mode === 'play') { if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'z') { e.preventDefault(); return $(e.shiftKey ? '#redo' : '#undo').click(); } if (e.ctrlKey || e.metaKey || e.repeat) return; if (/^[rludfbmes]$/i.test(k)) act(k.toUpperCase() + (e.shiftKey ? "'" : '')); else if (/^[xyz]$/i.test(k)) act(k.toLowerCase() + (e.shiftKey ? "'" : '')); }
  else if (!$('#steps').hidden) { if (k === 'ArrowRight') $('#snext').click(); if (k === 'ArrowLeft') $('#sprev').click(); }
});
if (history.state?.deep) history.replaceState(null, '');
drawTop(); go('play');
if (P.start === null && !P.moves && Cube.isSolved(cube.play.st)) { View.look(-.9, .15); setTimeout(() => View.look(), 60); }
