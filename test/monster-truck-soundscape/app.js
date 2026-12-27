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
  const text = `I finished in ${elapsed.toFixed(1)}s with ${jumps} jumps in Monster Truck Soundscape. Your turn: ${GAME_URL}`;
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
// Samples are fixed to course distance. Each row is half a metre and each column a frequency band.
const N=49, rows=150, capacity=1350, data=Array.from({length:capacity},()=>new Float32Array(N));
const geo=new T.PlaneGeometry(24,74.5,N-1,rows-1), pos=geo.attributes.position;
const mat=new T.ShaderMaterial({
 side:T.BackSide,transparent:true,vertexShader:`
 varying vec3 p;
 void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
 `,fragmentShader:`
 varying vec3 p;
 void main(){
 vec2 v=p.xz; float d=-p.z; float x=abs(p.x);
 vec2 edge=abs(fract(v-.5)-.5)/max(fwidth(v),vec2(.001));
 float grid=1.-smoothstep(.28,1.35,min(edge.x,edge.y));
 vec3 ink=mix(vec3(.035,.026,.17),vec3(.32,.028,.44),clamp(p.y*.75,0.,1.));
 vec3 line=mix(vec3(.12,.78,1.),vec3(1.,.12,.62),clamp(.18*p.y+x*.09,0.,1.));
 line=mix(line,vec3(1.,.77,.15),smoothstep(1.1,2.7,p.y));
 vec3 col=ink+line*(grid*.82+.12*exp(-min(edge.x,edge.y)*.28));
 float rail=abs(x-5.);
 col+=vec3(1.,.06,.36)*(.6*exp(-rail*6.)+1.-smoothstep(.035,.08,rail));
 col=mix(col,vec3(.94,.18,.6),smoothstep(10.,62.,d)*.76);
 gl_FragColor=vec4(col,1.-smoothstep(46.,61.,d));
 }`});
