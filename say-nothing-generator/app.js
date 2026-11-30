'use strict';
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All apps in the arcade share one localStorage, so every key gets this app's prefix.
const APP = 'say-nothing-generator';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};

const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const N = COLUMNS.length;            // 7 columns
const K = 10;                        // 10 pieces each -> 10^7 sentences

const T = {
  it: {
    ministry: 'Ministero del Dir Niente',
    title: 'Il generatore del dir niente',
    prot: 'Prot. n.',
    of: '/ 10.000.000',
    re: 'Oggetto: comunicazione di servizio',
    director: 'Il Dirigente',
    approved: 'Approvato',
    stampSub: 'Visto, si procede',
    hint: 'Tocca un pezzo della frase per cambiare solo quello.',
    go: 'Genera una frase',
    copy: 'Copia',
    share: 'Condividi ↗',
    showTr: 'Mostra la traduzione',
    trLabel: 'English',
    howTitle: 'Come funziona',
    how1: "Nel 1984 Cesare Marchi pubblicò nel suo libro <i>Impariamo l'italiano</i> uno studio di due professori, Marco Marchi (Università di Pisa) e Piero Morosini (Istituto superiore di sanità): il <i>Prontuario di frasi a tutti gli usi per riempire il vuoto di nulla</i>.",
    how2: 'Sono sette colonne da dieci pezzi. Prendine uno per colonna, in ordine, e ottieni una frase grammaticalmente impeccabile, solenne e del tutto priva di significato. Marchi la proponeva come esempio di come <i>non</i> si deve scrivere in italiano.',
    count: '10 × 10 × 10 × 10 × 10 × 10 × 10 = 10.000.000 frasi',
    how3: 'Il numero di protocollo è la frase stessa: ogni cifra è la riga scelta in una colonna. Tocca una voce qui sotto per metterla nella frase.',
    credit: "Tabella tratta da Cesare Marchi, <i>Impariamo l'italiano</i> (Rizzoli, 1984; BUR), pp. 198-199. Il <i>Prontuario</i> è di Marco Marchi e Piero Morosini. La versione inglese è nostra.",
    bookLink: "📖 Il libro: Impariamo l'italiano",
    wikiLink: 'Cesare Marchi su Wikipedia',
    arcade: 'Un\'app di <a href="../">Paolo\'s Arcade</a>. Funziona anche offline.',
    copied: 'Frase copiata',
    linkCopied: 'Link copiato',
    pieceLabel: (col, txt) => `${col}: ${txt}. Tocca per cambiare`,
    shareText: (s, url) => `«${s}»\n\nAltre dieci milioni di frasi che non dicono niente: ${url}`,
    imgTitle: 'Il generatore del dir niente',
    imgSub: 'Ministero del Dir Niente',
    soundOn: 'Suono attivo', soundOff: 'Suono spento',
  },
  en: {
    ministry: 'Ministry of Saying Nothing',
    title: 'The Say-Nothing Generator',
    prot: 'Ref. no.',
    of: '/ 10,000,000',
    re: 'Re: official communication',
    director: 'The Director',
    approved: 'Approved',
    stampSub: 'Seen, proceed',
    hint: 'Tap any piece of the sentence to swap just that one.',
    go: 'Generate a sentence',
    copy: 'Copy',
    share: 'Share ↗',
    showTr: 'Show the Italian',
    trLabel: 'Italiano',
    howTitle: 'How it works',
    how1: "In 1984 the Italian journalist Cesare Marchi printed, in his book <i>Impariamo l'italiano</i> (\"Let's learn Italian\"), a study by two professors, Marco Marchi (University of Pisa) and Piero Morosini (Italy's National Institute of Health): the <i>Handbook of all-purpose phrases for filling the void with nothing</i>.",
    how2: "It's seven columns of ten pieces. Take one from each column, in order, and you get a grammatically flawless, solemn sentence that means absolutely nothing. Marchi offered it as a shining example of how <i>not</i> to write Italian. The English version is our own, just as empty.",
    count: '10 × 10 × 10 × 10 × 10 × 10 × 10 = 10,000,000 sentences',
    how3: 'The reference number is the sentence itself: each digit is the row picked in one column. Tap any entry below to put it in the sentence.',
    credit: "Table from Cesare Marchi, <i>Impariamo l'italiano</i> (Rizzoli, 1984; BUR), pp. 198-199. The <i>Prontuario</i> is by Marco Marchi and Piero Morosini. English translation ours.",
    bookLink: "📖 The book: Impariamo l'italiano",
    wikiLink: 'Cesare Marchi on Wikipedia (Italian)',
    arcade: 'An app from <a href="../">Paolo\'s Arcade</a>. Works offline.',
    copied: 'Sentence copied',
    linkCopied: 'Link copied',
    pieceLabel: (col, txt) => `${col}: ${txt}. Tap to swap`,
    shareText: (s, url) => `"${s}"\n\nTen million more sentences that say nothing: ${url}`,
    imgTitle: 'The Say-Nothing Generator',
    imgSub: 'Ministry of Saying Nothing',
    soundOn: 'Sound on', soundOff: 'Sound off',
  },
};

