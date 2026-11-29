'use strict';
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All apps in the repo share one localStorage, so every key gets this app's prefix.
const APP = 'wortschatz';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};

// Connection banner: the quiz runs without signal, but some phones fetch the German voice online.
const netBar = document.getElementById('net');
const showNet = () => { netBar.hidden = navigator.onLine; };
addEventListener('online', showNet); addEventListener('offline', showNet); showNet();

/* ---------------- data ---------------- */
// [type, word, English, gender, plural, example, example in English], sorted by frequency (rank 1 = most common)
const ALL = window.WS_WORDS.map((x, i) => ({ r: i + 1, t: x[0], de: x[1], en: x[2], g: x[3] || '', pl: x[4] || '',
  ex: x[5] || '', exEn: x[6] || '', id: x[0] + ':' + x[1] }));
const ART = { m: 'der', f: 'die', n: 'das', pl: 'die' };
const GENDER = { m: 'masculine', f: 'feminine', n: 'neuter', pl: 'plural only' };
const TYPES = ['n', 'v', 'a'];
const TL = { n: 'Noun', v: 'Verb', a: 'Adjective' };
const TLS = { n: 'Nouns', v: 'Verbs', a: 'Adjectives' };
const TOPS = [100, 200, 500, 1000];
const LENS = [10, 20, 'All'];
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const topOf = r => TOPS.find(t => r <= t);

// "der Hund" as HTML (article coloured by gender) and as plain text
function deHTML(w, g = w.g) {
  return w.t === 'n' ? `<span class="art ${g}">${ART[g]}</span> ${esc(w.de)}` : esc(w.de);
}
const deText = (w, g = w.g) => w.t === 'n' ? ART[g] + ' ' + w.de : w.de;
function plHTML(w) {
  if (w.g === 'pl') return '<i>plural only</i>';
  if (!w.pl) return '<i>no plural in normal use</i>';
  return `<span class="art pl">die</span> ${esc(w.pl)}`;
}
// What the speaker button says: the word, and for nouns also the plural
const sayText = w => w.t === 'n' && w.g !== 'pl' && w.pl ? `${deText(w)}. die ${w.pl}.` : deText(w);
// Example sentence: the word's form is marked with *stars*, shown highlighted
const exHTML = w => esc(w.ex).replace(/\*([^*]+)\*/g, '<mark>$1</mark>');
const exText = w => w.ex.replace(/\*/g, '');

// Learning record per word: [right, wrong, last answer right 1/0]
const stats = store.get('stats', {});
function record(w, ok) {
  const s = stats[w.id] || [0, 0, 0];
  s[ok ? 0 : 1]++; s[2] = ok ? 1 : 0;
  stats[w.id] = s; store.set('stats', stats);
}

/* ---------------- speech (the phone's own German voice) ---------------- */
const synth = window.speechSynthesis;
let voices = [], speechRun = 0;
const loadVoices = () => { voices = synth?.getVoices() || []; };
if (synth) {
  loadVoices();
  synth.addEventListener?.('voiceschanged', () => { loadVoices(); if (mode === 'menu') renderMenu(); });
}
const deVoices = () => voices.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith('de'));
function pickVoice() {
  const m = deVoices(), saved = store.get('voice', '');
  // a saved choice first, then Germany's German, then any German voice on the device
  return m.find(v => v.name === saved) || m.find(v => /de-de/i.test(v.lang.replace('_', '-')) && v.localService) ||
    m.find(v => /de-de/i.test(v.lang.replace('_', '-'))) || m.find(v => v.localService) || m[0] || null;
}
function stopSpeaking() { speechRun++; synth?.cancel(); document.querySelectorAll('.speak.on').forEach(b => b.classList.remove('on')); }
// Resolves when finished (or stopped). Texts here are short, so no chunking is needed.
function speak(text, rate = store.get('rate', 0.9)) {
  if (!synth) return Promise.resolve();
  stopSpeaking(); if (!voices.length) loadVoices();
  const run = speechRun, voice = pickVoice();
  const parts = text.split(/(?<=\.)\s+/).filter(Boolean);
  return parts.reduce((p, part) => p.then(() => run !== speechRun ? null : new Promise(done => {
    const u = new SpeechSynthesisUtterance(part);
    u.lang = voice?.lang || 'de-DE'; if (voice) u.voice = voice; u.rate = rate;
    const t = setTimeout(done, 2000 + part.length * 120 / rate);   // onend doesn't always fire on Android
    u.onend = u.onerror = () => { clearTimeout(t); done(); };
    synth.speak(u);
  })), Promise.resolve());
}
async function sayWord(w, btn, text = sayText(w)) {
  if (!synth) { toast('This browser has no text-to-speech'); return; }
  btn = btn || pane.querySelector('.speak');
  btn?.classList.add('on');
  await speak(text);
  btn?.classList.remove('on');
}
// iPhones only allow speech that starts from a tap: unlock it on the first one.
addEventListener('pointerdown', () => { try { synth?.speak(new SpeechSynthesisUtterance('')); } catch {} }, { once: true });
addEventListener('pagehide', stopSpeaking);
document.addEventListener('visibilitychange', () => { if (document.hidden) stopSpeaking(); });

