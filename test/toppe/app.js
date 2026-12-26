// Toppe: gioco di posa tessere, 1-4 giocatori su un telefono. Tutto offline.
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
const $=i=>document.getElementById(i),N=15,MID=7*N+7,KEY='toppe:partita';
const COL=[['rosso','#cf2f3c'],['giallo','#f4b92e'],['blu','#1f62b8'],['verde','#26834a'],['viola','#7440a8'],['rosa','#f590b8']];
const SH=[['cuore','<path d="M20 34C4 23 5 8 14 8c4 0 6 4 6 4s2-4 6-4c9 0 10 15-6 26z"/>'],
['fungo','<path d="M5 21C5 3 35 3 35 21z"/><rect x="14" y="22" width="12" height="13" rx="5"/><g fill="var(--c)"><circle cx="14" cy="15" r="3"/><circle cx="24" cy="12" r="3"/><circle cx="29" cy="18" r="2"/></g>'],
['pesce','<path d="M3 20C10 8 22 8 29 18l8-7v18l-8-7C22 32 10 32 3 20z"/><circle cx="11" cy="18" r="2.2" fill="var(--c)"/>'],
['casa','<path d="M20 4 37 19h-5v16H8V19H3z"/><path fill="var(--c)" d="M16 35V25h8v10z"/>'],
['gatto','<path d="M6 5l9 7h10l9-7v18c0 8-7 12-14 12S6 31 6 23z"/><g fill="var(--c)"><circle cx="14" cy="21" r="2.4"/><circle cx="26" cy="21" r="2.4"/><path d="M17 26h6l-3 3z"/></g>'],
['abete','<path d="M20 2l9 11h-4l7 9h-5l7 9H23v6h-6v-6H6l7-9H8l7-9h-4z"/>']];
const JOL=36,BTN=[[7,3],[3,7],[11,7],[7,11],[4,4],[10,4],[4,10],[10,10],[1,1],[13,1],[1,13],[13,13],[7,0],[0,7],[14,7],[7,14]].map(([x,y])=>y*N+x);
const col=t=>t/6|0,sh=t=>t%6,name=t=>t===JOL?'jolly':SH[sh(t)][0]+' '+COL[col(t)][1-1];
const tile=t=>t===JOL?'<span class="t" style="--c:#fff;--s:#2d1320"><svg viewBox="0 0 40 40" fill="#f2b632"><circle cx="20" cy="20" r="16"/><g fill="#7a4d00"><circle cx="15" cy="15" r="2.6"/><circle cx="25" cy="15" r="2.6"/><circle cx="15" cy="25" r="2.6"/><circle cx="25" cy="25" r="2.6"/></g></svg></span>'
:`<span class="t" style="--c:${COL[col(t)][1]};--s:${[1,5].includes(col(t))?'#2d1320':'#fff6e4'}"><svg viewBox="0 0 40 40" fill="currentColor">${SH[sh(t)][1]}</svg></span>`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let recap=null,G=null,sel=-1,swp=null,hintC=-1,open=false,z=46,timer=0;
let seats=[{n:'Papà',k:'p'},{n:'Giocatrice 2',k:'p'},{n:'Giocatrice 3',k:'p'},{n:'Computer',k:'no'}];

const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function line(p,d){ // d=1 orizzontale, N verticale
  const r=[p],ok=(a,b)=>b>=0&&b<N*N&&(d===N||(a/N|0)===(b/N|0));
  for(const s of[-d,d])for(let a=p,b=p+s;ok(a,b)&&G.b[b]!=null;a=b,b+=s)s<0?r.unshift(b):r.push(b);
  return r}
function good(cells){
  if(cells.length>6)return false;
  const v=cells.map(c=>G.b[c]).filter(t=>t!==JOL);
  if(new Set(v).size<v.length)return false;
  return new Set(v.map(col)).size<2||new Set(v.map(sh)).size<2}