const $ = id => document.getElementById(id);
const els = { sentence: $('sentence'), code: $('code'), of: $('of'), tr: $('tr'), trText: $('tr-text'), trLbl: $('tr-lbl'),
  stamp: $('stamp'), doc: $('doc'), table: $('table'), toast: $('toast') };

let lang = store.get('lang', /^it\b/i.test(navigator.language || '') ? 'it' : 'en');
if (!T[lang]) lang = 'en';
let showTr = store.get('showTr', true);
let sound = store.get('sound', true);
let pick = new Array(N).fill(0);     // current row per column
let shown = pick.slice();            // what's on screen (differs while spinning)
let spinning = new Set();
let recap = null;                    // Promise<Blob> of the share picture
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const other = () => (lang === 'it' ? 'en' : 'it');
const L = l => (l === 'it' ? 0 : 1);
const codeOf = p => p.join('');
const sentenceOf = (p, l) => p.map((r, c) => COLUMNS[c].items[r][L(l)] + JOINS[c]).join('');
const fmtCode = s => s; // 7 digits, leading zeros kept on purpose: digit i = row in column i+1

// ---------- rendering ----------
function buildSentence() {
  els.sentence.textContent = '';
  for (let c = 0; c < N; c++) {
    const s = document.createElement('span');
    s.className = 'frag c' + c; s.dataset.col = c; s.tabIndex = 0; s.setAttribute('role', 'button');
    els.sentence.append(s, document.createTextNode(JOINS[c]));
  }
}
function paint() {
  const frags = els.sentence.querySelectorAll('.frag');
  frags.forEach((s, c) => {
    const txt = COLUMNS[c].items[shown[c]][L(lang)];
    if (s.textContent !== txt) s.textContent = txt;
    s.classList.toggle('spin', spinning.has(c));
    s.setAttribute('aria-label', T[lang].pieceLabel(COLUMNS[c][lang], txt));
  });
  els.trText.textContent = sentenceOf(shown, other());
  els.code.textContent = fmtCode(codeOf(shown));
}
function paintTable() {
  els.table.querySelectorAll('.col').forEach((col, c) => {
    col.querySelector('h3').textContent = `${c + 1} · ${COLUMNS[c][lang]}`;
    col.querySelectorAll('li button').forEach((b, r) => {
      const [it, en] = COLUMNS[c].items[r];
      b.querySelector('.t').textContent = lang === 'it' ? it : en;
      b.querySelector('.o').textContent = lang === 'it' ? en : it;
      b.querySelector('.o').hidden = !showTr;
      b.setAttribute('aria-current', pick[c] === r ? 'true' : 'false');
    });
  });
}
function buildTable() {
  COLUMNS.forEach((col, c) => {
    const box = document.createElement('section'); box.className = 'col c' + c;
    const h = document.createElement('h3'); const ol = document.createElement('ol');
    col.items.forEach((_, r) => {
      const li = document.createElement('li'); const b = document.createElement('button');
      b.innerHTML = `<span class="n">${r}</span><span class="t"></span><span class="o"></span>`;
      b.addEventListener('click', () => { if (spinning.size) return; set(c, r); els.doc.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); });
      li.append(b); ol.append(li);
    });
    box.append(h, ol); els.table.append(box);
  });
}
function applyLang() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.title = t.title;
  document.querySelectorAll('[data-t]').forEach(e => { if (typeof t[e.dataset.t] === 'string') e.innerHTML = t[e.dataset.t]; });
  els.of.textContent = t.of;
  els.trLbl.textContent = t.trLabel;
  $('lang-it').setAttribute('aria-pressed', lang === 'it');
  $('lang-en').setAttribute('aria-pressed', lang === 'en');
  $('show-tr').setAttribute('aria-pressed', showTr);
  els.tr.hidden = !showTr;
  $('sound').textContent = sound ? '🔊' : '🔇';
  $('sound').setAttribute('aria-label', sound ? t.soundOn : t.soundOff);
  paint(); paintTable();
  if (!spinning.size) recap = buildRecap();
}

