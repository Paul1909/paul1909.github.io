// Builds polyglot-dictionary/conj.js: conjugation tables for every verb in words.js, in EN/DE/IT/LT.
// usage: node gen.js <path to polyglot-dictionary>
const fs = require('fs'), path = require('path');
const dir = process.argv[2];
global.window = {};
require(path.resolve(dir, 'words.js'));
const G = require('german-verbs'), gd = require('german-verbs-dict/dist/verbs.json');
const I = require('italian-verbs'), idict = require('italian-verbs-dict/dist/verbs.json');
const E = require('english-verbs-helper'), eirr = require('english-verbs-irregular/dist/verbs.json');
const LT = require('./lt.js');
const ed = E.mergeVerbsData(eirr, {});
const P6 = [[1, 'S'], [2, 'S'], [3, 'S'], [1, 'P'], [2, 'P'], [3, 'P']];
const first = s => s.split(/,\s*/)[0].replace(/\s*\([^)]*\)/g, '').trim();
const problems = [];

/* ---------- English: present, past, present perfect, future ---------- */
const EN_IRR = { lügen: ['lied', 'lied'], liegen: ['lay', 'lain'], scheinen: ['shone', 'shone'], reisen: ['travelled', 'travelled'], einkaufen: ['shopped', 'shopped'], schwitzen: ['sweated', 'sweated'] };
const MODAL = {
  können: [['can'], ['could'], ['have been able to', 'has been able to'], ['will be able to']],
  müssen: [['must'], ['had to'], ['have had to', 'has had to'], ['will have to']],
  sollen: [['should'], ['was supposed to', 'were supposed to'], ['have been supposed to', 'has been supposed to'], ['will be supposed to']],
  dürfen: [['may'], ['was allowed to', 'were allowed to'], ['have been allowed to', 'has been allowed to'], ['will be allowed to']],
};
function en(w) {
  const de = w[4];
  const s = first(w[1]).replace(/^to /, ''), [head, ...rest] = s.split(' '), tail = rest.length ? ' ' + rest.join(' ') : '';
  if (MODAL[de]) {
    const m = MODAL[de];
    const pick = (forms, i) => forms.length === 1 ? forms[0]
      : forms[0].startsWith('was') ? (i === 0 || i === 2 ? forms[0] : forms[1]) : (i === 2 ? forms[1] : forms[0]);
    return { i: s, t: m.map(f => P6.map((_, i) => pick(f, i))) };
  }
  let past, pp;
  if (EN_IRR[de]) [past, pp] = EN_IRR[de];
  else if (head === 'be') [past, pp] = ['', 'been'];
  else {
    past = E.getConjugation(ed, head, 'SIMPLE_PAST', 0, {});
    pp = E.getConjugation(ed, head, 'PERFECT_PRESENT', 0, {}).replace(/^have /, '').replace(/^gotten$/, 'got');
  }
  const pres = P6.map((_, i) => E.getConjugation(ed, head, 'SIMPLE_PRESENT', i, {}));
  const pst = head === 'be' ? ['was', 'were', 'was', 'were', 'were', 'were'] : P6.map(() => past);
  const t = [pres, pst, P6.map((_, i) => (i === 2 ? 'has ' : 'have ') + pp), P6.map(() => 'will ' + head)];
  return { i: s, t: t.map(r => r.map(f => f + tail)) };
}

/* ---------- German: Präsens, Präteritum, Perfekt, Futur I ---------- */
const SEIN = new Set(('werden sein kommen gehen bleiben fahren fallen sterben passieren fliegen steigen erscheinen wachsen schwimmen ' +
  'springen laufen reisen wandern klettern aufstehen zurückkommen ankommen abfahren folgen').split(' '));
const DE_FIX = s => s.replace(/wißt/g, 'wisst').replace(/wuß/g, 'wuss').replace(/müßt/g, 'müsst').replace(/mußt/g, 'musst').replace(/muß/g, 'muss')
  .replace(/läßt/g, 'lässt').replace(/laß/g, 'lass').replace(/\bißt\b/g, 'isst').replace(/gewußt/g, 'gewusst').replace(/küßt/g, 'küsst')
  .replace(/haßt/g, 'hasst').replace(/vergißt/g, 'vergisst').replace(/mißt/g, 'misst').replace(/vergeßt/g, 'vergesst').replace(/genoß/g, 'genoss').replace(/schloß/g, 'schloss');
