// Modalità "sfoglia": il dizionario come un libro. Al computer la doppia pagina con colonne fitte,
// sul telefono una pagina alla volta, che si gira con il dito.
// I lemmi stanno in una lunga striscia di colonne; una pagina è una finestra sulla striscia.
// Al computer la striscia è un blocco di dati (1.500 lemmi). Sul telefono è più corta, perché trascinarla resti
// leggero: 300 lemmi attorno alla parola, e altri 120 si aggiungono in coda mentre si va avanti.
const Libro = (() => {
  const largo = matchMedia('(min-width: 900px)'), CALMO = matchMedia('(prefers-reduced-motion: reduce)');
  const CODA = 90;            // lemmi del blocco seguente, per non lasciare bianca l'ultima pagina
  let R = null, p = 0, pagine = 1, passo = 0, inizi = [], base = -1, propri = 0, giro = 0, ruota = 0, ultimoGiro = 0;
  const fermo = (a, m, z) => Math.max(a, Math.min(m, z));

  async function lemmi(k) {   // tutte le voci di un blocco, comprese quelle ricche
    if (k < 0 || k >= DATI.voci.length) return [];
    if (!blocchi.has(k)) { if (blocchi.size > 5) blocchi.delete(blocchi.keys().next().value); blocchi.set(k, testo(DATI.voci[k][0]).then(t => t.split('\n'))); }
    let r; try { r = await blocchi.get(k); } catch (e) { blocchi.delete(k); throw e; }
    return r.map((l, j) => { const i = k * DATI.blocco + j; return FL[i] & 1 ? ricche.get(W[i]) : JSON.parse(l); });
  }
  async function tratto(da, n) {   // n lemmi da un punto qualsiasi, anche a cavallo di due blocchi
    const B = DATI.blocco, a = Math.max(0, da), z = Math.min(W.length, da + n); if (z <= a) return [];
    const k0 = Math.floor(a / B), K = []; for (let k = k0; k * B < z; k++) K.push(lemmi(k));
    return (await Promise.all(K)).flat().slice(a - k0 * B, z - k0 * B);
  }
  function scrivi(v, i) {
    let n = 0; const tot = v[3].reduce((a, g) => a + g[1].length, 0), sin = v[5].flatMap(x => x[1]).slice(0, 4);
    const corpo = v[3].map(g => `<i class="c">${tip(g[0])}</i> ` + g[1].map(s => { n++; return `${tot > 1 ? `<b class="n">${n}</b> ` : ''}${s[0].length ? `<span class="tag">${s[0].map(tip).join(', ')}</span> ` : ''}${tip(senzaTag(s[1]))}${s[2][0] ? `: <span class="es">${tip(s[2][0])}</span>` : ''}${/[.?!]$/.test(s[2][0] || s[1]) ? '' : '.'}`; }).join(' ')).join(' ');
    return `<p data-i="${i}"><a href="${link(v[0])}">${esc(v[0])}</a> ${v[1] ? `<span class="s">[${esc(v[1])}]</span> ` : ''}${corpo}${tot || !sin.length ? '' : ` Vedi ${sin.map(tip).join(', ')}.`}</p>`;
  }
  const S = s => R.querySelector(s);

  const primaDi = () => base <= 0, dopoDi = () => base + propri >= W.length;
  async function carica(da, n) {
    const io = ++giro; da = Math.max(0, da); n = Math.min(n, W.length - da);
    const A = await tratto(da, n + (largo.matches ? 300 : CODA)); if (io !== giro || !R) return false;
    base = da; propri = n; S('.striscia').innerHTML = A.map((v, j) => scrivi(v, da + j)).join('');
    misura(); if (da) tratto(da - 1, 1).catch(() => {});
    return true;
  }
  let allungo = null, segno = null;   // segno: l'ultima pagina vista, per ritrovarla identica tornando da una voce
  function allunga() {        // solo sul telefono: la striscia cresce in coda, le pagine già viste non si muovono
    if (allungo || largo.matches || dopoDi() || propri > 600) return allungo;
    const io = giro, da = base + S('.striscia').children.length;
    return allungo = tratto(da, 120).then(A => { if (io !== giro || !R) return; S('.striscia').insertAdjacentHTML('beforeend', A.map((v, j) => scrivi(v, da + j)).join('')); propri = Math.min(propri + 120, W.length - base); conta(); mostra(p, !!corsa); }).catch(() => {}).finally(() => allungo = null);
  }
  const misure = () => { const s = S('.striscia'); return [s.clientWidth, s.clientHeight, getComputedStyle(s).font].join(); };
  function misura() {
    const f = S('.finestra'), st = S('.striscia'), L = f.clientWidth, corpo = parseFloat(getComputedStyle(st).fontSize), g = Math.round(corpo * 1.9);
    let c = Math.max(largo.matches ? 2 : 1, Math.floor((L + g) / (corpo * 19 + g))); if (largo.matches && c % 2) c = c > 2 && (L + g) / (c + 1) - g > corpo * 16.5 ? c + 1 : c - 1;   // pari: metà a sinistra, metà a destra
    st.style.columnCount = c; st.style.columnGap = g + 'px'; st.style.transform = ''; R.style.setProperty('--g', g + 'px');
    passo = L + g; conta();
  }
  function conta() {
    const st = S('.striscia'), x0 = st.getBoundingClientRect().left, P = st.children;
    inizi = []; for (let j = 0; j < P.length; j++) inizi.push(Math.floor((P[j].getClientRects()[0].left - x0 + 2) / passo));
    const ult = P[propri - 1].getClientRects(); pagine = Math.floor((ult[ult.length - 1].left - x0 + 2) / passo) + 1;
  }
  // Lo scorrimento è disegnato qui e non con una transizione CSS: quella trasforma tutta la striscia in un livello
  // grafico e su un telefono la ferma per mezzo secondo a ogni pagina.
  let posto = 0, arrivo = 0, corsa = 0;
  function metti(x) { posto = x; S('.striscia').style.transform = `translateX(${x}px)`; }
  function muovi(x, dolce) {
    if (dolce && corsa && x === arrivo) return; cancelAnimationFrame(corsa); corsa = 0; arrivo = x;
    if (!dolce || CALMO.matches || Math.abs(x - posto) > passo * 1.5) return metti(x);
    const da = posto, t0 = performance.now(), dura = 130 + 130 * Math.min(1, Math.abs(x - da) / passo);
    const va = t => { if (!R) return corsa = 0; const u = fermo(0, (t - t0) / dura, 1); metti(u < 1 ? da + (x - da) * (1 - (1 - u) ** 3) : x); corsa = u < 1 ? requestAnimationFrame(va) : 0; };
    corsa = requestAnimationFrame(va);
  }
  function mostra(n, dolce) {
    p = fermo(0, n, pagine - 1); muovi(-p * passo, dolce);
    let a = inizi.indexOf(p), z = inizi.lastIndexOf(p); if (a < 0) a = z = Math.max(0, inizi.findLastIndex(x => x < p));   // pagina tutta occupata da un lemma lungo
    const i = base + a, j = Math.min(base + z, W.length - 1);
    S('.da').textContent = W[i]; S('.a').textContent = W[j]; S('.cursore').value = i; S('.cursore').setAttribute('aria-valuetext', W[i]);
    S('.prec').disabled = primaDi() && !p; S('.succ').disabled = dopoDi() && p === pagine - 1;
    const l = N[i][0]; R.querySelectorAll('.unghie a').forEach(u => u.classList.toggle('qui', u.dataset.l === l));
    S('.striscia').querySelectorAll('.trovata').forEach(e => e.classList.remove('trovata'));
    // solo ciò che è in pagina si può raggiungere con Tab
    for (let k = 0; k < inizi.length; k++) S('.striscia').children[k].firstChild.tabIndex = inizi[k] === p ? 0 : -1;
    try { history.replaceState(null, '', '#/sfoglia/' + encodeURIComponent(W[i])); sessionStorage.setItem(APP + ':sfoglia', W[i]); } catch {}
    qui = location.hash; segno = { x: W[i], da: base, n: propri, p, m: misure() };
  }
  // sul telefono ogni lettera comincia in cima a una pagina nuova
  async function aLettera(l) {
    const i = primo(l); if (largo.matches) return aIndice(i);
    R.classList.add('attende');
    try { if (await carica(i, 300)) mostra(0); } catch (e) { if (base < 0) throw e; manca(); } finally { R?.classList.remove('attende'); }
  }
  async function aIndice(i, evidenzia) {
    i = fermo(0, i, W.length - 1); const B = DATI.blocco;
    if (base < 0 || i < base || i >= base + propri) { R.classList.add('attende'); try { if (!await (largo.matches ? carica(Math.floor(i / B) * B, B) : carica(Math.floor(i / 60) * 60 - 120, 300))) return; } catch (e) { if (base < 0) throw e; return manca(); } finally { R?.classList.remove('attende'); } }
    mostra(inizi[i - base]);
    if (evidenzia) S(`[data-i="${i}"]`)?.classList.add('trovata');
  }
  async function gira(d) {
    const ora = performance.now(); if (!R || ora - ultimoGiro < 90) return; ultimoGiro = ora;
    if (d > 0 && p >= pagine - 1 && dopoDi() || d < 0 && !p && primaDi()) return;
    const dolce = !largo.matches && !CALMO.matches;
    if (largo.matches && !CALMO.matches) { const s = S('.sheet'); s.className = 'sheet'; void s.offsetWidth; s.classList.add(d > 0 ? 'avanti' : 'dietro'); }
    if (d > 0 && p >= pagine - 1) await allunga();
    if (!R) return;
    if (p + d >= 0 && p + d < pagine) { mostra(p + d, dolce); if (p > pagine - 5) setTimeout(() => R && allunga(), 300); }
    else try {
      const n = largo.matches ? DATI.blocco : 300;
      if (d > 0) {   // si riparte dal primo lemma non ancora letto fino in fondo
        let da = base + propri; if (!largo.matches) { const z = inizi.lastIndexOf(p), r = S('.striscia').children[z]?.getClientRects(); if (z >= 0) da = base + z + (Math.floor((r[r.length - 1].left - S('.striscia').getBoundingClientRect().left + 2) / passo) > p ? 0 : 1); }
        if (await carica(da, n)) mostra(0);
      } else { const da = Math.max(0, base - n); if (await carica(da, base - da)) mostra(pagine - 1); }
    } catch { mostra(p); manca(); }
  }
  const manca = () => avviso('Questa parte non è ancora salvata. Collegati a internet.');
  // col dito: la pagina segue il movimento e, al rilascio, gira o torna al suo posto
  function dita() {
    const f = S('.finestra'); let x0, y0, t0, dx = 0, dir = '';
    const ferma = () => { muovi(-p * passo, true); dir = ''; };
    f.addEventListener('touchstart', e => { dir = ''; if (e.touches.length > 1 || visualViewport?.scale > 1.02) { x0 = null; return; } x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; t0 = e.timeStamp; dx = 0; }, { passive: true });
    f.addEventListener('touchmove', e => {
      if (x0 == null) return; if (e.touches.length > 1) { if (dir) ferma(); x0 = null; return; }
      dx = e.touches[0].clientX - x0; const dy = e.touches[0].clientY - y0;
      if (!dir && Math.hypot(dx, dy) > 8) { if (String(getSelection())) { x0 = null; return; } dir = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'; cancelAnimationFrame(corsa); corsa = 0; }
      if (!dir) return; if (e.cancelable) e.preventDefault(); if (dir === 'y') { dx = dy; return; }
      const orlo = dx > 0 && !p && primaDi() || dx < 0 && p === pagine - 1 && dopoDi();
      metti(-p * passo + (orlo ? dx / 4 : dx));
    }, { passive: false });
    const fine = e => { if (x0 == null || !dir) return; const v = Math.abs(dx) / Math.max(1, e.timeStamp - t0), gira_ = e.type === 'touchend' && (Math.abs(dx) > passo * .25 || Math.abs(dx) > 30 && v > .3); x0 = null;
      if (!gira_) return ferma(); ultimoGiro = 0; const prima = base + ':' + p; gira(dx < 0 ? 1 : -1).then(() => { if (R && prima === base + ':' + p) ferma(); }); };
    f.addEventListener('touchend', fine); f.addEventListener('touchcancel', fine);
    // lettere: si scorre il dito sul bordo, come nella rubrica
    const u = S('.unghie'), m = S('.mostra'); let l = '';
    const tocca = e => { if (e.cancelable) e.preventDefault(); const r = u.getBoundingClientRect(), k = fermo(0, Math.floor((e.touches[0].clientY - r.top) / r.height * 26), 25); l = String.fromCharCode(97 + k); m.textContent = l.toUpperCase(); m.hidden = false; };
    u.addEventListener('touchstart', tocca, { passive: false }); u.addEventListener('touchmove', tocca, { passive: false });
    u.addEventListener('touchend', e => { e.preventDefault(); m.hidden = true; aLettera(l); }); u.addEventListener('touchcancel', () => m.hidden = true);
  }
  // scrivendo nella ricerca il libro si apre alla parola; se è una forma flessa, al suo lemma
  async function cerca(s) {
    const n = norma(s); if (!n || !R) return; let i = primo(n);
    if (!N[i]?.startsWith(n)) { const io = giro, f = await chiedi('forma', s).catch(() => []); if (io !== giro || norma(q.value.trim()) !== n) return; if (f.length) i = f[0][0]; }
    const esatta = trova(s); await aIndice(esatta >= 0 ? esatta : i, true);
  }
  async function apri(x) {
    document.body.classList.add('libro'); base = -1; giro++;
    vista.innerHTML = `<section class="tomo" aria-label="Sfoglia il dizionario">
      <div class="capo"><b class="da">&nbsp;</b><div class="guida"><button type="button" class="prec" aria-label="Pagina precedente">‹</button><input type="range" class="cursore" min="0" max="${W.length - 1}" aria-label="Posizione nel dizionario"><button type="button" class="succ" aria-label="Pagina seguente">›</button><button type="button" class="esci">Chiudi</button></div><b class="a">&nbsp;</b></div>
      <div class="finestra"><div class="striscia" lang="it"><p>Apro il dizionario…</p></div><div class="dorso"></div><div class="sheet"></div><div class="mostra" aria-hidden="true" hidden></div></div>
      <nav class="unghie" aria-label="Lettere">${[...'abcdefghijklmnopqrstuvwxyz'].map(l => `<a href="#/sfoglia/${l}" data-l="${l}" aria-label="Lettera ${l.toUpperCase()}">${l.toUpperCase()}</a>`).join('')}</nav></section>`;
    R = vista.querySelector('.tomo'); const io = giro;
    S('.prec').onclick = () => gira(-1); S('.succ').onclick = () => gira(1); S('.esci').onclick = () => location.hash = '#/';
    S('.cursore').oninput = e => { S('.da').textContent = W[+e.target.value]; S('.a').textContent = ''; };
    S('.cursore').onchange = e => aIndice(+e.target.value);
    S('.unghie').onclick = e => { const a = e.target.closest('a'); if (a) { e.preventDefault(); e.stopPropagation(); aLettera(a.dataset.l); } };
    S('.finestra').onclick = e => { const v = e.target.closest('[data-i]'); if (v && !e.target.closest('a') && !String(getSelection())) location.hash = link(W[v.dataset.i]); };
    S('.finestra').onscroll = e => { e.target.scrollLeft = 0; };
    dita();
    R.onwheel = e => { e.preventDefault(); const t = performance.now(); if (t - ultimoGiro < 220) return; ruota += e.deltaY + e.deltaX; if (Math.abs(ruota) >= 50) { const d = Math.sign(ruota); ruota = 0; gira(d); } };
    await Promise.all(['400 15px ', 'italic 400 15px ', '600 15px '].map(f => document.fonts.load(f + getComputedStyle(S('.striscia')).fontFamily, 'aè').catch(() => {})));
    if (io !== giro || !R) return;
    const g = segno;
    if (!x) {
      if (g && g.m === misure()) { try { if (await carica(g.da, g.n)) mostra(g.p); return; } catch {} }
      x = g?.x || (() => { try { return sessionStorage.getItem(APP + ':sfoglia') || ''; } catch { return ''; } })();
    }
    const n = trova(x || 'a');
    try {
      if (g && g.x === x && g.m === misure()) { if (await carica(g.da, g.n)) mostra(g.p); return; }
      if (/^[a-z]?$/.test(x)) await aLettera(x || 'a'); else await aIndice(n >= 0 ? n : primo(norma(x)), false); }
    catch { if (R) S('.striscia').innerHTML = '<p>Questa parte del dizionario non è ancora salvata. Collegati a internet per completare il download.</p>'; }
  }
  function chiudi() { document.body.classList.remove('libro'); R = null; base = -1; giro++; }

  addEventListener('keydown', e => {
    if (!R || e.ctrlKey || e.metaKey || e.altKey || e.target.matches?.('input')) { if (R && e.key === 'Escape' && e.target === q) q.blur(); return; }
    const d = { ArrowRight: 1, PageDown: 1, ArrowDown: 1, ArrowLeft: -1, PageUp: -1, ArrowUp: -1 }[e.key];
    if (d) { e.preventDefault(); gira(d); }
    else if (e.key === ' ' && !e.target.closest('button,a')) { e.preventDefault(); gira(e.shiftKey ? -1 : 1); }
    else if (e.key === 'Home') aIndice(0); else if (e.key === 'End') aIndice(W.length - 1);
    else if (e.key === 'Escape') location.hash = '#/';
    else if (e.key.length === 1 && /[a-zà-ü]/i.test(e.key) && !e.target.closest('input')) q.focus();   // si scrive e il libro cerca
  });
  let tr; addEventListener('resize', () => { if (!R) return; clearTimeout(tr); tr = setTimeout(() => { if (!R || base < 0) return; const i = inizi.indexOf(p); misura(); mostra(inizi[Math.max(0, i)]); }, 120); });
  return { get attivo() { return !!R; }, largo, apri, chiudi, cerca };
})();
