// Patches (in italiano Toppe): gioco di posa tessere, 1-4 giocatori su un telefono. Tutto offline.
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
const $=i=>document.getElementById(i),N=15,MID=7*N+7,KEY='toppe:partita';
const L={
en:{name:'Patches',tag:'Sew the blanket together: in every line, the same colour or the same drawing.',start:'New game',resume:'Resume game',rules:'Rules',share:'Share ↗',zf:'Fit to screen',zo:'Zoom out',zi:'Zoom in',undo:'Undo',swap:'Swap',pass:'Pass',done:'Done',ready:'Show my patches',again:'Back to start',close:'Close',
 names:['Player 1','Player 2','Player 3','Player 4'],player:'Player ',kinds:['Person','Easy computer','Smart computer','Not playing'],nameL:'Name ',kindL:'Type ',
 cols:['red','yellow','blue','green','purple','pink'],shs:['heart','mushroom','fish','house','cat','fir tree'],nm:(s,c)=>c+' '+s,joker:'joker',cell:'square ',
 turn:n=>n+"'s turn",begin:'Start the game.',win:n=>n+' wins!',tie:"It's a tie!",think:n=>n+' is thinking…',pick:'Choose the patches to swap',worth:s=>'This move scores '+s+(s===1?' point':' points'),tap:'Tap a green square',choose:n=>'Choose a patch. In the bag: '+n,no:"It doesn't fit here: tap a green square",
 log:{pts:(n,a,f)=>n+' scored '+a+(a===1?' point':' points')+(f?' with a complete line!':'.'),swap:(n,a)=>n+' swapped '+a+(a===1?' patch.':' patches.'),pass:n=>n+' passed.'},
 sh:{t:'Share',pic:'Picture to share',txt:'Text to share',ci:'Copy picture',ct:'Copy text + link',sv:'Download picture',more:'More…',how:'Copy the picture and paste it into a chat, then do the same with the text.',okI:'Picture copied.',okD:'Picture downloaded.',okT:'Text and link copied.',man:'Press Ctrl+C to copy.',res:(r,u)=>`Patches: ${r}. Your turn: ${u}`,app:u=>`Patches, a game to play together on one phone: ${u}`},
 li:[["Goal: complete lines of six", "All one colour with six different drawings, or all one drawing in six different colours. A complete line scores 5 extra points."], ["76 patches in the bag", "Six colours and six drawings make 36 different patches. There are 2 of each, so 72, plus 4 stars. At the start everyone draws 5."], ["What doesn't fit", "Two identical patches in a line, or patches that share neither colour nor drawing."], ["Your turn", "You have 5 patches. Sew on one or more, all in one line and touching the blanket's patches. The first goes in the centre. Drag your patches to reorder them."], ["Points", "One point for each patch in every line you make or extend. Here the new patch scores 3 + 2 = 5."], ["The star is a joker", "It stands for any one patch, but the same one in its row and its column. Here it is the green mushroom."], ["Gold buttons", "Cover one for 2 extra points."], ["Swap and finish", "Don't like your patches? Swap them and skip your turn. When the bag is empty, the first to run out of patches gets 5 points and the game ends. It also ends if nobody sews for two rounds."]]},
it:{name:'Toppe',tag:'Cucite insieme la coperta: in ogni fila, stesso colore o stesso disegno.',start:'Nuova partita',resume:'Riprendi la partita',rules:'Regole',share:'Condividi ↗',zf:'Adatta allo schermo',zo:'Rimpicciolisci',zi:'Ingrandisci',undo:'Annulla',swap:'Cambia',pass:'Passa',done:'Fatto',ready:'Mostra le mie toppe',again:"Torna all'inizio",close:'Chiudi',
 names:['Giocatore 1','Giocatore 2','Giocatore 3','Giocatore 4'],player:'Giocatore ',kinds:['Persona','Computer facile','Computer bravo','Non gioca'],nameL:'Nome ',kindL:'Tipo ',
 cols:['rosso','giallo','blu','verde','viola','rosa'],shs:['cuore','fungo','pesce','casa','gatto','abete'],nm:(s,c)=>s+' '+c,joker:'jolly',cell:'casella ',
 turn:n=>'Tocca a '+n,begin:'Inizia la partita.',win:n=>'Vince '+n+'!',tie:'Pareggio!',think:n=>n+' sta pensando…',pick:'Scegli le toppe da cambiare',worth:s=>'Questa mossa vale '+s+(s===1?' punto':' punti'),tap:'Tocca una casella verde',choose:n=>'Scegli una toppa. Nel sacchetto: '+n,no:'Qui non si può: tocca una casella verde',
 log:{pts:(n,a,f)=>n+' ha fatto '+a+(a===1?' punto':' punti')+(f?' con una fila completa!':'.'),swap:(n,a)=>n+' ha cambiato '+a+(a===1?' toppa.':' toppe.'),pass:n=>n+' passa.'},
 sh:{t:'Condividi',pic:'Immagine da condividere',txt:'Testo da condividere',ci:'Copia immagine',ct:'Copia testo e link',sv:'Scarica immagine',more:'Altro…',how:'Copia l’immagine e incollala in una chat, poi fai lo stesso con il testo.',okI:'Immagine copiata.',okD:'Immagine scaricata.',okT:'Testo e link copiati.',man:'Premi Ctrl+C per copiare.',res:(r,u)=>`Toppe: ${r}. Giocate anche voi: ${u}`,app:u=>`Toppe, un gioco da fare insieme sul telefono: ${u}`},
 li:[["Obiettivo: file complete da sei", "Tutte dello stesso colore con sei disegni diversi, oppure tutte con lo stesso disegno in sei colori diversi. Una fila completa vale 5 punti in più."], ["76 toppe nel sacchetto", "Sei colori e sei disegni fanno 36 toppe diverse. Ce ne sono 2 per tipo, quindi 72, più 4 stelle. All'inizio ognuno ne pesca 5."], ["Cosa non va bene", "Due toppe uguali nella stessa fila, o toppe senza né colore né disegno in comune."], ["Il tuo turno", "Hai 5 toppe. Cucine una o più, tutte nella stessa fila e attaccate a quelle sulla coperta. La prima va al centro. Trascina le tue toppe per riordinarle."], ["Punti", "Un punto per ogni toppa in ogni fila che crei o allunghi. Qui la toppa nuova vale 3 + 2 = 5."], ["La stella è un jolly", "Vale una toppa qualsiasi, ma la stessa nella riga e nella colonna. Qui è il fungo verde."], ["Bottoni d'oro", "Coprine uno per 2 punti in più."], ["Cambio e fine", "Non ti piacciono le tue toppe? Cambiale e salta il turno. Quando il sacchetto è vuoto, chi finisce le toppe prende 5 punti e la partita termina. Termina anche se nessuno cuce per due giri."]]}};
