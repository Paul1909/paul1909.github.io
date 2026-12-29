'use strict';
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
const APP = 'trio-zoo';   // every localStorage key gets this prefix (shared origin)
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = id => document.getElementById(id);
const all = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- words ---------- */
const L = {
  en: {
    fsOn: 'Full screen', fsOff: 'Exit full screen',
    solo: 'Play solo', multi: 'Play together', rules: 'Rules', opts: 'Settings', share: 'Share ↗', howMany: 'How many players?',
    back: 'Back', start: 'Start', score: 'score', time: 'time', deck: 'in deck', next: 'next trio', again: 'Play again', home: 'Home',
    paused: 'Paused', cont: 'Continue', finish: 'End game', who: 'Who found it?', putBack: 'Nobody, put it back', cancel: 'Cancel', ok: 'Got it',
    lang: 'Language', theme: 'Theme', light: 'Light', dark: 'Dark', sound: 'Sound', vib: 'Vibration', on: 'On', off: 'Off', sureQ: 'End this game?',
    r1: 'Find three cards. For animal, colour, quantity and pattern, all three must be the same or all three different.',
    r2: 'A trio: everything is different.', r3: 'Not a trio: two blue and one red.',
    r4: 'A trio is worth 100. Each added card takes off 10, unless there was no trio on the table. Playing solo, speed earns up to 50 more, and a trio after a hint is worth 0.',
    resume: t => `Continue · ${t}`, player: n => `Player ${n}`, add: 'Add card', hint: 'Hint', noneHere: 'No trio here: add a card', full: 'There is a trio here', noTrio: 'There was no trio: free card',
    none: 'No trios left', left: n => n === 1 ? '1 trio left' : `${n} trios left`, change: 'Change', attr: ['Animal', 'Colour', 'Quantity', 'Pattern'],
    val: [['cat', 'dog', 'bird'], ['blue', 'yellow', 'red'], ['1', '2', '3'], ['empty', 'striped', 'full']],
    done: 'Final score', record: 'New record!', wins: n => `${n} wins!`, tie: n => `${n} tie!`,
    trios: n => n === 1 ? '1 trio' : `${n} trios`, best: 'best',
    stSolo: (s, t) => `I scored ${s} in Trio Zoo in ${t}. Your turn: `, stMulti: w => `Trio Zoo: ${w} Your turn: `, stApp: 'Spot the trios of cats, dogs and birds in Trio Zoo: ',
    and: ' and ', sh: 'Share', cpI: 'Copy picture', cpT: 'Copy text + link', dl: 'Download picture', more: 'More…', close: 'Close',
    shI: 'Copy the picture and paste it (Ctrl+V, ⌘V on a Mac) into a chat. Then do the same with the text.', shT: 'Copy the text and paste it into a chat.',
    okI: 'Picture copied. Now paste it into your chat.', noI: "The picture can't be copied here, so it was downloaded.", okT: 'Text and link copied.', noT: 'Text selected: press Ctrl+C to copy it.', okD: 'Picture downloaded.',
  },
  it: {
    fsOn: 'Schermo intero', fsOff: 'Esci da schermo intero',
    solo: 'Gioca da solo', multi: 'Giocate insieme', rules: 'Regole', opts: 'Opzioni', share: 'Condividi ↗', howMany: 'Quanti giocatori?',
    back: 'Indietro', start: 'Inizia', score: 'punti', time: 'tempo', deck: 'nel mazzo', next: 'prossimo trio', again: 'Rigioca', home: 'Inizio',
    paused: 'Pausa', cont: 'Continua', finish: 'Termina', who: "Chi l'ha trovato?", putBack: 'Nessuno, rimettilo giù', cancel: 'Annulla', ok: 'Capito',
    lang: 'Lingua', theme: 'Tema', light: 'Chiaro', dark: 'Scuro', sound: 'Suoni', vib: 'Vibrazione', on: 'Sì', off: 'No', sureQ: 'Terminare la partita?',
    r1: 'Trova tre carte. Animale, colore, quantità e motivo devono essere tutti e tre uguali o tutti e tre diversi.',
    r2: 'È un trio: tutto è diverso.', r3: 'Non è un trio: due blu e una rossa.',
    r4: "Un trio vale 100. Ogni carta aggiunta toglie 10, a meno che in tavola non ci fossero trii. Da solo, la velocità vale fino a 50 punti in più e un trio dopo un aiuto vale 0.",
    resume: t => `Continua · ${t}`, player: n => `Gioc. ${n}`, add: 'Aggiungi carta', hint: 'Aiuto', noneHere: 'Qui non ci sono trii: aggiungi una carta', full: "Qui c'è un trio", noTrio: "Non c'erano trii: carta gratis",
    none: 'Non ci sono più trii', left: n => n === 1 ? 'Resta 1 trio' : `Restano ${n} trii`, change: 'Cambia', attr: ['Animale', 'Colore', 'Quantità', 'Motivo'],
    val: [['gatto', 'cane', 'uccello'], ['blu', 'giallo', 'rosso'], ['1', '2', '3'], ['vuoto', 'a righe', 'pieno']],
    done: 'Punteggio finale', record: 'Nuovo record!', wins: n => `Vince ${n}!`, tie: n => `Pareggio: ${n}!`,
    trios: n => n === 1 ? '1 trio' : `${n} trii`, best: 'record',
    stSolo: (s, t) => `Ho fatto ${s} punti a Trio Zoo in ${t}. Tocca a te: `, stMulti: w => `Trio Zoo: ${w} Tocca a voi: `, stApp: 'Trova i trii di gatti, cani e uccelli in Trio Zoo: ',
    and: ' e ', sh: 'Condividi', cpI: 'Copia immagine', cpT: 'Copia testo e link', dl: 'Scarica immagine', more: 'Altro…', close: 'Chiudi',
    shI: "Copia l'immagine e incollala (Ctrl+V, ⌘V su Mac) in una chat. Poi fai lo stesso con il testo.", shT: 'Copia il testo e incollalo in una chat.',
    okI: 'Immagine copiata. Ora incollala nella chat.', noI: "Qui l'immagine non si può copiare, quindi è stata scaricata.", okT: 'Testo e link copiati.', noT: 'Testo selezionato: premi Ctrl+C per copiarlo.', okD: 'Immagine scaricata.',
  },
};
const opt = Object.assign({ lang: (navigator.language || '').startsWith('it') ? 'it' : 'en', theme: 'light', sound: 'on', vib: 'on' }, store.get('opt', {}));
let T = L[opt.lang];

