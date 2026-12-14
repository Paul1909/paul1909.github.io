// Iron–Carbon Explorer: all the text and numbers. Geometry of the Fe–Fe3C diagram (wt % C, °C)
// follows the course chapter (Gambaro & Lonardo, cap. 1, fig. 1.6).
'use strict';

const FE3C = 6.69;           // wt % C of cementite
const PT = {
  A: [0, 1536], B: [0.51, 1493], H: [0.10, 1493], I: [0.16, 1493], N: [0, 1392],
  C: [4.3, 1147], D: [6.69, 1560], E: [2.06, 1147], F: [6.69, 1147],
  G: [0, 911], S: [0.8, 723], P: [0.02, 723], K: [6.69, 723], Q: [0.008, 20],
  M: [0, 769], L: [6.69, 20],
};

// Curves as polylines (wt % C, °C)
const CV = {
  AB: [PT.A, PT.B],
  BC: [PT.B, [0.8, 1470], [1.2, 1438], [1.6, 1406], [2.0, 1372], [2.5, 1330], [3.0, 1287], [3.5, 1237], [4.0, 1183], PT.C],
  CD: [PT.C, [4.8, 1235], [5.3, 1320], [5.8, 1405], [6.3, 1490], PT.D],
  AH: [PT.A, PT.H],
  NH: [PT.N, PT.H],
  NI: [PT.N, PT.I],
  IE: [PT.I, [0.5, 1452], [1.0, 1386], [1.5, 1300], [1.8, 1240], PT.E],
  GS: [PT.G, [0.1, 885], [0.2, 860], [0.3, 836], [0.4, 812], [0.5, 789], [0.6, 765], [0.7, 743], PT.S],
  GP: [PT.G, PT.P],
  PQ: [PT.P, [0.016, 650], [0.012, 560], [0.010, 450], [0.009, 300], PT.Q],
  SE: [PT.S, [1.0, 793], [1.2, 862], [1.4, 925], [1.6, 985], [1.8, 1050], PT.E],
};

// ---------- regions ----------
function chain(...parts) {
  const out = [];
  for (const p of parts) for (const q of p) {
    const l = out[out.length - 1];
    if (!l || l[0] !== q[0] || l[1] !== q[1]) out.push(q);
  }
  return out;
}
const rev = a => a.slice().reverse();

const COL = {
  L: '#ff6a2a', d: '#b07cff', g: '#2fc1ae', a: '#8db6ff', c: '#f2c94c',
};

// left/right = phase at the left/right end of the tie line (for the lever rule)
const REGIONS = {
  L: {
    poly: chain([[0, 1700], [6.69, 1700]], rev(CV.CD), rev(CV.BC), rev(CV.AB)),
    name: 'Liquid', sym: 'L', phases: ['L'],
    text: 'Above the liquidus line ABCD every iron–carbon alloy is completely molten. Iron and carbon are fully miscible in the liquid, so there is one single phase.',
  },
  Ld: {
    poly: chain(CV.AB, [PT.H], rev(CV.AH)),
    name: 'Liquid + δ ferrite', sym: 'L + δ', left: 'd', right: 'L',
    text: 'Low-carbon melts start freezing as δ ferrite (body-centred cubic). As crystals form, the remaining liquid gets richer in carbon and its freezing point drops along AB.',
  },
  d: {
    poly: chain(CV.AH, rev(CV.NH)),
    name: 'δ ferrite', sym: 'δ', phases: ['d'],
    text: 'δ iron is the high-temperature body-centred cubic form of iron, stable between 1392 °C and 1536 °C. It dissolves at most 0.10 wt% C (point H).',
  },
  dg: {
    poly: chain([PT.H, PT.I], rev(CV.NI), CV.NH),
    name: 'δ ferrite + austenite', sym: 'δ + γ', left: 'd', right: 'g',
    text: 'A narrow two-phase band where δ ferrite turns into austenite on cooling (the A4 transformation, 1392 °C in pure iron). The line NH is where it starts, NI where it ends.',
  },
  Lg: {
    poly: chain([PT.I, PT.B], CV.BC, [PT.E], rev(CV.IE)),
    name: 'Liquid + austenite', sym: 'L + γ', left: 'g', right: 'L',
    text: 'Austenite crystals grow out of the melt. The liquid moves along the liquidus BC and the solid along the solidus IE. For cast irons the liquid ends at 4.3 wt% C and freezes as ledeburite at 1147 °C.',
  },
  Lc: {
    poly: chain(CV.CD, [PT.F]),
    name: 'Liquid + primary cementite', sym: 'L + Fe₃C', left: 'L', right: 'c',
    text: 'In hypereutectic cast irons (more than 4.3 wt% C) free cementite crystallises first, as long white plates. The liquid loses carbon along CD until it reaches the eutectic C.',
  },
  g: {
    poly: chain(CV.NI, CV.IE, rev(CV.SE), rev(CV.GS)),
    name: 'Austenite', sym: 'γ', phases: ['g'],
    text: 'Austenite is carbon dissolved interstitially in face-centred cubic γ iron. It takes up to 2.06 wt% C at 1147 °C (one unit cell in three can host a carbon atom). It is soft, very plastic and non-magnetic. Every steel heat treatment starts by heating into this field (austenitising).',
  },
  ag: {
    poly: chain(CV.GS, [PT.P], rev(CV.GP)),
    name: 'Ferrite + austenite', sym: 'α + γ', left: 'a', right: 'g',
    text: 'In hypoeutectoid steels proeutectoid ferrite nucleates on the austenite grain boundaries below A3 (line GS). Ferrite can hold almost no carbon, so the carbon piles up in the shrinking austenite, which reaches 0.8 wt% C at 723 °C.',
  },
  gc: {
    poly: chain([PT.E, PT.F, PT.K], CV.SE),
    name: 'Austenite + cementite', sym: 'γ + Fe₃C', left: 'g', right: 'c',
    text: 'Below the Acm line (SE) austenite is oversaturated and rejects carbon as cementite. In steels this secondary cementite forms a white network along the grain boundaries. In cast irons the field also contains ledeburite and primary cementite.',
  },
  a: {
    poly: chain(CV.GP, CV.PQ, [[0, 20]]),
    name: 'Ferrite', sym: 'α', phases: ['a'],
    text: 'Ferrite is carbon in body-centred cubic α iron. Its solubility is tiny: 0.02 wt% C at 723 °C (one carbon atom per ~300 cells) and only 0.008 wt% at room temperature (one in ~1200). Soft, ductile and magnetic below 769 °C.',
  },
  ac: {
    poly: chain([PT.P, PT.S, PT.K, PT.L], rev(CV.PQ)),
    name: 'Ferrite + cementite', sym: 'α + Fe₃C', left: 'a', right: 'c',
    text: 'Everything below A1 (723 °C) except near-pure iron ends up as ferrite plus cementite. How those two phases are arranged (pearlite, a cementite network, transformed ledeburite) is what makes the different steels and cast irons.',
  },
};

const PHASE = {
  L: { name: 'Liquid', sym: 'L', col: COL.L },
  d: { name: 'δ ferrite', sym: 'δ', col: COL.d },
  g: { name: 'Austenite', sym: 'γ', col: COL.g },
  a: { name: 'Ferrite', sym: 'α', col: COL.a },
  c: { name: 'Cementite', sym: 'Fe₃C', col: COL.c },
};

