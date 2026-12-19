'use strict';
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

const APP = 'dizionario-ai';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = s => document.querySelector(s);
const vista = $('#vista'), q = $('#q');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
// apostrofi e virgolette tipografici
const tip = s => esc(String(s).replace(/(^|[\s(«“])'(?=[^\s'])(?!n |ndr)/g, '$1‘').replace(/'/g, '’').replace(/(^|[\s(])"(?=\S)/g, '$1“').replace(/"/g, '”'));
const num = n => n.toLocaleString('it-CH').replace(/[’']/g, '.');
const casa = new URL('./', location.href).href.replace(/[?#].*$/, '');
const link = w => '#/v/' + encodeURIComponent(w);

/* ---------- dati ---------- */
let W = [], N = [], FL = [], PO = [], RI = [], ricche = new Map(), listaRicche = [];
const blocchi = new Map();
async function avvia() {
  const [a, b] = await Promise.all([testo(DATI.indice[0]), testo(DATI.ricche_f[0])]);
  for (const r of a.split('\n')) { const p = r.split('\t'); W.push(p[0]); FL.push(+p[1]); PO.push(+p[2]); RI.push(+p[3]); }
  N = W.map(norma);
  for (const l of b.split('\n')) { const v = JSON.parse(l); ricche.set(v[0], v); }
  listaRicche = W.filter((w, i) => FL[i] & 128 && ricche.has(w));   // solo voci ricche comuni, non volgari né nomi propri
}
function primo(n) { let a = 0, b = N.length; while (a < b) { const m = (a + b) >> 1; N[m] < n ? a = m + 1 : b = m; } return a; }
function trova(w) {                        // indice del lemma, o -1
  const n = norma(w); let alt = -1, i = primo(n); if (!n) return W.indexOf(w);   // «ß», «-» e simili
  for (; i < N.length && N[i] === n; i++) { if (W[i] === w) return i; if (alt < 0 || W[i] === w.toLowerCase()) alt = i; }
  return alt;
}
async function voce(i) {
  return FL[i] & 1 ? ricche.get(W[i]) : rigaDati(i);
}
async function rigaDati(i) {
  const b = Math.floor(i / DATI.blocco);
  if (!blocchi.has(b)) { if (blocchi.size > 4) blocchi.delete(blocchi.keys().next().value); blocchi.set(b, testo(DATI.voci[b][0]).then(t => t.split('\n'))); }
  try { return JSON.parse((await blocchi.get(b))[i % DATI.blocco]); } catch (e) { blocchi.delete(b); throw e; }
}
/* worker */
let lav, nid = 0; const attese = new Map();
function chiedi(fai, dato, passo) {
  if (!lav) {
    lav = new Worker('worker.js');
    lav.onmessage = e => { const m = e.data, a = attese.get(m.id); if (!a) return; if ('passo' in m) return a.passo && a.passo(m.passo); attese.delete(m.id); m.errore ? a.no(new Error(m.errore)) : a.si(m.r); };
    lav.onerror = () => { for (const a of attese.values()) a.no(new Error('worker')); attese.clear(); lav = null; };
  }
  return new Promise((si, no) => { const id = ++nid; attese.set(id, { si, no, passo }); lav.postMessage({ id, fai, dato }); });
}

/* ---------- copia offline ---------- */
let offline = { fatto: 0, tot: DATI.tot, stato: 'attesa' };
async function scaricaTutto() {
  const c = await scatola(); if (!c) { offline.stato = 'no'; return mostraOffline(); }
  const tutti = [DATI.indice, DATI.forme, DATI.ricche_f, ...DATI.voci];
  offline.stato = 'corso'; offline.fatto = 0;
  const coda = tutti.slice(); let err = 0;
  const uno = async () => { for (let f; (f = coda.shift());) { try { const u = 'dati/' + f[0]; if (!await c.match(u)) { const r = await fetch(u); if (!r.ok) throw 0; await c.put(u, r); } offline.fatto += f[1]; } catch { err++; } mostraOffline(); } };
  await Promise.all([uno(), uno(), uno(), uno()]);
  offline.stato = err ? 'errore' : 'pronto'; mostraOffline();
  if (!err) {
    const buoni = new Set(tutti.map(f => f[0]));
    for (const r of await c.keys()) if (!buoni.has(r.url.split('/').pop()) || !r.url.startsWith(new URL('dati/', location.href.split('#')[0]).href)) c.delete(r);
    navigator.storage?.persist?.().catch(() => {});
  }
}
function mostraOffline() {
  const e = $('#offline'); if (!e) return;
  const mb = n => (n / 1e6).toFixed(1).replace('.', ',');
  if (offline.stato === 'pronto') e.innerHTML = `<p class="tenue piccolo">Pronto per l’uso senza internet: ${num(DATI.stat.lemmi)} lemmi salvati sul telefono.</p>`;
  else if (offline.stato === 'errore') e.innerHTML = `<p class="piccolo">Download interrotto a ${mb(offline.fatto)} di ${mb(offline.tot)} MB.</p><button class="btn chiaro mt" id="riprova">Riprendi il download</button>`;
  else if (offline.stato === 'no') e.innerHTML = '<p class="tenue piccolo">Questo browser non permette di salvare il dizionario per l’uso offline.</p>';
  else e.innerHTML = `<p class="piccolo">Salvo il dizionario per l’uso offline: ${mb(offline.fatto)} di ${mb(offline.tot)} MB</p><div class="barretta"><i style="width:${100 * offline.fatto / offline.tot}%"></i></div>`;
  const r = $('#riprova'); if (r) r.onclick = scaricaTutto;
}

/* ---------- pagine ---------- */
const riga = (i, nota) => `<li><a href="${link(W[i])}"><b class="${FL[i] & 1 ? 'ricca' : ''}">${esc(W[i])}</b><small>${nota ?? esc(DATI.pos[PO[i]] || '')}</small></a></li>`;
const senzaTag = s => s.replace(/^[a-z]/, c => c.toUpperCase());

function paginaCasa() {
  const g = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), w = listaRicche[(g * 73) % listaRicche.length], v = ricche.get(w);
  const rec = store.get('recenti', []).slice(0, 6);
  vista.innerHTML = `
    <a class="foglio giorno" href="${link(w)}"><h2 class="tenue">Parola del giorno</h2><p class="parola">${esc(w)}</p><p class="def">${tip(v[3][0][1][0][1])}</p></a>
    <div class="lancio mt"><button class="btn" id="lancia">Scuoti la parola</button>
      <label><input type="checkbox" id="soloRicche" ${store.get('soloRicche', false) ? 'checked' : ''}> Pesca solo tra le ${num(listaRicche.length)} voci ricche comuni</label></div>
    <div id="offline" class="mt"></div>
    ${rec.length ? `<h2 class="mt">Ultime parole cercate</h2><ul class="elenco" style="margin-top:8px">${rec.map(trova).filter(i => i >= 0).map(i => riga(i)).join('')}</ul>` : ''}
    <h2 class="mt">Sfoglia il dizionario</h2>
    <div class="lettere">${[...'abcdefghijklmnopqrstuvwxyz'].map(l => `<a href="#/sfoglia/${l}">${l.toUpperCase()}</a>`).join('')}</div>`;
  $('#lancia').onclick = pesca;
  $('#soloRicche').onchange = e => store.set('soloRicche', e.target.checked);
  mostraOffline();
}
let nric = 0;
async function paginaCerca(s) {
  const io = ++nric, n = norma(s); if (!n) return paginaCasa();
  const r = [], esatti = []; for (let i = primo(n); i < N.length && N[i].startsWith(n); i++) (N[i] === n ? esatti : r).push(i);
  esatti.sort((a, b) => RI[b] - RI[a]);
  // prima le voci più ampie, poi l'ordine alfabetico
  const scelti = n.length > 1 && r.length > 8 ? [...r].sort((a, b) => RI[b] - RI[a] || N[a].length - N[b].length).slice(0, 5).filter(i => RI[i] > 3) : [];
  const tutti = [...esatti, ...scelti], resto = r.filter(i => !scelti.includes(i)).slice(0, 60), ul = L => `<ul class="elenco">${L.map(i => riga(i)).join('')}</ul>`;
  vista.innerHTML = `<div id="fl"></div>${tutti.length ? ul(tutti) : ''}${resto.length ? (tutti.length ? '<p class="sopra mt">In ordine alfabetico</p>' : '') + ul(resto) : ''}${tutti.length || resto.length ? '' : '<div id="vuoto"></div>'}`;
  vista.scrollTop = 0;
  let f = []; try { f = await chiedi('forma', s); } catch {}
  if (io !== nric) return;
  f = f.filter(x => !esatti.includes(x[0]) || norma(x[1]) !== N[x[0]]);
  if (f.length) $('#fl').innerHTML = `<p class="sopra">«${esc(f[0][1])}» è una forma di</p><ul class="elenco" style="margin-bottom:18px">${f.map(x => riga(x[0], esc(x[2].map(nomeForma).filter(Boolean).slice(0, 2).join('; ')))).join('')}</ul>`;
  if (!tutti.length && !resto.length && !f.length) {
    const s2 = simili(n);
    $('#vuoto').innerHTML = `<p class="foglio">Nessun lemma per «${esc(s)}».${s2.length ? ' Forse cercavi:' : ' Controlla come è scritto, oppure prova con meno lettere.'}</p>${s2.length ? `<ul class="elenco mt">${s2.map(i => riga(i)).join('')}</ul>` : ''}`;
  }
}
function distanza(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return 9;
  let p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const c = [i]; let m = i; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); m = Math.min(m, c[j]); } if (m > max) return 9; p = c; }
  return p[b.length];
}
function simili(n) { const r = []; for (let i = 0; i < N.length; i++) { const d = distanza(n, N[i], 2); if (d < 3) r.push([d + (N[i][0] !== n[0]) * .5 - (FL[i] & 1) * .2, i]); } return r.sort((a, b) => a[0] - b[0]).slice(0, 8).map(x => x[1]); }

/* ---------- voce ---------- */
const FONTI = { p: 'parola aggiunta da Paolo', w: 'Wikizionario', i: 'ItalWordNet', m: 'MultiWordNet', a: 'voce redatta dall’AI', r: 'definizione ricavata dalla formazione della parola', s: 'definizione ricavata dai sinonimi o dal nome scientifico' };
const PERS = ['io', 'tu', 'lui, lei', 'noi', 'voi', 'loro'];
const TEMPI = { ip: 'Indicativo presente', ii: 'Indicativo imperfetto', ir: 'Passato remoto', if: 'Indicativo futuro', cp: 'Congiuntivo presente', ci: 'Congiuntivo imperfetto', dp: 'Condizionale presente', im: 'Imperativo' };
const ALTRE = { en: 'con pronome unito', ge: 'gerundio', pr: 'participio presente', prp: 'participio presente plurale', pp: 'participio passato', ppf: 'participio passato femminile', ppp: 'participio passato plurale', ppfp: 'participio passato femminile plurale', p: 'plurale', f: 'femminile', fp: 'femminile plurale' };
const ORD = ['1ª sing.', '2ª sing.', '3ª sing.', '1ª plur.', '2ª plur.', '3ª plur.'];
const nomeForma = c => ALTRE[c] || (TEMPI[c.slice(0, 2)] ? ORD[+c[2] - 1] + ' ' + TEMPI[c.slice(0, 2)].toLowerCase() : '');
const parolaLink = x => { const p = x.replace(/\s*\(.*?\)/g, '').trim(), i = trova(p); return i >= 0 && W[i].toLowerCase() === p.toLowerCase() ? `<a href="${link(W[i])}">${tip(x)}</a>` : tip(x); };

/* Le fonti di una voce. a: AI, u: fonti aperte unite, w i m: una fonte sola */
const SCELTE = { a: 'AI', u: 'Insieme', w: 'Wikizionario', i: 'ItalWordNet', m: 'MultiWordNet' };
let fonteScelta = '';                       // resta da una voce all'altra, fino alla chiusura dell'app
function fontiDi(i) {
  const f = ['w', 'i', 'm'].filter((_, k) => FL[i] & 16 << k), p = FL[i] & 1 ? 'a' : 'u';
  return [p, ...f];
}
function separa(v, x) {                     // la voce com'è in ciascuna fonte, nello stesso formato delle altre
  const o = {}, fa = (f, g, et, sin, con) => o[f] = [v[0], v[1], v[2], g, et, sin, con, f];
  if (Array.isArray(x.w)) fa('w', ...x.w);
  else if ('w' in x) fa('w', v[3].map(g => [g[0], g[1].filter(s => !s[3])]).filter(g => g[1].length), v[4], x.w ? v[5] : [], v[6]);
  for (const f of ['i', 'm']) if (x[f]) fa(f, x[f][0], [], x[f][1], []);
  return o;
}
function contenuto(v) {
  const [, , , gruppi, et, sin, con, fonti, sec, modi, fam] = v, ai = fonti === 'a';
  const rinvio = !ai && (et[0] || '').match(/^Vedi ([a-zàèéìòù]+)$/); let k = 0; const tot = gruppi.reduce((a, g) => a + g[1].length, 0);
  const senso = s => { k++; const mista = fonti.length > 1 && tot > 1 && s[3] && s[3] !== 'a';
    return `<li>${tot > 1 ? `<span class="n">${k}</span>` : ''}${s[0].length ? `<span class="tag">${s[0].map(tip).join(', ')}</span> ` : ''}${tip(senzaTag(s[1]))}${s[2].length ? `: <span class="es">${s[2].map(tip).join('; ')}</span>` : ''}${mista ? ` <span class="fonte">${FONTI[s[3]]}</span>` : ''}</li>`; };
  const coppie = L => L.map(x => `<p>${/^\d+$/.test(x[0]) ? `<span class="n">${x[0]}</span>` : x[0] ? `<span class="tag">${tip(x[0])}</span> ` : ''}${x[1].map(parolaLink).join(', ')}</p>`).join('');
  return `${gruppi.map(g => `${rinvio && !tot ? '' : `<p class="cat">${tip(g[0])}</p>`}${g[1].length ? `<ol class="sensi ${tot > 1 ? '' : 'solo'}">${g[1].map(senso).join('')}</ol>` : ''}`).join('')}
    ${tot ? '' : rinvio ? `<p class="sensi" style="margin-top:10px;font:400 19px/1.5 var(--testo)">Vedi ${parolaLink(rinvio[1])}</p>` : `<p class="sensi tenue" style="margin-top:10px">Definizione non disponibile.${sin.length ? ' Dai sinonimi qui sotto si ricava il significato.' : ''}</p>`}
    ${modi?.length ? `<section class="sez"><h2>Modi di dire</h2><ul class="modi">${modi.map(m => `<li><b>${tip(m[0])}</b>, ${tip(m[1])}</li>`).join('')}</ul></section>` : ''}
    ${et.length && !(rinvio && !tot) ? `<section class="sez"><h2>Storia della parola</h2>${(ai ? [et] : et).map(e => `<p>${tip(e)}</p>`).join('')}${sec ? `<p class="tenue">Prima attestazione: ${esc(sec)}</p>` : ''}</section>` : ''}
    ${sin.length || con.length ? `<section class="sez sc">${sin.length ? `<h2>Sinonimi</h2>${coppie(sin)}` : ''}${con.length ? `<h2 class="${sin.length ? 'mt' : ''}">Contrari</h2>${coppie(con)}` : ''}</section>` : ''}
    ${fam?.length ? `<section class="sez"><h2>Della stessa famiglia</h2><p class="fam">${fam.map(parolaLink).join(', ')}</p></section>` : ''}`;
}
async function paginaVoce(w, scossa) {
  const i = trova(w), io = ++nric;
  if (i < 0) { vista.innerHTML = `<p class="foglio">«${esc(w)}» non è nel dizionario.</p>`; return; }
  let v; try { v = await voce(i); } catch { if (io === nric) vista.innerHTML = '<p class="foglio">Questa pagina del dizionario non è ancora sul telefono. Collegati a internet per completare il download.</p>'; return; }
  if (io !== nric) return;
  const [lem, sill, ipa] = v, scelte = fontiDi(i), prima = scelte[0]; let aperte = null, mia = scelte.includes(fonteScelta) ? fonteScelta : prima;
  const carica = async () => aperte ||= separa(v, FL[i] & 1 ? (await rigaDati(i))[1] : v[11]);
  if (mia !== prima) { try { await carica(); } catch { mia = prima; } if (io !== nric) return; }
  const lettere = [...lem].map((c, n) => c === ' ' ? ' ' : `<i style="--n:${Math.min(n, 16)};--r:${(n * 47) % 70 - 35}deg">${esc(c)}</i>`).join('');
  vista.innerHTML = `
  <article class="voce ${scossa ? 'scossa' : ''}" lang="it">
    <h1 aria-label="${esc(lem)}">${scossa ? lettere : esc(lem)}</h1>
    <p class="riga1">${sill ? `<b>[${esc(sill)}]</b> ` : ''}${ipa ? `<span class="tenue">/${esc(ipa)}/</span> ` : ''}</p><p class="riga1 tenue" id="plur" hidden></p>
    <div class="azioni"><button id="salva" aria-pressed="false"></button><button id="condividi">Condividi ↗</button></div>
    <div id="corpo"></div>
    <section class="sez" id="flex" hidden><details><summary></summary><div class="coniuga"></div></details></section>
    ${scelte.length > 1 ? `<fieldset class="gruppo fonti"><legend>Fonte</legend><div class="fila">${scelte.map(f => `<label><input type="radio" name="fonte" value="${f}" ${f === mia ? 'checked' : ''}>${SCELTE[f]}</label>`).join('')}</div></fieldset>` : `<p class="sez nota">Fonte: ${scelte[0] === 'a' ? 'AI' : [...v[7]].map(f => FONTI[f]).filter(Boolean).join(', ') || 'Wikizionario'}.</p>`}
  </article>
  <nav class="gira" aria-label="Lemmi vicini">${i ? `<a href="${link(W[i - 1])}">‹ ${esc(W[i - 1])}</a>` : '<span></span>'}${i < W.length - 1 ? `<a href="${link(W[i + 1])}">${esc(W[i + 1])} ›</a>` : ''}</nav>`;
  vista.scrollTop = 0;
  const bs = $('#salva'), agg = () => { const s = store.get('salvate', []).includes(lem); bs.textContent = s ? 'Salvata ✓' : 'Salva'; bs.className = s ? 'si' : ''; bs.setAttribute('aria-pressed', s); };
  agg(); bs.onclick = () => { const s = store.get('salvate', []); store.set('salvate', s.includes(lem) ? s.filter(x => x !== lem) : [lem, ...s]); agg(); };
  let cv = v;
  const disegna = () => {
    cv = mia === prima ? v : aperte[mia];
    $('#corpo').innerHTML = contenuto(cv);
    figura = immagine(cv).catch(() => null);
  };
  disegna(); $('#condividi').onclick = () => condividi(cv);
  for (const r of vista.querySelectorAll('.fonti input')) r.onchange = async () => {
    try { if (r.value !== prima) await carica(); } catch { vista.querySelector(`.fonti [value=${mia}]`).checked = true; return avviso('Le altre fonti non sono ancora salvate. Collegati a internet.'); }
    if (io !== nric || !r.checked) return;
    mia = fonteScelta = r.value; disegna(); vista.scrollTop = 0;   // si rilegge dalla definizione
  };
  $('#corpo').onclick = toccaParola;
  vista.querySelector('.gira').onclick = e => {
    const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button) return;
    e.preventDefault(); const d = a === a.parentElement.firstElementChild ? -1 : 1; verso = d; lemmaQui = i + d; location.replace(a.getAttribute('href'));
  };
  lemmaQui = i; if (verso) { for (const e of vista.children) e.classList.add(verso > 0 ? 'daDestra' : 'daSinistra'); verso = 0; }   // sfogliando non si riempiono le «ultime cercate»
  else store.set('recenti', [lem, ...store.get('recenti', []).filter(x => x !== lem)].slice(0, 30));
  chiedi('flessione', i).then(F => { if (io === nric) mostraForme(F, lem); }).catch(() => {});
}
/* col dito, a sinistra la parola successiva, a destra la precedente */
let lemmaQui = -1, verso = 0;
{
  let x0 = null, y0, t0, dx, dir;
  const sposta = (x, tempo) => { for (const e of vista.children) { e.style.transition = tempo ? `transform ${tempo}ms ease-out` : 'none'; e.style.transform = x ? `translateX(${x}px)` : ''; } };
  vista.addEventListener('touchstart', e => {
    x0 = null; dir = ''; dx = 0; const t = e.touches[0];
    // ai bordi dello schermo comanda il gesto «indietro» del telefono
    if (e.touches.length > 1 || !$('#vista>.voce') || visualViewport?.scale > 1.02 || t.clientX < 24 || t.clientX > innerWidth - 24) return;
    x0 = t.clientX; y0 = t.clientY; t0 = e.timeStamp;
  }, { passive: true });
  vista.addEventListener('touchmove', e => {
    if (x0 === null) return; if (e.touches.length > 1) { if (dir) sposta(0, 150); x0 = null; return; }
    dx = e.touches[0].clientX - x0; const dy = e.touches[0].clientY - y0;
    if (!dir) { if (Math.hypot(dx, dy) < 10) return; if (Math.abs(dx) < Math.abs(dy) * 1.4 || String(getSelection())) { x0 = null; return; } dir = 'x'; }
    if (e.cancelable) e.preventDefault();
    sposta(lemmaQui + (dx < 0 ? 1 : -1) in W ? dx : dx / 4, 0);
  }, { passive: false });
  const fine = e => {
    if (x0 === null || !dir) return; x0 = null; const d = dx < 0 ? 1 : -1, j = lemmaQui + d, v = Math.abs(dx) / Math.max(1, e.timeStamp - t0);
    if (e.type !== 'touchend' || !(j in W) || !(Math.abs(dx) > innerWidth * .28 || Math.abs(dx) > 40 && v > .35)) return sposta(0, 150);
    const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches; if (!calmo) sposta(-d * innerWidth, 130);
    // si sostituisce la pagina: «indietro» riporta a dove si era prima di sfogliare
    setTimeout(() => { verso = d; location.replace(link(W[j])); }, calmo ? 0 : 130);
  };
  vista.addEventListener('touchend', fine); vista.addEventListener('touchcancel', fine);
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || !$('#vista>.voce') || e.target.closest?.('input,textarea,select,dialog')) return;
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (!d) return;
    const j = lemmaQui + d; if (!(j in W)) return;
    e.preventDefault(); verso = d; lemmaQui = j; location.replace(link(W[j]));
  });
}
function mostraForme(F, lem) {
  if (!F.length) return; const per = {}; for (const [f, c] of F) (per[c] ||= new Set()).add(f);
  const uni = c => per[c] ? [...per[c]].map(esc).join(' / ') : '';
  const verbo = Object.keys(per).some(c => TEMPI[c.slice(0, 2)] && c.length === 3);
  if (!verbo) { const p = []; for (const c of ['f', 'p', 'fp']) if (uni(c)) p.push(`${{ f: 'f.', p: 'pl.', fp: 'f. pl.' }[c]} ${uni(c)}`); if (p.length) { $('#plur').innerHTML = p.join(', '); $('#plur').hidden = false; } return; }
  let h = ''; const inf = ['ge', 'pr', 'pp'].filter(c => per[c]).map(c => `<div><span style="min-width:150px">${ALTRE[c]}</span>${uni(c)}</div>`).join('');
  if (inf) h += `<section style="grid-column:1/-1"><h3>Modi non finiti</h3>${inf}</section>`;
  for (const t in TEMPI) { const r = PERS.map((p, n) => per[t + (n + 1)] ? `<div><span>${p}</span>${uni(t + (n + 1))}</div>` : '').join(''); if (r) h += `<section><h3>${TEMPI[t]}</h3>${r}</section>`; }
  $('#flex').hidden = false; $('#flex summary').textContent = `Coniugazione di ${lem}`; $('#flex .coniuga').innerHTML = h;
}
/* tocca una parola qualsiasi del testo per aprirla */
let chiudiApri;
async function toccaParola(e) {
  if (e.target.closest('a,button') || String(getSelection())) return;
  let nodo, pos; const x = e.clientX, y = e.clientY;
  if (document.caretPositionFromPoint) { const c = document.caretPositionFromPoint(x, y); nodo = c?.offsetNode; pos = c?.offset; }
  else if (document.caretRangeFromPoint) { const c = document.caretRangeFromPoint(x, y); nodo = c?.startContainer; pos = c?.startOffset; }
  if (!nodo || nodo.nodeType !== 3) return;
  const t = nodo.data, L = /[A-Za-zÀ-ÿ]/; let a = pos, b = pos; while (a > 0 && L.test(t[a - 1])) a--; while (b < t.length && L.test(t[b])) b++;
  const p = t.slice(a, b); if (p.length < 2) return;
  let i = trova(p); if (i >= 0 && W[i].toLowerCase() !== p.toLowerCase()) i = -1;
  if (i < 0 || !(FL[i] & 2)) { const f = await chiedi('forma', p).catch(() => []); if (f.length) i = f[0][0]; }
  if (i < 0) return;
  const o = $('#apri'); o.innerHTML = `<a href="${link(W[i])}">Apri «${esc(W[i])}»</a>`; o.hidden = false; clearTimeout(chiudiApri); chiudiApri = setTimeout(() => o.hidden = true, 3500);
}