function can(t,p){
  if(G.b[p]!=null)return false;
  const pd=G.pend.map(q=>q.p);
  if(!pd.length&&G.b.every(x=>x==null))return p===MID;
  G.b[p]=t;const h=line(p,1),v=line(p,N);G.b[p]=null;
  if(h.length+v.length<3)return false;
  if(pd.length&&!pd.every(q=>h.includes(q))&&!pd.every(q=>v.includes(q)))return false;
  G.b[p]=t;const r=good(h)&&good(v);G.b[p]=null;return r}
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
function next(txt,placed){
  const pl=me();G.log=pl.n+' '+txt;G.idle=placed?0:G.idle+1;
  while(pl.h.length<5&&G.bag.length)pl.h.push(G.bag.pop());
  if(!pl.h.length){pl.s+=5;G.over=true}
  if(G.idle>=G.pl.length*2)G.over=true;
  G.pend=[];sel=-1;swp=null;hintC=-1;open=false;
  if(!G.over)G.turn=(G.turn+1)%G.pl.length;
  save();begin()}
function finish(){const s=score();me().s+=s;G.last=G.pend.map(q=>q.p);const full=G.last.some(p=>[1,N].some(d=>line(p,d).length===6));next((s===1?'ha fatto 1 punto':'ha fatto '+s+' punti')+(full?' con una fila completa!':'.'),true)}
function change(ix){
  const h=me().h,out=ix.map(i=>h[i]);me().h=h.filter((_,i)=>!ix.includes(i));
  for(let i=0;i<out.length;i++)me().h.push(G.bag.pop());
  G.bag.push(...out);shuf(G.bag);G.last=[];next('ha cambiato '+out.length+(out.length===1?' toppa.':' toppe.'),false)}
function begin(){
  clearTimeout(timer);$('home').hidden=true;$('game').hidden=false;$('pass').hidden=true;$('end').hidden=true;
  if(G.over){draw();const r=[...G.pl].sort((a,b)=>b.s-a.s),w=r.filter(p=>p.s===r[0].s);
    $('et').textContent=w.length>1?'Pareggio!':'Vince '+w[0].n+'!';
    $('er').innerHTML=r.map(p=>`<div class="rank"><span>${esc(p.n)}</span><b>${p.s}</b></div>`).join('');$('end').hidden=false;recap=buildRecap(r);return}
  if(me().k!=='p'){draw();timer=setTimeout(bot,1100);return}
  if(humans()>1){$('pn').textContent='Tocca a '+me().n;$('pl').textContent=G.log||'Inizia la partita.';$('pass').hidden=false}else open=true;
  draw()}
function bot(){
  const m=moves(me().h);
  if(!m.length){G.bag.length?change(me().h.map((_,i)=>i).slice(0,G.bag.length)):(G.last=[],next('passa.',false));return}
  const c=me().k==='b'?m[0]:m[Math.floor(m.length*(.3+Math.random()*.6))];
  for(const q of c.m)put(me().h.indexOf(q.t),q.p);
  draw();G.pend[0]&&show(G.pend[0].p);timer=setTimeout(finish,1000)}