let lang='en';try{if(localStorage.getItem('toppe:lang')==='it')lang='it'}catch(e){}
let T=L[lang];
const logText=()=>{const g=G.log;return !g?'':typeof g==='string'?g:T.log[g.k](g.n,g.a,g.f)};
const COL=[['rosso','#e5344a'],['giallo','#ffc02e'],['blu','#2463eb'],['verde','#12875a'],['viola','#8a3ddb'],['rosa','#ff93bd']];
const cut='fill="var(--c)" stroke="none"'; // dettagli ritagliati nel colore della toppa
const SH=[['cuore','<path d="M20 34C6 24 4 17 4 13.5a8.5 8.5 0 0 1 16-3.6a8.5 8.5 0 0 1 16 3.6C36 17 34 24 20 34z"/>'],
['fungo',`<path d="M4 20C4 1 36 1 36 20z"/><path d="M15 24h10l1 8a3 3 0 0 1-3 3h-6a3 3 0 0 1-3-3z"/><g ${cut}><circle cx="14" cy="14" r="2.8"/><circle cx="25" cy="11" r="2.8"/></g>`],
['pesce',`<path d="M3 20C9 7 21 7 28 18l8-7v18l-8-7C21 33 9 33 3 20z"/><circle cx="12" cy="18" r="2.4" ${cut}/>`],
['casa',`<path d="M20 5 36 19h-4v15H8V19H4z"/><path ${cut} d="M16 36v-9a4 4 0 0 1 8 0v9z"/>`],
['gatto',`<path d="M6 6l8 6h12l8-6v17c0 8-7 12-14 12S6 31 6 23z"/><g ${cut}><circle cx="14" cy="21" r="2.5"/><circle cx="26" cy="21" r="2.5"/><path d="M17.5 26h5L20 28.8z"/></g>`],
['abete','<path d="M20 4l9 12h-4l8 13H7l8-13h-4z"/><path d="M18 30h4v5h-4z"/>']];
const JOL=36,BTN=[[7,3],[3,7],[11,7],[7,11],[4,4],[10,4],[4,10],[10,10],[1,1],[13,1],[1,13],[13,13],[7,0],[0,7],[14,7],[7,14]].map(([x,y])=>y*N+x);
const col=t=>t/6|0,sh=t=>t%6,name=t=>t===JOL?T.joker:T.nm(T.shs[sh(t)],T.cols[col(t)]);
const STAR='<path d="M20 4l4.9 10 11 1.6-8 7.8 1.9 11L20 29.2l-9.8 5.2 1.9-11-8-7.8 11-1.6z"/>';
const tile=t=>{const [c,k,d]=t===JOL?['#2d1320','#ffc93c',STAR]:[COL[col(t)][1],[1,5].includes(col(t))?'#2d1320':'#fff',SH[sh(t)][1]];
  return `<span class="t" style="--c:${c};--s:${k}"><svg viewBox="0 0 40 40" fill="currentColor" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round">${d}</svg></span>`};
