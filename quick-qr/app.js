if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

const APP = 'quick-qr'; // all arcade apps share one localStorage, so keys carry this prefix
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const APP_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
let toastT; const toast = t => { $('#toast').textContent = t; clearTimeout(toastT); toastT = setTimeout(() => { $('#toast').textContent = ''; }, 2600); };
const app = $('#app');

/* ---------- theme ---------- */
const setTheme = t => { document.documentElement.dataset.theme = t; store.set('theme', t); $('meta[name=theme-color]').content = t === 'dark' ? '#15171a' : '#ffffff'; Story.redraw(); };
setTheme(store.get('theme', 'light'));
$('#theme').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

/* ---------- fullscreen (hidden where it can't work, or when the installed app already fills the screen) ---------- */
$('#full').hidden = !document.fullscreenEnabled || matchMedia('(display-mode: fullscreen)').matches;
$('#full').onclick = async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); } catch { toast('Fullscreen is not available here'); } };
document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; $('#full').setAttribute('aria-pressed', on); $('#full').setAttribute('aria-label', on ? 'Leave fullscreen' : 'Fullscreen'); });

/* ---------- content types ---------- */
const enc = encodeURIComponent, digits = s => (s || '').replace(/[^\d+]/g, ''), w = s => (s || '').replace(/([\\;,:"])/g, '\\$1'), v = s => (s || '').replace(/([\\;,])/g, '\\$1').replace(/\n/g, '\\n');
const stamp = s => (s || '').replace(/[-:]/g, '') + (s ? '00' : '');
const F = (k, label, type = 'text', wide) => ({ k, label, type, wide });
const TYPES = {
  link: ['Link', [F('url', 'Web address', 'url', 1)], o => o.url && (/^[a-z][a-z\d+.-]*:/i.test(o.url.trim()) ? o.url.trim() : 'https://' + o.url.trim())],
  text: ['Text', [F('text', 'Any text', 'area')], o => o.text],
  wifi: ['Wi-Fi', [F('ssid', 'Network name'), F('pass', 'Password'), { k: 'sec', opts: [['WPA', 'WPA / WPA2 / WPA3'], ['WEP', 'WEP'], ['nopass', 'No password']] }, { k: 'hid', opts: [['', 'Visible network'], ['1', 'Hidden network']] }],
    o => o.ssid && `WIFI:T:${o.sec || 'WPA'};S:${w(o.ssid)};${o.sec === 'nopass' ? '' : `P:${w(o.pass)};`}${o.hid ? 'H:true;' : ''};`],
  contact: ['Contact', [F('first', 'First name'), F('last', 'Last name'), F('tel', 'Phone', 'tel'), F('mail', 'Email', 'email'), F('org', 'Company'), F('web', 'Website', 'url')],
    o => (o.first || o.last) && ['BEGIN:VCARD', 'VERSION:3.0', `N:${v(o.last)};${v(o.first)};;;`, `FN:${v([o.first, o.last].filter(Boolean).join(' '))}`, o.org && `ORG:${v(o.org)}`, o.tel && `TEL;TYPE=CELL:${o.tel}`, o.mail && `EMAIL:${o.mail}`, o.web && `URL:${o.web}`, 'END:VCARD'].filter(Boolean).join('\r\n')],
  email: ['Email', [F('to', 'To', 'email', 1), F('sub', 'Subject', 'text', 1), F('body', 'Message', 'text', 1)], o => o.to && `mailto:${o.to.trim()}${[o.sub && 'subject=' + enc(o.sub), o.body && 'body=' + enc(o.body)].filter(Boolean).map((x, i) => (i ? '&' : '?') + x).join('')}`],
  phone: ['Phone call', [F('tel', 'Number, with country code', 'tel', 1)], o => digits(o.tel) && 'tel:' + digits(o.tel)],
  sms: ['SMS', [F('tel', 'Number, with country code', 'tel', 1), F('body', 'Message', 'text', 1)], o => digits(o.tel) && `SMSTO:${digits(o.tel)}:${o.body || ''}`],
  wa: ['WhatsApp', [F('tel', 'Number, with country code', 'tel', 1), F('body', 'Message', 'text', 1)], o => digits(o.tel) && `https://wa.me/${digits(o.tel).replace(/^(\+|00)/, '')}${o.body ? '?text=' + enc(o.body) : ''}`],
  geo: ['Place', [F('lat', 'Latitude'), F('lon', 'Longitude'), { k: 'here', btn: 'Use where I am' }], o => { const a = parseFloat(String(o.lat || '').replace(',', '.')), b = parseFloat(String(o.lon || '').replace(',', '.')); return Math.abs(a) <= 90 && Math.abs(b) <= 180 ? `geo:${a},${b}` : ''; }],
  event: ['Event', [F('name', 'Event', 'text', 1), F('from', 'Starts', 'datetime-local'), F('to', 'Ends', 'datetime-local'), F('where', 'Place', 'text', 1)],
    o => o.name && o.from && ['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', `SUMMARY:${v(o.name)}`, `DTSTART:${stamp(o.from)}`, o.to && `DTEND:${stamp(o.to)}`, o.where && `LOCATION:${v(o.where)}`, 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean).join('\r\n')],
  sepa: ['SEPA payment (€)', [F('name', 'Pay to', 'text', 1), F('iban', 'IBAN', 'text', 1), F('amt', 'Amount in €'), F('msg', 'Message')],
    o => { const a = parseFloat(String(o.amt || '').replace(',', '.')); return o.name && o.iban && ['BCD', '002', '1', 'SCT', '', o.name.slice(0, 70), o.iban.replace(/\s/g, '').toUpperCase(), a > 0 ? 'EUR' + a.toFixed(2) : '', '', '', (o.msg || '').slice(0, 140)].join('\n'); }],
};
const PLACEHOLDER = { url: 'example.com' };

/* ---------- state ---------- */
const DEF = { code: '#17191c', eye: '#17191c', pupil: '#17191c', back: '#ffffff', code2: '#1d5fbf', grad: 'none', clear: false, shape: 'dots', round: 0, eyeOut: 'square', eyeIn: 'square', logo: null, logoId: '', logoW: 22, logoH: 22, logoPad: 'square', label: '', labelStyle: 'below', labelSize: 9, labelCol: '#17191c', labelBack: '#f2c14e', ecc: 'M', margin: 4, corner: 20, mask: -1, px: 1024 };
const S = { ...DEF, ...store.get('style', {}) };
let type = store.get('type', 'link'); if (!TYPES[type]) type = 'link';
const vals = { link: { url: store.get('url', '') } }; // only the link is remembered: Wi-Fi passwords and IBANs are not
let recipe = null; // set by "Remake it": how the scanned code was built
let qr = null, geo = null, logoImg = null, payload = '';

/* ---------- content panel ---------- */
$('#type').innerHTML = Object.entries(TYPES).map(([k, t]) => `<option value="${k}">${t[0]}</option>`).join('');
function drawFields() {
  const o = vals[type] ||= {}; $('#type').value = type;
  $('#fields').innerHTML = TYPES[type][1].map(f => f.opts ? `<select data-k="${f.k}" aria-label="${f.opts[0][1]}">${f.opts.map(([a, b]) => `<option value="${a}"${o[f.k] === a ? ' selected' : ''}>${b}</option>`).join('')}</select>`
    : f.btn ? `<button class="pri wide" id="${f.k}">${f.btn}</button>`
    : f.type === 'area' ? `<textarea data-k="${f.k}" placeholder="${f.label}" aria-label="${f.label}">${esc(o[f.k] || '')}</textarea>`
    : `<label${f.wide ? ' class="wide"' : ''}><span>${f.label}</span><input type="${f.type}" data-k="${f.k}" value="${esc(o[f.k] || '')}" placeholder="${PLACEHOLDER[f.k] || ''}" autocomplete="off" autocapitalize="${/url|email/.test(f.type) || f.k === 'pass' ? 'none' : 'sentences'}" spellcheck="false"></label>`).join('');
}
$('#type').onchange = e => { type = e.target.value; store.set('type', type); drawFields(); update(); };
$('#fields').addEventListener('input', e => { const k = e.target.dataset.k; if (!k) return; vals[type][k] = e.target.value; if (k === 'url') store.set('url', e.target.value); update(); });
$('#fields').addEventListener('click', e => {
  if (e.target.id !== 'here') return;
  if (!navigator.geolocation) return toast('Location is not available here');
  toast('Finding you…');
  navigator.geolocation.getCurrentPosition(p => { vals.geo = { lat: p.coords.latitude.toFixed(6), lon: p.coords.longitude.toFixed(6) }; if (type === 'geo') { drawFields(); update(); } toast('Found'); }, () => toast('No location. Type the numbers instead.'), { enableHighAccuracy: true, timeout: 12000 });
});

/* ---------- option controls ---------- */
const P = d => `<svg viewBox="0 0 24 24"><path fill-rule="evenodd" d="${d}"/></svg>`;
const eyeD = (o, a, b) => { const q = b - a, r = { square: 0, round: q * .28, circle: q / 2, drop: q / 2 }[o], c = o === 'drop' ? 0 : r; return `M${a + r} ${a}H${b - r}${r ? `A${r} ${r} 0 0 1 ${b} ${a + r}` : ''}V${b - c}${c ? `A${c} ${c} 0 0 1 ${b - c} ${b}` : ''}H${a + r}${r ? `A${r} ${r} 0 0 1 ${a} ${b - r}` : ''}V${a + r}${r ? `A${r} ${r} 0 0 1 ${a + r} ${a}` : ''}Z`; };
const PICK = {
  shape: [['dots', 'Separate', 'M3 3h5.5v5.5H3zM9.3 3h5.5v5.5H9.3zM3 9.3h5.5v5.5H3zM15.5 9.3H21v5.5h-5.5zM9.3 15.5h5.5V21H9.3zM15.5 15.5H21V21h-5.5z'], ['merge', 'Merged', 'M6 3h6a3 3 0 0 1 0 6H9v3a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM18 9a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-6a3 3 0 0 1 0-6h3v-3a3 3 0 0 1 3-3z'], ['barv', 'Upright bars', 'M3 3h4.5v12H3zM9.8 9h4.5v12H9.8zM16.5 3H21v7h-4.5zM16.5 13H21v8h-4.5z'], ['barh', 'Lying bars', 'M3 3h12v4.5H3zM9 9.8h12v4.5H9zM3 16.5h7V21H3zM13 16.5h8V21h-8z'], ['diamond', 'Diamonds', 'M7 2l5 5-5 5-5-5zM17 2l5 5-5 5-5-5zM12 12l5 5-5 5-5-5z']].map(([a, b, c]) => [a, b, P(c)]),
  eyeOut: ['square', 'round', 'circle', 'drop'].map(k => [k, k, P(eyeD(k, 2, 22) + eyeD(k, 5.5, 18.5))]),
  eyeIn: ['square', 'round', 'circle', 'drop'].map(k => [k, k, P(eyeD(k, 5, 19))]),
};
for (const [k, l] of Object.entries(PICK)) $(`[data-seg="${k}"]`).innerHTML = l.map(([a, b, c]) => `<button data-v="${a}" aria-label="${b}">${c}</button>`).join('');
const PRESETS = [['#17191c', '#17191c', '#ffffff'], ['#0b3d91', '#d7263d', '#ffffff'], ['#14532d', '#14532d', '#e8f5d9'], ['#5b1a6e', '#c2185b', '#fff0f6'], ['#7a2e0e', '#17191c', '#ffe3b0'], ['#0a5a66', '#0a5a66', '#d9f6f4'], ['#1a1a4b', '#e4572e', '#fdf3c9']];
$('#presets').innerHTML = PRESETS.map((p, i) => `<button data-i="${i}" style="background:${p[2]}" aria-label="Colours ${i + 1}"><i style="background:linear-gradient(135deg,${p[0]} 50%,${p[1]} 50%)"></i></button>`).join('');
$('#presets').onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const p = PRESETS[b.dataset.i]; Object.assign(S, { code: p[0], eye: p[1], pupil: p[1], back: p[2], labelCol: p[0], grad: 'none', clear: false }); sync(); update(); };

const sync = () => {
  $$('[data-seg]').forEach(s => [...s.children].forEach(b => b.setAttribute('aria-pressed', String(S[s.dataset.seg]) === b.dataset.v)));
  $$('[data-s]').forEach(i => { if (i.value !== String(S[i.dataset.s])) i.value = S[i.dataset.s]; });
  $('#fadeTo').classList.toggle('off', S.grad === 'none');
  $$('#logos [data-l], #logoList [data-l]').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === (S.logoId || 'none')));
};
$$('[data-seg]').forEach(s => s.addEventListener('click', e => {
  const b = e.target.closest('[data-v]'); if (!b) return; const k = s.dataset.seg, x = b.dataset.v;
  S[k] = k === 'clear' ? x === 'true' : k === 'mask' || k === 'px' ? +x : x; sync(); update();
}));
$$('[data-s]').forEach(i => i.addEventListener('input', () => {
  const k = i.dataset.s, x = i.type === 'range' ? +i.value : i.value;
  if (k === 'code') for (const o of ['eye', 'pupil']) if (S[o] === S.code) S[o] = x; // eyes follow the dots until they get their own colour
  if (k === 'eye' && S.pupil === S.eye) S.pupil = x;
  S[k] = x; sync(); update();
}));
const pickTab = t => { app.dataset.tab = t; $$('.tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === t)); layoutPanels(); };
const wide = matchMedia('(min-width: 1100px) and (min-height: 600px)');
const layoutPanels = () => $$('.panels section').forEach(s => { s.hidden = !wide.matches && s.dataset.p !== app.dataset.tab; });
wide.onchange = layoutPanels; $('.tabs').onclick = e => { if (e.target.dataset.tab) pickTab(e.target.dataset.tab); };

/* ---------- logo ---------- */
const GLYPH = Object.fromEntries(Object.values(LOGOS).flat()), nice = k => k.replace(/-/g, ' ');
const glyph = (k, c = 'currentColor') => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="480" height="480"><path fill="${c}" d="${GLYPH[k]}"/></svg>`;
const logoBtn = k => `<button data-l="${k}" aria-label="${nice(k)}" title="${nice(k)}">${glyph(k)}</button>`;
let quick = ['heart', 'wifi-high', 'coffee', 'cat']; // shortcuts in the row; a logo picked from the full list takes the first place
const drawLogos = () => { $('#quick').innerHTML = quick.map(logoBtn).join(''); };
$('#logos').innerHTML = `<button data-l="none" aria-label="No logo"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8.5"/><path d="M6 18 18 6"/></svg></button><span id="quick"></span><button class="up" id="allLogos">All</button><button class="up" data-l="own">Upload</button><input type="file" id="logoFile" accept="image/*" hidden>`;
drawLogos();
$('#logoList').innerHTML = Object.entries(LOGOS).map(([c, l]) => `<section data-c="${c.toLowerCase()}"><h3>${c}</h3><div>${l.map(([k]) => logoBtn(k)).join('')}</div></section>`).join('');
$('#allLogos').onclick = () => { $('#logoFind').value = ''; $('#logoFind').dispatchEvent(new Event('input')); $('#logoBox').showModal(); sync(); $('#logoList [aria-pressed="true"]')?.scrollIntoView({ block: 'center' }); };
$('#logoFind').oninput = e => {
  const q = e.target.value.trim().toLowerCase(); let any = false;
  $$('#logoList section').forEach(x => { const all = x.dataset.c.includes(q); let n = 0; x.querySelectorAll('button').forEach(b => { b.hidden = !(all || nice(b.dataset.l).includes(q)); if (!b.hidden) n++; }); x.hidden = !n; any ||= n > 0; });
  $('#logoNone').hidden = any;
};
$('#logoList').onclick = e => { const id = e.target.closest('[data-l]')?.dataset.l; if (!id) return; if (!quick.includes(id)) { quick = [id, ...quick].slice(0, 4); drawLogos(); } $('#logoBox').close(); builtIn(id); };
async function useLogo(src, id) {
  const img = new Image(); img.src = src; try { await img.decode(); } catch { return toast('That picture will not open'); }
  const c = document.createElement('canvas'), k = Math.min(1, 640 / Math.max(img.naturalWidth || 480, img.naturalHeight || 480)), W = Math.round((img.naturalWidth || 480) * k), H = Math.round((img.naturalHeight || 480) * k);
  c.width = W; c.height = H; c.getContext('2d').drawImage(img, 0, 0, W, H);
  const out = new Image(); out.src = c.toDataURL('image/png'); await out.decode(); logoImg = out; S.logo = out.src;
  if (S.logoId !== id || id === 'own') { const m = S.logoId ? Math.max(S.logoW, S.logoH) : 22; S.logoW = Math.round(m * Math.min(1, W / H)); S.logoH = Math.round(m * Math.min(1, H / W)); S.logoW = Math.max(8, S.logoW); S.logoH = Math.max(8, S.logoH); }
  if (!S.logoId && 'LM'.includes(S.ecc)) S.ecc = 'H'; // a logo hides squares, so use the strongest repair
  S.logoId = id; sync(); update();
}
const builtIn = id => useLogo('data:image/svg+xml,' + enc(glyph(id, S.code)), id);
$('#logos').addEventListener('click', e => {
  const id = e.target.closest('[data-l]')?.dataset.l; if (!id) return;
  if (id === 'none') { S.logo = null; S.logoId = ''; logoImg = null; sync(); update(); } else if (id === 'own') $('#logoFile').click(); else builtIn(id);
});
$('#logoFile').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; const r = new FileReader(); r.onload = () => useLogo(r.result, 'own'); r.readAsDataURL(f); };

/* ---------- build + self-check ---------- */
let checkT, glyphCol = '';
function update() {
  if (GLYPH[S.logoId] && glyphCol !== S.code) { glyphCol = S.code; builtIn(S.logoId); }
  payload = TYPES[type][2](vals[type] || {}) || ''; const ghost = !payload;
  if (recipe && payload !== recipe.text) { Object.assign(S, recipe.before); recipe = null; sync(); } // new content: back to your own settings
  qr = QR.encode(payload || APP_URL.replace(/^file:.*/, 'https://paul1909.github.io/quick-qr/'), { ecc: S.ecc, mask: S.mask, ...(recipe && { min: recipe.ver, segs: recipe.segs }) });
  $('#code').classList.toggle('ghost', ghost); clearTimeout(checkT);
  if (!qr) { geo = null; $('#code').innerHTML = '<p class="none">Too much for one code</p>'; say('bad', 'Too long', 'Shorten it, or pick a lower "Damage protection"'); return; }
  geo = Draw.build(qr, S); $('#code').innerHTML = Draw.svg(geo);
  const size = `${qr.n} × ${qr.n} squares`;
  if (ghost) say('', 'Example', 'Fill in the content below'); else checkT = setTimeout(() => {
    const px = Math.min(1100, Math.max(260, Math.round(geo.W) * (qr.n > 90 ? 5 : 7))), r = Read.check(Draw.paint(geo, px, logoImg, '#ffffff'), payload);
    if (r === 'ok') return say('ok', 'Reads fine', size);
    if (r === 'inverted') return say('bad', 'Light on dark', 'Many scanners refuse it. Swap dots and back.');
    // find the culprit: try again in black on white, and without the logo
    const plain = { code: '#000000', eye: '#000000', pupil: '#000000', back: '#ffffff', grad: 'none', clear: false }, reads = (st, img) => Read.check(Draw.paint(Draw.build(qr, { ...S, ...st }), px, img, '#ffffff'), payload) === 'ok';
    const logoBad = !!S.logo && !reads(plain, logoImg), colourBad = !reads({ logo: null }, null) && reads({ ...plain, logo: null }, null);
    say('bad', 'Does not read', logoBad && colourBad ? 'Logo too big, and colours too hard to tell apart' : logoBad ? 'The logo hides too much. Make it smaller.' : colourBad ? 'Colours: use dark dots and eyes on a light back' : S.logo ? 'Make the logo smaller or the colours stronger' : 'Try more margin or a simpler shape');
  }, 140);
  const { logo, logoId, label, ...keep } = { ...S, ...recipe?.before }; store.set('style', keep);
}
function say(c, a, b) { const n = $('#verdict'); n.className = c; const h = `<b>${a}</b><span>${b}</span>`; if (n.innerHTML !== h) n.innerHTML = h; }

/* ---------- save and share ---------- */
$('#save').onclick = () => { if (!payload || !geo) return toast(payload ? 'Too much for one code' : 'Fill in the content first'); $('#saveNote').textContent = $('#verdict').classList.contains('bad') ? 'This one may not scan.' : ''; $('#saveBox').showModal(); };
$$('dialog [data-x]').forEach(b => { b.onclick = () => b.closest('dialog').close(); });
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));
$('#credits').onclick = () => $('#credBox').showModal();
const down = (blob, name) => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 8000); };
const png = px => new Promise(r => Draw.paint(geo, px, logoImg).toBlob(r, 'image/png'));
$('#saveBox .grid').onclick = async e => {
  const k = e.target.dataset.dl; if (!k) return; const name = `qr-${type}`;
  try {
    if (k === 'png') down(await png(S.px), name + '.png');
    if (k === 'svg') down(new Blob([Draw.svg(geo, S.px)], { type: 'image/svg+xml' }), name + '.svg');
    if (k === 'pdf') down(Draw.pdf(geo, logoImg), name + '.pdf');
    if (k === 'copy') { await navigator.clipboard.write([new ClipboardItem({ 'image/png': png(S.px) })]); return toast('Picture copied'); }
    if (k === 'share') { const f = new File([await png(Math.min(S.px, 1024))], name + '.png', { type: 'image/png' }); $('#saveBox').close(); return share(f, `Made with Quick QR: ${APP_URL}`); }
    $('#saveBox').close(); toast('Saved');
  } catch { toast(k === 'copy' ? 'Copying is blocked here. Save the PNG instead.' : 'That did not work'); }
};
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
async function share(file, text) {
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Quick QR', text, url: file ? undefined : APP_URL });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text);
}
function sharePanel(file, text) {
  $('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog'); d.id = 'sharePanel'; d.setAttribute('aria-label', 'Share');
  d.innerHTML = `<header><h2>Share</h2><button class="ico" data-a="close" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>${src ? `<img src="${src}" alt="Picture to share">` : ''}<textarea readonly rows="2" aria-label="Text to share"></textarea><div class="acts">${src ? '<button data-a="img">Copy picture</button>' : ''}<button data-a="txt">Copy text + link</button>${src ? '<button data-a="save">Download picture</button>' : ''}${navigator.share ? '<button data-a="more">More…</button>' : ''}</div><p role="status"></p>`;
  const box = d.querySelector('textarea'), tell = t => { d.querySelector('[role=status]').textContent = t; }; box.value = text;
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close(); const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); tell('Picture copied. Paste it into your chat.'); } catch { down(file, file.name); tell('Copying is blocked here, so it was downloaded.'); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); tell('Text and link copied.'); } catch { box.select(); tell('Text selected. Press Ctrl+C.'); }
    if (a === 'save') { down(file, file.name); tell('Picture downloaded.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Quick QR', text, url: APP_URL }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('.acts button').focus();
}
$('#shareApp').onclick = () => share(null, `Make and read QR codes, and see how they work: ${APP_URL}`);