function show(p){const c=$('bd').children[p],s=$('scr');s.scrollTo({left:c.offsetLeft-s.clientWidth/2+z/2,top:c.offsetTop-s.clientHeight/2+z/2})}
function draw(){
  const hum=me().k==='p'&&open&&!G.over,h=me().h,n=G.pend.length;
  $('sc').innerHTML=G.pl.map((p,i)=>`<div class="${i===G.turn?'on':''}">${esc(p.n)}<b>${p.s}</b></div>`).join('');
  $('bd').style.setProperty('--z',z+'px');
  $('bd').innerHTML=G.b.map((t,p)=>{
    const ok=hum&&!swp&&sel>=0&&can(h[sel],p),c=t!=null?(G.pend.some(q=>q.p===p)?'new':G.last.includes(p)?'last':''):(BTN.includes(p)?'btn ':'')+(ok?'ok ':'')+(p===hintC?'hint':'');
    return `<button data-p="${p}" class="${c}" ${t==null&&!ok?'tabindex="-1"':''} aria-label="${t!=null?name(t):'casella '+((p/N|0)+1)+', '+(p%N+1)}">${t!=null?tile(t):''}</button>`}).join('');
  $('hand').innerHTML=hum?h.map((t,i)=>`<button data-i="${i}" class="${(swp?swp.includes(i):i===sel)?'sel':''}" aria-label="${name(t)}">${tile(t)}</button>`).join(''):'';
  $('msg').textContent=!hum?(me().k==='p'?'':me().n+' sta pensando…'):swp?'Scegli le toppe da cambiare':n?'Questa mossa vale '+score()+(score()===1?' punto':' punti'):sel>=0?'Tocca una casella verde':(humans()===1&&G.log?G.log+' ':'')+'Scegli una toppa. Nel sacchetto: '+G.bag.length;
  $('undo').disabled=!hum||(!n&&!swp);$('hint').disabled=!hum||!!swp||!h.length;
  $('swap').disabled=!hum||n>0||!!swp;$('swap').textContent=G.bag.length?'Cambia':'Passa';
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
function pick(i){hintC=-1;
  if(swp)swp=swp.includes(i)?swp.filter(x=>x!==i):swp.length<G.bag.length?[...swp,i]:swp;else sel=sel===i?-1:i;draw()};
$('bd').onclick=e=>{const b=e.target.closest('button');if(!b||!open||me().k!=='p'||swp||G.over)return;const p=+b.dataset.p,k=G.pend.findIndex(q=>q.p===p);
  if(k>=0){while(G.pend.length>k)pop();sel=-1}
  else if(sel>=0&&can(me().h[sel],p)){put(sel,p);sel=-1}
  else if(sel>=0&&G.b[p]==null){$('msg').textContent='Qui non si può: tocca una casella verde';return}else return;
  hintC=-1;save();draw()};
$('undo').onclick=()=>{if(swp)swp=null;else pop();sel=-1;hintC=-1;draw()};
$('hint').onclick=()=>{const m=moves(me().h)[0];if(!m){$('msg').textContent=G.pend.length?'Non puoi aggiungere altro: premi Fatto':'Nessuna mossa possibile: '+(G.bag.length?'cambia le toppe':'passa');return}
  const q=m.m[G.pend.length];sel=me().h.indexOf(q.t);hintC=q.p;draw();show(q.p)};
$('swap').onclick=()=>{if(G.bag.length){swp=[];sel=-1;hintC=-1;draw()}else{G.last=[];next('passa.',false)}};
$('done').onclick=()=>swp?change(swp):finish();
$('ready').onclick=()=>{open=true;$('pass').hidden=true;draw();show(G.last[0]??MID)};
const zoom=d=>{const s=$('scr'),f=(z+d)/z,x=(s.scrollLeft+s.clientWidth/2)*f,y=(s.scrollTop+s.clientHeight/2)*f;z+=d;draw();s.scrollTo(x-s.clientWidth/2,y-s.clientHeight/2)};
$('zi').onclick=()=>z<70&&zoom(8);$('zo').onclick=()=>z>22&&zoom(-8);
document.querySelector('.rul').onclick=()=>$('rules').hidden=false;$('rc').onclick=()=>$('rules').hidden=true;
const home=()=>{recap=null;clearTimeout(timer);$('game').hidden=$('pass').hidden=$('end').hidden=true;$('home').hidden=false;$('resume').hidden=!G||G.over};
const leave=()=>{if(me().k==='p'||G.pend.length)back();sel=-1;swp=null;hintC=-1;open=false;save();home()};
window.onpopstate=()=>{if(!$('rules').hidden)$('rules').hidden=true;if(!$('game').hidden)leave()};
$('menu').onclick=$('again').onclick=()=>history.state?history.back():leave();
$('resume').onclick=()=>{history.pushState(1,'');begin();show(G.last[0]??MID)};
function drawSeats(){$('seats').innerHTML=seats.map((s,i)=>`<div class="seat"><input id="n${i}" maxlength="14" aria-label="Nome ${i+1}" value="${esc(s.n)}"><select id="k${i}" aria-label="Tipo ${i+1}">${[['p','Persona'],['e','Computer facile'],['b','Computer bravo'],['no','Non gioca']].map(([v,l])=>`<option value="${v}" ${v===s.k?'selected':''}>${l}</option>`).join('')}</select></div>`).join('')}
$('seats').oninput=()=>{seats=seats.map((_,i)=>({n:$('n'+i).value,k:$('k'+i).value}));save()};
$('start').onclick=()=>{
  let a=seats.map((s,i)=>({n:s.n.trim()||'Giocatore '+(i+1),k:s.k,s:0,h:[]})).filter(p=>p.k!=='no');
  if(!a.some(p=>p.k==='p')){seats[0].k='p';drawSeats();return}
  if(a.length<2)a.push({n:'Computer',k:'e',s:0,h:[]});
  const bag=[JOL,JOL,JOL,JOL];for(let i=0;i<72;i++)bag.push(i%36);shuf(bag);
  a.forEach(p=>p.h=bag.splice(0,5));
  G={b:Array(N*N).fill(null),bag,pl:a,turn:0,pend:[],last:[],idle:0,log:'',over:false};sel=-1;swp=null;hintC=-1;open=false;save();history.pushState(1,'');begin();show(MID)};
$('quilt').innerHTML=[0,8,16,24,33,35,7,15,26,JOL,30,5,20,28,3,11,13,24].map(tile).join('');
const boot=()=>{let d;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  if(d?.seats)seats=d.seats;if(d?.G){G=d.G;back()}drawSeats();home()};
boot();

// ---------- condivisione ----------
const GAME_URL=new URL('./',location.href).href.replace(/[?#].*$/,'');
const onComputer=()=>matchMedia('(hover: hover) and (pointer: fine)').matches;
const drawImg=(svg)=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src='data:image/svg+xml,'+encodeURIComponent(svg)});
const flat=t=>{const m=tile(t),c=m.match(/--c:(#\w+)/)[1],s=m.match(/--s:(#\w+)/)[1];
  return `<rect x="1" y="1" width="50" height="50" rx="9" fill="${c}"/><rect x="4" y="4" width="44" height="44" rx="7" fill="none" stroke="${s}" stroke-opacity=".6" stroke-dasharray="3 3"/><g transform="translate(7 7) scale(.95)" fill="${t===JOL?'#f2b632':s}">${m.match(/<svg[^>]*>(.*)<\/svg>/)[1].replace(/var\(--c\)/g,c)}</g>`};
async function buildRecap(rank){
  const b=G.b.slice(),used=b.map((t,p)=>t==null?-1:p).filter(p=>p>=0),xs=used.map(p=>p%N),ys=used.map(p=>p/N|0);
  const x0=Math.min(...xs,7),y0=Math.min(...ys,7),w=Math.max(...xs,7)-x0+1,h=Math.max(...ys,7)-y0+1;
  await Promise.all([document.fonts.load('80px Chango'),document.fonts.load('800 40px Nunito')]).catch(()=>{});
  const k=Math.min(18,936/(w*52)),bw=w*52*k,bh=h*52*k,H=230+bh+72+60+rank.length*84+110,c=document.createElement('canvas');c.width=1080;c.height=H;
  const x=c.getContext('2d'),img=await drawImg(`<svg xmlns="http://www.w3.org/2000/svg" width="${bw}" height="${bh}" viewBox="0 0 ${w*52} ${h*52}">${used.map(p=>`<g transform="translate(${(p%N-x0)*52} ${((p/N|0)-y0)*52})">${flat(b[p])}</g>`).join('')}</svg>`);
  const box=(X,Y,W,Q,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(X,Y,W,Q,r);x.fill()};
  x.fillStyle='#8f1d35';x.fillRect(0,0,1080,H);x.fillStyle='#f8eedb';x.font='100px Chango,sans-serif';x.fillText('Toppe',40,150);
  box(36,200,1008,bh+72,40,'#f8eedb');x.drawImage(img,540-bw/2,236,bw,bh);
  let y=bh+310;x.font='800 44px Nunito,sans-serif';
  rank.forEach((p,i)=>{box(36,y,1008,70,18,i?'#5f1024':'#f2b632');x.fillStyle=i?'#f8eedb':'#2d1320';x.textAlign='left';x.fillText(p.n,66,y+50);x.textAlign='right';x.fillText(p.s,1014,y+50);y+=84});
  x.textAlign='center';x.fillStyle='#f8eedb';x.font='800 32px Nunito,sans-serif';x.fillText(GAME_URL.replace(/^https?:\/\//,'').replace(/\/$/,''),540,y+50);
  return new Promise(ok=>c.toBlob(ok,'image/png'))}
async function share(){
  const r=recap&&G?.over?[...G.pl].sort((a,b)=>b.s-a.s):null;
  const text=r?`Toppe: ${r.map(p=>p.n+' '+p.s).join(', ')}. Giocate anche voi: ${GAME_URL}`:`Toppe, un gioco da fare insieme sul telefono: ${GAME_URL}`;
  const blob=recap?await recap.catch(()=>null):null,file=blob&&new File([blob],'toppe.png',{type:'image/png'});
  if(onComputer())return sharePanel(file,text);
  try{
    if(file&&navigator.canShare?.({files:[file]}))return await navigator.share({files:[file],text});
    if(navigator.share)return await navigator.share({title:'Toppe',text,url:GAME_URL});
  }catch(e){if(e?.name==='AbortError')return}
  sharePanel(file,text)}
function sharePanel(file,text){
  document.querySelector('#sharePanel')?.close();
  const src=file&&URL.createObjectURL(file),d=document.createElement('dialog');d.id='sharePanel';d.setAttribute('aria-label','Condividi');
  d.innerHTML=`<header><h2>Condividi</h2><button data-a="close" aria-label="Chiudi">✕</button></header>${src?`<img src="${src}" alt="Immagine da condividere">`:''}<textarea readonly rows="3" aria-label="Testo da condividere"></textarea>
<div>${src?'<button data-a="img">Copia immagine</button>':''}<button data-a="txt">Copia testo e link</button>${src?'<button data-a="save">Scarica immagine</button>':''}${navigator.share?'<button data-a="more">Altro…</button>':''}</div><p role="status"></p>`;
  const box=d.querySelector('textarea'),say=t=>{d.querySelector('[role=status]').textContent=t};box.value=text;
  const dl=()=>{const a=document.createElement('a');a.href=src;a.download=file.name;document.body.append(a);a.click();a.remove()};
  d.onclose=()=>{d.remove();if(src)setTimeout(()=>URL.revokeObjectURL(src),5000)};
  d.onclick=async e=>{
    if(e.target===d)return d.close();
    const a=e.target.closest('[data-a]')?.dataset.a;
    if(a==='close')d.close();
    if(a==='img')try{await navigator.clipboard.write([new ClipboardItem({'image/png':file})]);say('Immagine copiata.')}catch{dl();say('Immagine scaricata.')}
    if(a==='txt')try{await navigator.clipboard.writeText(text);say('Testo e link copiati.')}catch{box.select();say('Premi Ctrl+C per copiare.')}
    if(a==='save'){dl();say('Immagine scaricata.')}
    if(a==='more')try{await navigator.share(file&&navigator.canShare?.({files:[file]})?{files:[file],text}:{title:'Toppe',text,url:GAME_URL})}catch{}
  };
  document.body.append(d);d.showModal()}
document.querySelectorAll('.shr').forEach(b=>b.onclick=share);