// ---------- points ----------
const POINTS = {
  A: { name: 'Melting point of pure iron', t: '1536 °C, 0 wt% C. Pure iron melts and freezes at one fixed temperature: with one component and two phases the Gibbs phase rule gives zero degrees of freedom, so the cooling curve shows a flat step.' },
  B: { name: 'Liquid at the peritectic', t: '0.51 wt% C, 1493 °C. Composition of the liquid that takes part in the peritectic reaction L + δ → γ. Many textbooks call the peritectic point J; here it is I.' },
  H: { name: 'Max carbon in δ ferrite', t: '0.10 wt% C, 1493 °C. The highest amount of carbon δ ferrite can dissolve.' },
  I: { name: 'Peritectic point', t: '0.16 wt% C, 1493 °C. Here liquid (B) and δ ferrite (H) react to form austenite: L + δ → γ. Temperature stays constant while it happens (three phases, two components, zero freedom).' },
  N: { name: 'A4 of pure iron', t: '1392 °C. δ iron (BCC) turns into γ iron (FCC). Carbon raises this temperature along NH and NI.' },
  C: { name: 'Eutectic point', t: '4.3 wt% C, 1147 °C. The lowest-melting iron–carbon liquid ("eutectic" means "easily melted" in Greek). It freezes at constant temperature into ledeburite: austenite (2.06 wt% C) + cementite.' },
  D: { name: 'Cementite (liquidus end)', t: '6.69 wt% C. Pure iron carbide Fe₃C. The diagram ends here because cementite is the end compound; the dashed line CD is the liquidus for primary cementite.' },
  E: { name: 'Max carbon in austenite', t: '2.06 wt% C, 1147 °C. Austenite holds the most carbon here. This composition is the border between steels (below) and cast irons (above).' },
  F: { name: 'Cementite at the eutectic', t: '6.69 wt% C, 1147 °C. Right end of the eutectic line ECF.' },
  G: { name: 'A3 of pure iron', t: '911 °C. γ iron (FCC) turns into β/α iron (BCC). Carbon lowers this temperature along GS.' },
  S: { name: 'Eutectoid point', t: '0.8 wt% C, 723 °C (A1). Austenite of this exact composition turns at constant temperature into pearlite: alternating plates of ferrite and cementite.' },
  P: { name: 'Max carbon in ferrite', t: '0.02 wt% C, 723 °C. The most carbon α iron can hold: about one carbon atom every 300 unit cells.' },
  K: { name: 'Cementite at the eutectoid', t: '6.69 wt% C, 723 °C. Right end of the eutectoid line PSK.' },
  Q: { name: 'Ferrite at room temperature', t: '≈0.008 wt% C at room temperature, one carbon atom every ~1200 cells. Carbon that no longer fits comes out as tertiary cementite.' },
  M: { name: 'Curie point (A2)', t: '769 °C. Not a lattice change but a magnetic one: non-magnetic β iron becomes magnetic α iron on cooling.' },
};

// ---------- lines (tap targets) ----------
const LINES = [
  { id: 'AB', pts: CV.AB, name: 'Liquidus (δ)', t: 'Start of freezing for alloys up to 0.51 wt% C: the first solid is δ ferrite. Part of the liquidus ABCD.' },
  { id: 'BC', pts: CV.BC, name: 'Liquidus (γ)', t: 'Start of freezing with austenite as the first solid. Carbon in the liquid rises from B to C while the freezing point falls.' },
  { id: 'CD', pts: CV.CD, dash: true, name: 'Liquidus (cementite)', t: 'Above 4.3 wt% C the first solid is primary cementite. Freezing temperature rises with carbon from C to D.' },
  { id: 'AH', pts: CV.AH, name: 'Solidus (δ)', t: 'End of freezing for alloys up to 0.10 wt% C, which become fully δ ferrite.' },
  { id: 'IE', pts: CV.IE, name: 'Solidus (γ)', t: 'End of freezing for steels from 0.16 wt% to 2.06 wt% C, which become fully austenitic. Part of the solidus AHIECF.' },
  { id: 'HB', pts: [PT.H, PT.I, PT.B], name: 'Peritectic line, 1493 °C', t: 'L (0.51 wt% C) + δ (0.10 wt% C) → γ (0.16 wt% C). Three phases meet, so the temperature holds still until one of them is used up.' },
  { id: 'NH', pts: CV.NH, name: 'A4 start', t: 'On cooling, δ ferrite starts turning into austenite (A4 line). Carbon raises A4 above the 1392 °C of pure iron.' },
  { id: 'NI', pts: CV.NI, name: 'A4 end', t: 'Below this line the δ → γ change is complete and the alloy is all austenite.' },
  { id: 'GS', pts: CV.GS, name: 'A3 line', t: 'On cooling, ferrite starts to separate from austenite. A3 falls from 911 °C (pure iron) to 723 °C at 0.8 wt% C, because the carbon left behind keeps stabilising the austenite.' },
  { id: 'GP', pts: CV.GP, name: 'Ferrite boundary', t: 'Below it a low-carbon alloy is all ferrite. Its end P (0.02 wt% C at 723 °C) is the highest solubility of carbon in α iron.' },
  { id: 'PQ', pts: CV.PQ, name: 'Solubility of C in ferrite', t: 'Carbon solubility in ferrite falls from 0.02 wt% at 723 °C to about 0.008 wt% at room temperature; the excess comes out as tertiary cementite.' },
  { id: 'SE', pts: CV.SE, name: 'Acm line', t: 'Solubility limit of carbon in austenite. On cooling a hypereutectoid steel starts rejecting secondary cementite here; the austenite left drifts down to 0.8 wt% C at S.' },
  { id: 'ECF', pts: [PT.E, PT.C, PT.F], name: 'Eutectic line, 1147 °C', t: 'Every alloy from 2.06 wt% to 6.69 wt% C crosses this line: the last liquid (4.3 wt% C) freezes at constant temperature into ledeburite (austenite + cementite).' },
  { id: 'PSK', pts: [PT.P, PT.S, PT.K], name: 'Eutectoid line A1, 723 °C', t: 'Every alloy from 0.02 wt% C upward crosses it: the remaining austenite (0.8 wt% C) becomes pearlite at constant temperature. Two components, three phases (γ, α, Fe₃C), zero freedom.' },
  { id: 'MO', pts: [PT.M, [0.57, 769]], dot: true, name: 'Curie line A2, 769 °C', t: 'Ferrite becomes magnetic on cooling below 769 °C. The lattice stays BCC; only the magnetic order changes (β → α iron).' },
  { id: 'FE3C', pts: [PT.L, PT.K, PT.F, PT.D], name: 'Cementite, Fe₃C', t: 'The right edge of the diagram: iron carbide, 6.69 wt% C, orthorhombic, very hard and brittle, shiny white under the microscope. It is metastable: with slow cooling and silicon it breaks down into iron + graphite (grey cast iron).' },
];

// Stable Fe–graphite system (dashed lines)
const STABLE = [
  { pts: [[2.03, 1153], [6.69, 1153]], lab: "E′ … F′  1153 °C" },
  { pts: [[0.69, 738], [6.69, 738]], lab: "S′ … K′  738 °C" },
  { pts: [[0.69, 738], [1.2, 880], [1.6, 990], [2.03, 1153]] },
  { pts: [[4.26, 1153], [4.6, 1330], [4.9, 1480], [5.1, 1600]] },
];

// ---------- labels ----------
// w/h = room available in data units, so a label only shows when it fits on screen
const LABELS_PHASE = [
  { at: [3.0, 1440], t: 'Liquid', w: 2.5, h: 150, col: '#ffd7b8' },
  { at: [0.27, 1512], t: 'L+δ', w: 0.2, h: 18 },
  { at: [0.03, 1455], t: 'δ', w: 0.05, h: 60 },
  { at: [0.085, 1435], t: 'δ+γ', w: 0.07, h: 40 },
  { at: [1.9, 1320], t: 'L + γ', w: 1.0, h: 80 },
  { at: [5.75, 1240], t: 'L + Fe₃C', w: 1.4, h: 70 },
  { at: [0.75, 1030], t: 'γ\naustenite', w: 1.4, h: 150 },
  { at: [0.3, 770], t: 'α+γ', w: 0.45, h: 35 },
  { at: [3.8, 935], t: 'γ + Fe₃C', w: 3.0, h: 250 },
  { at: [0.009, 600], t: 'α', w: 0.012, h: 150 },
  { at: [3.8, 600], t: 'α + Fe₃C', w: 4.0, h: 150 },
];
const LABELS_STRUCT = [
  { at: [3.0, 1440], t: 'Liquid', w: 2.5, h: 150, col: '#ffd7b8' },
  { at: [0.27, 1512], t: 'L+δ', w: 0.2, h: 18 },
  { at: [0.03, 1455], t: 'δ', w: 0.05, h: 60 },
  { at: [0.085, 1435], t: 'δ+γ', w: 0.07, h: 40 },
  { at: [1.9, 1320], t: 'austenite\n+ liquid', w: 1.0, h: 80 },
  { at: [5.75, 1240], t: 'liquid +\nprimary Fe₃C', w: 1.4, h: 80 },
  { at: [0.7, 1030], t: 'austenite', w: 1.3, h: 120 },
  { at: [0.3, 770], t: 'α+γ', w: 0.45, h: 35 },
  { at: [1.55, 790], t: 'γ +\nFe₃C II', w: 1.0, h: 60 },
  { at: [3.18, 930], t: 'austenite +\nledeburite +\nsecondary Fe₃C', w: 2.2, h: 300 },
  { at: [5.5, 930], t: 'ledeburite +\nprimary Fe₃C', w: 2.3, h: 300 },
  { at: [0.42, 600], t: 'ferrite\n+ pearlite', w: 0.75, h: 150 },
  { at: [1.43, 600], t: 'pearlite +\nFe₃C II', w: 1.2, h: 150 },
  { at: [3.18, 600], t: 'pearlite + Fe₃C II\n+ transformed\nledeburite', w: 2.2, h: 200 },
  { at: [5.5, 600], t: 'primary Fe₃C +\ntransformed\nledeburite', w: 2.3, h: 200 },
];

