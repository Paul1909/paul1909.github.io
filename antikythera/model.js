import {mark,classify,colourModel} from './evidence.js'
import {M,Y,small,angleFor,planets,skyAt,calendar,months,glyphs,games,observed} from "./cycles.js"
import * as T from './three.min.js'
const tau=2*Math.PI,scene=new T.Scene(),camera=new T.OrthographicCamera(-3,3,3,-3,.1,80)
camera.position.z=20
const renderer=new T.WebGLRenderer({canvas:document.querySelector('#view'),antialias:true,alpha:true,preserveDrawingBuffer:true})
renderer.setPixelRatio(Math.min(2,devicePixelRatio))
function group(parent){const g=new T.Group();parent.add(g);return g}
const body=group(scene),front=group(body),rear=group(body),frame=group(body),train=group(body)
mark(frame,'case');mark(front,'plate');mark(rear,'backing');mark(train,'support')
rear.rotation.y=Math.PI
function lamp(x,y,z,p,col){const l=new T.DirectionalLight(col,p);l.position.set(x,y,z);scene.add(l)}
lamp(-4,6,4,2.3,0xffe5bb);lamp(3,1,-4,2,0xffdbad);lamp(5,-2,2,1.1,0xabcfff)
scene.add(new T.AmbientLight(0xffffff,1))
function metal(color,shininess=27){
 const m=new T.MeshPhongMaterial({color,shininess,specular:0x856e4b})
 // Broad reflected bands of light across the bronze.
 m.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
 float band = dot(vViewPosition.xy,vec2(1.9,1.15))+normal.x*3.;
 float glint = pow(.5+.5*cos(band),5.);
 outgoingLight *= .73+.27*sin(band*1.5)+.55*glint;
 outgoingLight += vec3(.19,.125,.055)*glint;
 #include <opaque_fragment>`)
 }
 return m
}
const gold=metal(0xe9ac52),bronze=metal(0x9c622e),black=metal(0x26180e),silver=metal(0xc5deee),green=metal(0x195454)
function texture(base,paint,wood=false,res=1536){
 const c=document.createElement('canvas');c.width=c.height=res
 const a=c.getContext('2d');a.scale(res/1536,res/1536);a.fillStyle=base;a.fillRect(0,0,1536,1536)
 for(let j=0;j<45000;j++){
 a.fillStyle=Math.random()>.48?'#ffcd8230':'#100c0a39'
 a.fillRect(Math.random()*1536,Math.random()*1536,wood?1:Math.random()*5,wood?Math.random()*120:3)}
 a.translate(768,768);a.scale(1,-1);paint?.(a)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return new T.MeshPhongMaterial({map,shininess:12,specular:0x473424})
}
function circle(a,r,color,w=3){a.strokeStyle=color;a.lineWidth=w;a.beginPath();a.arc(0,0,r,0,tau);a.stroke()}
function letters(a,s,y,size,color='#ffda90'){a.save();a.scale(1,-1);a.fillStyle=color;a.font='bold '+size+'px Georgia';a.textAlign='center';a.fillText(s,0,-y+size*.33);a.restore()}
export const zodiac='ΚΡΙΟΣ ΤΑΥΡΟΣ ΔΙΔΥΜΟΙ ΚΑΡΚΙΝΟΣ ΛΕΩΝ ΠΑΡΘΕΝΟΣ ΖΥΓΟΣ ΣΚΟΡΠΙΟΣ ΤΟΞΟΤΗΣ ΑΙΓΟΚΕΡΩΣ ΥΔΡΟΧΟΟΣ ΙΧΘΥΕΣ'.split(' ')
export const english='Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagittarius Capricorn Aquarius Pisces'.split(' ')
const wood=texture('#552915',null,true)
const plates=[0,1].map(lang=>texture('#614126',a=>{
 for(let s of [-1,1]){
 a.save();a.translate(0,s*590-590)
 for(let y of [472,487,693,707]){a.fillStyle='#d7a75e';a.fillRect(-666,y,1332,4)}
 const top=lang?['HYADES SET IN THE EVENING','TAURUS BEGINS TO RISE','LYRA RISES IN THE EVENING']:['ΥΑΔΕΣ ΔΥΟΝΤΑΙ ΕΣΠΕΡΙΑ','ΤΑΥΡΟΣ ΑΡΧΕΤΑΙ ΑΝΑΤΕΛΛΕΙΝ','ΛΥΡΑ ΕΠΙΤΕΛΛΕΙ ΕΣΠΕΡΙΑ']
 const lower=lang?['GEMINI BEGINS TO RISE','THE HYADES RISE IN THE MORNING']:['ΔΙΔΥΜΟΙ ΑΡΧΟΝΤΑΙ ΕΠΙΤΕΛΛΕΙΝ','ΥΑΣ ΕΠΙΤΕΛΛΕΙ ΕΩΙΑ']
 ;(s>0?top:lower.reverse()).forEach((str,i)=>letters(a,str,640-i*58,38))
 a.restore()}
}))
function mesh(parent,geo,mat,x=0,y=0,z=0){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);parent.add(m);return m}
function box(p,m,w,h,d,x,y,z){return mesh(p,new T.BoxGeometry(w,h,d),m,x,y,z)}
function disk(p,m,r,d,x,y,z){const o=mesh(p,new T.CylinderGeometry(r,r,d,80),m,x,y,z);o.rotation.x=Math.PI/2;return o}
function rim(p,m,r,t,z,y=0){return mesh(p,new T.TorusGeometry(r,t,8,120),m,0,y,z)}
for(let sign of [-1,1]){
 box(frame,wood,.22,5.64,1.36,1.73*sign,0,0)
 box(frame,wood,3.72,.21,1.42,0,2.91*sign,0)
 box(frame,bronze,.045,5.6,1.37,1.637*sign,0,0)
 for(let end of [-1,1]){
 box(frame,bronze,.245,.34,1.42,1.73*sign,2.62*end,0)
 for(let side of [front,rear]){
 disk(side,gold,.072,.05,sign*1.46,end*2.57,.73)
 box(side,black,.083,.014,.01,sign*1.46,end*2.57,.759).rotation.z=.5}
 }}
