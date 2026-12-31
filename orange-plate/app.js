if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
const APP = 'orange-plate';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const topI = $('#top'), botI = $('#bot'), nameI = $('#name');

// ---------- database ----------
const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/ph/g, 'f');
const pop = new Map(HINS_POPULAR.map((u, i) => [u, i]));
const ITEMS = Object.entries(DB).map(([un, [en, de, rows, note]]) => {
  rows = rows.map(a => { const r = Object.fromEntries(COLS.map((c, i) => [c, a[i]])); r.old = a[COLS.length] || {}; return r; });
  return { un, en, de, rows, note: note || '', pop: pop.has(un) ? pop.get(un) : 9999, hay: ' ' + fold(`${en} ${de} ${note || ''}`), fen: fold(en) };
});
const BYUN = new Map(ITEMS.map(x => [x.un, x]));
const HINS = Object.keys(HIN).filter(h => ITEMS.some(x => x.rows.some(r => r.hin === h)));
const plain = h => h.replace(/^X/, '');
const hinHit = (r, h) => [r.hin, r.old.hin].some(v => v && (h[0] === 'X' ? v : plain(v)).startsWith(h));
const hinIs = (r, h) => r.hin === h || r.old.hin === h;

let sel = null, rowI = 0, autoTop = false, shown = 40;

