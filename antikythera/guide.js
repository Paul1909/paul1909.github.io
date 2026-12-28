import {small,angleFor,Y,skyAt,phaseDay} from './cycles.js'
import * as T from './three.min.js'
const month=29.53059,year=365.2422,tau=Math.PI*2
const gold='#f2c37e',blue='#83dce0',white='#e8f1ee',muted='#95b2b6'
const root=document.createElement('dialog')
root.id='lesson'
root.setAttribute('aria-label','How it works')
root.innerHTML=`
<div class="row"><h2>How it works</h2><button id="exitGuide">Close</button></div>
<div class="menu"><button>Sky</button><button>Metonic</button><button>Saros</button><button>Small dials</button></div>
<div class="spread">
<div>
<div class="chart">
<small id="chartTitle"></small>
<canvas id="space" aria-label="Sunlight illuminates Earth and the orbiting Moon"></canvas>
<div class="legend"><span style="--c:#f6bf69">Sun</span><span style="--c:#65bfde">Earth</span><span style="--c:#d9e3e7">Moon</span></div>
<canvas id="diagram" width="840" height="480" role="img"></canvas>
<output id="readout"></output>
</div>
<div class="transport"><button id="run">Play</button><input type="range" id="clock" min="0" max="1" step="any" aria-label="Explore the cycle"><button id="rewind" aria-label="Restart cycle">↺</button></div>
<div id="actions"></div>
</div>
<div>
<small id="location"></small><h3 id="question"></h3>
<div id="explanation"></div>
<details id="more"><summary id="prompt"></summary><div id="answer"></div></details>
</div>
</div>
<div class="bottom row"><button id="applyTime">Show on model</button><button id="advance"></button></div>`
document.body.append(root)
const $=id=>root.querySelector('#'+id)
const menu=[...root.querySelectorAll('.menu button')]
const topics=[
 ['FRONT DIAL · ONE LUNAR MONTH','Why does the Moon change shape?',
 'Turn the crank and the <strong>gold hand</strong> tracks the Sun while the silver hand follows the Moon. The angle between them tells you how much of the Moon’s sunlit half we see from Earth.',
 'Choose <strong>Full</strong>. The hands point in opposite directions and the whole near side shines. At new moon the hands line up. One new moon to the next takes about <strong>29½ days</strong>.',
 'What do the rings show?',
 'Over 2,000 years ago, a person could turn one crank to explore moonlit nights, festival dates and possible eclipses decades ahead. Bronze gear ratios did the arithmetic. The outer scale marked calendar days. The inner ring placed the Sun and Moon among the twelve zodiac signs. Inscriptions also describe Mercury, Venus, Mars, Jupiter and Saturn. How the planet display worked remains uncertain.',
 'The upper view follows the Sun’s direction. The stylised globe turns slowly for visibility. Sizes, distances and orbital tilt are simplified. The lower disc shows the view from Earth.'],
 ['UPPER REAR DIAL · FIVE TURNS','How do you keep spring in spring?',
 'A year of twelve lunar months lasts <strong>354.37 days</strong>. A solar year lasts <strong>365.24 days</strong>. A festival would slide nearly eleven days earlier each year.',
 'The <strong>Metonic cycle</strong>, named after Meton of Athens, adds seven extra months across 19 years. Select <strong>19 years</strong> to see how closely 235 lunar months match the seasons.',
 'Why a spiral instead of a circle?',
 'Each of the five turns holds 47 months. The follower moves outward one row per turn. This gives every month its own space for an engraved name. At the end, the follower could be reset.',
 'The bars compare 12 months per year, then group the seven extra months at the end to show their effect. In practice they were spread across the cycle. The last two bars differ by about two hours.'],
 ['LOWER REAR DIAL · FOUR TURNS','When can an eclipse return?',
 'The Moon’s orbit tilts, so most new and full moons miss the alignment needed for an eclipse. After <strong>223 lunar months</strong>, the phase, tilt relative to the Sun and distance from Earth nearly repeat.',
 'Ancient Babylonian astronomers recognised this pattern, now called the <strong>Saros</strong>. Select <strong>One Saros</strong>. About 18 years, 11 days and 8 hours have passed. Earth has turned about a third of a turn extra, shifting where a solar eclipse can be seen.',
 'Read the eclipse marks',
 '<strong>Η · ΗΛΙΟΣ</strong> means Sun, for a solar eclipse. <strong>Σ · ΣΕΛΗΝΗ</strong> means Moon, for a lunar eclipse. A joined <strong>ΩΡ</strong> sign indicated the hour. The marks flag 38 lunar and 28 solar possibilities across 51 cells. Some months contain both signs.',
 'The 51 marked cells follow a published reconstruction. Pale marks correspond to readings reported in 2008. The globe shows approximate longitude shifts, not a forecast of eclipse paths.'],
 ['AUXILIARY DIALS · LONGER CYCLES','What did the small hands count?',
 'The <strong>Games dial</strong> counted the four years of an Olympiad. Its inscriptions named festivals such as the Olympic, Isthmian, Nemean and Pythian Games.',
 'The <strong>Exeligmos</strong> dial counted three Saros cycles, about 54 years and a month. Its sectors told the reader to add 0, 8 or 16 hours to an eclipse time. After three cycles, the correction wraps back to zero.',
 'What about the 76-year dial?',
 'Four Metonic cycles make a <strong>Callippic cycle</strong>. The calendar rule dropped a day from four conventional 6,940-day cycles to improve the average. The proposed upper-left dial is optional in Model notes. Surviving text refers to 76 years, but no separate dial survives.',
 'The model now carries these hands on the back. The Games hand turns counterclockwise. The blank Exeligmos sector means no correction.']
]
const labels=['Sunlight · view from above','235 months ≈ 19 solar years','223 months · one Saros','One crank · three different clocks']
const stops=[
 [['New',0],['First ¼',.25],['Full',.5],['Last ¼',.75]],
 [['12 months',12/235],['228 months',228/235],['19 years',1]],
 [['Start',0],['Halfway',.5],['One Saros',1]],
 [['4 years',4/76],['3 Saros',669*month/(76*Y)],['76 years',1]]
]
let topic=0,f=0,base=0,frame=0,last=0,apply,orbit
const diagram=$('diagram'),a=diagram.getContext('2d')
a.scale(2,2)
function text(s,x,y,size=14,col=white,align='center'){
 a.textAlign=align;a.textBaseline='middle';a.fillStyle=col;a.font='500 '+size+'px system-ui';a.fillText(s,x,y)
}
function line(x,y,u,v,c,w=1){a.beginPath();a.moveTo(x,y);a.lineTo(u,v);a.strokeStyle=c;a.lineWidth=w;a.stroke()}
function dot(x,y,r,c){a.fillStyle=c;a.beginPath();a.arc(x,y,r,0,tau);a.fill()}
function arc(x,y,r,start,end,c,w=1){a.beginPath();a.arc(x,y,r,start,end);a.strokeStyle=c;a.lineWidth=w;a.stroke()}
function polar(x,y,r,t){return [x+r*Math.sin(t*tau),y-r*Math.cos(t*tau)]}
function pointer(x,y,r,t,color){
 const [u,v]=polar(x,y,r,t)
 line(x,y,u,v,color,2.5);dot(u,v,5,color);dot(x,y,4,gold)
}
// A Sun-fixed frame makes the angle seen from Earth easy to compare to the hands.
function createOrbit(){
 const renderer=new T.WebGLRenderer({canvas:$('space'),alpha:true,antialias:true})
 renderer.setSize(840,334,false)
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-5,5,1.99,-1.99,.1,60)
 cam.position.set(0,-7,14);cam.lookAt(0,0,0)
 const light=new T.DirectionalLight(0xfff7df,3.2)
 light.position.set(-10,0,0);scene.add(light,new T.AmbientLight(0xc0dfff,.23))
 function sphere(r,m,x){
  const ball=new T.Mesh(new T.SphereGeometry(r,48,32),m);ball.position.x=x;scene.add(ball);return ball
 }
 const sun=sphere(.84,new T.MeshBasicMaterial({color:0xffcf72}),-3.57)
 const map=document.createElement('canvas')
 map.width=512;map.height=256
 const ctx=map.getContext('2d')
 ctx.fillStyle='#2279ae';ctx.fillRect(0,0,512,256)
 // Stylised coastlines drawn in longitude and latitude.
 for(const coast of [
  [[-17,15],[-8,36],[12,37],[32,31],[42,12],[51,12],[42,-3],[34,-25],[19,-35],[11,-17],[8,1],[-8,6]],
  [[-10,36],[-9,44],[4,49],[7,56],[21,71],[40,66],[65,70],[106,75],[174,64],[145,48],[129,41],[107,23],[105,8],[90,23],[77,8],[69,24],[55,26],[47,14],[37,33],[20,40],[11,44]],
  [[-166,65],[-142,70],[-91,73],[-58,56],[-80,36],[-84,28],[-96,26],[-83,10],[-105,19],[-125,47],[-142,58]],
  [[-80,9],[-65,12],[-50,2],[-35,-7],[-48,-29],[-68,-55],[-75,-28],[-81,-6]],
  [[113,-22],[132,-12],[140,-18],[145,-11],[154,-28],[145,-39],[130,-32],[114,-35]],
  [[-71,77],[-42,83],[-18,75],[-46,60]]
 ]){
  ctx.beginPath();for(const [lon,lat] of coast)ctx.lineTo((lon+180)*512/360,(90-lat)*256/180)
  ctx.fillStyle='#80b68b';ctx.fill()
 }
 const land=new T.CanvasTexture(map);land.colorSpace=T.SRGBColorSpace
 const earth=sphere(.61,new T.MeshPhongMaterial({map:land,shininess:12}),1.3)
 const moon=sphere(.245,new T.MeshStandardMaterial({color:0xdce2e6}),0)
 for(let k=1;k<=9;k++)sphere(.85+k*.045,new T.MeshBasicMaterial({color:0xffae3b,transparent:true,opacity:.045,depthWrite:false}),sun.position.x)
 const path=new T.Mesh(new T.TorusGeometry(1.68,.009,6,128),new T.MeshBasicMaterial({color:0x547989}))
 path.position.x=earth.position.x;scene.add(path)
 for(let y of [-.41,0,.41])scene.add(new T.ArrowHelper(new T.Vector3(1,0,0),new T.Vector3(-2.3,y,0),1.28,0xb48c4d,.17,.11))
 return phase=>{
  earth.rotation.y=phase*tau+1.5;moon.position.set(1.3-1.68*Math.cos(phase*tau),1.68*Math.sin(phase*tau),0)
  renderer.render(scene,cam)
 }
}
function sky(){
 orbit(f)
 const s=skyAt(phaseDay(base,f)).sun/tau
 const angle=f*tau
 for(let j=0;j<60;j++)line(...polar(89,72,j%5?60:55,j/60),...polar(89,72,63,j/60),'#aa966a',j%5?1:2)
 arc(89,72,52,s*tau-Math.PI/2,(s+f)*tau-Math.PI/2,blue,2)
 pointer(89,72,56,s,gold);pointer(89,72,43,s+f,white)
 dot(318,72,53,'#203844')
 // Project the terminator of a sphere onto its visible disc.
 for(let y=-52;y<=52;y++){
  const h=Math.sqrt(53*53-y*y),side=f<=.5?1:-1
  line(318+side*h*Math.cos(angle),72+y,318+side*h,72+y,white,1.35)
 }
 arc(318,72,53,0,tau,'#607d88')
 text('Front dial',89,153,16,gold);text('From Earth',318,153,16,blue)
 text(Math.round(360*f)+'°',201,65,21);text('angle',201,88,13,muted)
 const q=Math.round(f*4)
 const phase=Math.abs(f*4-q)<.012?['New moon','First quarter','Full moon','Last quarter','New moon'][q]:['Waxing crescent','Waxing gibbous','Waning gibbous','Waning crescent'][Math.floor(f*4)]
 $('readout').textContent=phase+' · '+Math.round(50*(1-Math.cos(angle)))+'% lit'
}
function spiral(n,t){
 const pos=u=>polar(108,113,27+66*u,t*u)
 a.beginPath()
 for(let j=0;j<=840;j++)a.lineTo(...pos(j/840*(1+1/t)))
 a.strokeStyle='#a6824a';a.lineWidth=1.4;a.stroke()
 for(let j=0;j<n;j++){
  const r=27+66*j/n
  line(...pos(j/n),...polar(108,113,r+66/t,t*j/n),j/n<f?gold:'#526b70',1.25)
 }
 const [x,y]=polar(108,113,27+66*(f+.5/t),f*t)
 line(108,113,x,y,white,2);dot(x,y,6,blue);dot(108,113,4,gold)
 text(t+' turns',108,227,15,gold)
}
function calendar(){
 spiral(235,5)
 const m=f*235,d=m*month,years=Math.min(19,m/12)
 const row=(y,label,value,k,col)=>{
  text(label,222,y,14,col,'left');line(222,y+18,398,y+18,'#25454b',9)
  line(222,y+18,222+k*176,y+18,col,9);text(value,222,y+39,15,white,'left')
 }
 row(24,'Lunar calendar',m.toFixed(1)+' months',f,blue)
 row(96,'Solar target',years.toFixed(2)+' years',years/19,gold)
 text('228 regular + 7 extra',222,179,15,white,'left')
 for(let j=0;j<7;j++)dot(232+j*25,206,7,m>=229+j?blue:'#355159')
 $('readout').textContent=f>.99999?'Only '+((235*month-19*year)*24).toFixed(1)+' hours apart':m<=228?'Gap to '+years.toFixed(2)+' solar years · '+(m*(year/12-month)).toFixed(1)+' days':(19*year-d).toFixed(1)+' days to 19 years'
}
function saros(){
 spiral(223,4)
 text('Earth turns',311,22,16,blue)
 dot(311,112,63,'#17516a')
 for(let k=1;k<=5;k++){
  a.beginPath();a.ellipse(311,112,63*k/5,63,0,0,tau);a.strokeStyle='#5295a7';a.lineWidth=1;a.stroke()
 }
 for(let j=-2;j<=2;j++){const h=Math.sqrt(63**2-(j*22)**2);line(311-h,112+j*22,311+h,112+j*22,'#5295a7')}
 arc(311,112,71,-tau/4,-tau/4+tau/3,gold,4)
 pointer(311,112,71,1/3,gold)
 text('≈ 120° extra',311,206,18,gold)
 text('shift after one cycle',311,226,13,muted)
 $('readout').textContent=(223*f).toFixed(1)+' months · '+Math.round(f*223*month).toLocaleString('en')+' days'
}
function clocks(){
 const y=f*76,q=y*Y/(223*month)
 for(const [i,title,turns,div,color] of [[0,'Games',y/4,4,gold],[1,'Exeligmos',q/3,3,blue],[2,'Callippic?',f,4,white]]){
  const x=73+137*i
  text(title,x,29,16,color);arc(x,107,60,0,tau,color,2)
  for(let j=0;j<div;j++){
   line(x,107,...polar(x,107,60,small[i].zero+small[i].dir*j/div),'#536c73')
   text(i===1?['','+8','+16'][j]:j+1,...polar(x,107,39,small[i].zero+small[i].dir*(j+.5)/div),14,color)
  }
  pointer(x,107,51,angleFor(i,y*Y),color)
  text(['4 years','≈ 54 years','76 years'][i],x,193,15,color)
  text(['Games year','Hours to add','19-year block'][i],x,216,13,muted)
 }
 $('readout').textContent=y.toFixed(1)+' years · '+(Math.floor(q+1e-8)%3*8)+' h correction'
}
function draw(){
 $('clock').value=f
 a.clearRect(0,0,420,240)
 ;[sky,calendar,saros,clocks][topic]()
 Array.from($('actions').children).forEach((el,i)=>el.setAttribute('aria-pressed',Math.abs(f-stops[topic][i][1])<.00001))
}
function pause(){
 cancelAnimationFrame(frame);frame=0;$('run').textContent='Play'
}
function tick(t){
 f=Math.min(1,f+Math.max(0,t-last)/(topic===0?12500:18000));last=t;draw()
 if(f===1)pause();else frame=requestAnimationFrame(tick)
}
function start(){
 if(f>=1)f=0
 last=performance.now();$('run').textContent='Pause';frame=requestAnimationFrame(tick)
}
function select(i,value=0){
 pause();topic=i;f=value
 menu.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 const [loc,title,p1,p2,prompt,answer,note]=topics[i]
 $('location').textContent=loc;$('question').textContent=title
 $('explanation').innerHTML='<p>'+p1+'</p><p>'+p2+'</p>'
 if(i===2)$('explanation').innerHTML+=`<svg viewBox="0 0 360 94" width="100%" role="img" aria-label="In a solar eclipse the Moon lies between Sun and Earth. In a lunar eclipse Earth is between Sun and Moon.">
 <rect width="360" height="94" rx="12" fill="#07171d"/>
 <path d="M180 12V82" stroke="#33545d"/>
 <g fill="#f6bf69"><circle cx="30" cy="57" r="17"/><circle cx="210" cy="57" r="17"/></g>
 <path d="M47 44L145 55V59L47 70ZM227 44L338 53V61L227 70Z" fill="#f6bf69" opacity=".23"/>
 <path d="M88 51L162 56V58L88 63ZM270 45L353 52V62L270 69Z" fill="#01080a"/>
 <g fill="#65bfde"><circle cx="146" cy="57" r="12"/><circle cx="270" cy="57" r="12"/></g>
 <circle cx="88" cy="57" r="6" fill="#d9e3e7"/><circle cx="331" cy="57" r="6" fill="#c47256"/>
 <g font-size="14" text-anchor="middle" fill="#fff3db"><text x="90" y="22">Η · Solar eclipse</text><text x="270" y="22">Σ · Lunar eclipse</text></g></svg>
 <p class="fine">Solar · The Moon casts a shadow on Earth.<br>Lunar · The Moon passes into Earth’s shadow.</p>`
 $('more').open=false;$('prompt').textContent=prompt
 $('answer').innerHTML='<p>'+answer+'</p><p class="fine">'+note+'</p>'
 $('chartTitle').textContent=labels[i]
 $('space').hidden=root.querySelector('.legend').hidden=i!==0
 if(!i&&!orbit)orbit=createOrbit()
 diagram.height=i===0?350:480;a.setTransform(2,0,0,2,0,0)
 diagram.setAttribute('aria-label',labels[i])
 $('actions').replaceChildren()
 for(const [label,v] of stops[i]){
  const b=document.createElement('button');b.textContent=label
  b.onclick=()=>{pause();f=v;draw()};$('actions').append(b)
 }
 $('advance').textContent=['Metonic →','Saros →','Small dials →','Sky →'][i]
 $('applyTime').hidden=false
 root.scrollTop=0;draw()
}
menu.forEach((b,i)=>b.onclick=()=>select(i))
$('advance').onclick=()=>select((topic+1)%4)
$('run').onclick=()=>frame?pause():start()
$('rewind').onclick=()=>{pause();f=0;draw()}
$('clock').oninput=()=>{pause();f=+$('clock').value;draw()}
$('applyTime').onclick=()=>{
 pause()
 const d=topic===0?phaseDay(base,f):topic===3?f*76*Y:f*month*(topic===1?235:223)
 apply(topic===0?0:2,d)
 root.close()
}
$('exitGuide').onclick=()=>root.close()
root.onclose=pause
export function openGuide(i,days,callback){
 apply=callback
 const {moon,sun}=skyAt(days)
 base=Math.min(939,Math.floor((moon-sun)/tau))
 root.showModal()
 select(i,i===3?days/(76*Y):i===0?Math.min(1,(moon-sun)/tau-base):days/month/(i===1?235:223)%1)
 if(i!==3&&f<.9999&&!matchMedia('(prefers-reduced-motion: reduce)').matches)start()
}