// ---------- sound + buzz (Web Audio, no files) ----------
let ac = null;
// Phones block sound and vibration until the first tap, so stay quiet until then.
const tapped = () => navigator.userActivation ? navigator.userActivation.hasBeenActive : true;
function audio() {
  if (!sound || !tapped()) return null;
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch { ac = null; }
  return ac;
}
function tick(f = 1500) {
  const a = audio(); if (!a) return;
  const o = a.createOscillator(), g = a.createGain(), t = a.currentTime;
  o.type = 'square'; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + 0.04);
}
function thump() {
  const a = audio(); if (!a) return;
  const t = a.currentTime, len = 0.18, buf = a.createBuffer(1, Math.floor(a.sampleRate * len), a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3);
  const n = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  n.buffer = buf; f.type = 'lowpass'; f.frequency.value = 700; g.gain.value = 0.55;
  n.connect(f).connect(g).connect(a.destination); n.start(t);
  const o = a.createOscillator(), og = a.createGain();
  o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(50, t + 0.15);
  og.gain.setValueAtTime(0.35, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  o.connect(og).connect(a.destination); o.start(t); o.stop(t + 0.2);
}
const buzz = ms => { if (sound && tapped()) try { navigator.vibrate?.(ms); } catch {} };

// ---------- spinning ----------
function lockHeight(on) {
  const s = els.sentence;
  if (on) s.style.minHeight = s.offsetHeight + 'px'; else s.style.minHeight = '';
}
function spin(cols, target, onDone) {
  // cols: columns to spin; target: final row per column
  els.stamp.classList.remove('hit'); els.stamp.classList.add('off');
  if (reduced) { cols.forEach(c => { pick[c] = shown[c] = target[c]; }); paint(); finish(); return; }
  lockHeight(true);
  cols.forEach(c => spinning.add(c));
  const start = performance.now();
  const stopAt = new Map(cols.map((c, i) => [c, 260 + i * (cols.length > 1 ? 150 : 0) + (cols.length > 1 ? 0 : 160)]));
  let last = 0;
  const step = now => {
    const el = now - start;
    if (now - last > 65) {
      last = now;
      for (const c of spinning) {
        if (el >= stopAt.get(c)) { spinning.delete(c); pick[c] = shown[c] = target[c]; tick(900 + c * 120); buzz(8); flash(c); }
        else { let r; do { r = Math.floor(Math.random() * K); } while (r === shown[c]); shown[c] = r; }
      }
      paint();
    }
    if (spinning.size) requestAnimationFrame(step); else { lockHeight(false); finish(); }
  };
  requestAnimationFrame(step);
  function finish() {
    paint(); paintTable();
    history.replaceState(null, '', '#' + codeOf(pick));
    els.stamp.classList.remove('off'); void els.stamp.offsetWidth; els.stamp.classList.add('hit');
    thump(); buzz(25);
    recap = buildRecap();
    onDone?.();
  }
}
function flash(c) {
  const s = els.sentence.querySelector('.c' + c); if (!s) return;
  s.classList.add('flash'); setTimeout(() => s.classList.remove('flash'), 350);
}
function randomPick() { return Array.from({ length: N }, () => Math.floor(Math.random() * K)); }
function generate() {
  if (spinning.size) return;
  let t; do { t = randomPick(); } while (codeOf(t) === codeOf(pick));
  spin([...Array(N).keys()], t);
}
function reroll(c) {
  if (spinning.size) return;
  const t = pick.slice(); let r; do { r = Math.floor(Math.random() * K); } while (r === pick[c]); t[c] = r;
  spin([c], t);
}
function set(c, r) {
  if (pick[c] === r) { flash(c); return; }
  const t = pick.slice(); t[c] = r; spin([c], t);
}

// ---------- share picture ----------
function wrap(ctx, text, maxW) {
  const words = text.split(' '), lines = []; let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}
function buildRecap() {
  const p = pick.slice(), l = lang, t = T[l];
  return new Promise(resolve => {
    try {
      const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      const x = cv.getContext('2d');
      const serif = 'Georgia, "Times New Roman", serif', mono = 'Menlo, Consolas, "Courier New", monospace';
      x.fillStyle = '#f3eee2'; x.fillRect(0, 0, W, H);
      x.fillStyle = '#1f2a6b'; x.fillRect(0, 0, W, 190);
      x.fillStyle = 'rgba(243,238,226,.7)'; x.font = `600 26px ${mono}`; x.fillText(t.imgSub.toUpperCase(), 70, 82);
      x.fillStyle = '#f3eee2'; x.font = `bold 52px ${serif}`; x.fillText(t.imgTitle, 70, 145);
      // paper sheet
      x.fillStyle = '#fbf8f1'; x.strokeStyle = '#d9d1bf'; x.lineWidth = 2;
      x.beginPath(); x.roundRect ? x.roundRect(50, 240, W - 100, 900, 12) : x.rect(50, 240, W - 100, 900); x.fill(); x.stroke();
      x.fillStyle = '#6d6a62'; x.font = `26px ${mono}`;
      x.fillText(`${t.prot} ${codeOf(p)} ${t.of}`, 90, 300);
      x.fillText(t.re.toUpperCase(), 90, 345);
      // sentence, coloured underline per piece is too fussy at this size: plain serif, auto-fit
      const s = sentenceOf(p, l);
      let size = 54, lines;
      for (; size >= 34; size -= 2) { x.font = `${size}px ${serif}`; lines = wrap(x, s, W - 180); if (lines.length * size * 1.42 <= 600) break; }
      x.fillStyle = '#23232f';
      lines.forEach((ln, i) => x.fillText(ln, 90, 420 + i * size * 1.42));
      // stamp
      x.save(); x.translate(250, 1045); x.rotate(-0.19);
      x.strokeStyle = '#2f45c9'; x.fillStyle = '#2f45c9'; x.globalAlpha = .8;
      x.lineWidth = 5; x.strokeRect(-150, -52, 300, 104); x.lineWidth = 2; x.strokeRect(-140, -42, 280, 84);
      x.textAlign = 'center'; x.font = `bold 40px ${mono}`; x.fillText(t.approved.toUpperCase(), 0, 8);
      x.font = `18px ${mono}`; x.fillText(t.stampSub.toUpperCase(), 0, 32);
      x.restore();
      // signature
      x.save(); x.translate(760, 1000); x.scale(2, 2); x.strokeStyle = '#23232f'; x.lineWidth = 2; x.lineCap = 'round';
      x.stroke(new Path2D('M4 28c10-20 16-22 14-6s10-14 16-12-6 18 2 14 10-16 16-14-4 14 4 12 12-10 18-9 0 8 8 6 16-6 30-8')); x.restore();
      x.fillStyle = '#6d6a62'; x.font = `22px ${mono}`; x.textAlign = 'center'; x.fillText(t.director.toUpperCase(), 880, 1100);
      // footer
      x.textAlign = 'left'; x.fillStyle = '#6d6a62'; x.font = `24px ${serif}`;
      x.fillText("Cesare Marchi, Impariamo l'italiano (1984)", 70, 1215);
      x.fillStyle = '#1f2a6b'; x.font = `bold 30px ${mono}`;
      x.fillText(GAME_URL.replace(/^https?:\/\//, ''), 70, 1270);
      cv.toBlob(b => resolve(b), 'image/png');
    } catch { resolve(null); }
  });
}

// ---------- share / copy ----------
let toastTimer;
function toast(msg) {
  els.toast.textContent = msg; els.toast.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => els.toast.classList.remove('show'), 1800);
}
async function share() {
  const url = GAME_URL + '#' + codeOf(pick);
  const text = T[lang].shareText(sentenceOf(pick, lang), url);
  const blob = recap ? await recap : null;
  const file = blob && new File([blob], `${APP}-${codeOf(pick)}.png`, { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: T[lang].title, text, url });
  } catch (e) { if (e?.name === 'AbortError') return; }
  if (blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  try { await navigator.clipboard.writeText(text); toast(T[lang].linkCopied); } catch { toast(url); }
}
async function copy() {
  const s = sentenceOf(pick, lang);
  try { await navigator.clipboard.writeText(s); toast(T[lang].copied); }
  catch {
    const ta = document.createElement('textarea'); ta.value = s; document.body.append(ta); ta.select();
    try { document.execCommand('copy'); toast(T[lang].copied); } catch { toast(s); } ta.remove();
  }
}

// ---------- wiring ----------
buildSentence(); buildTable();
els.sentence.addEventListener('click', e => { const f = e.target.closest('.frag'); if (f) reroll(+f.dataset.col); });
els.sentence.addEventListener('keydown', e => { const f = e.target.closest('.frag'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); reroll(+f.dataset.col); } });
$('go').addEventListener('click', generate);
$('copy').addEventListener('click', copy);
$('share').addEventListener('click', share);
$('lang-it').addEventListener('click', () => { lang = 'it'; store.set('lang', lang); applyLang(); });
$('lang-en').addEventListener('click', () => { lang = 'en'; store.set('lang', lang); applyLang(); });
$('show-tr').addEventListener('click', () => { showTr = !showTr; store.set('showTr', showTr); applyLang(); });
$('sound').addEventListener('click', () => { sound = !sound; store.set('sound', sound); applyLang(); if (sound) tick(); });
window.addEventListener('hashchange', () => { const m = location.hash.match(/^#(\d{7})$/); if (m && m[1] !== codeOf(pick) && !spinning.size) spin([...Array(N).keys()], [...m[1]].map(Number)); });

// Start: a shared link (#4027519) opens that exact sentence; otherwise a random one.
const m = location.hash.match(/^#(\d{7})$/);
const first = m ? [...m[1]].map(Number) : randomPick();
pick = randomPick(); shown = pick.slice();
applyLang();
spin([...Array(N).keys()], first);