/* ---------- salvate e info ---------- */
function paginaSalvate() {
  const s = store.get('salvate', []).map(trova).filter(i => i >= 0);
  vista.innerHTML = s.length ? `<p class="sopra">${s.length === 1 ? 'Una parola salvata' : s.length + ' parole salvate'}</p><ul class="elenco">${s.map(i => riga(i)).join('')}</ul>` : '<p class="foglio">Qui trovi le parole che salvi. Apri un lemma e tocca «Salva».</p>';
}
function paginaInfo() {
  const s = DATI.stat, p = n => Math.round(100 * n / s.lemmi) + '%';
  vista.innerHTML = `<div class="foglio info"><h2>Che cosa c’è dentro</h2>
  <p>${num(s.lemmi)} lemmi e ${num(s.definizioni)} definizioni. Il ${p(s.con_def)} dei lemmi ha almeno una definizione, il ${p(s.etim)} l’etimologia, il ${p(s.sin)} i sinonimi.</p>
  <p>Le ${num(DATI.ricche)} voci ricche sono scritte dall’AI (le riconosci dal pallino <span class="ricca"></span> negli elenchi): comprendono oltre 4.000 parole fra le più usate dell’italiano, 200 latinismi e tutte le voci in cui mancava una definizione nelle fonti libere. Le altre vengono da dizionari liberi e possono essere incomplete.</p>
  <p>Altre ${num(s.ricavate)} definizioni sono ricavate in automatico, dalla formazione della parola o dai sinonimi. Ogni voce dice da dove viene.${s.lemmi - s.con_def ? ` Restano senza definizione ${num(s.lemmi - s.con_def)} lemmi.` : ' Ogni lemma del dizionario ha almeno una definizione.'}</p></div>
  <div class="foglio info mt"><h2>Come si usa</h2><ul><li>Scrivi anche una forma coniugata o un plurale: «andai» porta ad andare.</li><li>Tocca una parola dentro una definizione per aprirla.</li><li>Dentro una voce, sul telefono scorri il dito (e al computer usa le frecce sinistra e destra) per passare alla parola precedente o successiva.</li><li>Con «Fonte» passi dalla voce dell’AI a quelle di Wikizionario, ItalWordNet e MultiWordNet. ${num(s.confronto)} voci ricche su ${num(DATI.ricche)} hanno anche una fonte aperta.</li><li>Scuoti il telefono, o tocca «Scuoti», per una parola a caso.</li><li>«Sfoglia» apre il dizionario come un libro. Sul telefono si gira pagina con il dito e si salta a una lettera dal bordo destro. Al computer si usano le frecce o la rotellina; se scrivi, il libro si apre alla parola.</li></ul><div id="offline" class="mt"></div></div>
  <div class="foglio info mt"><h2>Limiti</h2><p>Etimologie e secoli di prima attestazione delle voci scritte dall’AI non sono stati controllati da un lessicografo. Per un uso scolastico o professionale confrontali con un dizionario a stampa.</p></div>
  ${$('#fonti').innerHTML}
  <div class="foglio info mt"><p><button class="btn chiaro" id="condApp">Condividi il dizionario ↗</button></p></div>`;
  mostraOffline(); $('#condApp').onclick = () => condividi(null);
}