// figure delle regole: toppe vere, disegnate con lo stesso codice del gioco
const six=[0,1,2,3,4,5],q=(c,s)=>c*6+s,row=(a,e='')=>`<div class="ln">${a.join('')}${e}</div>`,plain=(c,k,d)=>`<span class="t" style="--c:${c};--s:${k}">${d?`<svg viewBox="0 0 40 40" fill="currentColor" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round">${d}</svg>`:''}</span>`;
const mini=(w,a)=>`<div class="mini" style="--w:${w}">${a.map(([x,y,h,k])=>`<i class="${k||''}" style="grid-area:${y}/${x}">${h}</i>`).join('')}</div>`,yes='<b class="ok">+5</b>',no='<b class="no">✕</b>';
const PIC=[row(six.map(k=>tile(q(3,k))),yes)+row(six.map(k=>tile(q(k,4))),yes),
  row(COL.map(c=>plain(c[1],'#fff')))+row(SH.map(h=>plain('#eadcc0','#2d1320',h[1])))+`<div class="ln">${tile(q(0,0))}${tile(q(0,0))}<b>×2</b><span class="gap"></span>${tile(JOL)}<b>×4</b></div>`,
  row([tile(q(0,0)),tile(q(0,3)),tile(q(0,0))],no)+row([tile(q(2,2)),tile(q(1,5))],no),
  mini(5,[[1,1,tile(q(0,0))],[2,1,tile(q(0,5))],[3,1,tile(q(0,3)),'new'],[4,1,tile(q(0,2)),'new'],[1,2,tile(q(4,0))],[5,1,'','free']]),
  mini(3,[[1,1,tile(q(2,1))],[2,1,tile(q(2,4))],[3,1,tile(q(2,3)),'new'],[3,2,tile(q(5,3))]]),
  mini(5,[[1,2,tile(q(3,0))],[2,2,tile(q(3,2))],[3,2,tile(JOL),'new'],[3,1,tile(q(5,1))],[4,2,'<b>=</b>'],[5,2,tile(q(3,1))]]),
  mini(3,[[1,1,tile(q(1,0))],[2,1,'','btn'],[3,1,'<b class="ok">+2</b>']]),''];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let recap=null,G=null,sel=-1,swp=null,open=false,z=46,timer=0;
let seats=['p','p','p','no'].map((k,i)=>({n:T.names[i],k}));

const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function line(p,d){ // d=1 orizzontale, N verticale
  const r=[p],ok=(a,b)=>b>=0&&b<N*N&&(d===N||(a/N|0)===(b/N|0));
  for(const s of[-d,d])for(let a=p,b=p+s;ok(a,b)&&G.b[b]!=null;a=b,b+=s)s<0?r.unshift(b):r.push(b);
  return r}
// as: identita' provvisoria dei jolly (casella -> toppa vera)
function good(cells,as){
  if(cells.length>6)return false;
  const v=cells.map(c=>as?.get(c)??G.b[c]).filter(t=>t!==JOL);
  if(new Set(v).size<v.length)return false;
  return new Set(v.map(col)).size<2||new Set(v.map(sh)).size<2}