/* ---------------- screen pieces ---------------- */
const pane = document.getElementById('pane');
const foot = document.getElementById('foot');
let mode = 'browse';               // browse | menu | quiz | end
// The pane fills the screen; align = where its content sits (top, centre, or bottom near the thumb)
function setPane(html, align = 'top') { pane.dataset.align = align; pane.innerHTML = html; pane.scrollTop = 0; }
const SPEAKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 010 6M18.2 6.5a7.5 7.5 0 010 11"/></svg>';
function cardHTML(w, meta = '') {
  return `<div class="wrow"><div class="name">${deHTML(w)}</div>
      <button class="speak" aria-label="Pronounce">${SPEAKER}</button></div>
    ${w.t === 'n' ? `<div class="cap"><span>Plural</span>${plHTML(w)}</div>` : ''}
    <div class="cap"><span>English</span>${esc(w.en)}</div>
    ${w.ex ? `<div class="ex"><div class="exrow"><p class="exde">${exHTML(w)}</p>
      <button class="speak sm" aria-label="Read the example">${SPEAKER}</button></div><p class="exen">${esc(w.exEn)}</p></div>` : ''}
    <div class="meta">${meta ? meta + ' · ' : ''}#${w.r} · ${TL[w.t].toLowerCase()}${w.t === 'n' ? ' · ' + GENDER[w.g] : ''} · top ${topOf(w.r)}</div>`;
}
function wireCard(w) {
  const b = pane.querySelector('.speak:not(.sm)'), e = pane.querySelector('.speak.sm');
  if (b) b.onclick = () => { blip0(); sayWord(w, b); };
  if (e) e.onclick = () => { blip0(); sayWord(w, e, exText(w)); };
}
function footer(btns) {
  foot.innerHTML = '';
  btns.forEach(b => {
    const el = document.createElement('button');
    el.className = 'btn' + (b.primary ? ' primary' : '');
    el.textContent = b.label; el.disabled = !!b.disabled; el.onclick = b.on;
    if (b.id) el.id = b.id;
    foot.appendChild(el);
  });
}
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), 2600);
}
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------------- search (start page) ---------------- */
const fold = t => t.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const norm = t => fold(t.normalize('NFC')).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const INDEX = ALL.map(w => ({ w, de: norm(w.de), full: norm(deText(w)), en: norm(w.en).replace(/\bto /g, ''), pl: norm(w.pl) }));
function scoreText(t, q, base) {
  if (!t) return Infinity;
  if (t === q) return base;
  if (t.startsWith(q)) return base + 1;
  if ((' ' + t).includes(' ' + q)) return base + 2;
  if (q.length >= 3 && t.includes(q)) return base + 3;
  return Infinity;
}
function search(raw) {
  const q = norm(raw); if (!q) return [];
  const out = [];
  for (const e of INDEX) {
    const best = Math.min(scoreText(e.de, q, 0), scoreText(e.full, q, 0), scoreText(e.en, q, 0.5), scoreText(e.pl, q, 1));
    if (best < Infinity) out.push({ w: e.w, best });
  }
  out.sort((a, b) => a.best - b.best || a.w.r - b.w.r);
  return out.slice(0, 8);
}
const searchEl = document.getElementById('search'), qIn = document.getElementById('q');
const resEl = document.getElementById('results'), qClear = document.getElementById('qclear');
let hits = [];
function showResults() {
  const v = qIn.value;
  qClear.hidden = !v;
  hits = search(v);
  if (!v.trim()) { resEl.hidden = true; resEl.innerHTML = ''; return; }
  resEl.innerHTML = hits.length ? hits.map((h, i) => `<li data-r="${h.w.r}"${i ? '' : ' class="on"'}>
      <div><b>${deHTML(h.w)}</b><small>${esc(h.w.en)}</small></div></li>`).join('')
    : '<li class="none">No word found in the top 1000</li>';
  fitResults();
  resEl.hidden = false;
}
function fitResults() {
  const vv = window.visualViewport, top = resEl.getBoundingClientRect().top;
  const bottom = vv ? vv.offsetTop + vv.height : window.innerHeight;
  resEl.style.maxHeight = Math.max(120, bottom - top - 12) + 'px';
}
window.visualViewport?.addEventListener('resize', () => { if (!resEl.hidden) fitResults(); });
function closeSearch(clear) {
  if (clear) qIn.value = '';
  qClear.hidden = !qIn.value;
  resEl.hidden = true; qIn.blur();
}
function goTo(w, say = true) {
  closeSearch(true);
  cur = w; renderBrowse();
  blip();
  if (say && cfg.auto) sayWord(w);
}
qIn.addEventListener('input', showResults);
qIn.addEventListener('focus', () => { if (qIn.value) showResults(); });
qIn.addEventListener('keydown', e => {
  if (e.key === 'Enter') { e.preventDefault(); if (hits[0]) goTo(hits[0].w); }
  else if (e.key === 'Escape') closeSearch(true);
});
resEl.addEventListener('click', e => { const li = e.target.closest('li[data-r]'); if (li) goTo(ALL[li.dataset.r - 1]); });
qClear.addEventListener('click', () => { qIn.value = ''; showResults(); qIn.focus(); });
document.addEventListener('pointerdown', e => {
  if (!searchEl.contains(e.target) && (!resEl.hidden || document.activeElement === qIn)) closeSearch(false);
});
function syncStage() {
  const b = mode === 'browse';
  document.getElementById('top').hidden = !b;
  if (!b) closeSearch(true);
}

