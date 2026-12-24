// Kawaii Maker: home, editor, photo helper, scenes, colouring pages, sharing. Drawing lives in the art-*.js files.
(() => {
'use strict';
if ('serviceWorker' in navigator) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

const APP = 'kawaii-maker', APP_NAME = 'Kawaii Maker', APP_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
// all arcade apps share one localStorage, so every key carries this app's name
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); return true; } catch { return false; } },
};
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pickOne = a => a[Math.floor(Math.random() * a.length)], keys = Object.keys;
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

// ---------- icons ----------
const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const I = {
  back: ic('M15 5l-7 7 7 7'), undo: ic('M9 7L4 11l5 4M4 11h10a5 5 0 010 10h-3'), dice: ic('M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zM8.5 8.5v.01M15.5 8.5v.01M12 12v.01M8.5 15.5v.01M15.5 15.5v.01'), photo: ic('M4 8h3l2-3h6l2 3h3v11H4zM12 10a3.3 3.3 0 100 6.6 3.3 3.3 0 000-6.6z'), close: ic('M6 6l12 12M18 6L6 18'),
  on: ic('M4 10v4h3l5 4V6L7 10zM16 9a4 4 0 010 6M18.5 6.5a8 8 0 010 11'), off: ic('M4 10v4h3l5 4V6L7 10zM16 10l5 5M21 10l-5 5'), bigger: ic('M12 6v12M6 12h12'), smaller: ic('M6 12h12'), flip: ic('M12 4v16M9 8L4 16h5zM15 8l5 8h-5z'), front: ic('M12 19V6M6 11l6-6 6 6'), pose: ic('M12 3a2 2 0 100 4 2 2 0 000-4zM5 8l7 3 7-4M12 11v4l-4 6M12 15l5 5'), bin: ic('M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13'),
  who: ic('M5 9L4 3l5 3h6l5-3-1 6c2 6-1 11-7 11S3 15 5 9zM9 12v.01M15 12v.01M11 15.5h2'), fur: ic('M12 3s6 6.500 6 11a6 6 0 01-12 0c0-4.500 6-11 6-11z'), body: ic('M12 3a2.500 2.500 0 100 5 2.500 2.500 0 000-5zM8 11h8l-1 6h-1v4h-4v-4H9z'), face: ic('M12 4a8 8 0 100 16 8 8 0 000-16zM9 10v.01M15 10v.01M9 14c1.500 2 4.500 2 6 0'), eyes: ic('M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6zM12 9.500a2.500 2.500 0 100 5 2.500 2.500 0 000-5z'), brows: ic('M3 12c2-3 5-3 7-1M14 11c2-2 5-2 7 1'), nose: ic('M13 4c0 5-4 8-4 11 0 2 2 2 3 2s3 0 3-2'), mouth: ic('M4 10c5 2 11 2 16 0-1 6-4 8-8 8s-7-2-8-8z'), hair: ic('M5 20c-2-9 0-16 7-16s9 7 7 16M8 12c4 0 7-1 8-4 1 2 1 3 1 4'), wear: ic('M8 4L3 8l2 4 2-1v9h10v-9l2 1 2-4-5-4c-1 3-7 3-8 0z'), extra: ic('M3 17h18M6 17c0-7 2-11 6-11s6 4 6 11M6 13h12'), pose2: ic('M12 3a2 2 0 100 4 2 2 0 000-4zM5 6l7 5 7-5M12 11v4l-4 6M12 15l4 6'), place: ic('M3 19l6-10 4 6 2-3 6 7zM17 5a2 2 0 100 4 2 2 0 000-4z'),
};

// ---------- colours to pick from ----------
const SKIN = ['#fff0e4', '#ffe4d1', '#ffdcc2', '#f8cba6', '#f0b88c', '#dfa274', '#c98d5e', '#ad7449', '#8d5a3c', '#6f4630', '#55362a', '#b9e3a8', '#a9d3ff', '#d9b8ff'];
const HAIR = ['#3a2a30', '#5a3a30', '#6b4634', '#8a5a3c', '#a8703f', '#c98a4a', '#e0ab5c', '#f2c96b', '#fbe3a4', '#d9663c', '#b5432e', '#c9c4cc', '#ffffff', '#ff9ec4', '#c08bff', '#6fa8ff', '#5fd0c0', '#8bd06a'];
const FUR = ['#ffffff', '#fbf3e6', '#f3dcc0', '#f0cf9a', '#ffc98a', '#ff9a52', '#e8954a', '#d98550', '#c98d5e', '#a8744e', '#8a5f42', '#6b4535', '#c9c4d4', '#a9b0bd', '#7f899e', '#565062', '#3f3a4c', '#ffc0cc', '#f2788a', '#ffe474', '#8fd17a', '#7fd3b8', '#8fd3ff', '#c79bea'];
const IRIS = ['#4b3446', '#7a4a2e', '#7a5a46', '#c9803a', '#c9b23c', '#ffc93c', '#7bc47f', '#4fae8a', '#5fc8d0', '#6fc3ff', '#4f86e8', '#8a7bff', '#b06fe0', '#ff8fab', '#e0506a', '#98a4ba'];
const WEAR = ['#ff6b81', '#ee4b55', '#ff9a45', '#ffb84d', '#ffe08a', '#a5d86f', '#6cc070', '#3fa88a', '#7be0c3', '#7fc4ff', '#5b83d8', '#4a5a9c', '#8f9bff', '#a372d0', '#c7a6ff', '#ff9ec4', '#ffb0c8', '#ffffff', '#c9c4cc', '#8a8299', '#4a4458', '#8a5a44', '#c98d5a', '#f0d6ac'];
const BLUSH = ['#ffa9b8', '#ff8f9f', '#ffb38a', '#f0887a', '#d9806a', '#e0a0ff', '#a9d3ff'];

// ---------- what each tab offers ----------
// o = pick a part, c = colour, s = slider (left word, right word)
const o = (key, list, o2 = {}) => ({ t: 'o', key, list: () => keys(list), ...o2 }), c = (key, label, pal, o2 = {}) => ({ t: 'c', key, label, pal, ...o2 }), s = (key, label, a, b) => ({ t: 's', key, label, a, b });
const no = (list, ...skip) => Object.fromEntries(Object.entries(list).filter(([k]) => !skip.includes(k)));
const has = k => ch => ch[k] !== 'none', isP = ch => ch.kind === 'person', isA = ch => ch.kind === 'animal', isO = ch => ch.kind === 'object', living = ch => !isO(ch);
const kindTab = { id: 'who', label: 'Who', icon: 'who', subs: [
  { label: 'Animals', items: [{ t: 'type', kind: 'animal', src: ANIMALS }] }, { label: 'People', items: [{ t: 'people' }] }, { label: 'Objects', items: [{ t: 'type', kind: 'object', src: OBJECTS }] }] };
