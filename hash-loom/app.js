if ('serviceWorker' in navigator) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
const APP = 'hash-loom';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = s => document.querySelector(s), enc = new TextEncoder();
const num = (n, w) => `${n.toLocaleString('en')} ${w}${n === 1 ? '' : 's'}`;
const size = b => { const u = ['bytes', 'KB', 'MB', 'GB']; let i = 0; while (b >= 1000 && i < 3) { b /= 1000; i++; } return i ? `${b.toFixed(b < 10 ? 1 : 0)} ${u[i]}` : num(b, 'byte'); };
let kind = 'text', hash = '', files = [], cur = -1, recap = null, recapTimer = 0;

/* The cloth: 16 x 16 crossings, one per bit. 1 = blue warp thread on top, 0 = coloured weft on top. */
const DYES = ['#c22f4e', '#d9622b', '#c98a12', '#4f8a3c', '#16877f', '#2f7fc1', '#7d4bb8', '#b8408f'];   // the first 3 bits pick one
const bitsOf = h => Array.from({ length: 256 }, (_, i) => parseInt(h[i >> 2], 16) >> (3 - i % 4) & 1);
function weave(ctx, h, x0, y0, S, rows = 16) {
  const c = S / 16, g = c * .09, bits = bitsOf(h), dye = DYES[parseInt(h[0], 16) >> 1], warp = '#2b3789';
  const shade = (x, y, w, t, vert) => {   // rounded edges make the thread look like it dives under
    const gr = vert ? ctx.createLinearGradient(0, y, 0, y + t) : ctx.createLinearGradient(x, 0, x + w, 0);
    gr.addColorStop(0, 'rgba(8,10,40,.38)'); gr.addColorStop(.22, 'rgba(255,255,255,.10)'); gr.addColorStop(.5, 'rgba(255,255,255,.2)'); gr.addColorStop(.78, 'rgba(255,255,255,.10)'); gr.addColorStop(1, 'rgba(8,10,40,.38)');
    ctx.fillStyle = gr; ctx.fillRect(x, y, w, t);
  };
  ctx.fillStyle = '#141a45'; ctx.fillRect(x0, y0, S, S);
  for (let i = 0; i < 16; i++) { ctx.fillStyle = warp; ctx.fillRect(x0 + i * c + g, y0, c - 2 * g, S); }
  for (let r = 0; r < rows; r++) for (let k = 0; k < 16; k++) {
    const on = bits[r * 16 + k]; let a = k;
    if (on) { if (r && bits[(r - 1) * 16 + k]) continue;
      const x = x0 + k * c + g, y = y0 + r * c; let end = r; while (end < rows && bits[end * 16 + k]) end++;
      ctx.fillStyle = warp; ctx.fillRect(x, y, c - 2 * g, (end - r) * c); shade(x, y, c - 2 * g, (end - r) * c, true); }
    else if (!k || bits[r * 16 + k - 1]) { while (a < 16 && !bits[r * 16 + a]) a++;
      const x = x0 + k * c, y = y0 + r * c + g; ctx.fillStyle = dye; ctx.fillRect(x, y, (a - k) * c, c - 2 * g); shade(x, y, (a - k) * c, c - 2 * g, false); }
  }
}
const cloth = $('#cloth'); let anim = 0;
function drawCloth(animate) {
  cancelAnimationFrame(anim);
  const S = Math.round(cloth.clientWidth * devicePixelRatio); if (!S) return;
  if (cloth.width !== S) cloth.width = cloth.height = S;
  const ctx = cloth.getContext('2d'), paint = r => hash ? weave(ctx, hash, 0, 0, S, r) : ctx.clearRect(0, 0, S, S);
  if (!animate || !hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return paint(16);
  const t0 = performance.now();
  (function f() { const r = Math.min(16, Math.floor((performance.now() - t0) / 45)); paint(r); if (r < 16) anim = requestAnimationFrame(f); })();
}
new ResizeObserver(() => drawCloth()).observe(cloth);

/* The characters spin and settle from left to right each time the hash changes. */
let spinId = 0;
function spin(h) {
  cancelAnimationFrame(spinId);
  const t0 = performance.now(), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  (function f() {
    const done = still || !h ? 64 : Math.floor((performance.now() - t0) / 6);
    $('#hex').innerHTML = h ? h.match(/.{8}/g).map((x, w) => { const n = Math.max(0, Math.min(8, done - w * 8));
      return `<span>${x.slice(0, n)}${n < 8 ? `<i>${Array.from({ length: 8 - n }, () => (Math.random() * 16 | 0).toString(16)).join('')}</i>` : ''}</span>`; }).join('') : '';
    if (done < 64) spinId = requestAnimationFrame(f);
  })();
}

function setHash(h, stats, animate) {
  hash = h; $('#stats').textContent = stats;
  spin(h);
  $('#copy').disabled = $('#copyTop').disabled = $('#share').disabled = !h;
  drawCloth(animate); check();
  recap = null; clearTimeout(recapTimer); if (h) recapTimer = setTimeout(() => { recap = buildRecap(h); }, 300);
}
function check() {
  const raw = $('#expect').value.trim(), low = raw.toLowerCase(), one = /[0-9a-f]{64}/;
  const v = (low.match(one) || low.replace(/[\s:]/g, '').match(one))?.[0], o   // spaces between groups are fine
    = $('#verdict');
  const same = v && v === hash;
  o.textContent = !raw || !hash ? '' : !v ? 'A SHA-256 hash has 64 characters, 0–9 and a–f' : same ? '✓ Identical' : '✕ Different';
  o.className = same ? '' : 'no';
}
$('#expect').oninput = check;

/* Text */
function hashText(animate) {
  const t = $('#text').value, b = enc.encode(t);
  setHash(sha256(b), `${num([...t].length, 'character')}, ${size(b.length)}`, animate);
}
$('#text').oninput = () => { hashText(); };
$('#text').addEventListener('focus', () => { if ($('#text').value === 'hello') $('#text').select(); }, { once: true });   // typing replaces the sample

/* Files */
function listFiles() {
  $('#files').innerHTML = ''; files.forEach((f, i) => {
    const li = document.createElement('li'), b = document.createElement('button');
    b.innerHTML = '<span class="n"></span><span class="z"></span><i></i>'; b.firstChild.textContent = f.file.name;
    b.onclick = () => showFile(i, true); f.el = b; li.append(b); $('#files').append(li); paintFile(f, i);
  });
}
function paintFile(f, i) {
  f.el.querySelector('.z').textContent = f.err ? "Couldn't read" : f.hash ? size(f.file.size) : `${Math.floor(f.p * 100)}%`;
  f.el.querySelector('i').style.width = f.hash || f.err ? 0 : f.p * 100 + '%';
  f.el.setAttribute('aria-pressed', i === cur);
}
function showFile(i, animate) {
  cur = i; files.forEach(paintFile); const f = files[i];
  if (f?.hash) setHash(f.hash, size(f.file.size), animate); else setHash('', f?.err ? "This file couldn't be read" : f ? 'Weaving…' : '');
}
let batch = 0;
async function addFiles(list) {
  if (!list.length) return;
  const me = ++batch; setKind('file');
  files = Array.from(list, file => ({ file, p: 0 })); cur = 0; listFiles(); showFile(0);
  for (const [i, f] of files.entries()) {
    try { f.hash = await hashFile(f.file, p => { f.p = p; if (me === batch) paintFile(f, i); }, () => me !== batch); }
    catch { f.err = true; }
    if (me !== batch) return;
    if (i === cur && kind === 'file') showFile(i, true); else paintFile(f, i);
  }
}
$('#pick').onclick = () => $('#file').click();
$('#file').onchange = e => { addFiles([...e.target.files]); e.target.value = ''; };
addEventListener('dragover', e => { if (e.dataTransfer?.types.includes('Files')) { e.preventDefault(); document.body.classList.add('drag'); } });
addEventListener('dragleave', e => { if (!e.relatedTarget) document.body.classList.remove('drag'); });
addEventListener('drop', e => { document.body.classList.remove('drag'); if (e.dataTransfer?.files.length) { e.preventDefault(); go('hash'); addFiles([...e.dataTransfer.files]); } });
function setKind(k) {
  kind = k; $('#textBox').hidden = k !== 'text'; $('#fileBox').hidden = k !== 'file';
  document.querySelectorAll('#kind button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === k));
  if (k === 'text') hashText(); else showFile(cur);
}
$('#kind').onclick = e => { const k = e.target.dataset.v; if (k && k !== kind) setKind(k); };

/* Views */
function go(v) {
  $('#hash').hidden = v !== 'hash'; $('#story').hidden = v !== 'story';
  document.querySelectorAll('[data-go]').forEach(b => b.setAttribute('aria-pressed', b.dataset.go === v));
  if (v === 'story') { $('#trace').value = $('#text').value.replace(/\n/g, ' '); Story.open($('#text').value); } else { Story.close(); drawCloth(); }
  scrollTo(0, 0);
}
document.querySelector('header nav').onclick = e => { const v = e.target.dataset.go; if (v) go(v); };
$('#trace').oninput = e => { $('#text').value = e.target.value; if (kind === 'text') hashText(); Story.set(e.target.value); };

let toastTimer; function toast(t) { const o = $('#toast'); o.textContent = t; o.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => o.classList.remove('on'), 1600); }
$('#copy').onclick = $('#copyTop').onclick = async () => {
  try { await navigator.clipboard.writeText(hash); toast('Hash copied'); }
  catch { getSelection().selectAllChildren($('#hex')); toast('Hash selected, copy it by hand'); }
};

// Selecting the hash by hand copies it without the gaps between the groups.
document.addEventListener('copy', e => {
  const s = getSelection(), t = s.toString().replace(/\s/g, '');
  if (!t || !($('#hex').contains(s.anchorNode) && $('#hex').contains(s.focusNode) || /^[0-9a-f]{64}$/.test(t))) return;
  e.clipboardData.setData('text/plain', t); e.preventDefault();
});

/* Theme and fullscreen */
function setTheme(t) { document.documentElement.dataset.theme = t; $('meta[name=theme-color]').content = t === 'dark' ? '#12162e' : '#eceff6'; }
let theme = store.get('theme', 'light'); setTheme(theme);
$('#theme').onclick = () => { theme = theme === 'dark' ? 'light' : 'dark'; store.set('theme', theme); setTheme(theme); };
const full = $('#full');
full.hidden = !document.fullscreenEnabled || matchMedia('(display-mode: fullscreen)').matches;
full.onclick = async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); } catch {} };
document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; full.setAttribute('aria-pressed', on); full.title = on ? 'Leave fullscreen' : 'Fullscreen'; full.setAttribute('aria-label', full.title); });