geo.rotateX(-Math.PI/2);
const terrain=new T.Mesh(geo,mat);terrain.frustumCulled=false;scene.add(terrain);
let distance=0,elapsed=0,jumps=0,loud=0,x=0,y=0,vy=0,vx=0,lastRow=0,air=false,pace=10;
let ctx,mic,analyser,bins,signal,lock;
function listen(){
 analyser.getFloatTimeDomainData(signal);analyser.getByteFrequencyData(bins);
 let sum=0;for(const v of signal)sum+=v*v;
 loud=clamp((20*Math.log10(Math.sqrt(sum/signal.length)+1e-8)+53)/37);
 $('power').style.width=loud*100+'%';
}
function writeRow(k){
 const row=data[k%capacity], prior=data[(k-1)%capacity];
 const peak=Math.max(1,...bins);
 for(let j=0;j<N;j++){
   const band=clamp((j-14)/20);
   const lo=Math.floor(70*130**band*signal.length/ctx.sampleRate);
   const hi=Math.min(bins.length,Math.ceil(lo*1.28)+1);
   let amp=0;for(let i=lo;i<hi;i++)amp=Math.max(amp,bins[i]);
   // Time variation keeps sustained tones rideable. Bass left, treble right.
   row[j]=loud===0?0:prior[j]*.47+.53*loud*(.48+2.52*(amp/peak)**2)*
     (.67+.27*Math.sin(k*.41+j*.52)+(.09+.045*Math.sin(k*.09))*Math.sin(k*.84-j));
 }
 const tmp=row.slice();
 for(let j=1;j<N-1;j++)row[j]=.25*(tmp[j-1]+2*tmp[j]+tmp[j+1]);
}
function ground(a,d){
 const i=a*2+24,j=Math.floor(i),k=Math.floor(d*2);
 const sample=r=>r[j]+(r[j+1]-r[j])*(i-j);
 const f=sample(data[(k+capacity)%capacity]);
 return f+(sample(data[(k+1+capacity)%capacity])-f)*(2*d-k);
}
function drawRoad(intro){
 const base=Math.floor(distance*2)-19;
 for(let r=0;r<rows;r++){
   const k=r+base,row=data[(k+capacity)%capacity];
   for(let i=0;i<N;i++){
     let a=i*.5-12,z=distance-k*.5;
     let b=intro?clamp((-z-2)*.34)*clamp((Math.abs(a)-1)*.47)*(.9+.62*Math.sin(a*1.55+z*.72+clock)+.3*Math.cos(z*2-a)):k>lastRow?0:row[i]*clamp((lastRow-k)/4);
     pos.setXYZ(r*N+i,i===0?-180:i===N-1?180:a,b,z);
   }
 }
 pos.needsUpdate=true;
}
const gate=new T.Group();scene.add(gate);
for(const s of [-1,1])box(5*s,2.75,0,.18,5.5,.18,0xffda34,0,gate,false);
const flag=document.createElement('canvas');flag.width=1024;flag.height=128;
const fc=flag.getContext('2d');
for(let i=0;i<32;i++)for(let j=0;j<4;j++){fc.fillStyle=(i+j)%2?'#fff':'#170f38';fc.fillRect(i*32,j*32,32,32)}
fc.fillStyle='#ffcf22';fc.fillRect(299,0,426,128);fc.font='italic 1000 92px sans-serif';fc.textAlign='center';fc.fillStyle='#190f38';fc.fillText('FINISH',512,98);
const banner=part(gate,new T.PlaneGeometry(10,1.25),0xffffff,0,5,0,false);
banner.material.map=new T.CanvasTexture(flag);banner.material.map.colorSpace=T.SRGBColorSpace;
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
function drive(dt){
 dt=Math.min(dt,(600-distance)/Math.max(.01,pace));
 const slope=ground(x,distance+.5)-ground(x,distance-.5);
 vx+=(dx*6-vx)*(1-Math.exp(-dt*(air?4:12)));
 x=clamp(x+vx*dt,-4,4);
 const speed=10*(1-1.45*Math.max(0,dy))*(1-.22*loud-.47*clamp(Math.abs(slope)))*(air?.83:1);
 pace+=(speed-pace)*(1-Math.exp(-dt*6));
 distance=Math.max(0,distance+pace*dt);elapsed+=dt;
 while(lastRow<Math.floor(distance*2)+60)writeRow(++lastRow);
 const g=ground(x,distance);
 vy-=19*dt;y+=vy*dt;
 if(y<=g){
   vy=clamp((g-y)/dt+vy,-5,6);y=g;air=false;
 }else if(!air&&y-g>.18){air=true;jumps++}
 for(let wheel of wheels)wheel.rotation.x-=dt*pace/.48;
 truck.rotation.set(clamp(slope*.53,-.48,.48),Math.PI-vx*.077,clamp((ground(x-.6,distance)-ground(x+.6,distance))*.34,-.4,.4),'YXZ');
 $('dist').textContent=Math.min(600,Math.floor(distance))+' / 600 m  ·  '+elapsed.toFixed(1)+' s';
 $('progress').style.width=distance/6+'%';$('hint').hidden=elapsed>4;
 if(distance>=599.99999)stop(true);
}
let previous=0,camY=0;
function frame(now){
 requestAnimationFrame(frame);
 let dt=Math.min(.25,(now-previous)/1000);previous=now;
 if(mode==='pause'||mode==='finish')return;
 clock+=dt;
 const intro=mode==='intro';
 if(!intro){
   listen();
   while(dt>0&&mode==='run'){const t=Math.min(dt,1/90);drive(t);dt-=t}
 }
 drawRoad(intro);
 gate.visible=!intro&&distance>543;gate.position.z=distance-600;
 truck.scale.setScalar(intro?1:.46);shadow.scale.set(intro?1.4:.64,intro?1.64:.75,1);
 const d=intro?Math.max(5,4.1/cam.aspect):Math.max(9,3.6/cam.aspect);
 camY+=(y-camY)*.12;
 cam.position.set(x,intro?.88+d*.14:camY+.4+d*.465,d);
 if(intro)truck.rotation.set(0,-.59+.08*Math.sin(clock),0);
 truck.position.set(x,y+(intro?.023*Math.sin(clock*3):0),0);
 shadow.position.set(x,ground(x,distance)+.035,0);shadow.material.opacity=.77;
 renderer.render(scene,cam);
}
requestAnimationFrame(frame);

function reset(){
 distance=elapsed=jumps=x=y=vy=vx=camY=loud=0;lastRow=60;pace=10;air=false;
 for(const row of data)row.fill(0);
 release();
}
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
 $('title').textContent=done?'FINISH!':'PAUSED';
 $('result').textContent=(done?600:Math.floor(distance))+' m  ·  '+elapsed.toFixed(1)+' s  ·  '+jumps+' jump'+(jumps===1?'':'s');
 $('resume').textContent=done?'RACE AGAIN':'RESUME';
 if(done){
  const best=store.get('best',Infinity);
  if(elapsed<best)store.set('best',elapsed);
  recap=buildRecap();
  $('result').append(document.createElement('br'),'Best time  '+Math.min(best,elapsed).toFixed(1)+' s');
 }
}
function buildRecap(){
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=900;
 const c=canvas.getContext('2d');
 c.fillStyle='#180d39';c.fillRect(0,0,1080,900);
 c.drawImage($('sky'),0,0,1080,1270);
 c.textAlign='center';c.fillStyle='white';c.font='italic 1000 62px system-ui';c.fillText('MONSTER TRUCK',540,100);
 c.fillStyle='#ffda37';c.fillText('SOUNDSCAPE',540,170);
 c.font='italic 1000 115px system-ui';c.fillText(elapsed.toFixed(1)+' s',540,650);
 c.fillStyle='#81ffff';c.font='bold 50px system-ui';c.fillText('600 m   •   '+jumps+' jumps',540,740);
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
