'use strict';
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All apps in the repo share one localStorage, so every key gets this app's prefix.
const APP = 'polyglot-dictionary';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};

// Connection banner: the quiz runs without signal, but some phones fetch voices online.
const netBar = document.getElementById('net');
const showNet = () => { netBar.hidden = navigator.onLine; };
addEventListener('online', showNet); addEventListener('offline', showNet); showNet();

/* ---------------- data ---------------- */
const LANGS = ['en', 'de', 'it', 'lt', 'tr'];
const LN = { en: 'English', de: 'German', it: 'Italian', lt: 'Lithuanian', tr: 'Turkish' };
const BCP = { en: 'en-GB', de: 'de-DE', it: 'it-IT', lt: 'lt-LT', tr: 'tr-TR' };
// Row: [type, EN, exEN, DE g, DE, DE pl, exDE, IT g, IT, IT pl, exIT, LT g, LT, LT pl, exLT], ranked by German frequency
const ALL = window.PD_WORDS.map((x, i) => ({
  r: i + 1, t: x[0], id: x[0] + ':' + x[4], topic: x[15],
  L: {
    en: { w: x[1], ex: x[2], g: '', pl: '' },
    de: { g: x[3], w: x[4], pl: x[5], ex: x[6] },
    it: { g: x[7], w: x[8], pl: x[9], ex: x[10] },
    lt: { g: x[11], w: x[12], pl: x[13], ex: x[14] },
    tr: { g: '', w: x[16], pl: x[17], ex: x[18] },              // Turkish: no articles, no gender
  },
}));
const TOPICS = window.PD_TOPICS;                       // [key, label], in map order
const TOPIC = Object.fromEntries(TOPICS);
const ART = { m: 'der', f: 'die', n: 'das', pl: 'die' };
const GENDER = { m: 'masculine', f: 'feminine', n: 'neuter', pl: 'plural only' };
const TYPES = ['n', 'v', 'a'];
const TL = { n: 'Noun', v: 'Verb', a: 'Adjective' };
const TLS = { n: 'Nouns', v: 'Verbs', a: 'Adjectives' };
const TOPS = [100, 200, 500, 1000];
const LENS = [10, 20, 'All'];
const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const topOf = r => TOPS.find(t => r <= t);
const IT_ART = /^(il|lo|la|i|gli|le)\s+|^(l')/i;

// The word as shown in a language: German nouns get their article (g lets a quiz show a wrong one),
// Italian is stored with its article already.
function text(w, lang, g) {
  const e = w.L[lang];
  if (lang === 'de' && w.t === 'n') return ART[g || e.g] + ' ' + e.w;
  return e.w;
}
// Same as HTML, with the article coloured by gender (der/il blue, die/la pink, das orange)
function html(w, lang, g) {
  const e = w.L[lang];
  if (lang === 'de' && w.t === 'n') { g = g || e.g; return `<span class="art ${g}">${ART[g]}</span> ${esc(e.w)}`; }
  if (lang === 'it' && w.t === 'n') return itHTML(e.w, e.g);
  return esc(e.w);
}
function itHTML(s, g) {
  const m = s.match(IT_ART);
  if (!m) return esc(s);
  const a = m[1] || m[2];
  const cls = g === 'pl' ? (/^(i|gli)$/i.test(a) ? 'm' : 'f') : g;
  return `<span class="art ${cls}">${esc(a)}</span>${m[2] ? '' : ' '}${esc(s.slice(m[0].length))}`;
}
// Plural line for nouns
function plText(w, lang) {
  const e = w.L[lang];
  if (!e.pl) return '';
  return lang === 'de' ? 'die ' + e.pl : e.pl;
}
function plHTML(w, lang) {
  const e = w.L[lang];
  if (e.g === 'pl') return '<i>plural only</i>';
  if (!e.pl) return '<i>no plural in normal use</i>';
  if (lang === 'de') return `<span class="art pl">die</span> ${esc(e.pl)}`;
  if (lang === 'it') return itHTML(e.pl, 'pl');
  return esc(e.pl);
}
const hasNounInfo = (w, lang) => w.t === 'n' && lang !== 'en';
const plain = s => s.replace(/\s*\([^)]*\)/g, '').trim();
// What the speaker says: the word (and plural for nouns), without the hints in brackets
function sayText(w, lang) {
  const main = plain(text(w, lang));
  const p = hasNounInfo(w, lang) && w.L[lang].g !== 'pl' ? plText(w, lang) : '';
  return p ? `${main}. ${plain(p)}.` : main;
}
const exHTML = (w, lang) => esc(w.L[lang].ex).replace(/\*([^*]+)\*/g, '<mark>$1</mark>');
const exText = (w, lang) => w.L[lang].ex.replace(/\*/g, '');

/* ---------------- conjugation tables (verbs, every language) ---------------- */
const CONJ = window.PD_CONJ || {};
// [name shown on the tab, what it is used for]
const TENSES = {
  en: [['Present', 'present simple'], ['Past', 'past simple'], ['Perfect', 'present perfect'], ['Future', 'future with “will”']],
  de: [['Präsens', 'present'], ['Präteritum', 'simple past, mostly written'], ['Perfekt', 'past, as people speak it'], ['Futur I', 'future']],
  it: [['Presente', 'present'], ['Passato prossimo', 'past, a finished action'], ['Imperfetto', 'past, ongoing or a habit'], ['Futuro', 'future']],
  lt: [['Esamasis', 'present'], ['Būtasis kartinis', 'past, one time'], ['Būtasis dažninis', 'past, used to'], ['Būsimasis', 'future']],
  tr: [['Şimdiki', 'present, happening now'], ['Geniş', 'present, habits and facts'], ['Geçmiş', 'past (-di)'], ['Gelecek', 'future']],
};
const PRON = { en: ['I', 'you', 'he/she/it', 'we', 'you', 'they'], de: ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'],
  it: ['io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'], lt: ['aš', 'tu', 'jis/ji', 'mes', 'jūs', 'jie/jos'],
  tr: ['ben', 'sen', 'o', 'biz', 'siz', 'onlar'] };