/* ---------------- browse ---------------- */
// Word of the day: the same word for everyone on a given day, from the 500 most common
const DAY = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const WOTD = ALL[(DAY * 7919) % 500];
let cur = WOTD;
function renderBrowse() {
  syncStage();
  setPane(`<div class="in">${cardHTML(cur, cur === WOTD ? 'Word of the day' : '')}</div>`, 'center');
  wireCard(cur);
  footer([{ label: 'Start quiz', primary: true, on: openMenu }]);
}
document.getElementById('rnd').onclick = () => {
  const pool = ALL.filter(w => w.r <= cfg.top && cfg.types.includes(w.t) && w !== cur);
  goTo(pool[Math.floor(Math.random() * pool.length)]);
};

/* ---------------- quiz settings ---------------- */
const cfg = Object.assign({ top: 100, types: ['n', 'v', 'a'], mode: 'pick', plural: false, order: 'random', len: 10, auto: true },
  store.get('cfg', {}));
function fixCfg() {
  cfg.types = TYPES.filter(t => cfg.types.includes(t));
  if (!cfg.types.length) cfg.types = ['n'];
  if (!TOPS.includes(cfg.top)) cfg.top = 100;
}
fixCfg();
const poolFor = () => ALL.filter(w => w.r <= cfg.top && cfg.types.includes(w.t));
const typesLabel = () => cfg.types.length === 3 ? 'All words' : cfg.types.map(t => TLS[t]).join(' + ');
const modeLabel = () => cfg.mode === 'pick' ? 'Pick from 4' : cfg.plural && cfg.types.includes('n') ? 'Type it + plural' : 'Type it';