// ---------- alloy families ----------
function alloyClass(c) {
  if (c <= 0.008) return { id: 'iron', name: 'Pure iron', fam: 'Iron' };
  if (c <= 0.02) return { id: 'iron', name: 'Ferritic iron (technical iron)', fam: 'Iron' };
  if (c < 0.78) return { id: 'hypo', name: 'Hypoeutectoid steel', fam: 'Steel' };
  if (c <= 0.82) return { id: 'eut', name: 'Eutectoid steel', fam: 'Steel' };
  if (c <= 2.06) return { id: 'hyper', name: 'Hypereutectoid steel', fam: 'Steel' };
  if (c < 4.25) return { id: 'ci-hypo', name: 'Hypoeutectic cast iron', fam: 'Cast iron' };
  if (c <= 4.35) return { id: 'ci-eut', name: 'Eutectic cast iron', fam: 'Cast iron' };
  if (c < 6.69) return { id: 'ci-hyper', name: 'Hypereutectic cast iron', fam: 'Cast iron' };
  return { id: 'cem', name: 'Cementite', fam: 'Carbide' };
}

// ---------- constituents (microstructures) ----------
// micro = preset for the microstructure renderer
const CONSTITUENTS = [
  { id: 'ferrite', name: 'Ferrite', micro: { grains: [['ferrite', 1]] }, hard: 1,
    facts: ['α iron (BCC) with ≤ 0.02 wt% C', 'Soft, ductile, magnetic below 769 °C', 'Light polygonal grains with thin dark boundaries'],
    t: 'Carbon in body-centred cubic iron. The light grains you see in low-carbon steel under the microscope.' },
  { id: 'austenite', name: 'Austenite', micro: { grains: [['austenite', 1]] }, hard: 1,
    facts: ['γ iron (FCC) with up to 2.06 wt% C', 'Very plastic, non-magnetic', 'Polyhedral grains with straight twin bands'],
    t: 'Carbon in face-centred cubic iron. Stable only above 723 °C in plain carbon steels; nickel and manganese can keep it down to room temperature (austenitic steels).' },
  { id: 'cementite', name: 'Cementite', micro: { grains: [['pearlite', 1]], net: 0.9 }, hard: 5,
    facts: ['Iron carbide Fe₃C, 6.69 wt% C', 'Orthorhombic, very hard, brittle', 'Bright white under the microscope'],
    t: 'An intermetallic compound. It shows up as plates in pearlite, a white network around grains (secondary), long white needles (primary) or small globules after a long anneal.' },
  { id: 'pearlite', name: 'Pearlite', micro: { grains: [['pearlite', 1]] }, hard: 3,
    facts: ['Eutectoid mix: ferrite + cementite plates', 'Forms at 723 °C from 0.8 wt% C austenite', 'Mother-of-pearl sheen, hence the name'],
    t: 'Parallel lamellae of ferrite and cementite, each grain with its own direction. Faster cooling gives thinner plates and higher hardness.' },
  { id: 'ledeburite', name: 'Ledeburite', micro: { eut: 1, cold: true }, hard: 4,
    facts: ['Eutectic mix at 4.3 wt% C, 1147 °C', 'Austenite (2.06 wt%) + cementite', 'Below 723 °C: "transformed" ledeburite'],
    t: 'A leopard-spot pattern: small islands (austenite, later pearlite) in a white cementite matrix. It is what makes white cast iron hard and brittle.' },
  { id: 'troostite', name: 'Troostite', micro: { grains: [['troostite', 1]] }, hard: 3.5,
    facts: ['Very fine pearlite', 'Forms near the TTT nose, ~500–550 °C', 'Too fine to resolve in an optical microscope'],
    t: 'Pearlite so fine that the ferrite and cementite plates can no longer be told apart optically: it etches as dark rounded nodules.' },
  { id: 'bainite', name: 'Bainite', micro: { grains: [['bainite', 1]] }, hard: 4,
    facts: ['Forms between ~550 °C and Ms', 'Carbon still diffuses, iron no longer does', 'Feathery (upper) or needle-like (lower)'],
    t: 'Austenite changes lattice by a quick shear, while carbon has just time to come out as very fine carbides. Harder than pearlite, tougher than martensite.' },
  { id: 'martensite', name: 'Martensite', micro: { grains: [['martensite', 1]] }, hard: 5,
    facts: ['Supersaturated C in α iron, body-centred tetragonal', 'Needles crossing at ~60°', 'The hardest and most brittle constituent'],
    t: 'Formed when cooling is faster than the critical rate Vs: neither iron nor carbon can diffuse, so carbon is trapped and distorts the cell into a tetragonal shape. Hardness grows with carbon up to about 0.5 wt%.' },
  { id: 'sorbite', name: 'Sorbite', micro: { grains: [['sorbite', 1]] }, hard: 2.5,
    facts: ['Globular pearlite from tempering martensite', 'Less hard, much tougher than martensite', 'The goal of quench and temper (Q&T)'],
    t: 'When quenched steel is tempered at higher temperatures, the trapped carbon leaves the martensite as small round cementite particles in ferrite.' },
  { id: 'spheroidite', name: 'Globular pearlite', micro: { grains: [['spheroid', 1]] }, hard: 1.5,
    facts: ['From very slow cooling / long anneal', 'Cementite as spheres: the most stable shape', 'Softest state: best for machining'],
    t: 'A sphere has the smallest surface for its volume, so given enough time cementite rounds up into globules. Very slow cooling (annealing) gives this.' },
];

