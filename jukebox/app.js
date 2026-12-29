'use strict';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

/* ===========================================================
   ADD A RECORD: put the game in its own folder inside jukebox/
   (e.g. jukebox/abba/), then add a block here. That's it.
   - folder: the game's folder inside jukebox/
   - store:  the game's localStorage prefix (const APP in its app.js),
             used to show the player's best scores here
   - old:    the game's address before it moved into the jukebox,
             so its older visits still count
   =========================================================== */
const RECORDS = [
  {
    code: 'A1', folder: 'queen', title: 'Queen', color: '#ffd23f',
    sub: 'From the big hits to deep cuts and live recordings for the number one fan.',
    lang: 'English', store: 'queen-name-that-tune', old: '/queen-name-that-tune/',
    levels: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
  },
  {
    code: 'A2', folder: 'backstreet-boys', title: 'Backstreet Boys', color: '#4f8bff',
    sub: 'The 90s mega-hits, then the deep cuts only the posters-on-the-wall fans know.',
    lang: 'English', store: 'backstreet-boys-name-that-tune', old: '/backstreet-boys-name-that-tune/',
    levels: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
  },
  {
    code: 'A3', folder: 'aerosmith', title: 'Aerosmith', color: '#ff3b47',
    sub: 'From Dream On and Walk This Way to the 70s deep cuts only true Blue Army fans know.',
    lang: 'English', store: 'aerosmith-name-that-tune',
    levels: { easy: 'Easy', medium: 'Medium', hard: 'Hard' },
  },
  {
    code: 'A4', folder: 'genesis', title: 'Genesis', color: '#a78bfa',
    sub: 'From Invisible Touch and I Can\'t Dance back to the prog epics of the Peter Gabriel years.',
    lang: 'English', store: 'genesis-name-that-tune',
    levels: {
      easy: 'Easy', medium: 'Medium', hard: 'Hard',
      'gabriel-easy': 'Gabriel, Easy', 'gabriel-medium': 'Gabriel, Medium', 'gabriel-hard': 'Gabriel, Hard',
      'after-easy': 'After Gabriel, Easy', 'after-medium': 'After Gabriel, Medium', 'after-hard': 'After Gabriel, Hard',
    },
  },
  {
    code: 'B1', folder: 'lucio-battisti', title: 'Lucio Battisti', color: '#e8692a',
    sub: 'Indovina la canzone! From the songs you sing in the car to the white Panella albums.',
    lang: 'Italiano', store: 'lucio-battisti-name-that-tune', old: '/lucio-battisti-name-that-tune/',
    levels: { easy: 'Facile', medium: 'Medio', hard: 'Difficile' },
  },
];

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const HUB_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const installed = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;

/* ---------------- visitor stats (GoatCounter events) ----------------
   Events show up in the GoatCounter dashboard as paths starting with "jukebox-hub-". */
function track(what, title) {
  const send = () => { try { window.goatcounter.count({ path: 'jukebox-hub-' + what, title: 'Jukebox: ' + title, event: true, no_session: true }); } catch {} };
  if (window.goatcounter && window.goatcounter.count) return send();
  let n = 0;
  const t = setInterval(() => { if (window.goatcounter && window.goatcounter.count) { clearInterval(t); send(); } else if (++n > 20) clearInterval(t); }, 500);
}
if (installed) track('launch-installed', 'opened from the home-screen icon');
window.addEventListener('appinstalled', () => track('installed', 'added to a home screen'));

/* ---------------- best scores, read from each game's own storage ---------------- */
function bestOf(r) {
  let top = null;
  for (const [id, name] of Object.entries(r.levels)) {
    try {
      const v = JSON.parse(localStorage.getItem(r.store + ':best-' + id));
      if (v > 0 && (!top || v > top.v)) top = { v, name };
    } catch {}
  }
  return top;
}