function de(w) {
  const v = w[4];
  if (v === 'kennenlernen') {
    const pr = ['lerne', 'lernst', 'lernt', 'lernen', 'lernt', 'lernen'], pt = ['lernte', 'lerntest', 'lernte', 'lernten', 'lerntet', 'lernten'];
    const hb = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'], wd = ['werde', 'wirst', 'wird', 'werden', 'werdet', 'werden'];
    return { i: v, t: [pr.map(f => f + ' kennen'), pt.map(f => f + ' kennen'), hb.map(f => f + ' kennengelernt'), wd.map(f => f + ' kennenlernen')] };
  }
  if (v === 'müssen') return { i: v, t: [['muss', 'musst', 'muss', 'müssen', 'müsst', 'müssen'], ['musste', 'musstest', 'musste', 'mussten', 'musstet', 'mussten'],
    ['habe gemusst', 'hast gemusst', 'hat gemusst', 'haben gemusst', 'habt gemusst', 'haben gemusst'], ['werde müssen', 'wirst müssen', 'wird müssen', 'werden müssen', 'werdet müssen', 'werden müssen']] };
  const refl = v === 'freuen';
  const aux = SEIN.has(v) ? 'SEIN' : 'HABEN';
  const t = ['PRASENS', 'PRATERITUM', 'PERFEKT', 'FUTUR1'].map(tn => P6.map(([p, n]) =>
    DE_FIX(G.getConjugation(gd, v, tn, p, n, aux, refl, refl ? 'ACCUSATIVE' : undefined).join(' '))));
  const fix = DE_OVR[v];
  if (fix) for (const k in fix) t[k] = fix[k];
  return { i: refl ? 'sich ' + v : v, t };
}
// Inseparable verbs the dictionary splits, strong/weak forms it gets wrong for the meaning used here
const weak = (stem, e = '') => [stem + 'e', stem + e + 'st', stem + e + 't', stem + 'en', stem + e + 't', stem + 'en'];
const past = (st, e = '') => [st, st + (e ? 'est' : 'st'), st, st + 'en', st + (e ? 'et' : 't'), st + 'en'];
const wpast = st => [st + 'te', st + 'test', st + 'te', st + 'ten', st + 'tet', st + 'ten'];
const HB = ['habe', 'hast', 'hat', 'haben', 'habt', 'haben'];
const DE_OVR = {
  unterstützen: { 0: weak('unterstütz').map(f => f.replace('unterstützst', 'unterstützt')), 1: wpast('unterstütz') },
  unterrichten: { 0: weak('unterricht', 'e'), 1: wpast('unterrichte') },
  wiederholen: { 0: weak('wiederhol'), 1: wpast('wiederhol') },
  vorbereiten: { 1: wpast('bereite').map(f => f + ' vor') },
  backen: { 1: wpast('back') },
  hängen: { 1: past('hing') },
  schaffen: { 1: wpast('schaff'), 2: HB.map(h => h + ' geschafft') },
};

/* ---------- Italian: presente, passato prossimo, imperfetto, futuro ---------- */
const ESSERE = new Set(('diventare essere venire andare restare stare giacere costare cadere morire sembrare mancare succedere piacere ' +
  'salire apparire crescere arrivare tornare partire appartenere piovere').split(' '));