// ---------- steel and cast iron families ----------
const FAMILIES = [
  { id: 'hypo', c: 0.4, range: '0.02 – 0.8 wt% C', name: 'Hypoeutectoid steels',
    room: 'Ferrite + pearlite', micro: { grains: [['ferrite', 0.5], ['pearlite', 0.5]] },
    t: 'The large majority of structural steels. Slowly cooled they are light ferrite grains mixed with dark pearlite. The closer to 0.8 wt% C, the more pearlite, so hardness goes up and plasticity goes down.',
    path: ['Freezes as δ (below 0.51 wt%) or γ crystals', 'Becomes fully austenite', 'Crossing A3 (GS): ferrite forms on γ grain boundaries', 'At A1 = 723 °C the leftover 0.8 wt% C austenite becomes pearlite'],
    ex: [['C15 / S235', '≈0.15 wt%', 'Structural sections, sheets, case-hardening parts (≤0.18 wt% C)'], ['C40', '≈0.4 wt%', 'Shafts, axles, bolts: a quench-and-temper steel'], ['C60', '≈0.6 wt%', 'Springs, wheels, wear parts']] },
  { id: 'eut', c: 0.8, range: '0.8 wt% C', name: 'Eutectoid steel',
    room: 'Pearlite only', micro: { grains: [['pearlite', 1]] },
    t: 'All pearlite. Good tensile strength; harder but more brittle than hypoeutectoid steels, softer and tougher than hypereutectoid ones.',
    path: ['Freezes as austenite', 'Stays austenite down to 723 °C', 'At S all of it turns into pearlite at constant temperature'],
    ex: [['C80', '≈0.8 wt%', 'Rails, high-strength wire, springs']] },
  { id: 'hyper', c: 1.2, range: '0.8 – 2.06 wt% C', name: 'Hypereutectoid steels',
    room: 'Pearlite + secondary cementite', micro: { grains: [['pearlite', 1]], net: 0.55 },
    t: 'Pearlite grains wrapped in a bright white network of secondary cementite. The hardest steels, and the most brittle: the more carbon, the more cementite.',
    path: ['Freezes as austenite', 'Crossing Acm (SE): cementite rejected on grain boundaries', 'Austenite drifts to 0.8 wt% C', 'At 723 °C it becomes pearlite'],
    ex: [['C100 / tool steel', '≈1.0 wt%', 'Files, chisels, cutting and wood-working tools'], ['≈1.3 wt%', '≈1.3 wt%', 'Razors, dies, gauges']] },
  { id: 'ci-hypo', c: 3.2, range: '2.06 – 4.3 wt% C', name: 'Hypoeutectic cast irons',
    room: 'Pearlite + secondary cementite + transformed ledeburite', micro: { prim: 'gamma', g: 0.5, eut: 1, cold: true, net: 0.3 },
    t: 'Austenite dendrites freeze first, then the leftover 4.3 wt% C liquid becomes ledeburite. Cooled further, the dendrites shed cementite and turn into pearlite.',
    path: ['Austenite dendrites grow (BC → IE)', 'At 1147 °C the remaining liquid becomes ledeburite', 'Dendrites reject secondary cementite along ES', 'At 723 °C austenite → pearlite everywhere'],
    ex: [['White cast iron', '≈3 wt%', 'Grinding balls, mill liners: very hard, unmachinable'], ['Grey cast iron', '≈3.2 wt% (+Si)', 'Engine blocks, machine beds: carbon as graphite (stable system, dashed lines)']] },
  { id: 'ci-eut', c: 4.3, range: '4.3 wt% C', name: 'Eutectic cast iron',
    room: 'Transformed ledeburite', micro: { eut: 1, cold: true },
    t: 'The lowest melting point of all (1147 °C) and the best fluidity: perfect for casting thin, complex shapes.',
    path: ['Liquid until 1147 °C', 'Freezes all at once into ledeburite', 'At 723 °C its austenite becomes pearlite'],
    ex: [['Eutectic grey iron', '≈4.3 wt%', 'Thin-walled castings, pots, pipes']] },
  { id: 'ci-hyper', c: 5.3, range: '4.3 – 6.69 wt% C', name: 'Hypereutectic cast irons',
    room: 'Primary cementite + transformed ledeburite', micro: { prim: 'cem', g: 0.4, eut: 1, cold: true },
    t: 'Long white plates of primary cementite cut through a ledeburite matrix. Extremely hard and brittle, little practical use.',
    path: ['Primary cementite plates crystallise (CD)', 'At 1147 °C the rest becomes ledeburite', 'At 723 °C ledeburite transforms'],
    ex: [['High-carbon white iron', '> 4.3 wt%', 'Rare; wear-resistant inserts']] },
];

// Indicative properties of slowly cooled plain carbon steel (typical handbook trends, not from the chapter)
const PROPS = [
  // c, tensile MPa, elongation %, hardness HB
  [0.0, 280, 48, 80], [0.1, 330, 38, 100], [0.2, 400, 32, 115], [0.4, 540, 24, 155], [0.6, 680, 17, 195],
  [0.8, 790, 11, 225], [1.0, 770, 8, 250], [1.2, 740, 5, 265], [1.4, 720, 3, 280],
];

// ---------- iron allotropes ----------
const ALLOTROPES = [
  { sym: 'α', lat: 'BCC', range: 'below 769 °C', a: '2.86 Å', mag: 'magnetic', t: 'Room-temperature iron. Two atoms per cell; little room for carbon (0.02 wt% max).' },
  { sym: 'β', lat: 'BCC', range: '769 – 911 °C', a: '≈2.90 Å', mag: 'non-magnetic', t: 'Same lattice as α; it just lost its magnetism above the Curie point.' },
  { sym: 'γ', lat: 'FCC', range: '911 – 1392 °C', a: '3.64 Å', mag: 'non-magnetic', t: 'Four atoms per cell, more densely packed, yet its free space sits in one big hole at the cell centre, which fits a carbon atom (up to 2.06 wt%).' },
  { sym: 'δ', lat: 'BCC', range: '1392 – 1536 °C', a: '≈2.93 Å', mag: 'non-magnetic', t: 'BCC again, just before melting.' },
];
const CRIT = [
  ['A4', '1392 °C', 'δ ⇄ γ (BCC → FCC)'], ['A3', '911 °C', 'γ ⇄ β (FCC → BCC)'], ['A2', '769 °C', 'β ⇄ α, Curie point (magnetic)'], ['A1', '723 °C', 'eutectoid: γ ⇄ pearlite'],
];

// ---------- alloying elements ----------
const ELEMENTS = {
  gamma: ['C', 'Ni', 'Mn', 'Co', 'Zn', 'N', 'Cu'],
  alpha: ['Cr', 'Si', 'P', 'W', 'Mo', 'V', 'Al'],
};

// ---------- TTT data, eutectoid steel (Tab. 1.II) ----------
const TTT = {
  start: [[722, 2e6], [715, 3600], [690, 200], [660, 10], [620, 2.2], [580, 1], [550, 0.7], [520, 1.1], [490, 2], [450, 3.6], [400, 7], [350, 30], [290, 190], [230, 300], [200, 400]],
  finish: [[722, 5e7], [715, 604800], [690, 3000], [660, 60], [620, 12], [580, 5], [550, 4], [520, 6], [490, 11], [450, 30], [400, 120], [350, 600], [290, 1980], [230, 10800], [200, 15000]],
  table: [[715, '3600 s', '1 week', 170, 'coarse pearlite'], [660, '10 s', '1 min', 293, 'fine pearlite'], [580, '1 s', '5 s', 388, 'very fine pearlite'], [490, '2 s', '11 s', 401, 'troostite'], [400, '7 s', '2 min', 415, 'bainite'], [290, '190 s', '33 min', 555, 'bainite'], [230, '300 s', '3 h', 578, 'bainite']],
  hard: [[715, 170], [660, 293], [580, 388], [490, 401], [400, 415], [290, 555], [230, 578], [200, 590]],
  Ms: 200, Mf: 60, A1: 723,
  martHard: 800,  // approx. HV of 0.8 wt% C martensite (typical value, not from the chapter)
};
// Cooling presets: T(t) = 20 + 730·e^(−t/τ) from 750 °C, fitted to curves I–IV of fig. 1.22
const COOLS = [
  { id: 'I', name: 'I · Annealing', tau: 143800, t: 'Furnace switched off: 2 h 50 min just to drop 50 °C. Austenite turns slowly into coarse, globular pearlite.' },
  { id: 'II', name: 'II · Slow', tau: 312, t: '750 → 550 °C in 100 s. Transformation from t₂ to t₂′ gives lamellar pearlite.' },
  { id: 'III', name: 'III · Normalising', tau: 4.5, t: '750 → 100 °C in 10 s (still air). Transformation starts but cannot finish: part becomes fine pearlite/bainite, the rest martensite below Ms.' },
  { id: 'IV', name: 'IV · Quench', tau: 0.9, t: '750 → 100 °C in 2 s (water). Austenite survives down to Ms = 200 °C, then becomes martensite, complete below Mf ≈ 60 °C.' },
];

