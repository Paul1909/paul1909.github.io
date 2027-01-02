if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

// All games in the repo share one localStorage, so every key gets this app's prefix.
const APP = 'monster-truck-soundscape';
const store = {
  get(k, d) { try { const v = localStorage.getItem(APP + ':' + k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(APP + ':' + k, JSON.stringify(v)); } catch {} },
};

// True when running as the installed app, e.g. to hide "Add to home screen" hints.
const installed = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;

// Share button. Adapt the text line (score) and the panel's wording to the app; see "Share button" in SKILL.md.
const GAME_URL = new URL('./', location.href).href.replace(/[?#].*$/, '');
const onComputer = () => matchMedia('(hover: hover) and (pointer: fine)').matches;
let recap = null; // set to buildRecap() when the end screen opens

async function share() {
  const text = `I scored ${score} in Monster Truck Soundscape in 3 minutes. Your turn: ${GAME_URL}`;
  const blob = recap ? await recap.catch(() => null) : null;
  const file = blob && new File([blob], 'monster-truck-soundscape-score.png', { type: 'image/png' });
  if (onComputer()) return sharePanel(file, text);
  try {
    if (file && navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], text });
    if (navigator.share) return await navigator.share({ title: 'Monster Truck Soundscape', text, url: GAME_URL });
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
    <p role="status">${src ? 'Copy the picture and paste it (Ctrl+V, ⌘V on a Mac) into a chat or an email. Then do the same with the text and link.' : 'Copy the text and paste it into a chat or an email.'}</p>`;
  const box = d.querySelector('textarea'), say = t => { d.querySelector('[role=status]').textContent = t; };
  box.value = text;
  const save = () => { const a = document.createElement('a'); a.href = src; a.download = file.name; document.body.append(a); a.click(); a.remove(); };
  d.onclose = () => { d.remove(); if (src) setTimeout(() => URL.revokeObjectURL(src), 5000); };
  d.onclick = async e => {
    if (e.target === d) return d.close();
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'close') d.close();
    if (a === 'img') try { await navigator.clipboard.write([new ClipboardItem({ 'image/png': file })]); say('Picture copied. Now paste it into your chat.'); } catch { save(); say("The picture can't be copied here, so it was downloaded."); }
    if (a === 'txt') try { await navigator.clipboard.writeText(text); say('Text and link copied.'); } catch { box.select(); say('Text selected: press Ctrl+C to copy it.'); }
    if (a === 'save') { save(); say('Picture downloaded.'); }
    if (a === 'more') try { await navigator.share(file && navigator.canShare?.({ files: [file] }) ? { files: [file], text } : { title: 'Monster Truck Soundscape', text, url: GAME_URL }); } catch {}
  };
  document.body.append(d); d.showModal(); d.querySelector('div button').focus();
}


import * as T from './three.min.js';
const $=id=>document.getElementById(id), clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const renderer=new T.WebGLRenderer({canvas:$('road'),alpha:true,antialias:true});
const scene=new T.Scene(), cam=new T.PerspectiveCamera(60,1,.1,120);
let mode='intro', horizon, scale, clock=0;
function resize(){
  const w=innerWidth,h=innerHeight, intro=mode==='intro';
  scale=Math.min(2,devicePixelRatio,Math.sqrt(2200000/(w*h)));
  renderer.setPixelRatio(scale);renderer.setSize(w,h,false);
  cam.aspect=w/h;cam.updateProjectionMatrix();
  horizon=intro?.48:.32;
  cam.projectionMatrix.elements[9]=2*horizon-1;
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  const sky=$('sky');sky.width=w*scale;sky.height=h*scale;
  const c=sky.getContext('2d'), y=h*(horizon+(intro?.028:.093)), u=Math.min(w,h*.66);
  c.scale(scale,scale);
  let seed=192;
  const rand=()=> (seed=seed*16807%2147483647)/2147483647;
  let g=c.createLinearGradient(0,0,0,y);
  ['#09082b','#331273','#a228a5','#ff496a','#ffa349'].forEach((v,i)=>g.addColorStop([0,.38,.68,.87,1][i],v));
  c.fillStyle=g;c.fillRect(0,0,w,y);c.fillStyle="#2f1556";c.fillRect(0,y,w,h);
  for(let i=0;i<w*.34;i++){
    const a=rand()*w,b=rand()*y,r=rand()**4*2+.4;
    c.fillStyle='rgba(255,247,237,'+rand()+')';c.fillRect(a-r,b,r*2,1);c.fillRect(a,b-r,1,r*2);
  }
  const R=Math.min(y*.43,u*.225);
  c.save();c.beginPath();c.arc(w/2,y-R*.59,R,0,7);c.clip();
  g=c.createLinearGradient(0,y-1.6*R,0,y);g.addColorStop(0,'#fffda1');g.addColorStop(.5,'#ffae29');g.addColorStop(1,'#ff3563');c.fillStyle=g;
  c.fillRect(0,y-R*1.6,w,R*.59);
  for(let j=0;j<10;j++)c.fillRect(0,y-R+j*R/10,w,R*(.092-j*.006));
  c.restore();
  for(let l=0;l<3;l++){
    c.beginPath();c.moveTo(0,y);
    for(let a=0;a<w+u*.06;a+=u*.05){
      let b=y-(.05+rand()*.22)*u*(1-l*.22)*clamp(Math.abs(a-w/2)/(.35*u),.14,1);
      c.lineTo(a,b);
    }
    c.lineTo(w,y);c.fillStyle=['#a93993','#59207d','#220f54'][l];c.fill();
  }
  // Equalizer skyline
  for(let a=0;a<w;a+=6){
    let b=y-rand()*u*.11*clamp(Math.abs(a-w/2)/(.3*u),.2,1);
    c.fillStyle='#170f44';c.fillRect(a,b,5,y-b);
    c.fillStyle=rand()<.5?'#f547be':'#56ecff';c.fillRect(a,b,5,1.5);
  }
  for(let s of [-1,1])for(let j=0;j<2;j++){
    c.save();c.translate(w/2+s*u*(.45-j*.115),y);c.scale(-s,1);
    const L=u*(.315-j*.15);
    c.fillStyle='#150d39';c.beginPath();c.moveTo(-L*.06,1);c.quadraticCurveTo(-L*.05,-L*.5,L*.12,-L);c.quadraticCurveTo(L*.025,-L*.4,L*.045,1);c.fill();
    c.translate(L*.12,-L);
    for(let n=0;n<9;n++){
      c.save();c.rotate(n*.46-3.32);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(.3*L,-.28*L,.52*L,.11*L);c.quadraticCurveTo(.29*L,-.086*L,0,0);c.fill();c.restore();
    }c.restore();
  }
}
onresize=resize;resize();
scene.add(new T.HemisphereLight(0xfffaff,0xa068db,1.8));
for(const [x,y,z,color,intensity] of [[4,7,3,0xffedd6,2],[-4,3,-4,0xff81d9,3],[-6,1,3,0x58ceff,1.4]]){
 const l=new T.DirectionalLight(color,intensity);l.position.set(x,y,z);scene.add(l);
}
const truck=new T.Group(),wheels=[];scene.add(truck);
const red=0xee102a,black=0x14112a,chrome=0x9faac9;
function part(parent,geo,color,x,y,z,lit=true){
 const m=new T.Mesh(geo,lit?new T.MeshStandardMaterial({color,roughness:.38}):new T.MeshBasicMaterial({color}));
 parent.add(m);m.position.set(x,y,z);return m;
}
function box(x,y,z,a,b,c,color,r=.03,parent=truck,lit=true){
 return part(parent,r?new T.RoundedBoxGeometry(a,b,c,2,r):new T.BoxGeometry(a,b,c),color,x,y,z,lit);
}
box(0,.57,0,1.26,.3,2,black);box(0,.87,0,1.69,.52,2.36,red,.14);
box(0,1.29,.08,1.45,.79,1.31,red,.18);
box(0,1.35,.1,1.49,.52,1.33,0x162041,.16);
box(0,1.66,.07,1.56,.16,1.43,red,.08);
box(0,1.36,-.599,1.14,.42,.045,0x241c40,.02);
box(0,1.11,.91,1.46,.17,.58,red,.08);
box(0,1.12,-.91,1.41,.06,.47,black);
box(0,.61,0,1.65,.19,2.53,chrome,.07);
box(0,.87,1.18,.79,.31,.05,black);
for(let i=-2;i<=2;i++)box(i*.13,.88,1.215,.05,.2,.03,chrome);
for(const s of [-1,1]){
 box(.85*s,1.31,.52,.22,.19,.16,red,.07);
 box(.59*s,.9,1.18,.29,.2,.08,0xfff6a3,.04,truck,false);
 box(.59*s,.9,-1.18,.27,.19,.08,0xff5724,.04,truck,false);
 box(.31*s,1.36,.768,.20,.29,.04,0xfffaff,.08,truck,false);
 box(.29*s,1.39,.79,.11,.19,.03,black,.05);
 box(.29*s,1.445,.81,.052,.06,.015,0xffffff,.02,truck,false);
 box(.22*s,1.2,.91,.1,.02,.47,0xffcc27);
 for(const t of [-1,1]){
   const wheel=new T.Group();truck.add(wheel);wheels.push(wheel);
   wheel.position.set(.87*s,.47,.78*t);
   for(const [r,w,offset,color] of [[.444,.49,0,black],[.29,.52,0,chrome],[.217,.536,0,red],[.1,.56,0,black]]){
     part(wheel,new T.CylinderGeometry(r,r,w,24),color,offset,0,0).rotation.z=Math.PI/2;
   }
   for(let i=0;i<14;i++){
     let a=i*Math.PI/7;
     box(0,.436*Math.cos(a),.436*Math.sin(a),.52,.09,.135,0x25243b,0,wheel).rotation.set(a,.13*s,0);
   }
 }
}
box(0,.87,-1.19,.48,.18,.04,0xffdc4c);
const shadow=part(scene,new T.CircleGeometry(1,40),0x09041e,0,0,0,false);
shadow.rotation.x=-Math.PI/2;shadow.scale.set(1.4,1.64,1);shadow.material.transparent=true;
let ctx,mic,analyser,bins,signal,lock;
function listen(){
 analyser.getFloatTimeDomainData(signal);analyser.getByteFrequencyData(bins);
 let sum=0;for(const v of signal)sum+=v*v;
 loud=clamp((20*Math.log10(Math.sqrt(sum/signal.length)+1e-8)+53)/37);
 $('power').style.width=loud*100+'%';
}
let drag=null,dx=0,dy=0;
$('road').onpointerdown=e=>{
 if(mode!=='run')return;
 drag=e;$('road').setPointerCapture(e.pointerId);
};
$('road').onpointermove=e=>{
 if(drag?.pointerId!==e.pointerId)return;
 dx=clamp((e.clientX-drag.clientX)/68,-1,1);
 dy=clamp((e.clientY-drag.clientY)/94,-1,1);
};
function release(){drag=null;dx=dy=0}
$('road').onlostpointercapture=release;

const duration=180;
let elapsed,score,counts,x,z,y,vy,heading,speed,turn,camY,previous,loud;
const taken=new Set(), targets=[], debris=[];

// Roll a short history of log-frequency samples through the open world.
// Mirror the bands and time axis so the field continues in every direction.
const spectrum=Array.from({length:64},()=>new Float32Array(33));
let row=0,phase=0;
function addSpectrum(){
 const prev=spectrum[row];
 row=(row+1)%64;
 const out=spectrum[row],peak=Math.max(1,...bins);
 for(let j=0;j<=32;j++){
   const i=Math.floor(80*110**(j/32)*signal.length/ctx.sampleRate);
   let a=0;
   for(let k=i;k<Math.min(bins.length,i*1.24+2);k++)a=Math.max(a,bins[k]);
   out[j]=loud?prev[j]*.42+.58*loud*(.46+2*(a/peak)**2)*(.78+.24*Math.cos(row*Math.PI/8+j*.49)):0;
 }
}
function ground(a,b){
 const f=Math.abs(((a+48)%64+64)%64-32),i=Math.min(31,Math.floor(f));
 const t=Math.abs(((b*1.65+a*.32+1322)%124+124)%124-62)+1-phase,k=Math.floor(t);
 const r=spectrum[(row+64-k)%64],s=spectrum[(row+63-k)%64];
 return (r[i]+(r[i+1]-r[i])*(f-i))*(1-t+k)+(s[i]+(s[i+1]-s[i])*(f-i))*(t-k);
}
const n=136,geo=new T.PlaneGeometry(n,n,n,n),pos=geo.attributes.position;
const mat=new T.ShaderMaterial({
 uniforms:{pulses:{value:Array.from({length:3},()=>new T.Vector4(0,0,0,0))}},
 transparent:true,side:T.DoubleSide,vertexShader:`
 varying vec3 p;
 void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 uniform vec4 pulses[3];
 varying vec3 p;
 void main(){
 float d=distance(p.xz,cameraPosition.xz);
 vec2 q=p.xz;
 float h=p.y;
 float waves=sin(q.x*.48+sin(q.y*.63))+cos(q.y*.7+sin(q.x*.51));
 vec3 col=mix(vec3(.047,.027,.18),vec3(.17,.052,.37),.5+.25*waves);
 float band=sin(18.*h+waves);
 vec3 neon=mix(vec3(.02,.83,1.),vec3(1.,.13,.59),smoothstep(.12,1.3,h));
 col+=neon*(.19+.41*pow(.5+.5*band,4.))*smoothstep(.01,.55,h);
 col+=vec3(.29,.08,.22)*smoothstep(.65,1.8,h);
 vec2 cell=floor(q*1.7);
 float spark=fract(sin(dot(cell,vec2(45.2,73.38)))*5341.);
 col+=vec3(.3,.75,1.)*step(.87,spark)*(1.-smoothstep(.0,.105,length(fract(q*1.7)-.5)));
 // Fixed world coordinates keep the 20 m track in place as the truck turns.
 float side=abs(q.x);
 float rail=abs(side-10.);
 float aa=max(.012,fwidth(q.x));
 vec2 edge=abs(fract(q-.5)-.5)/max(fwidth(q),vec2(.001));
 float line=min(edge.x,edge.y);
 float grid=1.-smoothstep(.32,1.38,line);
 vec3 tint=mix(vec3(.08,.78,1.),vec3(1.,.09,.64),clamp(.09*side+.29*h,0.,1.));
 vec3 road=col*.65+tint*(grid*.76+.14*exp(-.32*line))*(1.-smoothstep(24.,51.,d));
 col=mix(road,col,smoothstep(10.-aa,10.+aa,side));
 col+=vec3(1.,.07,.42)*(.63*exp(-rail*4.)+1.-smoothstep(.075,.13+aa,rail));
 for(int i=0;i<3;i++){
  vec4 pulse=pulses[i];
  if(pulse.w>0.){
   float dist=length(q-pulse.xy)/pulse.w;
   float radius=.2+5.*(1.-exp(-4.*pulse.z));
   float delta=abs(dist-radius);
   float flash=exp(-dist*1.1-pulse.z*7.);
   float ring=exp(-delta*14.)+.32*exp(-delta*3.)+.45*exp(-abs(dist-radius*.81)*24.);
   col+=vec3(1.,.43,.075)*flash*1.8+vec3(1.,.56,.17)*ring*(1.-smoothstep(.035,.56,pulse.z));
  }
 }
 col=mix(col,vec3(.88,.17,.54),smoothstep(15.,63.,d)*.83);
 gl_FragColor=vec4(col,1.-smoothstep(50.,63.,d));
 }`});
const terrain=new T.Mesh(geo,mat);terrain.frustumCulled=false;scene.add(terrain);
function surface(intro){
 const cx=Math.round(x),cz=Math.round(z);
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const a=cx+i-n/2,b=cz+j-n/2;
  const h=intro?clamp((-b-2)*.34)*clamp((Math.abs(a)-1)*.47)*(.9+.62*Math.sin(a*1.55+b*.72+clock)+.3*Math.cos(b*2-a)):ground(a,b);
  pos.setXYZ(j*(n+1)+i,a,h,b);
 }
 pos.needsUpdate=true;
}

// Draw a sticker with a finger to the lips, independent of emoji fonts.
function hush(){
 const canvas=document.createElement('canvas');canvas.width=384;canvas.height=448;
 const c=canvas.getContext('2d');
 function oval(x,y,w,h,col){
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();
 }
 function rect(x,y,w,h,r,col){
  c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill();
 }
 const ink='#281342',skin='#ffbe83';
 rect(4,4,376,440,72,'white');rect(17,17,350,414,60,'#ffcc32');
 oval(192,161,125,121,ink);oval(192,181,106,105,skin);
 oval(141,90,64,31,ink);oval(236,88,57,30,ink);
 for(const a of [150,234]){
  oval(a,166,13,20,ink);oval(a+3,161,5,6,'white');
  oval(a===150?121:263,203,19,10,'#fa876f');
 }
 oval(192,226,22,25,ink);
 rect(168,197,48,119,24,ink);rect(176,204,32,120,16,'#ffddac');
 rect(145,272,120,68,27,'#ffddac');
 rect(14,304,356,124,48,ink);
 c.fillStyle='white';c.font='italic 1000 83px sans-serif';c.textAlign='center';c.fillText('SHHHH',192,396,319);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;return map;
}
// Shared geometry keeps the cost of rendering a field of props low.
import {World,Body,Box,Vec3,Plane,SAPBroadphase} from './physics.js';
const pieces=[],cursor=new T.Object3D(),pose=new T.Object3D();
function batch(shape,color,limit=256,map=null){
 const m=new T.InstancedMesh(shape,new T.MeshStandardMaterial({color,map,roughness:.7}),limit);
 m.frustumCulled=false;m.count=0;scene.add(m);pieces.push(m);return m;
}
function stone(){
 const cv=document.createElement('canvas');cv.width=128;cv.height=64;
 const c=cv.getContext('2d');
 c.fillStyle='#fbfaf4';c.fillRect(0,0,128,64);
 for(let i=0;i<2400;i++){
  c.fillStyle='rgba(72,65,64,'+Math.random()*.23+')';
  c.fillRect(Math.random()*128,Math.random()*64,Math.random()*2,1);
 }
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;return map;
}
const rounded=(a,b,c,r)=>new T.RoundedBoxGeometry(a,b,c,1,r);
const bricks=batch(rounded(.665,.36,.49,.027),0xffffff,4096,stone());
const metal=batch(rounded(1.55,1.77,.11,.055),0x8796a9);
const legs=batch(rounded(.085,1.3,.1,.018),0xb4c7d5,512);
const feet=batch(rounded(.34,.14,.87,.04),0x302d42,512);
const tags=batch(new T.PlaneGeometry(1.53,1.75),0xffffff,512,hush());
tags.material=new T.MeshBasicMaterial({map:tags.material.map,alphaTest:.45});
// Reuse the sign artwork on both faces of each loose panel.
const panel=batch(rounded(.505,.575,.11,.012),0x8796a9,1024);
const scraps=Array.from({length:9},(_,index)=>{
 const shape=new T.PlaneGeometry(.503,.573);
 const uv=shape.attributes.uv;
 for(let i=0;i<uv.count;i++)uv.setXY(i,(index%3+uv.getX(i))/3,(Math.floor(index/3)+uv.getY(i))/3);
 const m=batch(shape,0xffffff,256);
 m.material=tags.material;
 return m;
});
const studs=batch(new T.SphereGeometry(.041,8,6),0xc1cbd3,1024);
const drum=batch(new T.CylinderGeometry(.56,.56,1.42,24),0xe62714);
drum.material.metalness=.27;
const hoop=batch(new T.CylinderGeometry(.578,.578,.075,24),0x292637,1024);
const stripe=batch(new T.CylinderGeometry(.567,.567,.105,24),0xffcd24,512);
const cap=batch(new T.CylinderGeometry(.105,.105,.06,12),0x39334a);
// Five curved sections per half, plus the two end plates.
function tornMetal(radius,height,tint){
 const shape=new T.CylinderGeometry(radius,radius,height,5,1,true,-Math.PI/5,2*Math.PI/5);
 shape.translate(0,0,-.505);
 const piece=batch(shape,tint,1024);
 piece.material.side=T.DoubleSide;piece.material.metalness=.32;
 return piece;
}
const barrelPanel=tornMetal(.56,.69,0xe62714),rib=tornMetal(.578,.075,0x292637);
const band=tornMetal(.567,.105,0xffcd24);
const lid=batch(new T.CylinderGeometry(.55,.55,.055,20),0x962524);
const shade=batch(new T.CircleGeometry(1,20),0x100628,4096);
shade.material=new T.MeshBasicMaterial({color:0x0d0626,transparent:true,opacity:.53,depthWrite:false});
shade.renderOrder=2;
function stamp(m,matrix){
 if(m.count<m.instanceMatrix.count)m.setMatrixAt(m.count++,matrix);
}
function detail(m,a,h,b,rx=0,ry=0){
 cursor.position.set(a,h,b);cursor.rotation.set(rx,ry,0);cursor.scale.setScalar(1);cursor.updateMatrix();
 stamp(m,cursor.matrix.premultiply(pose.matrix));
}
// Each assembly is built from detachable parts. Intact and loose parts share geometry.
const names=['Wall','SHHHH','Speaker','Barrel','Guitar','Drum kit','Bass','Keyboard','Mega wall','Handpan','Bongos'];
const values=[30,20,15,40,50,80,60,70,100,85,65];
const widths=[1.85,.78,.47,.54,.58,1.29,.57,1.25,10,.81,.95];
const heights=[1.48,2.19,1.12,1.44,2.55,1.85,2.95,1.3,1.48,1.24,1.18];
const models={};
const shells=[batch(new T.BoxGeometry(),0xffffff,4096),batch(new T.CylinderGeometry(.5,.5,1,16),0xffffff,4096),batch(new T.SphereGeometry(.5,12,8),0xffffff,2048)];
const paint=new T.Color();
function building(k){
 const model=models[k]=[];
 return (u,v,w,size,...details)=>model.push({u,v,w,size,details});
}
// Geometry descriptors contain shape, colour, centre, dimensions and orientation.
const cubePart=(...d)=>[0,...d],disc=(...d)=>[1,...d],ball=(...d)=>[2,...d];
const ink=0x16132b,ivory=0xfff9e5,gold=0xffb313,silver=0xbfc4d5,face=Math.PI/2;
{
 const add=building(2);
 add(0,.55,0,[.88,1.1,.52],cubePart(ink,0,0,0,.88,1.1,.52),cubePart(0x43415f,0,0,.26,.79,1.01,.035));
 for(const [h,d] of [[.84,.26],[.38,.6]]){
  add(0,h,.335,[d,d,.12],disc(gold,0,0,0,d,.095,d,face),disc(ink,0,0,.05,d*.83,.06,d*.83,face),ball(0x716c9d,0,0,.09,d*.46,d*.46,.12));
 }
}
for(const k of [4,6]){
 const add=building(k),bass=k===6,color=bass?0x02d1b6:0xf42a60,L=bass?1.49:1.1;
 add(0,.41,0,[1,.81,.34],ball(color,0,0,0,1.09,.88,.39),cubePart(silver,0,-.02,.193,.42,.085,.06),ball(gold,.31,-.13,.16,.09,.09,.06));
 add(0,.97,0,[.79,.46,.31],ball(color,0,-.08,0,.84,.58,.36),ball(color,-.33,.08,0,.22,.46,.29),ball(color,.32,.04,0,.2,.34,.3),ball(ivory,.02,-.115,.16,.53,.52,.08),cubePart(ink,0,-.09,.215,.31,.14,.04));
 const frets=[cubePart(0x6b352c,0,0,0,.22,L,.17)];
 for(let i=0;i<8;i++)frets.push(cubePart(silver,0,(i-3.5)*L/9,.09,.22,.015,.015));
 for(let i=0;i<(bass?4:6);i++)frets.push(cubePart(ivory,i*(bass?.045:.029)-.07,-.35,.108,.009,L+.7,.012));
 add(0,1.1+L/2,.09,[.22,L,.18],...frets);
 const head=[cubePart(bass?gold:color,0,0,0,.29,.4,.19)];
 for(const side of [-1,1])for(const h of [-.09,.09])head.push(ball(silver,side*.19,h,0,.14,.1,.13));
 add(0,1.29+L,.09,[.34,.38,.18],...head);
}
{
 const add=building(5);
 const drumParts=(d,h,r)=>[disc(0xd61d4b,0,0,0,d,h,d,r),...[-1,1].map(s=>disc(silver,0,Math.cos(r)*s*h/2,Math.sin(r)*s*h/2,d*1.05,.06,d*1.05,r)),disc(ivory,0,Math.cos(r)*(h/2+.04),Math.sin(r)*(h/2+.04),d*.91,.025,d*.91,r)];
 add(0,.54,.15,[1.1,1.08,.73],...drumParts(1.04,.65,face),disc(ink,0,0,.39,.36,.02,.36,face));
 for(const side of [-1,1]){
  add(.38*side,1.24,-.09,[.63,.47,.63],...drumParts(.61,.42,.43));
  add(.91*side,.78,0,[.12,1.56,.13],disc(silver,0,0,0,.07,1.55,.07),cubePart(ink,0,-.73,0,.48,.075,.35));
  add(.91*side,1.61,0,[.82,.12,.82],ball(gold,0,0,0,.86,.105,.86),ball(gold,0,.04,0,.26,.12,.26));
 }
}
{
 const add=building(7);
 for(const side of [-1,1])add(.64*side,.52,-.06,[.13,1,.34],cubePart(ink,0,0,0,.12,1.05,.29),cubePart(ink,0,-.47,0,.24,.09,.64));
 add(0,1.08,0,[2.48,.46,.48],cubePart(0x37215e,0,0,0,2.48,.51,.5),cubePart(0xff2266,0,.23,.26,2.47,.09,.08));
 for(let set=0;set<3;set++){
  const keys=[];
  for(let i=0;i<7;i++){
   const a=(i-3)*.107;
   keys.push(cubePart(ivory,a,0,0,.099,.39,.13));
   if(![2,6].includes(i))keys.push(cubePart(ink,a+.052,.08,.08,.063,.23,.065));
  }
  add((set-1)*.75,1.04,.318,[.74,.4,.155],...keys);
 }
}
// A hammered steel handpan on a tripod, with eight detachable tone fields.
{
 const add=building(9),steel=0x338497,edge=0xe5ad58;
 for(const side of [-1,1])add(side*.34,.34,0,[.1,.68,.16],disc(ink,0,0,0,.08,.68,.08),cubePart(silver,0,-.29,0,.22,.07,.52));
 add(0,.78,0,[1.44,.28,1.44],ball(0x183751,0,0,0,1.58,.49,1.58),disc(edge,0,.05,0,1.62,.048,1.62));
 add(0,.92,0,[1.4,.17,1.4],ball(steel,0,0,0,1.58,.43,1.58),ball(edge,0,.2,0,.38,.19,.38));
 for(let i=0;i<8;i++){
  const a=i*Math.PI/4;
  add(.53*Math.sin(a),1.073,.53*Math.cos(a),[.26,.06,.26],ball(edge,0,0,0,.335,.065,.335),ball(0x153f62,0,.021,0,.28,.064,.28),ball(0x61c9cd,0,.042,0,.16,.066,.16));
 }
}
// Mismatched lacquered bongo shells, skin heads and chrome tension rods.
{
 const add=building(10);
 add(0,.51,0,[.46,.16,.17],cubePart(ink,0,0,0,.46,.16,.17));
 for(const side of [-1,1]){
  const a=side*.46,d=side<0?.88:.74,h=side<0?1.03:.9;
  const shell=[disc(side<0?0xe34d1b:0xff9226,0,0,0,d*.94,h,d*.94)];
  for(const end of [-1,1])shell.push(disc(ink,0,end*(h/2-.1),0,d,.1,d));
  for(let i=0;i<6;i++){
   const t=i*Math.PI/3;
   shell.push(disc(silver,Math.sin(t)*d*.47,.08,Math.cos(t)*d*.47,.048,h*.65,.048));
  }
  add(a,h*.5,0,[d*.92,h,d*.92],...shell);
  add(a,h+.035,0,[d,.1,d],disc(silver,0,0,0,d+.04,.09,d+.04),disc(0xffe0a0,0,.06,0,d,.09,d));
 }
}
function renderPart(part){
 for(const [shape,color,a,h,b,w,v,d,r=0] of part.details){
  const m=shells[shape];
  if(m.count>=m.instanceMatrix.count)continue;
  m.setColorAt(m.count,paint.setHex(color));
  cursor.position.set(a,h,b);cursor.rotation.set(r,0,0);cursor.scale.set(w,v,d);cursor.updateMatrix();
  stamp(m,cursor.matrix.premultiply(pose.matrix));
 }
}
function renderInstrument(k,a,h,b,rise){
 for(const p of models[k]){
  pose.position.set(a+p.u,h+p.v*rise,b+p.w);pose.rotation.set(0,0,0);pose.scale.set(1,rise,1);pose.updateMatrix();
  renderPart(p);
 }
 cursor.position.set(a,h+.025,b);cursor.rotation.set(-face,0,0);cursor.scale.set(widths[k],.48,1);cursor.updateMatrix();stamp(shade,cursor.matrix);
}
const effects=['Giant','Mini','Turbo','Slow','Rockets','Twin laser','Spread gun','Homing ×5'];
const colors=['#ffe05d','#e7a4ff','#4dff9b','#73cbff','#ff8557','#56baff','#ce94ff','#b77aff'];
const loot=[],collected=new Set(),shots=[],notes=[];
let previousGun=-1,weapon=-1,sizeEffect=-1,paceEffect=-1,gunEnd=0,sizeEnd=0,paceEnd=0,nextShot=0,held=false,scaleNow=1;
function badge(i){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=256;
 const c=canvas.getContext('2d'),color=colors[i];
 c.shadowBlur=17;c.shadowColor=color;c.lineWidth=10;c.strokeStyle=color;c.fillStyle='#181336';
 c.beginPath();c.roundRect(24,21,208,208,54);c.fill();c.stroke();c.shadowBlur=0;
 c.fillStyle=color;c.textAlign='center';c.font='1000 98px system-ui';
 if(i<4)c.fillText(['＋','−','»','«'][i],128,140);
 else{
  c.save();c.translate(128,98);c.rotate(-.65);
  if(i===7){
   for(let j=-2;j<=2;j++){
    const a=36-Math.abs(j)*21,b=j*26;
    c.fillRect(a-44,b-7,46,14);c.beginPath();c.moveTo(a,b-11);c.lineTo(a+20,b);c.lineTo(a,b+11);c.fill();
    c.fillStyle='white';c.fillRect(a-62,b-4,12,8);c.fillStyle=color;
   }
  }else if(i===4){
   c.beginPath();c.moveTo(-38,-22);c.lineTo(24,-22);c.lineTo(72,0);c.lineTo(24,22);c.lineTo(-38,22);c.lineTo(-58,34);c.lineTo(-48,0);c.lineTo(-58,-34);c.fill();
   c.fillStyle='white';c.fillRect(-77,-10,20,20);
  }else if(i===5){
   for(const j of [-17,17])c.fillRect(-65,j-7,130,14);
   c.fillStyle='white';c.fillRect(44,-34,8,68);
  }else for(const j of [-1,0,1]){
   c.beginPath();c.arc(j?0:42,j*39,16,0,Math.PI*2);c.fill();
   c.beginPath();c.moveTo(-58,0);c.lineTo(j?0:42,j*39);c.stroke();
  }
  c.restore();
 }
 c.fillStyle='white';c.font='1000 italic 37px system-ui';c.fillText(['GIANT','MINI','TURBO','SLOW','ROCKET','TWIN','SPREAD','HOMING'][i],128,196,181);
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;
 const m=batch(new T.PlaneGeometry(1.73,1.73),0xffffff,48);
 m.material=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false});m.renderOrder=3;return m;
}
const badges=effects.map((_,i)=>badge(i));
const rings=batch(new T.TorusGeometry(.69,.043,6,32),0xffffff,80);
rings.material=new T.MeshBasicMaterial();
function stock(u,v){
 loot.length=0;
 for(let i=Math.floor(u/2)-4;i<=Math.floor(u/2)+4;i++){
  for(let j=Math.floor(v/4)-2;j<=Math.floor(v/4)+2;j++){
   const id=i+'|'+j;
   if(collected.has(id))continue;
   const k=-j+2*i;
   let type=[4,0,2,7,1,3,5,2,0,6,1,3][(k%12+12)%12];
   // Cycle weapons on the central route so a player cruising straight sees all four.
   if(type>=4&&i===0&&previousGun>=4)type=[7,6,4,5][previousGun-4];
   loot.push({id,type,a:i*16+(k===0?-.59:1.2*Math.sin(k*2.2)),b:j*32-12});
  }
 }
}
function drawLoot(){
 for(const p of loot){
  if((p.type>=4&&weapon>=4)||Math.hypot(p.a-x,p.b-z)>38)continue;
  const h=ground(p.a,p.b);
  pose.position.set(p.a,h+1.14+.12*Math.sin(clock*4+p.b),p.b);
  pose.rotation.set(0,-heading,0);pose.scale.setScalar(1);pose.updateMatrix();
  stamp(badges[p.type],pose.matrix);
  cursor.position.set(p.a,h+.095,p.b);cursor.rotation.set(face,0,0);cursor.scale.setScalar(1+.12*Math.sin(clock*5));cursor.updateMatrix();
  rings.setColorAt(rings.count,paint.set(colors[p.type]));stamp(rings,cursor.matrix);
 }
}
function changeSize(factor){
 scaleNow=factor;
 const shape=bumper.shapes[0];
 shape.halfExtents.set(.52*factor,.34*factor,.6*factor);
 shape.updateConvexPolyhedronRepresentation();shape.updateBoundingSphereRadius();bumper.updateBoundingRadius();bumper.aabbNeedsUpdate=true;
}
function collect(p){
 const k=p.type;
 collected.add(p.id);
 if(k>=4){previousGun=weapon=k;cell=null;gunEnd=elapsed+30;nextShot=0}
 else if(k<2){sizeEffect=k;sizeEnd=elapsed+15;changeSize(k===0?1.68:.63)}
 else{paceEffect=k;paceEnd=elapsed+15}
 notify(effects[k],colors[k]);
}
function notify(label,color){
 const node=document.createElement('span');node.textContent=label;node.style.color=color;
 $('notes').append(node);notes.push({node,end:elapsed+1.05});
 if(notes.length>4)notes.shift().node.remove();
}
function clearEffects(){
 previousGun=sizeEffect=paceEffect=weapon=-1;held=false;changeSize(1);collected.clear();
 loot.length=notes.length=0;$('notes').replaceChildren();$('fire').hidden=true;
 for(const shot of shots)if(shot.mesh)scene.remove(shot.mesh);
 smoke.length=0;recoil=0;
 shots.length=0;mounts.forEach(m=>m.visible=false);
}
function expire(){
 if(elapsed>=gunEnd){weapon=-1;held=false}
 if(sizeEffect>=0&&elapsed>=sizeEnd){sizeEffect=-1;changeSize(1)}
 if(elapsed>=paceEnd)paceEffect=-1;
 while(notes.length&&notes[0].end<=elapsed)notes.shift().node.remove();
}
function powerHUD(){
 const chips=[];
 for(const [k,end] of [[weapon,gunEnd],[sizeEffect,sizeEnd],[paceEffect,paceEnd]]){
  if(k>=0)chips.push('<span style="color:'+colors[k]+'">'+effects[k]+' '+Math.ceil(end-elapsed)+'s</span>');
 }
 const html=chips.join('');
 if($('boosts').dataset.content!==html){$('boosts').innerHTML=html;$('boosts').dataset.content=html}
 const label=weapon===7&&elapsed<nextShot?Math.ceil(nextShot-elapsed)+'s':'FIRE';
 if($('fire').textContent!==label)$('fire').textContent=label;
 $('fire').hidden=weapon<4;
 if(weapon>=4)$('fire').style.setProperty('--accent',colors[weapon]);
 mounts.forEach((m,i)=>m.visible=weapon===i+4);
}
const mounts=Array.from({length:4},(_,i)=>{
 const m=new T.Group();truck.add(m);m.visible=false;
 box(0,1.82,0,i===1?2.32:i===3?1.84:.95,.19,.67,ink,.04,m);
 for(const dir of (i===0?[0]:i===1?[-1,1]:i===3?[-2,-1,0,1,2]:[-1,0,1])){
  const radius=[.29,.159,.14,.157][i];
  const tube=part(m,new T.CylinderGeometry(radius,radius,1.42,12),i===0?0x414356:i===3?0x8a39ee:chrome,dir*(i===1?1.1:.37),2,.28);
  tube.rotation.x=face;
  box(dir*(i===1?1.1:.37),2,.92,radius*2,radius*2,.18,colors[i+4],.04,m,false);
 }
 return m;
});
// Projectiles retain the launch heading. Swept tests prevent tunnelling on slower phones.
const depths=[.28,.24,.33,.54,.24,.58,.24,.35,.28,.81,.46];
function contact(o,from,dir,limit,radius){
 let near=0,far=limit;
 for(const [d,v,r] of [[o.a-from.x,dir.x,widths[o.type]+radius],[o.b-from.z,dir.z,Math.max(depths[o.type],o.type===1||o.type===2?.55:.35)+radius]]){
  if(Math.abs(v)<1e-6){if(Math.abs(d)>r)return Infinity;continue}
  const a=(d-r)/v,b=(d+r)/v;
  near=Math.max(near,Math.min(a,b));far=Math.min(far,Math.max(a,b));
  if(near>far)return Infinity;
 }
 return near;
}
const smoke=[],rocketTemplate=new T.Group();
for(const [at,r1,r2,length,color] of [[0,.143,.143,.86,0xeaf1ff],[.62,0,.15,.4,0xff3e27],[-.39,.175,.175,.14,0x28354a],[-.6,.12,.02,.4,0xffc038]]){
 const m=part(rocketTemplate,new T.CylinderGeometry(r1,r2,length,16),color,0,0,at,at>-.5);
 m.rotation.x=face;
}
for(let i=0;i<4;i++){
 const a=i*face;
 box(.15*Math.cos(a),.15*Math.sin(a),-.23,.24,.043,.32,red,0,rocketTemplate).rotation.z=a;
}
function muzzle(offset=0){
 const s=Math.sin(heading),c=Math.cos(heading);
 return new T.Vector3(x+(s*.49+c*offset)*scaleNow,y+.96*scaleNow,z+(-c*.49+s*offset)*scaleNow);
}
const miniTemplate=rocketTemplate.clone();
miniTemplate.scale.set(.81,.81,.81);
miniTemplate.children.forEach((m,i)=>{
 m.material=new T.MeshBasicMaterial({color:[0xa235ff,0xf6caff,0x55218f,0xffafff][i]??0x7020df});
});
function volley(){
 const s=Math.sin(heading),c=Math.cos(heading),locks=[];
 for(const o of targets){
  const a=o.type===8?clamp(x,o.a-9.8,o.a+9.8):o.a;
  const dx=a-x,dz=o.b-z,forward=dx*s-dz*c,side=dx*c+dz*s;
  if(forward<.5||Math.hypot(dx,dz)>40)continue;
  locks.push({id:o.id,a,b:o.b,side,rank:forward+Math.abs(side)*2});
 }
 // Keep stable target IDs across scenery refreshes. Sort launch tubes left to right.
 const chosen=locks.sort((a,b)=>a.rank-b.rank).slice(0,5).sort((a,b)=>a.side-b.side);
 for(let i=0;i<5;i++){
  const lane=i-2,lock=chosen[i-Math.floor((5-chosen.length)/2)];
  const p=launch(7,heading+lane*.14,lane*.17);
  if(!lock)continue;
  const length=Math.hypot(lock.a-p.pos.x,lock.b-p.pos.z);
  const bend=Math.min(6,length*.32);
  p.lock=lock.id;p.origin=p.pos.clone();
  p.via=p.pos.clone().add(new T.Vector3((s+c*lane*.51)*bend,Math.min(length*.32,2.2+Math.abs(lane)*.36),(-c+s*lane*.51)*bend));
  p.duration=Math.max(.025,length/33);
 }
}
function guide(p){
 const target=targets.find(o=>o.id===p.lock);
 if(!target){p.lock=null;p.dir.y=0;p.dir.normalize();return false}
 const t=clamp((elapsed-p.start)/p.duration);
 const end=new T.Vector3(target.type===8?clamp(p.origin.x,target.a-9.8,target.a+9.8):target.a,
  ground(target.a,target.b)+heights[target.type]*.52,target.b);
 // Loft each missile above intervening scenery and descend onto its own lock.
 const next=p.origin.clone().lerp(p.via,t).lerp(p.via.clone().lerp(end,t),t);
 const delta=next.clone().sub(p.pos),distance=delta.length();
 if(distance>.0001){
  p.dir.copy(delta).normalize();
  p.mesh.lookAt(next);
  trail(p,distance);
  p.travel+=distance;p.pos.copy(next);p.mesh.position.copy(next);
 }
 p.last=elapsed;
 if(t>=1){
  p.dir.y=0;p.dir.normalize();
  destroy(target,p.dir,end.x);
  scene.remove(p.mesh);shots.splice(shots.indexOf(p),1);
 }
 return true;
}
function trail(p,distance){
 const mini=p.kind===7;
 for(;p.trail<=p.travel+distance;p.trail+=mini?.23:.34){
  const at=p.pos.clone().addScaledVector(p.dir,p.trail-p.travel);
  smoke.push({at,born:elapsed-(p.travel+distance-p.trail)/(mini?33:46),seed:Math.random(),mini});
 }
}
function launch(kind,angle,offset=0){
 const dir=new T.Vector3(Math.sin(angle),0,-Math.cos(angle));
 const pos=muzzle(offset),mesh=kind===4?rocketTemplate.clone():kind===7?miniTemplate.clone():null;
 if(mesh){mesh.position.copy(pos);mesh.lookAt(pos.clone().add(dir));scene.add(mesh)}
 shots.push({kind,mesh,pos,dir,start:elapsed,last:elapsed,travel:0,trail:0});
 return shots[shots.length-1];
}
// Test the full distance travelled since the previous frame, including the
// luminous edge of each shot. Piercing pulses visit every crossed target.
function updateShots(){
 for(let i=shots.length-1;i>=0;i--){
  const p=shots[i],rocket=p.kind===4,pulse=p.kind===5;
  if(p.lock&&guide(p))continue;
  const limit=rocket?43:pulse?41:38;
  const radius=rocket?.38:pulse?.48:.54;
  let distance=Math.min(limit-p.travel,(elapsed-p.last)*(rocket?46:pulse?49:35)),hit=null;
  p.last=elapsed;
  for(let j=targets.length-1;j>=0;j--){
   const o=targets[j],t=contact(o,p.pos,p.dir,distance,radius);
   if(t>distance)continue;
   if(pulse)destroy(o,p.dir,p.pos.x+t*p.dir.x);
   else{distance=t;hit=o}
  }
  if(rocket||p.kind===7)trail(p,distance);
  p.pos.addScaledVector(p.dir,distance);p.travel+=distance;
  if(p.mesh)p.mesh.position.copy(p.pos);
  if(hit||p.travel>=limit-.001){
   if(p.mesh)scene.remove(p.mesh);
   shots.splice(i,1);
   if(rocket){
    for(const o of targets.slice()){
     if(Math.hypot(Math.max(0,Math.abs(o.a-p.pos.x)-widths[o.type]),Math.max(0,Math.abs(o.b-p.pos.z)-depths[o.type]))<5.5)destroy(o,p.dir,p.pos.x);
    }
   }else if(hit)destroy(hit,p.dir,p.pos.x);
  }
 }
}
function zap(k){
 if(!sound||!ctx||ctx.state!=='running')return;
 const n=ctx.currentTime,osc=ctx.createOscillator(),g=ctx.createGain();
 const duration=[.38,.17,.24,.48][k-4];
 osc.type=k===5?'sine':'triangle';
 osc.frequency.setValueAtTime([270,1370,920,530][k-4],n);
 osc.frequency.exponentialRampToValueAtTime([42,290,125,92][k-4],n+duration);
 g.gain.setValueAtTime(.105,n);g.gain.exponentialRampToValueAtTime(.0001,n+duration);
 osc.connect(g).connect(ctx.destination);osc.start(n);osc.stop(n+duration);
}
function shoot(){
 if(mode!=='run'||weapon<4||elapsed<nextShot||elapsed>=gunEnd)return;
 nextShot=elapsed+[.78,.22,.37,3][weapon-4];zap(weapon);
 if(weapon===7)volley();
 else if(weapon===5){for(const side of [-1,1])launch(5,heading,side*.51)}
 else if(weapon===4)launch(4,heading);
 else for(const offset of [-.22,0,.22])launch(6,heading+offset);
}
$('fire').onpointerdown=e=>{
 if(weapon<4)return;
 e.preventDefault();$('fire').setPointerCapture(e.pointerId);held=true;shoot();
};
$('fire').onlostpointercapture=$('fire').onpointercancel=$('fire').onpointerup=()=>held=false;
$('fire').onclick=e=>{if(e.detail===0)shoot()};
function drawBody(type,a,h,b,q,angle=0,rise=1,fragment=-1){
 pose.position.set(a,h,b);
 if(q)pose.quaternion.copy(q);else pose.rotation.set(0,angle,0);
 pose.scale.set(1,rise,1);pose.updateMatrix();
 if(type===0)stamp(bricks,pose.matrix);
 if(type===8){
  for(let j=0;j<2;j++)for(let i=-1;i<=1;i++)detail(bricks,i*.667+(j-.5)*.09,(j-.5)*.367,0);
 }
 if(type===1&&fragment===9){
  detail(legs,0,0,0);detail(feet,0,-.66,0);
 }else if(type===1&&fragment>=0){
  detail(panel,0,0,0);
  detail(scraps[fragment],0,0,.058);
  detail(scraps[fragment+2-2*(fragment%3)],0,0,-.058,0,Math.PI);
 }else if(type===1){
  detail(metal,0,.26,0);
  for(const side of [-1,1]){
   detail(tags,0,.26,.058*side,0,side<0?Math.PI:0);
   detail(legs,side*.54,-.32,0);
   detail(feet,side*.54,-.98,0);
   for(const v of [-.49,1.01])detail(studs,side*.54,v,.066*side);
  }
 }
 if(models[type])renderPart(models[type][fragment]);
 if(type===3&&fragment>=0){
  if(fragment<10){
   const side=fragment<5?-1:1;
   detail(barrelPanel,0,0,0);detail(rib,0,-.025*side,0);detail(band,0,-.14*side,0);
  }else{
   detail(lid,0,0,0);detail(hoop,0,0,0);
   if(fragment===11)detail(cap,.31,.055,0);
  }
 }else if(type===3){
  detail(drum,0,0,0);detail(cap,.31,.74,0);
  for(const side of [-1,1]){
   detail(hoop,0,.68*side,0);detail(hoop,0,.33*side,0);
   detail(stripe,0,.215*side,0);
  }
 }
 const floor=ground(a,b);
 const w=fragment>=0?.39:[.45,1,.78,.76,0,0,0,0,1.02][type];
 cursor.position.set(a,floor+.025,b);
 cursor.rotation.set(-Math.PI/2,0,angle);
 cursor.scale.set(w,w*.72,1);cursor.updateMatrix();stamp(shade,cursor.matrix);
}
let cell;
function populate(){
 const spacing=8,u=Math.round(x/spacing),v=Math.round(z/spacing);
 if(cell===u+','+v)return;
 cell=u+','+v;targets.length=0;stock(u,v);
 for(let i=u-6;i<=u+6;i++)for(let j=v-6;j<=v+6;j++){
  const id=i+','+j;
  if(taken.has(id)||(!i&&!j))continue;
  const hash=k=>Math.abs(Math.sin(i*42.135+j*12.716+k)*8931.53)%1;
  const full=Math.abs(j)%11===9;
  if(full&&Math.abs(i)===1)continue;
  const first=i===0&&j<0&&j>=-8;
  const type=full&&i===0?8:i===0&&j===-5?9:i===0&&j===-7?10:first?[4,3,1,2,5,0,6,7][-j-1]:[0,1,2,3,4,5,6,7,9,10][Math.floor(hash(3)*10)];
  const shift=j<=0&&j>=-4?0:2.85*Math.sin(j*1.73);
  const a=type===8?0:first?[.6,1.4,-1.35,.55,.68,0,-1,1,0,-.46,.48][type]:i*spacing+shift+hash(1)*2.7-1.35;
  const b=j*spacing+(first||type===8?0:hash(2)*3.6-1.8);
  // Wall and sign widths follow X, across the entire Z-aligned course.
  targets.push({id,type,a,b,angle:type===3?hash(4)*Math.PI:0});
 }
}
// Instanced camera-facing quads. instanceMatrix packs centre, size, age,
// and the previous world position for motion streaks.
const blasts=[];
const glowLight=new T.PointLight(0xff8a29,0,7,1.6);
scene.add(glowLight);
const grain=new T.DataTexture(Uint8Array.from({length:128*128},()=>Math.random()*256),128,128,T.RedFormat);
grain.wrapS=grain.wrapT=T.RepeatWrapping;
grain.magFilter=grain.minFilter=T.LinearFilter;grain.needsUpdate=true;
function plume(limit,order,additive,body){
 const material=new T.ShaderMaterial({
  uniforms:{grain:{value:grain}},transparent:true,depthWrite:false,
  blending:additive?T.AdditiveBlending:T.NormalBlending,
  vertexShader:`
  varying vec2 v; varying vec3 data;
  void main(){
    v=position.xy*2.;
    vec4 center=viewMatrix*vec4(instanceMatrix[3].xyz,1.);
    vec2 size=instanceMatrix[0].xy;
    data=instanceMatrix[2].xyz;
    if(size.y<0.){
      vec4 tail=viewMatrix*vec4(instanceMatrix[1].xyz,1.);
      vec2 dir=center.xy-tail.xy*(center.z/tail.z);
      vec2 normal=normalize(vec2(-dir.y,dir.x)+vec2(.00001));
      center=mix(tail,center,uv.x);
      center.xy+=normal*size.x*v.y;
    }else center.xy+=v*size;
    gl_Position=projectionMatrix*center;
  }`,
  fragmentShader:`
  uniform sampler2D grain;
  varying vec2 v; varying vec3 data;
  void main(){
    float age=data.x, seed=data.y, strength=data.z;
    ${body}
  }`
 });
 const mesh=new T.InstancedMesh(new T.PlaneGeometry(),material,limit);
 mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
 mesh.renderOrder=order;mesh.frustumCulled=false;mesh.count=0;scene.add(mesh);
 return mesh;
}
const fire=plume(144,5,false,`
 vec2 uv=v*.038+vec2(seed,age*.055);
 float noise=.57*texture2D(grain,uv).r+.29*texture2D(grain,uv*2.6).r+.14*texture2D(grain,uv*6.3).r;
 float heat=1.-length(v)*1.14+(noise-.5)*.96-age*.34;
 float alpha=smoothstep(.0,.22,heat)*(1.-smoothstep(.38,1.,age));
 vec3 color=mix(vec3(.73,.045,.013),vec3(1.,.43,.025),smoothstep(.09,.36,heat));
 color=mix(color,vec3(1.,.97,.58),smoothstep(.38,.85,heat-age*.27));
 gl_FragColor=vec4(color,alpha*strength);
`);
const haze=plume(80,4,false,`
 vec2 uv=v*.046+vec2(seed,age*.06);
 float n=texture2D(grain,uv).r*.62+texture2D(grain,uv*3.2).r*.38;
 float a=1.-smoothstep(.24,.95,length(v)+(n-.5)*.52);
 gl_FragColor=vec4(mix(vec3(.22,.13,.3),vec3(.96,.45,.23),n*(1.-age)),a*sin(age*3.14159)*.38);
`);
const glow=plume(384,6,true,`
 float r=dot(v,v);
 float a=max(0.,1.-r);
 gl_FragColor=vec4(mix(vec3(1.,.19,.026),vec3(1.,.83,.39),exp(-r*10.)*(1.-age)),a*a*a*strength);
`);
const streak=plume(720,7,true,`
 float along=v.x*.5+.5;
 float a=(1.-abs(v.y))*along;
 vec3 hot=mix(vec3(1.,.19,.014),vec3(1.,.97,.61),a*a);
 gl_FragColor=vec4(hot,(a*1.7+pow(a,5.)*1.8)*strength);
`);
const exhaust=plume(640,4,false,`
 vec2 uv=v*.032+vec2(seed,age*.055);
 float n=.67*texture2D(grain,uv).r+.33*texture2D(grain,uv*3.).r;
 float a=1.-smoothstep(.19,.97,length(v)+(n-.5)*.7);
 vec3 c=mix(vec3(.42,.37,.61),vec3(1.,.97,.89),n+.12-v.y*.22);
 if(strength<0.)c=mix(vec3(.45,.025,1.),vec3(1.,.77,1.),n*n);
 gl_FragColor=vec4(c,a*abs(strength));
`);
const beams=plume(16,9,true,`
 float d=length(vec2(v.y,max(0.,abs(v.x)-.68)*3.125));
 vec3 blue=vec3(.015,.24,1.)*(1.-smoothstep(.1,1.,d));
 blue+=vec3(.08,.44,1.)*(1.-smoothstep(.1,.48,d));
 blue+=vec3(.65,.96,1.)*(1.-smoothstep(.03,.18,d));
 gl_FragColor=vec4(blue,strength);
`);
const orbs=plume(32,8,true,`
 float r=length(v);
 float angle=atan(v.y,v.x);
 float noise=texture2D(grain,v*.054+seed+age*.7).r;
 float arc=abs(r-.42-.045*sin(angle*7.+age*21.)-.17*(noise-.5));
 float energy=exp(-38.*arc)+exp(-r*r*19.);
 vec3 c=vec3(.49,.08,1.)*exp(-r*r*3.9)*1.5+vec3(.19,.78,1.)*energy*2.;
 c+=vec3(1.,.96,1.)*exp(-r*r*43.);
 gl_FragColor=vec4(c,1.-smoothstep(.68,1.,r));
`);
function drawWeapons(){
 for(const m of [exhaust,beams,orbs])m.count=0;
 for(let i=smoke.length-1;i>=0;i--){
  const {at,seed,born,mini}=smoke[i],age=(elapsed-born)/(mini?.48:1.24);
  if(age>1){smoke.splice(i,1);continue}
  const r=(mini?.16+age*.23:.22+age*.8)*(.74+.5*seed);
  const fade=(1-age)*.61*clamp((cam.position.distanceTo(at)-3)/4);
  emit(exhaust,at.x+age*(seed-.5),at.y+age*(.52+seed*.55),at.z,r,r,age,seed,mini?-1.65*fade:fade);
 }
 for(const shot of shots){
  const {pos:p,dir:d}=shot;
  if(shot.kind===7)emit(orbs,p.x-d.x*.38,p.y-d.y*.38,p.z-d.z*.38,.27,.27,elapsed-shot.start,d.x,1);
  else if(shot.kind===5){
   const length=Math.min(3.25,shot.travel);
   if(length>.01)emit(beams,p.x-d.x*length,p.y,p.z-d.z*length,.48,-1,0,0,1,p.x,p.y,p.z);
  }else if(shot.kind===6)emit(orbs,p.x,p.y,p.z,.68,.68,elapsed-shot.start,d.x,1);
  else{
   emit(glow,p.x-d.x*.5,p.y,p.z-d.z*.5,.62,.62,0,0,1.4);
   emit(streak,p.x,p.y,p.z,.14,-1,0,0,1.8,p.x-d.x*1.9,p.y,p.z-d.z*1.9);
  }
 }
 for(const m of [exhaust,beams,orbs,glow,streak])if(m.count)m.instanceMatrix.needsUpdate=true;
}
function emit(m,a,h,b,w,l,t,seed,power,u=0,v=0,r=0){
 if(m.count>=m.instanceMatrix.count)return;
 const arr=m.instanceMatrix.array,i=m.count++*16;
 arr[i]=w;arr[i+1]=l;arr[i+4]=u;arr[i+5]=v;arr[i+6]=r;
 arr[i+8]=t;arr[i+9]=seed;arr[i+10]=power;
 arr[i+12]=a;arr[i+13]=h;arr[i+14]=b;
}
let sound=store.get('sound',true);
function soundIcon(){
 $('sound').setAttribute('aria-pressed',String(sound));
 $('sound').setAttribute('aria-label',sound?'Mute sounds':'Enable sounds');
 $('waves').setAttribute('d',sound?'M15 8Q19 12 15 16M18 5Q25 12 18 19':'M16 9L22 15M16 15L22 9');
}
$('sound').onclick=()=>{sound=!sound;store.set('sound',sound);soundIcon()};
soundIcon();
function boom(scale){
 if(!sound||!ctx||ctx.state!=='running')return;
 const now=ctx.currentTime,duration=.22+.19*scale;
 const gain=ctx.createGain(),sub=ctx.createOscillator();
 sub.frequency.setValueAtTime(154,now);sub.frequency.exponentialRampToValueAtTime(36,now+duration);
 gain.gain.setValueAtTime(.2*scale,now);gain.gain.exponentialRampToValueAtTime(.0001,now+duration);
 sub.connect(gain).connect(ctx.destination);sub.start();sub.stop(now+duration);
 const noise=ctx.createBufferSource(),filter=ctx.createBiquadFilter();
 const buf=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate);
 const samples=buf.getChannelData(0);
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
 noise.buffer=buf;filter.frequency.setValueAtTime(6200,now);
 filter.frequency.exponentialRampToValueAtTime(240,now+duration*.75);
 noise.connect(filter).connect(gain);noise.start();
 if(scale>1.2){
  // A delayed low rumble and separate quick crackles for the barrel's secondary bursts.
  for(const offset of [.105,.183,.23,.315,.407]){
   const at=now+offset,rumble=offset===.105;
   const voice=ctx.createBufferSource(),eq=ctx.createBiquadFilter(),amp=ctx.createGain();
   voice.buffer=buf;eq.type=rumble?'lowpass':'bandpass';
   eq.frequency.value=rumble?170:900+Math.random()*2300;
   amp.gain.setValueAtTime(rumble?.42:.11,at);
   amp.gain.exponentialRampToValueAtTime(.0001,at+(rumble?.5:.07));
   voice.connect(eq).connect(amp).connect(ctx.destination);voice.start(at);
  }
 }
}
function explode(o,a){
 const scale=[1,.8,.72,1.55,.91,1.1,.94,1,1.2,.96,.87][o.type];
 const particles=[];
 for(let i=0;i<(o.type===3?124:75);i++){
  const a=Math.random()*Math.PI*2,v=1.7+Math.random()*7;
  particles.push([Math.sin(a)*v,Math.random()*(i%4===0?12:7)+.4,Math.cos(a)*v,.35+Math.random()*.65,Math.random()]);
 }
 blasts.push({a,b:o.b,h:ground(a,o.b)+Math.min(1,heights[o.type]*.5),age:0,scale,particles,yaw:heading});
 boom(scale);
 if(o.type===3)for(const p of debris){
  const a=p.position.x-o.a,b=p.position.z-o.b,r=Math.hypot(a,b);
  if(!p.world||r>4.5)continue;
  const impulse=1-r/4.5;
  p.wakeUp();p.velocity.y+=impulse*4;
  p.velocity.x+=a*impulse*4;p.velocity.z+=b*impulse*4;
 }
}
function drawBlasts(dt){
 const batches=[fire,glow,streak,haze];
 for(const m of batches)m.count=0;
 for(const pulse of mat.uniforms.pulses.value)pulse.w=0;
 glowLight.intensity=0;
 for(let k=blasts.length-1;k>=0;k--){
  const e=blasts[k],t=e.age,s=e.scale,big=s>1.2;
  e.age+=Math.min(.1,dt);
  if(t>1.22){blasts.splice(k,1);continue}
  // Light the truck and wreckage, and wrap the shock front over the actual hills.
  const light=s*13*Math.exp(-t*7)*(1+.15*Math.cos(t*65));
  if(light>glowLight.intensity){
   glowLight.position.set(e.a,e.h+1.2,e.b);glowLight.intensity=light;
  }
  if(t<.56&&blasts.length-k<=3)mat.uniforms.pulses.value[blasts.length-k-1].set(e.a,e.b,t,s);
  if(t<.32){
   const w=s*(1.1+3*t);
   emit(glow,e.a,e.h+.16,e.b,w,w,t,0,1.15*Math.exp(-9*t));
   emit(glow,e.a,e.h+.16,e.b,w*1.65,.085,t,0,1.2*Math.exp(-15*t));
  }
  e.particles.forEach(([u,v,w,life,seed],i)=>{
   // A fan of rising lobes followed by two smaller delayed bursts on barrels.
   if(i<(big?21:11)){
    const delay=i<11?i*.006:i<16?.125:.215;
    const age=(t-delay)/(.34+life*.14);
    if(age<0||age>1)return;
    const side=i<11?0:(i<16?-1:1);
    const radius=(side?.76:1)*s*(.27+.39*Math.sin(Math.PI*Math.pow(age,.65)))*(1-age*.38);
    const spread=s*(.018+.09*age);
    const a=e.a+u*spread+side*1.18*Math.cos(e.yaw);
    const b=e.b+w*spread+side*1.18*Math.sin(e.yaw);
    const h=e.h+v*.038*s+age*(.63+v*.1)+Math.abs(side)*.28;
    emit(fire,a,h,b,radius,radius*1.1,age,seed,.96);
    emit(glow,a,h,b,radius*1.72,radius*1.72,age,seed,.21*(1-age));
    return;
   }
   if(i<29){
    const age=(t-.095)/1.1;
    if(age<=0||age>1||i<21)return;
    const size=s*(.27+.48*age);
    emit(haze,e.a+u*s*.14*age,e.h+.35+age*(1.6+v*.16),e.b+w*s*.14*age,size,size,age,seed,1);
    return;
   }
   // Project both ends of each ballistic trail so it follows the camera during turns.
   const age=t-(i%5)*.016;
   if(age<0||age>life)return;
   const tail=Math.max(0,age-.139*(1-age/life)-.014);
   const f=s*(1-Math.exp(-2.9*age))*.39,g=s*(1-Math.exp(-2.9*tail))*.39;
   const h=e.h+v*age-8.3*age*age;
   if(h<e.h-.6)return;
   const fade=1-age/life;
   const a=e.a+u*f,b=e.b+w*f;
   emit(streak,a,h,b,.014+.024*fade,-1,age,seed,fade*1.5,
    e.a+u*g,e.h+v*tail-8.3*tail*tail,e.b+w*g);
   if(i%3===0)emit(glow,a,h,b,.105,.105,age,seed,fade*.8);
  });
 }
 for(const m of batches)if(m.count)m.instanceMatrix.needsUpdate=true;
}
// Solve collisions in metres above the moving sound surface. The ground
// offset is reapplied when drawing, so a new mic sample cannot launch a pile.
const world=new World({gravity:new Vec3(0,-16,0),allowSleep:true});
world.broadphase=new SAPBroadphase(world);
world.solver.iterations=6;
world.defaultContactMaterial.friction=.52;
world.defaultContactMaterial.restitution=.14;
const floorBody=new Body({mass:0,shape:new Plane()});
floorBody.quaternion.setFromEuler(-Math.PI/2,0,0);world.addBody(floorBody);
const bumper=new Body({type:Body.KINEMATIC,shape:new Box(new Vec3(.52,.34,.6))});
world.addBody(bumper);
let impact=0;
bumper.addEventListener('collide',e=>{
 const v=Math.abs(e.contact.getImpactVelocityAlongNormal());
 if(v>1.3)impact=Math.max(impact,Math.min(.3,v*.023));
});
function drop(type,a,h,b,angle,fragment=-1){
 const body=new Body({mass:models[type] ? .65 : [2.8,fragment===9?.8:.32,1.3,.38,0,0,0,0,9][type],position:new Vec3(a,h,b),linearDamping:.18,angularDamping:.32,sleepSpeedLimit:.22,sleepTimeLimit:.55});
 function boxShape(w,v,d,offset=0){body.addShape(new Box(new Vec3(w/2,v/2,d/2)),new Vec3(0,offset,0))}
 if(type===8)boxShape(1.99,.72,.49);
 if(type===0)boxShape(.665,.36,.49);
 if(type===1){
  if(fragment===9){boxShape(.085,1.3,.1);boxShape(.34,.14,.87,-.66)}
  else boxShape(.505,.575,.11);
 }
 if(models[type])boxShape(...models[type][fragment].size);
 if(type===3){
  if(fragment<10)boxShape(.54,.64,.105);
  else boxShape(.91,.07,.91);
 }
 body.quaternion.setFromEuler(0,angle,0);
 const f=Math.sign(speed)||1,s=shotDirection?.x??Math.sin(heading)*f,c=shotDirection?.z??-Math.cos(heading)*f;
 // Let distant hits visibly break apart before suspending their physics.
 body.parkAfter=shotDirection?elapsed+.85:elapsed;
 const side=clamp((a-impactX)*(-c)+(b-impactZ)*s,-2.8,2.8);
 const kick=(shotDirection?13:Math.abs(speed))*Math.max(.1,1-Math.abs(side)*.56);
 body.velocity.set(s*kick*.52-c*side*1.55,kick*(type?.16:.27),c*kick*.52+s*side*1.55);
 body.angularVelocity.set(c*kick*.76,side*2,-s*kick*.76);
 if(type===0&&shotDirection){
  // Kick the entire wall apart, even far from the point of impact.
  body.velocity.x+=Math.sign(a-impactX||1)*(2+Math.random()*4);
  body.velocity.z+=(Math.random()-.5)*7;
  body.velocity.y+=2+Math.random()*4;
  body.angularVelocity.z=(Math.random()-.5)*18;
 }
 if(fragment>=0){
  const spread=type===1&&fragment===9?.24:1;
  body.velocity.x+=(Math.random()-.5)*3*spread;
  body.velocity.z+=(Math.random()-.5)*2*spread;
  body.velocity.y+=Math.random()*1.7*spread;
  body.angularVelocity.z+=(Math.random()-.5)*13*spread;
  if(type===3&&fragment<10){
   const burst=2+Math.random()*3;
   body.velocity.x+=Math.sin(angle)*burst;body.velocity.z+=Math.cos(angle)*burst;
   body.angularVelocity.y+=(Math.random()-.5)*18;
  }
  body.fragment=fragment;
 }
 body.kind=type;world.addBody(body);debris.push(body);
}
function wall(o,fn){
 if(o.type===8){
  // Weapon hits release all 120 bricks. Ramming frees individual bricks near the truck.
  for(let row=0;row<2;row++)for(let col=0;col<10;col++){
   const a=o.a+(col-4.5)*2.001,h=.3635+row*.734;
   if(fn===drop&&(shotDirection||Math.abs(a-impactX)<1.86)){
    for(let j=0;j<2;j++)for(let i=-1;i<=1;i++)drop(0,a+i*.667+(j-.5)*.09,h+(j-.5)*.367,o.b,0);
   }else fn(8,a,h,o.b,0);
  }
  return;
 }
 for(let j=0;j<4;j++)for(let i=0;i<5;i++){
  const l=(i-2+(j%2-.5)*.46)*.68;
  fn(0,o.a+l*Math.cos(o.angle),.18+j*.367,o.b-l*Math.sin(o.angle),o.angle);
 }
}
let impactX=0,impactZ=0,shotDirection=null;
function destroy(o,direction=null,hitX=o.a){
 if(taken.has(o.id))return;
 const index=targets.indexOf(o);
 if(index<0)return;
 targets.splice(index,1);
 shotDirection=direction;
 impactX=direction?clamp(hitX,o.a-widths[o.type],o.a+widths[o.type]):x;
 impactZ=direction?o.b:z;
 taken.add(o.id);score+=values[o.type];counts[o.type]++;
 notify(names[o.type]+' +'+values[o.type],'#ffed83');
 if(o.type===0||o.type===8)wall(o,drop);
 else if(models[o.type]){
  models[o.type].forEach((p,i)=>drop(o.type,o.a+p.u,p.v,o.b+p.w,0,i));
 }
 else if(o.type===1){
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
   drop(1,o.a+(i-1)*.51,1.31+(j-1)*1.75/3,o.b,0,j*3+i);
  }
  for(const side of [-1,1])drop(1,o.a+side*.54,.73,o.b+.14,0,9);
 }else{
  for(let i=0;i<10;i++){
   const angle=o.angle+i*2*Math.PI/5;
   drop(3,o.a+.505*Math.sin(angle),i<5?.365:1.055,o.b+.505*Math.cos(angle),angle,i);
  }
  drop(3,o.a,.04,o.b,o.angle,10);drop(3,o.a,1.38,o.b,o.angle,11);
 }
 // One blast per destroyed target, including rocket splash and piercing shots.
 if(direction||o.type===3)explode(o,o.type===0||o.type===8?impactX:o.a);
 shotDirection=null;
 if(!direction)speed*=1-([.36,.22,.14,.27,.15,.21,.18,.19,.4,.17,.16][o.type]/scaleNow);
}
function simulateDebris(dt,s,c){
 // Park distant bodies without discarding their position or orientation.
 for(const p of debris){
  const d=(p.position.x-x)**2+(p.position.z-z)**2;
  if(d>17*17&&p.world&&elapsed>=p.parkAfter){p.sleep();world.removeBody(p)}
  else if(d<13*13&&!p.world){world.addBody(p);p.wakeUp()}
 }
 if(world.bodies.length===2||dt<.00001)return;
 bumper.position.set(x-s*speed*dt,Math.max(0,y-ground(x,z))+.37*scaleNow,z+c*speed*dt);
 bumper.velocity.set(s*speed,0,-c*speed);
 bumper.quaternion.setFromEuler(0,-heading,0);bumper.aabbNeedsUpdate=true;
 impact=0;world.step(dt);
 if(impact){speed*=1-impact;vy=Math.max(vy,impact*4)}
}
function drawTargets(intro){
 for(const m of pieces)m.count=0;
 const s=Math.sin(heading),c=Math.cos(heading);
 if(!intro)drawLoot();
 if(!intro)for(const o of targets){
  const {a,b,type,angle}=o,ax=a-x,bz=b-z;
  const ahead=ax*s-bz*c;
  if(ahead< -2-widths[type]*Math.abs(s)||ahead>43||Math.abs(ax*c+bz*s)>(ahead+11)*cam.aspect*.68+widths[type]+1)continue;
  const h=ground(a,b),rise=clamp((43-ahead)*.25);
  if(models[type])renderInstrument(type,a,h,b,rise);
  else if(!type||type===8)wall(o,(k,u,v,w,r)=>drawBody(k,u,h+v*rise,w,null,r,rise));
  else drawBody(type,a,h+[0,1.05,.43,.71][type]*rise,b,null,angle,rise);
 }
 if(!intro)for(const p of debris){
  const {x:a,y:h,z:b}=p.position;
  const ahead=(a-x)*s-(b-z)*c;
  if(ahead< -3||ahead>43||Math.abs((a-x)*c+(b-z)*s)>(ahead+11)*cam.aspect*.68+2)continue;
  drawBody(p.kind,a,ground(a,b)+h,b,p.quaternion,0,1,p.fragment);
 }
 for(const m of pieces){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
}
let recoil=0;
function drive(dt){
 phase+=dt*12;
 while(phase>=1){phase--;addSpectrum()}
 turn+=((Math.abs(dx)<.05?0:dx)*1.95-turn)*(1-Math.exp(-dt*11));
 heading+=turn*dt;
 const s=Math.sin(heading),c=Math.cos(heading);
 const slope=ground(x+s*.5,z-c*.5)-ground(x-s*.5,z+c*.5);
 const desired=(paceEffect===2?1.55:paceEffect===3?.57:1)*(dy>0?10-17*dy:10-4*dy)*(1-.14*loud-.34*clamp(Math.abs(slope)));
 if(recoil>0){recoil-=dt;speed*=Math.exp(-dt*2.2)}else speed+=(desired-speed)*(1-Math.exp(-dt*7));
 x+=s*speed*dt;z-=c*speed*dt;
 const h=ground(x,z);
 vy-=19*dt;y+=vy*dt;
 if(y<=h){vy=clamp(vy+(h-y)/dt,-5,5);y=h}
 camY+=(y-camY)*(1-Math.exp(-dt*8));
 truck.rotation.set(clamp(slope*.48,-.45,.45),Math.PI-heading,clamp((ground(x-c*.6,z-s*.6)-ground(x+c*.6,z+s*.6))*.28-turn*.05,-.4,.4),'YXZ');
 for(const wheel of wheels)wheel.rotation.x-=dt*speed/(.22*scaleNow);
 populate();
 for(let i=loot.length-1;i>=0;i--){
  const p=loot[i];
  if(p.type>=4&&weapon>=4)continue;
  if(Math.hypot(x-p.a,z-p.b)<.86+.58*scaleNow){collect(p);loot.splice(i,1)}
 }
 for(let i=targets.length-1;i>=0;i--){
  const o=targets[i],a=Math.abs(x-o.a),b=Math.abs(z-o.b);
  const reach=.54*scaleNow;
  const depth=depths[o.type];
  if(a>widths[o.type]+reach||b>depth+reach)continue;
  if(y>=ground(x,o.b)+heights[o.type])continue;
  if(sizeEffect===1&&widths[o.type]>=1){
   const px=widths[o.type]+reach-a,pz=depth+reach-b;
   if(px<pz)x+=Math.sign(x-o.a||1)*(px+.025);
   else z+=Math.sign(z-o.b||1)*(pz+.025);
   if(recoil<=0){
    speed=-(Math.sign(speed)||1)*clamp(Math.abs(speed)*.95,8,14);
    vy=3.2;recoil=.42;notify('Bounce!',colors[1]);
   }
   continue;
  }
  destroy(o);
 }
 simulateDebris(dt,s,c);
}
function timeLeft(){
 const t=Math.ceil(Math.max(0,duration-elapsed));
 return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
}
function frame(now){
 requestAnimationFrame(frame);
 const intro=mode==='intro';
 if(!intro&&mode!=='run')return;
 const dt=Math.max(0,(now-previous)/1000);previous=now;clock+=dt;
 if(!intro){
  listen();
  let remain=Math.min(duration-elapsed,dt);
  elapsed+=remain;expire();
  updateShots(); // Resolve in-flight hits before a Giant bumper can claim the same wall.
  remain=Math.min(.25,remain);
  while(remain>0){const step=Math.min(remain,1/90);drive(step);remain-=step}
  if(held)shoot();powerHUD();
  $('dist').textContent=timeLeft()+'   ·   '+score+(score===1?' pt':' pts');
  $('progress').style.width=100*(1-elapsed/duration)+'%';
  $('progress').style.background=elapsed>165?'#ff5974':'#5ffbf6';
  $('hint').hidden=elapsed>3||weapon>=4;
 }
 surface(intro);drawTargets(intro);drawBlasts(dt);
 truck.scale.setScalar(intro?1:.46*scaleNow);shadow.scale.set(intro?1.4:.64*scaleNow,intro?1.64:.75*scaleNow,1);
 const d=intro?Math.max(5,4.1/cam.aspect):Math.max(8,3.6/cam.aspect);
 cam.rotation.y=-heading;
 cam.position.set(x-d*Math.sin(heading),intro?.88+d*.14:camY+.4+d*.465,z+d*Math.cos(heading));
 drawWeapons();
 if(intro)truck.rotation.set(0,-.59+.08*Math.sin(clock),0);
 truck.position.set(x,y+(intro?.023*Math.sin(clock*3):0),z);
 shadow.position.set(x,ground(x,z)+.035,z);shadow.material.opacity=.72;
 renderer.render(scene,cam);
 if(!intro&&elapsed>=duration)stop(true);
}
function reset(){
 elapsed=score=x=z=y=vy=camY=loud=heading=turn=phase=row=0;speed=10;
 clearEffects();counts=names.map(()=>0);blasts.length=0;cell=null;taken.clear();
 for(const p of debris)if(p.world)world.removeBody(p);
 debris.length=targets.length=0;
 for(const band of spectrum)band.fill(0);
 release();
}
reset();previous=performance.now();requestAnimationFrame(frame);
function closeMic(){
 mic?.getTracks().forEach(t=>t.stop());mic=null;
 ctx?.close().catch(()=>{});ctx=null;
 lock?.release().catch(()=>{});lock=null;
}
async function begin(resuming){
 const button=resuming?$('resume'):$('start');
 button.disabled=true;
 const message=resuming?$('result'):$('note');
 message.textContent='Allow microphone access to drive.';
 try{
   ctx=new AudioContext();await ctx.resume();
   mic=await navigator.mediaDevices.getUserMedia({audio:{autoGainControl:false,noiseSuppression:false,echoCancellation:false}});
   analyser=ctx.createAnalyser();analyser.fftSize=2048;analyser.smoothingTimeConstant=.48;
   signal=new Float32Array(analyser.fftSize);bins=new Uint8Array(analyser.frequencyBinCount);
   ctx.createMediaStreamSource(mic).connect(analyser);
   mic.getAudioTracks()[0].onended=()=>stop(false);
 }catch(e){
   closeMic();
   message.textContent=isSecureContext?'Check microphone permission in site settings, then retry.':'Open the HTTPS game link to use your mic.';
   button.disabled=false;return;
 }
 button.disabled=false;
 if(!resuming)reset();
 mode='run';previous=performance.now();resize();
 $('menu').hidden=$('intro').hidden=true;$('hud').hidden=false;powerHUD();
 if(!history.state?.driving)history.pushState({driving:true},'');
 if(document.hidden)return stop(false);
 try{const l=await navigator.wakeLock.request('screen');if(mode==='run')lock=l;else l.release()}catch{}
}
function stop(done){
 if(mode!=='run')return;
 mode=done?'finish':'pause';held=false;release();closeMic();$('fire').hidden=true;
 $('hud').hidden=$('hint').hidden=true;
 $('menu').hidden=false;$('menu').classList.toggle('done',done);$('share').hidden=!done;
 $('title').textContent=done?'TIME’S UP!':'PAUSED';
 $('result').textContent=score+' point'+(score===1?'':'s')+'  ·  '+(done?'3:00 played':timeLeft()+' left');
 $('result').append(document.createElement('br'),counts.reduce((a,b)=>a+b,0)+' targets smashed');
 $('resume').textContent=done?'PLAY AGAIN':'RESUME';
 if(done){
  const old=store.get('bestPoints',0),best=Math.max(score,old);
  store.set('bestPoints',best);
  recap=results(best,score>old);
  $('menu').scrollTop=0;
 }
}
// Arrange a selection of this run's physical fragments in a single victory shot.
// Render once, then reuse the same snapshot on the results screen and share card.
function victoryShot(){
 const canvas=$('trophy'),c=canvas.getContext('2d'),w=1080,h=660;
 canvas.width=w;canvas.height=h;
 const sky=c.createLinearGradient(0,0,0,h);
 ['#170d40','#692589','#ff5480','#231242','#160d31'].forEach((v,i)=>sky.addColorStop([0,.31,.62,.83,1][i],v));
 c.fillStyle=sky;c.fillRect(0,0,w,h);
 let seed=score+137;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 for(let i=0;i<115;i++){
  const a=rand()*w,b=rand()*420,r=rand()**5*6+1;
  c.fillStyle='rgba(255,248,220,'+rand()+')';c.fillRect(a-r,b,r*2,2);c.fillRect(a,b-r,2,2*r);
 }
 c.save();c.beginPath();c.arc(540,332,279,0,Math.PI*2);c.clip();
 const sun=c.createLinearGradient(0,55,0,520);
 sun.addColorStop(0,'#fff8a3');sun.addColorStop(.43,'#ffab37');sun.addColorStop(1,'#ff346a');c.fillStyle=sun;
 c.fillRect(220,45,640,164);
 for(let i=0;i<14;i++)c.fillRect(220,210+25*i,640,23-i);
 c.restore();
 for(let i=0;i<w;i+=14){
  const height=(.12+rand()*.88)*(55+160*Math.abs(i-540)/540);
  c.fillStyle='#29154f';c.fillRect(i,501-height,12,height);
  c.fillStyle=rand()>.5?'#62eaff':'#ff60c0';c.fillRect(i,501-height,12,4);
 }
 c.strokeStyle='#7232ac';c.lineWidth=2;
 for(let i=-17;i<=17;i++){c.beginPath();c.moveTo(540+i*42,501);c.lineTo(540+i*95,660);c.stroke()}
 for(let i=0;i<7;i++)c.fillRect(0,501+4*i*i,w,1);
 const photo=new T.OrthographicCamera(-3.6,3.6,2.2,-2.2,.1,60);
 photo.position.set(0,5,16);photo.lookAt(0,1.88,0);
 const hidden=[terrain,fire,haze,glow,streak,orbs,beams,exhaust,glowLight,shade,...shots.map(s=>s.mesh).filter(Boolean)];
 for(const m of hidden)m.visible=false;
 mounts.forEach(m=>m.visible=false);
 for(const m of pieces)m.count=0;
 const stacks=names.map(()=>[]);
 for(const p of debris)stacks[p.kind].push(p);
 // Round-robin sampling keeps less common props visible among hundreds of bricks.
 const pile=[];
 while(pile.length<58&&stacks.some(a=>a.length)){
  for(const group of stacks)if(group.length)pile.push(group.splice(Math.floor(rand()*group.length),1)[0]);
 }
 const top=pile.length?Math.min(1.58,.46+.16*Math.sqrt(pile.length)):0;
 for(let i=pile.length-1;i>=0;i--){
  const p=pile[i],layer=i/pile.length,wide=p.kind===8;
  const span=Math.min(2.78,.45+Math.sqrt(pile.length)*.38);
  const a=(i===0&&pile.length<8?0:Math.sin(i*2.4+.53)*span*(.45+.55*rand()));
  const b=(1-layer)*2.4-1.15;
  const level=Math.max(.17,top*(1-.69*Math.pow(Math.abs(a)/span,1.8))*(.27+.66*rand())-.15*b);
  const rot=new T.Quaternion().setFromEuler(new T.Euler((rand()-.5)*.88,(rand()-.5)*1.2,wide?(rand()-.5)*.8:rand()*5));
  drawBody(p.kind,a,level,b,rot,0,1,p.fragment);
 }
 for(const m of pieces){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
 truck.position.set(0,top,0);truck.rotation.set(.035,-.57,.06,'YXZ');truck.scale.setScalar(1.2);
 shadow.position.set(0,top+.014,0);shadow.scale.set(1.5,1.45,1);shadow.material.opacity=.38;
 renderer.setPixelRatio(1);renderer.setSize(w,h,false);renderer.render(scene,photo);
 c.drawImage($('road'),0,0,w,h);
 for(const m of hidden)m.visible=true;
 renderer.setPixelRatio(scale);renderer.setSize(innerWidth,innerHeight,false);
 const fade=c.createLinearGradient(0,552,0,660);fade.addColorStop(0,'#160d3100');fade.addColorStop(1,'#160d31');
 c.fillStyle=fade;c.fillRect(0,550,w,110);
 return canvas;
}
function results(best,record){
 const total=counts.reduce((a,b)=>a+b,0);
 $('title').textContent=record?'NEW HIGH SCORE':'TIME’S UP!';
 $('points').textContent=score.toLocaleString('en-US');
 $('result').textContent=total+' smashed  ·  '+best.toLocaleString('en-US')+' best  ·  3:00';
 const list=$('tally');list.replaceChildren();
 counts.forEach((count,i)=>{
  if(!count)return;
  const item=document.createElement('div');
  const name=document.createElement('span'),n=document.createElement('b');
  name.textContent=names[i];n.textContent='× '+count;
  item.append(name,n);list.append(item);
 });
 if(!total)list.textContent='Drive into a target to score your first points.';
 const image=victoryShot();
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1400;
 const c=canvas.getContext('2d');
 c.fillStyle='#160d31';c.fillRect(0,0,1080,1400);
 c.drawImage(image,0,124);c.textAlign='center';
 c.font='italic 1000 55px system-ui';c.fillStyle='#ffdd56';c.fillText('MONSTER TRUCK SOUNDSCAPE',540,88);
 c.font='italic 1000 118px system-ui';c.fillText($('points').textContent+' PTS',540,884,1030);
 c.font='bold 44px system-ui';c.fillStyle='#81ffff';c.fillText($('result').textContent,540,966,1020);
 c.fillStyle='white';c.font='bold 35px system-ui';
 [...list.children].forEach((item,i)=>c.fillText(item.firstChild.textContent+' '+item.lastChild.textContent,198+342*(i%3),1060+80*Math.floor(i/3),319));
 c.fillStyle='#ccbbeb';c.font='30px system-ui';c.fillText(GAME_URL,540,1332,1000);
 return new Promise(resolve=>canvas.toBlob(resolve));
}
$('start').onclick=()=>begin(false);
$('pause').onclick=()=>stop(false);
$('resume').onclick=()=>begin(mode==='pause');
$('share').onclick=share;
$('home').onclick=()=>{
 reset();mode='intro';resize();$('menu').hidden=true;$('intro').hidden=false;
 $('note').textContent='Mic required · Audio stays on your device';
 if(history.state?.driving)history.back();
};
onpopstate=()=>stop(false);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop(false)});
onpagehide=()=>stop(false);
