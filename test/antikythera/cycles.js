// Mean periods and ratios used consistently by the meshes, inspector and lessons.
export const M=29.53059,Y=235*M/19,T=2*Math.PI
export const frac=x=>x-Math.floor(x)
export const games=[
 ['ΙΣΘΜΙΑ · ΟΛΥΜΠΙΑ','Isthmian & Olympic Games'],
 ['ΝΕΜΕΑ · ΝΑΑ','Nemean & Naa Games'],
 ['ΙΣΘΜΙΑ · ΠΥΘΙΑ','Isthmian & Pythian Games'],
 ['ΝΕΜΕΑ · ΑΛΙΕΙΑ','Nemean & Halieia Games']
]
export const months='ΦΟΙΝΙΚΑΙΟΣ ΚΡΑΝΕΙΟΣ ΛΑΝΟΤΡΟΠΙΟΣ ΜΑΧΑΝΕΥΣ ΔΩΔΕΚΑΤΕΥΣ ΕΥΚΛΕΙΟΣ ΑΡΤΕΜΙΣΙΟΣ ΨΥΔΡΕΥΣ ΓΑΜΕΙΛΙΟΣ ΑΓΡΙΑΝΙΟΣ ΠΑΝΑΜΟΣ ΑΠΕΛΛΑΙΟΣ'.split(' ')
export const roman='Phoinikaios Kraneios Lanotropios Machaneus Dodekateus Eukleios Artemisios Psydreus Gameilios Agrianios Panamos Apellaios'.split(' ')
export const calendar=[]
for(let y=1;y<=19;y++)for(let m=0;m<12;m++){
 calendar.push({y,m})
 if(m===5&&[1,3,6,9,11,14,17].includes(y))calendar.push({y,m,extra:true})
}
// Freeth et al. 2008, supplementary fig. 16. Only the observed subset.
export const glyphs={}
for(const [mark,cells] of [['Σ',[20,26,67,79,114,120,190]],['Η',[13,25,72,78,119]],['ΣΗ',[125,131,137,172,178,184]]])
 for(const n of cells)glyphs[n]=mark
// x and y in rear plate coordinates. Angles are clockwise turns from noon.
export const small=[
 {name:'Games',x:.39,y:1.36,r:.325,zero: .5-8/360,dir:-1,n:4,labels:['LΑ','LΒ','LΓ','LΔ']},
 {name:'Exeligmos',x:0,y:-1.75,r:.325,zero:1/12,dir:1,n:3,labels:['','Η','ΙϚ']},
 {name:'Callippic',x:-.39,y:1.36,r:.325,zero:0,dir:1,n:4,labels:['Α','Β','Γ','Δ']}
]
export function turns(i,d){return [d/(4*Y),d/(669*M),d/(76*Y)][i]}
export function sector(i,d){return Math.floor(turns(i,d)*small[i].n+1e-8)%small[i].n}
export function angleFor(i,d){const s=small[i];return s.zero+s.dir*turns(i,d)}
export const planets=[
 ['Mercury',1513/480,.387,0x99d4d6,.14],
 ['Venus',289/462,.723,0xf1e7bc,.61],
 ['Mars',133/284,1.524,0xdf592c,.34],
 ['Jupiter',315/344,5.203,0x88a4f1,.82],
 ['Saturn',427/442,9.54,0xdfb575,.53]
]
export function skyAt(d){
 const y=d/Y,m=d/M,a=T*m*239/223,s=T*y
 const lunar=Math.atan2(.11*Math.sin(a),1-.11*Math.cos(a))
 const solar=Math.atan2(.0334*Math.sin(s),1-.0334*Math.cos(s))
 const sun=s+solar,moon=s+T*m+lunar
 const wander=planets.map(([,k,r,,offset])=>{
  const q=T*(offset+(r<1?1:-1)*k*y)
  return s+Math.atan2(r*Math.sin(q),1+r*Math.cos(q))
 })
 return {sun,moon,lunar,solar,wander,phase:frac((moon-sun)/T),node:-s*5/93}
}

// Freeth 2014, Eclipse Year Model (Fig. 6). Keep derived cells distinct.
export const observed=new Set(Object.keys(glyphs).map(Number))
function nearNode(u){return Math.min(Math.abs(u-66),Math.abs(u-289))<=20}
for(let j=0;j<223;j++){
 const full=(38*j+17)%446,dark=(38*j+36)%446
 const lunar=nearNode(full)&&!nearNode((full+408)%446)
 const solar=(dark>=46&&dark<=73)||(dark>=282&&dark<=309)
 if(lunar||solar)glyphs[j+1]=(lunar?'Σ':'')+(solar?'Η':'')
}
// Invert the varying lunar motion when transferring a phase from the lesson.
export function phaseDay(cycle,f){
 let d=(cycle+f)*M
 for(let j=0;j<9;j++){
  const {moon,sun}=skyAt(d)
  d+=(cycle+f-(moon-sun)/T)*M
 }
 return Math.max(0,Math.min(76*Y,d))
}