function search() {
  const h = topI.value, u = botI.value, q = fold(nameI.value.trim());
  const words = q.split(/\s+/).filter(Boolean);
  let list = ITEMS;
  if (h && !autoTop) list = list.filter(x => x.rows.some(r => hinHit(r, h)));
  if (u) list = list.filter(x => x.un.startsWith(u));
  if (words.length) list = list.filter(x => words.every(w => x.hay.includes(w) || x.un.startsWith(w)));
  const score = x => (h && !autoTop && !x.rows.some(r => hinIs(r, h)) ? 1e6 : 0)
    + (words.length ? (x.fen === q ? 0 : x.fen.startsWith(q) ? 1e4 : x.hay.includes(' ' + words[0]) ? 2e4 : 5e4) : 0) + x.pop + +x.un / 1e5;
  return list.map(x => [score(x), x]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
}

// ---------- plate ----------
function chars(v, ghost, focus, max) {
  const out = [...v].map(c => ({ c }));
  if (ghost && ghost.startsWith(v)) out.push(...[...ghost.slice(v.length)].map(c => ({ c, ghost: 1 })));
  else if (focus && v.length < max) out.push({ cursor: 1 });
  return out;
}
let ghost = null;
function drawPlate(list) {
  const h = topI.value, u = botI.value;
  ghost = !sel && (h || u) && !nameI.value ? list[0] : null;
  let gh = '';
  if (ghost) { const r = ghost.rows.find(r => h && hinHit(r, h)) || ghost.rows.find(r => r.hin) || ghost.rows[0]; gh = r.old.hin && h && r.old.hin.startsWith(h) ? r.old.hin : r.hin; }
  const f = document.activeElement;
  if (!sel && !h && !u && !nameI.value && f !== topI && f !== botI) { ghost = BYUN.get('1965'); gh = '23'; }
  $('#topD').innerHTML = plateDigits(chars(h, gh, f === topI, 4), 1);
  $('#botD').innerHTML = plateDigits(chars(u, ghost ? ghost.un : '', f === botI, 4), 4);
  $('#clear').hidden = !(h || u || sel);
}

// ---------- list ----------
const mini = (h, u) => `<span class="mini"><i>${h || ''}</i>${u}</span>`;
const labels = r => r.lab && r.lab !== '*' ? r.lab.split('+').filter(l => LABEL[l]) : [];
const short = s => { const p = s.split(/ or (?=[A-Z])/)[0]; return p.length > 90 ? p.slice(0, 88) + '…' : p; };
function rowFor(x) { const h = topI.value; return Math.max(0, h && !autoTop ? x.rows.findIndex(r => hinIs(r, h)) >= 0 ? x.rows.findIndex(r => hinIs(r, h)) : x.rows.findIndex(r => hinHit(r, h)) : x.rows.findIndex(r => r.hin)); }
function li(x) {
  const r = x.rows[rowFor(x)];
  return `<button class="row${sel === x ? ' on' : ''}" data-un="${x.un}">${mini(r.hin, x.un)}<span class="n">${esc(short(x.en))}</span><span class="d">${labels(r).map(l => diamond(l)).join('')}</span></button>`;
}
function drawList(list) {
  const h = topI.value, idle = !h && !botI.value && !nameI.value.trim();
  let html = '';
  if (sel) list = ITEMS.filter(x => x.rows.some(r => r.hin && r.hin === sel.rows[rowI].hin)).sort((a, b) => a.pop - b.pop || a.un - b.un);
  if (sel) html = sel.rows[rowI].hin ? `<h2>Also with ${sel.rows[rowI].hin} on top</h2>` + list.filter(x => x !== sel).slice(0, shown).map(li).join('') : '';
  else if (idle) {
    const rec = store.get('recent', []).map(u => BYUN.get(u)).filter(Boolean);
    if (rec.length) html += '<h2>Looked up before</h2>' + rec.slice(0, 6).map(li).join('');
    html += '<h2>Common on the road</h2>' + list.slice(0, 24).map(li).join('');
  } else if (!list.length) html = `<p class="none">${botI.value.length === 4 && !BYUN.has(botI.value) ? `UN ${botI.value} is not in the ADR list. Check the bottom number.` : 'Nothing matches. Check the numbers or try fewer.'}</p>`;
  else html = list.slice(0, shown).map(li).join('');
  if (!idle && list.length > shown) html += `<button class="more">Show more (${list.length - shown})</button>`;
  $('#list').innerHTML = html;
  let c = '';
  if (h && !sel) {
    const m = HINS.filter(v => (h[0] === 'X' ? v : plain(v)).startsWith(h)).sort((a, b) => (b === h) - (a === h) || a.length - b.length || (a < b ? -1 : 1));
    if (m.length === 1 || HIN[h]) c += `<p class="mean"><b>${HIN[h] ? h : m[0]}</b> ${HIN[h] || HIN[m[0]]}</p>`;
    if (m.length > 1) c += `<div class="chips">${m.slice(0, 12).map(v => `<button class="hin" data-hin="${v}" title="${esc(HIN[v])}">${v}</button>`).join('')}</div>`;
  }
  $('#chips').innerHTML = c;
}

// ---------- result ----------
const f = (t, v, x) => v ? `<div><dt>${t}</dt><dd>${esc(v)}${x ? ` <span class="mean">${esc(x)}</span>` : ''}</dd></div>` : '';
function hinCard(r) {
  if (!r.hin) return `<div class="card"><h3>Top number</h3><p>${r.st ? 'None.' : 'None. This load travels as packages or as whole items, behind a plate without numbers.'}</p></div>`;
  const ds = r.hin === '1.5D' ? [] : [...r.hin];
  const special = { '22': 'deep-cooled gas', '44': 'molten and hot', '99': 'carried hot', '606': 'infectious', '333': 'ignites by itself', '43': 'ignites by itself' }[plain(r.hin)];
  const seen = [];
  ds.forEach(d => { const l = seen[seen.length - 1]; if (l && l[0] === d) l[1]++; else seen.push([d, 1]); });
  const tiles = special ? `<div><span class="hin">${r.hin}</span>${special}, a special combination</div>` : seen.map(([d, n], i) => `<div><span class="hin">${d.repeat(n)}</span>${(i === 0 && LEAD[d]) || DIGIT[d]}${n > 1 ? ', extra strong' : ''}</div>`).join('');
  return `<div class="card"><h3>${HIN[r.hin]}</h3>${ds.length ? `<div class="digits">${tiles}</div>` : ''}</div>`;
}
function dangerCard(r) {
  const ls = labels(r);
  if (!ls.length) return r.lab === '*' ? '<div class="card"><h3>Dangers</h3><p>Depends on what is inside. The diamonds on the packages show it.</p></div>' : '';
  const say = l => LABEL[r.code === 'M4' && l === '9' ? '9A' : l];
  return `<div class="card"><h3>Dangers</h3>${ls.map(l => `<div class="dg-row">${diamond(l)}<div><b>${say(l)[0]}</b>${say(l)[1]}</div></div>`).join('')}
    <div class="call"><b>If it leaks or burns</b><br>Get away, upwind. Call 112 and read out both numbers. ${[...new Set(ls.flatMap(l => say(l)[2].match(/[^.]+\./g).map(s => s.trim())))].filter(s => s !== 'Get away, upwind.').join(' ')}${/^X/.test(r.hin) ? ' <b>Never use water on it.</b>' : ''}</div></div>`;
}
function tunnelCard(r) {
  if (r.st) return '';
  const t = TUNNEL[r.tun], arch = no => `<svg viewBox="0 0 64 48" aria-hidden="true"><path d="M4 46V28C4 13 16 4 32 4s28 9 28 24v18z" fill="${no ? 'none' : 'var(--text)'}" stroke="var(--text)" stroke-width="3" ${no ? 'opacity=".55"' : ''}/>${no ? '<path d="M20 18l24 22M44 18L20 40" stroke="#e1251b" stroke-width="6" stroke-linecap="round"/>' : '<path d="M32 44V36M32 30v-6" stroke="var(--panel)" stroke-width="3"/>'}</svg>`;
  const line = ([how, from]) => `${how ? `<p class="tl">${how}</p>` : ''}<div class="tun">${[...'ABCDE'].map((c, i) => `<div class="${i >= from ? 'no' : ''}" aria-label="Tunnel ${c}: ${i >= from ? 'closed' : 'open'}">${arch(i >= from)}${c}</div>`).join('')}</div>`;
  return `<div class="card"><h3>Tunnels${r.tun ? ` <span class="mean">(${r.tun})</span>` : ''}</h3>${t ? t.map(line).join('') : line(['', 9])}<p class="tl">The letter is on the sign before the tunnel. No letter means A, open to all.</p></div>`;
}
function transportCard(x, r) {
  if (r.st) return '';
  const cat = r.cat === '' || !r.pk ? '' : r.cat === '4' ? 'Packages never need one' : 'Packages: ' + (NOTE_A.includes(x.un) ? 'more than 20 to 50 kg' : PLATE_FROM[r.cat]);
  const how = [r.pk && 'packages', (r.pt || r.tk) && 'tanks', /VC|AP/.test(r.vc) && 'bulk'].filter(Boolean).join(', ');
  return `<div class="card"><h3>Transport</h3><dl>
    ${f('Class', (x.un[0] === '0' ? '1' : r.cl) + ' ' + (CLASS[r.cl] || ''))}${f('Packing group', r.pg, PG[r.pg])}${f('Allowed in', how && how[0].toUpperCase() + how.slice(1))}
    ${f('Orange plate needed from', cat)}${f('Small-pack exemption', r.lq === '0' ? 'None' : r.lq && (/^\d/.test(r.lq) ? `Up to ${r.lq} per inner pack` : r.lq))}</dl></div>`;
}
function rulesCard(r) {
  const c = [...new Set(`${r.v} ${r.cv} ${r.s}`.split(' ').map(k => RULE[k]).filter(Boolean))];
  return c.length ? `<div class="card"><h3>Rules for the driver</h3><ul class="rules">${c.map(t => `<li>${t}</li>`).join('')}</ul></div>` : '';
}
function fullCard(x, r) {
  const tk = r.tk && r.tk.split(' ').map(t => `${t}: ${tankText(t)}`).join(' | ');
  return `<details class="card"><summary>Full ADR entry</summary><dl class="full">
  ${f('Classification code', r.code, codeText(r.cl, r.code))}${f('Labels', r.lab === '*' ? 'See 5.2.2.1.12' : r.lab.replace(/\+/g, ' + '))}${f('Special provisions', r.sp)}${f('Limited quantity', r.lq)}${f('Excepted quantity', r.eq, EQ[r.eq])}
  ${f('Packing instructions', r.pk)}${f('Special packing provisions', r.pks)}${f('Mixed packing', r.mp)}${f('Portable tank', r.pt)}${f('Portable tank provisions', r.pts)}${f('ADR tank', tk)}${f('ADR tank provisions', r.tks)}
  ${f('Tank vehicle', r.veh, VEH[r.veh])}${f('Transport category', r.cat)}${f('Tunnel code', r.tun)}${f('Carriage, packages', r.v)}${f('Carriage, bulk', r.vc)}${f('Loading and handling', r.cv)}${f('Operation', r.s)}${f('Hazard number', r.hin)}</dl></details>`;
}
const rowName = (r, i) => [r.pg && 'Packing group ' + r.pg, r.var || (!r.pg && (r.code || 'Entry ' + (i + 1)))].filter(Boolean).join(', ');
function drawOut() {
  document.body.classList.toggle('sel', !!sel);
  if (!sel) { $('#out').innerHTML = ''; document.title = 'Orange Plate'; return; }
  const x = sel, r = x.rows[rowI], h = topI.value, out = [];
  document.title = `${x.un} ${short(x.en)}`;
  const all = [...new Set(x.rows.flatMap(q => [q.hin, q.old.hin]).filter(Boolean))];
  if (!autoTop && h && !all.includes(h)) out.push(`<p class="warn">${all.length ? `UN ${x.un} carries ${all.join(' or ')} on top, not ${h}. Check both numbers.` : `UN ${x.un} has no top number, so ${h} does not fit. Check both numbers.`}</p>`);
  if (r.old.hin || r.old.lab) out.push(`<p class="warn">Changed in ADR 2027. Until 30 June 2027 trucks may still show ${[r.old.hin && `<b>${r.old.hin}</b> on top`, r.old.lab && `only the ${r.old.lab.split('+').map(l => l === '2.1' ? 'flammable gas' : LABEL[l][0].toLowerCase()).join(' and ')} label`].filter(Boolean).join(' and ')}.</p>`);
  else if ('hin' in r.old) out.push('<p class="warn">New in ADR 2027. Until 30 June 2027 trucks may still show a plate without numbers.</p>');
  if (r.st === 'X') out.push('<p class="warn"><b>Forbidden on the road.</b> ADR does not allow carrying this at all.</p>');
  if (r.st === 'N') out.push('<p class="warn">On the UN list, but free of the ADR rules by road. No orange plate needed.</p>');
  const pick = x.rows.length < 2 ? '' : `<div class="pick">${x.rows.length > 4 ? `<select aria-label="Version">${x.rows.map((q, i) => `<option value="${i}" ${i === rowI ? 'selected' : ''}>${esc(rowName(q, i))}</option>`).join('')}</select>` : x.rows.map((q, i) => `<button data-row="${i}" aria-pressed="${i === rowI}">${esc(rowName(q, i))}</button>`).join('')}</div>`;
  $('#out').innerHTML = `<h2 class="name${x.en.length > 70 ? ' long' : ''}">${esc(x.en)}</h2>${x.note ? `<p class="lead">${esc(x.note)}</p>` : ''}${out.join('')}${pick}
    <div class="cards">${dangerCard(r)}${hinCard(r)}${tunnelCard(r)}${transportCard(x, r)}${rulesCard(r)}</div>${fullCard(x, r)}<p class="de">German: <span lang="de">${esc(x.de)}</span></p>`;
}

// ---------- flow ----------
function draw() { const l = search(); drawPlate(l); drawList(l); drawOut(); }
function open(x, i, push = true) {
  const was = sel; sel = x; rowI = i ?? rowFor(x); shown = 40;
  const h = topI.value, r = x.rows[rowI];
  if (!h || autoTop || !hinIs(r, h) && !(botI.value === x.un && h)) { topI.value = r.hin; autoTop = true; }
  botI.value = x.un; nameI.value = '';
  const rec = [x.un, ...store.get('recent', []).filter(u => u !== x.un)].slice(0, 6); store.set('recent', rec);
  if (push) history[was ? 'replaceState' : 'pushState']({ un: x.un }, '', '#' + x.un);
  draw(); if (!was || was !== x) scrollTo(0, 0); $('#list').scrollTop = 0;
}
function close(back = true) {
  if (!sel) return; sel = null; if (autoTop) { topI.value = ''; autoTop = false; }
  if (back) history.replaceState(null, '', location.pathname + location.search);
}
function typed(e) {
  topI.value = topI.value.toUpperCase().replace(/[^\dX]/g, '').replace(/(?!^)X/g, '').slice(0, 4); botI.value = botI.value.replace(/\D/g, '').slice(0, 4);
  shown = 40;
  if (e?.target === topI) autoTop = false;
  const x = BYUN.get(botI.value);
  if (x && !nameI.value.trim()) {
    const i = topI.value && !autoTop ? x.rows.findIndex(r => hinIs(r, topI.value)) : -1;
    if (sel === x && i < 0) { draw(); return; }
    if (e?.target === botI) botI.blur();
    open(x, i < 0 ? undefined : i); return;
  }
  close(); draw();
}
topI.addEventListener('input', typed); botI.addEventListener('input', typed);
nameI.addEventListener('input', () => { if (sel || topI.value || botI.value) { close(); topI.value = botI.value = ''; autoTop = false; } shown = 40; draw(); });
for (const i of [topI, botI]) {
  i.addEventListener('focus', () => { if (sel) i.select(); drawPlate(search()); }); i.addEventListener('blur', () => drawPlate(search()));
  i.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !sel) { e.preventDefault(); if (i === topI && !botI.value) botI.focus(); else if (ghost) { i.blur(); open(ghost); } }
    if (e.key === 'ArrowDown' && i === topI) { e.preventDefault(); botI.focus(); } if (e.key === 'ArrowUp' && i === botI) { e.preventDefault(); topI.focus(); }
    if (e.key === 'Backspace' && i === botI && !botI.value) { e.preventDefault(); topI.focus(); }
  });
}
nameI.addEventListener('keydown', e => { if (e.key === 'Enter') { const l = search(); if (nameI.value.trim() && l[0]) { nameI.blur(); open(l[0]); } } });
$('#clear').onclick = () => { close(); topI.value = botI.value = nameI.value = ''; autoTop = false; draw(); scrollTo(0, 0); botI.focus(); };
document.addEventListener('click', e => {
  const t = e.target.closest('[data-un],[data-hin],[data-row],.more,[data-close]'); if (!t) return;
  if (t.dataset.un) { if (sel) { topI.value = ''; autoTop = true; sel = sel; } document.activeElement.blur(); open(BYUN.get(t.dataset.un)); }
  else if (t.dataset.hin) { topI.value = t.dataset.hin; autoTop = false; draw(); botI.focus(); }
  else if (t.dataset.row) setRow(+t.dataset.row);
  else if (t.matches('.more')) { shown += 100; draw(); }
  else t.closest('dialog').close();
});
$('#out').addEventListener('change', e => e.target.matches('select') && setRow(+e.target.value));
function setRow(i) { const o = $('#out details')?.open; topI.value = ''; autoTop = true; open(sel, i); if (o) $('#out details').open = true; }
addEventListener('popstate', () => { if (tagsD.open) { tagsD.close(); return; } if (dbD.open) { dbClose(); return; } fromHash(); });
function fromHash() {
  const x = BYUN.get((location.hash.match(/\d{4}/) || [])[0]);
  topI.value = botI.value = ''; autoTop = false;
  if (x) open(x, undefined, false); else { sel = null; draw(); }
}
$('#about').onclick = e => { if (e.target === e.currentTarget) e.currentTarget.close(); };
$('#bAbout').onclick = () => $('#about').showModal(); $('#cnt').textContent = ITEMS.length.toLocaleString('en');
function theme(t) { document.documentElement.dataset.theme = t; $('meta[name=theme-color]').content = t === 'dark' ? '#141719' : '#e9ebea'; }
theme(store.get('theme', 'light'));
$('#bTheme').onclick = () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; theme(t); store.set('theme', t); };