// Un jolly vale UNA sola toppa, la stessa nella riga e nella colonna: ne deve esistere una che va bene per entrambe.
const fits=(p,as)=>{const l=[line(p,1),line(p,N)],out=[];for(let t=0;t<JOL;t++){as.set(p,t);if(l.every(c=>good(c,as)))out.push(t)}as.delete(p);return out};
function jokersOk(p,broken){
  const js=[],seen=new Set([p]),todo=[p]; // i jolly legati a p, anche attraverso altri jolly
  while(todo.length){const q=todo.pop();if(G.b[q]===JOL&&!broken.includes(q))js.push(q);
    if(q===p||G.b[q]===JOL)for(const d of[1,N])for(const c of line(q,d))if(!seen.has(c)&&G.b[c]===JOL){seen.add(c);todo.push(c)}}
  const as=new Map(),go=i=>{if(i===js.length)return true;for(const t of fits(js[i],as)){as.set(js[i],t);if(go(i+1))return true;as.delete(js[i])}return false};
  return go(0)}
function can(t,p){
  if(G.b[p]!=null)return false;
  const pd=G.pend.map(q=>q.p);
  if(!pd.length&&G.b.every(x=>x==null))return p===MID;
  G.b[p]=t;const h=line(p,1),v=line(p,N);G.b[p]=null;
  if(h.length+v.length<3)return false;
  if(pd.length&&!pd.every(q=>h.includes(q))&&!pd.every(q=>v.includes(q)))return false;
  G.b[p]=t;let r=good(h)&&good(v);
  if(r&&(t===JOL||[...h,...v].some(c=>G.b[c]===JOL))){
    G.b[p]=null;const broken=G.b.flatMap((x,c)=>x===JOL&&!fits(c,new Map()).length?[c]:[]); // jolly di partite salvate con le vecchie regole
    G.b[p]=t;r=jokersOk(p,broken)}
  G.b[p]=null;return r}
function score(){
  const pd=G.pend.map(q=>q.p);if(!pd.length)return 0;
  const seen=new Set();let s=0;
  for(const p of pd){for(const d of[1,N]){const l=line(p,d),k=d+':'+l[0];if(l.length>1&&!seen.has(k)){seen.add(k);s+=l.length+(l.length===6?5:0)}}if(BTN.includes(p))s+=2}
  return s||1}
function moves(hand){
  const out=[];
  const go=(h)=>{for(const t of new Set(h))for(let p=0;p<N*N;p++)if(can(t,p)){
    G.b[p]=t;G.pend.push({p,t});out.push({m:G.pend.map(q=>({...q})),s:score()});
    const r=h.slice();r.splice(r.indexOf(t),1);if(r.length&&out.length<6000)go(r);
    G.pend.pop();G.b[p]=null}};
  go(hand);return out.sort((a,b)=>b.s-a.s)}

const me=()=>G.pl[G.turn],humans=()=>G.pl.filter(p=>p.k==='p').length;
function save(){try{localStorage.setItem(KEY,JSON.stringify({G,seats}))}catch(e){}}
function back(){while(G.pend.length)pop()}
function pop(){const q=G.pend.pop();G.b[q.p]=null;me().h.splice(q.i??9,0,q.t)}
function put(i,p){const t=me().h.splice(i,1)[0];G.b[p]=t;G.pend.push({p,t,i})}
function next(log,placed){
  const pl=me();G.log={n:pl.n,...log};G.idle=placed?0:G.idle+1;
  while(pl.h.length<5&&G.bag.length)pl.h.push(G.bag.pop());
  if(!pl.h.length){pl.s+=5;G.over=true}
  if(G.idle>=G.pl.length*2)G.over=true;
  G.pend=[];sel=-1;swp=null;open=false;
  if(!G.over)G.turn=(G.turn+1)%G.pl.length;
  save();begin()}
function finish(){const s=score();me().s+=s;G.last=G.pend.map(q=>q.p);const full=G.last.some(p=>[1,N].some(d=>line(p,d).length===6));next({k:'pts',a:s,f:full},true)}
function change(ix){
  const h=me().h,out=ix.map(i=>h[i]);me().h=h.filter((_,i)=>!ix.includes(i));
  for(let i=0;i<out.length;i++)me().h.push(G.bag.pop());
  G.bag.push(...out);shuf(G.bag);G.last=[];next({k:'swap',a:out.length},false)}
function begin(){
  clearTimeout(timer);$('home').hidden=true;$('game').hidden=false;fit();$('pass').hidden=true;$('end').hidden=true;
  if(G.over){draw();const r=[...G.pl].sort((a,b)=>b.s-a.s),w=r.filter(p=>p.s===r[0].s);
    $('et').textContent=w.length>1?T.tie:T.win(w[0].n);
    $('er').innerHTML=r.map(p=>`<div class="rank"><span>${esc(p.n)}</span><b>${p.s}</b></div>`).join('');$('end').hidden=false;recap=buildRecap(r);return}
  if(me().k!=='p'){draw();timer=setTimeout(bot,1100);return}
  if(humans()>1){$('pn').textContent=T.turn(me().n);$('pl').textContent=logText()||T.begin;$('pass').hidden=false}else open=true;
  draw()}