/* Share: the picture shows only the hash, never the text or the file name. */
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
async function buildRecap(h) {
  await Promise.all([document.fonts.load('800 60px Schibsted'), document.fonts.load('500 40px RHMono')]).catch(() => {});
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const x = c.getContext('2d');
  x.fillStyle = '#eceff6'; x.fillRect(0, 0, 1080, 1350); weave(x, h, 90, 90, 900);
  x.fillStyle = '#1a2150'; x.textBaseline = 'top'; x.font = '500 43px RHMono, monospace';
  h.match(/.{32}/g).forEach((l, i) => { const g = l.match(/.{8}/g); g.forEach((s, k) => { x.textAlign = k === 3 ? 'right' : 'left'; x.fillText(s, k === 3 ? 990 : 90 + k * 231, 1030 + i * 58); }); });
  x.textAlign = 'left'; x.font = '800 54px Schibsted, sans-serif'; x.fillText('Hash Loom', 90, 1190);
  x.font = '400 30px Schibsted, sans-serif'; x.fillStyle = '#59618a'; x.fillText(GAME_URL.replace(/^https?:\/\//, ''), 90, 1262);
  return new Promise(r => c.toBlob(r, 'image/png'));
}
async function share(withHash) {
  const text = withHash ? `This cloth is a SHA-256 hash: ${hash}\nWeave yours: ${GAME_URL}` : `Hash Loom: weave any text or file into its SHA-256 hash, and see how it works. ${GAME_URL}`;
  const blob = withHash ? await (recap ||= buildRecap(hash)).catch(() => null) : null;
  const file = blob && new File([blob], 'hash-loom.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Hash Loom', text });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text);
}
$('#share').onclick = () => share(true); $('#shareApp').onclick = () => share(false);
function sharePanel(file, text) {
  $('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog');
  d.id = 'sharePanel'; d.setAttribute('aria-label', 'Share');
  d.innerHTML = `<header><h2>Share</h2><button type="button" class="ico" data-a="close" aria-label="Close">✕</button></header>
    ${src ? `<img src="${src}" alt="Picture to share">` : ''}<textarea readonly rows="4" aria-label="Text to share"></textarea>
    <div>${src ? '<button type="button" data-a="img">Copy picture</button>' : ''}<button type="button" data-a="txt">Copy text + link</button>${src ? '<button type="button" data-a="save">Download picture</button>' : ''}${navigator.share ? '<button type="button" data-a="more">More…</button>' : ''}</div><p role="status"></p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; };
  box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Picture copied. Paste it into your chat.'); } catch { save(); say("The picture can't be copied here, so it was downloaded."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Text and link copied.'); } catch { box.select(); say('Text selected: press Ctrl+C to copy it.'); }
    if (a === 'save') { save(); say('Picture downloaded.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Hash Loom', text }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}

$('#text').value = 'hello'; setKind('text'); go('hash'); drawCloth(true);