const plaque=box(front,plates[0],3.28,5.6,.09,0,0,.655)
box(rear,texture('#4d321e'),3.28,5.6,.1,0,0,.65)
const egypt=['ΘΩΘ ΦΑΩΦΙ ΑΘΥΡ ΧΟΙΑΚ ΤΥΒΙ ΜΕΧΙΡ ΦΑΜΕΝΩΘ ΦΑΡΜΟΥΘΙ ΠΑΧΩΝ ΠΑΥΝΙ ΕΠΕΙΦΙ ΜΕΣΟΡΗ','Thoth Phaophi Athyr Choiak Tybi Mechir Phamenoth Pharmouthi Pachon Payni Epiphi Mesore']
const dials=new Map()
let translated=false,daysOnRing=365
function getRing(){
 const key=daysOnRing+'-'+translated
 if(!dials.has(key))dials.set(key,texture('#be8849',a=>{
  for(const [r,col,w] of [[587,'#234444',94],[746,'#ffe39d',4],[640,'#42270f',5],[549,'#ffdb83',5]])circle(a,r,col,w)
  for(let i=0;i<daysOnRing;i++){
   a.save();a.rotate(-tau*i/daysOnRing);a.fillStyle='#28180f';a.fillRect(-1.5,708,3,i%5?21:39);a.restore()
  }
  for(let i=0;i<360;i++){
   a.save();a.rotate(-tau*i/360);a.fillStyle='#ffe2a5';a.fillRect(-1.2,612,2.4,i%5?8:18);a.restore()
  }
  for(let i=0;i<12;i++){
   a.save();a.rotate(-tau*(i+.5)/12)
   const name=(translated?english:zodiac)[i].toUpperCase()
   letters(a,name,581,Math.min(34,394/name.length))
   a.rotate(tau/24);a.fillStyle='#ffe6a7';a.fillRect(-2,550,4,88);a.restore()
   a.save()
   const start=daysOnRing===365?30*i:Math.ceil(29.5*i)
   a.rotate(-tau*start/daysOnRing);a.fillStyle='#29190d';a.fillRect(-2,642,4,106)
   a.rotate(-tau*15/daysOnRing)
   letters(a,egypt[+translated].split(' ')[i].toUpperCase(),674,32,'#221207');a.restore()
  }
 }))
 return dials.get(key)
}
const ring=mesh(front,new T.RingGeometry(1.105,1.58,160),getRing(),0,0,1.03)
mark(ring,'ring')
export function translateDial(on){
 translated=on;plaque.material=plates[+on];ring.material=getRing();refreshEvidence()
}
for(let r of [1.1,1.58])rim(front,gold,r,.017,1.03)
disk(front,black,1.54,.035,0,0,.73)
const cosmos=group(front)
mark(cosmos,'orbit')
const bands=[],jewels=[]
for(let i=0;i<7;i++){
 const r=.47+i*.094
 const band=group(cosmos);bands.push(band)
 mesh(band,new T.RingGeometry(r,r+.093,144),i%2?bronze:gold,0,0,.965)
 rim(band,black,r,.006,.968)
 const k=[0,1,-1,2,3,4,-1][i]
 if(k>=0){
  const bead=mesh(band,new T.SphereGeometry(.047,24,16),metal(planets[k][3]),0,r+.047,1.014)
  jewels.push(bead)
  mesh(band,new T.SphereGeometry(.017,12,10),black,0,-r-.047,.975)
 }
}
disk(front,bronze,.47,.06,0,0,1)
disk(front,gold,.175,.06,0,0,1.21)
const dome=mesh(front,new T.SphereGeometry(.157,40,24),gold,0,0,1.235)
const moving=[]
function gear(p,x,y,z,n,m,rate,pitch=.019,offset=0){
 const g=group(p);g.position.set(x,y,z);moving.push({g,rate,offset})
 const r=n*pitch,s=new T.Shape()
 for(let i=0;i<n;i++)for(let j of [0,.5]){
 const t=tau*(i+j)/n,R=r+(j?1:-1)*pitch*1.45
 s[i+j?'lineTo':'moveTo'](R*Math.cos(t),R*Math.sin(t))}
 if(n>=55){
 const h=new T.Path();h.absarc(0,0,r*.76,0,tau,true);s.holes.push(h)
 for(let i=0;i<2;i++)box(g,m,r*1.61,r*.104,.045,0,0,.024).rotation.z=i*tau/4
 rim(g,m,r*.8,.012,.046)}
 mesh(g,new T.ExtrudeGeometry(s,{depth:.048,bevelThickness:.002,bevelSize:.002,bevelSegments:1,curveSegments:30}),m)
 disk(g,m,r*.29,.068,0,0,.03);disk(g,black,.063,.08,0,0,.04);disk(g,gold,.034,.088,0,0,.04)
 return g
}
const crank=group(body);crank.position.x=1.9
function shaft(r,l,x,y,m){const b=disk(crank,m,r,l,x,y,0);b.rotation.z=Math.PI/2}
shaft(.12,.62,0,0,bronze);box(crank,gold,.09,.65,.13,.29,.29,0);shaft(.115,.42,.49,.59,wood);shaft(.12,.05,.7,.59,gold)
function hand(p,m,y,z,len){
 const h=group(p);h.position.set(0,y,z)
 box(h,m,.023,len,.031,0,len/2,0)
 mesh(h,new T.ConeGeometry(.041,.11,10),m,0,len,0)
 return h}