function bot(){
  const m=moves(me().h);
  if(!m.length){G.bag.length?change(me().h.map((_,i)=>i).slice(0,G.bag.length)):(G.last=[],next({k:'pass'},false));return}
  const c=me().k==='b'?m[0]:m[Math.floor(m.length*(.3+Math.random()*.6))];
  for(const q of c.m)put(me().h.indexOf(q.t),q.p);
  draw();G.pend[0]&&show(G.pend[0].p);timer=setTimeout(finish,1000)}
function show(p){const c=$('bd').children[p],s=$('scr');s.scrollTo({left:c.offsetLeft-s.clientWidth/2+z/2,top:c.offsetTop-s.clientHeight/2+z/2})}
function draw(){
  const hum=me().k==='p'&&open&&!G.over,h=me().h,n=G.pend.length;
  $('sc').innerHTML=G.pl.map((p,i)=>`<div class="${i===G.turn?'on':''}">${esc(p.n)}<b>${p.s}</b></div>`).join('');
  $('bd').style.setProperty('--z',z+'px');
  $('bd').innerHTML=G.b.map((t,p)=>{
    const ok=hum&&!swp&&sel>=0&&can(h[sel],p),c=t!=null?(G.pend.some(q=>q.p===p)?'new':G.last.includes(p)?'last':''):(BTN.includes(p)?'btn ':'')+(ok?'ok ':'');
    return `<button data-p="${p}" class="${c}" ${t==null&&!ok?'tabindex="-1"':''} aria-label="${t!=null?name(t):T.cell+((p/N|0)+1)+', '+(p%N+1)}">${t!=null?tile(t):''}</button>`}).join('');
  $('hand').innerHTML=hum?h.map((t,i)=>`<button data-i="${i}" class="${(swp?swp.includes(i):i===sel)?'sel':''}" aria-label="${name(t)}">${tile(t)}</button>`).join(''):'';
  $('msg').textContent=!hum?(me().k==='p'?'':T.think(me().n)):swp?T.pick:n?T.worth(score()):sel>=0?T.tap:(humans()===1&&G.log?logText()+' ':'')+T.choose(G.bag.length);
  $('undo').disabled=!hum||(!n&&!swp);
  $('swap').disabled=!hum||n>0||!!swp;$('swap').textContent=G.bag.length?T.swap:T.pass;
  $('done').disabled=!hum||(swp?!swp.length:!n)}

// trascinare una toppa della mano per cambiarle posto (o frecce sinistra/destra da tastiera)
let dr=null,moved=false;
function reorder(a,b){
  const h=me().h,o=h.map((_,i)=>i);o.splice(b,0,o.splice(a,1)[0]);
  me().h=o.map(i=>h[i]);if(sel>=0)sel=o.indexOf(sel);if(swp)swp=swp.map(i=>o.indexOf(i));save();draw()}
$('hand').onpointerdown=e=>{const b=e.target.closest('button');moved=false;if(!b||dr||e.button)return;
  const all=[...$('hand').children];dr={b,all,id:e.pointerId,x:e.clientX,y:e.clientY,a:+b.dataset.i,to:+b.dataset.i,step:all[1]?all[1].offsetLeft-all[0].offsetLeft:0};
  b.setPointerCapture(e.pointerId)};
$('hand').onpointermove=e=>{if(!dr||e.pointerId!==dr.id||!dr.step)return;const dx=e.clientX-dr.x,dy=e.clientY-dr.y;
  if(!moved&&Math.hypot(dx,dy)<8)return;moved=true;dr.b.classList.add('drag');dr.b.style.transform=`translate(${dx}px,${Math.max(-30,Math.min(20,dy))}px) scale(1.08)`;
  dr.to=Math.max(0,Math.min(dr.all.length-1,dr.a+Math.round(dx/dr.step)));
  dr.all.forEach((c,i)=>{if(i!==dr.a)c.style.transform=i>dr.a&&i<=dr.to?`translateX(${-dr.step}px)`:i<dr.a&&i>=dr.to?`translateX(${dr.step}px)`:''})};