/* ---------- impostazioni ---------- */
function paginaImpostazioni() {
  const A = ASPETTO, a = A.ora, radio = (n, v, s) => `<input type="radio" name="${n}" value="${esc(v)}" ${String(s) === String(v) ? 'checked' : ''}>`;
  vista.innerHTML = `<div class="foglio prova" aria-label="Anteprima"><p class="parola">pausa</p><p>Breve interruzione di un’attività: <span class="es">Anna, facciamo una pausa caffè?</span></p></div>
  <form id="aspetto">
  <fieldset class="gruppo foglio mt"><legend>Colore</legend><div class="tinte">${Object.entries(A.COLORI).map(([k, c]) => `<label>${radio('colore', k, a.colore)}<i style="--c:${c[1]}"></i>${c[0]}</label>`).join('')}<label>${radio('colore', 'mio', a.colore)}<i id="mioTondo" style="--c:${a.mio}"></i>Il tuo</label></div>
  <label class="mio"><input type="color" id="mio" value="${a.mio}">Scegli il tuo colore</label></fieldset>
  <fieldset class="gruppo foglio mt"><legend>Chiaro o scuro</legend><div class="fila">${[['auto', 'Come il telefono'], ['chiaro', 'Chiaro'], ['scuro', 'Scuro']].map(([k, t]) => `<label>${radio('modo', k, a.modo)}${t}</label>`).join('')}</div></fieldset>
  <fieldset class="gruppo foglio mt"><legend>Carattere</legend><div class="tipi">${Object.entries(A.FONT).map(([k, f]) => `<label>${radio('font', k, a.font)}${f[0]}<span style="font-family:${esc(f[1])}">parola, perché</span></label>`).join('')}</div></fieldset>
  <fieldset class="gruppo foglio mt"><legend>Dimensione del testo</legend><div class="fila">${A.CORPI.map(([k, t]) => `<label>${radio('corpo', k, a.corpo)}${t}</label>`).join('')}</div></fieldset>
  </form><p class="mt"><button class="btn chiaro" id="azzera">Torna ai colori e al carattere iniziali</button></p>`;
  $('#aspetto').onsubmit = e => e.preventDefault();
  $('#aspetto').onchange = e => { const { name: n, value: v } = e.target; if (n) A.cambia({ [n]: n === 'corpo' ? +v : v }); };
  $('#mio').oninput = e => { A.cambia({ colore: 'mio', mio: e.target.value }); $('#mioTondo').style.setProperty('--c', e.target.value); $('#aspetto').colore.value = 'mio'; };
  $('#azzera').onclick = () => { A.azzera(); paginaImpostazioni(); avviso('Aspetto iniziale ripristinato'); };
}