const IMPERS = { en: 'it', de: 'es', it: '', lt: '', tr: '' };       // verbs used only in the 3rd person ("es regnet", "piove")
const conjOf = (w, lang) => w.t === 'v' ? (CONJ[w.id] || {})[lang] || null : null;
// which tables are open and which tense is picked, per language, remembered between words
const conjUI = Object.assign({ open: {}, tense: {} }, store.get('conj', {}));
const saveConjUI = () => store.set('conj', conjUI);
function conjRows(c, lang) {
  const f = c.t[conjUI.tense[lang] || 0].split('|');
  return c.x ? [[IMPERS[lang], f[2]]] : f.map((x, i) => [PRON[lang][i], x]);
}
// what the speaker reads: "ich gehe. du gehst. …" (first pronoun of "er/sie/es")
const conjSay = (c, lang) => conjRows(c, lang).map(([p, f]) => (p ? p.split('/')[0] + ' ' : '') + f).join('. ') + '.';
function conjBody(c, lang) {
  const ti = conjUI.tense[lang] || 0, [name, use] = TENSES[lang][ti], rows = conjRows(c, lang);
  // singular on the left, plural on the right: 1st, 2nd, 3rd person top to bottom
  const cells = c.x ? rows : [0, 3, 1, 4, 2, 5].map(i => rows[i]);
  return `<div class="tenses">${TENSES[lang].map(([n], i) => `<button class="${i === ti ? 'on' : ''}" data-tense="${i}">${esc(n)}</button>`).join('')}</div>
    <div class="ctrow"><p class="cuse"><b>${esc(name)}</b> · ${esc(use)}${c.x ? ' · only used as “' + esc((rows[0][0] ? rows[0][0] + ' ' : '') + rows[0][1]) + '”' : ''}</p>${spk(lang, 'conj', ' sm')}</div>
    <div class="cgrid${c.x ? ' one' : ''}">${cells.map(([p, f]) => `<div>${p ? `<span>${esc(p)}</span> ` : ''}<b>${esc(f)}</b></div>`).join('')}</div>`;
}
// The "Conjugation" toggle sits in the word's row (left of the speaker) so five languages still fit on a phone
// screen; the table opens under the example sentence.
function conjTog(w, lang) {
  if (!conjOf(w, lang)) return '';
  const on = !!conjUI.open[lang];
  return `<button class="ctog${on ? ' on' : ''}" data-lang="${lang}" aria-expanded="${on}">Conjugation</button>`;
}
function conjHTML(w, lang) {
  const c = conjOf(w, lang);
  if (!c) return '';
  // name the infinitive only when it isn't simply the word above (sich freuen, farcela, keltis…)
  const same = c.i === plain(w.L[lang].w.split(/,\s*/)[0]).replace(/^to /, '');
  return `<div class="conj" data-lang="${lang}"${conjUI.open[lang] ? '' : ' hidden'}>${same ? '' : `<p class="cinf">Table for <b>${esc(c.i)}</b></p>`}
    <div class="cbody">${conjBody(c, lang)}</div></div>`;
}

// Learning record per word and asked language: [right, wrong, last answer right 1/0]
const stats = store.get('stats', {});
const skey = (w, lang) => lang + ':' + w.id;
function record(w, lang, ok) {
  const k = skey(w, lang), s = stats[k] || [0, 0, 0];
  s[ok ? 0 : 1]++; s[2] = ok ? 1 : 0;
  stats[k] = s; store.set('stats', stats);
}