// ---------- database ----------
const dbD = $('#db'), dbL = $('#dbL'), CHUNK = 40;
const clsOf = x => x.un[0] === '0' ? '1' : x.rows[0].cl;
let dbList = null, dbTop = 0;
const dbTags = new Set();   // a load must carry all of these on one entry
const tagged = r => { const l = labels(r); return [...dbTags].every(t => l.includes(t)); };
const dbBest = x => x.rows.filter(tagged).reduce((a, b) => labels(b).length > labels(a).length ? b : a);
const dbEye = new IntersectionObserver(es => es.forEach(e => {   // only the rows near the screen are drawn
  const i = +e.target.dataset.i;
  e.target.innerHTML = e.isIntersecting ? dbList.slice(i, i + CHUNK).map(dbRow).join('') : '';
}), { root: dbL, rootMargin: '1200px 0px' });
const TAGS = Object.keys(LABEL).sort((a, b) => parseFloat(a) - parseFloat(b));
const tagName = l => `${l.replace(/^7.$/, '7')} ${LABEL[l][0]}`;
function tagInfo(extra) {
  const on = TAGS.filter(t => dbTags.has(t));
  $('#dbI').innerHTML = extra ? `<b>${tagName(extra)}</b> (no matches with this filter)` : on.length ? `<b>${on.map(tagName).join(' + ')}</b>` : 'Tap a tag to filter';
}
function dbRow(x) {
  const best = dbBest(x), r = dbTags.size ? best : x.rows.find(r => r.hin) || x.rows[0], ls = labels(best), uniq = k => [...new Set(x.rows.map(r => r[k]).filter(Boolean))].join(', '), c = clsOf(x);
  return `<button class="dr" data-db="${x.un}">${mini(r.hin, x.un)}<span class="n">${esc(short(x.en))}</span><span class="x">${c} ${CLASS[c] || ''}</span><span class="x">${uniq('pg')}</span><span class="x">${uniq('tun')}</span><span class="d">${ls.map(l => diamond(l)).join('')}</span></button>`;
}
function dbDraw() {
  const words = fold($('#dbQ').value.trim()).split(/\s+/).filter(Boolean), c = $('#dbC').value, s = $('#dbS').value;
  const num = x => plain((x.rows.find(r => r.hin) || {}).hin || '~');
  const base = ITEMS.filter(x => (!c || clsOf(x) === c) && words.every(w => x.un.startsWith(w) || x.hay.includes(w) || x.rows.some(r => r.hin === w.toUpperCase())));
  dbList = base.filter(x => x.rows.some(tagged));
  const left = new Set(dbList.flatMap(x => x.rows.filter(tagged).flatMap(labels)));
  document.querySelectorAll('#dbT2 button').forEach(b => { const t = b.dataset.tag, on = dbTags.has(t); b.setAttribute('aria-pressed', on); b.classList.toggle('off', !on && !left.has(t)); });
  tagInfo();
  dbList.sort((a, b) => (s === 'tags' ? labels(dbBest(b)).length - labels(dbBest(a)).length : s === 'name' ? a.fen.localeCompare(b.fen) : s === 'hin' ? (num(a) < num(b) ? -1 : num(a) > num(b) ? 1 : 0) : 0) || a.un - b.un);
  $('#dbN').textContent = dbList.length.toLocaleString('en');
  dbEye.disconnect(); dbL.innerHTML = '';
  if (!dbList.length) dbL.innerHTML = '<p class="none">Nothing matches.</p>';
  for (let i = 0; i < dbList.length; i += CHUNK) {
    const d = document.createElement('div'); d.dataset.i = i; d.style.height = Math.min(CHUNK, dbList.length - i) * 60 + 'px';
    dbL.append(d); dbEye.observe(d);
  }
  dbL.scrollTop = dbTop = 0;
}
function dbClose() { dbTop = dbL.scrollTop; dbD.close(); }
$('#dbC').innerHTML = '<option value="">All classes</option>' + Object.entries(CLASS).map(([c, n]) => `<option value="${c}">${c} ${n}</option>`).join('');
$('#dbT2').innerHTML = TAGS.map(l => `<button data-tag="${l}" aria-pressed="false" title="${tagName(l)}">${diamond(l)}</button>`).join('');
$('#dbT2').onclick = e => { const t = e.target.closest('[data-tag]')?.dataset.tag; if (!t) return; if (e.target.closest('.off')) return tagInfo(t);   // no loads with this one added: just say what it is
  dbTags.has(t) ? dbTags.delete(t) : dbTags.add(t); dbDraw(); };