const TABS = [
  kindTab,
  { id: 'fur', label: 'Fur', icon: 'fur', when: isA, subs: [
    { label: 'Breeds', when: ch => !!BREEDS[ch.type], items: [{ t: 'breed' }] },
    { label: 'Colours', items: [c('c1', 'Main colour', FUR), c('c2', 'Light parts', FUR), c('c3', 'Markings', FUR), c('belly', 'Tummy', FUR), c('earIn', 'Inside the ears', FUR)] },
    { label: 'Pattern', items: [o('pat', HEADPAT), c('c3', 'Pattern colour', FUR)] },
    { label: 'Ears', items: [o('ear', EARS), s('earS', 'Ear size', 'Small', 'Big'), c('earC', 'Ear colour', FUR, { ref: 1 })] },
    { label: 'Snout', items: [o('muz', MUZZLES)] }, { label: 'Tail', items: [o('tail', TAILS, { view: 'full' })] }, { label: 'Horns', items: [o('horn', HORNS)] }, { label: 'Mane', items: [o('xt', XB)] },
    { label: 'Paws', items: [{ t: 'ref', key: 'paw', label: 'Paw colour' }, { t: 'ref', key: 'limb', label: 'Arm and leg colour' }] }] },
  { id: 'body', label: 'Body', icon: 'body', subs: [{ items: [
    { t: 'sex', when: living }, s('h', 'Height', 'Short', 'Tall'), s('w', 'Weight', 'Slim', 'Round'), { ...s('hs', 'Head size', 'Small', 'Big'), when: living }, { ...c('skin', 'Skin', SKIN), when: isP },
    { ...c('c1', 'Main colour', WEAR), when: isO }, { ...c('c2', 'Second colour', WEAR), when: isO }, { ...c('limbC', 'Arms and legs', ['#4b3446', ...WEAR]), when: isO }] }] },
  { id: 'face', label: 'Face', icon: 'face', subs: [
    { label: 'Shape', when: living, items: [o('head', K.HEADS)] }, { label: 'Cheeks', items: [o('cheek', CHEEKS), c('cheekC', 'Colour', BLUSH, { when: has('cheek') })] },
    { label: 'Beard', when: living, items: [o('beard', BEARDS), c('beardC', 'Colour', HAIR, { when: ch => isP(ch) && ch.beard !== 'none' })] }, { label: 'Beauty spot', items: [{ t: 'o', key: 'mole', list: () => [0, 1, 2, 3] }] }, { label: 'Ears', when: isP, items: [s('earS', 'Ear size', 'Small', 'Big')] }] },
  { id: 'eyes', label: 'Eyes', icon: 'eyes', subs: [
    { label: 'Shape', items: [o('eyes', EYES)] }, { label: 'Colour', items: [c('eyeC', 'Eye colour', IRIS), c('eyeC2', 'Other eye (only if different)', IRIS, { clear: 1 })] },
    { label: 'Position', items: [s('eyeD', 'Distance between the eyes', 'Close', 'Far apart'), s('eyeS', 'Size', 'Small', 'Big'), s('eyeY', 'Height', 'Low', 'High'), s('eyeT', 'Tilt', 'Droopy', 'Upturned')] }, { label: 'Lashes', items: [{ t: 'o', key: 'lash', list: () => LASHES }] }] },
  { id: 'brows', label: 'Eyebrows', icon: 'brows', subs: [
    { label: 'Shape', items: [o('brow', BROWS)] }, { label: 'Colour', items: [c('browC', 'Eyebrow colour', HAIR)] }, { label: 'Position', items: [s('browY', 'Height', 'Low', 'High'), s('browD', 'Distance', 'Close', 'Far apart'), s('browS', 'Size', 'Small', 'Big'), s('browT', 'Tilt', 'Worried', 'Angry')] }] },
  { id: 'nose', label: 'Nose', icon: 'nose', subs: [{ label: 'Shape', items: [o('nose', NOSES)] }, { label: 'Position', items: [s('noseS', 'Size', 'Small', 'Big'), s('noseY', 'Height', 'Low', 'High'), c('noseC', 'Colour (animal noses)', ['#4b3446', '#f58ca0', '#ff6b81', '#ee4b55', '#a85a44', '#8a5f42', '#d9a06a', '#8d96a8'])] }] },
  { id: 'mouth', label: 'Mouth', icon: 'mouth', subs: [{ label: 'Shape', items: [o('mouth', MOUTHS)] }, { label: 'Position', items: [s('mouthS', 'Size', 'Small', 'Big'), s('mouthY', 'Height', 'Low', 'High')] }] },
  { id: 'hair', label: 'Hair', icon: 'hair', subs: [{ label: 'Front', items: [o('fringe', FRINGES)] }, { label: 'Back', items: [o('hair', HBACKS, { view: 'full' })] }, { label: 'Colour', items: [c('hairC', 'Hair colour', HAIR, { also: 'browC' })] }] },
  { id: 'wear', label: 'Clothes', icon: 'wear', subs: [
    { label: 'Outfits', when: living, items: [c('fullC', 'Colour', WEAR, { when: has('full') }), o('full', FULLS, { view: 'body' })] },
    { label: 'Tops', when: living, items: [c('topC', 'Colour', WEAR, { when: has('top') }), { t: 'o', key: 'top', view: 'body', list: ch => keys(isP(ch) ? no(TOPS, 'none') : TOPS), off: { full: 'none' } }] },
    { label: 'Bottoms', when: living, items: [c('botC', 'Colour', WEAR, { when: has('bot') }), { t: 'o', key: 'bot', view: 'body', list: ch => keys(isP(ch) ? no(BOTTOMS, 'none') : BOTTOMS), off: { full: 'none' } }] },
    { label: 'Shoes', items: [c('shoesC', 'Colour', WEAR, { when: has('shoes') }), o('shoes', SHOES, { view: 'full' })] }] },
  { id: 'extra', label: 'Extras', icon: 'extra', subs: [
    { label: 'Hats', items: [c('hatC', 'Colour', WEAR, { when: has('hat') }), o('hat', HATS)] }, { label: 'Glasses', items: [c('glassesC', 'Colour', WEAR, { when: has('glasses') }), o('glasses', GLASSES)] }, { label: 'Neck', items: [c('neckC', 'Colour', WEAR, { when: has('neck') }), o('neck', NECKS, { view: 'full' })] },
    { label: 'Hold', items: [o('hold', HOLDS, { view: 'full' })] }, { label: 'Back', items: [c('backC', 'Colour', WEAR, { when: has('back') }), o('back', BACKS, { view: 'full' })] }] },
  { id: 'pose', label: 'Poses', icon: 'pose2', subs: [{ items: [o('pose', POSES, { view: 'full', pose: 1 })] }] },
  { id: 'place', label: 'Place', icon: 'place', subs: [{ items: [{ t: 'place' }] }] },
];
const HEADVIEW = { eyes: 1, brows: 1, nose: 1, mouth: 1, face: 1 };

