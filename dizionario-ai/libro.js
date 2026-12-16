// Modalità "sfoglia" al computer: il dizionario a doppia pagina, con colonne fitte che riempiono lo schermo.
// Ogni blocco di dati (1.500 lemmi) è una lunga striscia di colonne; una pagina è una finestra sulla striscia.
const Libro = (() => {
  const largo = matchMedia('(min-width: 900px)'), CALMO = matchMedia('(prefers-reduced-motion: reduce)');
  const CODA = 90;            // lemmi del blocco seguente, per non lasciare bianca l'ultima pagina
  let R = null, b = -1, p = 0, pagine = 1, passo = 0, inizi = [], base = 0, propri = 0, giro = 0, ruota = 0, ultimoGiro = 0;
  const fermo = (a, m, z) => Math.max(a, Math.min(m, z));

  async function lemmi(k) {   // tutte le voci di un blocco, comprese quelle ricche
    if (k < 0 || k >= DATI.voci.length) return [];
    if (!blocchi.has(k)) { if (blocchi.size > 5) blocchi.delete(blocchi.keys().next().value); blocchi.set(k, testo(DATI.voci[k][0]).then(t => t.split('\n'))); }
    let r; try { r = await blocchi.get(k); } catch (e) { blocchi.delete(k); throw e; }
    return r.map((l, j) => { const i = k * DATI.blocco + j; return FL[i] & 1 ? ricche.get(W[i]) : JSON.parse(l); });
  }
  function scrivi(v, i) {
    let n = 0; const tot = v[3].reduce((a, g) => a + g[1].length, 0), sin = v[5].flatMap(x => x[1]).slice(0, 4);
    const corpo = v[3].map(g => `<i class="c">${tip(g[0])}</i> ` + g[1].map(s => { n++; return `${tot > 1 ? `<b class="n">${n}</b> ` : ''}${s[0].length ? `<span class="tag">${s[0].map(tip).join(', ')}</span> ` : ''}${tip(senzaTag(s[1]))}${s[2][0] ? `: <span class="es">${tip(s[2][0])}</span>` : ''}${/[.?!]$/.test(s[2][0] || s[1]) ? '' : '.'}`; }).join(' ')).join(' ');
    return `<p data-i="${i}"><a href="${link(v[0])}">${esc(v[0])}</a> ${v[1] ? `<span class="s">[${esc(v[1])}]</span> ` : ''}${corpo}${tot || !sin.length ? '' : ` Vedi ${sin.map(tip).join(', ')}.`}</p>`;
  }
  const S = s => R.querySelector(s);

  async function carica(k) {
    const io = ++giro, [A, B] = await Promise.all([lemmi(k), lemmi(k + 1)]);
    if (io !== giro || !R) return false;
    b = k; base = k * DATI.blocco; propri = A.length;
    S('.striscia').innerHTML = A.map((v, j) => scrivi(v, base + j)).join('') + B.slice(0, CODA).map((v, j) => scrivi(v, base + propri + j)).join('');
    misura(); lemmi(k - 1).catch(() => {});
    return true;
  }
  function misura() {
    const f = S('.finestra'), st = S('.striscia'), L = f.clientWidth, corpo = parseFloat(getComputedStyle(st).fontSize), g = Math.round(corpo * 1.9);
    let c = Math.max(2, Math.floor((L + g) / (corpo * 19 + g))); if (c % 2) c = c > 2 && (L + g) / (c + 1) - g > corpo * 16.5 ? c + 1 : c - 1;   // pari: metà a sinistra, metà a destra
    st.style.columnCount = c; st.style.columnGap = g + 'px'; st.style.transform = ''; R.style.setProperty('--g', g + 'px');
    passo = L + g;
    const x0 = f.getBoundingClientRect().left, P = st.children;
    inizi = []; for (let j = 0; j < P.length; j++) inizi.push(Math.floor((P[j].getClientRects()[0].left - x0 + 2) / passo));
    const ult = P[propri - 1].getClientRects(); pagine = Math.floor((ult[ult.length - 1].left - x0 + 2) / passo) + 1;
  }
  function mostra(n) {
    p = fermo(0, n, pagine - 1); S('.striscia').style.transform = `translateX(${-p * passo}px)`;
    let a = inizi.indexOf(p), z = inizi.lastIndexOf(p); if (a < 0) a = z = fermo(0, inizi.findIndex(x => x > p) - 1, inizi.length - 1);
    const i = base + a, j = Math.min(base + z, W.length - 1);
    S('.da').textContent = W[i]; S('.a').textContent = W[j]; S('.cursore').value = i; S('.cursore').setAttribute('aria-valuetext', W[i]);
    S('.prec').disabled = !b && !p; S('.succ').disabled = b === DATI.voci.length - 1 && p === pagine - 1;
    const l = N[i][0]; R.querySelectorAll('.unghie a').forEach(u => u.classList.toggle('qui', u.dataset.l === l));
    S('.striscia').querySelectorAll('.trovata').forEach(e => e.classList.remove('trovata'));
    // solo ciò che è in pagina si può raggiungere con Tab
    for (let k = 0; k < inizi.length; k++) S('.striscia').children[k].firstChild.tabIndex = inizi[k] === p ? 0 : -1;
    try { history.replaceState(null, '', '#/sfoglia/' + encodeURIComponent(W[i])); } catch {}
    qui = location.hash;
  }
  async function aIndice(i, evidenzia) {
    i = fermo(0, i, W.length - 1); const k = Math.floor(i / DATI.blocco);
    if (k !== b && !await carica(k)) return;
    mostra(inizi[i - base]);
    if (evidenzia) S(`[data-i="${i}"]`)?.classList.add('trovata');
  }
  async function gira(d) {
    const ora = performance.now(); if (!R || ora - ultimoGiro < 90) return; ultimoGiro = ora;
    if (d > 0 && p >= pagine - 1 && b >= DATI.voci.length - 1 || d < 0 && !p && !b) return;
    if (!CALMO.matches) { const s = S('.sheet'); s.className = 'sheet'; void s.offsetWidth; s.classList.add(d > 0 ? 'avanti' : 'dietro'); }
    if (p + d >= 0 && p + d < pagine) mostra(p + d);
    else if (await carica(b + d)) mostra(d > 0 ? 0 : pagine - 1);
  }
  // scrivendo nella ricerca il libro si apre alla parola; se è una forma flessa, al suo lemma
  async function cerca(s) {
    const n = norma(s); if (!n || !R) return; let i = primo(n);
    if (!N[i]?.startsWith(n)) { const io = giro, f = await chiedi('forma', s).catch(() => []); if (io !== giro || norma(q.value.trim()) !== n) return; if (f.length) i = f[0][0]; }
    const esatta = trova(s); await aIndice(esatta >= 0 ? esatta : i, true);
  }
  async function apri(x) {
    document.body.classList.add('libro'); b = -1; giro++;
    vista.innerHTML = `<section class="tomo" aria-label="Sfoglia il dizionario">
      <div class="capo"><b class="da"></b><div class="guida"><button type="button" class="prec" aria-label="Pagina precedente">‹</button><input type="range" class="cursore" min="0" max="${W.length - 1}" aria-label="Posizione nel dizionario"><button type="button" class="succ" aria-label="Pagina seguente">›</button><button type="button" class="esci">Chiudi</button></div><b class="a"></b></div>
      <div class="finestra"><div class="striscia" lang="it"><p>Apro il dizionario…</p></div><div class="dorso"></div><div class="sheet"></div></div>
      <nav class="unghie" aria-label="Lettere">${[...'abcdefghijklmnopqrstuvwxyz'].map(l => `<a href="#/sfoglia/${l}" data-l="${l}" aria-label="Lettera ${l.toUpperCase()}">${l.toUpperCase()}</a>`).join('')}</nav></section>`;
    R = vista.querySelector('.tomo'); const io = giro;
    S('.prec').onclick = () => gira(-1); S('.succ').onclick = () => gira(1); S('.esci').onclick = () => location.hash = '#/';
    S('.cursore').oninput = e => { S('.da').textContent = W[+e.target.value]; S('.a').textContent = ''; };
    S('.cursore').onchange = e => aIndice(+e.target.value);
    S('.unghie').onclick = e => { const a = e.target.closest('a'); if (a) { e.preventDefault(); e.stopPropagation(); aIndice(primo(a.dataset.l)); } };
    S('.finestra').onclick = e => { const v = e.target.closest('[data-i]'); if (v && !e.target.closest('a') && !String(getSelection())) location.hash = link(W[v.dataset.i]); };
    S('.finestra').onscroll = e => { e.target.scrollLeft = 0; };
    R.onwheel = e => { e.preventDefault(); const t = performance.now(); if (t - ultimoGiro < 220) return; ruota += e.deltaY + e.deltaX; if (Math.abs(ruota) >= 50) { const d = Math.sign(ruota); ruota = 0; gira(d); } };
    await Promise.all(['400 15px ', 'italic 400 15px ', '600 15px '].map(f => document.fonts.load(f + getComputedStyle(S('.striscia')).fontFamily, 'aè').catch(() => {})));
    if (io !== giro || !R) return;
    const n = trova(x || 'a');
    try { await aIndice(n >= 0 && x.length > 1 ? n : primo(norma(x || 'a')), false); }
    catch { if (R) S('.striscia').innerHTML = '<p>Questa parte del dizionario non è ancora salvata. Collegati a internet per completare il download.</p>'; }
  }
  function chiudi() { document.body.classList.remove('libro'); R = null; b = -1; giro++; }

  addEventListener('keydown', e => {
    if (!R || e.ctrlKey || e.metaKey || e.altKey || e.target.matches?.('input')) { if (R && e.key === 'Escape' && e.target === q) q.blur(); return; }
    const d = { ArrowRight: 1, PageDown: 1, ArrowDown: 1, ArrowLeft: -1, PageUp: -1, ArrowUp: -1 }[e.key];
    if (d) { e.preventDefault(); gira(d); }
    else if (e.key === ' ' && !e.target.closest('button,a')) { e.preventDefault(); gira(e.shiftKey ? -1 : 1); }
    else if (e.key === 'Home') aIndice(0); else if (e.key === 'End') aIndice(W.length - 1);
    else if (e.key === 'Escape') location.hash = '#/';
    else if (e.key.length === 1 && /[a-zà-ü]/i.test(e.key) && !e.target.closest('input')) q.focus();   // si scrive e il libro cerca
  });
  let tr; addEventListener('resize', () => { if (!R) return; clearTimeout(tr); tr = setTimeout(() => { if (!R || b < 0 || !largo.matches) return; const i = inizi.indexOf(p); misura(); mostra(inizi[Math.max(0, i)]); }, 120); });
  largo.addEventListener('change', () => { if (location.hash.startsWith('#/sfoglia')) instrada(); });
  return { get attivo() { return !!R; }, largo, apri, chiudi, cerca };
})();