/* ---------- cards: number 0-80, base 3 digits = animal, colour, quantity, pattern ---------- */
const attrs = c => [Math.floor(c / 27), Math.floor(c / 9) % 3, Math.floor(c / 3) % 3, c % 3];
const COL = ['#1c5ce0', '#f8b400', '#df2138'];
// The third card that completes a trio with a and b: each digit makes the sum divisible by 3.
const third = (a, b) => { const x = attrs(a), y = attrs(b); return x.reduce((n, v, i) => n * 3 + (6 - v - y[i]) % 3, 0); };
const isTrio = ([a, b, c]) => third(a, b) === c;
function countTrios(t) { let n = 0; for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) if (t.indexOf(third(t[i], t[j])) > j) n++; return n; }

const SHAPE = [
  { body: 'M50 27C57 25 63 26 68 29L82 11C86 7 91 9 91 15L92 49C95 74 77 91 50 91C23 91 5 74 8 49L9 15C9 9 14 7 18 11L32 29C37 26 43 25 50 27Z',
    line: 'M43 73Q50 79 57 73M50 68V75', dots: [[32, 54, 6.5], [68, 54, 6.5]], nose: 'M43 63H57L50 71Z' },
  { body: 'M50 11C60 11 68 14 73 19C86 14 97 27 97 46C97 63 91 74 84 72C80 71 78 67 77 63C76 81 66 92 50 92C34 92 24 81 23 63C22 67 20 71 16 72C9 74 3 63 3 46C3 27 14 14 27 19C32 14 40 11 50 11Z',
    line: 'M27 21C21 32 21 48 23 62M73 21C79 32 79 48 77 62M50 70V77M40 77Q50 87 60 77', dots: [[38, 44, 6.5], [62, 44, 6.5]], nose: 'M39 62C39 55 61 55 61 62C61 69 55 72 50 72C45 72 39 69 39 62Z' },
  { body: 'M62 8C75 8 84 17 86 29L99 37L86 44C86 67 70 83 48 83C28 83 15 70 12 53L2 33C16 33 30 37 40 41C42 21 48 8 62 8Z',
    line: 'M32 54C38 69 56 69 64 53', legs: 'M42 83V97M58 81V97', dots: [[67, 29, 6.5]] },
];
$('defs').innerHTML = COL.map((c, i) => `<pattern id="st${i}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#fff"/><rect x="6.5" width="7" height="16" fill="${c}"/></pattern>`).join('');
function animal(a, c, f) {
  const s = SHAPE[a], col = COL[c], ink = f === 2 ? '#fff' : col, halo = f === 1;
  const feat = (w, k) => `<g fill="${k}" stroke="${k}" stroke-width="${w}">${s.dots.map(d => `<circle cx="${d[0]}" cy="${d[1]}" r="${d[2]}" stroke-width="${w > 5 ? 9 : 0}"/>`).join('')}${s.nose ? `<path d="${s.nose}" stroke-width="${w > 5 ? 9 : 2}"/>` : ''}${halo ? '' : `<path d="${s.line}" fill="none"/>`}</g>`;
  return `<svg viewBox="-3 0 106 100" aria-hidden="true"><g stroke-linecap="round" stroke-linejoin="round">${s.legs ? `<path d="${s.legs}" stroke="${col}" stroke-width="6" fill="none"/>` : ''}`
    + `<path d="${s.body}" fill="${f === 0 ? '#fff' : f === 1 ? `url(#st${c})` : col}" stroke="${col}" stroke-width="6.5"/>${halo ? feat(13, '#fff') : ''}${feat(5, ink)}</g></svg>`;
}
const face = c => { const [a, col, q, f] = attrs(c); return animal(a, col, f).repeat(q + 1); };
const label = c => { const [a, col, q, f] = attrs(c); return `${q + 1} × ${T.val[0][a]}, ${T.val[1][col]}, ${T.val[3][f]}`; };
const still = c => `<div class="card">${face(c)}</div>`;

/* ---------- state ---------- */
const PCOL = ['#7a2fbf', '#c2410c', '#0f766e', '#be185d', '#1e4fb8', '#4d6b0f', '#8a3b12', '#475569'];
const START = 12, MAX = 21;   // any 21 cards always contain a trio
let G = null, picked = [], busy = false, view = 'home', pending = null, last = null, lastTick = 0, recap = null;

const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const time = ms => { const s = Math.floor(ms / 1000), m = Math.floor(s / 60); return (m > 59 ? Math.floor(m / 60) + ':' + String(m % 60).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
// After a hint the next trio is worth nothing.
const value = () => G.hint ? 0 : 100 - 10 * G.extra + (G.multi ? 0 : Math.max(0, 50 - Math.floor((G.t - G.mark) / 1000)));
const findTrio = t => { for (let i = 0; i < t.length; i++) for (let j = i + 1; j < t.length; j++) { const c = third(t[i], t[j]); if (t.includes(c)) return [t[i], t[j], c]; } return null; };
const save = () => store.set('game', G);

function newGame(names) {
  const deck = shuffle([...Array(81).keys()]);
  G = { multi: !!names, players: (names || ['']).map(name => ({ name, score: 0, trios: 0 })), deck, table: deck.splice(0, START), extra: 0, t: 0, mark: 0, log: [] };
  enter();
}
function enter() {
  picked = []; busy = false; pending = last = null; lastTick = 0;
  $('board').innerHTML = ''; say(''); show('game'); draw(true); save(); awake();
  if (over()) endSoon();
}
const over = () => !G.deck.length && !countTrios(G.table);
// Leave the last cards on screen for a moment before the results.
function endSoon() { const g = G; busy = true; save(); say(T.none); setTimeout(() => { if (G === g && view === 'game') finish(); }, 1600); }

/* ---------- drawing ---------- */
function show(v) {
  view = v;
  for (const s of ['home', 'setup', 'game', 'end']) $(s).hidden = s !== v;
  if (v === 'home') {
    all('dialog[open]').forEach(d => d.close());
    const a = Math.floor(Math.random() * 81), b = (a + 40) % 81;
    $('fan').innerHTML = [a, b, third(a, b)].map(still).join('');
    const s = store.get('game', null);
    $('resume').hidden = !s; $('solo').classList.toggle('go', !s);
    if (s) $('resume').textContent = T.resume(s.multi ? s.players.map(p => p.name).join(', ').slice(0, 30) : s.players[0].score);
  } else if (!history.state?.in) history.pushState({ in: 1 }, '');
  $(v).scrollTop = 0;
}
function fit() {
  if (view !== 'game' || !G) return;
  const B = $('board'), n = G.table.length, gap = innerWidth > 900 ? 14 : 8, W = B.clientWidth - 10, H = B.clientHeight - 10;
  let best = { s: 0 };
  for (let cols = 2; cols <= 11; cols++) {
    const rows = Math.ceil(n / cols), w0 = (W - gap * (cols - 1)) / cols, h0 = (H - gap * (rows - 1)) / rows;
    const w = Math.min(w0, h0 * 1.55), h = Math.min(h0, w0 * 1.5), p = Math.min(w, h) * .13, g = Math.max(3, Math.min(w, h) * .05);
    for (const [k, x, y] of [['tri', 2, 2], ['row', 3, 1], ['col', 1, 3]]) {
      const s = Math.min((w - p - g * (x - 1)) / x, (h - p - g * (y - 1)) / y);
      if (s > best.s * 1.02) best = { s, k, cols, w, h, g };
    }
  }
  if (!best.s) return;
  B.className = best.k; B.style.gap = gap + 'px';
  B.style.gridTemplateColumns = `repeat(${best.cols},${Math.floor(best.w)}px)`; B.style.gridAutoRows = Math.floor(best.h) + 'px';
  B.style.setProperty('--s', Math.floor(best.s) + 'px'); B.style.setProperty('--g', Math.floor(best.g) + 'px');
}
new ResizeObserver(fit).observe($('board'));

function draw(first) {
  const B = $('board'), old = new Map(all('.card', B).map(b => [+b.dataset.c, b]));
  let d = 0;
  G.table.forEach((c, i) => {
    let b = old.get(c);
    if (b) old.delete(c); else {
      b = document.createElement('button'); b.className = 'card new'; b.dataset.c = c; b.innerHTML = face(c);
      b.style.animationDelay = d++ * (first ? 35 : 70) + 'ms'; b.onanimationend = () => b.classList.remove('new', 'bad');
    }
    b.setAttribute('aria-label', label(c)); b.setAttribute('aria-pressed', picked.includes(c));
    b.classList.toggle('hint', !!G.hint?.includes(c));
    if (B.children[i] !== b) B.insertBefore(b, B.children[i] || null);
  });
  old.forEach(b => b.remove());
  $('game').classList.toggle('multi', G.multi); $('game').classList.toggle('many', G.players.length > 4); $('scoreS').hidden = G.multi; $('pl').hidden = !G.multi;
  $('pl').innerHTML = G.multi ? G.players.map((p, i) => `<div style="--p:${PCOL[i]}"><i></i><span>${esc(p.name)}</span><b>${p.score}</b></div>`).join('') : '';
  $('score').textContent = G.players[0].score; $('deck').textContent = G.deck.length;
  $('hint').hidden = G.multi; $('hint').disabled = !!G.hint;
  $('add').textContent = G.deck.length ? T.add : T.finish;
  $('add').disabled = G.deck.length > 0 && G.table.length >= MAX;
  tickUI(); fit();
}
function tickUI() { $('clock').textContent = time(G.t); $('worth').firstElementChild.textContent = value(); }
function say(t, btn) {
  const m = $('msg'); m.textContent = t;
  if (btn) { const b = document.createElement('button'); b.textContent = T.change; b.id = 'changeB'; b.onclick = btn; m.append(b); }
}
const idle = () => say(G.deck.length ? '' : T.left(countTrios(G.table)));
const cardEl = c => $('board').querySelector(`[data-c="${c}"]`);

/* ---------- play ---------- */
$('board').onclick = e => {
  const b = e.target.closest('.card'); if (!b || busy || pending) return;
  const c = +b.dataset.c, on = picked.includes(c);
  picked = on ? picked.filter(x => x !== c) : [...picked, c];
  b.setAttribute('aria-pressed', !on); buzz(10); tone(on ? 300 : 420 + picked.length * 90, .06);
  if (picked.length < 3) { if (picked.length === 1 && !last) idle(); return; }
  const trio = picked; busy = true;
  if (isTrio(trio)) {
    const pts = value();
    trio.forEach(x => cardEl(x).classList.add('won')); chime(); buzz([20, 40, 30]);
    if (G.multi) { pending = { trio, pts }; setTimeout(() => pending && askWho(), 380); }
    else setTimeout(() => award(trio, pts, 0), 480);
  } else {
    trio.forEach(x => cardEl(x).classList.add('bad')); tone(150, .22, 'triangle'); buzz(90); last = null;
    const v = trio.map(attrs), k = [0, 1, 2, 3].find(i => new Set(v.map(a => a[i])).size === 2);
    say(`${T.attr[k]}: ${v.map(a => T.val[k][a[k]]).join(', ')}`);
    setTimeout(unpick, 420);
  }
};
function unpick() {
  picked = []; busy = false; pending = null;
  all('.card', $('board')).forEach(b => { b.classList.remove('bad', 'won'); b.setAttribute('aria-pressed', 'false'); });
}
function award(trio, pts, who) {
  const g = G; if (!g || view !== 'game') return;
  const p = g.players[who]; p.score += pts; p.trios++;
  g.log.push({ c: trio, p: pts, w: who, t: g.t - g.mark }); g.mark = g.t; g.hint = null;
  // Refill to 12 only, so cards added with the button count towards the three new ones.
  // New cards take the empty places, then the last cards on the table do; the rest stay put.
  const holes = trio.map(c => g.table.indexOf(c)).sort((x, y) => x - y);
  let deal = Math.max(0, START - (g.table.length - 3));
  for (const h of holes) g.table[h] = deal-- > 0 && g.deck.length ? g.deck.shift() : null;
  while (g.table.includes(null)) { const c = g.table.pop(); if (c !== null) g.table[g.table.indexOf(null)] = c; }
  g.extra = Math.min(g.extra, Math.max(0, g.table.length - START));
  picked = []; busy = false; pending = null; draw();
  if (over()) return endSoon();
  const left = g.deck.length ? '' : ` · ${T.left(countTrios(g.table))}`;
  if (g.multi) { last = g.log.length - 1; say(`${p.name} +${pts}${left}`, () => askWho(true)); } else say(`+${pts}${left}`);
  save();
}
function askWho(change) {
  const trio = change ? G.log[last].c : pending.trio;
  $('whoCards').innerHTML = trio.map(still).join('');
  $('whoX').textContent = change ? T.cancel : T.putBack;
  $('whoB').innerHTML = G.players.map((p, i) => `<button data-i="${i}" style="--p:${PCOL[i]}">${esc(p.name)}</button>`).join('');
  $('whoB').onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    const i = +b.dataset.i, p = pending; pending = null; $('who').close();
    if (!change) return award(p.trio, p.pts, i);
    const l = G.log[last], from = G.players[l.w], to = G.players[i];
    from.score -= l.p; from.trios--; to.score += l.p; to.trios++; l.w = i;
    draw(); say(`${to.name} +${l.p}`, () => askWho(true)); save();
  };
  $('who').showModal();
}
$('whoX').onclick = () => { $('who').close(); if (pending) unpick(); };
$('who').oncancel = e => { e.preventDefault(); $('whoX').click(); };   // Esc or the phone's back button

$('add').onclick = () => {
  if (busy || pending) return;
  if (!G.deck.length) return $('sure').showModal();
  if (G.table.length >= MAX) return;
  const free = !countTrios(G.table);
  G.table.push(G.deck.shift()); if (!free) G.extra++;
  last = null; tone(260, .08); draw();
  if (over()) return endSoon();
  if (free) say(T.noTrio); else idle();
  save();
};
$('hint').onclick = () => {
  if (busy || G.hint) return;
  const t = findTrio(G.table); if (!t) return say(T.noneHere);
  G.hint = t; picked = []; tone(660, .15); draw(); save();
};
$('finish').onclick = () => { $('menu').close(); $('sure').showModal(); };
$('sureY').onclick = () => { $('sure').close(); if (!busy) finish(); };

/* ---------- clock: stops while a window is open or the app is hidden ---------- */
setInterval(() => {
  const now = performance.now(), stop = view !== 'game' || document.hidden || document.querySelector('dialog[open]');
  $('game').classList.toggle('paused', !!$('menu').open);
  if (!stop && lastTick) { const s = Math.floor(G.t / 1000); G.t += Math.min(1000, now - lastTick); tickUI(); if (Math.floor(G.t / 5000) > Math.floor(s / 5)) save(); }
  lastTick = stop ? 0 : now;
}, 200);
let lock = null;
async function awake() { try { if (view === 'game' && !document.hidden) lock = await navigator.wakeLock.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { if (view === 'game' && G) { save(); awake(); } });

/* ---------- end ---------- */
function ranking() { return G.players.map((p, i) => ({ ...p, i })).sort((a, b) => b.score - a.score); }
function headline() {
  if (!G.multi) return G.record ? T.record : T.done;
  const r = ranking(), top = r.filter(p => p.score === r[0].score).map(p => p.name);
  return top.length === 1 ? T.wins(top[0]) : T.tie(top.slice(0, -1).join(', ') + T.and + top.at(-1));
}
function finish() {
  lock?.release?.().catch(() => {});
  if (!G.multi) { const b = store.get('best', 0); G.record = G.players[0].score > b; if (G.record) store.set('best', G.players[0].score); }
  store.set('game', null); chime(true); drawEnd(); show('end');
}
function drawEnd() {
  $('endH').textContent = headline();
  $('endScore').hidden = G.multi; $('endScore').textContent = G.players[0].score;
  $('endP').textContent = [T.trios(G.log.length), time(G.t), !G.multi && !G.record ? `${T.best} ${store.get('best', 0)}` : ''].filter(Boolean).join(' · ');
  $('rank').hidden = !G.multi;
  $('rank').innerHTML = ranking().map(p => `<li style="--p:${PCOL[p.i]}"><span>${esc(p.name)}</span><small>${T.trios(p.trios)}</small><b>${p.score}</b></li>`).join('');
  $('found').innerHTML = G.log.map(l => `<div class="trio tri">${l.c.map(still).join('')}<p><span>${G.multi ? esc(G.players[l.w].name) : time(l.t)}</span><b>+${l.p}</b></p></div>`).join('');
  recap = buildRecap();
}

/* ---------- share ---------- */
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
function paintCard(x, c, X, Y, W, H) {
  const [a, col, q, f] = attrs(c), s = SHAPE[a], C = COL[col], z = W * .36, g = W * .05;
  x.fillStyle = '#fff'; x.beginPath(); x.roundRect(X, Y, W, H, 28); x.fill();
  const at = q === 0 ? [[.5, .5]] : q === 1 ? [[0, .5], [1, .5]] : [[0, 0], [1, 0], [.5, 1]];
  for (const [u, v] of at) {
    x.save();
    x.translate(X + W / 2 + (u - .5) * (z + g) - z / 2, Y + H / 2 + (v - .5) * (z + g) - z / 2); x.scale(z / 100, z / 100);
    x.lineCap = x.lineJoin = 'round'; x.strokeStyle = C; x.lineWidth = 6.5;
    const body = new Path2D(s.body);
    if (s.legs) x.stroke(new Path2D(s.legs));
    x.fillStyle = f === 2 ? C : '#fff'; x.fill(body);
    if (f === 1) { x.save(); x.clip(body); x.fillStyle = C; for (let i = 6.5; i < 100; i += 16) x.fillRect(i, 0, 7, 100); x.restore(); }
    x.stroke(body);
    for (const [k, w] of f === 1 ? [['#fff', 1], [C, 0]] : [[f === 2 ? '#fff' : C, 0]]) {
      x.fillStyle = x.strokeStyle = k; x.lineWidth = 5; if (f !== 1) x.stroke(new Path2D(s.line));
      x.lineWidth = w ? 9 : 2;
      for (const d of s.dots) { x.beginPath(); x.arc(d[0], d[1], d[2], 0, 7); x.fill(); if (w) x.stroke(); }
      if (s.nose) { const n = new Path2D(s.nose); x.fill(n); x.stroke(n); }
    }
    x.restore();
  }
}
async function buildRecap() {
  try { await document.fonts.load('800 60px Bricolage'); } catch {}
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
  const x = c.getContext('2d'), F = (s, w = 800) => { x.font = `${w} ${s}px Bricolage, system-ui, sans-serif`; };
  const put = (t, X, Y, s, max = 936, w) => { F(s, w); while (x.measureText(t).width > max && s > 20) F(s -= 2, w); x.fillText(t, X, Y); };
  x.fillStyle = '#bfe0cd'; x.fillRect(0, 0, 1080, 1350); x.fillStyle = '#0d3b2c';
  put('Trio Zoo', 72, 140, 84);
  const best = G.log.reduce((a, b) => !a || b.p > a.p ? b : a, null), cards = best ? best.c : [0, 40, 80];
  cards.forEach((k, i) => paintCard(x, k, 72 + i * 320, 200, 296, 380));
  x.fillStyle = '#0d3b2c'; put(headline(), 72, 690, 64);
  if (G.multi) {
    const r = ranking(), h = Math.min(100, 470 / r.length);
    r.forEach((p, i) => {
      const y = 730 + i * h; x.fillStyle = PCOL[p.i]; x.beginPath(); x.roundRect(72, y, 936, h - 10, 16); x.fill();
      x.fillStyle = '#fff'; const z = Math.min(48, h * .52), by = y + (h - 10) / 2 + z * .34;
      put(p.name, 100, by, z, 620); x.textAlign = 'right'; put(String(p.score), 980, by, z); x.textAlign = 'left';
    });
  } else put(String(G.players[0].score), 64, 980, 320);
  x.fillStyle = '#0d3b2c';
  if (!G.multi) put(`${T.trios(G.log.length)} · ${time(G.t)}`, 72, 1110, 60, 936, 600);
  put(GAME_URL.replace(/^https?:\/\//, ''), 72, 1284, 38, 936, 600);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
async function share() {
  const end = view === 'end';
  const text = (end ? G.multi ? T.stMulti(headline()) : T.stSolo(G.players[0].score, time(G.t)) : T.stApp) + GAME_URL;
  const blob = end && recap ? await recap.catch(() => null) : null;
  const file = blob && new File([blob], 'trio-zoo-score.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Trio Zoo', text });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text);
}
function sharePanel(file, text) {
  $('sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog');
  d.id = 'sharePanel'; d.setAttribute('aria-label', T.sh);
  d.innerHTML = `<header><h2>${T.sh}</h2><button type="button" data-a="close" aria-label="${T.close}">✕</button></header>
    ${src ? `<img src="${src}" alt="">` : ''}<textarea readonly rows="3" aria-label="${T.sh}"></textarea>
    <div>${src ? `<button type="button" data-a="img">${T.cpI}</button>` : ''}<button type="button" data-a="txt">${T.cpT}</button>${src ? `<button type="button" data-a="save">${T.dl}</button>` : ''}${navigator.share ? `<button type="button" data-a="more">${T.more}</button>` : ''}</div>
    <p role="status">${src ? T.shI : T.shT}</p>`;
  const box = d.querySelector('textarea'), tell = t => { d.querySelector('[role=status]').textContent = t; };
  box.value = text;
  const dl = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); tell(T.okI); } catch { dl(); tell(T.noI); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); tell(T.okT); } catch { box.select(); tell(T.noT); }
    if (a === 'save') { dl(); tell(T.okD); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Trio Zoo', text }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}

/* ---------- sound ---------- */
let ac = null;
function tone(f, len, type = 'sine', at = 0, vol = .16) {
  if (opt.sound !== 'on') return;
  try {
    ac ||= new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
  } catch {}
}
const chime = long => [523, 659, 784, ...(long ? [1047, 1319] : [])].forEach((f, i) => tone(f, .3, 'triangle', i * .09));
const buzz = p => { if (opt.vib === 'on') navigator.vibrate?.(p); };

/* ---------- full screen (browser tab only: the installed app already is, and iPhones can't) ---------- */
const root = document.documentElement;
const canFull = !!root.requestFullscreen && document.fullscreenEnabled && !matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches;
const goFull = () => root.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
function drawFull() { all('.fullB').forEach(b => { b.hidden = !canFull; b.textContent = document.fullscreenElement ? T.fsOff : T.fsOn; }); }
all('.fullB').forEach(b => b.onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else goFull(); if ($('menu').open) $('menu').close(); });
// The choice is remembered: the next Play or Continue tap goes back to full screen.
document.addEventListener('fullscreenchange', () => { opt.full = !!document.fullscreenElement; store.set('opt', opt); drawFull(); });
['solo', 'start', 'resume'].forEach(id => $(id).addEventListener('click', () => { if (canFull && opt.full && !document.fullscreenElement) goFull(); }));

/* ---------- setup ---------- */
let count = store.get('count', 2);
const names = store.get('names', []);
function drawSetup() {
  $('nums').innerHTML = [2, 3, 4, 5, 6, 7, 8].map(n => `<button type="button" aria-pressed="${n === count}">${n}</button>`).join('');
  $('names').innerHTML = Array.from({ length: count }, (_, i) => `<label class="nm" style="--p:${PCOL[i]}"><span class="dot">${i + 1}</span><input maxlength="14" enterkeyhint="${i < count - 1 ? 'next' : 'done'}" autocapitalize="words" aria-label="${T.player(i + 1)}" placeholder="${T.player(i + 1)}" value="${esc(names[i] || '')}"></label>`).join('');
}
$('nums').onclick = e => { const b = e.target.closest('button'); if (b) { count = +b.textContent; store.set('count', count); drawSetup(); } };
$('names').oninput = () => { all('input', $('names')).forEach((n, i) => { names[i] = n.value; }); store.set('names', names); };
$('names').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); const f = all('input', $('names')), n = f[f.indexOf(e.target) + 1]; if (n) n.focus(); else e.target.blur(); } };
$('names').onsubmit = e => e.preventDefault();
$('start').onclick = () => newGame(all('input', $('names')).map((n, i) => n.value.trim() || T.player(i + 1)));

