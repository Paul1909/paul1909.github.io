import {T,mesh,mat,group,limb,keyModel} from './models.js';
export const rand=(seed=123)=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
const PI=Math.PI, clamp=T.MathUtils.clamp;
const geo={ball:new T.IcosahedronGeometry(1,1),sphere:new T.SphereGeometry(1,10,8),box:new T.BoxGeometry(1,1,1),cone:new T.ConeGeometry(1,1,8),cyl:new T.CylinderGeometry(.77,1,1,8)};
export class World {
 constructor(scene,kind){this.scene=scene;this.kind=kind;this.root=group(scene);this.random=rand(kind==='jungle'?8319:991);this.cells=[];this.walls=[];this.objects=[];this.spawns=[];this.batches=new Map();this.animated=[];this.bounds=kind==='jungle'?[-47,47,-81,73]:[-34,34,-69,55];this.rivers=[];this.markers=[];this.start=kind==='jungle'?[0,58]:[0,47];this.light( kind==='jungle');if(kind==='jungle')this.jungle();else this.castle();this.flush();}
 light(j){this.scene.background=new T.Color(j?0x9fd6c5:0x443e66);this.scene.fog=new T.FogExp2(j?0xbadbcb:0x514660,j?.014:.017);this.scene.add(new T.HemisphereLight(j?0xfff4cc:0xfffff2,j?0x527a5d:0x865289,2.05));const sun=new T.DirectionalLight(j?0xffe8a7:0xffce93,2.8);sun.position.set(-25,45,30);this.scene.add(sun);const fill=new T.DirectionalLight(j?0x9beaff:0xba8bff,.6);fill.position.set(30,14,-20);this.scene.add(fill);}
 inst(g,c,x,y,z,sx,sy=sx,sz=sx,rx=0,ry=0,rz=0,em=0){let k=g+'/'+c+'/'+em;if(!this.batches.has(k))this.batches.set(k,{g,c,em,ms:[]});const m=new T.Matrix4();m.compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz));this.batches.get(k).ms.push(m);}
 flush(){for(const {g,c,em,ms} of this.batches.values()){const im=new T.InstancedMesh(geo[g],mat(c,em),ms.length);ms.forEach((m,i)=>im.setMatrixAt(i,m));im.instanceMatrix.needsUpdate=true;im.receiveShadow=true;this.root.add(im);}this.batches.clear();}
 box(x,z,w,d,h,c,y=h/2){const m=mesh('box',c,x,y,z,w,h,d);this.root.add(m);return m;}
 block(x,z,w,d,h,c){const o=this.box(x,z,w,d,h,c);this.walls.push({x,z,w,d,on:true});return o;}
 circle(x,z,r){this.cells.push({x,z,r});}
 obj(type,x,z,g,data={}){g.position.set(x,0,z);this.root.add(g);const o={type,x,z,g,used:false,...data};this.objects.push(o);return o;}
 sp(type,x,z,extra={}){this.spawns.push({type,x,z,...extra});}
 tree(x,z,s=1){const r=this.random;this.inst('cyl',0x896344,x,1.9*s,z,.32*s,3.8*s,.36*s,0,0,.09);for(let i=0;i<4;i++){const a=i*PI/2+r();this.inst('cyl',0x836446,x+Math.cos(a)*.7*s,2.7*s,z+Math.sin(a)*.7*s,.15*s,1.6*s,.15*s,Math.sin(a)*.75,0,-Math.cos(a)*.75);}
 const leaves=[0x286c58,0x3d966a,0x69af72,0x398864];for(let i=0;i<5;i++){const a=r()*PI*2,p=i===0?0:1.1*s;this.inst('ball',leaves[i%4],x+Math.sin(a)*p,(3.65+r()*.9)*s,z+Math.cos(a)*p,(1.2+r()*.7)*s,1.05*s,(1.2+r()*.5)*s,0,r()*PI,0);}this.circle(x,z,.55*s);}
 palm(x,z,s=1){let r=this.random;this.inst('cyl',0xb08759,x,2*s,z,.22*s,4*s,.22*s,0,0,.1);for(let i=0;i<7;i++){let a=i*PI*2/7;this.inst('sphere',i%2?0x66b780:0x319872,x+Math.sin(a)*1.15*s,4*s,z+Math.cos(a)*1.15*s,.39*s,.17*s,1.65*s,.25,a,0); }this.circle(x,z,.45*s);}
 grass(x,z){const r=this.random;for(let i=0;i<3;i++)this.inst('cone',i%2?0x73b57b:0x3a9466,x+(r()-.5)*.35,.18,z+(r()-.5)*.35,.09,.42,.085,(r()-.5)*.35,0,(r()-.5)*.45);}
 flower(x,z,c){this.inst('cyl',0x418e55,x,.22,z,.04,.44,.04);for(let i=0;i<5;i++){const a=i*PI*2/5;this.inst('sphere',c,x+Math.cos(a)*.11,.48,z+Math.sin(a)*.11,.12,.05,.12);}this.inst('sphere',0xffdc75,x,.5,z,.08,.05,.08);}
 rock(x,z,s=1,c=0x929e92){this.inst('ball',c,x,.33*s,z,s,.68*s,.81*s,0,this.random()*3,0);if(s>.8)this.circle(x,z,s*.6);}
 chest(x,z,label='Treasure',reward=20){const g=group(null);g.add(mesh('box',0x966244,0,.33,0,1.3,.63,.86),mesh('box',0xe9b45c,0,.29,.445,1.31,.08,.045),mesh('box',0xe9b45c,0,.54,.445,1.31,.08,.045));for(let i of [-1,1])g.add(mesh('box',0xe3ba63,i*.49,.35,.455,.11,.66,.06));const lid=group(g);lid.position.set(0,.64,-.42);lid.add(mesh('box',0xbd854e,0,.12,.43,1.36,.28,.90),mesh('box',0xf7d16f,0,.13,.9,.27,.25,.07),mesh('sphere',0xffe5a1,0,.15,.9,.1,.1,.05,.1));this.obj('chest',x,z,g,{label,reward,lid});this.circle(x,z,.65);}
 crystal(x,z,label){const g=group(null);for(let i=0;i<5;i++){const a=i*2.4;let m=mesh('ico',i%2?0xffa8e5:0x9ae8f6,Math.cos(a)*.3,.6+this.random()*.5,Math.sin(a)*.3,.24,.72,.24,.23);m.rotation.z=Math.sin(a)*.25;g.add(m);}this.obj('secret',x,z,g,{label});this.animated.push({g,type:'bob',y:0});}
 beacon(x,z,color=0xffdf6b){const g=group(this.root);g.position.set(x,.08,z);const p=mesh('torus',color,0,.03,0,.65,.65,.65,.6);p.rotation.x=-PI/2;g.add(p);this.animated.push({g:p,type:'pulse'});return g;}
 ruin(x,z,rot=0){const g=group(this.root);g.position.set(x,0,z);g.rotation.y=rot;g.add(mesh('box',0xe6bf91,0,.18,0,5,.35,4.5));for(let i of [-1,1]){g.add(mesh('box',0xb79878,i*2.2,.95,0,.35,1.8,4),mesh('box',0xc7a282,i*1.65,1.4,-1.95,1.2,2.7,.36));}for(let i=0;i<7;i++){let p=mesh('box',0x9b6f59,(this.random()-.5)*3,.22,(this.random()-.5)*3,.8,.3,.3);p.rotation.y=this.random()*3;g.add(p);}this.circle(x,z,2.1);}
 river(z,bridgeX){this.rivers.push({z,w:6,bridgeX});this.box(0,z,94,6,.12,0x3aa8c0,.035);for(let i=0;i<60;i++){let x=(this.random()-.5)*94,zz=z+(this.random()-.5)*5;this.inst('box',i%2?0x73e3da:0x62c9d4,x,.11,zz,1.3+this.random()*2,.025,.08,0,0,0,.08);}for(let i=-3;i<=3;i++){this.box(bridgeX,z+i,3.4,.93,.18,0xb88957,.25);}for(let sign of [-1,1]){for(let i of [-3,0,3])this.inst('cyl',0x795d48,bridgeX+sign*1.6,.62,z+i,.1,.9,.1);this.box(bridgeX+sign*1.6,z,.13,6.5,.13,0x997252,.95);}for(let x=-46;x<=46;x+=2.3){if(Math.abs(x-bridgeX)<3)continue;this.inst('ball',0xbac4a0,x,.05,z-3.25,.95,.15,.5);this.inst('ball',0xc1c397,x,.05,z+3.25,.85,.15,.53);}}
 jungle(){
  const r=this.random;this.box(0,-4,96,156,.18,0x529d72,-.13);
  for(let i=0;i<320;i++){let x=(r()-.5)*90,z=69-r()*149;this.inst('ball',[0x64a97a,0x69af83,0x4b956b,0x7cb684][i%4],x,-.04,z,2+r()*3,.04,2+r()*3,0,r()*PI,0);}
  // A winding sandy route ties the ruins, shrines and launch clearing together.
  for(let z=64;z>=-74;z-=2.1){let x=9*Math.sin((z-20)*.046);this.inst('sphere',0xbcb489,x,.008,z,3.1,.035,2.4,0,Math.sin(z),0);}
  this.ruin(-8,55,.09);this.ruin(8,51,-.13);this.ruin(-8,65,-.12);this.ruin(9,65,.3);
  this.river(24,-20);this.river(-20,20);
  for(let i=0;i<230;i++){let x=(r()-.5)*92,z=70-r()*150;const path=9*Math.sin((z-20)*.046);if([[-13,57],[31,36],[-27,7],[27,-39],[-30,-48],[38,4],[-37,-36]].some(([a,b])=>Math.hypot(x-a,z-b)<2.8)||Math.abs(x-path)<5||Math.abs(z-24)<5||Math.abs(z+20)<5||z>47&&Math.abs(x)<14||z<-61&&Math.abs(x)<13||Math.hypot(x+27,z-7)<6||Math.hypot(x-27,z+40)<7)continue;if(i%6===0)this.palm(x,z,.8+r()*.7);else this.tree(x,z,.65+r()*.8);}
  for(let i=0;i<400;i++){let x=(r()-.5)*92,z=68-r()*150;if(Math.abs(z-24)<3.8||Math.abs(z+20)<3.8||z<-63&&Math.abs(x)<12)continue;if(i%7===0)this.flower(x,z,[0xffb4d2,0xffdb65,0xc4b4ff][i%3]);else this.grass(x,z);}
  for(let i=0;i<45;i++){let x=(r()-.5)*90,z=68-r()*150;if(Math.abs(x-9*Math.sin((z-20)*.046))<5||Math.abs(z-24)<4||Math.abs(z+20)<4)continue;this.rock(x,z,.35+r()*.8);}
  // Stepped relics, broken signs and a glowing cave.
  for(let [x,z] of [[-27,7],[27,-39]]){for(let i=0;i<4;i++){let a=i*PI/2;this.inst('box',0xa4b6a0,x+Math.cos(a)*3,.8,z+Math.sin(a)*3,.8,1.6,.8);this.inst('box',0xb8d2ad,x+Math.cos(a)*3,1.7,z+Math.sin(a)*3,1.1,.2,1.1);}this.box(x,z,5,5,.18,0x96aa99,.11);}
  this.chest(-13,57,'A diary from home',15);this.chest(31,36,'Sunberry stash',25);this.chest(-27,7,'The emerald shrine',40);this.chest(27,-39,'Forgotten observatory',40);this.chest(-30,-48,'Old pilot’s toolkit',25);this.crystal(38,4,'The hidden rainbow crystal');this.crystal(-37,-36,'Luna’s secret moonstone');
  for(let [t,x,z] of [['cheetah',-5,39],['gorilla',8,35],['cheetah',-12,15],['cheetah',12,10],['gorilla',-23,3],['cheetah',3,-1],['gorilla',14,-10],['cheetah',29,-30],['gorilla',-12,-37],['cheetah',-24,-46],['gorilla',8,-49],['cheetah',1,-58]])this.sp(t,x,z);
  const g=group(null);g.add(mesh('sphere',0xe8f2df,0,.94,0,1.55,.75,2.3),mesh('sphere',0x48bbdf,0,1.42,.26,.88,.54,1.15,.1),mesh('cone',0xeee3b0,0,.9,1.6,.75,2.2,.8));g.children.at(-1).rotation.x=PI/2;for(let i of [-1,1]){let w=mesh('box',0xdfa64a,i*1.4,.62,-.25,2.0,.18,1.45);w.rotation.y=i*.4;g.add(w,mesh('cyl',0x55777d,i*.8,.7,-1.7,.34,.55,.34));g.children.at(-1).rotation.x=PI/2;}this.obj('ship',0,-69,g);this.beacon(0,-64);this.box(0,-69,12,10,.18,0x7d9b9e,.13);for(let i=0;i<10;i++)this.inst('cyl',0xffdd66,Math.cos(i*PI/5)*5,.25,-69+Math.sin(i*PI/5)*4,.15,.35,.15,0,0,0,.4);
  // Sun fragments recovered by defeating the three guardians.
  this.sp('gorilla',-27,10,{guardian:true,label:'Emerald guardian'});this.sp('gorilla',27,-42,{guardian:true,label:'Sunstone guardian'});this.sp('cheetah',0,-62,{guardian:true,label:'Launch guardian'});this.markers=[[-27,10],[27,-42],[0,-62],[0,-69]];
 }
 keyTree(x,z,id){const g=group(null);g.add(mesh('cyl',0xb18b56,0,1.45,0,.34,2.9,.34),mesh('ico',0xeac46f,0,3.3,0,1.5,1.25,1.45));for(let i=0;i<7;i++){let a=i*PI*2/7,k=keyModel();k.position.set(Math.cos(a)*1.16,2.6+Math.sin(a*2)*.26,Math.sin(a)*1.16);k.scale.setScalar(.52);g.add(k);}this.obj('tree',x,z,g,{id});this.circle(x,z,.68);this.beacon(x,z,0xeac46f);}
 door(z,id,x=0){const w=5.8,h=5.1;const g=group(null);g.add(mesh('box',0x9c733c,0,h/2,0,w,h,.45),mesh('box',0xffdf86,0,h/2,.26,.13,h,.14));for(let i of [-1,1]){g.add(mesh('box',0xdcb04e,i*1.45,h/2,.26,2.5,h-.55,.12),mesh('torus',0xffe4a0,i*.48,2.2,.39,.15,.15,.15,.2));}
 const barrier={x,z,w,d:1.1,on:true};this.walls.push(barrier);this.obj('door',x,z,g,{id,barrier});
 this.block(-18,z,30,1.4,5.5,0xc5a165);this.block(18,z,30,1.4,5.5,0xc5a165);
 for(let s of [-1,1]){this.box(s*3.25,z,1,2.4,6.3,0xf4d58e);this.box(s*3.25,z,1.45,2.6,.5,0xfbf0b7,6.2);}this.box(0,z,8,1.6,1.1,0xf0c874,6.05);}
 castle(){const r=this.random;this.box(0,-7,70,126,.24,0xcab27c,-.16);for(let x=-32;x<=32;x+=4)for(let z=-67;z<=53;z+=4)this.inst('box',((x+z)/4)%2?0xe8d4a5:0xbcaa86,x,-.015,z,3.93,.06,3.93);
  this.block(-34,-7,1.5,124,5.3,0xcaaf7d);this.block(34,-7,1.5,124,5.3,0xcaaf7d);this.block(0,-69,68,2,6,0xcaaf7d);this.block(0,55,68,2,6,0xcaaf7d);
  this.box(0,-6,5,120,.04,0x9361a0,.032);this.box(-2.5,-6,.12,120,.05,0xe6c578,.06);this.box(2.5,-6,.12,120,.05,0xe6c578,.06);
  for(let z=48;z>-67;z-=10){for(let x of [-28,-11,11,28]){this.inst('cyl',0xf2d4a0,x,2.2,z,.56,4.4,.56);this.inst('cyl',0xad8750,x,.18,z,.85,.36,.85);this.inst('cyl',0xe8c27e,x,4.5,z,.85,.45,.85);this.circle(x,z,.58);if(x===-11||x===11){this.inst('ball',0xffb84a,x,3.6,z,.16,.36,.16,0,0,0,1.2);this.inst('ball',0xf6e08b,x,3.8,z,.10,.24,.10,0,0,0,1.2);}}}
  for(let z=46;z>-60;z-=12){for(let x of [-31,31]){this.inst('box',0x6d5978,x,2,z,1.1,3.4,2.6);this.inst('box',0xe4c17d,x+(x<0?.65:-.65),2,z,.12,2.9,2.2);}}
  this.door(23,1);this.door(-8,2);this.door(-37,3);
  this.keyTree(-22,40,1);this.keyTree(24,7,2);this.keyTree(-23,-24,3);
  this.chest(23,42,'The locksmith’s lunch',30);this.chest(-22,3,'Royal treasure',35);this.chest(24,-22,'Three tiny crowns',40);this.crystal(26,-56,'Sofia & Patricia’s star');this.crystal(-28,31,'Cupcake’s golden paw');
  for(let [type,x,z] of [['ratA',-9,40],['ratB',10,36],['ratA',-21,30],['ratB',21,8],['ratA',-18,12],['ratB',-20,0],['ratA',10,-19],['ratB',-18,-25],['ratA',23,-30],['ratC',-8,-48],['ratC',0,-49],['ratC',8,-48]])this.sp(type,x,z);
  this.sp('key',0,-60,{boss:true});this.box(0,-65,8,5,.45,0xa16c53,.22);this.box(0,-66,3,1.4,4,0xb97c5c,2);this.box(0,-65,3.4,2,.55,0xf2cd79,.83);this.markers=[[-22,40],[0,23],[24,7],[0,-8],[-23,-24],[0,-37],[0,-60]];
 }
 water(x,z){return this.rivers.some(r=>Math.abs(z-r.z)<r.w/2-.2&&Math.abs(x-r.bridgeX)>1.65);}
 solve(p,r=.6){let [x0,x1,z0,z1]=this.bounds;p.x=clamp(p.x,x0+r,x1-r);p.z=clamp(p.z,z0+r,z1-r);for(const c of this.cells){const dx=p.x-c.x,dz=p.z-c.z,d=Math.hypot(dx,dz),m=c.r+r;if(d<m){p.x=c.x+(d?dx/d:1)*m;p.z=c.z+(d?dz/d:0)*m;}}for(const b of this.walls){if(!b.on)continue;const dx=p.x-b.x,dz=p.z-b.z,ox=b.w/2+r-Math.abs(dx),oz=b.d/2+r-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)p.x+=Math.sign(dx||1)*ox;else p.z+=Math.sign(dz||1)*oz;}}}
 tick(t){for(const a of this.animated){if(a.type==='bob')a.g.position.y=a.y+Math.sin(t*1.7)*.16;if(a.type==='pulse')a.g.scale.setScalar(.65+Math.sin(t*3)*.12);}}
}