const IMPERS_IT = new Set(['piovere', 'succedere']);
const RIFL = ['mi', 'ti', 'si', 'ci', 'vi', 'si'];
const agree = (p, i) => p.endsWith('o') ? (i < 3 ? p + '/a' : p.slice(0, -1) + 'i/e') : p;
const AVERE = ['ho', 'hai', 'ha', 'abbiamo', 'avete', 'hanno'], ESS = ['sono', 'sei', 'è', 'siamo', 'siete', 'sono'];
const IT_FIX = {
  'sedere FUTURO_SEMPLICE': ['sederò', 'sederai', 'sederà', 'sederemo', 'sederete', 'sederanno'],
  'sedere IMPERFETTO': ['sedevo', 'sedevi', 'sedeva', 'sedevamo', 'sedevate', 'sedevano'],
  'sedere PRESENTE': ['siedo', 'siedi', 'siede', 'sediamo', 'sedete', 'siedono'],
  'dare PRESENTE': ['do', 'dai', 'dà', 'diamo', 'date', 'danno'],
  'riempire PRESENTE': ['riempio', 'riempi', 'riempie', 'riempiamo', 'riempite', 'riempiono'],
};
const IT_PP = { vedere: 'visto', discutere: 'discusso' };
function itBase(v, tense) {
  if (IT_FIX[v + ' ' + tense]) return IT_FIX[v + ' ' + tense];
  if (tense === 'FUTURO_SEMPLICE') {   // the dictionary mixes up 1st and 3rd person for -ere verbs: build all from "tu"
    const st = I.getConjugation(idict, v, tense, 2, 'S', { aux: 'AVERE', agreeGender: 'M', agreeNumber: 'S' }).replace(/ai$/, '');
    return [st + 'ò', st + 'ai', st + 'à', st + 'emo', st + 'ete', st + 'anno'];
  } return P6.map(([p, n]) => I.getConjugation(idict, v, tense, p, n, { aux: 'AVERE', agreeGender: 'M', agreeNumber: 'S' })); }
function it(w) {
  const s = first(w[8]);
  if (s === 'farcela') {
    const f = itBase('fare', 'PRESENTE'), im = itBase('fare', 'IMPERFETTO'), fu = itBase('fare', 'FUTURO_SEMPLICE');
    return { i: s, t: [f.map(x => 'ce la ' + x), AVERE.map(a => "ce l'" + a + ' fatta'), im.map(x => 'ce la ' + x), fu.map(x => 'ce la ' + x)] };
  }
  let [head, ...rest] = s.split(' ');
  let tails = P6.map(() => rest.join(' '));
  if (s === 'portare con sé') tails = ['con me', 'con te', 'con sé', 'con noi', 'con voi', 'con sé'];
  const refl = /rsi$/.test(head) && head !== 'farsi';
  const v = refl ? head.slice(0, -2) + 'e' : head;
  const ess = refl || ESSERE.has(v);
  const pp = IT_PP[v] || I.getConjugation(idict, v, 'PASSATO_PROSSIMO', 1, 'S', { aux: 'AVERE', agreeGender: 'M', agreeNumber: 'S' }).split(' ').pop();
  // a participle after essere ("essere seduto") agrees too
  const tl = (i, essTail) => { const t = tails[i]; if (!t) return ''; return ' ' + (essTail && /^(seduto|appeso)$/.test(t) ? agree(t, i) : t); };
  const pr = (forms, i) => (refl ? RIFL[i] + ' ' : '') + forms[i];
  const simple = tense => { const f = itBase(v, tense); return P6.map((_, i) => pr(f, i) + tl(i, v === 'essere')); };
  const pp6 = P6.map((_, i) => (refl ? RIFL[i] + ' ' : '') + (ess ? ESS[i] + ' ' + agree(pp, i) : AVERE[i] + ' ' + pp) + tl(i, v === 'essere'));
  if (IMPERS_IT.has(v)) pp6[2] = 'è ' + pp;   // piove, è piovuto: no person to agree with
  return { i: s, t: [simple('PRESENTE'), pp6, simple('IMPERFETTO'), simple('FUTURO_SEMPLICE')] };
}