// ---------- characters are saved as "what differs from the starting point", so they stay tiny ----------
const pack = ch => { const d = K.make(ch.kind, ch.type, ch.sex), out = { kind: ch.kind, type: ch.type, sex: ch.sex }; for (const k in ch) if (ch[k] !== d[k] && k !== 'id') out[k] = ch[k]; return out; };
function unpack(p) { // saved data may be old or damaged, so unknown parts fall back to the default
  const kind = ['animal', 'person', 'object'].includes(p?.kind) ? p.kind : 'animal', src = { animal: ANIMALS, object: OBJECTS }[kind], type = kind === 'person' ? 'person' : src[p?.type] ? p.type : keys(src)[0];
  const d = K.make(kind, type, p?.sex === 'm' ? 'm' : 'f'), ch = { ...d };
  for (const k in d) if (p && k in p && typeof p[k] === typeof d[k] && !['kind', 'type'].includes(k)) ch[k] = p[k];
  const LISTS = { eyes: EYES, brow: BROWS, nose: NOSES, mouth: MOUTHS, cheek: CHEEKS, beard: BEARDS, glasses: GLASSES, fringe: FRINGES, hair: HBACKS, hat: HATS, neck: NECKS, back: BACKS, hold: HOLDS, top: TOPS, bot: BOTTOMS, full: FULLS, shoes: SHOES, pose: POSES, head: K.HEADS, bg: PLACES, pat: HEADPAT, ear: EARS, muz: MUZZLES, tail: TAILS, horn: HORNS, xt: XB };
  for (const k in LISTS) if (k in ch && !(ch[k] in LISTS[k])) ch[k] = d[k];
  for (const k in ch) if (typeof ch[k] === 'string' && /C$|C2$|^c\d$|^skin$|^earIn$|^belly$|^foot$/.test(k) && ch[k] && !/^(#[0-9a-f]{6}|c[123])$/i.test(ch[k])) ch[k] = d[k];
  return ch;
}
const chars = () => store.get('chars', []), scenes = () => store.get('scenes', []);
const nameOf = ch => ch.name || (isP(ch) ? (ch.sex === 'f' ? 'Girl' : 'Boy') : isO(ch) ? OBJECTS[ch.type].n : ANIMALS[ch.type].n);

// ---------- small UI helpers ----------
let toastT; const toast = t => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('on'), 2200); };
const placeBg = id => `<svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${placeSvg(id)}</svg>`;
const charPic = (ch, cls = '') => `<div class="pic ${cls}">${placeBg(ch.bg)}${K.svg(ch, { still: !cls })}</div>`;
function soundBtns() { document.querySelectorAll('#homeSound,[data-act=sound]').forEach(b => { b.innerHTML = Sound.muted ? I.off : I.on; b.setAttribute('aria-label', Sound.muted ? 'Sound is off' : 'Sound is on'); }); }
function toggleSound() { Sound.muted = !Sound.muted; store.set('muted', Sound.muted); soundBtns(); if (!Sound.muted) Sound.pop(); }
function ask(title, html, onAct, cls = 'sheet') { // a dialog whose buttons carry data-a; the back button closes it
  document.querySelector('dialog.ask')?.close();
  const d = document.createElement('dialog'); d.className = 'ask ' + cls; d.setAttribute('aria-label', title);
  d.innerHTML = `<header><h2>${esc(title)}</h2><button class="ico" data-a="close" aria-label="Close">${I.close}</button></header>${html}`;
  d.onclose = () => d.remove();
  d.onclick = e => { if (e.target === d) return d.close(); const b = e.target.closest('[data-a]'); if (!b) return; if (b.dataset.a === 'close') return d.close(); onAct(b.dataset.a, d, b); };
  document.body.append(d); d.showModal(); return d;
}

// ---------- screens and the back button ----------
let screen = 'home';
function show(id) {
  if (screen === 'editor' && id !== 'editor') { saveChar(); closePhoto(); }
  if (screen === 'scene' && id !== 'scene') saveScene();
  screen = id; for (const x of ['home', 'editor', 'scene']) $('#' + x).hidden = x !== id;
  if (id === 'home') { renderHome(); scrollTo(0, 0); }
}
function open(id) { if (screen === 'home') history.pushState({ s: id }, ''); show(id); }
const goHome = () => { if (screen !== 'home') history.back(); };
addEventListener('popstate', () => { document.querySelectorAll('dialog[open]').forEach(d => d.close()); show('home'); });

// ---------- home ----------
function renderHome() {
  const day = new Date().getDate(), demo = [['animal', 'Animal', { ...K.make('animal', keys(ANIMALS)[day % 12], 'f'), pose: 'wave' }, '#ffe08a'], ['person', 'Person', { ...K.make('person', 'person', day % 2 ? 'f' : 'm'), pose: 'cheer' }, '#ffb9d0'], ['object', 'Object', { ...K.make('object', keys(OBJECTS)[day % 20]), pose: 'dance' }, '#b9e3ff']];
  $('#kinds').innerHTML = demo.map(([k, n, ch, bg]) => `<button data-kind="${k}" style="background:${bg}">${K.svg(ch, { still: 1, view: 'fit' })}${n}</button>`).join('');
  const cs = chars(); $('#mine').hidden = !cs.length;
  $('#chars').innerHTML = cs.map(p => { const ch = unpack(p.c); return `<button data-id="${esc(p.id)}">${charPic(ch)}<span class="nm">${esc(nameOf(ch))}</span></button>`; }).join('');
  $('#scenes').innerHTML = `<button class="new" data-new="1"><span class="pic">+</span><span class="nm">New scene</span></button>` + scenes().map(x => `<button data-id="${esc(x.id)}"><div class="pic">${sceneSvgStr(cleanScene(x))}</div><span class="nm">${esc(x.name || 'Scene')}</span></button>`).join('');
}
$('#kinds').onclick = e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.kind; Sound.pick(); startNew(k); };
function startNew(kind) {
  const sex = Math.random() < .5 ? 'f' : 'm';
  edit(K.make(kind, kind === 'person' ? 'person' : pickOne(keys(kind === 'animal' ? ANIMALS : OBJECTS).slice(0, 12)), sex), null, kind === 'person' ? 'body' : 'who', kind === 'object' ? 2 : 0);
}
$('#chars').onclick = e => { const b = e.target.closest('button'); if (b) charSheet(b.dataset.id); };
$('#scenes').onclick = e => { const b = e.target.closest('button'); if (!b) return; b.dataset.new ? openScene(null) : openScene(b.dataset.id); };
$('#homeSound').onclick = toggleSound;

