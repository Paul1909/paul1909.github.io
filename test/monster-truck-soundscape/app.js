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
let elapsed,score,counts,x,z,y,vy,heading,speed,turn,camY,previous,loud,popup;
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
 transparent:true,side:T.DoubleSide,vertexShader:`
 varying vec3 p;
 void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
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
const cursor=new T.Object3D();
function batch(shape,color,limit,map=null){
 const m=new T.InstancedMesh(shape,new T.MeshStandardMaterial({color,map,alphaTest:.35,roughness:.72}),limit);
 m.frustumCulled=false;m.count=0;scene.add(m);return m;
}
const cube=new T.BoxGeometry();
const bricks=batch(cube,0xffffff,2400),orange=batch(cube,0xff5112,120);
const coneBands=[0,1,2,3,4].map(i=>batch(new T.CylinderGeometry(.47-.08*(i+1),.47-.08*i,.255,16),i%2?0xffffff:0xff5810,120));
const tags=batch(new T.PlaneGeometry(1.68,1.96),0xffffff,120,hush());
tags.material.emissive.setHex(0x242020);
const pieces=[bricks,orange,tags,...coneBands];
function place(m,a,h,b,w=1,v=1,d=1,yaw=0,spin=0){
 cursor.position.set(a,h,b);cursor.scale.set(w,v,d);cursor.rotation.set(spin,yaw,spin*.7);cursor.updateMatrix();
 m.setMatrixAt(m.count++,cursor.matrix);
}
let cell;
function populate(){
 const u=Math.round(x/9),v=Math.round(z/9);
 if(cell===u+','+v)return;
 cell=u+','+v;targets.length=0;
 for(let i=u-5;i<=u+5;i++)for(let j=v-5;j<=v+5;j++){
  const id=i+','+j;
  if(taken.has(id)||(!i&&!j))continue;
  const hash=k=>Math.abs(Math.sin(i*42.135+j*12.716+k)*8931.53)%1;
  const first=i===0&&j<0&&j>=-3;
  const type=first?-j-1:Math.floor(hash(3)*3);
  targets.push({id,type,a:i*9+(first?[0,1.8,-1.8][type]:hash(1)*6-3),b:j*9+hash(2)*5-2.5,angle:first?0:Math.floor(hash(4)*4)*Math.PI/4});
 }
}
function drawTargets(intro){
 for(const m of pieces)m.count=0;
 if(!intro)for(const o of targets){
  const {a,b,type,angle}=o,ax=a-x,bz=b-z;
  const ahead=ax*Math.sin(heading)-bz*Math.cos(heading);
  if(ahead< -2||ahead>43||Math.abs(ax*Math.cos(heading)+bz*Math.sin(heading))>(ahead+11)*cam.aspect*.68)continue;
  const h=ground(a,b),rise=clamp((43-ahead)*.25);
  if(type===0){
   for(let j=0;j<4;j++)for(let i=0;i<5;i++){
    const l=(i-2+(j%2-.5)*.46)*.69;
    place(bricks,a+l*Math.cos(angle),h+(.185+j*.38)*rise,b-l*Math.sin(angle),.655,.348*rise,.49,angle);
   }
  }else if(type===1){
   place(tags,a,h+rise,b,1,rise,1,-heading);
  }else{
   place(orange,a,h+.08,b,1.15,.16,1.15,angle);
   coneBands.forEach((m,i)=>place(m,a,h+(.285+i*.25)*rise,b,1,rise));
  }
 }
 for(const p of debris)place(p.m,p.a,p.h,p.b,p.size,p.size*.65,p.size*.6,p.t*8,p.t*5);
 for(const m of pieces)m.instanceMatrix.needsUpdate=true;
}
function smash(o){
 taken.add(o.id);score++;counts[o.type]++;
 $('pop').hidden=false;$('pop').textContent=['WALL','SHHHH','CONE'][o.type]+' +1';popup=.72;
 for(let j=0;j<15;j++){
  const r=Math.random;
  debris.push({a:o.a,h:y+r()*1.3,b:o.b,vx:r()*10-5,vz:r()*10-5,vy:r()*6+2,t:0,size:.16+r()*.37,m:o.type&&j%3?orange:bricks});
 }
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
  const hit=o.type===0?Math.abs(a*co-b*si)<2.27&&Math.abs(a*si+b*co)<.89:a*a+b*b<(o.type===1?1.64:1.17);
  if(hit&&y<ground(o.a,o.b)+[1.52,2,1.44][o.type]){
   smash(o);targets.splice(i,1);
  }
 }
 for(let i=debris.length-1;i>=0;i--){
  const p=debris[i];p.t+=dt;p.vy-=19*dt;p.h+=p.vy*dt;p.a+=p.vx*dt;p.b+=p.vz*dt;
  if(p.t>.84)debris.splice(i,1);
 }
 popup-=dt;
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
  $('dist').textContent=timeLeft()+'   ·   '+score+' pts';
  $('progress').style.width=100*(1-elapsed/duration)+'%';
  $('progress').style.background=elapsed>165?'#ff5974':'#5ffbf6';
  $('hint').hidden=elapsed>4;
  $('pop').hidden=popup<=0;$('pop').style.transform='translateY('+((popup-.72)*52)+'px)';
 }
 surface(intro);drawTargets(intro);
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
 elapsed=score=x=z=y=vy=camY=loud=heading=turn=popup=phase=row=0;speed=10;
 counts=[0,0,0];cell=null;taken.clear();debris.length=targets.length=0;
 for(const band of spectrum)band.fill(0);
 $('pop').hidden=true;release();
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
 $('hud').hidden=$('hint').hidden=$('pop').hidden=true;
 $('menu').hidden=false;$('share').hidden=!done;
 $('title').textContent=done?'TIME’S UP!':'PAUSED';
 $('result').textContent=score+' point'+(score===1?'':'s')+'  ·  '+(done?'3:00 played':timeLeft()+' left');
 $('result').append(document.createElement('br'),counts[0]+' walls · '+counts[1]+' tags · '+counts[2]+' cones');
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
 c.fillStyle='#81ffff';c.font='bold 50px system-ui';c.fillText(counts[0]+' walls · '+counts[1]+' tags · '+counts[2]+' cones',540,740);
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