function openMenu() {
  if (mode === 'browse') {
    if (!dbEl.hidden) { setDbOpen(false); history.replaceState({ s: 'menu' }, ''); }
    else history.pushState({ s: 'menu' }, '');
  }
  mode = 'menu'; stopSpeaking();
  document.body.classList.add('menuing');
  syncStage();
  renderMenu();
}
function renderMenu() {
  const n = poolFor().length;
  const chip = (attr, k, on, dis, text) =>
    `<button class="choice${on ? ' on' : ''}" data-${attr}="${k}"${dis ? ' disabled' : ''}>${text}</button>`;
  const dv = deVoices(), rate = store.get('rate', 0.9), voice = pickVoice();
  pane.dataset.align = 'top';
  pane.innerHTML = `
    <div class="sec"><h3>Words</h3><div class="choices">${TOPS.map(t => chip('top', t, cfg.top === t, false, 'Top ' + t)).join('')}</div></div>
    <div class="sec"><h3>Word types</h3><div class="choices">${TYPES.map(t => chip('type', t, cfg.types.includes(t), false, TLS[t])).join('')}</div></div>
    <div class="sec"><h3>Answer</h3><div class="choices">${chip('mode', 'pick', cfg.mode === 'pick', false, 'Pick from 4')}${chip('mode', 'type', cfg.mode === 'type', false, 'Type it')}</div></div>
    ${cfg.mode === 'type' && cfg.types.includes('n') ? `<div class="sec"><h3>Nouns</h3><div class="choices">${chip('plural', 0, !cfg.plural, false, 'Article + word')}${chip('plural', 1, cfg.plural, false, 'Article + word + plural')}</div></div>` : ''}
    <div class="sec"><h3>Which words first</h3><div class="choices">${chip('order', 'random', cfg.order === 'random', false, 'Random')}${chip('order', 'weak', cfg.order === 'weak', false, 'My weak words')}</div></div>
    <div class="sec"><h3>Questions</h3><div class="choices">${LENS.map(l => chip('len', l, cfg.len === l, false, l === 'All' ? 'All ' + n : l)).join('')}</div></div>
    <div class="sec"><h3>Pronunciation</h3><div class="choices">
      ${chip('auto', 1, cfg.auto, false, 'Say it after each answer')}${chip('auto', 0, !cfg.auto, false, 'Only when I tap the speaker')}</div></div>
    <div class="sec"><h3>Voice speed</h3><div class="choices">${[[0.6, 'Slow'], [0.9, 'Normal'], [1.15, 'Fast']].map(([r, l]) => chip('rate', r, Math.abs(rate - r) < 0.01, false, l)).join('')}
      <button class="choice" id="test">Test voice: „Guten Tag!“</button></div></div>
    ${!synth ? '<div class="hint">This browser has no text-to-speech, so words can\'t be read aloud.</div>'
      : dv.length > 1 ? `<div class="sec"><h3>German voice</h3><select class="choice" id="voice">${dv.map(v =>
        `<option value="${esc(v.name)}"${voice && v.name === voice.name ? ' selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></div>`
      : !dv.length ? `<div class="hint"><b>No German voice found on this phone yet.</b> Android: Settings → search “Text-to-speech” → Google engine → install German.
        iPhone: Settings → Accessibility → Spoken Content → Voices → German.</div>` : ''}`;
  pane.querySelectorAll('[data-top]').forEach(b => b.onclick = () => { cfg.top = +b.dataset.top; saveCfg(); });
  pane.querySelectorAll('[data-type]').forEach(b => b.onclick = () => {
    const t = b.dataset.type, on = cfg.types.includes(t);
    if (on && cfg.types.length === 1) return;          // keep at least one
    cfg.types = on ? cfg.types.filter(x => x !== t) : [...cfg.types, t];
    saveCfg();
  });
  pane.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { cfg.mode = b.dataset.mode; saveCfg(); });
  pane.querySelectorAll('[data-plural]').forEach(b => b.onclick = () => { cfg.plural = b.dataset.plural === '1'; saveCfg(); });
  pane.querySelectorAll('[data-order]').forEach(b => b.onclick = () => { cfg.order = b.dataset.order; saveCfg(); });
  pane.querySelectorAll('[data-len]').forEach(b => b.onclick = () => { cfg.len = b.dataset.len === 'All' ? 'All' : +b.dataset.len; saveCfg(); });
  pane.querySelectorAll('[data-auto]').forEach(b => b.onclick = () => { cfg.auto = b.dataset.auto === '1'; saveCfg(); });
  pane.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => { store.set('rate', +b.dataset.rate); keepScroll(renderMenu); speak('Guten Tag!'); });
  document.getElementById('test').onclick = () => speak('Guten Tag!');
  const vs = document.getElementById('voice');
  if (vs) vs.onchange = () => { store.set('voice', vs.value); speak('Guten Tag!'); };
  footer([{ label: 'Back', on: () => history.back() }, { label: 'Start', primary: true, on: startQuiz }]);
}
function keepScroll(fn) { const top = pane.scrollTop; fn(); pane.scrollTop = top; }
function saveCfg() { fixCfg(); store.set('cfg', cfg); blip0(); keepScroll(renderMenu); }

/* ---------------- quiz ---------------- */
const quiz = { items: [], i: 0, score: 0, missed: [], right: [], answered: false, opts: [], sel: -1 };
// Weak words first: last answer wrong, then never asked, then the ones you know least well
function weakness(w) {
  const s = stats[w.id];
  if (!s) return 1;
  return s[2] ? 2 + s[0] - s[1] : -s[1];
}
function startQuiz() {
  history.replaceState({ s: 'quiz' }, '');
  let pool = shuffle(poolFor().slice());
  if (cfg.order === 'weak') pool = pool.map(w => [w, weakness(w) + Math.random() * 0.5]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  quiz.items = cfg.len === 'All' ? pool : pool.slice(0, cfg.len);
  if (cfg.order === 'weak') shuffle(quiz.items);
  quiz.i = 0; quiz.score = 0; quiz.missed = []; quiz.right = [];
  mode = 'quiz'; document.body.classList.add('quizzing'); document.body.classList.remove('menuing');
  ask();
}
// Three wrong answers of the same type, from the chosen level, never with the same picture.
// For nouns, half the time one of them is the right word with a wrong article ("die Hund").
function others(w) {
  const out = [];
  if (w.t === 'n' && w.g !== 'pl' && Math.random() < 0.5) {
    const g = shuffle(['m', 'f', 'n'].filter(x => x !== w.g))[0];
    out.push({ w, g });
  }
  const level = ALL.filter(x => x.t === w.t && x !== w && x.r <= Math.max(cfg.top, 200));
  for (const x of shuffle(level)) {
    if (out.length >= 3) break;
    if (x.de === w.de || out.some(o => o.w.de === x.de)) continue;
    out.push({ w: x, g: x.g });
  }
  return out;
}
const isRight = (o, w) => o.w === w && o.g === w.g;
function optHTML(o, i) {
  const w = o.w;
  const sub = w.t === 'n' ? (w.g === 'pl' ? 'plural only' : w.pl ? 'die ' + esc(w.pl) : 'no plural') : '';
  return `<button class="opt" data-i="${i}">${deHTML(w, o.g)}${sub ? `<small>${sub}</small>` : ''}</button>`;
}
function ask() {
  const w = quiz.items[quiz.i];
  quiz.answered = false; quiz.sel = -1; stopSpeaking();
  const n = quiz.items.length, typing = cfg.mode === 'type';
  const askPl = typing && cfg.plural && w.t === 'n' && w.g !== 'pl' && !!w.pl;
  document.body.classList.toggle('typing', typing);
  const q = typing ? (w.t === 'n' ? (askPl ? 'Write it in German with the article, and its plural' : 'Write it in German with the article')
    : 'Write it in German') : 'Which is the German word?';
  quiz.opts = typing ? [] : shuffle([{ w, g: w.g }, ...others(w)]);
  setPane(`
    <div class="bar"><i style="width:${(quiz.i / n) * 100}%"></i></div>
    <div class="in">
    <div class="lbl">${TL[w.t]}</div>
    <div class="qbig">${esc(w.en)}</div>
    <p class="q">${q}</p>
    ${typing ? `
      <input class="ans" id="ans" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
        enterkeyhint="${askPl ? 'next' : 'done'}" placeholder="${w.t === 'n' ? 'der / die / das …' : w.t === 'v' ? 'infinitive, e.g. gehen' : 'e.g. groß'}" aria-label="Your answer">
      ${askPl ? `<input class="ans" id="ansPl" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
        enterkeyhint="done" placeholder="Plural: die …" aria-label="Plural">` : ''}
      <div class="keys">${w.t === 'n' ? ['m', 'f', 'n'].map(g => `<button class="key art ${g}" data-art="${ART[g]}">${ART[g]}</button>`).join('') : ''}
        ${['ä', 'ö', 'ü', 'ß'].map(c => `<button class="key" data-ch="${c}">${c}</button>`).join('')}</div>`
    : `<div class="opts">${quiz.opts.map(optHTML).join('')}</div>`}</div>`, 'center');
  pane.querySelectorAll('.opt').forEach(b => b.onclick = () => selectOpt(+b.dataset.i));
  if (typing) wireTyping(askPl);
  footer([{ label: 'Quit', on: () => history.back() },
    typing ? { label: 'Check', primary: true, id: 'next', on: () => quiz.answered ? next() : answerType() }
      : { label: 'Next', primary: true, disabled: true, id: 'next', on: () => quiz.answered ? next() : quiz.sel >= 0 && answerPick(quiz.sel) }]);
}
let lastInput = null;
function wireTyping(askPl) {
  const a = document.getElementById('ans'), p = document.getElementById('ansPl');
  lastInput = a;
  [a, p].forEach(el => el && el.addEventListener('focus', () => { lastInput = el; }));
  a.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); askPl ? p.focus() : answerType(); } });
  p?.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); answerType(); } });
  // pointerdown + preventDefault keeps the phone keyboard open while tapping ä ö ü ß or an article
  pane.querySelectorAll('.key').forEach(k => {
    k.addEventListener('pointerdown', e => e.preventDefault());
    k.addEventListener('click', () => {
      const el = lastInput || a;
      if (k.dataset.art) {                      // put (or swap) the article at the front of the first box
        a.value = k.dataset.art + ' ' + a.value.replace(/^\s*(der|die|das)\b\s*/i, '');
        a.focus(); a.setSelectionRange(a.value.length, a.value.length);
      } else {
        const s = el.selectionStart ?? el.value.length, t = el.selectionEnd ?? s;
        el.value = el.value.slice(0, s) + k.dataset.ch + el.value.slice(t);
        el.focus(); el.setSelectionRange(s + 1, s + 1);
      }
    });
  });
  setTimeout(() => a.focus({ preventScroll: true }), 60);
}

// Levenshtein distance, for "almost" spellings
function dist(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
const clean = s => s.normalize('NFC').trim().replace(/\s+/g, ' ');
// Checks a typed answer. Returns { ok, note }. Small slips (ae for ä, a lower-case noun) still count, with a note.
function checkTyped(w, raw, rawPl) {
  const typed = clean(raw), low = typed.toLowerCase();
  const notes = [];
  if (!typed) return { ok: false, note: '' };
  let ok = false;
  if (w.t === 'n') {
    const m = low.match(/^(der|die|das)\s+(.+)$/);
    const art = m ? m[1] : '', word = m ? m[2] : low;
    const target = w.de.toLowerCase();
    const sameWord = word === target || fold(word) === fold(target);
    if (sameWord && art === ART[w.g]) {
      ok = true;
      if (word !== target) notes.push(`Spelled with ${esc(w.de)} — use the ä, ö, ü and ß keys.`);
    } else if (sameWord && !art) notes.push(`Right word, but don't forget the article: <b>${ART[w.g]}</b> ${esc(w.de)}.`);
    else if (sameWord) notes.push(`Right word, wrong article: it's <b>${ART[w.g]}</b> ${esc(w.de)}.`);
    else if (target.length >= 4 && dist(fold(word), fold(target)) <= 1) notes.push('Almost! Check the spelling.');
    if (ok && rawPl !== undefined) {
      const pt = clean(rawPl).toLowerCase().replace(/^die\s+/, ''), want = w.pl.toLowerCase();
      if (pt === want || fold(pt) === fold(want)) { if (pt !== want) notes.push(`Plural spelled <b>die ${esc(w.pl)}</b>.`); }
      else { ok = false; notes.push(pt ? `Right noun, but the plural is <b>die ${esc(w.pl)}</b>.` : `Right noun. Its plural is <b>die ${esc(w.pl)}</b>.`); }
    }
  } else {
    const target = w.de.toLowerCase(), word = low.replace(/^(zu|to)\s+/, '');
    if (word === target || fold(word) === fold(target)) {
      ok = true;
      if (word !== target) notes.push(`Spelled ${esc(w.de)} — use the ä, ö, ü and ß keys.`);
    } else if (target.length >= 4 && dist(fold(word), fold(target)) <= 1) notes.push('Almost! Check the spelling.');
    else {
      const other = ALL.find(x => x.t === w.t && x.de.toLowerCase() === word);
      if (other) notes.push(`${esc(other.de)} means “${esc(other.en)}”.`);
    }
  }
  return { ok, note: notes.join(' ') };
}

