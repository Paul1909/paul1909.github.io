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
const rubber=batch(rounded(1.16,.145,1.16,.065),0x272634);
const flange=batch(rounded(1.08,.065,1.08,.03),0xff5112);
const stripes=[0,1,2,3,4].map(i=>batch(new T.CylinderGeometry(.455-.069*(i+1),.455-.069*i,.235,24),i%2?0xfffdf3:0xff530b));
const rim=batch(new T.TorusGeometry(.094,.027,8,24),0xff5a0b);
const hole=batch(new T.CircleGeometry(.075,20),0x481504);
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
function drawBody(type,a,h,b,q,angle=0,rise=1,fragment=-1){
 pose.position.set(a,h,b);
 if(q)pose.quaternion.copy(q);else pose.rotation.set(0,angle,0);
 pose.scale.set(1,rise,1);pose.updateMatrix();
 if(type===0)stamp(bricks,pose.matrix);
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
 if(type===2){
  detail(rubber,0,-.355,0);detail(flange,0,-.26,0);
  stripes.forEach((m,i)=>detail(m,0,-.11+.234*i,0));
  detail(rim,0,.95,0,-Math.PI/2);detail(hole,0,.949,0,-Math.PI/2);
 }
 if(type===3){
  detail(drum,0,0,0);detail(cap,.31,.74,0);
  for(const side of [-1,1]){
   detail(hoop,0,.68*side,0);detail(hoop,0,.33*side,0);
   detail(stripe,0,.215*side,0);
  }
 }
 const floor=ground(a,b);
 const w=fragment>=0?.39:[.45,1,.78,.76][type];
 cursor.position.set(a,floor+.025,b);
 cursor.rotation.set(-Math.PI/2,0,angle);
 cursor.scale.set(w,w*.72,1);cursor.updateMatrix();stamp(shade,cursor.matrix);
}
let cell;
function populate(){
 const spacing=8,u=Math.round(x/spacing),v=Math.round(z/spacing);
 if(cell===u+','+v)return;
 cell=u+','+v;targets.length=0;
 for(let i=u-6;i<=u+6;i++)for(let j=v-6;j<=v+6;j++){
  const id=i+','+j;
  if(taken.has(id)||(!i&&!j))continue;
  const hash=k=>Math.abs(Math.sin(i*42.135+j*12.716+k)*8931.53)%1;
  const first=i===0&&j<0&&j>=-4;
  const type=first?[0,3,1,2][-j-1]:Math.floor(hash(3)*4);
  const shift=j<=0&&j>=-4?0:2.85*Math.sin(j*1.73);
  const a=i*spacing+shift+(first?[0,1.4,-1.35,.55][type]:hash(1)*2.7-1.35);
  const b=j*spacing+(first?0:hash(2)*3.6-1.8);
  // Wall and sign widths follow X, across the entire Z-aligned course.
  targets.push({id,type,a,b,angle:type<2?0:hash(4)*Math.PI});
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
const glow=plume(96,6,true,`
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
 $('sound').setAttribute('aria-label',sound?'Mute explosions':'Enable explosions');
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
function explode(o){
 const scale=[1,.8,.65,1.55][o.type];
 const particles=[];
 for(let i=0;i<(o.type===3?124:75);i++){
  const a=Math.random()*Math.PI*2,v=1.7+Math.random()*7;
  particles.push([Math.sin(a)*v,Math.random()*(i%4===0?12:7)+.4,Math.cos(a)*v,.35+Math.random()*.65,Math.random()]);
 }
 blasts.push({a:o.a,b:o.b,h:ground(o.a,o.b)+.55,age:0,scale,particles,yaw:heading});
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
 const body=new Body({mass:[2.8,fragment===9?.8:.32,1.3,3.4][type],position:new Vec3(a,h,b),linearDamping:.18,angularDamping:.32,sleepSpeedLimit:.22,sleepTimeLimit:.55});
 function boxShape(w,v,d,offset=0){body.addShape(new Box(new Vec3(w/2,v/2,d/2)),new Vec3(0,offset,0))}
 if(type===0)boxShape(.665,.36,.49);
 if(type===1){
  if(fragment===9){boxShape(.085,1.3,.1);boxShape(.34,.14,.87,-.66)}
  else boxShape(.505,.575,.11);
 }
 if(type===2){boxShape(1.16,.2,1.16,-.33);boxShape(.62,.65,.62,.095);boxShape(.29,.54,.29,.69)}
 if(type===3)boxShape(1.07,1.42,1.07);
 body.quaternion.setFromEuler(0,angle,0);
 const f=Math.sign(speed)||1,s=Math.sin(heading)*f,c=-Math.cos(heading)*f;
 const side=(a-x)*(-c)+(b-z)*s;
 const kick=Math.abs(speed)*Math.max(.1,1-Math.abs(side)*.56);
 body.velocity.set(s*kick*.52-c*side*1.55,kick*(type?.16:.27),c*kick*.52+s*side*1.55);
 body.angularVelocity.set(c*kick*.76,side*2,-s*kick*.76);
 if(fragment>=0){
  const spread=fragment===9?.24:1;
  body.velocity.x+=(Math.random()-.5)*3*spread;
  body.velocity.z+=(Math.random()-.5)*2*spread;
  body.velocity.y+=Math.random()*1.7*spread;
  body.angularVelocity.z+=(Math.random()-.5)*13*spread;
  body.fragment=fragment;
 }
 body.kind=type;world.addBody(body);debris.push(body);
}
function wall(o,fn){
 for(let j=0;j<4;j++)for(let i=0;i<5;i++){
  const l=(i-2+(j%2-.5)*.46)*.68;
  fn(0,o.a+l*Math.cos(o.angle),.18+j*.367,o.b-l*Math.sin(o.angle),o.angle);
 }
}
function smash(o){
 taken.add(o.id);score++;counts[o.type]++;
 if(o.type===0)wall(o,drop);
 else if(o.type===1){
  for(let j=0;j<3;j++)for(let i=0;i<3;i++){
   drop(1,o.a+(i-1)*.51,1.31+(j-1)*1.75/3,o.b,0,j*3+i);
  }
  for(const side of [-1,1])drop(1,o.a+side*.54,.73,o.b+.14,0,9);
 }else{
  drop(o.type,o.a,o.type===2?.43:.71,o.b,o.angle);
  if(o.type===3)explode(o);
 }
 speed*=[.64,.78,.87,.73][o.type];
}
function simulateDebris(dt,s,c){
 // Park distant bodies without discarding their position or orientation.
 for(const p of debris){
  const d=(p.position.x-x)**2+(p.position.z-z)**2;
  if(d>24*24&&p.world){p.sleep();world.removeBody(p)}
  else if(d<19*19&&!p.world){world.addBody(p);p.wakeUp()}
 }
 if(world.bodies.length===2||dt<.00001)return;
 bumper.position.set(x-s*speed*dt,Math.max(0,y-ground(x,z))+.37,z+c*speed*dt);
 bumper.velocity.set(s*speed,0,-c*speed);
 bumper.quaternion.setFromEuler(0,-heading,0);bumper.aabbNeedsUpdate=true;
 impact=0;world.step(dt);
 if(impact){speed*=1-impact;vy=Math.max(vy,impact*4)}
}
function drawTargets(intro){
 for(const m of pieces)m.count=0;
 const s=Math.sin(heading),c=Math.cos(heading);
 if(!intro)for(const o of targets){
  const {a,b,type,angle}=o,ax=a-x,bz=b-z;
  const ahead=ax*s-bz*c;
  if(ahead< -2||ahead>43||Math.abs(ax*c+bz*s)>(ahead+11)*cam.aspect*.68+2)continue;
  const h=ground(a,b),rise=clamp((43-ahead)*.25);
  if(!type)wall(o,(k,u,v,w,r)=>drawBody(k,u,h+v*rise,w,null,r,rise));
  else drawBody(type,a,h+[0,1.05,.43,.71][type]*rise,b,null,angle,rise);
 }
 if(!intro)for(const p of debris){
  const {x:a,y:h,z:b}=p.position;
  const ahead=(a-x)*s-(b-z)*c;
  if(ahead< -3||ahead>43||Math.abs((a-x)*c+(b-z)*s)>(ahead+11)*cam.aspect*.68+2)continue;
  drawBody(p.kind,a,ground(a,b)+h,b,p.quaternion,0,1,p.fragment);
 }
 for(const m of pieces)m.instanceMatrix.needsUpdate=true;
}
function drive(dt){
 phase+=dt*12;
 while(phase>=1){phase--;addSpectrum()}
 turn+=((Math.abs(dx)<.05?0:dx)*1.95-turn)*(1-Math.exp(-dt*11));
 heading+=turn*dt;
 const s=Math.sin(heading),c=Math.cos(heading);
 const slope=ground(x+s*.5,z-c*.5)-ground(x-s*.5,z+c*.5);
 const desired=(dy>0?10-17*dy:10-4*dy)*(1-.14*loud-.34*clamp(Math.abs(slope)));
 speed+=(desired-speed)*(1-Math.exp(-dt*7));
 x+=s*speed*dt;z-=c*speed*dt;
 const h=ground(x,z);
 vy-=19*dt;y+=vy*dt;
 if(y<=h){vy=clamp(vy+(h-y)/dt,-5,5);y=h}
 camY+=(y-camY)*(1-Math.exp(-dt*8));
 truck.rotation.set(clamp(slope*.48,-.45,.45),Math.PI-heading,clamp((ground(x-c*.6,z-s*.6)-ground(x+c*.6,z+s*.6))*.28-turn*.05,-.4,.4),'YXZ');
 for(const wheel of wheels)wheel.rotation.x-=dt*speed/.22;
 populate();
 for(let i=targets.length-1;i>=0;i--){
  const o=targets[i],a=x-o.a,b=z-o.b;
  if(Math.abs(a)>2.6||Math.abs(b)>2.6)continue;
  const co=Math.cos(o.angle),si=Math.sin(o.angle);
  const hit=o.type===0?Math.abs(a*co-b*si)<2.27&&Math.abs(a*si+b*co)<.89:o.type===1?Math.abs(a*co-b*si)<1.29&&Math.abs(a*si+b*co)<.77:a*a+b*b<1.17;
  if(hit&&y<ground(o.a,o.b)+[1.48,2.19,1.39,1.44][o.type]){
   smash(o);targets.splice(i,1);
  }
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
  elapsed+=remain;
  remain=Math.min(.25,remain);
  while(remain>0){const step=Math.min(remain,1/90);drive(step);remain-=step}
  $('dist').textContent=timeLeft()+'   ·   '+score+(score===1?' pt':' pts');
  $('progress').style.width=100*(1-elapsed/duration)+'%';
  $('progress').style.background=elapsed>165?'#ff5974':'#5ffbf6';
  $('hint').hidden=elapsed>4;
 }
 surface(intro);drawTargets(intro);drawBlasts(dt);
 truck.scale.setScalar(intro?1:.46);shadow.scale.set(intro?1.4:.64,intro?1.64:.75,1);
 const d=intro?Math.max(5,4.1/cam.aspect):Math.max(8,3.6/cam.aspect);
 cam.rotation.y=-heading;
 cam.position.set(x-d*Math.sin(heading),intro?.88+d*.14:camY+.4+d*.465,z+d*Math.cos(heading));
 if(intro)truck.rotation.set(0,-.59+.08*Math.sin(clock),0);
 truck.position.set(x,y+(intro?.023*Math.sin(clock*3):0),z);
 shadow.position.set(x,ground(x,z)+.035,z);shadow.material.opacity=.72;
 renderer.render(scene,cam);
 if(!intro&&elapsed>=duration)stop(true);
}
function reset(){
 elapsed=score=x=z=y=vy=camY=loud=heading=turn=phase=row=0;speed=10;
 counts=[0,0,0,0];blasts.length=0;cell=null;taken.clear();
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
 $('menu').hidden=$('intro').hidden=true;$('hud').hidden=false;
 if(!history.state?.driving)history.pushState({driving:true},'');
 if(document.hidden)return stop(false);
 try{const l=await navigator.wakeLock.request('screen');if(mode==='run')lock=l;else l.release()}catch{}
}
function stop(done){
 if(mode!=='run')return;
 mode=done?'finish':'pause';release();closeMic();
 $('hud').hidden=$('hint').hidden=true;
 $('menu').hidden=false;$('share').hidden=!done;
 $('title').textContent=done?'TIME’S UP!':'PAUSED';
 $('result').textContent=score+' point'+(score===1?'':'s')+'  ·  '+(done?'3:00 played':timeLeft()+' left');
 $('result').append(document.createElement('br'),counts[0]+' walls · '+counts[1]+' tags · '+counts[2]+' cones · '+counts[3]+' barrels');
 $('resume').textContent=done?'PLAY AGAIN':'RESUME';
 if(done){
  const best=Math.max(score,store.get('bestSmashes',0));
  store.set('bestSmashes',best);
  recap=buildRecap();
  $('result').append(document.createElement('br'),'Best score  '+best);
 }
}
function buildRecap(){
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=900;
 const c=canvas.getContext('2d');
 c.fillStyle='#180d39';c.fillRect(0,0,1080,900);
 c.drawImage($('sky'),0,0,1080,1270);
 c.textAlign='center';c.fillStyle='white';c.font='italic 1000 62px system-ui';c.fillText('MONSTER TRUCK',540,100);
 c.fillStyle='#ffda37';c.fillText('SOUNDSCAPE',540,170);
 c.font='italic 1000 115px system-ui';c.fillText(score+' points',540,650);
 c.fillStyle='#81ffff';c.font='bold 50px system-ui';c.fillText(counts[0]+' walls · '+counts[1]+' tags · '+counts[2]+' cones · '+counts[3]+' barrels',540,740,990);
 c.fillStyle='white';c.font='30px system-ui';c.fillText(GAME_URL,540,845,1000);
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