/* ---------------- speech (the phone's own voices) ---------------- */
const synth = window.speechSynthesis;
let voices = [], speechRun = 0;
const loadVoices = () => { voices = synth?.getVoices() || []; };
if (synth) {
  loadVoices();
  synth.addEventListener?.('voiceschanged', () => { loadVoices(); if (mode === 'menu') keepScroll(renderMenu); });
}
const langVoices = lang => voices.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith(lang));
function pickVoice(lang) {
  const m = langVoices(lang), saved = store.get('voice:' + lang, ''), want = BCP[lang].toLowerCase();
  return m.find(v => v.name === saved) || m.find(v => v.lang.toLowerCase().replace('_', '-') === want && v.localService) ||
    m.find(v => v.lang.toLowerCase().replace('_', '-') === want) || m.find(v => v.localService) || m[0] || null;
}
// false only when the phone has listed its voices and none speaks this language
const canSpeak = lang => !!synth && (!voices.length || !!pickVoice(lang));
function stopSpeaking() { speechRun++; synth?.cancel(); document.querySelectorAll('.speak.on').forEach(b => b.classList.remove('on')); }
function speak(text, lang, rate = store.get('rate', 0.9)) {
  if (!synth) return Promise.resolve();
  stopSpeaking(); if (!voices.length) loadVoices();
  const run = speechRun, voice = pickVoice(lang);
  const parts = text.split(/(?<=\.)\s+/).filter(Boolean);
  return parts.reduce((p, part) => p.then(() => run !== speechRun ? null : new Promise(done => {
    const u = new SpeechSynthesisUtterance(part);
    u.lang = voice?.lang || BCP[lang]; if (voice) u.voice = voice; u.rate = rate;
    const t = setTimeout(done, 2000 + part.length * 120 / rate);   // onend doesn't always fire on Android
    u.onend = u.onerror = () => { clearTimeout(t); done(); };
    synth.speak(u);
  })), Promise.resolve());
}
async function say(text, lang, btn) {
  if (!synth) { toast('This browser has no text-to-speech'); return; }
  if (!canSpeak(lang)) { toast(`No ${LN[lang]} voice on this phone`); return; }
  btn?.classList.add('on');
  await speak(text, lang);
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
function setPane(html, align = 'top') { pane.dataset.align = align; pane.innerHTML = html; pane.scrollTop = 0; }
const SPEAKER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 010 6M18.2 6.5a7.5 7.5 0 010 11"/></svg>';
const spk = (lang, kind, cls = '') =>
  `<button class="speak${cls}${canSpeak(lang) ? '' : ' off'}" data-lang="${lang}" data-say="${kind}" aria-label="Pronounce (${LN[lang]})">${SPEAKER}</button>`;
// One block per language: word, plural, example sentence. `order` puts the language being learnt first,
// shown larger after an answer; with `equal` (start page) all languages look the same.
function cardHTML(w, order, meta = '', equal = false) {
  const blocks = order.map((lang, i) => {
    const e = w.L[lang], sub = i || equal, pl = hasNounInfo(w, lang);
    return `<div class="lb ${sub ? 'sub' : 'main'}">
      <p class="lname">${LN[lang]}</p>
      <div class="wrow"><div class="name">${html(w, lang)}${pl && sub ? `<span class="plin"><span>pl.</span> ${plHTML(w, lang)}</span>` : ''}</div>${conjTog(w, lang)}${spk(lang, 'word')}</div>
      ${pl && !sub ? `<div class="cap"><span>Plural</span>${plHTML(w, lang)}</div>` : ''}
      ${e.ex ? `<div class="ex"><div class="exrow"><p class="exde">${exHTML(w, lang)}</p>${spk(lang, 'ex', ' sm')}</div></div>` : ''}
      ${conjHTML(w, lang)}
    </div>`;
  }).join('');
  return blocks + `<div class="meta">${meta ? meta + ' · ' : ''}#${w.r} · ${TL[w.t].toLowerCase()}${w.t === 'n' ? ' · German ' + GENDER[w.L.de.g] : ''} · top ${topOf(w.r)}</div>`;
}
function bindSpeak(b, w) {
  b.onclick = () => {
    blip0();
    const lang = b.dataset.lang, k = b.dataset.say;
    say(k === 'ex' ? exText(w, lang) : k === 'conj' ? conjSay(conjOf(w, lang), lang) : sayText(w, lang), lang, b);
  };
}
function wireCard(w, root = pane) {
  root.querySelectorAll('.speak[data-lang]').forEach(b => bindSpeak(b, w));
  root.querySelectorAll('.conj').forEach(d => {
    const lang = d.dataset.lang, body = d.querySelector('.cbody'), tog = d.closest('.lb').querySelector('.ctog');
    tog.onclick = () => {
      const open = d.hidden; d.hidden = !open;
      tog.classList.toggle('on', open); tog.setAttribute('aria-expanded', open);
      conjUI.open[lang] = open; saveConjUI(); blip0();
      if (open) setTimeout(() => d.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30);
    };
    body.addEventListener('click', e => {
      const t = e.target.closest('[data-tense]'); if (!t) return;
      conjUI.tense[lang] = +t.dataset.tense; saveConjUI(); blip0(); stopSpeaking();
      body.innerHTML = conjBody(conjOf(w, lang), lang);
      bindSpeak(body.querySelector('.speak'), w);
    });
  });
}
// languages in the order the card shows them: `first`, then what the quiz shows, what it asks, the rest
const cardOrder = (first = []) => [...new Set([...first, ...cfg.show, ...cfg.ask, ...LANGS])];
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
// Folding for search and lenient answers: no accents, ä→ae, ß→ss
const fold = t => t.toLowerCase().normalize('NFC').replace(/ı/g, 'i').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
  .normalize('NFD').replace(/[̀-ͯ]/g, '');
// Turkish typed without its letters (kucuk for küçük, gitmek for gİtmek) still counts, with a note
const foldTR = t => t.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const foldAll = t => fold(t);
const norm = t => fold(t).replace(/[^a-z0-9]+/g, ' ').trim();
const INDEX = ALL.map(w => ({ w, keys: LANGS.flatMap(l => [norm(w.L[l].w), norm(text(w, l)), norm(w.L[l].pl)]).map(k => k.replace(/^to /, '')) }));
// every conjugated form → its verb; parts shared by several verbs (habe, will, sono, …) are left out
const FORMS = (() => {
  const m = new Map(), add = (k, w, f) => { if (k.length < 2) return; if (!m.has(k)) m.set(k, new Map()); m.get(k).set(w, f); };
  for (const w of ALL) for (const l of LANGS) {
    const c = conjOf(w, l); if (!c) continue;
    for (const t of c.t) for (const f of t.split('|')) { const k = norm(f); add(k, w, f); k.split(' ').forEach(p => add(p, w, f)); }
  }
  for (const [k, v] of m) if (v.size > 2) m.delete(k);
  return m;
})();
function scoreText(t, q) {
  if (!t) return Infinity;
  if (t === q) return 0;
  if (t.startsWith(q)) return 1;
  if ((' ' + t).includes(' ' + q)) return 2;
  if (q.length >= 3 && t.includes(q)) return 3;
  return Infinity;
}
function search(raw) {
  const q = norm(raw); if (!q) return [];
  const out = [];
  for (const e of INDEX) {
    const best = Math.min(...e.keys.map(k => scoreText(k, q)));
    if (best < Infinity) out.push({ w: e.w, best });
  }
  const seen = new Set(out.map(o => o.w));
  for (const [w, f] of FORMS.get(q) || []) if (!seen.has(w)) { out.push({ w, best: 1.5, form: f }); seen.add(w); }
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
      <div><b>${html(h.w, 'de')} · ${html(h.w, 'it')} · ${html(h.w, 'lt')} · ${html(h.w, 'tr')}</b><small>${h.form ? `“${esc(h.form)}” is a form of · ` : ''}${esc(h.w.L.en.w)}</small></div></li>`).join('')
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
function goTo(w, sayIt = true) {
  closeSearch(true);
  openWord(w, sayIt);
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

/* ---------------- browse: the word map ---------------- */
// Word of the day: the same word for everyone on a given day, from the 500 most common
const DAY = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const WOTD = ALL[(DAY * 7919) % 500];
let cur = WOTD;
// The start page is an atlas of all 1000 words: chips grouped into topic regions, in the chosen language,
// coloured by how the last answer in that language went.
const view = Object.assign({ lang: '' }, store.get('view', {}));
if (!LANGS.includes(view.lang)) view.lang = 'de';
const status = (w, lang) => { const s = stats[skey(w, lang)]; return !s ? 'new' : s[2] ? 'ok' : 'bad'; };
const countOf = (ws, lang) => {
  const c = { ok: 0, bad: 0, new: 0 };
  ws.forEach(w => c[status(w, lang)]++);
  return c;
};
const short = (w, lang) => plain(text(w, lang).split(/,\s*/)[0]);
function mapHTML() {
  const L = view.lang, all = countOf(ALL, L);
  const tools = `<div class="maptools">
      <span class="lbl">Words in</span>
      <div class="seg langs">${LANGS.map(l => `<button class="${l === L ? 'on' : ''}" data-mlang="${l}" aria-label="${LN[l]}">${l.toUpperCase()}</button>`).join('')}</div>
    </div>
    <div class="legend"><span><i class="s-ok"></i>Known ${all.ok}</span><span><i class="s-bad"></i>To review ${all.bad}</span><span><i class="s-new"></i>New ${all.new}</span></div>
    <button class="wotdrow" data-r="${WOTD.r}"><span class="lbl">Word of the day</span>
      <b>${html(WOTD, L)}</b><small>${LANGS.filter(l => l !== L).map(l => esc(short(WOTD, l))).join(' · ')}</small></button>`;
  const body = TOPICS.map(([k, name]) => {
      const ws = ALL.filter(w => w.topic === k), c = countOf(ws, L);
      return `<section class="region"><div class="rhead"><div><b>${esc(name)}</b><small>${c.ok} / ${ws.length} known</small></div>
          <button class="choice rquiz" data-topic="${k}">Quiz</button></div>
        <div class="bar"><i style="width:${100 * c.ok / ws.length}%"></i></div>
        <div class="chips">${ws.map(w => `<button class="wchip s-${status(w, L)}${w === WOTD ? ' wotd' : ''}" data-r="${w.r}">${esc(short(w, L))}</button>`).join('')}</div></section>`;
    }).join('');
  return tools + `<div class="mapbody">${body}</div>`;
}
function renderBrowse(keep) {
  syncStage();
  const top = pane.scrollTop;
  setPane(mapHTML(), 'top');
  if (keep) pane.scrollTop = top;
  footer([{ label: 'Start quiz', primary: true, on: openMenu }]);
}
pane.addEventListener('click', e => {
  if (mode !== 'browse') return;
  const ml = e.target.closest('[data-mlang]');
  const q = e.target.closest('[data-topic]'), t = e.target.closest('[data-r]');
  if (ml) { view.lang = ml.dataset.mlang; store.set('view', view); blip0(); renderBrowse(true); }
  else if (q) { cfg.topics = [q.dataset.topic]; cfg.top = 1000; fixCfg(); store.set('cfg', cfg); blip(); openMenu(); }
  else if (t) openWord(ALL[t.dataset.r - 1]);
});
document.getElementById('rnd').onclick = () => {
  const pool = ALL.filter(w => w !== cur);
  goTo(pool[Math.floor(Math.random() * pool.length)]);
};

/* ---------------- one word, in a sheet over the map ---------------- */
const sheet = document.getElementById('sheet'), sheetBody = document.getElementById('sheetbody');
function openWord(w, sayIt = true) {
  cur = w;
  const order = [...new Set([view.lang, ...LANGS])];
  sheetBody.innerHTML = cardHTML(w, order, `${w === WOTD ? 'Word of the day · ' : ''}${esc(TOPIC[w.topic])}`, true);
  document.getElementById('sheetmeta').textContent = '#' + w.r;
  wireCard(w, sheetBody);
  sheetBody.scrollTop = 0;
  if (sheet.hidden) { sheet.hidden = false; history.pushState({ s: 'word' }, ''); }
  blip();
  const L = view.lang;
  if (sayIt && cfg.auto && canSpeak(L)) say(sayText(w, L), L, sheetBody.querySelector('.lb .speak:not(.sm)'));
}
function closeWord() { if (!sheet.hidden) history.back(); }
document.getElementById('sheetclose').onclick = closeWord;
document.getElementById('sheetbg').onclick = closeWord;

/* ---------------- quiz settings ---------------- */
// Like Wire Atlas: "Show me" up to three languages, "Ask me" any of the ones not shown;
// each question asks one of the "Ask me" languages.
const askable = show => LANGS.filter(l => !show.includes(l));
const cfg = Object.assign({ top: 100, types: ['n', 'v', 'a'], show: ['en'], ask: ['de'], mode: 'pick', plural: false,
  order: 'random', len: 10, auto: true, topics: [] }, store.get('cfg', {}));
function fixCfg() {
  cfg.types = TYPES.filter(t => cfg.types.includes(t));
  if (!cfg.types.length) cfg.types = ['n'];
  if (!TOPS.includes(cfg.top)) cfg.top = 100;
  cfg.topics = TOPICS.map(t => t[0]).filter(k => (cfg.topics || []).includes(k));
  if (cfg.topics.length === TOPICS.length) cfg.topics = [];          // all topics = no filter
  cfg.show = LANGS.filter(l => cfg.show.includes(l));
  if (!cfg.show.length || !askable(cfg.show).length) cfg.show = ['en'];
  const can = askable(cfg.show);
  cfg.ask = can.filter(l => cfg.ask.includes(l));
  if (!cfg.ask.length) cfg.ask = [can.includes('de') ? 'de' : can[0]];
}
fixCfg();
const poolFor = () => ALL.filter(w => w.r <= cfg.top && cfg.types.includes(w.t) && (!cfg.topics.length || cfg.topics.includes(w.topic)));
const topicsLabel = () => cfg.topics.length ? cfg.topics.map(k => TOPIC[k]).join(', ') : '';
const typesLabel = () => cfg.types.length === 3 ? 'All words' : cfg.types.map(t => TLS[t]).join(' + ');
const langLabel = () => `${cfg.show.map(l => LN[l]).join(' + ')} → ${cfg.ask.map(l => LN[l]).join(' / ')}`;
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
  const can = askable(cfg.show), rate = store.get('rate', 0.9);
  const asksNouns = cfg.types.includes('n') && cfg.ask.some(l => l !== 'en');
  const voiceRows = LANGS.map(l => {
    if (!synth) return '';
    const vs = langVoices(l);
    if (!vs.length) return voices.length ? `<div class="hint">${LN[l]}: no voice installed on this phone.</div>` : '';
    if (vs.length < 2) return '';
    const v = pickVoice(l);
    return `<div class="sec"><h3>${LN[l]} voice</h3><select class="choice" data-voice="${l}">${vs.map(x =>
      `<option value="${esc(x.name)}"${v && x.name === v.name ? ' selected' : ''}>${esc(x.name)} (${esc(x.lang)})</option>`).join('')}</select></div>`;
  }).join('');
  pane.dataset.align = 'top';
  pane.innerHTML = `
    <div class="sec"><h3>Show me <small>(up to 3)</small></h3><div class="choices">${LANGS.map(l => {
      const on = cfg.show.includes(l);
      return chip('show', l, on, !on && (cfg.show.length >= 3 || !askable([...cfg.show, l]).length), LN[l]);   // at most 3, something left to ask
    }).join('')}</div></div>
    <div class="sec"><h3>Ask me</h3><div class="choices">${LANGS.map(l =>
      chip('ask', l, can.includes(l) && cfg.ask.includes(l), !can.includes(l), LN[l])).join('')}</div></div>
    <div class="sec"><h3>Words</h3><div class="choices">${TOPS.map(t => chip('top', t, cfg.top === t, false, 'Top ' + t)).join('')}</div></div>
    <div class="sec"><h3>Topics</h3><div class="choices">${chip('topic', 'all', !cfg.topics.length, false, 'All topics')}${TOPICS.map(([k, name]) =>
      chip('topic', k, cfg.topics.includes(k), false, esc(name))).join('')}</div></div>
    <div class="sec"><h3>Word types</h3><div class="choices">${TYPES.map(t => chip('type', t, cfg.types.includes(t), false, TLS[t])).join('')}</div></div>
    <div class="sec"><h3>Answer</h3><div class="choices">${chip('mode', 'pick', cfg.mode === 'pick', false, 'Pick from 4')}${chip('mode', 'type', cfg.mode === 'type', false, 'Type it')}</div></div>
    ${cfg.mode === 'type' && asksNouns ? `<div class="sec"><h3>Nouns</h3><div class="choices">${chip('plural', 0, !cfg.plural, false, 'Article + word')}${chip('plural', 1, cfg.plural, false, 'Article + word + plural')}</div></div>` : ''}
    <div class="sec"><h3>Which words first</h3><div class="choices">${chip('order', 'random', cfg.order === 'random', false, 'Random')}${chip('order', 'weak', cfg.order === 'weak', false, 'My weak words')}</div></div>
    <div class="sec"><h3>Questions</h3><div class="choices">${LENS.map(l => chip('len', l, cfg.len === l, false, l === 'All' ? 'All ' + n : l)).join('')}</div></div>
    <div class="sec"><h3>Pronunciation</h3><div class="choices">
      ${chip('auto', 1, cfg.auto, false, 'Say it after each answer')}${chip('auto', 0, !cfg.auto, false, 'Only when I tap the speaker')}</div></div>
    <div class="sec"><h3>Voice speed</h3><div class="choices">${[[0.6, 'Slow'], [0.9, 'Normal'], [1.15, 'Fast']].map(([r, l]) => chip('rate', r, Math.abs(rate - r) < 0.01, false, l)).join('')}</div></div>
    ${!synth ? '<div class="hint">This browser has no text-to-speech, so words can\'t be read aloud.</div>' : voiceRows}
    ${synth ? `<div class="hint">Missing a voice? Android: Settings → search “Text-to-speech” → Google engine → install the language.
      iPhone: Settings → Accessibility → Spoken Content → Voices.</div>` : ''}`;
  pane.querySelectorAll('[data-show]').forEach(b => b.onclick = () => {
    const l = b.dataset.show, on = cfg.show.includes(l);
    if (on && cfg.show.length === 1) return;          // keep at least one language to look at
    const before = askable(cfg.show);
    cfg.show = on ? cfg.show.filter(x => x !== l) : [...cfg.show, l];
    // a language taken off "Show me" joins the questions (as in Wire Atlas)
    askable(cfg.show).forEach(x => { if (!before.includes(x) && !cfg.ask.includes(x)) cfg.ask.push(x); });
    saveCfg();
  });
  pane.querySelectorAll('[data-ask]').forEach(b => b.onclick = () => {
    const l = b.dataset.ask, on = cfg.ask.includes(l);
    if (on && cfg.ask.filter(x => askable(cfg.show).includes(x)).length === 1) return;   // keep at least one
    cfg.ask = on ? cfg.ask.filter(x => x !== l) : [...cfg.ask, l];
    saveCfg();
  });
  pane.querySelectorAll('[data-top]').forEach(b => b.onclick = () => { cfg.top = +b.dataset.top; saveCfg(); });
  pane.querySelectorAll('[data-topic]').forEach(b => b.onclick = () => {
    const k = b.dataset.topic;
    cfg.topics = k === 'all' ? [] : cfg.topics.includes(k) ? cfg.topics.filter(x => x !== k) : [...cfg.topics, k];
    saveCfg();
  });
  pane.querySelectorAll('[data-type]').forEach(b => b.onclick = () => {
    const t = b.dataset.type, on = cfg.types.includes(t);
    if (on && cfg.types.length === 1) return;
    cfg.types = on ? cfg.types.filter(x => x !== t) : [...cfg.types, t];
    saveCfg();
  });
  pane.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => { cfg.mode = b.dataset.mode; saveCfg(); });
  pane.querySelectorAll('[data-plural]').forEach(b => b.onclick = () => { cfg.plural = b.dataset.plural === '1'; saveCfg(); });
  pane.querySelectorAll('[data-order]').forEach(b => b.onclick = () => { cfg.order = b.dataset.order; saveCfg(); });
  pane.querySelectorAll('[data-len]').forEach(b => b.onclick = () => { cfg.len = b.dataset.len === 'All' ? 'All' : +b.dataset.len; saveCfg(); });
  pane.querySelectorAll('[data-auto]').forEach(b => b.onclick = () => { cfg.auto = b.dataset.auto === '1'; saveCfg(); });
  pane.querySelectorAll('[data-rate]').forEach(b => b.onclick = () => {
    store.set('rate', +b.dataset.rate); keepScroll(renderMenu);
    const l = cfg.ask.find(canSpeak); if (l) speak(sayText(cur, l), l);
  });
  pane.querySelectorAll('[data-voice]').forEach(s => s.onchange = () => {
    const l = s.dataset.voice; store.set('voice:' + l, s.value); speak(sayText(cur, l), l);
  });
  footer([{ label: 'Back', on: () => history.back() }, { label: 'Start', primary: true, on: startQuiz }]);
}
function keepScroll(fn) { const top = pane.scrollTop; fn(); pane.scrollTop = top; }
function saveCfg() { fixCfg(); store.set('cfg', cfg); blip0(); keepScroll(renderMenu); }

/* ---------------- quiz ---------------- */
const quiz = { items: [], i: 0, score: 0, missed: [], answered: false, opts: [], sel: -1, lang: 'de', langs: [] };
// Weak words first: last answer wrong, then never asked, then the ones you know least well
function weakness(w) {
  return Math.min(...cfg.ask.map(l => {
    const s = stats[skey(w, l)];
    if (!s) return 1;
    return s[2] ? 2 + s[0] - s[1] : -s[1];
  }));
}
function startQuiz() {
  if (!poolFor().length) { toast('No words match these settings'); return; }
  history.replaceState({ s: 'quiz' }, '');
  let pool = shuffle(poolFor().slice());
  if (cfg.order === 'weak') pool = pool.map(w => [w, weakness(w) + Math.random() * 0.5]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
  quiz.items = cfg.len === 'All' ? pool : pool.slice(0, cfg.len);
  if (cfg.order === 'weak') shuffle(quiz.items);
  // spread the asked languages evenly over the round
  quiz.langs = quiz.items.map((_, i) => cfg.ask[i % cfg.ask.length]);
  shuffle(quiz.langs);
  quiz.i = 0; quiz.score = 0; quiz.missed = [];
  mode = 'quiz'; document.body.classList.add('quizzing'); document.body.classList.remove('menuing');
  ask();
}
// Words that are an equally right answer: same text in every shown language (e.g. Italian "fare" for machen and tun)
const showKey = w => cfg.show.map(l => plain(text(w, l)).toLowerCase()).join('|');
const twins = w => { const k = showKey(w); return ALL.filter(x => x !== w && x.t === w.t && showKey(x) === k); };
// Three wrong answers of the same type from the chosen level. They must look different from the right one
// in the asked language, and must not be an equally right answer.
// For German nouns, half the time one of them is the right word with a wrong article ("die Hund").
function others(w, lang) {
  const out = [], key = showKey(w), seen = new Set([text(w, lang).toLowerCase()]);
  if (lang === 'de' && w.t === 'n' && w.L.de.g !== 'pl' && Math.random() < 0.5) {
    const g = shuffle(['m', 'f', 'n'].filter(x => x !== w.L.de.g))[0];
    out.push({ w, g }); seen.add(text(w, 'de', g).toLowerCase());
  }
  const level = ALL.filter(x => x.t === w.t && x !== w && x.r <= Math.max(cfg.top, 200));
  for (const x of shuffle(level)) {
    if (out.length >= 3) break;
    const tx = text(x, lang).toLowerCase();
    if (seen.has(tx) || showKey(x) === key) continue;
    seen.add(tx); out.push({ w: x, g: '' });
  }
  return out;
}
const isRight = (o, w) => o.w === w && (!o.g || o.g === w.L.de.g);
function optHTML(o, i) {
  const w = o.w, lang = quiz.lang;
  let sub = '';
  if (hasNounInfo(w, lang)) sub = w.L[lang].g === 'pl' ? 'plural only' : w.L[lang].pl ? esc(plText(w, lang)) : 'no plural';
  return `<button class="opt" data-i="${i}">${html(w, lang, o.g)}${sub ? `<small>${sub}</small>` : ''}</button>`;
}
const KEYS = { de: ['ä', 'ö', 'ü', 'ß'], it: ['à', 'è', 'é', 'ì', 'ò', 'ù'], lt: ['ą', 'č', 'ę', 'ė', 'į', 'š', 'ų', 'ū', 'ž'],
  tr: ['ç', 'ğ', 'ı', 'ö', 'ş', 'ü'], en: [] };
const HOLDER = {
  de: { n: 'der / die / das …', v: 'infinitive, e.g. gehen', a: 'e.g. groß' },
  it: { n: 'il / la / l\' …', v: 'infinito, es. andare', a: 'es. grande' },
  lt: { n: 'e.g. šuo', v: 'bendratis, pvz. eiti', a: 'pvz. didelis' },
  tr: { n: 'ör. ev', v: 'mastar, ör. gitmek', a: 'ör. büyük' },
  en: { n: 'e.g. house', v: 'e.g. to go', a: 'e.g. big' },
};
function ask() {
  const w = quiz.items[quiz.i], lang = quiz.lang = quiz.langs[quiz.i];
  quiz.answered = false; quiz.sel = -1; stopSpeaking();
  const n = quiz.items.length, typing = cfg.mode === 'type';
  const withArt = w.t === 'n' && (lang === 'de' || lang === 'it');
  const askPl = typing && cfg.plural && hasNounInfo(w, lang) && w.L[lang].g !== 'pl' && !!w.L[lang].pl;
  document.body.classList.toggle('typing', typing);
  const q = typing ? `Write it in ${LN[lang]}${withArt ? ' with the article' : ''}${askPl ? ', and its plural' : ''}`
    : `Which is the ${LN[lang]} word?`;
  quiz.opts = typing ? [] : shuffle([{ w, g: '' }, ...others(w, lang)]);
  const multi = cfg.show.length > 1;
  setPane(`
    <div class="bar"><i style="width:${(quiz.i / n) * 100}%"></i></div>
    <div class="in">
    <div class="lbl">${TL[w.t]}</div>
    <div class="prompt${multi ? ' multi' : ''}">${cfg.show.map(l => `<div class="prow">${multi ? `<div class="lbl">${LN[l]}</div>` : ''}<div class="qbig">${html(w, l)}</div></div>`).join('')}</div>
    <p class="q">${q}</p>
    ${typing ? `
      <input class="ans" id="ans" type="text" lang="${lang}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
        enterkeyhint="${askPl ? 'next' : 'done'}" placeholder="${esc(HOLDER[lang][w.t])}" aria-label="Your answer">
      ${askPl ? `<input class="ans" id="ansPl" type="text" lang="${lang}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"
        enterkeyhint="done" placeholder="Plural${lang === 'de' ? ': die …' : ''}" aria-label="Plural">` : ''}
      <div class="keys">${lang === 'de' && w.t === 'n' ? ['m', 'f', 'n'].map(g => `<button class="key art ${g}" data-art="${ART[g]}">${ART[g]}</button>`).join('') : ''}
        ${KEYS[lang].map(c => `<button class="key" data-ch="${c}">${c}</button>`).join('')}</div>`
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
  // pointerdown + preventDefault keeps the phone keyboard open while tapping a letter or an article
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
// lower case (Turkish rules for Turkish: I → ı, İ → i), single spaces, curly apostrophes straight, "l' acqua" → "l'acqua"
const clean = (s, lang) => (lang === 'tr' ? s.normalize('NFC').toLocaleLowerCase('tr') : s.normalize('NFC').toLowerCase()).replace(/[’`´]/g, "'").replace(/'\s+/g, "'").trim().replace(/\s+/g, ' ');
// Every accepted spelling of a text: "la tecnica, la tecnologia" → both; hints in brackets dropped; English "to " optional
function alts(s, lang) {
  const out = [];
  for (let a of s.split(/,\s*/)) {
    a = clean(plain(a), lang); if (!a) continue;
    out.push(a);
    if (lang === 'en' && a.startsWith('to ')) out.push(a.slice(3));
  }
  return out;
}
// Splits a leading article: de der/die/das, it il/lo/la/i/gli/le/l'
function splitArt(s, lang) {
  const m = lang === 'de' ? s.match(/^(der|die|das)\s+(.*)$/) : lang === 'it' ? s.match(/^(il|lo|la|i|gli|le)\s+(.*)$|^(l')(.*)$/) : null;
  if (!m) return ['', s];
  return m[1] ? [m[1], m[2]] : [m[3], m[4]];
}
// Checks a typed answer. Returns { ok, note }. Missing accents or ae/ss for ä/ß still count, with a note.
function checkTyped(w, lang, raw, rawPl) {
  const typed = clean(raw, lang), notes = [], fold = lang === 'tr' ? foldTR : foldAll;
  if (!typed) return { ok: false, note: '' };
  const targets = [w, ...twins(w)].flatMap(x => alts(text(x, lang), lang));
  let ok = false;
  const exact = targets.find(t => t === typed), loose = targets.find(t => fold(t) === fold(typed));
  if (exact) ok = true;
  else if (loose) { ok = true; notes.push(`Mind the letters: <b>${esc(loose)}</b>.`); }
  else {
    const [ta, tw] = splitArt(typed, lang);
    for (const t of targets) {
      const [a, word] = splitArt(t, lang);
      if (!a || fold(word) !== fold(tw)) continue;
      notes.push(ta ? `Right word, wrong article: it's <b>${esc(t)}</b>.` : `Right word, but don't forget the article: <b>${esc(t)}</b>.`);
      break;
    }
    if (!notes.length && targets.some(t => t.length >= 4 && dist(fold(t), fold(typed)) <= 1)) notes.push('Almost! Check the spelling.');
    if (!notes.length) {
      const other = ALL.find(x => x.t === w.t && alts(text(x, lang), lang).includes(typed));
      if (other) notes.push(`${esc(text(other, lang))} means “${esc(other.L.en.w)}”.`);
    }
  }
  if (ok && rawPl !== undefined) {
    let pt = clean(rawPl, lang);
    const want = clean(plText(w, lang), lang);
    const strip = s => lang === 'de' ? s.replace(/^die\s+/, '') : lang === 'it' ? splitArt(s, 'it')[1] : s;
    if (fold(strip(pt)) === fold(strip(want))) { if (strip(pt) !== strip(want)) notes.push(`Plural spelled <b>${esc(plText(w, lang))}</b>.`); }
    else { ok = false; notes.push(pt ? `Right word, but the plural is <b>${esc(plText(w, lang))}</b>.` : `Right word. Its plural is <b>${esc(plText(w, lang))}</b>.`); }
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
  const w = quiz.items[quiz.i], o = quiz.opts[i], ok = isRight(o, w), lang = quiz.lang;
  let note = '';
  if (!ok && o.w === w) note = `Right word, wrong article: it's <b>${esc(text(w, 'de'))}</b>.`;
  else if (!ok) note = `${esc(text(o.w, lang, o.g))} means “${esc(o.w.L.en.w)}”.`;
  finish(ok, `you picked ${esc(text(o.w, lang, o.g))}`, note);
}
function answerType() {
  if (quiz.answered) return;
  const w = quiz.items[quiz.i];
  const a = document.getElementById('ans'), p = document.getElementById('ansPl');
  const res = checkTyped(w, quiz.lang, a.value, p ? p.value : undefined);
  const typed = a.value.trim() + (p && p.value.trim() ? ', ' + p.value.trim() : '');
  a.blur(); p?.blur();
  document.body.classList.remove('typing');
  finish(res.ok, typed ? `you wrote ${esc(typed)}` : 'no answer', res.note);
}
function finish(ok, picked, note) {
  quiz.answered = true;
  const w = quiz.items[quiz.i], lang = quiz.lang;
  record(w, lang, ok);
  if (ok) quiz.score++; else quiz.missed.push(w);
  ok ? good() : wrong();
  const nb = document.getElementById('next');
  nb.disabled = false;
  nb.textContent = quiz.i + 1 >= quiz.items.length ? 'See results' : 'Next';
  const n = quiz.items.length;
  setPane(`
    <div class="bar"><i style="width:${((quiz.i + 1) / n) * 100}%"></i></div>
    <div class="in">
    <p class="verdict ${ok ? 'ok' : 'bad'}">${ok ? '✓ Correct' : '✗ Not quite'}${ok && !note ? '' : ` <small>${picked}</small>`}</p>
    ${note ? `<div class="note">${note}</div>` : ''}
    ${''/* only the languages picked in "Show me" and "Ask me": the asked one first, then the shown ones */}
    ${cardHTML(w, cardOrder([lang]).filter(l => cfg.show.includes(l) || cfg.ask.includes(l)))}</div>`, 'center');
  wireCard(w);
  if (cfg.auto && canSpeak(lang)) say(sayText(w, lang), lang, pane.querySelector('.lb.main .speak:not(.sm)'));
}
function next() {
  if (!quiz.answered) return;
  quiz.i++;
  if (quiz.i < quiz.items.length) ask(); else results();
}
// Keyboard: 1-4 select, Enter confirms, Enter again moves on
addEventListener('keydown', e => {
  if (mode !== 'quiz' || e.repeat) return;
  if (e.key === 'Enter' && !/^(BUTTON|INPUT|SUMMARY)$/.test(e.target.tagName)) {
    if (quiz.answered) { e.preventDefault(); next(); }
    else if (cfg.mode === 'pick' && quiz.sel >= 0) { e.preventDefault(); answerPick(quiz.sel); }
  }
  if (!quiz.answered && cfg.mode === 'pick' && /^[1-4]$/.test(e.key)) selectOpt(+e.key - 1);
});

function results() {
  mode = 'end'; stopSpeaking(); document.body.classList.remove('typing');
  const n = quiz.items.length, pct = Math.round(100 * quiz.score / n);
  const bkey = `best:${cfg.show.join('+')}>${cfg.ask.join('+')}:${cfg.top}:${cfg.types.join('')}:${modeLabel()}:${cfg.len}`;
  const best = Math.max(store.get(bkey, 0), pct); store.set(bkey, best);
  const missedLangs = quiz.items.map((w, i) => quiz.langs[i]);
  setPane(`
    <div class="lbl">${langLabel()} · ${topicsLabel() ? topicsLabel() + ' · ' : ''}Top ${cfg.top} · ${typesLabel()} · ${modeLabel()}</div>
    <p class="big">${quiz.score} / ${n}</p>
    <div class="hint">${pct}% correct · best ${best}%</div>
    <button class="btn sharebtn" id="share"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3"/></svg>Share result</button>
    ${quiz.missed.length ? `<div class="lbl" style="margin-top:12px">To review (tap to hear it)</div>
    <ul class="missed">${quiz.missed.map(w => {
      const l = missedLangs[quiz.items.indexOf(w)];
      const p = hasNounInfo(w, l) && w.L[l].pl ? esc(plText(w, l)) + ' · ' : '';
      return `<li data-r="${w.r}" data-lang="${l}"><div><b>${html(w, l)}</b><small>${p}${cfg.show.map(s => esc(text(w, s))).join(' · ')}</small></div></li>`;
    }).join('')}</ul>`
    : '<div class="hint">Perfect round. Nothing to review.</div>'}`);
  pane.querySelectorAll('.missed li').forEach(li => li.onclick = () => {
    pane.querySelectorAll('.missed li').forEach(y => y.classList.toggle('on', y === li));
    const l = li.dataset.lang; say(sayText(ALL[li.dataset.r - 1], l), l);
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
  g.font = font(800, 54); g.fillText('Polyglot Dictionary', x, 112, Wc - x - 64);
  g.font = font(700, 40); g.fillText(langLabel(), 64, 188, Wc - 128);
  g.font = font(800, 150); g.fillText(`${score} / ${n}`, 60, 360);
  g.fillStyle = '#8a8a8e'; g.font = font(500, 36);
  g.fillText(`${pct}% · ${topicsLabel() ? topicsLabel() + ' · ' : ''}Top ${cfg.top} · ${typesLabel()} · ${modeLabel()}`, 64, 418, Wc - 128);
  const box = { x: 64, y: 460, w: Wc - 128, h: 720 };
  roundRect(g, box.x, box.y, box.w, box.h, 28); g.fillStyle = '#f7f7f8'; g.fill();
  const idx = quiz.items.slice(0, 20).map((w, i) => i), more = quiz.items.length - idx.length;
  const cols = idx.length <= 6 ? 2 : idx.length <= 12 ? 3 : 4;
  const rows = Math.ceil(idx.length / cols), gap = 16;
  const tw = (box.w - 40 - gap * (cols - 1)) / cols;
  const th = Math.min(tw * 0.62, (box.h - 40 - (more ? 50 : 0) - gap * (rows - 1)) / rows);
  const missed = new Set(quiz.missed);
  idx.forEach(i => {
    const w = quiz.items[i], l = quiz.langs[i];
    const oy = box.y + Math.max(20, (box.h - rows * th - (rows - 1) * gap - (more ? 50 : 0)) / 2);   // grid centred in the box
    const cx = box.x + 20 + (i % cols) * (tw + gap), cy = oy + Math.floor(i / cols) * (th + gap);
    roundRect(g, cx, cy, tw, th, 18);
    g.fillStyle = missed.has(w) ? '#fdecec' : '#e6f6ea'; g.fill();
    g.strokeStyle = missed.has(w) ? '#e0464c' : '#22a447'; g.lineWidth = 3; g.stroke();
    g.textAlign = 'center';
    const big = Math.round(Math.min(40, th * 0.28, tw / 7));
    g.font = font(700, big); g.fillStyle = missed.has(w) ? '#a3262b' : '#136b2d';
    g.fillText(plain(text(w, l)), cx + tw / 2, cy + th * 0.5, tw - 20);
    g.font = font(500, Math.round(big * 0.7)); g.fillStyle = '#6e6e72';
    g.fillText(plain(text(w, cfg.show[0])), cx + tw / 2, cy + th * 0.5 + big * 1.2, tw - 20);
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
  const text = `I knew ${score}/${n} words (${langLabel()}) in Polyglot Dictionary. Your turn: ${GAME_URL}`;
  const blob = await shot.catch(() => null);
  const file = blob && new File([blob], `polyglot-${score}-of-${n}.png`, { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], title: 'Polyglot Dictionary', text });
    if (navigator.share) return await navigator.share({ title: 'Polyglot Dictionary', text, url: GAME_URL });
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
// dot: how the last answer went in any language (green right, red wrong)
function dotFor(w) {
  const s = LANGS.map(l => stats[skey(w, l)]).filter(Boolean);
  if (!s.length) return '<i></i>';
  return `<i class="dot ${s.every(x => x[2]) ? 'ok' : 'bad'}"></i>`;
}
function openDb() {
  if (mode !== 'browse' || !dbEl.hidden) return;
  closeSearch(true);
  dbList.innerHTML = ALL.map(w => `<div class="dbrow" data-r="${w.r}" data-t="${w.t}"><span class="rk">${w.r}</span>
    <span lang="en">${esc(w.L.en.w)}</span><span lang="de">${html(w, 'de')}</span><span lang="it">${html(w, 'it')}</span><span lang="lt">${esc(w.L.lt.w)}</span><span lang="tr">${esc(w.L.tr.w)}</span>${dotFor(w)}</div>`).join('');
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
  if (!sheet.hidden) { sheet.hidden = true; stopSpeaking(); return; }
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