/* ---------- scan ---------- */
const video = $('#video'), shot = $('#shot'); let stream = null, loop = 0, facing = 'environment', found = null, busy = 0;
let past = store.get('past', []).map(x => typeof x === 'string' ? { t: x } : x);
function stopCam() { cancelAnimationFrame(loop); loop = 0; stream?.getTracks().forEach(t => t.stop()); stream = null; video.srcObject = null; video.hidden = true; $('#camTools').hidden = true; $('#idle').hidden = !shot.hidden; }
async function startCam() {
  const id = ++busy; stopCam(); shot.hidden = true; $('.cam').classList.remove('still'); $('#again').hidden = true; $('#idle').hidden = false;
  if (!navigator.mediaDevices?.getUserMedia) return note('No camera here', 'Open a picture instead.');
  let s; try { s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: facing, width: { ideal: 1920 }, height: { ideal: 1080 } } }); }
  catch (e) { return note(e.name === 'NotAllowedError' ? 'Camera blocked' : 'No camera found', e.name === 'NotAllowedError' ? "Allow it in the browser's site settings, or open a picture." : 'Open a picture instead.'); }
  if (id !== busy || app.dataset.view !== 'scan') return s.getTracks().forEach(t => t.stop());
  stream = s; video.srcObject = s; video.hidden = false; $('#idle').hidden = true; $('#camTools').hidden = false; $('#result').innerHTML = '';
  await video.play().catch(() => {});
  $('#torch').hidden = !s.getVideoTracks()[0].getCapabilities?.().torch; $('#torch').setAttribute('aria-pressed', 'false');
  navigator.mediaDevices.enumerateDevices().then(l => { $('#flip').hidden = l.filter(d => d.kind === 'videoinput').length < 2; }).catch(() => {});
  let last = 0, work = false, since = 0;
  const tick = async now => {
    if (stream !== s) return; loop = requestAnimationFrame(tick);
    if (work || now - last < 110 || video.readyState < 2) return; work = true; last = now;
    const t = await Read.frame(video); work = false;
    if (t && stream === s) { const c = document.createElement('canvas'); c.width = video.videoWidth; c.height = video.videoHeight; c.getContext('2d').drawImage(video, 0, 0); const rec = Read.recipe(c, c.width, c.height, t); since ||= now; if (!rec && now - since < 900) return; shot.src = c.toDataURL('image/jpeg', .8); shot.style.objectFit = 'cover'; shot.hidden = false; stopCam(); hit(t, rec); }
  };
  loop = requestAnimationFrame(tick);
}
function hit(t, rec) { navigator.vibrate?.(30); $('.cam').classList.add('still'); $('#again').hidden = false; result(t, rec); past = [{ t, rec }, ...past.filter(x => x.t !== t)].slice(0, 20); store.set('past', past); drawPast(); }
const note = (a, b) => { found = null; $('#result').innerHTML = `<p class="kind">${b}</p><h2>${a}</h2>`; };
function result(t, rec) {
  const r = found = { ...Read.parse(t), raw: t, rec };
  if (rec) r.rows = [...r.rows, ['Pattern', `${rec.ver * 4 + 17} × ${rec.ver * 4 + 17}, damage protection ${{ L: 7, M: 15, Q: 25, H: 30 }[rec.ecc]}%, mask ${rec.mask}`]];
  $('#result').innerHTML = `<p class="kind">${r.kind}</p><h2>${esc(r.title || r.kind)}</h2>${r.rows.length ? `<dl>${r.rows.map(([a, b]) => `<dt${a === 'Careful' ? ' class="careful"' : ''}>${a}</dt><dd${a === 'Careful' ? ' class="careful"' : ''}>${esc(b)}</dd>`).join('')}</dl>` : ''}<div class="acts">${r.go && /^(https?|mailto|tel|sms|geo):/i.test(r.go[1]) ? `<a class="pri" href="${esc(r.go[1])}" target="_blank" rel="noopener noreferrer">${r.go[0]}</a>` : ''}${r.copy ? `<button class="pri" data-r="copy">${r.copy[0]}</button>` : ''}${r.file ? '<button class="pri" data-r="file">Save</button>' : ''}<button data-r="raw">Copy text</button><button data-r="edit">Remake it</button></div>`;
}
$('#result').onclick = async e => {
  const k = e.target.dataset.r; if (!k || !found) return;
  if (k === 'copy' || k === 'raw') try { await navigator.clipboard.writeText(k === 'copy' ? found.copy[1] : found.raw); toast('Copied'); } catch { toast('Copying is blocked here'); }
  if (k === 'file') { let t = found.raw; if (found.ics && !/BEGIN:VCALENDAR/i.test(t)) t = `BEGIN:VCALENDAR\r\nVERSION:2.0\r\n${t}\r\nEND:VCALENDAR`; down(new Blob([t], { type: found.file[1] }), found.file[0]); }
  if (k === 'edit') { const rec = found.rec; recipe = null;
    if (found.kind === 'Link' && found.raw === found.raw.trim()) { type = 'link'; vals.link = { url: found.raw }; } else { type = 'text'; vals.text = { text: found.raw }; } if (rec) { // same squares as the original: its recipe, plain shapes, nothing on top
      recipe = { ...rec, text: found.raw, before: { ecc: S.ecc, mask: S.mask } };
      Object.assign(S, { ecc: rec.ecc, mask: rec.mask, shape: 'dots', round: 0, eyeOut: 'square', eyeIn: 'square', logo: null, logoId: '', label: '' }); logoImg = null; sync();
    }
    drawFields(); pickTab('content'); go('make'); update(); toast(rec ? 'Same pattern as the original' : 'Same content. The pattern was not clear enough to copy.');
  }
};
function drawPast() { $('#past').innerHTML = past.length ? `<div class="top"><span>Earlier</span><button data-clear>Clear</button></div>` + past.map((x, i) => { const p = Read.parse(x.t); return `<button class="item" data-i="${i}"><span>${p.kind}</span><b>${esc(p.title)}</b></button>`; }).join('') : ''; }
$('#past').onclick = e => { if ('clear' in e.target.dataset) { past = []; store.set('past', past); drawPast(); return; } const b = e.target.closest('[data-i]'); if (b) { const x = past[b.dataset.i]; result(x.t, x.rec); $('.found').scrollTop = 0; } };
async function readPic(f) {
  busy++; stopCam(); shot.src = URL.createObjectURL(f); shot.style.objectFit = 'contain';
  try { await shot.decode(); } catch { return note('That picture will not open', 'Try another one.'); }
  shot.hidden = false; $('#idle').hidden = true; $('.cam').classList.add('still'); $('#again').hidden = false;
  const t = await Read.still(shot, shot.naturalWidth, shot.naturalHeight); t ? hit(t, Read.recipe(shot, shot.naturalWidth, shot.naturalHeight, t)) : note('No QR code found', 'Crop closer to the code and try again.');
}
$('#camOn').onclick = $('#again').onclick = startCam; $('#camOff').onclick = () => { busy++; stopCam(); };
$('#flip').onclick = () => { facing = facing === 'environment' ? 'user' : 'environment'; startCam(); };
$('#torch').onclick = async e => { const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true'; try { await stream.getVideoTracks()[0].applyConstraints({ advanced: [{ torch: on }] }); b.setAttribute('aria-pressed', on); } catch { toast('The light is not available'); } };
$('#open').onclick = () => $('#pic').click(); $('#pic').onchange = e => { const f = e.target.files[0]; e.target.value = ''; if (f) readPic(f); };
const given = l => [...(l || [])].find(f => f.type.startsWith('image/'));
addEventListener('paste', e => { const f = given(e.clipboardData?.files); if (f) { e.preventDefault(); go('scan'); readPic(f); } });
addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', e => { e.preventDefault(); const f = given(e.dataTransfer?.files); if (f) { go('scan'); readPic(f); } });
document.addEventListener('visibilitychange', () => { if (document.hidden && stream) { busy++; stopCam(); } });

/* ---------- views ---------- */
function go(x) {
  app.dataset.view = x; for (const k of ['make', 'scan', 'story']) $('#' + k).hidden = k !== x;
  $$('nav button').forEach(b => b.dataset.go === x ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if (x !== 'scan') { busy++; stopCam(); }
  x === 'story' ? Story.open(payload ? qr : null) : Story.close();
}
$('nav').onclick = e => { const b = e.target.closest('[data-go]'); if (b && b.dataset.go !== app.dataset.view) go(b.dataset.go); };

$('#result').innerHTML = '<p class="kind">Links show their real address before you open them.</p><h2>Nothing scanned yet</h2><p class="drop">You can also drop or paste a picture here.</p>';
drawFields(); sync(); pickTab('content'); drawPast(); go('make'); update();