/* ---------- cruciverba ---------- */
const cr = Object.assign({ scheda: 'schema', n: 5, c: [], con: '', senza: '', flesse: true, propri: false, clue: '', usa: false, ana: '' }, store.get('cruci', {}));
function paginaCruci() {
  const S = [['schema', 'Schema'], ['def', 'Definizione'], ['ana', 'Anagramma'], ['trucchi', 'Trucchi']];
  vista.innerHTML = `<div class="schede" role="tablist">${S.map(([k, t]) => `<button role="tab" aria-selected="${cr.scheda === k}" class="${cr.scheda === k ? 'qui' : ''}" data-s="${k}">${t}</button>`).join('')}</div><div id="cp" class="mt"></div><div id="esito" class="mt" aria-live="polite"></div>`;
  vista.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { cr.scheda = b.dataset.s; salvaCr(); paginaCruci(); });
  ({ schema: schedaSchema, def: schedaDef, ana: schedaAna, trucchi: schedaTrucchi })[cr.scheda]();
}
const salvaCr = () => store.set('cruci', cr);
const schema = () => Array.from({ length: cr.n }, (_, i) => norma(cr.c[i] || '') || '.').join('');
const passoHtml = () => `<div class="passo"><button id="meno" aria-label="Una lettera in meno">−</button><output id="lung">${cr.n} lettere</output><button id="piu" aria-label="Una lettera in più">+</button><button id="pulisci" class="btn chiaro" style="width:auto;font-size:16px;margin-left:auto">Svuota</button></div><div class="caselle" id="cas"></div>`;
function caselle(cambia) {
  const C = $('#cas'), dis = () => {
    $('#lung').textContent = cr.n + ' lettere';
    C.innerHTML = Array.from({ length: cr.n }, (_, i) => `<input data-i="${i}" maxlength="2" value="${esc(cr.c[i] || '')}" aria-label="Casella ${i + 1}" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="next">`).join('');
  };
  const vai = i => C.querySelector(`[data-i="${i}"]`)?.focus();
  C.oninput = e => { const t = e.target, i = +t.dataset.i, l = norma(t.value).replace(/\d/g, '').slice(-1), spazio = /[\s.?*_-]/.test(t.value); cr.c[i] = l; t.value = l; if (l || spazio) vai(i + 1); salvaCr(); cambia(); };
  C.onkeydown = e => { const i = +e.target.dataset.i; if (e.key === 'Backspace' && !e.target.value && i) { e.preventDefault(); cr.c[i - 1] = ''; C.querySelector(`[data-i="${i - 1}"]`).value = ''; vai(i - 1); salvaCr(); cambia(); } else if (e.key === 'ArrowLeft') vai(i - 1); else if (e.key === 'ArrowRight' || e.key === 'Enter') vai(i + 1); };
  C.onfocusin = e => e.target.select?.();
  const num = d => { cr.n = Math.max(2, Math.min(24, cr.n + d)); cr.c.length = Math.min(cr.c.length, cr.n); salvaCr(); dis(); cambia(); };
  $('#meno').onclick = () => num(-1); $('#piu').onclick = () => num(1); $('#pulisci').onclick = () => { cr.c = []; num(0); };
  dis();
}
let attesa; const presto = f => { clearTimeout(attesa); attesa = setTimeout(f, 180); };
function brevi(s) {                        // sigle di due lettere
  const re = new RegExp('^' + s + '$'), out = [];
  for (const x of PROVINCE.split('|')) if (re.test(x.slice(0, 2).toLowerCase())) out.push([x.slice(0, 2), 'targa di ' + x.slice(3)]);
  for (const x of ELEMENTI.split('|')) if (re.test(x.slice(0, 2).toLowerCase())) out.push([x.slice(0, 2), 'simbolo: ' + x.slice(3)]);
  return out;
}
const tessere = R => R.map(([w, i, f]) => i >= 0 ? `<a class="${f ? 'f' : ''}" href="${link(W[i])}">${esc(w)}${f ? ` <small>${esc(W[i])}</small>` : ''}</a>` : `<a class="f">${esc(w)}</a>`).join('');
let ncr = 0;
function esito(r, extra = '') {
  $('#esito').innerHTML = `<p class="sopra">${r.n ? (r.n === 1 ? 'Una parola' : num(r.n) + ' parole') + (r.n > r.r.length ? `, ecco le prime ${r.r.length}: aggiungi una lettera` : '') : extra ? '' : 'Nessuna parola. Togli una lettera o attiva nomi propri e forme flesse.'}</p><div class="trovate">${tessere(r.r)}</div>${extra}`;
}
function schedaSchema() {
  $('#cp').innerHTML = `${passoHtml()}<p class="tenue piccolo">Scrivi le lettere che conosci e lascia vuote le altre. Gli accenti non contano.</p>
  <div class="campi"><label>Lettere presenti<input class="campo" id="con" value="${esc(cr.con)}" autocapitalize="off" autocomplete="off" spellcheck="false"></label><label>Lettere da escludere<input class="campo" id="senza" value="${esc(cr.senza)}" autocapitalize="off" autocomplete="off" spellcheck="false"></label></div>
  <div class="scelte"><label><input type="checkbox" id="flesse" ${cr.flesse ? 'checked' : ''}> Plurali e verbi coniugati</label><label><input type="checkbox" id="propri" ${cr.propri ? 'checked' : ''}> Nomi propri e sigle</label></div>`;
  const cerca = () => presto(async () => {
    const io = ++ncr, s = schema();
    if (!/[a-z]/.test(s) && !cr.con) { $('#esito').innerHTML = ''; return; }
    try { const r = await chiedi('cruci', { schema: s, con: norma(cr.con), senza: norma(cr.senza), flesse: cr.flesse, propri: cr.propri }); if (io !== ncr || cr.scheda !== 'schema' || !$('#esito')) return;
      const b = cr.n === 2 ? brevi(s) : []; esito(r, b.length ? `<h2 class="mt">Sigle</h2><div class="tab">${b.map(x => `<span><b>${x[0]}</b> ${esc(x[1])}</span>`).join('')}</div>` : '');
    } catch { if ($('#esito')) $('#esito').innerHTML = '<p class="foglio">Ricerca non riuscita. Se è il primo avvio, aspetta la fine del download.</p>'; }
  });
  caselle(cerca);
  for (const k of ['con', 'senza']) $('#' + k).oninput = e => { cr[k] = e.target.value; salvaCr(); cerca(); };
  for (const k of ['flesse', 'propri']) $('#' + k).onchange = e => { cr[k] = e.target.checked; salvaCr(); cerca(); };
  cerca();
}
function schedaDef() {
  $('#cp').innerHTML = `<label class="tenue piccolo">Parole chiave della definizione<input class="campo" id="clue" value="${esc(cr.clue)}" placeholder="per esempio: uccello notturno" autocapitalize="off" autocomplete="off" enterkeyhint="search"></label>
  <div class="scelte" style="margin-top:10px"><label><input type="checkbox" id="usa" ${cr.usa ? 'checked' : ''}> Conosco la lunghezza o qualche lettera</label></div><div id="conSchema" ${cr.usa ? '' : 'hidden'}>${passoHtml()}</div>
  <button class="btn" id="vai">Cerca nelle definizioni</button>`;
  caselle(() => {});
  const vai = async () => {
    const P = cr.clue.split(/[^A-Za-zÀ-ÿ]+/).filter(x => x.length > 2 && !/^(che|del|della|dei|delle|con|per|una|uno|nel|nella|gli|alla|dal|sono|non)$/i.test(x));
    if (!P.length) { $('#esito').innerHTML = '<p class="foglio">Scrivi almeno una parola di tre lettere.</p>'; return; }
    const io = ++ncr; document.activeElement?.blur();
    $('#esito').innerHTML = '<p class="sopra">Cerco in tutte le definizioni…</p><div class="barretta"><i></i></div>';
    try { const r = await chiedi('definizione', { parole: P, schema: cr.usa ? schema() : '' }, p => { const b = $('#esito .barretta i'); if (io === ncr && b) b.style.width = p * 100 + '%'; });
      if (io !== ncr || cr.scheda !== 'def' || !$('#esito')) return;
      $('#esito').innerHTML = r.n ? `<p class="sopra">${r.n === 1 ? 'Una parola' : num(r.n) + ' parole'}${r.n > r.r.length ? `, ecco le prime ${r.r.length}` : ''}</p><ul class="elenco">${r.r.map(x => `<li><a href="${link(x[0])}" style="display:block"><b>${esc(x[0])}</b><br><small style="margin:0;text-align:left">${norma(x[0]).length} lettere. ${tip(x[2].length > 130 ? x[2].slice(0, 130) + '…' : x[2])}</small></a></li>`).join('')}</ul>` : '<p class="foglio">Nessun risultato. Prova con una parola sola, o con un sinonimo.</p>';
    } catch { if ($('#esito')) $('#esito').innerHTML = '<p class="foglio">Ricerca non riuscita. Se è il primo avvio, aspetta la fine del download.</p>'; }
  };
  $('#clue').oninput = e => { cr.clue = e.target.value; salvaCr(); }; $('#clue').onkeydown = e => { if (e.key === 'Enter') vai(); };
  $('#usa').onchange = e => { cr.usa = e.target.checked; salvaCr(); $('#conSchema').hidden = !cr.usa; }; $('#vai').onclick = vai;
}
function schedaAna() {
  $('#cp').innerHTML = `<label class="tenue piccolo">Lettere da rimescolare<input class="campo" id="ana" value="${esc(cr.ana)}" placeholder="per esempio: attore" autocapitalize="off" autocomplete="off" spellcheck="false"></label>`;
  const cerca = () => presto(async () => { const a = norma(cr.ana).replace(/\d/g, ''), io = ++ncr; if (a.length < 2) { $('#esito').innerHTML = ''; return; }
    try { const r = await chiedi('cruci', { anagramma: a, flesse: true, propri: cr.propri }); if (io === ncr && cr.scheda === 'ana' && $('#esito')) r.n ? esito(r) : $('#esito').innerHTML = '<p class="foglio">Nessun anagramma di una sola parola.</p>'; } catch {} });
  $('#ana').oninput = e => { cr.ana = e.target.value; salvaCr(); cerca(); }; cerca();
}
function schedaTrucchi() {
  const tab = s => `<div class="tab">${s.split('|').map(x => { const [a, ...b] = x.split(' '); return `<span><b>${a}</b> ${b.join(' ')}</span>`; }).join('')}</div>`;
  $('#cp').innerHTML = `<div class="foglio"><h2>Come leggere le definizioni</h2><p class="tenue piccolo" style="margin-top:4px">Le risposte corte giocano quasi sempre con le lettere, non con il significato.</p><dl class="trucchi" style="margin:0">${TRUCCHI.map(t => `<dt>${t[0]}</dt><dd><b>${t[1]}</b>. ${t[2]}</dd>`).join('')}</dl></div>
  <div class="foglio mt"><h2>Parole corte che tornano spesso</h2>${BREVI.map(b => `<p style="margin-top:10px"><span class="tag">${b[0]}</span><br>${b[1]}</p>`).join('')}</div>
  <div class="foglio mt"><details><summary>Sigle delle targhe</summary>${tab(PROVINCE)}</details><details><summary>Simboli chimici di due lettere</summary>${tab(ELEMENTI)}</details></div>`;
}