// ---------- heat treatments ----------
const TREATMENTS = [
  { id: 'anneal', name: 'Annealing', col: '#ffb547',
    goal: 'Make steel as soft and uniform as possible for machining and cold forming.',
    steps: ['Heat slowly (no thermal stresses) until fully austenitic', 'Hold: hours at 800 °C, minutes at 1000 °C', 'Cool very slowly in the switched-off furnace'],
    result: 'Ferrite + coarse/globular pearlite. Minimum hardness.', micro: { grains: [['ferrite', 0.45], ['spheroid', 0.55]] },
    warn: 'Too hot → coarse grains, "overheated" steel (recoverable by normalising). Even hotter → air seeps between grains and oxidises them: "burnt" steel, scrap. Mn makes overheating easier, P makes burning easier, V refines grain.',
    curve: [[0, 20], [3, 850], [6, 850], [16, 60]], cool: 'furnace', band: 'anneal' },
  { id: 'normal', name: 'Normalising', col: '#7ec8ff',
    goal: 'Even out a coarse or uneven structure left by hot working, with fine uniform grains.',
    steps: ['Heat to full austenite (800–1000 °C)', 'Hold until transformation is complete', 'Cool in still air'],
    result: 'Fine ferrite + pearlite (hypo) or pearlite + cementite (hyper).', micro: { grains: [['ferrite', 0.4], ['pearlite-fine', 0.6]] },
    warn: 'The fairly quick cooling leaves a slight tendency to instability.',
    curve: [[0, 20], [3, 880], [5, 880], [9, 60]], cool: 'air', band: 'normal' },
  { id: 'quench', name: 'Quenching (hardening)', col: '#5ef0ff',
    goal: 'Maximum hardness and strength: martensite.',
    steps: ['Heat just above A3 (hypoeutectoid) or A1 (hypereutectoid), no coarse grains', 'Cool faster than the critical rate Vs, in water or oil', 'Go below Mf so no austenite is left'],
    result: 'Martensite: very hard, strong, brittle.', micro: { grains: [['martensite', 1]] },
    warn: 'Avoid big section changes (uneven cooling), sharp corners and surface defects: the sudden cooling causes big internal stresses. Ms is above 200 °C below 0.8 wt% C, below 200 °C above it. Mo, Ni, V and more carbon raise hardenability; Co lowers it.',
    curve: [[0, 20], [3, 840], [5, 840], [5.5, 30]], cool: 'water', band: 'quench' },
  { id: 'temper', name: 'Tempering', col: '#c39bff',
    goal: 'Trade some of the hardness of quenched steel for toughness. Quench + temper = Q&T.',
    steps: ['Always after quenching', 'Reheat below A1 (from ~125–160 °C up to ~650 °C)', 'Hold, then cool'],
    result: 'Tempered martensite → sorbite (globular cementite in ferrite) at higher temperatures.', micro: { grains: [['sorbite', 1]] },
    warn: 'Temper brittleness: holding long at 450–600 °C embrittles steels rich in Mn, P, Cr (carbides precipitate on grain boundaries). Mo helps; cool fast (water) through that range.',
    curve: [[0, 20], [2, 840], [3, 840], [3.4, 30], [5, 550], [8, 550], [10, 30]], cool: 'Q+T', band: 'temper' },
  { id: 'induction', name: 'Induction hardening', col: '#ff6ad5',
    goal: 'Hard surface, tough core, without heating the whole part.',
    steps: ['A coil with high-frequency current heats the surface by induced currents (Joule effect)', '100–600 kHz: very thin layer; lower frequency, deeper layer', 'Spray-quench immediately'],
    result: 'Martensitic skin over an unchanged core.', micro: { grains: [['martensite', 0.6], ['ferrite', 0.2], ['pearlite', 0.2]] },
    warn: 'Only the surface reaches austenite, so section shape matters less than in a bulk quench.',
    curve: [[0, 20], [0.6, 880], [0.8, 880], [1.1, 30]], cool: 'spray', band: 'quench' },
  { id: 'carburize', name: 'Carburising', col: '#ffd84d',
    goal: 'Hard, wear-resistant skin on a tough low-carbon core.',
    steps: ['Steel with ≤ 0.18 wt% C, heated into austenite (carbon dissolves best in γ)', 'Hold in a carbon-giving atmosphere: depth s = s₀·√t', 'Then quench (and temper)'],
    result: 'Surface ≈0.8–0.9 wt% C (martensite after quench), core stays soft. Hardness HRC ≥ 58.', micro: { grains: [['martensite', 1]] },
    warn: 'Keep the case below ~2 mm (cracking risk) and the surface below ~0.9 wt% C (cementite at grain boundaries = brittle). Mask areas with copper plating, paste or extra stock.',
    curve: [[0, 20], [2, 920], [9, 920], [10, 820], [10.4, 30]], cool: 'gas + quench', band: 'carb' },
  { id: 'nitride', name: 'Nitriding', col: '#8bffb0',
    goal: 'The hardest, most fatigue- and corrosion-resistant surface, with no quench and no distortion.',
    steps: ['Already Q&T steel with Al, Cr, Mo, V', 'Ammonia (NH₃) at ≈500 °C', '50–60 h for ≈0.4 mm; no treatment afterwards'],
    result: 'Nitrides of Al, Cr, V and Fe₂N/Fe₄N: HRC ≥ 70, stays hard above 500 °C.', micro: { grains: [['sorbite', 1]] },
    warn: 'Mo is needed to avoid temper brittleness during the long hold. Layer usually ≤ 0.55 mm.',
    curve: [[0, 20], [2, 500], [14, 500], [16, 40]], cool: 'slow', band: 'nitr' },
];