const tagsD = $('#tags');
$('#tagsL').innerHTML = TAGS.map(l => `<button data-tag="${l}">${diamond(l)}<span><b>${tagName(l)}</b>${LABEL[l][1]}<small>${(n => n + (n === 1 ? ' UN number' : ' UN numbers'))(ITEMS.filter(x => x.rows.some(r => labels(r).includes(l))).length)}</small></span></button>`).join('');
$('#bTags').onclick = () => { tagsD.showModal(); $('#tagsL').scrollTop = 0; history.pushState({ tags: 1 }, ''); };
$('#tagsX').onclick = () => history.back();
tagsD.addEventListener('cancel', e => { e.preventDefault(); history.back(); });
$('#tagsL').onclick = e => {
  const t = e.target.closest('[data-tag]')?.dataset.tag; if (!t) return;
  dbTags.clear(); dbTags.add(t); $('#dbQ').value = $('#dbC').value = ''; dbDraw(); history.back();
  document.querySelector(`#dbT2 [data-tag="${t}"]`).scrollIntoView({ inline: 'center', block: 'nearest' });
};
$('#bDb').onclick = () => { dbD.showModal(); if (!dbList) dbDraw(); dbL.scrollTop = dbTop; dbL.focus({ preventScroll: true }); history.pushState({ db: 1 }, ''); };
$('#dbX').onclick = () => history.back();
dbD.addEventListener('cancel', e => { e.preventDefault(); history.back(); });
$('#dbQ').oninput = $('#dbC').onchange = $('#dbS').onchange = dbDraw;
dbL.onclick = e => {
  const t = e.target.closest('[data-db]'); if (!t) return;
  const x = BYUN.get(t.dataset.db), i = dbTags.size || $('#dbS').value === 'tags' ? x.rows.indexOf(dbBest(x)) : undefined;
  dbClose(); topI.value = ''; autoTop = true; open(x, i, false); history.replaceState({ un: t.dataset.db }, '', '#' + t.dataset.db);
};

