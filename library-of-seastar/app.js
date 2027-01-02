'use strict';

/* ADD A BOOK: put the app in its own folder in here, a 3:4 cover in covers/<folder>.webp,
   add a line below, list the cover in sw.js and raise its VERSION. */
const BOOKS = [
  { folder: 'katy-nel-mondo-del-pericolo', en: 'Katy nel mondo del pericolo', it: 'Katy nel mondo del pericolo', color: '#0f70b8' },
  { folder: 'drago-di-lucerna', en: 'Il drago di Lucerna', it: 'Il drago di Lucerna', color: '#253966' },
  { folder: 'macchina-della-felicita', en: 'La macchina della felicità', it: 'La macchina della felicità', color: '#c8161d' },
  { folder: 'pizza-disastro', en: 'La pizza-disastro', it: 'La pizza-disastro', color: '#2343b5' },
  { folder: 'acqua-magica', en: 'Acqua magica', it: 'Acqua magica', color: '#0f7a5c' },
  { folder: 'patricias-tree', en: "Patricia's Tree", it: "L'albero di Patricia", color: '#7a3426' },
  { folder: 'sofias-red-dress', en: "Sofia's Red Dress", it: 'Il vestito rosso di Sofia', color: '#17120f' },
];

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// Same language as the arcade homepage: the visitor's choice there, else the phone's.
let lang = 'en';
try { lang = localStorage.getItem('arcade:lang') || ((navigator.languages || [navigator.language]).some(l => /^it\b/i.test(l)) ? 'it' : 'en'); } catch {}
if (lang !== 'it') lang = 'en';
document.documentElement.lang = lang;
const TX = {
  en: { full: 'Fullscreen', leave: 'Leave fullscreen', share: 'Share', close: 'Close', alt: 'Picture to share', box: 'Text to share', img: 'Copy picture', txt: 'Copy text + link', save: 'Download picture', more: 'More…',
    how: 'Copy the picture and paste it into a chat. Then do the same with the text and link.', howTxt: 'Copy the text and paste it into a chat.', okImg: 'Picture copied.', noImg: "The picture can't be copied here, so it was downloaded.", okTxt: 'Text and link copied.', noTxt: 'Text selected: press Ctrl+C.', okSave: 'Picture downloaded.',
    msg: 'Library of Seastar: interactive 3D stories and comics.' },
  it: { full: 'Schermo intero', leave: 'Esci da schermo intero', share: 'Condividi', close: 'Chiudi', alt: 'Immagine da condividere', box: 'Testo da condividere', img: 'Copia immagine', txt: 'Copia testo + link', save: 'Scarica immagine', more: 'Altro…',
    how: "Copia l'immagine e incollala in una chat. Poi fai lo stesso con testo e link.", howTxt: 'Copia il testo e incollalo in una chat.', okImg: 'Immagine copiata.', noImg: "Qui l'immagine non si può copiare, quindi è stata scaricata.", okTxt: 'Testo e link copiati.', noTxt: 'Testo selezionato: premi Ctrl+C.', okSave: 'Immagine scaricata.',
    msg: 'Library of Seastar: storie interattive in 3D e fumetti.' },
}[lang];
const $ = s => document.querySelector(s);

/* ---------- the shelf ---------- */
$('#shelf').innerHTML = BOOKS.map(b => `<li><a class="book" href="${b.folder}/" style="--c:${b.color}">
  <div class="vol"><div class="cover"><img src="covers/${b.folder}.webp" alt=""></div></div>
  <div class="board"><span class="label">${b[lang]}</span></div></a></li>`).join('');
$('#shelf').addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  e.preventDefault(); a.classList.add('open'); navigator.vibrate?.(12);
  setTimeout(() => { location.href = a.href; }, 360);
});
// Coming back with the back button: close the book again.
window.addEventListener('pageshow', () => document.querySelectorAll('.open').forEach(a => a.classList.remove('open')));

/* ---------- the sea star: a soft shape filled with marker strokes ---------- */
{
  const at = (r, d) => [r * Math.cos(d * Math.PI / 180), r * Math.sin(d * Math.PI / 180)].map(v => v.toFixed(1)).join(' ');
  let body = '', dots = '', hatch = '';
  for (let i = 0; i < 5; i++) {
    const d = -90 + i * 72;
    body += `${i ? 'L' : 'M'}${at(40, d - 9)}Q${at(50, d)} ${at(40, d + 9)}Q${at(20, d + 22)} ${at(19, d + 36)}Q${at(20, d + 50)} ${at(40, d + 63)}`;
    dots += [13, 23, 33].map((r, k) => `<circle cx="${at(r, d).split(' ')[0]}" cy="${at(r, d).split(' ')[1]}" r="${2.6 - k * .5}"/>`).join('');
  }
  for (let x = -90; x < 60; x += 4.2) hatch += `M${x} 50L${x + 42} -50`;
  $('#star svg').innerHTML = `<clipPath id="arm"><path d="${body}Z"/></clipPath><path d="${body}Z" fill="#f6a06f"/>
    <path clip-path="url(#arm)" d="${hatch}" stroke="#ee6a3c" stroke-width="2.8" fill="none"/>
    <g fill="#fff3df">${dots}</g><path d="${body}Z" fill="none" stroke="#123c4a" stroke-width="3" stroke-linejoin="round"/>`;
  const star = $('#star');
  star.onclick = () => { star.classList.remove('go'); void star.offsetWidth; star.classList.add('go'); navigator.vibrate?.(12); };
}

/* ---------- fullscreen ---------- */
const full = $('#full');
full.title = TX.full; full.setAttribute('aria-label', TX.full);
full.hidden = !document.fullscreenEnabled || matchMedia('(display-mode: fullscreen)').matches;
full.onclick = async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); } catch {} };
document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; full.setAttribute('aria-pressed', on); full.title = on ? TX.leave : TX.full; full.setAttribute('aria-label', full.title); });

/* ---------- share ---------- */
const PAGE = new URL('./', location.href).href.replace(/[?#].*$/, '');
const picture = fetch('share.png').then(r => r.ok ? r.blob() : null).catch(() => null);
$('#share').title = TX.share; $('#share').setAttribute('aria-label', TX.share);
$('#share').onclick = async () => {
  const text = `${TX.msg} ${PAGE}`, blob = await picture;
  const file = blob && new File([blob], 'library-of-seastar.png', { type: 'image/png' });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Library of Seastar', text: TX.msg, url: PAGE });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text);
};
function sharePanel(file, text) {
  $('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog');
  const btn = (a, t) => `<button type="button" class="b" data-a="${a}">${t}</button>`;
  d.id = 'sharePanel'; d.setAttribute('aria-label', TX.share);
  d.innerHTML = `<header><h2>${TX.share}</h2><button type="button" class="b i" data-a="close" aria-label="${TX.close}">✕</button></header>
    ${src ? `<img src="${src}" alt="${TX.alt}">` : ''}<textarea readonly rows="3" aria-label="${TX.box}"></textarea>
    <div>${src ? btn('img', TX.img) : ''}${btn('txt', TX.txt)}${src ? btn('save', TX.save) : ''}${navigator.share ? btn('more', TX.more) : ''}</div>
    <p role="status">${src ? TX.how : TX.howTxt}</p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; };
  box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say(TX.okImg); } catch { save(); say(TX.noImg); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say(TX.okTxt); } catch { box.select(); say(TX.noTxt); }
    if (a === 'save') { save(); say(TX.okSave); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Library of Seastar', text, url: PAGE }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}