function charSheet(id) {
  const rec = chars().find(x => x.id === id); if (!rec) return;
  const ch = unpack(rec.c);
  Sound.talk(ch);
  const recap = portrait(ch); recap.catch(() => {});
  ask(nameOf(ch), `${charPic(ch, 'live')}<div class="acts"><button class="go" data-a="edit">Edit</button><button class="go" data-a="share">Share ↗</button><button data-a="colour">Colouring page</button><button data-a="scene">Put in a scene</button><button data-a="copy">Make a copy</button><button class="del" data-a="del">Delete</button></div>`, (a, d, b) => {
    if (a === 'edit') { d.close(); edit(ch, id); }
    if (a === 'share') share(recap, `${ch.name ? `Meet ${ch.name}! I made this character in` : 'Look who I made in'} ${APP_NAME}. Make yours: ${APP_URL}`);
    if (a === 'colour') { d.close(); colouring(nameOf(ch), () => charPage(ch)); }
    if (a === 'scene') { d.close(); openScene(null, ch); }
    if (a === 'copy') { const l = chars(), i = l.findIndex(x => x.id === id); l.splice(i + 1, 0, { id: newId(), c: { ...rec.c } }); if (store.set('chars', l)) toast('Copied'); else full(); d.close(); renderHome(); }
    if (a === 'del') { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Really delete?'; return; } store.set('chars', chars().filter(x => x.id !== id)); d.close(); renderHome(); toast('Deleted'); }
  });
}
const full = () => toast('The memory is full. Delete an old character first.');

// ---------- editor ----------
let ch = null, chId = null, dirty = false, hist = [], tab = 'who', sub = {}, rTimer;
function edit(c0, id, startTab = 'body', startSub = 0) {
  ch = { ...c0 }; chId = id; dirty = !id; hist = []; tab = startTab; sub = { [startTab]: startSub }; $('#name').value = ch.name;
  open('editor'); renderAll(); $('#tabs').scrollLeft = 0;
}
function saveChar() {
  if (!ch || !dirty) return true;
  const l = chars(), rec = { id: chId || newId(), c: pack(ch) }, i = l.findIndex(x => x.id === rec.id);
  if (i >= 0) l[i] = rec; else l.unshift(rec);
  if (!store.set('chars', l)) { full(); return false; }
  chId = rec.id; dirty = false; return true;
}
const snap = () => { hist.push(JSON.stringify(ch)); if (hist.length > 60) hist.shift(); dirty = true; undoState(); };
const undoState = () => { $('[data-act=undo]').disabled = !hist.length; };
function drawStage(opt = {}) { const face = HEADVIEW[tab]; $('#who').innerHTML = K.svg(face ? { ...ch, pose: 'stand', hold: 'none' } : ch, { ...opt, view: face ? 'head' : 'full' }); }
function drawBg() { $('#bg').innerHTML = placeBg(ch.bg); }
function renderAll() { drawBg(); drawStage(); renderTabs(); renderPanel(); undoState(); }
const okItem = x => !x.when || x.when(ch), tabNow = () => TABS.find(t => t.id === tab && okItem(t)) || TABS[0];
function renderTabs() {
  if (!TABS.some(t => t.id === tab && okItem(t))) tab = 'who';
  $('#tabs').innerHTML = TABS.filter(okItem).map(t => `<button data-tab="${t.id}" aria-pressed="${t.id === tab}">${I[t.icon]}${t.label}</button>`).join('');
}
function subNow() { const l = tabNow().subs.filter(okItem); if (!(sub[tab] < l.length)) sub[tab] = 0; return [l, l[sub[tab]]]; }

// miniature of the character with one thing changed
function mini(change, view, label, pressed, named) {
  const x = { ...ch, ...change }; if (!('pose' in change)) x.pose = 'stand'; if (view === 'full' && !('hold' in change) && !('pose' in change)) x.hold = 'none';
  return `<button aria-pressed="${pressed}" aria-label="${esc(label)}" data-v="${esc(JSON.stringify(change))}">${K.svg(x, { view: view === 'full' ? 'fit' : view, still: !('pose' in change) })}${named ? esc(label) : ''}</button>`;
}
const words = { f: 'Front hair ', hair: 'Back hair ' };
function changeFor(it, v) {
  const x = { [it.key]: v, ...(it.off || {}) };
  if (it.key === 'full') { const was = FULLS[ch.full]?.hat; if (FULLS[v].hat) x.hat = FULLS[v].hat; else if (was && ch.hat === was) x.hat = 'none'; }
  return x;
}
const swatches = (it, cur) => { const l = it.pal.includes(cur) || !/^#/.test(cur || '') ? it.pal : [cur, ...it.pal]; return `<div class="cols${it.when && tab !== 'body' ? ' row' : ''}" data-key="${it.key}" ${it.also ? `data-also="${it.also}"` : ''}>${it.clear ? `<button data-c="" aria-pressed="${!cur}" aria-label="Same as the other eye" style="background:linear-gradient(135deg,#fff 46%,#ee4b55 46% 54%,#fff 54%)"></button>` : ''}${l.map(x => `<button data-c="${x}" style="background:${x}" aria-pressed="${x === cur}" aria-label="Colour ${x}"></button>`).join('')}<label title="Any colour"><input type="color" value="${/^#/.test(cur || '') ? cur : '#ffb0c8'}" aria-label="Pick any colour"></label></div>`; };
const PEOPLE = [['f', 2, 3, 'side', 'long'], ['m', 2, 2, 'peek', 'none'], ['f', 0, 7, 'straight', 'pigtails'], ['m', 1, 9, 'curly', 'none'], ['f', 8, 0, 'curly', 'puffs'], ['m', 9, 0, 'buzz', 'none'], ['f', 4, 1, 'centre', 'braids'], ['m', 5, 0, 'quiff', 'none'], ['f', 3, 0, 'straight', 'hime'], ['m', 3, 0, 'zigzag', 'short'], ['f', 6, 1, 'swoop', 'wavy'], ['m', 7, 0, 'fluffy', 'none']];
function panelItem(it) {
  if (it.t === 'o') { const l = it.list(ch), view = it.view || (HEADVIEW[tab] || tab === 'fur' || tab === 'hair' || it.key === 'hat' || it.key === 'glasses' ? 'head' : 'full'); return `<div class="grid">${l.map(v => mini(changeFor(it, v), view === 'body' ? 'body' : view, String(v), ch[it.key] === v)).join('')}</div>`; }
  if (it.t === 'c') return (it.when && tab !== 'body' ? '' : `<div class="lab">${it.label}</div>`) + swatches(it, ch[it.key]);
  if (it.t === 's') return `<label class="sl"><b class="lab" style="margin:0">${it.label}</b><input type="range" min="0" max="100" value="${ch[it.key]}" data-key="${it.key}" aria-label="${it.label}"><div><span>${it.a}</span><span>${it.b}</span></div></label>`;
  if (it.t === 'sex') return `<div class="big"><button data-sex="f" aria-pressed="${ch.sex === 'f'}">♀ ${isP(ch) ? 'Girl (F)' : 'Female'}</button><button data-sex="m" aria-pressed="${ch.sex === 'm'}">♂ ${isP(ch) ? 'Boy (M)' : 'Male'}</button></div>`;
  if (it.t === 'ref') return `<div class="lab">${it.label}</div><div class="cols" data-key="${it.key}">${[it.key === 'paw' ? '' : 'c1', ...(it.key === 'paw' ? ['c1'] : []), 'c2', 'c3'].filter((x, i, a) => a.indexOf(x) === i && x).map(x => `<button data-c="${x}" style="background:${ch[x]}" aria-pressed="${(ch[it.key] || 'c1') === x}" aria-label="${{ c1: 'Main colour', c2: 'Light colour', c3: 'Marking colour' }[x]}"></button>`).join('')}</div>`;
  if (it.t === 'type') return `<div class="grid named">${keys(it.src).map(k => { const on = ch.kind === it.kind && ch.type === k; return `<button data-type="${k}" data-kind="${it.kind}" aria-pressed="${on}">${K.svg(K.make(it.kind, k, 'm'), { still: 1, view: it.kind === 'animal' ? 'head' : 'fit' })}${it.src[k].n}</button>`; }).join('')}</div>`;
  if (it.t === 'people') return `<div class="grid">${PEOPLE.map(([sx, sk, hc, fr, hb], i) => `<button data-person="${i}" aria-label="${sx === 'f' ? 'Girl' : 'Boy'} ${i + 1}">${K.svg(personOf(i), { still: 1, view: 'fit' })}</button>`).join('')}</div>`;
  if (it.t === 'breed') return `<div class="grid named">${keys(BREEDS[ch.type]).map(n => `<button data-breed="${n}">${K.svg({ ...K.make('animal', ch.type, 'm'), ...BREEDS[ch.type][n] }, { still: 1, view: 'fit' })}${n}</button>`).join('')}</div>`;
  if (it.t === 'place') return `<div class="grid named">${keys(PLACES).map(k => `<button data-place="${k}" aria-pressed="${ch.bg === k}"><svg viewBox="0 0 800 1000" style="border-radius:11px">${placeSvg(k)}</svg>${PLACES[k][0]}</button>`).join('')}</div>`;
  return '';
}
const personOf = i => { const [sx, sk, hc, fr, hb] = PEOPLE[i], h = HAIR[hc]; return { ...K.make('person', 'person', sx), skin: SKIN[sk], hairC: h, browC: h, beardC: h, fringe: fr, hair: hb, topC: WEAR[(i * 5) % 17], botC: WEAR[(i * 7 + 10) % 17] }; };
function renderPanel(keep) {
  const p = $('#panel'), y = p.scrollTop, [l, cur] = subNow();
  $('#subs').innerHTML = l.length > 1 ? l.map((x, i) => `<button data-sub="${i}" aria-pressed="${i === sub[tab]}">${x.label}</button>`).join('') : '';
  const rx = p.querySelector('.cols.row')?.scrollLeft || 0; p.innerHTML = cur.items.filter(okItem).map(panelItem).join(''); p.scrollTop = keep ? y : 0; if (keep && p.querySelector('.cols.row')) p.querySelector('.cols.row').scrollLeft = rx;
}
const laterPanel = () => { clearTimeout(rTimer); rTimer = setTimeout(() => { if (screen === 'editor') renderPanel(true); }, 220); };
function apply(change) { snap(); Object.assign(ch, change); drawStage(); if ('bg' in change) drawBg(); Sound.pick(); }

$('#tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; tab = b.dataset.tab; Sound.pick(); renderTabs(); renderPanel(); drawStage(); $(`[data-tab=${tab}]`).scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); };
$('#subs').onclick = e => { const b = e.target.closest('button'); if (!b) return; sub[tab] = +b.dataset.sub; Sound.pick(); renderPanel(); $(`[data-sub="${sub[tab]}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest' }); };
// switch animal or gender but keep everything the child already chose
function swapDefaults(kind, type, sex) {
  if (ch.kind !== kind && (ch.kind === 'person' || kind === 'person' || kind === 'object' || ch.kind === 'object')) return { ...K.make(kind, type, sex), name: ch.name, pose: ch.pose, bg: ch.bg };
  const a = K.make(ch.kind, ch.type, ch.sex), b = K.make(kind, type, sex), out = { ...b };
  const coat = ['c1', 'c2', 'c3', 'ear', 'earIn', 'earC', 'muz', 'pat', 'tail', 'horn', 'xt', 'limb', 'paw', 'body', 'belly', 'foot', 'bodyPat', 'whisk', 'nose', 'noseC'];
  for (const k in b) if (k in ch && ch[k] !== a[k] && !(type !== ch.type && coat.includes(k))) out[k] = ch[k];
  return { ...out, kind, type, sex };
}
$('#panel').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  const mark = () => { [...b.parentElement.children].forEach(x => x.setAttribute('aria-pressed', x === b)); };
  if (d.v) { apply(JSON.parse(d.v)); mark(); laterPanel(); if (tab === 'pose') Sound.pop(); }
  else if (d.type) { snap(); ch = swapDefaults(d.kind, d.type, ch.sex || 'f'); drawStage(); drawBg(); renderTabs(); mark(); Sound.talk(ch); }
  else if (d.person) { snap(); ch = { ...personOf(+d.person), name: ch.name, pose: ch.pose, bg: ch.bg }; drawStage(); renderTabs(); mark(); Sound.talk(ch); }
  else if (d.breed) { snap(); const base = K.make('animal', ch.type, ch.sex), br = BREEDS[ch.type][d.breed]; for (const k of ['c1', 'c2', 'c3', 'ear', 'earC', 'muz', 'pat', 'tail', 'xt', 'paw', 'belly', 'body', 'eyeC', 'eyes', 'head', 'h', 'hs', 'beard', 'brow', 'browC']) ch[k] = k in br ? br[k] : base[k]; if (br.hat && ch.hat === base.hat) ch.hat = br.hat; drawStage(); mark(); Sound.talk(ch); }
  else if (d.sex) { if (d.sex === ch.sex) return; snap(); ch = swapDefaults(ch.kind, ch.type, d.sex); drawStage(); mark(); Sound.talk(ch); }
  else if (d.place) { apply({ bg: d.place }); mark(); }
  else if ('c' in d) { const box = b.parentElement.dataset, x = { [box.key]: d.c }; if (box.also && ch[box.also] === ch[box.key]) x[box.also] = d.c; apply(x); mark(); laterPanel(); }
};
let sliding = null;
$('#panel').addEventListener('input', e => {
  const el = e.target;
  if (el.type === 'range') { if (sliding !== el) { snap(); sliding = el; } ch[el.dataset.key] = +el.value; drawStage(); }
  if (el.type === 'color') { if (sliding !== el) { snap(); sliding = el; } const box = el.closest('.cols').dataset; if (box.also && ch[box.also] === ch[box.key]) ch[box.also] = el.value; ch[box.key] = el.value; drawStage(); }
});
$('#panel').addEventListener('change', e => { sliding = null; if (e.target.type === 'color') laterPanel(); });
$('#name').oninput = e => { ch.name = e.target.value.trim(); dirty = true; };
for (const id of ['#name', '#sceneName']) $(id).onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };

// ---------- surprise ----------
function surprise(kind) {
  const sex = Math.random() < .5 ? 'f' : 'm', chance = p => Math.random() < p, any = (l, ...skip) => pickOne(keys(l).filter(k => !skip.includes(k))), col = () => pickOne(WEAR);
  const type = kind === 'person' ? 'person' : pickOne(keys(kind === 'animal' ? ANIMALS : OBJECTS)); let r = K.make(kind, type, sex);
  if (kind === 'animal' && BREEDS[type] && chance(.8)) r = { ...r, ...pickOne(Object.values(BREEDS[type])) };
  const wob = () => Math.round(28 + Math.random() * 44);
  Object.assign(r, { h: kind === 'object' ? 55 + wob() / 4 | 0 : Math.round(Math.random() * 100), w: wob(), hs: wob(), eyeD: wob(), eyeS: wob(), pose: any(POSES, 'cry', 'sleep'), cheek: chance(.7) ? 'blush' : any(CHEEKS, 'none'), topC: col(), botC: col(), fullC: col(), shoesC: col(), hatC: col(), glassesC: col(), neckC: col(), hat: 'none' });
  if (chance(.35)) r.eyes = any(EYES, 'teary', 'dizzy', 'squeeze'); if (chance(.4)) r.mouth = any(MOUTHS, 'sad', 'wobble');
  if (kind === 'person') { const h = pickOne(HAIR); Object.assign(r, { skin: pickOne(SKIN.slice(0, 11)), hairC: h, browC: h, beardC: h, eyeC: pickOne(IRIS), fringe: any(FRINGES, 'none', 'mohawk', 'tuft'), hair: sex === 'f' ? any(HBACKS, 'none', 'mullet') : chance(.75) ? 'none' : pickOne(['short', 'spiky', 'mullet', 'afro']), nose: pickOne(['curve', 'button', 'dot', 'corner', 'nostrils', 'none']), top: any(TOPS, 'none'), bot: sex === 'f' ? any(BOTTOMS, 'none') : pickOne(['shorts', 'jeans', 'trousers', 'joggers', 'baggy']), shoes: any(SHOES, 'none') }); if (sex === 'm' && r.h > 70 && chance(.4)) r.beard = any(BEARDS, 'none'); }
  if (kind !== 'object' && chance(.35)) { r.full = any(FULLS, 'none', ...(sex === 'm' ? ['dress', 'sundress', 'princess', 'ballerina', 'fairy', 'witch'] : [])); r.hat = FULLS[r.full].hat || 'none'; r.shoes = any(SHOES, 'none'); }
  if (r.hat === 'none' && chance(.45)) r.hat = any(HATS, 'none'); if (chance(.18)) r.glasses = any(GLASSES, 'none', 'patch'); if (chance(.25)) r.neck = any(NECKS, 'none'); if (chance(.35)) r.hold = any(HOLDS, 'none');
  return r;
}
// ---------- reactions ----------
let reacting = 0;
function react() {
  Sound.talk(ch); navigator.vibrate?.(12);
  const r = pickOne([['r-hop', 'happy', 'laugh', '❤'], ['r-spin', 'star', 'open', '★'], ['r-squash', 'squeeze', 'o', '!'], ['r-wig', 'happy', 'tongue', '♪'], ['r-hop', 'heart', 'smile', '❤']]), w = $('#who'), n = ++reacting;
  w.className = 'live'; void w.offsetWidth; w.classList.add(r[0]); drawStage({ eyes: r[1], mouth: r[2] });
  const shapes = { '❤': P(heartD(0, 0, 13), '#ff6b81', 3), '★': P(starD(0, 0, 15), '#ffe08a', 3), '♪': DECO.notes(), '!': P(spikes(0, 0, 15, 7, 6), '#8fd3ff', 3) };
  $('#fx').innerHTML = [...Array(9)].map((_, i) => { const a = i / 9 * 6.28 + Math.random() * .5, d = 80 + Math.random() * 70; return `<i style="left:50%;top:45%;--x:${Math.cos(a) * d | 0}px;--y:${Math.sin(a) * d | 0}px"><svg viewBox="-20 -36 46 46">${shapes[r[3]]}</svg></i>`; }).join('');
  setTimeout(() => { if (n === reacting && screen === 'editor') { w.className = 'live'; $('#fx').innerHTML = ''; drawStage(); } }, 950);
}
$('#stage').onclick = react; $('#stage').onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); react(); } };

const ACT = {
  home: goHome, sound: toggleSound, sceneDone: () => sceneSheet(),
  undo() { if (!hist.length) return; const k = ch.kind; ch = JSON.parse(hist.pop()); $('#name').value = ch.name; dirty = true; drawBg(); drawStage(); if (k !== ch.kind) renderTabs(); renderPanel(true); undoState(); Sound.pick(); },
  dice() { snap(); const keep = { name: ch.name, bg: ch.bg }; ch = { ...surprise(ch.kind), ...keep }; Sound.dice(); renderAll(); undoState(); },
  done() { if (saveChar()) { Sound.done(); charSheetFromEditor(); } },
  photo() { $('#photo').hidden ? $('#file').click() : closePhoto(); }, zin: () => zoomPhoto(1.5), zout: () => zoomPhoto(1 / 1.5),
};
document.querySelectorAll('[data-act]').forEach(b => { const a = b.dataset.act; if (I[a]) b.innerHTML = I[a]; else if (a === 'home') b.innerHTML = I.back; b.onclick = () => ACT[a](); });
function charSheetFromEditor() { if (!chId) { const l = store.get('chars', []); chId = l[0]?.id; } const id = chId; const go = () => { removeEventListener('popstate', go); setTimeout(() => charSheet(id), 30); }; addEventListener('popstate', go); goHome(); }

// ---------- photo helper: the photo stays in this page's memory and is never saved or sent ----------
let ph = null, target = null;
const targets = () => isP(ch) ? [['skin', 'Skin'], ['hairC', 'Hair'], ['eyeC', 'Eyes'], ['topC', 'Top'], ['botC', 'Bottoms'], ['shoesC', 'Shoes']] : isA(ch) ? [['c1', 'Main fur'], ['c2', 'Light fur'], ['c3', 'Markings'], ['belly', 'Tummy'], ['eyeC', 'Eyes'], ['noseC', 'Nose']] : [['c1', 'Main'], ['c2', 'Second'], ['eyeC', 'Eyes']];
$('#file').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const url = URL.createObjectURL(f), img = new Image(); img.src = url; await img.decode();
    const k = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight)), cv = document.createElement('canvas'); cv.width = Math.max(1, img.naturalWidth * k | 0); cv.height = Math.max(1, img.naturalHeight * k | 0);
    cv.getContext('2d', { willReadFrequently: true }).drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url);
    ph = { cv, z: 1, x: cv.width / 2, y: cv.height / 2, dot: null }; target = targets()[0][0];
    $('#photo').hidden = $('#picker').hidden = false; $('#stageRow').classList.add('withphoto'); $('[data-act=photo]').innerHTML = I.close; $('[data-act=photo]').setAttribute('aria-label', 'Close the photo'); renderPicker(); requestAnimationFrame(drawPhoto);
  } catch { toast("This picture can't be opened. Try another one."); }
};
function closePhoto() { ph = null; $('#photo').hidden = $('#picker').hidden = true; $('#stageRow').classList.remove('withphoto'); const b = $('[data-act=photo]'); b.innerHTML = I.photo; b.setAttribute('aria-label', 'Copy from a photo'); }
function renderPicker() { const t = targets(); if (!t.some(x => x[0] === target)) target = t[0][0]; $('#picker').innerHTML = '<span>Pick a part, then tap the photo</span>' + t.map(([k, n]) => `<button data-t="${k}" aria-pressed="${k === target}"><b style="background:${ch[k] || ch.c2 || '#fff'}"></b>${n}</button>`).join(''); }
$('#picker').onclick = e => { const b = e.target.closest('button'); if (b) { target = b.dataset.t; renderPicker(); Sound.pick(); } };
const pcv = $('#photoCv');
function photoScale() { const w = pcv.clientWidth, h = pcv.clientHeight; return [Math.min(w / ph.cv.width, h / ph.cv.height) * ph.z, w, h]; }
function drawPhoto() {
  if (!ph) return; const dpr = Math.min(2, devicePixelRatio || 1), [k, w, h] = photoScale(), vw = w / k / 2, vh = h / k / 2;
  ph.x = ph.cv.width <= vw * 2 ? ph.cv.width / 2 : Math.max(vw, Math.min(ph.cv.width - vw, ph.x)); ph.y = ph.cv.height <= vh * 2 ? ph.cv.height / 2 : Math.max(vh, Math.min(ph.cv.height - vh, ph.y));
  pcv.width = w * dpr; pcv.height = h * dpr; const g = pcv.getContext('2d'); g.scale(dpr, dpr); g.translate(w / 2, h / 2); g.scale(k, k); g.translate(-ph.x, -ph.y); g.drawImage(ph.cv, 0, 0);
  if (ph.dot) { g.beginPath(); g.arc(ph.dot[0], ph.dot[1], 14 / k, 0, 7); g.fillStyle = ph.dot[2]; g.fill(); g.lineWidth = 4 / k; g.strokeStyle = '#fff'; g.stroke(); }
}
function zoomPhoto(f) { if (!ph) return; ph.z = Math.max(1, Math.min(9, ph.z * f)); drawPhoto(); }
let pd = null;
pcv.onpointerdown = e => { if (!ph) return; pcv.setPointerCapture(e.pointerId); pd = { x: e.clientX, y: e.clientY, px: ph.x, py: ph.y, mv: false }; };
pcv.onpointermove = e => { if (!pd || !ph) return; const dx = e.clientX - pd.x, dy = e.clientY - pd.y; if (Math.hypot(dx, dy) > 8) pd.mv = true; if (pd.mv) { const [k] = photoScale(); ph.x = pd.px - dx / k; ph.y = pd.py - dy / k; drawPhoto(); } };
pcv.onpointercancel = () => { pd = null; };
pcv.onpointerup = e => {
  if (!pd || !ph) return; const tap = !pd.mv; pd = null; if (!tap) return;
  const r = pcv.getBoundingClientRect(), [k, w, h] = photoScale(), x = Math.round((e.clientX - r.left - w / 2) / k + ph.x), y = Math.round((e.clientY - r.top - h / 2) / k + ph.y);
  if (x < 0 || y < 0 || x >= ph.cv.width || y >= ph.cv.height) return;
  const rad = Math.max(1, Math.round(5 / k)), x0 = Math.max(0, x - rad), y0 = Math.max(0, y - rad), d = ph.cv.getContext('2d', { willReadFrequently: true }).getImageData(x0, y0, Math.min(rad * 2 + 1, ph.cv.width - x0), Math.min(rad * 2 + 1, ph.cv.height - y0)).data, m = [0, 0, 0];
  for (let i = 0; i < d.length; i += 4) for (let j = 0; j < 3; j++) m[j] += d[i + j];
  const real = hex(m.map(v => v / (d.length / 4))), nice = soften(real, target); ph.dot = [x, y, nice];
  const ch2 = { [target]: nice }; if (target === 'hairC' && ch.browC === ch.hairC) ch2.browC = nice; if (target === 'c2' && ch.pat === 'points') ch2.c3 = nice;
  apply(ch2); drawPhoto(); const t = targets(), i = t.findIndex(q => q[0] === target); if (i < t.length - 1) target = t[i + 1][0]; renderPicker(); laterPanel();
};
// photos are darker and greyer than cartoons: lift the colour a little, and keep it lighter than the outline
function soften(c0, key) {
  let [r, g, b] = rgb(c0); const l = (r + g + b) / 3, sat = key === 'eyeC' ? 1.35 : 1.14; [r, g, b] = [r, g, b].map(v => l + (v - l) * sat); let x = lt(hex([r, g, b]), key === 'eyeC' ? .12 : .1);
  const min = key === 'eyeC' || key === 'noseC' ? .2 : .32; for (let i = 0; i < 20 && lum(x) < min; i++) x = lt(x, .06); return x;
}
addEventListener('resize', () => { if (ph) drawPhoto(); });

// ---------- scenes ----------
let sc = null, sel = -1, stab = 0;
const cleanScene = x => ({ id: x?.id, name: String(x?.name || ''), bg: PLACES[x?.bg] ? x.bg : 'meadow', items: (Array.isArray(x?.items) ? x.items : []).filter(i => i && i.c).map(i => ({ c: i.c, x: +i.x || 400, y: +i.y || 850, s: Math.max(.3, Math.min(2.6, +i.s || 1)), f: i.f ? 1 : 0 })) });
const itemG = (it, i, opt = {}) => `<g data-i="${i}" transform="translate(${it.x.toFixed(0)} ${it.y.toFixed(0)}) scale(${(it.s * (it.f ? -1 : 1)).toFixed(3)} ${it.s.toFixed(3)})">${K.render(unpack(it.c), opt).svg}</g>`;
const sceneInner = (x, opt = {}) => placeSvg(x.bg, opt.line) + x.items.map((it, i) => itemG(it, i, opt)).join('');
const sceneSvgStr = x => `<svg viewBox="0 0 800 1000" aria-hidden="true">${sceneInner(x)}</svg>`;
function openScene(id, addCh) {
  const saved = id && scenes().find(x => x.id === id); sc = saved ? cleanScene(saved) : { id: null, name: '', bg: 'meadow', items: [] }; sel = -1; stab = 0;
  if (addCh) addToScene(pack(addCh), true); $('#sceneName').value = sc.name; open('scene'); drawScene(); drawStrip();
}
function saveScene() {
  if (!sc || (!sc.items.length && !sc.id)) return true;
  sc.id = sc.id || newId(); const l = scenes(), i = l.findIndex(x => x.id === sc.id); if (i >= 0) l[i] = sc; else l.unshift(sc);
  if (!store.set('scenes', l)) { full(); return false; } return true;
}
function addToScene(c0, quiet) { const n = sc.items.length; if (n >= 14) return toast('This scene is full'); sc.items.push({ c: { ...c0, bg: undefined }, x: [400, 200, 600, 300, 500, 110, 690][n % 7], y: [860, 830, 830, 930, 930, 900, 900][n % 7], s: .82, f: 0 }); sel = n; if (!quiet) { drawScene(); Sound.talk(unpack(c0)); } }
function drawScene() {
  $('#sceneSvg').innerHTML = sceneInner(sc) + ring();
  const it = sc.items[sel];
  $('#sceneTools').innerHTML = it ? [['smaller', 'Smaller'], ['bigger', 'Bigger'], ['flip', 'Turn around'], ['front', 'Bring to the front'], ['pose', 'Change pose'], ['bin', 'Remove']].map(([k, n]) => `<button class="ico" data-t="${k}" aria-label="${n}">${I[k]}</button>`).join('') : `<span>${sc.items.length ? 'Tap someone to change them, drag to move' : 'Tap a character below to add it'}</span>`;
}
const ring = () => { const it = sc.items[sel]; return it ? `<ellipse id="ring" cx="${it.x}" cy="${it.y + 4}" rx="${105 * it.s}" ry="${24 * it.s}" fill="none" stroke="#d9456a" stroke-width="7" stroke-dasharray="16 11" pointer-events="none"/>` : ''; };
function drawStrip() {
  $('#sceneSubs').innerHTML = ['Characters', 'Places'].map((n, i) => `<button data-s="${i}" aria-pressed="${i === stab}">${n}</button>`).join('');
  const cs = chars();
  $('#sceneStrip').innerHTML = stab ? keys(PLACES).map(k => `<button data-place="${k}" aria-label="${PLACES[k][0]}" aria-pressed="${sc.bg === k}"><svg viewBox="0 0 800 1000">${placeSvg(k)}</svg></button>`).join('') : (cs.map((p, i) => `<button data-c="${i}" aria-label="Add ${esc(nameOf(unpack(p.c)))}">${K.svg(unpack(p.c), { still: 1 })}</button>`).join('') + [...Array(cs.length < 4 ? 6 : 3)].map(() => { const r = surprise(pickOne(['animal', 'person', 'object'])); return `<button data-r="${esc(JSON.stringify(pack(r)))}" aria-label="Add a surprise friend" style="background:#fff0f3">${K.svg(r, { still: 1 })}</button>`; }).join(''));
}
$('#sceneSubs').onclick = e => { const b = e.target.closest('button'); if (b) { stab = +b.dataset.s; drawStrip(); $('#sceneStrip').scrollLeft = 0; } };
$('#sceneStrip').onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.place) { sc.bg = d.place; drawScene(); [...b.parentElement.children].forEach(x => x.setAttribute('aria-pressed', x === b)); Sound.pick(); } else addToScene(d.r ? JSON.parse(d.r) : chars()[+d.c].c); };
$('#sceneTools').onclick = e => {
  const b = e.target.closest('button'), it = sc.items[sel]; if (!b || !it) return; const t = b.dataset.t;
  if (t === 'bigger') it.s = Math.min(2.6, it.s * 1.14); if (t === 'smaller') it.s = Math.max(.3, it.s / 1.14); if (t === 'flip') it.f = it.f ? 0 : 1;
  if (t === 'front') { sc.items.push(sc.items.splice(sel, 1)[0]); sel = sc.items.length - 1; } if (t === 'bin') { sc.items.splice(sel, 1); sel = -1; }
  if (t === 'pose') { const l = keys(POSES), p = unpack(it.c).pose; it.c = { ...it.c, pose: l[(l.indexOf(p) + 1) % l.length] }; }
  Sound.pick(); drawScene();
};
$('#sceneName').oninput = e => { sc.name = e.target.value.trim(); };
const svgEl = $('#sceneSvg'); let drag = null;
const svgPt = e => { const m = svgEl.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return [p.x, p.y]; };
svgEl.onpointerdown = e => {
  const g = e.target.closest('[data-i]'), i = g ? +g.dataset.i : -1; if (i !== sel) { sel = i; drawScene(); if (i >= 0) Sound.pop(); }
  if (i < 0) return; const [x, y] = svgPt(e), it = sc.items[i]; svgEl.setPointerCapture(e.pointerId); drag = { dx: it.x - x, dy: it.y - y, el: svgEl.querySelector(`[data-i="${i}"]`) };
};
svgEl.onpointermove = e => {
  if (!drag) return; const [x, y] = svgPt(e), it = sc.items[sel]; it.x = Math.max(20, Math.min(780, x + drag.dx)); it.y = Math.max(200, Math.min(995, y + drag.dy));
  drag.el.setAttribute('transform', `translate(${it.x.toFixed(0)} ${it.y.toFixed(0)}) scale(${it.s * (it.f ? -1 : 1)} ${it.s})`); const r = $('#ring'); r.setAttribute('cx', it.x); r.setAttribute('cy', it.y + 4);
};
svgEl.onpointerup = svgEl.onpointercancel = () => { drag = null; };
function sceneSheet() {
  if (!sc.items.length) return toast('Add a character first'); if (!saveScene()) return; Sound.done(); const x = sc, title = x.name || 'My scene', recap = picture(1080, 1350, sceneInner(x), title); recap.catch(() => {});
  ask(title, `<div class="pic live">${sceneSvgStr(x)}</div><div class="acts"><button class="go wide" data-a="share">Share ↗</button><button data-a="colour">Colouring page</button><button data-a="close">Keep editing</button><button class="del wide" data-a="del">Delete this scene</button></div>`, (a, d, b) => {
    if (a === 'share') share(recap, `Look at my scene! I made it in ${APP_NAME}. Make yours: ${APP_URL}`);
    if (a === 'colour') { d.close(); colouring(title, () => picture(1240, 1754, sceneInner(x, { line: 1, still: 0 }), title, true)); }
    if (a === 'del') { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Really delete?'; return; } store.set('scenes', scenes().filter(q => q.id !== x.id)); sc = null; d.close(); goHome(); }
  });
}

// ---------- pictures: sharing and colouring pages ----------
async function picture(w, h, inner, title, line) {
  const page = line ? { x: 60, y: 60, w: w - 120, h: h - 260 } : { x: 0, y: 0, w, h: h - 130 };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${page.w}" height="${page.h}" viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
  const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg); await img.decode();
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'), font = getComputedStyle(document.body).fontFamily; g.fillStyle = line ? '#fff' : '#fff8f3'; g.fillRect(0, 0, w, h);
  g.drawImage(img, page.x, page.y, page.w, page.h); g.textAlign = 'center'; g.textBaseline = 'middle';
  if (line) { g.strokeStyle = '#222'; g.lineWidth = 5; g.strokeRect(page.x, page.y, page.w, page.h); g.lineWidth = 3; g.lineJoin = 'round'; g.font = `800 84px ${font}`; g.strokeText(title, w / 2, h - 125, w - 160); g.font = `500 24px ${font}`; g.fillStyle = '#666'; g.fillText(APP_NAME + ' · ' + APP_URL.replace(/^https?:\/\//, ''), w / 2, h - 40); }
  else { g.fillStyle = '#4b3446'; g.font = `800 54px ${font}`; g.fillText(title, w / 2, h - 86, w - 80); g.font = `500 25px ${font}`; g.fillStyle = '#8a6f82'; g.fillText('Made in ' + APP_NAME + ' · ' + APP_URL.replace(/^https?:\/\//, ''), w / 2, h - 32); }
  return new Promise((ok, no2) => cv.toBlob(b => b ? ok(b) : no2(new Error('no picture')), 'image/png'));
}
const charIn = (ch0, opt) => { const r = K.render(ch0, opt), k = Math.min(2.4, 800 / Math.max(300, -r.top + 60)); return `<g transform="translate(400 895) scale(${k.toFixed(3)})">${r.svg}</g>`; };
const halo = s0 => `<filter id="halo" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="9" result="d"/><feFlood flood-color="#fff"/><feComposite in2="d" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter><g filter="url(#halo)">${s0.replace(/<ellipse cx="0" cy="4"[^>]*opacity="\.13"\/>/, '')}</g>`;
const portrait = ch0 => picture(1080, 1350, placeSvg(ch0.bg) + halo(charIn(ch0)), nameOf(ch0));
const charPage = ch0 => picture(1240, 1754, placeSvg(ch0.bg, true) + charIn(ch0, { line: 1 }), nameOf(ch0), true);
async function colouring(title, build) {
  let blob; try { blob = await build(); } catch { return toast("The page couldn't be made. Try again."); }
  const url = URL.createObjectURL(blob), d = ask('Colouring page', `<img class="page" src="${url}" alt="Colouring page of ${esc(title)}"><div class="acts"><button class="go" data-a="print">Print</button><button class="go" data-a="save">Save picture</button><button class="wide" data-a="share">Share ↗</button></div>`, async a => {
    if (a === 'print') { const im = new Image(); im.src = url; await im.decode().catch(() => {}); $('#printArea').replaceChildren(im); d.close(); setTimeout(() => window.print(), 60); }
    if (a === 'save') { download(url, fileName(title, 'colouring')); toast('Saved'); }
    if (a === 'share') share(Promise.resolve(blob), `A colouring page from ${APP_NAME}. Make yours: ${APP_URL}`, 'colouring');
  });
  d.addEventListener('close', () => setTimeout(() => URL.revokeObjectURL(url), 60000));
}
const fileName = (t, k) => `${t.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'kawaii'}-${k}.png`;
function download(url, n) { const a = document.createElement('a'); a.href = url; a.download = n; document.body.append(a); a.click(); a.remove(); }

// ---------- share: phones get the share sheet, computers get our own panel ----------
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
async function share(recap, text, kind = 'character') {
  const blob = recap ? await recap.catch(() => null) : null, file = blob && new File([blob], `${APP}-${kind}.png`, { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: APP_NAME, text, url: APP_URL });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text);
}
function sharePanel(file, text) {
  $('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog'); d.id = 'sharePanel'; d.setAttribute('aria-label', 'Share');
  d.innerHTML = `<header><h2>Share</h2><button type="button" data-a="close" aria-label="Close">✕</button></header>${src ? `<img src="${src}" alt="Picture to share">` : ''}<textarea readonly rows="3" aria-label="Text to share"></textarea>
    <div>${src ? '<button type="button" data-a="img">Copy picture</button>' : ''}<button type="button" data-a="txt">Copy text + link</button>${src ? '<button type="button" data-a="save">Download picture</button>' : ''}${navigator.share ? '<button type="button" data-a="more">More…</button>' : ''}</div><p role="status">${src ? 'Copy the picture and paste it into a chat or an email. Then do the same with the text and link.' : 'Copy the text and paste it into a chat or an email.'}</p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; }; box.value = text;
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close(); const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Picture copied. Now paste it into your chat.'); } catch { download(src, file.name); say("The picture can't be copied here, so it was downloaded."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Text and link copied.'); } catch { box.select(); say('Text selected: press Ctrl+C to copy it.'); }
    if (a === 'save') { download(src, file.name); say('Picture downloaded.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: APP_NAME, text, url: APP_URL }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}
$('#shareApp').onclick = () => share(null, `${APP_NAME}: make cute animals, people and even toasters. Try it: ${APP_URL}`);

// ---------- start ----------
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (screen === 'editor') saveChar(); if (screen === 'scene') saveScene(); } });
addEventListener('pagehide', () => { if (screen === 'editor') saveChar(); if (screen === 'scene') saveScene(); });
Sound.muted = store.get('muted', false); soundBtns(); closePhoto(); history.replaceState(null, ''); renderHome();
})();