// ---------- fullscreen (hidden where it can't work, or when the installed app already fills the screen) ----------
$('#bFull').hidden = !document.fullscreenEnabled || matchMedia('(display-mode: fullscreen)').matches;
$('#bFull').onclick = async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); } catch {} };
document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement, b = $('#bFull'); b.setAttribute('aria-pressed', on); b.title = on ? 'Leave fullscreen' : 'Fullscreen'; b.setAttribute('aria-label', b.title); });

// ---------- share ----------
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
const pageUrl = () => new URL('./', location.href).href.replace(/[?#].*$/, '') + (sel ? '#' + sel.un : '');
const svgImg = svg => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640"')); });
async function picture() {
  const x = sel || BYUN.get('1965'), r = x.rows[sel ? rowI : 0], c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = 1080; c.height = 1080;
  await Promise.all([document.fonts.load('600 60px Barlow'), document.fonts.load('400 40px Barlow')]).catch(() => {});
  g.fillStyle = '#e9ebea'; g.fillRect(0, 0, 1080, 1080);
  const X = 220, Y = 70, W = 640, H = 480;
  g.fillStyle = '#17130f'; g.beginPath(); g.roundRect(X, Y, W, H, 26); g.fill();
  g.fillStyle = '#ff7d14'; g.beginPath(); g.roundRect(X + 18, Y + 18, W - 36, 214, [12, 12, 0, 0]); g.fill(); g.beginPath(); g.roundRect(X + 18, Y + 246, W - 36, 216, [0, 0, 12, 12]); g.fill();
  g.strokeStyle = '#17130f'; g.lineWidth = 13; g.lineCap = g.lineJoin = 'round';
  [[r.hin, Y + 125], [x.un, Y + 354]].forEach(([s, cy]) => [...s].forEach((d, i) => { g.save(); g.translate(540 + (i - s.length / 2) * 78 * 1.7 + 15, cy - 85); g.scale(1.7, 1.7); g.stroke(new Path2D(GLYPH[d])); g.restore(); }));
  const ls = labels(r), S = 130; let lx = 540 - (ls.length * (S + 14) - 14) / 2;
  for (const l of ls) { g.drawImage(await svgImg(diamond(l)), lx, 580, S, S); lx += S + 14; }
  g.fillStyle = '#16191b'; g.textAlign = 'center';
  let y = ls.length ? 790 : 660;
  const wrap = (t, font, lh, max) => { g.font = font; const L = ['']; for (const w of t.split(' ')) { const n = (L[L.length - 1] + ' ' + w).trim(); if (g.measureText(n).width > 960) L.push(w); else L[L.length - 1] = n; } if (L.length > max) { L.length = max; L[max - 1] += '…'; } L.forEach(s => { g.fillText(s, 540, y); y += lh; }); };
  wrap(short(x.en), '600 56px Barlow', 62, 2); y += 2; g.fillStyle = '#586066'; wrap(HIN[r.hin] || LABEL[ls[0]]?.[0] || '', '400 36px Barlow', 44, 2);
  g.font = '400 28px Barlow'; g.fillText(pageUrl().replace(/^https?:\/\//, ''), 540, 1046);
  return new Promise(ok => c.toBlob(ok, 'image/png'));
}
let pic = null, picFor = '';
function prepare() { const k = sel ? sel.un + rowI : ''; if (k !== picFor || !pic) { picFor = k; pic = picture().catch(() => null); } }
$('#bShare').addEventListener('pointerdown', prepare);
$('#bShare').onclick = async () => {
  prepare(); const blob = await pic;
  const text = sel ? `${sel.rows[rowI].hin ? sel.rows[rowI].hin + '/' : 'UN '}${sel.un} = ${short(sel.en)}. ${pageUrl()}` : `What's in that truck? Type the numbers on its orange plate: ${pageUrl()}`;
  const file = blob && new File([blob], `${APP}${sel ? '-' + sel.un : ''}.png`, { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Orange Plate', text, url: pageUrl() });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text);
};
function sharePanel(file, text) {
  $('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog');
  d.id = 'sharePanel'; d.setAttribute('aria-label', 'Share');
  d.innerHTML = `<header><h2>Share</h2><button type="button" data-a="close" aria-label="Close">✕</button></header>
    ${src ? `<img src="${src}" alt="Picture to share">` : ''}<textarea readonly rows="3" aria-label="Text to share"></textarea>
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
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Orange Plate', text, url: pageUrl() }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}

fromHash();
if (!sel && onComputer()) botI.focus();