const sun=hand(front,gold,0,1.101,1.304),moon=hand(front,silver,0,1.17,1.26)
mesh(sun,new T.SphereGeometry(.065,32,20),gold,0,.705,1e-3)
for(let i=0;i<12;i++){
 const ray=group(sun);ray.position.y=.705;ray.rotation.z=i*tau/12
 mesh(ray,new T.ConeGeometry(.012,.064,5),gold,0,.088,0)
}
const ball=group(moon);ball.position.y=.385
for(let i=0;i<2;i++)mesh(ball,new T.SphereGeometry(.091,40,24,i*Math.PI,Math.PI),new T.MeshBasicMaterial({color:i?0xf4edda:0x0e1119}))
const node=group(cosmos)
box(node,black,.016,2.24,.018,0,0,1.067)
for(let s of [-1,1])mesh(node,new T.ConeGeometry(.034,.115,6),bronze,0,1.13*s,1.067).rotation.z=s<0?Math.PI:0
const date=hand(front,bronze,0,1.05,1.47)
mark(crank,'crank');mark(dome,'dome');mark(node,'nodes');mark(date,'date')
mark(moon,'moon');mark(sun,'sun');mark(ball,'ball')
const spirals=[]
for(let [y,n,t] of [[1.36,235,5],[-1.36,223,4]]){
 const width=(748-428)/(t+1),radius=f=>428+width*t*f
 const face=texture('#916638',a=>{
  circle(a,211,'#233e38',421)
  for(let j=0;j<=n;j++){
   a.save();a.rotate(-tau*j*t/n);a.fillStyle='#3e2818';a.fillRect(-1,radius(j/n),2,width)
   a.rotate(-tau*.5*t/n)
   const v=radius((j+.5)/n)+width*.5
   if(n===235&&j<n){
    const cell=calendar[j],word=months[cell.m],half=Math.ceil(word.length/2)
    letters(a,word.slice(0,half),v+10,14,'#23160b')
    letters(a,word.slice(half),v-6,14,'#23160b')
    if(cell.extra)letters(a,'Β',v-19,10)
   }else if(j<n&&glyphs[j+1])letters(a,glyphs[j+1],v,24,observed.has(j+1)?'#fff0bb':'#331e0c')
   a.restore()
  }
  a.beginPath()
  for(let i=0;i<=3000;i++){let f=i/3000*(t+1)/t;a.lineTo(Math.sin(tau*t*f)*radius(f),Math.cos(tau*t*f)*radius(f))}
  a.strokeStyle='#362516';a.lineWidth=4;a.stroke()
  circle(a,422,'#f1c577',3)
 })
 mark(mesh(rear,new T.CircleGeometry(1.316,160),face,0,y,.715),n===235?'metonic':'saros');rim(rear,gold,1.31,.022,.73,y)
 const h=mark(group(rear),'hand');h.position.set(0,y,.91)
 box(h,gold,.026,1.295,.022,0,.6475,0)
 disk(h,bronze,.075,.08,0,0,0);disk(h,gold,.045,.09,0,0,0)
 const dot=disk(h,silver,.045,.05,0,0,.024);spirals.push({h,dot,n,t,radius})
}
const sub=small.map(({x,y,r,zero,dir,n,labels},i)=>{
 const mount=group(rear);mount.position.set(x,y,.731)
 const face=texture(i===2?'#67462b':'#be8a49',a=>{
  circle(a,713,'#352319',10)
  circle(a,466,'#352319',6)
  for(let j=0;j<n;j++){
   a.save();a.rotate(-tau*(zero+dir*j/n))
   a.fillStyle='#37210e';a.fillRect(-6,0,12,713)
   a.rotate(-tau*dir*.5/n)
   const ink=i===2?'#ffe0a6':'#251a0f'
   letters(a,labels[j],306,187,ink)
   if(i===0)games[j][0].split(' · ').forEach((s,k)=>letters(a,s,606-k*78,71,ink))
   a.restore()
  }
 },false,512)
 mesh(mount,new T.CircleGeometry(r,96),face)
 rim(mount,gold,r,.012,.012)
 const h=group(mount);h.position.z=.046
 box(h,black,.019,r*.79,.012,0,r*.395,0)
 mesh(h,new T.ConeGeometry(.026,.065,8),black,0,r*.8,0)
 disk(h,gold,.042,.034,0,0,0);disk(h,black,.022,.04,0,0,0)
 mark(mount,['games','exeligmos','callippic'][i]);if(i!==2)mark(h,'hand')
 return {mount,h}
})