// Tapping an option only selects it (tap another to change your mind); Next confirms it.
function selectOpt(i) {
  if (quiz.answered || !quiz.opts[i]) return;
  quiz.sel = i; blip0();
  pane.querySelectorAll('.opt').forEach((b, j) => b.classList.toggle('sel', j === i));
  document.getElementById('next').disabled = false;
}
function answerPick(i) {
  if (quiz.answered) return;
  const w = quiz.items[quiz.i], o = quiz.opts[i], ok = isRight(o, w);
  pane.querySelectorAll('.opt').forEach((b, j) => {
    b.disabled = true;
    if (isRight(quiz.opts[j], w)) b.classList.add('ok');
    else if (j === i) b.classList.add('bad');
  });
  let note = '';
  if (!ok && o.w === w) note = `Right word, wrong article: it's <b>${ART[w.g]}</b> ${esc(w.de)}.`;
  else if (!ok) note = `${esc(deText(o.w, o.g))} means “${esc(o.w.en)}”.`;
  finish(ok, `you picked ${esc(deText(o.w, o.g))}`, note, 0);
}
function answerType() {
  if (quiz.answered) return;
  const w = quiz.items[quiz.i];
  const a = document.getElementById('ans'), p = document.getElementById('ansPl');
  const res = checkTyped(w, a.value, p ? p.value : undefined);
  const typed = clean(a.value) + (p && clean(p.value) ? ', ' + clean(p.value) : '');
  a.blur(); p?.blur();
  document.body.classList.remove('typing');
  finish(res.ok, typed ? `you wrote ${esc(typed)}` : 'no answer', res.note, 0);
}
function finish(ok, picked, note, delay) {
  quiz.answered = true;
  const w = quiz.items[quiz.i];
  record(w, ok);
  if (ok) { quiz.score++; quiz.right.push(w); } else quiz.missed.push(w);
  ok ? good() : wrong();
  const nb = document.getElementById('next');
  nb.disabled = false;
  nb.textContent = quiz.i + 1 >= quiz.items.length ? 'See results' : 'Next';
  setTimeout(() => {
    if (!quiz.answered || quiz.items[quiz.i] !== w || mode !== 'quiz') return;
    const n = quiz.items.length;
    setPane(`
      <div class="bar"><i style="width:${((quiz.i + 1) / n) * 100}%"></i></div>
      <div class="in">
      <p class="verdict ${ok ? 'ok' : 'bad'}">${ok ? '✓ Correct' : '✗ Not quite'}${ok && !note ? '' : ` <small>${picked}</small>`}</p>
      ${note ? `<div class="note">${note}</div>` : ''}
      ${cardHTML(w)}</div>`, 'center');
    wireCard(w);
    if (cfg.auto) sayWord(w);
  }, delay);
}
function next() {
  if (!quiz.answered) return;
  quiz.i++;
  if (quiz.i < quiz.items.length) ask(); else results();
}
// Enter (or space) on a keyboard moves on after an answer
addEventListener('keydown', e => {
  if (mode !== 'quiz' || e.repeat) return;
  if (e.key === 'Enter' && !/^(BUTTON|INPUT)$/.test(e.target.tagName)) {
    if (quiz.answered) { e.preventDefault(); next(); }
    else if (cfg.mode === 'pick' && quiz.sel >= 0) { e.preventDefault(); answerPick(quiz.sel); }
  }
  if (!quiz.answered && cfg.mode === 'pick' && /^[1-4]$/.test(e.key)) selectOpt(+e.key - 1);
});