$('hand').onpointerup=e=>{if(!dr||e.pointerId!==dr.id)return;const{a,to}=dr;dr=null;moved?reorder(a,to):pick(a)};
$('hand').onpointercancel=()=>{if(dr){dr=null;draw()}};
$('hand').onkeydown=e=>{const b=e.target.closest('button'),d={ArrowLeft:-1,ArrowRight:1}[e.key];if(!b||!d)return;
  const a=+b.dataset.i,to=a+d;e.preventDefault();if(to>=0&&to<me().h.length){reorder(a,to);$('hand').children[to].focus()}};
// i tocchi passano da pointerup; click serve solo a tastiera e lettori di schermo (detail 0)
$('hand').onclick=e=>{const b=e.target.closest('button');if(b&&!e.detail)pick(+b.dataset.i)};
function pick(i){
  if(swp)swp=swp.includes(i)?swp.filter(x=>x!==i):swp.length<G.bag.length?[...swp,i]:swp;else sel=sel===i?-1:i;draw()};
$('bd').onclick=e=>{const b=e.target.closest('button');if(!b||!open||me().k!=='p'||swp||G.over)return;const p=+b.dataset.p,k=G.pend.findIndex(q=>q.p===p);
  if(k>=0){while(G.pend.length>k)pop();sel=-1}
  else if(sel>=0&&can(me().h[sel],p)){put(sel,p);sel=-1}
  else if(sel>=0&&G.b[p]==null){$('msg').textContent=T.no;return}else return;
  save();draw()};
$('undo').onclick=()=>{if(swp)swp=null;else pop();sel=-1;draw()};
$('swap').onclick=()=>{if(G.bag.length){swp=[];sel=-1;draw()}else{G.last=[];next({k:'pass'},false)}};
$('done').onclick=()=>swp?change(swp):finish();
$('ready').onclick=()=>{open=true;$('pass').hidden=true;draw();show(G.last[0]??MID)};
const wide=matchMedia('(min-width:800px) and (min-height:501px) and (orientation:landscape)');
let mode='auto'; // auto: whole blanket on wide screens, 46px squares on phones; fit: whole blanket anywhere; hand: the player's own zoom
const ZMIN=16,ZMAX=140,setZ=n=>{z=Math.max(ZMIN,Math.min(ZMAX,Math.floor(n)));$('bd').style.setProperty('--z',z+'px');$('zi').disabled=z>=ZMAX;$('zo').disabled=z<=ZMIN};
function fit(){if(mode==='hand'||$('game').hidden)return;const s=$('scr');setZ(mode==='fit'||wide.matches?Math.min((s.clientWidth-24)/N,(s.clientHeight-(wide.matches?36:52))/N):46)}
addEventListener('resize',fit);
const zoom=d=>{mode='hand';const s=$('scr'),b=$('bd'),o=z,x=s.scrollLeft+s.clientWidth/2-b.offsetLeft,y=s.scrollTop+s.clientHeight/2-b.offsetTop;setZ(z+d);const f=z/o;s.scrollTo(b.offsetLeft+x*f-s.clientWidth/2,b.offsetTop+y*f-s.clientHeight/2)};
$('zf').onclick=()=>{mode='fit';fit();$('scr').scrollTo(0,0)};
$('zi').onclick=()=>zoom(8);$('zo').onclick=()=>zoom(-8);
document.querySelector('.rul').onclick=()=>{history.pushState(1,'');$('rules').hidden=false};$('rc').onclick=()=>history.back();
const home=()=>{recap=null;clearTimeout(timer);$('game').hidden=$('pass').hidden=$('end').hidden=true;$('home').hidden=false;$('resume').hidden=!G||G.over};
const leave=()=>{if(me().k==='p'||G.pend.length)back();sel=-1;swp=null;open=false;save();home()};
window.onpopstate=()=>{document.querySelector('#sharePanel')?.close();$('rules').hidden=true;if(!$('game').hidden)leave()};
$('menu').onclick=$('again').onclick=()=>history.state?history.back():leave();
$('resume').onclick=()=>{history.pushState(1,'');begin();show(G.last[0]??MID)};
function drawSeats(){$('seats').innerHTML=seats.map((s,i)=>`<div class="seat"><input id="n${i}" maxlength="14" aria-label="${T.nameL}${i+1}" value="${esc(s.n)}"><select id="k${i}" aria-label="${T.kindL}${i+1}">${['p','e','b','no'].map((v,j)=>[v,T.kinds[j]]).map(([v,l])=>`<option value="${v}" ${v===s.k?'selected':''}>${l}</option>`).join('')}</select></div>`).join('')}
const OLD=[['Dad','Papà'],['Giocatrice 2'],['Giocatrice 3'],['Computer']]; // nomi pronti delle versioni precedenti
function applyLang(){
  T=L[lang];document.documentElement.lang=lang;document.title=T.name;$('lang').textContent=lang==='en'?'Italiano':'English';$('lang').lang=lang==='en'?'it':'en';
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=T[e.dataset.t]);document.querySelectorAll('#zoom [data-a]').forEach(e=>e.ariaLabel=T[e.dataset.a]);
  $('rl').innerHTML=T.li.map(([h,p],i)=>`<section><h3>${h}</h3>${PIC[i]}<p>${p}</p></section>`).join('');
  seats=seats.map((s,i)=>OLD[i].includes(s.n)||Object.values(L).some(l=>l.names[i]===s.n)?{...s,n:T.names[i]}:s);drawSeats()}