/* ---------- scuoti la parola ---------- */
let ultima = 0;
function pesca() {
  if (!W.length || Date.now() - ultima < 900) return; ultima = Date.now();
  chiediMoto();
  let w; const attuale = decodeURIComponent(location.hash.slice(4));
  do { if (store.get('soloRicche', false)) w = listaRicche[Math.floor(Math.random() * listaRicche.length)];
    else { const i = Math.floor(Math.random() * W.length); w = (FL[i] & 2) && !(FL[i] & 12) && !/[ -]/.test(W[i]) ? W[i] : null; } } while (!w || w === attuale);
  navigator.vibrate?.([25, 40, 25]); scossaOra = true; location.hash = link(w);
}
let scossaOra = false, colpi = [], prec = null;
function suMoto(e) {
  const a = e.accelerationIncludingGravity || e.acceleration; if (!a || a.x === null) return;
  if (prec) { const d = Math.abs(a.x - prec.x) + Math.abs(a.y - prec.y) + Math.abs(a.z - prec.z); const t = Date.now();
    if (d > 22) { colpi = colpi.filter(x => t - x < 900); if (!colpi.length || t - colpi[colpi.length - 1] > 70) colpi.push(t);
      if (colpi.length >= 3) { colpi = []; if (!/cruciverba/.test(location.hash) && document.activeElement !== q) pesca(); } } }
  prec = { x: a.x, y: a.y, z: a.z };
}
const serveOk = typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function';
let chiesto = false;
function chiediMoto() {
  if (!serveOk || chiesto) return; chiesto = true;
  DeviceMotionEvent.requestPermission().then(r => { if (r === 'granted') addEventListener('devicemotion', suMoto); }).catch(() => { chiesto = false; });
}
if (typeof DeviceMotionEvent !== 'undefined') addEventListener('devicemotion', suMoto);
$('#scuoti').onclick = pesca;