function results() {
  mode = 'end'; stopSpeaking(); document.body.classList.remove('typing');
  const n = quiz.items.length, pct = Math.round(100 * quiz.score / n);
  const bkey = `best:${cfg.top}:${cfg.types.join('')}:${modeLabel()}:${cfg.len}`;
  const best = Math.max(store.get(bkey, 0), pct); store.set(bkey, best);
  setPane(`
    <div class="lbl">Top ${cfg.top} · ${typesLabel()} · ${modeLabel()}</div>
    <p class="big">${quiz.score} / ${n}</p>
    <div class="hint">${pct}% correct · best ${best}%</div>
    <button class="btn sharebtn" id="share"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3"/></svg>Share result</button>
    ${quiz.missed.length ? `<div class="lbl" style="margin-top:12px">To review (tap to hear it)</div>
    <ul class="missed">${quiz.missed.map(w => `<li data-r="${w.r}"><div><b>${deHTML(w)}</b>${w.t === 'n' && w.pl ? `<small>die ${esc(w.pl)} · ${esc(w.en)}</small>` : `<small>${esc(w.en)}</small>`}</div></li>`).join('')}</ul>`
    : '<div class="hint">Perfect round. Nothing to review.</div>'}`);
  pane.querySelectorAll('.missed li').forEach(li => li.onclick = () => {
    pane.querySelectorAll('.missed li').forEach(y => y.classList.toggle('on', y === li));
    speak(sayText(ALL[li.dataset.r - 1]));
  });
  // the picture is made straight away, so tapping Share opens the share sheet at once
  const shot = shareImage(quiz.score, n, pct);
  document.getElementById('share').onclick = () => shareResult(shot, quiz.score, n);
  footer([{ label: 'Words', on: () => history.back() }, { label: 'Play again', primary: true, on: startQuiz }]);
}