/* ---------- buttons ---------- */
$('solo').onclick = () => newGame();
$('multi').onclick = () => { drawSetup(); show('setup'); };
$('resume').onclick = () => { G = store.get('game', null); if (G) { enter(); idle(); } };
$('again').onclick = () => newGame(G.multi ? G.players.map(p => p.name) : null);
const openMenu = () => { if (busy || pending) return; $('menu').showModal(); $('game').classList.add('paused'); };
$('menuB').onclick = openMenu;
all('.homeB').forEach(b => b.onclick = () => { if (view === 'game') save(); show('home'); });
all('.shareB').forEach(b => b.onclick = share);
all('[data-open]').forEach(b => b.onclick = () => $(b.dataset.open).showModal());
all('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
all('[data-set]').forEach(b => b.onclick = () => { opt[b.dataset.set] = b.dataset.v; store.set('opt', opt); apply(); });
// Android's back swipe pauses the game; a second one goes home (the game is saved).
addEventListener('popstate', () => {
  if (view === 'game' && !$('menu').open) {
    history.pushState({ in: 1 }, '');
    const d = all('dialog[open]').at(-1); if (d?.id === 'who') $('whoX').click(); else if (d) d.close(); else openMenu();
  } else if (view !== 'home') { if (view === 'game') save(); show('home'); }
});

function apply() {
  T = L[opt.lang]; document.documentElement.lang = opt.lang; document.documentElement.dataset.theme = opt.theme;
  document.querySelector('meta[name=theme-color]').content = opt.theme === 'dark' ? '#0b2a20' : '#bfe0cd';
  all('[data-t]').forEach(e => { e.textContent = T[e.dataset.t]; });
  drawFull();
  all('[data-set]').forEach(b => b.setAttribute('aria-pressed', opt[b.dataset.set] === b.dataset.v));
  if (view === 'game') { draw(); idle(); } else if (view === 'end') drawEnd();
}
all('.ex').forEach(e => { e.innerHTML = e.dataset.ex.split(',').map(c => still(+c)).join(''); });
apply(); show('home');
