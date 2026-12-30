// Meanings of the codes in ADR Table A, in plain words.
const HIN = {
'20':'Asphyxiating gas, or gas with no other danger','22':'Deep-cooled liquid gas, asphyxiating','223':'Deep-cooled liquid gas, flammable','225':'Deep-cooled liquid gas, oxidizing (feeds fire)',
'23':'Flammable gas','238':'Flammable gas, corrosive','239':'Flammable gas that can suddenly react violently','25':'Oxidizing gas (feeds fire)','26':'Toxic gas','263':'Toxic gas, flammable','265':'Toxic gas, oxidizing (feeds fire)','268':'Toxic gas, corrosive','28':'Corrosive gas',
'30':'Flammable liquid, or a hot or self-heating one','323':'Flammable liquid that makes flammable gas with water','X323':'Flammable liquid that reacts dangerously with water, making flammable gas','33':'Highly flammable liquid','333':'Liquid that ignites by itself in air','X333':'Liquid that ignites by itself in air and reacts dangerously with water',
'336':'Highly flammable liquid, toxic','338':'Highly flammable liquid, corrosive','X338':'Highly flammable liquid, corrosive, reacts dangerously with water','339':'Highly flammable liquid that can suddenly react violently','36':'Flammable or self-heating liquid, toxic','362':'Flammable toxic liquid that makes flammable gas with water','X362':'Flammable toxic liquid that reacts dangerously with water, making flammable gas','368':'Flammable liquid, toxic and corrosive',
'38':'Flammable or self-heating liquid, corrosive','382':'Flammable corrosive liquid that makes flammable gas with water','X382':'Flammable corrosive liquid that reacts dangerously with water, making flammable gas','39':'Flammable liquid that can suddenly react violently',
'40':'Flammable, self-reactive, self-heating or polymerizing substance','423':'Solid that makes flammable gas with water','X423':'Solid that reacts dangerously with water, making flammable gas','43':'Solid that ignites by itself in air','X432':'Solid that ignites by itself in air and reacts dangerously with water, making flammable gas','44':'Flammable solid, molten and hot','446':'Flammable solid, toxic, molten and hot','46':'Flammable or self-heating solid, toxic','462':'Toxic solid that makes flammable gas with water','48':'Flammable or self-heating solid, corrosive','482':'Corrosive solid that makes flammable gas with water','X482':'Corrosive solid that reacts dangerously with water, making flammable gas',
'50':'Oxidizing substance (feeds fire)','539':'Flammable organic peroxide','558':'Strongly oxidizing substance, corrosive','559':'Strongly oxidizing substance that can suddenly react violently','56':'Oxidizing substance, toxic','568':'Oxidizing substance, toxic and corrosive','58':'Oxidizing substance, corrosive','59':'Oxidizing substance that can suddenly react violently',
'60':'Toxic substance','606':'Infectious substance','623':'Toxic liquid that makes flammable gas with water','63':'Toxic substance, flammable','638':'Toxic substance, flammable and corrosive','639':'Toxic flammable substance that can suddenly react violently','64':'Toxic solid, flammable or self-heating','642':'Toxic solid that makes flammable gas with water','65':'Toxic substance, oxidizing (feeds fire)','66':'Highly toxic substance','663':'Highly toxic substance, flammable','664':'Highly toxic solid, flammable or self-heating','665':'Highly toxic substance, oxidizing (feeds fire)','668':'Highly toxic substance, corrosive','X668':'Highly toxic substance, corrosive, reacts dangerously with water','669':'Highly toxic substance that can suddenly react violently','68':'Toxic substance, corrosive','69':'Toxic substance that can suddenly react violently',
'70':'Radioactive material','768':'Radioactive material, toxic and corrosive',
'80':'Corrosive substance','X80':'Corrosive substance that reacts dangerously with water','823':'Corrosive liquid that makes flammable gas with water','83':'Corrosive substance, flammable','X83':'Corrosive substance, flammable, reacts dangerously with water','836':'Corrosive substance, flammable and toxic','839':'Corrosive flammable substance that can suddenly react violently','X839':'Corrosive flammable substance that can suddenly react violently, also dangerous with water','84':'Corrosive solid, flammable or self-heating','842':'Corrosive solid that makes flammable gas with water','85':'Corrosive substance, oxidizing (feeds fire)','856':'Corrosive substance, oxidizing and toxic','86':'Corrosive substance, toxic','88':'Highly corrosive substance','X88':'Highly corrosive substance that reacts dangerously with water','883':'Highly corrosive substance, flammable','884':'Highly corrosive solid, flammable or self-heating','885':'Highly corrosive substance, oxidizing (feeds fire)','886':'Highly corrosive substance, toxic','X886':'Highly corrosive substance, toxic, reacts dangerously with water','89':'Corrosive substance that can suddenly react violently',
'90':'Environmentally hazardous or other dangerous substance','99':'Other dangerous substance, carried hot','1.5D':'Blasting agent, very hard to set off by accident',
};
const LEAD = {2:'gas',9:'other danger'};
const DIGIT = {X:'never use water',2:'gives off gas',3:'flammable liquid or gas',4:'flammable solid',5:'feeds fire',6:'toxic or infectious',7:'radioactive',8:'corrosive',9:'can react violently',0:'nothing else to add'};
// label -> [class name, danger, what to do]; follows the "instructions in writing" every ADR driver carries (5.4.3)
const LABEL = {
'1':['Explosive','Can explode, throw fragments and start fires.','Take cover and stay away from windows.'],
'1.4':['Explosive, minor','Small risk of explosion and fire.','Take cover.'],
'1.5':['Explosive, very insensitive','Hardly ever goes off by accident, but if it does, all at once.','Take cover and stay away from windows.'],
'1.6':['Explosive, extremely insensitive','Very low risk of an accidental explosion.','Take cover and stay away from windows.'],
'2.1':['Flammable gas','Fire, explosion and suffocation. Containers can burst when heated.','Keep out of low areas.'],
'2.2':['Non-flammable, non-toxic gas','Suffocation. Containers can burst when heated.','Keep out of low areas.'],
'2.3':['Toxic gas','Poisoning by breathing it in.','Get away, upwind. Keep out of low areas.'],
'3':['Flammable liquid','Fire and explosive vapour. Containers can burst when heated.','Keep out of low areas.'],
'4.1':['Flammable solid','Heat, sparks or flames can set it on fire.','Keep it out of drains and water.'],
'4.2':['Ignites by itself','Can catch fire without a flame, on contact with air.','Stay clear of damaged packages.'],
'4.3':['Dangerous when wet','Fire and explosion on contact with water.','Keep it dry. No water.'],
'5.1':['Oxidizing','Makes other things burn fiercely, even without air.','Keep it away from anything that burns, sawdust included.'],
'5.2':['Organic peroxide','Can break down violently when warm or dirty.','Keep it away from heat and anything that burns.'],
'6.1':['Toxic','Poisoning by breathing, skin contact or swallowing.','Do not touch or breathe it. Get away, upwind.'],
'6.2':['Infectious','Can cause serious disease.','Do not touch it.'],
'7X':['Radioactive','Radiation, and contamination if it leaks.','Keep your distance and keep it short.'],
'7E':['Fissile','Can support a nuclear chain reaction.','Keep your distance.'],
'8':['Corrosive','Burns skin and eyes, eats metal. The fumes harm too.','Do not touch or breathe it. Rinse with plenty of water after contact.'],
'9':['Other dangers','A danger the other classes do not cover, such as heat or harm to water life.','Keep it out of drains and water.'],
'9A':['Lithium or sodium batteries','Can overheat, burn, give off toxic gas and reignite later.','Keep away from the smoke.'],
};
const CLASS = {'1':'Explosives','2':'Gases','3':'Flammable liquids','4.1':'Flammable solids','4.2':'Substances that ignite by themselves','4.3':'Substances dangerous when wet','5.1':'Oxidizing substances','5.2':'Organic peroxides','6.1':'Toxic substances','6.2':'Infectious substances','7':'Radioactive material','8':'Corrosive substances','9':'Other dangerous substances'};
const PG = {I:'high danger',II:'medium danger',III:'low danger'};
// tunnel code -> [[how it travels, first tunnel category that is closed], ...]
const TUNNEL = {'B':[['',1]],'C':[['',2]],'D':[['',3]],'E':[['',4]],'B/D':[['In tanks',1],['In packages',3]],'B/E':[['In tanks',1],['In packages',4]],'C/D':[['In tanks',2],['In packages',3]],'C/E':[['In tanks',2],['In packages',4]],'D/E':[['In tanks or bulk',3],['In packages',4]],
'B1000C':[['Over 1000 kg explosive',1],['Up to 1000 kg',2]],'C5000D':[['Over 5000 kg explosive',2],['Up to 5000 kg',3]]};
const PLATE_FROM = {0:'any amount',1:'more than 20 kg or L',2:'more than 333 kg or L',3:'more than 1000 kg or L'};
const NOTE_A = ['0081','0082','0084','0241','0331','0332','0482','1005','1017'];
const VEH = {FL:'tank vehicle for flammable loads',AT:'tank vehicle for other loads','EX/III':'explosives vehicle'};
const RULE = {
V1:'Closed or sheeted vehicle only.',V2:'Special explosives vehicle (EX/II or EX/III) only.',V5:'Not in small containers.',V8:'Temperature must be controlled.',V10:'IBCs in a closed or sheeted vehicle.',V11:'Non-metal, non-rigid IBCs in a closed or sheeted vehicle.',V12:'Composite IBCs in a closed vehicle.',V13:'Bags in a closed vehicle.',V14:'Waste aerosols in a ventilated or open vehicle.',V15:'IBCs in a closed vehicle.',
CV1:'No loading or unloading in public places without permission.',CV2:'Clean load area. No fire or naked light.',CV9:'Do not throw or knock the packages.',CV10:'Cylinders lie flat or are secured upright.',CV13:'Clean the vehicle after a leak before using it again.',CV14:'Keep out of the sun and away from heat.',CV21:'Cool down the goods before loading.',CV22:'Leave room for air around the packages.',CV23:'Keep the packages dry.',CV24:'Remove all straw, rags and paper before loading.',CV28:'Keep apart from food and animal feed.',CV29:'Keep the packages upright.',CV33:'Radiation limits and distances apply.',CV36:'Ventilated vehicle, or a "no ventilation, open with care" sign.',
S1:'Specially trained driver, no smoking, no fire near the load.',S2:'No naked flames or ordinary torches in the load area.',S4:'Temperature must be controlled.',S8:'With more than 2000 kg, no stops near homes without permission.',S9:'Avoid stops near homes and busy places.',S10:'In warm months, park packages out of the sun.',
};
['S14','S15','S16','S17','S18','S19','S20','S21','S22','S23','S24'].forEach(k => RULE[k] = 'Must be watched when parked' + ({S14:', whatever the amount',S15:', unless the load area is locked',S16:' above 500 kg',S17:' above 1000 kg',S18:' above 2000 kg',S19:' above 5000 kg',S20:' above 10,000 kg in packages or 3000 L in tanks',S21:'',S22:' above 5000 kg in packages or 3000 L in tanks',S23:' above 3000 kg or L in bulk or tanks',S24:' above 100 kg'}[k]) + '.');
const EQ = {E0:'not allowed',E1:'30 g or ml inside, 1000 per pack',E2:'30 g or ml inside, 500 per pack',E3:'30 g or ml inside, 300 per pack',E4:'1 g or ml inside, 500 per pack',E5:'1 g or ml inside, 300 per pack'};

