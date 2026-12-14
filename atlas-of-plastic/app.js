import { FAMILIES, PROPS, RATING, CODES, LEVELS, MILESTONES, MATERIALS, PHOTO_TERMS, PHOTO_AVOID, PHOTO_PIN, LOCAL_PICS } from './data.js';
import { illusURL, illusCaption } from './illus.js';
import { makeRound, LEVEL_INFO } from './quiz.js';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All apps in the repo share one localStorage (about 5 MB in total), so every key gets this app's prefix.
const APP = 'atlas-of-plastic';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const APP_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const byId = Object.fromEntries(MATERIALS.map(m => [m.id, m]));
const famOrder = Object.keys(FAMILIES);

// ---------- connection banner ----------
const netBar = $('#net');
const showNet = () => { netBar.hidden = navigator.onLine; };
addEventListener('online', () => { showNet(); hydrate(); if (current) renderGallery(current); });
addEventListener('offline', showNet); showNet();

// ---------- small helpers ----------
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2200); }
const isNum = v => typeof v === 'number' && isFinite(v);
function numOf(v, log) {
  if (isNum(v)) return v;
  if (Array.isArray(v) && v.every(isNum)) return log && v[0] > 0 && v[1] > 0 ? Math.sqrt(v[0] * v[1]) : (v[0] + v[1]) / 2;
  return NaN;
}
function fmtN(x) {
  if (!isNum(x)) return String(x);
  const a = Math.abs(x);
  if (a === 0) return '0';
  if (a >= 1000) return x.toLocaleString('en-US', { maximumFractionDigits: 0 }).replace(/,/g, ' ');
  if (a >= 10) return String(Math.round(x * 10) / 10);
  if (a >= 0.1) return String(Math.round(x * 100) / 100);
  return String(Number(x.toPrecision(2)));
}
const fmtV = v => Array.isArray(v) ? `${fmtN(v[0])}–${fmtN(v[1])}` : fmtN(v);
const optClass = m => /transparent/.test(m.optical) && !/^opaque/.test(m.optical) ? 'transparent' : /translucent/.test(m.optical) ? 'translucent' : 'opaque';
const famColor = m => FAMILIES[m.family].color;
const yearOf = m => m.year;