// ---------- quiz ----------
// mc: question, options (first is correct), why.  tap: question, target {k:'region'|'point'|'line', id}
const QUIZ = {
  1: [
    { q: 'Up to what carbon content is an iron–carbon alloy called steel?', o: ['2.06 wt% C', '0.8 wt% C', '4.3 wt% C', '6.69 wt% C'], why: 'Point E: 2.06 wt% C is the most carbon austenite can hold. Beyond it are the cast irons.' },
    { q: 'Where is the eutectoid point S?', o: ['0.8 wt% C, 723 °C', '4.3 wt% C, 1147 °C', '0.16 wt% C, 1493 °C', '2.06 wt% C, 1147 °C'], why: 'Austenite of 0.8 wt% C turns into pearlite at 723 °C (A1).' },
    { q: 'What is the solid solution of carbon in γ iron called?', o: ['Austenite', 'Ferrite', 'Cementite', 'Pearlite'], why: 'Austenite = carbon in FCC iron; ferrite = carbon in BCC iron.' },
    { q: 'Pearlite is made of…', o: ['Alternating plates of ferrite and cementite', 'Austenite and cementite', 'Ferrite and graphite', 'Martensite needles'], why: 'Pearlite is the eutectoid: lamellae of α and Fe₃C, with a pearly sheen.' },
    { q: 'At what temperature does pure iron melt?', o: ['1536 °C', '1147 °C', '1392 °C', '911 °C'], why: 'Point A of the diagram.' },
    { q: 'Fe₃C is known as…', o: ['Cementite', 'Ledeburite', 'Troostite', 'Sorbite'], why: 'Iron carbide, 6.69 wt% C, the right edge of the diagram.' },
    { q: 'A 0.4 wt% C steel cooled slowly looks like…', o: ['Ferrite + pearlite', 'Pearlite only', 'Pearlite + cementite network', 'Ledeburite'], why: 'It is hypoeutectoid: light ferrite grains plus dark pearlite.' },
    { q: 'Tap the field where only austenite is stable.', tap: { k: 'region', id: 'g' }, why: 'The γ field NIESG.' },
    { q: 'Tap the eutectic point.', tap: { k: 'point', id: 'C' }, why: 'C: 4.3 wt% C, 1147 °C.' },
    { q: 'Tap the field where everything is still liquid.', tap: { k: 'region', id: 'L' }, why: 'Above the liquidus ABCD.' },
    { q: 'Which is the eutectic of the iron–carbon system?', o: ['Ledeburite', 'Pearlite', 'Bainite', 'Ferrite'], why: 'Liquid at 4.3 wt% C freezes into ledeburite at 1147 °C. Pearlite is the eutectoid.' },
    { q: 'A steel with exactly 0.8 wt% C is…', o: ['Eutectoid', 'Hypoeutectoid', 'Hypereutectoid', 'A cast iron'], why: 'Below 0.8 wt% hypo-, above hyper-eutectoid.' },
    { q: 'What does the bottom axis of the diagram measure?', o: ['Carbon content in weight percent (wt%)', 'Carbon content in atomic percent (at%)', 'Time', 'Hardness'], why: 'Weight percent. The thin top scale gives atomic percent: cementite is 6.69 wt% C but 25 at% C, because carbon atoms are much lighter than iron atoms.' },
    { q: 'Which phase is magnetic at room temperature?', o: ['Ferrite (α iron)', 'Austenite', 'Cementite above 769 °C', 'δ ferrite'], why: 'α iron is magnetic below the Curie point (769 °C). Austenite is not.' },
    { q: 'At what temperature is the eutectic of iron–carbon?', o: ['1147 °C', '723 °C', '1493 °C', '911 °C'], why: 'Line ECF: the last 4.3 wt% C liquid freezes into ledeburite at 1147 °C.' },
    { q: 'A cast iron with 3 wt% C is…', o: ['Hypoeutectic', 'Hypereutectic', 'Eutectic', 'A steel'], why: 'Between 2.06 and 4.3 wt% C: hypoeutectic. Above 4.3: hypereutectic.' },
    { q: 'How much carbon does cementite (Fe₃C) contain?', o: ['6.69 wt%', '4.3 wt%', '2.06 wt%', '0.8 wt%'], why: 'One carbon atom for three iron atoms: 6.69 wt% (25 at%), the right edge of the diagram.' },
    { q: 'Which is the hardest constituent?', o: ['Martensite', 'Ferrite', 'Austenite', 'Globular pearlite'], why: 'Martensite: carbon trapped in a distorted lattice. Also the most brittle.' },
    { q: 'Ferrite under the microscope looks like…', o: ['Light polygonal grains', 'Dark parallel plates', 'White needles in a dark matrix', 'Leopard spots'], why: 'Light grains with thin dark boundaries. Dark plates are pearlite; leopard spots are ledeburite.' },
    { q: 'Tap the eutectoid line (A1, 723 °C).', tap: { k: 'line', id: 'PSK' }, why: 'P–S–K at 723 °C: austenite turns into pearlite.' },
    { q: 'Tap the field of ferrite + cementite.', tap: { k: 'region', id: 'ac' }, why: 'Everything below 723 °C except near-pure iron.' },
    { q: 'Tap the melting point of pure iron.', tap: { k: 'point', id: 'A' }, why: 'A: 1536 °C at 0 wt% C.' },
    { q: 'Why does pure iron freeze at one fixed temperature?', o: ['One component and two phases leave zero degrees of freedom', 'Because it has no carbon', 'Because it is magnetic', 'It doesn’t: it freezes over a range'], why: 'Gibbs: v = n − f + 1 = 1 − 2 + 1 = 0, so the cooling curve shows a flat step.' },
    { q: 'Which alloy melts at the lowest temperature?', o: ['Eutectic cast iron, 4.3 wt% C', 'Pure iron', 'Eutectoid steel', 'Hypereutectoid steel'], why: 'Point C, 1147 °C: “eutectic” means “easily melted”.' },
    { q: 'Hypereutectoid steels contain…', o: ['0.8 to 2.06 wt% C', 'less than 0.8 wt% C', '2.06 to 4.3 wt% C', 'more than 4.3 wt% C'], why: 'Above the eutectoid (0.8) but still steel (up to 2.06).' },
    { q: 'The striped fields in the diagram contain…', o: ['Two phases at once', 'One phase only', 'Only liquid', 'Nothing: they are forbidden'], why: 'Two-phase fields. Their amounts come from the lever rule along a horizontal tie line.' },
    { q: 'What is carbon dissolved in α iron called?', o: ['Ferrite', 'Austenite', 'Cementite', 'Ledeburite'], why: 'Ferrite = carbon in body-centred cubic iron; austenite = carbon in face-centred cubic iron.' },
    { q: 'Which is the eutectoid of the iron–carbon system?', o: ['Pearlite', 'Ledeburite', 'Martensite', 'Bainite'], why: 'Pearlite forms from solid austenite at 723 °C. Ledeburite is the eutectic, from liquid.' },
    { q: 'Slowly cooled, a 0.8 wt% C steel at room temperature is…', o: ['all pearlite', 'all ferrite', 'half martensite', 'ledeburite'], why: 'Eutectoid steel: every grain becomes pearlite at 723 °C.' },
    { q: 'Above which line is every iron–carbon alloy fully liquid?', o: ['The liquidus ABCD', 'The solidus', 'A1', 'A3'], why: 'Below the liquidus the first crystals appear.' },
    { q: 'Which phase is stable in pure iron at 1450 °C?', o: ['δ iron (BCC)', 'γ iron (FCC)', 'α iron', 'Liquid'], why: 'δ iron exists from 1392 °C up to the melting point, 1536 °C.' },
    { q: 'Which steel has the most pearlite when slowly cooled?', o: ['0.8 wt% C', '0.02 wt% C', '0.4 wt% C', '1.5 wt% C'], why: 'Below 0.8 wt% some ferrite is left, above it some cementite: only the eutectoid is 100 % pearlite.' },
    { q: 'An equilibrium diagram like this one assumes…', o: ['very slow cooling', 'a water quench', 'room temperature only', 'no carbon diffusion'], why: 'Faster cooling gives other structures: that’s what the TTT curves are for.' },
    { q: 'Under the microscope, cementite looks…', o: ['bright white', 'black', 'orange', 'invisible'], why: 'Shiny white: as plates in pearlite, a network round grains, or needles in cast iron.' },
    { q: 'Tap the point where steels end and cast irons begin.', tap: { k: 'point', id: 'E' }, why: 'E: 2.06 wt% C at 1147 °C.' },
    { q: 'Tap the liquidus where austenite crystals start to grow.', tap: { k: 'line', id: 'BC' }, why: 'B–C: from 0.51 to 4.3 wt% C, austenite is the first solid.' },
    { q: 'What does “A” in A1, A3, A4 stand for?', o: ['Anomaly: a kink in the heating or cooling curve', 'Austenite', 'Alloy', 'Annealing'], why: 'Each critical point shows up as an anomaly (arrest or kink) in the thermal curve.' },
  ],
  2: [
    { q: 'The A3 line on the diagram is…', o: ['GS', 'SE', 'PSK', 'ECF'], why: 'GS: start of the austenite → ferrite change, 911 → 723 °C.' },
    { q: 'What happens at the Curie point, 769 °C?', o: ['Iron becomes magnetic, the lattice does not change', 'BCC turns into FCC', 'Pearlite forms', 'Cementite dissolves'], why: 'A2 is a magnetic change, β → α, both BCC.' },
    { q: 'Which lattice does γ iron have?', o: ['Face-centred cubic', 'Body-centred cubic', 'Hexagonal', 'Body-centred tetragonal'], why: 'FCC, 4 atoms per cell, a = 3.64 Å.' },
    { q: 'Highest carbon solubility in ferrite?', o: ['0.02 wt% at 723 °C', '0.8 wt% at 723 °C', '2.06 wt% at 1147 °C', '0.10 wt% at 1493 °C'], why: 'Point P. Only one cell in ~300 hosts a carbon atom.' },
    { q: 'Why does carbon dissolve far better in austenite than in ferrite?', o: ['FCC free space is gathered in one large central hole', 'FCC is less densely packed', 'Carbon is bigger than iron', 'Austenite is magnetic'], why: 'FCC is actually denser, but its empty space is better distributed: the cell centre fits a carbon atom.' },
    { q: 'A 1.2 wt% C steel at room temperature shows…', o: ['Pearlite in a white cementite network', 'Ferrite + pearlite', 'Pure pearlite', 'Austenite'], why: 'Hypereutectoid: secondary cementite precipitates along Acm on the grain boundaries.' },
    { q: 'How many degrees of freedom at the eutectoid (constant pressure)?', o: ['0', '1', '2', '3'], why: 'v = n − f + 1 = 2 − 3 + 1 = 0, so temperature holds still.' },
    { q: 'Tap the Acm line.', tap: { k: 'line', id: 'SE' }, why: 'SE: limit of carbon in austenite; secondary cementite starts here.' },
    { q: 'Tap where ferrite and austenite coexist.', tap: { k: 'region', id: 'ag' }, why: 'Triangle GSP.' },
    { q: 'Tap the peritectic line.', tap: { k: 'line', id: 'HB' }, why: 'H–I–B at 1493 °C: L + δ → γ.' },
    { q: 'Ledeburite is…', o: ['Austenite (2.06 wt% C) + cementite formed at 1147 °C', 'Ferrite + cementite formed at 723 °C', 'Graphite in ferrite', 'Fast-cooled pearlite'], why: 'The eutectic of point C.' },
    { q: 'Increasing pearlite in a hypoeutectoid steel…', o: ['raises hardness, lowers plasticity', 'lowers hardness', 'makes it non-magnetic', 'changes nothing'], why: 'More pearlite = more hard cementite plates.' },
    { q: 'Which elements are austenite formers (gammagenic)?', o: ['Ni, Mn, Co, Cu', 'Cr, Si, Mo, V', 'W, Al, P', 'Only Cr'], why: 'They lower A3 and raise A4, widening the γ field.' },
    { q: 'Lever rule: just below 723 °C, a 0.4 wt% C steel is about how much pearlite?', o: ['≈ 50 %', '≈ 10 %', '≈ 80 %', '100 %'], why: '(0.4 − 0.02) / (0.8 − 0.02) ≈ 49 % pearlite, the rest ferrite.' },
    { q: 'How much secondary cementite in a slowly cooled 1.2 wt% C steel?', o: ['≈ 7 %', '≈ 40 %', '≈ 1 %', '≈ 20 %'], why: '(1.2 − 0.8) / (6.69 − 0.8) ≈ 6.8 %, the rest pearlite.' },
    { q: 'How many atoms belong to one BCC unit cell?', o: ['2', '4', '8', '14'], why: '8 corners × ⅛ + 1 in the centre = 2.' },
    { q: 'How many atoms belong to one FCC unit cell?', o: ['4', '2', '6', '8'], why: '8 corners × ⅛ + 6 faces × ½ = 4.' },
    { q: 'Lattice parameter of α iron at room temperature?', o: ['2.86 Å', '3.64 Å', '1.25 Å', '0.75 Å'], why: 'γ iron is 3.64 Å; 1.25 Å and 0.75 Å are the radii of iron and carbon atoms.' },
    { q: 'What does A4 (1392 °C in pure iron) mark?', o: ['δ (BCC) ⇄ γ (FCC)', 'γ ⇄ α', 'The magnetic change', 'The eutectoid reaction'], why: 'Carbon raises A4 along NH and NI.' },
    { q: 'What does carbon do to A3?', o: ['Lowers it, from 911 °C to 723 °C', 'Raises it', 'Nothing', 'Splits it in two'], why: 'Line GS falls with carbon: carbon stabilises austenite.' },
    { q: 'The peritectic reaction at 1493 °C is…', o: ['L + δ → γ', 'L → γ + Fe₃C', 'γ → α + Fe₃C', 'δ → L'], why: 'Liquid (0.51 wt% C) and δ ferrite (0.10 wt%) give austenite (0.16 wt%).' },
    { q: 'Up to how much carbon does an alloy freeze into δ ferrite only?', o: ['0.10 wt% C', '0.51 wt% C', '0.8 wt% C', '2.06 wt% C'], why: 'Point H: the solidus AH ends there.' },
    { q: 'Tap the A3 line.', tap: { k: 'line', id: 'GS' }, why: 'G–S: ferrite starts to separate from austenite on cooling.' },
    { q: 'Tap the point of maximum carbon in austenite.', tap: { k: 'point', id: 'E' }, why: 'E: 2.06 wt% C at 1147 °C, the steel / cast iron border.' },
    { q: 'Tap the field where liquid and austenite coexist.', tap: { k: 'region', id: 'Lg' }, why: 'I–B–C–E, between liquidus BC and solidus IE.' },
    { q: 'A 5 wt% C cast iron starts freezing by forming…', o: ['Primary cementite plates', 'Austenite dendrites', 'δ ferrite', 'Martensite'], why: 'Right of the eutectic the liquidus is CD: cementite comes first.' },
    { q: 'What do the dashed graphite lines describe?', o: ['The stable iron–graphite system: grey cast irons', 'Martensite formation', 'Alloy steels', 'The magnetic transition'], why: 'Cementite is metastable: slow cooling and silicon give graphite instead (eutectic 1153 °C, eutectoid 738 °C).' },
    { q: 'In a hypoeutectoid steel at 723 °C, the austenite left over contains…', o: ['0.8 wt% C', '0.02 wt% C', 'the same carbon as the steel', '2.06 wt% C'], why: 'As ferrite forms it rejects carbon, so the austenite slides down GS to S.' },
    { q: 'Just after freezing, how much of ledeburite is cementite?', o: ['≈ 48 %', '≈ 10 %', '≈ 90 %', '100 %'], why: 'Lever rule at 1147 °C: (4.3 − 2.06) / (6.69 − 2.06) ≈ 48 %.' },
    { q: 'Carbon in iron forms…', o: ['an interstitial solid solution', 'a substitutional solid solution', 'a compound only', 'no solution at all'], why: 'Carbon (r ≈ 0.75 Å) is far smaller than iron (r ≈ 1.25 Å): it sits in the gaps between iron atoms.' },
    { q: 'Why is cementite called metastable?', o: ['Given time (and silicon) it breaks down into iron + graphite', 'It melts at room temperature', 'It is magnetic', 'It only exists in steels'], why: 'Hence the dashed stable Fe–graphite lines and grey cast irons.' },
    { q: 'Which line marks the end of freezing for steels from 0.16 to 2.06 wt% C?', o: ['The solidus IE', 'The liquidus BC', 'A3', 'Acm'], why: 'Below IE they are fully solid austenite.' },
    { q: 'Degrees of freedom inside a two-phase field (binary alloy, constant pressure)?', o: ['1', '0', '2', '3'], why: 'v = n − f + 1 = 2 − 2 + 1 = 1: temperature can change, compositions follow the boundaries.' },
    { q: 'Tap the eutectic line.', tap: { k: 'line', id: 'ECF' }, why: 'E–C–F at 1147 °C.' },
    { q: 'Tap the field of austenite + cementite.', tap: { k: 'region', id: 'gc' }, why: 'E–S–K–F, between 723 and 1147 °C.' },
    { q: 'A hypoeutectic cast iron at room temperature contains…', o: ['pearlite, secondary cementite and transformed ledeburite', 'ferrite and pearlite', 'only ledeburite', 'primary cementite and ledeburite'], why: 'The austenite dendrites become pearlite + secondary cementite; the eutectic becomes transformed ledeburite.' },
    { q: 'At 723 °C, roughly how many ferrite unit cells share one carbon atom?', o: ['~300', '~3', '~30', '~3000'], why: '0.02 wt% C. In austenite at 1147 °C it is one cell in three.' },
    { q: 'Proeutectoid ferrite in a hypoeutectoid steel nucleates…', o: ['on the austenite grain boundaries', 'in the grain centres', 'in the liquid', 'only at room temperature'], why: 'Grain boundaries are the easiest places for a new phase to start.' },
  ],
  3: [
    { q: 'What is the critical cooling rate Vs?', o: ['The slowest cooling that still gives 100 % martensite', 'The fastest cooling that still gives pearlite', 'The rate at which A1 equals A3', 'The rate of annealing'], why: 'Slower than Vs, part of the austenite turns into pearlite or bainite first.' },
    { q: 'Martensite is…', o: ['Carbon trapped in a body-centred tetragonal iron lattice', 'Carbon dissolved in FCC iron', 'A mix of ferrite and cementite plates', 'Iron carbide'], why: 'Neither carbon nor iron could diffuse, so the trapped carbon stretches the cell.' },
    { q: 'For a eutectoid steel, Ms and Mf are about…', o: ['200 °C and 60 °C', '723 °C and 500 °C', '550 °C and 200 °C', '911 °C and 723 °C'], why: 'Martensite starts at 200 °C, completes at ~60 °C; at ~130 °C it is half done.' },
    { q: 'Around 550 °C the TTT curve has its nose. What forms there?', o: ['Troostite, in a fraction of a second', 'Coarse pearlite in a week', 'Martensite', 'Lower bainite in hours'], why: 'There supersaturation and diffusion balance for the fastest transformation.' },
    { q: 'Adding Cr, Mo, Ni moves the TTT curves…', o: ['to the right: easier to quench', 'to the left: harder to quench', 'upwards', 'nowhere'], why: 'Longer incubation → lower critical rate → thick parts harden to the core.' },
    { q: 'Temper brittleness appears when holding at…', o: ['450–600 °C', '125–160 °C', '723–911 °C', 'room temperature'], why: 'Carbides precipitate on grain boundaries; Mo reduces it, fast cooling avoids it.' },
    { q: 'In heat treatment, "Q&T" means…', o: ['Quenching followed by tempering', 'Annealing then normalising', 'Carburising then nitriding', 'Two quenches'], why: 'Hardness of martensite, toughness from tempering.' },
    { q: 'Nitriding happens at about…', o: ['500 °C, with no quench afterwards', '920 °C, then quench', '1147 °C', '200 °C, then water'], why: 'Ammonia at ~500 °C for 50–60 h; parts are already finished and Q&T.' },
    { q: 'Ideal surface carbon after carburising?', o: ['0.8–0.9 wt% C', '0.02 wt% C', '2.06 wt% C', '4.3 wt% C'], why: 'More gives cementite on grain boundaries and a brittle case.' },
    { q: 'Tap the eutectoid point.', tap: { k: 'point', id: 'S' }, why: 'S: 0.8 wt% C, 723 °C.' },
    { q: 'Tap the line of maximum carbon solubility in austenite.', tap: { k: 'line', id: 'SE' }, why: 'SE (Acm), ending at E = 2.06 wt% C.' },
    { q: 'Tap where primary cementite floats in the melt.', tap: { k: 'region', id: 'Lc' }, why: 'Triangle DCF.' },
    { q: 'Normalising cools the steel in…', o: ['still air', 'the switched-off furnace', 'iced water', 'molten salt for hours'], why: 'Quicker than annealing, much slower than a quench.' },
    { q: 'Sorbite is…', o: ['Globular pearlite from tempering martensite', 'Coarse lamellar pearlite', 'Retained austenite', 'Eutectic cast iron'], why: 'Formed by tempering at higher temperatures: less hard, tougher.' },
    { q: 'Self-hardening (air-hardening) alloys quenched in water stay soft because…', o: ['Ms is below room temperature, so austenite is retained', 'they are too low in carbon', 'water is too slow', 'they turn into pearlite'], why: 'Their critical rate is so low that air already hardens them, and Ms sits below room temperature.' },
    { q: 'Why can’t austenitic nickel steels be hardened by quenching?', o: ['They stay austenite, so no martensite forms', 'They have too much carbon', 'Nickel makes them melt', 'They form ledeburite'], why: 'Enough Ni or Mn keeps γ stable down to room temperature.' },
    { q: 'Which element lowers hardenability?', o: ['Cobalt', 'Molybdenum', 'Nickel', 'Chromium'], why: 'Mo, Ni, V and carbon raise it; Co lowers it.' },
    { q: 'Ms is above 200 °C for steels with…', o: ['less than 0.8 wt% C', 'more than 0.8 wt% C', 'exactly 4.3 wt% C', 'no ferrite'], why: 'More carbon pushes Ms down: below 200 °C above the eutectoid.' },
    { q: 'Why does the core of a thick plain-carbon bar stay soft after quenching?', o: ['The core cools slower than the critical rate', 'The core has more carbon', 'Water can’t reach the core', 'Martensite can’t grow inward'], why: 'Below Vs austenite transforms into pearlite or bainite first. Cr, Mo, Ni help.' },
    { q: 'Held at 290 °C, eutectoid austenite becomes…', o: ['Bainite, complete after about 33 min', 'Coarse pearlite', 'Martensite at once', 'Troostite within 1 s'], why: 'Starts after 190 s, ends after ~33 min, ~555 HB.' },
    { q: 'Held at 715 °C, when is the transformation complete?', o: ['After about a week', 'After 5 s', 'After 1 min', 'Never'], why: 'Just under A1 the driving force is tiny: it starts after 1 h and takes a week. Coarse pearlite, 170 HB.' },
    { q: 'Induction hardening heats the surface by…', o: ['Currents induced by a coil (Joule effect)', 'A gas flame only', 'Ammonia', 'A salt bath'], why: 'Then the hot skin is spray-quenched.' },
    { q: 'Raising the induction frequency gives…', o: ['A thinner hardened layer', 'A deeper layer', 'No change', 'A softer surface'], why: '100–600 kHz for very thin layers; lower frequencies go deeper.' },
    { q: 'Carburised case depth grows with time as…', o: ['√t', 't', 't²', 'log t'], why: 's = s₀·√t: diffusion. Doubling the depth takes four times as long.' },
    { q: 'Why is carburising done in the austenite field?', o: ['Carbon dissolves far better in γ iron', 'Ferrite is too hard', 'To melt the surface', 'To avoid oxidation'], why: 'Up to 2.06 wt% C in austenite against 0.02 wt% in ferrite.' },
    { q: 'Nitriding steels need which elements for hard nitrides?', o: ['Al, Cr, Mo, V', 'Ni, Cu, Co', 'Carbon only', 'Lead and sulphur'], why: 'Mo also prevents temper brittleness during the long hold.' },
    { q: 'Overheated (coarse-grained) steel can be recovered by…', o: ['Normalising', 'Nothing, it is scrap', 'Tempering at 150 °C', 'Nitriding'], why: 'Burnt steel is scrap; overheated steel is not.' },
    { q: 'What turns “burnt” steel into scrap?', o: ['Air seeps between the grains and oxidises them', 'Too much carbon', 'Retained austenite', 'Very fine grains'], why: 'It happens well above the heat-treatment range. Phosphorus makes it easier.' },
    { q: 'To quench a hypereutectoid steel you heat it just above…', o: ['A1', 'A3', 'Acm + 200 °C', 'the eutectic'], why: 'Hypoeutectoid: just above A3. Hypereutectoid: just above A1, avoiding coarse grains.' },
    { q: 'Tap the Curie line (769 °C).', tap: { k: 'line', id: 'MO' }, why: 'The dotted line M–O: below it ferrite is magnetic.' },
    { q: 'Order by formation temperature, high → low:', o: ['troostite, bainite, martensite', 'martensite, bainite, troostite', 'bainite, troostite, martensite', 'all at 723 °C'], why: 'Troostite near the nose (~500–550 °C), bainite down to Ms, martensite below Ms.' },
    { q: 'Why is the TTT curve C-shaped?', o: ['The driving force grows as T falls while diffusion slows', 'Carbon evaporates', 'Martensite blocks it', 'The lattice changes at 911 °C'], why: 'Fastest where the two balance: the nose, near 550 °C.' },
    { q: 'Compared with air furnaces, salt baths…', o: ['heat about twice as fast and don’t oxidise', 'are cheaper and simpler', 'can’t reach 800 °C', 'add carbon to every part'], why: 'But the salt must be rinsed off completely afterwards.' },
    { q: 'A salt-bath fire is put out with…', o: ['dry sand', 'water', 'oil', 'compressed air'], why: 'Never water on molten salt.' },
    { q: 'Why are sharp corners dangerous when quenching?', o: ['Uneven cooling concentrates stresses and cracks', 'They oxidise', 'They turn into ledeburite', 'They gain carbon'], why: 'Also avoid big section changes and surface defects.' },
    { q: 'Tempering is always done…', o: ['after quenching, below A1', 'before quenching', 'above A3', 'in the liquid state'], why: 'From ~125–160 °C up to ~650 °C, trading hardness for toughness.' },
    { q: 'Quenching eutectoid steel, how much martensite is there at about 130 °C?', o: ['about 50 %', '0 %', '100 %', 'about 10 %'], why: 'Ms = 200 °C, Mf ≈ 60 °C: halfway at ~130 °C.' },
    { q: 'What does vanadium do during heat treatment?', o: ['Refines the grain, so overheating is less likely', 'Makes burning easier', 'Lowers Ms below room temperature', 'Removes carbon'], why: 'Mn favours overheating, P favours burning, V keeps grains fine.' },
    { q: 'Which element makes steel easier to overheat?', o: ['Manganese', 'Vanadium', 'Molybdenum', 'Aluminium'], why: 'Manganese promotes grain growth at high temperature.' },
    { q: 'Tap the point of maximum carbon solubility in ferrite.', tap: { k: 'point', id: 'P' }, why: 'P: 0.02 wt% C at 723 °C. Zoomed out it sits right next to the axis.' },
    { q: 'A carburised case should stay thinner than about…', o: ['2 mm', '0.02 mm', '20 mm', '10 cm'], why: 'Thicker cases risk cracking.' },
    { q: 'How hard is a nitrided surface?', o: ['HRC 70 or more', 'About HRC 20', 'About 100 HB', 'As soft as the core'], why: 'Nitrides of Al, Cr, V and iron, and it stays hard above 500 °C.' },
  ],
};
const LEVELS = { 1: 'Apprentice', 2: 'Smith', 3: 'Metallurgist' };