$('lang').onclick=()=>{lang=lang==='en'?'it':'en';try{localStorage.setItem('toppe:lang',lang)}catch(e){}applyLang();save()};
$('seats').oninput=()=>{seats=seats.map((_,i)=>({n:$('n'+i).value,k:$('k'+i).value}));save()};
$('start').onclick=()=>{
  let a=seats.map((s,i)=>({n:s.n.trim()||T.player+(i+1),k:s.k,s:0,h:[]})).filter(p=>p.k!=='no');
  if(!a.some(p=>p.k==='p')){seats[0].k='p';drawSeats();return}
  if(a.length<2)a.push({n:'Computer',k:'e',s:0,h:[]});
  const bag=[JOL,JOL,JOL,JOL];for(let i=0;i<72;i++)bag.push(i%36);shuf(bag);
  a.forEach(p=>p.h=bag.splice(0,5));
  G={b:Array(N*N).fill(null),bag,pl:a,turn:0,pend:[],last:[],idle:0,log:'',over:false};sel=-1;swp=null;open=false;save();history.pushState(1,'');begin();show(MID)};
$('quilt').innerHTML=[0,8,16,24,33,35,7,15,26,JOL,30,5,20,28,3,11,13,24].map(tile).join('');
const boot=()=>{let d;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  if(d?.seats)seats=d.seats;if(d?.G){G=d.G;back()}applyLang();home()};
boot();

// ---------- schermo acceso durante la partita ----------
let lock=null,asking=false;
async function awake(){
  if(asking)return;asking=true;
  const on=!$('game').hidden&&!G?.over&&!document.hidden;
  try{if(on&&(!lock||lock.released))lock=await navigator.wakeLock.request('screen');else if(!on&&lock){const l=lock;lock=null;await l.release()}}catch{}asking=false}
