// Share button: phone share sheet, or our own panel on a computer.
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
async function shareIt(text, recap) {
  text = `${text} ${GAME_URL}`;
  const blob = recap ? await recap.catch(() => null) : null;
  const file = blob && new File([blob], 'cube-dojo.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Cube Dojo', text, url: GAME_URL });
  } catch (e) { if (e?.name === 'AbortError') return; }
  sharePanel(file, text);
}
function sharePanel(file, text) {
  document.querySelector('#sharePanel')?.close();
  const src = file && URL.createObjectURL(file), d = document.createElement('dialog');
  d.id = 'sharePanel'; d.setAttribute('aria-label', 'Share');
  d.innerHTML = `<header><h2>Share</h2><button type="button" data-a="close" aria-label="Close">✕</button></header>
    ${src ? `<img src="${src}" alt="Picture to share">` : ''}
    <textarea readonly rows="3" aria-label="Text to share"></textarea>
    <div>${src ? '<button type="button" data-a="img">Copy picture</button>' : ''}<button type="button" data-a="txt">Copy text + link</button>${src ? '<button type="button" data-a="save">Download picture</button>' : ''}${navigator.share ? '<button type="button" data-a="more">More…</button>' : ''}</div>
    <p role="status"></p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; };
  box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Picture copied. Paste it into a chat.'); } catch { save(); say("Can't copy pictures here, so it was downloaded."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Text and link copied.'); } catch { box.select(); say('Press Ctrl+C to copy.'); }
    if (a === 'save') { save(); say('Picture downloaded.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Cube Dojo', text, url: GAME_URL }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}
// Flat corner view of a cube as 27 shapes: used for thumbnails and the share picture.
function isoShapes(cols) {
  const c = .866, P = (x, y, z) => [(x - z) * c, (x + z) * .5 - y], out = [];
  const quad = (i, f) => { const g = .05; out.push({ col: cols[i], pts: [[g, g], [1 - g, g], [1 - g, 1 - g], [g, 1 - g]].map(([u, v]) => f(u, v)) }); };
  for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) {
    quad(r * 3 + k, (u, v) => P(k + u, 0, r + v));                 // U
    quad(18 + r * 3 + k, (u, v) => P(k + u, -(r + v), 3));         // F
    quad(9 + r * 3 + k, (u, v) => P(3, -(r + v), 3 - k - u));      // R
  }
  return out;                                                        // spans x -2.6…2.6, y 0…6
}
const isoCol = c => c === 'dim' ? '#5c626b' : c < 0 ? '#3a3e44' : INK[c];
const isoSVG = cols => `<svg viewBox="-2.75 -.15 5.5 6.3" aria-hidden="true">${isoShapes(cols).map(s => `<path fill="${isoCol(s.col)}" d="M${s.pts.map(p => p.map(n => n.toFixed(2)).join(' ')).join('L')}Z"/>`).join('')}</svg>`;
async function recapPicture(cols, title, big, small) {
  try { await Promise.all([document.fonts.load('800 80px Rubik'), document.fonts.load('500 40px Rubik')]); } catch {}
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1200; const x = c.getContext('2d');
  const g = x.createRadialGradient(540, 430, 60, 540, 430, 800); g.addColorStop(0, '#f6f8f9'); g.addColorStop(1, '#d3d8dc'); x.fillStyle = g; x.fillRect(0, 0, 1080, 1200);
  x.textAlign = 'center'; x.fillStyle = '#15161a'; x.font = '800 56px Rubik, sans-serif'; x.fillText('Cube Dojo', 540, 96);
  const s = 92, X = p => 540 + p[0] * s, Y = p => 150 + p[1] * s;
  x.beginPath(); [[0, -.12], [2.72, 1.44], [2.72, 4.56], [0, 6.12], [-2.72, 4.56], [-2.72, 1.44]].forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](X(p), Y(p))); x.closePath(); x.fillStyle = x.strokeStyle = '#17181c'; x.lineWidth = 18; x.lineJoin = 'round'; x.stroke(); x.fill();
  for (const q of isoShapes(cols)) { x.beginPath(); q.pts.forEach((p, i) => x[i ? 'lineTo' : 'moveTo'](X(p), Y(p))); x.closePath(); x.fillStyle = x.strokeStyle = isoCol(q.col); x.lineWidth = 6; x.fill(); x.stroke(); }
  x.fillStyle = '#5b626b'; x.font = '600 44px Rubik, sans-serif'; x.fillText(title, 540, 820);
  x.fillStyle = '#15161a'; x.font = '800 150px Rubik, sans-serif'; x.fillText(big, 540, 965);
  x.fillStyle = '#5b626b'; x.font = '500 46px Rubik, sans-serif'; x.fillText(small, 540, 1040);
  x.font = '500 30px Rubik, sans-serif'; x.fillText(GAME_URL.replace(/^https?:\/\//, ''), 540, 1140);
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(), 'image/png'));
}