/* ---------------- share the result ---------------- */
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const loadImg = src => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
// A 1080x1350 picture: score, settings and a grid of the round's words, green = known, red = missed.
async function shareImage(score, n, pct) {
  const Wc = 1080, Hc = 1350, c = document.createElement('canvas'); c.width = Wc; c.height = Hc;
  const g = c.getContext('2d');
  const icon = await loadImg('icon-192.png');
  const font = (w, px) => `${w} ${px}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;
  g.fillStyle = '#fff'; g.fillRect(0, 0, Wc, Hc);
  g.strokeStyle = '#f1f1f3'; g.lineWidth = 2;               // wire paper
  for (let x = 0; x <= Wc; x += 54) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, Hc); g.stroke(); }
  for (let y = 0; y <= Hc; y += 54) { g.beginPath(); g.moveTo(0, y); g.lineTo(Wc, y); g.stroke(); }
  g.fillStyle = '#1d1d1f';
  let x = 64;
  if (icon) { g.drawImage(icon, x, 62, 64, 64); x += 82; }
  g.font = font(800, 54); g.fillText('Wortschatz', x, 112);
  g.font = font(700, 40); g.fillText(`Top ${cfg.top} German words`, 64, 188);
  g.font = font(800, 150); g.fillText(`${score} / ${n}`, 60, 360);
  g.fillStyle = '#8a8a8e'; g.font = font(500, 36);
  g.fillText(`${pct}% · ${typesLabel()} · ${modeLabel()}`, 64, 418, Wc - 128);
  // word tiles
  const box = { x: 64, y: 460, w: Wc - 128, h: 720 };
  roundRect(g, box.x, box.y, box.w, box.h, 28); g.fillStyle = '#f7f7f8'; g.fill();
  const words = quiz.items.slice(0, 20), more = quiz.items.length - words.length;
  const cols = words.length <= 6 ? 2 : words.length <= 12 ? 3 : 4;
  const rows = Math.ceil(words.length / cols), gap = 16;
  const tw = (box.w - 40 - gap * (cols - 1)) / cols;
  const th = Math.min(tw * 0.62, (box.h - 40 - (more ? 50 : 0) - gap * (rows - 1)) / rows);
  const missed = new Set(quiz.missed);
  words.forEach((w, i) => {
    const oy = box.y + Math.max(20, (box.h - rows * th - (rows - 1) * gap - (more ? 50 : 0)) / 2);   // grid centred in the box
    const cx = box.x + 20 + (i % cols) * (tw + gap), cy = oy + Math.floor(i / cols) * (th + gap);
    roundRect(g, cx, cy, tw, th, 18);
    g.fillStyle = missed.has(w) ? '#fdecec' : '#e6f6ea'; g.fill();
    g.strokeStyle = missed.has(w) ? '#e0464c' : '#22a447'; g.lineWidth = 3; g.stroke();
    g.textAlign = 'center';
    const big = Math.round(Math.min(42, th * 0.3, tw / 7));
    g.font = font(700, big); g.fillStyle = missed.has(w) ? '#a3262b' : '#136b2d';
    g.fillText(deText(w), cx + tw / 2, cy + th * 0.5, tw - 20);
    g.font = font(500, Math.round(big * 0.7)); g.fillStyle = '#6e6e72';
    g.fillText(w.en, cx + tw / 2, cy + th * 0.5 + big * 1.2, tw - 20);
    g.textAlign = 'left';
  });
  if (more) { g.fillStyle = '#8a8a8e'; g.font = font(600, 32); g.textAlign = 'center'; g.fillText(`+ ${more} more`, Wc / 2, box.y + box.h - 26); g.textAlign = 'left'; }
  g.strokeStyle = '#e5e5e8'; g.lineWidth = 2; roundRect(g, box.x, box.y, box.w, box.h, 28); g.stroke();
  g.font = font(500, 32);
  const dot = (cx, col) => { g.beginPath(); g.arc(cx, 1226, 13, 0, 2 * Math.PI); g.fillStyle = col; g.fill(); };
  dot(78, '#22a447'); g.fillStyle = '#1d1d1f'; g.fillText(`Known ${score}`, 102, 1237);
  const w1 = g.measureText(`Known ${score}`).width;
  dot(150 + w1, '#e0464c'); g.fillStyle = '#1d1d1f'; g.fillText(`To learn ${n - score}`, 174 + w1, 1237);
  g.fillStyle = '#8a8a8e'; g.font = font(600, 32);
  g.fillText(GAME_URL.replace(/^https?:\/\//, '').replace(/\/$/, ''), 64, 1300);
  return new Promise(ok => c.toBlob(b => ok(b), 'image/png'));
}
async function shareResult(shot, score, n) {
  blip();
  const text = `I knew ${score}/${n} of the top ${cfg.top} German words in Wortschatz. Wie viele kennst du? ${GAME_URL}`;
  const blob = await shot.catch(() => null);
  const file = blob && new File([blob], `wortschatz-${score}-of-${n}.png`, { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], title: 'Wortschatz', text });
    if (navigator.share) return await navigator.share({ title: 'Wortschatz', text, url: GAME_URL });
  } catch (e) { if (e && e.name === 'AbortError') return; }
  if (file) { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  try { await navigator.clipboard.writeText(text); toast('Picture saved, text and link copied'); }
  catch { toast(file ? 'Picture saved' : GAME_URL); }
}

function toBrowse() {
  document.body.classList.remove('quizzing', 'menuing', 'typing');
  mode = 'browse'; stopSpeaking();
  renderBrowse();
}

/* ---------------- word list ---------------- */
const dbEl = document.getElementById('db'), dbList = document.getElementById('dblist');
const dbBtn = document.getElementById('dbbtn');
let dbGo = null;
const wideDb = matchMedia('(min-width: 760px)');
function setDbOpen(open) {
  dbEl.hidden = !open;
  document.body.classList.toggle('dbopen', open);
  if (open) markDbRow(cur);
}
function markDbRow(w) {
  if (dbEl.hidden) return;
  dbList.querySelectorAll('.dbrow.on').forEach(r => r.classList.remove('on'));
  const row = w && dbList.querySelector(`.dbrow[data-r="${w.r}"]`);
  if (row) { row.classList.add('on'); if (!row.hidden) row.scrollIntoView({ block: 'nearest' }); }
}
const dotFor = w => { const s = stats[w.id]; return s ? `<i class="dot ${s[2] ? 'ok' : 'bad'}"></i>` : '<i></i>'; };
function openDb() {
  if (mode !== 'browse' || !dbEl.hidden) return;
  closeSearch(true);
  dbList.innerHTML = ALL.map(w => `<div class="dbrow" data-r="${w.r}" data-t="${w.t}"><span class="rk">${w.r}</span>
    <b>${deHTML(w)}</b><span class="en">${esc(w.en)}</span>${dotFor(w)}</div>`).join('');
  renderDbFilter();
  setDbOpen(true);
  history.pushState({ s: 'db' }, '');
}
dbBtn.onclick = () => dbEl.hidden ? openDb() : history.back();
const dbf = Object.assign({ top: 100, types: ['n', 'v', 'a'] }, store.get('dbf', {}));
const dbFilter = document.getElementById('dbfilter');
function renderDbFilter() {
  dbFilter.innerHTML = TOPS.map(t => `<button class="choice${dbf.top === t ? ' on' : ''}" data-top="${t}">Top ${t}</button>`).join('') +
    TYPES.map(t => `<button class="choice${dbf.types.includes(t) ? ' on' : ''}" data-type="${t}">${TLS[t]}</button>`).join('');
  let n = 0;
  dbList.querySelectorAll('.dbrow').forEach(row => {
    const show = +row.dataset.r <= dbf.top && dbf.types.includes(row.dataset.t);
    row.hidden = !show; if (show) n++;
  });
  document.getElementById('dbcount').textContent = n;
}
dbFilter.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.top) dbf.top = +b.dataset.top;
  else {
    const t = b.dataset.type, on = dbf.types.includes(t);
    if (on && dbf.types.length === 1) return;
    dbf.types = on ? dbf.types.filter(x => x !== t) : TYPES.filter(x => x === t || dbf.types.includes(x));
  }
  store.set('dbf', dbf);
  renderDbFilter();
  dbList.scrollTop = 0;
});
document.getElementById('dbclose').onclick = () => history.back();
dbList.addEventListener('click', e => {
  const row = e.target.closest('.dbrow[data-r]'); if (!row) return;
  const w = ALL[row.dataset.r - 1];
  if (wideDb.matches) { goTo(w); markDbRow(w); return; }   // sidebar stays open on desktop
  dbGo = w; history.back();
});
window.addEventListener('popstate', () => {
  if (!dbEl.hidden) {
    setDbOpen(false);
    if (dbGo) { const w = dbGo; dbGo = null; goTo(w); }
    return;
  }
  if (mode !== 'browse') toBrowse();
});

/* ---------------- sound + vibration ---------------- */
let actx = null;
function audioUnlock() {
  try { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch {}
}
document.addEventListener('pointerdown', audioUnlock, { once: true });
function tones(fs, type, dur, vol) {
  try {
    audioUnlock(); const t0 = actx.currentTime;
    fs.forEach((f, i) => {
      const o = actx.createOscillator(), g = actx.createGain(), t = t0 + i * dur;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(actx.destination); o.start(t); o.stop(t + dur + 0.02);
    });
  } catch {}
}
const buzz = ms => navigator.vibrate?.(ms);
const blip = () => tones([880], 'sine', 0.07, 0.08);
const blip0 = () => tones([700], 'sine', 0.05, 0.05);
const good = () => { tones([660, 990], 'sine', 0.11, 0.15); buzz(15); };
const wrong = () => { tones([220, 165], 'triangle', 0.16, 0.18); buzz([40, 40, 40]); };

/* ---------------- start ---------------- */
history.replaceState({ s: 'browse' }, '');
renderBrowse();
window.appStarted = true;   // tells the boot watchdog in index.html that the code loaded