/* ---------- condividi ---------- */
let figura = null;
async function immagine(v) {
  await Promise.all(['600 100px Bodoni', '400 40px Gentium', 'italic 400 40px Gentium', '600 30px Titillium'].map(f => document.fonts.load(f, 'aè')));
  const C = ASPETTO.chiaro(), c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 1080; c.height = 1350;
  x.fillStyle = C.testa; x.fillRect(0, 0, 1080, 1350); x.fillStyle = '#fff'; x.fillRect(48, 150, 984, 1060);
  x.fillStyle = C.su; x.font = '600 46px Bodoni'; x.fillText('Dizionario AI della Lingua Italiana', 56, 102);
  x.font = '600 32px Titillium'; x.fillText((casa + '#/v/' + v[0]).replace(/^https?:\/\//, ''), 56, 1282, 968);
  let corpo = 130; do { x.font = `600 ${corpo}px Bodoni`; corpo -= 6; } while (x.measureText(v[0]).width > 880 && corpo > 40);
  x.fillStyle = C.voce; x.fillText(v[0], 100, 310);
  let y = 392; const testoT = s => s.replace(/(^|[\s(])'(?=\S)/g, '$1‘').replace(/'/g, '’');
  const righe = (s, font) => { x.font = font; const R = []; let r = ''; for (const p of testoT(s).split(' ')) { const t = r ? r + ' ' + p : p; if (r && x.measureText(t).width > 880) { R.push(r); r = p; } else r = t; } if (r) R.push(r); return R; };
  const G = v[3].filter(g => g[1].length), tot = G.reduce((n, g) => n + g[1].length, 0);
  x.font = 'italic 400 40px Gentium'; x.fillStyle = C.tenue; x.fillText((v[1] ? '[' + v[1] + '] ' : '') + (v[3][0]?.[0] || ''), 100, y, 880); y += 78;
  const et = Array.isArray(v[4]) ? v[4][0] : v[4];
  // Le definizioni non si tagliano mai: se non ci stanno si riduce il carattere, poi si tolgono esempi, storia e ultimi significati.
  const componi = (n, es, k, et) => {
    const O = []; let h = y, i = 0;
    const metti = (s, st, col, px, alt) => { const f = `${st}400 ${Math.round(px * k)}px Gentium`; for (const r of righe(s, f)) { O.push([r, f, col, h]); h += alt * k; } };
    G.forEach((g, gi) => g[1].forEach((d, di) => { if (++i > n) return;
      if (gi && !di) metti(g[0], 'italic ', C.tenue, 40, 60);
      metti((tot > 1 ? i + '  ' : '') + d[1], '', C.inchiostro, 44, 58); if (es && d[2][0]) metti(d[2].slice(0, es).join('; '), 'italic ', C.esempio, 40, 54); h += 18 * k; }));
    if (n < tot) metti(tot - n === 1 ? 'e un altro significato' : `e altri ${tot - n} significati`, 'italic ', C.tenue, 38, 54);
    if (et) { O.push([null, '', C.riga, h - 30 * k]); h += 34 * k; metti(et, '', C.inchiostro, 38, 50); }
    return h - 40 * k <= 1190 && O;
  };
  const prove = function* () {
    if (et) for (const es of [2, 1]) for (const k of [1, .9, .8]) yield [tot, es, k, et];
    for (const es of [2, 1, 0]) for (const k of [1, .9, .8, .7]) yield [tot, es, k];
    for (let n = tot - 1; n > 0; n--) for (const es of [1, 0]) for (const k of [1, .9, .8]) yield [n, es, k];
    for (let k = .7; k > .2; k -= .05) yield [Math.min(1, tot), 0, k];
  };
  let reso = false; for (const p of prove()) { const O = componi(...p); if (!O) continue;
    for (const [r, f, col, h] of O) { x.fillStyle = col; if (r === null) x.fillRect(100, h, 880, 2); else { x.font = f; x.fillText(r, 100, h); } } reso = true; break; }
  if (tot && !reso) console.error('immagine: non ci sta', v[0]);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
async function condividi(v) {
  const url = v ? casa + '#/v/' + encodeURIComponent(v[0]) : casa;
  const d = v && v[3].flatMap(g => g[1])[0], text = v ? `${v[0]}${d ? ': ' + d[1] + (/^[wim]$/.test(v[7]) ? ` (${SCELTE[v[7]]})` : '') : ''}\n${url}` : `Dizionario AI della Lingua Italiana, funziona anche senza internet: ${url}`;
  const blob = v && figura ? await figura : null, file = blob && new File([blob], 'dizionario-' + (norma(v[0]) || 'voce') + '.png', { type: 'image/png' });
  // Sul telefono la finestra di condivisione del sistema; al computer un pannello nostro,
  // perché quella di Windows e macOS perde il testo e spesso non sa a chi dare l'immagine.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) return pannello(file, text, v ? v[0] : 'Dizionario AI', url);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Dizionario AI della Lingua Italiana', text: v ? v[0] : '', url });
  } catch (e) { if (e?.name === 'AbortError') return; }
  pannello(file, text, v ? v[0] : 'Dizionario AI', url);
}
function pannello(file, text, titolo, url) {
  $('#pannello')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog'); d.id = 'pannello'; d.setAttribute('aria-labelledby', 'pTit');
  d.innerHTML = `<div class="testa"><h2 id="pTit">Condividi «${esc(titolo)}»</h2><button type="button" data-a="chiudi" aria-label="Chiudi">×</button></div>
  ${src ? `<img src="${src}" alt="Immagine della voce ${esc(titolo)}">` : ''}
  <textarea readonly rows="3" aria-label="Testo da condividere">${esc(text)}</textarea>
  <div class="tasti">${src ? '<button type="button" class="btn" data-a="img">Copia immagine</button>' : ''}<button type="button" class="btn ${src ? 'chiaro' : ''}" data-a="txt">Copia testo e link</button>${src ? '<button type="button" class="btn chiaro" data-a="salva">Scarica immagine</button>' : ''}${navigator.share ? '<button type="button" class="btn chiaro" data-a="altro">Altro…</button>' : ''}</div>
  <p class="tenue piccolo" role="status">${src ? 'Copia l’immagine e incollala (Ctrl+V, su Mac ⌘V) in WhatsApp, Teams o in una mail. Poi fai lo stesso con il testo e il link.' : 'Copia il testo e incollalo in una chat o in una mail.'}</p>`;
  const dillo = t => d.querySelector('[role=status]').textContent = t;
  const scarica = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'chiudi') d.close();
    else if (a === 'img') { try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); dillo('Immagine copiata. Ora incollala nella chat.'); } catch { scarica(); dillo('Qui non si può copiare l’immagine, quindi l’ho scaricata.'); } }
    else if (a === 'txt') { try { await navigator.clipboard.writeText(text); dillo('Testo e link copiati.'); } catch { d.querySelector('textarea').select(); dillo('Testo selezionato: premi Ctrl+C per copiarlo.'); } }
    else if (a === 'salva') { scarica(); dillo('Immagine scaricata.'); }
    else if (a === 'altro') { try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: titolo, text, url }); } catch {} }
  };
  document.body.append(d); d.showModal(); d.querySelector('.tasti button').focus();
}
let ta; function avviso(t) { const a = $('#avviso'); a.textContent = t; a.classList.add('su'); clearTimeout(ta); ta = setTimeout(() => a.classList.remove('su'), 2600); }