/* ---------- Lithuanian: esamasis, būtasis kartinis, būtasis dažninis, būsimasis ---------- */
const pal = s => s.replace(/t$/, 'č').replace(/d$/, 'dž');
const depal = s => s.replace(/č$/, 't').replace(/dž$/, 'd');
function ltPresent(p3) {
  if (p3.endsWith('o')) { const s = p3.slice(0, -1); return [s + 'au', s + 'ai', p3, s + 'ome', s + 'ote']; }
  if (p3.endsWith('i')) { const s = p3.slice(0, -1); return [pal(s) + 'iu', p3, p3, s + 'ime', s + 'ite']; }
  if (/ia$/.test(p3)) { const s = p3.slice(0, -2); return [s + 'iu', depal(s) + 'i', p3, s + 'iame', s + 'iate']; }
  const s = p3.slice(0, -1); return [s + 'u', s + 'i', p3, s + 'ame', s + 'ate'];
}
function ltPast(q) {
  if (q.endsWith('o')) { const s = q.slice(0, -1); return [s + 'au', s + 'ai', q, s + 'ome', s + 'ote']; }
  const s = q.slice(0, -1); return [pal(s) + 'iau', s + 'ei', q, s + 'ėme', s + 'ėte'];
}
function ltFuture(inf) {
  let s = inf.slice(0, -2);
  if (/[sz]$/.test(s)) { s = s.slice(0, -1) + 's'; return [s + 'iu', s + 'i', s, s + 'ime', s + 'ite']; }
  if (/[šž]$/.test(s)) { s = s.slice(0, -1) + 'š'; return [s + 'iu', s + 'i', s, s + 'ime', s + 'ite']; }
  const three = /^(b|l)[yū]$/.test(s) ? s.replace('y', 'i').replace('ū', 'u') : s;   // būti → bus, lyti → lis
  return [s + 'siu', s + 'si', three + 's', s + 'sime', s + 'site'];
}
const ltFreq = inf => { const s = inf.slice(0, -2); return [s + 'davau', s + 'davai', s + 'davo', s + 'davome', s + 'davote']; };
function reflex(f) {   // add the reflexive particle to the five forms (1sg, 2sg, 3rd, 1pl, 2pl)
  return f.map((x, i) => {
    if (i === 3 || i === 4) return x + 's';                                   // -me → -mės, -te → -tės
    if (i === 2) return /[aeiouyąęėįųū]$/.test(x) ? x + 'si' : x + 'is';     // keliasi, kelsis
    if (/(au|ai|ei)$/.test(x)) return x + 'si';                              // mokausi, kėlėisi
    if (x.endsWith('u')) return x + 'osi';                                    // keliuosi
    return x + 'esi';                                                         // keliesi
  }).map((x, i) => (i === 3 || i === 4) ? x.replace(/es$/, 'ės') : x);
}
const six = f => [f[0], f[1], f[2], f[3], f[4], f[2]];
function lt(w) {
  const d = LT[w[4]];
  if (!d) { problems.push('LT missing: ' + w[4]); return null; }
  let [inf, p3, q3, flags = '', tail = ''] = d;
  const refl = inf.endsWith('tis');
  const base = refl ? inf.slice(0, -2) + 'i' : inf;
  if (refl) { p3 = p3.replace(/si$/, ''); q3 = q3.replace(/si$/, ''); }
  let pres = inf === 'būti' ? ['esu', 'esi', 'yra', 'esame', 'esate'] : ltPresent(p3);
  let t = [pres, ltPast(q3), ltFreq(base), ltFuture(base)];
  if (refl) t = t.map(reflex);
  t = t.map(six).map(r => r.map(f => tail ? f + ' ' + tail : f));
  return { i: inf + (tail ? ' ' + tail : ''), t, x: flags.includes('x') ? 1 : 0 };
}

const IMPERSONAL = new Set(['regnen', 'passieren']);
const out = {};
for (const w of window.PD_WORDS.filter(x => x[0] === 'v')) {
  const id = 'v:' + w[4], row = {};
  for (const [l, fn] of [['en', en], ['de', de], ['it', it], ['lt', lt]]) {
    try { const r = fn(w); if (!r) continue; if (IMPERSONAL.has(w[4])) r.x = 1; row[l] = r; }
    catch (e) { problems.push(`${l} ${w[4]}: ${e.message}`); }
  }
  // store each tense as one "|"-joined string to keep the file small
  for (const l in row) { row[l].t = row[l].t.map(r => r.join('|')); if (!row[l].x) delete row[l].x; }
  out[id] = row;
}
const head = `// Conjugation tables for every verb in words.js, generated by gen.js (german-verbs / italian-verbs dictionaries,
// english-verbs-helper, and rules from Lithuanian principal parts). Key: word id. Per language:
// i = infinitive conjugated, t = tenses (6 persons joined by "|"), x = 1 when only the 3rd person is used.
// Tenses: en present, past, present perfect, future · de Präsens, Präteritum, Perfekt, Futur I ·
// it presente, passato prossimo, imperfetto, futuro · lt esamasis, būtasis kartinis, būtasis dažninis, būsimasis
`;
fs.writeFileSync(path.resolve(dir, 'conj.js'), head + 'window.PD_CONJ = ' + JSON.stringify(out).replace(/\},"v:/g, '},\n"v:') + ';\n');
console.log(Object.keys(out).length, 'verbs'); console.log(problems.join('\n') || 'no problems');
