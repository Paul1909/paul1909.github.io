// Lavoro pesante fuori dalla pagina: forme flesse, cruciverba, ricerca nelle definizioni.
importScripts('dati.js', 'carica.js');
let W, N, FL, forme, deForma, codice, formaN, orfane, pronto;

function prepara() {
  return pronto ||= (async () => {
    const [a, b] = await Promise.all([testo(DATI.indice[0]), testo(DATI.forme[0])]);
    W = []; FL = [];
    for (const r of a.split('\n')) { const p = r.split('\t'); W.push(p[0]); FL.push(+p[1]); }
    N = W.map(norma);
    const righe = b.split('\n');
    forme = []; deForma = []; codice = [];
    for (let i = 0; i < W.length; i++) {
      if (!righe[i]) continue;
      for (const t of righe[i].split(' ')) {
        const d = t.lastIndexOf(':'), n = parseInt(t, 10), s = t.slice(String(n).length, d);
        forme.push(W[i].slice(0, W[i].length - n) + s); deForma.push(i); codice.push(t.slice(d + 1));
      }
    }
    formaN = forme.map(norma);
    orfane = righe.slice(W.length + 1).filter(Boolean);
  })();
}
// "farlo", "dimmelo", "guardandosi" -> verbo + pronome
const ENC = /^(.+?)(glie(?:lo|la|li|le|ne)|(?:me|te|ce|ve|se)(?:lo|la|li|le|ne)|mi|ti|si|ci|vi|lo|la|li|le|ne|gli)$/;
const CORTI = { di: 'dire', da: 'dare', fa: 'fare', sta: 'stare', va: 'andare' };
let indN, indF;
function enclitici(n, q) {
  if (!indN) { indN = new Map(); N.forEach((x, i) => { if (!indN.has(x) && !(FL[i] & 8)) indN.set(x, i); }); indF = new Map(); formaN.forEach((x, k) => { if (/^(im|ge|pp|pr)/.test(codice[k]) && !indF.has(x)) indF.set(x, deForma[k]); }); }
  const prova = (r, p) => {
    if (/r$/.test(r)) for (const x of [r + 'e', r + 're', r + 'si']) if (indN.has(x)) return [indN.get(x), p];
    if (r.length > 3 && indF.has(r)) return [indF.get(r), p];
    const c = r.slice(0, -1); if (r.length > 2 && r.at(-1) === p[0] && CORTI[c]) return [indN.get(CORTI[c]), p];
  };
  for (let k = n.length - 2; k >= 2 && k >= n.length - 6; k--) {
    const r = n.slice(0, k), p = n.slice(k); if (!ENC.test('x' + p) || ENC.exec('x' + p)[1] !== 'x') continue;
    const t = prova(r, p); if (t && t[0] !== undefined) return [[t[0], q, ['en']]];
  }
  return [];
}
const ordina = s => [...s].sort().join('');

const azioni = {
  async forma(q) {                       // "andai" -> [[indice lemma, forma, codici]]
    const n = norma(q), out = new Map(); if (n.length < 2) return [];
    for (let i = 0; i < formaN.length; i++) if (formaN[i] === n) {
      const k = deForma[i] + '|' + forme[i]; if (!out.has(k)) out.set(k, [deForma[i], forme[i], []]);
      out.get(k)[2].push(codice[i]);
    }
    if (out.size) return [...out.values()];
    return enclitici(n, q);
  },
  async flessione(i) {                   // tutte le forme di un lemma
    let a = 0, b = deForma.length; while (a < b) { const m = (a + b) >> 1; deForma[m] < i ? a = m + 1 : b = m; }
    const out = []; for (; a < deForma.length && deForma[a] === i; a++) out.push([forme[a], codice[a]]);
    return out;
  },
  async cruci({ schema, con, senza, flesse, propri, anagramma }) {
    const L = schema ? schema.length : 0, re = schema && new RegExp('^' + schema.replace(/\./g, '[a-z]') + '$');
    const conta = {}; for (const c of con || '') conta[c] = (conta[c] || 0) + 1;
    const an = anagramma && ordina(anagramma), vis = new Map();
    const ok = n => {
      if (an) return n.length === an.length && n !== anagramma && ordina(n) === an;
      if (n.length !== L || !re.test(n)) return false;
      for (const c in conta) if (n.split(c).length - 1 < conta[c]) return false;
      for (const c of senza || '') if (n.includes(c)) return false;
      return true;
    };
    for (let i = 0; i < N.length; i++) {
      if (!propri && FL[i] & 8) continue;
      if (ok(N[i]) && !vis.has(N[i])) vis.set(N[i], [W[i], i, 0]);
    }
    if (flesse) {
      for (let i = 0; i < formaN.length; i++) if ((propri || !(FL[deForma[i]] & 8)) && ok(formaN[i]) && !vis.has(formaN[i])) vis.set(formaN[i], [forme[i], deForma[i], 1]);
      for (const f of orfane) { const n = norma(f); if (ok(n) && !vis.has(n)) vis.set(n, [f, -1, 1]); }
    }
    const r = [...vis.values()].sort((x, y) => x[2] - y[2]);
    return { n: r.length, r: r.slice(0, 600) };
  },
  async definizione({ parole, schema }, id) {
    const re = schema && new RegExp('^' + schema.replace(/\./g, '[a-z]') + '$');
    const P = parole.map(p => { const n = norma(p); return n.length > 4 ? n.slice(0, -1) : n; }).filter(Boolean);
    const res = [], piatto = s => ' ' + s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ') + ' ';
    const prova = (v, i) => {
      if (re && !re.test(N[i])) return;
      const defs = []; for (const g of v[3] || []) for (const s of g[1]) defs.push(s[1]);
      const sin = (v[5] || []).map(x => x[1].join(', ')).join(', ');
      let best = 0, bd = '';
      for (const d of defs) { const t = piatto(d); let k = 0; for (const p of P) if (t.includes(' ' + p)) k++; if (k > best) { best = k; bd = d; } }
      if (best === P.length) { res.push([v[0], i, bd, 10 - Math.min(9, bd.length / 40)]); return; }
      const t = piatto(defs.join(' ') + ' ' + sin);
      if (P.every(p => t.includes(' ' + p))) res.push([v[0], i, bd || 'sinonimi: ' + sin, 0]);
    };
    const ric = new Map(); for (const l of (await testo(DATI.ricche_f[0])).split('\n')) { const v = JSON.parse(l); ric.set(v[0], v); }
    for (let b = 0; b < DATI.voci.length; b++) {
      const righe = (await testo(DATI.voci[b][0])).split('\n');
      for (let k = 0; k < righe.length; k++) {
        const i = b * DATI.blocco + k; if (re && !re.test(N[i])) continue;
        let v = JSON.parse(righe[k]); if (v.length === 1) v = ric.get(v[0]);
        prova(v, i);
      }
      postMessage({ id, passo: (b + 1) / DATI.voci.length });
    }
    res.sort((x, y) => y[3] - x[3]);
    return { n: res.length, r: res.slice(0, 150) };
  },
};
onmessage = async e => {
  const { id, fai, dato } = e.data;
  try { await prepara(); postMessage({ id, r: await azioni[fai](dato, id) }); }
  catch (err) { pronto = W && forme ? pronto : null; postMessage({ id, errore: String(err && err.message || err) }); }
};
