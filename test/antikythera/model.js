import * as T from './three.min.js'
const tau=2*Math.PI,scene=new T.Scene(),camera=new T.OrthographicCamera(-3,3,3,-3,.1,80)
camera.position.z=20
const renderer=new T.WebGLRenderer({canvas:document.querySelector('#view'),antialias:true,alpha:true,preserveDrawingBuffer:true})
renderer.setPixelRatio(Math.min(2,devicePixelRatio))
function group(parent){const g=new T.Group();parent.add(g);return g}
const body=group(scene),front=group(body),rear=group(body),frame=group(body),train=group(body)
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
function texture(base,paint,wood=false){
 const c=document.createElement('canvas');c.width=c.height=1536
 const a=c.getContext('2d');a.fillStyle=base;a.fillRect(0,0,1536,1536)
 for(let j=0;j<95000;j++){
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
const plates=[zodiac,english].map(names=>texture('#614126',a=>{
 for(let s of [-1,1]){
 a.save();if(s<0)a.rotate(Math.PI)
 for(let y of [472,487,693,707]){a.fillStyle='#d7a75e';a.fillRect(-666,y,1332,4)}
 for(let i=0;i<3;i++)letters(a,names.slice(i*4,i*4+4).join('   ').toUpperCase(),643-i*57,37)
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
const dials=[zodiac,english].map(names=>texture('#34231a',a=>{
 for(let [r,col,w] of [[683,'#be8849',139],[583,'#184143',70],[747,'#ffe39d',5],[612,'#ffdb83',5],[549,'#ffdb83',6]])circle(a,r,col,w)
 for(let i=0;i<365;i++){a.save();a.rotate(-tau*i/365);a.fillStyle='#24160a';a.fillRect(-2,705,4,i%5?19:40);a.restore()}
 for(let i=0;i<12;i++){a.save();a.rotate(-tau*i/12);letters(a,names[i].toUpperCase(),655,Math.min(37,435/names[i].length),'#211206');letters(a,'♈♉♊♋♌♍♎♏♐♑♒♓'[i],582,50);a.rotate(tau/24);a.fillStyle='#ffe6a7';a.fillRect(-2,550,4,154);a.restore()}
}))
const ring=mesh(front,new T.RingGeometry(1.105,1.58,160),dials[0],0,0,1.03)
export function translateDial(on){
 plaque.material=plates[+on]
 ring.material=dials[+on]
}
for(let r of [1.1,1.58])rim(front,gold,r,.025,1.03)
disk(front,black,1.54,.03,0,0,.72)
const moving=[]
function gear(p,x,y,z,n,m,rate,pitch=.019,offset=0){
 const g=group(p);g.position.set(x,y,z);moving.push({g,rate,offset})
 const r=n*pitch,s=new T.Shape()
 for(let i=0;i<n;i++)for(let j of [0,.5]){
 const t=tau*(i+j)/n,R=r+(j?1:-1)*pitch*1.45
 s[i+j?'lineTo':'moveTo'](R*Math.cos(t),R*Math.sin(t))}
 if(n>=29){
 const h=new T.Path();h.absarc(0,0,r*.76,0,tau,true);s.holes.push(h)
 for(let i=0;i<3;i++)box(g,m,r*1.61,r*.104,.045,0,0,.024).rotation.z=i*tau/6
 rim(g,m,r*.8,.012,.046)}
 mesh(g,new T.ExtrudeGeometry(s,{depth:.048,bevelThickness:.005,bevelSize:.005,bevelSegments:1,curveSegments:30}),m)
 disk(g,m,r*.29,.068,0,0,.03);disk(g,black,.063,.08,0,0,.04);disk(g,gold,.034,.088,0,0,.04)
 return g
}
for(let [p,z,k] of [[front,.77,.0099],[train,-.26,.019]]){
 gear(p,0,0,z,64,gold,1,k)
 for(let sign of [-1,1]){
 gear(p,0,sign*102*k,z,38,bronze,-64/38,k,Math.PI/38)
 gear(p,0,sign*102*k,z+.12,48,gold,-64/38,k)
 gear(p,0,sign*30*k,z+.12,24,bronze,64/19,k,Math.PI/24)
 }}
gear(front,0,0,.945,27,gold,13.37,.012)
for(let s of [-1,1]){
 gear(train,s*1.19,s*.69,.11,28,bronze,-2.4,.017)
 gear(train,0,s*.69,.11,42,gold,1.6,.017,Math.PI/42)
 disk(train,bronze,.05,1,0,s*1.938,0)
 box(train,bronze,.13,4.6,.09,s*1.38,0,-.45)
 box(train,bronze,2.92,.14,.09,0,s*1.94,-.4)
}
disk(train,bronze,.08,.68,0,0,0)
box(train,bronze,2.87,.14,.1,0,0,-.44)
for(let sign of [-1,1]){
 box(train,bronze,1.55,.12,.09,sign*.69,sign*.69,-.4)
 for(let x of [0,sign*1.19])disk(train,bronze,.046,.62,x,sign*.69,-.14)
}
const crank=group(body);crank.position.x=1.9
function shaft(r,l,x,y,m){const b=disk(crank,m,r,l,x,y,0);b.rotation.z=Math.PI/2}
shaft(.12,.62,0,0,bronze);box(crank,gold,.09,.65,.13,.29,.29,0);shaft(.115,.42,.49,.59,wood);shaft(.12,.05,.7,.59,gold)
function hand(p,m,y,z,len){
 const h=group(p);h.position.set(0,y,z)
 box(h,m,.043,len,.031,0,len/2,0)
 mesh(h,new T.ConeGeometry(.068,.17,10),m,0,len,0)
 return h}
const sun=hand(front,gold,0,1.12,1.36),moon=hand(front,silver,0,1.21,1.16)
mesh(sun,new T.SphereGeometry(.117,32,20),gold,0,.98,0)
mesh(moon,new T.SphereGeometry(.095,32,20),silver,0,.86,0)
disk(front,bronze,.166,.12,0,0,1.23);disk(front,gold,.105,.08,0,0,1.31)
const spirals=[]
for(let [y,n,t,name] of [[1.36,235,5,'METONIC'],[-1.36,223,4,'SAROS']]){
 const radius=f=>250+485*f*t/(t+1)
 const face=texture('#825433',a=>{
 circle(a,207,'#1e3a38',410)
 for(let j=0;j<=n;j++){
 a.save();a.rotate(-tau*j*t/n);a.fillStyle='#ffda99';a.fillRect(-2,radius(j/n),4,485/(t+1))
 if(j%5===0&&j<n)letters(a,''+(j+1),radius(j/n)+35,22)
 a.restore()}
 a.beginPath()
 for(let i=0;i<=3000;i++){let f=i/3000*(t+1)/t;a.lineTo(Math.sin(tau*t*f)*radius(f),Math.cos(tau*t*f)*radius(f))}
 a.strokeStyle='#ffdb96';a.lineWidth=4;a.stroke();letters(a,name,78,59);letters(a,n+' MONTHS',-77,43)
 })
 mesh(rear,new T.CircleGeometry(1.316,144),face,0,y,.715);rim(rear,gold,1.31,.028,.73,y)
 const h=hand(rear,gold,y,.76,1.2);disk(h,gold,.09,.09,0,0,0)
 const dot=disk(h,silver,.06,.05,0,0,.05);spirals.push({h,dot,n,t,radius})
}
export function render(angle,tilt,zoom,mode,d){
 const {clientWidth:w,clientHeight:h}=renderer.domElement
 if(!w||!h)return
 if(renderer.domElement.width!==Math.floor(w*renderer.getPixelRatio())||renderer.domElement.height!==Math.floor(h*renderer.getPixelRatio()))renderer.setSize(w,h,false)
 const scale=Math.max(6.95/h,5.65/w)/zoom
 Object.assign(camera,{left:-w*scale/2,right:w*scale/2,top:h*scale/2,bottom:-h*scale/2});camera.updateProjectionMatrix()
 body.rotation.set(tilt,angle,0,'XYZ');front.visible=rear.visible=frame.visible=mode!==1
 const year=d/365.24677,months=d/29.53059
 for(const {g,rate,offset} of moving)g.rotation.z=offset-tau*year*rate
 crank.rotation.x=year*tau*5;sun.rotation.z=-tau*year;moon.rotation.z=-tau*(year+months)
 for(const {h,dot,n,t,radius} of spirals){const f=months/n%1;h.rotation.z=-tau*t*f;dot.position.y=1.316*radius(f+.5/t)/768}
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
 if(side>0)return Math.hypot(p.x,p.y)<=1.6?0:-1
 return Math.hypot(p.x,Math.abs(p.y)-1.36)<=1.33?(p.y>0?1:2):-1
}
