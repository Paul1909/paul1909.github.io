// Atlas of Plastic: drawn sample illustrations, used when no photo of a material is available.
// Each plastic is drawn in the form you'd typically handle it (granules, sheet, film, foam, fibre…) in its natural colour.
export const LOOK = {
  'pe-ld': ['pellets', '#efefe9', 'milky'], 'pe-hd': ['pellets', '#f3f3ee', 'solid'], 'pe-x': ['tube', '#d4452c', 'solid'], 'pp': ['pellets', '#f1f1ea', 'milky'],
  'pvc': ['tube', '#9aa0a7', 'solid'], 'ps': ['pellets', '#e3f1f8', 'clear'], 'eps': ['foam', '#fbfbf7', 'solid'], 'hips': ['pellets', '#f2efe6', 'solid'],
  'pvac': ['liquid', '#f6f5ef', 'solid'], 'abs': ['pellets', '#eadfc3', 'solid'], 'san': ['pellets', '#f1edcf', 'clear'], 'pmma': ['sheet', '#cfeef0', 'clear'],
  'pa6': ['pellets', '#efe6cf', 'milky'], 'pa66': ['pellets', '#ece2c8', 'milky'], 'pc': ['sheet', '#d9e9f5', 'clear'], 'pet': ['pellets', '#dbeef3', 'clear'],
  'pbt': ['pellets', '#f6f6f2', 'solid'], 'pom': ['pellets', '#fafaf6', 'solid'], 'ppe': ['pellets', '#3b3f45', 'solid'], 'psu': ['pellets', '#e7bd6d', 'clear'],
  'par': ['pellets', '#deb05a', 'clear'], 'pei': ['pellets', '#d49a35', 'clear'], 'pi': ['film', '#e2861a', 'clear'], 'peek': ['pellets', '#c8ae84', 'solid'],
  'aramid': ['fibre', '#e7c22a', 'solid'], 'ptfe': ['sheet', '#f7f7f4', 'solid'], 'fep': ['film', '#e6f2f5', 'clear'], 'etfe': ['film', '#e3f3f1', 'clear'],
  'pctfe': ['film', '#e5eef6', 'clear'], 'pf': ['block', '#6a3a1e', 'solid'], 'uf': ['block', '#f5f3ec', 'solid'], 'mf': ['block', '#f1ede3', 'solid'],
  'pdap': ['block', '#4e6a52', 'solid'], 'ep': ['block', '#d8a24a', 'clear'], 'up': ['sheet', '#c5d29d', 'milky'], 'pur': ['foam', '#f0cf62', 'solid'],
  'si': ['rubber', '#e2eaed', 'milky'], 'alkyd': ['liquid', '#c23a2c', 'solid'], 'nr': ['rubber', '#c4883b', 'milky'], 'cr': ['rubber', '#2c2e31', 'solid'],
  'sbr': ['rubber', '#262728', 'solid'], 'tpu': ['pellets', '#e6f0ec', 'clear'], 'tpe': ['rubber', '#4b5057', 'solid'], 'cn': ['block', '#efe2c0', 'solid'],
  'ca': ['sheet', '#8f5a2a', 'milky'], 'cab': ['block', '#e0ac52', 'clear'], 'cp': ['pellets', '#e8f2f4', 'clear'], 'cellophane': ['film', '#eef6f7', 'clear'],
  'cs': ['block', '#3f8a6a', 'solid'], 'pla': ['pellets', '#eeede2', 'milky'],
};
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (h, t, w) => { const a = hex(h), b = hex(w === 'w' ? '#ffffff' : '#000000'); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
function prng(seed) { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
const OP = { clear: .32, milky: .82, solid: 1 };

function defs(c, kind) {
  const op = OP[kind];
  return `<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3f5f7"/><stop offset="1" stop-color="#dfe3e8"/></linearGradient>
  <radialGradient id="sh" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <radialGradient id="g" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="${mix(c, .45, 'w')}" stop-opacity="${op}"/><stop offset=".6" stop-color="${c}" stop-opacity="${op}"/><stop offset="1" stop-color="${mix(c, .28, 'b')}" stop-opacity="${Math.min(1, op + .15)}"/></radialGradient>
  <linearGradient id="lin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(c, .35, 'w')}" stop-opacity="${op}"/><stop offset="1" stop-color="${mix(c, .18, 'b')}" stop-opacity="${op}"/></linearGradient>
</defs><rect width="600" height="600" fill="url(#bg)"/>`;
}
const edge = (c, kind) => kind === 'clear' ? mix(c, .45, 'b') : mix(c, .3, 'b');
const shadow = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#sh)"/>`;

function pellets(c, kind, r) {
  const items = [];
  for (let i = 0; i < 52; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r());
    const base = 370 + Math.sin(a) * d * 85;          // footprint on the table
    items.push({ x: 300 + Math.cos(a) * d * 215, base, y: base - (1 - d * d) * 110, rx: 30 + r() * 10, ry: 19 + r() * 7, rot: r() * 180 });
  }
  items.sort((p, q) => (p.base - p.y * .001) - (q.base - q.y * .001) || q.y - p.y);
  items.sort((p, q) => (p.base + (370 - p.y) * .6) - (q.base + (370 - q.y) * .6));   // mound top drawn last
  let s = shadow(300, 450, 260, 70);
  for (const p of items) {
    s += `<g transform="translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.rot.toFixed(0)})">
      <ellipse rx="${p.rx.toFixed(1)}" ry="${p.ry.toFixed(1)}" fill="url(#g)" stroke="${edge(c, kind)}" stroke-opacity="${kind === 'clear' ? .7 : .35}" stroke-width="2"/>
      <ellipse cx="${(-p.rx * .3).toFixed(1)}" cy="${(-p.ry * .35).toFixed(1)}" rx="${(p.rx * .35).toFixed(1)}" ry="${(p.ry * .22).toFixed(1)}" fill="#fff" fill-opacity="${kind === 'solid' ? .45 : .7}"/></g>`;
  }
  return s;
}
// isometric projection: x to the right-front, y to the left-front, z up; (cx, cy) is the centre of the base
const iso = (cx, cy) => (x, y, z) => [cx + (x - y) * 0.866, cy + (x + y) * 0.5 - z];
const P = pts => 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L') + 'Z';
function box(cx, cy, w, d, h, c, kind) {
  const q = iso(cx, cy), op = OP[kind], e = edge(c, kind), X = w / 2, Y = d / 2;
  const top = [q(-X, -Y, h), q(X, -Y, h), q(X, Y, h), q(-X, Y, h)];
  const left = [q(-X, Y, h), q(X, Y, h), q(X, Y, 0), q(-X, Y, 0)];
  const right = [q(X, -Y, h), q(X, Y, h), q(X, Y, 0), q(X, -Y, 0)];
  return { q, svg: `<path d="${P(left)}" fill="${mix(c, .08, 'b')}" fill-opacity="${op}" stroke="${e}" stroke-width="2" stroke-linejoin="round"/>
    <path d="${P(right)}" fill="${mix(c, .25, 'b')}" fill-opacity="${op}" stroke="${e}" stroke-width="2" stroke-linejoin="round"/>
    <path d="${P(top)}" fill="${mix(c, .22, 'w')}" fill-opacity="${op}" stroke="${e}" stroke-width="2" stroke-linejoin="round"/>` };
}
function sheet(c, kind) {
  const B = box(300, 400, 300, 230, 26, c, kind), q = B.q;
  const glow = kind === 'clear' ? `<path d="${'M' + [q(-150, 115, 0), q(150, 115, 0), q(150, -115, 0)].map(p => p.join(' ')).join('L')}" fill="none" stroke="${mix(c, .55, 'b')}" stroke-width="5" stroke-opacity=".6"/>` : '';
  const [a1, a2] = [q(-110, -60, 26), q(10, -100, 26)], [b1, b2] = [q(-60, -10, 26), q(40, -45, 26)];
  return shadow(300, 470, 270, 60) + B.svg + glow +
    `<path d="M${a1.join(' ')}L${a2.join(' ')}" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-opacity=".6"/><path d="M${b1.join(' ')}L${b2.join(' ')}" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-opacity=".5"/>`;
}
function block(c, kind) {
  const B = box(300, 430, 200, 200, 130, c, kind), t = B.q(0, 0, 130), h1 = B.q(-80, -40, 130), h2 = B.q(-20, -85, 130);
  return shadow(300, 470, 220, 55) + B.svg +
    `<ellipse cx="${t[0]}" cy="${t[1]}" rx="40" ry="23" fill="${mix(c, .4, 'b')}" fill-opacity="${OP[kind]}"/>
     <path d="M${h1.join(' ')}L${h2.join(' ')}" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-opacity=".45"/>`;
}
function foam(c, kind, r) {
  const B = box(300, 440, 230, 200, 160, c, 'solid'), q = B.q;
  let cells = '';
  for (let i = 0; i < 90; i++) {
    const f = r(), u = r(), v = r();
    const p = f < .4 ? q(-115 + u * 230, -100 + v * 200, 160) : f < .7 ? q(-115 + u * 230, 100, v * 160) : q(115, -100 + u * 200, v * 160);
    cells += `<circle cx="${p[0].toFixed(0)}" cy="${p[1].toFixed(0)}" r="${(2.5 + r() * 5).toFixed(1)}" fill="${mix(c, .25, 'b')}" fill-opacity=".35"/>`;
  }
  return shadow(300, 480, 240, 55) + B.svg + cells;
}
function tube(c, kind) {
  const d = mix(c, .28, 'b'), l = mix(c, .3, 'w');
  return shadow(300, 470, 250, 50) + `
    <path d="M150 230L430 370L430 370" fill="none"/>
    <path d="M160 190 L450 335 A70 70 0 0 1 400 455 L110 310 Z" fill="url(#lin)" stroke="${d}" stroke-width="3"/>
    <path d="M200 205L470 340" stroke="#fff" stroke-opacity=".45" stroke-width="12" stroke-linecap="round"/>
    <ellipse cx="135" cy="250" rx="52" ry="64" transform="rotate(-27 135 250)" fill="${l}" stroke="${d}" stroke-width="3"/>
    <ellipse cx="135" cy="250" rx="30" ry="38" transform="rotate(-27 135 250)" fill="${mix(c, .45, 'b')}"/>`;
}
function film(c, kind) {
  const op = OP[kind], d = edge(c, kind);
  return shadow(300, 470, 260, 50) + `
    <path d="M250 300 L520 300 L470 470 L190 470 Z" fill="${mix(c, .1, 'w')}" fill-opacity="${Math.min(.9, op + .1)}" stroke="${d}" stroke-width="2"/>
    <path d="M300 340L470 340" stroke="#fff" stroke-opacity=".6" stroke-width="6" stroke-linecap="round"/>
    <rect x="110" y="190" width="160" height="230" fill="url(#lin)" stroke="${d}" stroke-width="3"/>
    <ellipse cx="190" cy="190" rx="80" ry="26" fill="${mix(c, .25, 'w')}" fill-opacity="${op}" stroke="${d}" stroke-width="3"/>
    <ellipse cx="190" cy="190" rx="24" ry="8" fill="#9aa1aa"/>
    <path d="M110 420 A80 26 0 0 0 270 420" fill="none" stroke="${d}" stroke-width="3"/>
    <path d="M135 210L135 400" stroke="#fff" stroke-opacity=".55" stroke-width="10" stroke-linecap="round"/>`;
}
function fibre(c, kind, r) {
  let s = shadow(300, 470, 250, 50);
  for (let i = 0; i < 26; i++) {
    const y0 = 250 + i * 7, wob = 18 + r() * 10, col = i % 3 ? c : mix(c, .2, 'b');
    s += `<path d="M90 ${y0 + 40} C200 ${y0 - wob} 300 ${y0 + wob + 60} 510 ${y0 - 10}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`;
  }
  return s + `<path d="M110 300 C210 255 320 330 500 270" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="4"/>`;
}
function rubber(c, kind) {
  const d = mix(c, .35, 'b');
  return shadow(300, 470, 250, 55) + `
    <path d="M90 420 C160 360 260 470 340 410 S520 380 520 430 L520 455 C450 420 380 500 300 455 S150 430 90 455 Z" fill="url(#lin)" stroke="${d}" stroke-width="3"/>
    <ellipse cx="330" cy="300" rx="150" ry="85" fill="none" stroke="${d}" stroke-width="58"/>
    <ellipse cx="330" cy="300" rx="150" ry="85" fill="none" stroke="${c}" stroke-opacity="${OP[kind]}" stroke-width="50"/>
    <path d="M220 255 A150 85 0 0 1 360 216" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="10" stroke-linecap="round"/>`;
}
function liquid(c, kind) {
  const d = mix(c, .3, 'b');
  return shadow(300, 465, 230, 45) + `
    <path d="M140 430 C120 380 210 360 260 380 C300 340 420 350 450 390 C500 400 480 460 420 462 L190 466 C150 466 130 450 140 430 Z" fill="url(#g)" stroke="${d}" stroke-width="3"/>
    <path d="M300 120 C300 120 250 200 250 235 A50 50 0 0 0 350 235 C350 200 300 120 300 120 Z" fill="url(#g)" stroke="${d}" stroke-width="3"/>
    <ellipse cx="282" cy="228" rx="12" ry="20" fill="#fff" fill-opacity=".6"/>
    <ellipse cx="250" cy="395" rx="50" ry="10" fill="#fff" fill-opacity=".5"/>`;
}
const FORMS = { pellets, sheet, block, foam, tube, film, fibre, rubber, liquid };
const NAMES = { pellets: 'granules', sheet: 'sheet', block: 'moulded block', foam: 'foam block', tube: 'pipe', film: 'film roll', fibre: 'fibre', rubber: 'rubber sheet and O-ring', liquid: 'liquid' };
const urlCache = {};
export function illusURL(m) {
  if (urlCache[m.id]) return urlCache[m.id];
  const [form, c, kind] = LOOK[m.id] || ['pellets', '#dddddd', 'solid'];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">${defs(c, kind)}${FORMS[form](c, kind, prng(m.id))}</svg>`;
  return (urlCache[m.id] = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
}
export function illusCaption(m) { const [form] = LOOK[m.id] || ['pellets']; return `Illustration: ${m.abbr} ${NAMES[form]}`; }