/* ---------- navigazione ---------- */
const scroll = new Map(); let qui = '';
async function instrada(indietro) {
  const h = decodeURIComponent(location.hash.slice(2)), [v, ...r] = h.split('/'), x = r.join('/');
  $('#apri').hidden = true; ++nric;
  const libro = v === 'sfoglia'; if (!libro) Libro.chiudi();
  const sez = libro ? 'sfoglia' : v === 'v' || v === 'cerca' || !v ? 'home' : v;
  document.querySelectorAll('#barra a').forEach(a => { a.classList.toggle('qui', a.dataset.v === sez); a.dataset.v === sez ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  if (v !== 'cerca' && document.activeElement !== q) { q.value = ''; $('#svuota').hidden = true; }
  const s = scossaOra, giraVoce = !!verso; scossaOra = false;
  if (v === 'v') await paginaVoce(x, s); else if (v === 'cruciverba') paginaCruci(); else if (v === 'salvate') paginaSalvate(); else if (v === 'info') paginaInfo(); else if (v === 'impostazioni') paginaImpostazioni();
  else if (v === 'sfoglia') { await Libro.apri(x); document.title = 'Sfoglia · Dizionario AI'; return; } else if (v === 'cerca') { if (q.value !== x && document.activeElement !== q) { q.value = x; $('#svuota').hidden = !x; } await paginaCerca(x); } else paginaCasa();
  qui = location.hash; vista.scrollTop = indietro && !giraVoce ? scroll.get(qui) || 0 : 0;
  document.title = v === 'v' ? x + ' · Dizionario AI' : 'Dizionario AI della Lingua Italiana';
}
let pop = false; addEventListener('popstate', () => pop = true);
let daLink = false; document.addEventListener('click', e => { if (e.target.closest('a[href^="#"]')) { daLink = true; q.blur(); } }, true);
addEventListener('hashchange', () => { const ind = pop && !daLink && !scossaOra; pop = daLink = false; instrada(ind); });
vista.addEventListener('scroll', () => scroll.set(qui, vista.scrollTop), { passive: true });
q.oninput = () => { const s = q.value.trim(); $('#svuota').hidden = !q.value; if (Libro.attivo && Libro.largo.matches) return presto(() => Libro.cerca(s)); const h = s ? '#/cerca/' + encodeURIComponent(s) : '#/'; try { history[location.hash.startsWith('#/cerca/') ? 'replaceState' : 'pushState'](null, '', h); presto(() => instrada()); } catch { presto(() => location.hash = h); } };
$('#svuota').onclick = () => { q.value = ''; q.focus(); if (Libro.attivo && Libro.largo.matches) $('#svuota').hidden = true; else q.oninput(); };
$('#cerca').onsubmit = e => { e.preventDefault(); const s = q.value.trim(); if (!s) return; const i = trova(s); q.blur(); if (i >= 0 && N[i] === norma(s)) location.hash = link(W[i]); else { const a = vista.querySelector('.elenco a'); if (a) location.hash = a.getAttribute('href'); } };

vista.innerHTML = '<p class="foglio">Apro il dizionario…</p>';
if (typeof DecompressionStream === 'undefined') vista.innerHTML = '<p class="foglio">Questo browser è troppo vecchio per aprire il dizionario. Servono iOS 16.4 o successivo, oppure una versione recente di Chrome, Edge o Firefox.</p>';
else avvia().then(async () => {
  if (Libro.largo.matches && (!location.hash || location.hash === '#' || location.hash === '#/')) {
    try { history.replaceState(null, '', '#/sfoglia'); } catch { location.hash = '#/sfoglia'; }
  }
  await instrada(); scaricaTutto();
}).catch(() => {
  vista.innerHTML = '<div class="foglio"><p>Il dizionario non si è caricato. Serve internet solo la prima volta.</p><button class="btn mt" onclick="location.reload()">Riprova</button></div>';
});