/* ---------------- the record list ---------------- */
const PLAY = '<svg viewBox="0 0 24 24" width="11" height="11" aria-hidden="true" fill="currentColor"><path d="M7 4.8v14.4L19 12z"/></svg>';
let views = {};
function paint() {
  $('records').innerHTML = RECORDS.map(r => {
    const best = bestOf(r), n = views[r.folder];
    return `<li><a class="rec" href="${esc(r.folder)}/" data-folder="${esc(r.folder)}" style="--c:${esc(r.color)}">
      <img src="${esc(r.folder)}/icon-192.png" alt="">
      <div class="head"><span class="code">${esc(r.code)}</span><h3>${esc(r.title)}</h3></div>
      <div class="sub">${esc(r.sub)}</div>
      <div class="meta">
        <span class="pill">${esc(r.lang)}</span>
        ${best ? `<span class="pill best">Your best ${best.v.toLocaleString('en-US')} · ${esc(best.name)}</span>` : '<span class="pill">3 levels</span>'}
        ${n ? `<span class="pill plays" title="${n.toLocaleString('en-US')} visits">${PLAY}${n.toLocaleString('en-US')}</span>` : ''}
        <span class="go">Play ▶</span>
      </div>
    </a></li>`;
  }).join('') + `<li><div class="rec soon"><div class="vinyl"></div>
      <div class="head"><span class="code">B2</span><h3>Next record…</h3></div>
      <div class="sub">More artists are on the way.</div></div></li>`;
}
paint();

// Tapping a record: the disc in the dome takes its colour and spins up, then the game opens.
$('records').addEventListener('click', e => {
  const a = e.target.closest('a.rec'); if (!a) return;
  const r = RECORDS.find(x => x.folder === a.dataset.folder); if (!r) return;
  track('pick-' + r.folder, 'picked ' + r.title);
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;   // new tab: leave it alone
  e.preventDefault();
  const disc = $('disc');
  disc.style.setProperty('--label', r.color); disc.classList.add('fast');
  try { navigator.vibrate?.(12); } catch {}
  setTimeout(() => { location.href = a.href; }, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 380);
});
// Coming back with the back button: the page may be restored from memory mid-spin.
window.addEventListener('pageshow', () => { $('disc').classList.remove('fast'); $('disc').style.removeProperty('--label'); paint(); });

/* ---------------- visits per record (GoatCounter public counter) ----------------
   Adds up the record's page and its old address from before the jukebox.
   Needs "Allow adding visitor counts on your website" on in GoatCounter (it already is
   for the arcade homepage). Offline or blocked: the numbers just don't show. */
const GC_COUNTER = 'https://paolosarcade.goatcounter.com/counter/';
async function gcCount(path) {
  const res = await fetch(GC_COUNTER + encodeURIComponent(path) + '.json');
  if (res.status === 404) return 0;
  if (!res.ok) throw new Error('counter ' + res.status);
  const j = await res.json();
  return parseInt(String(j.count).replace(/\D/g, ''), 10) || 0;
}
async function loadViews() {
  try { const s = JSON.parse(sessionStorage.getItem('jukebox:views')); if (s && Date.now() - s.t < 15 * 60e3) { views = s.v; paint(); return; } } catch {}
  if (navigator.onLine === false) return;
  const base = new URL('./', location.href).pathname;   // "/jukebox/"
  const out = {};
  await Promise.all(RECORDS.map(async r => {
    const parts = await Promise.all([base + r.folder + '/', r.old].filter(Boolean).map(p => gcCount(p).catch(() => 0)));
    out[r.folder] = parts.reduce((a, b) => a + b, 0);
  }));
  views = out; paint();
  try { sessionStorage.setItem('jukebox:views', JSON.stringify({ t: Date.now(), v: out })); } catch {}
}
loadViews();

/* ---------------- offline note ---------------- */
const paintOnline = () => $('offline').classList.toggle('hidden', navigator.onLine !== false);
window.addEventListener('online', paintOnline); window.addEventListener('offline', paintOnline); paintOnline();

/* ---------------- share ---------------- */
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2200);
}
$('shareBtn').onclick = async () => {
  track('share', 'shared the jukebox');
  const url = /^https?:/.test(HUB_URL) ? HUB_URL + '#shared' : '';   // GoatCounter lists visits from it as referrer "shared-link"
  const text = `🎵 Paolo's Jukebox: name that tune! ${RECORDS.map(r => r.title).join(', ')}. 15 seconds a song, can you beat me?`;
  try {
    if (navigator.share) { await navigator.share({ title: "Paolo's Jukebox", text, ...(url ? { url } : {}) }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url ? text + '\n' + url : text); toast('Link copied, paste it to a friend'); }
  catch { toast(url || "Couldn't share on this device"); }
};