// Resin identification code: triangle of arrows with the number (drawn, so it works offline)
function codeSVG(code, size = 22, color = 'currentColor', label = false) {
  const n = code == null ? '–' : code;
  const big = size >= 40, sw = big ? 7 : 9;
  const A = [50, 10], B = [90, 80], C = [10, 80];
  let heads = '';
  if (big) for (const [P, Q] of [[A, B], [B, C], [C, A]]) {
    const mx = (P[0] + Q[0]) / 2, my = (P[1] + Q[1]) / 2, dx = Q[0] - P[0], dy = Q[1] - P[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, k = 11;
    heads += `<path d="M${mx - ux * k - uy * k * .8} ${my - uy * k + ux * k * .8} L${mx} ${my} L${mx - ux * k + uy * k * .8} ${my - uy * k - ux * k * .8}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  const tri = `<path d="M${A} L${B} L${C} Z" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  const num = `<text x="50" y="${big ? 68 : 71}" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, monospace" font-weight="700" font-size="${big ? 32 : 40}" fill="${color}">${n}</text>`;
  const lab = label && code ? `<text x="50" y="120" text-anchor="middle" font-family="IBM Plex Mono, ui-monospace, monospace" font-weight="700" font-size="20" fill="${color}">${CODES[code].abbr}</text>` : '';
  return `<svg width="${size}" height="${label ? size * 1.28 : size}" viewBox="0 0 100 ${label ? 128 : 100}" aria-label="Resin code ${code ?? 'none'}">${tri}${heads}${num}${lab}</svg>`;
}

// Material preview: the photo when we have one, otherwise a swatch that looks like the material (clear / frosted / solid)
function slotHTML(m, code = true) {
  const pics = cachedPhotos(m.id);
  const img = pics && pics[0] ? `<img class="pic" src="${esc(pics[0].thumb)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">` : '';
  const rc = code && m.recycle.code ? `<span class="rc">${codeSVG(m.recycle.code, 18)}</span>` : '';
  return `<span class="ph ${optClass(m)}" data-ph="${m.id}" style="--c:${famColor(m)}"><img class="il" src="${illusURL(m)}" alt="" loading="lazy">${img}${rc}</span>`;
}
function tileHTML(m) {
  return `<button class="tile" style="--c:${famColor(m)}" data-open="${m.id}" aria-label="${esc(m.name)}">
    ${slotHTML(m)}
    <span class="tx"><span class="ab">${esc(m.abbr)}<small>${m.year}</small></span><span class="nm">${esc(m.name.replace(/ \(.*\)$/, ''))}</span></span>
  </button>`;
}

// ---------- Photos from Wikimedia Commons ----------
// The phone searches Commons by file title for each material, keeps the best 1–2 photos of the material itself
// and caches the short result for 30 days. Generic "all sorts of plastics" pictures, diagrams and people are ruled out.
const BAD = /(various|kinds|objects|items|types|different|collection|assorted|mixed|plastics\b|recycl|waste|litter|pollut|beach|ocean|garbage|trash|rubbish|landfill|dump|diagram|structure|formula|chart|graph|logo|resin.?id|identification|\bcode\b|symbol|molec|\b3d\b|ball.and.stick|balls.and.sticks|\bmodel\b|plot|spectr|micrograph|micrograf|\bsem\b|\bdsc\b|\bdma\b|\btga\b|ftir|nmr|xrd|saxs|waxs|curve|scheme|reaction|synthes|mechanism|tactic|portrait|nobel|factory|headquart|building|\bmap\b|stamp|advert|poster|protest|people|soldier|army|\bman\b|woman|girl|\bboy\b|family|patent|book|cover|screenshot|icon|flag|store|shop|market|street|comparison|vs\.?\b|versus|chemical|equation|animation)/i;
const PEOPLE = /(fawcett|gibson|ziegler|natta|hogan|engel|regnault|baumann|semon|stastny|mcintire|klatte|r[oö]hm|bauer|crawford|schlack|carothers|schnell|whinfield|dickson|wyeth|staudinger|wirth|kwolek|plunkett|gr[eé]goire|schloffer|scherer|baekeland|castan|greenlee|kipping|rochow|kienle|goodyear|hancock|nieuwland|tschunkur|hyatt|parkes|sch[uü]tzenberger|dreyfus|brandenberger|krische|spitteler|ridley|nasworthy|bramieri)/i;
const SAMPLE = /(pellet|granul|bead|resin|sample|chip|flake|powder|sheet|plate|\brod|\bbar\b|block|piece|offcut|foam|film|foil|fibre|fiber|yarn|thread|tape|tube|tubing|pipe|preform|preforma|slab|disc|disk|cube|swatch|filament|spool|board|panel|cord|strip|platte|folie|scrap|rope|raw)/i;
const PHOTO_TTL = 90 * 864e5;
const COMMONS = 'https://commons.wikimedia.org/w/api.php', WIKI = 'https://en.wikipedia.org/w/api.php';
const photoMem = {}, photoErr = {}, pendingPh = new Set(), phQueue = [];
let phActive = 0;
function cachedPhotos(id) {
  if (photoMem[id]) return photoMem[id];
  if (LOCAL_PICS.includes(id)) return (photoMem[id] = [{ local: true, file: '', thumb: `img/${id}-sq.jpg`, big: `img/${id}.jpg`, desc: `${byId[id].abbr} samples`, cr: 1 }]);
  const h = store.get('ph3:' + id);
  if (h && Date.now() - h.t < (h.d.length ? PHOTO_TTL : 864e5)) return (photoMem[id] = h.d);
  return null;
}
function savePhotos(id, d) { photoMem[id] = d; store.set('ph3:' + id, { t: Date.now(), d }); }
function wantPhotos(id) {
  if (cachedPhotos(id) || pendingPh.has(id) || !navigator.onLine) return;
  pendingPh.add(id); phQueue.push(id); pumpPhotos();
}
function pumpPhotos() {
  while (phActive < 4 && phQueue.length) {
    const id = phQueue.shift(); phActive++;
    fetchPhotos(byId[id])
      .then(d => { delete photoErr[id]; savePhotos(id, d); applyPhotos(id); if (d[0]) new Image().src = d[0].thumb; })
      .catch(e => { photoErr[id] = e?.name === 'TimeoutError' ? 'timed out' : (e?.message || 'network error'); if (current && current.id === id) renderGallery(current); })
      .finally(() => { phActive--; pendingPh.delete(id); pumpPhotos(); });
  }
}
async function apiJSON(base, params, ms = 20e3) {
  const res = await fetch(base + '?' + new URLSearchParams({ format: 'json', formatversion: '2', origin: '*', ...params }), { signal: AbortSignal.timeout(ms) });
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const j = await res.json();
  if (j.error) throw new Error(j.error.code || 'API error');
  return j;
}
function pickPics(m, pages) {
  const terms = PHOTO_TERMS[m.id] || [m.name];
  const avoid = PHOTO_AVOID[m.id] ? new RegExp(PHOTO_AVOID[m.id], 'i') : null;
  const norm = x => x.toLowerCase().replace(/[-_]/g, ' ');
  const words = terms.map(norm);
  return pages.map(p => {
    const ii = p.imageinfo?.[0]; if (!ii || p.imagerepository === 'local') return null;   // local Wikipedia files are often non-free
    const file = p.title.replace(/^File:/, ''), t = file.replace(/\.[a-z0-9]+$/i, '').replace(/_/g, ' ');
    if (!/image\/(jpeg|png|webp)/.test(ii.mime || '')) return null;
    if (ii.width < 400 || ii.height < 300 || ii.width / ii.height > 2.2 || ii.height / ii.width > 1.8) return null;
    if (BAD.test(t) || PEOPLE.test(t) || (avoid && avoid.test(t))) return null;
    if (!words.some(w => norm(t).includes(w))) return null;
    const score = (SAMPLE.test(t) ? 6 : 0) + (ii.mime === 'image/jpeg' ? 2 : 0) + (t.length < 40 ? 1 : 0) - (p.index || 0) * 0.04;
    const thumb = ii.thumburl || ii.url;
    const big = ii.width >= 960 && /\/330px-/.test(thumb) ? thumb.replace('/330px-', '/960px-') : ii.url;
    return { score, file, thumb, big };
  }).filter(Boolean);
}
// 1) Commons title search for the material; 2) if that gives fewer than two, the images on its Wikipedia article.
async function fetchPhotos(m) {
  const terms = PHOTO_TERMS[m.id] || [m.name];
  let pics = [], errs = [];
  const pins = PHOTO_PIN[m.id] || [];
  if (pins.length) try {
    const j = await apiJSON(COMMONS, { action: 'query', titles: pins.map(f => 'File:' + f).join('|'), prop: 'imageinfo', iiprop: 'url|size|mime', iiurlwidth: '330' });
    for (const p of j.query?.pages || []) {
      const ii = p.imageinfo?.[0]; if (!ii) continue;
      const thumb = ii.thumburl || ii.url, file = p.title.replace(/^File:/, '');
      pics.push({ score: 100 - pins.indexOf(pins.find(f => f.replace(/_/g, ' ') === file) || file), file, thumb, big: ii.width >= 960 && /\/330px-/.test(thumb) ? thumb.replace('/330px-', '/960px-') : ii.url });
    }
  } catch {}
  if (pics.length < 2) try {
    const j = await apiJSON(COMMONS, { action: 'query', generator: 'search', gsrnamespace: '6', gsrlimit: '30',
      gsrsearch: terms.map(t => `intitle:"${t}"`).join(' OR '), prop: 'imageinfo', iiprop: 'url|size|mime', iiurlwidth: '330' });
    for (const p of pickPics(m, j.query?.pages || [])) if (!pics.some(q => q.file === p.file)) pics.push(p);
  } catch (e) { errs.push('Commons: ' + (e.name === 'TimeoutError' ? 'timed out' : e.message)); }
  if (pics.length < 2) {
    try {
      const j = await apiJSON(WIKI, { action: 'query', redirects: '1', titles: m.wiki, generator: 'images', gimlimit: '50', prop: 'imageinfo', iiprop: 'url|size|mime', iiurlwidth: '330' });
      for (const p of pickPics(m, j.query?.pages || [])) if (!pics.some(q => q.file === p.file)) pics.push({ ...p, score: p.score - 1 });
    } catch (e) { errs.push('Wikipedia: ' + (e.name === 'TimeoutError' ? 'timed out' : e.message)); }
  }
  if (!pics.length && errs.length) throw new Error(errs.join(' · '));
  return pics.sort((a, b) => b.score - a.score).slice(0, 2).map(({ score, ...r }) => r);
}
// Author and licence, fetched only when a card is opened
async function fetchCredits(m) {
  const pics = cachedPhotos(m.id); if (!pics || !pics.length || pics.every(p => p.cr)) return;
  try {
    const j = await apiJSON(COMMONS, { action: 'query', titles: pics.map(p => 'File:' + p.file).join('|'), prop: 'imageinfo', iiprop: 'extmetadata', iiextmetadatafilter: 'Artist|LicenseShortName|ImageDescription' });
    const strip = h => String(h || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
    const norm = x => x.replace(/^File:/, '').replace(/_/g, ' ');
    for (const page of j.query?.pages || []) {
      const p = pics.find(q => norm(q.file) === norm(page.title)); const md = page.imageinfo?.[0]?.extmetadata; if (!p || !md) continue;
      p.by = strip(md.Artist?.value).slice(0, 60); p.lic = strip(md.LicenseShortName?.value).slice(0, 30); p.desc = strip(md.ImageDescription?.value).slice(0, 140); p.cr = 1;
    }
    savePhotos(m.id, pics);
    if (current === m) renderGallery(m);
  } catch {}
}
function applyPhotos(id) {
  const pics = cachedPhotos(id);
  if (pics && pics[0]) for (const el of document.querySelectorAll(`[data-ph="${id}"]`)) {
    if (el.querySelector('img.pic')) continue;
    const img = new Image(); img.className = 'pic'; img.alt = ''; img.referrerPolicy = 'no-referrer'; img.onerror = () => img.remove(); img.src = pics[0].thumb;
    el.insertBefore(img, el.querySelector('.rc'));
  }
  if (current && current.id === id) { renderGallery(current); recap = buildRecap(current); }
}
const phObserver = 'IntersectionObserver' in window ? new IntersectionObserver(es => {
  for (const e of es) if (e.isIntersecting) { phObserver.unobserve(e.target); wantPhotos(e.target.dataset.ph); }
}, { rootMargin: '300px' }) : null;
function hydrate(root = document) {
  for (const el of root.querySelectorAll('[data-ph]')) {
    if (el.querySelector('img.pic')) continue;
    if (cachedPhotos(el.dataset.ph)) applyPhotos(el.dataset.ph);
    else if (phObserver) phObserver.observe(el); else wantPhotos(el.dataset.ph);
  }
}

// ---------- tabs ----------
const VIEWS = ['atlas', 'timeline', 'compare', 'quiz', 'recycle'];
let view = 'atlas';
const rendered = {};
function showView(v) {
  view = v;
  for (const b of document.querySelectorAll('#tabs button')) b.classList.toggle('on', b.dataset.v === v);
  for (const s of VIEWS) $('#v-' + s).hidden = s !== v;
  if (!rendered[v]) { ({ atlas: renderAtlas, timeline: renderTimeline, compare: renderCompare, quiz: renderQuiz, recycle: renderRecycle })[v](); rendered[v] = true; }
  if (v === 'compare') drawChart();
  $('#main').scrollTop = 0;
  store.set('view', v);
}
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button[data-v]'); if (b) showView(b.dataset.v); });

// Any element with data-open opens a material card
document.addEventListener('click', e => {
  const t = e.target.closest('[data-open]');
  if (t && !t.closest('#sheet .gallery')) { e.preventDefault(); openMaterial(t.dataset.open); }
});

// ---------- Atlas ----------
const atlasState = { q: '', fam: 'all', sort: store.get('sort', 'family') };
function renderAtlas() {
  const el = $('#v-atlas');
  el.innerHTML = `
    <div class="search"><input id="q" type="search" placeholder="Search: Plexiglas, bottles, nylon…" autocomplete="off" aria-label="Search"><button class="pill" id="rnd" aria-label="Random plastic">🎲</button></div>
    <div class="chips" id="famchips">
      <button class="chip on" data-f="all">All ${MATERIALS.length}</button>
      ${famOrder.map(f => `<button class="chip" data-f="${f}" style="--c:${FAMILIES[f].color}"><span class="dot"></span>${FAMILIES[f].short}</button>`).join('')}
    </div>
    <div class="sortrow">Sort:
      ${[['family', 'Family'], ['year', 'Year'], ['az', 'A–Z'], ['code', 'Recycling code']].map(([k, t]) => `<button class="chip${atlasState.sort === k ? ' on' : ''}" data-s="${k}">${t}</button>`).join('')}
    </div>
    <div id="atlasList"></div>`;
  $('#q').addEventListener('input', e => { atlasState.q = e.target.value.trim().toLowerCase(); drawAtlasList(); });
  $('#famchips').addEventListener('click', e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    atlasState.fam = b.dataset.f;
    for (const c of $('#famchips').children) c.classList.toggle('on', c === b);
    drawAtlasList();
  });
  el.querySelector('.sortrow').addEventListener('click', e => {
    const b = e.target.closest('[data-s]'); if (!b) return;
    atlasState.sort = b.dataset.s; store.set('sort', atlasState.sort);
    for (const c of el.querySelectorAll('.sortrow .chip')) c.classList.toggle('on', c === b);
    drawAtlasList();
  });
  $('#rnd').addEventListener('click', () => openMaterial(MATERIALS[Math.floor(Math.random() * MATERIALS.length)].id));
  drawAtlasList();
  hydrate(el);
  prefetchAll();
}
// Once the app is idle, look up every material's photos and load their small thumbnails, so the whole atlas
// has pictures (also offline, via the service worker's photo cache). Skipped when the phone asks to save data.
function prefetchAll() {
  if (navigator.connection?.saveData) return;
  const go = () => {
    for (const m of MATERIALS) wantPhotos(m.id);
    for (const m of MATERIALS) { const p = cachedPhotos(m.id); if (p && p[0]) new Image().src = p[0].thumb; }
  };
  setTimeout(() => ('requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 4000 }) : go()), 2500);
}
function matches(m, q) {
  if (!q) return true;
  const hay = [m.abbr, m.alt, m.name, m.trade.join(' '), m.apps.join(' '), m.hook, m.who, String(m.year), FAMILIES[m.family].name].join(' ').toLowerCase();
  return q.split(/\s+/).every(w => hay.includes(w));
}
let navIds = null;   // order of the atlas as currently shown (filter + sort), used for previous/next and swipes
function drawAtlasList() {
  drawAtlasListInner();
  const ids = [...$('#atlasList').querySelectorAll('[data-open]')].map(e => e.dataset.open);
  navIds = ids.length ? ids : null;
}
function drawAtlasListInner() {
  const list = MATERIALS.filter(m => (atlasState.fam === 'all' || m.family === atlasState.fam) && matches(m, atlasState.q));
  const box = $('#atlasList');
  if (!list.length) { box.innerHTML = `<p class="empty">Nothing found for “${esc(atlasState.q)}”.</p>`; return; }
  queueMicrotask(() => hydrate(box));
  const s = atlasState.sort;
  if (s === 'family') {
    box.innerHTML = famOrder.map(f => {
      const ms = list.filter(m => m.family === f); if (!ms.length) return '';
      const F = FAMILIES[f];
      return `<div class="fam-h" style="--c:${F.color}"><h2>${F.name}</h2><span>${ms.length}</span></div><p class="fam-p">${F.blurb}</p><div class="grid">${ms.map(m => tileHTML(m)).join('')}</div>`;
    }).join('');
    return;
  }
  let groups;
  if (s === 'year') {
    const sorted = [...list].sort((a, b) => a.year - b.year);
    const map = new Map();
    for (const m of sorted) { const k = m.year < 1900 ? 'Before 1900' : `${Math.floor(m.year / 10) * 10}s`; if (!map.has(k)) map.set(k, []); map.get(k).push(m); }
    groups = [...map].map(([k, ms]) => [k, '', ms]);
  } else if (s === 'az') {
    groups = [['A–Z', '', [...list].sort((a, b) => a.abbr.localeCompare(b.abbr))]];
  } else {
    groups = [1, 2, 3, 4, 5, 6, 7, null].map(c => [c ? `${c} · ${CODES[c].abbr}` : 'No resin code', c ? CODES[c].name : 'Rubbers, paints, glues and cellulose films', list.filter(m => (m.recycle.code ?? null) === c)]).filter(g => g[2].length);
  }
  box.innerHTML = groups.map(([t, sub, ms]) => `<div class="fam-h" style="--c:var(--ink)"><h2>${esc(t)}</h2><span>${ms.length}</span></div>${sub ? `<p class="fam-p">${esc(sub)}</p>` : ''}<div class="grid">${ms.map(m => tileHTML(m)).join('')}</div>`).join('');
}

// ---------- Detail card ----------
function neighbour(m, dir) {
  const ids = navIds && navIds.includes(m.id) ? navIds : MATERIALS.map(x => x.id);
  const i = ids.indexOf(m.id);
  return byId[ids[(i + dir + ids.length) % ids.length]];
}
const sheet = $('#sheet');
let current = null, recap = null, sheetOpen = false;
function openMaterial(id, push = true) {
  const m = byId[id]; if (!m) return;
  current = m;
  renderSheet(m);
  sheet.scrollTop = 0;
  sheet.classList.add('open');
  if (push && !sheetOpen) history.pushState({ m: id }, '', '#' + id);
  else history.replaceState({ m: id }, '', '#' + id);
  sheetOpen = true;
  renderGallery(m);
  wantPhotos(m.id);
  hydrate(sheet);
  recap = buildRecap(m);
}
function closeSheet(fromPop = false) {
  if (!sheetOpen) return;
  sheetOpen = false; current = null; recap = null;
  sheet.classList.remove('open');
  if (!fromPop) history.back();
}
addEventListener('popstate', e => {
  if (e.state && e.state.m) openMaterial(e.state.m, false);
  else if (sheetOpen) closeSheet(true);
});
addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

function rangeOf(key) {
  const P = PROPS[key];
  const vals = MATERIALS.flatMap(m => { const v = m.props?.[key]; return Array.isArray(v) ? v.filter(isNum) : isNum(v) ? [v] : []; }).filter(x => !P.log || x > 0);
  return [Math.min(...vals), Math.max(...vals)];
}
const NOT_IN_AVG = new Set(['aramid', 'eps', 'pur']);
const inAvg = m => m.family !== 'elastomer' && !NOT_IN_AVG.has(m.id);
const AVG_N = MATERIALS.filter(inAvg).length;
const RANGES = {}, AVG = {};
for (const k of Object.keys(PROPS)) if (PROPS[k].chart) {
  RANGES[k] = rangeOf(k);
  // Average over the solid plastics with a value (rubbers, foams and fibres left out). Geometric mean on log-scale properties.
  const xs = MATERIALS.filter(inAvg).map(m => numOf(m.props?.[k], PROPS[k].log)).filter(x => isFinite(x) && (!PROPS[k].log || x > 0));
  if (xs.length >= 5) AVG[k] = { v: PROPS[k].log ? Math.exp(xs.reduce((a, x) => a + Math.log(x), 0) / xs.length) : xs.reduce((a, x) => a + x, 0) / xs.length, n: xs.length };
}
function barHTML(key, v) {
  const P = PROPS[key]; if (!P.chart) return '';
  const [lo, hi] = RANGES[key];
  const pos = x => { const t = P.log ? (Math.log(x) - Math.log(lo)) / (Math.log(hi) - Math.log(lo)) : (x - lo) / (hi - lo); return Math.max(0, Math.min(1, t)) * 100; };
  const avg = AVG[key] ? `<b style="left:${pos(AVG[key].v)}%"></b>` : '';
  if (isNum(v) && (!P.log || v > 0)) return `<div class="bar">${avg}<i style="left:${pos(v)}%"></i></div>`;
  if (Array.isArray(v) && v.every(isNum) && (!P.log || v[0] > 0)) { const a = pos(v[0]), b = pos(v[1]); return `<div class="bar">${avg}<i style="left:${a}%;width:calc(${b - a}% + 10px)"></i></div>`; }
  return '';
}
const RC = { E: '#1f7a35', G: '#5c8a00', F: '#b38600', P: '#b04a00', D: '#b04a00', X: '#b3261e' };
function ratingsHTML(obj, labels) {
  return `<div class="ratings">${Object.entries(labels).filter(([k]) => obj[k] && obj[k] !== '-').map(([k, t]) => {
    const v = obj[k]; const txt = RATING[v] || v;
    return `<div class="rating"><span>${t}</span><b style="--rc:${RC[v] || 'var(--dim)'}">${esc(txt)}</b></div>`;
  }).join('')}</div>`;
}
function renderSheet(m) {
  const F = FAMILIES[m.family], c = F.color, L = LEVELS[m.recycle.level];
  const [prev, next] = [neighbour(m, -1), neighbour(m, 1)];
  const rows = Object.keys(PROPS).filter(k => m.props && m.props[k] !== undefined).map(k => {
    const P = PROPS[k]; const v = m.props[k];
    const label = k === 'tm' && /amorphous/.test(m.structure) && (isNum(v) || Array.isArray(v)) ? 'Flow / processing range' : P.label;
    const val = typeof v === 'string' ? v : fmtV(v) + (P.unit === '°C' ? ' °C' : P.unit === '%' ? ' %' : '');
    return `<tr><td class="k">${esc(label)}${P.unit && P.unit !== '°C' && P.unit !== '%' ? `<small>${esc(P.unit)}</small>` : ''}</td><td class="b">${barHTML(k, v)}</td><td class="v">${esc(val)}</td></tr>`;
  }).join('');
  const codeColor = m.recycle.code ? L.color : 'var(--muted)';
  const navBtn = (o, cls, label) => `<button data-open="${o.id}" class="${cls}">${slotHTML(o, false)}<span><small>${label}</small><b>${esc(o.abbr)}</b></span></button>`;
  sheet.style.setProperty('--c', c);
  sheet.innerHTML = `
  <div class="sbar" id="sbar">
    <button class="pill" id="closeSheet" aria-label="Back">← Atlas</button>
    <span class="ttl">${esc(m.abbr)}</span><span class="sp"></span>
    <button class="pill accent" id="shareMat">Share ↗</button>
  </div>
  <div class="sheet-in">
    <div class="gallery" id="gallery"></div>
    <div class="d-head">
      <div class="d-fam">${F.name}</div>
      <h2 class="d-name">${esc(m.name)}</h2>
      <div class="d-alt">${esc(m.abbr)}${m.alt && m.alt.toLowerCase() !== m.name.toLowerCase() ? ' · ' + esc(m.alt) : ''}</div>
    </div>
    ${m.trade.length ? `<div class="trade" aria-label="Trade names">${m.trade.map(t => `<span${/\(|Nylon|Polyester|Rayon|Viscose|Celluloid|SMR|Crepe|Ebonite/.test(t) ? ' class="plain"' : ''}>${esc(t)}</span>`).join('')}</div>` : ''}
    <p class="hook">${esc(m.hook)}</p>
    <div class="facts">
      <div class="fact"><small>Born</small><div>${m.year}</div></div>
      <div class="fact"><small>Type</small><div>${esc(m.type)}</div></div>
      <div class="fact wide"><small>Who</small><div>${esc(m.who)}</div></div>
      <div class="fact"><small>Structure</small><div>${esc(m.structure)}</div></div>
      <div class="fact"><small>Looks</small><div>${esc(m.optical)}</div></div>
    </div>
    <div class="dyk"><b>Did you know?</b><p>${esc(m.fact)}</p></div>

    <h3 class="sec">History</h3>
    <p class="prose">${esc(m.history)}</p>

    <h3 class="sec">Where you meet it</h3>
    <div class="apps">${m.apps.map(a => `<span>${esc(a)}</span>`).join('')}</div>

    <h3 class="sec">Recycling</h3>
    <div class="recy">
      <div class="code" style="color:${codeColor}">${codeSVG(m.recycle.code, 60, codeColor, true)}<small>${esc(m.recycle.iso)}</small></div>
      <div>
        <div class="lvl" style="color:${L.color}">${L.name}</div>
        <div class="meter">${[0, 1, 2, 3].map(i => `<i style="${i <= m.recycle.level ? `background:${L.color}` : ''}"></i>`).join('')}</div>
      </div>
      <div class="full">
        <p><b>What to do:</b> ${esc(m.recycle.how)}</p>
        ${m.recycle.becomes && m.recycle.becomes !== '—' ? `<p><b>It becomes:</b> ${esc(m.recycle.becomes)}</p>` : ''}
      </div>
    </div>

    <h3 class="sec">Engineering data</h3>
    <table class="data"><tbody>${rows}</tbody></table>
    ${m.note ? `<p class="note">ⓘ ${esc(m.note)}</p>` : ''}

    ${m.proc ? `<h3 class="sec">Processing</h3>${ratingsHTML(m.proc, { inj: 'Injection moulding', ext: 'Extrusion', blow: 'Blow moulding', therm: 'Thermoforming', paint: 'Painting', glue: 'Gluing', weld: 'Welding' })}
      <p class="note">Pre-drying: <b>${esc(m.proc.dry)}</b></p>` : ''}
    ${m.chem ? `<h3 class="sec">Chemical resistance</h3>${ratingsHTML(m.chem, { bases: 'Bases', acids: 'Acids', solvents: 'Organic solvents', oxid: 'Oxidising agents' })}` : ''}

    <h3 class="sec">Strengths & weaknesses</h3>
    <div class="pc">
      <div><h4 style="color:#1f7a35">＋ Strengths</h4><ul>${m.pros.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
      <div><h4 style="color:#b3261e">－ Weaknesses</h4><ul>${m.cons.map(p => `<li>${esc(p)}</li>`).join('')}</ul></div>
    </div>

    <h3 class="sec">Chemistry</h3>
    <div class="formula">${esc(m.unit)}</div>

    <div class="d-actions">
      <button class="pill accent" id="shareMat2">Share this plastic ↗</button>
      <a class="pill" href="https://en.wikipedia.org/wiki/${encodeURIComponent(m.wiki.replace(/ /g, '_'))}" target="_blank" rel="noopener">Wikipedia ↗</a>
    </div>
    <div class="nb">${navBtn(prev, '', 'Previous')}${navBtn(next, 'r', 'Next')}</div>
  </div>`;
  $('#closeSheet').addEventListener('click', () => closeSheet());
  $('#shareMat').addEventListener('click', share);
  $('#shareMat2').addEventListener('click', share);
}
// Swipe left / right on a card for the next / previous plastic (not on the photos, which swipe on their own)
let sw = null;
sheet.addEventListener('touchstart', e => {
  if (!sheetOpen || e.touches.length !== 1) return;
  const t = e.touches[0];
  if (t.clientX < 24 || t.clientX > innerWidth - 24) return;   // leave the screen edges to the system back gesture
  if (e.target.closest('.gal-track, .formula, .trade, input, select, a')) return;
  sw = { x: t.clientX, y: t.clientY, t: Date.now(), lock: null, el: $('.sheet-in', sheet) };
}, { passive: true });
sheet.addEventListener('touchmove', e => {
  if (!sw) return;
  const t = e.touches[0], dx = t.clientX - sw.x, dy = t.clientY - sw.y;
  if (!sw.lock && Math.hypot(dx, dy) > 10) sw.lock = Math.abs(dx) > Math.abs(dy) * 1.4 ? 'x' : 'y';
  if (sw.lock === 'x' && sw.el) { sw.el.style.transform = `translateX(${dx * 0.45}px)`; sw.el.style.opacity = String(1 - Math.min(Math.abs(dx) / 700, 0.4)); }
}, { passive: true });
function endSwipe(e) {
  if (!sw) return;
  const s0 = sw; sw = null;
  const t = e.changedTouches?.[0], dx = t ? t.clientX - s0.x : 0;
  const reset = () => { if (s0.el) { s0.el.style.transition = 'transform .18s, opacity .18s'; s0.el.style.transform = ''; s0.el.style.opacity = ''; setTimeout(() => { if (s0.el) s0.el.style.transition = ''; }, 200); } };
  if (s0.lock === 'x' && Math.abs(dx) > 70 && Date.now() - s0.t < 900) slideTo(dx < 0 ? 1 : -1, s0.el); else reset();
}
sheet.addEventListener('touchend', endSwipe, { passive: true });
sheet.addEventListener('touchcancel', endSwipe, { passive: true });
function slideTo(dir, el) {
  if (!current) return;
  const next = neighbour(current, dir);
  const out = el ? el.animate([{ transform: el.style.transform || 'none', opacity: el.style.opacity || 1 }, { transform: `translateX(${-dir * 40}%)`, opacity: 0 }], { duration: 140, easing: 'ease-in', fill: 'forwards' }) : null;
  const done = () => {
    openMaterial(next.id);
    const nin = $('.sheet-in', sheet);
    nin?.animate([{ transform: `translateX(${dir * 40}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 180, easing: 'ease-out' });
  };
  if (out) out.onfinish = done; else done();
}
addEventListener('keydown', e => { if (sheetOpen && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) slideTo(e.key === 'ArrowRight' ? 1 : -1); });
sheet.addEventListener('scroll', () => { const b = $('#sbar'); if (b) b.classList.toggle('scrolled', sheet.scrollTop > 260); }, { passive: true });

// Up to two photos of the material, credited; a swatch when there are none (or no signal)
function renderGallery(m) {
  const g = $('#gallery'); if (!g || current !== m) return;
  const pics = cachedPhotos(m.id);
  const swatch = note => `<div class="gal-ph gal-il"><img src="${illusURL(m)}" alt="${esc(illusCaption(m))}"></div><div class="gal-cap">${esc(illusCaption(m))}${note ? `<br>${note}` : ''}</div>`;
  if (!pics) {
    if (!navigator.onLine) { g.innerHTML = swatch('The photo loads next time you are online.'); return; }
    if (photoErr[m.id]) { g.innerHTML = swatch(`Couldn't load the photos (${esc(photoErr[m.id])}). <button class="pill" id="picRetry">Retry</button>`); $('#picRetry').addEventListener('click', () => { delete photoErr[m.id]; renderGallery(m); wantPhotos(m.id); }); return; }
    g.innerHTML = '<div class="gal-ph shimmer"></div>'; return;
  }
  if (!pics.length) { g.innerHTML = swatch('No photo of this plastic found yet.'); return; }
  fetchCredits(m);
  g.innerHTML = `<div class="gal-track" id="galTrack">${pics.map(p => `<div class="gal-item"><img src="${esc(p.big)}" data-small="${esc(p.thumb)}" alt="${esc(p.desc || p.file)}" referrerpolicy="no-referrer"></div>`).join('')}</div>
    ${pics.length > 1 ? `<div class="gal-dots">${pics.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div>` : ''}
    <div class="gal-cap" id="galCap"></div>`;
  const track = $('#galTrack'), cap = $('#galCap'), dots = g.querySelectorAll('.gal-dots i');
  const setCap = i => {
    const p = pics[i]; if (!p) return;
    if (p.local) { cap.hidden = true; dots.forEach((d, j) => d.classList.toggle('on', j === i)); return; }
    const page = 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.file.replace(/ /g, '_'));
    cap.innerHTML = `${esc(p.desc || p.file.replace(/\.[a-z0-9]+$/i, '').replace(/_/g, ' '))}<br><a href="${page}" target="_blank" rel="noopener">${esc(p.by || 'Wikimedia Commons')}${p.lic ? ' · ' + esc(p.lic) : ''}</a>`;
    dots.forEach((d, j) => d.classList.toggle('on', j === i));
  };
  setCap(0);
  track.addEventListener('scroll', () => setCap(Math.round(track.scrollLeft / track.clientWidth)), { passive: true });
  for (const img of track.querySelectorAll('img')) img.addEventListener('error', () => { if (img.dataset.small && img.src !== img.dataset.small) { img.src = img.dataset.small; return; } const it = img.closest('.gal-item'); if (track.children.length > 1) it.remove(); else g.innerHTML = swatch('No photo of this plastic found yet.'); });
}

// ---------- Timeline ----------
function renderTimeline() {
  const items = [
    ...MATERIALS.map(m => ({ y: m.year, m })),
    ...MILESTONES.map(s => ({ y: s.year, s })),
  ].sort((a, b) => a.y - b.y || (a.s ? -1 : 1));
  let dec = null, html = '';
  for (const it of items) {
    const d = it.y < 1900 ? '1800s' : `${Math.floor(it.y / 10) * 10}s`;
    if (d !== dec) { dec = d; html += `<div class="tl-dec">${d}</div>`; }
    if (it.s) html += `<div class="tl-ms"><b>${it.y}</b>${esc(it.s.text)}</div>`;
    else {
      const m = it.m;
      html += `<div class="tl-item" data-open="${m.id}" style="--c:${famColor(m)}">${slotHTML(m, false)}<div><span class="yy">${m.year}</span><h4>${esc(m.name)}</h4><p>${esc(m.who)}</p></div></div>`;
    }
  }
  $('#v-timeline').innerHTML = `<div class="tl">${html}</div>`;
  hydrate($('#v-timeline'));
}

// ---------- Compare (Ashby-style chart) ----------
const chartKeys = Object.keys(PROPS).filter(k => PROPS[k].chart);
const PRESETS = [
  ['Stiffness vs weight', 'rho', 'E'],
  ['Strength vs heat', 'tmax', 'ts'],
  ['Tough or brittle?', 'E', 'el'],
  ['Gas barrier', 'wv', 'o2'],
  ['Fire behaviour', 'tmax', 'loi'],
];
const cmp = { x: store.get('cx', 'rho'), y: store.get('cy', 'E'), fams: new Set(famOrder), sel: null };
if (!PROPS[cmp.x]?.chart) cmp.x = 'rho';
if (!PROPS[cmp.y]?.chart) cmp.y = 'E';
function renderCompare() {
  const opts = sel => chartKeys.map(k => `<option value="${k}"${k === sel ? ' selected' : ''}>${PROPS[k].short} (${PROPS[k].unit})</option>`).join('');
  $('#v-compare').innerHTML = `
    <p class="hint" style="margin-top:0">An <b>Ashby chart</b>, the map engineers use to pick materials. Each bubble is a plastic; its size shows the spread of values.</p>
    <div class="chips" id="presets">${PRESETS.map(([t, x, y]) => `<button class="chip" data-x="${x}" data-y="${y}">${t}</button>`).join('')}</div>
    <div class="ctrls">
      <label>Across (x)<select id="selX">${opts(cmp.x)}</select></label>
      <label>Up (y)<select id="selY">${opts(cmp.y)}</select></label>
    </div>
    <div class="chips" id="cfams">${famOrder.map(f => `<button class="chip on" data-f="${f}" style="--c:${FAMILIES[f].color}"><span class="dot"></span>${FAMILIES[f].short}</button>`).join('')}</div>
    <div class="chartbox" id="chartbox"></div>
    <div id="pick"></div>
    <h3 class="sec" id="rankH"></h3>
    <div class="rank" id="rank"></div>`;
  $('#selX').addEventListener('change', e => { cmp.x = e.target.value; store.set('cx', cmp.x); cmp.sel = null; drawChart(); });
  $('#selY').addEventListener('change', e => { cmp.y = e.target.value; store.set('cy', cmp.y); cmp.sel = null; drawChart(); });
  $('#presets').addEventListener('click', e => {
    const b = e.target.closest('[data-x]'); if (!b) return;
    cmp.x = b.dataset.x; cmp.y = b.dataset.y; $('#selX').value = cmp.x; $('#selY').value = cmp.y;
    store.set('cx', cmp.x); store.set('cy', cmp.y); cmp.sel = null; drawChart();
  });
  $('#cfams').addEventListener('click', e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    const f = b.dataset.f;
    if (cmp.fams.has(f) && cmp.fams.size === famOrder.length) { cmp.fams = new Set([f]); }
    else if (cmp.fams.has(f)) { cmp.fams.delete(f); if (!cmp.fams.size) cmp.fams = new Set(famOrder); }
    else cmp.fams.add(f);
    for (const c of $('#cfams').children) c.classList.toggle('on', cmp.fams.has(c.dataset.f));
    drawChart();
  });
  addEventListener('resize', () => { if (view === 'compare') drawChart(); });
}
function niceTicks(lo, hi, n = 5) {
  const span = hi - lo, step0 = span / n, mag = Math.pow(10, Math.floor(Math.log10(step0)));
  const step = [1, 2, 2.5, 5, 10].map(s => s * mag).find(s => span / s <= n) || mag * 10;
  const out = []; for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(Math.round(v / step) * step);
  return out;
}
function logTicks(lo, hi) {
  const out = []; for (let e = Math.floor(Math.log10(lo)); e <= Math.ceil(Math.log10(hi)); e++) for (const k of [1, 2, 5]) { const v = k * Math.pow(10, e); if (v >= lo * 0.999 && v <= hi * 1.001) out.push(v); }
  return out;
}
function drawChart() {
  const box = $('#chartbox'); if (!box) return;
  const X = PROPS[cmp.x], Y = PROPS[cmp.y];
  const pts = MATERIALS.filter(m => cmp.fams.has(m.family)).map(m => {
    const vx = m.props?.[cmp.x], vy = m.props?.[cmp.y];
    const nx = numOf(vx, X.log), ny = numOf(vy, Y.log);
    if (!isFinite(nx) || !isFinite(ny) || (X.log && nx <= 0) || (Y.log && ny <= 0)) return null;
    return { m, vx, vy, nx, ny, x0: Array.isArray(vx) ? vx[0] : nx, x1: Array.isArray(vx) ? vx[1] : nx, y0: Array.isArray(vy) ? vy[0] : ny, y1: Array.isArray(vy) ? vy[1] : ny };
  }).filter(Boolean);
  const W = Math.max(300, box.clientWidth - 12), H = Math.round(W >= 800 ? Math.max(420, Math.min(W * 0.6, innerHeight - 260)) : Math.min(W * 0.95, 520));
  const ml = 46, mr = 12, mt = 12, mb = 38;
  if (pts.length < 2) { box.innerHTML = `<p class="empty">Not enough data for these two properties.<br>Try another pair or more families.</p>`; drawRank(); $('#pick').innerHTML = ''; return; }
  let xl = Math.min(...pts.map(p => p.x0)), xh = Math.max(...pts.map(p => p.x1));
  let yl = Math.min(...pts.map(p => p.y0)), yh = Math.max(...pts.map(p => p.y1));
  const pad = (lo, hi, log) => log ? [lo / 1.6, hi * 1.6] : [lo - (hi - lo || 1) * 0.08, hi + (hi - lo || 1) * 0.08];
  [xl, xh] = pad(xl, xh, X.log); [yl, yh] = pad(yl, yh, Y.log);
  const sx = v => ml + (X.log ? (Math.log(v) - Math.log(xl)) / (Math.log(xh) - Math.log(xl)) : (v - xl) / (xh - xl)) * (W - ml - mr);
  const sy = v => H - mb - (Y.log ? (Math.log(v) - Math.log(yl)) / (Math.log(yh) - Math.log(yl)) : (v - yl) / (yh - yl)) * (H - mt - mb);
  const xt = X.log ? logTicks(xl, xh) : niceTicks(xl, xh), yt = Y.log ? logTicks(yl, yh) : niceTicks(yl, yh, 6);
  let g = '';
  for (const t of xt) g += `<line x1="${sx(t)}" x2="${sx(t)}" y1="${mt}" y2="${H - mb}" stroke="#e3e7ec" stroke-width="1"/><text x="${sx(t)}" y="${H - mb + 14}" fill="#5f6875" font-size="${W >= 800 ? 13 : 10}" text-anchor="middle">${fmtN(t)}</text>`;
  for (const t of yt) g += `<line x1="${ml}" x2="${W - mr}" y1="${sy(t)}" y2="${sy(t)}" stroke="#e3e7ec" stroke-width="1"/><text x="${ml - 5}" y="${sy(t) + 3}" fill="#5f6875" font-size="${W >= 800 ? 13 : 10}" text-anchor="end">${fmtN(t)}</text>`;
  g += `<text x="${(ml + W - mr) / 2}" y="${H - 6}" fill="#3f4752" font-size="${W >= 800 ? 14 : 11}" text-anchor="middle" font-weight="700">${esc(X.short)} (${esc(X.unit)})${X.log ? ' · log' : ''}</text>`;
  g += `<text transform="translate(11 ${(mt + H - mb) / 2}) rotate(-90)" fill="#3f4752" font-size="${W >= 800 ? 14 : 11}" text-anchor="middle" font-weight="700">${esc(Y.short)} (${esc(Y.unit)})${Y.log ? ' · log' : ''}</text>`;
  // bubbles: big ranges first so small ones stay tappable on top
  const shapes = pts.map(p => {
    const cx = (sx(p.x0) + sx(p.x1)) / 2, cy = (sy(p.y0) + sy(p.y1)) / 2;
    const rx = Math.max(6, Math.abs(sx(p.x1) - sx(p.x0)) / 2), ry = Math.max(6, Math.abs(sy(p.y1) - sy(p.y0)) / 2);
    return { ...p, cx, cy, rx, ry };
  }).sort((a, b) => b.rx * b.ry - a.rx * a.ry);
  let s = '';
  for (const p of shapes) {
    const c = famColor(p.m), on = cmp.sel === p.m.id;
    s += `<g data-pt="${p.m.id}" style="cursor:pointer"><ellipse cx="${p.cx}" cy="${p.cy}" rx="${p.rx}" ry="${p.ry}" fill="${c}" fill-opacity="${on ? .65 : .25}" stroke="${on ? '#0e1116' : c}" stroke-width="${on ? 2.5 : 1.3}"/></g>`;
  }
  // labels: selected first, then small bubbles; skip any label that would overlap one already placed
  const placed = [];
  const order = [...shapes].sort((a, b) => (b.m.id === cmp.sel) - (a.m.id === cmp.sel) || a.rx * a.ry - b.rx * b.ry);
  for (const p of order) {
    const on = cmp.sel === p.m.id, fsz = (on ? 12 : 9.5) * (W >= 800 ? 1.35 : 1), w = p.m.abbr.length * fsz * 0.62 + 4, h = fsz + 3;
    const ly = p.cy - Math.min(p.ry, 40) - 3, box = [p.cx - w / 2, ly - h + 2, p.cx + w / 2, ly + 2];
    if (!on && placed.some(q => box[0] < q[2] && box[2] > q[0] && box[1] < q[3] && box[3] > q[1])) continue;
    placed.push(box);
    s += `<text x="${p.cx}" y="${ly}" fill="${on ? '#0e1116' : famColor(p.m)}" font-size="${fsz}" font-weight="700" text-anchor="middle" pointer-events="none" paint-order="stroke" stroke="#ffffff" stroke-width="3">${esc(p.m.abbr)}</text>`;
  }
  box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(Y.short)} against ${esc(X.short)}"><rect x="0" y="0" width="${W}" height="${H}" fill="transparent" data-bg="1"/>${g}${s}</svg>`;
  box.querySelector('svg').addEventListener('click', e => {
    const gEl = e.target.closest('[data-pt]');
    if (gEl) { cmp.sel = gEl.dataset.pt; drawChart(); return; }
    // tap near a bubble selects the nearest one (fingers are fat)
    const r = e.currentTarget.getBoundingClientRect(), k = W / r.width;
    const px = (e.clientX - r.left) * k, py = (e.clientY - r.top) * k;
    let best = null, bd = 28 * k;
    for (const p of shapes) { const d = Math.hypot(p.cx - px, p.cy - py); if (d < bd) { bd = d; best = p; } }
    cmp.sel = best ? best.m.id : null; drawChart();
  });
  const sel = cmp.sel && byId[cmp.sel];
  $('#pick').innerHTML = sel ? `<div class="pick">${slotHTML(sel, false)}<div style="flex:1;min-width:0"><h4>${esc(sel.name)}</h4><p>${esc(X.short)}: ${esc(fmtV(sel.props[cmp.x]))} ${esc(X.unit)}<br>${esc(Y.short)}: ${esc(fmtV(sel.props[cmp.y]))} ${esc(Y.unit)}</p></div><button class="pill accent" data-open="${sel.id}">Open</button></div>`
    : `<p class="hint">Tap a bubble to see which plastic it is.</p>`;
  if (sel) hydrate($('#pick'));
  drawRank();
}
function drawRank() {
  const Y = PROPS[cmp.y];
  const list = MATERIALS.filter(m => cmp.fams.has(m.family)).map(m => ({ m, v: numOf(m.props?.[cmp.y], Y.log), raw: m.props?.[cmp.y] })).filter(r => isFinite(r.v)).sort((a, b) => b.v - a.v);
  $('#rankH').textContent = `Ranking: ${Y.short}`;
  if (!list.length) { $('#rank').innerHTML = ''; return; }
  const max = Math.max(...list.map(r => r.v)), min = Math.min(...list.map(r => r.v));
  const w = v => Y.log && min > 0 ? 8 + 92 * (Math.log(v) - Math.log(min)) / (Math.log(max) - Math.log(min) || 1) : 8 + 92 * (v - Math.min(0, min)) / ((max - Math.min(0, min)) || 1);
  $('#rank').innerHTML = list.map(r => `<button data-open="${r.m.id}" style="--c:${famColor(r.m)}"><span class="ra">${esc(r.m.abbr)}</span><span class="rb"><i style="width:${w(r.v)}%"></i></span><span class="rv">${esc(fmtV(r.raw))}</span></button>`).join('');
}

// ---------- Recycle ----------
function renderRecycle() {
  const codeCards = [1, 2, 3, 4, 5, 6, 7].map(c => {
    const C = CODES[c], L = LEVELS[C.level];
    const ms = MATERIALS.filter(m => m.recycle.code === c);
    return `<div class="codecard"><div style="color:${L.color}">${codeSVG(c, 64, L.color, true)}</div><div>
      <h4>${esc(C.name)}</h4><div class="lvl" style="color:${L.color};font-size:12.5px">${L.name}</div>
      <p>${esc(C.text)}</p><p><b>Becomes:</b> ${esc(C.becomes)}</p>
      <div class="minis">${ms.map(m => `<button data-open="${m.id}" style="--c:${famColor(m)}">${esc(m.abbr)}</button>`).join('')}</div></div></div>`;
  }).join('');
  const none = MATERIALS.filter(m => m.recycle.code == null);
  $('#v-recycle').innerHTML = `
    <div class="stats">
      <div class="stat"><b>≈431 Mt</b><span>plastics produced worldwide in 2024 (Plastics Europe)</span></div>
      <div class="stat"><b>≈9 %</b><span>of plastic waste actually recycled worldwide; 19 % burnt, ~50 % landfilled (OECD, 2019 data)</span></div>
    </div>

    <h3 class="sec">The two big families</h3>
    <div class="route"><div class="ic">🔁</div><div><h4>Thermoplastics: can be remelted</h4><p>Long chains held together only by weak forces. Heat them and they soften again, so scraps can be reground and remoulded, as long as they have not been degraded by too much heat. PE, PP, PET, PS, PVC, PA, PC…</p></div></div>
    <div class="route"><div class="ic">🔒</div><div><h4>Thermosets: cured for ever</h4><p>Cross-linked into one giant 3D network during moulding. They never melt again, so they cannot be remoulded. Ground up, they can only be used as filler or reinforcement in composites. Bakelite, epoxy, polyester resin, melamine, most polyurethanes, rubber…</p></div></div>

    <h3 class="sec">The resin codes 1–7</h3>
    <p class="prose" style="font-size:14px">The number inside the triangle identifies the resin. It does <b>not</b> mean the item is recyclable where you live.</p>
    <div class="codegrid">${codeCards}
    <div class="codecard"><div style="color:var(--muted)">${codeSVG(null, 64, 'var(--muted)')}</div><div><h4>No code</h4><p>Rubbers, glues, paints, cellulose films and historic plastics carry no resin code.</p><div class="minis">${none.map(m => `<button data-open="${m.id}" style="--c:${famColor(m)}">${esc(m.abbr)}</button>`).join('')}</div></div></div></div>

    <h3 class="sec">Reading the engineer's label</h3>
    <p class="prose" style="font-size:14px">Technical parts carry an ISO 11469 marking moulded in:</p>
    <div class="iso">&gt;PA66-GF30&lt;</div>
    <p class="note">= polyamide 66 with 30 % glass fibre. Also <b>&gt;PC+ABS&lt;</b> (a blend), <b>&gt;PP-T20&lt;</b> (20 % talc), <b>&gt;PE-X&lt;</b> (cross-linked). Dismantlers sort car and electronics parts by it.</p>

    <h3 class="sec">Where plastic waste goes</h3>
    <div class="route"><div class="ic">♻️</div><div><h4>Mechanical recycling</h4><p>Sort, wash, shred, melt, re-pellet. Works best for clean single-polymer streams: PET bottles, HDPE bottles, PP crates. Each cycle shortens the chains a little.</p></div></div>
    <div class="route"><div class="ic">⚗️</div><div><h4>Chemical recycling</h4><p>Break the polymer back into monomers or oil. Clean cases: PMMA unzips to MMA, PA 6 to caprolactam, PET to its building blocks. Pyrolysis turns mixed plastics into an oil, at a large energy cost.</p></div></div>
    <div class="route"><div class="ic">🔥</div><div><h4>Energy recovery</h4><p>Burning in waste-to-energy plants with flue-gas cleaning, making heat and electricity. In Switzerland, combustible waste has not been allowed into landfill since 2000, so non-recycled plastic ends up here.</p></div></div>
    <div class="route"><div class="ic">🌱</div><div><h4>Composting</h4><p>Only for certified compostable materials such as PLA (industrial plants only) and uncoated cellophane. "Bio-based" does not automatically mean compostable.</p></div></div>
    <div class="route"><div class="ic">🌊</div><div><h4>Leakage</h4><p>About 22 % of the world's plastic waste is mismanaged: dumped, burnt in the open or washed into rivers and seas (OECD).</p></div></div>

    <h3 class="sec">Five habits that help</h3>
    <div class="route"><div class="ic">1</div><div><p><b>Empty and rinse lightly.</b> Food leftovers contaminate a whole bale.</p></div></div>
    <div class="route"><div class="ic">2</div><div><p><b>Caps back on bottles</b> (PET bottles with PP or PE caps are separated in the plant by flotation).</p></div></div>
    <div class="route"><div class="ic">3</div><div><p><b>Don't "wish-cycle".</b> A wrong item in the bin costs more than putting it in residual waste.</p></div></div>
    <div class="route"><div class="ic">4</div><div><p><b>Separate layers</b> where you can: a paper sleeve off a plastic pot, a foil lid off a tub.</p></div></div>
    <div class="route"><div class="ic">5</div><div><p><b>Check your local guide.</b> Rules differ from town to town.</p></div></div>

    <h3 class="sec">Sources</h3>
    <p class="src-list">Plastics Europe, "Plastics – the Fast Facts 2025" · OECD, "Global Plastics Outlook" (2022) · ASTM D7611 resin identification codes · ISO 1043 / ISO 11469 · Photos: Wikipedia and Wikimedia Commons contributors.</p>`;
}

// ---------- Quiz ----------
const quiz = { level: null, qs: [], i: 0, score: 0, answered: false, done: false, recap: null };
function renderQuiz() {
  const el = $('#v-quiz');
  if (!quiz.level) {
    el.innerHTML = `<div class="qlevels">${Object.entries(LEVEL_INFO).map(([k, L], i) => {
      const best = store.get('best:' + k, null);
      return `<button class="qlevel" data-lv="${k}"><span class="qdots">${'●'.repeat(i + 1)}${'○'.repeat(2 - i)}</span><b>${L.name}</b><span>${L.blurb}</span><small>${best == null ? '10 questions' : `Best: ${best}/10`}</small></button>`;
    }).join('')}</div>`;
    el.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => startQuiz(b.dataset.lv)));
    return;
  }
  if (quiz.done) {
    const L = LEVEL_INFO[quiz.level], best = store.get('best:' + quiz.level, 0);
    const msg = quiz.score === 10 ? 'Perfect round!' : quiz.score >= 8 ? 'Polymer pro.' : quiz.score >= 5 ? 'Solid result.' : 'Room to grow: browse the atlas and try again.';
    el.innerHTML = `<div class="qend">
      <small>${L.name} quiz</small>
      <div class="qscore">${quiz.score}<span>/10</span></div>
      <p>${msg}${quiz.score >= best && quiz.score > 0 ? ' New best!' : ` Best: ${best}/10`}</p>
      <div class="qact"><button class="pill accent" id="qShare">Share score ↗</button><button class="pill" id="qAgain">Play again</button><button class="pill" id="qLevels">Levels</button></div>
    </div>`;
    $('#qShare').addEventListener('click', shareQuiz);
    $('#qAgain').addEventListener('click', () => startQuiz(quiz.level));
    $('#qLevels').addEventListener('click', () => { quiz.level = null; quiz.done = false; renderQuiz(); });
    return;
  }
  const q = quiz.qs[quiz.i];
  el.innerHTML = `<div class="qhead"><span>${LEVEL_INFO[quiz.level].name}</span><span>${quiz.i + 1} / ${quiz.qs.length}</span><span>Score ${quiz.score}</span></div>
    <div class="qbar"><i style="width:${(quiz.i / quiz.qs.length) * 100}%"></i></div>
    <h3 class="qtext">${esc(q.text)}</h3>
    <div class="qopts">${q.options.map((o, j) => `<button class="qopt" data-j="${j}">${esc(o)}</button>`).join('')}</div>
    <div id="qfb"></div>`;
  el.querySelectorAll('.qopt').forEach(b => b.addEventListener('click', () => answerQuiz(+b.dataset.j)));
}
function startQuiz(level) {
  Object.assign(quiz, { level, qs: makeRound(level), i: 0, score: 0, answered: false, done: false, recap: null });
  renderQuiz(); $('#main').scrollTop = 0;
}
function answerQuiz(j) {
  if (quiz.answered) return;
  quiz.answered = true;
  const q = quiz.qs[quiz.i], ok = q.options[j] === q.correct;
  if (ok) quiz.score++;
  navigator.vibrate?.(ok ? 12 : [20, 40, 20]);
  document.querySelectorAll('.qopt').forEach((b, k) => {
    b.disabled = true;
    if (q.options[k] === q.correct) b.classList.add('right'); else if (k === j) b.classList.add('wrong');
  });
  const last = quiz.i === quiz.qs.length - 1;
  $('#qfb').innerHTML = `<div class="qfb ${ok ? 'ok' : 'no'}"><b>${ok ? 'Correct' : 'Not quite'}</b><p>${esc(q.explain)}</p>
    <div class="qact">${q.open ? `<button class="pill" data-open="${q.open}">Open card</button>` : ''}<button class="pill accent" id="qNext">${last ? 'See score' : 'Next →'}</button></div></div>`;
  $('#qNext').addEventListener('click', () => {
    quiz.answered = false;
    if (last) {
      quiz.done = true;
      const best = store.get('best:' + quiz.level, 0);
      if (quiz.score > best || store.get('best:' + quiz.level, null) == null) store.set('best:' + quiz.level, Math.max(best, quiz.score));
      quiz.recap = buildQuizRecap();
    } else quiz.i++;
    renderQuiz(); $('#main').scrollTop = 0;
  });
  $('#qfb').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
async function buildQuizRecap() {
  try { await Promise.all(['700 80px "Barlow Condensed"', '600 44px "Barlow Condensed"', '500 30px "IBM Plex Mono"', '500 30px Barlow'].map(f => document.fonts.load(f))); } catch {}
  const W = 1080, H = 1080, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), L = LEVEL_INFO[quiz.level];
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
  // a row of specimen swatches across the top, one per family
  Object.values(FAMILIES).forEach((F, i) => { x.fillStyle = F.color; x.fillRect(i * (W / 7), 0, W / 7 + 1, 26); });
  x.fillStyle = '#0b6e66'; x.font = '700 40px "Barlow Condensed", sans-serif'; x.fillText('ATLAS OF PLASTIC · QUIZ', 80, 130);
  x.fillStyle = '#3f4752'; x.font = '600 44px "Barlow Condensed", sans-serif'; x.fillText(`${L.name.toUpperCase()} LEVEL`, 80, 190);
  x.fillStyle = '#0e1116'; x.font = '700 340px "Barlow Condensed", sans-serif'; x.fillText(String(quiz.score), 80, 560);
  const w = x.measureText(String(quiz.score)).width;
  x.fillStyle = '#5f6875'; x.font = '700 150px "Barlow Condensed", sans-serif'; x.fillText('/10', 100 + w, 560);
  x.fillStyle = '#0e1116'; x.font = '500 46px Barlow, sans-serif'; x.fillText(L.blurb + '.', 80, 680);
  x.fillText('Can you beat it?', 80, 750);
  x.fillStyle = '#5f6875'; x.font = '500 30px "IBM Plex Mono", monospace'; x.fillText(APP_URL.replace(/^https?:\/\//, ''), 80, H - 70);
  return new Promise((res, rej) => c.toBlob(b => b ? res(b) : rej(new Error('no blob')), 'image/png'));
}
async function shareQuiz() {
  const text = `I scored ${quiz.score}/10 on the ${LEVEL_INFO[quiz.level].name} plastics quiz in the Atlas of Plastic. Your turn: ${APP_URL}`;
  const blob = quiz.recap ? await quiz.recap.catch(() => null) : null;
  const file = blob && new File([blob], `atlas-of-plastic-quiz-${quiz.level}.png`, { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Atlas of Plastic quiz', text, url: APP_URL });
  } catch (e) { if (e?.name === 'AbortError') return; }
  if (blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `atlas-of-plastic-quiz-${quiz.level}.png`; a.click(); }
  try { await navigator.clipboard.writeText(text); toast('Link copied'); } catch { toast(APP_URL); }
}

// ---------- Sharing ----------
function wrapLines(ctx, text, maxW) {
  const words = text.split(/\s+/), lines = []; let cur = '';
  for (const w of words) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
  if (cur) lines.push(cur); return lines;
}
function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function loadImg(src) {
  return new Promise((res, rej) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.referrerPolicy = 'no-referrer'; const t = setTimeout(() => rej(new Error('timeout')), 5000); i.onload = () => { clearTimeout(t); res(i); }; i.onerror = () => { clearTimeout(t); rej(new Error('img')); }; i.src = src; });
}
async function buildRecap(m) {
  const pics = cachedPhotos(m.id);
  let photo = null;
  if (pics && pics[0]) photo = await loadImg(pics[0].big).catch(() => null);
  if (!photo) photo = await loadImg(illusURL(m)).catch(() => null);
  try { return await drawRecap(m, photo); } catch { return drawRecap(m, null); }   // a photo without CORS taints the canvas: fall back to the swatch
}
async function drawRecap(m, photo) {
  try { await Promise.all(['700 80px "Barlow Condensed"', '600 40px "Barlow Condensed"', '700 60px "IBM Plex Mono"', '400 30px Barlow', '600 30px Barlow'].map(f => document.fonts.load(f))); } catch {}
  const W = 1080, H = 1350, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), col = famColor(m), F = FAMILIES[m.family];
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#0b6e66'; x.font = '700 34px "Barlow Condensed", sans-serif'; x.fillText('ATLAS OF PLASTIC', 80, 110);
  x.fillStyle = col; x.font = '700 26px "IBM Plex Mono", monospace'; x.fillText(F.name.toUpperCase(), 80, 152);
  // photo (or swatch)
  const tx = 80, ty = 200, ts = 340, th = 360;
  x.save(); rrect(x, tx, ty, ts, th, 40); x.clip();
  if (photo) {
    const r = Math.max(ts / photo.width, th / photo.height), w = photo.width * r, h = photo.height * r;
    x.drawImage(photo, tx + (ts - w) / 2, ty + (th - h) / 2, w, h);
  } else {
    const opt = optClass(m);
    x.fillStyle = opt === 'opaque' ? col : '#ffffff'; x.fillRect(tx, ty, ts, th);
    if (opt !== 'opaque') { x.globalAlpha = opt === 'translucent' ? 0.35 : 0.12; x.fillStyle = col; x.fillRect(tx, ty, ts, th); x.globalAlpha = 1; }
    x.fillStyle = opt === 'opaque' ? '#ffffff' : shade(col, -0.25);
    let fs = m.abbr.length > 5 ? 72 : m.abbr.length > 3 ? 92 : 120;
    x.font = `700 ${fs}px "IBM Plex Mono", monospace`; while (x.measureText(m.abbr).width > ts - 50) { fs -= 4; x.font = `700 ${fs}px "IBM Plex Mono", monospace`; }
    x.fillText(m.abbr, tx + 28, ty + th - 40);
  }
  x.restore();
  rrect(x, tx, ty, ts, th, 40); x.lineWidth = 3; x.strokeStyle = 'rgba(0,0,0,0.08)'; x.stroke();
  // names
  x.fillStyle = col; x.font = '700 40px "IBM Plex Mono", monospace'; x.fillText(`${m.abbr}  ·  ${m.year}`, 470, 250);
  x.fillStyle = '#0e1116'; x.font = '700 70px "Barlow Condensed", sans-serif';
  let ny = 330; for (const l of wrapLines(x, m.name.replace(/ \(.*\)$/, ''), W - 470 - 70).slice(0, 4)) { x.fillText(l, 470, ny); ny += 68; }
  if (m.trade.length) { x.fillStyle = '#3f4752'; x.font = '600 30px Barlow, sans-serif'; for (const l of wrapLines(x, 'aka ' + m.trade.slice(0, 4).map(t => t.replace(/ \(.*\)/, '')).join(' · '), W - 470 - 70).slice(0, 3)) { ny += 6; x.fillText(l, 470, ny); ny += 34; } }
  // hook
  let y = Math.max(650, ny + 60);
  x.fillStyle = '#0e1116'; x.font = '600 48px "Barlow Condensed", sans-serif';
  for (const l of wrapLines(x, m.hook, W - 160).slice(0, 4)) { x.fillText(l, 80, y); y += 58; }
  // did you know
  y += 26;
  x.font = '400 32px Barlow, sans-serif';
  const facts = wrapLines(x, m.fact, W - 220).slice(0, Math.max(3, Math.floor((H - 200 - y - 90) / 44)));
  const boxH = 90 + facts.length * 44;
  rrect(x, 80, y, W - 160, boxH, 30); x.fillStyle = '#ffffff'; x.fill(); x.lineWidth = 3; x.strokeStyle = col; x.stroke();
  x.fillStyle = col; x.font = '700 26px "IBM Plex Mono", monospace'; x.fillText('DID YOU KNOW?', 112, y + 54);
  x.fillStyle = '#0e1116'; x.font = '400 32px Barlow, sans-serif';
  facts.forEach((l, i) => x.fillText(l, 112, y + 102 + i * 44));
  // footer
  const fy = H - 120;
  if (m.recycle.code) {
    const L = LEVELS[m.recycle.level]; x.strokeStyle = L.color; x.lineWidth = 7; x.lineJoin = 'round';
    x.beginPath(); x.moveTo(140, fy - 48); x.lineTo(180, fy + 22); x.lineTo(100, fy + 22); x.closePath(); x.stroke();
    x.fillStyle = L.color; x.font = '700 40px "IBM Plex Mono", monospace'; x.textAlign = 'center'; x.fillText(String(m.recycle.code), 140, fy + 12); x.textAlign = 'left';
    x.font = '600 28px Barlow, sans-serif'; x.fillText(L.name, 210, fy);
  }
  x.fillStyle = '#5f6875'; x.font = '500 26px "IBM Plex Mono", monospace';
  x.fillText(APP_URL.replace(/^https?:\/\//, '') + '#' + m.id, 80, H - 50);
  return new Promise((res, rej) => { try { c.toBlob(b => b ? res(b) : rej(new Error('no blob')), 'image/png'); } catch (e) { rej(e); } });
}
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const t = f < 0 ? 0 : 255, p = Math.abs(f);
  r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
  return `rgb(${r},${g},${b})`;
}
async function share() {
  const m = current;
  const link = m ? APP_URL + '#' + m.id : APP_URL;
  const text = m
    ? `${m.abbr} = ${m.name.replace(/ \(.*\)$/, '')}${m.trade[0] ? ` (aka ${m.trade[0].replace(/ \(.*\)/, '')})` : ''}. ${m.fact.split('. ')[0].replace(/\.$/, '')}. More in the Atlas of Plastic: ${link}`
    : `The Atlas of Plastic: 50 polymers, their history, uses, trade names and how to recycle each one. ${link}`;
  const blob = m && recap ? await recap.catch(() => null) : null;
  const file = blob && new File([blob], `atlas-of-plastic-${m.id}.png`, { type: 'image/png' });
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Atlas of Plastic', text, url: link });
  } catch (e) { if (e?.name === 'AbortError') return; }
  if (blob) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `atlas-of-plastic-${m.id}.png`; a.click(); }
  try { await navigator.clipboard.writeText(text); toast('Link copied'); } catch { toast(link); }
}
$('#shareApp').addEventListener('click', () => (view === 'quiz' && quiz.done && !sheetOpen ? shareQuiz() : share()));

// ---------- start ----------
const startId = location.hash.slice(1);
showView(VIEWS.includes(store.get('view')) ? store.get('view') : 'atlas');
if (byId[startId]) { history.replaceState(null, '', location.pathname); openMaterial(startId); }
window.appStarted = true;   // tells the boot watchdog in index.html that the code loaded