const M = {M1:'fine dust that harms the lungs',M2:'can form dioxins in a fire',M3:'gives off flammable vapour',M4:'batteries',M5:'life-saving devices',M6:'harms water life, liquid',M7:'harms water life, solid',M8:'genetically modified organisms',M9:'hot liquid',M10:'hot solid',M11:'other'};
const I = {I1:'affects humans',I2:'affects animals only',I3:'clinical waste',I4:'biological substance'};
function codeText(cl, code) {
  if (!code || cl === '7') return '';
  if (M[code]) return M[code]; if (I[code]) return I[code];
  if (cl === '1') return `division ${code.slice(0, 3)}, compatibility group ${code.slice(3)}`;
  const w = {F:'flammable',S:'self-heating',W:'reacts with water',O:'oxidizing',T:'toxic',C:'corrosive',D:'desensitized explosive',A:'asphyxiant',P:'organic peroxide'};
  const st = cl === '2' && {1:'compressed',2:'liquefied',3:'refrigerated liquid',4:'dissolved',5:'aerosol or gas cartridge',6:'article with gas',7:'gas sample',8:'chemical under pressure',9:'adsorbed'}[code[0]];
  if (/^SR/.test(code)) return 'self-reactive'; if (/^PM/.test(code)) return 'polymerizing';
  return [st, ...new Set(code.split(' ')[0].replace(/\d/g, '').split('').map(c => w[c]))].filter(Boolean).join(', ');
}
function tankText(t) {
  const m = /^([LS])(G|[\d.]+)([ABCD])([VFNH])/.exec(t), g = /^([CPR])(x|\d+)([BCD])([NH])/.exec(t);
  const open = {A:'bottom outlet, 2 closures',B:'bottom outlet, 3 closures',C:'emptied from the top',D:'emptied from the top, no openings below the liquid'};
  if (m) return [m[1] === 'L' ? 'for liquids' : 'for solids', m[2] === 'G' ? 'basic pressure' : m[2] + ' bar', open[m[3]], {V:'vented',F:'vented with flame trap',N:'safety valve',H:'sealed shut'}[m[4]]].join(', ');
  if (g) return [{C:'for compressed gas',P:'for liquefied gas',R:'for deep-cooled gas'}[g[1]], g[2] === 'x' ? '' : g[2] + ' bar', open[g[3]], {N:'safety valve',H:'sealed shut'}[g[4]]].filter(Boolean).join(', ');
  return '';
}