// Kinematic layout. Pairs share a pitch within each mesh. Axial distances are
// separated for inspection. All rates are turns per revolution of b1.
const backTrain=group(train),carrier=group(train),planetTrain=group(carrier)
const hypothetical=mark(group(backTrain),'callDrive')
mark(planetTrain,'planetDrive')
const B=[0,0],L=[-.67,.05],C=[.665,-.12],D=[.185,-.43],E=[0,-.97],N=[0,1.36],G=[0,-1.36],U=[.235,.6]
const Lrate=-64/38,Mr=-Lrate*53/96,Nr=-5/19,Er=-Mr*27/223,Fr=-Er*188/53,Gr=-Fr*30/54,Dr=64/38*48/24
function wheel(parent,p,z,n,rate,pitch,off=0,m=bronze){
 const g=gear(parent,...p,z,n,m,rate,pitch,off)
 if(parent===backTrain)mark(g,'gear')
 g.scale.z=.51
 return g
}
function pair(parent,p,q,z,n,k,rate){
 const phi=Math.atan2(q[1]-p[1],q[0]-p[0]),pitch=Math.hypot(q[0]-p[0],q[1]-p[1])/(n+k)
 return [wheel(parent,p,z,n,rate,pitch,phi),wheel(parent,q,z,k,-rate*n/k,pitch,phi+Math.PI-Math.PI/k,gold)]
}
wheel(backTrain,B,.01,224,1,1.51/224,0,gold)
const input=wheel(backTrain,[1.49,0],.308,48,224/48,.0063)
disk(backTrain,bronze,.02,.31,1.49,0,.155)
input.rotation.order='YZX';input.rotation.y=Math.PI/2
pair(backTrain,B,L,-.05,64,38,1)
wheel(backTrain,C,-.05,38,Lrate,Math.hypot(...C)/102,Math.PI/38,gold)
pair(backTrain,L,U,-.11,53,96,Lrate)
mark(pair(backTrain,U,N,-.17,15,53,Mr)[1],'link') // n1
mark(pair(backTrain,N,[-.39,1.36],-.24,57,60,Nr)[0],'link') // n3
pair(hypothetical,N,[.22,1.61],-.3,15,60,Nr)
pair(hypothetical,[.22,1.61],[.39,1.36],-.36,12,60,-Nr/4)
mark(pair(backTrain,U,E,-.235,27,223,Mr)[0],'link') // m3
pair(backTrain,E,[-.716,-1.61],-.305,188,53,Er)
pair(backTrain,[-.716,-1.61],G,-.37,30,54,Fr)
pair(backTrain,G,[.31,-1.57],-.43,20,60,Gr)
pair(backTrain,[.31,-1.57],[0,-1.75],-.49,15,60,-Gr/3)
pair(backTrain,C,D,-.12,48,24,Lrate)
pair(backTrain,D,E,-.175,127,32,Dr)
// Bridge bars and pivots behind the rear trains.
for(const [u,v] of [[B,L],[L,U],[U,N],[N,[-.39,1.36]],[B,C],[C,D],[D,E],[E,G],[G,[0,-1.75]],[E,[-.716,-1.61]]]){
 const x=v[0]-u[0],y=v[1]-u[1]
 box(backTrain,bronze,Math.hypot(x,y),.088,.025,(v[0]+u[0])/2,(v[1]+u[1])/2,-.56).rotation.z=Math.atan2(y,x)
}
const table=mark(group(backTrain),'pin');table.position.y=E[1]
const anomalistic=-254/19-Er
const [,pinWheel]=pair(table,B,[0,-.59],-.44,50,50,anomalistic)
const [slotWheel,returnWheel]=pair(table,[0,-.57],B,-.5,50,50,-anomalistic)
// Align the pin and slot at apogee, compensating the half-tooth mesh offset.
const pin=group(pinWheel);pin.rotation.z=Math.PI/50
disk(pin,gold,.017,.23,.182,0,-.065)
box(slotWheel,black,.134,.04,.025,.18,0,-.016)
const [output,moonGear]=pair(backTrain,E,B,-.375,32,32,-254/19)
for(const [x,y] of [B,L,C,D,N,E,G,U,[-.716,-1.61],[.31,-1.57]])disk(backTrain,bronze,.027,.57,x,y,-.25)
// UCL 2021 Fig. 3. The front assembly is animated in the rotating frame.
// Some wheels are shared by the different branches.
const ap=(r,t)=>[r*Math.cos(t),r*Math.sin(t)]
function ep(p,z,n,rate,pitch=0.0042,m=gold){
 return wheel(planetTrain,p,z,n,rate,pitch,0,m)
}
const k=.0042
ep(B,.095,51,-1)
for(const [a,b,c,d,t] of [[72,89,40,20,0],[44,34,26,63,Math.PI]]){
 const p=ap((51+a)*k,t),q=ap((51+a+b+c)*k,t)
 ep(p,.095,a,51/a);ep(p,.15,b,51/a,k,bronze)
 ep(q,.15,c,-51*b/(a*c))
 const v=ap((c+d)*k,t+Math.PI/2)
 ep([q[0]+v[0],q[1]+v[1]],.15,d,51*b/(a*d),k,bronze)
}
const axis=ap(111*k,Math.PI/2)
ep(B,.205,49,-1);ep(axis,.205,62,49/62);ep(axis,.26,64,49/62,k,bronze);ep(B,.26,48,-98/93,111*k/112)
ep(B,.325,56,-1)
for(const [a,t] of [[52,Math.PI/2],[64,-Math.PI/2]])ep(ap((56+a)*k,t),.325,a,56/a)
ep(ap(216*k,Math.PI/2),.325,56,-1,k,bronze)
for(const [a,b,d,e,t,sign,z] of [[52,61,68,86,Math.PI/2,1,.385],[64,45,43,65,-Math.PI/2,1,.385],[64,38,71,80,-Math.PI/2,-1,.445]]){
 const p=ap((56+a)*k,t),q=[p[0]+sign*(b+40)*k,p[1]],v=[q[0]+sign*(d+40)*k,q[1]]
 ep(p,z,b,56/a,k,bronze);ep(q,z,40,-56*b/(a*40));ep(v,z,d,56*b/(a*d),k,bronze)
 const pitch=Math.hypot(...v)/(2*e)
 const top=e===86?.5:e===65?.555:.61
 ep(v,top,e,56*b/(a*d),pitch);ep(B,top,e,-56*b/(a*d),pitch,bronze)
}
for(const part of [...planetTrain.children]){
 const {x,y,z}=part.position
 if(!x&&!y)continue
 box(planetTrain,bronze,Math.hypot(x,y),.042,.018,x/2,y/2,.065).rotation.z=Math.atan2(y,x)
 disk(planetTrain,bronze,.017,z-.025,x,y,(z+.095)/2)
}
let overlay=false,selection=-1
function refreshEvidence(){if(overlay)colourModel(body,true,selection)}
export function setEvidence(on,filter=-1){
 overlay=on;selection=filter
 colourModel(body,on,filter)
}
const picker=new T.Raycaster()
export function identify(x,y){
 const r=renderer.domElement.getBoundingClientRect()
 picker.setFromCamera(new T.Vector2(2*(x-r.left)/r.width-1,1-2*(y-r.top)/r.height),camera)
 const parts=[]
 body.traverseVisible(o=>{if(o.isMesh)parts.push(o)})
 const hit=picker.intersectObjects(parts,false)[0]
 return hit?classify(hit.object):null
}
let layer=0,focus=-1
export function options({callippic,planetary,calendarDays,gears,inspect}){
 if(callippic!==undefined)sub[2].mount.visible=hypothetical.visible=callippic
 if(planetary!==undefined)cosmos.visible=planetTrain.visible=planetary
 if(calendarDays){daysOnRing=calendarDays;ring.material=getRing();refreshEvidence()}
 if(gears!==undefined)layer=gears
 if(inspect!==undefined)focus=inspect
}
export function render(angle,tilt,zoom,mode,d){
 const {clientWidth:w,clientHeight:h}=renderer.domElement
 if(!w||!h)return
 if(renderer.domElement.width!==Math.floor(w*renderer.getPixelRatio())||renderer.domElement.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false)
 const close=focus>=0&&mode===2
 const scale=close?Math.max(.94/h,1.13/w)/zoom:mode===1?Math.max((layer===2?3.6:4.85)/h,4.9/w)/zoom:Math.max(6.95/h,5.65/w)/zoom
 camera.position.x=close?small[focus].x:0
 camera.position.y=close?small[focus].y:0
 Object.assign(camera,{left:-w*scale/2,right:w*scale/2,top:h*scale/2,bottom:-h*scale/2});camera.updateProjectionMatrix()
 body.rotation.set(tilt,angle,0,'XYZ');front.visible=rear.visible=frame.visible=mode!==1
 const year=d/Y,months=d/M,sky=skyAt(d)
 train.visible=mode===1;crank.visible=mode!==1||layer!==2
 backTrain.visible=layer!==2;carrier.visible=layer!==1
 carrier.rotation.z=-tau*year
 table.rotation.z=-tau*year*Er
 for(const {g,rate,offset} of moving)g.rotation.z=offset-tau*year*rate
 slotWheel.rotation.z-=sky.lunar;returnWheel.rotation.z+=sky.lunar
 output.rotation.z+=sky.lunar;moonGear.rotation.z-=sky.lunar
 crank.rotation.x=year*tau*224/48
 sun.rotation.z=-sky.sun;moon.rotation.z=-sky.moon;date.rotation.z=-tau*year
 node.rotation.z=-sky.node
 ball.rotation.y=sky.phase*tau
 const [me,ve,ma,ju,sa]=sky.wander
 ;[me,ve,sky.sun,ma,ju,sa,tau*year].forEach((v,i)=>bands[i].rotation.z=-v)
 sub.forEach(({h},i)=>h.rotation.z=-tau*angleFor(i,d))
 for(const {h,dot,n,t,radius} of spirals){h.visible=!close;const f=(months/n+1e-12)%1;h.rotation.z=-tau*t*f;dot.position.y=1.316*radius(f+.5/t)/768}
 renderer.render(scene,camera)
}

// Intersect a tap with the outward-facing dial plane in instrument coordinates.
export function dialAt(x,y){
 const r=renderer.domElement.getBoundingClientRect()
 const ray=new T.Raycaster()
 ray.setFromCamera(new T.Vector2(2*(x-r.left)/r.width-1,1-2*(y-r.top)/r.height),camera)
 ray.ray.applyMatrix4(body.matrixWorld.clone().invert())
 const side=ray.ray.direction.z<0?1:-1
 if(Math.abs(ray.ray.direction.z)<.16)return -1
 const p=ray.ray.at(((side>0?1.03:-.715)-ray.ray.origin.z)/ray.ray.direction.z,new T.Vector3())
 if(side<0){const i=small.findIndex((s,j)=>sub[j].mount.visible&&Math.hypot(-p.x-s.x,p.y-s.y)<s.r+.024);if(i>=0)return 3+i}
 if(side>0)return Math.hypot(p.x,p.y)<=1.6?0:-1
 return Math.hypot(p.x,Math.abs(p.y)-1.36)<=1.33?(p.y>0?1:2):-1
}