new MutationObserver(awake).observe($('game'),{attributes:true,attributeFilter:['hidden']});
new MutationObserver(awake).observe($('end'),{attributes:true,attributeFilter:['hidden']});
document.addEventListener('visibilitychange',awake);
// ---------- condivisione ----------
const GAME_URL=new URL('./',location.href).href.replace(/[?#].*$/,'');
const onComputer=()=>matchMedia('(hover: hover) and (pointer: fine)').matches;
const drawImg=(svg)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml,'+encodeURIComponent(svg)});
const flat=t=>{const m=tile(t),c=m.match(/--c:(#\w+)/)[1],s=m.match(/--s:(#\w+)/)[1];
  return `<rect x="1" y="1" width="50" height="50" rx="13" fill="${c}"/><g transform="translate(8.6 8.6) scale(.87)" fill="${s}" stroke="${s}" stroke-width="2.4" stroke-linejoin="round">${m.match(/<svg[^>]*>(.*)<\/svg>/)[1].replace(/var\(--c\)/g,c)}</g>`};
async function buildRecap(rank){
  const b=G.b.slice(),used=b.map((t,p)=>t==null?-1:p).filter(p=>p>=0),xs=used.map(p=>p%N),ys=used.map(p=>p/N|0);
  const x0=Math.min(...xs,7),y0=Math.min(...ys,7),w=Math.max(...xs,7)-x0+1,h=Math.max(...ys,7)-y0+1;
  await Promise.all([document.fonts.load('80px Chango'),document.fonts.load('800 40px Nunito')]).catch(()=>{});
  const k=Math.min(18,936/(w*52)),bw=w*52*k,bh=h*52*k,H=230+bh+72+60+rank.length*84+110,c=document.createElement('canvas');c.width=1080;c.height=H;
  const x=c.getContext('2d'),img=await drawImg(`<svg xmlns="http://www.w3.org/2000/svg" width="${bw}" height="${bh}" viewBox="0 0 ${w*52} ${h*52}">${used.map(p=>`<g transform="translate(${(p%N-x0)*52} ${((p/N|0)-y0)*52})">${flat(b[p])}</g>`).join('')}</svg>`);
  const box=(X,Y,W,Q,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(X,Y,W,Q,r);x.fill()};
  x.fillStyle='#8f1d35';x.fillRect(0,0,1080,H);x.fillStyle='#f8eedb';x.font='100px Chango,sans-serif';x.fillText(T.name,40,150);
  box(36,200,1008,bh+72,40,'#f8eedb');x.drawImage(img,540-bw/2,236,bw,bh);
  let y=bh+310;x.font='800 44px Nunito,sans-serif';
  rank.forEach((p,i)=>{box(36,y,1008,70,18,i?'#5f1024':'#f2b632');x.fillStyle=i?'#f8eedb':'#2d1320';x.textAlign='left';x.fillText(p.n,66,y+50);x.textAlign='right';x.fillText(p.s,1014,y+50);y+=84});
  x.textAlign='center';x.fillStyle='#f8eedb';x.font='800 32px Nunito,sans-serif';x.fillText(GAME_URL.replace(/^https?:\/\//,'').replace(/\/$/,''),540,y+50);
  return new Promise(ok=>c.toBlob(ok,'image/png'))}
async function share(){
  const r=recap&&G?.over?[...G.pl].sort((a,b)=>b.s-a.s):null;
  const text=r?T.sh.res(r.map(p=>p.n+' '+p.s).join(', '),GAME_URL):T.sh.app(GAME_URL);
  const blob=recap?await recap.catch(()=>null):null,file=blob&&new File([blob],T.name.toLowerCase()+'.png',{type:'image/png'});
  if(onComputer())return sharePanel(file,text);
  try{
    if(file&&navigator.canShare?.({files:[file]}))return await navigator.share({files:[file],text});
    if(navigator.share)return await navigator.share({title:T.name,text,url:GAME_URL});
  }catch(e){if(e?.name==='AbortError')return}
  sharePanel(file,text)}
function sharePanel(file,text){
  document.querySelector('#sharePanel')?.close();
  const src=file&&URL.createObjectURL(file),d=document.createElement('dialog');d.id='sharePanel';d.setAttribute('aria-label',T.sh.t);
  d.innerHTML=`<header><h2>${T.sh.t}</h2><button type="button" data-a="close" aria-label="${T.close}">✕</button></header>${src?`<img src="${src}" alt="${T.sh.pic}">`:''}<textarea readonly rows="3" aria-label="${T.sh.txt}"></textarea>
<div>${src?`<button type="button" data-a="img">${T.sh.ci}</button>`:''}<button type="button" data-a="txt">${T.sh.ct}</button>${src?`<button type="button" data-a="save">${T.sh.sv}</button>`:''}${navigator.share?`<button type="button" data-a="more">${T.sh.more}</button>`:''}</div><p role="status">${src?T.sh.how:''}</p>`;
  const box=d.querySelector('textarea'),say=t=>{d.querySelector('[role=status]').textContent=t};box.value=text;
  const dl=()=>{const a=document.createElement('a');a.href=src;a.download=file.name;document.body.append(a);a.click();a.remove()};
  d.onclose=()=>{d.remove();if(src)setTimeout(()=>URL.revokeObjectURL(src),5000)};
  d.onclick=async e=>{
    if(e.target===d)return d.close();
    const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='close')d.close();
    if(a==='img')try{await navigator.clipboard.write([new ClipboardItem({'image/png':file})]);say(T.sh.okI)}catch{dl();say(T.sh.okD)}
    if(a==='txt')try{await navigator.clipboard.writeText(text);say(T.sh.okT)}catch{box.select();say(T.sh.man)}
    if(a==='save'){dl();say(T.sh.okD)}
    if(a==='more')try{await navigator.share(file&&navigator.canShare?.({files:[file]})?{files:[file],text}:{title:T.name,text,url:GAME_URL})}catch{}
  };
  document.body.append(d);d.showModal();d.querySelector('div button').focus()}
document.querySelectorAll('.shr').forEach(b=>b.onclick=share);