// ---------- drawings ----------
const GLYPH = {
0:'M10 28Q10 8 30 8T50 28V72Q50 92 30 92T10 72Z',1:'M14 26L36 8V92',2:'M10 28Q10 8 30 8T50 28Q50 40 40 54L10 92H50',3:'M10 24Q12 8 30 8Q50 8 50 28Q50 48 28 48Q50 48 50 70Q50 92 30 92Q12 92 10 76',
4:'M34 8L8 70H52M40 46V92',5:'M48 8H14L11 48Q18 40 30 40Q50 40 50 64V68Q50 92 30 92Q12 92 10 78',6:'M49 24Q46 8 30 8Q10 8 10 30V70Q10 92 30 92T50 70V64Q50 43 30 43Q14 43 10 58',7:'M10 8H50L24 92',
8:'M30 47Q12 47 12 27.5T30 8T48 27.5T30 47Q10 47 10 69.5T30 92T50 69.5T30 47',9:'M11 76Q14 92 30 92Q50 92 50 70V30Q50 8 30 8T10 30V36Q10 57 30 57Q46 57 50 42',X:'M10 8L50 92M50 8L10 92',D:'M12 8H26Q50 8 50 34V66Q50 92 26 92H12Z','.':'M30 91V92'};
// chars: [{c, ghost, cursor}] -> digits of one plate half
function plateDigits(chars, minSlots) {
  const n = Math.max(chars.length, minSlots), W = 78, x0 = (4 * W - n * W) / 2;
  return `<svg viewBox="-3 -2 ${4 * W + 6} 104" aria-hidden="true">` + chars.map((d, i) => {
    const t = `translate(${x0 + i * W + 9} 0)`;
    return d.cursor ? `<rect class="cur" transform="${t}" x="8" y="90" width="44" height="7" rx="3.5"/>`
      : GLYPH[d.c] ? `<path class="${d.ghost ? 'gh' : 'dg'}" transform="${t}" d="${GLYPH[d.c]}"/>` : '';
  }).join('') + '</svg>';
}
const FLAME = (c, y = 0, s = 1) => `<path fill="${c}" transform="translate(50 ${33 + y}) scale(${s})" d="M2-19C4-10 14-6 13 5C12.5 13 6 17 0 17C-7 17-13 12-13 4C-13-2-9-4-8-10C-5-8-4-5-4-3C0-7 3-12 2-19Z"/>`;
const SKULL = c => `<g fill="${c}" transform="translate(50 32)"><path fill-rule="evenodd" d="M0-15C8-15 13-9 13-2C13 2 11 5 8 6V11H-8V6C-11 5-13 2-13-2C-13-9-8-15 0-15ZM-5-5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7ZM5-5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7ZM0 3L-2 7H2Z"/><path stroke="${c}" stroke-width="3.5" stroke-linecap="round" d="M-17 12L17 20M17 12L-17 20"/></g>`;
const TREF = c => `<g fill="${c}" transform="translate(50 31)"><circle r="3.2"/>${[0, 120, 240].map(a => `<path transform="rotate(${a})" d="M-2.700 4.700L-8 13.900A16 16 0 0 0 8 13.900L2.700 4.700A5.400 5.400 0 0 1-2.700 4.700Z"/>`).join('')}</g>`;
const BIO = c => `<g fill="none" stroke="${c}" stroke-width="3.6" transform="translate(50 33)">${[0, 120, 240].map(a => `<path transform="rotate(${a})" d="M-4.5-15A7.5 7.5 0 1 0 4.5-15"/>`).join('')}<circle r="6"/></g>`;
const DIAMOND = {
'1':['#f58220','#111',c=>`<g stroke="${c}" stroke-width="3" stroke-linecap="round" transform="translate(50 32)"><circle r="7" fill="${c}"/><path d="M0-11V-17M9-8L15-14M12 1H19M9 9L14 14M-9-8L-15-14M-12 1H-19M-9 9L-14 14M0 11V16"/></g>`,'1'],
'1.4':['#f58220','#111',null,'1'],'1.5':['#f58220','#111',null,'1'],'1.6':['#f58220','#111',null,'1'],
'2.1':['#e1251b','#fff',c=>FLAME(c),'2'],'2.2':['#1c9a47','#fff',c=>`<g fill="${c}" transform="translate(50 33) rotate(-62)"><rect x="-6" y="-15" width="12" height="31" rx="5"/><rect x="-2.5" y="-20" width="5" height="4"/></g>`,'2'],'2.3':['#fff','#111',c=>SKULL(c),'2'],
'3':['#e1251b','#fff',c=>FLAME(c),'3'],'4.1':['s41','#111',c=>FLAME(c),'4'],'4.2':['#fff','#111',c=>FLAME(c),'4','#e1251b'],'4.3':['#1767b5','#fff',c=>FLAME(c),'4'],
'5.1':['#ffd400','#111',c=>FLAME(c,-5,.8)+`<circle cx="50" cy="42" r="7" fill="none" stroke="${c}" stroke-width="3.5"/>`,'5.1'],'5.2':['#e1251b','#fff',c=>FLAME(c),'5.2','#ffd400'],
'6.1':['#fff','#111',c=>SKULL(c),'6'],'6.2':['#fff','#111',c=>BIO(c),'6'],'7X':['#ffd400','#111',c=>TREF(c),'7','#fff'],'7E':['#fff','#111',null,'7'],
'8':['#fff','#111',c=>`<g transform="translate(50 33)"><path fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" d="M-20-13L-8-9M20-13L8-9"/><path fill="${c}" d="M-9-5q-3 5 0 7q3-2 0-7ZM9-5q-3 5 0 7q3-2 0-7ZM-19 7H-11Q-9 3-7 7H-2V12H-19ZM2 9Q9 3 12 7L20 5V11L10 13H2Z"/></g>`,'8','#111'],
'9':['s9','#111',null,'9'],'9A':['s9','#111',null,'9'],
};
let dn = 0;
function diamond(l, cls = '') {
  const d = DIAMOND[l]; if (!d) return '';
  const id = 'd' + (++dn), [bg, ink, sym, num, low] = d, P = 'M50 2L98 50L50 98L2 50Z';
  const stripes = bg === 's41' ? [...Array(7)].map((_, i) => `<path fill="#e1251b" d="M${5 + i * 14} 0h7v100h-7z"/>`).join('') : bg === 's9' ? [...Array(7)].map((_, i) => `<path fill="#111" d="M${5 + i * 14} 0h7v50h-7z"/>`).join('') : '';
  const lowInk = l === '8' ? '#fff' : ink === '#fff' && low === '#ffd400' ? '#111' : ink;
  const big = /^1\.\d/.test(l) ? `<text x="50" y="50" font-size="28" fill="#111">${l}</text>` : l === '7E' ? '<text x="50" y="50" font-size="15" fill="#111">FISSILE</text>' : '';
  const bat = l === '9A' ? '<g fill="#111"><path d="M34 58h8v12h-8zM46 58h8v12h-8zM36 55h4v3h-4zM48 55h4v3h-4zM58 58h8v12h-8zM60 55h4v3h-4z"/></g>' : '';
  return `<svg class="dia ${cls}" viewBox="0 0 100 100" role="img" aria-label="Danger label ${l === '7X' ? '7' : l}: ${LABEL[l][0]}"><clipPath id="${id}"><path d="${P}"/></clipPath><g clip-path="url(#${id})"><path fill="${bg[0] === '#' ? bg : '#fff'}" d="M0 0h100v100H0z"/>${stripes}${low ? `<path fill="${low}" d="M0 50h100v50H0z"/>` : ''}</g><path d="M50 8L92 50L50 92L8 50Z" fill="none" stroke="${l === '8' ? '#777' : ink}" stroke-width="1.5"/><path d="${P}" fill="none" stroke="#111" stroke-width="2"/><g font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="600" text-anchor="middle">${sym ? sym(ink) : ''}${big}${bat}<text x="50" y="${num.length > 1 ? 80 : 84}" font-size="${num.length > 1 ? 16 : 19}" fill="${lowInk}">${num}</text></g></svg>`;
}
