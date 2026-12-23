var uf=0,Hu=1,hf=2;var Vr=1,ff=2,Vo=3,Ps=0,bn=1,Ie=2,to=0,Go=1,pi=2,Vu=3,Gu=4,df=5;var eo=100,pf=101,mf=102,gf=103,xf=104,vf=200,yf=201,_f=202,Mf=203,Wu=204,Xu=205,bf=206,Sf=207,wf=208,Ef=209,Tf=210,Af=211,Rf=212,Cf=213,Pf=214,ac=0,cc=1,lc=2,Do=3,uc=4,hc=5,fc=6,dc=7,qu=0,If=1,Lf=2,Ni=0,Yu=1,Zu=2,$u=3,Gr=4,Ku=5,Ju=6,ju=7;var Qu=300,no=301,Wo=302,Bc=303,kc=304,hi=1e3,li=1001,pc=1002,en=1003,Nf=1004;var Wr=1005;var Ve=1006,Hc=1007;var Sn=1008;var qe=1009,th=1010,eh=1011,Xo=1012,Vc=1013,Jn=1014,Hn=1015,Ai=1016,Gc=1017,Wc=1018,io=1020,nh=35902,ih=35899,sh=1021,oh=1022,nn=1023,ss=1026,as=1027,qo=1028,Xc=1029,Is=1030,qc=1031;var Yc=1033,Xr=33776,qr=33777,Yr=33778,Zr=33779,Zc=35840,$c=35841,Kc=35842,Jc=35843,jc=36196,Qc=37492,tl=37496,el=37488,nl=37489,$r=37490,il=37491,sl=37808,ol=37809,rl=37810,al=37811,cl=37812,ll=37813,ul=37814,hl=37815,fl=37816,dl=37817,pl=37818,ml=37819,gl=37820,xl=37821,vl=36492,yl=36494,_l=36495,Ml=36283,bl=36284,Kr=36285,Sl=36286;var Rr=2300,mc=2301,oc=2302,Uu=2303,zu=2400,Ou=2401,Fu=2402;var Df=3200;var rh=0,Uf=1,jn="",je="srgb",Cr="srgb-linear",Pr="linear",Le="srgb";var rc=7680;var zf=519,Of=512,Ff=513,Bf=514,Jr=515,kf=516,Hf=517,ah=518,ch=519,Vf=35044;var jr="300 es",ui=2e3,Ir=2001;function jm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gf(){let i=Lr("canvas");return i.style.display="block",i}var U0={},Uo=null;function lh(...i){let t="THREE."+i.shift();Uo?Uo("log",t,...i):console.log(t,...i)}function Wf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=Wf(i);let t="THREE."+i.shift();if(Uo)Uo("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=Wf(i);let t="THREE."+i.shift();if(Uo)Uo("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Er(...i){let t=i.join(" ");t in U0||(U0[t]=!0,ie(...i))}function Xf(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}var qf={[ac]:ac,[lc]:fc,[uc]:uc,[Do]:hc,[cc]:cc,[fc]:lc,[dc]:dc,[hc]:Do},Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],z0=1234567,Tr=Math.PI/180,zo=180/Math.PI;function Yo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function uh(i,t){return(i%t+t)%t}function t1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function e1(i,t,e){return i!==t?(e-i)/(t-i):0}function Ar(i,t,e){return(1-e)*i+e*t}function n1(i,t,e,n){return Ar(i,t,1-Math.exp(-e*n))}function i1(i,t=1){return t-Math.abs(uh(i,t*2)-t)}function s1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function o1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function r1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function a1(i,t){return i+Math.random()*(t-i)}function c1(i){return i*(.5-Math.random())}function l1(i){i!==void 0&&(z0=i);let t=z0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function u1(i){return i*Tr}function h1(i){return i*zo}function f1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function d1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function p1(i,t,e,n,s){let o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),u=r((t+n)/2),f=o((t-n)/2),h=r((t-n)/2),p=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*u,c*f,c*h,a*l);break;case"YZY":i.set(c*h,a*u,c*f,a*l);break;case"ZXZ":i.set(c*f,c*h,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yf(i,t){if(t.constructor===Float32Array)return i;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Zf(i,t){if(t.constructor===Float32Array)return i;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Zo={DEG2RAD:Tr,RAD2DEG:zo,generateUUID:Yo,clamp:Se,euclideanModulo:uh,mapLinear:t1,inverseLerp:e1,lerp:Ar,damp:n1,pingpong:i1,smoothstep:s1,smootherstep:o1,randInt:r1,randFloat:a1,randFloatSpread:c1,seededRandom:l1,degToRad:u1,radToDeg:h1,isPowerOfTwo:f1,ceilPowerOfTwo:d1,floorPowerOfTwo:hh,setQuaternionFromProperEuler:p1,normalize:Zf,denormalize:Yf},pe=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=o[r+0],p=o[r+1],g=o[r+2],y=o[r+3];if(f!==y||c!==h||l!==p||u!==g){let m=c*h+l*p+u*g+f*y;m<0&&(h=-h,p=-p,g=-g,y=-y,m=-m);let d=1-a;if(m<.9995){let x=Math.acos(m),E=Math.sin(x);d=Math.sin(d*x)/E,a=Math.sin(a*x)/E,c=c*d+h*a,l=l*d+p*a,u=u*d+g*a,f=f*d+y*a}else{c=c*d+h*a,l=l*d+p*a,u=u*d+g*a,f=f*d+y*a;let x=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=x,l*=x,u*=x,f*=x}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,o,r){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=o[r],h=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+u*f+c*p-l*h,t[e+1]=c*g+u*h+l*f-a*p,t[e+2]=l*g+u*p+a*h-c*f,t[e+3]=u*g-a*f-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),f=a(o/2),h=c(n/2),p=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f+h*p*g;break;case"YZX":this._x=h*u*f+l*p*g,this._y=l*p*f+h*u*g,this._z=l*u*g-h*p*f,this._w=l*u*f-h*p*g;break;case"XZY":this._x=h*u*f-l*p*g,this._y=l*p*f-h*u*g,this._z=l*u*g+h*p*f,this._w=l*u*f+h*p*g;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],f=e[10],h=n+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(o-l)*p,this._z=(r-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(o-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(r-s)/p,this._x=(o+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-n*l,this._z=o*u+r*l+n*c-s*a,this._w=r*u-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,o=-o,r=-r,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,e=Math.sin(e*l)/u,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+o*e,this._w=this._w*c+r*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+o*e,this._w=this._w*c+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},it=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(O0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(O0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),u=2*(a*e-o*s),f=2*(o*n-r*e);return this.x=e+c*l+r*f-a*u,this.y=n+c*u+a*l-o*f,this.z=s+c*f+o*u-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mu.copy(this).projectOnVector(t),this.sub(mu)}reflect(t){return this.sub(mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mu=new it,O0=new We,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,o,r,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],g=n[8],y=s[0],m=s[3],d=s[6],x=s[1],E=s[4],w=s[7],A=s[2],_=s[5],v=s[8];return o[0]=r*y+a*x+c*A,o[3]=r*m+a*E+c*_,o[6]=r*d+a*w+c*v,o[1]=l*y+u*x+f*A,o[4]=l*m+u*E+f*_,o[7]=l*d+u*w+f*v,o[2]=h*y+p*x+g*A,o[5]=h*m+p*E+g*_,o[8]=h*d+p*w+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8];return e*r*u-e*a*l-n*o*u+n*a*c+s*o*l-s*r*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=u*r-a*l,h=a*c-u*o,p=l*o-r*c,g=e*f+n*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=f*y,t[1]=(s*l-u*n)*y,t[2]=(a*n-s*r)*y,t[3]=h*y,t[4]=(u*e-s*c)*y,t[5]=(s*o-a*e)*y,t[6]=p*y,t[7]=(n*c-l*e)*y,t[8]=(r*e-n*o)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){let c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return Er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gu.makeScale(t,e)),this}rotate(t){return Er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gu.makeRotation(-t)),this}translate(t,e){return Er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gu=new ae,F0=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),B0=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m1(){let i={enabled:!0,workingColorSpace:Cr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Le&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Le&&(s.r=No(s.r),s.g=No(s.g),s.b=No(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cr]:{primaries:t,whitePoint:n,transfer:Pr,toXYZ:F0,fromXYZ:B0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:Le,toXYZ:F0,fromXYZ:B0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}var be=m1();function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function No(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yo,gc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yo===void 0&&(yo=Lr("canvas")),yo.width=t.width,yo.height=t.height;let s=yo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yo}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=is(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(is(e[n]/255)*255):e[n]=is(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g1=0,Oo=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Yo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(xu(s[r].image)):o.push(xu(s[r]))}else o=xu(s);n.url=o}return e||(t.images[this.uuid]=n),n}};function xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?gc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var x1=0,vu=new it,Dn=class i extends Ii{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=li,s=li,o=Ve,r=Sn,a=nn,c=qe,l=i.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Yo(),this.name="",this.source=new Oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hi:t.x=t.x-Math.floor(t.x);break;case li:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hi:t.y=t.y-Math.floor(t.y);break;case li:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Qu;Dn.DEFAULT_ANISOTROPY=1;var Ae=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o,c=t.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],g=c[9],y=c[2],m=c[6],d=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+y)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(l+1)/2,w=(p+1)/2,A=(d+1)/2,_=(u+h)/4,v=(f+y)/4,M=(g+m)/4;return E>w&&E>A?E<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(E),s=_/n,o=v/n):w>A?w<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(w),n=_/s,o=M/s):A<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(A),n=v/o,s=M/o),this.set(n,s,o,e),this}let x=Math.sqrt((m-g)*(m-g)+(f-y)*(f-y)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(f-y)/x,this.z=(h-u)/x,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xc=class extends Ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=new Dn({width:t,height:e,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Oo(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends xc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Li=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends Dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,o,r,a,c,l,u,f,h,p,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,u,f,h,p,g,y,m)}set(t,e,n,s,o,r,a,c,l,u,f,h,p,g,y,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=o,d[5]=r,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=y,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_o.setFromMatrixColumn(t,0).length(),o=1/_o.setFromMatrixColumn(t,1).length(),r=1/_o.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),f=Math.sin(o);if(t.order==="XYZ"){let h=r*u,p=r*f,g=a*u,y=a*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=p+g*l,e[5]=h-y*l,e[9]=-a*c,e[2]=y-h*l,e[6]=g+p*l,e[10]=r*c}else if(t.order==="YXZ"){let h=c*u,p=c*f,g=l*u,y=l*f;e[0]=h+y*a,e[4]=g*a-p,e[8]=r*l,e[1]=r*f,e[5]=r*u,e[9]=-a,e[2]=p*a-g,e[6]=y+h*a,e[10]=r*c}else if(t.order==="ZXY"){let h=c*u,p=c*f,g=l*u,y=l*f;e[0]=h-y*a,e[4]=-r*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*u,e[9]=y-h*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){let h=r*u,p=r*f,g=a*u,y=a*f;e[0]=c*u,e[4]=g*l-p,e[8]=h*l+y,e[1]=c*f,e[5]=y*l+h,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){let h=r*c,p=r*l,g=a*c,y=a*l;e[0]=c*u,e[4]=y-h*f,e[8]=g*f+p,e[1]=f,e[5]=r*u,e[9]=-a*u,e[2]=-l*u,e[6]=p*f+g,e[10]=h-y*f}else if(t.order==="XZY"){let h=r*c,p=r*l,g=a*c,y=a*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=h*f+y,e[5]=r*u,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*u,e[10]=y*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v1,t,y1)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),vs.crossVectors(n,Yn),vs.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),vs.crossVectors(n,Yn)),vs.normalize(),za.crossVectors(Yn,vs),s[0]=vs.x,s[4]=za.x,s[8]=Yn.x,s[1]=vs.y,s[5]=za.y,s[9]=Yn.y,s[2]=vs.z,s[6]=za.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],g=n[2],y=n[6],m=n[10],d=n[14],x=n[3],E=n[7],w=n[11],A=n[15],_=s[0],v=s[4],M=s[8],L=s[12],I=s[1],z=s[5],U=s[9],V=s[13],O=s[2],D=s[6],R=s[10],P=s[14],F=s[3],B=s[7],b=s[11],S=s[15];return o[0]=r*_+a*I+c*O+l*F,o[4]=r*v+a*z+c*D+l*B,o[8]=r*M+a*U+c*R+l*b,o[12]=r*L+a*V+c*P+l*S,o[1]=u*_+f*I+h*O+p*F,o[5]=u*v+f*z+h*D+p*B,o[9]=u*M+f*U+h*R+p*b,o[13]=u*L+f*V+h*P+p*S,o[2]=g*_+y*I+m*O+d*F,o[6]=g*v+y*z+m*D+d*B,o[10]=g*M+y*U+m*R+d*b,o[14]=g*L+y*V+m*P+d*S,o[3]=x*_+E*I+w*O+A*F,o[7]=x*v+E*z+w*D+A*B,o[11]=x*M+E*U+w*R+A*b,o[15]=x*L+E*V+w*P+A*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],u=t[2],f=t[6],h=t[10],p=t[14],g=t[3],y=t[7],m=t[11],d=t[15],x=c*p-l*h,E=a*p-l*f,w=a*h-c*f,A=r*p-l*u,_=r*h-c*u,v=r*f-a*u;return e*(y*x-m*E+d*w)-n*(g*x-m*A+d*_)+s*(g*E-y*A+d*v)-o*(g*w-y*_+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],o=t[1],r=t[5],a=t[9],c=t[2],l=t[6],u=t[10];return e*(r*u-a*l)-n*(o*u-a*c)+s*(o*l-r*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],u=t[8],f=t[9],h=t[10],p=t[11],g=t[12],y=t[13],m=t[14],d=t[15],x=e*a-n*r,E=e*c-s*r,w=e*l-o*r,A=n*c-s*a,_=n*l-o*a,v=s*l-o*c,M=u*y-f*g,L=u*m-h*g,I=u*d-p*g,z=f*m-h*y,U=f*d-p*y,V=h*d-p*m,O=x*V-E*U+w*z+A*I-_*L+v*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/O;return t[0]=(a*V-c*U+l*z)*D,t[1]=(s*U-n*V-o*z)*D,t[2]=(y*v-m*_+d*A)*D,t[3]=(h*_-f*v-p*A)*D,t[4]=(c*I-r*V-l*L)*D,t[5]=(e*V-s*I+o*L)*D,t[6]=(m*w-g*v-d*E)*D,t[7]=(u*v-h*w+p*E)*D,t[8]=(r*U-a*I+l*M)*D,t[9]=(n*I-e*U-o*M)*D,t[10]=(g*_-y*w+d*x)*D,t[11]=(f*w-u*_-p*x)*D,t[12]=(a*L-r*z-c*M)*D,t[13]=(e*z-n*L+s*M)*D,t[14]=(y*E-g*A-m*x)*D,t[15]=(u*A-f*E+h*x)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,u=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,u=r+r,f=a+a,h=o*l,p=o*u,g=o*f,y=r*u,m=r*f,d=a*f,x=c*l,E=c*u,w=c*f,A=n.x,_=n.y,v=n.z;return s[0]=(1-(y+d))*A,s[1]=(p+w)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(p-w)*_,s[5]=(1-(h+d))*_,s[6]=(m+x)*_,s[7]=0,s[8]=(g+E)*v,s[9]=(m-x)*v,s[10]=(1-(h+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),e.identity(),this;let r=_o.set(s[0],s[1],s[2]).length(),a=_o.set(s[4],s[5],s[6]).length(),c=_o.set(s[8],s[9],s[10]).length();o<0&&(r=-r),_i.copy(this);let l=1/r,u=1/a,f=1/c;return _i.elements[0]*=l,_i.elements[1]*=l,_i.elements[2]*=l,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=f,_i.elements[9]*=f,_i.elements[10]*=f,e.setFromRotationMatrix(_i),n.x=r,n.y=a,n.z=c,this}makePerspective(t,e,n,s,o,r,a=ui,c=!1){let l=this.elements,u=2*o/(e-t),f=2*o/(n-s),h=(e+t)/(e-t),p=(n+s)/(n-s),g,y;if(c)g=o/(r-o),y=r*o/(r-o);else if(a===ui)g=-(r+o)/(r-o),y=-2*r*o/(r-o);else if(a===Ir)g=-r/(r-o),y=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ui,c=!1){let l=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),p=-(n+s)/(n-s),g,y;if(c)g=1/(r-o),y=r/(r-o);else if(a===ui)g=-2/(r-o),y=-(r+o)/(r-o);else if(a===Ir)g=-1/(r-o),y=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_o=new it,_i=new se,v1=new it(0,0,0),y1=new it(1,1,1),vs=new it,za=new it,Yn=new it,k0=new se,H0=new We,Pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return k0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(k0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return H0.setFromEuler(this),this.setFromQuaternion(H0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_1=0,V0=new it,Mo=new We,ji=new se,Oa=new it,vr=new it,M1=new it,b1=new We,G0=new it(1,0,0),W0=new it(0,1,0),X0=new it(0,0,1),q0={type:"added"},S1={type:"removed"},bo={type:"childadded",child:null},yu={type:"childremoved",child:null},$n=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new Pn,n=new We,s=new it(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new se},normalMatrix:{value:new ae}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(t,e){return Mo.setFromAxisAngle(t,e),this.quaternion.premultiply(Mo),this}rotateX(t){return this.rotateOnAxis(G0,t)}rotateY(t){return this.rotateOnAxis(W0,t)}rotateZ(t){return this.rotateOnAxis(X0,t)}translateOnAxis(t,e){return V0.copy(t).applyQuaternion(this.quaternion),this.position.add(V0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(G0,t)}translateY(t){return this.translateOnAxis(W0,t)}translateZ(t){return this.translateOnAxis(X0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oa.copy(t):Oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(vr,Oa,this.up):ji.lookAt(Oa,vr,this.up),this.quaternion.setFromRotationMatrix(ji),s&&(ji.extractRotation(s.matrixWorld),Mo.setFromRotationMatrix(ji),this.quaternion.premultiply(Mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(q0),bo.child=t,this.dispatchEvent(bo),bo.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S1),yu.child=t,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(q0),bo.child=t,this.dispatchEvent(bo),bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,t,M1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,b1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*n-o[8]*s,o[13]+=n-o[1]*e-o[5]*n-o[9]*s,o[14]+=s-o[2]*e-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){let a=r(t.geometries),c=r(t.materials),l=r(t.textures),u=r(t.images),f=r(t.shapes),h=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};$n.DEFAULT_UP=new it(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var kn=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},w1={type:"move"},Fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),d=this._getHandJoint(l,y);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&h>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new kn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$f={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Fa={h:0,s:0,l:0};function _u(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=be.workingColorSpace){if(t=uh(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=_u(r,o,t+1/3),this.g=_u(r,o,t),this.b=_u(r,o,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=je){function n(o){o!==void 0&&parseFloat(o)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=$f[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=No(t.r),this.g=No(t.g),this.b=No(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return be.workingToColorSpace(Cn.copy(this),t),Math.round(Se(Cn.r*255,0,255))*65536+Math.round(Se(Cn.g*255,0,255))*256+Math.round(Se(Cn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Cn.copy(this),e);let n=Cn.r,s=Cn.g,o=Cn.b,r=Math.max(n,s,o),a=Math.min(n,s,o),c,l,u=(a+r)/2;if(a===r)c=0,l=0;else{let f=r-a;switch(l=u<=.5?f/(r+a):f/(2-r-a),r){case n:c=(s-o)/f+(s<o?6:0);break;case s:c=(o-n)/f+2;break;case o:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Cn.copy(this),e),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=je){be.workingToColorSpace(Cn.copy(this),t);let e=Cn.r,n=Cn.g,s=Cn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(Fa);let n=Ar(ys.h,Fa.h,e),s=Ar(ys.s,Fa.s,e),o=Ar(ys.l,Fa.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new he;he.NAMES=$f;var Ks=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new it,Qi=new it,Mu=new it,ts=new it,So=new it,wo=new it,Y0=new it,bu=new it,Su=new it,wu=new it,Eu=new Ae,Tu=new Ae,Au=new Ae,Ss=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Mi.subVectors(t,e),s.cross(Mi);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Mi.subVectors(s,e),Qi.subVectors(n,e),Mu.subVectors(t,e);let r=Mi.dot(Mi),a=Mi.dot(Qi),c=Mi.dot(Mu),l=Qi.dot(Qi),u=Qi.dot(Mu),f=r*l-a*a;if(f===0)return o.set(0,0,0),null;let h=1/f,p=(l*c-a*u)*h,g=(r*u-a*c)*h;return o.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ts.x),c.addScaledVector(r,ts.y),c.addScaledVector(a,ts.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Eu.setScalar(0),Tu.setScalar(0),Au.setScalar(0),Eu.fromBufferAttribute(t,e),Tu.fromBufferAttribute(t,n),Au.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Eu,o.x),r.addScaledVector(Tu,o.y),r.addScaledVector(Au,o.z),r}static isFrontFacing(t,e,n,s){return Mi.subVectors(n,e),Qi.subVectors(t,e),Mi.cross(Qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Mi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,o=this.c,r,a;So.subVectors(s,n),wo.subVectors(o,n),bu.subVectors(t,n);let c=So.dot(bu),l=wo.dot(bu);if(c<=0&&l<=0)return e.copy(n);Su.subVectors(t,s);let u=So.dot(Su),f=wo.dot(Su);if(u>=0&&f<=u)return e.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return r=c/(c-u),e.copy(n).addScaledVector(So,r);wu.subVectors(t,o);let p=So.dot(wu),g=wo.dot(wu);if(g>=0&&p<=g)return e.copy(o);let y=p*l-c*g;if(y<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(wo,a);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Y0.subVectors(o,s),a=(f-u)/(f-u+(p-g)),e.copy(s).addScaledVector(Y0,a);let d=1/(m+y+h);return r=y*d,a=h*d,e.copy(n).addScaledVector(So,r).addScaledVector(wo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fi=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,bi):bi.fromBufferAttribute(o,r),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}let s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),ka.subVectors(this.max,yr),Eo.subVectors(t.a,yr),To.subVectors(t.b,yr),Ao.subVectors(t.c,yr),_s.subVectors(To,Eo),Ms.subVectors(Ao,To),qs.subVectors(Eo,Ao);let e=[0,-_s.z,_s.y,0,-Ms.z,Ms.y,0,-qs.z,qs.y,_s.z,0,-_s.x,Ms.z,0,-Ms.x,qs.z,0,-qs.x,-_s.y,_s.x,0,-Ms.y,Ms.x,0,-qs.y,qs.x,0];return!Ru(e,Eo,To,Ao,ka)||(e=[1,0,0,0,1,0,0,0,1],!Ru(e,Eo,To,Ao,ka))?!1:(Ha.crossVectors(_s,Ms),e=[Ha.x,Ha.y,Ha.z],Ru(e,Eo,To,Ao,ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new it,new it,new it,new it,new it,new it,new it,new it],bi=new it,Ba=new fi,Eo=new it,To=new it,Ao=new it,_s=new it,Ms=new it,qs=new it,yr=new it,ka=new it,Ha=new it,Ys=new it;function Ru(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ys.fromArray(i,o);let a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),c=t.dot(Ys),l=e.dot(Ys),u=n.dot(Ys);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var tn=new it,Va=new pe,E1=0,Ne=class extends Ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vf,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=t!==void 0?fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zf(t,this.array)}};var Js=class extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var js=class extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var re=class extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}},T1=new fi,_r=new it,Cu=new it,wi=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):T1.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(Cu)),this.expandByPoint(_r.copy(t.center).sub(Cu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},A1=0,ci=new se,Pu=new $n,Ro=new it,Zn=new fi,Mr=new fi,dn=new it,we=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=Yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jm(t)?js:Js)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new ae().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ci.makeRotationFromQuaternion(t),this.applyMatrix4(ci),this}rotateX(t){return ci.makeRotationX(t),this.applyMatrix4(ci),this}rotateY(t){return ci.makeRotationY(t),this.applyMatrix4(ci),this}rotateZ(t){return ci.makeRotationZ(t),this.applyMatrix4(ci),this}translate(t,e,n){return ci.makeTranslation(t,e,n),this.applyMatrix4(ci),this}scale(t,e,n){return ci.makeScale(t,e,n),this.applyMatrix4(ci),this}lookAt(t){return Pu.lookAt(t),Pu.updateMatrix(),this.applyMatrix4(Pu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,o=t.length;s<o;s++){let r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let o=e[n];Zn.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){let a=e[o];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Zn.min,Mr.min),Zn.expandByPoint(dn),dn.addVectors(Zn.max,Mr.max),Zn.expandByPoint(dn)):(Zn.expandByPoint(Mr.min),Zn.expandByPoint(Mr.max))}Zn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)dn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let o=0,r=e.length;o<r;o++){let a=e[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)dn.fromBufferAttribute(a,l),c&&(Ro.fromBufferAttribute(t,l),dn.add(Ro)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,o=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Ne(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let a=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new it,c[L]=new it;let u=new it,f=new it,h=new it,p=new pe,g=new pe,y=new pe,m=new it,d=new it;function x(L,I,z){l[L]=l[I]=l[z]=1,u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,I),h.fromBufferAttribute(n,z),p.fromBufferAttribute(o,L),g.fromBufferAttribute(o,I),y.fromBufferAttribute(o,z),f.sub(u),h.sub(u),g.sub(p),y.sub(p);let U=1/(g.x*y.y-y.x*g.y);isFinite(U)&&(m.copy(f).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(U),d.copy(h).multiplyScalar(g.x).addScaledVector(f,-y.x).multiplyScalar(U),a[L].add(m),a[I].add(m),a[z].add(m),c[L].add(d),c[I].add(d),c[z].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,I=E.length;L<I;++L){let z=E[L],U=z.start,V=z.count;for(let O=U,D=U+V;O<D;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let w=new it,A=new it,_=new it,v=new it;function M(L){_.fromBufferAttribute(s,L),v.copy(_);let I=a[L];w.copy(I),w.sub(_.multiplyScalar(_.dot(I))).normalize(),A.crossVectors(v,I);let U=A.dot(c[L])<0?-1:1;r.setXYZW(L,w.x,w.y,w.z,U)}for(let L=0,I=n.count;L<I;++L)l[L]&&M(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new it,o=new it,r=new it,a=new it,c=new it,l=new it,u=new it,f=new it;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,y),r.fromBufferAttribute(e,m),u.subVectors(r,o),f.subVectors(s,o),u.cross(f),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),u.subVectors(r,o),f.subVectors(s,o),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,c){let l=a.array,u=a.itemSize,f=a.normalized,h=new l.constructor(c.length*u),p=0,g=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*u;for(let d=0;d<u;d++)h[g++]=l[p++]}return new Ne(h,u,f)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let o=this.morphAttributes;for(let a in o){let c=[],l=o[a];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=t(h,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,c=r.length;a<c;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},o=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(t.data))}u.length>0&&(s[c]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(e))}let o=t.morphAttributes;for(let l in o){let u=[],f=o[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,u=r.length;l<u;l++){let f=r[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Iu=new it,R1=new it,C1=new ae,Si=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Iu.subVectors(n,e).cross(R1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Iu),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/o;return n===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||C1.getNormalMatrix(t),s=this.coplanarPoint(Iu).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},P1=0,ws=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=Yo(),this.name="",this.type="Material",this.blending=Go,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wu,this.blendDst=Xu,this.blendEquation=eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rc,this.stencilZFail=rc,this.stencilZPass=rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let r=[];for(let a in o){let c=o[a];delete c.metadata,r.push(c)}return r}if(e){let o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new he().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Si().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ns=new it,Lu=new it,Ga=new it,Wa=new it,Dr=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lu.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Wa.copy(this.origin).sub(Lu);let o=t.distanceTo(e)*.5,r=-this.direction.dot(Ga),a=Wa.dot(this.direction),c=-Wa.dot(Ga),l=Wa.lengthSq(),u=Math.abs(1-r*r),f,h,p,g;if(u>0)if(f=r*c-a,h=r*a-c,g=o*u,f>=0)if(h>=-g)if(h<=g){let y=1/u;f*=y,h*=y,p=f*(f+r*h+2*a)+h*(r*f+h+2*c)+l}else h=o,f=Math.max(0,-(r*h+a)),p=-f*f+h*(h+2*c)+l;else h=-o,f=Math.max(0,-(r*h+a)),p=-f*f+h*(h+2*c)+l;else h<=-g?(f=Math.max(0,-(-r*o+a)),h=f>0?-o:Math.min(Math.max(-o,-c),o),p=-f*f+h*(h+2*c)+l):h<=g?(f=0,h=Math.min(Math.max(-o,-c),o),p=h*(h+2*c)+l):(f=Math.max(0,-(r*o+a)),h=f>0?o:Math.min(Math.max(-o,-c),o),p=-f*f+h*(h+2*c)+l);else h=r>0?-o:o,f=Math.max(0,-(r*h+a)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Lu).addScaledVector(Ga,h),p}intersectSphere(t,e){if(t.radius<0)return null;ns.subVectors(t.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,o=t.radius*t.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),u>=0?(o=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(o=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,s,o){let r=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,f=t.x-r.x,h=t.y-r.y,p=t.z-r.z,g=e.x-r.x,y=e.y-r.y,m=e.z-r.z,d=n.x-r.x,x=n.y-r.y,E=n.z-r.z,w=Math.abs(c),A=Math.abs(l),_=Math.abs(u),v,M,L,I,z,U,V,O,D,R,P,F;if(w>=A&&w>=_?(L=c,U=f,D=g,F=d,c>=0?(v=l,M=u,I=h,z=p,V=y,O=m,R=x,P=E):(v=u,M=l,I=p,z=h,V=m,O=y,R=E,P=x)):A>=_?(L=l,U=h,D=y,F=x,l>=0?(v=u,M=c,I=p,z=f,V=m,O=g,R=E,P=d):(v=c,M=u,I=f,z=p,V=g,O=m,R=d,P=E)):(L=u,U=p,D=m,F=E,u>=0?(v=c,M=l,I=f,z=h,V=g,O=y,R=d,P=x):(v=l,M=c,I=h,z=f,V=y,O=g,R=x,P=d)),L===0)return null;let B=v/L,b=M/L,S=1/L,C=I-B*U,H=z-b*U,T=V-B*D,N=O-b*D,Z=R-B*F,k=P-b*F,G=Z*N-k*T,X=C*k-H*Z,Y=T*H-N*C;if(s){if(G<0||X<0||Y<0)return null}else if((G<0||X<0||Y<0)&&(G>0||X>0||Y>0))return null;let K=G+X+Y;if(K===0)return null;let nt=S*(G*U+X*D+Y*F);return(K>0?nt<0:nt>0)?null:this.at(nt/K,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Es=class extends ws{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Z0=new se,Zs=new Dr,Xa=new wi,$0=new it,qa=new it,Ya=new it,Za=new it,Nu=new it,$a=new it,K0=new it,Ka=new it,oe=class extends $n{constructor(t=new we,e=new Es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){$a.set(0,0,0);for(let c=0,l=o.length;c<l;c++){let u=a[c],f=o[c];u!==0&&(Nu.fromBufferAttribute(f,t),r?$a.addScaledVector(Nu,u):$a.addScaledVector(Nu.sub(e),u))}e.add($a)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(o),Zs.copy(t.ray).recast(t.near),!(Xa.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(Xa,$0)===null||Zs.origin.distanceToSquared($0)>(t.far-t.near)**2))&&(Z0.copy(o).invert(),Zs.copy(t.ray).applyMatrix4(Z0),!(n.boundingBox!==null&&Zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,n){let s,o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,f=o.attributes.normal,h=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,y=h.length;g<y;g++){let m=h[g],d=r[m.materialIndex],x=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let w=x,A=E;w<A;w+=3){let _=a.getX(w),v=a.getX(w+1),M=a.getX(w+2);s=Ja(this,d,t,n,l,u,f,_,v,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let x=a.getX(m),E=a.getX(m+1),w=a.getX(m+2);s=Ja(this,r,t,n,l,u,f,x,E,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,y=h.length;g<y;g++){let m=h[g],d=r[m.materialIndex],x=Math.max(m.start,p.start),E=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let w=x,A=E;w<A;w+=3){let _=w,v=w+1,M=w+2;s=Ja(this,d,t,n,l,u,f,_,v,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let m=g,d=y;m<d;m+=3){let x=m,E=m+1,w=m+2;s=Ja(this,r,t,n,l,u,f,x,E,w),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function I1(i,t,e,n,s,o,r,a){let c;if(t.side===bn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Ps,a),c===null)return null;Ka.copy(a),Ka.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ka);return l<e.near||l>e.far?null:{distance:l,point:Ka.clone(),object:i}}function Ja(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,qa),i.getVertexPosition(c,Ya),i.getVertexPosition(l,Za);let u=I1(i,t,e,n,qa,Ya,Za,K0);if(u){let f=new it;Ss.getBarycoord(K0,qa,Ya,Za,f),s&&(u.uv=Ss.getInterpolatedAttribute(s,a,c,l,f,new pe)),o&&(u.uv1=Ss.getInterpolatedAttribute(o,a,c,l,f,new pe)),r&&(u.normal=Ss.getInterpolatedAttribute(r,a,c,l,f,new it),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new it,materialIndex:0};Ss.getNormal(qa,Ya,Za,h.normal),u.face=h,u.barycoord=f}return u}var Ei=class extends Dn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=en,u=en,f,h){super(null,r,a,c,l,u,s,o,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xe=class extends Ne{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Co=new se,J0=new se,ja=[],j0=new fi,L1=new se,br=new oe,Sr=new wi,di=class extends oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xe(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,L1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Co),j0.copy(t.boundingBox).applyMatrix4(Co),this.boundingBox.union(j0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Co),Sr.copy(t.boundingSphere).applyMatrix4(Co),this.boundingSphere.union(Sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sr.copy(this.boundingSphere),Sr.applyMatrix4(n),t.ray.intersectsSphere(Sr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Co),J0.multiplyMatrices(n,Co),br.matrixWorld=J0,br.raycast(t,ja);for(let r=0,a=ja.length;r<a;r++){let c=ja[r];c.instanceId=o,c.object=this,e.push(c)}ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xe(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ei(new Float32Array(s*this.count),s,this.count,qo,Hn));let o=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;return o[c]=a,o.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$s=new wi,N1=new pe(.5,.5),Qa=new it,Qs=class{constructor(t=new Si,e=new Si,n=new Si,s=new Si,o=new Si,r=new Si){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui,n=!1){let s=this.planes,o=t.elements,r=o[0],a=o[1],c=o[2],l=o[3],u=o[4],f=o[5],h=o[6],p=o[7],g=o[8],y=o[9],m=o[10],d=o[11],x=o[12],E=o[13],w=o[14],A=o[15];if(s[0].setComponents(l-r,p-u,d-g,A-x).normalize(),s[1].setComponents(l+r,p+u,d+g,A+x).normalize(),s[2].setComponents(l+a,p+f,d+y,A+E).normalize(),s[3].setComponents(l-a,p-f,d-y,A-E).normalize(),n)s[4].setComponents(c,h,m,w).normalize(),s[5].setComponents(l-c,p-h,d-m,A-w).normalize();else if(s[4].setComponents(l-c,p-h,d-m,A-w).normalize(),e===ui)s[5].setComponents(l+c,p+h,d+m,A+w).normalize();else if(e===Ir)s[5].setComponents(c,h,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),$s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),$s.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere($s)}intersectsSprite(t){$s.center.set(0,0,0);let e=N1.distanceTo(t.center);return $s.radius=.7071067811865476+e,$s.applyMatrix4(t.matrixWorld),this.intersectsSphere($s)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Qa.x=s.normal.x>0?t.max.x:t.min.x,Qa.y=s.normal.y>0?t.max.y:t.min.y,Qa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Q0=new se,yc=class i{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let o=e[s];Q0.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qs),n[s].setFromProjectionMatrix(Q0,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _c=class extends ws{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new he(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Mc=new it,bc=new it,tf=new se,wr=new Dr,tc=new wi,Du=new it,ef=new it,Sc=class extends $n{constructor(t=new we,e=new _c){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)Mc.fromBufferAttribute(e,s-1),bc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Mc.distanceTo(bc);t.setAttribute("lineDistance",new re(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(s),tc.radius+=o,t.ray.intersectsSphere(tc)===!1)return;tf.copy(s).invert(),wr.copy(t.ray).applyMatrix4(tf);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let p=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let y=p,m=g-1;y<m;y+=l){let d=u.getX(y),x=u.getX(y+1),E=ec(this,t,wr,c,d,x,y);E&&e.push(E)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(p),d=ec(this,t,wr,c,y,m,g-1);d&&e.push(d)}}else{let p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let y=p,m=g-1;y<m;y+=l){let d=ec(this,t,wr,c,y,y+1,y);d&&e.push(d)}if(this.isLineLoop){let y=ec(this,t,wr,c,g-1,p,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function ec(i,t,e,n,s,o,r){let a=i.geometry.attributes.position;if(Mc.fromBufferAttribute(a,s),bc.fromBufferAttribute(a,o),e.distanceSqToSegment(Mc,bc,Du,ef)>n)return;Du.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Du);if(!(l<t.near||l>t.far))return{distance:l,point:ef.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var nf=new it,sf=new it,Bo=class extends Sc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)nf.fromBufferAttribute(e,s),sf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nf.distanceTo(sf);t.setAttribute("lineDistance",new re(n,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ur=class extends Dn{constructor(t=[],e=no,n,s,o,r,a,c,l,u){super(t,e,n,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},os=class extends Dn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ti=class extends Dn{constructor(t,e,n=Jn,s,o,r,a=en,c=en,l,u=ss,f=1){if(u!==ss&&u!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,o,r,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Oo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zr=class extends Ti{constructor(t,e=Jn,n=no,s,o,r=en,a=en,c,l=ss){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,o,r,a,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Or=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ko=class i extends we{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let c=[],l=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new re(l,3)),this.setAttribute("normal",new re(u,3)),this.setAttribute("uv",new re(f,2));function g(y,m,d,x,E,w,A,_,v,M,L){let I=w/v,z=A/M,U=w/2,V=A/2,O=_/2,D=v+1,R=M+1,P=0,F=0,B=new it;for(let b=0;b<R;b++){let S=b*z-V;for(let C=0;C<D;C++){let H=C*I-U;B[y]=H*x,B[m]=S*E,B[d]=O,l.push(B.x,B.y,B.z),B[y]=0,B[m]=0,B[d]=_>0?1:-1,u.push(B.x,B.y,B.z),f.push(C/v),f.push(1-b/M),P+=1}}for(let b=0;b<M;b++)for(let S=0;S<v;S++){let C=h+S+D*b,H=h+S+D*(b+1),T=h+(S+1)+D*(b+1),N=h+(S+1)+D*b;c.push(C,H,N),c.push(H,T,N),F+=6}a.addGroup(p,F,L),p+=F,h+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var wc=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let o=[],r=[];a(s),l(n),u(),this.setAttribute("position",new re(o,3)),this.setAttribute("normal",new re(o.slice(),3)),this.setAttribute("uv",new re(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let E=new it,w=new it,A=new it;for(let _=0;_<e.length;_+=3)p(e[_+0],E),p(e[_+1],w),p(e[_+2],A),c(E,w,A,x)}function c(x,E,w,A){let _=A+1,v=[];for(let M=0;M<=_;M++){v[M]=[];let L=x.clone().lerp(w,M/_),I=E.clone().lerp(w,M/_),z=_-M;for(let U=0;U<=z;U++)U===0&&M===_?v[M][U]=L:v[M][U]=L.clone().lerp(I,U/z)}for(let M=0;M<_;M++)for(let L=0;L<2*(_-M)-1;L++){let I=Math.floor(L/2);L%2===0?(h(v[M][I+1]),h(v[M+1][I]),h(v[M][I])):(h(v[M][I+1]),h(v[M+1][I+1]),h(v[M+1][I]))}}function l(x){let E=new it;for(let w=0;w<o.length;w+=3)E.x=o[w+0],E.y=o[w+1],E.z=o[w+2],E.normalize().multiplyScalar(x),o[w+0]=E.x,o[w+1]=E.y,o[w+2]=E.z}function u(){let x=new it;for(let E=0;E<o.length;E+=3){x.x=o[E+0],x.y=o[E+1],x.z=o[E+2];let w=m(x)/2/Math.PI+.5,A=d(x)/Math.PI+.5;r.push(w,1-A)}g(),f()}function f(){for(let x=0;x<r.length;x+=6){let E=r[x+0],w=r[x+2],A=r[x+4],_=Math.max(E,w,A),v=Math.min(E,w,A);_>.9&&v<.1&&(E<.2&&(r[x+0]+=1),w<.2&&(r[x+2]+=1),A<.2&&(r[x+4]+=1))}}function h(x){o.push(x.x,x.y,x.z)}function p(x,E){let w=x*3;E.x=t[w+0],E.y=t[w+1],E.z=t[w+2]}function g(){let x=new it,E=new it,w=new it,A=new it,_=new pe,v=new pe,M=new pe;for(let L=0,I=0;L<o.length;L+=9,I+=6){x.set(o[L+0],o[L+1],o[L+2]),E.set(o[L+3],o[L+4],o[L+5]),w.set(o[L+6],o[L+7],o[L+8]),_.set(r[I+0],r[I+1]),v.set(r[I+2],r[I+3]),M.set(r[I+4],r[I+5]),A.copy(x).add(E).add(w).divideScalar(3);let z=m(A);y(_,I+0,x,z),y(v,I+2,E,z),y(M,I+4,w,z)}}function y(x,E,w,A){A<0&&x.x===1&&(r[E]=x.x-1),w.x===0&&w.z===0&&(r[E]=A/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function d(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Fr=class i extends wc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var rs=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,f=t/a,h=e/c,p=[],g=[],y=[],m=[];for(let d=0;d<u;d++){let x=d*h-r;for(let E=0;E<l;E++){let w=E*f-o;g.push(w,-x,0),y.push(0,0,1),m.push(E/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<a;x++){let E=x+l*d,w=x+l*(d+1),A=x+1+l*(d+1),_=x+1+l*d;p.push(E,w,_),p.push(w,A,_)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(y,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Br=class i extends we{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(r+a,Math.PI),l=0,u=[],f=new it,h=new it,p=[],g=[],y=[],m=[];for(let d=0;d<=n;d++){let x=[],E=d/n,w=r+E*a,A=t*Math.cos(w),_=Math.sqrt(t*t-A*A),v=0;d===0&&r===0?v=.5/e:d===n&&c===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let L=M/e,I=s+L*o;f.x=-_*Math.cos(I),f.y=A,f.z=_*Math.sin(I),g.push(f.x,f.y,f.z),h.copy(f).normalize(),y.push(h.x,h.y,h.z),m.push(L+v,1-E),x.push(l++)}u.push(x)}for(let d=0;d<n;d++)for(let x=0;x<e;x++){let E=u[d][x+1],w=u[d][x],A=u[d+1][x],_=u[d+1][x+1];(d!==0||r>0)&&p.push(E,w,_),(d!==n-1||c<Math.PI)&&p.push(w,A,_)}this.setIndex(p),this.setAttribute("position",new re(g,3)),this.setAttribute("normal",new re(y,3)),this.setAttribute("uv",new re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function so(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(of(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(of(s[0])){let o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][n]=o}else t[e][n]=s.slice();else t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=so(i[e]);for(let s in n)t[s]=n[s]}return t}function of(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function D1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Kf={clone:so,merge:In},U1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends ws{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U1,this.fragmentShader=z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=so(t.uniforms),this.uniformsGroups=D1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new he().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new it().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ec=class extends pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Tc=class extends ws{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ac=class extends ws{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Po(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function nc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ts=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],o=e[n-1];n:{t:{let r;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break t}r=e.length;break e}if(!(t>=o)){let a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break t}r=n,n=0;break e}break n}for(;n<r;){let a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Rc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(t,e,n){let s=this.parameterPositions,o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Ou:o=t,a=2*e-n;break;case Fu:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ou:r=t,c=2*n-e;break;case Fu:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*u,this._offsetNext=r*u}interpolate_(t,e,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),y=g*g,m=y*g,d=-h*m+2*h*y-h*g,x=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,E=(-1-p)*m+(1.5+p)*y+.5*g,w=p*m-p*y;for(let A=0;A!==a;++A)o[A]=d*r[u+A]+x*r[l+A]+E*r[c+A]+w*r[f+A];return o}},Cc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==a;++h)o[h]=r[l+h]*f+r[c+h]*u;return o}},Pc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ic=class extends Ts{interpolate_(t,e,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let g=(n-e)/(s-e),y=1-g;for(let m=0;m!==a;++m)o[m]=r[l+m]*y+r[c+m]*g;return o}let h=a*2,p=t-1;for(let g=0;g!==a;++g){let y=r[l+g],m=r[c+g],d=p*h+g*2,x=f[d],E=f[d+1],w=t*h+g*2,A=u[w],_=u[w+1],v=F1(n,e,x,A,s);o[g]=Jf(v,y,E,_,m)}return o}};function Jf(i,t,e,n,s){let o=1-i;return o*o*o*t+3*o*o*i*e+3*o*i*i*n+i*i*i*s}function O1(i,t,e,n,s){let o=1-i;return 3*o*o*(e-t)+6*o*i*(n-e)+3*i*i*(s-n)}function F1(i,t,e,n,s){let o=(i-t)/(s-t);for(let r=0;r<8;r++){let a=Jf(o,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=O1(o,t,e,n,s);if(Math.abs(c)<1e-10)break;o=Math.max(0,Math.min(1,o-a/c))}return o}var Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Po(e,this.TimeBufferType),this.values=Po(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Po(t.times,Array),values:Po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),nc(t.settings)&&(n.settings={inTangents:Po(t.settings.inTangents,Array),outTangents:Po(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Rc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ic(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Rr:e=this.InterpolantFactoryMethodDiscrete;break;case mc:e=this.InterpolantFactoryMethodLinear;break;case oc:e=this.InterpolantFactoryMethodSmooth;break;case Uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rr;case this.InterpolantFactoryMethodLinear:return mc;case this.InterpolantFactoryMethodSmooth:return oc;case this.InterpolantFactoryMethodBezier:return Uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;nc(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;nc(this.settings)&&(af(this.settings.inTangents,t),af(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,o=n.length;o===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ce("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){ce("KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&Qm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ce("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oc,o=t.length-1,r=1;for(let a=1;a<o;++a){let c=!1,l=t[a],u=t[a+1];if(l!==u&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,h=f-n,p=f+n;for(let g=0;g!==n;++g){let y=e[f+g];if(y!==e[h+g]||y!==e[p+g]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];let f=a*n,h=r*n;for(let p=0;p!==n;++p)e[h+p]=e[f+p]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,nc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function rf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function af(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=mc;var As=class extends Kn{constructor(t,e,n){super(t,e,n)}};As.prototype.ValueTypeName="bool";As.prototype.ValueBufferType=Array;As.prototype.DefaultInterpolation=Rr;As.prototype.InterpolantFactoryMethodLinear=void 0;As.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Lc.prototype.ValueTypeName="color";var Nc=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Nc.prototype.ValueTypeName="number";var Dc=class extends Ts{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let u=l+a;l!==u;l+=4)We.slerpFlat(o,0,r,l-a,r,l,c);return o}},kr=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Dc(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Kn{constructor(t,e,n){super(t,e,n)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Rr;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};Uc.prototype.ValueTypeName="vector";var zc=class{constructor(t,e,n){let s=this,o=!1,r=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,o===!1&&s.onStart!==void 0&&s.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},jf=new zc,Oc=class{constructor(t){this.manager=t!==void 0?t:jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ic=new it,sc=new We,Pi=new it,Hr=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ic,sc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ic,sc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ic,sc,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bs=new it,cf=new pe,lf=new pe,Nn=class extends Hr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,cf,lf),e.subVectors(lf,cf)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}let a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cs=class extends Hr{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Mn=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Io=-90,Lo=1,Ho=class extends $n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(Io,Lo,t,e);s.layers=this.layers,this.add(s);let o=new Nn(Io,Lo,t,e);o.layers=this.layers,this.add(o);let r=new Nn(Io,Lo,t,e);r.layers=this.layers,this.add(r);let a=new Nn(Io,Lo,t,e);a.layers=this.layers,this.add(a);let c=new Nn(Io,Lo,t,e);c.layers=this.layers,this.add(c);let l=new Nn(Io,Lo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(let l of e)this.remove(l);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,c,l,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fc=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ph="\\[\\]\\.:\\/",B1=new RegExp("["+ph+"]","g"),mh="[^"+ph+"]",k1="[^"+ph.replace("\\.","")+"]",H1=/((?:WC+[\/:])*)/.source.replace("WC",mh),V1=/(WCOD+)?/.source.replace("WCOD",k1),G1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mh),W1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mh),X1=new RegExp("^"+H1+V1+G1+W1+"$"),q1=["material","materials","bones","map"],Bu=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(B1,"")}static parseTrackName(t){let e=X1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);q1.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[s];if(r===void 0){let l=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Bu;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var EM=new Float32Array(1);var ku=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=n,o[3]=s,this}};function gh(i,t,e,n){let s=Y1(n);switch(e){case sh:return i*t;case qo:return i*t/s.components*s.byteLength;case Xc:return i*t/s.components*s.byteLength;case Is:return i*t*2/s.components*s.byteLength;case qc:return i*t*2/s.components*s.byteLength;case oh:return i*t*3/s.components*s.byteLength;case nn:return i*t*4/s.components*s.byteLength;case Yc:return i*t*4/s.components*s.byteLength;case Xr:case qr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:case Jc:return Math.max(i,16)*Math.max(t,8)/4;case Zc:case Kc:return Math.max(i,8)*Math.max(t,8)/2;case jc:case Qc:case el:case nl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case tl:case $r:case il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vl:case yl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ml:case bl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kr:case Sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Y1(i){switch(i){case qe:case th:return{byteLength:1,components:1};case Xo:case eh:case Ai:return{byteLength:2,components:1};case Gc:case Wc:return{byteLength:2,components:4};case Jn:case Vc:case Hn:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function _d(){let i=null,t=!1,e=null,n=null;function s(o,r){n=i.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function $1(i){let t=new WeakMap;function e(a,c){let l=a.array,u=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let u=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){let g=f[h],y=f[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,f[h]=y)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){let y=f[p];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var K1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,j1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ng=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ig=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ag=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cg=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,lg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ug=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_g=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ng=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Hg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Vg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Yg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Zg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ex=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ox=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ax=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lx=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,px=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vx=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ax=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Nx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Dx=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ux=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Ox=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vx=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Wx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Zx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$x=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kx=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,nv=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,iv=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,sv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,av=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,cv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,uv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,pv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,gv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,xv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_v=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,wv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ev=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Av=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,me={alphahash_fragment:K1,alphahash_pars_fragment:J1,alphamap_fragment:j1,alphamap_pars_fragment:Q1,alphatest_fragment:tg,alphatest_pars_fragment:eg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:og,begin_vertex:rg,beginnormal_vertex:ag,bsdfs:cg,iridescence_fragment:lg,bumpmap_pars_fragment:ug,clipping_planes_fragment:hg,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:xg,color_vertex:vg,common:yg,defaultnormal_vertex:_g,displacementmap_pars_vertex:Mg,displacementmap_vertex:bg,emissivemap_fragment:Sg,emissivemap_pars_fragment:wg,colorspace_fragment:Eg,colorspace_pars_fragment:Tg,envmap_fragment:Ag,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Cg,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Hg,envmap_vertex:Ig,fog_vertex:Lg,fog_pars_vertex:Ng,fog_fragment:Dg,fog_pars_fragment:Ug,gradientmap_pars_fragment:zg,lightmap_pars_fragment:Og,lights_lambert_fragment:Fg,lights_lambert_pars_fragment:Bg,lights_pars_begin:kg,lights_toon_fragment:Vg,lights_toon_pars_fragment:Gg,lights_phong_fragment:Wg,lights_phong_pars_fragment:Xg,lights_physical_fragment:qg,lights_physical_pars_fragment:Yg,lights_fragment_begin:Zg,lights_fragment_maps:$g,lights_fragment_end:Kg,lightprobes_pars_fragment:Jg,logdepthbuf_fragment:jg,logdepthbuf_pars_fragment:Qg,logdepthbuf_pars_vertex:tx,logdepthbuf_vertex:ex,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:ox,metalnessmap_fragment:rx,metalnessmap_pars_fragment:ax,morphinstance_vertex:cx,morphcolor_vertex:lx,morphnormal_vertex:ux,morphtarget_pars_vertex:hx,morphtarget_vertex:fx,normal_fragment_begin:dx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:xx,normalmap_pars_fragment:vx,clearcoat_normal_fragment_begin:yx,clearcoat_normal_fragment_maps:_x,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:bx,opaque_fragment:Sx,packing:wx,premultiplied_alpha_fragment:Ex,project_vertex:Tx,dithering_fragment:Ax,dithering_pars_fragment:Rx,roughnessmap_fragment:Cx,roughnessmap_pars_fragment:Px,shadowmap_pars_fragment:Ix,shadowmap_pars_vertex:Lx,shadowmap_vertex:Nx,shadowmask_pars_fragment:Dx,skinbase_vertex:Ux,skinning_pars_vertex:zx,skinning_vertex:Ox,skinnormal_vertex:Fx,specularmap_fragment:Bx,specularmap_pars_fragment:kx,tonemapping_fragment:Hx,tonemapping_pars_fragment:Vx,transmission_fragment:Gx,transmission_pars_fragment:Wx,uv_pars_fragment:Xx,uv_pars_vertex:qx,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:$x,background_frag:Kx,backgroundCube_vert:Jx,backgroundCube_frag:jx,cube_vert:Qx,cube_frag:tv,depth_vert:ev,depth_frag:nv,distance_vert:iv,distance_frag:sv,equirect_vert:ov,equirect_frag:rv,linedashed_vert:av,linedashed_frag:cv,meshbasic_vert:lv,meshbasic_frag:uv,meshlambert_vert:hv,meshlambert_frag:fv,meshmatcap_vert:dv,meshmatcap_frag:pv,meshnormal_vert:mv,meshnormal_frag:gv,meshphong_vert:xv,meshphong_frag:vv,meshphysical_vert:yv,meshphysical_frag:_v,meshtoon_vert:Mv,meshtoon_frag:bv,points_vert:Sv,points_frag:wv,shadow_vert:Ev,shadow_frag:Tv,sprite_vert:Av,sprite_frag:Rv},qt={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},Ui={basic:{uniforms:In([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:In([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new he(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:In([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:In([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:In([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new he(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:In([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:In([qt.points,qt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:In([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:In([qt.common,qt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:In([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:In([qt.sprite,qt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:In([qt.common,qt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:In([qt.lights,qt.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Ui.physical={uniforms:In([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var wl={r:0,b:0,g:0},Cv=new se,Md=new ae;Md.set(-1,0,0,0,1,0,0,0,1);function Pv(i,t,e,n,s,o){let r=new he(0),a=s===!0?0:1,c,l,u=null,f=0,h=null;function p(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){let w=x.backgroundBlurriness>0;E=t.get(E,w)}return E}function g(x){let E=!1,w=p(x);w===null?m(r,a):w&&w.isColor&&(m(w,1),E=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,E){let w=p(E);w&&w.isCubeTexture?(l===void 0&&(l=new oe(new ko(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:so(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,_,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=w,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(E.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Md),l.material.toneMapped=be.getTransfer(w.colorSpace)!==Le,(u!==w||f!==w.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=w,f=w.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new oe(new rs(2,2),new pn({name:"BackgroundMaterial",uniforms:so(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=be.getTransfer(w.colorSpace)!==Le,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(u!==w||f!==w.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=w,f=w.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,E){x.getRGB(wl,dh(i)),e.buffers.color.setClear(wl.r,wl.g,wl.b,E,o)}function d(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,E=1){r.set(x),a=E,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(r,a)},render:g,addToRenderList:y,dispose:d}}function Iv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),o=s,r=!1;function a(z,U,V,O,D){let R=!1,P=f(z,O,V,U);o!==P&&(o=P,l(o.object)),R=p(z,O,V,D),R&&g(z,O,V,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(R||r)&&(r=!1,w(z,U,V,O),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return i.createVertexArray()}function l(z){return i.bindVertexArray(z)}function u(z){return i.deleteVertexArray(z)}function f(z,U,V,O){let D=O.wireframe===!0,R=n[U.id];R===void 0&&(R={},n[U.id]=R);let P=z.isInstancedMesh===!0?z.id:0,F=R[P];F===void 0&&(F={},R[P]=F);let B=F[V.id];B===void 0&&(B={},F[V.id]=B);let b=B[D];return b===void 0&&(b=h(c()),B[D]=b),b}function h(z){let U=[],V=[],O=[];for(let D=0;D<e;D++)U[D]=0,V[D]=0,O[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:V,attributeDivisors:O,object:z,attributes:{},index:null}}function p(z,U,V,O){let D=o.attributes,R=U.attributes,P=0,F=V.getAttributes();for(let B in F)if(F[B].location>=0){let S=D[B],C=R[B];if(C===void 0&&(B==="instanceMatrix"&&z.instanceMatrix&&(C=z.instanceMatrix),B==="instanceColor"&&z.instanceColor&&(C=z.instanceColor)),S===void 0||S.attribute!==C||C&&S.data!==C.data)return!0;P++}return o.attributesNum!==P||o.index!==O}function g(z,U,V,O){let D={},R=U.attributes,P=0,F=V.getAttributes();for(let B in F)if(F[B].location>=0){let S=R[B];S===void 0&&(B==="instanceMatrix"&&z.instanceMatrix&&(S=z.instanceMatrix),B==="instanceColor"&&z.instanceColor&&(S=z.instanceColor));let C={};C.attribute=S,S&&S.data&&(C.data=S.data),D[B]=C,P++}o.attributes=D,o.attributesNum=P,o.index=O}function y(){let z=o.newAttributes;for(let U=0,V=z.length;U<V;U++)z[U]=0}function m(z){d(z,0)}function d(z,U){let V=o.newAttributes,O=o.enabledAttributes,D=o.attributeDivisors;V[z]=1,O[z]===0&&(i.enableVertexAttribArray(z),O[z]=1),D[z]!==U&&(i.vertexAttribDivisor(z,U),D[z]=U)}function x(){let z=o.newAttributes,U=o.enabledAttributes;for(let V=0,O=U.length;V<O;V++)U[V]!==z[V]&&(i.disableVertexAttribArray(V),U[V]=0)}function E(z,U,V,O,D,R,P){P===!0?i.vertexAttribIPointer(z,U,V,D,R):i.vertexAttribPointer(z,U,V,O,D,R)}function w(z,U,V,O){y();let D=O.attributes,R=V.getAttributes(),P=U.defaultAttributeValues;for(let F in R){let B=R[F];if(B.location>=0){let b=D[F];if(b===void 0&&(F==="instanceMatrix"&&z.instanceMatrix&&(b=z.instanceMatrix),F==="instanceColor"&&z.instanceColor&&(b=z.instanceColor)),b!==void 0){let S=b.normalized,C=b.itemSize,H=t.get(b);if(H===void 0)continue;let T=H.buffer,N=H.type,Z=H.bytesPerElement,k=N===i.INT||N===i.UNSIGNED_INT||b.gpuType===Vc;if(b.isInterleavedBufferAttribute){let G=b.data,X=G.isInterleavedBuffer===!0?G.stride:G.itemSize,Y=b.offset;if(G.isInstancedInterleavedBuffer||G.isInstancedBufferAttribute){for(let K=0;K<B.locationSize;K++)d(B.location+K,G.meshPerAttribute);z.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let K=0;K<B.locationSize;K++)m(B.location+K);i.bindBuffer(i.ARRAY_BUFFER,T);for(let K=0;K<B.locationSize;K++)E(B.location+K,C/B.locationSize,N,S,X*Z,(Y+C/B.locationSize*K)*Z,k)}else{if(b.isInstancedBufferAttribute){for(let G=0;G<B.locationSize;G++)d(B.location+G,b.meshPerAttribute);z.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let G=0;G<B.locationSize;G++)m(B.location+G);i.bindBuffer(i.ARRAY_BUFFER,T);for(let G=0;G<B.locationSize;G++)E(B.location+G,C/B.locationSize,N,S,C*Z,C/B.locationSize*G*Z,k)}}else if(P!==void 0){let S=P[F];if(S!==void 0)switch(S.length){case 2:i.vertexAttrib2fv(B.location,S);break;case 3:i.vertexAttrib3fv(B.location,S);break;case 4:i.vertexAttrib4fv(B.location,S);break;default:i.vertexAttrib1fv(B.location,S)}}}}x()}function A(){L();for(let z in n){let U=n[z];for(let V in U){let O=U[V];for(let D in O){let R=O[D];for(let P in R)u(R[P].object),delete R[P];delete O[D]}}delete n[z]}}function _(z){if(n[z.id]===void 0)return;let U=n[z.id];for(let V in U){let O=U[V];for(let D in O){let R=O[D];for(let P in R)u(R[P].object),delete R[P];delete O[D]}}delete n[z.id]}function v(z){for(let U in n){let V=n[U];for(let O in V){let D=V[O];if(D[z.id]===void 0)continue;let R=D[z.id];for(let P in R)u(R[P].object),delete R[P];delete D[z.id]}}}function M(z){for(let U in n){let V=n[U],O=z.isInstancedMesh===!0?z.id:0,D=V[O];if(D!==void 0){for(let R in D){let P=D[R];for(let F in P)u(P[F].object),delete P[F];delete D[R]}delete V[O],Object.keys(V).length===0&&delete n[U]}}}function L(){I(),r=!0,o!==s&&(o=s,l(o.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function Lv(i,t,e){let n;function s(c){n=c}function o(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function r(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),e.update(l,n,u))}function a(c,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];e.update(h,n,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Nv(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==nn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==qe&&v!==Hn&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(ie("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:w,maxSamples:A,samples:_}}function Dv(i){let t=this,e=null,n=0,s=!1,o=!1,r=new Si,a=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,d=i.get(f);if(!s||g===null||g.length===0||o&&!m)o?u(null):l();else{let x=o?0:n,E=x*4,w=d.clippingState||null;c.value=w,w=u(g,h,E,p);for(let A=0;A!==E;++A)w[A]=e[A];d.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,p,g){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=c.value,g!==!0||m===null){let d=p+y*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<d)&&(m=new Float32Array(d));for(let E=0,w=p;E!==y;++E,w+=4)r.copy(f[E]).applyMatrix4(x,a),r.normal.toArray(m,w),m[w+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var ea=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ko(5,5,5),o=new pn({name:"CubemapFromEquirect",uniforms:so(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:to});o.uniforms.tEquirect.value=e;let r=new oe(s,o),a=e.minFilter;return e.minFilter===Sn&&(e.minFilter=Ve),new Ho(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}},Qf=256,Uv=3,zv=20,bd=256,Sd=16,Ov=3,Fv=new it,Bv=new he,Tl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ho(1,10,null),this._boxMesh=new oe(new ko(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,o={}){let{size:r=256,position:a=Fv}=o,c=this._renderer;this._setSize(r);let l=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Bv));let m=new Ho(n,s,u);return m.position.copy(a),m.update(c,t),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=p,c.autoClearStencil=g,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ed(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qf,hh(t))}_fromTexture(t,e){t.mapping===no||t.mapping===Wo?this._setSize(t.image.length===0?Qf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=td(t,!1,!1),n=Math.log2(t)-Uv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=td(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,o=this._cubeCamera;s.material=n,o.renderTarget=t,o.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),o.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===no||t.mapping===Wo?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ed()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=kv(),this._integrationMaterial=Hv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/Sd);for(let r=0;r<=n;r++){let a=i.lodToRoughness(r,n);if(r>n-Ov)o.roughness.value=a,this._renderCube(t,r,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(bd*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Vv());let n=this._blurMaterial,s=n.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(o,0,n)}};function td(i,t,e){return new ea(i,{minFilter:Sn,generateMipmaps:t,type:Ai,colorSpace:Cr,depthBuffer:e})}function na(i,t,e){return new pn({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:bn,blending:to,depthTest:!1,depthWrite:!1})}function kv(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Hv(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Vv(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ed(){return na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nd(){return na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?r(h):o(h)}function o(h){if(h&&h.isTexture){let p=h.mapping;if(p===Bc||p===kc)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new ea(g.height);return y.fromEquirectangularTexture(i,h),t.set(h,y),h.addEventListener("dispose",l),a(y.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===Bc||p===kc,y=p===no||p===Wo;if(g||y){let m=e.get(h),d=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Tl(i)),m=g?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let x=h.image;return g&&x&&x.height>0||y&&x&&c(x)?(n===null&&(n=new Tl(i)),m=g?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,p){return p===Bc?h.mapping=no:p===kc&&(h.mapping=Wo),h}function c(h){let p=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&p++;return p===g}function l(h){let p=h.target;p.removeEventListener("dispose",l);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Wv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Er("WebGLRenderer: "+n+" extension not supported."),s}}}function Xv(i,t,e,n){let s={},o=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],r.unregister(g);let y=o.get(g);y&&(t.remove(y),o.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),r.register(y,y.id,y),e.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function f(g){let y=g.index,m=g.attributes.position,d=0;if(m===void 0)return;let x=y!==null?y.array.length:m.array.length/3-1,E=m.count>=65535?js:Js,w=new E(Math.ceil(x/3)*6,1),A=w.array;if(y!==null){let v=y.array;d=y.version;for(let M=0,L=0;M<x;M+=3){let I=v[M+0],z=v[M+1],U=v[M+2];A[L++]=I,A[L++]=z,A[L++]=z,A[L++]=U,A[L++]=U,A[L++]=I}}else{d=m.version;for(let v=0,M=0;v<x;v+=3){let L=v+0,I=v+1,z=v+2;A[M++]=L,A[M++]=I,A[M++]=I,A[M++]=z,A[M++]=z,A[M++]=L}}w.version=d;let _=o.get(g);_&&t.remove(_),o.set(g,w)}function h(g){let y=o.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&f(g)}else f(g);return o.get(g)}function p(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function qv(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function c(f,h){i.drawElements(n,h,o,f*r),e.update(h,n,1)}function l(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,o,f*r,p),e.update(h,n,p))}function u(f,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,o,f,0,p);let y=0;for(let m=0;m<p;m++)y+=h[m];e.update(y,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Yv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:ce("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Zv(i,t,e){let n=new WeakMap,s=new Ae;function o(r,a,c){let l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==f){let L=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",L)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let w=a.attributes.position.count*E,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let _=new Float32Array(w*A*4*f),v=new Li(_,w,A,f);v.type=Hn,v.needsUpdate=!0;let M=E*4;for(let I=0;I<f;I++){let z=m[I],U=d[I],V=x[I],O=w*A*4*I;for(let D=0;D<z.count;D++){let R=D*M;p===!0&&(s.fromBufferAttribute(z,D),_[O+R+0]=s.x,_[O+R+1]=s.y,_[O+R+2]=s.z,_[O+R+3]=0),g===!0&&(s.fromBufferAttribute(U,D),_[O+R+4]=s.x,_[O+R+5]=s.y,_[O+R+6]=s.z,_[O+R+7]=0),y===!0&&(s.fromBufferAttribute(V,D),_[O+R+8]=s.x,_[O+R+9]=s.y,_[O+R+10]=s.z,_[O+R+11]=V.itemSize===4?s.w:1)}}h={count:f,texture:v,size:new pe(w,A)},n.set(a,h),a.addEventListener("dispose",L)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let p=0;for(let y=0;y<l.length;y++)p+=l[y];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:o}}function $v(i,t,e,n,s){let o=new WeakMap;function r(l){let u=s.render.frame,f=l.geometry,h=t.get(l,f);if(o.get(h)!==u&&(t.update(h),o.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),o.get(l)!==u&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),o.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;o.get(p)!==u&&(p.update(),o.set(p,u))}return h}function a(){o=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:a}}var Kv={[Yu]:"LINEAR_TONE_MAPPING",[Zu]:"REINHARD_TONE_MAPPING",[$u]:"CINEON_TONE_MAPPING",[Gr]:"ACES_FILMIC_TONE_MAPPING",[Ju]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[Ku]:"CUSTOM_TONE_MAPPING"};function Jv(i,t,e,n,s,o){let r=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new we;u.setAttribute("position",new re([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new re([0,2,0,0,2,0],2));let f=new Ec({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new oe(u,f),p=new Cs(-1,1,1,-1,0,1),g=null,y=null,m=!1,d,x=null,E=[],w=!1;this.setSize=function(A,_){r.setSize(A,_),a!==null&&a.setSize(A,_),c!==null&&c.setSize(A,_);for(let v=0;v<E.length;v++){let M=E[v];M.setSize&&M.setSize(A,_)}},this.setEffects=function(A){E=A,w=E.length>0&&E[0].isRenderPass===!0;let _=r.width,v=r.height;E.length>0&&a===null&&(a=new _n(_,v,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),c=new _n(_,v,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(L=>L.needsDepthTexture===!0);M!==(r.depthTexture!==null)&&(M===!0&&l===null&&(l=new Ti(_,v),o===!0&&(l.format=as,l.type=io)),r.dispose(),r.depthTexture=M?l:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M);for(let L=0;L<E.length;L++){let I=E[L];I.setSize&&I.setSize(_,v),M&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(A,_){if(m||A.toneMapping===Ni&&E.length===0)return!1;if(x=_,_!==null){let v=_.width,M=_.height;(r.width!==v||r.height!==M)&&this.setSize(v,M)}return w===!1&&A.setRenderTarget(r),d=A.toneMapping,A.toneMapping=Ni,!0},this.hasRenderPass=function(){return w},this.end=function(A,_){A.toneMapping=d,m=!0;let v=r,M=a;for(let L=0;L<E.length;L++){let I=E[L];I.enabled!==!1&&(I.render(A,M,v,_),I.needsSwap!==!1&&(v=M,M=M===a?c:a))}if(g!==A.outputColorSpace||y!==A.toneMapping){g=A.outputColorSpace,y=A.toneMapping,f.defines={},be.getTransfer(g)===Le&&(f.defines.SRGB_TRANSFER="");let L=Kv[y];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(x),A.render(h,p),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var wd=new Dn,Ed=new Ti(1,1),Td=new zr(1),Ad=new Li,Rd=new vc,Cd=new Ur,id=[],sd=[],od=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function Ko(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,o=id[s];if(o===void 0&&(o=new Float32Array(s),id[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Rl(i,t){let e=sd[t];e===void 0&&(e=new Int32Array(t),sd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),cn(e,t)}}function t2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),cn(e,t)}}function e2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),cn(e,t)}}function n2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),cn(e,n)}}function i2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),cn(e,n)}}function s2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),cn(e,t)}else{if(an(e,n))return;od.set(n),i.uniformMatrix4fv(this.addr,!1,od),cn(e,n)}}function o2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function r2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),cn(e,t)}}function a2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),cn(e,t)}}function c2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),cn(e,t)}}function l2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function u2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),cn(e,t)}}function h2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),cn(e,t)}}function f2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),cn(e,t)}}function Cl(i){return i.version===0&&(i.compareFunction=ch,i.needsUpdate=!0),i}function d2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?o=Cl(Ed):o=wd,e.setTexture2D(t||o,s)}function p2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rd,s)}function m2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Cl(Td):o=Cd,e.setTextureCube(t||o,s)}function g2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ad,s)}function x2(i){switch(i){case 5126:return jv;case 35664:return Qv;case 35665:return t2;case 35666:return e2;case 35674:return n2;case 35675:return i2;case 35676:return s2;case 5124:case 35670:return o2;case 35667:case 35671:return r2;case 35668:case 35672:return a2;case 35669:case 35673:return c2;case 5125:return l2;case 36294:return u2;case 36295:return h2;case 36296:return f2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return p2;case 35680:case 36300:case 36308:case 36293:return m2;case 36289:case 36303:case 36311:case 36292:return g2}}function v2(i,t){i.uniform1fv(this.addr,t)}function y2(i,t){let e=Ko(t,this.size,2);i.uniform2fv(this.addr,e)}function _2(i,t){let e=Ko(t,this.size,3);i.uniform3fv(this.addr,e)}function M2(i,t){let e=Ko(t,this.size,4);i.uniform4fv(this.addr,e)}function b2(i,t){let e=Ko(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S2(i,t){let e=Ko(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w2(i,t){let e=Ko(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E2(i,t){i.uniform1iv(this.addr,t)}function T2(i,t){i.uniform2iv(this.addr,t)}function A2(i,t){i.uniform3iv(this.addr,t)}function R2(i,t){i.uniform4iv(this.addr,t)}function C2(i,t){i.uniform1uiv(this.addr,t)}function P2(i,t){i.uniform2uiv(this.addr,t)}function I2(i,t){i.uniform3uiv(this.addr,t)}function L2(i,t){i.uniform4uiv(this.addr,t)}function N2(i,t,e){let n=this.cache,s=t.length,o=Rl(e,s);an(n,o)||(i.uniform1iv(this.addr,o),cn(n,o));let r;this.type===i.SAMPLER_2D_SHADOW?r=Cl(Ed):r=wd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function D2(i,t,e){let n=this.cache,s=t.length,o=Rl(e,s);an(n,o)||(i.uniform1iv(this.addr,o),cn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Rd,o[r])}function U2(i,t,e){let n=this.cache,s=t.length,o=Rl(e,s);an(n,o)||(i.uniform1iv(this.addr,o),cn(n,o));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Cl(Td):r=Cd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||r,o[a])}function z2(i,t,e){let n=this.cache,s=t.length,o=Rl(e,s);an(n,o)||(i.uniform1iv(this.addr,o),cn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Ad,o[r])}function O2(i){switch(i){case 5126:return v2;case 35664:return y2;case 35665:return _2;case 35666:return M2;case 35674:return b2;case 35675:return S2;case 35676:return w2;case 5124:case 35670:return E2;case 35667:case 35671:return T2;case 35668:case 35672:return A2;case 35669:case 35673:return R2;case 5125:return C2;case 36294:return P2;case 36295:return I2;case 36296:return L2;case 35678:case 36198:case 36298:case 36306:case 35682:return N2;case 35679:case 36299:case 36307:return D2;case 35680:case 36300:case 36308:case 36293:return U2;case 36289:case 36303:case 36311:case 36292:return z2}}var yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x2(e.type)}},_h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O2(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(t,e[a.id],n)}}},xh=/(\w+)(\])?(\[|\.)?/g;function cd(i,t){i.seq.push(t),i.map[t.id]=t}function F2(i,t,e){let n=i.name,s=n.length;for(xh.lastIndex=0;;){let o=xh.exec(n),r=xh.lastIndex,a=o[1],c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){cd(e,l===void 0?new yh(a,i,t):new _h(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Mh(a),cd(e,f)),e=f}}}var $o=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),c=t.getUniformLocation(e,a.name);F2(a,c,this)}let s=[],o=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,n,s){let o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){let a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,o=t.length;s!==o;++s){let r=t[s];r.id in e&&n.push(r)}return n}};function ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var B2=37297,k2=0;function H2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){let a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}var ud=new ae;function V2(i){be._getMatrix(ud,be.workingColorSpace,i);let t=`mat3( ${ud.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(i)){case Pr:return[t,"LinearTransferOETF"];case Le:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),o=(i.getShaderInfoLog(t)||"").trim();if(n&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+H2(i.getShaderSource(t),a)}else return o}function G2(i,t){let e=V2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W2={[Yu]:"Linear",[Zu]:"Reinhard",[$u]:"Cineon",[Gr]:"ACESFilmic",[Ju]:"AgX",[ju]:"Neutral",[Ku]:"Custom"};function X2(i,t){let e=W2[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var El=new it;function q2(){be.getLuminanceCoefficients(El);let i=El.x.toFixed(4),t=El.y.toFixed(4),e=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function Z2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(t,s),r=o.name,a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function ta(i){return i!==""}function fd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K2=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(i){return i.replace(K2,J2)}function J2(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bh(e)}var j2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pd(i){return i.replace(j2,Q2)}function Q2(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function md(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var ty={[Vr]:"SHADOWMAP_TYPE_PCF",[Vo]:"SHADOWMAP_TYPE_VSM"};function ey(i){return ty[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ny={[Wo]:"ENVMAP_MODE_REFRACTION"};function iy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ny[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sy={[qu]:"ENVMAP_BLENDING_MULTIPLY",[If]:"ENVMAP_BLENDING_MIX",[Lf]:"ENVMAP_BLENDING_ADD"};function oy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sy[i.combine]||"ENVMAP_BLENDING_NONE"}function ry(i,t,e,n){let s=i.getContext(),o=e.defines,r=e.vertexShader,a=e.fragmentShader,c=ey(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=iy(e),f=oy(e),h=Y2(e),p=Z2(o),g=s.createProgram(),y,m,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ta).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ta).join(`
`),m.length>0&&(m+=`
`)):(y=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),m=[md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?me.tonemapping_pars_fragment:"",e.toneMapping!==Ni?X2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,G2("linearToOutputTexel",e.outputColorSpace),q2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ta).join(`
`)),r=bh(r),r=fd(r,e),r=dd(r,e),a=bh(a),a=fd(a,e),a=dd(a,e),r=pd(r),a=pd(a),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===jr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=d+y+r,E=d+m+a,w=ld(s,s.VERTEX_SHADER,x),A=ld(s,s.FRAGMENT_SHADER,E);s.attachShader(g,w),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(I){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(g)||"",U=s.getShaderInfoLog(w)||"",V=s.getShaderInfoLog(A)||"",O=z.trim(),D=U.trim(),R=V.trim(),P=!0,F=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,A);else{let B=hd(s,w,"vertex"),b=hd(s,A,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+B+`
`+b)}else O!==""?ie("WebGLProgram: Program Info Log:",O):(D===""||R==="")&&(F=!1);F&&(I.diagnostics={runnable:P,programLog:O,vertexShader:{log:D,prefix:y},fragmentShader:{log:R,prefix:m}})}s.deleteShader(w),s.deleteShader(A),v=new $o(s,g),M=$2(s,g)}let v;this.getUniforms=function(){return v===void 0&&_(this),v};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,B2)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k2++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=A,this}var ay=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wh(t),e.set(t,n)),n}},wh=class{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}};function cy(i){return i===Is||i===$r||i===Kr}function ly(i,t,e,n,s,o){let r=new Nr,a=new Sh,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,M,L,I,z,U){let V=I.fog,O=z.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,R=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,P=t.get(v.envMap||D,R),F=h[v.type],B=n.precision;v.precision!==null&&(B=n.getMaxPrecision(v.precision),B!==v.precision&&ie("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));let b=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,S=b!==void 0?b.length:0,C=0;O.morphAttributes.position!==void 0&&(C=1),O.morphAttributes.normal!==void 0&&(C=2),O.morphAttributes.color!==void 0&&(C=3);let H,T,N,Z;if(F){let Xt=Ui[F];H=Xt.vertexShader,T=Xt.fragmentShader}else{H=v.vertexShader,T=v.fragmentShader;let Xt=a.getVertexShaderStage(v),De=a.getFragmentShaderStage(v);a.update(v,Xt,De),N=Xt.id,Z=De.id}let k=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),X=z.isInstancedMesh===!0,Y=z.isBatchedMesh===!0,K=!!v.map,nt=!!v.matcap,st=!!P,rt=st&&P.isPMREMTexture===!0,Q=!!v.aoMap,j=!!v.lightMap,tt=!!v.bumpMap&&v.wireframe===!1,et=!!v.normalMap,ut=!!v.displacementMap,pt=!!v.emissiveMap,mt=!!v.metalnessMap,xt=!!v.roughnessMap,lt=v.anisotropy>0,J=v.clearcoat>0,dt=v.diffuseRoughness>0,Mt=v.dispersion>0,Pt=v.retroreflectivity>0,ht=v.iridescence>0,It=v.sheen>0,bt=v.transmission>0,ct=lt&&!!v.anisotropyMap,q=J&&!!v.clearcoatMap,W=J&&!!v.clearcoatNormalMap,at=J&&!!v.clearcoatRoughnessMap,Et=dt&&!!v.diffuseRoughnessMap,vt=ht&&!!v.iridescenceMap,Lt=ht&&!!v.iridescenceThicknessMap,Dt=It&&!!v.sheenColorMap,St=It&&!!v.sheenRoughnessMap,Tt=!!v.specularMap,Nt=!!v.specularColorMap,ot=!!v.specularIntensityMap,Rt=bt&&!!v.transmissionMap,Ct=bt&&!!v.thicknessMap,Ft=!!v.gradientMap,Bt=!!v.alphaMap,kt=v.alphaTest>0,te=!!v.alphaHash,de=!!v.extensions,zt=Ni;v.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(zt=i.toneMapping);let ee=rt?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,fe={shaderID:F,shaderType:v.type,shaderName:v.name,vertexShader:H,fragmentShader:T,defines:v.defines,customVertexShaderID:N,customFragmentShaderID:Z,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:Y,batchingColor:Y&&z._colorsTexture!==null,instancing:X,instancingColor:X&&z.instanceColor!==null,instancingMorph:X&&z.morphTexture!==null,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:K,matcap:nt,envMap:st,envMapMode:st&&P.mapping,envMapPMREM:rt,envMapMaxLod:rt?ee.length-1:null,envMapSize:rt?ee[0].width:null,aoMap:Q,lightMap:j,bumpMap:tt,normalMap:et,displacementMap:ut,emissiveMap:pt,normalMapObjectSpace:et&&v.normalMapType===Uf,normalMapTangentSpace:et&&v.normalMapType===rh,packedNormalMap:et&&v.normalMapType===rh&&cy(v.normalMap.format),metalnessMap:mt,roughnessMap:xt,anisotropy:lt,anisotropyMap:ct,clearcoat:J,clearcoatMap:q,clearcoatNormalMap:W,clearcoatRoughnessMap:at,diffuseRoughness:dt,diffuseRoughnessMap:Et,dispersion:Mt,retroreflection:Pt,iridescence:ht,iridescenceMap:vt,iridescenceThicknessMap:Lt,sheen:It,sheenColorMap:Dt,sheenRoughnessMap:St,specularMap:Tt,specularColorMap:Nt,specularIntensityMap:ot,transmission:bt,transmissionMap:Rt,thicknessMap:Ct,gradientMap:Ft,opaque:v.transparent===!1&&v.blending===Go&&v.alphaToCoverage===!1,alphaMap:Bt,alphaTest:kt,alphaHash:te,combine:v.combine,mapUv:K&&p(v.map.channel),aoMapUv:Q&&p(v.aoMap.channel),lightMapUv:j&&p(v.lightMap.channel),bumpMapUv:tt&&p(v.bumpMap.channel),normalMapUv:et&&p(v.normalMap.channel),displacementMapUv:ut&&p(v.displacementMap.channel),emissiveMapUv:pt&&p(v.emissiveMap.channel),metalnessMapUv:mt&&p(v.metalnessMap.channel),roughnessMapUv:xt&&p(v.roughnessMap.channel),anisotropyMapUv:ct&&p(v.anisotropyMap.channel),clearcoatMapUv:q&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:W&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Et&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:St&&p(v.sheenRoughnessMap.channel),specularMapUv:Tt&&p(v.specularMap.channel),specularColorMapUv:Nt&&p(v.specularColorMap.channel),specularIntensityMapUv:ot&&p(v.specularIntensityMap.channel),transmissionMapUv:Rt&&p(v.transmissionMap.channel),thicknessMapUv:Ct&&p(v.thicknessMap.channel),alphaMapUv:Bt&&p(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(et||lt),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!O.attributes.uv&&(K||Bt),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&et===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:G,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:S,morphTextureStride:C,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:U.filter(Xt=>Xt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:zt,decodeVideoTexture:K&&v.map.isVideoTexture===!0&&be.getTransfer(v.map.colorSpace)===Le,decodeVideoTextureEmissive:pt&&v.emissiveMap.isVideoTexture===!0&&be.getTransfer(v.emissiveMap.colorSpace)===Le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ie,flipSided:v.side===bn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:de&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&v.extensions.multiDraw===!0||Y)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function y(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)M.push(L),M.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(m(M,v),d(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function d(v,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function x(v){let M=h[v.type],L;if(M){let I=Ui[M];L=Kf.clone(I.uniforms)}else L=v.uniforms;return L}function E(v,M){let L=u.get(M);return L!==void 0?++L.usedTimes:(L=new ry(i,M,v,s),l.push(L),u.set(M,L)),L}function w(v){if(--v.usedTimes===0){let M=l.indexOf(v);l[M]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function A(v){a.remove(v)}function _(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:E,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:_}}function uy(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function hy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xd(){let i=[],t=0,e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,g,y,m,d){let x=i[t];return x===void 0?(x={id:h.id,object:h,geometry:p,material:g,materialVariant:r(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:d},i[t]=x):(x.id=h.id,x.object=h,x.geometry=p,x.material=g,x.materialVariant=r(h),x.groupOrder=y,x.renderOrder=h.renderOrder,x.z=m,x.group=d),t++,x}function c(h,p,g,y,m,d,x){x.reversedDepth===!0&&(m=-m);let E=a(h,p,g,y,m,d);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function l(h,p,g,y,m,d){let x=a(h,p,g,y,m,d);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function u(h,p){e.length>1&&e.sort(h||hy),n.length>1&&n.sort(p||gd),s.length>1&&s.sort(p||gd)}function f(){for(let h=t,p=i.length;h<p;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:c,unshift:l,finish:f,sort:u}}function fy(){let i=new WeakMap;function t(n,s){let o=i.get(n),r;return o===void 0?(r=new xd,i.set(n,[r])):s>=o.length?(r=new xd,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function dy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new he};break;case"SpotLight":e={position:new it,direction:new it,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function py(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var my=0;function gy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xy(i){let t=new dy,e=py(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new it);let s=new it,o=new se,r=new se;function a(l){let u=0,f=0,h=0;for(let U=0;U<9;U++)n.probe[U].set(0,0,0);let p=0,g=0,y=0,m=0,d=0,x=0,E=0,w=0,A=0,_=0,v=0,M=0,L=0,I=0;l.sort(gy);for(let U=0,V=l.length;U<V;U++){let O=l[U],D=O.color,R=O.intensity,P=O.distance,F=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Is?F=O.shadow.map.texture:F=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=D.r*R,f+=D.g*R,h+=D.b*R;else if(O.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(O.sh.coefficients[B],R);I++}else if(O.isSunLight){let B=t.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let b=O.shadow,S=e.get(O);S.shadowIntensity=b.intensity,S.shadowBias=b.bias,S.shadowNormalBias=b.normalBias,S.shadowRadius=b.radius,S.shadowMapSize.copy(b.mapSize).multiply(b.getFrameExtents()),n.sunShadow[g]=S,n.sunShadowMap[g]=F;let C=b.getViewportCount();for(let H=0;H<C;H++)n.sunShadowMatrix[y+H]=b.getMatrix(H),n.sunShadowCascade[y+H]=b._cascadeData[H];y+=C,g++}n.sun[p]=B,p++}else if(O.isDirectionalLight){let B=t.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let b=O.shadow,S=e.get(O);S.shadowIntensity=b.intensity,S.shadowBias=b.bias,S.shadowNormalBias=b.normalBias,S.shadowRadius=b.radius,S.shadowMapSize=b.mapSize,n.directionalShadow[m]=S,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=O.shadow.matrix,A++}n.directional[m]=B,m++}else if(O.isSpotLight){let B=t.get(O);B.position.setFromMatrixPosition(O.matrixWorld),B.color.copy(D).multiplyScalar(R),B.distance=P,B.coneCos=Math.cos(O.angle),B.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),B.decay=O.decay,n.spot[x]=B;let b=O.shadow;if(O.map&&(n.spotLightMap[M]=O.map,M++,b.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[x]=b.matrix,O.castShadow){let S=e.get(O);S.shadowIntensity=b.intensity,S.shadowBias=b.bias,S.shadowNormalBias=b.normalBias,S.shadowRadius=b.radius,S.shadowMapSize=b.mapSize,n.spotShadow[x]=S,n.spotShadowMap[x]=F,v++}x++}else if(O.isRectAreaLight){let B=t.get(O);B.color.copy(D).multiplyScalar(R),B.halfWidth.set(O.width*.5,0,0),B.halfHeight.set(0,O.height*.5,0),n.rectArea[E]=B,E++}else if(O.isPointLight){let B=t.get(O);if(B.color.copy(O.color).multiplyScalar(O.intensity),B.distance=O.distance,B.decay=O.decay,O.castShadow){let b=O.shadow,S=e.get(O);S.shadowIntensity=b.intensity,S.shadowBias=b.bias,S.shadowNormalBias=b.normalBias,S.shadowRadius=b.radius,S.shadowMapSize=b.mapSize,S.shadowCameraNear=b.camera.near,S.shadowCameraFar=b.camera.far,n.pointShadow[d]=S,n.pointShadowMap[d]=F,n.pointShadowMatrix[d]=O.shadow.matrix,_++}n.point[d]=B,d++}else if(O.isHemisphereLight){let B=t.get(O);B.skyColor.copy(O.color).multiplyScalar(R),B.groundColor.copy(O.groundColor).multiplyScalar(R),n.hemi[w]=B,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let z=n.hash;(z.sunLength!==p||z.directionalLength!==m||z.pointLength!==d||z.spotLength!==x||z.rectAreaLength!==E||z.hemiLength!==w||z.numSunShadows!==g||z.numDirectionalShadows!==A||z.numPointShadows!==_||z.numSpotShadows!==v||z.numSpotMaps!==M||z.numLightProbes!==I)&&(n.sun.length=p,n.directional.length=m,n.spot.length=x,n.rectArea.length=E,n.point.length=d,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-L,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,z.sunLength=p,z.directionalLength=m,z.pointLength=d,z.spotLength=x,z.rectAreaLength=E,z.hemiLength=w,z.numSunShadows=g,z.numDirectionalShadows=A,z.numPointShadows=_,z.numSpotShadows=v,z.numSpotMaps=M,z.numLightProbes=I,n.version=my++)}function c(l,u){let f=0,h=0,p=0,g=0,y=0,m=0,d=u.matrixWorldInverse;for(let x=0,E=l.length;x<E;x++){let w=l[x];if(w.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(d),f++}else if(w.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),h++}else if(w.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),g++}else if(w.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(d),r.identity(),o.copy(w.matrixWorld),o.premultiply(d),r.extractRotation(o),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),y++}else if(w.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(d),p++}else if(w.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(d),m++}}}return{setup:a,setupView:c,state:n}}function vd(i){let t=new xy(i),e=[],n=[],s=[];function o(f){u.camera=f,e.length=0,n.length=0,s.length=0}function r(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function c(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:u,setupLights:c,setupLightsView:l,pushLight:r,pushShadow:a}}function vy(i){let t=new WeakMap;function e(s,o=0){let r=t.get(s),a;return r===void 0?(a=new vd(i),t.set(s,[a])):o>=r.length?(a=new vd(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_y=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,My=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],by=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],yd=new se,Qr=new it,vh=new it;function Sy(i,t,e){let n=new Qs,s=new pe,o=new pe,r=new Ae,a=new Tc,c=new Ac,l={},u=e.maxTextureSize,f={[Ps]:bn,[bn]:Ps,[Ie]:Ie},h=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:yy,fragmentShader:_y}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new oe(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let d=this.type;this.render=function(_,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===ff&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let L=i.getRenderTarget(),I=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),U=i.state;U.setBlending(to),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let V=d!==this.type;V&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(D=>D.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,D=_.length;O<D;O++){let R=_[O],P=R.shadow;if(P===void 0){ie("WebGLShadowMap:",R,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let F=P.getFrameExtents();s.multiply(F),o.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/F.x),s.x=o.x*F.x,P.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/F.y),s.y=o.y*F.y,P.mapSize.y=o.y));let B=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=B,P.map===null||V===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Vo){if(R.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new _n(s.x,s.y,{format:Is,type:Ai,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),P.map.texture.name=R.name+".shadowMap",P.map.depthTexture=new Ti(s.x,s.y,Hn),P.map.depthTexture.name=R.name+".shadowMapDepth",P.map.depthTexture.format=ss,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=en,P.map.depthTexture.magFilter=en}else R.isPointLight?(P.map=new ea(s.x),P.map.depthTexture=new zr(s.x,Jn)):(P.map=new _n(s.x,s.y),P.map.depthTexture=new Ti(s.x,s.y,Jn)),P.map.depthTexture.name=R.name+".shadowMap",P.map.depthTexture.format=ss,this.type===Vr?(P.map.depthTexture.compareFunction=B?ah:Jr,P.map.depthTexture.minFilter=Ve,P.map.depthTexture.magFilter=Ve):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=en,P.map.depthTexture.magFilter=en);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let b=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();R.isPointLight!==!0&&P.updateMatrices(R,M);let S=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:M.layers;for(let C=0;C<b;C++){let H=P.getCamera(C);if(R.isPointLight){let T=P.camera,N=P.matrix,Z=R.distance||T.far;Z!==T.far&&(T.far=Z,T.updateProjectionMatrix()),Qr.setFromMatrixPosition(R.matrixWorld),T.position.copy(Qr),vh.copy(T.position),vh.add(My[C]),T.up.copy(by[C]),T.lookAt(vh),T.updateMatrixWorld(),N.makeTranslation(-Qr.x,-Qr.y,-Qr.z),yd.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),P._frustum.setFromProjectionMatrix(yd,T.coordinateSystem,T.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,C),i.clear();else{C===0&&(i.setRenderTarget(P.map),i.clear());let T=P.getViewport(C);r.set(o.x*T.x,o.y*T.y,o.x*T.z,o.y*T.w),U.viewport(r)}n=P.getFrustum(C),w(v,M,H,R,S,this.type)}P.isPointLightShadow!==!0&&this.type===Vo&&x(P,M),P.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(L,I,z)};function x(_,v){let M=t.update(y);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new _n(s.x,s.y,{format:Is,type:Ai}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(v,null,M,h,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(v,null,M,p,y,null)}function E(_,v,M,L){let I=null,z=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(z!==void 0)I=z;else if(I=M.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=I.uuid,V=v.uuid,O=l[U];O===void 0&&(O={},l[U]=O);let D=O[V];D===void 0&&(D=I.clone(),O[V]=D,v.addEventListener("dispose",A)),I=D}if(I.visible=v.visible,I.wireframe=v.wireframe,L===Vo?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:f[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let U=i.properties.get(I);U.light=M}return I}function w(_,v,M,L,I,z){if(_.visible===!1)return;if(_.layers.test(I)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&z===Vo)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let O=t.update(_),D=_.material;if(Array.isArray(D)){let R=O.groups;for(let P=0,F=R.length;P<F;P++){let B=R[P],b=D[B.materialIndex];if(b&&b.visible){let S=E(_,b,L,z);_.onBeforeShadow(i,_,v,M,O,S,B),i.renderBufferDirect(M,null,O,S,_,B),_.onAfterShadow(i,_,v,M,O,S,B)}}}else if(D.visible){let R=E(_,D,L,z);_.onBeforeShadow(i,_,v,M,O,R,null),i.renderBufferDirect(M,null,O,R,_,null),_.onAfterShadow(i,_,v,M,O,R,null)}}let V=_.children;for(let O=0,D=V.length;O<D;O++)w(V[O],v,M,L,I,z)}function A(_){_.target.removeEventListener("dispose",A);for(let M in l){let L=l[M],I=_.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function wy(i,t){function e(){let ot=!1,Rt=new Ae,Ct=null,Ft=new Ae(0,0,0,0);return{setMask:function(Bt){Ct!==Bt&&!ot&&(i.colorMask(Bt,Bt,Bt,Bt),Ct=Bt)},setLocked:function(Bt){ot=Bt},setClear:function(Bt,kt,te,de,zt){zt===!0&&(Bt*=de,kt*=de,te*=de),Rt.set(Bt,kt,te,de),Ft.equals(Rt)===!1&&(i.clearColor(Bt,kt,te,de),Ft.copy(Rt))},reset:function(){ot=!1,Ct=null,Ft.set(-1,0,0,0)}}}function n(){let ot=!1,Rt=!1,Ct=null,Ft=null,Bt=null;return{setReversed:function(kt){if(Rt!==kt){let te=t.get("EXT_clip_control");kt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Rt=kt;let de=Bt;Bt=null,this.setClear(de)}},getReversed:function(){return Rt},setTest:function(kt){kt?G(i.DEPTH_TEST):X(i.DEPTH_TEST)},setMask:function(kt){Ct!==kt&&!ot&&(i.depthMask(kt),Ct=kt)},setFunc:function(kt){if(Rt&&(kt=qf[kt]),Ft!==kt){switch(kt){case ac:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case Do:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case fc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=kt}},setLocked:function(kt){ot=kt},setClear:function(kt){Bt!==kt&&(Bt=kt,Rt&&(kt=1-kt),i.clearDepth(kt))},reset:function(){ot=!1,Ct=null,Ft=null,Bt=null,Rt=!1}}}function s(){let ot=!1,Rt=null,Ct=null,Ft=null,Bt=null,kt=null,te=null,de=null,zt=null;return{setTest:function(ee){ot||(ee?G(i.STENCIL_TEST):X(i.STENCIL_TEST))},setMask:function(ee){Rt!==ee&&!ot&&(i.stencilMask(ee),Rt=ee)},setFunc:function(ee,fe,Xt){(Ct!==ee||Ft!==fe||Bt!==Xt)&&(i.stencilFunc(ee,fe,Xt),Ct=ee,Ft=fe,Bt=Xt)},setOp:function(ee,fe,Xt){(kt!==ee||te!==fe||de!==Xt)&&(i.stencilOp(ee,fe,Xt),kt=ee,te=fe,de=Xt)},setLocked:function(ee){ot=ee},setClear:function(ee){zt!==ee&&(i.clearStencil(ee),zt=ee)},reset:function(){ot=!1,Rt=null,Ct=null,Ft=null,Bt=null,kt=null,te=null,de=null,zt=null}}}let o=new e,r=new n,a=new s,c={},l=new WeakMap,u={},f={},h={},p=new WeakMap,g=[],y=null,m=!1,d=null,x=null,E=null,w=null,A=null,_=null,v=null,M=new he(0,0,0),L=0,I=!1,z=null,U=null,V=null,O=null,D=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(B)[1]),P=F>=1):B.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),P=F>=2);let b=null,S={},C=i.getParameter(i.SCISSOR_BOX),H=i.getParameter(i.VIEWPORT),T=new Ae().fromArray(C),N=new Ae().fromArray(H);function Z(ot,Rt,Ct,Ft){let Bt=new Uint8Array(4),kt=i.createTexture();i.bindTexture(ot,kt),i.texParameteri(ot,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ot,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<Ct;te++)ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,Bt):i.texImage2D(Rt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Bt);return kt}let k={};k[i.TEXTURE_2D]=Z(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=Z(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=Z(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=Z(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),G(i.DEPTH_TEST),r.setFunc(Do),tt(!1),et(Hu),G(i.CULL_FACE),Q(to);function G(ot){u[ot]!==!0&&(i.enable(ot),u[ot]=!0)}function X(ot){u[ot]!==!1&&(i.disable(ot),u[ot]=!1)}function Y(ot,Rt){return h[ot]!==Rt?(i.bindFramebuffer(ot,Rt),h[ot]=Rt,ot===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Rt),ot===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function K(ot,Rt){let Ct=g,Ft=!1;if(ot){Ct=p.get(Rt),Ct===void 0&&(Ct=[],p.set(Rt,Ct));let Bt=ot.textures;if(Ct.length!==Bt.length||Ct[0]!==i.COLOR_ATTACHMENT0){for(let kt=0,te=Bt.length;kt<te;kt++)Ct[kt]=i.COLOR_ATTACHMENT0+kt;Ct.length=Bt.length,Ft=!0}}else Ct[0]!==i.BACK&&(Ct[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(Ct)}function nt(ot){return y!==ot?(i.useProgram(ot),y=ot,!0):!1}let st={[eo]:i.FUNC_ADD,[pf]:i.FUNC_SUBTRACT,[mf]:i.FUNC_REVERSE_SUBTRACT};st[gf]=i.MIN,st[xf]=i.MAX;let rt={[vf]:i.ZERO,[yf]:i.ONE,[_f]:i.SRC_COLOR,[Wu]:i.SRC_ALPHA,[Tf]:i.SRC_ALPHA_SATURATE,[wf]:i.DST_COLOR,[bf]:i.DST_ALPHA,[Mf]:i.ONE_MINUS_SRC_COLOR,[Xu]:i.ONE_MINUS_SRC_ALPHA,[Ef]:i.ONE_MINUS_DST_COLOR,[Sf]:i.ONE_MINUS_DST_ALPHA,[Af]:i.CONSTANT_COLOR,[Rf]:i.ONE_MINUS_CONSTANT_COLOR,[Cf]:i.CONSTANT_ALPHA,[Pf]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(ot,Rt,Ct,Ft,Bt,kt,te,de,zt,ee){if(ot===to){m===!0&&(X(i.BLEND),m=!1);return}if(m===!1&&(G(i.BLEND),m=!0),ot!==df){if(ot!==d||ee!==I){if((x!==eo||A!==eo)&&(i.blendEquation(i.FUNC_ADD),x=eo,A=eo),ee)switch(ot){case Go:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFunc(i.ONE,i.ONE);break;case Vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",ot);break}else switch(ot){case Go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vu:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gu:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",ot);break}E=null,w=null,_=null,v=null,M.set(0,0,0),L=0,d=ot,I=ee}return}Bt=Bt||Rt,kt=kt||Ct,te=te||Ft,(Rt!==x||Bt!==A)&&(i.blendEquationSeparate(st[Rt],st[Bt]),x=Rt,A=Bt),(Ct!==E||Ft!==w||kt!==_||te!==v)&&(i.blendFuncSeparate(rt[Ct],rt[Ft],rt[kt],rt[te]),E=Ct,w=Ft,_=kt,v=te),(de.equals(M)===!1||zt!==L)&&(i.blendColor(de.r,de.g,de.b,zt),M.copy(de),L=zt),d=ot,I=!1}function j(ot,Rt){ot.side===Ie?X(i.CULL_FACE):G(i.CULL_FACE);let Ct=ot.side===bn;Rt&&(Ct=!Ct),tt(Ct),ot.blending===Go&&ot.transparent===!1?Q(to):Q(ot.blending,ot.blendEquation,ot.blendSrc,ot.blendDst,ot.blendEquationAlpha,ot.blendSrcAlpha,ot.blendDstAlpha,ot.blendColor,ot.blendAlpha,ot.premultipliedAlpha),r.setFunc(ot.depthFunc),r.setTest(ot.depthTest),r.setMask(ot.depthWrite),o.setMask(ot.colorWrite);let Ft=ot.stencilWrite;a.setTest(Ft),Ft&&(a.setMask(ot.stencilWriteMask),a.setFunc(ot.stencilFunc,ot.stencilRef,ot.stencilFuncMask),a.setOp(ot.stencilFail,ot.stencilZFail,ot.stencilZPass)),pt(ot.polygonOffset,ot.polygonOffsetFactor,ot.polygonOffsetUnits),ot.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):X(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(ot){z!==ot&&(ot?i.frontFace(i.CW):i.frontFace(i.CCW),z=ot)}function et(ot){ot!==uf?(G(i.CULL_FACE),ot!==U&&(ot===Hu?i.cullFace(i.BACK):ot===hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):X(i.CULL_FACE),U=ot}function ut(ot){ot!==V&&(P&&i.lineWidth(ot),V=ot)}function pt(ot,Rt,Ct){ot?(G(i.POLYGON_OFFSET_FILL),(O!==Rt||D!==Ct)&&(O=Rt,D=Ct,r.getReversed()&&(Rt=-Rt,Ct=-Ct),i.polygonOffset(Rt,Ct))):X(i.POLYGON_OFFSET_FILL)}function mt(ot){ot?G(i.SCISSOR_TEST):X(i.SCISSOR_TEST)}function xt(ot){ot===void 0&&(ot=i.TEXTURE0+R-1),b!==ot&&(i.activeTexture(ot),b=ot)}function lt(ot,Rt,Ct){Ct===void 0&&(b===null?Ct=i.TEXTURE0+R-1:Ct=b);let Ft=S[Ct];Ft===void 0&&(Ft={type:void 0,texture:void 0},S[Ct]=Ft),(Ft.type!==ot||Ft.texture!==Rt)&&(b!==Ct&&(i.activeTexture(Ct),b=Ct),i.bindTexture(ot,Rt||k[ot]),Ft.type=ot,Ft.texture=Rt)}function J(){let ot=S[b];ot!==void 0&&ot.type!==void 0&&(i.bindTexture(ot.type,null),ot.type=void 0,ot.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(ot){ce("WebGLState:",ot)}}function Mt(){try{i.compressedTexImage3D(...arguments)}catch(ot){ce("WebGLState:",ot)}}function Pt(){try{i.texSubImage2D(...arguments)}catch(ot){ce("WebGLState:",ot)}}function ht(){try{i.texSubImage3D(...arguments)}catch(ot){ce("WebGLState:",ot)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(ot){ce("WebGLState:",ot)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(ot){ce("WebGLState:",ot)}}function ct(){try{i.texStorage2D(...arguments)}catch(ot){ce("WebGLState:",ot)}}function q(){try{i.texStorage3D(...arguments)}catch(ot){ce("WebGLState:",ot)}}function W(){try{i.texImage2D(...arguments)}catch(ot){ce("WebGLState:",ot)}}function at(){try{i.texImage3D(...arguments)}catch(ot){ce("WebGLState:",ot)}}function Et(ot){return f[ot]!==void 0?f[ot]:i.getParameter(ot)}function vt(ot,Rt){f[ot]!==Rt&&(i.pixelStorei(ot,Rt),f[ot]=Rt)}function Lt(ot){T.equals(ot)===!1&&(i.scissor(ot.x,ot.y,ot.z,ot.w),T.copy(ot))}function Dt(ot){N.equals(ot)===!1&&(i.viewport(ot.x,ot.y,ot.z,ot.w),N.copy(ot))}function St(ot,Rt){let Ct=l.get(Rt);Ct===void 0&&(Ct=new WeakMap,l.set(Rt,Ct));let Ft=Ct.get(ot);Ft===void 0&&(Ft=i.getUniformBlockIndex(Rt,ot.name),i.uniformBlockBinding(Rt,Ft,Ft),Ct.set(ot,Ft))}function Tt(ot,Rt,Ct){let Bt=l.get(Rt).get(ot);c[Bt]!==Ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,Bt,Ct),c[Bt]=Ct)}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},b=null,S={},h={},c={},p=new WeakMap,g=[],y=null,m=!1,d=null,x=null,E=null,w=null,A=null,_=null,v=null,M=new he(0,0,0),L=0,I=!1,z=null,U=null,V=null,O=null,D=null,T.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:G,disable:X,bindFramebuffer:Y,drawBuffers:K,useProgram:nt,setBlending:Q,setMaterial:j,setFlipSided:tt,setCullFace:et,setLineWidth:ut,setPolygonOffset:pt,setScissorTest:mt,activeTexture:xt,bindTexture:lt,unbindTexture:J,compressedTexImage2D:dt,compressedTexImage3D:Mt,texImage2D:W,texImage3D:at,pixelStorei:vt,getParameter:Et,updateUBOMapping:St,uniformBlockBinding:Tt,texStorage2D:ct,texStorage3D:q,texSubImage2D:Pt,texSubImage3D:ht,compressedTexSubImage2D:It,compressedTexSubImage3D:bt,scissor:Lt,viewport:Dt,reset:Nt}}function Ey(i,t,e,n,s,o,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pe,u=new WeakMap,f=new Set,h,p=new WeakMap,g=new Set,y=new FinalizationRegistry(q=>g.delete(q)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(q,W){return m?new OffscreenCanvas(q,W):Lr("canvas")}function x(q,W,at){let Et=1,vt=ct(q);if((vt.width>at||vt.height>at)&&(Et=at/Math.max(vt.width,vt.height)),Et<1)if(typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&q instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&q instanceof ImageBitmap||typeof VideoFrame<"u"&&q instanceof VideoFrame){let Lt=Math.floor(Et*vt.width),Dt=Math.floor(Et*vt.height);h===void 0&&(h=d(Lt,Dt));let St=W?d(Lt,Dt):h;return St.width=Lt,St.height=Dt,St.getContext("2d").drawImage(q,0,0,Lt,Dt),ie("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Lt+"x"+Dt+")."),St}else return"data"in q&&ie("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),q;return q}function E(q){return q.generateMipmaps}function w(q){i.generateMipmap(q)}function A(q){return q.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:q.isWebGL3DRenderTarget?i.TEXTURE_3D:q.isWebGLArrayRenderTarget||q.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(q,W,at,Et,vt,Lt=!1){if(q!==null){if(i[q]!==void 0)return i[q];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+q+"'")}let Dt;Et&&(Dt=t.get("EXT_texture_norm16"),Dt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let St=W;if(W===i.RED&&(at===i.FLOAT&&(St=i.R32F),at===i.HALF_FLOAT&&(St=i.R16F),at===i.UNSIGNED_BYTE&&(St=i.R8),at===i.UNSIGNED_SHORT&&Dt&&(St=Dt.R16_EXT),at===i.SHORT&&Dt&&(St=Dt.R16_SNORM_EXT)),W===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(St=i.R8UI),at===i.UNSIGNED_SHORT&&(St=i.R16UI),at===i.UNSIGNED_INT&&(St=i.R32UI),at===i.BYTE&&(St=i.R8I),at===i.SHORT&&(St=i.R16I),at===i.INT&&(St=i.R32I)),W===i.RG&&(at===i.FLOAT&&(St=i.RG32F),at===i.HALF_FLOAT&&(St=i.RG16F),at===i.UNSIGNED_BYTE&&(St=i.RG8),at===i.UNSIGNED_SHORT&&Dt&&(St=Dt.RG16_EXT),at===i.SHORT&&Dt&&(St=Dt.RG16_SNORM_EXT)),W===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(St=i.RG8UI),at===i.UNSIGNED_SHORT&&(St=i.RG16UI),at===i.UNSIGNED_INT&&(St=i.RG32UI),at===i.BYTE&&(St=i.RG8I),at===i.SHORT&&(St=i.RG16I),at===i.INT&&(St=i.RG32I)),W===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(St=i.RGB8UI),at===i.UNSIGNED_SHORT&&(St=i.RGB16UI),at===i.UNSIGNED_INT&&(St=i.RGB32UI),at===i.BYTE&&(St=i.RGB8I),at===i.SHORT&&(St=i.RGB16I),at===i.INT&&(St=i.RGB32I)),W===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(St=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(St=i.RGBA16UI),at===i.UNSIGNED_INT&&(St=i.RGBA32UI),at===i.BYTE&&(St=i.RGBA8I),at===i.SHORT&&(St=i.RGBA16I),at===i.INT&&(St=i.RGBA32I)),W===i.RGB&&(at===i.UNSIGNED_SHORT&&Dt&&(St=Dt.RGB16_EXT),at===i.SHORT&&Dt&&(St=Dt.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(St=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(St=i.R11F_G11F_B10F)),W===i.RGBA){let Tt=Lt?Pr:be.getTransfer(vt);at===i.FLOAT&&(St=i.RGBA32F),at===i.HALF_FLOAT&&(St=i.RGBA16F),at===i.UNSIGNED_BYTE&&(St=Tt===Le?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&Dt&&(St=Dt.RGBA16_EXT),at===i.SHORT&&Dt&&(St=Dt.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(St=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(St=i.RGB5_A1)}return(St===i.R16F||St===i.R32F||St===i.RG16F||St===i.RG32F||St===i.RGBA16F||St===i.RGBA32F)&&t.get("EXT_color_buffer_float"),St}function v(q,W){let at;return q?W===null||W===Jn||W===io?at=i.DEPTH24_STENCIL8:W===Hn?at=i.DEPTH32F_STENCIL8:W===Xo&&(at=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):W===null||W===Jn||W===io?at=i.DEPTH_COMPONENT24:W===Hn?at=i.DEPTH_COMPONENT32F:W===Xo&&(at=i.DEPTH_COMPONENT16),at}function M(q,W){return E(q)===!0||q.isFramebufferTexture&&q.minFilter!==en&&q.minFilter!==Ve?Math.log2(Math.max(W.width,W.height))+1:q.mipmaps.length>0?q.mipmaps.length:q.isCompressedTexture&&Array.isArray(q.image)?W.mipmaps.length:1}function L(q){let W=new WeakRef(q);n.get(q).__ref=W,g.add(W),y.register(q,W,W)}function I(q){let W=n.get(q).__ref;W!==void 0&&(g.delete(W),y.unregister(W))}function z(q){V(q.target)}function U(q){O(q.target)}function V(q){q.removeEventListener("dispose",z),I(q),R(q),q.isVideoTexture&&u.delete(q),q.isHTMLTexture&&f.delete(q)}function O(q){q.removeEventListener("dispose",U),I(q),F(q)}function D(){for(let q of g){let W=q.deref();W!==void 0&&(W.isRenderTarget===!0?O(W):V(W))}g.clear(),f.clear()}function R(q){let W=n.get(q);if(W.__webglInit===void 0)return;let at=q.source,Et=p.get(at);if(Et){let vt=Et[W.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&P(q),Object.keys(Et).length===0&&p.delete(at)}n.remove(q)}function P(q){let W=n.get(q);i.deleteTexture(W.__webglTexture);let at=q.source,Et=p.get(at);delete Et[W.__cacheKey],r.memory.textures--}function F(q){let W=n.get(q);W.__depthDisposeCallback&&W.__depthDisposeCallback();let at=q.depthTexture;if(at&&at.renderTarget===q&&V(at),q.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(W.__webglFramebuffer[vt]))for(let Lt=0;Lt<W.__webglFramebuffer[vt].length;Lt++)i.deleteFramebuffer(W.__webglFramebuffer[vt][Lt]);else i.deleteFramebuffer(W.__webglFramebuffer[vt]);W.__webglDepthbuffer&&i.deleteRenderbuffer(W.__webglDepthbuffer[vt])}else{if(Array.isArray(W.__webglFramebuffer))for(let vt=0;vt<W.__webglFramebuffer.length;vt++)i.deleteFramebuffer(W.__webglFramebuffer[vt]);else i.deleteFramebuffer(W.__webglFramebuffer);if(W.__webglDepthbuffer&&i.deleteRenderbuffer(W.__webglDepthbuffer),W.__webglMultisampledFramebuffer&&i.deleteFramebuffer(W.__webglMultisampledFramebuffer),W.__webglColorRenderbuffer)for(let vt=0;vt<W.__webglColorRenderbuffer.length;vt++)W.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(W.__webglColorRenderbuffer[vt]);W.__webglDepthRenderbuffer&&i.deleteRenderbuffer(W.__webglDepthRenderbuffer)}let Et=q.textures;for(let vt=0,Lt=Et.length;vt<Lt;vt++){let Dt=n.get(Et[vt]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),r.memory.textures--),n.remove(Et[vt])}n.remove(q)}let B=0;function b(){B=0}function S(){return B}function C(q){B=q}function H(){let q=B;return q>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(q+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,q}function T(q){let W=[];return W.push(q.wrapS),W.push(q.wrapT),W.push(q.wrapR||0),W.push(q.magFilter),W.push(q.minFilter),W.push(q.anisotropy),W.push(q.internalFormat),W.push(q.format),W.push(q.type),W.push(q.generateMipmaps),W.push(q.mipmapsAutoUpdate),W.push(q.premultiplyAlpha),W.push(q.flipY),W.push(q.unpackAlignment),W.push(q.colorSpace),W.join()}function N(q,W){let at=n.get(q);if(q.isVideoTexture&&It(q),q.isRenderTargetTexture===!1&&q.isExternalTexture!==!0&&q.version>0&&at.__version!==q.version){let Et=q.image;if(Et===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(Et.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{j(at,q,W);return}}else q.isExternalTexture&&(at.__webglTexture=q.sourceTexture?q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+W)}function Z(q,W){let at=n.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&at.__version!==q.version){j(at,q,W);return}else q.isExternalTexture&&(at.__webglTexture=q.sourceTexture?q.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+W)}function k(q,W){let at=n.get(q);if(q.isRenderTargetTexture===!1&&q.version>0&&at.__version!==q.version){j(at,q,W);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+W)}function G(q,W){let at=n.get(q);if(q.version>0&&at.__version!==q.version){tt(at,q,W);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+W)}let X={[hi]:i.REPEAT,[li]:i.CLAMP_TO_EDGE,[pc]:i.MIRRORED_REPEAT},Y={[en]:i.NEAREST,[Nf]:i.NEAREST_MIPMAP_NEAREST,[Wr]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[Hc]:i.LINEAR_MIPMAP_NEAREST,[Sn]:i.LINEAR_MIPMAP_LINEAR},K={[Of]:i.NEVER,[ch]:i.ALWAYS,[Ff]:i.LESS,[Jr]:i.LEQUAL,[Bf]:i.EQUAL,[ah]:i.GEQUAL,[kf]:i.GREATER,[Hf]:i.NOTEQUAL};function nt(q,W){if(W.type===Hn&&t.has("OES_texture_float_linear")===!1&&(W.magFilter===Ve||W.magFilter===Hc||W.magFilter===Wr||W.magFilter===Sn||W.minFilter===Ve||W.minFilter===Hc||W.minFilter===Wr||W.minFilter===Sn)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(q,i.TEXTURE_WRAP_S,X[W.wrapS]),i.texParameteri(q,i.TEXTURE_WRAP_T,X[W.wrapT]),(q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY)&&i.texParameteri(q,i.TEXTURE_WRAP_R,X[W.wrapR]),i.texParameteri(q,i.TEXTURE_MAG_FILTER,Y[W.magFilter]),i.texParameteri(q,i.TEXTURE_MIN_FILTER,Y[W.minFilter]),W.compareFunction&&(i.texParameteri(q,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(q,i.TEXTURE_COMPARE_FUNC,K[W.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(W.magFilter===en||W.minFilter!==Wr&&W.minFilter!==Sn||W.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(W.anisotropy>1||n.get(W).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(q,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(W.anisotropy,s.getMaxAnisotropy())),n.get(W).__currentAnisotropy=W.anisotropy}}}function st(q,W){let at=!1;q.__webglInit===void 0&&(q.__webglInit=!0,W.addEventListener("dispose",z),L(W));let Et=W.source,vt=p.get(Et);vt===void 0&&(vt={},p.set(Et,vt));let Lt=T(W);if(Lt!==q.__cacheKey){vt[Lt]===void 0&&(vt[Lt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,at=!0),vt[Lt].usedTimes++;let Dt=vt[q.__cacheKey];Dt!==void 0&&(vt[q.__cacheKey].usedTimes--,Dt.usedTimes===0&&P(W)),q.__cacheKey=Lt,q.__webglTexture=vt[Lt].texture}return at}function rt(q,W,at){return Math.floor(Math.floor(q/at)/W)}function Q(q,W,at,Et){let Lt=q.updateRanges;if(Lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,W.width,W.height,at,Et,W.data);else{Lt.sort((ot,Rt)=>ot.start-Rt.start);let Dt=0;for(let ot=1;ot<Lt.length;ot++){let Rt=Lt[Dt],Ct=Lt[ot],Ft=Rt.start+Rt.count,Bt=rt(Ct.start,W.width,4),kt=rt(Rt.start,W.width,4);Ct.start<=Ft+1&&Bt===kt&&rt(Ct.start+Ct.count-1,W.width,4)===Bt?Rt.count=Math.max(Rt.count,Ct.start+Ct.count-Rt.start):(++Dt,Lt[Dt]=Ct)}Lt.length=Dt+1;let St=e.getParameter(i.UNPACK_ROW_LENGTH),Tt=e.getParameter(i.UNPACK_SKIP_PIXELS),Nt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,W.width);for(let ot=0,Rt=Lt.length;ot<Rt;ot++){let Ct=Lt[ot],Ft=Math.floor(Ct.start/4),Bt=Math.ceil(Ct.count/4),kt=Ft%W.width,te=Math.floor(Ft/W.width),de=Bt,zt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(i.UNPACK_SKIP_ROWS,te),e.texSubImage2D(i.TEXTURE_2D,0,kt,te,de,zt,at,Et,W.data)}q.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,St),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt)}}function j(q,W,at){let Et=i.TEXTURE_2D;(W.isDataArrayTexture||W.isCompressedArrayTexture)&&(Et=i.TEXTURE_2D_ARRAY),W.isData3DTexture&&(Et=i.TEXTURE_3D);let vt=st(q,W),Lt=W.source;e.bindTexture(Et,q.__webglTexture,i.TEXTURE0+at);let Dt=n.get(Lt);if(Lt.version!==Dt.__version||vt===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&W.image instanceof ImageBitmap)===!1){let zt=be.getPrimaries(be.workingColorSpace),ee=W.colorSpace===jn?null:be.getPrimaries(W.colorSpace),fe=W.colorSpace===jn||zt===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,W.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}e.pixelStorei(i.UNPACK_ALIGNMENT,W.unpackAlignment);let Tt=x(W.image,!1,s.maxTextureSize);Tt=bt(W,Tt);let Nt=o.convert(W.format,W.colorSpace),ot=o.convert(W.type),Rt=_(W.internalFormat,Nt,ot,W.normalized,W.colorSpace,W.isVideoTexture);nt(Et,W);let Ct,Ft=W.mipmaps,Bt=W.isVideoTexture!==!0,kt=Dt.__version===void 0||vt===!0,te=Lt.dataReady,de=M(W,Tt);if(W.isDepthTexture)Rt=v(W.format===as,W.type),kt&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Rt,Tt.width,Tt.height):e.texImage2D(i.TEXTURE_2D,0,Rt,Tt.width,Tt.height,0,Nt,ot,null));else if(W.isDataTexture)if(Ft.length>0){Bt&&kt&&e.texStorage2D(i.TEXTURE_2D,de,Rt,Ft[0].width,Ft[0].height);for(let zt=0,ee=Ft.length;zt<ee;zt++)Ct=Ft[zt],Bt?te&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Ct.width,Ct.height,Nt,ot,Ct.data):e.texImage2D(i.TEXTURE_2D,zt,Rt,Ct.width,Ct.height,0,Nt,ot,Ct.data);W.generateMipmaps=!1}else Bt?(kt&&e.texStorage2D(i.TEXTURE_2D,de,Rt,Tt.width,Tt.height),te&&Q(W,Tt,Nt,ot)):e.texImage2D(i.TEXTURE_2D,0,Rt,Tt.width,Tt.height,0,Nt,ot,Tt.data);else if(W.isCompressedTexture)if(W.isCompressedArrayTexture){Bt&&kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,Rt,Ft[0].width,Ft[0].height,Tt.depth);for(let zt=0,ee=Ft.length;zt<ee;zt++)if(Ct=Ft[zt],W.format!==nn)if(Nt!==null)if(Bt){if(te)if(W.layerUpdates.size>0){let fe=gh(Ct.width,Ct.height,W.format,W.type);for(let Xt of W.layerUpdates){let De=Ct.data.subarray(Xt*fe/Ct.data.BYTES_PER_ELEMENT,(Xt+1)*fe/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,Xt,Ct.width,Ct.height,1,Nt,De)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,Ct.width,Ct.height,Tt.depth,Nt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,zt,Rt,Ct.width,Ct.height,Tt.depth,0,Ct.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?te&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,Ct.width,Ct.height,Tt.depth,Nt,ot,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,zt,Rt,Ct.width,Ct.height,Tt.depth,0,Nt,ot,Ct.data);W.layerUpdates.size>0&&W.clearLayerUpdates()}else{Bt&&kt&&e.texStorage2D(i.TEXTURE_2D,de,Rt,Ft[0].width,Ft[0].height);for(let zt=0,ee=Ft.length;zt<ee;zt++)Ct=Ft[zt],W.format!==nn?Nt!==null?Bt?te&&e.compressedTexSubImage2D(i.TEXTURE_2D,zt,0,0,Ct.width,Ct.height,Nt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,zt,Rt,Ct.width,Ct.height,0,Ct.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?te&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Ct.width,Ct.height,Nt,ot,Ct.data):e.texImage2D(i.TEXTURE_2D,zt,Rt,Ct.width,Ct.height,0,Nt,ot,Ct.data)}else if(W.isDataArrayTexture)if(Bt){if(kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,de,Rt,Tt.width,Tt.height,Tt.depth),te)if(W.layerUpdates.size>0){let zt=gh(Tt.width,Tt.height,W.format,W.type);for(let ee of W.layerUpdates){let fe=Tt.data.subarray(ee*zt/Tt.data.BYTES_PER_ELEMENT,(ee+1)*zt/Tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,Tt.width,Tt.height,1,Nt,ot,fe)}W.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Tt.width,Tt.height,Tt.depth,Nt,ot,Tt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,Tt.width,Tt.height,Tt.depth,0,Nt,ot,Tt.data);else if(W.isData3DTexture)Bt?(kt&&e.texStorage3D(i.TEXTURE_3D,de,Rt,Tt.width,Tt.height,Tt.depth),te&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Tt.width,Tt.height,Tt.depth,Nt,ot,Tt.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,Tt.width,Tt.height,Tt.depth,0,Nt,ot,Tt.data);else if(W.isFramebufferTexture){if(kt)if(Bt)e.texStorage2D(i.TEXTURE_2D,de,Rt,Tt.width,Tt.height);else{let zt=Tt.width,ee=Tt.height;for(let fe=0;fe<de;fe++)e.texImage2D(i.TEXTURE_2D,fe,Rt,zt,ee,0,Nt,ot,null),zt>>=1,ee>>=1}}else if(W.isHTMLTexture){if("texElementImage2D"in i){let zt=i.canvas;if(zt.hasAttribute("layoutsubtree")||zt.setAttribute("layoutsubtree","true"),Tt.parentNode!==zt){zt.appendChild(Tt),f.add(W),zt.onpaint=ee=>{let fe=ee.changedElements;for(let Xt of f)fe.includes(Xt.image)&&(Xt.needsUpdate=!0)},zt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Tt);else{let fe=i.RGBA,Xt=i.RGBA,De=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,fe,Xt,De,Tt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ft.length>0){if(Bt&&kt){let zt=ct(Ft[0]);e.texStorage2D(i.TEXTURE_2D,de,Rt,zt.width,zt.height)}for(let zt=0,ee=Ft.length;zt<ee;zt++)Ct=Ft[zt],Bt?te&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Nt,ot,Ct):e.texImage2D(i.TEXTURE_2D,zt,Rt,Nt,ot,Ct);W.generateMipmaps=!1}else if(Bt){if(kt){let zt=ct(Tt);e.texStorage2D(i.TEXTURE_2D,de,Rt,zt.width,zt.height)}te&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,ot,Tt)}else e.texImage2D(i.TEXTURE_2D,0,Rt,Nt,ot,Tt);E(W)&&W.mipmapsAutoUpdate===!0&&w(Et),Dt.__version=Lt.version,W.onUpdate&&W.onUpdate(W)}q.__version=W.version}function tt(q,W,at){if(W.image.length!==6)return;let Et=st(q,W),vt=W.source;e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+at);let Lt=n.get(vt);if(vt.version!==Lt.__version||Et===!0){e.activeTexture(i.TEXTURE0+at);let Dt=be.getPrimaries(be.workingColorSpace),St=W.colorSpace===jn?null:be.getPrimaries(W.colorSpace),Tt=W.colorSpace===jn||Dt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,W.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,W.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let Nt=W.isCompressedTexture||W.image[0].isCompressedTexture,ot=W.image[0]&&W.image[0].isDataTexture,Rt=[];for(let Xt=0;Xt<6;Xt++)!Nt&&!ot?Rt[Xt]=x(W.image[Xt],!0,s.maxCubemapSize):Rt[Xt]=ot?W.image[Xt].image:W.image[Xt],Rt[Xt]=bt(W,Rt[Xt]);let Ct=Rt[0],Ft=o.convert(W.format,W.colorSpace),Bt=o.convert(W.type),kt=_(W.internalFormat,Ft,Bt,W.normalized,W.colorSpace),te=W.isVideoTexture!==!0,de=Lt.__version===void 0||Et===!0,zt=vt.dataReady,ee=M(W,Ct);nt(i.TEXTURE_CUBE_MAP,W);let fe;if(W.isDepthTexture){if(kt=v(W.format===as,W.type),de)if(te)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,kt,Ct.width,Ct.height);else for(let Xt=0;Xt<6;Xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,kt,Ct.width,Ct.height,0,Ft,Bt,null)}else if(Nt){te&&de&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,kt,Ct.width,Ct.height);for(let Xt=0;Xt<6;Xt++){fe=Rt[Xt].mipmaps;for(let De=0;De<fe.length;De++){let hn=fe[De];W.format!==nn?Ft!==null?te?zt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,De,0,0,hn.width,hn.height,Ft,hn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,De,kt,hn.width,hn.height,0,hn.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,De,0,0,hn.width,hn.height,Ft,Bt,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,De,kt,hn.width,hn.height,0,Ft,Bt,hn.data)}}}else{if(fe=W.mipmaps,te&&de){fe.length>0&&ee++;let Xt=ct(Rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ee,kt,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(ot){te?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Rt[Xt].width,Rt[Xt].height,Ft,Bt,Rt[Xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,kt,Rt[Xt].width,Rt[Xt].height,0,Ft,Bt,Rt[Xt].data);for(let De=0;De<fe.length;De++){let gs=fe[De].image[Xt].image;te?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,De+1,0,0,gs.width,gs.height,Ft,Bt,gs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,De+1,kt,gs.width,gs.height,0,Ft,Bt,gs.data)}}else{te?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Ft,Bt,Rt[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,kt,Ft,Bt,Rt[Xt]);for(let De=0;De<fe.length;De++){let hn=fe[De];te?zt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,De+1,0,0,Ft,Bt,hn.image[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,De+1,kt,Ft,Bt,hn.image[Xt])}}}E(W)&&W.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),Lt.__version=vt.version,W.onUpdate&&W.onUpdate(W)}q.__version=W.version}function et(q,W,at,Et,vt,Lt){let Dt=o.convert(at.format,at.colorSpace),St=o.convert(at.type),Tt=_(at.internalFormat,Dt,St,at.normalized,at.colorSpace),Nt=n.get(W),ot=n.get(at);if(ot.__renderTarget=W,!Nt.__hasExternalTextures){let Rt=Math.max(1,W.width>>Lt),Ct=Math.max(1,W.height>>Lt);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,Lt,Tt,Rt,Ct,W.depth,0,Dt,St,null):e.texImage2D(vt,Lt,Tt,Rt,Ct,0,Dt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,q),ht(W)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,vt,ot.__webglTexture,0,Pt(W)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Et,vt,ot.__webglTexture,Lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(q,W,at){if(i.bindRenderbuffer(i.RENDERBUFFER,q),W.depthBuffer){let Et=W.depthTexture,vt=Et&&Et.isDepthTexture?Et.type:null,Lt=v(W.stencilBuffer,vt),Dt=W.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(W)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(W),Lt,W.width,W.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(W),Lt,W.width,W.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,W.width,W.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,q)}else{let Et=W.textures;for(let vt=0;vt<Et.length;vt++){let Lt=Et[vt],Dt=o.convert(Lt.format,Lt.colorSpace),St=o.convert(Lt.type),Tt=_(Lt.internalFormat,Dt,St,Lt.normalized,Lt.colorSpace);ht(W)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt(W),Tt,W.width,W.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt(W),Tt,W.width,W.height):i.renderbufferStorage(i.RENDERBUFFER,Tt,W.width,W.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(q,W,at){let Et=W.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,q),!(W.depthTexture&&W.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=n.get(W.depthTexture);vt.__renderTarget=W;let Lt=Et?W.depthTexture.image[0]:W.depthTexture.image;(!vt.__webglTexture||Lt.width!==W.width||Lt.height!==W.height)&&(Lt.width=W.width,Lt.height=W.height,W.depthTexture.needsUpdate=!0),Et?G(W.depthTexture,0):N(W.depthTexture,0);let Dt=vt.__webglTexture,St=Pt(W),Tt=Et?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,Nt=W.depthTexture.format===as?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(W.depthTexture.format===ss)ht(W)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,Tt,Dt,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,Tt,Dt,0);else if(W.depthTexture.format===as)ht(W)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Nt,Tt,Dt,0,St):i.framebufferTexture2D(i.FRAMEBUFFER,Nt,Tt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(q){let W=n.get(q),at=q.isWebGLCubeRenderTarget===!0;if(W.__boundDepthTexture!==q.depthTexture){let Et=q.depthTexture;if(W.__depthDisposeCallback&&W.__depthDisposeCallback(),Et){let vt=()=>{delete W.__boundDepthTexture,delete W.__depthDisposeCallback,Et.removeEventListener("dispose",vt)};Et.addEventListener("dispose",vt),W.__depthDisposeCallback=vt}W.__boundDepthTexture=Et}if(q.depthTexture&&!W.__autoAllocateDepthBuffer)if(at)for(let Et=0;Et<6;Et++)pt(W.__webglFramebuffer[Et],q,Et);else q.texture.mipmaps.length>0?pt(W.__webglFramebuffer[0],q,0):pt(W.__webglFramebuffer,q,0);else if(at){W.__webglDepthbuffer=[];for(let Et=0;Et<6;Et++)if(e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer[Et]),W.__webglDepthbuffer[Et]===void 0)W.__webglDepthbuffer[Et]=i.createRenderbuffer(),ut(W.__webglDepthbuffer[Et],q,!1);else{let vt=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=W.__webglDepthbuffer[Et];i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Lt)}}else if(q.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),W.__webglDepthbuffer===void 0)W.__webglDepthbuffer=i.createRenderbuffer(),ut(W.__webglDepthbuffer,q,!1);else{let vt=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=W.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(q,W,at){let Et=n.get(q);W!==void 0&&et(Et.__webglFramebuffer,q,q.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&mt(q)}function lt(q){let W=q.texture,at=n.get(q),Et=n.get(W);q.addEventListener("dispose",U),L(q);let vt=q.textures,Lt=q.isWebGLCubeRenderTarget===!0,Dt=vt.length>1;if(Dt||(Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture()),Et.__version=W.version,r.memory.textures++),Lt){at.__webglFramebuffer=[];for(let St=0;St<6;St++)if(W.mipmaps.length>0){at.__webglFramebuffer[St]=[];for(let Tt=0;Tt<W.mipmaps.length;Tt++)at.__webglFramebuffer[St][Tt]=i.createFramebuffer()}else at.__webglFramebuffer[St]=i.createFramebuffer()}else{if(W.mipmaps.length>0){at.__webglFramebuffer=[];for(let St=0;St<W.mipmaps.length;St++)at.__webglFramebuffer[St]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let St=0,Tt=vt.length;St<Tt;St++){let Nt=n.get(vt[St]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),r.memory.textures++)}if(q.samples>0&&ht(q)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let St=0;St<vt.length;St++){let Tt=vt[St];at.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[St]);let Nt=o.convert(Tt.format,Tt.colorSpace),ot=o.convert(Tt.type),Rt=_(Tt.internalFormat,Nt,ot,Tt.normalized,Tt.colorSpace,q.isXRRenderTarget===!0),Ct=Pt(q);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,Rt,q.width,q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,at.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),q.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(at.__webglDepthRenderbuffer,q,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(i.TEXTURE_CUBE_MAP,Et.__webglTexture),nt(i.TEXTURE_CUBE_MAP,W);for(let St=0;St<6;St++)if(W.mipmaps.length>0)for(let Tt=0;Tt<W.mipmaps.length;Tt++)et(at.__webglFramebuffer[St][Tt],q,W,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Tt);else et(at.__webglFramebuffer[St],q,W,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);E(W)?w(i.TEXTURE_CUBE_MAP):W.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,W.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let St=0,Tt=vt.length;St<Tt;St++){let Nt=vt[St],ot=n.get(Nt),Rt=i.TEXTURE_2D;(q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(Rt=q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Rt,ot.__webglTexture),nt(Rt,Nt),et(at.__webglFramebuffer,q,Nt,i.COLOR_ATTACHMENT0+St,Rt,0),E(Nt)&&w(Rt)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((q.isWebGL3DRenderTarget||q.isWebGLArrayRenderTarget)&&(St=q.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,Et.__webglTexture),nt(St,W),W.mipmaps.length>0)for(let Tt=0;Tt<W.mipmaps.length;Tt++)et(at.__webglFramebuffer[Tt],q,W,i.COLOR_ATTACHMENT0,St,Tt);else et(at.__webglFramebuffer,q,W,i.COLOR_ATTACHMENT0,St,0);E(W)?w(St):W.mipmaps.length>0&&i.texParameteri(St,i.TEXTURE_MAX_LEVEL,W.mipmaps.length-1),e.unbindTexture()}q.depthBuffer&&mt(q)}function J(q){let W=q.textures;for(let at=0,Et=W.length;at<Et;at++){let vt=W[at];if(E(vt)&&vt.mipmapsAutoUpdate===!0){let Lt=A(q),Dt=n.get(vt).__webglTexture;e.bindTexture(Lt,Dt),w(Lt),e.unbindTexture()}}}let dt=[];function Mt(q){if(q.samples>0){if(ht(q)===!1){let W=q.textures,at=q.width,Et=q.height,vt=i.COLOR_BUFFER_BIT,Lt=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(q),St=W.length>1;if(St)for(let Nt=0;Nt<W.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),q.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<W.length;Nt++){if(q.resolveDepthBuffer&&(q.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),q.stencilBuffer&&q.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let ot=n.get(W[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ot,0)}i.blitFramebuffer(0,0,at,Et,0,0,at,Et,vt,i.NEAREST),c===!0&&(dt.length=0,dt.push(i.COLOR_ATTACHMENT0+Nt),q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&dt.push(Lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Nt=0;Nt<W.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let ot=n.get(W[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(q.depthBuffer&&q.storeMultisampledDepthBuffer===!1&&c){let W=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[W])}}}function Pt(q){return Math.min(s.maxSamples,q.samples)}function ht(q){let W=n.get(q);return q.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&W.__useRenderToTexture!==!1}function It(q){let W=r.render.frame;u.get(q)!==W&&(u.set(q,W),q.update())}function bt(q,W){let at=q.colorSpace,Et=q.format,vt=q.type;return q.isCompressedTexture===!0||q.isVideoTexture===!0||at!==Cr&&at!==jn&&(be.getTransfer(at)===Le?(Et!==nn||vt!==qe)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",at)),W}function ct(q){return typeof HTMLImageElement<"u"&&q instanceof HTMLImageElement?(l.width=q.naturalWidth||q.width,l.height=q.naturalHeight||q.height):typeof VideoFrame<"u"&&q instanceof VideoFrame?(l.width=q.displayWidth,l.height=q.displayHeight):(l.width=q.width,l.height=q.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=b,this.getTextureUnits=S,this.setTextureUnits=C,this.setTexture2D=N,this.setTexture2DArray=Z,this.setTexture3D=k,this.setTextureCube=G,this.rebindTextures=xt,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=ht,this.dispose=D}function Ty(i,t){function e(n,s=jn){let o,r=be.getTransfer(s);if(n===qe)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===Xo)return i.UNSIGNED_SHORT;if(n===Vc)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Ai)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===oh)return i.RGB;if(n===nn)return i.RGBA;if(n===ss)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===qo)return i.RED;if(n===Xc)return i.RED_INTEGER;if(n===Is)return i.RG;if(n===qc)return i.RG_INTEGER;if(n===Yc)return i.RGBA_INTEGER;if(n===Xr||n===qr||n===Yr||n===Zr)if(r===Le)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Xr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Xr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===$c||n===Kc||n===Jc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Zc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Kc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Qc||n===tl||n===el||n===nl||n===$r||n===il)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===jc||n===Qc)return r===Le?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===tl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===el)return o.COMPRESSED_R11_EAC;if(n===nl)return o.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return o.COMPRESSED_RG11_EAC;if(n===il)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sl||n===ol||n===rl||n===al||n===cl||n===ll||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===sl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===al)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ll)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ul)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ml)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xl)return r===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vl||n===yl||n===_l)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===vl)return r===Le?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ml||n===bl||n===Kr||n===Sl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ml)return o.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ry=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Or(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pn({vertexShader:Ay,fragmentShader:Ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new rs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends Ii{constructor(t,e){super();let n=this,s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new Eh,d={},x=e.getContextAttributes(),E=null,w=null,A=[],_=[],v=new pe,M=null,L=null,I=new Nn;I.viewport=new Ae;let z=new Nn;z.viewport=new Ae;let U=[I,z],V=new Fc,O=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(T){let N=A[T];return N===void 0&&(N=new Fo,A[T]=N),N.getTargetRaySpace()},this.getControllerGrip=function(T){let N=A[T];return N===void 0&&(N=new Fo,A[T]=N),N.getGripSpace()},this.getHand=function(T){let N=A[T];return N===void 0&&(N=new Fo,A[T]=N),N.getHandSpace()};function R(T){let N=_.indexOf(T.inputSource);if(N===-1)return;let Z=A[N];Z!==void 0&&(Z.update(T.inputSource,T.frame,l||r),Z.dispatchEvent({type:T.type,data:T.inputSource}))}function P(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",F);for(let T=0;T<A.length;T++){let N=_[T];N!==null&&(_[T]=null,A[T].disconnect(N))}O=null,D=null,m.reset();for(let T in d)delete d[T];if(t.setRenderTarget(E),p=null,h=null,f=null,s=null,w=null,H.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),L!==null){let T=L.camera;T.fov=L.fov,T.zoom=L.zoom,T.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(T){o=T,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(T){a=T,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(T){l=T},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(T){if(s=T,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",P),s.addEventListener("inputsourceschange",F),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Z=null,k=null,G=null;x.depth&&(G=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Z=x.stencil?as:ss,k=x.stencil?io:Jn);let X={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:o};f=this.getBinding(),h=f.createProjectionLayer(X),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),w=new _n(h.textureWidth,h.textureHeight,{format:nn,type:qe,depthTexture:new Ti(h.textureWidth,h.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,Z),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Z={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,Z),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new _n(p.framebufferWidth,p.framebufferHeight,{format:nn,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),H.setContext(s),H.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(T){for(let N=0;N<T.removed.length;N++){let Z=T.removed[N],k=_.indexOf(Z);k>=0&&(_[k]=null,A[k].disconnect(Z))}for(let N=0;N<T.added.length;N++){let Z=T.added[N],k=_.indexOf(Z);if(k===-1){for(let X=0;X<A.length;X++)if(X>=_.length){_.push(Z),k=X;break}else if(_[X]===null){_[X]=Z,k=X;break}if(k===-1)break}let G=A[k];G&&G.connect(Z)}}function B(T,N){N===null?T.matrixWorld.copy(T.matrix):T.matrixWorld.multiplyMatrices(N.matrixWorld,T.matrix),T.matrixWorldInverse.copy(T.matrixWorld).invert()}this.updateCamera=function(T){if(s===null)return;let N=T.near,Z=T.far;m.texture!==null&&(m.depthNear>0&&(N=m.depthNear),m.depthFar>0&&(Z=m.depthFar)),V.near=z.near=I.near=N,V.far=z.far=I.far=Z,(O!==V.near||D!==V.far)&&(s.updateRenderState({depthNear:V.near,depthFar:V.far}),O=V.near,D=V.far),V.layers.mask=T.layers.mask|6,I.layers.mask=V.layers.mask&-5,z.layers.mask=V.layers.mask&-3;let k=T.parent,G=V.cameras;B(V,k);for(let X=0;X<G.length;X++)B(G[X],k);V.projectionMatrix.copy(I.projectionMatrix),V.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&T.isPerspectiveCamera&&(L={camera:T,fov:T.fov,zoom:T.zoom}),b(T,V,k)};function b(T,N,Z){Z===null?T.matrix.copy(N.matrixWorld):(T.matrix.copy(Z.matrixWorld),T.matrix.invert(),T.matrix.multiply(N.matrixWorld)),T.matrix.decompose(T.position,T.quaternion,T.scale),T.updateMatrixWorld(!0),T.projectionMatrix.copy(N.projectionMatrix),T.projectionMatrixInverse.copy(N.projectionMatrixInverse),T.isPerspectiveCamera&&(T.fov=zo*2*Math.atan(1/T.projectionMatrix.elements[5]),T.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(T){c=T,h!==null&&(h.fixedFoveation=T),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=T)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(V)},this.getCameraTexture=function(T){return d[T]};let S=null;function C(T,N){if(u=N.getViewerPose(l||r),g=N,u!==null){let Z=u.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let k=!1;Z.length!==V.cameras.length&&(V.cameras.length=0,k=!0);for(let K=0;K<Z.length;K++){let nt=Z[K],st=null;if(p!==null)st=p.getViewport(nt);else{let Q=f.getViewSubImage(h,nt);st=Q.viewport,K===0&&(t.setRenderTargetTextures(w,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(w))}let rt=U[K];rt===void 0&&(rt=new Nn,rt.layers.enable(K),rt.viewport=new Ae,U[K]=rt),rt.matrix.fromArray(nt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(nt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(st.x,st.y,st.width,st.height),K===0&&(V.matrix.copy(rt.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),k===!0&&V.cameras.push(rt)}let G=s.enabledFeatures;if(G&&G.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let K=f.getDepthInformation(Z[0]);K&&K.isValid&&K.texture&&m.init(K,s.renderState)}if(G&&G.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let K=0;K<Z.length;K++){let nt=Z[K].camera;if(nt){let st=d[nt];st||(st=new Or,d[nt]=st);let rt=f.getCameraImage(nt);st.sourceTexture=rt}}}}for(let Z=0;Z<A.length;Z++){let k=_[Z],G=A[Z];k!==null&&G!==void 0&&G.update(k,N,l||r)}S&&S(T,N),N.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:N}),g=null}let H=new _d;H.setAnimationLoop(C),this.setAnimationLoop=function(T){S=T},this.dispose=function(){}}},Cy=new se,Pd=new ae;Pd.set(-1,0,0,0,1,0,0,0,1);function Py(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,dh(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,x,E,w){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?o(m,d):d.isMeshLambertMaterial?(o(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(o(m,d),f(m,d)):d.isMeshPhongMaterial?(o(m,d),u(m,d),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(o(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,w)):d.isMeshMatcapMaterial?(o(m,d),g(m,d)):d.isMeshDepthMaterial?o(m,d):d.isMeshDistanceMaterial?(o(m,d),y(m,d)):d.isMeshNormalMaterial?o(m,d):d.isLineBasicMaterial?(r(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,x,E):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function o(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===bn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===bn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let x=t.get(d),E=x.envMap,w=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Pd),m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function r(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,x,E){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*x,m.scale.value=E*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,x){m.ior.value=d.ior,d.diffuseRoughness>0&&(m.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===bn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.retroreflectivity>0&&(m.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function y(m,d){let x=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Iy(i,t,e,n){let s={},o={};function r(x,E){let w=E.program;n.uniformBlockBinding(x,w,s[x.id])}function a(x,E){let w=s[x.id];w===void 0&&(g(x),w=c(x),s[x.id]=w,x.addEventListener("dispose",m));let A=E.program;n.updateUBOMapping(x,A);let _=t.render.frame;o[x.id]!==_&&(l(x),o[x.id]=_)}function c(x){let E=i.createBuffer(),w=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(x){let E=s[x.id],w=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let _=0,v=w.length;_<v;_++){let M=w[_];if(Array.isArray(M))for(let L=0,I=M.length;L<I;L++)u(M[L],_,L,A);else u(M,_,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,E,w,A){if(h(x,E,w,A)===!0){let _=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let L=0;L<v.length;L++){let I=v[L],z=y(I,!0);f(I,x.__data,M),M+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,x.__data)}}function f(x,E,w){typeof x=="number"||typeof x=="boolean"?E[w]=x:x.isMatrix3?(E[w]=x.elements[0],E[w+1]=x.elements[1],E[w+2]=x.elements[2],E[w+3]=0,E[w+4]=x.elements[3],E[w+5]=x.elements[4],E[w+6]=x.elements[5],E[w+7]=0,E[w+8]=x.elements[6],E[w+9]=x.elements[7],E[w+10]=x.elements[8],E[w+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-w),w):x.toArray(E,w)}function h(x,E,w,A){let _=x.value,v=E+"_"+w;if(Array.isArray(_)){A[v]===void 0&&(A[v]=[]);let M=A[v],L=!1;for(let I=0;I<_.length;I++)p(_[I],M,I)===!0&&(L=!0);return L}return p(_,A,v)}function p(x,E,w){if(E[w]===void 0)return typeof x=="number"||typeof x=="boolean"?E[w]=x:ArrayBuffer.isView(x)?E[w]=x.slice():E[w]=x.clone(),!0;{let A=E[w];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return E[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function g(x){let E=x.uniforms,w=0,A=16;for(let v=0,M=E.length;v<M;v++){let L=Array.isArray(E[v])?E[v]:[E[v]];for(let I=0,z=L.length;I<z;I++){let U=L[I],V=Array.isArray(U.value)?U.value:[U.value],O=Array.isArray(E[v])||Array.isArray(U.value),D=w;for(let P=0,F=V.length;P<F;P++){let B=V[P],b=y(B,O),S=w%A,C=S%b.boundary,H=S+C;w+=C,H!==0&&A-H<b.storage&&(w+=A-H),P===0&&(D=w),w+=b.storage}let R=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new R((w-D)/Float32Array.BYTES_PER_ELEMENT),U.__offset=D}}let _=w%A;return _>0&&(w+=A-_),x.__size=w,x.__cache={},this}function y(x,E){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(x){let E=x.target;E.removeEventListener("dispose",m),i.deleteBuffer(s[E.id]),delete s[E.id],delete o[E.id]}function d(){for(let x in s)i.deleteBuffer(s[x]);s={},o={}}return{bind:r,update:a,dispose:d}}var Ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function Ny(){return Di===null&&(Di=new Ei(Ly,16,16,Is,Ai),Di.name="DFG_LUT",Di.minFilter=Ve,Di.magFilter=Ve,Di.wrapS=li,Di.wrapT=li,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Al=class{constructor(t={}){let{canvas:e=Gf(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=qe}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let y=p,m=new Set([Yc,qc,Xc]),d=new Set([qe,Jn,Xo,io,Gc,Wc]),x=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},A=null,_=null,v=[],M=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,z=!1,U=null,V=null,O=null,D=null;this._outputColorSpace=je;let R=0,P=0,F=null,B=-1,b=null,S=new Ae,C=new Ae,H=null,T=new he(0),N=0,Z=e.width,k=e.height,G=1,X=null,Y=null,K=new Ae(0,0,Z,k),nt=new Ae(0,0,Z,k),st=!1,rt=new Qs,Q=new yc,j=!1,tt=!1,et=new se,ut=new it,pt=new Ae,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function lt(){return F===null?G:1}let J=n;function dt($,ft){return e.getContext($,ft)}let Mt,Pt,ht,It,bt,ct,q,W,at,Et,vt,Lt,Dt,St,Tt,Nt,ot,Rt,Ct,Ft,Bt,kt,te;try{let $={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",fe,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),J===null){let ft="webgl2";if(J=dt(ft,$),J===null)throw dt(ft)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch($){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),ce("WebGLRenderer: "+$.message),$}function de(){Mt=new Wv(J),Mt.init(),Bt=new Ty(J,Mt),Pt=new Nv(J,Mt,t,Bt),ht=new wy(J,Mt),Pt.reversedDepthBuffer&&h&&ht.buffers.depth.setReversed(!0),V=J.createFramebuffer(),O=J.createFramebuffer(),D=J.createFramebuffer(),It=new Yv(J),bt=new uy,ct=new Ey(J,Mt,ht,bt,Pt,Bt,It),q=new Gv(I),W=new $1(J),kt=new Iv(J,W),at=new Xv(J,W,It,kt),Et=new $v(J,at,W,kt,It),Rt=new Zv(J,Pt,ct),Tt=new Dv(bt),vt=new ly(I,q,Mt,Pt,kt,Tt),Lt=new Py(I,bt),Dt=new fy,St=new vy(Mt),ot=new Pv(I,q,ht,Et,g,c),Nt=new Sy(I,Et,Pt),te=new Iy(J,It,Pt,ht),Ct=new Lv(J,Mt,It),Ft=new qv(J,Mt,It),It.programs=vt.programs,I.capabilities=Pt,I.extensions=Mt,I.properties=bt,I.renderLists=Dt,I.shadowMap=Nt,I.state=ht,I.info=It}y!==qe&&(L=new Jv(y,e.width,e.height,a,s,o));let zt=new Th(I,J);this.xr=zt,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let $=Mt.get("WEBGL_lose_context");$&&$.loseContext()},this.forceContextRestore=function(){let $=Mt.get("WEBGL_lose_context");$&&$.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function($){$!==void 0&&(G=$,this.setSize(Z,k,!1))},this.getSize=function($){return $.set(Z,k)},this.setSize=function($,ft,At=!0){if(zt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}Z=$,k=ft,e.width=Math.floor($*G),e.height=Math.floor(ft*G),At===!0&&(e.style.width=$+"px",e.style.height=ft+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,$,ft)},this.getDrawingBufferSize=function($){return $.set(Z*G,k*G).floor()},this.setDrawingBufferSize=function($,ft,At){Z=$,k=ft,G=At,e.width=Math.floor($*At),e.height=Math.floor(ft*At),this.setViewport(0,0,$,ft)},this.setEffects=function($){if(y===qe){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if($){for(let ft=0;ft<$.length;ft++)if($[ft].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects($||[])},this.getCurrentViewport=function($){return $.copy(S)},this.getViewport=function($){return $.copy(K)},this.setViewport=function($,ft,At,gt){$.isVector4?K.set($.x,$.y,$.z,$.w):K.set($,ft,At,gt),ht.viewport(S.copy(K).multiplyScalar(lt()).round())},this.getScissor=function($){return $.copy(nt)},this.setScissor=function($,ft,At,gt){$.isVector4?nt.set($.x,$.y,$.z,$.w):nt.set($,ft,At,gt),ht.scissor(C.copy(nt).multiplyScalar(lt()).round())},this.getScissorTest=function(){return st},this.setScissorTest=function($){ht.setScissorTest(st=$)},this.setOpaqueSort=function($){X=$},this.setTransparentSort=function($){Y=$},this.getClearColor=function($){return $.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function($=!0,ft=!0,At=!0){let gt=0;if($){let _t=!1;if(F!==null){let Vt=F.texture.format;_t=m.has(Vt)}if(_t){let Vt=F.texture.type,$t=d.has(Vt),Ht=ot.getClearColor(),Yt=ot.getClearAlpha(),jt=Ht.r,ue=Ht.g,_e=Ht.b;$t?(x[0]=jt,x[1]=ue,x[2]=_e,x[3]=Yt,J.clearBufferuiv(J.COLOR,0,x)):(E[0]=jt,E[1]=ue,E[2]=_e,E[3]=Yt,J.clearBufferiv(J.COLOR,0,E))}else gt|=J.COLOR_BUFFER_BIT}ft&&(gt|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),At&&(gt|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),gt!==0&&J.clear(gt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function($){$.setRenderer(this),U=$},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",fe,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),ot.dispose(),Dt.dispose(),St.dispose(),ct.dispose(),bt.dispose(),q.dispose(),Et.dispose(),at.dispose(),kt.dispose(),te.dispose(),vt.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",E0),zt.removeEventListener("sessionend",T0),Gs.stop()};function ee($){$.preventDefault(),lh("WebGLRenderer: Context Lost."),z=!0}function fe(){lh("WebGLRenderer: Context Restored."),z=!1;let $=It.autoReset,ft=Nt.enabled,At=Nt.autoUpdate,gt=Nt.needsUpdate,_t=Nt.type;de(),It.autoReset=$,Nt.enabled=ft,Nt.autoUpdate=At,Nt.needsUpdate=gt,Nt.type=_t}function Xt($){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",$.statusMessage)}function De($){let ft=$.target;ft.removeEventListener("dispose",De),hn(ft)}function hn($){gs($),bt.remove($)}function gs($){let ft=bt.get($).programs;ft!==void 0&&(ft.forEach(function(At){vt.releaseProgram(At)}),$.isShaderMaterial&&vt.releaseShaderCache($))}this.renderBufferDirect=function($,ft,At,gt,_t,Vt){ft===null&&(ft=mt);let $t=_t.isMesh&&_t.matrixWorld.determinantAffine()<0,Ht=$m($,ft,At,gt,_t);ht.setMaterial(gt,$t);let Yt=At.index,jt=1;if(gt.wireframe===!0){if(Yt=at.getWireframeAttribute(At),Yt===void 0)return;jt=2}let ue=At.drawRange,_e=At.attributes.position,Kt=ue.start*jt,Me=(ue.start+ue.count)*jt;Vt!==null&&(Kt=Math.max(Kt,Vt.start*jt),Me=Math.min(Me,(Vt.start+Vt.count)*jt)),Yt!==null?(Kt=Math.max(Kt,0),Me=Math.min(Me,Yt.count)):_e!=null&&(Kt=Math.max(Kt,0),Me=Math.min(Me,_e.count));let Qe=Me-Kt;if(Qe<0||Qe===1/0)return;kt.setup(_t,gt,Ht,At,Yt);let Fe,ze=Ct;if(Yt!==null&&(Fe=W.get(Yt),ze=Ft,ze.setIndex(Fe)),_t.isMesh)gt.wireframe===!0?(ht.setLineWidth(gt.wireframeLinewidth*lt()),ze.setMode(J.LINES)):ze.setMode(J.TRIANGLES);else if(_t.isLine){let Tn=gt.linewidth;Tn===void 0&&(Tn=1),ht.setLineWidth(Tn*lt()),_t.isLineSegments?ze.setMode(J.LINES):_t.isLineLoop?ze.setMode(J.LINE_LOOP):ze.setMode(J.LINE_STRIP)}else _t.isPoints?ze.setMode(J.POINTS):_t.isSprite&&ze.setMode(J.TRIANGLES);if(_t.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))ze.renderMultiDraw(_t._multiDrawStarts,_t._multiDrawCounts,_t._multiDrawCount);else{let Tn=_t._multiDrawStarts,Jt=_t._multiDrawCounts,Ln=_t._multiDrawCount,Pe=Yt?W.get(Yt).bytesPerElement:1,Ws=bt.get(gt).currentProgram.getUniforms();for(let An=0;An<Ln;An++)Ws.setValue(J,"_gl_DrawID",An),ze.render(Tn[An]/Pe,Jt[An])}else if(_t.isInstancedMesh)ze.renderInstances(Kt,Qe,_t.count);else if(At.isInstancedBufferGeometry){let Tn=At._maxInstanceCount!==void 0?At._maxInstanceCount:1/0,Jt=Math.min(At.instanceCount,Tn);ze.renderInstances(Kt,Qe,Jt)}else ze.render(Kt,Qe)};function w0($,ft,At,gt){U!==null&&$.isNodeMaterial&&U.setObject(gt,$),j===!0&&Tt.setState($,At,!1),$.transparent===!0&&$.side===Ie&&$.forceSinglePass===!1?($.side=bn,$.needsUpdate=!0,xr($,ft,gt),$.side=Ps,$.needsUpdate=!0,xr($,ft,gt),$.side=Ie):xr($,ft,gt)}this.compile=function($,ft,At=null){At===null&&(At=$),U!==null&&U.renderStart($,ft,At),_=St.get(At),_.init(ft),M.push(_),At.traverseVisible(function(_t){_t.isLight&&_t.layers.test(ft.layers)&&(_.pushLight(_t),_t.castShadow&&_.pushShadow(_t))}),$!==At&&$.traverseVisible(function(_t){_t.isLight&&_t.layers.test(ft.layers)&&(_.pushLight(_t),_t.castShadow&&_.pushShadow(_t))}),_.setupLights(),U!==null&&U.updateLights(_.state.lightsArray),tt=this.localClippingEnabled,j=Tt.init(this.clippingPlanes,tt),j===!0&&Tt.setGlobalState(this.clippingPlanes,ft),U!==null&&Nt.render(_.state.shadowsArray,At,ft);let gt=new Set;return $.traverse(function(_t){if(!(_t.isMesh||_t.isPoints||_t.isLine||_t.isSprite))return;let Vt=_t.material;if(Vt)if(Array.isArray(Vt))for(let $t=0;$t<Vt.length;$t++){let Ht=Vt[$t];w0(Ht,At,ft,_t),gt.add(Ht)}else w0(Vt,At,ft,_t),gt.add(Vt)}),_=M.pop(),U!==null&&U.renderEnd(),gt},this.compileAsync=function($,ft,At=null){let gt=this.compile($,ft,At);return new Promise(_t=>{function Vt(){if(gt.forEach(function($t){let Yt=bt.get($t).currentProgram;(Yt===void 0||Yt.isReady())&&gt.delete($t)}),gt.size===0){_t($);return}setTimeout(Vt,10)}Mt.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let du=null;function Ym($){du&&du($)}function E0(){Gs.stop()}function T0(){Gs.start()}let Gs=new _d;Gs.setAnimationLoop(Ym),typeof self<"u"&&Gs.setContext(self),this.setAnimationLoop=function($){du=$,zt.setAnimationLoop($),$===null?Gs.stop():Gs.start()},zt.addEventListener("sessionstart",E0),zt.addEventListener("sessionend",T0),this.render=function($,ft){if(ft!==void 0&&ft.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;U!==null&&U.renderStart($,ft);let At=zt.enabled===!0&&zt.isPresenting===!0,gt=L!==null&&(F===null||At)&&L.begin(I,F);if($.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(ft),ft=zt.getCamera()),$.isScene===!0&&$.onBeforeRender(I,$,ft,F),_=St.get($,M.length),_.init(ft),_.state.textureUnits=ct.getTextureUnits(),M.push(_),et.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),ft.isArrayCamera?Q.setFromArrayCamera(ft):rt.setFromProjectionMatrix(et,ui,ft.reversedDepth),tt=this.localClippingEnabled,j=Tt.init(this.clippingPlanes,tt),A=Dt.get($,v.length),A.init(),v.push(A),this.info.render.frame++,zt.enabled===!0&&zt.isPresenting===!0){let $t=I.xr.getDepthSensingMesh();$t!==null&&pu($t,ft,-1/0,I.sortObjects)}pu($,ft,0,I.sortObjects),A.finish(),U!==null&&U.updateLights(_.state.lightsArray),I.sortObjects===!0&&A.sort(X,Y),xt=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,xt&&ot.addToRenderList(A,$),this.info.autoReset===!0&&this.info.reset(),j===!0&&Tt.beginShadows();let _t=_.state.shadowsArray;if(Nt.render(_t,$,ft),j===!0&&Tt.endShadows(),(gt&&L.hasRenderPass())===!1){let $t=A.opaque,Ht=A.transmissive;if(_.setupLights(),ft.isArrayCamera){let Yt=ft.cameras;if(Ht.length>0)for(let jt=0,ue=Yt.length;jt<ue;jt++){let _e=Yt[jt];R0($t,Ht,$,_e)}xt&&ot.render($);for(let jt=0,ue=Yt.length;jt<ue;jt++){let _e=Yt[jt];A0(A,$,_e,_e.viewport)}}else Ht.length>0&&R0($t,Ht,$,ft),xt&&ot.render($),A0(A,$,ft)}F!==null&&P===0&&(ct.updateMultisampleRenderTarget(F),ct.updateRenderTargetMipmap(F)),gt&&L.end(I),$.isScene===!0&&$.onAfterRender(I,$,ft),kt.resetDefaultState(),B=-1,b=null,M.pop(),M.length>0?(_=M[M.length-1],ct.setTextureUnits(_.state.textureUnits),j===!0&&Tt.setGlobalState(I.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,U!==null&&U.renderEnd()};function pu($,ft,At,gt){if($.visible===!1)return;if($.layers.test(ft.layers)){if($.isGroup)At=$.renderOrder;else if($.isLOD)$.autoUpdate===!0&&$.update(ft);else if($.isLight)_.pushLight($),$.castShadow&&_.pushShadow($);else if($.isSprite){let $t=ft.isArrayCamera?Q:rt;if(!$.frustumCulled||$.intersectsFrustum($t)){gt&&pt.setFromMatrixPosition($.matrixWorld).applyMatrix4(et);let Ht=Et.update($),Yt=$.material;Yt.visible&&A.push($,Ht,Yt,At,pt.z,null,ft)}}else if($.isMesh||$.isLine||$.isPoints){let $t=ft.isArrayCamera?Q:rt;if(!$.frustumCulled||$.intersectsFrustum($t)){let Ht=Et.update($),Yt=$.material;if(gt&&($.boundingSphere!==void 0?($.boundingSphere===null&&$.computeBoundingSphere(),pt.copy($.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),pt.copy(Ht.boundingSphere.center)),pt.applyMatrix4($.matrixWorld).applyMatrix4(et)),Array.isArray(Yt)){let jt=Ht.groups;for(let ue=0,_e=jt.length;ue<_e;ue++){let Kt=jt[ue],Me=Yt[Kt.materialIndex];Me&&Me.visible&&A.push($,Ht,Me,At,pt.z,Kt,ft)}}else Yt.visible&&A.push($,Ht,Yt,At,pt.z,null,ft)}}}let Vt=$.children;for(let $t=0,Ht=Vt.length;$t<Ht;$t++)pu(Vt[$t],ft,At,gt)}function A0($,ft,At,gt){let{opaque:_t,transmissive:Vt,transparent:$t}=$;_.setupLightsView(At),j===!0&&Tt.setGlobalState(I.clippingPlanes,At),gt&&ht.viewport(S.copy(gt)),_t.length>0&&Da(_t,ft,At),Vt.length>0&&Da(Vt,ft,At),$t.length>0&&Da($t,ft,At),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function R0($,ft,At,gt){if((At.isScene===!0?At.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[gt.id]===void 0){let Kt=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[gt.id]=new _n(1,1,{generateMipmaps:!0,type:Kt?Ai:qe,minFilter:Sn,samples:Math.max(4,Pt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Vt=_.state.transmissionRenderTarget[gt.id],$t=gt.viewport||S;Vt.setSize($t.z*I.transmissionResolutionScale,$t.w*I.transmissionResolutionScale);let Ht=I.getRenderTarget(),Yt=I.getActiveCubeFace(),jt=I.getActiveMipmapLevel();I.setRenderTarget(Vt),I.getClearColor(T),N=I.getClearAlpha(),N<1&&I.setClearColor(16777215,.5),I.clear(),xt&&ot.render(At);let ue=I.toneMapping;I.toneMapping=Ni;let _e=gt.viewport;if(gt.viewport!==void 0&&(gt.viewport=void 0),_.setupLightsView(gt),j===!0&&Tt.setGlobalState(I.clippingPlanes,gt),Da($,At,gt),ct.updateMultisampleRenderTarget(Vt),ct.updateRenderTargetMipmap(Vt),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Me=0,Qe=ft.length;Me<Qe;Me++){let Fe=ft[Me],{object:ze,geometry:Tn,material:Jt,group:Ln}=Fe;if(Jt.side===Ie&&ze.layers.test(gt.layers)){let Pe=Jt.side;Jt.side=bn,Jt.needsUpdate=!0,C0(ze,At,gt,Tn,Jt,Ln),Jt.side=Pe,Jt.needsUpdate=!0,Kt=!0}}Kt===!0&&(ct.updateMultisampleRenderTarget(Vt),ct.updateRenderTargetMipmap(Vt))}I.setRenderTarget(Ht,Yt,jt),I.setClearColor(T,N),_e!==void 0&&(gt.viewport=_e),I.toneMapping=ue}function Da($,ft,At){let gt=ft.isScene===!0?ft.overrideMaterial:null;for(let _t=0,Vt=$.length;_t<Vt;_t++){let $t=$[_t],{object:Ht,geometry:Yt,group:jt}=$t,ue=$t.material;ue.allowOverride===!0&&gt!==null&&(ue=gt),Ht.layers.test(At.layers)&&C0(Ht,ft,At,Yt,ue,jt)}}function C0($,ft,At,gt,_t,Vt){U!==null&&_t.isNodeMaterial&&U.setObject($,_t),$.onBeforeRender(I,ft,At,gt,_t,Vt),$.modelViewMatrix.multiplyMatrices(At.matrixWorldInverse,$.matrixWorld),$.normalMatrix.getNormalMatrix($.modelViewMatrix),_t.onBeforeRender(I,ft,At,gt,$,Vt),_t.transparent===!0&&_t.side===Ie&&_t.forceSinglePass===!1?(_t.side=bn,_t.needsUpdate=!0,I.renderBufferDirect(At,ft,gt,_t,$,Vt),_t.side=Ps,_t.needsUpdate=!0,I.renderBufferDirect(At,ft,gt,_t,$,Vt),_t.side=Ie):I.renderBufferDirect(At,ft,gt,_t,$,Vt),$.onAfterRender(I,ft,At,gt,_t,Vt)}function P0($){let ft=0;for(let At of $)At.texture!==null&&ft++;return ft}function xr($,ft,At){ft.isScene!==!0&&(ft=mt);let gt=bt.get($),_t=_.state.lights,Vt=_.state.shadowsArray,$t=_t.state.version,Ht=vt.getParameters($,_t.state,Vt,ft,At,_.state.lightProbeGridArray),Yt=vt.getProgramCacheKey(Ht),jt=gt.programs;gt.environment=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?ft.environment:null,gt.fog=ft.fog;let ue=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap;gt.envMap=q.get($.envMap||gt.environment,ue),gt.envMapRotation=gt.environment!==null&&$.envMap===null?ft.environmentRotation:$.envMapRotation,jt===void 0&&($.addEventListener("dispose",De),jt=new Map,gt.programs=jt,gt.programVariants=new Map);let _e=jt.get(Yt);if(_e!==void 0){if(gt.currentProgram===_e&&gt.lightsStateVersion===$t)return L0($,Ht),_e}else Ht.uniforms=vt.getUniforms($),U!==null&&$.isNodeMaterial&&U.build($,At,Ht),$.onBeforeCompile(Ht,I),_e=vt.acquireProgram(Ht,Yt),jt.set(Yt,_e),gt.uniforms=Ht.uniforms;let Kt=gt.uniforms;return(!$.isShaderMaterial&&!$.isRawShaderMaterial||$.clipping===!0)&&(Kt.clippingPlanes=Tt.uniform),L0($,Ht),gt.needsLights=Jm($),gt.lightsStateVersion=$t,gt.needsLights&&(Kt.ambientLightColor.value=_t.state.ambient,Kt.lightProbe.value=_t.state.probe,Kt.sunLights.value=_t.state.sun,Kt.sunLightShadows.value=_t.state.sunShadow,Kt.directionalLights.value=_t.state.directional,Kt.directionalLightShadows.value=_t.state.directionalShadow,Kt.spotLights.value=_t.state.spot,Kt.spotLightShadows.value=_t.state.spotShadow,Kt.rectAreaLights.value=_t.state.rectArea,Kt.ltc_1.value=_t.state.rectAreaLTC1,Kt.ltc_2.value=_t.state.rectAreaLTC2,Kt.pointLights.value=_t.state.point,Kt.pointLightShadows.value=_t.state.pointShadow,Kt.hemisphereLights.value=_t.state.hemi,Kt.sunShadowMatrix.value=_t.state.sunShadowMatrix,Kt.sunShadowCascade.value=_t.state.sunShadowCascade,Kt.directionalShadowMatrix.value=_t.state.directionalShadowMatrix,Kt.spotLightMatrix.value=_t.state.spotLightMatrix,Kt.spotLightMap.value=_t.state.spotLightMap,Kt.pointShadowMatrix.value=_t.state.pointShadowMatrix),gt.numLightProbeGrids=P0(_.state.lightProbeGridArray),gt.currentProgram=_e,gt.uniformsList=null,_e}function Zm($,ft,At,gt,_t){let Vt=bt.get($),$t=Vt.currentProgram.id+","+gt+","+_t,Ht=Vt.programVariants.get($t);return Ht===void 0?(Ht=xr($,ft,At),Vt.programVariants.set($t,Ht)):(Vt.currentProgram=Ht,Vt.uniformsList=null,Vt.outputColorSpace=gt,Vt.toneMapping=_t),Ht}function I0($){if($.uniformsList===null){let ft=$.currentProgram.getUniforms();$.uniformsList=$o.seqWithValue(ft.seq,$.uniforms)}return $.uniformsList}function L0($,ft){let At=bt.get($);At.outputColorSpace=ft.outputColorSpace,At.batching=ft.batching,At.batchingColor=ft.batchingColor,At.instancing=ft.instancing,At.instancingColor=ft.instancingColor,At.instancingMorph=ft.instancingMorph,At.skinning=ft.skinning,At.morphTargets=ft.morphTargets,At.morphNormals=ft.morphNormals,At.morphColors=ft.morphColors,At.morphTargetsCount=ft.morphTargetsCount,At.numClippingPlanes=ft.numClippingPlanes,At.numIntersection=ft.numClipIntersection,At.vertexAlphas=ft.vertexAlphas,At.vertexTangents=ft.vertexTangents,At.toneMapping=ft.toneMapping}function $m($,ft,At,gt,_t){ft.isScene!==!0&&(ft=mt),ct.resetTextureUnits();let Vt=ft.fog,$t=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial?ft.environment:null,Ht=F===null?I.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:be.workingColorSpace,Yt=gt.isMeshStandardMaterial||gt.isMeshLambertMaterial&&!gt.envMap||gt.isMeshPhongMaterial&&!gt.envMap,jt=q.get(gt.envMap||$t,Yt),ue=gt.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,_e=!!At.attributes.tangent&&(!!gt.normalMap||gt.anisotropy>0),Kt=!!At.morphAttributes.position,Me=!!At.morphAttributes.normal,Qe=!!At.morphAttributes.color,Fe=Ni;gt.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Fe=I.toneMapping);let ze=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,Tn=ze!==void 0?ze.length:0,Jt=bt.get(gt),Ln=_.state.lights;if(j===!0&&(tt===!0||$!==b)){let Ye=$===b&&gt.id===B;Tt.setState(gt,$,Ye)}let Pe=!1,Ws=!1;gt.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Ln.state.version||_t.isBatchedMesh&&Jt.batching===!1||!_t.isBatchedMesh&&Jt.batching===!0||_t.isBatchedMesh&&Jt.batchingColor===!0&&_t._colorsTexture===null||_t.isBatchedMesh&&Jt.batchingColor===!1&&_t._colorsTexture!==null||_t.isInstancedMesh&&Jt.instancing===!1||!_t.isInstancedMesh&&Jt.instancing===!0||_t.isSkinnedMesh&&Jt.skinning===!1||!_t.isSkinnedMesh&&Jt.skinning===!0||_t.isInstancedMesh&&Jt.instancingColor===!0&&_t.instanceColor===null||_t.isInstancedMesh&&Jt.instancingColor===!1&&_t.instanceColor!==null||_t.isInstancedMesh&&Jt.instancingMorph===!0&&_t.morphTexture===null||_t.isInstancedMesh&&Jt.instancingMorph===!1&&_t.morphTexture!==null||Jt.envMap!==jt||gt.fog===!0&&Jt.fog!==Vt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==Tt.numPlanes||Jt.numIntersection!==Tt.numIntersection)||Jt.vertexAlphas!==ue||Jt.vertexTangents!==_e||Jt.morphTargets!==Kt||Jt.morphNormals!==Me||Jt.morphColors!==Qe||Jt.morphTargetsCount!==Tn||Jt.numLightProbeGrids!==P0(_.state.lightProbeGridArray)?Pe=!0:(Jt.outputColorSpace!==Ht||Jt.toneMapping!==Fe)&&(Ws=!0):(Pe=!0,Jt.__version=gt.version);let An=Jt.currentProgram;(Pe===!0||Ws===!0)&&(An=Ws===!0?Zm(gt,ft,_t,Ht,Fe):xr(gt,ft,_t),U&&gt.isNodeMaterial&&U.onUpdateProgram(gt,An,Jt));let Ua=!1,xs=!1,Xs=!1,Te=An.getUniforms(),yn=Jt.uniforms;if(ht.useProgram(An.program)&&(Ua=!0,xs=!0,Xs=!0),gt.id!==B&&(B=gt.id,xs=!0),Ua||b!==$){ht.buffers.depth.getReversed()&&$.reversedDepth!==!0&&($._reversedDepth=!0,$.updateProjectionMatrix()),Te.setValue(J,"projectionMatrix",$.projectionMatrix),Te.setValue(J,"viewMatrix",$.matrixWorldInverse);let fn=Te.map.cameraPosition;fn!==void 0&&fn.setValue(J,ut.setFromMatrixPosition($.matrixWorld)),Pt.logarithmicDepthBuffer&&Te.setValue(J,"logDepthBufFC",2/(Math.log($.far+1)/Math.LN2)),(gt.isMeshPhongMaterial||gt.isMeshToonMaterial||gt.isMeshLambertMaterial||gt.isMeshBasicMaterial||gt.isMeshStandardMaterial||gt.isShaderMaterial)&&Te.setValue(J,"isOrthographic",$.isOrthographicCamera===!0),b!==$&&(b=$,xs=!0,Xs=!0)}if(Jt.needsLights&&(Ln.state.sunShadowMap.length>0&&Te.setValue(J,"sunShadowMap",Ln.state.sunShadowMap,ct),Ln.state.directionalShadowMap.length>0&&Te.setValue(J,"directionalShadowMap",Ln.state.directionalShadowMap,ct),Ln.state.spotShadowMap.length>0&&Te.setValue(J,"spotShadowMap",Ln.state.spotShadowMap,ct),Ln.state.pointShadowMap.length>0&&Te.setValue(J,"pointShadowMap",Ln.state.pointShadowMap,ct)),_t.isSkinnedMesh){Te.setOptional(J,_t,"bindMatrix"),Te.setOptional(J,_t,"bindMatrixInverse");let Ye=_t.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Te.setValue(J,"boneTexture",Ye.boneTexture,ct))}_t.isBatchedMesh&&(Te.setOptional(J,_t,"batchingTexture"),Te.setValue(J,"batchingTexture",_t._matricesTexture,ct),Te.setOptional(J,_t,"batchingIdTexture"),Te.setValue(J,"batchingIdTexture",_t._indirectTexture,ct),Te.setOptional(J,_t,"batchingColorTexture"),_t._colorsTexture!==null&&Te.setValue(J,"batchingColorTexture",_t._colorsTexture,ct));let yi=At.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&Rt.update(_t,At,An),(xs||Jt.receiveShadow!==_t.receiveShadow)&&(Jt.receiveShadow=_t.receiveShadow,Te.setValue(J,"receiveShadow",_t.receiveShadow)),(gt.isMeshStandardMaterial||gt.isMeshLambertMaterial||gt.isMeshPhongMaterial)&&gt.envMap===null&&ft.environment!==null&&(yn.envMapIntensity.value=ft.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=Ny()),xs){if(Te.setValue(J,"toneMappingExposure",I.toneMappingExposure),Jt.needsLights&&Km(yn,Xs),Vt&&gt.fog===!0&&Lt.refreshFogUniforms(yn,Vt),Lt.refreshMaterialUniforms(yn,gt,G,k,_.state.transmissionRenderTarget[$.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Ye=w,fn=0;for(let Ji of _.state.lightProbeGridArray)Ji.texture!==null&&(Ye.textures[fn]=Ji.texture,Ye.min[fn]=Ji.boundingBox.min,Ye.max[fn]=Ji.boundingBox.max,Ye.resolution[fn]=Ji.resolution,fn++);for(let Ji in Ye)Ye[Ji].length=fn;yn.probesSH.value=Ye.textures,yn.probesMin.value=Ye.min,yn.probesMax.value=Ye.max,yn.probesResolution.value=Ye.resolution}$o.upload(J,I0(Jt),yn,ct)}if(gt.isShaderMaterial&&gt.uniformsNeedUpdate===!0&&($o.upload(J,I0(Jt),yn,ct),gt.uniformsNeedUpdate=!1),gt.isSpriteMaterial&&Te.setValue(J,"center",_t.center),Te.setValue(J,"modelViewMatrix",_t.modelViewMatrix),Te.setValue(J,"normalMatrix",_t.normalMatrix),Te.setValue(J,"modelMatrix",_t.matrixWorld),gt.uniformsGroups!==void 0){let Ye=gt.uniformsGroups;for(let fn=0,Ji=Ye.length;fn<Ji;fn++){let D0=Ye[fn];te.update(D0,An),te.bind(D0,An)}}return An}function Km($,ft){$.ambientLightColor.needsUpdate=ft,$.lightProbe.needsUpdate=ft,$.sunLights.needsUpdate=ft,$.sunLightShadows.needsUpdate=ft,$.directionalLights.needsUpdate=ft,$.directionalLightShadows.needsUpdate=ft,$.pointLights.needsUpdate=ft,$.pointLightShadows.needsUpdate=ft,$.spotLights.needsUpdate=ft,$.spotLightShadows.needsUpdate=ft,$.rectAreaLights.needsUpdate=ft,$.hemisphereLights.needsUpdate=ft}function Jm($){return $.isMeshLambertMaterial||$.isMeshToonMaterial||$.isMeshPhongMaterial||$.isMeshStandardMaterial||$.isShadowMaterial||$.isShaderMaterial&&$.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function($,ft,At){let gt=bt.get($);gt.__autoAllocateDepthBuffer=$.resolveDepthBuffer===!1,gt.__autoAllocateDepthBuffer===!1&&(gt.__useRenderToTexture=!1),bt.get($.texture).__webglTexture=ft,bt.get($.depthTexture).__webglTexture=gt.__autoAllocateDepthBuffer?void 0:At,gt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function($,ft){let At=bt.get($);At.__webglFramebuffer=ft,At.__useDefaultFramebuffer=ft===void 0},this.setRenderTarget=function($,ft=0,At=0){F=$,R=ft,P=At;let gt=null,_t=!1,Vt=!1;if($){let Ht=bt.get($);if(Ht.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(J.FRAMEBUFFER,Ht.__webglFramebuffer),S.copy($.viewport),C.copy($.scissor),H=$.scissorTest,ht.viewport(S),ht.scissor(C),ht.setScissorTest(H),B=-1;return}else if(Ht.__webglFramebuffer===void 0)ct.setupRenderTarget($);else if(Ht.__hasExternalTextures)ct.rebindTextures($,bt.get($.texture).__webglTexture,bt.get($.depthTexture).__webglTexture);else if($.depthBuffer){let ue=$.depthTexture;if(Ht.__boundDepthTexture!==ue){if(ue!==null&&bt.has(ue)&&($.width!==ue.image.width||$.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer($)}}let Yt=$.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Vt=!0);let jt=bt.get($).__webglFramebuffer;$.isWebGLCubeRenderTarget?(Array.isArray(jt[ft])?gt=jt[ft][At]:gt=jt[ft],_t=!0):$.samples>0&&ct.useMultisampledRTT($)===!1?gt=bt.get($).__webglMultisampledFramebuffer:Array.isArray(jt)?gt=jt[At]:gt=jt,S.copy($.viewport),C.copy($.scissor),H=$.scissorTest}else S.copy(K).multiplyScalar(G).floor(),C.copy(nt).multiplyScalar(G).floor(),H=st;if(At!==0&&(gt=V),ht.bindFramebuffer(J.FRAMEBUFFER,gt)&&ht.drawBuffers($,gt),ht.viewport(S),ht.scissor(C),ht.setScissorTest(H),_t){let Ht=bt.get($.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht.__webglTexture,At)}else if(Vt){let Ht=ft;for(let Yt=0;Yt<$.textures.length;Yt++){let jt=bt.get($.textures[Yt]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Yt,jt.__webglTexture,At,Ht)}}else if($!==null&&At!==0){let Ht=bt.get($.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Ht.__webglTexture,At)}B=-1};function N0($){let ft=bt.get($);return(ft.__readFormat!==$.format||ft.__readType!==$.type)&&(ft.__readFormat=$.format,ft.__readType=$.type,ft.__formatReadable=Pt.textureFormatReadable($.format),ft.__typeReadable=Pt.textureTypeReadable($.type)),ft}this.readRenderTargetPixels=function($,ft,At,gt,_t,Vt,$t,Ht=0){if(!($&&$.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=bt.get($).__webglFramebuffer;if($.isWebGLCubeRenderTarget&&$t!==void 0&&(Yt=Yt[$t],Array.isArray(Yt)&&(Yt=Yt[0])),Yt){ht.bindFramebuffer(J.FRAMEBUFFER,Yt);try{let jt=$.textures[Ht],ue=jt.format,_e=jt.type;$.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ht);let Kt=N0(jt);if(Kt.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ft>=0&&ft<=$.width-gt&&At>=0&&At<=$.height-_t&&J.readPixels(ft,At,gt,_t,Bt.convert(ue),Bt.convert(_e),Vt)}finally{let jt=F!==null?bt.get(F).__webglFramebuffer:null;ht.bindFramebuffer(J.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function($,ft,At,gt,_t,Vt,$t,Ht=0){if(!($&&$.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=bt.get($).__webglFramebuffer;if($.isWebGLCubeRenderTarget&&$t!==void 0&&(Yt=Yt[$t],Array.isArray(Yt)&&(Yt=Yt[0])),Yt)if(ft>=0&&ft<=$.width-gt&&At>=0&&At<=$.height-_t){ht.bindFramebuffer(J.FRAMEBUFFER,Yt);let jt=$.textures[Ht],ue=jt.format,_e=jt.type;$.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+Ht);let Kt=N0(jt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,Me),J.bufferData(J.PIXEL_PACK_BUFFER,Vt.byteLength,J.STREAM_READ),J.readPixels(ft,At,gt,_t,Bt.convert(ue),Bt.convert(_e),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null);let Qe=F!==null?bt.get(F).__webglFramebuffer:null;ht.bindFramebuffer(J.FRAMEBUFFER,Qe);let Fe=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Xf(J,Fe,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,Me),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,Vt),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(Me),J.deleteSync(Fe),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function($,ft=null,At=0){let gt=Math.pow(2,-At),_t=Math.floor($.image.width*gt),Vt=Math.floor($.image.height*gt),$t=ft!==null?ft.x:0,Ht=ft!==null?ft.y:0;ct.setTexture2D($,0),J.copyTexSubImage2D(J.TEXTURE_2D,At,0,0,$t,Ht,_t,Vt),ht.unbindTexture()},this.copyTextureToTexture=function($,ft,At=null,gt=null,_t=0,Vt=0){let $t,Ht,Yt,jt,ue,_e,Kt,Me,Qe,Fe=$.isCompressedTexture?$.mipmaps[Vt]:$.image;if(At!==null)$t=At.max.x-At.min.x,Ht=At.max.y-At.min.y,Yt=At.isBox3?At.max.z-At.min.z:1,jt=At.min.x,ue=At.min.y,_e=At.isBox3?At.min.z:0;else{let Te=Math.pow(2,-_t);$t=Math.floor(Fe.width*Te),Ht=Math.floor(Fe.height*Te),$.isDataArrayTexture?Yt=Fe.depth:$.isData3DTexture?Yt=Math.floor(Fe.depth*Te):Yt=1,jt=0,ue=0,_e=0}gt!==null?(Kt=gt.x,Me=gt.y,Qe=gt.z):(Kt=0,Me=0,Qe=0);let ze=Bt.convert(ft.format),Tn=Bt.convert(ft.type),Jt;ft.isData3DTexture?(ct.setTexture3D(ft,0),Jt=J.TEXTURE_3D):ft.isDataArrayTexture||ft.isCompressedArrayTexture?(ct.setTexture2DArray(ft,0),Jt=J.TEXTURE_2D_ARRAY):(ct.setTexture2D(ft,0),Jt=J.TEXTURE_2D),ht.activeTexture(J.TEXTURE0),ht.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,ft.flipY),ht.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),ht.pixelStorei(J.UNPACK_ALIGNMENT,ft.unpackAlignment);let Ln=ht.getParameter(J.UNPACK_ROW_LENGTH),Pe=ht.getParameter(J.UNPACK_IMAGE_HEIGHT),Ws=ht.getParameter(J.UNPACK_SKIP_PIXELS),An=ht.getParameter(J.UNPACK_SKIP_ROWS),Ua=ht.getParameter(J.UNPACK_SKIP_IMAGES);ht.pixelStorei(J.UNPACK_ROW_LENGTH,Fe.width),ht.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Fe.height),ht.pixelStorei(J.UNPACK_SKIP_PIXELS,jt),ht.pixelStorei(J.UNPACK_SKIP_ROWS,ue),ht.pixelStorei(J.UNPACK_SKIP_IMAGES,_e);let xs=$.isDataArrayTexture||$.isData3DTexture,Xs=ft.isDataArrayTexture||ft.isData3DTexture;if($.isDepthTexture){let Te=bt.get($),yn=bt.get(ft),yi=bt.get(Te.__renderTarget),Ye=bt.get(yn.__renderTarget);ht.bindFramebuffer(J.READ_FRAMEBUFFER,yi.__webglFramebuffer),ht.bindFramebuffer(J.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let fn=0;fn<Yt;fn++)xs&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,bt.get($).__webglTexture,_t,_e+fn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,bt.get(ft).__webglTexture,Vt,Qe+fn)),J.blitFramebuffer(jt,ue,jt+$t,ue+Ht,Kt,Me,Kt+$t,Me+Ht,J.DEPTH_BUFFER_BIT,J.NEAREST);ht.bindFramebuffer(J.READ_FRAMEBUFFER,null),ht.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(_t!==0||$.isRenderTargetTexture||bt.has($)){let Te=bt.get($),yn=bt.get(ft);ht.bindFramebuffer(J.READ_FRAMEBUFFER,O),ht.bindFramebuffer(J.DRAW_FRAMEBUFFER,D);for(let yi=0;yi<Yt;yi++)xs?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Te.__webglTexture,_t,_e+yi):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Te.__webglTexture,_t),Xs?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,yn.__webglTexture,Vt,Qe+yi):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,yn.__webglTexture,Vt),_t!==0?J.blitFramebuffer(jt,ue,jt+$t,ue+Ht,Kt,Me,Kt+$t,Me+Ht,J.COLOR_BUFFER_BIT,J.NEAREST):Xs?J.copyTexSubImage3D(Jt,Vt,Kt,Me,Qe+yi,jt,ue,$t,Ht):J.copyTexSubImage2D(Jt,Vt,Kt,Me,jt,ue,$t,Ht);ht.bindFramebuffer(J.READ_FRAMEBUFFER,null),ht.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else Xs?$.isDataTexture||$.isData3DTexture?J.texSubImage3D(Jt,Vt,Kt,Me,Qe,$t,Ht,Yt,ze,Tn,Fe.data):ft.isCompressedArrayTexture?J.compressedTexSubImage3D(Jt,Vt,Kt,Me,Qe,$t,Ht,Yt,ze,Fe.data):J.texSubImage3D(Jt,Vt,Kt,Me,Qe,$t,Ht,Yt,ze,Tn,Fe):$.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,Vt,Kt,Me,$t,Ht,ze,Tn,Fe.data):$.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,Vt,Kt,Me,Fe.width,Fe.height,ze,Fe.data):J.texSubImage2D(J.TEXTURE_2D,Vt,Kt,Me,$t,Ht,ze,Tn,Fe);ht.pixelStorei(J.UNPACK_ROW_LENGTH,Ln),ht.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Pe),ht.pixelStorei(J.UNPACK_SKIP_PIXELS,Ws),ht.pixelStorei(J.UNPACK_SKIP_ROWS,An),ht.pixelStorei(J.UNPACK_SKIP_IMAGES,Ua),Vt===0&&ft.generateMipmaps===!0&&ft.mipmapsAutoUpdate===!0&&J.generateMipmap(Jt),ht.unbindTexture()},this.initRenderTarget=function($){bt.get($).__webglFramebuffer===void 0&&ct.setupRenderTarget($)},this.initTexture=function($){$.isCubeTexture?ct.setTextureCube($,0):$.isData3DTexture?ct.setTexture3D($,0):$.isDataArrayTexture||$.isCompressedArrayTexture?ct.setTexture2DArray($,0):ct.setTexture2D($,0),ht.unbindTexture()},this.resetState=function(){R=0,P=0,F=null,ht.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var s5=Math.PI*2,Un=(i,t,e)=>i<t?t:i>e?e:i,zi=i=>i<0?0:i>1?1:i,le=(i,t,e)=>i+(t-i)*e;var Ot=(i,t,e)=>{let n=zi((e-i)/(t-i));return n*n*(3-2*n)},Pl=(i,t,e)=>{let n=zi((e-i)/(t-i));return n*n*n*(n*(n*6-15)+10)};var ia=i=>i*Math.PI/180,ye=i=>[i>>16&255,i>>8&255,i&255].map(e=>e/255).map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4),Ze=(i,t,e,n)=>(i[0]=t[0]+(e[0]-t[0])*n,i[1]=t[1]+(e[1]-t[1])*n,i[2]=t[2]+(e[2]-t[2])*n,i);var Id=1927,$e=200,Ah=1024,Ld=1675,mi=-2e3,cs={z0:1545,z1:2110,near:-78,lane:25,green:38,hedge:60.5,far:64},oo=ia(38),ls=[Math.sin(oo),Math.cos(oo)],Dy=1.435,Uy=.07,ro=Dy/2+Uy/2,Il=-.17;var Nd=-.78,Rh=5,Ch=3,a5=Ch+Rh,Ll=11,sa=9,Dd=2600,Jo=128,Oi=257,jo=2,ao=$e/jo+1,Ph={SPRUCE:0,PINE:1,OAK:2,POPLAR:3,BUSH:4},Ih=5,oa=8;var Nl=402.34,Dl=46;var Ee=i=>({value:i}),mn=()=>Ee(new he),Ud=i=>{let t=new Ei(new Uint8Array(i),1,1);return t.needsUpdate=!0,t},Wt={uTime:Ee(0),uSunDir:Ee(new it(0,.2,1)),uLDir:Ee(new it(0,.2,1)),uSunTan:Ee(.2),uSunC:mn(),uSunVis:Ee(1),uZen:mn(),uMid:mn(),uHorS:mn(),uHorA:mn(),uGlow:mn(),uFogS:mn(),uFogA:mn(),uFogD:Ee(2e-4),uValD:Ee(.0018),uValB:Ee(-30),uValF:Ee(1/19),uHaze:Ee(1),uCloudL:mn(),uCloudS:mn(),uCloudA:Ee(.45),uCloudSh:Ee(new pe),uStars:Ee(0),uLamps:Ee(0),uHemiS:mn(),uHemiG:mn(),uEnvU:mn(),uEnvD:mn(),uGround:mn(),uBounce:mn(),uFill:Ee(1),uNoise:Ee(Ud([128,128,128,128])),uSlope:Ee(Ud([128,128,128,128])),uSh0:Ee(null),uSh1:Ee(null),uShM0:Ee(new se),uShM1:Ee(new se),uShOn:Ee(0),uShT:Ee(1/1536),uTunIn:Ee(1e7),uTunOut:Ee(10000001),uInside:Ee(0),uPix:Ee(.001),uHead:Ee(new it(0,-1e3,0)),uHeadDir:Ee(new it(0,0,1)),uHeadOn:Ee(0),uFuji:Ee(new pe(0,-1)),uPeakC:mn(),uMoonDir:Ee(new it(0,.24,-1)),uMoonC:mn(),uSnow:Ee(0)},zd=i=>i.toFixed(6),ra=[Math.sin(oo),Math.cos(oo)],Ul=`
precision highp sampler2DArray;
precision highp sampler2DShadow;
#define PI_ 3.14159265
#define SUNF vec2(${zd(ra[0])}, ${zd(ra[1])})
uniform float uTime, uSunTan, uSunVis, uFogD, uValD, uValB, uValF, uHaze, uCloudA, uStars, uLamps, uFill, uShOn, uShT, uTunIn, uTunOut, uInside, uPix, uHeadOn, uSnow;
uniform vec3 uSunDir, uLDir, uSunC, uZen, uMid, uHorS, uHorA, uGlow, uFogS, uFogA, uCloudL, uCloudS, uHemiS, uHemiG, uEnvU, uEnvD, uGround, uBounce, uHead, uHeadDir;
uniform vec2 uCloudSh, uFuji;
uniform vec3 uPeakC, uMoonDir, uMoonC;
uniform sampler2D uNoise, uSlope;
float sat(float x){ return clamp(x, 0., 1.); }
vec3 lin(vec3 c){ return c * c * (c * .305306 + .682171) + c * .012523; }
const vec3 SNOW = vec3(.69, .735, .82);
/** How much snow lies here: on whatever faces the sky, ragged at the rim. */
float snowOn(vec3 n, vec3 w){ return uSnow * smoothstep(.34, .62, n.y + (textureLod(uNoise, w.xz / 3. + w.y * .21, 0.).g - .5) * .4); }
vec3 bulbColour(float h){ return h < .24 ? vec3(1., .07, .04) : h < .46 ? vec3(1., .5, .1) : h < .66 ? vec3(.08, .85, .16) : h < .82 ? vec3(.1, .3, 1.) : vec3(1., .78, .46); }
float horizonVis(float h){ return smoothstep(h - .014, h + .03, uSunTan); }
`,zy=Ul+`
varying vec3 vW;
varying vec3 vN;
mat4 objMat(){
#ifdef USE_INSTANCING
  return modelMatrix * instanceMatrix;
#else
  return modelMatrix;
#endif
}
void place(vec3 p, vec3 n){
  mat4 m = objMat();
  vec4 w = m * vec4(p, 1.);
  vW = w.xyz;
  vN = normalize(mat3(m) * n);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Lh=Ul+`
uniform sampler2DShadow uSh0, uSh1;
uniform mat4 uShM0, uShM1;
varying vec3 vW;
varying vec3 vN;

vec3 haze(vec3 rd){
  vec2 flatd = normalize(rd.xz + vec2(1e-5, 0.));
  float toward = max(dot(flatd, SUNF), 0.);
  vec3 c = mix(uFogA, uFogS, toward * toward * toward);
  float mu = max(dot(rd, uSunDir), 0.);
  return c + uGlow * (pow(mu, 7.) * .2 + pow(mu, 48.) * .45);
}
float airDepth(vec3 rd, float dist){
  float x = max(uValF * rd.y * dist, -40.);
  float f = abs(x) < 1e-3 ? 1. - x * .5 : (1. - exp(-x)) / x;
  float eye = exp(min(-uValF * (cameraPosition.y - uValB), 2.2));
  return uFogD * max(dist - 35., 0.) + uValD * eye * dist * f * smoothstep(20., 220., dist);
}
vec3 fogged(vec3 c){
  vec3 v = vW - cameraPosition;
  float dist = length(v);
  vec3 rd = v / max(dist, 1e-4);
  vec3 T = exp(-vec3(.9, 1., 1.16) * (airDepth(rd, dist) * uHaze));
  return c * T + haze(rd) * (1. - T);
}
float tap(sampler2DShadow s, vec3 p, float r){
  float t = uShT * r;
  return (texture(s, p) * 2. + texture(s, p + vec3(t, t * .4, 0.)) + texture(s, p + vec3(-t * .4, t, 0.)) + texture(s, p + vec3(-t, -t * .4, 0.)) + texture(s, p + vec3(t * .4, -t, 0.))) / 6.;
}
float shadowAt(vec3 w, vec3 n){
  if (uShOn < .5) return 1.;
  vec3 a = (uShM0 * vec4(w + n * .05 + uLDir * .04, 1.)).xyz;
  vec2 e0 = abs(a.xy - .5);
  float k0 = smoothstep(.49, .44, max(e0.x, e0.y));
  float s = 1.;
  if (k0 < 1.) {
    vec3 b = (uShM1 * vec4(w + n * .55 + uLDir * .9, 1.)).xyz;
    vec2 e1 = abs(b.xy - .5);
    float k1 = smoothstep(.49, .42, max(e1.x, e1.y));
    if (k1 > 0. && b.z < 1.) s = mix(1., tap(uSh1, b, 1.1), k1);
  }
  if (k0 > 0. && a.z < 1.) s = mix(s, tap(uSh0, a, 1.3), k0);
  return s;
}
/** Sky fill plus the light the sunlit country throws back. */
vec3 amb(vec3 n){
  float h = n.y * .5 + .5;
  vec3 c = mix(uHemiG, uHemiS, h) / PI_ + mix(uEnvD, uEnvU, h);
  float toward = max(dot(n.xz, SUNF), 0.);
  return c + uGlow * toward * .07 + uBounce * (1. - h) * .5;
}
vec3 headLight(vec3 n){
  if (uHeadOn < .01) return vec3(0.);
  vec3 d = vW - uHead;
  float r = length(d);
  vec3 l = d / max(r, .01);
  float cone = smoothstep(.86, .985, dot(l, uHeadDir));
  return vec3(1., .93, .8) * (cone * max(dot(n, -l), .12) * uHeadOn * 260. / (60. + r * r * .5));
}
vec3 lit(vec3 alb, vec3 n, float ao, float hz, float lift){
  float sh = hz > .004 ? hz * shadowAt(vW, n) : 0.;
  float face = max(max(dot(n, uLDir), 0.), lift);
  return alb * (uSunC * (face * sh / PI_) + amb(n) * ao + headLight(n));
}
/** The clear sky, cheap enough for paint, glass and water to look at. */
vec3 skyBase(vec3 rd){
  float up = max(rd.y, 0.);
  vec2 fl = normalize(rd.xz + vec2(1e-5, 0.));
  float side = pow(max(dot(fl, SUNF) * .5 + .5, 0.), 3.2);
  vec3 c = mix(mix(uHorA, uHorS, side), uMid, smoothstep(0., .24, up));
  c = mix(c, uZen, smoothstep(.08, .78, up));
  float mu = max(dot(rd, uSunDir), 0.);
  c += uGlow * (pow(mu, 5.) * .2 + pow(mu, 28.) * .42 + exp(up * -13.) * side * .22);
  c = mix(haze(rd), c, smoothstep(0., .075, up));
  return c;
}
// Mount Fuji by its real figures, in kilometres: 3.776 high, the summit rim 0.7 across, flanks that fall away as a
// logarithmic curve (35 degrees under the rim, almost nothing 16 km out), seen from 25 km, as from Shin-Fuji station.
#define FUJI_D 25.
float fujiH(float r){ return 3.98 * exp(-max(r - .36, 0.) / 5.3) - .204; }
/** The sun leaves the summit last: how much of its disc still clears the Earth's edge at height h (km). */
float sunAtHeight(float h){ float e = asin(clamp(uSunDir.y, -1., 1.)), dip = .01772 * sqrt(max(h, 0.)) + .0098; return smoothstep(-dip - .005, -dip + .009, e); }
/** The moon as a ball lit by the real sun, so its phase is always right for where it stands. x: sunlit, y: on the disc. */
#define MOON_R .044
vec2 moonDisc(vec3 rd){
  vec3 r = normalize(cross(vec3(0., 1., 0.), uMoonDir)), u = cross(uMoonDir, r);
  vec2 q = vec2(dot(rd, r), dot(rd, u)) / MOON_R; float d2 = dot(q, q);
  if (d2 > 1. || dot(rd, uMoonDir) < 0.) return vec2(0.);
  vec3 n = r * q.x + u * q.y - uMoonDir * sqrt(1. - d2);
  return vec2(smoothstep(-.06, .22, dot(n, uSunDir)), 1.);
}
/** Still water: the sky with the mountain and the moon standing on their heads in it. */
vec3 mirrorSky(vec3 rd){
  vec3 c = skyBase(rd);
  float mu = max(dot(rd, uMoonDir), 0.), ang = acos(min(mu, 1.));
  vec2 m = moonDisc(rd);
  c += uMoonC * (m.y * (m.x * .9 + .07) + exp(ang * -16.) * .16);
  vec2 fl = normalize(rd.xz + vec2(1e-5, 0.));
  float ca = dot(fl, uFuji);
  if (ca > .7) {
    float sa = fl.x * uFuji.y - fl.y * uFuji.x, te = rd.y / max(length(rd.xz), .01), h = te * FUJI_D * ca;
    float top = fujiH(abs(sa) * FUJI_D), k = smoothstep(-.12, .12, top - h);
    if (k > 0.) {
      vec2 perp = vec2(uFuji.y, -uFuji.x) * clamp(sa * 14., -1., 1.);
      float face = max(dot(normalize(vec3(perp.x * .5 - uFuji.x * .35, .8, perp.y * .5 - uFuji.y * .35)), uSunDir), 0.) * sunAtHeight(h);
      vec3 l = uPeakC * face / PI_ + uHemiS * .34;
      vec3 b = l * mix(vec3(.06, .085, .13), vec3(.86, .9, .98), smoothstep(2.0, 2.7, h + sin(sa * 190.) * .16));
      c = mix(c, mix(haze(rd), b, smoothstep(-.1, 1.9, h) * .85), k);
    }
  }
  return c;
}
/** What a polished thing sees: sky above, lit country below. */
vec3 mirrorAt(vec3 rd){
  vec3 c = skyBase(vec3(rd.x, max(rd.y, .02), rd.z));
  vec3 g = uGround * .55 + haze(rd) * .22;
  return mix(g, c, smoothstep(-.05, .03, rd.y));
}
float sunSpec(vec3 n, vec3 v, float rough){
  vec3 h = normalize(v + uLDir);
  float a = rough * rough, d = max(dot(n, h), 0.);
  float k = d * d * (a * a - 1.) + 1.;
  return a * a / (PI_ * k * k) * max(dot(n, uLDir), 0.);
}
/** 0 in the open, 1 a few metres inside the nearest bore. */
float borePos(float z){ return smoothstep(0., 12., min(z - uTunIn, uTunOut - z)); }
/** Daylight that reaches into a bore from its two mouths. */
vec3 boreSpill(float z){
  float o = max(uTunOut - z, 0.), i = max(z - uTunIn, 0.);
  return (mix(uFogA, uFogS, .55) * .9 + uHorS * .22) * (70. / (o * o * 1.1 + 70.) + 30. / (i * i * 1.5 + 30.));
}
`,Nh=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function ge({vs:i,fs:t,uniforms:e={},...n}){let s=new pn({vertexShader:zy+i,fragmentShader:Lh+t.replace("/*OUT*/",Nh),...n});return s.uniforms={...Wt,...e},s}var Od=new it;function Fd(i,t){let e=ia(i);return t.set(Math.sin(oo)*Math.cos(e),Math.sin(e),Math.cos(oo)*Math.cos(e))}function Dh(i,t=0){Fd(i.sunElevation,Od),Wt.uSunDir.value.copy(Od),Fd(Math.max(i.sunElevation,1.8),Wt.uLDir.value),Wt.uSunTan.value=Math.tan(ia(i.sunElevation)),Wt.uSunVis.value=Math.max(0,Math.min(1,(i.sunElevation+1)/2)),Wt.uSunC.value.copy(i.sunColor).multiplyScalar(i.sunIntensity),Wt.uZen.value.copy(i.skyZenith),Wt.uMid.value.copy(i.skyMid),Wt.uHorS.value.copy(i.skyHorizonSun).multiplyScalar(1.12),Wt.uHorA.value.copy(i.skyHorizonAway),Wt.uGlow.value.copy(i.skyGlow).multiplyScalar(i.glow),Wt.uFogS.value.copy(i.fogSun),Wt.uFogA.value.copy(i.fogAway),Wt.uFogD.value=i.fogDensity,Wt.uValD.value=i.valleyDensity,Wt.uCloudL.value.copy(i.cloudLit),Wt.uCloudS.value.copy(i.cloudShade),Wt.uCloudA.value=i.cloudAmount,Wt.uStars.value=i.stars,Wt.uLamps.value=i.lamps,Wt.uHemiS.value.copy(i.hemiSky).multiplyScalar(i.hemiIntensity),Wt.uHemiG.value.copy(i.hemiGround).multiplyScalar(i.hemiIntensity),Wt.uGround.value.copy(i.hemiGround).multiplyScalar(.8);let e=Wt.uEnvU.value,n=new he;e.copy(i.skyZenith).multiplyScalar(.3).add(n.copy(i.skyMid).multiplyScalar(.42)).add(n.copy(i.skyHorizonSun).multiplyScalar(.16)).add(n.copy(i.skyHorizonAway).multiplyScalar(.12)).multiplyScalar(.55),Wt.uEnvD.value.copy(Wt.uGround.value).multiplyScalar(.55),Wt.uBounce.value.copy(i.sunColor).multiplyScalar(i.sunIntensity*.036*Wt.uSunVis.value),Wt.uFill.value=i.groundFill;let s=Math.max(0,Math.min(1,(2.2-i.sunElevation)/4));if(Wt.uPeakC.value.copy(i.sunColor).multiplyScalar(i.sunIntensity).lerp(n.setRGB(3.3,.72,.36),s),Wt.uMoonC.value.copy(i.moonColor).multiplyScalar(i.moon),Wt.uSnow.value=t,t>0){let o=Wt.uHemiS.value,r=o.r*.3+o.g*.5+o.b*.2;o.lerp(n.setRGB(r*.8,r*.98,r*1.3),t*.6),Wt.uHemiG.value.lerp(n.copy(Wt.uHemiS.value).multiplyScalar(.62),t*.75),Wt.uGround.value.lerp(n.copy(Wt.uHemiS.value).multiplyScalar(.36),t*.8),Wt.uEnvD.value.lerp(n.copy(e).multiplyScalar(.6),t*.7),Wt.uFogD.value*=1+t*.7,Wt.uCloudA.value=Math.min(.9,Wt.uCloudA.value+t*.12),Wt.uLamps.value=Math.max(Wt.uLamps.value,t*.42)}}var Uh=[{ring:.52,tile:9200,drift:.5,base:.026,rise:.034,air:.36,woods:.003,at:[.13,.71]},{ring:.6,tile:11500,drift:.4,base:.036,rise:.044,air:.58,woods:.0017,at:[.57,.23]},{ring:.46,tile:15e3,drift:.32,base:.046,rise:.054,air:.75,woods:0,at:[.31,.47]},{ring:.4,tile:19e3,drift:.26,base:.055,rise:.064,air:.88,woods:0,at:[.83,.05]}],Oy=(i,t,e)=>Math.max(t,Math.min(e,i)),Fi=i=>i.toFixed(5);function Bd(i){let t={value:Uh.map(c=>new pe(...c.at))},e=c=>{let l=Uh[c];return`{
      vec2 p = fl * ${Fi(l.ring)} + uShift[${c}];
      vec4 s = textureLod(uNoise, p, ${c<2?"1.0":"1.4"});
      float pk = 1. - abs(s.g * 2. - 1.);
      float hgt = ((smoothstep(.22, .8, s.r) * .78 + pk * pk * .22) * ${Fi(l.rise)} + ${Fi(l.base)}) * saddle * (1. - plain * ${Fi([.3,.42,.56,.62][c])});
      float top = hgt ${l.woods?`+ (textureLod(uNoise, p * 7., .6).b - .45) * ${Fi(l.woods*2.2)} * (smoothstep(.34, .62, s.g) * .75 + .25)`:""};
      float under = hgt - el;
      float cover = smoothstep(-uPix, uPix, top - el);
      if (cover > 0.) {
        vec3 b = mix(land, air, ${Fi(l.air)} + nearSun * ${Fi((1-l.air)*.42)});
        float patchy = textureLod(uNoise, p * 2.3 + vec2(el * 5., el * -11.), 1.2).r * .7 + .65;
        b = mix(b, air * 1.06, sat(smoothstep(.003, ${Fi(.03+c*.004)}, under) * ${Fi([.46,.6,.72,.74][c])} * patchy));
        b += uGlow * pow(mu, 22.) * exp(max(under, 0.) * -420.) * ${Fi((1-l.air)*.42)};
        b = mix(b, air, smoothstep(.011, -.002, el));
        c = mix(c, b, cover);
      }
    }`},n=new pn({side:bn,depthWrite:!1,vertexShader:Ul+`
      varying vec3 vD; varying vec3 vW; varying vec3 vN;
      void main(){ vD = position; vW = position; vN = vec3(0.); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }`,fragmentShader:Lh+`
      varying vec3 vD;
      uniform vec2 uShift[4];
      // the ground at p, in kilometres from the summit; x runs to the right as we see it, y away from us
      float relief(vec2 p){ vec2 q = p - vec2(2.75, -1.25); return fujiH(length(p)) + .2 * exp(dot(q, q) * -2.2); }
      float ribs(float a, float r){ return (texture(uNoise, vec2(a * .42, r * .011 + .3)).g - .5) * .3 + (texture(uNoise, vec2(a * 1.35, r * .02 + .7)).b - .5) * .13; }
      float blot(vec2 q, vec2 c, float r){ q -= c; return smoothstep(r * 1.5, r * .35, length(q)); }
      vec3 moonFace(vec3 rd){
        vec3 r = normalize(cross(vec3(0., 1., 0.), uMoonDir)), u = cross(uMoonDir, r);
        vec2 q = vec2(dot(rd, r), dot(rd, u)) / MOON_R; q.x = -q.x;
        q = mat2(.80, .60, -.60, .80) * q;                          // as it stands over Japan while it climbs
        float g = texture(uNoise, q * .11 + .37).g - .5, fine = texture(uNoise, q * .4).b - .5;
        vec2 w = q + (vec2(texture(uNoise, q * .16).r, texture(uNoise, q * .16 + .4).r) - .5) * .62;
        // the seas: Imbrium, Serenitatis, Tranquillitatis, Crisium, Fecunditatis, Nectaris, Procellarum, Humorum, Nubium
        float sea = blot(w, vec2(-.27, .53), .3); sea = max(sea, blot(w, vec2(.27, .45), .2)); sea = max(sea, blot(w, vec2(.45, .13), .25));
        sea = max(sea, blot(w, vec2(.8, .28), .12) * .9); sea = max(sea, blot(w, vec2(.72, -.1), .17) * .85); sea = max(sea, blot(w, vec2(.5, -.24), .12) * .8);
        sea = max(sea, blot(w * vec2(1., .55), vec2(-.62, .08), .27) * .95); sea = max(sea, blot(w, vec2(-.58, -.4), .13)); sea = max(sea, blot(w, vec2(-.22, -.35), .22) * .85);
        vec2 ty = q - vec2(-.1, -.7); float a = atan(ty.x, ty.y), d = length(ty);
        float rays = smoothstep(.55, .8, texture(uNoise, vec2(a * .5, .13)).g) * exp(d * -1.7) + smoothstep(.12, .05, d) * .6;
        float al = .86 + g * .2 + fine * .16 - sea * (.36 + g * .5) + rays * .22;
        return vec3(1., .97, .92) * al * al * 1.15 * mix(.8, 1., sqrt(max(0., 1. - dot(q, q))));
      }
      void main(){
        vec3 rd = normalize(vD);
        float el = rd.y, up = max(el, 0.);
        vec2 fl = normalize(rd.xz + vec2(1e-5, 0.));
        float toward = dot(fl, SUNF);
        float side = pow(max(toward * .5 + .5, 0.), 3.2);
        vec3 c = mix(mix(uHorA, uHorS, side), uMid, smoothstep(0., .24, up));
        c = mix(c, uZen, smoothstep(.08, .78, up));
        float mu = max(dot(rd, uSunDir), 0.);
        c += uGlow * (pow(mu, 5.) * .2 + pow(mu, 28.) * .42 + pow(mu, 240.) * 1.1);
        c += uGlow * exp(up * -13.) * side * .22;
        float mm = max(dot(rd, uMoonDir), 0.), mAng = length(rd - uMoonDir);
        c += uMoonC * (exp(mAng * -22.) * .24 + exp(mAng * -6.) * .1);
        if (mAng < MOON_R * 1.05) {
          vec2 md = moonDisc(rd);
          float rim = smoothstep(MOON_R, MOON_R - uPix * 1.6, mAng);
          c += moonFace(rd) * uMoonC * (md.x * mix(1.5, .8, uStars) + .07) * rim;
        }
        vec3 clear = c;
        if (el > 0.) {
          vec2 proj = rd.xz / (up + .11);
          vec2 p = proj * .115 + uCloudSh;
          float d0 = texture(uNoise, p).r * .68 + texture(uNoise, p * 3.17 + vec2(.31, .77)).g * .24 + texture(uNoise, p * 9.3).b * .08;
          vec2 q0 = p + SUNF * .012;
          float d1 = texture(uNoise, q0).r * .68 + texture(uNoise, q0 * 3.17 + vec2(.31, .77)).g * .32;
          float body = smoothstep(.74 - uCloudA * .34, .9 - uCloudA * .26, d0);
          float li = clamp((d0 - d1) * 7. + .45, 0., 1.);
          vec3 cu = mix(uCloudS, uCloudL, li) + uGlow * (pow(mu, 10.) * body * (1. - body) * 6. + pow(mu, 3.) * .1);
          c = mix(c, cu, body * smoothstep(.012, .2, up) * .92);
          vec2 q = proj * vec2(.032, .115) + uCloudSh * .4 + vec2(.37, .13);
          float st = texture(uNoise, q).g * .7 + texture(uNoise, q * 4.1).b * .3;
          float veil = smoothstep(.56, .86, st) * smoothstep(.05, .3, up) * .5 * (1. - body);
          c = mix(c, uCloudL * 1.08 + uGlow * pow(mu, 4.) * .35, veil);
          float reach = up + .085;
          float al = dot(rd.xz, SUNF) / reach, ac = (rd.x * SUNF.y - rd.z * SUNF.x) / reach;
          float fd = texture(uNoise, vec2(ac * .042, al * .21) + uCloudSh * .55).g * .68 + texture(uNoise, vec2(ac * .15, al * .62) + uCloudSh * .88 + vec2(.43, .29)).b * .32;
          float band = smoothstep(.03, .085, up) * smoothstep(.46, .17, up);
          vec3 burn = uCloudL * 1.1 + uGlow * (pow(mu, 3.) * .42 + pow(mu, 16.) * .75);
          c = mix(c, mix(mix(c, uCloudS, .42), burn, smoothstep(.6, .76, fd)), smoothstep(.545, .72, fd) * band * .78);
        }
        c = mix(c, clear, exp(mAng * mAng * -90.) * .72);            // the clouds draw aside for the moon
        vec3 air = haze(rd);
        c = mix(air, c, smoothstep(0., .075, up));
        float ang = length(rd - uSunDir);
        vec3 tint = mix(uSunC / max(uSunC.r, .001), vec3(1., .93, .82), exp(ang * -70.) * .55);
        c += tint * (exp(-ang * ang / (.0105 * .0105)) * 24. + exp(-ang / .024) * 3.2 + exp(-ang / .085) * .5) * uSunVis * smoothstep(-.004, .006, el);
        if (uStars > .01 && up > .06) {
          vec3 cell = rd * 300.;
          float h = fract(sin(dot(floor(cell), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          float dt = smoothstep(.42, 0., length(fract(cell) - .5));
          c += vec3(.75, .82, 1.) * smoothstep(.9935, 1., h) * dt * (sin(uTime * 2.3 + h * 400.) * .25 + .75) * uStars * smoothstep(.06, .35, up) * 5. * smoothstep(MOON_R, .3, mAng);
          // the Milky Way, faint and wide
          float mw = dot(rd, vec3(.62, -.36, .7)), dust = texture(uNoise, rd.xy * .9 + rd.z * .35).g;
          c += mix(vec3(.42, .46, .8), vec3(.8, .55, .75), dust) * exp(mw * mw * -16.) * smoothstep(.34, .8, dust * .6 + texture(uNoise, rd.zx * 2.1 + rd.y).r * .4) * uStars * uStars * .16 * smoothstep(.05, .4, up);
        }
        if (el < .175) {
          float nearSun = pow(max(toward, 0.), 5.);
          float saddle = 1. - exp((toward - 1.) * 16.) * .46;
          vec3 land = uGround * .42 + uFogA * .07;
          float fc = dot(fl, uFuji), fs = fl.y * uFuji.x - fl.x * uFuji.y, fa = atan(fs, fc);
          float plain = exp(fa * fa * -5.);                       // the near hills part in front of it
          if (fc > .8) {
            // the line of sight, followed through the mountain until it meets the ground
            float te = rd.y / length(rd.xz), t0 = FUJI_D * fc, off = FUJI_D * fs, step_ = 1.15;
            float best = -9., hit = 1e3, last = -9., lt = t0 - 11.5;
            for (int i = 0; i <= 10; i++) {
              float t = t0 - 11.5 + float(i) * step_, d = relief(vec2(off, t - t0)) - t * te;
              best = max(best, d);
              if (d > 0. && hit > 900.) hit = i == 0 ? t : mix(lt, t, last / (last - d));
              last = d; lt = t;
            }
            float tr = t0 - sqrt(max(.1296 - off * off, 0.)), dr = relief(vec2(off, tr - t0)) - tr * te;
            if (dr > 0. && hit > 900.) hit = tr;
            best = max(best, dr) + (texture(uNoise, vec2(off * .23, .37)).r - .5) * .1 * smoothstep(1., .2, abs(off));      // the teeth of the crater rim
            float cover = smoothstep(-uPix * 14., uPix * 14., best);
            if (cover > 0.) {
              if (hit > 900.) hit = tr;
              for (int i = 0; i < 3; i++) hit -= (relief(vec2(off, hit - t0)) - hit * te) * .8;
              vec2 p = vec2(off, hit - t0); float r = max(length(p), .3), km = clamp(hit * te, 0., 3.8);
              float a = atan(p.x, -p.y);
              // ridges and ravines that run straight down from the rim
              const float E = .012; float env = smoothstep(.3, 1.3, r) * smoothstep(13., 3., r);
              float rib = ribs(a, r), dRib = (ribs(a + E, r) - ribs(a - E, r)) / (2. * E);
              vec2 g = vec2(relief(p + vec2(.06, 0.)) - relief(p - vec2(.06, 0.)), relief(p + vec2(0., .06)) - relief(p - vec2(0., .06))) / .12;
              vec2 et = vec2(-p.y, p.x) / r;
              g += et * dRib * env * .62 / r;
              // the crater of 1707, low on the right-hand flank
              vec2 q = p - vec2(1.95, -2.05); float pit = exp(dot(q, q) * -4.5);
              g += q * pit * 3.4;
              vec2 right = vec2(-uFuji.y, uFuji.x);
              vec2 gw = right * g.x + uFuji * g.y;
              vec3 n = normalize(vec3(-gw.x, 1., -gw.y));
              // spring snow: a full cap, long fingers in the ravines, bare rock on the ridges and in the crater
              float line = mix(2.42, 1.5, uSnow) + rib * 3.6 + (texture(uNoise, vec2(a * 3.1, r * .05)).r - .5) * .5 + pit * 1.3 * (1. - uSnow);
              float white = smoothstep(line - .1, line + .16, km) * (1. - smoothstep(.05, .13, rib) * smoothstep(3.55, 2.5, km) * .7);
              vec3 rock = mix(vec3(.045, .062, .075), vec3(.115, .078, .082), smoothstep(1.5, 2.5, km)) * (1. + (texture(uNoise, vec2(a * 2.3, r * .13)).g - .5) * .7);
              vec3 alb = mix(rock, vec3(.88, .9, .95), white);
              float sunny = max(dot(n, uSunDir), 0.) * sunAtHeight(km), moonlit = max(dot(n, uMoonDir), 0.);
              vec3 fill = mix(uHemiG * .25, uHemiS, n.y * .5 + .5) * .36 + uHorA * .05 + mix(uZen, uHorS, max(dot(n.xz, SUNF), 0.)) * .1;
              vec3 b = alb * (uPeakC * sunny / PI_ * 1.3 + fill + uMoonC * moonlit * .12 * uStars);
              // 25 km of air: thick at the foot, almost none at the summit
              float T = exp(-(.16 + 1.5 * exp(km * -1.35)));
              b = b * T + mix(air, mix(uHorA, uHorS, side), .35) * (1. - T);
              b += uGlow * pow(mu, 22.) * .15;
              c = mix(c, b, cover);
            }
            // a cap cloud, the mountain's straw hat
            for (int i = 0; i < 3; i++) {
              float k = float(i), wide = .092 - k * .022, x = (fa - .012 - k * .007) / wide, y = (el - .1615 - k * .0098 + x * x * .0045) / (.0062 - k * .0007);
              float puff = texture(uNoise, vec2(fa * 2.2 + uTime * .0016, .2 + k * .31 + el * 3.)).g;
              float a2 = smoothstep(1., .35, x * x + y * y * (y < 0. ? 1.8 : .8)) * smoothstep(.18, .62, puff + .22);
              c = mix(c, mix(uCloudL, uCloudS, sat(.45 - y * .32)) * 1.05 + uPeakC * .035 * (1. - sat(y)), a2 * .78);
            }
          }
          // a sea of cloud lies round its foot
          float az = atan(fl.x, fl.y), drift = uTime * .0009;
          for (int i = 0; i < 2; i++) {
            float k = float(i), nz = texture(uNoise, vec2(az * (1.1 + k * .7) + drift * (1. + k), .19 + k * .37)).r, nf = texture(uNoise, vec2(az * (3.7 + k) - drift, el * 5. + k * .4)).g;
            float top = .064 - k * .017 + (nz - .5) * .036 + (nf - .5) * .015;
            float body = smoothstep(top + .003, top - .007, el);
            vec3 lit2 = mix(uCloudL, uCloudS, sat((top - el) * 26. + (nf - .5) * .9)) ;
            c = mix(c, mix(lit2, air, .38 - k * .1), body * (.86 - k * .12));
          }
          ${[3,2,1,0].map(e).join(`
`)}
          c += uGlow * (pow(mu, 60.) * .16 + pow(mu, 12.) * .035) * uSunVis;
        }
        gl_FragColor = vec4(c, 1.);
        ${Nh}
      }`}),s=Wt.uFuji,o={az:0,up:.24};n.uniforms={...Wt,uShift:t};let r=-1,a=new oe(new Br(1,32,16),n);return a.frustumCulled=!1,a.renderOrder=1e3,i.add(a),{dome:a,aimFuji(c,l,u=0){let f=c.matrixWorld.elements,h=Math.atan2(-f[8],-f[10]),p=Math.atan(Math.tan(c.fov*Math.PI/360)*l),g=Math.atan2(ra[0],ra[1]),y=Math.min(.45,p*.5),m=E=>Math.abs(Math.atan2(Math.sin(E-g),Math.cos(E-g))),d=u?h+u*p*.36:[h+y,h-y].sort((E,w)=>m(w)-m(E))[m(h+y)>.3&&m(h-y)>.3?Math.random()<.5?0:1:0];s.value.set(Math.sin(d),Math.cos(d));let x=Math.atan2(Math.sin(d-h),Math.cos(d-h));o.az=u?d-u*p*.36:d-Math.sign(x||1)*Oy(p*.95,.2,.46)},update(c,l,u,f,h=0,p=1,g=0,y=0){h!==r&&(r=h,this.aimFuji(u,p,g));let m=(g?.195:.205)+.02*y;Wt.uMoonDir.value.set(Math.sin(o.az)*Math.cos(m),Math.sin(m),Math.cos(o.az)*Math.cos(m)),Wt.uCloudSh.value.x+=c*42e-5,Wt.uCloudSh.value.y+=c*17e-5,Uh.forEach((d,x)=>{let E=l.x*d.drift/d.tile+d.at[0],w=l.z*d.drift/d.tile+d.at[1];t.value[x].set(E-Math.floor(E),w-Math.floor(w))}),Wt.uPix.value=Math.tan(u.fov*Math.PI/360)*2/Math.max(1,f)}}}function kd(i,t){let e=ge({vs:`
      attribute vec4 aCol, aW, aE; attribute vec2 aF;
      varying vec3 vC; varying vec4 vWt, vE; varying vec2 vF;
      void main(){ vC = aCol.rgb * aCol.rgb; vWt = aW; vE = aE; vF = aF; place(position, normal); }`,fs:`
      varying vec3 vC; varying vec4 vWt, vE; varying vec2 vF;
      void main(){
        vec2 xz = vW.xz;
        vec3 to = vW - cameraPosition; float dist = length(to);
        float grass = vWt.x, wheat = vWt.y, forest = vWt.z, rock = vWt.w, rows = vE.a;
        vec4 n2 = texture(uNoise, xz / 2.), n8 = texture(uNoise, xz / 8.), n32 = texture(uNoise, xz / 32.), n256 = texture(uNoise, xz / 256.);
        vec4 tA = texture(uNoise, vec2(xz.x + xz.y * 2., xz.x * 2. - xz.y) / 512.);
        vec4 tB = texture(uNoise, vec2(xz.x * 3. - xz.y, xz.x + xz.y * 3.) / 256.);
        float cinder = smoothstep(.34, .66, vE.x + ((n8.b - .5) * .9 + (n2.r - .5) * .35) * smoothstep(.02, .14, vE.x));
        vec3 c = vC;
        c *= ((n256.r - .5) * .42 + 1.) * ((n32.g - .5) * .22 + 1.) * ((tB.g - .5) * .3 + 1.);
        c *= 1. + ((n8.g - .5) * .75 + (n2.b - .5) * .8) * grass;
        c = mix(c, c * vec3(1.34, 1.16, .68), smoothstep(.5, .72, tB.r * .62 + tA.g * .38) * grass * .7);
        c = mix(c, c * vec3(.74, .9, .62), smoothstep(.53, .72, tA.r) * max(grass, rows) * .55);
        // standing crop and drill rows along the field's own direction
        float way = step(.5, vF.y) * step(vF.y, 1.02);
        c *= 1. + (n8.a - .5) * wheat * .34;
        float along = mix(xz.x * 4. - xz.y, xz.x + xz.y * 4., way) * .25;
        float row = along + (n8.g - .5) * .22 + (n32.r - .5) * .55;
        float fine = fwidth(along);
        float shown = smoothstep(.46, .16, fine) * rows;
        float straw = smoothstep(-.55, .7, cos(row * 6.28318) + (n2.a - .5) * 1.5 + (n2.b - .5) * .9);
        float broken = smoothstep(.24, .72, tB.b * .55 + n8.r * .45);
        c *= mix(vec3(1.), mix(vec3(.7, .65, .58), vec3(1.18, 1.15, 1.08), straw), shown * broken);
        float sw = row * .785398, wide = smoothstep(2.2, .7, fine) * rows;
        float wr = (broken * .55 + .45) * smoothstep(360., 150., dist) * min(n32.b * 1.6, 1.);
        c *= mix(vec3(1.), vec3(1.32, 1.28, 1.15), smoothstep(.89, .96, cos(sw) + (n2.b - .5) * .2) * wide * wr);
        c *= 1. - smoothstep(.92, .985, cos(sw + .66) + (n2.b - .5) * .12) * wide * wr * .3;
        c *= 1. + (n32.b * .45 + n8.g * .55 - .5) * rows * .6 + (n2.a - .5) * rows * .45;
        float tram = smoothstep(.972, .996, abs(cos(along * .19635))) * smoothstep(.9, .35, fine) * smoothstep(700., 140., dist);
        c *= 1. - tram * (rows * .2 + wheat * .4);
        // far crop looks into the stalks: a deeper gold, darkest toward the sun
        float away = smoothstep(45., 170., dist);
        float into = smoothstep(-.35, .55, dot(normalize(to.xz + vec2(1e-4, 0.)), SUNF));
        c *= mix(vec3(1.), mix(vec3(.98, .9, .72), vec3(.88, .77, .56), into), wheat * away);
        float gust = texture(uNoise, vec2(xz.x + xz.y * .5, xz.y * 2. - xz.x) / 64. - vec2(.86, .51) * uTime * .045).g;
        c *= 1. + (gust - .5) * wheat * .72 + (tB.b - .5) * max(wheat, rows * .7) * .55 * away;
        float scald = n256.g * .7 + tA.r * .3, worked = max(rows, wheat * .6);
        c = mix(c, c * vec3(.62, .5, .38), smoothstep(.56, .7, scald) * worked * .8);
        c = mix(c, c * vec3(1.2, 1.18, 1.08), smoothstep(.4, .26, scald) * worked * .7);
        // paddies: level basins between grassy banks, which run square on the flat and along the contours on a slope.
        // Some lie flooded and hold the sky, some are planted out in rows, some stand green
        float paddy = smoothstep(1.25, 1.6, vF.y), flood = 0., young = 0.;
        if (paddy > .004) {
          float tilt = sqrt(max(1. - vN.y * vN.y, 0.)), px = dist * uPix / max(abs(to.y) / dist, .05);
          vec2 cell = vec2(34., 64.), g = xz + vec2(n32.r - .5, n32.g - .5) * 1.6, id = floor(g / cell), e2 = (.5 - abs(fract(g / cell) - .5)) * cell;
          float lev = vW.y / .62 + (n32.b - .5) * .3, rise = abs(fract(lev) - .5);
          float bank = min(min(e2.x, e2.y), (.5 - rise) * .62 / max(tilt, .012));
          float bund = smoothstep(1.05 + min(px * .5, 1.5), .45, bank + (n2.b - .5) * .35) * min(1., 1.5 / max(px * .8, .001));
          float h = fract(sin(dot(mod(id, 512.), vec2(12.9898, 78.233))) * 43758.5453);
          float green = smoothstep(.76, .78, h); young = smoothstep(.4, .42, h) * (1. - green);
          vec3 sprout = mix(vec3(.05, .115, .02), vec3(.12, .2, .035), n8.g);
          float rowp = smoothstep(.1, .75, cos(xz.x * 6.28318 / .33 + (n2.r - .5) * 1.2)) * smoothstep(.2, .6, n2.a + .15), close = smoothstep(.3, .1, px / .33 * .6);
          float plants = mix(.34, rowp * .85, close) * (young * .8 + .06);
          c = mix(c, mix(mix(vec3(.05, .042, .034), sprout, plants), sprout * (n8.b * .5 + .75) * (rowp * .5 * close + .72), green), paddy);
          c = mix(c, mix(vec3(.075, .105, .03), vec3(.16, .15, .055), n8.r) * (n2.g * .6 + .7), bund * paddy);
          flood = paddy * (1. - bund) * (1. - green) * (1. - plants * .75);
        }
        // woodland floor, rock, scrub on the steep
        c = mix(c, vec3(.13, .072, .024), smoothstep(.58, .82, n2.g) * forest * .6) * (1. + (n8.r - .5) * forest * .7);
        float steep = smoothstep(.05, .16, 1. - vN.y) * (1. - cinder);
        c = mix(c, vec3(.036, .047, .013) * (n8.b * 1.4 + .35), smoothstep(.52, .68, n32.g * .6 + n8.g * .4) * steep * .7);
        if (rock > .01) {
          float bed = texture(uNoise, vec2((xz.x + xz.y) / 64., vW.y / 8.)).g;
          c = mix(c, c * (bed * 1.5 + .25), rock);
          c = mix(c, vec3(.21, .2, .17), smoothstep(.62, .86, n8.r) * rock * .45);
        }
        // cinders and roads
        float pebble = texture(uNoise, xz / 4.).a, grit = texture(uNoise, xz).a;
        c *= mix(1., pebble * .7 + .7, max(cinder, vE.z * .45)) * mix(1., grit * .34 + .86, cinder);
        c = mix(c, c * vec3(1.5, 1.14, .72), cinder * smoothstep(.42, .72, n8.g));
        c = mix(c, vec3(.17, .128, .058) * (n2.b + .5), sat(max(vE.x - cinder, 0.) * 1.4));
        // close to, the soil lies in the shade of the blades that stand on it
        float under = max(grass, wheat * .75) * (1. - cinder) * smoothstep(75., 24., dist);
        c *= mix(vec3(1.), vec3(.6, .62, .5), under);
        c = mix(c, vec3(.055, .037, .013) * (n2.b + .55), smoothstep(.45, .9, wheat) * (1. - cinder) * smoothstep(80., 30., dist) * .75);
        c *= 1. - vE.y * .42;

        // snow: deep on the fields, trodden on the roads, thin on the cinders, blown off the rock
        float sn = uSnow * smoothstep(.62, .86, vN.y + (n8.g - .5) * .16 + uSnow * .1) * (1. - rock * .75);
        sn *= 1. - forest * smoothstep(.45, .75, n2.g) * .55;
        sn *= 1. - cinder * smoothstep(.36, .6, n2.a) * .8;
        sn *= 1. - vE.z * smoothstep(.4, .62, n8.b * .6 + n2.r * .4) * .6;
        sn *= 1. - shown * (1. - straw) * .34 - steep * smoothstep(.5, .7, n8.b) * .5;
        c = mix(c, SNOW * ((n32.g - .5) * .12 + (n8.r - .5) * .08 + 1.) * (1. - vE.y * .2), sn);

        vec2 a = texture(uSlope, xz / 8.).xy - .5, b = texture(uSlope, xz / 64.).xy - .5;
        float rough = .55 + rock * 1.4 - vE.x * .4;
        vec3 n = normalize(vN) + vec3(a.x, 0., a.y) * smoothstep(320., 30., dist) * rough + vec3(b.x, 0., b.y) * rough * .55;
        n = mix(n, normalize(vN) + vec3(b.x, 0., b.y) * .7 + vec3(a.x, 0., a.y) * .22 * smoothstep(120., 20., dist), sn);
        n += vec3(SUNF.x, 0., SUNF.y) * (wheat * .85 + grass * .55) * .6 * (1. - sn);
        n = normalize(n);
        float cover = min(max(grass, wheat) * .85 + rows * .6, 1.);
        float lift = (mix(.13, .46, cover) + vE.x * ((n2.a - .5) * .5 + .2)) * (1. - rock) * (1. - forest * .8) * (1. - vE.y * .6);
        lift = mix(lift, .1, sn);
        float hz = horizonVis(vF.x);
        vec3 o = lit(c, n, mix(uFill, 1., sn * .6), hz, lift);
        float spark = texture(uNoise, xz * 1.7).b * texture(uNoise, xz * 2.9 + cameraPosition.xz * .013).a;      // crystals
        o += (uSunC * hz * .5 + uLamps * .25) * smoothstep(.62, .78, spark) * sn * smoothstep(45., 6., dist);
        // toward the sun, crops and grass glow along their edges
        float mu = max(dot(to / dist, uSunDir), 0.);
        o += c * uSunC * pow(mu, 5.) * cover * .34 * uSunVis * hz * (1. - sn);
        if (flood > .01) {                                                    // still water, a hand deep
          vec3 V = -to / dist;
          vec2 rip = (texture(uSlope, xz / 9. + vec2(.011, .017) * uTime).xy - .5) * .035 + (texture(uSlope, xz / 40. - vec2(.004, .006) * uTime).xy - .5) * .03;
          vec3 R = reflect(-V, normalize(vec3(-rip.x, 1., -rip.y))); R.y = abs(R.y) + .003;
          vec3 sky = mirrorSky(R);
          vec2 proj = R.xz / (R.y + .11);
          float cl = texture(uNoise, proj * .115 + uCloudSh).r * .7 + texture(uNoise, proj * .36 + uCloudSh).g * .3;
          sky = mix(sky, mix(uCloudS, uCloudL, .7), smoothstep(.56, .8, cl) * smoothstep(.03, .25, R.y) * .6);
          float fr = .3 + .7 * pow(1. - max(V.y, 0.), 2.6);
          vec3 hs = normalize(V + uSunDir); vec2 miss = -hs.xz / max(hs.y, .05) - rip;
          sky += min(uSunC * exp(dot(miss, miss) * -900.) * uSunVis * hz * 2.2, vec3(9.));
          o = mix(o, sky + o * .3, flood * fr * mix(1., .8, smoothstep(150., 900., dist)) * (1. - uSnow * .8));
        }
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),n=new Map;return{material:e,add(s){let o=s.terrain,r=[],a=new we;a.setAttribute("position",new Ne(o.position,3)),a.setAttribute("normal",new Ne(o.normal,4,!0)),a.setAttribute("aCol",new Ne(o.color,4,!0)),a.setAttribute("aW",new Ne(o.weights,4,!0)),a.setAttribute("aE",new Ne(o.extra,4,!0)),a.setAttribute("aF",new Ne(o.far,2)),o.parts.forEach((c,l)=>{if(!c.indices.length)return;let u=new we;for(let[p,g]of Object.entries(a.attributes))u.setAttribute(p,g);u.setIndex(new Ne(c.indices,1));let f=c.box;u.boundingBox=new fi(new it(f[0],f[1],f[2]),new it(f[3],f[4],f[5])),u.boundingSphere=u.boundingBox.getBoundingSphere(new wi);let h=new oe(u,e);h.matrixAutoUpdate=!1,h.castShadow=!1,h.renderOrder=5,t.anchor(h,s.z0),i.add(h),r.push(h)}),n.set(s.index,r)},remove(s){for(let o of n.get(s)??[])t.release(o),i.remove(o),o.geometry.dispose();n.delete(s)}}}function Hd(i,t,e){let n=ge({transparent:!0,vs:`
      attribute vec4 aWt; varying vec4 vA;
      void main(){ vA = aWt; place(position, vec3(0., 1., 0.)); }`,fs:`
      varying vec4 vA;
      void main(){
        vec2 xz = vW.xz;
        vec3 to = cameraPosition - vW; float dist = length(to); vec3 V = to / dist;
        float depth = vA.x;
        vec2 fl = vA.yz * uTime * .5;
        float gust = texture(uNoise, vec2((xz.x + xz.y * 3.) / 1024., (xz.x * 3. - xz.y) / 256.) - vec2(.002, .006) * uTime).r * .6
          + texture(uNoise, vec2(xz.x + xz.y * 2., xz.x * 2. - xz.y) / 512. - vec2(.004, .003) * uTime).g * .4;
        float wind = smoothstep(.5, .68, gust) * smoothstep(.2, 2.6, depth);
        vec2 a = texture(uSlope, (xz - fl) / 4. + vec2(.021, .034) * uTime).xy - .5;
        vec2 b = texture(uSlope, vec2(xz.x + xz.y, xz.y - xz.x) / 16. - (fl / 8.) - vec2(.013, .006) * uTime).xy - .5;
        vec2 d = texture(uSlope, vec2(xz.x * 2. - xz.y, xz.y * 2. + xz.x) / 64. + vec2(.004, .007) * uTime).xy - .5;
        float foot = dist * uPix / max(V.y, .006);
        float k = mix(1., .3, smoothstep(.4, 5., foot));
        vec2 s = ((a * .35 + b * .4) * k + d * .25) * mix(.035, .24, wind);
        vec3 N = normalize(vec3(-s.x, 1., -s.y));
        float nv = max(dot(N, V), 0.);
        vec3 R = reflect(-V, N); R.y = abs(R.y) + .004 + wind * .03; R = normalize(R);
        vec3 sky = mirrorSky(R);
        vec2 proj = R.xz / (R.y + .11);
        float cl = texture(uNoise, proj * .115 + uCloudSh).r * .7 + texture(uNoise, proj * .36 + uCloudSh).g * .3;
        sky = mix(sky, mix(uCloudS, uCloudL, .6), smoothstep(.58, .8, cl) * smoothstep(.03, .25, R.y) * .7);
        float line = texture(uNoise, R.xz * 1.9 + vec2(.21, .63)).g * .1;
        sky = mix(sky, haze(R) * vec3(.3, .3, .26), smoothstep(line + .02, line - .015, R.y) * .85);
        float fr = .16 + .84 * pow(1. - max(nv, wind * .1), 4.);
        float hz = horizonVis(vA.w);
        vec3 deep = mix(vec3(.092, .066, .027), vec3(.0095, .022, .027), 1. - exp(max(depth, 0.) * -1.15));
        vec3 light = uMid * .72 + uZen * .38 + uHorA * .18 + uSunC * (max(uSunDir.y, 0.) * .6 + .025) * hz * uSunVis;
        float through = exp(-max(depth, 0.) * 2.2);
        vec3 o = sky * fr + deep * light * (1. - fr) * (1. - through);
        // glitter: a torn column of light under the sun
        vec3 h = normalize(V + uSunDir);
        vec2 miss = -h.xz / max(h.y, .05) - s;
        float var = .0012 + wind * .0035;
        float lobe = exp(dot(miss, miss) / (var * -2.)) * (.6 + wind);
        float fac = pow(texture(uNoise, xz / 2. + vec2(.05, .08) * uTime).b * texture(uNoise, xz / 1.3 - vec2(.07, .03) * uTime).b * 2.4, 4.);
        float up = smoothstep(-.008, .028, uSunDir.y) * uSunVis * hz;
        o += min(uSunC * lobe * (fac * 1.6 + .25) * up * .55, vec3(14.));
        // and a silver road under the moon
        vec3 hm = normalize(V + uMoonDir); vec2 mm = -hm.xz / max(hm.y, .05) - s;
        o += uMoonC * exp(dot(mm, mm) / (var * -3.)) * (fac * 1.5 + .2) * (.25 + uStars * .5);
        // the lake is frozen, half under snow; the river only at its edges
        float still = uSnow * (1. - smoothstep(.05, .35, length(vA.yz)) * smoothstep(.3, 1.1, depth));
        if (still > .01) {
          float drift = texture(uNoise, xz / 32.).g * .55 + texture(uNoise, xz / 8.).r * .3 + texture(uNoise, xz / 2.).b * .15;
          float lie = smoothstep(.43, .56, drift + smoothstep(.8, .1, depth) * .2);
          vec3 up = vec3(0., 1., 0.);
          float sh = hz * shadowAt(vW, up);
          vec3 L = uSunC * max(uLDir.y, 0.) * sh / PI_ + amb(up);
          float fi = .05 + .95 * pow(1. - V.y, 5.);
          vec3 Ri = normalize(vec3(-V.x, V.y, -V.z) + vec3(a.x, 0., a.y) * .03);
          float crack = smoothstep(.035, .0, abs(texture(uNoise, xz / 21. + .3).g - .5)) * .3;
          vec3 ice = (vec3(.1, .19, .24) + crack) * L + mix(haze(Ri) * vec3(.5, .52, .55), skyBase(Ri), smoothstep(.0, .12, Ri.y)) * fi * .75;
          o = mix(o, mix(ice, SNOW * L, lie), still);
          through = mix(through, 0., still);
        }
        float shore = smoothstep(.0, .22, depth + (texture(uNoise, xz / 8.).g - .5) * .1);
        float alpha = (1. - (1. - fr) * through * .74) * shore;
        gl_FragColor = vec4(fogged(o), alpha);
        /*OUT*/
      }`}),s=new Map;return{add(o,r){if(!r||!r.indices.length)return;let a=r.position.length/3,c=new Float32Array(a*4);for(let f=0;f<a;f++)c[f*4]=r.depth[f],c[f*4+1]=r.flow[f*2],c[f*4+2]=r.flow[f*2+1],c[f*4+3]=-.1;let l=new we;l.setAttribute("position",new Ne(r.position,3)),l.setAttribute("normal",new Ne(new Float32Array(a*3).fill(0),3)),l.setAttribute("aWt",new Ne(c,4)),l.setIndex(new Ne(r.indices,1)),l.computeBoundingSphere();let u=new oe(l,n);u.matrixAutoUpdate=!1,u.renderOrder=8,t.anchor(u,r.zRef),i.add(u),s.set(o.index,u)},remove(o){let r=s.get(o.index);r&&(t.release(r),i.remove(r),r.geometry.dispose(),s.delete(o.index))}}}function us(i,t=0,e=0){let n=2654435769^Math.imul(i|0,2246822507);return n=Math.imul(n^n>>>15,739982445),n^=Math.imul(t|0,3266489909),n=Math.imul(n^n>>>13,695872825),n^=Math.imul(e|0,668265263),n=Math.imul(n^n>>>16,374761393),(n^n>>>15)>>>0}var Zt=(i,t=0,e=0)=>us(i,t,e)/4294967296;function zn(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var co=class{constructor(t){this.next=zn(t)}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}sign(){return this.next()<.5?-1:1}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}shuffle(t){for(let e=t.length-1;e>0;e--){let n=Math.floor(this.next()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}};function aa(i,t,e,n,{levels:s=7,cutoff:o=.5,anisotropy:r=4,colorSpace:a=jn,wrap:c=!1}={}){let l=[{data:i,width:t,height:e}],u=o*255,f=n.map(g=>{let y=0;for(let m=g.y;m<g.y+g.h;m++)for(let d=g.x;d<g.x+g.w;d++)i[(m*t+d)*4+3]>u&&y++;return y/(g.w*g.h)}),h={data:i,width:t,height:e};for(let g=1;g<s;g++){let y=Math.max(1,h.width>>1),m=Math.max(1,h.height>>1),d=new Uint8Array(y*m*4),x=h.data,E=h.width;for(let A=0;A<m;A++)for(let _=0;_<y;_++){let v=0,M=0,L=0,I=0,z=0,U=0,V=0,O=0;for(let R=0;R<4;R++){let P=Math.min(h.width-1,_*2+(R&1)),B=(Math.min(h.height-1,A*2+(R>>1))*E+P)*4,b=x[B+3];v+=x[B]*b,M+=x[B+1]*b,L+=x[B+2]*b,z+=b,I+=b,U+=x[B],V+=x[B+1],O+=x[B+2]}let D=(A*y+_)*4;z>0?(d[D]=v/z,d[D+1]=M/z,d[D+2]=L/z):(d[D]=U/4,d[D+1]=V/4,d[D+2]=O/4),d[D+3]=I/4}let w={data:d,width:y,height:m};l.push(w),h=w}for(let g=l.length-2;g>=0;g--){let y=l[g],m=l[g+1],d=y.data;for(let x=0;x<y.height;x++)for(let E=0;E<y.width;E++){let w=(x*y.width+E)*4;if(d[w+3]>8)continue;let A=Math.min(m.width-1,E>>1),v=(Math.min(m.height-1,x>>1)*m.width+A)*4;d[w]=m.data[v],d[w+1]=m.data[v+1],d[w+2]=m.data[v+2]}}for(let g=1;g<l.length;g++){let y=l[g];for(let m=0;m<n.length;m++){let d=n[m],x=d.x>>g,E=d.y>>g,w=Math.max(x+1,d.x+d.w>>g),A=Math.max(E+1,d.y+d.h>>g),_=[];for(let I=E;I<A;I++)for(let z=x;z<w;z++)_.push(y.data[(I*y.width+z)*4+3]);if(!_.length||f[m]<=0)continue;_.sort((I,z)=>z-I);let v=Math.min(_.length-1,Math.max(0,Math.round(f[m]*_.length)-1)),M=Math.max(1,_[v]),L=Math.min(3.2,Math.max(1,(u+1)/M));for(let I=E;I<A;I++)for(let z=x;z<w;z++){let U=(I*y.width+z)*4+3;y.data[U]=Math.min(255,y.data[U]*L)}}}let p=new Ei(l[0].data,t,e,nn,qe);return p.mipmaps=l,p.generateMipmaps=!1,p.magFilter=Ve,p.minFilter=Sn,p.anisotropy=r,p.colorSpace=a,p.wrapS=p.wrapT=c?hi:li,p.needsUpdate=!0,p}function zl(i,t){let e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d",{willReadFrequently:!0});return{canvas:e,ctx:n}}var xe=(i,t=0,e=0,n=1)=>`rgba(${Math.max(0,Math.min(255,i*255))|0},${Math.max(0,Math.min(255,t*255))|0},${Math.max(0,Math.min(255,e*255))|0},${n})`;function Ol(i,t,e){let n=i.getImageData(0,0,t,e);return new Uint8Array(n.data.buffer.slice(0))}var On=512,Bi=4,ve={OAK_A:0,OAK_B:1,BEECH:2,SPRUCE_A:3,SPRUCE_B:4,PINE_A:5,PINE_B:6,POPLAR:7,BIRCH:8,BUSH_A:9,BUSH_B:10,BRACKEN:11,SPRUCE_TOP:12,DENSE:13,BARK:14};function Fl(i){let t=5/(On*Bi),e=i%Bi,n=Math.floor(i/Bi);return[e/Bi+t,n/Bi+t,(e+1)/Bi-t,(n+1)/Bi-t]}function Fy(i,t,e,n,s){let o=n==="oak"?16:n==="tiny"?6:10,r=[],a=s()*6.28;for(let c=0;c<=o;c++){let l=c/o,u;n==="oak"?u=Math.sin(Math.PI*Math.pow(l,.72))*(.78+.34*Math.abs(Math.sin(l*Math.PI*4.1+a*.15))):n==="delta"?u=Math.pow(l<.32?l/.32:(1-l)/.68,.72)*(1+.06*Math.sin(l*34)):n==="birch"?u=Math.pow(l<.36?l/.36:(1-l)/.64,.8)*(1+.09*Math.sin(l*40)):u=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(l,.82))),.8),r.push([l*t,u*e*.5])}i.beginPath(),i.moveTo(0,0);for(let[c,l]of r)i.lineTo(c,l);for(let c=r.length-1;c>=0;c--)i.lineTo(r[c][0],-r[c][1]);i.closePath()}function zh(i,t,e,n,s,o,r,a,c,l){i.save(),i.translate(e,n),i.rotate(s);let u=i.createLinearGradient(0,-r*.5,o*.25,r*.5);u.addColorStop(0,xe(c*1.14,l)),u.addColorStop(.48,xe(c*1.02,l)),u.addColorStop(.52,xe(c*.82,l*.8)),u.addColorStop(1,xe(c*.72,l*.8)),i.fillStyle=u,Fy(i,o,r,a,t),i.fill(),o>20&&(i.strokeStyle=xe(c*1.3,Math.min(1,l+.2),0,.75),i.lineWidth=Math.max(1,o*.028),i.beginPath(),i.moveTo(0,0),i.lineTo(o*.86,0),i.stroke()),i.restore()}function hs(i,t,e,n,s=.45){i.lineCap="round";for(let o=0;o<t.length-1;o++){let r=o/(t.length-1);i.strokeStyle=xe(s,.2,1),i.lineWidth=e+(n-e)*r,i.beginPath(),i.moveTo(t[o][0],t[o][1]),i.lineTo(t[o+1][0],t[o+1][1]),i.stroke()}}function Ls(i,t,e,n=8){let s=[];for(let o=0;o<=n;o++){let r=o/n,a=1-r;s.push([a*a*i[0]+2*a*r*t[0]+r*r*e[0],a*a*i[1]+2*a*r*t[1]+r*r*e[1]])}return s}function lo(i,t,{shape:e,leaf:n,aspect:s,count:o,blobs:r,spread:a,blobR:c,yellowBias:l=.35,squash:u=1,twigs:f=!0}){let h=On,p=h*.5,g=h*.5,y=[{x:p,y:g,r:c*1.35*h}],m=t()*6.28;for(let E=0;E<r;E++){let w=m+E/r*6.283+(t()-.5)*.9,A=a*h*(.7+.5*t());y.push({x:p+Math.cos(w)*A,y:g+Math.sin(w)*A*u,r:c*h*(.65+.55*t())})}if(f)for(let E=1;E<y.length;E++){let w=y[E];hs(i,Ls([p+(t()-.5)*30,h*.8],[p,g],[w.x,w.y]),7,2,.4)}let d=y.reduce((E,w)=>E+w.r*w.r,0),x=[];for(let E of y){let w=Math.round(o*E.r*E.r/d),A=.86+t()*.28,_=l+(t()-.5)*.35;for(let v=0;v<w;v++){let M=t()*6.283,L=Math.pow(t(),.55),I=E.x+Math.cos(M)*L*E.r,z=E.y+Math.sin(M)*L*E.r*u,U=t();x.push({x:I,y:z,a:M+(t()-.5)*1.7+.35*Math.sin(M),depth:U,lum:(.3+.58*Math.pow(U,1.15))*A+(t()-.5)*.14,yellow:Math.max(0,Math.min(1,_+(t()-.5)*.5+U*.18-.08))})}}x.sort((E,w)=>E.depth-w.depth);for(let E of x){let w=n*h*(.74+t()*.5),A=E.x+Math.cos(E.a)*w,_=E.y+Math.sin(E.a)*w;A<10||A>h-10||_<10||_>h-10||E.x<10||E.x>h-10||E.y<10||E.y>h-10||zh(i,t,E.x,E.y,E.a,w,w*s*(.85+t()*.3),e,E.lum,E.yellow)}}function Oh(i,t,e,n,s,o,r,a){i.strokeStyle=xe(r,a),i.lineWidth=o,i.beginPath(),i.moveTo(t,e),i.lineTo(t+Math.cos(n)*s,e+Math.sin(n)*s),i.stroke()}function Vd(i,t,e){let n=On,s=(t()-.5)*.05,o=c=>n*(.5+s*Math.sin(c*Math.PI));i.lineCap="round";let r=[];for(let c=.03;c<.9;c+=e?.052:.044)for(let l of[-1,1]){let u=c+(t()-.5)*.03;if(t()<.07)continue;let f=n*(.4*Math.pow(1-u,.75)+.05)*(.72+t()*.45),h=l*(.72+t()*.36-u*.12);r.push({u,ang:h,len:f,layer:t()})}r.sort((c,l)=>c.layer-l.layer),hs(i,[[n*.01,o(0)],[n*.5,o(.5)],[n*.93,o(.93)]],11,3,.4);let a=(c,l,u)=>{for(let f=0;f<c.length-1;f++){let[h,p]=c[f],[g,y]=c[f+1],m=Math.atan2(y-p,g-h),d=Math.hypot(g-h,y-p),x=Math.max(1,Math.round(d/4.2));for(let E=0;E<x;E++){let w=E/x,A=h+(g-h)*w,_=p+(y-p)*w,v=(f+w)/(c.length-1),M=Math.max(0,(v-.62)/.38)*u;for(let L of[-1,1]){let I=m+L*(.5+t()*.75),z=n*(.022+t()*.018)*(1-v*.3);A+Math.cos(I)*z<4||A+Math.cos(I)*z>n-4||_+Math.sin(I)*z<4||_+Math.sin(I)*z>n-4||Oh(i,A,_,I,z,3.1,l*(.72+t()*.55)+M*.22,.2+M*.7+t()*.15)}}}};for(let c of r){let l=n*c.u,u=o(c.u),f=Math.min(n*.975,l+Math.cos(c.ang)*c.len),h=Math.max(n*.03,Math.min(n*.97,u+Math.sin(c.ang)*c.len)),p=[(l+f)/2+c.len*.1,(u+h)/2],g=Ls([l,u],p,[f,h],7);hs(i,g,3.4,1.4,.34),a(g,.34+c.layer*.34,.9);for(let y=2;y<g.length-1;y+=2){let[m,d]=g[y],x=c.ang+(t()<.5?-.8:.8),E=c.len*.28*(.6+t()*.6),w=[Math.min(n*.97,m+Math.cos(x)*E),Math.max(n*.03,Math.min(n*.97,d+Math.sin(x)*E))],A=[[m,d],[(m+w[0])/2+3,(d+w[1])/2],w];a(A,.38+c.layer*.34,1)}}a([[n*.05,o(.05)],[n*.5,o(.5)],[n*.97,o(.97)]],.62,.8)}function By(i,t){let e=On,n=e*.5;hs(i,[[n,e*.99],[n,e*.04]],12,2,.35);for(let s=0;s<74;s++){let o=Math.pow(s/74,.92),r=e*(.97-o*.9),a=e*(.44*(1-o)+.035)*(.65+t()*.5),c=s%2?1:-1,l=[n+c*a,r+a*(.22+t()*.3)],u=Ls([n,r],[n+c*a*.55,r-a*.08],l,7);for(let f=0;f<u.length-1;f++){let[h,p]=u[f],[g,y]=u[f+1],m=Math.atan2(y-p,g-h);for(let d=0;d<4;d++){let x=d/4,E=h+(g-h)*x,w=p+(y-p)*x;for(let A of[-1,1]){let _=m+A*(.6+t()*.8),v=e*(.018+t()*.018),M=f/u.length;Oh(i,E,w,_,v,3,.3+t()*.34+M*.24,.2+M*.4)}}}}}function Gd(i,t,e){let n=On,s=[n*.5,n*.86],o=e?11:9,r=[];for(let a=0;a<o;a++){let c=-Math.PI/2+((a+.5)/o-.5)*3.5+(t()-.5)*.35,l=n*(.16+t()*.2),u=[s[0]+Math.cos(c)*l*1.22,s[1]-n*.12+Math.sin(c)*l*.95];r.push({end:u,a:c,layer:t()})}r.push({end:[n*.5,n*.48],a:-Math.PI/2,layer:.9}),r.push({end:[n*.38,n*.62],a:-2.2,layer:.2}),r.push({end:[n*.64,n*.6],a:-.9,layer:.4}),r.sort((a,c)=>a.layer-c.layer),i.lineCap="round";for(let a of r){let c=[(s[0]+a.end[0])/2,(s[1]+a.end[1])/2+n*.05],l=Ls(s,c,a.end,8);hs(i,l,8,3.5,.42);let u=.34+a.layer*.36;for(let f=0;f<150;f++){let h=.5+Math.pow(t(),.7)*.5,p=Math.min(l.length-2,Math.floor(h*(l.length-1))),g=h*(l.length-1)-p,y=l[p][0]+(l[p+1][0]-l[p][0])*g,m=l[p][1]+(l[p+1][1]-l[p][1])*g,d=a.a+(t()-.5)*(h>.92?3.4:2.5),x=n*(.085+t()*.085),E=y+Math.cos(d)*x,w=m+Math.sin(d)*x;if(E<6||E>n-6||w<6||w>n-6)continue;let A=u*(.7+t()*.6)+(h-.5)*.25;Oh(i,y,m,d,x,2.5,A,.25+t()*.3+(h-.7)*.5)}}}function ky(i,t){let e=On,n=[];for(let s=0;s<17;s++){let o=e*(.14+.72*((s+t())/17)),r=e*(.04+t()*.26+Math.abs(o/e-.5)*.18);n.push({x:o,y:r,len:e*(.38+t()*.34),sway:(t()-.5)*.24,layer:t()})}n.sort((s,o)=>s.layer-o.layer),hs(i,Ls([e*.5,e*.02],[e*.34,e*.06],[e*.14,e*.25]),5,2,.35),hs(i,Ls([e*.5,e*.02],[e*.66,e*.06],[e*.86,e*.25]),5,2,.35);for(let s of n){let o=[s.x+s.sway*e,Math.min(e*.93,s.y+s.len)],r=Ls([s.x,s.y],[s.x+(s.x-e*.5)*.18,s.y+s.len*.4],o,12);hs(i,r,2.4,1,.34);for(let a=1;a<r.length;a++)for(let c=0;c<3;c++){let[l,u]=r[a],f=(a+c)%2?1:-1,h=Math.PI/2+f*(.35+t()*1),p=e*(.04+t()*.024),g=l+(t()-.5)*14,y=u+(t()-.5)*20;g<16||g>e-16||y>e-40||y<10||zh(i,t,g,y,h,p,p*.74,"birch",.42+s.layer*.34+t()*.22,.3+t()*.6)}}}function Hy(i,t){let e=On,n=[e*.5,e*.95],s=9;for(let o=0;o<s;o++){let r=((o+.5)/s-.5)*2.5+(t()-.5)*.25,a=e*(.48+t()*.3),c=[n[0]+Math.sin(r)*a*.45,n[1]-Math.cos(r)*a*.85],l=[n[0]+Math.sin(r)*a*.75,n[1]-Math.cos(r)*a*.72],u=Ls(n,c,l,14);hs(i,u,4,1,.5);let f=.4+t()*.45,h=t();for(let p=2;p<u.length;p++){let g=p/u.length,[y,m]=u[p],d=Math.atan2(m-u[p-1][1],y-u[p-1][0]),x=e*.13*Math.sin(Math.PI*Math.min(.98,g*.92+.06))*(.8+t()*.35);for(let E of[-1,1]){let w=d+E*(.95+t()*.2),A=y+Math.cos(w)*x,_=m+Math.sin(w)*x;A<8||A>e-8||_<8||_>e-8||zh(i,t,y,m,w,x,x*.3,"oak",f*(.85+t()*.3),h)}}}}function Vy(i,t){let e=On;i.fillStyle=xe(.52),i.fillRect(0,0,e,e);for(let n=0;n<900;n++){let s=t()*e,o=t()*e;i.strokeStyle=xe(.25+t()*.65,0,0,.75),i.lineWidth=2+t()*8,i.beginPath(),i.moveTo(s,o),i.lineTo(s+(t()-.5)*18,o+20+t()*90),i.stroke()}}function Wd(){let i=On*Bi,{ctx:t}=zl(i,i),e=[o=>lo(t,o,{shape:"oak",leaf:.118,aspect:.62,count:235,blobs:6,spread:.24,blobR:.15,yellowBias:.32}),o=>lo(t,o,{shape:"oak",leaf:.112,aspect:.6,count:175,blobs:7,spread:.27,blobR:.12,yellowBias:.46}),o=>lo(t,o,{shape:"oval",leaf:.092,aspect:.64,count:290,blobs:7,spread:.24,blobR:.14,yellowBias:.4}),o=>Vd(t,o,0),o=>Vd(t,o,1),o=>Gd(t,o,0),o=>Gd(t,o,1),o=>lo(t,o,{shape:"delta",leaf:.074,aspect:.82,count:330,blobs:6,spread:.23,blobR:.14,yellowBias:.45,squash:1.2}),o=>ky(t,o),o=>lo(t,o,{shape:"oval",leaf:.066,aspect:.62,count:470,blobs:8,spread:.25,blobR:.13,yellowBias:.34}),o=>lo(t,o,{shape:"delta",leaf:.062,aspect:.7,count:390,blobs:8,spread:.27,blobR:.12,yellowBias:.55}),o=>Hy(t,o),o=>By(t,o),o=>lo(t,o,{shape:"oval",leaf:.075,aspect:.7,count:520,blobs:7,spread:.23,blobR:.17,yellowBias:.38,twigs:!1}),o=>Vy(t,o)],n=[];e.forEach((o,r)=>{let a=r%Bi*On,c=Math.floor(r/Bi)*On;n.push({x:a,y:c,w:On,h:On}),t.save(),t.beginPath(),t.rect(a,c,On,On),t.clip(),t.translate(a,c),o(zn(1e3+r*77)),t.restore()});let s=Ol(t,i,i);return aa(s,i,i,n,{levels:7,cutoff:.45,anisotropy:4})}function ca(i,t,e){let n=zn(i),s=new Float32Array(t*e);for(let o=0;o<s.length;o++)s[o]=n();return(o,r)=>{let a=Math.floor(o),c=Math.floor(r),l=o-a,u=r-c,f=(a%t+t)%t,h=(c%e+e)%e,p=(f+1)%t,g=(h+1)%e,y=l*l*(3-2*l),m=u*u*(3-2*u),d=s[h*t+f],x=s[h*t+p],E=s[g*t+f],w=s[g*t+p];return d+(x-d)*y+(E-d)*m+(d-x-E+w)*y*m}}function Xd(){let n=new Uint8Array(4194304),s=ca(5,16,16),o=ca(9,32,64),r=ca(13,64,256),a=ca(21,8,32),c=ca(23,12,24),l=zn(41),u=(d,x,E)=>{let w=zn(E),A=[];for(let _=0;_<x;_++)for(let v=0;v<d;v++)A.push([w(),w(),w()]);return(_,v)=>{let M=_*d,L=v*x,I=Math.floor(M),z=Math.floor(L),U=9,V=9,O=0;for(let D=-1;D<=1;D++)for(let R=-1;R<=1;R++){let P=(I+R+d*4)%d,F=(z+D+x*4)%x,B=A[F*d+P],b=I+R+B[0]-M,S=(z+D+B[1]-L)*.7,C=Math.hypot(b,S);C<U?(V=U,U=C,O=B[2]):C<V&&(V=C)}return[V-U,O]}},f=u(8,9,3),h=u(10,40,7),p=[];for(let d=0;d<240;d++)p.push({x:l()*256,y:l()*1024,w:6+l()*34,h:1.5+l()*4});let g=[];for(let d=0;d<13;d++)g.push({x:l()*256,y:l()*1024,w:16+l()*46,h:18+l()*60});let y=(d,x,E)=>{let w=Math.abs(d-x)%E;return w>E/2?E-w:w};for(let d=0;d<1024;d++){let x=d/1024;for(let E=0;E<1024;E++){let w=E/256|0,A=E%256,_=A/256,v=.6,M=0;if(w===0){let I=(s(_*16,x*16)-.5)*2.6+(a(_*8,x*32)-.5)*.9,z=Math.abs(o(_*11+I,x*9)-.5)*2,U=Math.abs(r(_*30+I*1.7,x*34)-.5)*2;v=.24+Math.pow(Math.min(1,z*2.1),.7)*.46+U*.2+(r(_*64,x*200)-.5)*.24}else if(w===1){let[I,z]=f(_+(s(_*16,x*16)-.5)*.16,x+(a(_*8,x*32)-.5)*.05),U=Math.min(1,I*2.4),V=(o(_*22,x*52)-.5)*.34+(r(_*52,x*150)-.5)*.24;v=.36+U*(.3+z*.24)+V}else if(w===2){v=.86+(o(_*32,x*64)-.5)*.16+(a(_*8,x*32)-.5)*.18;for(let I of p)if(!(Math.abs(d-I.y)>I.h)&&y(A,I.x,256)<I.w*.5*(1-Math.abs(d-I.y)/I.h)){M=.75,v*=.45;break}for(let I of g){let z=y(A,I.x,256)/I.w,U=y(d,I.y,1024)/I.h;if(z*z+U*U<.25+c(_*12,x*24)*.7){M=1,v=.16+r(_*64,x*256)*.2;break}}}else{let[I,z]=h(_,x);v=.3+Math.min(1,I*3)*(.35+z*.35)+(r(_*64,x*256)-.5)*.24}let L=(d*1024+E)*4;n[L]=Math.max(0,Math.min(255,v*255)),n[L+1]=M*255,n[L+2]=0,n[L+3]=255}}let m=aa(n,1024,1024,[{x:0,y:0,w:1024,h:1024}],{levels:8,anisotropy:4});return m.wrapT=hi,m}var Ut=(i=0,t=0,e=0)=>new it(i,t,e),Qn=Ut(0,1,0),Ns=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.data=[],this.col=[],this.idx=[],this.n=0}vert(t,e,n,s,o,r){return this.pos.push(t.x,t.y,t.z),this.nor.push(e.x,e.y,e.z),this.uv.push(n,s),this.data.push(o[0],o[1],o[2],o[3]),this.col.push(r[0],r[1],r[2]),this.n++}tri(t,e,n){this.idx.push(t,e,n)}build(){let t=new we;return t.setAttribute("position",new re(this.pos,3)),t.setAttribute("normal",new re(this.nor,3)),t.setAttribute("uv",new re(this.uv,2)),t.setAttribute("aData",new re(this.data,4)),t.setAttribute("aColor",new re(this.col,3)),t.setIndex(this.n>65535?new js(this.idx,1):new Js(this.idx,1)),t}get triangles(){return this.idx.length/3}},la=Ut(),qd=Ut(),kl=Ut(),Bl=Ut();function ua(i,t,e,n,s){let{pts:o,radii:r}=t,a=null,c=0,l=[],u=Fl(ve.BARK),f=Math.max(.9,Math.PI*2*(r[0]*.8)*4);for(let h=0;h<o.length;h++){la.copy(o[Math.min(o.length-1,h+1)]).sub(o[Math.max(0,h-1)]).normalize(),a||(a=Ut(1,0,0),Math.abs(la.x)>.9&&a.set(0,0,1)),a.addScaledVector(la,-a.dot(la)).normalize();let p=Ut().crossVectors(la,a).normalize();h>0&&(c+=o[h].distanceTo(o[h-1]));let g=[],y=n.color(o[h].y,t),m=n.ao?n.ao(o[h].y,t):1;for(let d=0;d<=e;d++){let x=d/e*Math.PI*2,E=Ut().addScaledVector(a,Math.cos(x)).addScaledVector(p,Math.sin(x)),w=Ut().copy(o[h]).addScaledVector(E,r[h]),A,_;s?(A=u[0]+(u[2]-u[0])*(d/e)*.5,_=u[1]+(u[3]-u[1])*Math.min(1,c/14)):(A=(t.strip??n.strip)*.25+d/e*.25,_=c/f),g.push(i.vert(w,E,A,_,[m,0,0,1],y))}l.push(g)}for(let h=0;h<l.length-1;h++)for(let p=0;p<e;p++){let g=l[h][p],y=l[h][p+1],m=l[h+1][p],d=l[h+1][p+1];i.tri(g,y,m),i.tri(y,d,m)}}function Gy(i,t,e,n,s=Ut()){return qd.set((i.x-t.c.x)/t.r.x,(i.y-t.c.y)/t.r.y,(i.z-t.c.z)/t.r.z).normalize(),s.copy(qd).multiplyScalar(t.outer??.62),e&&(kl.copy(i).sub(e).normalize(),s.addScaledVector(kl,.5)),Bl.copy(n),Bl.dot(s)<0&&Bl.negate(),s.addScaledVector(Bl,.22),s.y+=.12,s.normalize()}function Wy(i,t,e){let n=Math.hypot((i.x-t.c.x)/t.r.x,(i.y-t.c.y)/t.r.y,(i.z-t.c.z)/t.r.z),s=Ds(.22,1.02,n),o=Ds(t.c.y-t.r.y,t.c.y+t.r.y*.6,i.y),r=(.2+.8*s)*(.55+.45*o);return e&&(kl.copy(i).sub(e).normalize(),r*=.74+.26*(kl.y*.5+.5)),[Math.min(1,r*1.12),Ds(.55,1,n)]}var Ds=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function Yd(i,t,e,n=1,s=!1){let{c:o,r,u:a,cell:c}=t,l=t.w*n,u=t.h*n,f=Fl(c),h=Ut().crossVectors(r,a).normalize(),p=[[-1,-1],[1,-1],[1,1],[-1,1]],g=[],y=t.col,m=(x,E,w)=>{let A=Ut().copy(o).addScaledVector(r,x*l*.5).addScaledVector(a,E*u*.5).addScaledVector(h,w),_=Gy(A,e,t.clump,h),[v,M]=Wy(A,e,t.clump),L=f[0]+(f[2]-f[0])*(x*.5+.5),I=f[1]+(f[3]-f[1])*(.5-E*.5);return i.vert(A,_,L,I,[v*(t.ao??1),t.flutter??.55+.45*Math.abs(x*E),M,0],y)};for(let[x,E]of p)g.push(m(x,E,0));let d=s?0:(t.cup??.17)*Math.min(l,u);if(d===0)i.tri(g[0],g[1],g[2]),i.tri(g[0],g[2],g[3]);else{let x=m(0,0,d);for(let E=0;E<4;E++)i.tri(g[E],g[(E+1)%4],x)}}function Zd(i,t,e,n,s=1){let o=Fl(t.cell),r=Ut().crossVectors(Qn,t.dir).normalize(),a=[];for(let c=0;c<=n;c++){let l=c/n,u=Ut().copy(t.base).addScaledVector(t.dir,t.len*l);u.y+=t.len*(-t.droop*Math.sin(l*Math.PI*.62)+t.lift*l*l*l);let f=[];for(let h=-1;h<=1;h++){let p=Ut().copy(u).addScaledVector(r,h*t.width*.5*s);p.y-=Math.abs(h)*t.width*t.roof*s;let g=Ut(p.x,0,p.z).normalize(),y=Ut().copy(g).multiplyScalar(.75).addScaledVector(Qn,.62).addScaledVector(r,h*.5).normalize(),m=Math.hypot(p.x/e.r.x,p.z/e.r.z),d=1-Math.max(0,Math.min(1,(p.y-e.c.y+e.r.y)/(e.r.y*2))),x=Ds(.05,.85,m/Math.max(.18,d)),E=Ds(0,e.r.y*1.4,p.y),w=(.24+.76*(.35*x+.65*l))*(.6+.4*E)*(h===0?.86:1),A=o[0]+(o[2]-o[0])*l,_=o[1]+(o[3]-o[1])*(.5+h*.5);f.push(i.vert(p,y,A,_,[w,l*.7,Ds(.5,1,l),0],t.col))}a.push(f)}for(let c=0;c<n;c++)for(let l=0;l<2;l++){let u=a[c][l],f=a[c][l+1],h=a[c+1][l],p=a[c+1][l+1];i.tri(u,h,f),i.tri(f,h,p)}}function Hh(i,t,e,n,s){let o=[1,s,0,0],r=i.vert(t,Qn,0,0,o,n),a=e.map(c=>i.vert(c,Qn,0,0,o,n));for(let c=0;c<a.length;c++)i.tri(r,a[c],a[(c+1)%a.length])}function Fh(i,t,e,n,s){let{c:o,r,u:a}=t,c=[],l=s()*6.283;for(let u=0;u<e;u++){let f=l+u/e*Math.PI*2,h=(u%2?.42+s()*.16:.84+s()*.26)*n;c.push(Ut().copy(o).addScaledVector(r,Math.cos(f)*h*t.w*.5).addScaledVector(a,Math.sin(f)*h*t.h*.5))}Hh(i,o.clone(),c,t.col,.6)}function Bh(i,t,e){let n=(o,r)=>Ut().copy(t.c).addScaledVector(t.r,o*t.w*.5).addScaledVector(t.u,r*t.h*.5),s=[n(0,1)];for(let o of[-1,1]){let a=[.45,-.1,-.62,-.95].map((c,l)=>{let u=(1-(c+1)/2)*.82+.06;return[n(o*u*(.8+e()*.3),c),n(o*u*.45,c-.16)]}).flat();s.push(...o<0?a:a.reverse())}Hh(i,n(0,-.35),s,t.col,.1)}function kh(i,t,e,n){let s=Ut().crossVectors(Qn,t.dir).normalize(),o=(c,l)=>{let u=Ut().copy(t.base).addScaledVector(t.dir,t.len*c).addScaledVector(s,l*t.width*.5*n);return u.y+=t.len*(-t.droop*Math.sin(c*Math.PI*.62)+t.lift*c*c*c)-Math.abs(l)*t.width*t.roof*n,u},r=e>2?[[.2,.82],[.34,.34],[.52,.84],[.66,.28],[.8,.56]]:[[.4,.84]],a=[o(0,0)];for(let[c,l]of r)a.push(o(c,l));a.push(o(1.02,0));for(let c=r.length-1;c>=0;c--)a.push(o(r[c][0],-r[c][1]));Hh(i,o(.46,0),a,t.col,.5)}function Xy(i,t){let n=new Float32Array(11);for(let a of i)for(let c=0;c<a.pos.length;c+=3){let l=a.pos[c+1],u=Math.max(0,Math.min(10,Math.floor(l/t*11)));n[u]=Math.max(n[u],Math.abs(a.pos[c]))}let s=[],o=[];for(let a=0;a<=11;a++){let c=a/11*t,l=a===11?.05:(n[a]*.8+(a>0?n[a-1]:n[a])*.1)*(a%2?1:.84);if(s.push(-l,c,0,l,c,0),a<11){let u=a*2;o.push(u,u+1,u+2,u+1,u+3,u+2)}}let r=new we;return r.setAttribute("position",new re(s,3)),r.setIndex(o),r}var Us=class{constructor(t){this.rand=zn(t),this.tubes=[],this.cards=[],this.midCards=[],this.sprays=[],this.midSprays=[]}range(t,e){return t+(e-t)*this.rand()}pick(t){return t[Math.floor(this.rand()*t.length)]}unit(t=Ut()){let e=this.range(-1,1),n=this.range(0,Math.PI*2),s=Math.sqrt(1-e*e);return t.set(s*Math.cos(n),e,s*Math.sin(n))}jitterColor(){return[this.range(-1,1),this.range(-1,1),this.rand()]}limb(t,e,n,s,o,{segments:r=4,pull:a=Qn,strength:c=.18,wander:l=.14,level:u=1,strip:f}={}){let h=[t.clone()],p=[s],g=e.clone().normalize(),y=t.clone();for(let d=1;d<=r;d++)g.addScaledVector(a,c).addScaledVector(this.unit(),l).normalize(),y.addScaledVector(g,n/r),h.push(y.clone()),p.push(s+(o-s)*(d/r));let m={pts:h,radii:p,level:u,strip:f};return this.tubes.push(m),m}pointOn(t,e,n=Ut()){let s=e*(t.pts.length-1),o=Math.min(t.pts.length-2,Math.floor(s));return n.copy(t.pts[o]).lerp(t.pts[o+1],s-o)}radiusOn(t,e){let n=e*(t.radii.length-1),s=Math.min(t.radii.length-2,Math.floor(n));return t.radii[s]+(t.radii[s+1]-t.radii[s])*(n-s)}clump(t,e,{count:n,size:s,cells:o,crown:r,flat:a=1,upBias:c=0,hang:l=!1,upright:u=!1,aspect:f=1,midCount:h=3,midSize:p=1.55,midCells:g}){let y=this.jitterColor(),m=Ut().copy(t).sub(r.c);m.x/=r.r.x,m.y/=r.r.y,m.z/=r.r.z,m.normalize();let d=(x,E,w,A,_)=>{for(let v=0;v<E;v++){let M=this.unit();M.dot(m)<-.25&&this.rand()<.6&&M.negate();let L=(.32+.68*Math.sqrt(this.rand()))*_,I=Ut(M.x*e*L,M.y*e*L*a,M.z*e*L).add(t),z=Ut().copy(M).multiplyScalar(.9).addScaledVector(m,.55).addScaledVector(this.unit(),.75);z.y+=c,z.normalize();let U,V;if(l||u){let R=u?.32:.12;U=Ut(this.range(-R,R),1,this.range(-R,R)).normalize(),z.y*=.25,z.normalize(),V=Ut().crossVectors(U,z).normalize()}else{let R=c>.5?Ut().copy(M).addScaledVector(Qn,.8):this.unit().addScaledVector(Qn,.7);V=Ut().crossVectors(R.normalize(),z),V.lengthSq()<1e-4&&V.set(1,0,0),V.normalize(),U=Ut().crossVectors(z,V).normalize()}let O=s*w*this.range(.82,1.2),D=[y[0]+this.range(-.35,.35),y[1]+this.range(-.35,.35),this.rand()];x.push({c:I,r:V,u:U,w:O,h:O*f,cell:this.pick(A),clump:t,col:D,flutter:void 0})}};d(this.cards,n,1,o,1),d(this.midCards,h,p,g||o,.55)}},Qo={OAK:0,PINE:1,BIRCH:2,SPRUCE:3},Hl=(i,t,e)=>()=>[i,t,e];function $d(i,t){let e=new Us(i),n=t===0,s={c:Ut(0,n?7.3:8.3,0),r:n?Ut(6.1,4.9,5.9):Ut(4.6,6.1,4.6)},o=n?2.5:2.9,r=Ut(e.range(-.12,.12),0,e.range(-.12,.12)),a=e.limb(Ut(0,0,0),Ut(r.x,1,r.z),o,n?.45:.37,n?.34:.3,{segments:4,strength:.4,wander:.05,level:0});a.radii[0]*=1.55,a.radii[1]*=1.06;let c=a.pts[a.pts.length-1],l=n?7:6,u=[],f=m=>{let d=Ut((m.x-s.c.x)/s.r.x,(m.y-s.c.y)/s.r.y,(m.z-s.c.z)/s.r.z),x=d.length();return x>.86&&(d.multiplyScalar(.86/x),m.set(s.c.x+d.x*s.r.x,s.c.y+d.y*s.r.y,s.c.z+d.z*s.r.z)),m},h=e.range(0,6.28);for(let m=0;m<l;m++){let d=h+m*2.39996+e.range(-.3,.3),x=n?e.range(.14,.95):e.range(.45,1.15),E=Ut(Math.cos(d)*Math.cos(x),Math.sin(x),Math.sin(d)*Math.cos(x)),w=e.pointOn(a,e.range(.78,1)),A=n?e.range(3.6,5.4):e.range(3,4.6),_=e.limb(w,E,A,.2,.07,{segments:4,strength:.16,wander:.2,level:1});u.push(f(_.pts[_.pts.length-1].clone()));for(let v=0;v<3;v++){let M=.42+v*.24+e.range(-.08,.08),L=e.pointOn(_,Math.min(1,M)),I=Ut().copy(E).addScaledVector(e.unit(),.8).addScaledVector(Qn,.35).normalize(),z=e.limb(L,I,e.range(1.4,2.4),e.radiusOn(_,Math.min(1,M))*.66,.025,{segments:3,strength:.18,wander:.22,level:2});u.push(f(z.pts[z.pts.length-1].clone()))}}let p=e.limb(c,Ut(e.range(-.2,.2),1,e.range(-.2,.2)),n?5.2:7.6,.25,.05,{segments:5,strength:.25,wander:.14,level:1});u.push(f(p.pts[5].clone()),f(p.pts[3].clone().add(Ut(e.range(-1.5,1.5),.4,e.range(-1.5,1.5)))));let g=n?19:23;for(let m=0;m<g;m++){let d=.96-(m+.5)/g*1.7,x=Math.sqrt(Math.max(0,1-d*d)),E=m*2.39996+h,w=e.range(.66,.86);u.push(Ut(s.c.x+Math.cos(E)*x*s.r.x*w,s.c.y+d*s.r.y*w,s.c.z+Math.sin(E)*x*s.r.z*w))}let y=[];for(let m of u){if(y.some(x=>x.distanceTo(m)<1))continue;y.push(m);let d=e.range(1.08,1.6)*(n?1.03:.95);e.clump(m,d,{count:Math.round(14*(d/1.25)),size:n?1.16:1.06,crown:s,cells:n?[ve.OAK_A,ve.OAK_A,ve.OAK_B]:[ve.BEECH,ve.BEECH,ve.OAK_B],midCount:5,midSize:1.46,midCells:n?[ve.OAK_A,ve.DENSE,ve.OAK_B]:[ve.BEECH,ve.DENSE]})}for(let m=0;m<9;m++){let d=m*2.39996,x=Ut(s.c.x+Math.cos(d)*s.r.x*.28,s.c.y+(m/8-.5)*s.r.y*.9,s.c.z+Math.sin(d)*s.r.z*.28),E=Ut(Math.cos(d+1.3),e.range(-.3,.3),Math.sin(d+1.3)).normalize(),w=Ut(e.range(-.3,.3),1,e.range(-.3,.3)).normalize();E.addScaledVector(w,-E.dot(w)).normalize();let A={c:x,r:E,u:w,w:s.r.x*.62,h:s.r.y*.58,cell:ve.DENSE,clump:x,col:e.jitterColor(),cup:.2,ao:.62,flutter:.3};e.cards.push(A),e.midCards.push({...A,w:A.w*1.12,h:A.h*1.12})}return{g:e,crown:s,bark:{strip:Qo.OAK,color:Hl(.105,.088,.066),ao:m=>m>o+1.2?.4:.85}}}function Kd(i,t){let e=new Us(i),n=t?18.5:16.5,s=t?2.55:3.25,o=t?2.1:1.25,r={c:Ut(0,n*.5,0),r:Ut(s,n*.5,s)};e.limb(Ut(0,0,0),Qn,n-.4,t?.27:.32,.025,{segments:7,strength:.4,wander:.012,level:0}).radii[0]*=1.35;let a=[ve.SPRUCE_A,ve.SPRUCE_B],c=o,l=0;for(;c<n-1.05;){let f=(c-o)/(n-o),h=f>.82?4:5,p=e.range(0,6.28);for(let g=0;g<h;g++){if(t&&e.rand()<.16&&f<.7)continue;let y=p+g/h*6.283+e.range(-.35,.35),m=(s*Math.pow(1-f,.8)+.46)*e.range(.72,1.16),d=-.2+f*.72+e.range(-.14,.14),x=Ut(Math.cos(y)*Math.cos(d),Math.sin(d),Math.sin(y)*Math.cos(d)),E=Ut(Math.cos(y)*.08,c+e.range(-.2,.2),Math.sin(y)*.08),w=e.jitterColor(),A={base:E,dir:x,len:m,width:m*e.range(.62,.86)+.16,droop:e.range(.1,.26)*(1-f*.6),lift:e.range(.04,.2),roof:e.range(.14,.27),cell:e.pick(a),col:w};if(e.sprays.push(A),l%2===0&&e.midSprays.push(A),m>.9){let _=Ut().copy(E).addScaledVector(x,m*.55);_.y-=m*.16+.12;let v=Ut(x.x,x.y*.4,x.z).normalize();e.cards.push({c:_,r:v,u:Qn.clone(),w:m*.82,h:m*.4+.2,cell:e.pick(a),clump:Ut(0,_.y,0),col:w,cup:0,ao:.72})}l++}c+=e.range(.4,.56)*(1-f*.28)}let u=(f,h,p,g,y,m)=>{for(let d=0;d<y;d++){let x=d/y*Math.PI+e.range(-.15,.15);f.push({c:Ut(0,(h+p)/2,0),r:Ut(Math.cos(x),0,Math.sin(x)),u:Qn.clone(),w:g,h:p-h,cell:ve.SPRUCE_TOP,clump:Ut(0,(h+p)/2,0),col:e.jitterColor(),cup:0,ao:m,flutter:.15})}};return u(e.cards,n-3.1,n+.25,1.75,3,1),u(e.cards,o+.4,n-1.8,s*1.15,3,.45),u(e.midCards,n-3.6,n+.3,2.1,2,1),u(e.midCards,o-.2,n-1.2,s*1.65,3,.62),{g:e,crown:r,conifer:!0,bark:{strip:Qo.SPRUCE,color:Hl(.12,.085,.062),ao:()=>.6}}}function Jd(i,t){let e=new Us(i),n=t?13.5:16.2,s=t?4.6:8.6,o={c:Ut(0,(s+n)*.5+.7,0),r:Ut(t?3.4:4.1,(n-s)*.66,t?3.4:4.1),outer:.42},r=e.limb(Ut(0,0,0),Ut(e.range(-.07,.07),1,e.range(-.07,.07)),n-.9,t?.25:.31,.07,{segments:8,strength:.22,wander:.045,level:0});r.radii[0]*=1.4;for(let h=0;h<5;h++){let p=e.range(.3,s/n),g=e.range(0,6.28);e.limb(e.pointOn(r,p),Ut(Math.cos(g),e.range(-.15,.25),Math.sin(g)),e.range(.35,1.1),.045,.012,{segments:2,strength:.02,wander:.25,level:2})}let a=(h,p)=>{let g=e.range(1,1.38)*p;e.clump(h,g,{count:Math.round(22*p),size:1.02*Math.min(1.1,p+.1),crown:o,flat:.46,upBias:.85,cells:[ve.PINE_A,ve.PINE_B],midCount:8,midSize:1.3})},c=t?12:10,l=e.range(0,6.28);for(let h=0;h<c;h++){let p=(h+e.range(.1,.9))/c,g=s+p*(n-s-1.8),y=Math.min(.97,g/(n-.9)),m=l+h*2.39996+e.range(-.4,.4),d=e.range(-.02,.5)+p*.35,x=(t?2.7:3.4)*(1-.55*p*p)*e.range(.7,1.2),E=e.limb(e.pointOn(r,y),Ut(Math.cos(m)*Math.cos(d),Math.sin(d),Math.sin(m)*Math.cos(d)),x,.11,.03,{segments:4,strength:.13,wander:.26,level:1});a(E.pts[4].clone().add(Ut(0,.22,0)),1),e.rand()<.75&&a(e.pointOn(E,.6).add(Ut(e.range(-.5,.5),.42,e.range(-.5,.5))),.78)}let u=r.pts[r.pts.length-1];a(u.clone().add(Ut(0,.55,0)),1.08),a(u.clone().add(Ut(e.range(-1.1,1.1),-.35,e.range(-1.1,1.1))),.85),a(u.clone().add(Ut(e.range(-1.2,1.2),-.8,e.range(-1.2,1.2))),.8);let f=h=>{let p=Ds(n*.22,n*.56,h);return[.11+.3*p,.082+.065*p,.064-.024*p]};return{g:e,crown:o,bark:{strip:Qo.PINE,color:f,ao:h=>h>s+1.5?.62:1}}}function qy(i){let t=new Us(i),e=19.5,n={c:Ut(0,e*.54,0),r:Ut(1.75,e*.48,1.75),outer:.8},s=t.limb(Ut(0,0,0),Qn,e-1.8,.33,.04,{segments:7,strength:.4,wander:.02,level:0});s.radii[0]*=1.45;let o=a=>{let c=Math.max(0,Math.min(1,(a-.9)/(e-.7)));return 1.72*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(c,.68))),.55)};for(let a=0;a<18;a++){let c=t.range(.1,.78),l=t.range(0,6.28);t.limb(t.pointOn(s,c),Ut(Math.cos(l)*.36,1,Math.sin(l)*.36),t.range(2.2,4.2),.085,.018,{segments:3,strength:.3,wander:.07,level:2})}let r=74;for(let a=0;a<r;a++){let l=1.7+(a+t.range(.1,.9))/r*(e-2.4),u=a*2.39996+t.range(-.5,.5),f=o(l),h=f*t.range(.3,.7),p=Ut(Math.cos(u)*h,l,Math.sin(u)*h),g=Math.max(.36,Math.min(.78,f*.5))*t.range(.85,1.15);t.clump(p,g,{count:8,size:.7,aspect:1.45,upright:!0,crown:n,flat:1.5,cells:[ve.POPLAR,ve.POPLAR,ve.BEECH],midCount:3,midSize:1.55,midCells:[ve.POPLAR,ve.DENSE]})}return t.clump(Ut(0,e-.35,0),.4,{count:8,size:.55,aspect:1.7,upright:!0,crown:n,flat:2.2,cells:[ve.POPLAR],midCount:3,midSize:1.4}),{g:t,crown:n,bark:{strip:Qo.OAK,color:Hl(.15,.12,.085),ao:()=>.55}}}function Yy(i){let t=new Us(i),e=14.2,n={c:Ut(0,9.4,0),r:Ut(3.35,4.9,3.35)},s=t.range(0,6.28),o=t.limb(Ut(0,0,0),Ut(Math.cos(s)*.34,1,Math.sin(s)*.34),e-1.6,.19,.018,{segments:9,strength:.13,wander:.17,level:0});o.radii[0]*=1.45,o.radii[1]*=1.1;let r=t.limb(Ut(0,.2,0),Ut(-Math.cos(s)*.34,1,-Math.sin(s)*.34),e*.62,.12,.018,{segments:6,strength:.2,wander:.14,level:1}),a=(u,f,h)=>t.clump(u,f,{count:h,size:.82,aspect:1.45,crown:n,flat:1.15,hang:!0,cells:[ve.BIRCH,ve.BIRCH,ve.BIRCH,ve.BUSH_B],midCount:4,midSize:1.38}),c=t.range(0,6.28);for(let u=0;u<20;u++){let f=(u+t.range(.1,.9))/20,h=.34+f*.62,p=c+u*2.39996+t.range(-.4,.4),g=t.range(.4,.95),y=(2.9-1.5*f)*t.range(.75,1.2),m=t.limb(t.pointOn(o,h),Ut(Math.cos(p)*Math.cos(g),Math.sin(g),Math.sin(p)*Math.cos(g)),y,.06,.012,{segments:4,pull:Ut(0,-1,0),strength:.17,wander:.2,level:2});a(m.pts[4].clone().add(Ut(0,-.35,0)),t.range(.7,.98),10),f<.75&&a(t.pointOn(m,.55).add(Ut(t.range(-.4,.4),-.2,t.range(-.4,.4))),t.range(.55,.8),6)}a(o.pts[9].clone().add(Ut(0,.55,0)),.85,12),a(o.pts[8].clone().add(Ut(.5,.1,-.3)),.75,9),a(r.pts[6].clone().add(Ut(0,.2,0)),.8,11),a(r.pts[4].clone().add(Ut(t.range(-.5,.5),.1,t.range(-.5,.5))),.7,8);for(let u=0;u<9;u++){let f=t.pointOn(o,.48+u/9*.5),h=u*2.39996;a(f.add(Ut(Math.cos(h)*t.range(.25,.75),t.range(-.3,.2),Math.sin(h)*t.range(.25,.75))),t.range(.55,.82),7)}let l=(u,f)=>{if(f.level>=2)return[.075,.05,.036];if(u<1.5)return[.075,.062,.048];if(Math.sin(u*3.9+f.radii[0]*40)+Math.sin(u*1.65+1.3)>.85)return[.1,.086,.07];let p=Ds(e*.5,e*.82,u),g=1-.14*Math.max(0,Math.sin(u*7.3));return[(.25-.16*p)*g,(.23-.16*p)*g,(.19-.14*p)*g]};return{g:t,crown:n,bark:{strip:Qo.BIRCH,color:l,ao:u=>u>e*.34?.46:.72}}}function jd(i,t){let e=new Us(i),n=t===1,s=n?1.85:1.65,o=n?1.75:2.7,r={c:Ut(0,o*.42,0),r:Ut(s,o*.62,s)};for(let c=0;c<6;c++){let l=e.range(0,6.28);e.limb(Ut(Math.cos(l)*.2,0,Math.sin(l)*.2),Ut(Math.cos(l)*.55,1,Math.sin(l)*.55),o*e.range(.55,.85),.06,.012,{segments:3,strength:.1,wander:.22,level:1})}let a=n?15:17;for(let c=0;c<a;c++){let l=(c+.5)/a,u=c*2.39996+e.range(-.4,.4),f=Math.sqrt(l)*s*e.range(.62,.86),h=Math.max(.38,o*(.88-.62*l)*e.range(.82,1.12)),p=Ut(Math.cos(u)*f,h,Math.sin(u)*f);e.clump(p,e.range(.5,.78),{count:13,size:n?.72:.64,crown:r,flat:.85,cells:n?[ve.BRACKEN,ve.BRACKEN,ve.BUSH_B]:[ve.BUSH_A,ve.BUSH_A,ve.BUSH_B],midCount:2,midSize:1.85})}return{g:e,crown:r,bark:{strip:Qo.OAK,color:Hl(.09,.065,.04),ao:()=>.45}}}var Qd=[{name:"spruceA",grow:()=>Kd(311,0)},{name:"spruceB",grow:()=>Kd(927,1)},{name:"pineA",grow:()=>Jd(451,0)},{name:"pineB",grow:()=>Jd(188,1)},{name:"oak",grow:()=>$d(73,0)},{name:"beech",grow:()=>$d(1204,1)},{name:"poplar",grow:()=>qy(52)},{name:"birch",grow:()=>Yy(634)},{name:"bush",grow:()=>jd(815,0)},{name:"bracken",grow:()=>jd(266,1)}],Zy=(i,t)=>i===0?10:i===1?6:t>.05?4:3;function tp(i){let{g:t,crown:e,bark:n,conifer:s}=i.grow(),o=new Ns,r=new Ns;for(let d of t.tubes)ua(o,d,Zy(d.level,d.radii[0]),n,!1);for(let d of t.cards)Yd(r,d,e);for(let d of t.sprays)Zd(r,d,e,3);let a=new Ns;for(let d of t.tubes){if(d.level>1)continue;let x=d.level===0?d:{pts:[d.pts[0],d.pts[d.pts.length>>1],d.pts[d.pts.length-1]],radii:[d.radii[0],d.radii[d.radii.length>>1],d.radii[d.radii.length-1]],level:1};s&&d.level>0||ua(a,x,d.level===0?5:3,n,!0)}for(let d of t.midCards)Yd(a,d,e,1,!0);for(let d of t.midSprays)Zd(a,d,e,1,1.45);let c=zn(99),l=new Ns,u=new Ns;for(let d of t.tubes)d.level>1||(ua(l,d,d.level===0?5:3,n,!0),d.level===0&&ua(u,{pts:[d.pts[0],d.pts[d.pts.length-1]],radii:[d.radii[0]*.8,d.radii[d.radii.length-1]],level:0},3,n,!0));for(let d=0;d<t.cards.length;d+=2){let x=t.cards[d];x.cell===ve.SPRUCE_TOP?Bh(l,x,c):Fh(l,x,8,1.08,c)}for(let d of t.sprays)kh(l,d,5,1);for(let d=0;d<t.midCards.length;d++){let x=t.midCards[d];x.cell===ve.SPRUCE_TOP?Bh(u,x,c):d%2===0&&Fh(u,x,6,1.2,c)}for(let d of t.midSprays)kh(u,d,1,1.3);let f=new Ns,h=t.tubes[0],p=h.pts[0].clone().lerp(h.pts[h.pts.length-1],.14);ua(f,{pts:[h.pts[0],p],radii:[h.radii[0]*.8,h.radii[0]*.5],level:0},3,n,!0);for(let d=0,x=0;d<t.midCards.length;d++){let E=t.midCards[d];E.cell===ve.SPRUCE_TOP?Bh(f,E,c):x++%4===0&&Fh(f,E,6,1.6,c)}for(let d=0;d<t.midSprays.length;d+=2)kh(f,t.midSprays[d],1,1.8);let g={wood:o.build(),leaf:r.build(),mid:a.build(),caster:l.build(),casterFar:u.build(),casterCoarse:f.build()},y=0,m=0;for(let d of[r,o])for(let x=0;x<d.pos.length;x+=3)y=Math.max(y,d.pos[x+1]),m=Math.max(m,Math.hypot(d.pos[x],d.pos[x+2]));return g.silhouette=Xy([r,o],y),{name:i.name,geometries:g,height:y,radius:m,triangles:{near:o.triangles+r.triangles,mid:a.triangles,caster:l.triangles,casterFar:u.triangles}}}var Vh=[{pairs:[[.011,.026,.017],[.034,.061,.031],[.016,.032,.015],[.052,.076,.029],[.025,.038,.012],[.071,.085,.027],[.044,.032,.012],[.11,.076,.026]],autumn:.02,bark:[.07,.052,.038]},{pairs:[[.013,.029,.021],[.042,.069,.043],[.019,.036,.018],[.056,.084,.033],[.028,.043,.012],[.082,.096,.028],[.05,.036,.012],[.125,.085,.025]],autumn:.025,bark:[.07,.052,.038]},{pairs:[[.019,.038,.029],[.056,.083,.046],[.027,.047,.025],[.081,.102,.041],[.036,.052,.019],[.11,.118,.037],[.065,.052,.018],[.15,.115,.036]],autumn:.03,bark:[.3,.115,.034]},{pairs:[[.021,.041,.027],[.064,.091,.044],[.03,.05,.022],[.09,.11,.039],[.042,.058,.018],[.125,.128,.036],[.07,.055,.018],[.16,.12,.036]],autumn:.03,bark:[.23,.1,.036]},{pairs:[[.46,.2,.27],[.78,.46,.55],[.52,.27,.34],[.86,.6,.67],[.42,.15,.24],[.74,.36,.48],[.6,.4,.45],[.95,.78,.82]],autumn:.18,bark:[.09,.07,.048]},{pairs:[[.03,.075,.016],[.1,.19,.035],[.05,.09,.014],[.17,.25,.04],[.16,.03,.014],[.42,.075,.03],[.24,.035,.014],[.56,.1,.035]],autumn:.12,bark:[.1,.08,.058]},{pairs:[[.014,.036,.022],[.042,.082,.042],[.018,.042,.02],[.055,.095,.04],[.024,.046,.018],[.07,.105,.035],[.03,.044,.016],[.08,.1,.034]],autumn:.05,bark:[.095,.075,.052]},{pairs:[[.5,.3,.36],[.88,.68,.74],[.54,.34,.4],[.92,.75,.8],[.48,.22,.31],[.82,.5,.6],[.6,.46,.5],[.95,.86,.88]],autumn:.2,bark:[.16,.145,.12]},{pairs:[[.018,.045,.012],[.06,.115,.024],[.03,.06,.012],[.1,.155,.028],[.045,.07,.014],[.14,.18,.035],[.3,.05,.13],[.62,.16,.32]],autumn:.12,bark:[.055,.04,.027]},{pairs:[[.03,.055,.012],[.1,.14,.028],[.05,.07,.012],[.16,.18,.03],[.04,.062,.012],[.125,.155,.026],[.1,.09,.016],[.25,.21,.035]],autumn:.1,bark:[.06,.042,.027]}],ep=[[0,.5],[2,.3],[4,.45],[6,.42],[8,.22]];var np=[0,1.6,2.6,3.1,3.8,4.6,5.5,6.6,7.8,sa,10.4,12,13.8,15.8,18,20.4,23,26,29,32.5,36,40,44,53,63.5,75,87.5,101,115.5,131,147.5,165,184,204.5,226,249,273.5,299,328,362,404,460,532,620,724,842,974,1122,1286,1466,1662,1874,2102,2346,Dd],Vn=[...np.slice(1).reverse().map(i=>-i),...np];function Vl(i){let t=i.terrain.position,e=Vn.length,n=t.length/3/e,s=new Float32Array(n);for(let r=0;r<n;r++)s[r]=t[r*e*3+2];let o=(r,a,c)=>{let l=0,u=c-1;for(;u-l>1;){let f=l+u>>1;r[f]<=a?l=f:u=f}return l};return(r,a)=>{let c=o(Vn,r,e),l=o(s,a,n),u=Math.max(0,Math.min(1,(r-Vn[c])/(Vn[c+1]-Vn[c]||1))),f=Math.max(0,Math.min(1,(a-s[l])/(s[l+1]-s[l]||1))),h=(g,y)=>t[(g*e+y)*3+1];if(u+f<=1){let g=h(l,c);return g+(h(l,c+1)-g)*u+(h(l+1,c)-g)*f}let p=h(l+1,c+1);return p+(h(l+1,c)-p)*(1-u)+(h(l,c+1)-p)*(1-f)}}var ha=1;function ip(i,t,e=1536){let n=new pn({side:Ie,colorWrite:!1,vertexShader:`void main(){
      #ifdef USE_INSTANCING
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      #else
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      #endif
    }`,fragmentShader:"void main(){ gl_FragColor = vec4(1.); }",polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:3}),s=new se().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),o=()=>{let p=new _n(e,e,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),g=new Ti(e,e,Jn);g.compareFunction=Jr,g.minFilter=g.magFilter=Ve,p.depthTexture=g;let y=new Cs(-1,1,1,-1,1,2e3);return y.layers.set(ha),{target:p,cam:y}},r=[o(),o()];Wt.uSh0.value=r[0].target.depthTexture,Wt.uSh1.value=r[1].target.depthTexture,Wt.uShT.value=1/e;let a=[Wt.uShM0.value,Wt.uShM1.value],c=new it,l=new it,u=new it,f=new it(0,1,0);function h(p,g,y){let{target:m,cam:d}=r[p],x=Wt.uLDir.value;c.crossVectors(f,x).normalize(),l.crossVectors(x,c);let E=y*2/e,w=Math.round(g.dot(c)/E)*E,A=Math.round(g.dot(l)/E)*E,_=g.dot(x);u.set(0,0,0).addScaledVector(c,w).addScaledVector(l,A).addScaledVector(x,_),d.position.copy(u).addScaledVector(x,700),d.up.copy(l),d.lookAt(u),d.left=-y,d.right=y,d.top=y,d.bottom=-y,d.near=1,d.far=1500,d.updateProjectionMatrix(),d.updateMatrixWorld(),a[p].multiplyMatrices(s,d.projectionMatrix).multiply(d.matrixWorldInverse),i.setRenderTarget(m),i.clear(!1,!0,!1),i.render(t,d)}return{maps:r,render(p,g){t.traverse(d=>{d.castShadow?d.layers.enable(ha):d.layers.disable(ha)});let y=t.overrideMaterial,m=i.autoClear;t.overrideMaterial=n,i.autoClear=!1,Wt.uShOn.value=0,p&&h(0,p.centre,p.half),g&&h(1,g.centre,g.half),t.overrideMaterial=y,i.autoClear=m,i.setRenderTarget(null),Wt.uShOn.value=1}}}var Gh=8,Wh=128,Xh=192,fa=Zo.degToRad(9),sp=`
uniform vec3 uPal[80]; uniform float uAut[10];
/** Two leaf colours for one tree, drifting in tone across whole stands. */
void leafColours(int p, float tint, float rnd, vec2 at, out vec3 A, out vec3 B){
  int f = p * 8;
  float t1 = smoothstep(0., .55, tint), t2 = smoothstep(.55, 1., tint);
  A = mix(mix(uPal[f], uPal[f + 2], t1), uPal[f + 4], t2);
  B = mix(mix(uPal[f + 1], uPal[f + 3], t1), uPal[f + 5], t2);
  if (fract(rnd * 13.71) < uAut[p]) { A = uPal[f + 6]; B = uPal[f + 7]; }
  vec4 d = textureLod(uNoise, at / 256., 0.);
  float br = (fract(rnd * 29.37) * .34 + .82) * ((d.g - .5) * .9 + 1.);
  vec3 w = (1. + vec3(.3, .1, -.12) * (d.r - .5)) * br;
  A *= w; B *= w;
  // winter: firs and pines deepen, broad-leaved trees stand white with hoar frost
  float f2 = p >= 4 ? 1. : 0.;
  A = mix(A, mix(A * vec3(.85, 1.25, 1.2), vec3(.26, .29, .35) * (br * .5 + .5), f2), uSnow);
  B = mix(B, mix(B * vec3(.75, 1.15, 1.1), vec3(.5, .55, .64) * (br * .5 + .5), f2), uSnow);
}
`,op=`
/** Fairy lights: one bulb per cell of the foliage, never smaller than a pixel. */
vec3 fairy(vec2 q, float seed, float dist){
  vec2 g = q / .78, id = floor(g);
  vec2 h = fract(sin(vec2(dot(id + seed * 61., vec2(127.1, 311.7)), dot(id + seed * 61., vec2(269.5, 183.3)))) * 43758.5453);
  float d = length(g - id - .14 - h * .72) * .78, px = dist * uPix, r = max(.075, px * 1.1);
  if (fract(h.x * 91.7) < .34) return vec3(0.);
  float tw = .72 + .28 * sin(uTime * (2. + h.x * 3.) + h.y * 40.);
  float k = smoothstep(r, r * .25, d) * min(1., .16 / px) * 5.5 + exp(d * d * -22.) * .3;
  return bulbColour(fract(h.x * 7.3 + h.y * 3.1)) * k * tw * (.45 + uLamps * .75) * uSnow;
}
vec3 leafLight(vec3 alb, vec3 n, float ao, float outer, float hz){
  float sh = hz > .004 ? hz * shadowAt(vW + uLDir * .8, n) : 0.;
  vec3 rd = normalize(vW - cameraPosition);
  float nl = dot(n, uLDir);
  vec3 sun = uSunC * sh / PI_;
  vec3 o = alb * (sun * max((nl + .22) / 1.22, 0.) + amb(n) * (ao * .6 + .4));
  o += alb * vec3(1.5, 1.2, .42) * (outer * .65 + .35) * .42 * sun * max(-nl * .8 + .2, 0.);
  o += alb * vec3(2.1, 1.45, .42) * uSunC * .2 * sh * pow(max(dot(rd, uSunDir), 0.), 5.) * outer * .85;
  o += alb * (uMid + uGround * .5) * (ao * .7 + .3) * .42;
  return o;
}
`;function rp({renderer:i,scene:t,origin:e,world:n}){let s=Qd.map(tp),o=Wd(),r=Xd(),a={uPal:{value:Vh.flatMap(D=>D.pairs.map(R=>new it(...R)))},uAut:{value:Vh.map(D=>D.autumn)}},c=s.map(D=>new it(D.radius*1.03,D.height*.5*Math.cos(fa)+D.radius*Math.sin(fa)*.8+.15,D.height*.5)),l=new _n(Wh*Gh,Xh*s.length,{count:2,samples:4,type:qe,generateMipmaps:!0,minFilter:Sn,magFilter:Ve});for(let D of l.textures)D.colorSpace=jn,D.anisotropy=2;let u=D=>new pn({glslVersion:jr,side:Ie,uniforms:{uTex:{value:D?r:o}},defines:D?{WOOD:1}:{},vertexShader:`
      in vec4 aData; in vec3 aColor; out vec2 vUv; out vec4 vD; out vec3 vC, vNo;
      void main(){ vUv = uv; vD = aData; vC = aColor; vNo = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`,fragmentShader:`
      in vec2 vUv; in vec4 vD; in vec3 vC, vNo; uniform sampler2D uTex;
      layout(location = 0) out vec4 o0; layout(location = 1) out vec4 o1;
      void main(){
        vec4 t = texture(uTex, vUv);
        float lum, yel = 0., brk = 1.;
        #ifdef WOOD
        lum = (t.r * 1.1 + .3) * mix(.45, 1., vD.x);
        #else
        if (t.a < .45) discard;
        brk = step(.5, t.b);
        lum = (t.r * 1.55 + .14) * mix(.5, 1., vD.x) + vC.y * .07;
        yel = clamp(t.g + vC.x * .2, 0., 1.);
        #endif
        o0 = vec4(lum * .5, yel, brk, 1.);
        o1 = vec4(normalize(vNo) * .5 + .5, 1.);
      }`});{let D=u(!1),R=u(!0),P=new Cs(-1,1,1,-1,.1,200),F=i.getClearColor(new he),B=i.getClearAlpha(),b=i.autoClear;i.setClearColor(0,0),i.autoClear=!1,i.setRenderTarget(l),i.clear();let S=new Ks;s.forEach((C,H)=>{let T=c[H];S.clear();for(let[N,Z]of[[C.geometries.leaf,D],[C.geometries.wood,R]]){let k=new oe(N,Z);k.frustumCulled=!1,S.add(k)}P.left=-T.x,P.right=T.x,P.top=T.y,P.bottom=-T.y,P.updateProjectionMatrix();for(let N=0;N<Gh;N++){let Z=N/Gh*Math.PI*2;P.position.set(Math.sin(Z)*Math.cos(fa)*80,Math.sin(fa)*80+T.z,Math.cos(Z)*Math.cos(fa)*80),P.lookAt(0,T.z,0),P.updateMatrixWorld(),l.viewport.set(N*Wh,H*Xh,Wh,Xh),l.scissor.copy(l.viewport),l.scissorTest=!0,i.setRenderTarget(l),i.render(S,P)}}),l.scissorTest=!1,i.setRenderTarget(null),i.setClearColor(F,B),i.autoClear=b,D.dispose(),R.dispose();for(let C of s)for(let H of["leaf","wood","caster","silhouette"])C.geometries[H].dispose()}let f={value:new Ae(0,0,0,0)},h=new we;h.setAttribute("position",new re([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]);let p=ge({uniforms:{...a,uAlb:{value:l.textures[0]},uNor:{value:l.textures[1]},uFrame:{value:c},uNear:f},vs:sp+`
      attribute vec4 iA, iB; uniform vec3 uFrame[10]; uniform vec4 uNear;
      varying vec2 vUv, vRot; varying vec3 vCA, vCB, vFx; varying float vHz, vTop;
      void main(){
        vec3 base = (modelMatrix * vec4(iA.xyz, 1.)).xyz;
        int p = int(iB.z); float rnd = fract(iB.z);
        vec3 f = uFrame[p];
        vec2 to = cameraPosition.xz - base.xz;
        vec3 q = base - uNear.xyz; q.y *= .3;
        float flag = floor(iB.x / 10. + .01), yaw = iB.x - flag * 10.;      // 1: wears lights, 2: stands only at Christmas
        if (iA.w < .01 || length(q) < uNear.w || (flag > 1.5 && uSnow < .02)) { gl_Position = vec4(0., 0., -9., 1.); return; }
        vec2 d = normalize(to);
        float wide = fract(rnd * 7.31) * .24 + .88;
        // the photograph taken from nearest to where we stand
        float head = atan(d.x, d.y) - yaw;
        float view = mod(floor(head / 6.28318 * 8. + .5), 8.);
        vec3 right = vec3(d.y, 0., -d.x);
        vW = base + right * position.x * f.x * iA.w * wide + vec3(0., (position.y * f.y + f.z) * iA.w * (flag > 1.5 ? uSnow : 1.), 0.);
        vN = vec3(d.x, 0., d.y);
        vUv = vec2((view + (position.x * .5 + .5) * .97 + .015) / 8., (float(p) + (position.y * .5 + .5) * .98 + .01) / 10.);
        vRot = vec2(cos(yaw), sin(yaw));
        vFx = vec3(position.x * f.x * iA.w * wide, (position.y * f.y + f.z) * iA.w, flag > .5 ? rnd + 1. : 0.);
        vHz = iB.w; vTop = position.y * .5 + .5;
        leafColours(p, iB.y, rnd, base.xz, vCA, vCB);
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
      }`,fs:op+`
      uniform sampler2D uAlb, uNor;
      varying vec2 vUv, vRot; varying vec3 vCA, vCB, vFx; varying float vHz, vTop;
      void main(){
        vec4 t = texture(uAlb, vUv);
        float lod = max(0., log2(max(length(dFdx(vUv) * vec2(1024., 1920.)), length(dFdy(vUv) * vec2(1024., 1920.))))) ;
        if (t.a * (1. + lod * .28) < .45) discard;
        t.rgb /= max(t.a, .05);
        vec3 nt = texture(uNor, vUv).rgb / max(t.a, .05) * 2. - 1.;
        vec3 n = normalize(vec3(nt.x * vRot.x + nt.z * vRot.y, nt.y, nt.z * vRot.x - nt.x * vRot.y));
        vec3 leaf = mix(vCA, vCB, t.g) * t.r * 2.;
        vec3 c = mix(leaf, vec3(.1, .075, .052) * t.r * 2., t.b);
        c = mix(c, SNOW * (t.r * .5 + .62), uSnow * smoothstep(.18, .62, n.y + (t.r - .5) * .5) * .88);
        vec3 o = leafLight(c, n, clamp(t.r * 1.6, .25, 1.), 1. - t.b, horizonVis(vHz));
        if (vFx.z > .5 && uSnow > .01) o += fairy(vFx.xy, vFx.z, length(vW - cameraPosition)) * (1. - t.b * .7);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),g=ge({side:Ie,uniforms:{...a,uTex:{value:o}},vs:sp+`
      attribute vec4 aData, iT; attribute vec3 aColor;
      varying vec2 vUv; varying vec4 vD; varying vec3 vCA, vCB, vJ, vFx; varying float vHz;
      void main(){
        vUv = uv; vD = aData; vJ = aColor; vHz = iT.w;
        float sc = length(instanceMatrix[1].xyz);
        vFx = vec3(atan(position.x, position.z) * (1.2 + length(position.xz) * .5) * sc, position.y * sc, fract(iT.x) > .25 ? iT.z + 1. : 0.);
        mat4 m = modelMatrix * instanceMatrix;
        vec3 w = (m * vec4(position, 1.)).xyz;
        float ph = iT.z * 40. + w.x * .13 + w.z * .17;
        float h = position.y * .06;
        w.x += (sin(uTime * 1.12 + ph) * .5 + sin(uTime * 2.37 + ph * 1.7) * .25) * h * h * .22 + sin(uTime * 5.1 + ph + w.y * 3.) * aData.y * (1. - aData.w) * .03;
        vW = w; vN = normalize(mat3(m) * normal);
        leafColours(int(iT.x), iT.y, iT.z, vec2(m[3].x, m[3].z), vCA, vCB);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
      }`,fs:op+`
      uniform sampler2D uTex;
      varying vec2 vUv; varying vec4 vD; varying vec3 vCA, vCB, vJ, vFx; varying float vHz;
      void main(){
        vec4 t = texture(uTex, vUv);
        if (t.a < .45) discard;
        float lens = length(vW - cameraPosition);                                            // twigs right at the lens dissolve
        if (lens < 6. && smoothstep(2.6, 6., lens) < fract(dot(floor(gl_FragCoord.xy), vec2(.7548, .5698)))) discard;
        vec3 leaf = mix(vCA, vCB, clamp(t.g + vJ.x * .2, 0., 1.)) * (t.r * 1.55 + .14 + vJ.y * .07);
        vec3 c = mix(leaf, vec3(.075, .05, .03) * (t.r * 1.4 + .2), step(.5, t.b));
        c = mix(c, vJ * (t.r * .9 + .45), vD.w);
        c *= mix(.5, 1., vD.x);
        vec3 nw = normalize(vN);
        c = mix(c, SNOW * (t.r * .45 + .6), uSnow * smoothstep(.2, .66, nw.y + (t.r - .5) * .45) * mix(.9, .5, vD.w));
        vec3 o = leafLight(c, nw, vD.x, vD.z * (1. - vD.w), horizonVis(vHz));
        if (vFx.z > .5 && uSnow > .01) o += fairy(vFx.xy, vFx.z, length(vW - cameraPosition)) * (1. - vD.w);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),y=90,m=260,d=(D,R,P,F,B)=>{let b=new we;for(let[C,H]of Object.entries(D.attributes))b.setAttribute(C,H);b.setIndex(D.index),B&&b.setAttribute("iT",new Xe(new Float32Array(P*4),4));let S=new di(b,R,P);return S.count=0,S.frustumCulled=!1,S.matrixAutoUpdate=!1,F&&(S.castShadow=!0,S.layers.set(ha)),t.add(S),S},x=new Es,E=s.map(D=>({mid:d(D.geometries.mid,g,y,!1,!0),cast:d(D.geometries.casterFar,x,y,!0),coarse:d(D.geometries.casterCoarse,x,m,!0)})),w=new Map,A=new it(1e9,0,1e9),_=!1,v=0,M=new se,L=new We,I=new it,z=new it,U=new it(0,1,0);function V(D,R,P,F,B,b,S,C,H,T,N,Z){if(L.setFromAxisAngle(U,b),I.set(P,F,B),z.set(S,C,S),M.compose(I,L,z).toArray(D.instanceMatrix.array,R*16),H!==void 0){let k=D.geometry.attributes.iT.array;k[R*4]=H,k[R*4+1]=T,k[R*4+2]=N,k[R*4+3]=Z}}function O(D,R){let P=[],{track:F,terrain:B,layout:b}=n,S=D.z0+200,C=(N,Z,k,G)=>{if(Z<D.z0||Z>=S||Math.abs(N)>120)return;let X=F.X(Z)+N,Y=R(N,Z-D.z0),K=B.waterLevelAt(X,Z);K!==null&&Y<K+.3||P.push({x:X,y:Y-.1,z:Z,d:N,scale:k,r:G,horizon:-.1})},H=N=>(us(D.index&65535,N)>>>0)/4294967296,T=null;for(let N of b.inRange(D.z0-260,S+260))N.type==="town"&&(T=B.features(N).plan);for(let N=0;N<4;N++){let Z=D.z0+14+N*50+H(N)*22,k=H(N+9)<.5?-1:1,G=k*(12.5+H(N+20)*11),X=B.lineStateAt(Z);if(X.tunnel||X.bridge||T&&Math.abs(Z-T.zc)<150)continue;let Y=R(G,Z-D.z0)-F.Y(Z);Y>7||Y<-7||C(G,Z,.38+H(N+30)*.34,H(N+40))}return T&&(C(-T.side*13.5,T.zc+8,.92,.3),T.houses.forEach((N,Z)=>{let k=T.houses[Z+1];k&&Z%2===0&&Math.abs(N.d-k.d)<2.5&&Math.abs(N.z-k.z)>11&&Math.abs(N.z-k.z)<19&&C((N.d+k.d)/2,(N.z+k.z)/2,.24+N.tint*.1,N.tint)})),P}return{material:p,protos:s,settings:{near:62,cast:170},add(D){let R=D.trees.data,P=Vl(D),F=R.length/8,B=O(D,P),b=F+B.length,S=new Float32Array(b*4),C=new Float32Array(b*4),H=0,T=1e9,N=-1e9;for(let G of B){let X=H++;S.set([G.x,G.y,G.z-D.z0,G.scale],X*4),C.set([G.r*6+20,.1,(G.r>.5?1:0)+G.r*17.3%1*.985,G.horizon],X*4)}for(let G of D.trees.cells)for(let X=0;X<5;X++){let[Y,K]=ep[X],nt=G.ranges[X*2],st=G.ranges[X*2+1];for(let rt=nt;rt<nt+st;rt++){let Q=rt*8,j=R[Q+3];if(j<.01)continue;let tt=R[Q],et=R[Q+2],ut=R[Q+6],pt=D.z0+et,mt=Y+(ut*91.73%1<K?1:0),xt=tt-n.track.X(pt),lt=Math.abs(xt),J=Math.min(R[Q+1]+.1,P(xt,et))-.12-(lt>300?.35*j:0);lt<16&&J+s[mt].height*j>n.track.Y(pt)-1&&(j=Math.min(j,Math.max(.34,(lt-3.9)/(s[mt].radius*1.08))));let dt=H++;S[dt*4]=tt,S[dt*4+1]=J,S[dt*4+2]=et,S[dt*4+3]=j,C[dt*4]=(R[Q+4]%(Math.PI*2)+Math.PI*2)%(Math.PI*2)+(mt<4&&lt<70&&ut*37.7%1<.16?10:0),C[dt*4+1]=R[Q+5],C[dt*4+2]=mt+ut*17.31%1*.985,C[dt*4+3]=R[Q+7],J<T&&(T=J),J>N&&(N=J)}}for(let G=H-1;G>B.length;G--){let X=B.length+(Math.imul(G,48271)>>>0)%(G+1-B.length);for(let Y=0;Y<4;Y++){let K=S[G*4+Y];S[G*4+Y]=S[X*4+Y],S[X*4+Y]=K,K=C[G*4+Y],C[G*4+Y]=C[X*4+Y],C[X*4+Y]=K}}let Z=new Mn;Z.setAttribute("position",h.attributes.position),Z.setIndex(h.index),Z.setAttribute("iA",new Xe(S.slice(0,H*4),4)),Z.setAttribute("iB",new Xe(C.slice(0,H*4),4)),Z.instanceCount=H;let k=new oe(Z,p);k.frustumCulled=!1,k.matrixAutoUpdate=!1,k.renderOrder=4,e.anchor(k,D.z0),t.add(k),w.set(D.index,{extra:B,mesh:k,n:H,z0:D.z0,A:Z.attributes.iA.array,B:Z.attributes.iB.array}),_=!0},remove(D){let R=w.get(D);R&&(e.release(R.mesh),t.remove(R.mesh),R.mesh.geometry.dispose(),w.delete(D),_=!0)},crowd(D,R,P,F){let B=0;for(let b of w.values())if(!(b.z0>R||b.z0+200<D))for(let S=0;S<b.n;S++){if(b.B[S*4+2]>=8)continue;let C=b.A[S*4+2]+b.z0;if(C<D||C>R)continue;let H=b.A[S*4]-n.track.X(C);H>P&&H<F&&B++}return B},update(D,R,P,F,B){let b=P.matrixWorld.elements[10]<0?1:-1;for(let Y of w.values()){let K=(Y.z0+100-D.z)*1,nt=-P.matrixWorld.elements[10],st=-P.matrixWorld.elements[8],rt=K*nt+Math.abs(st)*2400<-240;Y.mesh.visible=!rt;let Q=Math.abs(K);Y.mesh.geometry.instanceCount=Math.floor(Y.n*(Q>1500?.55:Q>900?.8:1)*this.density)}if(!B&&!_&&v===F&&A.distanceToSquared(D)<64)return;_=!1,v=F,A.copy(D);let S=this.settings.near,C=this.settings.cast,H=s.map(()=>[0,0]),T=S,N=D.x,Z=D.y,k=D.z,G=R.x,X=R.z;for(let Y of w.values()){let K=Math.max(Y.z0-k,k-Y.z0-200,0),nt=Math.max(Y.z0-X,X-Y.z0-200,0);if(K>S&&nt>C)continue;let{A:st,B:rt,n:Q}=Y;for(let j=0;j<Q;j++){let tt=j*4,et=st[tt],ut=st[tt+2]+Y.z0,pt=rt[tt]>=20?2:rt[tt]>=10?1:0,mt=rt[tt]-pt*10;if(pt===2&&!this.fest)continue;let xt=et-N,lt=ut-k,J=(st[tt+1]-Z)*.3,dt=xt*xt+lt*lt+J*J,Mt=rt[tt+2]|0,Pt=rt[tt+2]-Mt,ht=Pt*7.31%1*.24+.88;if(dt<S*S){let ct=H[Mt][0];if(ct<y){let q=E[Mt];V(q.mid,ct,et,st[tt+1],ut-F,mt,st[tt+3]*ht,st[tt+3],Mt+(pt?.5:0),rt[tt+1],Pt,rt[tt+3]),V(q.cast,ct,et,st[tt+1],ut-F,mt,st[tt+3]*ht,st[tt+3]),H[Mt][0]++;continue}}let It=et-G,bt=ut-X;It*It+bt*bt<C*C&&H[Mt][1]<m&&(Mt<8||It*It+bt*bt<6400)&&V(E[Mt].coarse,H[Mt][1]++,et,st[tt+1],ut-F,mt,st[tt+3]*ht,st[tt+3])}}E.forEach((Y,K)=>{Y.mid.count=Y.cast.count=H[K][0],Y.coarse.count=H[K][1];for(let nt of[Y.mid,Y.cast,Y.coarse])nt.visible=nt.count>0,nt.instanceMatrix.needsUpdate=!0;Y.mid.geometry.attributes.iT.needsUpdate=!0}),f.value.set(N,Z,k-F,T)},density:1,fest:!1,refresh(){_=!0},festive(D,R){let P=[];for(let F of w.values())for(let B of F.extra)B.z>D&&B.z<R&&P.push(B);return P}}}var ki=1024,uo=(i,t,e,n,s=3)=>[(i+s)/ki,(t+s)/ki,(i+e-s)/ki,(t+n-s)/ki],Yh={ear:[0,1,2,3].map(i=>uo(i*128,0,128,512)),seed:[0,1,2,3].map(i=>uo(512+i*128,0,128,256)),flower:[0,1,2,3].map(i=>uo(512+i*128,256,128,128,4)),solid:uo(528,400,96,96,8),plume:uo(640,384,128,128,3),wheatCard:uo(0,512,1024,256,2),grassCard:uo(0,768,1024,256,2)},$y=[...[0,1,2,3].map(i=>({x:i*128,y:0,w:128,h:512})),...[0,1,2,3].map(i=>({x:512+i*128,y:0,w:128,h:256})),...[0,1,2,3].map(i=>({x:512+i*128,y:256,w:128,h:128})),{x:512,y:384,w:128,h:128},{x:640,y:384,w:128,h:128},{x:768,y:384,w:256,h:128},{x:0,y:512,w:1024,h:256},{x:0,y:768,w:1024,h:256}];function Hi(i,t,e,n,s,o,r){i.strokeStyle=r,i.lineWidth=o,i.beginPath(),i.moveTo(t,e),i.lineTo(n,s),i.stroke()}function er(i,t,e,n,s,o,r,a,c){i.strokeStyle=c,i.lineWidth=a,i.beginPath(),i.moveTo(t,e),i.quadraticCurveTo(n,s,o,r),i.stroke()}function zs(i,t,e,n,s,o,r,a=1){i.save(),i.translate(t,e),i.rotate(n);let c=i.createLinearGradient(-o/2,0,o/2,0);c.addColorStop(0,xe(r*.62,a)),c.addColorStop(.45,xe(Math.min(1,r*1.12),a)),c.addColorStop(1,xe(r*.74,a)),i.fillStyle=c,i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(o*.72,-s*.42,0,-s),i.quadraticCurveTo(-o*.72,-s*.42,0,0),i.fill(),i.restore()}function Ky(i,t,e){i.lineCap="round";let n=64,s=e===2?.45:e===3?.78:1,o=215+e%2*22;Hi(i,n,512,n,480,7,xe(.55,.35));let r=e%2?11:13,a=(488-o)/r,c=(t()-.5)*12;for(let l=0;l<r;l++){let u=l/r,f=480-l*a,h=l%2?1:-1,p=n+h*11+c*Math.sin(u*3.14);for(let g=0;g<2;g++){let y=(150+t()*120)*s,m=p+h*(6+t()*34)*(1-u*.5)+(g-.5)*12,d=Math.max(6,f-42-y);er(i,p+h*8,f-36,p+h*(22+t()*12),f-42-y*.45,Math.max(6,Math.min(122,m)),d,2.1,xe(.66+t()*.3,.8))}}for(let l=0;l<r;l++){let u=l/r,f=484-l*a,h=l%2?1:-1,p=n+h*8+c*Math.sin(u*3.14),g=(.72+.42*Math.sin(Math.PI*(.12+u*.78)))*(.92+t()*.16);zs(i,p-h*3,f+2,h*.1,50*g,25*g,.42+t()*.18),zs(i,p+h*6,f,h*(.36+t()*.14),52*g,27*g,.66+t()*.3)}zs(i,n+c*.2,o+26,0,46,20,.8)}function Jy(i,t,e){i.lineCap="round";let n=64;if(Hi(i,n,256,n,200,4.5,xe(.55,.2)),e===0)for(let s=0;s<520;s++){let o=t(),r=204-o*178,a=17*Math.sin(Math.PI*Math.min(.97,o*.9+.06)),c=n+(t()-.5)*a*1.5,l=-Math.PI/2+(t()-.5)*1.5;Hi(i,c,r,c+Math.cos(l)*11,r+Math.sin(l)*11,2.4,xe(.45+t()*.55,1))}else if(e===1){Hi(i,n,200,n+3,34,3,xe(.5,.4));for(let s=0;s<17;s++){let o=196-s*9.6,r=s%2?1:-1,a=52*(1-s/22)*(.7+t()*.5),c=n+r*a,l=o-22-t()*24;er(i,n,o,n+r*a*.4,o-28,c,l,1.8,xe(.6,.6));for(let u=0;u<8;u++){let f=.35+u/8*.65;zs(i,n+(c-n)*f+(t()-.5)*8,o+(l-o)*f-Math.sin(f*3.1)*8,(t()-.5)*1.6,11+t()*5,5.5,.6+t()*.4)}}}else if(e===2){Hi(i,n,200,n-2,22,3,xe(.52,.4));for(let s=0;s<19;s++){let o=204-s*9.4,r=s%2?1:-1;zs(i,n-1,o,r*(.34+t()*.2),30-s*.5,9.5,.55+t()*.45),Hi(i,n+r*9,o-20,n+r*15,o-40,1.4,xe(.75,.8))}}else{Hi(i,n,200,n,90,3.4,xe(.5,.3));for(let s=0;s<90;s++){let o=t(),r=176-o*130,a=26+t()*40*(1-o*.5),c=n+10+t()*40*(.3+o),l=r+(t()-.62)*a;er(i,n+(t()-.5)*5,r,n+20,r-a*.5,Math.min(122,c),l,1.7,xe(.5+t()*.5,1)),zs(i,Math.min(120,c),l,1.9+t(),9,3.5,.6+t()*.4)}}}function qh(i,t,e,n,s,o=0){i.save(),i.translate(64,64),i.rotate(t);let r=i.createLinearGradient(o,0,e,0);r.addColorStop(0,xe(s*.7,1)),r.addColorStop(.5,xe(s,1)),r.addColorStop(1,xe(Math.min(1,s*1.08),1)),i.fillStyle=r,i.beginPath(),i.moveTo(o,0),i.bezierCurveTo(e*.35,-n,e*1.02,-n*.72,e,0),i.bezierCurveTo(e*1.02,n*.72,e*.35,n,o,0),i.fill(),i.restore()}function tr(i,t,e,n,s){i.fillStyle=s,i.beginPath(),i.arc(t,e,n,0,6.2832),i.fill()}function jy(i,t,e){if(e===0){for(let n=0;n<19;n++)qh(i,n/19*6.283+t()*.15,50+t()*9,8.5,.8+t()*.2,9);tr(i,64,64,16,xe(.7,0,1));for(let n=0;n<40;n++)tr(i,64+(t()-.5)*24,64+(t()-.5)*24,2.2,xe(.55+t()*.45,0,1))}else if(e===1){for(let n=0;n<5;n++)qh(i,n/5*6.283,56,31,.76+t()*.24);tr(i,64,64,11,xe(.55,0,1))}else if(e===2){for(let n=0;n<4;n++)qh(i,n/4*6.283+n%2*.15,55-n%2*6,46,.66+n%2*.3);tr(i,64,64,13,xe(.12,.2,0));for(let n=0;n<24;n++){let s=t()*6.283;tr(i,64+Math.cos(s)*17,64+Math.sin(s)*17,2.4,xe(.1,.2,0))}}else{for(let n=0;n<150;n++){let s=t()*6.283,o=20+t()*36;Hi(i,64+Math.cos(s)*8,64+Math.sin(s)*8,64+Math.cos(s)*o,64+Math.sin(s)*o,3,xe(.55+t()*.45,1))}tr(i,64,64,15,xe(.62,1,0))}}function Qy(i,t){i.lineCap="round";let e=[];for(let n=0;n<230;n++){let s=14+t()*996,o=Math.min(1,Math.min(s,1024-s)/110);e.push({x:s,h:(118+t()*118)*(.62+.38*o),lean:(t()-.5)*34,depth:t()})}e.sort((n,s)=>n.depth-s.depth);for(let n of e){let s=.36+n.depth*.5,o=n.x+n.lean,r=256-n.h;er(i,n.x,258,n.x+n.lean*.15,256-n.h*.55,o,r,3.4,xe(s*.9,0)),t()<.55&&er(i,n.x,256-n.h*.25,n.x+(t()-.5)*50,256-n.h*.5,n.x+(t()-.5)*78,256-n.h*.36,3.2,xe(s*.7,0));let a=n.lean>=0?1:-1,c=.35+t()*1.5,l=o,u=r;for(let f=0;f<6;f++){let h=-Math.PI/2+a*c*(f/6);l+=Math.cos(h)*5.2,u+=Math.sin(h)*5.2,zs(i,l,u+5,h+Math.PI/2+(f%2?.45:-.45),13,7.5,Math.min(1,s+.16+t()*.2)),Hi(i,l,u,l+Math.cos(h+(t()-.5)*.9)*17,u+Math.sin(h+(t()-.5)*.9)*17,1.3,xe(Math.min(1,s+.24),.75))}}for(let n=0;n<520;n++){let s=6+t()*1012,o=24+t()*82*Math.min(1,Math.min(s,1024-s)/90);Hi(i,s,258,s+(t()-.5)*26,256-o,3.6,xe(.18+t()*.3,0))}}function t_(i,t){i.lineCap="round";let e=[];for(let n=0;n<640;n++){let s=Math.floor(t()*11),o=50+s*92+(t()-.5)*110,r=Math.min(1,Math.max(.15,Math.min(o,1024-o)/100));e.push({x:Math.max(4,Math.min(1020,o)),h:(46+Math.pow(t(),1.4)*165*(.55+.45*Math.sin(s*2.3)**2))*r,lean:(t()-.5)*100,depth:t()})}e.sort((n,s)=>n.depth-s.depth);for(let n of e){let s=Math.max(3,Math.min(1021,n.x+n.lean)),o=256-n.h;if(er(i,n.x,258,n.x+n.lean*.18,256-n.h*.72,s,o,2.2+n.depth*2.2,xe(.3+n.depth*.55+t()*.12,0)),t()<.07)for(let r=0;r<10;r++)zs(i,s+(t()-.5)*7,o-r*3+12,(t()-.5)*1.5,9,4,.7+t()*.3)}}function ap(){let{ctx:i}=zl(ki,ki),t=(n,s,o,r,a,c)=>{i.save(),i.beginPath(),i.rect(n,s,o,r),i.clip(),i.translate(n,s),c(zn(a)),i.restore()};for(let n=0;n<4;n++)t(n*128,0,128,512,500+n,s=>Ky(i,s,n));for(let n=0;n<4;n++)t(512+n*128,0,128,256,600+n,s=>Jy(i,s,n));for(let n=0;n<4;n++)t(512+n*128,256,128,128,700+n,s=>jy(i,s,n));t(512,384,128,128,1,()=>{i.fillStyle=xe(.8,0,0),i.fillRect(0,0,128,128)}),t(0,512,1024,256,811,n=>Qy(i,n)),t(0,768,1024,256,913,n=>t_(i,n));let e=Ol(i,ki,ki);return aa(e,ki,ki,$y,{levels:7,cutoff:.4,anisotropy:4})}var Vi=6,Zh=Oi+1,$h=ao;function cp(i){let t=(d,x,E,w)=>{let A=new Li(new d(Zh*$h*Vi*x),Zh,$h,Vi);return A.format=E,A.type=w,A.minFilter=A.magFilter=en,A.generateMipmaps=!1,A.unpackAlignment=1,A.needsUpdate=!0,A},e=t(Float32Array,1,qo,Hn),n=t(Uint8Array,4,nn,qe),s=t(Uint8Array,4,nn,qe),o=new Array(Vi).fill(-1e9),r={value:new Float32Array(Vi).fill(-1e9)},a=ap(),c=d=>`vec4(${d.map(x=>x.toFixed(5)).join(", ")})`,l=new we,u=[],f=[];for(let d=0;d<2;d++){for(let[E,w]of[[-1,0],[1,0],[1,1],[-1,1]])u.push(E,w,d);let x=d*4;f.push(x,x+1,x+2,x,x+2,x+3)}l.setAttribute("position",new re(u,3)),l.setIndex(f);let h={uH:{value:e},uC:{value:n},uT:{value:s},uOwner:r,uTex:{value:a},uTrueZ:{value:0},uOrigin:{value:0}},p=[];function g(d,x,E,w,A){let _={...h,uGrid:{value:new Ae},uCell:{value:x},uReach:{value:new Ae(E,w,A,0)}},v=ge({side:Ie,uniforms:_,defines:{N:d},vs:`
        uniform highp sampler2DArray uH, uC, uT; uniform float uOwner[${Vi}], uCell, uOrigin; uniform vec4 uGrid, uReach;
        varying vec2 vUv; varying vec3 vC; varying vec4 vK; varying float vHz;
        float h1(vec2 p){ p = fract(p * vec2(.1031, .1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
        void main(){
          gl_Position = vec4(0., 0., -9., 1.); vUv = vec2(0.); vC = vec3(0.); vK = vec4(0.); vHz = 0.; vW = vec3(0.); vN = vec3(0., 1., 0.);
          ivec2 g = ivec2(gl_InstanceID % N, gl_InstanceID / N);
          vec2 cellId = uGrid.xy + vec2(g);                      // (across, along) in cells; along counts from the chunk grid
          vec2 key = vec2(cellId.x, mod(cellId.y, 4096.));
          float r1 = h1(key + 3.1), r2 = h1(key + 17.7), r3 = h1(key + 41.3), r4 = h1(key + 77.9);
          float d = (cellId.x + r1) * uCell, zt = (cellId.y + r2) * uCell;   // zt is relative to uGrid.z (true z)
          if (abs(d) > 126.) return;
          float zz = uGrid.z + zt;                                // metres past chunk uGrid.w
          float ci = floor(zz / 200.);
          float row = (zz - ci * 200.) / 2.;
          int layer = int(mod(uGrid.w + ci, ${Vi}.));
          if (abs(uOwner[layer] - (uGrid.w + ci)) > .5) return;
          float col = d + 128.;
          ivec2 p = ivec2(col, row); vec2 f = vec2(col, row) - vec2(p);
          float a = texelFetch(uH, ivec3(p, layer), 0).r, b = texelFetch(uH, ivec3(p + ivec2(1, 0), layer), 0).r;
          float c = texelFetch(uH, ivec3(p + ivec2(0, 1), layer), 0).r, e = texelFetch(uH, ivec3(p + ivec2(1, 1), layer), 0).r;
          float y = mix(mix(a, b, f.x), mix(c, e, f.x), f.y);
          float X = mix(texelFetch(uH, ivec3(${Oi}, p.y, layer), 0).r, texelFetch(uH, ivec3(${Oi}, p.y + 1, layer), 0).r, f.y);
          ivec2 q = p + ivec2(step(.5, f));
          vec4 crop = texelFetch(uC, ivec3(q, layer), 0), tint = texelFetch(uT, ivec3(q, layer), 0);
          vec3 base = vec3(X + d, y, (uGrid.w + ci) * 200. + (zz - ci * 200.) - uOrigin);
          float dist = length(base.xz - cameraPosition.xz);
          float fade = smoothstep(uReach.y, uReach.y * .62, dist + r3 * uReach.y * .2) * step(uReach.x, dist + r4 * uReach.x * .15);
          fade *= smoothstep(.9, 2.6, length(base - cameraPosition));
          if (fade <= 0. || r4 * .9 + .05 > fade) return;
          bool wheat = crop.r > .35 && r3 < crop.r * 1.15;
          bool grass = !wheat && r4 < crop.g * 1.05;
          if (!wheat && !grass) return;
          if (wheat ? r1 < uSnow * 1.01 : fract(r1 * 7.7) < uSnow * .965) return;             // under the snow
          if (!wheat && abs(d) > 13. && cameraPosition.y - y > 5. + r1 * 3.) return;       // turf seen from the air is the ground's own texture
          float kind = floor(crop.b * 255. / 40. + .5);
          float s = uReach.z;
          float tall, wide;
          vec4 rc;
          if (wheat) { tall = (.86 + r1 * .3) ; wide = s * 1.15; rc = ${c(Yh.wheatCard)}; }
          else {
            float verge = smoothstep(16., 4., abs(d));
            tall = mix(.22, .62, verge) * (.6 + r1 * .9) * (kind == 4. ? 1.35 : 1.) + .06; wide = s * (.75 + r2 * .4); rc = ${c(Yh.grassCard)};
          }
          tall *= mix(.7, 1., fade) * (1. - uSnow * .35);
          float an = r2 * 6.283 + position.z * 1.6;
          vec3 dir = vec3(cos(an), 0., sin(an));
          float part = (.5 + floor(s * 1.2)) * .0 + min(.9, s * .42);
          float u0 = r3 * (1. - part);
          vUv = vec2(mix(rc.x, rc.z, u0 + (position.x * .5 + .5) * part), mix(rc.w, rc.y, position.y));
          float air = smoothstep(3., 12., cameraPosition.y - y);       // from above, stalks lean every way and hide their feet
          vec2 lean = vec2(cos(r4 * 31. + position.z * 2.4), sin(r4 * 31. + position.z * 2.4));
          vec3 w = base + dir * position.x * wide * .5 + vec3(0., position.y * tall - .03, 0.);
          w.xz += (lean * .5 + vec2(r3 - .5, r1 - .5)) * (position.z - .5) * uCell * 1.1;
          w.xz += lean * position.y * tall * mix(.1, .42, air);
          vec2 xz = base.xz;
          float gust = textureLod(uNoise, xz / 64. - vec2(.04, .023) * uTime, 0.).g;
          float sway = (gust - .35) * .5 + sin(uTime * 2.6 + xz.x * .7 + xz.y * .5) * .06;
          w.xz += vec2(.86, .51) * sway * position.y * position.y * tall;
          w.y -= abs(sway) * position.y * tall * .15;
          vW = w;
          vC = tint.rgb * tint.rgb * mix(.8, 1., fade);
          vK = vec4(wheat ? 1. : 0., mix(position.y, .45 + .55 * position.y, air * .8), r4, r1);
          vHz = tint.a * 1.5 - .25;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
        }`,fs:`
        uniform sampler2D uTex;
        varying vec2 vUv; varying vec3 vC; varying vec4 vK; varying float vHz;
        void main(){
          vec4 t = texture(uTex, vUv);
          if (t.a < .4) discard;
          float y = vK.y;
          vec3 c;
          if (vK.x > .5) c = mix(vC * vec3(.8, .72, .6), vec3(.5, .33, .1), t.g * .5 + vK.z * .15) * (t.r * 1.15 + .1) * mix(.5, 1., smoothstep(0., .8, y)) * (.72 + .28 * vK.w);
          else {
            c = mix(vC, vec3(.4, .3, .12), vK.z * .55 * smoothstep(.2, .9, y) + t.g * .4) * (t.r * 1.5 + .2) * mix(.45, 1.15, y);
            if (vK.w > .965 && y > .72) c = vK.z > .5 ? vec3(.55, .05, .03) : vec3(.75, .72, .62);
          }
          c = mix(c, SNOW * (t.r * .5 + .7), uSnow * mix(.6, .9, y));
          float hz = horizonVis(vHz);
          vec3 n = normalize(vec3(SUNF.x * .55, 1., SUNF.y * .55));
          float sh = hz > .004 ? hz * shadowAt(vW, n) : 0.;
          vec3 rd = normalize(vW - cameraPosition);
          vec3 o = c * (uSunC * sh / PI_ * (.34 + .34 * y) + amb(vec3(0., 1., 0.)) * uFill * mix(.45, 1., y));
          o += c * uSunC * sh * pow(max(dot(rd, uSunDir), 0.), 4.) * y * .5 * uSunVis;
          gl_FragColor = vec4(fogged(o), 1.);
          /*OUT*/
        }`}),M=new Mn;M.setAttribute("position",l.attributes.position),M.setIndex(l.index),M.instanceCount=d*d;let L=new oe(M,v);L.frustumCulled=!1,L.renderOrder=3,i.add(L),p.push({mesh:L,u:_,cells:d,cell:x,r1:w})}let y=new Map,m=(d,x,E,w)=>{d.image.data.set(E,x*Zh*$h*w),d.addLayerUpdate(x),d.needsUpdate=!0};return{rings:p,build(d){for(let x of p)i.remove(x.mesh),x.mesh.geometry.dispose(),x.mesh.material.dispose();p.length=0,d===0?g(56,1.15,0,34,1.5):d===1?(g(64,.55,0,19,.95),g(64,1.5,17,52,2)):(g(84,.5,0,23,.9),g(84,1.35,21,62,1.8),g(64,3.2,58,112,4))},add(d){y.set(d.index,d.grass)},remove(d){y.delete(d);for(let x=0;x<Vi;x++)o[x]===d&&(o[x]=r.value[x]=-1e9)},update(d,x,E,w,A){let _=Math.floor(d.z/200);for(let U=_-1;U<=_+1;U++){let V=(U%Vi+Vi)%Vi,O=y.get(U);o[V]===U||!O||(m(e,V,O.h,1),m(n,V,O.crop,4),m(s,V,O.tint,4),o[V]=r.value[V]=U)}h.uOrigin.value=E;let v=x.matrixWorld.elements,M=Math.hypot(v[8],v[10])||1,L=-v[8]/M,I=-v[10]/M,z=d.x-w;for(let U of p){if(U.mesh.visible=A,!A)continue;let V=U.cells*U.cell/2,O=Math.max(0,V-3)*.86,D=Math.floor((z+L*O-V)/U.cell),R=_-1,P=R*200,F=Math.floor((d.z+I*O-V)/U.cell),B=F*U.cell-P;U.u.uGrid.value.set(D,0,0,R),U.u.uGrid.value.y=F%4096,U.u.uGrid.value.z=B-F%4096*U.cell}}}}var Gi=8,e_=27,n_=24.5,Kh=.5,Fn=3,Wi=5.05,Gl=2.5,lp=11;function nr(i){let t=i.length,e=new Array(t);for(let n=0;n<t;n++){let s=i[Math.max(0,n-1)],o=i[Math.min(t-1,n+1)];e[n]=(o[1]-s[1])/(o[0]-s[0]||1),n>0&&n<t-1&&(i[n][1]-s[1])*(o[1]-i[n][1])<=0&&(e[n]=0)}return n=>{if(n<=i[0][0])return i[0][1];if(n>=i[t-1][0])return i[t-1][1];let s=0;for(;n>i[s+1][0];)s++;let o=i[s+1][0]-i[s][0],r=(n-i[s][0])/o,a=r*r,c=a*r;return(2*c-3*a+1)*i[s][1]+(c-2*a+r)*o*e[s]+(3*a-2*c)*i[s+1][1]+(c-a)*o*e[s+1]}}var up=nr([[0,3.65],[.1,3.58],[.2,3.3],[.32,2.8],[.45,2.32],[.6,1.92],[.75,1.6],[.88,1.3],[.96,1.07],[1,.82]]),i_=nr([[0,0],[.1,.06],[.2,.28],[.31,.5],[.41,.42],[.52,.17],[.63,.035],[.72,0]]),hp=nr([[0,1.68],[.22,1.68],[.42,1.64],[.6,1.54],[.75,1.38],[.88,1.12],[.96,.78],[1,.4]]),fp=nr([[0,1.9],[.4,1.5],[.7,1.12],[1,.74]]),s_=nr([[0,.27],[.6,.25],[.86,.3],[1,.52]]),dp=nr([[0,3.4],[.4,2.7],[.7,2.35],[1,2.1]]),jh=44,da=7,ti=jh+da*2+1;function o_(i){let t=hp(i),e=fp(i),n=up(i),s=s_(i),o=dp(i),r=i_(i),a=[],c=l=>{let u=s+(e-s)*l,f=1-l;return[t*(1-.115*f**2.3),u]};for(let l=0;l<da;l++)a.push(c(l/da));for(let l=0;l<=jh;l++){let u=l/jh*Math.PI,f=Math.cos(u),h=Math.sin(u),p=t*Math.sign(f)*Math.abs(f)**(2/o),g=r*Math.exp(-((p/(.6*1.68))**4));a.push([p,e+(n-e)*Math.abs(h)**(2/o)+g*Math.min(1,h*3)])}for(let l=da-1;l>=0;l--){let[u,f]=c(l/da);a.push([-u,f])}return a}function pp(i,t){let e=t*Math.PI/2,n=dp(i),s=fp(i);return[hp(i)*Math.cos(e)**(2/n),s+(up(i)-s)*Math.sin(e)**(2/n)]}function Jh(i,t){let e=[],n=[],s=[],o=i.map(([u,f,h=1])=>o_(f).map(([p,g])=>[p*h,1.9+(g-1.9)*h,u]));o.forEach((u,f)=>{let h=o[Math.max(0,f-1)],p=o[Math.min(o.length-1,f+1)];for(let g=0;g<ti;g++){e.push(...u[g]);let y=u[Math.max(0,g-1)],m=u[Math.min(ti-1,g+1)],d=m[0]-y[0],x=m[1]-y[1],E=p[g][0]-h[g][0],w=p[g][1]-h[g][1],A=p[g][2]-h[g][2],_=x*A,v=-d*A,M=d*w-x*E,L=Math.hypot(_,v,M)||1;s.push(-_/L,-v/L,-M/L)}});let r=Math.floor(ti/2)*3+1;if((s[r]<0?-1:1)<0)for(let u=0;u<s.length;u++)s[u]=-s[u];let c=i[i.length-1][0]>i[0][0];for(let u=0;u<o.length-1;u++)for(let f=0;f<ti-1;f++){let h=u*ti+f,p=h+ti,g=h+1,y=p+1;c?n.push(h,g,p,g,y,p):n.push(h,p,g,g,p,y)}if(t)for(let u of t){let f=u<0?0:o.length-1,h=e.length/3,p=o[f];p.forEach(g=>{e.push(...g),s.push(0,0,u)}),e.push(0,1.4*1,p[0][2]),s.push(0,0,u),f&&i[f][1]>.9&&(e[e.length-2]=.68);for(let g=0;g<ti-1;g++)u<0?n.push(h+ti,h+g+1,h+g):n.push(h+ti,h+g,h+g+1);u<0?n.push(h+ti,h,h+ti-1):n.push(h+ti,h+ti-1,h)}let l=new we;return l.setAttribute("position",new re(e,3)),l.setAttribute("normal",new re(s,3)),l.setIndex(n),l.computeBoundingSphere(),l.computeBoundingBox(),l}var Xi=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.i=[]}face(t,e,n,s=0){let o=this.p.length/3;for(let p of t)this.p.push(...p),this.n.push(...e),this.c.push(...n),this.k.push(s);let r=t[1][0]-t[0][0],a=t[1][1]-t[0][1],c=t[1][2]-t[0][2],l=t[2][0]-t[0][0],u=t[2][1]-t[0][1],f=t[2][2]-t[0][2];(a*f-c*u)*e[0]+(c*l-r*f)*e[1]+(r*u-a*l)*e[2]>=0?this.i.push(o,o+1,o+2,o,o+2,o+3):this.i.push(o,o+2,o+1,o,o+3,o+2)}box(t,e,n,s,o,r,a,c=0){this.face([[t,o,n],[s,o,n],[s,o,r],[t,o,r]],[0,1,0],a,c),this.face([[t,e,n],[s,e,n],[s,e,r],[t,e,r]],[0,-1,0],a,c),this.face([[t,e,n],[t,o,n],[t,o,r],[t,e,r]],[-1,0,0],a,c),this.face([[s,e,n],[s,o,n],[s,o,r],[s,e,r]],[1,0,0],a,c),this.face([[t,e,n],[s,e,n],[s,o,n],[t,o,n]],[0,0,-1],a,c),this.face([[t,e,r],[s,e,r],[s,o,r],[t,o,r]],[0,0,1],a,c)}beam(t,e,n,s,o=0){let r=new it(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=new it().crossVectors(r,Math.abs(r.y)>.9?new it(1,0,0):new it(0,1,0)).normalize(),c=new it().crossVectors(r,a),l=(u,f,h)=>[u[0]+(a.x*f+c.x*h)*n,u[1]+(a.y*f+c.y*h)*n,u[2]+(a.z*f+c.z*h)*n];for(let[u,f,h]of[[1,0,a],[-1,0,a],[0,1,c],[0,-1,c]]){let p=u+f,g=u?[[u,-1],[u,1]]:[[-1,f],[1,f]];this.face([l(t,...g[0]),l(e,...g[0]),l(e,...g[1]),l(t,...g[1])],[h.x*p,h.y*p,h.z*p],s,o)}}soft(t,e,n,s,o,r,a,c,l=0,u=0){let f=this.p.length/3,h=4,p=Math.cos(u),g=Math.sin(u),y=[[0,1,2],[1,2,0],[2,0,1]],m=[s/2,o/2,r/2],d=f;for(let[x,E,w]of y)for(let A of[-1,1])for(let _=0;_<=h;_++)for(let v=0;v<=h;v++){let M=[0,0,0],L=(D,R)=>{let P=[-1,-.8,0,.8,1][D];return Math.abs(P)===1?P*R:Math.sign(P)*Math.max(0,R-a)};M[x]=A*m[x],M[E]=L(v,m[E]),M[w]=L(_,m[w]);let I=M.map((D,R)=>Math.max(-m[R]+a,Math.min(m[R]-a,D))),z=M.map((D,R)=>D-I[R]),U=Math.hypot(...z)||1,V=z.map(D=>D/U),O=I.map((D,R)=>D+V[R]*a);if(this.p.push(t+O[0],e+O[1]*p-O[2]*g,n+O[1]*g+O[2]*p),this.n.push(V[0],V[1]*p-V[2]*g,V[1]*g+V[2]*p),this.c.push(...c),this.k.push(l),v<h&&_<h){let D=d;A>0?this.i.push(D,D+1,D+h+2,D,D+h+2,D+h+1):this.i.push(D,D+h+2,D+1,D,D+h+1,D+h+2)}d++}}geometry(){let t=new we;return t.setAttribute("position",new re(this.p,3)),t.setAttribute("normal",new re(this.n,3)),t.setAttribute("aCol",new re(this.c,3)),t.setAttribute("aKind",new re(this.k,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}},pa=`
vec3 onboard(vec3 alb, vec3 n, float ao, float hz){
  float b = borePos(vW.z);
  float sh = (1. - b) * hz;
  sh = sh > .004 ? sh * shadowAt(vW, n) : 0.;
  vec3 c = alb * (uSunC * (max(dot(n, uLDir), 0.) * sh / PI_) + amb(n) * ao * (1. - b * .95));
  return c + alb * (boreSpill(vW.z) * .5 + vec3(.03, .028, .024)) * b;
}
`,r_=`
varying vec3 vP, vPn, vLv;
void main(){ vP = position; vPn = normal; place(position, normal); vLv = (cameraPosition - vW) * mat3(modelMatrix); }`,a_=pa+`
varying vec3 vP, vPn, vLv;
uniform float uEnd, uTail, uSeed, uHz, uBeam;     // uEnd 1: this car has a nose
float box(vec2 p, vec2 h, float r){ vec2 q = abs(p) - h + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float aa(float d){ float w = max(fwidth(d), 1e-4); return smoothstep(w, -w, d); }
void main(){
  vec3 n = normalize(vN), V = normalize(cameraPosition - vW);
  float x = vP.x, y = vP.y, z = vP.z, ax = abs(x);
  float nose = uEnd > .5 ? sat((z - ${Gl.toFixed(2)}) / ${lp.toFixed(2)}) : 0.;
  float flatSide = smoothstep(.55, .8, abs(vPn.x));
  vec3 white = vec3(.83, .845, .86), blue = vec3(.012, .045, .2), gold = vec3(.72, .42, .08), grey = vec3(.2, .215, .235);
  vec3 c = white;
  float gloss = 1.;
  // livery: a deep blue sweep under the windows that swells along the bill, with a fine gold line above it
  float lineTop = mix(1.72, .98, smoothstep(.0, 1., nose)) + .42 * smoothstep(.1, .45, nose) * (1. - smoothstep(.55, 1., nose));
  float lineLow = mix(1.36, .62, smoothstep(.25, 1., nose));
  float rise = y - lineTop;
  c = mix(c, blue, aa(rise) * aa(lineLow - y));
  c = mix(c, gold, aa(abs(y - lineTop - .075) - .022));
  c = mix(c, grey, aa(y - .74 + .1 * nose));
  // roof: soft grey with shallow ribs
  float roof = smoothstep(.72, .86, vPn.y) * (1. - smoothstep(.02, .12, nose)) * step(3.2, y);
  c = mix(c, vec3(.5, .52, .55) * (1. - .12 * smoothstep(.35, .5, abs(fract(x * 4.) - .5))), roof);
  // panel seams
  float seam = aa(abs(fract(z / 4.9 + .13) - .5) * 4.9 - .006) * step(nose, .001) * .35;
  c *= 1. - seam * step(y, 3.2);

  vec3 glow = vec3(0.);
  float glass = 0.;
  // saloon windows
  float endZ = uEnd > .5 ? ${(Gl-1.9).toFixed(2)} : 9.9;
  float wz = fract(z / 1.04 + .5) - .5;
  float inRow = step(z, endZ) * step(-9.9, z);
  float win = box(vec2(wz * 1.04, y - 2.33), vec2(.335, .33), .11);
  float w1 = aa(win) * inRow * flatSide;
  float frame = aa(win - .035) * inRow * flatSide;
  c = mix(c, vec3(.06), frame);
  // doors at the ends of each car
  float dz = uEnd > .5 ? min(abs(z + 11.3), abs(z - 1.55)) : abs(abs(z) - 11.05);
  float door = box(vec2(dz, y - 2.12), vec2(.41, .95), .09);
  c = mix(c, c * .25, aa(abs(door) - .011) * flatSide);
  float dw = box(vec2(dz, y - 2.4), vec2(.17, .27), .08);
  float w2 = aa(dw) * flatSide;
  // windscreen: one dark wraparound pane on the canopy, and the driver's side window
  float w3 = 0.;
  if (nose > .05) {
    float zz = (z - 6.55) / 1.72;
    float ws = length(vec2(zz, x / mix(1.16, .78, sat(zz * .5 + .5)))) - 1.;
    w3 = aa(ws * .8) * smoothstep(.12, .3, vPn.y);
    c = mix(c, vec3(.02), aa(ws * .8 - .05) * smoothstep(.12, .3, vPn.y));
    float sd = box(vec2(z - 4.55 + (y - 2.5) * .55, y - 2.5), vec2(.5, .24), .12);
    w3 = max(w3, aa(sd) * flatSide);
    // lamps: slim slots low on the cheeks
    vec2 lp = vec2(z - 10.15 - (ax - .9) * 1.5, ax - .93);
    float slot = box(vec2(lp.x * .86 + lp.y * .2, lp.y - lp.x * -.24), vec2(.62, .085), .08);
    float up = smoothstep(.1, .3, vPn.y + vPn.z * .4);
    c = mix(c, vec3(.03), aa(slot - .045) * up);
    float led = aa(slot + .012) * up * (.75 + .25 * smoothstep(.1, .3, abs(fract(lp.x * 5.) - .5)));
    float on = .16 + uBeam;
    glow += led * (uTail > .5 ? vec3(1., .02, .01) * (.4 + uBeam * 1.2) : vec3(1., .95, .86) * on * 5.);
    // coupler cover seam
    c *= 1. - .5 * aa(abs(length(vec2(x, y - .78)) - .36) - .006) * smoothstep(.93, .97, nose);
  }
  // running gear in the shade of the skirts
  float bz = abs(abs(z) - 8.75);
  float arch = box(vec2(bz, y - .42), vec2(1.65, .36), .22);
  float gear = aa(arch) * smoothstep(.5, .7, abs(vPn.x)) * step(nose, .42);
  vec3 under = vec3(.018) + vec3(.1, .1, .105) * aa(length(vec2(abs(bz - .0) - 1.22, y - .43)) - .4) * (.6 + .4 * aa(length(vec2(bz - 1.22, y - .43)) - .16)) + vec3(.05) * aa(box(vec2(bz, y - .55), vec2(1.2, .07), .05));
  c = mix(c, under, gear);
  gloss *= 1. - gear;

  glass = max(max(w1, w2), w3);
  float ao = mix(.35, 1., smoothstep(.2, 1.1, y));
  float hz = horizonVis(uHz);
  vec3 o = onboard(c, n, ao, hz) + glow;
  float b = borePos(vW.z);
  vec3 R = reflect(-V, n);
  vec3 env = mirrorAt(R) * (1. - b) + (boreSpill(vW.z) * smoothstep(.2, 1., abs(R.z)) * .6 + .012) * b;
  float fr = pow(1. - max(dot(n, V), 0.), 5.);
  float lampsOn = max(uLamps, b);
  if (glass > .01) {
    // a lit saloon behind the pane: bright ceiling, a row of seat backs, the far windows
    vec3 g = vec3(.008, .01, .012);
    float room = w1 + w2 * .6;
    if (room > .01) {
      vec3 ld = -normalize(vLv);                    // ray into the car, car frame
      float t = 3.1 / max(abs(ld.x), .12);
      float hy = y + ld.y * t, hz2 = z + ld.z * t;
      float ts = (1.2 + .5 * step(.5, fract(uSeed))) / max(abs(ld.x), .12), sy = y + ld.y * ts, sz = z + ld.z * ts;
      vec3 wall = mix(vec3(.62, .55, .44), vec3(1., .93, .8) * 1.5, smoothstep(2.9, 3.3, hy));
      float ow = box(vec2((fract(hz2 / 1.04 + .5) - .5) * 1.04, hy - 2.33), vec2(.33, .33), .1);
      wall = mix(wall, vec3(.05, .06, .09) + uMid * .25, step(ow, 0.));
      float seat = box(vec2((fract(sz / 1.04 + .1) - .5) * 1.04, sy - 1.9), vec2(.17, .62), .12);
      wall = mix(wall, vec3(.05, .09, .2), step(seat, 0.));
      float who = fract(sin(floor(sz / 1.04 + .1) * 12.9 + uSeed * 7.1 + step(0., x) * 3.3) * 4375.5);
      float head = length(vec2((fract(sz / 1.04 + .1) - .28) * 1.04, sy - 2.48)) - .12;
      if (who < .4) wall = mix(wall, vec3(.04, .03, .025), step(head, 0.));
      g += wall * (.035 + .62 * lampsOn) * room;
    }
    float gf = .05 + .95 * fr;
    vec3 go = g + env * min(gf * 1.15 + .05, 1.) + uSunC * sunSpec(n, V, .08) * .05 * hz * (1. - b) * shadowAt(vW, n);
    o = mix(o, go, glass);
  }
  float coat = (.04 + .6 * fr) * gloss * (1. - glass) * (1. - .7 * roof);
  o = mix(o, env, coat);
  float sv = hz * (1. - b);
  if (sv > .01) o += uSunC * sunSpec(n, V, .2) * .045 * gloss * (1. - glass) * sv * shadowAt(vW, n);
  gl_FragColor = vec4(fogged(o), 1.);
  /*OUT*/
}`;function mp(i,t){let e={uHz:{value:-1},uBeam:{value:0}},n=(P,F,B)=>ge({uniforms:{...e,uEnd:{value:P},uTail:{value:F},uSeed:{value:B}},vs:r_,fs:a_}),s=[[-13.5,0,.985],[-13.42,0]];for(let P of[-9,-4,0,Gl])s.push([P,0]);for(let P=1;P<=46;P++){let F=P/46,B=1-(1-F)**1.35*1;s.push([Gl+lp*B,B])}s.push([13.56,1,.97],[13.62,1,.9]);let o=Jh(s,[-1,1]),r=Jh([[-12.25,0,.985],[-12.17,0],[-6,0],[0,0],[6,0],[12.17,0],[12.25,0,.985]],[-1,1]),a=Jh([[-.5,0,.93],[.5,0,.93]]),c=ge({uniforms:e,vs:"attribute vec3 aCol; varying vec3 vC; void main(){ vC = aCol; place(position, normal); }",fs:pa+`varying vec3 vC; void main(){ vec3 n = normalize(vN); gl_FragColor = vec4(fogged(onboard(vC, n, 1., horizonVis(uHz))), 1.);
/*OUT*/
}`.replace("void main","uniform float uHz; void main")}),l=new Xi,u=[.3,.31,.33],f=[.05,.052,.058];for(let P of[-6.2,5.4])l.soft(0,3.68,P,1.7,.2,3.2,.09,[.42,.44,.47]);let h=l.geometry(),p=new Xi;for(let P of[-1,1])p.soft(P*1.12,3.86,0,.07,.62,5.2,.03,[.78,.8,.82]),p.beam([P*.42,3.75,-.9],[P*.42,3.92,-.9],.07,[.5,.2,.12]),p.beam([P*.42,3.75,.9],[P*.42,3.92,.9],.07,[.5,.2,.12]);p.box(-.55,3.9,-1,.55,3.97,1,u),p.beam([0,4,-.8],[0,4.5,.85],.045,f),p.beam([0,4.5,.85],[0,Wi-.06,-.25],.032,f),p.beam([-.62,Wi-.04,-.25],[.62,Wi-.04,-.25],.035,[.2,.2,.2]);for(let P of[-1,1])p.beam([P*.62,Wi-.04,-.25],[P*.86,Wi-.2,-.25],.025,[.2,.2,.2]);let g=p.geometry(),y=0,m=[];for(let P=0;P<Gi;P++){let F=P===0||P===Gi-1,B=F?e_:n_,b=new kn,S=new oe(F?o:r,n(F?1:0,P===Gi-1?1:0,P*1.37));P===Gi-1&&(S.rotation.y=Math.PI),S.castShadow=!0,b.add(S);let C=[],H=(T,N,Z,k)=>{let G=new oe(T,N);G.position.z=Z,k&&(G.rotation.y=Math.PI),G.castShadow=!0,b.add(G),C.push(G)};F||H(h,c,0),(P===1||P===Gi-2)&&H(g,c,P===1?-.6:.6,P!==1),P>0&&H(a,d(),B/2+Kh/2),i.add(b),m.push({index:P,length:B,front:y,pivotFront:B/2-8.75,pivotRear:B/2+8.75,group:b,body:S,extras:C,position:new it,quaternion:new We,curvature:0}),y+=B+Kh}function d(){return d.m??=ge({uniforms:e,vs:"varying vec3 vP; void main(){ vP = position; place(position, normal); }",fs:pa+`uniform float uHz; varying vec3 vP; void main(){ float r = .5 + .5 * cos(vP.z * 60.); gl_FragColor = vec4(fogged(onboard(vec3(.035, .037, .04) * (.5 + r), normalize(vN), .7, horizonVis(uHz))), 1.);
/*OUT*/
}`})}let x=y-Kh,E=new rs(2,2),w=[],A=(P,F)=>ge({transparent:!0,depthWrite:!1,depthTest:!0,blending:pi,uniforms:{uCol:{value:new it(...P)},uSize:{value:F},uAmt:e.uBeam,uDir:{value:new it(0,0,1)}},vs:`uniform float uSize; uniform vec3 uDir; varying vec2 vQ; varying float vF;
      void main(){ vec4 c = modelMatrix * vec4(0., 0., 0., 1.); vec3 to = normalize(cameraPosition - c.xyz); vF = smoothstep(.05, .9, dot(to, uDir));
        vec4 v = viewMatrix * vec4(c.xyz + to * .6, 1.); float s = uSize * (1. + min(-v.z, 400.) * .018); v.xy += position.xy * s; vQ = position.xy; vW = c.xyz; vN = vec3(0.); gl_Position = projectionMatrix * v; }`,fs:`uniform vec3 uCol; uniform float uAmt; varying vec2 vQ; varying float vF;
      void main(){ float r = length(vQ); float g = pow(max(1. - r, 0.), 3.) + exp(-r * r * 60.) * 2.2; gl_FragColor = vec4(uCol * g * vF * uAmt * .5, 1.); }`});for(let P of[-1,1]){let F=new oe(E,A([1,.93,.8],1.5)),B=new oe(E,A([1,.06,.03],.6));F.position.set(P*.95,1.5,10.3),B.position.set(P*.95,1.5,-10.3),F.renderOrder=B.renderOrder=20,m[0].group.add(F),m[Gi-1].group.add(B),w.push([F,0,1],[B,Gi-1,-1])}let _={},v={},M=new se,L=new We,I=new it,z=new it,U=new it,V=new it(0,1,0),O=new it(0,0,1);function D(P,F,B,b){let S=Math.min(1,B/30);for(let C of m){t.frameAt(P-C.front-C.pivotFront,_),t.frameAt(P-C.front-C.pivotRear,v),C.position.set((_.x+v.x)/2,(_.y+v.y)/2,(_.z+v.z)/2),U.set(_.x-v.x,_.y-v.y,_.z-v.z).normalize(),I.crossVectors(V,U).normalize(),z.crossVectors(U,I),C.quaternion.setFromRotationMatrix(M.makeBasis(I,z,U)),C.curvature=(_.curvature+v.curvature)/2;let H=C.index*2.37;L.setFromAxisAngle(O,S*.0016*Math.sin(F*1.9+H)-C.curvature*Math.min(B*B,3600)*.0045),C.quaternion.multiply(L),C.position.y+=S*.003*Math.sin(F*7.4+H),C.group.position.set(C.position.x,C.position.y,C.position.z-b),C.group.quaternion.copy(C.quaternion)}for(let[C,H,T]of w)C.material.uniforms.uDir.value.set(0,0,T).applyQuaternion(m[H].quaternion),C.visible=e.uBeam.value>.01}let R={};return{vehicles:m,length:x,shared:e,update:D,partMaterial:c,localToWorld(P,F,B,b,S=new it){let C=m[P];return S.set(F,B,b).applyQuaternion(C.quaternion).add(C.position)},pointAlong(P,F,B,b,S=new it){return t.frameAt(P-F,R),S.set(R.x+R.sx*B,R.y+b,R.z+R.sz*B)}}}var ei=1.28,Gn=1.56,Wl=2.95,qi=3.42,ln=-9.88,gn=9.88,ir=1.04,sn=2.33,gp=.33,ho=.335;var c_=pa+`
varying vec3 vC, vP; varying float vK; uniform float uHz, uLight; uniform sampler2D uScreen;
void main(){
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 V = normalize(cameraPosition - vW), c = vC;
  int k = int(vK + .5);
  vec4 g = texture(uNoise, vP.xz * .9 + vP.y * .7);
  if (k == 1) { c *= .82 + .36 * texture(uNoise, vec2(vP.x + vP.z, vP.y) * 2.6).b; c *= 1. + .12 * step(.5, fract((vP.x + vP.z) * 14.)) * step(.5, fract(vP.y * 14.)); }
  if (k == 6) { float s = step(.36, abs(vP.x + .27)); c = mix(vec3(.05, .07, .115), vec3(.1, .09, .08), s) * (.75 + .5 * texture(uNoise, vP.xz * 3.).b) ; c = mix(c, vec3(.4, .26, .07), smoothstep(.012, .004, abs(abs(vP.x + .27) - .34))); }
  if (k == 3) c *= .8 + .4 * texture(uNoise, vec2(vP.z * .3, vP.x * 2.4 + vP.y * 2.)).g;
  float b = borePos(vW.z), hz = horizonVis(uHz);
  float sh = hz * (1. - b); sh = sh > .004 ? sh * shadowAt(vW, n) : 0.;
  // daylight through the windows falls off toward the aisle
  float win = smoothstep(2.2, .0, abs(abs(vP.x) - 1.5)) * smoothstep(3.6, 2.1, vP.y) * .5 + .24;
  vec3 day = (amb(vec3(sign(vP.x) * .6, .45, 0.)) * .8 + uHorS * .12) * win * (1. - b * .96);
  float side = .6 + .4 * max(dot(n, vec3(sign(vP.x), .25, 0.)), 0.);
  vec3 lampc = vec3(1., .9, .74) * uLight * (.55 + .45 * n.y * .5 + .2) * (.75 + .25 * smoothstep(1.3, 3., vP.y));
  float occ = mix(.45, 1., smoothstep(1.28, 1.9, vP.y));
  vec3 o = c * (uSunC * max(dot(n, uLDir), 0.) * sh / PI_ + day * side + lampc * occ + uSunC * uSunVis * hz * (1. - b) * .02);
  if (k == 4) { float fr = .04 + .6 * pow(1. - max(dot(n, V), 0.), 5.); o += (skyBase(normalize(vec3(reflect(-V, n).x, .25, reflect(-V, n).z))) * (1. - b) * .35 + .2 * uLight) * fr; }
  if (k == 2) o = vec3(1., .93, .8) * (.55 + 1.5 * uLight);
  if (k == 5) { vec2 q = vec2(vP.x / 1.1 * -.5 + .5, (vP.y - 2.98) / .17); o = texture(uScreen, q).rgb * 1.3; }
  gl_FragColor = vec4(o, 1.);
  /*OUT*/
}`,l_=`attribute vec3 aCol; attribute float aKind; varying vec3 vC, vP; varying float vK; void main(){ vC = aCol; vK = aKind; place(position, normal); vP = position;
#ifdef USE_INSTANCING
vP = (instanceMatrix * vec4(position, 1.)).xyz;
#endif
}`;function xp(i){let t=i.vehicles[Fn],e=document.createElement("canvas");e.width=1024,e.height=160;let n=new os(e);n.colorSpace=je;let s={uHz:i.shared.uHz,uLight:{value:.3},uScreen:{value:n}},o=ge({side:Ie,uniforms:s,vs:l_,fs:c_}),r=new kn;r.visible=!1;let a=new Xi,c=[.5,.47,.42],l=[.56,.545,.51],u=[.3,.29,.28];a.face([[-Gn,ei,ln],[Gn,ei,ln],[Gn,ei,gn],[-Gn,ei,gn]],[0,1,0],[.1,.1,.1],6);let f=[ln],h=Math.ceil(ln/ir+.5),p=Math.floor(gn/ir-.5);for(let T of[-1,1]){let N=T*Gn,Z=T*1.655,k=[-T,0,0],G=(K,nt,st,rt,Q=N,j=N)=>a.face([[Q,K,nt],[j,st,nt],[j,st,rt],[Q,K,rt]],k,c);a.face([[N,ei,ln],[N,1.62,ln],[N,1.62,gn],[N,ei,gn]],k,[.4,.36,.31]),G(1.62,ln,sn-.4,gn),G(sn+.4,ln,Wl,gn);let X=ln;for(let K=h;K<=p;K++){let nt=K*ir,st=nt-ho,rt=nt+ho;G(sn-.4,X,sn+.4,st-.06),X=rt+.06;let Q=.13,j=[],tt=[],et=(ut,pt,mt,xt)=>{for(let[lt,J,dt]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let Mt=0;Mt<=3;Mt++){let Pt=(dt+Mt/3)*Math.PI/2;xt.push([nt+lt*(ut-mt)+Math.cos(Pt)*mt,sn+J*(pt-mt)+Math.sin(Pt)*mt])}};et(ho+.055,gp+.06,Q+.04,j),et(ho-.02,gp-.015,Q,tt);for(let ut=0;ut<j.length;ut++){let pt=(ut+1)%j.length,mt=(j[ut][0]+j[pt][0])/2-nt,xt=(j[ut][1]+j[pt][1])/2-sn,lt=Math.hypot(mt,xt);a.face([[N,j[ut][1],j[ut][0]],[N,j[pt][1],j[pt][0]],[Z,tt[pt][1],tt[pt][0]],[Z,tt[ut][1],tt[ut][0]]],[-T*.5,-xt/lt*.8,-mt/lt*.8],l);let J=Pt=>{let ht=Math.abs(Pt[0]-nt)/(ho+.06),It=Math.abs(Pt[1]-sn)/.4,bt=Math.max(ht,It)||1;return[nt+(Pt[0]-nt)/bt,sn+(Pt[1]-sn)/bt]},dt=J(j[ut]),Mt=J(j[pt]);if(a.face([[N,j[ut][1],j[ut][0]],[N,j[pt][1],j[pt][0]],[N,Mt[1],Mt[0]],[N,dt[1],dt[0]]],k,c),Math.abs(dt[0]-Mt[0])>1e-4&&Math.abs(dt[1]-Mt[1])>1e-4){let Pt=nt+Math.sign(dt[0]+Mt[0]-2*nt)*(ho+.06),ht=sn+Math.sign(dt[1]+Mt[1]-2*sn)*.4;a.face([[N,dt[1],dt[0]],[N,Mt[1],Mt[0]],[N,ht,Pt],[N,ht,Pt]],k,c)}}a.box(Math.min(N,N-T*.05),sn-.43,st,Math.max(N,N-T*.05),sn-.405,rt,l),a.soft(N-T*.012,sn+.315,nt,.02,.05,ho*1.8,.008,[.8,.78,.72])}G(sn-.4,X,sn+.4,gn),a.face([[N,Wl,ln],[N,qi+.2,ln],[N,qi+.2,gn],[N,Wl,gn]],k,c);let Y=[[Gn,Wl],[1.5,3.12],[1.3,3.27],[.95,3.36],[.5,qi],[0,qi+.015]];for(let K=0;K<Y.length-1;K++){let[nt,st]=Y[K],[rt,Q]=Y[K+1],j=Math.hypot(rt-nt,Q-st);a.face([[T*nt,st,ln],[T*rt,Q,ln],[T*rt,Q,gn],[T*nt,st,gn]],[-T*(Q-st)/j,-(nt-rt)/j,0],l)}a.box(Math.min(T*.86,T*.98),3.335,ln+.2,Math.max(T*.86,T*.98),3.35,gn-.2,l,2),a.box(Math.min(T*Gn,T*1.06),2.86,ln,Math.max(T*Gn,T*1.06),2.885,gn,[.5,.5,.5],4),a.box(Math.min(T*1.08,T*1.04),2.84,ln,Math.max(T*1.08,T*1.04),2.92,gn,[.6,.6,.62],4);for(let K=h;K<=p;K+=2)a.box(Math.min(T*Gn,T*1.06),2.8,(K+.5)*ir-.015,Math.max(T*Gn,T*1.06),2.862,(K+.5)*ir+.015,[.45,.45,.46],4);for(let[K,nt]of[[-7.6,.52],[-4.1,.6],[1.2,.5],[3.4,.62],[6.1,.5]])a.soft(T*1.3,3,K*T,.36,.22,nt,.05,T>0?[.3,.06,.05]:[.08,.1,.12])}for(let T of[-1,1]){let N=T<0?ln:gn,Z=[0,0,-T];a.face([[-Gn,ei,N],[-.7,ei,N],[-.7,qi,N],[-Gn,qi,N]],Z,c),a.face([[.16,ei,N],[Gn,ei,N],[Gn,qi,N],[.16,qi,N]],Z,c),a.face([[-.7,3.2-.25,N],[.16,2.95,N],[.16,qi,N],[-.7,qi,N]],Z,c),a.face([[-.7,ei,N+T*.03],[.16,ei,N+T*.03],[.16,2.95,N+T*.03],[-.7,2.95,N+T*.03]],Z,[.33,.35,.38],4),a.face([[-.42,1.9,N+T*.02],[-.12,1.9,N+T*.02],[-.12,2.6,N+T*.02],[-.42,2.6,N+T*.02]],Z,[.05,.06,.07],4),a.face([[-.55,2.98,N-T*.012],[.55,2.98,N-T*.012],[.55,3.15,N-T*.012],[-.55,3.15,N-T*.012]],Z,[0,0,0],5)}let g=new oe(a.geometry(),o);g.castShadow=!0,r.add(g);let y=new Xi;for(let T of[-1,1])y.face([[T*1.64,sn-.42,ln],[T*1.64,sn+.42,ln],[T*1.64,sn+.42,gn],[T*1.64,sn-.42,gn]],[-T,0,0],l);let m=new oe(y.geometry(),ge({side:Ie,transparent:!0,depthWrite:!1,blending:pi,uniforms:s,vs:"varying vec3 vP, vL; void main(){ vP = position; place(position, normal); vL = (vW - cameraPosition) * mat3(modelMatrix); }",fs:`uniform float uLight; varying vec3 vP, vL;
      void main(){
        vec3 d = normalize(vL); d.x = -d.x;
        float t = 3.1 / max(abs(d.x), .08), y = vP.y + d.y * t, z = vP.z + d.z * t;
        vec3 c = vec3(.46, .42, .35) * smoothstep(1.2, 2.6, y);
        c = mix(c, vec3(1.6, 1.45, 1.2), smoothstep(3.2, 3.3, y) * (1. - smoothstep(3.5, 3.7, y)));
        vec2 w = abs(vec2((fract(z / 1.04 + .5) - .5) * 1.04, y - 2.33)) - vec2(.22, .22);
        c *= 1. - .9 * smoothstep(.12, .09, length(max(w, 0.)));
        float ts = 1.1 / max(abs(d.x), .08), sy = vP.y + d.y * ts, sz = fract((vP.z + d.z * ts) / 1.04 + .1) - .5;
        c = mix(c, vec3(.03, .06, .16), smoothstep(.2, .16, abs(sz)) * smoothstep(2.56, 2.5, sy));
        float fr = .06 + .94 * pow(1. - abs(d.x), 5.);
        gl_FragColor = vec4(c * fr * uLight * 1.1, 1.);
        /*OUT*/
      }`}));m.renderOrder=30,r.add(m);let d=new Xi,x=[.035,.075,.2],E=[.8,.79,.75],w=[.16,.165,.18];d.soft(0,1.69,.02,.43,.16,.48,.06,x,1),d.soft(0,2.08,-.27,.43,.76,.13,.055,x,1,-.2),d.soft(0,2.42,-.35,.37,.2,.15,.055,x,1,-.2),d.soft(0,2.43,-.333,.3,.2,.145,.05,E,1,-.2);for(let T of[-.235,.235])d.soft(T,1.9,-.06,.05,.05,.4,.02,w,4);d.box(-.2,ei,-.14,.2,1.6,.1,[.1,.105,.115]),d.soft(0,2.02,-.375,.36,.26,.02,.009,[.2,.2,.21],4,-.2);let A=[],_=[1.28,.8,.32,-.86,-1.3];for(let T=h;T<=p;T++)for(let N of _)A.push([N,T*ir-.2]);let v=new di(d.geometry(),o,A.length),M=new se;A.forEach(([T,N],Z)=>v.setMatrixAt(Z,M.makeTranslation(T,0,N))),v.castShadow=!0,v.frustumCulled=!1,r.add(v);let L=new Xi,I=1.28,z=1.27;L.soft(I,1.985,z,.4,.02,.27,.009,[.34,.33,.32],4);for(let T of[-.17,.17])L.beam([I+T,1.975,z+.1],[I+T,1.87,z+.3],.008,[.4,.4,.4],4);L.box(I-.17,1.996,z-.1,I+.05,2.035,z+.07,[.02,.018,.018],4),L.box(I-.162,2.03,z-.092,I+.042,2.037,z+.062,[.3,.02,.015],0),L.box(I-.155,2.036,z-.085,I-.065,2.046,z+.055,[.82,.8,.74],0),L.soft(I-.11,2.048,z-.015,.022,.014,.022,.006,[.55,.03,.04]);for(let[T,N,Z]of[[-.03,-.06,[.78,.5,.07]],[-.03,-.02,[.75,.22,.09]],[.015,-.05,[.1,.28,.05]],[.01,.02,[.45,.2,.07]],[-.035,.035,[.75,.3,.18]]])L.soft(I+T,2.045,z+N,.036,.022,.036,.009,Z);L.beam([I-.16,2.048,z+.085],[I+.05,2.048,z+.075],.003,[.55,.36,.18]),L.beam([I-.16,2.048,z+.095],[I+.05,2.048,z+.083],.003,[.55,.36,.18]),L.soft(I+.125,2.08,z+.01,.062,.17,.062,.026,[.16,.3,.06],4),L.soft(I+.125,2.075,z+.01,.064,.085,.064,.027,[.7,.74,.55]),L.soft(I+.125,2.177,z+.01,.034,.026,.034,.01,[.8,.8,.78]);let U=new oe(L.geometry(),o);U.castShadow=!0,r.add(U),t.group.add(r);let V=new kn;V.visible=!1;let O=document.createElement("canvas");O.width=1024,O.height=256;let D=new os(O);D.colorSpace=je;let R=new Xi,P=[.028,.03,.034],F=[.06,.063,.07];R.soft(0,2.06,5.95,2.3,.12,.7,.05,P,1),R.soft(0,2.2,5.86,1.14,.34,.09,.04,P,1,.3),R.soft(0,1.98,5.5,2.2,.06,.5,.025,F,0);for(let T of[-1,1])R.soft(T*1.08,1.98,4.7,.24,.4,1.3,.05,F);R.face([[-1.6,.6,5.72],[1.6,.6,5.72],[1.6,2.1,5.72],[-1.6,2.1,5.72]],[0,0,-1],[.07,.072,.08]),R.face([[-1.6,1,2],[1.6,1,2],[1.6,1,6],[-1.6,1,6]],[0,1,0],[.05,.05,.055]);for(let T of[-1,1])R.face([[T*1.6,.9,2],[T*1.6,.9,6.6],[T*1.6,2.02,6.6],[T*1.6,2.02,2]],[-T,0,0],[.09,.092,.1]);for(let[T,N]of[[-.86,[.5,.5,.52]],[.86,[.4,.05,.04]]])R.beam([T,1.98,5.5],[T,2.14,5.44],.012,[.5,.5,.5],4),R.soft(T,2.15,5.435,.11,.035,.035,.015,N,4);let B=[];for(let T=0;T<=24;T++){let N=T/24*Math.PI;B.push([Math.cos(N)*1.5,1.98+Math.sin(N)**.62*1.2,6.1-Math.sin(N)*1])}for(let T=0;T<24;T++)R.beam(B[T],B[T+1],.055,P);for(let T=0;T<24;T++){let N=B[T],Z=B[T+1];R.face([N,Z,[Z[0]*1.45,Z[1]+.5,Z[2]-.5],[N[0]*1.45,N[1]+.5,N[2]-.5]],[0,-.5,-.8],[.1,.1,.11])}R.beam([-.2,2.2,7],[.75,2.36,6.8],.008,[.02,.02,.02]);let b=new oe(R.geometry(),o);V.add(b);let S=new oe(new rs(1.06,.265),new Es({map:D,toneMapped:!1,side:Ie}));S.rotation.order="YXZ",S.rotation.set(-.3,Math.PI,0),S.position.set(0,2.215,5.79),V.add(S),i.vehicles[0].group.add(V);let C="",H="";return{group:r,desk:V,uniforms:s,sit(T){U.position.x=T>0?0:-2.58},show(T){r.visible=T==="seat",V.visible=T==="cab",t.body.layers[T==="seat"?"disable":"enable"](0),i.vehicles[0].body.layers[T==="cab"?"disable":"enable"](0);for(let N of t.extras)N.visible=T!=="seat"},sign(T){if(T===C)return;C=T;let N=e.getContext("2d");N.fillStyle="#0a0806",N.fillRect(0,0,1024,160),N.fillStyle="#ffb04a",N.font="600 92px system-ui, sans-serif",N.textAlign="center",N.textBaseline="middle",N.fillText(T,512,84,990),n.needsUpdate=!0},instruments({kmh:T,max:N,next:Z,dist:k,clock:G}){let X=`${T}|${Z}|${k}|${G}`;if(X===H)return;H=X;let Y=O.getContext("2d");Y.fillStyle="#06090d",Y.fillRect(0,0,1024,256),Y.strokeStyle="#1d2a36",Y.lineWidth=4;for(let K of[8,352,696])Y.strokeRect(K,8,320,240);Y.textAlign="center",Y.fillStyle="#e8f2fa",Y.font="700 120px system-ui, sans-serif",Y.fillText(T,512,150),Y.font="500 30px system-ui, sans-serif",Y.fillStyle="#7f95a8",Y.fillText("km/h",512,190),Y.fillStyle="#16222d",Y.fillRect(372,212,280,14),Y.fillStyle="#f0b04a",Y.fillRect(372,212,280*Math.min(1,T/N),14),Y.fillStyle="#7f95a8",Y.fillText("NEXT",168,60),Y.fillStyle="#ffce7a",Y.font="600 42px system-ui, sans-serif",Y.fillText(Z,168,120,300),Y.fillStyle="#e8f2fa",Y.fillText(k,168,190),Y.fillStyle="#7f95a8",Y.font="500 30px system-ui, sans-serif",Y.fillText("TIME",856,60),Y.fillStyle="#e8f2fa",Y.font="600 72px system-ui, sans-serif",Y.fillText(G,856,150),Y.fillStyle="#3ddc84",Y.beginPath(),Y.arc(790,208,10,0,7),Y.fill(),Y.font="500 26px system-ui, sans-serif",Y.fillText("ATC",850,217),D.needsUpdate=!0}}}var on={ASHLAR:0,BRICK:1,SLATE:2,TILE:3,BALLAST:4,PAVING:5,PLASTER:6,TIMBER:7},vp=[4,2,2,2,1,3,4,2];function yp(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.clearRect(0,0,256,256);let n=zn(911),s=(c,l,u,f,h)=>{e.save(),e.translate(c,l),e.rotate(f);let p=70+n()*38,g=38+n()*24;e.fillStyle=`hsl(${p} ${g}% ${h}%)`,e.beginPath(),e.moveTo(0,-u),e.quadraticCurveTo(u*.28,-u*.42,u*.86,-u*.3),e.quadraticCurveTo(u*.6,u*.2,u*.42,u*.5),e.quadraticCurveTo(u*.1,u*.42,0,u*.74),e.quadraticCurveTo(-u*.1,u*.42,-u*.42,u*.5),e.quadraticCurveTo(-u*.6,u*.2,-u*.86,-u*.3),e.quadraticCurveTo(-u*.28,-u*.42,0,-u),e.fill(),e.strokeStyle=`hsl(${p} ${g-8}% ${h+14}%)`,e.lineWidth=1,e.beginPath(),e.moveTo(0,u*.6),e.lineTo(0,-u*.75),e.stroke(),e.restore()},o=[],r=8;for(let c=0;c<r;c++){let l=-Math.PI/2+(c/(r-1)-.5)*4.3+(n()-.5)*.45,u=256*(.17+n()*.23),f=(n()-.5)*1.1,h=256/2+(n()-.5)*26,p=256*.57+(n()-.5)*26;e.strokeStyle="hsl(52 24% 12%)",e.lineWidth=2.6,e.beginPath(),e.moveTo(h,p);let g=7;for(let y=1;y<=g;y++){l+=f/g,h+=Math.cos(l)*u/g,p+=Math.sin(l)*u/g,e.lineTo(h,p);let m=(y%2?1:-1)*(6+n()*11);o.push([h-Math.sin(l)*m,p+Math.cos(l)*m,14.5-y/g*5+n()*5.5,l+Math.PI/2+(y%2?.75:-.75)]),n()<.45&&o.push([h+(n()-.5)*24,p+(n()-.5)*24,7+n()*7,n()*6.28])}e.stroke()}for(let c=0;c<o.length;c++){let[l,u,f,h]=o[c*37%o.length];s(l,u,f,h+(n()-.5)*.9,9+c/o.length*21+n()*7)}let a=new os(t);return a.colorSpace=je,a.anisotropy=4,a.premultiplyAlpha=!1,a}function Xl(){let i=document.createElement("canvas");i.width=1024,i.height=384;let t=new os(i);t.colorSpace=je,t.anisotropy=8;let e='"Zen Kaku Gothic New", "Noto Sans CJK JP", "Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif';function n(s,o=1){let r=i.getContext("2d",{willReadFrequently:!0});r.fillStyle="#f7f7f3",r.fillRect(0,0,1024,384),r.textBaseline="middle",r.textAlign="center",r.fillStyle="#15181f";let a=(f,h,p,g,y)=>{r.font=`${p} ${g}px ${e}`;let m=r.measureText(f).width;m>y&&(r.font=`${p} ${Math.floor(g*y/m)}px ${e}`),r.fillText(f,512,h)};a(s.kanji,92,900,132,900),a(s.kana,188,700,38,800),a(s.name,242,700,56,900),r.fillStyle="#e8792b",r.fillRect(0,290,1024,60),r.fillStyle="#1b3f94",r.fillRect(0,350,1024,10);let[c,l]=o>0?[s.after,s.before]:[s.before,s.after];r.fillStyle="#fff",r.font=`700 40px ${e}`,r.textAlign="left",r.fillText(c,40,322),r.textAlign="right",r.fillText(l,984,322),r.beginPath();let u=o>0?-1:1;r.moveTo(512+u*34,320),r.lineTo(512-u*18,300),r.lineTo(512-u*18,340),r.fill(),t.needsUpdate=!0}return n({name:"Shin-Fuji",kanji:"\u65B0\u5BCC\u58EB",kana:"\u3057\u3093\u3075\u3058",before:"Mishima",after:"Shizuoka"}),{texture:t,draw:n}}var yt={PLASTER:0,BRICK:1,ASHLAR:2,SLATE:3,TILE:4,PAINT:5,GLASS:6,IRON:7,TIMBER:8,SLEEPER:9,RUST:10,LAMP:11,PAVING:12,WHITE:13,STONE:14,STRAW:15,SIGNAL:16,COPING:17,GRAVEL:18,LEAD:19},Os=i=>ye(i),rn=(i,t,e,n,s,o,r,a,c,l)=>({layer:i,tone:t,grain:e,joint:n,jointAmount:s,bump:o,ao:r,hue:a,weather:c,metres:l??vp[i]}),fs=on.PLASTER,Qh=[rn(fs,.16,.14,9077364,0,.9,0,.1,.35),rn(on.BRICK,.34,.3,11049606,.85,1,.6,.55,.35),rn(on.ASHLAR,.28,.32,11181447,.8,1,.75,.45,.45),rn(on.SLATE,.3,.2,2303274,.75,1,.85,.35,.3),rn(on.TILE,.36,.28,4860958,.7,1,.8,.5,.5),rn(fs,.05,.06,0,0,.2,0,0,.2),rn(fs,0,0,0,0,.12,0,0,0),rn(fs,.1,.12,0,0,.3,0,.1,.25),rn(on.TIMBER,.28,.4,1314828,.85,1,.6,.2,.35),rn(on.TIMBER,.12,.62,525829,.9,1.2,.7,.25,.5,1.3),rn(fs,.35,.3,0,0,.6,0,.4,.5,1),rn(fs,0,.05,0,0,0,0,0,0),rn(on.PAVING,.2,.32,4998716,.85,1,.5,.25,.45),rn(fs,.05,.1,0,0,.2,0,0,.3),rn(on.BALLAST,.22,.4,0,0,.7,.25,.3,.3,.7),rn(on.TIMBER,.25,.55,5915418,.55,1.3,.55,.3,.35,.9),rn(fs,0,0,0,0,0,0,0,0),rn(on.PAVING,.14,.34,5919560,.5,.8,.35,.2,.45,2.4),rn(on.BALLAST,.3,.3,2761756,.35,.8,.45,.3,.45,.7),rn(fs,.2,.2,0,0,.4,0,.1,.4)],Re=i=>`vec3(${ye(i).map(e=>e.toFixed(5)).join(", ")})`,ql=i=>i.map(t=>new it(...ye(t))),ma=`
vec3 bumped(vec2 slope, float k){
  vec3 n = normalize(vN);
  bool flatN = abs(n.y) > .93;
  vec3 t = normalize(flatN ? vec3(1., 0., 0.) : vec3(n.z, 0., -n.x) + vec3(1e-5, 0., 0.));
  vec3 b = flatN ? vec3(0., 0., 1.) : cross(n, t);
  vec2 s = (slope - .5) * k * 4.;
  return normalize(n + t * s.x + b * s.y);
}
`;function _p(i,t,e,n){let s={uA:{value:t.albedo},uB:{value:t.normal}},o=`uniform sampler2DArray uA, uB;
`,r={uK0:{value:Qh.map(_=>new Ae(_.layer,1/_.metres,_.tone,_.grain))},uK1:{value:Qh.map(_=>new Ae(...ye(_.joint),_.jointAmount))},uK2:{value:Qh.map(_=>new Ae(_.bump,_.ao,_.hue,_.weather))},uRender:{value:ql([15525850,14998726,13810060,15657698,13217928,15328990,14471088,15131352])},uBrick:{value:ql([10112820,9062965,11100220,8144438,9656639,10508869,8802362,10047544])},uRoof:{value:ql([4936543,5857645,4409941,6975352,5200491,6050640,4146769,7034184])},uDoor:{value:ql([2312759,7153185,2308702,14209728,3878952,2905425,5906219,1912870])}},a=_=>ge({uniforms:{...s,...r},defines:_?{INST:1}:{},vs:`
      attribute vec3 aColor; attribute vec4 aInfo;
      #ifdef INST
      attribute vec4 iData;
      #endif
      varying vec2 vUv; varying vec3 vCol; varying vec4 vInfo; varying vec4 vDat;
      void main(){
        vUv = uv; vCol = aColor; vInfo = aInfo;
        #ifdef INST
        vDat = iData;
        vec3 p = position;
        if (iData.z > .97 && uInside < .5) p *= 0.;
        place(p, normal);
        #else
        vDat = vec4(0., aInfo.w, 0., 0.);
        place(position, normal);
        #endif
      }`,fs:o+ma+`
      varying vec2 vUv; varying vec3 vCol; varying vec4 vInfo; varying vec4 vDat;
      uniform vec4 uK0[20], uK1[20], uK2[20];
      uniform vec3 uRender[8], uBrick[8], uRoof[8], uDoor[8];
      int pick(float key, float o){ return int(fract(key * 7.31 + o) * 7.999); }
      void main(){
        int k = int(vInfo.x + .5);
        vec4 p0 = uK0[k], p1 = uK1[k], p2 = uK2[k];
        vec3 st = vec3(vUv * p0.y, p0.x);
        vec4 a = texture(uA, st), b = texture(uB, st);
        vec3 c = vCol;
        float seed = floor(vDat.x * 997. + .5);
        #ifdef INST
        float key = floor(vDat.w * 997. + .5) / 997.;
        int mode = int(vInfo.z + .5);
        if (mode == 1) c = uRender[pick(key, 0.)];
        else if (mode == 2) c = uBrick[pick(key, .37)];
        else if (mode == 3) c = uRoof[pick(key, .61)];
        else if (mode == 4) c = uDoor[pick(key, .83)];
        else if (mode == 5) c = mix(c, ${Re(9275776)}, smoothstep(.0, .4, fract(vDat.x * 7.7)) * .85);
        c *= (fract(vDat.x * 13.7) - .5) * .2 + 1.;
        #endif
        float wx = texture(uNoise, (vW.xz + vec2(vW.y * .8, vW.y * .37)) / 8.).g - .5;
        c *= (a.r - .5) * p0.z * 2. + 1.;
        c *= (a.b - .5) * p0.w * 2. + 1.;
        c *= 1. + vec3(.34, .04, -.3) * (b.z - .5) * p2.z;
        c = mix(c, p1.rgb, a.g * p1.a);
        c *= mix(1., a.a, p2.y);
        c *= wx * p2.w + 1.;
        vec3 n = bumped(b.xy, p2.x);
        float tun = vDat.z;
        float sn = (k == 6 || k == 11 || k == 16) ? 0. : snowOn(normalize(vN), vW) * (1. - tun) * (k == 9 ? .7 : 1.);
        c = mix(c, SNOW, sn * .95); n = normalize(mix(n, normalize(vN), sn * .8));
        float ao = 1. - tun * .9;
        vec3 o = lit(c, n, ao, horizonVis(vDat.y) * (1. - tun), 0.);
        if (tun > .01) o += c * (boreSpill(vW.z) * .55 * tun + tun * .011);
        vec3 V = normalize(cameraPosition - vW);
        float h1 = fract(sin(floor(vInfo.y + .5) * 12.9898 + seed * .7853) * 43758.5453);
        if (k == 6) {
          float h2 = fract(h1 * 17.31 + .27);
          float fr = .04 + .96 * pow(1. - max(dot(n, V), 0.), 5.);
          o = o * .3 + mirrorAt(reflect(-V, normalize(vN))) * (fr * .9 + .1);
          float drape = texture(uNoise, vUv * vec2(.19, .11) + vec2(h2, h1)).r;
          o += mix(vec3(1., .47, .14), vec3(1., .66, .3), h2) * (drape * .9 + .45) * (h2 * .8 + .5) * step(h1, .46) * uLamps * 1.05;
        } else if (k == 11) o += vec3(1., .6, .22) * uLamps * 5.5;
        else if (k == 16) o += vCol * (uLamps * 3.2 + .25);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),c=a(!1),l=a(!0),u=ge({side:Ie,vs:`
      attribute vec3 aColor; attribute vec4 iData; varying vec2 vUv; varying vec3 vCol; varying vec4 vDat;
      void main(){ vUv = uv; vCol = aColor; vDat = iData; place(position, normal); }`,fs:`
      varying vec2 vUv; varying vec3 vCol; varying vec4 vDat;
      void main(){
        vec3 n = normalize(vN), V = normalize(cameraPosition - vW);
        float wound = texture(uNoise, vUv * vec2(1.7, .23) + vec2(vDat.x, vDat.x * 3.7)).b;
        float cl = texture(uNoise, vUv * vec2(.55, .4) + vec2(vDat.x * 5.1, vDat.x)).g;
        vec3 c = vCol * ((wound - .5) * 1.25 + 1.) * ((cl - .5) * .55 + 1.) * ((fract(vDat.x * 13.7) - .5) * .3 + 1.);
        c = mix(c, SNOW, snowOn(n, vW));
        float hz = horizonVis(vDat.y);
        vec3 o = lit(c, n, 1., hz, .05);
        float gr = 1. - abs(dot(n, V)); gr *= gr;
        o += c * uSunC * .2 * pow(max(dot(-V, uSunDir), 0.), 3.) * gr * hz * uSunVis * 1.9 + c * uBounce * 1.05 + c * uHorS * .09;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),f=ge({vs:`
      attribute vec3 aColor; attribute vec4 iData; varying vec3 vCol; varying vec4 vDat;
      void main(){ vCol = aColor; vDat = iData; place(position, normal); }`,fs:`
      varying vec3 vCol; varying vec4 vDat;
      void main(){
        vec3 c = vCol * (fract(vDat.x * 17.3) * .5 + .72);
        vec3 o = lit(c, normalize(vN), 1., horizonVis(vDat.y), 0.) + c * (uBounce * .8 + uMid * .13);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),h=ge({uniforms:s,vs:`
      attribute vec4 aStone; attribute vec3 aWall; varying vec2 vUv; varying vec4 vS; varying vec3 vWl;
      void main(){ vUv = uv; vS = aStone; vWl = aWall; place(position, normal); }`,fs:o+ma+`
      varying vec2 vUv; varying vec4 vS; varying vec3 vWl;
      bool is(float k){ return abs(vWl.z - k) < .5; }
      void main(){
        bool reveal = is(5.), dressed = is(1.) || reveal, coping = is(2.), deck = is(3.), pitched = is(4.), rubble = is(7.);
        vec2 st = rubble ? vUv * .31 : deck ? vUv : pitched ? vUv * vec2(.074, .148) : (dressed || coping) ? vUv * .19 : vUv * .25;
        float layer = (deck || pitched || rubble) ? ${on.BALLAST}. : (dressed || coping) ? ${on.PAVING}. : ${on.ASHLAR}.;
        vec4 a = texture(uA, vec3(st, layer)), b = texture(uB, vec3(st, layer));
        vec3 c = mix(${Re(10724776)}, ${Re(11314590)}, vWl.x);
        c *= (a.r - .5) * (rubble ? .3 : dressed ? .34 : pitched ? .95 : .62) + 1.;
        c *= (a.b - .5) * .62 + 1.;
        c *= 1. + vec3(.22, .03, -.2) * (b.z - .5) * .55;
        c = mix(c, c * vec3(1.12, .86, .66), smoothstep(.84, .95, b.z) * .6);
        c = mix(c, c * .55, smoothstep(.82, .95, a.r) * .8);
        bool rough = pitched || rubble;
        c = mix(c, rough ? ${Re(5919552)} : ${Re(11183512)}, a.g * (rubble ? .22 : dressed ? .4 : pitched ? .42 : .68));
        c *= mix(1., a.a, rough ? .44 : .72);
        if (dressed) c *= 1.3;
        vec2 fl = vec2(vW.x + vW.z * .71, vW.y);
        float big = texture(uNoise, fl / 32.).g;
        float mid = texture(uNoise, fl / 8. + vec2(.37, .19)).g;
        float huge = texture(uNoise, (vW.xz + vec2(vW.y * .31, 0.)) / 128.).r;
        if (rubble) c = mix(c * vec3(.47, .43, .35), ${Re(3355930)}, smoothstep(.5, .67, mid) * .85);
        c *= (huge - .5) * .42 + 1.;
        c = mix(c, c * vec3(.55, .52, .5), smoothstep(.52, .76, big) * .75);
        c = mix(c, ${Re(11775640)}, smoothstep(.66, .84, mid) * smoothstep(.35, .65, 1. - big) * .42);
        float run = vUv.x + vW.x * .13;
        float sA = texture(uNoise, vec2(run / 5.2, vW.y / 48.)).g, sB = texture(uNoise, vec2(run / 2.9 + .43, vW.y / 24.)).b;
        bool wall = vWl.z < .5;
        float under = wall ? exp(vS.x * -.085) : 0.;
        c = mix(c, c * .4, smoothstep(.5, .7, sB * .7 + sA * .3) * (under * .8 + .12) * .85);
        bool portal = abs(vWl.z - .3) < .1;
        c = mix(c, ${Re(13223352)}, smoothstep(.52, .72, sA * .65 + sB * .35) * under * (portal ? .34 : .7));
        if (wall) c *= 1. - exp(vS.x * -1.9) * .42;
        if (pitched) {
          c *= .62;
          float sod = mid * .5 + big * .35 + a.g * .2 + a.b * .1;
          c = mix(c, mix(${Re(3421466)}, ${Re(7694902)}, a.b), smoothstep(.42, .66, sod) * .9);
        }
        float moss = mid * .6 + a.b * .4;
        float upw = smoothstep(.55, .9, vN.y), foot = smoothstep(4.5, .3, vS.y);
        float cap = (coping ? .34 : 0.) + upw * .5;
        float mk = smoothstep(.66, .84, moss + cap * .2 + foot * .2 + smoothstep(1.2, .1, vS.x) * .09);
        if (!deck) c = mix(c, mix(${Re(3421728)}, ${Re(6117422)}, moss), clamp(mk * max(max(cap, foot), smoothstep(2.5, .2, vS.x) * .45), 0., .8));
        if (!deck) c = mix(c, c * .62, upw * smoothstep(.4, .7, mid) * .7);
        if (deck) c = ${Re(5327426)} * ((a.r - .5) * .7 + 1.) * a.a;
        c = mix(c, vec3(.012, .011, .01), clamp(vS.w * (mid * .7 + .5) * .6, 0., .9));
        c *= vS.z;
        vec3 n = bumped(b.xy, rubble ? .5 : pitched ? .62 : 1.15);
        c = mix(c, SNOW, snowOn(normalize(vN), vW) * (deck ? .6 : .95));
        if (pitched) c = mix(c, SNOW, uSnow * smoothstep(.42, .6, a.b * .5 + mid * .5) * .7);
        vec3 o = lit(c, n, vS.z, reveal ? 0. : horizonVis(vWl.y), 0.);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),p=ge({uniforms:s,vs:`
      attribute vec4 aTrack; attribute vec2 aSide; varying vec2 vUv; varying vec4 vT; varying float vWide;
      void main(){
        vUv = uv; vT = aTrack;
        float vz = -(viewMatrix * modelMatrix * vec4(position, 1.)).z;
        float px = max(vz, .5) * uPix;
        float w = clamp(px * .85 / .075, 1., 3.4);
        vWide = w;
        place(position + vec3(aSide.x, 0., aSide.y) * (w - 1.), normal);
      }`,fs:o+ma+`
      varying vec2 vUv; varying vec4 vT; varying float vWide;
      void main(){
        float kind = floor(vT.x + .5), d = vT.w, tun = vT.z;
        bool bal = kind < .5, top = kind == 1.;
        float yards = min(abs(uTunOut - vW.z), abs(vW.z - uTunIn));
        bool inBore = vW.z > uTunIn && vW.z < uTunOut;
        if (inBore && uInside < .5 && yards > (bal ? 18. : 30.)) discard;
        float dist = length(vW - cameraPosition);
        vec3 V = (cameraPosition - vW) / dist, n = normalize(vN), c, o;
        float hz = horizonVis(vT.y) * (1. - tun), ao = 1. - tun * .9;
        float seen = 1. - smoothstep(.1, .85, tun) * (1. - uInside) * .93;
        if (bal) {
          vec4 a = texture(uA, vec3(vUv, ${on.BALLAST}.)), b = texture(uB, vec3(vUv, ${on.BALLAST}.));
          float edge = abs(d) + (texture(uNoise, vW.xz / 2.).g - .5) * 1.1 - (a.a - .6) * .22;
          if (edge > 3.02 && !(tun > .0005 && abs(d) < 2.95)) discard;
          float broad = texture(uNoise, vW.xz / 16.).g;
          vec4 dr = texture(uNoise, vW.xz / 4. + vec2(.17, .71));
          c = ${Re(10261385)} * ((a.r - .5) * .92 + 1.) * ((a.b - .5) * .5 + 1.) * ((dr.b - .5) * .7 + 1.) * ((dr.a - .45) * .6 + 1.);
          c *= 1. + vec3(.3, .05, -.25) * (b.z - .5);
          c = mix(c, c * vec3(1.05, .78, .6), smoothstep(.55, .06, abs(abs(d) - .75)) * .6);
          c *= smoothstep(1.55, 2.3, abs(d)) * .16 + 1.;
          c *= (a.a * .86 + .14) * ((broad - .5) * .34 + 1.);
          float ph = vUv.x / .65, bl = fwidth(ph);
          float bar = mix(step(fract(ph), .39), .39, smoothstep(.18, .55, bl));
          c = mix(c, ${Re(7828589)}, bar * step(abs(d), 1.28) * smoothstep(300., 380., dist));
          float lies = smoothstep(.3, .5, dr.g * .5 + broad * .3 + a.r * .25 + smoothstep(1., 2.6, abs(d)) * .25 - smoothstep(.25, .0, abs(abs(d) - .75)) * .3);
          c = mix(c, SNOW, uSnow * lies * (1. - smoothstep(.0, .25, tun)) * .9);
          float face = clamp((b.x - .5) * 1.5 + (b.z - .5) * .7 + .46, .04, .9) * (1. - tun);
          o = lit(c, bumped(b.xy, 1.2), ao * (uFill * .7 + .3), hz, face);
          if (tun > .001) o += c * (boreSpill(vW.z) * .6 + .006) * tun;
        } else {
          float grime = texture(uNoise, vec2(vW.x * 2., vW.z) / 4.).g;
          vec3 rust = mix(${Re(6043682)}, ${Re(8145448)}, grime);
          vec3 steel = mix(${Re(13485238)}, ${Re(11049354)}, smoothstep(.45, .75, grime));
          c = top ? steel : kind == 4. ? mix(rust, ${Re(10128508)}, .5) : kind == 5. ? mix(rust, ${Re(8414542)}, .4) : kind == 3. ? rust * .62 : kind == 6. ? rust * .3 : rust;
          bool head = kind == 4. || kind == 5.;
          float far = smoothstep(1.05, 1.9, vWide);
          if (head) c = mix(c, steel * .8, far);
          float share = top ? 1. : head ? far * .35 : 0.;
          o = lit(c * (1. - share * .75), n, ao, hz, 0.);
          vec3 R = reflect(-V, vec3(0., 1., 0.));
          o += mirrorAt(R) * share * .42 * (1. - tun);
          vec3 h = normalize(V + uSunDir);
          float gl = exp(h.z * h.z * -120.) + exp(h.z * h.z * -9.) * .16;
          gl *= smoothstep(.92, .35, abs(h.x)) * step(0., h.y) * (pow(1. - clamp(V.y, 0., 1.), 2.) * .8 + .2);
          o += uSunC * gl * .46 * uSunVis * hz * share * (hz > .01 && share > 0. ? shadowAt(vW, n) : 0.);
          if (tun > .001) o += (boreSpill(vW.z) * .7 + (mix(uFogA, uFogS, .55) + uHorS * .22) * exp(max(uTunOut - vW.z, 0.) * -.018) * .2) * tun * (top ? 1.1 : .05);
        }
        gl_FragColor = vec4(fogged(o * seen), 1.);
        /*OUT*/
      }`}),g=ge({uniforms:s,side:Ie,vs:`
      attribute vec4 aLine; attribute float aPart; varying vec2 vUv; varying vec4 vL; varying float vP;
      void main(){ vUv = uv; vL = aLine; vP = aPart; place(position, normal); }`,fs:o+ma+`
      varying vec2 vUv; varying vec4 vL; varying float vP;
      bool is(float k){ return abs(vP - k) < .5; }
      void main(){
        vec4 a = texture(uA, vec3(vUv * .5, ${on.BRICK}.)), b = texture(uB, vec3(vUv * .5, ${on.BRICK}.));
        float big = texture(uNoise, vUv / vec2(16., 8.)).g, blotch = texture(uNoise, vUv / vec2(11., 17.) + vec2(.37, .71)).r;
        float wet = smoothstep(.54, .72, texture(uNoise, vec2(vUv.x / 6.2, vUv.y / 46.) + vec2(.21, .4)).g);
        vec3 c = ${Re(6116943)} * ((a.r - .5) * 1.05 + 1.) * ((a.b - .5) * .55 + 1.);
        c = mix(c, ${Re(6249042)}, a.g * .42) * mix(1., a.a, .9);
        c = mix(c, c * vec3(1.4, .95, .6), smoothstep(.55, .78, blotch) * .5);
        c = mix(c, vec3(.02), clamp(smoothstep(2.6, 7.4, vL.w) * .4 + smoothstep(.42, .72, big) * .4 + smoothstep(.5, -.6, vL.w) * .4, 0., .8));
        c *= 1. - wet * .5;
        if (is(1.) || is(6.)) c = mix(c, ${Re(7235162)} * (blotch * .9 + .55), .8);
        if (is(2.)) c = ${Re(3945774)} * (texture(uNoise, vUv).a * .9 + .5);
        if (is(7.)) c = ${Re(5264474)} * (big * .5 + .5);
        if (is(3.)) c = ${Re(2433311)};
        if (is(4.)) c *= .18;
        vec3 nw = normalize(vN), n = is(2.) || is(7.) ? nw : bumped(b.xy, .65);
        vec3 V = normalize(cameraPosition - vW), R = reflect(-V, normalize(mix(nw, n, .35)));
        vec3 sky = mix(uFogA, uFogS, .55) * .9 + uHorS * .22;
        vec3 o = c * vec3(.0088, .0092, .011);
        for (int i = 0; i < 2; i++) {
          float dd = max(i == 0 ? vL.y : vL.x, 0.), fw = i == 0 ? 1. : -1., st = i == 0 ? 1. : .45;
          vec3 m = normalize(vec3(-vL.z * .8, (3.6 - vL.w) * .8, fw * (dd + 2.5)));
          float near = 40. / (dd * dd * 1.6 + 40.);
          float diff = (near * .5 + exp(dd * -.03) * .08) * clamp(dot(n, m) * .85 + .22, 0., 1.) + exp(dd * -.14) * .04;
          float sp = pow(max(dot(R, m), 0.), 18.) * (wet * .9 + .1) * (near * .17 + exp(dd * -.022) * .1);
          o += sky * (c * diff + sp * .16) * st;
        }
        float run = max(vL.y, 0.) / max(uSunDir.z, .3), sx = vL.z + uSunDir.x * run, sy = vL.w + uSunDir.y * run;
        float arch = sy < 3. ? 5. - abs(sx) : 5. - length(vec2(sx, sy - 3.)), so = run * .02 + .16;
        o += uSunC / PI_ * smoothstep(-so, so, arch) * uSunVis * exp(max(vL.y, 0.) * -.06) * c * max(dot(n, uSunDir), 0.) * .5;
        float yd = cameraPosition.z > uTunOut ? vL.y : cameraPosition.z < uTunIn ? vL.x : min(vL.x, vL.y);
        float deep = smoothstep(.6, 6.5, yd);
        vec3 cold = vec3(.0068, .0105, .0172) * (blotch * .9 + .55) * mix(1.3, .45, smoothstep(2., 30., yd)) * deep * (1. - uLamps * .86);
        o = mix(o, o * mix(vec3(.8), vec3(.075, .09, .12), deep) + cold, 1. - uInside);
        // lamps along the wall, then the train's own lights
        float cell = floor(vL.x / 36.), ls = fract(cell * .5) * 4. - 1., dz = (fract(vL.x / 36.) - .5) * 36.;
        float on = (ls < 0. && vL.y + dz < 100.) ? 0. : 1.;
        float lx = vL.z - ls * 4.72, ly = vL.w - 2.55, r2 = lx * lx + ly * ly + dz * dz;
        o += (c + .012) * vec3(1., .82, .55) * (.45 / (r2 * r2 * .35 + r2 * .5 + .32)) * on;
        vec3 h = vW - uHead; float rr = max(dot(h, uHeadDir), 0.);
        float spread = length(h - uHeadDir * rr) / (rr * .42 + 2.4);
        o += c * vec3(1., .95, .85) * smoothstep(1.1, .2, spread) * smoothstep(.5, 5., rr) * exp(rr * -.03) * 1.1 * step(uTunIn - 6., uHead.z) * step(uHead.z, uTunOut + 6.);
        if (is(5.)) o = vec3(1., .8, .5) * 1.1;
        vec3 v = vW - cameraPosition; float ds = length(v);
        float T = exp(-airDepth(v / ds, ds) * uHaze);
        o = mix(o, haze(v / ds), (1. - T) * .4 * (1. - deep));
        gl_FragColor = vec4(o, 1.);
        /*OUT*/
      }`}),y=ge({side:Ie,transparent:!0,depthWrite:!1,vs:`
      attribute vec4 iA, iB; varying float vC;
      void main(){
        float t = position.x;
        vec3 p = mix(iA.xyz, iB.xyz, t) - vec3(0., iA.w * t * (1. - t) * 4., 0.);
        vec3 d = iB.xyz - iA.xyz - vec3(0., iA.w * (1. - 2. * t) * 4., 0.);
        vec3 w = (modelMatrix * vec4(p, 1.)).xyz;
        vec3 s = normalize(cross(d, cameraPosition - w) + vec3(0., 1e-5, 0.));
        float px = max(-(viewMatrix * vec4(w, 1.)).z, .3) * uPix;
        float h = max(iB.w * .5, px * .6);
        vC = clamp(iB.w / (h * 2.), 0., 1.);
        vW = w + s * position.y * h; vN = vec3(0., .8, -.6);
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
      }`,fs:`
      varying float vC;
      void main(){
        vec3 o = ${Re(3025446)} * (uSunC * .16 + amb(vec3(0., .6, 0.))) + skyBase(vec3(0., .5, -.8)) * .03;
        gl_FragColor = vec4(fogged(o), vC);
        /*OUT*/
      }`}),m=ge({side:Ie,uniforms:{uTex:{value:e}},vs:"attribute vec2 aLeaf; varying vec2 vUv, vL; void main(){ vUv = uv; vL = aLeaf; place(position, normal); }",fs:`
      uniform sampler2D uTex; varying vec2 vUv, vL;
      void main(){
        vec4 t = texture(uTex, vUv);
        if (t.a < .45) discard;
        vec3 g = mix(vec3(.62, .68, .55), vec3(1.14, .93, .56), clamp(vL.x, 0., 1.));
        vec3 c = t.rgb * mix(g, vec3(1.75, .76, .32), clamp(vL.x - 1., 0., 1.)) * .7;
        c = mix(c, SNOW * .7, uSnow * smoothstep(.3, .7, t.g * 2.5) * .5);
        float hz = horizonVis(vL.y), into = pow(max(dot(normalize(vW - cameraPosition), uSunDir), 0.), 4.);
        vec3 o = lit(c, normalize(vN), 1., hz, .08) + c * vec3(1.4, 1.05, .35) * uSunC * (into * .75 + .02) * .3 * uSunVis * hz;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),d=ge({side:Ie,vs:"attribute vec4 aStraw; varying vec4 vS; varying float vA; void main(){ vS = aStraw; vA = uv.y; place(position, normal); }",fs:`
      varying vec4 vS; varying float vA;
      void main(){
        vec3 c = mix(clamp(vS.rgb, 0., 1.), SNOW * .8, uSnow * .6);
        float hz = horizonVis(vS.w), into = pow(max(dot(normalize(vW - cameraPosition), uSunDir), 0.), 3.);
        vec3 o = lit(c, normalize(vN), 1., hz, .1) + c * uSunC * (into * .9 + .04) * clamp(vA, 0., 1.) * .3 * uSunVis * hz;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),x=ge({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vs:"attribute vec2 aTurf; varying vec2 vUv, vT; void main(){ vUv = uv; vT = aTurf; place(position, normal); }",fs:ma+`
      varying vec2 vUv, vT;
      void main(){
        vec2 bent = vUv + (texture(uNoise, vUv / vec2(1.7, 2.3)).rg - .5) * .9;
        float broad = texture(uNoise, vUv / vec2(11., 7.) + vec2(.17, .53)).g, mid = texture(uNoise, vUv / vec2(2.2, 1.6) + vec2(.31, .77)).g;
        vec4 th = texture(uNoise, bent / .78);
        if (vT.x + (mid - .5) * 1.5 + (th.b - .5) * .5 < .42) discard;
        vec3 c = mix(${Re(3023636)}, ${Re(8153142)}, smoothstep(.34, .66, mid + (th.b - .5) * .5));
        c = mix(c, mix(${Re(1844752)}, ${Re(5660714)}, th.b), smoothstep(.47, .6, broad + (mid - .5) * .45));
        c *= ((th.b - .5) * .35 + 1.) * (smoothstep(.05, .75, th.a) * .75 + .5);
        c = mix(c, SNOW, uSnow * smoothstep(.3, .5, mid + (th.a - .5) * .3) * .9);
        vec3 o = lit(c, bumped(texture(uSlope, bent / 1.3).xy, 1.1), 1., horizonVis(vT.y), .1);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),E=n.map(_=>ge({uniforms:{uTex:{value:_.texture}},vs:"varying vec2 vUv; void main(){ vUv = uv; place(position, normal); }",fs:`
      uniform sampler2D uTex; varying vec2 vUv;
      void main(){
        vec3 c = texture(uTex, vUv).rgb;
        vec3 o = lit(c * .78, normalize(vN), 1., 1., 0.) + c * vec3(1., .7, .4) * uLamps * .16;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`})),w=ge({transparent:!0,depthWrite:!1,blending:pi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vs:"varying vec2 vUv; void main(){ vUv = uv; place(position, normal); }",fs:`
      varying vec2 vUv;
      void main(){
        vec2 q = vUv * 2. - 1.;
        float k = pow(max(1. - dot(q, q), 0.), 2.2);
        gl_FragColor = vec4(vec3(1., .55, .2) * k * uLamps * .13, 1.);
        /*OUT*/
      }`}),A={zIn:Wt.uTunIn,zOut:Wt.uTunOut,inside:Wt.uInside,cab:{value:new it},head:Wt.uHead,engine:{value:0},floor:{value:1}};return{built:c,builtInst:l,hay:u,grit:f,masonry:h,track:p,lining:g,wire:y,ivy:m,straw:d,turf:x,glow:w,signMaterials:E,tunnelU:A}}var Yi=new it,Zi=new it,ni=new it,Mp=new it,fo=class{constructor(t=Float32Array,e=1024){this.a=new t(e),this.length=0}reserve(t){if(this.length+t<=this.a.length)return;let e=new this.a.constructor(Math.max(this.a.length*2,this.length+t));e.set(this.a),this.a=e}push2(t,e){this.reserve(2);let n=this.a,s=this.length;n[s++]=t,n[s++]=e,this.length=s}push3(t,e,n){this.reserve(3);let s=this.a,o=this.length;s[o++]=t,s[o++]=e,s[o++]=n,this.length=o}push4(t,e,n,s){this.reserve(4);let o=this.a,r=this.length;o[r++]=t,o[r++]=e,o[r++]=n,o[r++]=s,this.length=r}push1(t){this.reserve(1),this.a[this.length++]=t}copy(){return this.a.slice(0,this.length)}},Ge=class{constructor(t={}){this.extras=t,this.names=Object.keys(t),this.reset()}reset(){this.p=new fo,this.n=new fo,this.u=new fo,this.idx=new fo(Uint32Array),this.x={},this.cur={};for(let t of this.names)this.x[t]=new fo,this.cur[t]=new Array(this.extras[t]).fill(0);this.count=0,this.matrix=null,this.normalMatrix=null,this.stack=[]}set(t,...e){let n=this.cur[t];for(let s=0;s<n.length;s++)n[s]=e[s]??0;return this}push(t){this.stack.push(this.matrix);let e=this.matrix?this.matrix.clone().multiply(t):t.clone();return this.matrix=e,this.normalMatrix=new ae().getNormalMatrix(e),this}pop(){return this.matrix=this.stack.pop(),this.normalMatrix=this.matrix?new ae().getNormalMatrix(this.matrix):null,this}at(t,e,n,s=0){let o=new se().makeRotationY(s);return o.setPosition(t,e,n),this.push(o)}vert(t,e,n,s,o){let r=t[0],a=t[1],c=t[2],l=e[0],u=e[1],f=e[2];this.matrix&&(Yi.set(r,a,c).applyMatrix4(this.matrix),r=Yi.x,a=Yi.y,c=Yi.z,Zi.set(l,u,f).applyMatrix3(this.normalMatrix).normalize(),l=Zi.x,u=Zi.y,f=Zi.z),this.p.push3(r,a,c),this.n.push3(l,u,f),this.u.push2(n,s);for(let h=0;h<this.names.length;h++){let p=this.names[h],g=o?.[p]??this.cur[p],y=this.x[p],m=this.extras[p];y.reserve(m);for(let d=0;d<m;d++)y.a[y.length++]=g[d]??0}return this.count++}tri(t,e,n){this.idx.push3(t,e,n)}orientedTri(t,e,n){let s=this.p.a,o=this.n.a;Yi.set(s[e*3]-s[t*3],s[e*3+1]-s[t*3+1],s[e*3+2]-s[t*3+2]),Zi.set(s[n*3]-s[t*3],s[n*3+1]-s[t*3+1],s[n*3+2]-s[t*3+2]),ni.crossVectors(Yi,Zi),Mp.set(o[t*3]+o[e*3]+o[n*3],o[t*3+1]+o[e*3+1]+o[n*3+1],o[t*3+2]+o[e*3+2]+o[n*3+2]),ni.dot(Mp)>=0?this.idx.push3(t,e,n):this.idx.push3(t,n,e)}orientedQuad(t,e,n,s){this.orientedTri(t,e,n),this.orientedTri(t,n,s)}quad(t,e,n,s,o,r,a){let c;if(o)c=Array.isArray(o[0])?o:[o,o,o,o];else{Yi.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Zi.set(s[0]-t[0],s[1]-t[1],s[2]-t[2]),ni.crossVectors(Yi,Zi).normalize();let f=[ni.x,ni.y,ni.z];c=[f,f,f,f]}let l=this.count,u=Array.isArray(a);for(let f=0;f<4;f++){let h=f===0?t:f===1?e:f===2?n:s,p=r?r[f]:bp(h,c[f]);this.vert(h,c[f],p[0],p[1],u?a[f]:a)}return this.orientedQuad(l,l+1,l+2,l+3),this}poly(t,e,n,s){let o=t.map((r,a)=>{let c=n?n[a]:bp(r,e);return this.vert(r,e,c[0],c[1],s?Array.isArray(s)?s[a]:s:void 0)});for(let r=1;r<o.length-1;r++)this.orientedTri(o[0],o[r],o[r+1]);return this}hexa(t,e,n={}){let s=[0,0,0];for(let r=0;r<4;r++)for(let a=0;a<3;a++)s[a]+=(t[r][a]+e[r][a])/8;let o=(r,a)=>{if(n[a])return;Yi.set(r[2][0]-r[0][0],r[2][1]-r[0][1],r[2][2]-r[0][2]),Zi.set(r[3][0]-r[1][0],r[3][1]-r[1][1],r[3][2]-r[1][2]),ni.crossVectors(Yi,Zi).normalize();let c=(r[0][0]+r[1][0]+r[2][0]+r[3][0])/4-s[0],l=(r[0][1]+r[1][1]+r[2][1]+r[3][1])/4-s[1],u=(r[0][2]+r[1][2]+r[2][2]+r[3][2])/4-s[2],f=ni.x*c+ni.y*l+ni.z*u<0?-1:1;this.quad(r[0],r[1],r[2],r[3],[ni.x*f,ni.y*f,ni.z*f])};o([e[0],e[1],e[2],e[3]],"top"),o([t[0],t[1],t[2],t[3]],"bottom");for(let r=0;r<4;r++){let a=(r+1)%4;o([t[r],t[a],e[a],e[r]],`side${r}`)}return this}box(t,e,n,s,o,r,a){return this.hexa([[t,e,n],[s,e,n],[s,e,r],[t,e,r]],[[t,o,n],[s,o,n],[s,o,r],[t,o,r]],a)}cube(t,e,n,s,o,r,a){return this.box(t-s/2,e-o/2,n-r/2,t+s/2,e+o/2,n+r/2,a)}frustum(t,e,n,s,o,r,a,c,l){return this.hexa([[t-s/2,e,n-o/2],[t+s/2,e,n-o/2],[t+s/2,e,n+o/2],[t-s/2,e,n+o/2]],[[t-r/2,e+c,n-a/2],[t+r/2,e+c,n-a/2],[t+r/2,e+c,n+a/2],[t-r/2,e+c,n+a/2]],l)}beam(t,e,n,s=n,o){let r=new it(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=Math.abs(r.y)>.95?new it(1,0,0):new it(0,1,0),c=new it().crossVectors(r,a).normalize().multiplyScalar(n/2),l=new it().crossVectors(c,r).normalize().multiplyScalar(s/2),u=f=>[[f[0]-c.x-l.x,f[1]-c.y-l.y,f[2]-c.z-l.z],[f[0]+c.x-l.x,f[1]+c.y-l.y,f[2]+c.z-l.z],[f[0]+c.x+l.x,f[1]+c.y+l.y,f[2]+c.z+l.z],[f[0]-c.x+l.x,f[1]-c.y+l.y,f[2]-c.z+l.z]];return this.hexa(u(t),u(e),o)}cylinder(t,e,n,s,o,r,a=8,{cap:c=!0,capBottom:l=!1,smooth:u=!0,phase:f=0}={}){let h=(s-o)/(r||1),p=[];for(let m=0;m<=a;m++){let d=m/a*Math.PI*2+f;p.push([Math.cos(d),Math.sin(d)])}let g=Math.PI*(s+o);for(let m=0;m<a;m++){let[d,x]=p[m],[E,w]=p[m+1],A=[d,h,x],_=[E,h,w];if(!u){let I=d+E,z=x+w,U=Math.hypot(I,z)||1;A=_=[I/U,h,z/U]}let v=I=>{let z=Math.hypot(I[0],I[1],I[2]);return[I[0]/z,I[1]/z,I[2]/z]},M=m/a*g,L=(m+1)/a*g;this.quad([t+d*s,e,n+x*s],[t+E*s,e,n+w*s],[t+E*o,e+r,n+w*o],[t+d*o,e+r,n+x*o],[v(A),v(_),v(_),v(A)],[[M,e],[L,e],[L,e+r],[M,e+r]])}let y=(m,d,x)=>{if(d<.001)return;let E=[];for(let w=0;w<a;w++)E.push([t+p[w][0]*d,m,n+p[w][1]*d]);this.poly(E,[0,x,0])};return c&&y(e+r,o,1),l&&y(e,s,-1),this}get size(){return this.count}geometry(){let t=new we;t.setAttribute("position",new Ne(this.p.copy(),3)),t.setAttribute("normal",new Ne(this.n.copy(),3)),t.setAttribute("uv",new Ne(this.u.copy(),2));for(let e of this.names)t.setAttribute(e,new Ne(this.x[e].copy(),this.extras[e]));return t.setIndex(new Ne(this.idx.copy(),1)),t.computeBoundingBox(),t.computeBoundingSphere(),t}};function bp(i,t){if(Math.abs(t[1])>.72)return[i[0],i[2]];let n=Math.hypot(t[0],t[2])||1,s=t[2]/n,o=-t[0]/n;return[i[0]*s+i[2]*o,i[1]]}var Oe=()=>new Ge({aColor:3,aInfo:4});function wt(i,t,e,{id:n=0,mode:s=0}={}){let o=Os(e);return i.cur.aColor[0]=o[0],i.cur.aColor[1]=o[1],i.cur.aColor[2]=o[2],i.cur.aInfo[0]=t,i.cur.aInfo[1]=n,i.cur.aInfo[2]=s,i}function wn(i,t){return i.cur.aInfo[3]=t,i}function ii(i,t,e,n){let s=Math.sin(n),o=Math.cos(n),r=s,a=o,c=o,l=-s,u=(f,h,p=0)=>[i+c*f+r*p,t+h,e+l*f+a*p];return u.normal=[r,0,a],u.right=[c,0,l],u.yaw=n,u}function ds(i,t,e,n,s,o,r){i.quad(t(e,n,r),t(s,n,r),t(s,o,r),t(e,o,r),t.normal,[[e,n],[s,n],[s,o],[e,o]])}function xn(i,t,e,n,s,o,r,a){i.hexa([t(e,n,r),t(s,n,r),t(s,n,a),t(e,n,a)],[t(e,o,r),t(s,o,r),t(s,o,a),t(e,o,a)],{side0:!0})}function Wn(i,t,e,n,s,o,r){let a=t-n/2,c=t+n/2,l=e-s/2,u=e+s/2;i.box(a,o,l,c,r,u,{top:!0,bottom:!0})}function ga(i,{cx:t,cz:e,sx:n,sz:s,eaves:o,pitch:r,axis:a="x",over:c=.32,verge:l=.28,kind:u=yt.SLATE,colour:f=5528164,mode:h=3,gable:p=null,barge:g=14933452,finial:y=!1,ridge:m=8014392,gutter:d=!0}){let x=a==="x",E=x?n:s,A=(x?s:n)/2,_=A*Math.tan(r),v=o+_,M=(P,F,B)=>x?[t+P,B,e+F]:[t+F,B,e+P],L=(P,F,B)=>x?[P,B,F]:[F,B,P];if(p){wt(i,p.kind,p.colour,{mode:p.mode??0});for(let P of[-1,1]){let F=P*E/2;i.poly([M(F,-A,o),M(F,A,o),M(F,0,v)],L(P,0,0),[[-A,o],[A,o],[0,v]])}}let I=A+c,z=o-c*Math.tan(r),U=E/2+l,V=Math.hypot(I,v-z),O=Math.cos(r),D=Math.sin(r),R=.13;for(let P of[-1,1]){wt(i,u,f,{mode:h}),i.quad(M(-U,P*I,z+R),M(U,P*I,z+R),M(U,0,v+R),M(-U,0,v+R),L(0,P*D,O),[[-U*P,0],[U*P,0],[U*P,V],[-U*P,V]]),wt(i,yt.TIMBER,6969928),i.quad(M(-U,P*I,z),M(U,P*I,z),M(U,0,v),M(-U,0,v),L(0,-P*D,-O)),wt(i,yt.PAINT,g),i.quad(M(-U,P*I,z),M(U,P*I,z),M(U,P*I,z+R),M(-U,P*I,z+R),L(0,P,0));for(let F of[-1,1]){let B=F*U;i.quad(M(B,P*I,z-.07),M(B,0,v-.07),M(B,0,v+R),M(B,P*I,z+R),L(F,0,0))}d&&(wt(i,yt.IRON,2303530),i.beam(M(-U,P*(I+.04),z+.01),M(U,P*(I+.04),z+.01),.11,.09),i.beam(M(E/2-.1,P*(A+.07),z),M(E/2-.1,P*(A+.07),.1),.075))}if(wt(i,yt.TILE,m),i.beam(M(-U,0,v+R+.02),M(U,0,v+R+.02),.24,.15),y){wt(i,yt.PAINT,g);for(let P of[-1,1]){let F=P*(U-.04);i.beam(M(F,0,v-.35),M(F,0,v+.75),.085),i.beam(M(F,0,v+.75),M(F,0,v+.98),.04)}}return v}function Yl(i,t,e,n,s,{kind:o=yt.SLATE,colour:r=5528164,mode:a=3}={}){let c=e[0]-t[0],l=e[1]-t[1],u=e[2]-t[2],f=s[0]-t[0],h=s[1]-t[1],p=s[2]-t[2],g=new it(l*p-u*h,u*f-c*p,c*h-l*f).normalize();g.y<0&&g.negate();let y=Math.hypot(c,l,u),m=Math.hypot(f,h,p),d=A=>[A[0],A[1]+.11,A[2]];wt(i,o,r,{mode:a}),i.quad(d(s),d(n),d(e),d(t),[g.x,g.y,g.z],[[0,0],[y,0],[y,m],[0,m]]),wt(i,yt.TIMBER,6969928),i.quad(s,n,e,t,[-g.x,-g.y,-g.z],[[0,0],[y,0],[y,m],[0,m]]),wt(i,yt.PAINT,14933452);let x=s[0]-t[0],E=s[2]-t[2],w=Math.hypot(x,E)||1;i.quad(s,n,d(n),d(s),[x/w,0,E/w])}function $i(i,t,e,{name:n="instances"}={}){let s=new we;for(let[a,c]of Object.entries(i.attributes))s.setAttribute(a,c);s.setIndex(i.index);let o=new Xe(new Float32Array(e*4),4);s.setAttribute("iData",o),s.boundingBox=i.boundingBox.clone(),s.boundingSphere=i.boundingSphere.clone();let r=new di(s,t,e);return r.name=n,r.count=0,r.matrixAutoUpdate=!1,r.receiveShadow=!0,r.castShadow=!1,r.userData.data=o,r.userData.capacity=e,r}var Sp=new se,wp=new We,Ep=new it,Tp=new it,Ap=new Pn(0,0,0,"YXZ");function sr(i,t,e=t.length,n=0){let s=Math.min(e,i.userData.capacity),o=i.instanceMatrix.array,r=i.userData.data.array;for(let a=0;a<s;a++){let c=t[a];Ap.set(c.pitch||0,c.yaw||0,c.roll||0),wp.setFromEuler(Ap),Ep.set(c.x,c.y,c.z-n),Tp.set(c.sx??1,c.sy??1,c.sz??1),Sp.compose(Ep,wp,Tp),Sp.toArray(o,a*16),r[a*4]=c.d0||0,r[a*4+1]=c.d1??-.2,r[a*4+2]=c.d2||0,r[a*4+3]=c.d3||0}i.count=s,i.instanceMatrix.needsUpdate=!0,i.userData.data.needsUpdate=!0,s&&i.computeBoundingSphere()}var Rp=50,xa=3.32,po=6.35;function Cp({scene:i,origin:t,world:e,materials:n,helpers:s}){let{terrain:o,layout:r}=e,a=Oe();wt(a,yt.PAINT,9147030),a.cylinder(-xa,-3.2,0,.14,.1,10.6,8),wt(a,yt.IRON,6975861),a.beam([-xa,6.95,0],[-.1,po+.22,0],.055),a.beam([-xa,5.2,0],[-.75,6.4,0],.055),a.beam([-xa,5.45,0],[.35,5.45,0],.045),a.beam([.2,5.45,0],[-.2,Wi+.02,0],.025),a.beam([0,po+.22,0],[0,po,0],.03),wt(a,yt.PAINT,8011050);for(let A of[6.93,5.28,5.45])a.cylinder(-xa+.28,A-.07,0,.07,.07,.14,7);let c=$i(a.geometry(),n.builtInst,48,{name:"masts"});c.castShadow=!0,i.add(c);let l=420,u=new Mn,f=8,h=[],p=[];for(let A=0;A<=f;A++)for(let _ of[-1,1])h.push(A/f,_,0);for(let A=0;A<f;A++){let _=A*2;p.push(_,_+1,_+2,_+2,_+1,_+3)}u.setAttribute("position",new re(h,3)),u.setIndex(p);let g=new Xe(new Float32Array(l*4),4),y=new Xe(new Float32Array(l*4),4);u.setAttribute("iA",g),u.setAttribute("iB",y),u.instanceCount=0;let m=new oe(u,n.wire);m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.renderOrder=12,i.add(m);let d=new Map;function x(A){let _=d.get(A);if(_)return _;let v=A*Rp,M=-1;for(let z of r.inRange(v-500,v+500)){if(z.type!=="town")continue;let U=o.features(z).plan;Math.abs(v-U.zc)<70&&(M=-U.side),Math.abs(v-U.station.crossingZ)<7&&(v+=11)}let L=o.lineStateAt(v),I=s.lineAt(v,{});return _={f:I,z:v,side:M,tunnel:L.tunnel,horizon:L.tunnel?0:s.horizonTan(I.x,I.y+5,v)},d.set(A,_),d.size>400&&d.delete(d.keys().next().value),_}let E=-1e9,w=-1;return{masts:c,wires:m,update(A,_,v){if(!v&&Math.abs(A-E)<40&&w===_)return;E=A,w=_;let M=Math.round(A/512)*512,L=Math.floor((A-700)/Rp),I=[],z=0,U=g.array,V=y.array,O=(R,P,F,B)=>{if(z>=l)return;let b=z++*4;U[b]=R[0],U[b+1]=R[1],U[b+2]=R[2]-M,U[b+3]=F,V[b]=P[0],V[b+1]=P[1],V[b+2]=P[2]-M,V[b+3]=B},D=(R,P,F)=>[R.f.x+R.f.sx*P,R.f.y+F,R.f.z+R.f.sz*P];for(let R=L;R<L+42;R++){let P=x(R),F=x(R+1),B=R%2?.2:-.2;P.tunnel||I.push({x:P.f.x,y:P.f.y,z:P.z,yaw:P.f.heading+(P.side>0?Math.PI:0),d0:.5,d1:P.horizon,d2:0,d3:0});let b=P.tunnel&&F.tunnel?.9:0;O(D(P,B,Wi),D(F,-B,Wi),.03,.014);let S=P.tunnel?po-.5:po,C=F.tunnel?po-.5:po,H=b?.35:.72;if(O(D(P,0,S),D(F,0,C),H,.014),Math.abs(P.z-A)<260)for(let T=1;T<8;T++){let N=T/8,Z=B*(1-2*N),k=S+(C-S)*N-H*N*(1-N)*4,G=P.f.x+(F.f.x-P.f.x)*N,X=P.f.y+(F.f.y-P.f.y)*N,Y=P.f.z+(F.f.z-P.f.z)*N;O([G,X+k,Y],[G+P.f.sx*Z,X+Wi-.03,Y+.01],0,.008)}}sr(c,I,I.length,M),t.anchor(c,M),u.instanceCount=z,g.needsUpdate=y.needsUpdate=!0,t.anchor(m,M)}}}var Kl=(i,t,e)=>Math.max(t,Math.min(e,i)),ks=(i,t,e)=>i+(t-i)*e,n0=i=>(i=Kl(i,0,1),i*i*(3-2*i)),En=()=>new it,or=[[1,.05,.03],[1,.46,.08],[.06,.8,.13],[.08,.26,1],[1,.72,.36]],va=[1,.62,.24],u_=()=>ge({transparent:!0,depthWrite:!1,blending:pi,vs:`
    attribute vec4 iP, iC; varying vec2 vQ; varying vec3 vC; varying vec2 vK;
    void main(){
      vQ = position.xy; vN = vec3(0.);
      vec3 w = (modelMatrix * vec4(iP.xyz, 1.)).xyz;
      vec3 to = cameraPosition - w; float dist = length(to);
      w += to / max(dist, .01) * min(iP.w * 1.6, dist * .3);
      vW = w;
      float kind = floor(iC.w), seed = fract(iC.w);
      float px = dist * uPix, r = max(min(iP.w, dist * .012), px * (kind > .5 ? 1.8 : 1.05));
      float tw = kind > .5 ? .9 + .1 * sin(uTime * 1.7 + seed * 40.) : .74 + .26 * sin(uTime * (1.4 + seed * 3.) + seed * 70.);
      vK = vec2(kind, seed);
      vC = iC.rgb * tw * uSnow * mix(.5, 1., smoothstep(.1, .9, uLamps)) * min(1., max(iP.w * 2.4, .12) / px);
      if (uSnow < .02 || dist > 1500.) { gl_Position = vec4(0., 0., -9., 1.); return; }
      vec4 v = viewMatrix * vec4(w, 1.);
      v.xy += position.xy * r * (kind > .5 ? 7. : 5.);
      gl_Position = projectionMatrix * v;
    }`,fs:`
    varying vec2 vQ; varying vec3 vC; varying vec2 vK;
    void main(){
      float r = length(vQ); if (r > 1.) discard;
      vec3 o;
      if (vK.x < .5) o = (vC * 2.7 + .45 * dot(vC, vec3(.34)) * smoothstep(.14, .0, r)) * smoothstep(.25, .13, r) + vC * (exp(r * r * -8.) * .5 * (1. - r));
      else {
        float a = atan(vQ.x, vQ.y), k = cos(a * 5.) * .5 + .5;                     // five points
        float edge = mix(.15, .34, k * k * .6 + k * .4);
        o = vC * smoothstep(edge, edge - .07, r) * 6. + vC * (exp(r * r * -10.) * .5 + pow(max(0., 1. - abs(vQ.x) * 14.), 3.) * (1. - r) * .5 + pow(max(0., 1. - abs(vQ.y) * 14.), 3.) * (1. - r) * .5) * (1. - r);
      }
      vec3 v = vW - cameraPosition; float dist = length(v);
      o *= exp(-airDepth(v / dist, dist) * uHaze * .6);
      gl_FragColor = vec4(o, 1.);
      /*OUT*/
    }`}),i0=new re([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3);function $l(i,t){let e=new Mn;e.setAttribute("position",i0),e.setIndex([0,1,2,0,2,3]);let n=new Xe(new Float32Array(t*4),4),s=new Xe(new Float32Array(t*4),4);e.setAttribute("iP",n),e.setAttribute("iC",s),e.instanceCount=0;let o=new oe(e,i);o.frustumCulled=!1,o.renderOrder=14;let r=0;return{mesh:o,clear(){r=0},add(a,c,l,u,f,h=1,p=0){if(r>=t)return;let g=r++*4,y=Math.sin(r*12.9898+a*3.1)*43758.5453%1;n.array[g]=a,n.array[g+1]=c,n.array[g+2]=l,n.array[g+3]=u,s.array[g]=f[0]*h,s.array[g+1]=f[1]*h,s.array[g+2]=f[2]*h,s.array[g+3]=p+Math.abs(y)*.98},done(){e.instanceCount=r,n.needsUpdate=s.needsUpdate=!0},get count(){return r}}}function h_(i,t){let e={value:new se},n={value:En()},s={value:En()},o={value:0},r=ge({transparent:!0,depthWrite:!1,uniforms:{uCar:e,uVel:n,uWind:s,uShell:o},vs:`
      attribute vec4 iR; uniform mat4 uCar; uniform vec3 uVel, uWind; uniform float uShell;
      varying vec3 vQ; varying float vA;
      void main(){
        // flakes hang in a box that is carried along with the lens, but each one keeps its place in the world
        float B = iR.w < .62 ? 32. : 64.;
        vec3 drift = uWind + vec3(sin(uTime * .9 + iR.x * 50.) * .3, -1.15 - iR.w * .7, cos(uTime * .7 + iR.y * 50.) * .3) * vec3(1., uTime, 1.);
        vec3 p = mod(iR.xyz * B + drift - cameraPosition, B) - B * .5;
        vec3 w = cameraPosition + p;
        vW = w; vN = vec3(0., 1., 0.); vA = 0.; vQ = vec3(0.);
        gl_Position = vec4(0., 0., -9., 1.);
        float dist = length(p);
        float a = smoothstep(B * .5, B * .34, dist) * smoothstep(.25, 1.1, dist) * uSnow;
        a *= 1. - smoothstep(0., 12., min(w.z - uTunIn, uTunOut - w.z)) * step(.001, uInside);
        if (uShell > .5) { vec3 c = (uCar * vec4(w, 1.)).xyz; if (abs(c.x) < 1.85 && c.y < 3.9 && abs(c.z) < 13.6) a = 0.; }
        if (a < .01) return;
        // one shutter's worth of travel past the lens draws each flake out into a streak
        vec3 v1 = (viewMatrix * vec4(w, 1.)).xyz, v0 = v1 - mat3(viewMatrix) * uVel * .013;
        if (v1.z > -.2 || v0.z > -.2) return;
        vec2 s = v1.xy / -v1.z - v0.xy / -v0.z; float len = length(s);
        vec2 d = len > 1e-5 ? s / len : vec2(1., 0.), n = vec2(-d.y, d.x);
        float r = (.022 + fract(iR.w * 7.3) * .022) * (B > 40. ? 1.9 : 1.), px = -v1.z * uPix, rr = max(r, px * .8);
        vec3 q = mix(v0, v1, position.x * .5 + .5);
        q.xy += (d * position.x + n * position.y) * rr * 1.5;
        float stretch = len * -v1.z * .5 / (rr * 1.5);
        vQ = vec3(position.x * (stretch + 1.), position.y, stretch);
        vA = a * min(1., r / rr) * (.22 + .78 * rr / (rr + len * -v1.z * .16));
        gl_Position = projectionMatrix * vec4(q, 1.);
      }`,fs:`
      varying vec3 vQ; varying float vA;
      void main(){
        float f = smoothstep(1., .15, length(vec2(max(abs(vQ.x) - vQ.z, 0.), vQ.y)));
        vec3 c = SNOW * (amb(vec3(0., 1., 0.)) * 2.3 + uSunC * .16 * uSunVis + vec3(.05, .045, .04) * uLamps);
        gl_FragColor = vec4(fogged(c), f * vA * .92);
        /*OUT*/
      }`}),a=8200,c=new Float32Array(a*4);for(let p=0;p<c.length;p++)c[p]=Math.random();let l=new Mn;l.setAttribute("position",i0),l.setIndex([0,1,2,0,2,3]),l.setAttribute("iR",new Xe(c,4));let u=new oe(l,r);u.frustumCulled=!1,u.renderOrder=15,u.visible=!1,i.add(u);let f=En(),h=!1;return{mesh:u,quality(p){l.instanceCount=[3e3,5400,a][p]},update(p,g){u.visible=g.snow>.01;let y=g.shot==="seat"?Fn:g.shot==="cab"?0:-1;o.value=y<0?0:1,y>=0&&e.value.copy(t.vehicles[y].group.matrixWorld).invert(),s.value.set(g.time*.75,0,g.time*.3);let m=p.cameraTrue;g.dt>1e-4&&h&&!p.jumped?n.value.lerp(t0.copy(m).sub(f).divideScalar(g.dt).clampLength(0,95),.5):(g.dt>1e-4||!h)&&n.value.set(0,0,0),(y>=0||g.shot==="drone")&&n.value.lengthSq()<1&&n.value.set(0,0,g.v),t0.copy(n.value),t0.y+=1.4,n.value.copy(n.value),f.copy(m),h=!0}}}var t0=En(),Jl=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.l=[],this.i=[],this.leg=[0,0,0,0]}grid(t,e,n){let s=this.p.length/3;for(let o=0;o<=t;o++)for(let r=0;r<=e;r++){let[a,c,l,u]=n(r/e,o/t);this.p.push(...a),this.n.push(...c),this.c.push(...l),this.k.push(u),this.l.push(...this.leg)}for(let o=0;o<t;o++)for(let r=0;r<e;r++){let a=s+o*(e+1)+r,c=a+e+1;this.i.push(a,a+1,c,a+1,c+1,c)}}egg(t,e,n,s=0,o=0,r=0,a=10){let c=new Pn(o,0,r),l=En(),u=En();this.grid(Math.max(5,Math.round(a*.7)),a,(f,h)=>{let p=f*Math.PI*2,g=h*Math.PI,y=Math.sin(g)*Math.cos(p),m=Math.cos(g),d=Math.sin(g)*Math.sin(p);return l.set(y*e[0],m*e[1],d*e[2]).applyEuler(c),u.set(y/e[0],m/e[1],d/e[2]).normalize().applyEuler(c),[[t[0]+l.x,t[1]+l.y,t[2]+l.z],[u.x,u.y,u.z],n,s]})}tube(t,e,n=0,s=6){let o=t.map(c=>new it(c[0],c[1],c[2])),r=[],a=En();o.forEach((c,l)=>{let u=o[Math.min(l+1,o.length-1)].clone().sub(o[Math.max(l-1,0)]).normalize();l||a.set(0,1,0).addScaledVector(u,-u.y),!l&&a.lengthSq()<.01&&a.set(1,0,0),a.addScaledVector(u,-a.dot(u)).normalize(),r.push([a.clone(),En().crossVectors(u,a)])}),this.grid(o.length-1,s,(c,l)=>{let u=Math.round(l*(o.length-1)),f=c*Math.PI*2,h=Math.cos(f),p=Math.sin(f),[g,y]=r[u],m=t[u][3],d=[g.x*h+y.x*p,g.y*h+y.y*p,g.z*h+y.z*p];return[[o[u].x+d[0]*m,o[u].y+d[1]*m,o[u].z+d[2]*m],d,e,n]})}box(t,e,n,s=0,o=0){let r=Math.cos(o),a=Math.sin(o);for(let[c,l,u]of[[0,1,2],[1,2,0],[2,0,1]])for(let f of[-1,1])this.grid(1,1,(h,p)=>{let g=[0,0,0],y=[0,0,0];return g[c]=f*e[c],y[c]=f,g[l]=(h*2-1)*e[l],g[u]=(p*2-1)*e[u],[[t[0]+g[0]*r+g[2]*a,t[1]+g[1],t[2]-g[0]*a+g[2]*r],[y[0]*r+y[2]*a,y[1],-y[0]*a+y[2]*r],n,s]})}geometry(){let t=new we,e=(n,s)=>new re(n,s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("aCol",e(this.c,3)),t.setAttribute("aKind",e(this.k,1)),t.setAttribute("aLeg",e(this.l,4)),t.setIndex(this.i),t}},mo=[.2,.105,.05],f_=[.085,.045,.024],e0=[.56,.46,.34],Zl=[.42,.29,.16],oi=[.43,.01,.014],Ri=[.85,.5,.12],si=[.82,.82,.8],d_=[.66,.34,.22],Bs=[.015,.014,.014],p_=[.02,.2,.06];function Pp(i){let t=new Jl;t.egg([0,1.14,-.02],[.25,.29,.6],mo,0,.04,0,14),t.egg([0,1.19,.4],[.235,.32,.32],mo,0,0,0,12),t.egg([0,1.18,-.42],[.232,.282,.31],mo,0,0,0,10),t.egg([0,.98,0],[.19,.2,.5],e0),t.tube([[0,1.22,.48,.2],[0,1.42,.66,.165],[0,1.62,.82,.125],[0,1.74,.93,.11]],mo,0,9),t.tube([[0,1,.6,.12],[0,1.2,.74,.15],[0,1.42,.83,.11],[0,1.58,.92,.06]],e0,0,8),t.egg([0,1.77,1.02],[.105,.12,.2],mo,0,.35),t.egg([0,1.69,1.22],[.072,.075,.13],f_,0,.4),t.egg([0,1.67,1.3],[.062,.06,.06],e0),t.egg([0,1.695,1.365],i?[.062,.058,.055]:[.032,.026,.02],i?[1,.03,.02]:Bs,i?3:0),t.egg([0,1.28,-.74],[.065,.12,.06],si,0,.6,0,7);for(let n of[-1,1]){t.egg([n*.092,1.82,1.1],[.02,.025,.025],Bs,0,0,0,6),t.egg([n*.17,1.84,.92],[.085,.035,.045],mo,0,0,n*.35,7),t.tube([[n*.05,1.87,.95,.024],[n*.16,2.02,.86,.023],[n*.3,2.22,.76,.02],[n*.33,2.44,.8,.016],[n*.25,2.6,.92,.007]],Zl,0,5),t.tube([[n*.1,1.94,.91,.02],[n*.12,2.04,1.08,.015],[n*.1,2.16,1.18,.006]],Zl,0,4),t.tube([[n*.28,2.18,.78,.017],[n*.42,2.32,.7,.012],[n*.45,2.46,.68,.005]],Zl,0,4),t.tube([[n*.33,2.36,.78,.015],[n*.42,2.52,.84,.005]],Zl,0,4);for(let[s,o,r]of[[.42,n*.28,0],[-.44,Math.PI*.82+n*.28,1]])t.leg=[1.02,s,o,1.5+r*.04],t.tube([[n*.13,1.1,s,r?.12:.09],[n*.135,.84,s-r*.03,.07],[n*.13,.54,s-r*.08,.042],[n*.13,.34,s-r*.05,.032],[n*.13,.12,s,.032]],mo,0,6),t.egg([n*.13,.06,s+.015],[.042,.065,.055],Bs,0,0,0,6),t.leg=[0,0,0,0]}let e=(n,s,o,r,a)=>Array.from({length:17},(c,l)=>{let u=l/16*Math.PI*2;return[Math.cos(u)*o,n+Math.sin(u)*r,s+Math.sin(u)*a,.02]});t.tube(e(1.15,.24,.262,.315,.02),oi,1,5),t.tube(e(1.27,.56,.225,.26,-.18),oi,1,5);for(let n of[-1,1]){t.tube([[n*.26,1.2,.5,.016],[n*.27,1.17,0,.016],[n*.23,1.14,-.5,.016]],oi,1,4);for(let s of[.36,.1,-.16])t.egg([n*.275,1.15,s],[.028,.028,.028],Ri,2,0,0,6)}return t.egg([0,1,.8],[.045,.045,.045],Ri,2,0,0,7),t.geometry()}function m_(){let i=new Jl,t=(r,a)=>{let c=0;for(;c<a.length-2&&r>a[c+1][0];)c++;return ks(a[c][1],a[c+1][1],n0((r-a[c][0])/(a[c+1][0]-a[c][0])))},e=r=>t(r,[[-1.25,1.75],[-.75,1.62],[.05,1.12],[.75,1.1],[1.35,1.52]]),n=r=>t(r,[[-1.25,.82],[-.9,.52],[.7,.5],[1.1,.74],[1.35,1.2]]),s=r=>t(r,[[-1.25,.6],[-.6,.72],[.5,.7],[1.35,.42]]);for(let r of[0,1])i.grid(20,18,(a,c)=>{let l=-1.25+c*2.6,u=e(l),f=n(l),h=s(l)-r*.04,p=a*2-1,g=Math.sign(p)*Math.min(1,Math.abs(p)*1),y=Math.abs(g),m=h*Math.sign(g)*Math.min(1,y*1.9)**.75,d=y<.45?f+r*.04+.06*(y/.45)**3:ks(f+.06,u,(y-.45)/.55),x=n0((y-.3)/.25)*Math.sign(g),E=[x,-(1-Math.abs(x)),l>.8?.5*(1-Math.abs(x)):0],w=r?-1:1,A=Math.hypot(...E)||1;return[[m,d,l],E.map(_=>_/A*w),r?[.2,.05,.03]:oi,1]});for(let r of[-1.25,1.35])i.grid(6,8,(a,c)=>[[(a*2-1)*s(r)*(c<.2?.85:1),ks(n(r),e(r)+.12*Math.cos((a-.5)*Math.PI),c),r],[0,0,Math.sign(r)],oi,1]);for(let r of[-1,1]){i.tube(Array.from({length:21},(a,c)=>{let l=-1.25+c/20*2.6;return[r*s(l),e(l)+.015,l,.035]}),Ri,2,6),i.tube([...Array.from({length:9},(a,c)=>{let l=Math.PI*(1.55-c*.16);return[r*.42,1.66+Math.sin(l)*.14,1.4+Math.cos(l)*.14,.028]})],Ri,2,6),i.tube(Array.from({length:22},(a,c)=>{let l=c*.42,u=.24*(1-c/25);return[r*(s(-.4)+.012),.98+Math.sin(l)*u,-.45+Math.cos(l)*u,.016]}),Ri,2,4),i.tube([[r*.62,.24,-1.6,.03],[r*.62,.16,-1.3,.036],[r*.62,.14,-.3,.036],[r*.62,.14,.8,.036],...Array.from({length:15},(a,c)=>{let l=-Math.PI/2+c*.3,u=.5-c*.021;return[r*.62,.64+Math.sin(l)*u,1.3+Math.cos(l)*u,.036-c*.0011]})],Ri,2,7);for(let a of[-.85,0,.75])i.tube([[r*.62,.14,a,.024],[r*.56,.56,a-.06,.024]],Ri,2,5)}i.egg([0,1.5,-.78],[.56,.62,.44],[.27,.15,.07],0,-.1,0,14),i.egg([.05,2.1,-.82],[.2,.14,.18],[.2,.11,.05],0,0,0,8);let o=(r,a,c,l,u)=>{i.box(r,a,c,1,u),i.box(r,[a[0]*1.02,a[1]*1.02,.03],l,2,u),i.box(r,[.03,a[1]*1.02,a[2]*1.02],l,2,u),i.egg([r[0],r[1]+a[1]+.03,r[2]],[.07,.04,.04],l,2,0,0,6)};o([.4,1.86,-.62],[.16,.13,.16],p_,Ri,.4),o([-.36,1.92,-.72],[.15,.17,.13],[.08,.14,.6],si,-.3),o([.04,2.08,-.56],[.13,.1,.13],oi,Ri,.2),o([.44,1.62,-1],[.14,.16,.14],si,oi,.1),i.box([0,.86,-.12],[.6,.1,.26],[.16,.04,.02],0),i.egg([0,1.28,-.04],[.37,.43,.34],oi,0,.05,0,16),i.egg([0,1.6,-.06],[.31,.22,.24],oi,0,0,0,12),i.tube(Array.from({length:17},(r,a)=>{let c=a/16*Math.PI*2;return[Math.cos(c)*.375,1.19,-.04+Math.sin(c)*.35,.04]}),Bs,0,5),i.box([0,1.19,.315],[.07,.055,.02],Ri,2),i.tube([[0,1.02,.28,.04],[0,1.25,.315,.04],[0,1.45,.28,.04]],si,0,6);for(let r of[-1,1])i.tube([[r*.18,1,.1,.15],[r*.2,1.02,.46,.125],[r*.2,.78,.58,.1]],oi,0,8),i.tube([[r*.2,.8,.58,.115],[r*.2,.62,.6,.1]],Bs,0,8),i.egg([r*.2,.6,.68],[.09,.07,.15],Bs,0,0,0,7);i.egg([0,1.9,0],[.165,.18,.165],d_,0,0,0,12),i.egg([0,1.88,.165],[.035,.032,.035],[.75,.28,.2],0,0,0,7);for(let r of[-1,1])i.egg([r*.062,1.94,.15],[.016,.02,.012],Bs,0,0,0,5),i.egg([r*.085,1.865,.135],[.04,.03,.03],[.78,.26,.18],0,0,0,6),i.egg([r*.055,1.835,.17],[.07,.026,.03],si,0,0,r*-.35,7);i.egg([0,1.74,.12],[.165,.2,.12],si,0,.25,0,11),i.egg([0,1.58,.2],[.1,.14,.08],si,0,.2,0,8),i.egg([0,2,-.02],[.195,.055,.19],si,0,-.12,0,11),i.tube([[0,2.02,-.03,.17],[0,2.15,-.07,.13],[.02,2.25,-.18,.085],[.05,2.24,-.32,.05],[.07,2.14,-.41,.03]],oi,0,9),i.egg([.08,2.1,-.43],[.062,.062,.062],si,0,0,0,8),i.tube([[-.3,1.6,0,.12],[-.4,1.38,.2,.1],[-.26,1.34,.48,.085]],oi,0,8),i.egg([-.24,1.34,.52],[.095,.095,.05],si,0,0,0,8),i.egg([-.22,1.34,.6],[.07,.07,.08],Bs,0,0,0,7),i.leg=[1.6,0,0,-1],i.tube([[.3,1.6,-.02,.12],[.5,1.72,.02,.1],[.58,1.98,.05,.085]],oi,0,8),i.egg([.59,2.02,.05],[.095,.05,.095],si,0,0,0,8),i.egg([.6,2.12,.05],[.075,.09,.055],si,0,0,0,8),i.egg([.53,2.1,.07],[.03,.05,.03],si,0,0,.6,6),i.leg=[0,0,0,0];for(let r of[-1,1])i.tube([[r*.5,1.5,1.2,.018],[r*.52,1.72,1.26,.018]],Ri,2,5),i.egg([r*.52,1.8,1.26],[.06,.085,.06],[1,.66,.28],3,0,0,7);return i.geometry()}function g_({scene:i,train:t,world:e,lights:n}){let{track:s,terrain:o}=e,r=1.7,a=7.4,c=ge({side:Ie,uniforms:{uGo:{value:1}},vs:`
      attribute vec3 aCol; attribute float aKind; attribute vec4 aLeg; varying vec3 vC; varying float vK; uniform float uGo;
      void main(){
        vec3 p = position, n = normal; vC = aCol; vK = aKind;
        float id = 0.;
        #ifdef USE_INSTANCING
          id = float(gl_InstanceID);
        #endif
        if (aLeg.w > .5) {
          float t = uTime * ${a.toFixed(1)} + aLeg.z + id * 1.7, knee = aLeg.w - 1.;
          if (p.y < knee + .04) { float b = -max(0., sin(t + 1.3)) * 1.25 * smoothstep(knee + .04, knee - .06, p.y), c = cos(b), s = sin(b); vec2 q = vec2(p.y - knee, p.z - aLeg.y); p.yz = vec2(q.x * c - q.y * s, q.x * s + q.y * c) + vec2(knee, aLeg.y); n.yz = vec2(n.y * c - n.z * s, n.y * s + n.z * c); }
          float a = (sin(t) * .72 - .12) * smoothstep(aLeg.x + .12, aLeg.x - .16, position.y), c = cos(a), s = sin(a);
          vec2 q = p.yz - aLeg.xy; p.yz = vec2(q.x * c + q.y * s, -q.x * s + q.y * c) + aLeg.xy; n.yz = vec2(n.y * c + n.z * s, -n.y * s + n.z * c);
        }
        if (aLeg.w < -.5) { float a = sin(uTime * 4.6) * .34 * smoothstep(.3, .5, position.x), c = cos(a), s = sin(a); vec2 q = p.xy - vec2(.46, 1.7); p.xy = vec2(q.x * c - q.y * s, q.x * s + q.y * c) + vec2(.46, 1.7); }
        place(p, n);
      }`,fs:`
      varying vec3 vC; varying float vK;
      void main(){
        vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
        vec3 V = normalize(cameraPosition - vW);
        int k = int(vK + .5);
        // a little light of their own, so they read against a dark sky
        vec3 o = lit(vC, n, 1., 1., .12) + vC * (uMid * .22 + vec3(.2, .15, .1) * (.25 + uLamps)) * (n.y * .25 + .75);
        float rim = pow(1. - max(dot(n, V), 0.), 3.);
        o += (uHorS * .06 + vec3(.05, .04, .03)) * rim * (vC + .15);
        if (k == 1 || k == 2) { vec3 R = reflect(-V, n); vec3 e = mirrorAt(R) + uSunC * sunSpec(n, V, .3) * .05; o = k == 2 ? o * .45 + e * vC * 1.1 + vC * .12 * (.3 + uLamps) : o + e * (.04 + .35 * rim); }
        if (k == 3) o = vC * 4.5;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),l=new di(Pp(!1),c,8),u=new di(Pp(!0),c,1),f=new oe(m_(),c),h=new kn;h.visible=!1;for(let X of[l,u,f])X.frustumCulled=!1,X.matrixAutoUpdate=!1,h.add(X);let p=new we,g=new re(new Float32Array(60),3);p.setAttribute("position",g);let y=new Bo(p,ge({vs:"void main(){ place(position, vec3(0., 1., 0.)); }",fs:`void main(){ gl_FragColor = vec4(fogged(vec3(.16, .03, .02) * (uMid + .2)), 1.);
/*OUT*/
}`}));y.frustumCulled=!1,h.add(y),i.add(h);let m={value:En()},d={value:En()},x=170,E=new Mn;E.setAttribute("position",i0),E.setIndex([0,1,2,0,2,3]),E.setAttribute("iR",new Xe(Float32Array.from({length:x*4},Math.random),4)),E.instanceCount=x;let w=new oe(E,ge({transparent:!0,depthWrite:!1,blending:pi,uniforms:{uAt:m,uBack:d},vs:`attribute vec4 iR; uniform vec3 uAt, uBack; varying vec2 vQ; varying vec3 vC;
      void main(){
        float L = 1.5 + iR.w * .9, f = fract(uTime / L + iR.x), a = f * f * .6 + f * .4, r = fract(iR.x * 97. + floor(uTime / L + iR.x) * .618);
        vec3 w = uAt + uBack * a + vec3((r - .5), (iR.y - .5) * .8 - a * .5, (iR.z - .5)) * (1. + a * 5.);
        vec3 to = cameraPosition - w; float px = length(to) * uPix, s = (.05 + iR.w * .07) * (1. - f * .5), ss = max(s, px * 1.1);
        vW = w; vN = vec3(0.); vQ = position.xy;
        float tw = pow(.5 + .5 * sin(uTime * (9. + iR.y * 9.) + iR.z * 40.), 2.);
        vC = mix(vec3(1., .62, .2), vec3(.75, .86, 1.), step(.6, iR.z)) * (1. - f) * smoothstep(0., .04, f) * (.25 + tw) * min(1., s * 2.2 / px) * uSnow;
        vec4 v = viewMatrix * vec4(w, 1.); v.xy += position.xy * ss * 5.; gl_Position = projectionMatrix * v;
      }`,fs:`varying vec2 vQ; varying vec3 vC;
      void main(){ float r = length(vQ); if (r > 1.) discard; float c = max(0., 1. - abs(vQ.x) * 9.) + max(0., 1. - abs(vQ.y) * 9.);
        gl_FragColor = vec4(vC * (smoothstep(.2, .05, r) * 5. + exp(r * r * -9.) * .4 + c * c * .6 * (1. - r)) * (1. - r), 1.);
        /*OUT*/
      }`}));w.frustumCulled=!1,w.renderOrder=16,h.add(w);let A=$l(n,4);h.add(A.mesh);let _=(X,Y,K=0)=>Math.sin(X/Y*Math.PI*2+K),v={drone:X=>[38+22*_(X,23,-.9),11*_(X,17,.3),12.5+2.6*_(X,11)],track:X=>[16+14*_(X,19,1),5+5*_(X,13),9.5+1.5*_(X,9)],bridge:X=>[40+60*_(X,29,-1),14*_(X,21),17+5*_(X,13)],seat:(X,Y)=>[L(Y)+14*_(X,21,2.4),Y.side*(35+6*_(X,15,1)),4+1.3*_(X,12,.6)],cab:X=>[-72+22*_(X,19,1.2),12*_(X,14,.4),15+4*_(X,11)],tunnel:X=>[-8+10*_(X,17),5*_(X,13),11+1.5*_(X,9)],station:X=>[10+16*_(X,19,1),-2+5*_(X,13),11+1.5*_(X,9)]},M=t.vehicles[Fn].front+t.vehicles[Fn].length/2-9,L=()=>M,I=[0,0,0],z=[0,0,0],U=[0,0,0],V=En(),O=En(),D=En(),R=En(),P=En(),F=En(),B=new se,b=En().setScalar(r),S=new We,C=0,H=-1,T=0,N="",Z=X=>{let Y=-1e9;for(let K=-20;K<=90;K+=18){let nt=s.zOfS(X+K),st=o.height(s.X(nt)+I[1],nt,!1)-s.Y(nt),rt=o.biomeAt(nt);Y=Math.max(Y,st+Math.max(rt.pine,rt.tunnel)*15)}return Y},k=(X,Y,K,nt,st)=>(t.pointAlong(G.s,X,Y,K,st),st.z-=nt,st),G={s:0};return{group:h,where:V,update(X,Y){let K=Y.snow<.35||Y.inside>.5;if(h.visible=!K,K){N="";return}let nt=N!==Y.shot||X.jumped;N=Y.shot,G.s=Y.s;let st=(v[Y.shot]??v.drone)(Y.time,Y),rt=(1-n0((Y.snow-.35)/.65))*60;st[2]+=rt;for(let dt=0;dt<3;dt++){let Mt=nt?st[dt]:I[dt]+(st[dt]-I[dt])*(1-Math.exp(-Y.dt*1.6));Y.dt>1e-4&&(z[dt]=nt?0:ks(z[dt],(Mt-U[dt])/Y.dt,1-Math.exp(-Y.dt*4))),I[dt]=U[dt]=Mt}((H-=Y.dt)<0||nt)&&(H=.15,T=Math.max(0,Z(Y.s-I[0])+4-I[2])),C=nt?T:C+(T-C)*(1-Math.exp(-Y.dt*(T>C?2.2:.8)));let Q=I[2]+C,j=X.originZ,tt=Kl(z[1]*.05,-.5,.5),et=Kl(z[2]*.06,-.35,.35),ut=2.35*r,pt=[],mt=(dt,Mt,Pt)=>{let ht=dt*ut,It=Math.sin(Y.time*1.5+dt*.75);return k(I[0]-ht,I[1]+tt*ht*.6+It*.28,Q+et*ht+Math.sin(Y.time*1.9+dt*.8)*.28,j,O),k(I[0]-ht-2,I[1]+tt*(ht+2)*.6+Math.sin(Y.time*1.5+dt*.75+.3)*.28,Q+et*(ht+2)+Math.sin(Y.time*1.9+dt*.8+.3)*.28,j,D),F.copy(D).sub(O).normalize(),R.set(0,1,0).cross(F).normalize(),P.crossVectors(F,R),B.makeBasis(R,P,F),S.setFromRotationMatrix(B),S.multiply(v_.setFromAxisAngle(x_,-tt*.8+Math.sin(Y.time*1.1+dt)*.04)),Mt&&O.addScaledVector(R,Mt*r),dt&&(O.y+=Math.abs(Math.sin(Y.time*a*.5+dt*1.7+(Mt>0?.8:0)))*.12*r),Pt.compose(O,S,b),O};V.copy(mt(0,0,f.matrix)),f.matrixWorld.copy(f.matrix),pt.push(y_.copy(f.matrix));for(let dt=0;dt<4;dt++)for(let Mt of[0,1])mt(dt+1.35,Mt?.46:-.46,Fs),l.setMatrixAt(dt*2+Mt,Fs);mt(5.35,0,Fs),u.setMatrixAt(0,Fs);let xt=D.set(0,1.695,1.42).applyMatrix4(Fs);A.clear(),A.add(xt.x,xt.y,xt.z,.13,[1,.05,.03],1.5);for(let dt of[-1,1])O.set(dt*.52,1.8,1.26).applyMatrix4(f.matrix),A.add(O.x,O.y,O.z,.12,va,.9);A.done();let lt=0,J=dt=>g.setXYZ(lt++,dt.x,dt.y,dt.z);for(let dt of[0,1]){O.set(-.22,1.34,.62).applyMatrix4(f.matrix);for(let Mt=0;Mt<5;Mt++)Mt<4?l.getMatrixAt(Mt*2+dt,Fs):u.getMatrixAt(0,Fs),J(O),O.set((dt?1:-1)*(Mt<4?.23:.2),1.3,.45).applyMatrix4(Fs),J(O)}g.needsUpdate=!0,l.instanceMatrix.needsUpdate=u.instanceMatrix.needsUpdate=!0,m.value.set(0,.4,-1.5).applyMatrix4(f.matrix),k(I[0]+40,I[1]-tt*12,Q-et*14,j,D).sub(V).normalize(),d.value.copy(D).multiplyScalar(26+Math.min(Y.v,88)*.35)}}}var x_=new it(0,0,1),v_=new We,Fs=new se,y_=new se;function Ip({scene:i,origin:t,world:e,train:n,cabin:s,trees:o,helpers:r}){let{terrain:a,layout:c,track:l}=e,u=u_(),f=[],h=ge({vs:"void main(){ place(position, vec3(0., 1., 0.)); }",fs:`void main(){ if (uSnow < .3) discard; gl_FragColor = vec4(fogged(vec3(.01, .03, .015) * (uMid + .1)), 1.);
/*OUT*/
}`});for(let M of n.vehicles){let L=M.index===0||M.index===Gi-1,I=M.index===Gi-1,z=$l(u,260),U=[],V=L?-13:-11.9,O=L?12.6:11.9,D=Math.round((O-V)/.5),R=2.5;for(let B of[-1,1]){let b=null;for(let S=0;S<=D;S++){let C=ks(V,O,S/D),H=(C-V)/R%1,T=4*H*(1-H),N=L?Kl((C-2.5)/11,0,1):0,[Z,k]=pp(N,.45-T*.2*(1-N)+N*.08),G=I?-1:1,X=[B*(Z+.035),k+.02,C*G];z.add(X[0],X[1],X[2],.05,or[(S+M.index*2)%5],1),b&&U.push(...b,...X),b=X}}z.done(),M.group.add(z.mesh),f.push(z.mesh);let P=new we;P.setAttribute("position",new re(U,3));let F=new Bo(P,h);M.group.add(F),f.push(F)}let p=$l(u,300);for(let M of[-1,1])for(let L=0;L<=120;L++){let I=-9.6+L*.16,z=(I+9.6)/1.04%1;p.add(M*1.46,2.86-4*z*(1-z)*.075,I,.011,or[L%5],.75)}p.done(),s.group.add(p.mesh),f.push(p.mesh);let g=$l(u,2600);i.add(g.mesh),f.push(g.mesh),g.mesh.matrixAutoUpdate=!1;let y=-1e9,m=-1,d=-1,x=!1,E={};function w(M,L,I,z,U,V,O,D,R,P){let F=Math.round((I-L)/V);for(let B=0;B<=F;B++){let b=ks(L,I,B/F),S=(b-L)/D%1;r.lineAt(b,E),g.add(E.x+E.sx*z,E.y+U-4*S*(1-S)*O,E.z+E.sz*z-M,R,P[B%P.length],1)}}function A(M){let L=Math.round(M/512)*512;g.clear();let I=o.festive(M-250,M+900);d=I.length;for(let z of I)g.add(z.x,z.y+o.protos[z.r>.5?1:0].height*z.scale+.16,z.z-L,.2+z.scale*.2,[1,.66,.2],1.15,1);for(let z of c.inRange(M-350,M+950)){if(z.type==="town"){let U=a.features(z).plan,V=U.station,O=U.zc-V.platformLen/2+2,D=U.zc+V.platformLen/2-2;w(L,O,D,V.side*6.4,3.55,.62,.55,7.75,.05,or);for(let R of U.streets){let P=U.lamps.filter(F=>F.kind==="street"&&Math.abs(F.d-R.d-R.width/2-.6)<.01).sort((F,B)=>F.z-B.z);for(let F=0;F+1<P.length;F++)for(let B=0;B<34;B++){let b=B/34,S=ks(P[F].z,P[F+1].z,b),C=l.X(S)+P[F].d,H=P[F].y??=a.height(l.X(P[F].z)+P[F].d,P[F].z),T=P[F+1].y??=a.height(l.X(P[F+1].z)+P[F+1].d,P[F+1].z);g.add(C,ks(H,T,b)+3.35-4*b*(1-b)*.9,S-L,.055,or[(B+F)%5],1)}}}if(z.type==="viaduct"||z.type==="river"){let[U,V]=a.bridgeSpan(z);if(V>U)for(let O of[-1,1])w(L,U,V,O*(z.type==="viaduct"?4.15:4.3),z.type==="viaduct"?-.35:.5,1.15,.75,10.7,.075,[va,va,or[0],va,va,or[2]])}}g.done(),t.anchor(g.mesh,L)}let _=h_(i,n),v=g_({scene:i,train:n,world:e,lights:u});return{santa:v,far:g,quality(M){_.quality(M)},update(M,L){let I=L.snow>.01;if(I!==x){x=I,o.fest=I,o.refresh();for(let U of f)U.visible=I;y=-1e9}if(_.update(M,L),v.update(M,L),!I)return;let z=M.cameraTrue.z;(Math.abs(z-y)>60||m!==M.originZ||M.jumped)&&(y=z,m=M.originZ,A(z))}}}var __=new re([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3);function Lp(i,t,e,n){let s=new Float32Array(t*4),o=new Mn;for(let a=0;a<s.length;a++)s[a]=Math.random();o.setAttribute("position",__),o.setIndex([0,1,2,0,2,3]),o.setAttribute("iR",new Xe(s,4));let r=new oe(o,e);return r.frustumCulled=!1,r.renderOrder=n,i.add(r),r}function Np(i,t){let e={value:new se},n={value:new it},s={value:0},o={value:0},r={value:0},a={value:0},c=Lp(i,1500,ge({transparent:!0,depthWrite:!1,side:Ie,uniforms:{uCar:e,uVel:n,uShell:s},vs:`
      attribute vec4 iR; uniform mat4 uCar; uniform vec3 uVel; uniform float uShell; varying vec3 vQ; varying float vA, vS;
      void main(){
        float B = iR.w < .5 ? 26. : 60., t = uTime * (.8 + iR.x * .5) + iR.y * 40.;
        vec3 drift = vec3(uTime * 1.1 + sin(t) * .8, uTime * -(.55 + iR.z * .4) + cos(t * 1.7) * .25, uTime * .5 + cos(t * .8) * .8);
        vec3 p = mod(iR.xyz * B + drift - cameraPosition, B) - B * .5, w = cameraPosition + p;
        vW = w; vN = vec3(0., 1., 0.); vA = 0.; vQ = vec3(0.); vS = iR.w; gl_Position = vec4(0., 0., -9., 1.);
        float dist = length(p), a = smoothstep(B * .5, B * .34, dist) * smoothstep(1.5, 5., dist) * (1. - uSnow);
        a *= smoothstep(.3, .52, textureLod(uNoise, w.xz / 512., 0.).r);                              // they come in drifts
        a *= 1. - smoothstep(0., 12., min(w.z - uTunIn, uTunOut - w.z)) * step(.001, uInside);
        if (uShell > .5) { vec3 c = (uCar * vec4(w, 1.)).xyz; if (abs(c.x) < 1.85 && c.y < 3.9 && abs(c.z) < 13.6) a = 0.; }
        if (a < .01) return;
        vec3 v1 = (viewMatrix * vec4(w, 1.)).xyz, v0 = v1 - mat3(viewMatrix) * uVel * .0025;
        if (v1.z > -.2 || v0.z > -.2) return;
        vec2 s = v1.xy / -v1.z - v0.xy / -v0.z; float len = length(s);
        float spin = t * 1.9; vec2 d = len > 2e-3 ? s / len : vec2(cos(spin), sin(spin)), n = vec2(-d.y, d.x);
        float r = (.019 + fract(iR.w * 7.3) * .013) * (B > 40. ? 1.7 : 1.), px = -v1.z * uPix, rr = max(r, px * .9);
        vec3 q = mix(v0, v1, position.x * .5 + .5);
        q.xy += (d * position.x + n * position.y * (.3 + .7 * abs(sin(t * 2.6)))) * rr;
        float stretch = len * -v1.z * .5 / rr;
        vQ = vec3(position.x * (stretch + 1.), position.y, stretch); vA = a * min(1., r / rr) * (.3 + .7 * rr / (rr + len * -v1.z * .2));
        gl_Position = projectionMatrix * vec4(q, 1.);
      }`,fs:`
      varying vec3 vQ; varying float vA, vS;
      void main(){
        vec2 q = vec2(max(abs(vQ.x) - vQ.z, 0.) * sign(vQ.x), vQ.y);
        float f = smoothstep(1., .75, length(q * vec2(1., 1.3 + q.x * .35)) + smoothstep(.55, 1., q.x) * smoothstep(.3, 0., abs(q.y)) * .5);
        vec3 c = mix(vec3(.9, .42, .56), vec3(.97, .72, .8), fract(vS * 13.)) * (amb(vec3(0., 1., 0.)) * 1.7 + uSunC * .2 * uSunVis);
        gl_FragColor = vec4(fogged(c), f * vA * .95);
        /*OUT*/
      }`}),15),l=Lp(i,210,ge({transparent:!0,depthWrite:!1,uniforms:{uShift:o,uLand:r,uUp:a},vs:`
      attribute vec4 iR; uniform float uShift, uLand, uUp; varying vec2 vQ; varying vec2 vK;
      void main(){
        vec3 B = vec3(460., 95., 512.);
        vec3 at = cameraPosition + vec3(0., 0., uShift);
        vec3 p = mod(iR.xyz * B + vec3(uTime * .5, 0., uTime * .3) - vec3(at.x, 0., at.z), B) - B * .5;
        float h = fract(iR.y + uTime * (.006 + iR.w * .004));
        vec3 w = vec3(cameraPosition.x + p.x + sin(uTime * .35 + iR.w * 60.) * 1.5, uLand + 2. + h * B.y, cameraPosition.z + p.z);
        vW = w; vN = vec3(0.); vQ = position.xy; float dist = length(w - cameraPosition);
        float a = smoothstep(0., .08, h) * smoothstep(1., .7, h) * smoothstep(240., 180., length(p.xz)) * smoothstep(11., 22., dist) * uUp;
        vK = vec2(a, iR.w);
        if (a < .01) { gl_Position = vec4(0., 0., -9., 1.); return; }
        vec4 v = viewMatrix * vec4(w, 1.);
        float r = max(.8, dist * uPix * 1.6) * 3.2, tip = sin(uTime * .8 + iR.x * 30.) * .07;
        v.xy += mat2(cos(tip), sin(tip), -sin(tip), cos(tip)) * position.xy * r;
        vK.x *= min(1., .8 * 3.2 / r + .25);
        gl_Position = projectionMatrix * v;
      }`,fs:`
      varying vec2 vQ, vK;
      void main(){
        vec2 q = vQ * 3.2; float y = q.y, half_ = mix(.52, .74, smoothstep(-1., .7, y)) * smoothstep(1.22, .72, y);
        float paper = smoothstep(.06, -.04, max(abs(q.x) - half_, abs(y) - 1.12));
        float flick = .88 + .12 * sin(uTime * 6. + vK.y * 90.) * sin(uTime * 2.3 + vK.y * 40.);
        vec3 fire = mix(vec3(1., .3, .06), vec3(1., .68, .28), exp(-dot(q - vec2(0., -.8), q - vec2(0., -.8)) * .9)) * flick;
        vec3 o = fire * (1.1 + 1.5 * exp((y + 1.) * -1.3)) * (1. - .25 * smoothstep(.5, 1., abs(q.x) / max(half_, .01)));
        float halo = exp(dot(vQ, vQ) * -5.) * .2 * (1. - smoothstep(.7, 1., length(vQ)));
        float a = max(paper, halo) * vK.x;
        gl_FragColor = vec4(fogged(o), a);
        /*OUT*/
      }`}),13),u=new it,f=new it,h=!1;return{quality(p){c.geometry.instanceCount=[500,900,1500][p],l.geometry.instanceCount=[90,150,210][p]},update(p,{dt:g,shot:y,v:m,snow:d,lamps:x,land:E}){c.visible=d<.98,a.value=Math.max(0,Math.min(1,(x-.25)/.5))*(1-p.tunnelFactor),l.visible=a.value>.01,r.value=E,o.value=p.originZ%512;let w=y==="seat"?Fn:y==="cab"?0:-1,A=p.cameraTrue;s.value=w<0?0:1,w>=0&&e.value.copy(t.vehicles[w].group.matrixWorld).invert(),g>1e-4&&h&&!p.jumped&&n.value.lerp(f.copy(A).sub(u).divideScalar(g).clampLength(0,95),.5),(w>=0||y==="drone")&&n.value.lengthSq()<1?n.value.set(0,0,m):p.jumped&&n.value.set(0,0,0),u.copy(A),h=!0}}}var M_=()=>new it;function Dp({world:i,train:t}){let{track:e,terrain:n,layout:s,noise:o}=i,r=(m,d)=>o.noise1(m,d),a=m=>n.lineStateAt(e.zOfS(m)),c=(m,d)=>{for(let x=m;x<=d;x+=22)if(a(x).tunnel)return!0;return!1},l=m=>{let d=n.biomeAt(m);return Math.max(d.pine,d.tunnel*.8)*19},u=m=>{let d=n.waterLevelAt(m.x,m.z),x=n.height(m.x,m.z,!1);return d===null?x:Math.max(x,d)},f=(m,d)=>s.nextOfType(m,d),h=(m,d)=>m+(d-m)*Math.random(),p=(m,d,x=1)=>{for(let E=1;E<22;E++){let w=E/22;if(n.height(le(m.x,d.x,w),le(m.z,d.z,w),!1)>le(m.y,d.y,w)-x*(1-w))return!1}return!0},g={drone:{label:"Drone",secs:[8,11],orbit:!0,fits:m=>!c(m.s-120,m.s+m.v*11+60),make(m){let d=e.zOfS(m.s),x=d+m.v*12+120,E=m.crowd(d-60,x,-46,-3),w=m.crowd(d-60,x,3,46),A=m.opening?-1:Math.abs(E-w)<4?Math.random()<.65?-1:1:E<w?-1:1,_=m.opening?.62:h(.5,.85),v=h(-.16,.16),M=m.opening?46:h(38,58),L=m.opening?.2:h(.17,.32),I=0,z=-1;return{update(U,V,O,D,R){let P=_+v*Math.sin(V*.11)+R.yaw,F=M*(1+.1*Math.sin(V*.07+1))/R.zoom,B=Un(L+.03*Math.sin(V*.13)+R.pitch,.03,1.3),b=Math.sin(P)*F*Math.cos(B*.7),S=l(e.zOfS(U.s-10))/19,C=Math.cos(P)*F*Math.cos(B*.7)*(1-.72*S);if(t.pointAlong(U.s,14,0,2.2,D.target),t.pointAlong(U.s+b,14,A*C,2+F*Math.sin(B),D.pos),Math.abs(V-z)>.12||O===0){z=V;let k=0;for(let G of[0,.35,.7]){let X=M_().lerpVectors(D.pos,D.target,G);k=Math.max(k,u(X)+(G?1.5:3)+Math.max(l(X.z),l(X.z+U.v*1.4))*(G<.5?1:.4)-X.y)}this.need=k}let H=Math.max(0,this.need);I=O===0?H:I+(H-I)*(1-Math.exp(-O*(H>I?2.6:.7))),D.pos.y+=I,D.pos.x+=.25*r(V*.35,41),D.pos.y+=.18*r(V*.4,43),D.target.y+=.5;let T=Ot(1,1.6,U.aspect),N=Math.hypot(D.target.x-D.pos.x,D.target.z-D.pos.z),Z=(D.pos.y-D.target.y)/N;D.target.y+=(Z-Math.max(.04,Z-.22))*N*T*(1-Ot(.15,.6,R.pitch)),D.fov=36+6*T,D.near=.6,D.roll=.004*r(V*.3,47),D.shadow={half:[26,150],at:.9}}}}},track:{label:"Trackside",secs:[7,9],fits:m=>m.v>8&&!c(m.s-20,m.s+m.v*8+60),make(m){let d=null,x=h(0,100),E=(w,A)=>{for(let _=0;_<44;_++){let v=w.s+Math.max(70,w.v*A)+_*16,M=e.zOfS(v),L=n.lineStateAt(M);if(L.bridge||L.tunnel||s.inRange(M,M+1).some(D=>D.type==="town"&&Math.abs(M-D.zc)<80))continue;let z=-1,U=h(4.5,5.8),V=t.pointAlong(v,0,z*U,0),O=u(V)-e.Y(M);if(!(O>1.4||O<-3.4))return{s:v,d:z*U,h:Math.max(O+1.35,h(.6,1.5))}}return{s:w.s+w.v*A,d:-6.5,h:2.6}};return{update(w,A,_,v,M){(!d||w.s-d.s>t.length+w.v*1.6+20||d.s-w.s>1200)&&(d=E(w,d?3.2:2.6),d.far=0),t.pointAlong(d.s,0,d.d,d.h,v.pos);let L=w.s-d.s,I=L<-14?Un(L+4,-90,-14):L<t.length?le(-14,20,Pl(-14,60,L)):Math.min(90,20+(L-t.length)*1.2);t.pointAlong(d.s+I,0,le(0,d.d*.1,.5),1.9,v.target);let z=Ot(60,0,Math.abs(L-t.length*.45)-t.length*.5)*Math.min(1,w.v/50);v.pos.x+=.022*z*r(A*13,x),v.pos.y+=.03*z*r(A*16,x+2),v.fov=le(34,48,Ot(-90,10,L)),v.near=.2,v.roll=.006*z*r(A*9,x+4),v.free=!0,v.shadow={half:[22,130],at:.6}}}}},bridge:{label:"Viaduct",secs:[10,14],once:!0,lead:m=>25+m.v*.4,natural(m){let d=f("viaduct",e.zOfS(m.s)-100);return{start:e.sOfZ(n.bridgeSpan(d)[0])-this.lead(m),seg:d}},make(m,d){let[x,E]=n.bridgeSpan(d),w=n.features(d),A=(x+E)/2,_=e.sOfZ(x),v=e.sOfZ(E),M=null;for(let I of[-1,1])for(let z of[120,160,205,250])for(let U of[-.75,-.45,.1,.5,.8])for(let V of[-20,-6,9]){let O=A+U*(E-x)*.5,D=new it(e.X(O)+I*z,w.deckY+V,O),R=u(D)+5;if(D.y<R&&(D.y=R),D.y>w.deckY+26)continue;let P=0;for(let F of[.15,.35,.5,.65,.85]){let B=x+(E-x)*F;p(D,new it(e.X(B),w.deckY-4,B),9)&&(P+=1)}P+=I*.35*-1-Math.abs(D.y-w.deckY+4)*.012-Math.abs(z-190)*.003+(U<0?.25:0),(!M||P>M.score)&&(M={p:D,score:P})}let L=M.p;return{end:v+t.length+40,update(I,z,U,V,O){V.pos.copy(L),V.pos.y+=2.2*Pl(0,16,z),V.pos.x+=5*Pl(0,18,z);let D=Un((I.s-60-_)/(v-_),.12,.88),R=x+(E-x)*le(.5,D,.6);V.target.set(e.X(R),w.deckY-9,R),V.fov=44,V.near=1,V.free=!0,V.shadow={half:[70,260],at:1}}}}},seat:{label:"Window seat",secs:[9,13],interior:!0,fits:()=>!0,make(m){let d=m.side??-1;return{update(x,E,w,A,_){let v=Math.min(1,x.v/60),M=d*1,L=2.42+.0035*v*r(E*5,5),I=.84;t.localToWorld(Fn,M+.004*r(E*.6,3),L,I,A.pos);let z=Un((1.5-x.aspect)/.9,0,1),U=d*(.74+.3*z+.04*Math.sin(E*.09))+_.yaw,V=-.085+.03*z+_.pitch;t.localToWorld(Fn,M+Math.sin(U)*Math.cos(V)*10,L+Math.sin(V)*10,I+Math.cos(U)*Math.cos(V)*10,A.target),A.up.set(0,1,0).applyQuaternion(t.vehicles[Fn].quaternion),A.fov=60/_.zoom,A.near=.06,A.held=!0,A.shadow={half:[7,120],at:.12,train:Fn}}}}},tunnel:{label:"Tunnel exit",secs:[8,10],once:!0,natural(m){let d=f("tunnel",e.zOfS(m.s)-700),x=e.sOfZ(n.tunnelSpan(d)[1]);for(;x-m.s<10;)d=f("tunnel",d.zc+1),x=e.sOfZ(n.tunnelSpan(d)[1]);return{start:x-Math.max(50,m.v*2.7),seg:d}},make(m,d){let x=e.sOfZ(n.tunnelSpan(d)[1]),E=64,w=h(0,50);return{end:x+t.length+m.v*1.1+60,update(A,_,v,M){let L=A.s-x,I=t.pointAlong(x+E,0,5.6,0),z=u(I)-e.Y(I.z);t.pointAlong(x+E+2*Ot(0,10,_),0,5.6,Math.max(2.6,z+1.5),M.pos),t.pointAlong(x+le(6,E-8,Ot(0,E+30,L))+(L>t.length?-Ot(0,60,L-t.length)*30:0),0,le(-.4,.9,Ot(0,70,L)),3.1,M.target);let U=Ot(10,60,L)*Ot(t.length+60,t.length,L)*Math.min(1,A.v/50);M.pos.y+=.028*U*r(_*15,w),M.target.y+=.06*U*r(_*12,w+3),M.fov=le(31,46,Ot(-10,E,L)),M.near=.25,M.free=!0,M.shadow={half:[34,150],at:.8}}}}},station:{label:"Platform",secs:[8,11],once:!0,natural(m){let d=f("town",e.zOfS(m.s)-100),x=e.sOfZ(d.town.z);for(;x-m.s<30;)d=f("town",d.zc+1),x=e.sOfZ(d.town.z);return{start:x-Math.max(90,m.v*3),seg:d}},make(m,d){let x=n.features(d).plan,E=e.sOfZ(x.zc+30),w=x.side,A=h(0,50);return{end:E+t.length+m.v*2,update(_,v,M,L){let I=_.s-E;t.pointAlong(E,0,w*6.1,2.75,L.pos),t.pointAlong(E+(I<-10?Un(I,-60,-12):le(-12,46,Ot(0,t.length*1.15,I))),0,w*.6,2.35,L.target);let z=Ot(-20,10,I)*Ot(t.length+40,t.length,I);L.pos.y+=.012*z*r(v*11,A),L.fov=42,L.near=.15,L.free=!0,L.shadow={half:[24,130],at:.7}}}}},cab:{label:"Driver's cab",secs:[9,12],fits:()=>!0,make(){return{update(m,d,x,E,w){let A=Math.min(1,m.v/60);t.localToWorld(0,0,2.74+.004*A*r(d*6,9),4.5,E.pos);let _=w.yaw,v=-.085+w.pitch;t.localToWorld(0,Math.sin(_)*Math.cos(v)*20,2.74+Math.sin(v)*20,4.5+Math.cos(_)*Math.cos(v)*20,E.target),E.up.set(0,1,0).applyQuaternion(t.vehicles[0].quaternion),E.fov=58/w.zoom,E.near=.08,E.held=!0,E.shadow={half:[30,150],at:.5}}}}}};for(let[m,d]of Object.entries(g))d.id=m;function y(m){let d=n.lineStateAt(m.z);return!d.tunnel||Math.abs(m.x-e.X(m.z))>6.2||m.y-e.Y(m.z)>8.5?0:Ot(0,30,Math.min(m.z-d.span[0],d.span[1]-m.z))}return{shots:g,inBore:y,groundAt:u}}var Up=1100,zp=2500,b_=1300,S_=2700,Op=220;function Fp(i,{url:t,workers:e=Math.max(2,Math.min(3,(navigator.hardwareConcurrency||4)-2))}={}){let n=[],s=new Map,o=[],r=1;for(let w=0;w<e;w++){let A=new Worker(t),_={worker:A,busy:!1};A.onmessage=v=>{_.busy=!1;let{id:M,data:L,error:I}=v.data,z=s.get(M);s.delete(M),z&&(I?z.reject(new Error(I)):z.resolve(L)),a()},A.onerror=v=>console.error("[streamer] worker error",v.message),A.postMessage({type:"init",seed:i.seed}),n.push(_)}function a(){for(let w of n){if(w.busy||!o.length)continue;let A=0;for(let v=1;v<o.length;v++)o[v].priority<o[A].priority&&(A=v);let[_]=o.splice(A,1);w.busy=!0,w.worker.postMessage({type:_.type,index:_.index,id:_.id})}}function c(w,A,_){let v=r++,M=new Promise((L,I)=>s.set(v,{resolve:L,reject:I}));return o.push({id:v,type:w,index:A,priority:_}),{id:v,promise:M}}let l=[],u=[],f=new Map,h=new Map,p=[0],g=(w,A,_)=>[Math.floor((w-A)/$e),Math.floor((w+_)/$e)];function y(){let w=new Map;return p.forEach((A,_)=>{let[v,M]=g(A,Up,zp);for(let L=v;L<=M;L++){let I=(L+.5)*$e-A,z=(I>=0?I:-I*1.8)+_*150;(!w.has(L)||w.get(L)>z)&&w.set(L,z)}}),w}function m(){let w=new Map;for(let A of p)for(let _ of i.layout.inRange(A-b_,A+S_))w.set(_.index,_);return w}function d(){let w=y();for(let[_,v]of w){let M=f.get(_);if(M){if(M.state==="queued"){let L=o.find(I=>I.id===M.jobId);L&&(L.priority=v)}}else{M={state:"queued",data:null},f.set(_,M);let L=c("chunk",_,v);M.jobId=L.id,L.promise.then(I=>{f.get(_)===M&&(M.data=I,M.state="ready")},I=>{console.error(`[streamer] chunk ${_}: ${I.message}`),f.delete(_)})}}for(let[_,v]of f){if(w.has(_))continue;let M=(_+.5)*$e;if(!p.some(L=>M>L-Up-Op&&M<L+zp+Op)){if(v.state==="live")for(let L of l)L.remove(_);if(v.state==="queued"){let L=o.findIndex(I=>I.id===v.jobId);L>=0&&(o.splice(L,1),s.delete(v.jobId))}f.delete(_)}}let A=m();for(let[_,v]of A){if(h.has(_))continue;let M={seg:v,state:"ready",water:null};if(h.set(_,M),v.type==="lake"||v.type==="river"||v.type==="viaduct"){M.state="queued";let L=Math.min(...p.map(z=>Math.abs(v.zc-z)))*.5,I=c("water",_,L);M.jobId=I.id,I.promise.then(z=>{h.get(_)===M&&(M.water=z,M.state="ready")},z=>{console.error(`[streamer] water ${_}: ${z.message}`),M.state="ready"})}}for(let[_,v]of h)if(!A.has(_)){if(v.state==="live")for(let M of u)M.remove(v.seg);h.delete(_)}a()}function x(w=1){let A=0,_=[];for(let[v,M]of f)M.state==="ready"&&_.push([v,M]);if(_.length){_.sort((v,M)=>{let L=Math.min(...p.map(z=>Math.abs((v[0]+.5)*$e-z))),I=Math.min(...p.map(z=>Math.abs((M[0]+.5)*$e-z)));return L-I});for(let[v,M]of _){if(A>=w)break;for(let L of l)L.add(M.data);M.state="live",M.data=null,A++}}for(let v of h.values()){if(A>=w)break;if(v.state==="ready"){for(let M of u)M.add(v.seg,v.water);v.state="live",v.water=null,A++}}return A}function E(w,A=500,_=1300){let[v,M]=g(w,A,_);for(let L=v;L<=M;L++)if(f.get(L)?.state!=="live")return!1;for(let L of i.layout.inRange(w-A,w+_))if(h.get(L.index)?.state!=="live")return!1;return!0}return{run(w){let A=c(w,0,-1e9);return a(),A.promise},onChunk(w){l.push(w)},onSegment(w){u.push(w)},setFocus(...w){p=w,d()},apply:x,isReady:E,get pending(){return o.length+n.filter(w=>w.busy).length},dispose(){for(let w of n)w.worker.terminate()}}}var w_=.5*(Math.sqrt(3)-1),ya=(3-Math.sqrt(3))/6,rr=[1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1];function Bp(i){let t=zn(i),e=new Uint8Array(256);for(let l=0;l<256;l++)e[l]=l;for(let l=255;l>0;l--){let u=Math.floor(t()*(l+1)),f=e[l];e[l]=e[u],e[u]=f}let n=new Uint8Array(512),s=new Uint8Array(512);for(let l=0;l<512;l++)n[l]=e[l&255],s[l]=(n[l]&7)*2;function o(l,u){let f=(l+u)*w_,h=Math.floor(l+f),p=Math.floor(u+f),g=(h+p)*ya,y=l-h+g,m=u-p+g,d=y>m?1:0,x=y>m?0:1,E=y-d+ya,w=m-x+ya,A=y-1+2*ya,_=m-1+2*ya,v=h&255,M=p&255,L=0,I=.5-y*y-m*m;if(I>0){let V=s[v+n[M]];I*=I,L+=I*I*(rr[V]*y+rr[V+1]*m)}let z=.5-E*E-w*w;if(z>0){let V=s[v+d+n[M+x]];z*=z,L+=z*z*(rr[V]*E+rr[V+1]*w)}let U=.5-A*A-_*_;if(U>0){let V=s[v+1+n[M+1]];U*=U,L+=U*U*(rr[V]*A+rr[V+1]*_)}return 70*L}function r(l,u,f=4,h=.5,p=2.03){let g=0,y=.5,m=1;for(let d=0;d<f;d++)g+=y*o(l*m+d*17.13,u*m-d*9.71),m*=p,y*=h;return g}function a(l,u,f=4){let h=0,p=.5,g=1,y=1;for(let m=0;m<f;m++){let d=1-Math.abs(o(l*g+m*31.7,u*g+m*3.3));d*=d,h+=d*p*y,y=d,g*=2.07,p*=.5}return Math.min(1,h)}return{noise2:o,noise1:(l,u=0)=>o(l,u*57.31+.5),fbm:r,ridged:a}}var E_={fields:[480,760],lake:[640,860],pine:[460,700],tunnel:[620,760],viaduct:[760,900],town:[600,700],river:[420,560]},kp=[["fields",2600],["fields",650],["lake",880],["pine",560],["tunnel",680],["viaduct",840],["fields",620],["town",640],["river",480]],Hp=[["Tokyo","\u6771\u4EAC","\u3068\u3046\u304D\u3087\u3046"],["Shinagawa","\u54C1\u5DDD","\u3057\u306A\u304C\u308F"],["Shin-Yokohama","\u65B0\u6A2A\u6D5C","\u3057\u3093\u3088\u3053\u306F\u307E"],["Odawara","\u5C0F\u7530\u539F","\u304A\u3060\u308F\u3089"],["Atami","\u71B1\u6D77","\u3042\u305F\u307F"],["Mishima","\u4E09\u5CF6","\u307F\u3057\u307E"],["Shin-Fuji","\u65B0\u5BCC\u58EB","\u3057\u3093\u3075\u3058"],["Shizuoka","\u9759\u5CA1","\u3057\u305A\u304A\u304B"],["Kakegawa","\u639B\u5DDD","\u304B\u3051\u304C\u308F"],["Hamamatsu","\u6D5C\u677E","\u306F\u307E\u307E\u3064"],["Toyohashi","\u8C4A\u6A4B","\u3068\u3088\u306F\u3057"],["Mikawa-Anjo","\u4E09\u6CB3\u5B89\u57CE","\u307F\u304B\u308F\u3042\u3093\u3058\u3087\u3046"],["Nagoya","\u540D\u53E4\u5C4B","\u306A\u3054\u3084"],["Gifu-Hashima","\u5C90\u961C\u7FBD\u5CF6","\u304E\u3075\u306F\u3057\u307E"],["Maibara","\u7C73\u539F","\u307E\u3044\u3070\u3089"],["Kyoto","\u4EAC\u90FD","\u304D\u3087\u3046\u3068"],["Shin-Osaka","\u65B0\u5927\u962A","\u3057\u3093\u304A\u304A\u3055\u304B"]],T_=3;function s0(i){let t=Hp.length-1,e=((i+T_)%(2*t)+2*t)%(2*t);return Hp[e<=t?e:2*t-e]}function Vp(i){let t=[],e=new co(us(i,77)),n=mi,s=[],o=null,r=0;function a(){let h=["fields","lake","pine","tunnel","viaduct","town","river","fields"];for(let p=0;p<60;p++){let g=e.shuffle(h.slice()),y=g.indexOf("tunnel"),m=e.chance(.6)?"viaduct":"lake",d=g.indexOf(m);g.splice(d,1),g.splice(g.indexOf("tunnel")+1,0,m);let x=y>=0,E=o;for(let w of g){if(w===E){x=!1;break}if(w==="town"&&(E==="tunnel"||E==="viaduct")||E==="town"&&(w==="tunnel"||w==="viaduct")){x=!1;break}E=w}if(x||p===59){s=g;return}}}function c(h,p){let g=t.length,y=new co(us(i,1e3+g,h.length*131+h.charCodeAt(0))),m=n,d=m+p,x=(m+d)/2,E={index:g,type:h,z0:m,z1:d,zc:x,length:p,side:y.sign(),seed:us(i,g,4242)};if(h==="lake")g===2&&(E.side=1),E.lake={z:x+y.range(-40,60),offset:y.range(190,260),rx:y.range(120,165),rz:y.range(230,Math.min(320,p*.4))};else if(h==="viaduct")E.valley={z:x+y.range(-20,20),half:y.range(205,245),depth:y.range(48,64),phase:y.range(0,6.283),amp:y.range(45,85)};else if(h==="tunnel")E.ridge={z:x+y.range(-25,25),half:y.range(190,230),height:y.range(46,62),phase:y.range(0,6.283)};else if(h==="river")E.river={z:x+y.range(-50,50),width:y.range(13,19),phase:y.range(0,6.283),amp:y.range(35,70),skew:y.range(-.25,.25)};else if(h==="town"){let w=r++,[A,_,v]=s0(w);E.town={z:x,name:A,kanji:_,kana:v,before:s0(w-1)[0],after:s0(w+1)[0]}}t.push(E),n=d,o=h}function l(){if(t.length<kp.length){let[y,m]=kp[t.length];c(y,m);return}s.length||a();let h=s.shift(),[p,g]=E_[h];c(h,Math.round(e.range(p,g)))}function u(h){for(;n<=h;)l()}function f(h){u(h+1);let p=0,g=t.length-1;for(;p<g;){let y=p+g+1>>1;t[y].z0<=h?p=y:g=y-1}return p}return{segments:t,ensure:u,segmentAt(h){return t[f(h)]},inRange(h,p){u(p+1);let g=[];for(let y=f(Math.max(h,mi));y<t.length&&t[y].z0<=p;y++)g.push(t[y]);return g},nextOfType(h,p){let g=f(p);for(;;){g>=t.length&&l();let y=t[g];if(y.type===h&&y.zc>p)return y;g++}}}}var jl=1,Ql=2;function Gp(i,t){let e=_=>66*t.noise1(_/1280,3)+15*t.noise1(_/540,8),n=_=>3*t.noise1(_/1750,12)+.9*t.noise1(_/690,19),s=new Map,o=new Map;function r(_){let v=Math.floor(_/128),M=o.get(v);return M||(M=i.inRange(v*128-440,v*128+570).filter(L=>L.type==="town"||L.type==="viaduct"||L.type==="river"),o.set(v,M)),M}function a(_){let v=s.get(_.index);if(!v){let M=_.type==="viaduct"?_.valley.z:_.type==="river"?_.river.z:_.town.z;v={zc:M,dx:(e(M+5)-e(M-5))/10,y:n(M)},s.set(_.index,v)}return v}function c(_){let v=(e(_+2)-e(_-2))/4;for(let M of r(_)){if(M.type!=="town")continue;let L=a(M),I=Ot(430,165,Math.abs(_-L.zc));I>0&&(v=le(v,L.dx,I))}return v}let l=[e(mi)];function u(_){for(;l.length<=_;){let v=mi+(l.length-1)*Ql;l.push(l[l.length-1]+c(v+Ql/2)*Ql)}}function f(_){let v=Math.max(1,(_-mi)/Ql),M=Math.floor(v);u(M+2);let L=v-M,I=l[M-1],z=l[M],U=l[M+1],V=l[M+2];return z+.5*L*(U-I+L*(2*I-5*z+4*U-V+L*(3*(z-U)+V-I)))}function h(_){let v=n(_);for(let M of r(_)){let L=a(M),I=M.type==="viaduct"?420:320,z=Ot(I,I-170,Math.abs(_-L.zc));z>0&&(v=le(v,L.y,z))}return v}let p=_=>(f(_+1)-f(_-1))/2,g=_=>(h(_+1)-h(_-1))/2,y=[0],m=f(mi),d=h(mi);function x(){let _=mi+y.length*jl,v=f(_),M=h(_);y.push(y[y.length-1]+Math.hypot(v-m,M-d,jl)),m=v,d=M}function E(_){let v=Math.max(0,(_-mi)/jl),M=Math.floor(v);for(;y.length<=M+1;)x();return y[M]+(y[M+1]-y[M])*(v-M)}function w(_){for(;y[y.length-1]<=_;)x();let v=0,M=y.length-1;for(;M-v>1;){let I=v+M>>1;y[I]<=_?v=I:M=I}let L=y[M]-y[v]||1;return mi+(v+(_-y[v])/L)*jl}function A(_,v={}){let M=w(_),L=p(M),I=g(M),z=Math.hypot(L,I,1);v.s=_,v.x=f(M),v.y=h(M),v.z=M,v.tx=L/z,v.ty=I/z,v.tz=1/z;let U=Math.hypot(L,1);v.sx=1/U,v.sz=-L/U,v.heading=Math.atan2(L,1);let V=(p(M+6)-p(M-6))/12;return v.curvature=V/Math.pow(1+L*L,1.5),v}return{X:f,Y:h,slopeX:p,slopeY:g,sOfZ:E,zOfS:w,frameAt:A}}var Wp=6;function Xp(i){let t=new co(us(i.seed,99)),e=i.town.z,n=i.side,s={side:n,zc:e,platformLen:92,platformInner:2.35,platformOuter:7.6,building:{d:n*12.4,z:e-6,length:24,depth:7.5},waterTower:{d:-n*8.5,z:e+58},signalBox:{d:-n*7.2,z:e-66},crossingZ:e+118},o=[{d:n*30,z0:e-170,z1:e+170,width:6.5},{d:n*68,z0:e-130,z1:e+120,width:5.5},{d:-n*34,z0:e-90,z1:e+130,width:4.5}],r=[{z:s.crossingZ,d0:-n*90,d1:n*120,width:5},{z:e-74,d0:n*22,d1:n*110,width:4.5}],a={d:n*(94+t.range(-6,8)),z:e+t.range(-52,24),yaw:t.range(-.2,.2)},c=[],l=(f,h,p)=>{if(Math.abs(f-s.building.d)<14&&Math.abs(h-s.building.z)<24||Math.hypot(f-a.d,h-a.z)<p+17)return!0;for(let g of r)if(Math.abs(h-g.z)<g.width/2+p*.8&&f*Math.sign(g.d1)>-90)return!0;for(let g of o)if(Math.abs(f-g.d)<g.width/2+3.2&&h>g.z0-4&&h<g.z1+4)return!0;for(let g of c)if(Math.hypot(f-g.d,h-g.z)<p+g.radius+1.2)return!0;return Math.abs(f)<14};for(let f of o)for(let h=f.z0+6;h<f.z1;h+=t.range(11,16))for(let p of[-1,1]){if(!t.chance(.82))continue;let g=t.int(0,Wp-1),y=g>=4?7.2:5.6,m=f.d+p*(f.width/2+t.range(5.2,8.2)),d=h+t.range(-2,2);l(m,d,y)||c.push({d:m,z:d,radius:y,variant:g,yaw:(p>0?-Math.PI/2:Math.PI/2)+t.range(-.08,.08),scale:t.range(.9,1.12),tint:t.next()})}for(let f=0;f<40;f++){let h=(t.chance(.75)?n:-n)*t.range(40,165),p=e+t.range(-210,210),g=t.int(0,Wp-1),y=7;l(h,p,y)||c.push({d:h,z:p,radius:y,variant:g,yaw:t.range(0,Math.PI*2),scale:t.range(.85,1.05),tint:t.next()})}let u=[];for(let f=e-s.platformLen/2+8;f<=e+s.platformLen/2-6;f+=15.5)u.push({d:n*6.4,z:f,kind:"platform"});for(let f of o)for(let h=f.z0+10;h<f.z1;h+=34)u.push({d:f.d+f.width/2+.6,z:h+t.range(-3,3),kind:"street"});return{...i.town,name:i.town.name,zc:e,side:n,station:s,streets:o,lanes:r,church:a,houses:c,lamps:u}}var qp=720;function Yp(i,t,e){let n=new Map,s=new Map;function o(b){let S=Math.floor(b/100),C=s.get(S);if(!C){C=i.inRange(S*100-qp,S*100+100+qp).filter(T=>T.type!=="fields"&&T.type!=="pine");let H={tunnel:0,viaduct:1,river:2,lake:3,town:4};C.sort((T,N)=>H[T.type]-H[N.type]||T.index-N.index),s.set(S,C)}return C}function r(b){let S=n.get(b.index);if(S)return S;if(b.type==="lake"){let{z:C,offset:H,rx:T,rz:N}=b.lake;S={cz:C,cx:t.X(C)+b.side*H,rx:T,rz:N,offset:H,side:b.side,level:t.Y(C)-3.4}}else if(b.type==="viaduct"){let C=b.valley,H=t.Y(C.z);S={zv:C.z,xv:t.X(C.z),half:C.half,depth:C.depth,phase:C.phase,amp:C.amp,deckY:H,floorY:H-C.depth},S.level=S.floorY-.5}else if(b.type==="tunnel"){let C=b.ridge;S={zt:C.z,half:C.half,height:C.height,phase:C.phase}}else if(b.type==="river"){let C=b.river;S={zr:C.z,xr:t.X(C.z),width:C.width,phase:C.phase,amp:C.amp,skew:C.skew,level:t.Y(C.z)-4}}else b.type==="town"?S={zc:b.town.z,side:b.side,y:t.Y(b.town.z),plan:Xp(b)}:S={};return n.set(b.index,S),S}function a(b,S,C){return S.zv+S.amp*(Math.sin((C-S.xv)*.0042+S.phase)-Math.sin(S.phase))+38*(e.noise1(C/430,b.index)-e.noise1(S.xv/430,b.index))}function c(b,S,C){return a(b,S,C)+34*Math.sin(C/97+S.phase*2)+14*e.noise1(C/61,b.index+3)}function l(b,S,C){return S.zr+S.skew*(C-S.xr)+S.amp*(Math.sin((C-S.xr)*.0085+S.phase)-Math.sin(S.phase))+16*(e.noise1(C/96,b.index)-e.noise1(S.xr/96,b.index))}function u(b,S,C){return(l(b,S,C+2)-l(b,S,C-2))/4}function f(b,S,C){return S.width*(1+.22*e.noise1(C/130,b.index+9))}function h(b,S,C){let H=(S-b.cx)/b.rx,T=(C-b.cz)/b.rz;return Math.sqrt(H*H+T*T)+.17*e.noise2(S/96,C/96)+.07*e.noise2(S/29,C/29)}function p(b,S,C,H,T){let N=Math.abs(C),Z=H-1.1;Z+=le(2.4,31,Ot(30,520,N))*e.fbm(b/290,S/290,T?4:3)*1.5,Z+=le(.8,5.5,Ot(14,280,N))*e.fbm(b/78+5.1,S/78-2.7,T?3:2)*1.3,T&&(Z+=.16*e.noise2(b/11,S/11)+.05*e.noise2(b/3.3,S/3.3));let k=Ot(560,1900,N);if(k>0){let G=Ot(-.4,.4,e.noise2(b/1900+11,S/1900-4)),X=e.ridged(b/840,S/840,T?4:3);Z+=k*(18+235*(X>.46?.46+(X-.46)*.45:X)*G)}return Z}function g(b,S,C=!0){let H=t.Y(S),T=b-t.X(S),N=p(b,S,T,H,C),Z=o(S);for(let k=0;k<Z.length;k++){let G=Z[k],X=r(G);if(G.type==="tunnel"){let Y=X.zt+34*(Math.sin(T*.0058+X.phase)-Math.sin(X.phase)),K=Math.abs(S-Y)/X.half;if(K>=1)continue;let nt=(1-K*K)*(1-K*K),st=.86+.34*e.fbm(b/230,S/230,3)+.3*Ot(60,520,Math.abs(T));N+=X.height*nt*st+7*nt*e.ridged(b/95,S/95,3)*Ot(8,60,Math.abs(T))}else if(G.type==="viaduct"){if(Math.abs(S-X.zv)>640)continue;let Y=a(G,X,b),K=1+.55*Ot(130,950,Math.abs(b-X.xv)),nt=Math.abs(S-Y)/(X.half*K);if(nt<1.4){nt+=.1*e.noise2(b/135,S/135)*Ot(.12,.6,nt);let st=1-Ot(.24,1.06,nt);if(st>0){let j=X.floorY+1.4+2*e.fbm(b/150,S/150,3)+2.2*Ot(0,.3,nt)+Math.abs(b-X.xv)*.004;N=le(N,Math.min(N,Math.max(j,X.level+.45)),st)}let rt=Ot(120,240,Math.abs(T)),Q=Math.abs(S-c(G,X,b))/(1+.4*rt);if(Q<16+10*rt){let j=X.level-1.7+2.9*Ot(4,14,Q)+Math.max(0,Q-14)*.9*rt,tt=2.4*rt,et=tt>.01?Math.max(0,tt-Math.abs(N-j)):0;N=Math.min(N,j)-et*et/(4*Math.max(tt,.01))}}}else if(G.type==="river"){if(Math.abs(S-X.zr)>640)continue;let Y=Ot(1150,780,Math.abs(T));if(Y<=0)continue;let K=u(G,X,b),nt=Math.abs(S-l(G,X,b))/Math.sqrt(1+K*K);if(nt>=170)continue;let st=f(G,X,b),rt=X.level+1+Math.max(0,nt-st)*.075+.5*e.noise2(b/24,S/24);if(N=le(N,Math.min(N,rt),Ot(170,85,nt)*Y),nt<st+5){let Q=X.level-2.4+3.3*Ot(st*.45,st+4,nt);N=le(N,Math.min(N,Q),Y)}}else if(G.type==="lake"){let Y=Math.abs(S-X.cz);if(Y>X.rz*2.1)continue;let K=X.side*T;if(K>5&&K<X.offset+20){let rt=Ot(5,34,K)*Ot(X.rz*1.3,X.rz*.8,Y);rt>0&&(N=le(N,Math.min(N,X.level+2+.9*e.noise2(b/45,S/45)),rt))}if(Math.abs(b-X.cx)>X.rx*2.1)continue;let nt=h(X,b,S);if(nt>=1.9)continue;let st=Math.max(X.level-6.5,X.level+(nt-1)*21);N=le(N,Math.min(N,st),Ot(1.9,1.28,nt)),nt<1.06?N=Math.min(N,X.level+(nt-1)*14):N=Math.max(N,X.level+.3*Ot(1.06,1.16,nt))}else if(G.type==="town"){let Y=Ot(310,185,Math.abs(S-X.zc))*Ot(255,150,Math.abs(T));if(Y>0){let K=X.y-.62+.22*e.noise2(b/42,S/42)+3.5*Ot(75,245,Math.abs(T))*e.fbm(b/120,S/120,2);N=le(N,K,Y)}}}return N}function y(b,S,C){let H=b,T=b;for(;H>b-C&&S(H-1);)H-=1;for(;T<b+C&&S(T+1);)T+=1;return[H,T]}function m(b){let S=r(b);if(!S.span){let C=H=>g(t.X(H),H,!0)-t.Y(H)>Ll;S.span=y(Math.round(S.zt),C,S.half)}return S.span}function d(b){let S=r(b);if(!S.span){let C=b.type==="viaduct"?6:2.7,H=N=>t.Y(N)-g(t.X(N),N,!0)>C,T=Math.round(b.type==="viaduct"?S.zv:S.zr);for(let N=0;N<90&&!H(T);N++)H(T+N)?T+=N:H(T-N)&&(T-=N);S.span=y(T,H,b.type==="viaduct"?340:70)}return S.span}function x(b){let S=o(b);for(let C of S)if(C.type==="tunnel"){let[H,T]=m(C);if(b>H&&b<T)return{tunnel:!0,bridge:!1,segment:C,span:[H,T]}}else if(C.type==="viaduct"||C.type==="river"){let[H,T]=d(C);if(b>H&&b<T)return{tunnel:!1,bridge:!0,segment:C,span:[H,T]}}return{tunnel:!1,bridge:!1,segment:null,span:null}}function E(b,S,C=!0){let H=g(b,S,C),T=o(S);for(let N=0;N<T.length;N++){let Z=T[N];if(Z.type!=="tunnel")continue;let[k,G]=m(Z);if(S<k||S>G)continue;let X=t.Y(S),Y=Math.abs(b-t.X(S));if(Y<18){let K=X+Ll+.2-4*Ot(sa+1,18,Y);H=Math.max(H,K);let nt=Math.max(Ot(14,0,S-k),Ot(14,0,G-S))*Ot(15,sa,Y);nt>0&&(H=le(H,Math.min(H,X+Ll+1.2),nt))}}return H}function w(b,S){let C=t.slopeX(S);return(b-t.X(S))/Math.sqrt(1+C*C)}function A(b){for(let S of o(b)){if(S.type!=="tunnel")continue;let[C,H]=m(S),T=b<=C?C-b:b>=H?b-H:0;if(T<110)return Ot(110,40,T)}return 0}function _(b,S,C=!0){let H=E(b,S,C);if(Math.abs(b-t.X(S))>130)return H;let N=x(S);if(N.tunnel||N.bridge)return H;let Z=Math.abs(w(b,S)),k=t.Y(S)+Nd;if(Z<=3.1)return k;let G=H-k,X=A(S),Y=Math.max(4.5,G>0?G*le(1.35,.55,X):-G*1.55);if(G<0&&b<t.X(S)){let st=cs,rt=Ot(st.z0,st.z0+50,S)*Ot(st.z1,st.z1-50,S);rt>0&&(Y=le(Y,Math.max(Y,-G*6.5,10),rt))}let K=zi((Z-3.1)/Y),nt=le(K,K*K*(3-2*K),.55);return le(k,H,nt)}function v(b,S){for(let C of o(S)){let H=r(C);if(C.type==="lake"){if(Math.abs(b-H.cx)<H.rx*1.35&&Math.abs(S-H.cz)<H.rz*1.35&&h(H,b,S)<1.07)return H.level}else if(C.type==="river"){if(Math.abs(b-t.X(S))<1150&&Math.abs(S-l(C,H,b))<f(C,H,b)+6)return H.level}else if(C.type==="viaduct"&&Math.abs(S-H.zv)<640&&Math.abs(S-c(C,H,b))<15)return H.level}return null}let M=Math.cos(.23),L=Math.sin(.23),I={id:0,kind:0,edge:0,tint:0,hedge:!1,track:!1,row:0};function z(b,S){let C=cs;if(S<=C.z0||S>=C.z1)return!1;let H=b-t.X(S);if(H<=C.near||H>=C.far)return!1;let T=Math.min(S-C.z0,C.z1-S),N=H>=0,Z=H>=C.green,k=Math.abs(H-C.lane),G=Math.abs(H-C.green),X=Math.abs(H-C.hedge);return I.id=Z?-3:N?-2:-1,I.kind=Z||!N?5:0,I.tint=Z?.45:N?.28:.8,I.row=N?0:1,I.edge=Math.min(T,H-C.near,C.far-H,N?Math.min(k+.9,G+1.9,X):99),I.hedge=!1,I.track=N&&k<=Math.min(X,G),!0}function U(b,S){if(z(b,S))return I;let C=b*M-S*L,H=b*L+S*M,T=74,N=106,Z=Math.floor(C/T),k=Math.floor(H/N),G=1e9,X=1e9,Y=0,K=0,nt=0,st=0;for(let tt=-1;tt<=1;tt++)for(let et=-1;et<=1;et++){let ut=Z+tt,pt=k+et,mt=(ut+.24+.52*Zt(ut,pt,11))*T,xt=(pt+.24+.52*Zt(ut,pt,12))*N,lt=Math.max(Math.abs(C-mt)/T,Math.abs(H-xt)/N);lt<G?(X=G,nt=Y,st=K,G=lt,Y=ut,K=pt):lt<X&&(X=lt,nt=ut,st=pt)}let rt=((2*Y+K)%5+5)%5,Q=Zt(Y,K,13);I.id=Y*7349+K|0,I.kind=Q<.09?5:Q>.9?0:[0,1,2,3,4][rt],I.edge=(X-G)*44,I.tint=Zt(Y,K,14);let j=Zt(Math.min(Y,nt)*31+Math.max(Y,nt),Math.min(K,st)*31+Math.max(K,st),15);return I.hedge=j<.07,I.track=j>.87,I.row=Zt(Y,K,16)<.5?0:1,I}function V(b,S,C=90){let H=0;for(let T of i.inRange(S-C,S+C))T.type===b&&(H=Math.max(H,Ot(T.z0-C,T.z0+C*.5,S)*Ot(T.z1+C,T.z1-C*.5,S)));return H}function O(b,S){for(let C of o(S)){if(C.type!=="town")continue;let H=r(C),T=Ot(260,190,Math.abs(S-H.zc))*Ot(190,135,Math.abs(b-t.X(S)));if(T>0)return{m:T,plan:H.plan}}return null}function D(b,S,C,H,T,N){let Z=Math.abs(T),k=e.fbm(b/250+3.1,S/250-8.2,3),G=Ot(.13,.34,k)*.62;if(N.pine>0){let nt=Ot(.28,.55,e.noise2(b/74-4,S/74+9));G=le(G,.97-nt*.85,N.pine)}if(N.tunnel>0&&(G=le(G,.85-.45*Ot(.1,.4,e.noise2(b/90,S/90)),N.tunnel)),N.viaduct>0){let nt=Ot(.1,.24,H)*(.55+.45*Ot(-.25,.15,k));G=le(G,Math.max(nt,G*.5),N.viaduct)}let X=Ot(430,760,Z)*Ot(-.18,.2,e.fbm(b/420,S/420,2));G=Math.max(G,X*.92);let Y=C-t.Y(S);G*=Ot(205,135,Y+45*e.noise2(b/160,S/160)),G*=Ot(1.25,.8,H);let K=le(le(.12,1,Ot(25,120,Z)),1,Math.max(N.pine,N.tunnel*.8));return K<.999&&!x(S).tunnel&&(G*=K),zi(G)}function R(b){return{pine:V("pine",b),tunnel:V("tunnel",b,60),viaduct:V("viaduct",b,70),town:V("town",b),lake:V("lake",b)}}let P={wheatA:ye(13279818),wheatB:ye(14466406),wheatC:ye(11833404),pasture:ye(5663270),pastureB:ye(7700530),stubble:ye(12755560),plough:ye(5915954),meadow:ye(7111224),beet:ye(4544543),beetB:ye(6122020),verge:ye(6715706),dry:ye(9737294),soil:ye(7297603),forest:ye(3551256),forestMoss:ye(4539165),farForest:ye(2568733),rock:ye(8089701),rockWarm:ye(9666666),scree:ye(9208434),sand:ye(9403224),mud:ye(5194544),sedge:ye(5267498),reedBed:ye(7232042),road:ye(9407624),garden:ye(7107638),yard:ye(9074522),track:ye(10521190),cinder:ye(7431250),heath:ye(6253118)},F=[0,0,0];function B(b,S,C,H,T,N,Z){let k=Z.color,G=Z.w,X=Z.e,Y=Math.abs(T),K=Math.sqrt(Math.max(0,1-H*H))/Math.max(.05,H),nt=e.noise2(b/37,S/37),st=e.noise2(b/9.5+40,S/9.5),rt=U(b,S),Q=N.viaduct>.35&&(rt.kind===3||rt.kind===2)?rt.kind===3?4:1:rt.kind,j=Ot(900,600,Y);G[0]=0,G[1]=0,G[2]=0,G[3]=0,X[0]=0,X[1]=0,X[2]=0;let tt=Q===0?.3:0,et=Q===0||Q===4?0:1;Q===0?(Ze(k,P.wheatA,rt.tint>.5?P.wheatB:P.wheatC,Math.abs(rt.tint-.5)*1.6),G[1]=1):et?Ze(k,P.beet,P.pasture,rt.tint):(Ze(k,P.meadow,P.dry,rt.tint),G[0]=.9);let ut=Ot(3.4,1.4,rt.edge)*j;if(ut>0){tt*=1-ut,et*=1-ut;let bt=rt.track?P.track:P.verge;Ze(k,k,bt,ut),G[1]*=1-ut,G[0]=le(G[0],rt.track?0:1,ut),rt.track&&(X[2]=ut*.8)}let pt=Math.max(1-j,Ot(.16,.3,K),N.tunnel,N.viaduct*Ot(.1,.2,K));pt>0&&(Ze(F,P.meadow,P.heath,zi(.5+nt)),Ze(k,k,F,pt),G[1]*=1-pt,G[0]=le(G[0],.8,pt),tt*=1-pt,et*=1-Ot(.35,.8,pt));let mt=Y;if(Y<20){let bt=x(S);(bt.tunnel||bt.bridge)&&(mt=100)}let lt=S>cs.z0&&S<cs.z1?T<0?Ot(5.5+nt*.7,4.5,mt):Ot(11+nt*2,8,mt):Ot(10+nt*3.5,6,mt);lt>0&&(Ze(F,P.verge,P.dry,zi(.55+st*.8)),Ze(k,k,F,lt),G[1]*=1-lt,G[0]=le(G[0],1,lt),X[2]*=1-lt,tt*=1-lt,et*=1-lt);let J=D(b,S,C,K,T,N);if(J>.05){let bt=Ot(.15,.6,J)*Ot(7,11,mt);Ze(F,P.forest,P.forestMoss,zi(.5+st)),Ze(F,F,P.farForest,Ot(350,800,Y)),Ze(k,k,F,bt),G[2]=bt,G[1]*=1-bt,G[0]*=1-bt*.65,tt*=1-bt,et*=1-bt}let dt=Math.max(Ot(.62,.95,K+.1*nt),Ot(185,235,C-t.Y(S)+30*nt)*.9);dt>0&&(Ze(F,P.rock,P.rockWarm,zi(.5+e.noise2(b/21,C/6))),Ze(k,k,F,dt),G[3]=dt,G[0]*=1-dt,G[1]*=1-dt,G[2]*=1-dt*.7,tt*=1-dt,et*=1-dt);let Mt=O(b,S);if(Mt){let bt=Mt.m;Ze(F,P.garden,P.yard,Ot(-.15,.35,e.noise2(b/14,S/14))),Ze(k,k,F,bt),G[1]*=1-bt,G[2]*=1-bt,G[0]=le(G[0],.7,bt),tt*=1-bt,et*=1-bt;let ct=0;for(let q of Mt.plan.streets)S>q.z0&&S<q.z1&&(ct=Math.max(ct,Ot(q.width/2+.9,q.width/2-.3,Math.abs(T-q.d))));for(let q of Mt.plan.lanes)T>Math.min(q.d0,q.d1)&&T<Math.max(q.d0,q.d1)&&(ct=Math.max(ct,Ot(q.width/2+.9,q.width/2-.3,Math.abs(S-q.z))));ct>0&&(Ze(k,k,P.road,ct),X[2]=Math.max(X[2],ct),G[0]*=1-ct)}let Pt=v(b,S);if(Pt!==null){let bt=Ot(Pt+1.9,Pt+.35,C);bt>0&&(Ze(F,P.sedge,P.reedBed,zi(.5+st*1.4)),Ze(F,F,P.sand,Ot(.35,.7,e.noise2(b/53+7,S/53))*.5),Ze(F,F,P.mud,Ot(Pt+.12,Pt-1.6,C)),Ze(k,k,F,bt),X[1]=bt,G[0]*=1-bt,G[1]*=1-bt,G[2]*=1-bt,tt*=1-bt,et*=1-bt)}let ht=Ot(4.7,3.25,mt+st*.75);ht>0&&(Ze(k,k,P.cinder,ht),X[0]=ht,G[0]*=1-ht,G[1]*=1-ht,tt*=1-ht,et*=1-ht),et>.4&&(G[0]=0,G[1]=0),Z.f&&(Z.f[0]=tt,Z.f[1]=(rt.id>0||rt.id<-3)&&rt.edge<10?1-rt.row:rt.row,et>.02&&(Z.f[1]=1+et));let It=1+.13*nt+.07*st+.08*e.noise2(b/170,S/170);return k[0]*=It,k[1]*=It,k[2]*=It,J}return{features:r,near:o,height:_,natural:E,naturalRaw:g,perpendicularD:w,tunnelSpan:m,bridgeSpan:d,lineStateAt:x,waterLevelAt:v,fieldAt:U,forestAt:D,biomeAt:R,materialAt:B,townInfluence:O,valleyCentre:a,valleyRiverZ:c,riverZ:l,riverSlope:u,riverWidth:f,lakeQ:h}}function Zp(i=Id){let t=Bp(i),e=Vp(i),n=Gp(e,t),s=Yp(e,n,t);return{seed:i,noise:t,layout:e,track:n,terrain:s}}function $p(){let i=new Map,t=[],e=0;function n(s,o){s.position.z=o-e,s.updateMatrix(),s.updateMatrixWorld(!0)}return{get z(){return e},anchor(s,o){return i.set(s,o),n(s,o),s},release(s){i.delete(s)},onShift(s){t.push(s)},update(s){let o=Math.floor(s/Ah)*Ah;if(o===e)return!1;let r=o-e;e=o;for(let[a,c]of i)n(a,c);for(let a of t)a(e,r);return!0}}}var tu=["sunColor","skyZenith","skyMid","skyHorizonSun","skyHorizonAway","skyGlow","fogSun","fogAway","hemiSky","hemiGround","cloudLit","cloudShade","moonColor"],Kp=[{t:0,sunElevation:11,sunIntensity:5.2,hemiIntensity:1.06,groundFill:.68,fogDensity:2e-4,valleyDensity:.0024,exposure:.98,lamps:0,cloudAmount:.4,glow:1,stars:0,moon:.62,moonColor:16774114,sunColor:16763024,skyZenith:6258621,skyMid:11776722,skyHorizonSun:16437928,skyHorizonAway:15322059,skyGlow:16760192,fogSun:15516576,fogAway:13219524,hemiSky:12237020,hemiGround:9073762,cloudLit:16769999,cloudShade:10327732},{t:.24,sunElevation:6.2,sunIntensity:4.8,hemiIntensity:.98,groundFill:.72,fogDensity:21e-5,valleyDensity:.0028,exposure:1.02,lamps:0,cloudAmount:.42,glow:1.12,stars:.04,moon:.72,moonColor:16772826,sunColor:16756848,skyZenith:5401004,skyMid:10788296,skyHorizonSun:16760976,skyHorizonAway:14331837,skyGlow:16754280,fogSun:15574912,fogAway:11772090,hemiSky:10724570,hemiGround:7625038,cloudLit:16763046,cloudShade:9010854},{t:.46,sunElevation:1.8,sunIntensity:2.8,hemiIntensity:1.28,groundFill:.86,fogDensity:22e-5,valleyDensity:.0029,exposure:1.12,lamps:.35,cloudAmount:.46,glow:1.2,stars:.18,moon:.95,moonColor:16770764,sunColor:16744520,skyZenith:4411283,skyMid:9798574,skyHorizonSun:16749920,skyHorizonAway:12618155,skyGlow:16744264,fogSun:14451816,fogAway:9730466,hemiSky:10587588,hemiGround:6833728,cloudLit:16752256,cloudShade:6706820},{t:.6,sunElevation:-1,sunIntensity:.62,hemiIntensity:1.3,groundFill:1,fogDensity:22e-5,valleyDensity:.0026,exposure:1.24,lamps:.8,cloudAmount:.46,glow:.88,stars:.42,moon:1.15,moonColor:16772312,sunColor:16740952,skyZenith:2634873,skyMid:6970526,skyHorizonSun:15630440,skyHorizonAway:9398944,skyGlow:15888464,fogSun:11037050,fogAway:6970258,hemiSky:8024764,hemiGround:4866134,cloudLit:15764108,cloudShade:4275564},{t:.78,sunElevation:-4.2,sunIntensity:.34,hemiIntensity:1.35,groundFill:1,fogDensity:2e-4,valleyDensity:.0024,exposure:1.38,lamps:1,cloudAmount:.42,glow:.52,stars:.75,moon:1.3,moonColor:16052462,sunColor:10133732,skyZenith:1319002,skyMid:3817346,skyHorizonSun:10840716,skyHorizonAway:5329036,skyGlow:11558e3,fogSun:6246268,fogAway:3949432,hemiSky:5858480,hemiGround:3355214,cloudLit:9399444,cloudShade:2699354},{t:1,sunElevation:-7.5,sunIntensity:.3,hemiIntensity:1.35,groundFill:1,fogDensity:18e-5,valleyDensity:.0021,exposure:1.5,lamps:1,cloudAmount:.38,glow:.26,stars:1,moon:1.4,moonColor:15134463,sunColor:9083614,skyZenith:660546,skyMid:2109548,skyHorizonSun:6049408,skyHorizonAway:3030388,skyGlow:6047864,fogSun:3816034,fogAway:2504042,hemiSky:4348066,hemiGround:2567242,cloudLit:5329022,cloudShade:1713228}],A_=Object.keys(Kp[0]).filter(i=>i!=="t"&&!tu.includes(i)),_a=[{to:.46,seconds:235},{to:.78,seconds:165},{to:1,seconds:110}],R_=70;function Jp({start:i=.04,speed:t=1}={}){let e=Kp.map(o=>{let r={...o};for(let a of tu)r[a]=new he(o[a]);return r}),n={t:i,held:0,params:{}};for(let o of tu)n.params[o]=new he;function s(o){let r=Un(o,0,1),a=0;for(;a<e.length-2&&r>e[a+1].t;)a++;let c=e[a],l=e[a+1],u=Ot(0,1,(r-c.t)/(l.t-c.t)),f=le((r-c.t)/(l.t-c.t),u,.35);for(let h of A_)n.params[h]=le(c[h],l[h],f);for(let h of tu)n.params[h].copy(c[h]).lerp(l[h],f);n.params.t=r}return s(i),{params:n.params,get t(){return n.t},set(o){n.t=Un(o,0,1),n.held=0,s(n.t)},speed:t,update(o){let r=o*this.speed;if(n.t>=1){n.held+=r;return}let a=_a.find(l=>n.t<l.to)||_a[_a.length-1],c=_a[_a.indexOf(a)-1]?.to??0;n.t=Math.min(1,n.t+r*(a.to-c)/a.seconds),s(n.t)},get wantsNewDay(){return n.t>=1&&n.held>R_},newDay(){n.t=.02,n.held=0,s(n.t)}}}function jp(i){let{track:t,terrain:e}=i;function n(l,u={}){let f=t.slopeX(l),h=Math.hypot(f,1);return u.z=l,u.x=t.X(l),u.y=t.Y(l),u.sx=1/h,u.sz=-f/h,u.heading=Math.atan2(f,1),u.slopeY=t.slopeY(l),u}function s(l,u,f){return[l.x+l.sx*u,l.y+f,l.z+l.sz*u]}let o=[10,24,44,72,110,170,260,380,560,740];function r(l,u,f){let h=-.2;for(let p of o){let y=(e.naturalRaw(l+ls[0]*p,f+ls[1]*p,!1)-u-2.2)/p;y>h&&(h=y)}return h}function a(l){for(let u of e.near(l)){if(u.type!=="tunnel")continue;let[f,h]=e.tunnelSpan(u);if(l>f&&l<h)return Ot(0,13,Math.min(l-f,h-l))}return 0}function c(l){let u=l.ground.data,f=l.ground.albedo,h=l.z0,p=(g,y,m,d)=>{let x=Math.min(Oi-1.001,Math.max(0,m+Jo)),E=Math.min(ao-1.001,Math.max(0,(d-h)/jo)),w=Math.floor(x),A=Math.floor(E),_=x-w,v=E-A,M=(z,U)=>g[(U*Oi+z)*4+y],L=M(w,A)+(M(w+1,A)-M(w,A))*_,I=M(w,A+1)+(M(w+1,A+1)-M(w,A+1))*_;return L+(I-L)*v};return{height:(g,y)=>p(u,0,g,y),horizon:(g,y)=>p(f,3,g,y)}}return{lineAt:n,side:s,horizonTan:r,tunnelDepth:a,groundSampler:c,track:t,terrain:e,world:i}}var o0={cabGlow:[0,2.6,8],headlamp:[0,1.9,13.2]};var ba=.65,r0=340,a0=1.25,Qp=2.5,ar=[[-3.25,-.87],[-2.74,-.742],[-2.24,-.5],[-1.82,-.278],[-1.36,-.222],[-.45,-.214],[.45,-.214],[1.36,-.222],[1.82,-.278],[2.24,-.5],[2.74,-.742],[3.25,-.87]],C_=[.46,.34,.2,.1,.03,0,0,.03,.1,.2,.34,.46],P_=[.02,.075,.07,.035,.008,.006,.006,.008,.035,.07,.075,.02];function I_(i){for(let t=0;t<ar.length-1;t++){let[e,n]=ar[t],[s,o]=ar[t+1];if(i>=e&&i<=s)return n+(o-n)*(i-e)/(s-e)}return-.87}var Sa=[[0,0],[.021,-.0012],[.0315,-.0052],[.0362,-.0135],[.0362,-.04],[.021,-.05],[.0095,-.059],[.0085,-.128],[.022,-.141],[.068,-.1495],[.07,-.159]];function tm(i){let t=[];for(let e of[1,-1])for(let n=0;n<Sa.length-1;n++){let s=[Sa[n][0]*e,Sa[n][1]],o=[Sa[n+1][0]*e,Sa[n+1][1]],r=n>=4&&n<=6?6:2;n<3?r=1:n===3&&(r=e===i?4:5);let a=o[0]-s[0],c=o[1]-s[1],l=Math.hypot(a,c)||1,u=-c/l,f=a/l;(u*e<0||Math.abs(u)<1e-6&&f<0)&&(u=-u,f=-f),n===0&&(f=Math.abs(f)),t.push({a:s,b:o,kind:r,na:[u,f],nb:[u,f],i:n,sign:e})}for(let e of t){if(e.i>2)continue;let n=t.find(a=>a.sign===e.sign&&a.i===e.i-1)??(e.i===0?{na:[0,1],nb:[0,1]}:null),s=t.find(a=>a.sign===e.sign&&a.i===e.i+1),o=(a,c)=>{let l=a[0]+c[0],u=a[1]+c[1],f=Math.hypot(l,u)||1;return[l/f,u/f]},r=[e.na[0],e.na[1]];e.na=e.i===0?[0,1]:o(r,n.flat??n.nb),e.nb=s&&e.i<2?o(r,s.na):r,e.flat=r}return t}function em({ctx:i,helpers:t,materials:e}){let{scene:n,origin:s}=i,{track:o}=t,r=new Map,a=[];function c(){let b=new Ge({aColor:3,aInfo:4}),S=Il,C=Il-.135;b.set("aColor",...Os(10131602)).set("aInfo",yt.STONE,0,0,0);let H=(T,N,Z)=>[[-T,Z,-N],[T,Z,-N],[T,Z,N],[-T,Z,N]];return b.hexa(H(1.28,.128,C),H(1.28,.128,S-.022),{top:!0,bottom:!0}),b.hexa(H(1.28,.128,S-.022),H(1.263,.106,S),{bottom:!0}),b.geometry()}function l(){let b=new Ge({aColor:3,aInfo:4}),S=Il;for(let C of[-ro,ro]){b.set("aColor",...Os(4861728)).set("aInfo",yt.RUST,0,0,0),b.cube(C,S+.0045,0,.34,.013,.19,{bottom:!0});for(let H of[-1,1]){b.cube(C+H*.087,S+.024,0,.045,.028,.085,{bottom:!0});for(let T of[-.055,.055])b.cylinder(C+H*.132,S+.008,T,.019,.017,.02,6,{smooth:!1}),b.cylinder(C+H*.132,S+.028,T,.01,.008,.016,5,{smooth:!1})}}return b.geometry()}let u=c(),f=l();function h(){let b=$i(u,e.builtInst,r0,{name:"sleepers"}),S=$i(f,e.builtInst,r0,{name:"rail-fittings"}),C=b.userData.data;return S.instanceMatrix=b.instanceMatrix,S.geometry.setAttribute("iData",C),S.userData.data=C,n.add(b,S),{timber:b,iron:S,data:C}}let p=()=>a.pop()??h();a.push(h());let g=tm(1),y=tm(-1);function m(b,S,C,H,T,N,Z,k,G,X,Y,K,nt,st,rt){b.p.push3(S,C,H),b.n.push3(T,N,Z),b.u.push2(k,G),b.x.aTrack.push4(X,Y,K,nt),b.x.aSide.push2(st,rt),b.count++}function*d(b){let S=b.z0,C=t.groundSampler(b),H=Math.round($e/a0)+1,T=o.sOfZ(S),N=Math.floor(T/65)*65,Z=Math.floor(T/18.3)*18.3,k=[];for(let j=0;j<=10;j++){let tt=S+j/10*$e,et=t.terrain.lineStateAt(tt);k.push(et.bridge?t.horizonTan(o.X(tt),o.Y(tt),tt):C.horizon(0,tt))}let G=j=>{let tt=Math.min(9.999,Math.max(0,(j-S)/$e*10)),et=Math.floor(tt);return k[et]+(k[et+1]-k[et])*(tt-et)},X=new Ge({aTrack:4,aSide:2}),Y=ar.length,K=X.size,nt=Array.from({length:Y},()=>[0,0]);for(let j=0;j<H;j++){let tt=S+j*a0,et=t.lineAt(tt,{}),ut=o.sOfZ(tt),pt=Math.round(tt/a0),mt=G(tt),xt=t.tunnelDepth(tt);for(let lt=0;lt<Y;lt++){let J=ar[lt][0]+(Zt(pt,lt,71)-.5)*C_[lt],dt=ar[lt][1]+(Zt(pt,lt,72)-.5)*P_[lt];nt[lt][0]=J,nt[lt][1]=dt}for(let lt=0;lt<Y;lt++){let J=nt[Math.max(0,lt-1)],dt=nt[Math.min(Y-1,lt+1)],Mt=dt[0]-J[0],Pt=dt[1]-J[1],ht=Math.hypot(Mt,Pt)||1,It=-Pt/ht,bt=Mt/ht,ct=nt[lt][0],q=nt[lt][1];m(X,et.x+et.sx*ct,et.y+q,tt-S+et.sz*ct,et.sx*It,bt,et.sz*It,ut-N,ct,0,mt,xt,ct,0,0)}}for(let j=0;j<H-1;j++)for(let tt=0;tt<Y-1;tt++){let et=K+j*Y+tt,ut=et+Y,pt=et+1,mt=ut+1;X.idx.push3(et,ut,pt),X.idx.push3(pt,ut,mt)}yield;let st=Math.round($e/Qp)+1,rt=[];for(let j=0;j<st;j++){let tt=S+j*Qp,et=t.lineAt(tt,{});rt.push({f:et,s:o.sOfZ(tt)-Z,horizon:G(tt),tunnel:t.tunnelDepth(tt)})}for(let[j,tt]of[[-ro,g],[ro,y]]){for(let et of tt){let ut=X.size,pt=et.i*.03;for(let lt=0;lt<st;lt++){let{f:J,s:dt,horizon:Mt,tunnel:Pt}=rt[lt];for(let ht=0;ht<2;ht++){let It=ht?et.b:et.a,bt=ht?et.nb:et.na,ct=j+It[0];m(X,J.x+J.sx*ct,J.y+It[1],J.z-S+J.sz*ct,J.sx*bt[0],bt[1],J.sz*bt[0],dt,pt+ht*.03,et.kind,Mt,Pt,ct,J.sx*It[0],J.sz*It[0])}}let mt=X.idx.length;X.orientedTri(ut,ut+2,ut+1);let xt=X.idx.a[mt+1]!==ut+2;X.idx.length=mt;for(let lt=0;lt<st-1;lt++){let J=ut+lt*2,dt=J+2;xt?(X.idx.push3(J,J+1,dt),X.idx.push3(J+1,dt+1,dt)):(X.idx.push3(J,dt,J+1),X.idx.push3(J+1,dt,dt+1))}}yield}let Q=o.sOfZ(S+$e);for(let j=Math.ceil(T/18.3);j*18.3<Q;j++){let tt=o.zOfS(j*18.3),et=t.lineAt(tt,{}),ut=G(tt),pt=t.tunnelDepth(tt),mt=new se().makeRotationY(et.heading);mt.setPosition(et.x,et.y,tt-S),X.push(mt);for(let xt of[-ro,ro])for(let lt of[-1,1]){X.set("aTrack",3,ut,pt,xt).set("aSide",0,0);let J=xt+lt*.0185;X.cube(J,-.0945,0,.017,.07,.46);for(let dt of[-.165,-.062,.062,.165])X.cube(xt+lt*.033,-.094,dt,.016,.03,.03)}X.pop()}return yield,X.geometry()}let x=new se,E=new We,w=new Pn(0,0,0,"YXZ"),A=new it,_=new it(1,1,1),v={};function M(b,S){let C=b.z0,H=t.groundSampler(b),T=o.sOfZ(C),N=o.sOfZ(C+$e),Z=0,k=0,G=!1,X=-1,Y=S.data.array;for(let K=Math.ceil(T/ba);K*ba<N&&Z<r0;K++){let nt=o.zOfS(K*ba),st=t.lineAt(nt,v),rt=Math.floor((nt-C)/20);rt!==X&&(X=rt,G=t.terrain.lineStateAt(nt).bridge,k=G?t.horizonTan(st.x,st.y,nt):H.horizon(0,nt));let Q=Zt(K,81),j=Zt(K,82),tt=Zt(K,83);w.set(-Math.atan(st.slopeY),st.heading+(Q-.5)*.034,(j-.5)*.006),E.setFromEuler(w),A.set(st.x,st.y+(tt-.5)*.008,nt-C),x.compose(A,E,_),x.toArray(S.timber.instanceMatrix.array,Z*16),Y[Z*4]=Zt(K,84),Y[Z*4+1]=k,Y[Z*4+2]=t.tunnelDepth(nt),Y[Z*4+3]=Q,Z++}S.timber.count=Z,S.iron.count=Z,S.timber.instanceMatrix.needsUpdate=!0,S.data.needsUpdate=!0,S.timber.computeBoundingSphere(),S.iron.boundingSphere=S.timber.boundingSphere.clone(),s.anchor(S.timber,C),s.anchor(S.iron,C)}function*L(b){let S=r.get(b.index),C=yield*d(S.data);yield;let H=new oe(C,e.track);H.name="trackway",H.receiveShadow=!0,H.castShadow=!1,H.matrixAutoUpdate=!1,s.anchor(H,b.z0),n.add(H),S.mesh=H,yield,S.slot=p(),M(S.data,S.slot),S.slot.timber.visible=S.slot.iron.visible=!1,S.data=null}let I=2,z=34,U=150;function V(){let b=new Ge({aColor:3,aInfo:4});b.set("aColor",...Os(8550250)).set("aInfo",yt.STONE,0,0,0);let S=[[1.05,.05,.1],[-.9,-.05,-.12],[.12,.66,-.08],[-.05,-.6,.05],[.1,.08,.86],[-.14,-.02,-.98]],C=[[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]];for(let[H,T,N]of C){let Z=new it().fromArray(S[T]).sub(new it().fromArray(S[H])),k=new it().fromArray(S[N]).sub(new it().fromArray(S[H])),G=Z.cross(k).normalize(),X=[0,1,2].map(Y=>S[H][Y]+S[T][Y]+S[N][Y]);G.x*X[0]+G.y*X[1]+G.z*X[2]<0&&G.negate(),b.poly([S[H],S[T],S[N]],[G.x,G.y,G.z],[[S[H][0]*.05,S[H][2]*.05],[S[T][0]*.05,S[T][2]*.05],[S[N][0]*.05,S[N][1]*.05]])}return b.geometry()}let O=$i(V(),e.builtInst,z*U,{name:"ballast-stones"}),D=O.userData.data;O.frustumCulled=!1,O.visible=!1,n.add(O);let R=new Int32Array(z).fill(-2147483648),P=null;function F(b,S,C){let H=O.instanceMatrix.array,T=b*U,N=S*I,Z=o.zOfS(N+I*.5),k=t.tunnelDepth(Z),G=t.terrain.lineStateAt(Z),X=t.lineAt(o.zOfS(N),{}),Y=t.lineAt(o.zOfS(N+I),{}),K=t.horizonTan(X.x,X.y,X.z);for(let nt=0;nt<U;nt++){let st=dt=>Zt(S,nt,dt),rt=st(1),Q=nt<U*.27,j,tt=N+rt*I;Q?(tt=(Math.floor(tt/ba)+.5+(st(2)-.5)*.46)*ba,j=(st(3)-.5)*2.6):j=(st(4)<.5?-1:1)*(1.33+Math.pow(st(3),1.15)*(G.bridge?1.6:1.95));let et=(tt-N)/I,ut=X.x+(Y.x-X.x)*et,pt=X.y+(Y.y-X.y)*et,mt=X.z+(Y.z-X.z)*et,xt=.017+st(5)*st(5)*.034,lt=I_(j),J=Math.max(lt,Math.abs(j)>2.8?-.79:-9)+xt*(Q?.1:.28);w.set((st(6)-.5)*1.1,st(7)*Math.PI*2,(st(8)-.5)*1.1),E.setFromEuler(w),A.set(ut+X.sx*j,pt+J,mt+X.sz*j-C),_.set(xt*(.8+st(9)*.5),xt*(.62+st(10)*.5),xt*(.8+st(11)*.5)),x.compose(A,E,_),x.toArray(H,(T+nt)*16),D.array[(T+nt)*4]=st(12),D.array[(T+nt)*4+1]=K,D.array[(T+nt)*4+2]=k,D.array[(T+nt)*4+3]=st(13)}_.set(1,1,1)}function B(b){let S=b.cameraTrue,C=t.lineAt(S.z,v),H=Math.abs(S.x-C.x),T=S.y-C.y;if(H>26||T>14||T<-4||b.interior){O.visible=!1;return}O.visible=!0;let N=b.camera.matrixWorld.elements[10]<0?1:-1,k=Math.floor((o.sOfZ(S.z)+N*18)/I)-(z>>1),G=Math.round(S.z/256)*256;P!==G&&(P=G,R.fill(-2147483648),s.anchor(O,G));let X=0;for(let Y=k;Y<k+z&&X<(b.jumped||b.dt===0?z:5);Y++){let K=(Y%z+z)%z;R[K]!==Y&&(R[K]=Y,F(K,Y,G),O.instanceMatrix.addUpdateRange(K*U*16,U*16),D.addUpdateRange(K*U*4,U*4),X++)}X&&(O.instanceMatrix.needsUpdate=!0,D.needsUpdate=!0),O.count=z*U}return{add(b){return r.set(b.index,{data:{index:b.index,z0:b.z0,ground:b.ground},mesh:null,slot:null,z0:b.z0}),L(b)},remove(b){let S=r.get(b);if(S){if(S.mesh&&(s.release(S.mesh),n.remove(S.mesh),S.mesh.geometry.dispose(),S.mesh.dispose?.()),S.slot){for(let C of[S.slot.timber,S.slot.iron])C.count=0,C.visible=!1,s.release(C);a.push(S.slot)}r.delete(b)}},update(b){let S=b.cameraTrue;for(let C of r.values()){let H=Math.max(C.z0-S.z,S.z-C.z0-$e,0),T=Math.abs(S.x-o.X(C.z0+100)),N=Math.hypot(H,Math.max(0,T-12));C.mesh&&(C.mesh.castShadow=N<170,C.mesh.visible=N<2300),C.slot&&(C.slot.timber.visible=N<400,C.slot.iron.visible=N<95,C.slot.timber.castShadow=N<60)}B(b)},warmup(b){let S=a[a.length-1];for(let C of[S?.timber,S?.iron,O])C&&(b?(C.userData.warmCount=C.count,C.count=Math.max(1,C.count)):C.count=C.userData.warmCount??0)}}}var Ke=-.8,ke=-1.12;function eu(i,t,e,n,s){let{track:o,terrain:r}=i,a=new Map;function c(M){let L=Math.round(M*200),I=a.get(L);if(!I){let z=o.zOfS(M);I=i.lineAt(z,{}),a.set(L,I)}return I}function l(M,L,I){let z=c(M);return[z.x+z.sx*L,z.y+I,z.z-t+z.sz*L]}let u=(M,L,I=0)=>{let z=c(M),U=Math.hypot(1,I);return[z.sx*L/U,I/U,z.sz*L/U]},f=(M,L,I=0)=>{let z=c(M),U=Math.hypot(1,I);return[-z.sz*L/U,I/U,z.sx*L/U]};function h(M,L){let I=c(M);return r.height(I.x+I.sx*L,I.z+I.sz*L)-I.y}let p=12,g=[],y=[],m=[];for(let M=0;M<=p;M++){let L=n+(s-n)*M/p,I=c(L),z=Math.min(h(L,0),-6);g.push(i.horizonTan(I.x,I.y,I.z)),y.push(i.horizonTan(I.x,I.y+z,I.z)),m.push(z)}function d(M,L){let I=Math.min(p-.001,Math.max(0,(M-n)/(s-n)*p)),z=Math.floor(I),U=I-z,V=g[z]+(g[z+1]-g[z])*U,O=y[z]+(y[z+1]-y[z])*U,D=m[z]+(m[z+1]-m[z])*U,R=Math.min(1,Math.max(0,L/D));return V+(O-V)*R}let x=()=>new Ge({aStone:4,aWall:3});function E(M,L,{ledge:I=ke,base:z=-200,ao:U=1,soot:V=0,part:O=0}={}){return{aStone:[Math.max(0,I-L),Math.max(0,L-z),U,V],aWall:[e,d(M,L),O]}}function w(M,L,I,z={},U=null){let V=L.map(([R,P,F])=>l(R,P,F)),O=L.map(([R,,P],F)=>E(R,P,Array.isArray(z)?z[F]:z)),D=U??L.map(([R,P,F],B)=>{let b=Array.isArray(I[0])?I[B]:I;if(Math.abs(b[1])>.72)return[R-n,P];let S=c(R);return[Math.abs(b[0]*S.sx+b[2]*S.sz)>.7?R-n:P+(R-n)*.001,F]});M.quad(V[0],V[1],V[2],V[3],I,D,O)}function A(M,L,I,z,U,V,O={},D=null){let R=Math.max(1,Math.ceil((I-L)/z)),P=V.reduce((b,S)=>b+S[0],0)/V.length,F=V.reduce((b,S)=>b+S[1],0)/V.length,B=0;for(let b=0;b<V.length-1;b++){let[S,C]=V[b],[H,T]=V[b+1],N=Math.hypot(H-S,T-C),Z=T-C,k=-(H-S),G=Math.hypot(Z,k)||1;Z/=G,k/=G,Z*((S+H)/2-P)+k*((C+T)/2-F)<0&&(Z=-Z,k=-k);let X={...O,part:D?D[b]:O.part};for(let Y=0;Y<R;Y++){let K=L+(I-L)*Y/R,nt=L+(I-L)*(Y+1)/R,st=c(K),rt=c(nt),Q=[st.sx*Z*U,k,st.sz*Z*U],j=[rt.sx*Z*U,k,rt.sz*Z*U],tt=Math.abs(k)>.72,et=tt?S*U:C,ut=tt?H*U:T;w(M,[[K,S*U,C],[nt,S*U,C],[nt,H*U,T],[K,H*U,T]],[Q,j,j,Q],X,[[K-n,et],[nt-n,et],[nt-n,ut],[K-n,ut]])}B+=N}return B}function _(M,L,I,z,U,V={}){let O=z.map(([R,P])=>l(L,R*I,P)),D=z.map(([,R])=>E(L,R,V));M.poly(O,f(L,U),z.map(([R,P])=>[R,P]),D)}function v(M,L,I,z={},U={}){let V=L,O=I,D=[[V.s0,V.d0,V.y],[V.s1,V.d0,V.y],[V.s1,V.d1,V.y],[V.s0,V.d1,V.y]],R=[[O.s0,O.d0,O.y],[O.s1,O.d0,O.y],[O.s1,O.d1,O.y],[O.s0,O.d1,O.y]],P=(V.s0+V.s1)/2,F=Math.sign(V.d1-V.d0)||1,B=Math.max(.01,V.y-O.y);U.top||w(M,[D[0],D[1],D[2],D[3]],[0,1,0],{...z,part:U.topPart??z.part}),U.bottom||w(M,[R[0],R[1],R[2],R[3]],[0,-1,0],{...z,ao:(z.ao??1)*.6}),U.d0||w(M,[R[0],R[1],D[1],D[0]],u(P,-F,Math.abs(O.d0-V.d0)/B),z),U.d1||w(M,[R[3],R[2],D[2],D[3]],u(P,F,Math.abs(O.d1-V.d1)/B),z),U.s0||w(M,[R[0],R[3],D[3],D[0]],f(V.s0,-1,Math.abs(O.s0-V.s0)/B),U.sOpts??z),U.s1||w(M,[R[1],R[2],D[2],D[1]],f(V.s1,1,Math.abs(O.s1-V.s1)/B),U.sOpts??z)}return{frame:c,P:l,side:u,along:f,ground:h,horizon:d,makeWriter:x,data:E,face:w,sweep:A,cap:_,block:v,s0:n,s1:s,zRef:t,warmth:e}}function nu(i,t,e,n,s,o){let r=s+.07,a=[[s-.05,ke],[s+.2,ke+.06],[s+.28,ke+.15],[s+.28,Ke-.02],[s+.06,Ke+.02]],c=[[s-.28,Ke-.01],[s-.28,.18],[s-.36,.18],[s-.36,.27],[s-.14,.37],[s+.14,.27],[s+.14,.18],[r,.18],[r,Ke-.01]];for(let l of[-1,1]){i.sweep(t,e,n,o,l,a,{ledge:Ke,part:2}),i.sweep(t,e,n,o,l,c,{ledge:.18},[0,2,2,2,2,2,2,0]);for(let[u,f]of[[e,-1],[n,1]])i.cap(t,u,l,c,f,{ledge:.18,part:0}),i.cap(t,u,l,a,f,{ledge:Ke,part:2})}}function cr(i,t,e,n,s,o){let r=Math.max(1,Math.ceil((n-e)/o)),a=s-.26;for(let c=0;c<r;c++){let l=e+(n-e)*c/r,u=e+(n-e)*(c+1)/r;i.face(t,[[l,-a,Ke],[u,-a,Ke],[u,a,Ke],[l,a,Ke]],[0,1,0],{part:3,ledge:0,ao:.85})}}function wa(i,t,e,n,s=1,o=.82){let r=s/2,a=(c,l)=>({s0:e-r-c,s1:e+r+c,d0:n-r-c,d1:n+r+c,y:l});i.block(t,a(0,o),a(0,Ke-.9),{ledge:o,part:0}),i.block(t,a(.11,o+.18),a(.11,o),{ledge:o+.2,part:2}),i.block(t,a(-r+.06,o+.52),a(.06,o+.18),{ledge:o+.5,part:2},{bottom:!0})}function iu(i,t,{sa:e,sb:n,halfWidth:s,crown:o,rise:r,halfSpan:a,ring:c,base:l,segments:u=28,voussoir:f=.56,seed:h=1,rand:p}){let g=(e+n)/2,y=(a*a+r*r)/(2*r),m=o-y,d=o-r,x=Math.asin(Math.min(1,a/y)),E=(M,L=y)=>[g+L*Math.sin(M),m+L*Math.cos(M)],w=[];for(let M=0;M<=u;M++)w.push(E(-x+2*x*M/u));let A=[[e,d],...w.map(([M,L])=>[M,L]),[n,d]];for(let M of[-1,1]){let L=s*M;for(let I=0;I<A.length-1;I++){let[z,U]=A[I],[V,O]=A[I+1];V-z<1e-4||i.face(t,[[z,L,U],[V,L,O],[V,L,ke],[z,L,ke]],[i.side(z,M),i.side(V,M),i.side(V,M),i.side(z,M)],{base:l(z),ledge:ke})}}let _=0;for(let M=0;M<u;M++){let L=-x+2*x*M/u,I=-x+2*x*(M+1)/u,[z,U]=E(L),[V,O]=E(I),D=y*(I-L),R=(F,B)=>{let b=i.frame(B),S=-Math.sin(F);return[-b.sz*S,-Math.cos(F),b.sx*S]},P=[-s,-s*.62,s*.62,s];for(let F=0;F<3;F++){let B=S=>Math.abs(S)>=s-.01?.84:.6,b=(S,C,H)=>({base:l(H),ledge:o-.4,ao:B(S)});i.face(t,[[z,P[F],U],[V,P[F],O],[V,P[F+1],O],[z,P[F+1],U]],[R(L,z),R(I,V),R(I,V),R(L,z)],[b(P[F],U,z),b(P[F],O,V),b(P[F+1],O,V),b(P[F+1],U,z)],[[P[F],_],[P[F],_+D],[P[F+1],_+D],[P[F+1],_]])}_+=D}let v=Math.max(7,Math.round(2*x*(y+c*.5)/f));v%2===0&&v++;for(let M of[-1,1])for(let L=0;L<v;L++){let I=L===(v-1)/2,z=.012/y,U=-x+2*x*L/v+z,V=-x+2*x*(L+1)/v-z,O=y-(I?.05:0),D=y+c+(I?.2:(p(L,h)-.5)*.045),R=(I?.19:.1)+p(L,h+3)*.03,P=E(U,O),F=E(V,O),B=E(V,D),b=E(U,D),S=(s+R)*M,C=(s-.02)*M,H=.9+p(L,h+7)*.2,T={base:l(g),ledge:ke,part:1,ao:H},N=p(L,h+11)*40,Z=G=>G.map(([X,Y])=>[X-i.s0+N,Y+N*.37]);i.face(t,[[P[0],S,P[1]],[F[0],S,F[1]],[B[0],S,B[1]],[b[0],S,b[1]]],i.side(g,M),T,Z([P,F,B,b]));let k=[[b,B,[Math.sin((U+V)/2),Math.cos((U+V)/2)]],[P,b,[-Math.cos(U),Math.sin(U)]],[F,B,[Math.cos(V),-Math.sin(V)]],[P,F,[-Math.sin((U+V)/2),-Math.cos((U+V)/2)]]];for(let[G,X,[Y,K]]of k){let nt=i.frame(g);i.face(t,[[G[0],C,G[1]],[X[0],C,X[1]],[X[0],S,X[1]],[G[0],S,G[1]]],[-nt.sz*Y,K,nt.sx*Y],T,[[0,N],[.5,N],[.5,N+.1],[0,N+.1]])}}return{spring:d,radius:y}}var Xn=3.55,nm=-2.55,im=3.5,L_=21.4,N_=.94,D_=1/25,U_=1/27;function*sm({helpers:i,materials:t},e,n){let{track:s,terrain:o}=i,[r,a]=o.bridgeSpan(e),c=o.features(e),l=s.sOfZ(r),u=s.sOfZ(a),f=Math.round((r+a)/2),h=.2+Zt(e.seed,3)*.55,p=eu(i,f,h,l-4,u+4),g=(O,D)=>Zt(O,D,e.seed&65535),y=Math.max(3,Math.round((u-l)/L_)),m=(u-l)/y,d=(m-im)/2,x=nm-d,E=O=>im/2+Math.max(0,x-O)*D_,w=O=>Xn+Math.max(0,x-O)*U_,A=O=>Math.min(-5,p.ground(O,0));yield;let _=p.makeWriter(),v=0,M=()=>{_.size&&(n(_.geometry(),t.masonry,f,{cast:!0,name:`viaduct-${v++}`}),_=p.makeWriter())};for(let O=0;O<=y;O++){if(U(O),yield,O<y){let D=l+O*m;iu(p,_,{sa:D,sb:D+m,halfWidth:Xn,crown:nm,rise:d,halfSpan:d,ring:N_,base:A,segments:28,voussoir:.58,seed:O*17+5,rand:g}),z(D,D+m),yield}(O%3===2||O===y)&&(M(),yield)}let L=l-3.4,I=u-l+6.8;for(let O=0;O<4;O++)nu(p,_,L+I*O/4,L+I*(O+1)/4,Xn,3.2),O%2===1&&M(),yield;cr(p,_,l-3.4,u+3.4,Xn,6),V(l,-1),V(u,1);for(let[O,D]of[[l,-1],[u,1]])for(let R of[-1,1])wa(p,_,O+D*3.9,R*(Xn-.1),1.05,.78);M();function z(O,D){let P=Math.floor((D-O)/.92);for(let F=0;F<P;F++){let B=O+(F+.5)*((D-O)/P);if(!(B-O<1.5||D-B<1.5))for(let b of[-1,1])p.block(_,{s0:B-.15,s1:B+.15,d0:b*(Xn-.02),d1:b*(Xn+.23),y:ke+.05},{s0:B-.15,s1:B+.15,d0:b*(Xn-.02),d1:b*(Xn+.08),y:ke-.24},{ledge:ke,part:2,base:-200,ao:.92},{top:!0})}}function U(O){let D=l+O*m,R=O%5===2,P=g(O,41)<.3?.3+g(O,42)*.35:g(O,43)*.16,F=.86+g(O,44)*.28,B=p.ground(D,0),b=B,S=Math.min(B,x-1);for(let st of[-1,1])for(let rt of[-1,1]){let Q=p.ground(D+st*(E(S)+.4),rt*(w(S)+.4));B=Math.min(B,Q),b=Math.max(b,Q)}let C=Math.min(B-2.2,x-2.5),H=Math.min(-5,b),T=(st,rt=0)=>({s0:D-E(st)-rt,s1:D+E(st)+rt,d0:-w(st)-rt,d1:w(st)+rt,y:st}),N=x-.46;p.block(_,T(N),T(C),{ledge:N,base:H,ao:.97*F,soot:P},{top:!0,bottom:!0,sOpts:{ledge:N,base:H,ao:.76*F,soot:P}}),p.block(_,T(x+.04,.2),T(N,.2),{ledge:x,base:H,part:2}),p.block(_,T(N,.2),T(N-.24,.02),{ledge:N,base:H,part:2,ao:.8},{top:!0,bottom:!0}),p.block(_,T(ke),T(x+.04),{ledge:ke,base:H,ao:.98*F,soot:P*.6},{top:!0,bottom:!0,s0:!0,s1:!0});let Z=R?4.5:1.55,k=R?1.05:.3;for(let st of[-1,1]){let rt=(j,tt,et=Z)=>({s0:D-et/2-tt*.3,s1:D+et/2+tt*.3,d0:st*(w(j)-.05),d1:st*(w(j)+k+tt),y:j});if(p.block(_,rt(N-.2,0),rt(C,R?1.15:.45),{ledge:N,base:H,ao:1.04*F,soot:P*.5},{top:!0,bottom:!0}),R){let j=C+(N-C)*.55,tt=(et,ut)=>({s0:D-Z/2-.55-ut*.3,s1:D+Z/2+.55+ut*.3,d0:st*(w(et)-.05),d1:st*(w(et)+k+.65+ut),y:et});p.block(_,tt(j,0),tt(C,1.1),{ledge:j,base:H,ao:.98*F,soot:P*.4},{top:!0,bottom:!0}),p.block(_,rt(j+.75,.04),tt(j,.05),{ledge:j+.8,base:H,part:2},{bottom:!0})}let Q=R?Ke-.1:ke;if(p.block(_,rt(Q,0),rt(x+.04,0),{ledge:ke,base:H,ao:1.02*F,soot:P*.5},{top:!R,bottom:!0}),R){let j=(tt,et,ut)=>({s0:D-Z/2-tt,s1:D+Z/2+tt,d0:st*(Xn-.1),d1:st*(Xn+ut+tt),y:et});p.block(_,j(.2,Ke+.1,k),j(0,Ke-.3,k),{ledge:Ke,base:H,part:2}),p.block(_,j(0,.86,k),j(0,Ke+.1,k),{ledge:.86,base:H,ao:F},{bottom:!0,top:!0}),p.block(_,j(.18,1.12,k),j(.18,.86,k),{ledge:1.12,base:H,part:2})}}let G=Math.min(b+.75,x-3.2);if(G>C+1){let st=1.45+(R?.8:0),rt=(Q,j)=>({s0:D-E(Q)-j,s1:D+E(Q)+j,d0:-w(Q)-j-.35,d1:w(Q)+j+.35,y:Q});p.block(_,rt(G,st),rt(C,st+.35),{ledge:G,base:H,part:0,ao:.82,soot:.4},{top:!1,bottom:!0})}let X=Math.min(b+2.3,x-1.8);if(X>C+1){let st=.68+(R?.7:0),rt=(Q,j)=>({s0:D-E(Q)-j,s1:D+E(Q)+j,d0:-w(Q)-j-.2,d1:w(Q)+j+.2,y:Q});p.block(_,rt(X,st),rt(C,st+.15),{ledge:X,base:H,part:0},{top:!0,bottom:!0}),p.block(_,rt(X+.38,.12),rt(X,st+.12),{ledge:X+.4,base:H,part:2},{bottom:!0})}let Y=p.frame(D),K=o.valleyRiverZ(e,c,Y.x),nt=c.level-Y.y;if(Math.abs(Y.z-K)<19&&b<nt+1.6){let st=nt+2.4;for(let rt of[-1,1]){let Q=w(st)+.3,j=w(C)+.5,tt=E(st)+.25,et=E(C)+.4,ut=[D,rt*(Q+2.6),st],pt=[D,rt*(j+3.1),C];for(let mt of[-1,1]){let xt=[[D+mt*et,rt*j,C],pt,ut,[D+mt*tt,rt*Q,st]],lt=p.along(D,mt),J=p.side(D,rt),dt=[(lt[0]+J[0])*.707,0,(lt[2]+J[2])*.707];p.face(_,xt,dt,{ledge:st,base:H,ao:.95}),p.face(_,[[D+mt*tt,rt*Q,st],ut,[D,rt*(Q-.4),st+1.3],[D+mt*.05,rt*(Q-.4),st+1.3]],[dt[0]*.6,.8,dt[2]*.6],{ledge:st+1.3,base:H,part:2})}}}}function V(O,D){let R=O-D*1.4,P=O+D*3.2,F=Math.min(R,P),B=Math.max(R,P),b=10.5,S=Math.min(p.ground(R,-b),p.ground(R,b),p.ground(R,0),p.ground(R-D*2,0))-2.5,C=N=>Math.max(S+1.5,Math.min(-3.4,p.ground(R,N*b)+.9)),H=[[-b,S],[-b,C(-1)],[-Xn-.5,ke-.04],[Xn+.5,ke-.04],[b,C(1)],[b,S]];((N,Z)=>{for(let k=0;k<H.length-1;k++){let[G,X]=H[k],[Y,K]=H[k+1];Math.abs(Y-G)<.01||p.face(_,[[N,G,S],[N,Y,S],[N,Y,K],[N,G,X]],Z,{ledge:ke,base:S+2.5})}})(R,p.along(R,-D));for(let N=0;N<H.length-1;N++){let[Z,k]=H[N],[G,X]=H[N+1],Y=-(X-k),K=G-Z,nt=Math.hypot(Y,K);Y/=nt,K/=nt;let st=p.side((F+B)/2,1),rt=K>.5&&K<.99;p.face(_,[[F,Z,k],[B,Z,k],[B,G,X],[F,G,X]],[st[0]*Y,K,st[2]*Y],rt?{ledge:90,base:S+2.5,part:4,ao:.95}:{ledge:ke,base:S+2.5,part:0},rt?[[0,Z],[B-F,Z],[B-F,G],[0,G]]:null)}for(let N of[-1,1]){let Z=[N*(Xn+.5),ke+.02],k=[N*b,C(N)+.08],G=R-D*.18,X=R+D*.55;p.face(_,[[G,Z[0],Z[1]+.16],[X,Z[0],Z[1]+.16],[X,k[0],k[1]+.16],[G,k[0],k[1]+.16]],[0,1,0],{part:2,ledge:Z[1]}),p.face(_,[[X,Z[0],Z[1]-.14],[X,k[0],k[1]-.14],[X,k[0],k[1]+.16],[X,Z[0],Z[1]+.16]],p.along(X,D),{part:2,ledge:Z[1]+.2}),p.face(_,[[G,Z[0],Z[1]-.14],[G,k[0],k[1]-.14],[G,k[0],k[1]+.16],[G,Z[0],Z[1]+.16]],p.along(G,-D),{part:2,ledge:Z[1]+.2})}}}function*om({helpers:i,materials:t},e,n){let{track:s,terrain:o}=i,[r,a]=o.bridgeSpan(e),c=o.features(e),l=s.sOfZ(r)-.6,u=s.sOfZ(a)+.6,f=Math.round((r+a)/2),h=Zt(e.index,77)<.55,p=eu(i,f,h?.55+Zt(e.seed,5)*.4:.3,l-4,u+4),g=(V,O)=>Zt(V,O,e.seed&65535),y=V=>c.level-p.frame(V).y,m=p.makeWriter();yield;function d(V,O,D,R,{noses:P=!0}={}){let F=Math.min(p.ground(V,-D),p.ground(V,D),p.ground(V,0))-1.2,B=Math.min(F,y(V)-2.2),b=y(V),S=(H,T)=>({s0:V-O/2-T,s1:V+O/2+T,d0:-D-T*.4,d1:D+T*.4,y:H});if(p.block(m,S(R,0),S(B,.28),{ledge:R,base:b-.2},{bottom:!0,top:!0}),p.block(m,S(R+.08,.16),S(R-.24,.16),{ledge:R+.1,base:b-.2,part:2}),!P)return;let C=Math.min(R-.35,b+1.35);for(let H of[-1,1]){let T=(N,Z)=>[V,H*(D+2.1+Z),N];for(let N of[-1,1]){let Z=O/2+.06,k=[[V+N*(Z+.24),H*D,B],T(B,.35),T(C,0),[V+N*Z,H*D,C]],G=p.along(V,N),X=p.side(V,H),Y=[G[0]*.8+X[0]*.6,0,G[2]*.8+X[2]*.6];p.face(m,k,Y,{ledge:C,base:b-.25}),p.face(m,[[V+N*Z,H*D,C],T(C,0),[V,H*D,C+.95],[V+N*.04,H*D,C+.95]],[Y[0]*.65,.76,Y[2]*.65],{ledge:C+1,base:b-.25,part:2})}}}function x(V,O,D){let R=V-O*1.2,P=V+O*2.6,F=Math.min(p.ground(R,0),p.ground(R,-9),p.ground(R,9),y(V))-1.6;p.block(m,{s0:Math.min(R,P),s1:Math.max(R,P),d0:-D-.15,d1:D+.15,y:ke-.02},{s0:Math.min(R,P),s1:Math.max(R,P),d0:-D-.45,d1:D+.45,y:F},{ledge:ke,base:y(V)-.2},{bottom:!0,top:!0});for(let B of[-1,1]){let S=[P-O*1.4,B*(D+.1)],C=[P-O*4.4,B*(D+6.5)],H=ke+.05,T=Math.max(y(V)+.8,p.ground(C[0],C[1])+.35),N=.7,Z=(G,X,Y)=>p.face(m,G,X,Y),k=p.along(S[0],-O);Z([[S[0],S[1],F],[C[0],C[1],F],[C[0],C[1],T],[S[0],S[1],H]],k,{ledge:H,base:y(V)-.2}),Z([[S[0]+O*N,S[1],F],[C[0]+O*N,C[1],F],[C[0]+O*N,C[1],T],[S[0]+O*N,S[1],H]],p.along(S[0],O),{ledge:H}),Z([[S[0]-O*.12,S[1],H+.2],[C[0]-O*.12,C[1],T+.2],[C[0]+O*(N+.12),C[1],T+.2],[S[0]+O*(N+.12),S[1],H+.2]],[0,1,0],{part:2,ledge:H+.2}),Z([[S[0]-O*.12,S[1],H-.1],[C[0]-O*.12,C[1],T-.1],[C[0]-O*.12,C[1],T+.2],[S[0]-O*.12,S[1],H+.2]],k,{part:2,ledge:H+.3}),Z([[C[0],C[1],F],[C[0]+O*N,C[1],F],[C[0]+O*N,C[1],T+.2],[C[0],C[1],T+.2]],p.side(C[0],B),{ledge:T})}}let E=u-l;if(h){let O=Math.max(2,Math.round(E/15.5)),D=E/O,R=2,P=(D-R)/2,F=-1.68,B=0;for(let b=0;b<O;b++)B=Math.max(B,Math.min(P*.55,F-y(l+(b+.5)*D)-.45));B=Math.max(1.4,B);for(let b=0;b<O;b++)iu(p,m,{sa:l+b*D,sb:l+(b+1)*D,halfWidth:3.55,crown:F,rise:B,halfSpan:P,ring:.55,base:S=>y(S)-.2,segments:18,voussoir:.44,seed:b*13+2,rand:g}),yield;for(let b=1;b<O;b++){d(l+b*D,R,3.55,F-B);for(let S of[-1,1]){let C=l+b*D,H=(T,N)=>({s0:C-.75-T,s1:C+.75+T,d0:S*(3.55-.05),d1:S*(3.55+.3+T),y:N});p.block(m,H(0,.3),H(0,F-B),{ledge:ke,base:y(C)-.2},{bottom:!0}),p.block(m,H(.12,.5),H(.12,.3),{ledge:.5,part:2})}}nu(p,m,l-2.6,u+2.6,3.55,2.6),cr(p,m,l-2.6,u+2.6,3.55,5),x(l,-1,3.55),x(u,1,3.55);for(let[b,S]of[[l,-1],[u,1]])for(let C of[-1,1])wa(p,m,b+S*3.1,C*(3.55-.1),.95,.75);yield,n(m.geometry(),t.masonry,f,{cast:!0,name:"stone-river-bridge"});return}let w=Math.max(2,Math.round(E/19)),A=E/w,_=3.62,v=-2.35;for(let V=1;V<w;V++)d(l+V*A,2.4,3.95,v-.12);x(l,-1,3.8),x(u,1,3.8);for(let[V,O]of[[l,-1],[u,1]])for(let D of[-1,1])wa(p,m,V+O*1.9,D*4.05,1.05,1.05);cr(p,m,l-2.4,l,3.55,3),cr(p,m,u,u+2.4,3.55,3),yield,n(m.geometry(),t.masonry,f,{cast:!0,name:"girder-piers"});let M=Oe(),L=p.frame((l+u)/2);wn(M,i.horizonTan(L.x,L.y,L.z));let I=Zt(e.seed,9)<.5?7223852:4148554,z=(V,O,D,R,P,F,B=P,b=F)=>M.hexa([p.P(V,D,P),p.P(O,D,B),p.P(O,R,B),p.P(V,R,P)],[p.P(V,D,F),p.P(O,D,b),p.P(O,R,b),p.P(V,R,F)]),U=-2.28;for(let V=0;V<w;V++){let O=l+V*A+.18,D=l+(V+1)*A-.18,R=F=>.36+.62*Math.sin(Math.PI*Math.min(1,Math.max(0,F*1.15-.075))),P=16;for(let F of[-1,1]){let B=F*_;for(let b=0;b<P;b++){let S=b/P,C=(b+1)/P,H=O+(D-O)*S,T=O+(D-O)*C;wt(M,yt.IRON,I),z(H,T,B-.035,B+.035,U,R(S),U,R(C)),z(H,T,B-.24,B+.24,R(S)-.03,R(S)+.07,R(C)-.03,R(C)+.07),z(H,T,B-.24,B+.24,U-.1,U+.02),wt(M,yt.RUST,5911590);for(let N=0;N<7;N++){let Z=(N+.5)/7,k=H+(T-H)*Z,G=R(S+(C-S)*Z);for(let X of[G-.13,U+.13])M.cube(...p.P(k,B+F*.048,X),.05,.05,.05,{side0:!0})}}for(let b=0;b<=P;b++){let S=b/P,C=O+(D-O)*S;wt(M,yt.IRON,I),z(C-.045,C+.045,B+F*.03,B+F*.21,U,R(S)-.02),z(C-.045,C+.045,B-F*.2,B-F*.03,U,R(S)-.02),wt(M,yt.RUST,5911590);for(let H=U+.35;H<R(S)-.25;H+=.21)M.cube(...p.P(C,B+F*.222,H),.04,.045,.045)}wt(M,yt.IRON,2302751);for(let b of[O+.25,D-.25])z(b-.3,b+.3,B-.3,B+.3,v-.02,U-.1);yield}for(let F=O+.4;F<D;F+=2.4){wt(M,yt.IRON,2960424),z(F-.09,F+.09,-_,_,-1.75,Ke-.06);let B=Math.min(D-.4,F+2.4);M.beam(p.P(F,-_+.1,-2.1),p.P(B,_-.1,-2.1),.1,.05),M.beam(p.P(F,_-.1,-2.1),p.P(B,-_+.1,-2.1),.1,.05)}for(let F of[-.75,.75])wt(M,yt.IRON,2960424),z(O,D,F-.08,F+.08,-1.5,Ke-.06);wt(M,yt.TIMBER,4208170),z(O-.18,D+.18,-_+.05,_-.05,Ke-.07,Ke),yield}n(M.geometry(),t.built,f,{cast:!0,name:"plate-girders"})}var vn=Rh,ri=Ch,ne=.55,un=-1.05,qn=9.95,Ce=vn+.035,z_=100,O_=.3,go=2,F_=34,Hs=[3.1,3.8,4.6,5.5,6.6,7.8,9,10.15];function*cm({helpers:i,materials:t},e,n){let{track:s,terrain:o}=i,[r,a]=o.tunnelSpan(e),c=Math.round((r+a)/2);yield*rm({helpers:i,materials:t},e,n,a,1,c),yield,yield*X_(t,s,r,a,c,n),yield,yield*rm({helpers:i,materials:t},e,n,r,-1,c)}function*rm({helpers:i,materials:t},e,n,s,o,r){let{track:a,terrain:c}=i,l=new Ge({aStone:4,aWall:3}),u=(k,G=0)=>Zt(k,G+(o>0?500:0),e.seed&65535),f=.78,h=i.lineAt(s+o*2,{}),p=i.horizonTan(h.x,h.y+5,s+o*3),g=i.horizonTan(h.x,h.y+12.5,s+o*2),y=(k,G,X)=>{let Y=s+o*X;return[a.X(Y)+k,a.Y(Y)+G,Y-r]},m=[0,0,o],d=(k,G)=>{let X=k/3.4,Y=(G-9.1)/2.6;return Math.min(1,Math.exp(-(X*X+Y*Y))*1.25)},x=(k,G,X)=>({aStone:[Math.max(0,(X.ledge??10.4)-G),Math.max(0,G+.9),X.ao??1,X.soot??d(k,G)],aWall:[X.warm??f,X.sky??p+(g-p)*Math.min(1,Math.max(0,(G-5)/7.5)),X.part??0]}),E=(k,G,X={},Y=null)=>{let K=k.map(([rt,Q,j])=>y(rt,Q,j)),nt=k.map(([rt,Q])=>x(rt,Q,X)),st=Y??k.map(([rt,Q,j])=>{let tt=Array.isArray(G[0])?G[0]:G;return Math.abs(tt[1])>.72?[rt,j]:[Math.abs(tt[2])>.7?rt:j,Q]});l.quad(K[0],K[1],K[2],K[3],G,st,nt)},w=(k,G,X,Y,K,nt,st={},rt=.035)=>{let Q=Math.floor(u(Math.round(k*91+X*7),Math.round(nt*13))*997),j=[Q%31*1.37,Q%17*.91],tt={part:1,ao:.9+Q%11/11*.18,...st},et=Mt=>Mt.map(([Pt,ht])=>[Pt+j[0],ht+j[1]]),ut=k+rt,pt=G-rt,mt=X+rt,xt=Y-rt,lt=nt,J=nt-rt;E([[ut,mt,lt],[pt,mt,lt],[pt,xt,lt],[ut,xt,lt]],m,tt,et([[ut,mt],[pt,mt],[pt,xt],[ut,xt]]));let dt=(Mt,Pt)=>E(Mt,Pt,tt,et(Mt.map(([ht,It])=>[ht,It])));dt([[k,X,J],[G,X,J],[pt,mt,lt],[ut,mt,lt]],[0,-.7,o*.7]),dt([[ut,xt,lt],[pt,xt,lt],[G,Y,J],[k,Y,J]],[0,.7,o*.7]),dt([[k,X,J],[ut,mt,lt],[ut,xt,lt],[k,Y,J]],[-.7,0,o*.7]),dt([[pt,mt,lt],[G,X,J],[G,Y,J],[pt,xt,lt]],[.7,0,o*.7]),J-K>.005&&(E([[k,X,K],[G,X,K],[G,X,J],[k,X,J]],[0,-1,0],tt),E([[k,Y,K],[G,Y,K],[G,Y,J],[k,Y,J]],[0,1,0],{...tt,part:st.part??2}),E([[k,X,K],[k,X,J],[k,Y,J],[k,Y,K]],[-1,0,0],tt),E([[G,X,K],[G,X,J],[G,Y,J],[G,Y,K]],[1,0,0],tt))},A=[[-qn,-1.6]],_=30;for(let k=0;k<=_;k++){let G=Math.PI-k/_*Math.PI;A.push([vn*Math.cos(G),ri+vn*Math.sin(G)])}let v=[0,.34,.68,1],M=10.5,L=(k,G,X,Y)=>{for(let K=0;K<v.length-1;K++){let nt=(st,rt)=>st+(M-st)*v[rt];E([[k,nt(G,K),ne],[X,nt(Y,K),ne],[X,nt(Y,K+1),ne],[k,nt(G,K+1),ne]],m,{ledge:10.4,part:O_})}};L(-qn,-1.6,-7.4,-1.6),L(-7.4,-1.6,-vn,-1.6);for(let k=1;k<A.length-1;k++)L(A[k][0],A[k][1],A[k+1][0],A[k+1][1]);L(vn,-1.6,7.4,-1.6),L(7.4,-1.6,qn,-1.6);let I=[[-vn,-1.6],...A.slice(1),[vn,-1.6]],z=0;for(let k=0;k<I.length-1;k++){let[G,X]=I[k],[Y,K]=I[k+1],nt=Math.hypot(Y-G,K-X);if(nt<1e-4)continue;let st=K-X,rt=-(Y-G);st*-((G+Y)/2)+rt*(2.2-(X+K)/2)<0&&(st=-st,rt=-rt);let Q=Math.hypot(st,rt);for(let[j,tt,et,ut]of[[un,-.3,.45,.75],[-.3,ne,.8,.32]])E([[G,X,j],[Y,K,j],[Y,K,tt],[G,X,tt]],[st/Q,rt/Q,0],{ao:et,soot:ut,part:5},[[j,z],[j,z+nt],[tt,z+nt],[tt,z]]);z+=nt}yield;let U=29;for(let k=0;k<U;k++){let G=k===(U-1)/2,X=.0035,Y=Math.PI-k/U*Math.PI-X,K=Math.PI-(k+1)/U*Math.PI+X,nt=vn-.005,st=G?vn+1.5:vn+(k%2?.98:1.14),rt=ne+(G?.33:.26+u(k,3)*.05),Q=(Pt,ht)=>[ht*Math.cos(Pt),ri+ht*Math.sin(Pt)],j=Q(Y,nt),tt=Q(K,nt),et=Q(K,st),ut=Q(Y,st),pt=u(k,9)*30,mt={part:1,ao:.9+u(k,5)*.2,soot:d(0,7.5+Math.sin((Y+K)/2)*1.4)*.7*Math.sin((Y+K)/2)},xt=Pt=>Pt.map(([ht,It])=>[ht+pt,It+pt*.31]),lt=[(j[0]+tt[0]+et[0]+ut[0])/4,(j[1]+tt[1]+et[1]+ut[1])/4],J=([Pt,ht])=>{let It=lt[0]-Pt,bt=lt[1]-ht,ct=Math.hypot(It,bt);return[Pt+It/ct*.065,ht+bt/ct*.065]},dt=[j,tt,et,ut],Mt=dt.map(J);E(Mt.map(([Pt,ht])=>[Pt,ht,rt]),m,mt,xt(Mt));for(let Pt=0;Pt<4;Pt++){let ht=dt[Pt],It=dt[(Pt+1)%4],bt=Mt[Pt],ct=Mt[(Pt+1)%4],q=(ht[0]+It[0])/2-lt[0],W=(ht[1]+It[1])/2-lt[1],at=Math.hypot(q,W);q/=at,W/=at,E([[ht[0],ht[1],rt-.05],[It[0],It[1],rt-.05],[ct[0],ct[1],rt],[bt[0],bt[1],rt]],[q*.7,W*.7,o*.7],mt,xt([ht,It,ct,bt])),E([[ht[0],ht[1],ne-.03],[It[0],It[1],ne-.03],[It[0],It[1],rt-.05],[ht[0],ht[1],rt-.05]],[q,W,0],mt,xt([ht,It,It,ht]))}}let V=36;for(let k=0;k<V;k++){let G=Math.PI-k/V*Math.PI,X=Math.PI-(k+1)/V*Math.PI,Y=(et,ut)=>[ut*Math.cos(et),ri+ut*Math.sin(et)],K=Y(G,vn+1.22),nt=Y(X,vn+1.22),st=Y(X,vn+1.44),rt=Y(G,vn+1.44),Q=ne+.3,j={part:2,soot:d(0,8.5)*Math.max(0,Math.sin(G))*.5};E([[K[0],K[1],Q],[nt[0],nt[1],Q],[st[0],st[1],Q-.04],[rt[0],rt[1],Q-.04]],m,j);let tt=(G+X)/2;E([[rt[0],rt[1],Q-.04],[st[0],st[1],Q-.04],[st[0],st[1],ne],[rt[0],rt[1],ne]],[Math.cos(tt),Math.sin(tt),0],j),E([[K[0],K[1],ne],[nt[0],nt[1],ne],[nt[0],nt[1],Q],[K[0],K[1],Q]],[-Math.cos(tt),-Math.sin(tt),0],{...j,ao:.7})}yield;for(let k of[-1,1]){let G=(nt,st)=>k>0?[nt,st]:[-st,-nt],X=-1.6;for(let nt=0;X<ri-.4;nt++){let st=Math.min(.56,ri-.36-X),[rt,Q]=G(vn+.004,vn+(nt%2?.86:1.28));w(rt,Q,X,X+st-.016,ne-.03,ne+.24+u(nt,21)*.04),X+=st}let[Y,K]=G(vn+.03,vn+1.46);w(Y,K,ri-.36,ri+.04,ne-.03,ne+.34,{part:2,ledge:ri,ao:.72},.07)}for(let k of[-1,1]){let G=(Mt,Pt)=>k>0?[Mt,Pt]:[-Pt,-Mt],K=-1.6;for(let Mt=0;K<10.2;Mt++){let Pt=Math.min(.62,10.22-K);if(Pt<.15)break;let ht=Mt%2?0:.09,[It,bt]=G(6.62-ht,8.42+ht);w(It,bt,K,K+Pt-.03,ne-.03,ne+.62+ht,{ledge:10.2},.05);let[ct,q]=G(6.62+.05,8.42-.05);E([[ct,K+Pt-.03,ne+.52],[q,K+Pt-.03,ne+.52],[q,K+Pt,ne+.52],[ct,K+Pt,ne+.52]],m,{ao:.62,part:1}),K+=Pt}let[nt,st]=G(6.62-.2,8.42+.2);w(nt,st,10.2,10.5,un,ne+.86,{part:2,ledge:10.5});let[rt,Q]=G(6.62-.05,8.42+.05);w(rt,Q,11,13.62,un-.1,ne+.58,{part:0,ledge:13.6,warm:f},.04);let[j,tt]=G(6.62+.3,8.42-.3);w(j,tt,11.35,13.2,ne+.5,ne+.66,{ledge:13.6});let[et,ut]=G(6.62-.24,8.42+.24);w(et,ut,13.62,13.9,un-.28,ne+.84,{part:2,ledge:13.9});let pt=(et+ut)/2,mt=(ut-et)/2-.2,xt=(un-.28+ne+.84)/2,lt=(ne+.84-un+.28)/2-.2,J=[pt,14.55,xt],dt=[[pt-mt,13.9,xt-lt],[pt+mt,13.9,xt-lt],[pt+mt,13.9,xt+lt],[pt-mt,13.9,xt+lt]];for(let Mt=0;Mt<4;Mt++){let Pt=dt[Mt],ht=dt[(Mt+1)%4],It=[(Pt[0]+ht[0])/2-pt,.8,((Pt[2]+ht[2])/2-xt)*o],bt=Math.hypot(...It);E([Pt,ht,J,J],[It[0]/bt,It[1]/bt,It[2]/bt],{part:2,soot:.15},[[0,0],[1.4,0],[.7,.9],[.7,.9]])}}yield;for(let k=-6.2;k<=6.2;k+=.42)w(k-.11,k+.11,10.22,10.46,ne-.02,ne+.3,{part:1,soot:d(k,10.3)},.02);let O=[[10.46,10.62,.3],[10.62,10.84,.56],[10.84,11,.74]];for(let[k,G,X]of O)for(let Y=0;Y<11;Y++){let K=-qn-.1+Y*(qn*2+.2)/11,nt=K+(qn*2+.2)/11-.018;w(K,nt,k,G,un+.3,ne+X,{part:2,ledge:G,soot:d((K+nt)/2,k)*.8},.025)}for(let k=0;k<8;k++){let G=-qn+k*qn*2/8,X=G+qn*2/8;E([[G,11,ne-.04],[X,11,ne-.04],[X,12.9,ne-.04],[G,12.9,ne-.04]],m,{ledge:12.9}),E([[G,9.8,un],[X,9.8,un],[X,12.9,un],[G,12.9,un]],[0,0,-o],{ledge:12.9,soot:0}),w(G+.01,X-.01,12.9,13.2,un-.24,ne+.2,{part:2,ledge:13.2,soot:.1},.04)}w(-2.5,2.5,13.2,13.56,un-.1,ne+.14,{part:2,ledge:13.56}),w(-1.3,1.3,13.56,13.92,un+.1,ne+.08,{part:2,ledge:13.92}),w(-1.9,1.9,11.28,12.62,ne-.05,ne+.16,{part:1,ledge:12.9},.09),w(-1.58,1.58,11.46,12.44,ne+.1,ne+.2,{part:1,ao:.82},.03);for(let k of[-1,1]){let G=k*qn;E([[G,-1.6,un],[G,-1.6,ne],[G,12.9,ne],[G,12.9,un]],[k,0,0],{ledge:12.9,soot:0})}E([[-qn,10.4,un],[qn,10.4,un],[qn,10.4,ne],[-qn,10.4,ne]],[0,1,0],{part:2}),yield;let D=[s+o*.02],R=o>0?Math.ceil((s+.45)/2.5)*2.5:Math.floor((s-.45)/2.5)*2.5;for(let k=R;Math.abs(k-s)<19.5;k+=o*2.5)D.push(k);let P=.24,F=k=>P*Math.min(1,(19.5-k)/4),B={};for(let k of[-1,1]){let G=B[k]=D.map(X=>{let Y=(X-s)*o,K=Y<.1?s+o*.3:X,nt=a.X(X),st=a.Y(X),rt=11.3-10.2*Math.min(1,Math.max(0,Y/18.5))**.9,Q=[],j=3.38,tt=c.height(nt+k*3.1,K)-st,et=xt=>c.height(nt+k*xt,K)-st,ut=Hs.map((xt,lt)=>lt<Hs.length-1?et(xt):et(9)+(et(10.4)-et(9))*((xt-9)/1.4)),pt=xt=>{let lt=0;for(;lt<Hs.length-2&&Hs[lt+1]<xt;)lt++;let J=(xt-Hs[lt])/(Hs[lt+1]-Hs[lt]);return ut[lt]+(ut[lt+1]-ut[lt])*J};tt=pt(3.38),Q.push([3.38,tt]);let mt=!1;for(let xt of Hs.slice(1)){if(mt){Q.push(Q[Q.length-1]);continue}let lt=pt(xt);if(lt>rt){let J=Math.min(1,Math.max(0,(rt-tt)/Math.max(.01,lt-tt)));Q.push([j+(xt-j)*J,tt+(lt-tt)*J]),mt=!0}else Q.push([xt,lt]),j=xt,tt=lt}return{ww:Y,pts:Q}});yield;for(let X=0;X<G.length-1;X++){let Y=G[X],K=G[X+1],nt=lt=>F(lt.ww);for(let lt=0;lt<Y.pts.length-1;lt++){let J=[[k*Y.pts[lt][0],Y.pts[lt][1]+nt(Y),Y.ww],[k*Y.pts[lt+1][0],Y.pts[lt+1][1]+nt(Y),Y.ww],[k*K.pts[lt+1][0],K.pts[lt+1][1]+nt(K),K.ww],[k*K.pts[lt][0],K.pts[lt][1]+nt(K),K.ww]];if(Math.abs(J[1][0]-J[0][0])<.01&&Math.abs(J[2][0]-J[3][0])<.01)continue;let dt=Y.pts[lt+1][0]-Y.pts[lt][0]||1,Mt=Y.pts[lt+1][1]-Y.pts[lt][1],Pt=Math.hypot(dt,Mt),ht=[-k*Mt/Pt,dt/Pt,0],It=(bt,ct)=>Math.hypot(bt-3.38,ct+.7);E(J,ht,{part:4,ledge:90,soot:0,warm:.42,ao:.92},J.map(([bt,ct,q])=>[q,It(Math.abs(bt),ct)]))}let st=lt=>[k*lt.pts[0][0],lt.pts[0][1]+nt(lt),lt.ww],rt=st(Y),Q=st(K);E([[rt[0],rt[1]-.9,rt[2]],[Q[0],Q[1]-.9,Q[2]],Q,rt],[-k,0,0],{part:7,ledge:90,warm:.3,ao:.42,soot:.25});let j=Y.pts[Y.pts.length-1],tt=K.pts[K.pts.length-1],et=[k*j[0],j[1]+nt(Y),Y.ww],ut=[k*tt[0],tt[1]+nt(K),K.ww],pt=.3,mt=.58,xt=Math.max(1,Math.round(Math.abs(K.ww-Y.ww)/.72));for(let lt=0;lt<xt;lt++){let J=X*53+lt+(k>0?900:0),dt=lt/xt+.012,Mt=(lt+1)/xt-.012,Pt=St=>[et[0]+(ut[0]-et[0])*St,et[1]+(ut[1]-et[1])*St,et[2]+(ut[2]-et[2])*St],ht=Pt(dt),It=Pt(Mt),bt=(u(J,81)-.5)*.09,ct=(u(J,82)-.5)*.08,q={part:7,ledge:90,soot:0,ao:.75+u(J,83)*.45},W=[ht[0]-k*(mt*.32+ct),ht[1]-.1,ht[2]],at=[It[0]-k*(mt*.32+ct),It[1]-.1,It[2]],Et=[W[0]+k*.06,ht[1]+pt+bt,ht[2]],vt=[at[0]+k*.06,It[1]+pt+bt,It[2]],Lt=[ht[0]+k*mt,ht[1]+pt+bt-.05,ht[2]],Dt=[It[0]+k*mt,It[1]+pt+bt-.05,It[2]];E([W,at,vt,Et],[-k,.25,0],q),E([Et,vt,Dt,Lt],[0,1,0],q),E([Lt,Dt,[Dt[0],Dt[1]-1.3,Dt[2]],[Lt[0],Lt[1]-1.3,Lt[2]]],[k,0,0],q);for(let[St,Tt,Nt,ot]of[[W,Et,Lt,-o],[at,vt,Dt,o]])E([St,Tt,Nt,[Nt[0],St[1],Nt[2]]],[0,0,ot],q)}}}yield;for(let k of[-1,1]){let G=c0(B[k],k,F);for(let X=0;X<B[k].length-1;X++){let Y=B[k][X].ww,K=B[k][X+1].ww,nt=G.length((Y+K)/2);if(nt<.5)continue;let st=Math.max(1,Math.round(nt/.36));for(let rt=0;rt<st;rt++){let Q=Y;for(let j=0;Q<K-.02;j++){let tt=X*977+rt*31+j+(k>0?5e3:0),et=Math.min(K,Q+.3+u(tt,41)*u(tt,45)*1.05);K-et<.22&&(et=K);let ut=.02+u(tt,42)**3*.095,pt=(u(tt,46)-.5)*.28;am(l,y,x,G,Q+.012,et-.012,(rt+.04+pt)/st,(rt+.96+pt*.6)/st,ut,mt=>u(tt,50+mt),{part:7,ao:.66+u(tt,43)*.5,warm:.28+u(tt,44)*.5,ledge:90,soot:0}),Q=et}}yield}for(let[X,Y]of[[6.4,.46],[13.2,.38]]){let K=G.length(X);if(K<.9)continue;let nt=Math.max(2,Math.round(K/.46));for(let st=0;st<nt;st++){let rt=Math.round(X*10)*100+st+(k>0?7e3:0),Q=Y*(st%2?.62:.9)*(.75+u(rt,62)*.6),j=(u(rt,63)-.5)*.3,tt=.16-.08*(st/nt);am(l,y,x,G,X+j-Q,X+j+Q,(st+.04)/nt,(st+.96)/nt,tt,et=>.5+(u(rt,60+et)-.5)*.8,{part:7,ao:.72+u(rt,61)*.5,warm:.45,ledge:90,soot:0})}}yield}let b=ou(i,s,o),S=l0(i);yield;for(let k of[-1,1]){for(let G=0;G<(o>0?k>0?0:22:9);G++){let X=G+(k>0?300:0),Y=18.4+u(X,71)**1.2*22,K=s+o*Y,nt=3.75+u(X,72)*4.2;if(o>0&&G%2)continue;let st=(.28+u(X,73)**2*.85)*(o>0?.7:1),rt=S(k*nt,K);rt<.25||(su(l,y,x,k*nt,rt-st*.56,Y,st,Q=>u(X*97+Q,74),b(Y)),G%7===6&&(yield))}yield}for(let k of[-1,1]){let G=s+o*.3,X=a.X(s+o*.02),Y=a.Y(s+o*.02),K=a.X(G),nt=Q=>c.height(K+k*Q,G)-a.Y(G),rt=[3.1,3.8,4.6,5.5].map(Q=>[Q,nt(Q)+.2]);for(let Q=0;Q<rt.length-1;Q++){let[j,tt]=rt[Q],[et,ut]=rt[Q+1],pt=[[j,-1.7],[et,-1.7],[et,ut],[j,Math.max(-1.6,tt)]],mt=pt.map(([ht,It])=>[X+k*ht,Y+It,s+o*.015-r]);l.quad(mt[0],mt[1],mt[2],mt[3],[0,0,-o],pt,pt.map(([ht,It])=>x(ht,It,{part:0,ledge:Math.max(tt,ut),soot:.55,ao:.4})));for(let ht=0,It=-1.1;It<Math.max(tt,ut)-.1;ht++,It+=.3)for(let bt=j+ht%2*.16;bt<et-.1;bt+=.34){let ct=ht*71+Math.round(bt*53)+(k>0?4e3:0),q=Math.min(et-bt,.24+u(ct,91)*.14),W=tt+(ut-tt)*((bt+q/2-j)/(et-j))-.06,at=Math.min(It+.27,W);if(at-It<.08)continue;let Et=.02+u(ct,92)*.09,vt=(Nt,ot,Rt)=>[X+k*Nt,Y+ot,s+o*(.012-Rt)-r],Lt=x(bt,at,{part:7,ledge:90,soot:.15,ao:.5+u(ct,93)*.4}),Dt=[Lt,Lt,Lt,Lt],St=[[bt+.03,It+.03],[bt+q-.03,It+.03],[bt+q-.03,at-.03],[bt+.03,at-.03]],Tt=[[bt+.008,It+.008],[bt+q-.008,It+.008],[bt+q-.008,at-.008],[bt+.008,at-.008]];l.quad(vt(...St[0],Et),vt(...St[1],Et),vt(...St[2],Et),vt(...St[3],Et),[0,0,-o],St,Dt);for(let Nt=0;Nt<4;Nt++){let ot=[[0,-1],[1,0],[0,1],[-1,0]][Nt],Rt=Tt[Nt],Ct=Tt[(Nt+1)%4],Ft=St[Nt],Bt=St[(Nt+1)%4];l.quad(vt(...Rt,0),vt(...Ct,0),vt(...Bt,Et),vt(...Ft,Et),[k*ot[0]*.7,ot[1]*.7,-o*.7],[Rt,Ct,Bt,Ft],Dt)}}let xt=[Math.max(-1.6,tt),ut],lt=(ht,It,bt)=>[X+k*ht,Y+It,s+o*bt-r],J=Math.hypot(et-j,xt[1]-xt[0])||1,dt=-(xt[1]-xt[0])/J,Mt=(et-j)/J,Pt=Math.max(1,Math.round(J/.42));for(let ht=0;ht<Pt;ht++){let It=Q*31+ht+(k>0?6e3:5500),bt=ht/Pt+.02,ct=(ht+1)/Pt-.02,q=j+(et-j)*bt,W=j+(et-j)*ct,at=xt[0]+(xt[1]-xt[0])*bt,Et=xt[0]+(xt[1]-xt[0])*ct,vt=.07+u(It,99)*.1,Lt=-.4-u(It,100)*.07,Dt=x(q,at,{part:7,ledge:90,soot:.12,ao:.62+u(It,101)*.5}),St=[Dt,Dt,Dt,Dt],Tt=u(It,102)*9;l.quad(lt(q,at+vt,Lt),lt(W,Et+vt*.8,Lt),lt(W,Et+vt*.8,.12),lt(q,at+vt,.12),[k*dt,Mt,0],[[Tt,0],[Tt+.42,0],[Tt+.42,.5],[Tt,.5]],St),l.quad(lt(q,at-.12,Lt),lt(W,Et-.12,Lt),lt(W,Et+vt*.8,Lt),lt(q,at+vt,Lt),[0,0,-o],[[Tt,0],[Tt+.42,0],[Tt+.42,.24],[Tt,.24]],St);for(let[Nt,ot,Rt]of[[q,at,vt],[W,Et,vt*.8]])l.quad(lt(Nt,ot-.12,Lt),lt(Nt,ot-.12,.12),lt(Nt,ot+Rt,.12),lt(Nt,ot+Rt,Lt),[k*(Nt===q?-1:1),0,0],[[Tt,0],[Tt+.5,0],[Tt+.5,.2],[Tt,.2]],St)}}}yield;for(let k of[-1,1]){for(let G=0;G<17;G++){let X=G+(k>0?800:700),Y=.62+u(X,95)**1.6*1.9,K=2.95+u(X,96)*1.75,nt=.06+u(X,97)**2*.17,st=S(k*K,s+o*Y);if(Y>=.95&&st>-.25)continue;let rt=Y<.95?-.6:Math.max(st,-.78);su(l,y,x,k*K,rt+nt*.14,Y,nt,Q=>u(X*83+Q,98),b(Y)),G%7===6&&(yield)}for(let G=0;G<(o>0?66:30);G++){let X=G+(k>0?1800:1600),Y=1.1+(G+u(X,121))/(o>0?66:30)*17.5,K=3.14+u(X,122)*.3,nt=.06+u(X,123)**2*.14;su(l,y,x,k*K,S(k*K,s+o*Y)+nt*.12,Y,nt,st=>u(X*91+st,124),b(Y)),G%7===6&&(yield)}for(let G=0;G<(o>0?64:22);G++){let X=G+(k>0?1400:1200),Y=17.5+u(X,111)*29,K=3.4+u(X,112)**1.7*1.5,nt=.05+u(X,113)**3*.2,st=S(k*K,s+o*Y);st<-.85||(su(l,y,x,k*K,st+nt*.1,Y,nt,rt=>u(X*89+rt,114),b(Y)),G%7===6&&(yield))}}yield,n(l.geometry(),t.masonry,r,{cast:!0,name:o<0?"portal-in":"portal-out"}),yield;let C={[-1]:c0(B[-1],-1,F),1:c0(B[1],1,F)},H=k=>{k&&(k.userData.face=[s,o])},T=yield*W_(i,e,s,o,r,y,g,C);yield,n(T,t.ivy,r,{cast:!0,name:"portal-ivy"});let N=yield*H_(i,s,o,r);H(n(N,t.turf,r,{cast:!1,name:"portal-turf",renderOrder:-1})),yield;let Z=yield*V_(i,e,s,o,r,y);yield,H(n(Z,t.ivy,r,{cast:!1,name:"portal-scrub",renderOrder:-1}));for(let k of[-1,1]){let G=yield*k_(i,e,s,o,r,y,k);yield,H(n(G,t.straw,r,{cast:!1,name:"portal-grass",renderOrder:-1})),yield}}var B_=[[[4864790,14268262],[5588506,13213770],[4535571,14993536]],[[3351309,10250796],[3022860,8607011]],[[2238988,8224304],[1909771,6713386]],[[1384456,5204514],[1055239,4151838]]].map(i=>i.map(t=>t.map(ye)));function ou(i,t,e){let n=[14,22,30,39,48],s=n.map(o=>{let r=t+e*o;return i.horizonTan(i.track.X(r),i.track.Y(r)+3,r)});return o=>{let r=0;for(;r<n.length-2&&o>n[r+1];)r++;return s[r]+(s[r+1]-s[r])*Math.min(1,Math.max(0,(o-n[r])/(n[r+1]-n[r])))}}function*k_(i,t,e,n,s,o,r){let a=new Ge({aStraw:4}),{track:c}=i,l=l0(i),u=ou(i,e,n);yield;let f=0,h=()=>Zt(++f,(n>0?17:13)+(r>0?40:0),t.seed&65535),p=(_,v)=>l(_,e+n*v),g=[0,0,0,0],y=[0,0,0,0],m=[0,0,0,0],d={aStraw:g},x={aStraw:y},E={aStraw:m},w=n>0?1550:450,A=n>0?500:150;for(let _=0;_<w+A;_++){_%12===11&&(yield);let v=_>=w,M=v?15+h()*33:8+h()*39,L=v?3.35+h()*h()*2.8:3.7+h()*h()*3+h()*4.6,I=p(r*L,M);if(I<(v?-.8:-.55)||I<lm(M)+.12)continue;let z=(p(r*(L+.4),M)-p(r*(L-.4),M))/.8;if(z<(v?.04:.16))continue;let U=Math.sin(M*.71+r*2)+Math.sin(L*1.9+M*.23)+(h()-.5)*.9,V=B_[U>.95?1:U<-.6?h()<.5?2:3:0],O=V[Math.floor(h()*V.length)],D=h()<.14?1.55:1,R=v?.14+h()*.2:(.24+h()*.34)*(r>0&&M>32&&L<7?.75:D),P=7+Math.floor(h()*4),F=u(M),B=.74+h()*.5;for(let b=0;b<3;b++)g[b]=O[0][b]*B*.7,m[b]=O[1][b]*B,y[b]=O[0][b]*B+(O[1][b]-O[0][b])*B*.55;g[3]=y[3]=m[3]=F;for(let b=0;b<P;b++){let S=(h()-.5)*.3,C=(h()-.5)*.4,H=r*(L+S),T=I+S*z-.03,N=M+C,Z=R*(.6+h()*.75),k=(h()-.5)*1.3,G=.1+h()*.7,X=H-r*Z*.24*G,Y=N+k*Z*.42,K=T+Z*.58,nt=H-r*Z*.6*G,st=N+k*Z*.9,rt=T+Z*(1-G*.72),Q=.022+h()*.024,j=[-r*.45,.85,.28*Math.sign(k||1)],tt=a.vert(o(H,T,N-Q),j,0,0,d);a.vert(o(H,T,N+Q),j,1,0,d),a.vert(o(X,K,Y+Q*.62),j,1,.55,x),a.vert(o(X,K,Y-Q*.62),j,0,.55,x),a.vert(o(nt,rt,st),j,.5,1,E),a.orientedQuad(tt,tt+1,tt+2,tt+3),a.orientedTri(tt+3,tt+2,tt+4)}}return a.geometry()}function*H_(i,t,e,n){let{track:s,terrain:o}=i,r=new Ge({aTurf:2}),a=ou(i,t,e);yield;let c=[{z:t+e*.02,sample:t+e*.3}],l=e>0?Math.ceil((t+.45)/2.5)*2.5:Math.floor((t-.45)/2.5)*2.5;for(let f=l;Math.abs(f-t)<52;f+=e*2.5)c.push({z:f,sample:f});let u=Vn.filter(f=>f>=3.05&&f<=14);for(let f of[-1,1]){let h=[];for(let g of c){let y=s.X(g.z);h.push(u.map(m=>[y+f*m,o.height(y+f*m,g.sample),g.z])),yield}let p=h.map((g,y)=>{let m=0,d=Math.abs(c[y].z-t);return g.map((x,E)=>{E&&(m+=Math.hypot(x[0]-g[E-1][0],x[1]-g[E-1][1]));let w=g[Math.max(0,E-1)],A=g[Math.min(g.length-1,E+1)],_=h[Math.max(0,y-1)][E],v=h[Math.min(h.length-1,y+1)][E],M=Math.abs(A[1]-w[1])/Math.max(.1,Math.abs(A[0]-w[0])),L=A[0]-w[0],I=A[1]-w[1],z=A[2]-w[2],U=v[0]-_[0],V=v[1]-_[1],O=v[2]-_[2],D=I*O-z*V,R=z*U-L*O,P=L*V-I*U,F=(Math.hypot(D,R,P)||1)*(R<0?-1:1);D/=F,R/=F,P/=F;let B=Math.min(E?1:.22,Math.max(0,(M-.07)/.28))*Math.min(1,Math.max(0,(50-d)/8));return{p:[x[0],x[1]+.025,x[2]-n],n:[D,R,P],uv:[c[y].z-t,m],vals:{aTurf:[B,a(d)]}}})});yield;for(let g=0;g<p.length-1;g++)for(let y=0;y<u.length-1;y++){let m=[p[g][y],p[g+1][y],p[g+1][y+1],p[g][y+1]];if(m.every(x=>x.vals.aTurf[0]<=.02))continue;let d=m.map(x=>r.vert(x.p,x.n,x.uv[0],x.uv[1],x.vals));f>0?(r.orientedTri(d[0],d[1],d[3]),r.orientedTri(d[3],d[1],d[2])):(r.orientedTri(d[0],d[1],d[2]),r.orientedTri(d[0],d[2],d[3]))}yield}return r.geometry()}var lm=i=>i<19.6?11.3-10.2*Math.min(1,Math.max(0,i/18.5))**.9:-9;function*V_(i,t,e,n,s,o){let r=new Ge({aLeaf:2}),a=l0(i),c=ou(i,e,n);yield;let l=0,u=()=>Zt(++l,n>0?61:53,t.seed&65535),f=new it,h=new it,p=new it,g=new it(0,1,0),y=[0,0],m={aLeaf:y},d=(E,w,A,_,v,M,L,I)=>{f.set(v,M,L).normalize(),h.crossVectors(g,f),h.lengthSq()<1e-4&&h.set(1,0,0),h.normalize(),p.crossVectors(f,h);let z=Math.cos(I)*_*.5,U=Math.sin(I)*_*.5,V=h.x*z+p.x*U,O=h.y*z+p.y*U,D=h.z*z+p.z*U,R=p.x*z-h.x*U,P=p.y*z-h.y*U,F=p.z*z-h.z*U,B=[f.x,f.y,f.z*n];r.quad(o(E-V-R,w-O-P,A-D-F),o(E+V-R,w+O-P,A+D-F),o(E+V+R,w+O+P,A+D+F),o(E-V+R,w-O+P,A-D+F),B,[[0,0],[1,0],[1,1],[0,1]],m)},x=n>0?110:30;for(let E=0;E<x;E++){E%2&&(yield);let w=u()<.5?-1:1,A=9+u()*40,_=4.4+u()*7;if(n>0&&w>0&&A>31&&_<9)continue;let v=a(w*_,e+n*A);if(v<-.4||v<lm(A)+.25)continue;let M=a(w*(_+.5),e+n*A)-a(w*(_-.5),e+n*A),L=.3+u()*u()*.8,I=Math.sin(A*.43+w*1.7)+(u()-.5)*1.1,z=I>.95?1.25+u()*.5:I>.35?.75+u()*.3:.05+u()*.4;y[1]=c(A);let U=3+Math.floor(u()*3);for(let V=0;V<U;V++){let O=w*_+(u()-.5)*L*1.7,D=A+(u()-.5)*L*2.2,R=L*(.45+u()*.45),P=v+(O-w*_)*w*M+R*(.35+u()*.55),F=Math.round(14+R*34);for(let B=0;B<F;B++){let b=u()*Math.PI*2,S=u()*1.7-.7,C=Math.sqrt(Math.max(0,1-Math.min(1,S*S))),H=Math.cos(b)*C,T=Math.sin(b)*C,N=.62+u()*.55;y[0]=z+(u()-.5)*.3+Math.max(0,S)*.12,d(O+H*R*N,P+S*R*N*.85,D+T*R*N,.17+u()*.17,H+(u()-.5)*.9,S*.7+.45+(u()-.5)*.7,T+(u()-.5)*.9,(u()-.5)*3)}}}return r.geometry()}function l0({track:i,terrain:t}){let e=new Map,n=(s,o)=>{let r=s*4096+o,a=e.get(r);if(a===void 0){let c=s*2.5;a=t.height(i.X(c)+Vn[o],c),e.set(r,a)}return a};return(s,o)=>{let r=0;for(;r<Vn.length-2&&Vn[r+1]<s;)r++;let a=Math.min(1,Math.max(0,(s-Vn[r])/(Vn[r+1]-Vn[r]))),c=Math.floor(o/2.5),l=o/2.5-c,u=n(c,r)+(n(c,r+1)-n(c,r))*a,f=n(c+1,r)+(n(c+1,r+1)-n(c+1,r))*a;return u+(f-u)*l-i.Y(o)}}function c0(i,t,e){let n=o=>{let r=0;for(;r<i.length-2&&i[r+1].ww<o;)r++;let a=i[r],c=i[r+1],l=Math.min(1,Math.max(0,(o-a.ww)/(c.ww-a.ww||1)));return a.pts.map(([u,f],h)=>[u+(c.pts[h][0]-u)*l,f+(c.pts[h][1]-f)*l+e(o)])},s=o=>o.reduce((r,a,c)=>c?r+Math.hypot(a[0]-o[c-1][0],a[1]-o[c-1][1]):0,0);return{side:t,first:i[0].ww,last:i[i.length-1].ww,length:o=>s(n(o)),at(o,r){let a=n(o),c=s(a)*Math.min(1,Math.max(0,r)),l=1,u=0;for(;l<a.length-1&&(u=Math.hypot(a[l][0]-a[l-1][0],a[l][1]-a[l-1][1]),!(c<=u));l++)c-=u;let f=a[l-1],h=a[l];u=Math.hypot(h[0]-f[0],h[1]-f[1])||1e-6;let p=Math.min(1,c/u),g=h[0]-f[0]||1e-6,y=h[1]-f[1],m=Math.hypot(g,y);return{u:t*(f[0]+g*p),v:f[1]+y*p,ww:o,nu:-t*y/m,nv:g/m}}}}function am(i,t,e,n,s,o,r,a,c,l,u){let f=[n.at(s,r),n.at(o,r),n.at(o,a),n.at(s,a)],h=(l(0)-.5)*.028,p=(l(1)-.5)*.028,g=[c+h,c-p,c-h,c+p].map(A=>Math.max(.015,A)),y=[0,1,2].map(A=>(A===0?f.reduce((_,v)=>_+v.u,0):A===1?f.reduce((_,v)=>_+v.v,0):f.reduce((_,v)=>_+v.ww,0))/4),m=f.map((A,_)=>{let v=.08+l(2+_)*.16;return[A.u+A.nu*g[_]+(y[0]-A.u)*v,A.v+A.nv*g[_]+(y[1]-A.v)*v,A.ww+(y[2]-A.ww)*v*.6]}),d=f.map(A=>[A.u,A.v,A.ww]),x=[l(8)*17,l(9)*11],E=(A,_,v,M)=>{let L=A[1][0]-A[0][0],I=A[1][1]-A[0][1],z=A[1][2]-A[0][2],U=Math.hypot(L,I,z)||1;L/=U,I/=U,z/=U;let V=v*z-M*I,O=M*L-_*z,D=_*I-v*L;return A.map(R=>{let P=R[0]-A[0][0],F=R[1]-A[0][1],B=R[2]-A[0][2];return[P*L+F*I+B*z+x[0],P*V+F*O+B*D+x[1]]})},w=A=>{let _=A.map(([C,H,T])=>t(C,H,T)),v=_[2][0]-_[0][0],M=_[2][1]-_[0][1],L=_[2][2]-_[0][2],I=_[3][0]-_[1][0],z=_[3][1]-_[1][1],U=_[3][2]-_[1][2],V=M*U-L*z,O=L*I-v*U,D=v*z-M*I,R=t(y[0]-f[0].nu*.25,y[1]-f[0].nv*.25,y[2]),P=_.reduce((C,H)=>C+H[0],0)/4-R[0],F=_.reduce((C,H)=>C+H[1],0)/4-R[1],B=_.reduce((C,H)=>C+H[2],0)/4-R[2],b=Math.hypot(V,O,D)||1,S=V*P+O*F+D*B<0?-1:1;V*=S/b,O*=S/b,D*=S/b,i.quad(_[0],_[1],_[2],_[3],[V,O,D],E(_,V,O,D),A.map(([C,H])=>e(C,H,u)))};w(m);for(let A=0;A<4;A++)w([d[A],d[(A+1)%4],m[(A+1)%4],m[A]])}var G_=(()=>{let i=new Fr(1,1),t=i.getAttribute("position"),e=[];for(let n=0;n<t.count;n+=3)e.push([0,1,2].map(s=>[t.getX(n+s),t.getY(n+s),t.getZ(n+s)]));return i.dispose(),e})();function su(i,t,e,n,s,o,r,a,c){let l=.8+a(1)*.55,u=.55+a(2)*.4,f=.9+a(3)*.9,h=(a(4)-.5)*.8,p=([g,y,m])=>{let d=Math.round((g*31+53)*7)*131+Math.round((y*29+47)*5)*17+Math.round((m*37+41)*3),E=.86+Math.sin(g*3.1+a(5)*6.28)*Math.sin(y*2.7+a(6)*6.28)*Math.sin(m*3.5+a(7)*6.28)*.34+a(10+d%977)*.24;return[n+g*r*l*E,s+(y*u+g*h*.35)*r*E,o+m*r*f*E]};for(let g of G_){let y=g.map(p),m=y.map(([O,D,R])=>t(O,D,R)),d=m[1][0]-m[0][0],x=m[1][1]-m[0][1],E=m[1][2]-m[0][2],w=m[2][0]-m[0][0],A=m[2][1]-m[0][1],_=m[2][2]-m[0][2],v=x*_-E*A,M=E*w-d*_,L=d*A-x*w,I=t(n,s,o),z=v*(m[0][0]-I[0])+M*(m[0][1]-I[1])+L*(m[0][2]-I[2])<0?-1:1,U=(Math.hypot(v,M,L)||1)*z;v/=U,M/=U,L/=U;let V=Math.abs(M)>.72;i.poly(m,[v,M,L],y.map(([O,D,R])=>V?[R,O]:[Math.abs(v)>.6?R:O,D]),y.map(([O,D])=>e(O,D,{part:7,ledge:90,soot:0,warm:.5,ao:.82,sky:c})))}}function*W_(i,t,e,n,s,o,r,a){let c=new Ge({aLeaf:2}),l=0,u=()=>Zt(++l,n>0?7:3,t.seed&65535),f=()=>u()+u()+u()-1.5,h=(m,d,x,E,w,A,_,v)=>{let M=new it(A,_,1).normalize(),L=new it(1,0,0).addScaledVector(M,-M.x).normalize(),I=new it().crossVectors(M,L),z=Math.cos(v),U=Math.sin(v),V=L.clone().multiplyScalar(z).addScaledVector(I,U).multiplyScalar(E/2),O=I.clone().multiplyScalar(z).addScaledVector(L,-U).multiplyScalar(E/2),D=(P,F)=>o(m+V.x*P+O.x*F,d+V.y*P+O.y*F,x+V.z*P+O.z*F),R=[M.x,M.y,M.z*n];c.quad(D(-1,-1),D(1,-1),D(1,1),D(-1,1),R,[[0,0],[1,0],[1,1],[0,1]],{aLeaf:[w,r]})},p=(m,d,x,E,w,A,_)=>{for(let v=0;v<A;v++){let M=f()*E,L=f()*w,I=Math.max(0,1-Math.hypot(M/(E*1.4),L/(w*1.4)));h(m+M,d+L,x+I*.34+u()*.14,.36+u()*.42,_+(u()-.5)*.5,(u()-.5)*1.3,(u()-.28)*1.1,(u()-.5)*1.8)}},g=(m,d,x,E,w,A,_)=>{for(let v=0;v<A;v++)h(m+f()*E,d+f()*w,x+f()*E*1.8+u()*.1,.13+u()*.17,_+(u()-.5)*.5,(u()-.5)*1.9,(u()-.3)*1.6,(u()-.5)*3)},y=u()<.5?-1:1;for(let m=0;m<16;m++){let d=5.5+m*.55;p(y*(8.5+f()*.5+Math.sin(m*.9)*.35),d,ne+.66,.5+.25*Math.sin(m*1.7),.4,24,.35+u()*.3)}p(y*7.5,13.7,ne+.8,.8,.35,50,.55),p(y*9.3,12.8,ne+.3,.7,.9,60,.4),p(-y*9.2,10.6,ne+.35,.65,1,55,.3),yield;for(let m=0;m<11;m++){let d=(u()-.5)*19;if(Math.abs(d)<2.4)continue;let x=.7+u()*2.1;for(let E=13.28;E>13.28-x;E-=.24)p(d+f()*.14+Math.sin(E*2.1+m)*.12,E,ne+(E>12.9?.24:E>11?.04:.62),.17,.1,4,.5)}for(let m=-11.5;m<=11.5;m+=.75){let d=.45+u()*.75;Math.abs(m)<2.2||p(m+f()*.2,12.7+u()*.55+d*.3,un-.55-u()*.5,d*.62,d*.42,Math.round(12+d*12),.15+u()*.6)}yield;for(let m of[-1,1])for(let d=0;d<20;d++){let x=.8+u()*14,E=3.8+u()*5.4,w=e+n*x,A=11.3-10.2*Math.min(1,Math.max(0,x/18.5))**.9,_=I=>i.terrain.height(i.track.X(w)+m*I,w)-i.track.Y(w),v=_(E)+.25;if(v>A-.4)continue;let M=(_(E+.4)-_(E-.4))/.8,L=3+Math.floor(u()*6);for(let I=0;I<L;I++){let z=f()*.22;h(m*(E+z),v+z*M+.05+u()*.08,x+f()*.3,.16+u()*.2,.45+u()*.6,-m*(.8+u()*.8),.9+u()*.6,(u()-.5)*3)}}for(let m of[-1,1])for(let d=1.5;d<15;d+=1.6){if(u()<.35)continue;let x=e+n*d,E=11.3-10.2*Math.min(1,Math.max(0,d/18.5))**.9,w=3.6;for(;w<10.2&&i.terrain.height(i.track.X(x)+m*w,x,!1)-i.track.Y(x)<E;)w+=.5;let A=.15+u()*.5;for(let _=0;_<3;_++)g(m*(w+.5)+f()*.3,E+.2+u()*.16,d+f()*.9,.14+u()*.18,.06+u()*.08,5+Math.floor(u()*8),A)}for(let m of[-1,1]){yield;let d=a[m];for(let x=1.1+u();x<Math.min(17,d.last-1);x+=1.5+u()*2.1){if(d.length(x)<1.4)continue;let E=d.length(x),w=Math.min(E*.72,.9+u()*u()*4.6),A=.2+u()*.65;for(let _=0;_<w;_+=.26){let v=_/w,M=d.at(x+Math.sin(_*2.3+x)*.22+f()*.1,1-_/E),L=(1-v*.75)*(.46+.26*Math.sin(_*3.1+x*2)),I=Math.round(8*(1-v*.55)*Math.min(1,.25+_*.7));for(let z=0;z<I;z++){let U=f()*L,V=.08+u()*.14;h(M.u+M.nu*V,M.v+M.nv*V+f()*.1,M.ww+U,.15+u()*.22*(1-v*.4),A+(u()-.5)*.4,M.nu*(1.6+u()),M.nv*(1.2+u()),(u()-.5)*2.4)}}if(u()<.62){let _=d.at(x,1);for(let v=0;v<3;v++){let M=x+f()*1.3,L=u()*.45;g(_.u-m*(.02+L*.2),_.v+.1+u()*.12-L*.3,M,.1+u()*.14,.05+u()*.07,4+Math.floor(u()*7),A*.6)}}}}return yield,c.geometry()}function*X_(i,t,e,n,s,o){let r=new Ge({aLine:4,aPart:1}),a=(R,P,F)=>[t.X(F)+R,t.Y(F)+P,F-s],c=(R,P,F)=>({aLine:[F-e,n-F,R,P]}),l=(R,P,F,B)=>{r.set("aPart",F);let b=R.map(([H,T,N])=>a(H,T,N)),S=R.map(([H,T,N])=>({...c(H,T,N),aPart:[F]})),C=B??R.map(([H,T,N])=>[N-e,T]);r.quad(b[0],b[1],b[2],b[3],P,C,S)},u=-.97,f=-.6,h=2.84,p=.06,g=R=>{let P=[[R,f],[R,.6],[R,1.8],[R,ri]],F=24;for(let B=1;B<=F;B++){let b=B/F*Math.PI;P.push([R*Math.cos(b),ri+R*Math.sin(b)])}return P.push([-R,1.8],[-R,.6],[-R,f]),P},y=(R,P)=>{if(P<=ri+.001)return[R>0?-1:1,0,0];let F=Math.hypot(R,P-ri)||1;return[-R/F,-(P-ri)/F,0]},m=(R,P,F,B)=>{let b=g(R),S=0;for(let C=0;C<b.length-1;C++){let[H,T]=b[C],[N,Z]=b[C+1],k=Math.hypot(N-H,Z-T),G=y(H,T),X=y(N,Z),Y=Math.abs(N-H)<1e-4,K=Y?[H>0?-1:1,0,0]:G,nt=Y?K:X;l([[H,T,P],[N,Z,P],[N,Z,F],[H,T,F]],[K,nt,nt,K],B,[[P-e,S],[P-e,S+k],[F-e,S+k],[F-e,S]]),S+=k}},d=(R,P,F=!1)=>{let B=(b,S,C,H,T,N)=>l([[b[0],b[1],R],[S[0],S[1],R],[S[0],S[1],P],[b[0],b[1],P]],C,H,[[R-e,T],[R-e,N],[P-e,N],[P-e,T]]);if(F){B([-Ce,u],[Ce,u],[0,1,0],2,-Ce,Ce);for(let b of[-1,1])B([b*Ce,u],[b*Ce,f],[-b,0,0],0,0,f-u);return}B([-h,u],[h,u],[0,1,0],2,-h,h);for(let b of[-1,1])B([b*h,u],[b*h,f-.07],[-b,0,0],7,0,.3),B([b*h,f-.07],[b*(h+.07),f],[-b*.7,.7,0],7,.3,.4),B([b*(h+.07),f],[b*Ce,f],[0,1,0],2,.4,.4+Ce-h-.07)},x=e+.6,E=n-.6,w=Math.ceil((E-x)/2.5),A=R=>x+(E-x)*R/w;for(let R=0;R<w;R++)m(Ce,A(R),A(R+1),0),d(A(R),A(R+1),R<go||R>=w-go),R%11===10&&(yield),R===w>>1&&(o(r.geometry(),i.lining,s,{cast:!0,name:"tunnel-lining"}),r.reset(),yield);let _=0,v=()=>Zt(++_,29,s&65535);for(let R of[-1,1]){for(let P=A(go)+.05,F=0;P<A(w-go)-.4;F++){let B=.55+v()*.75,b=Math.min(A(w-go)-.03,P+B),S=h+.09+v()*.07,C=Ce-.12-v()*v()*.5,H=.018+v()*.045,T=(v()-.5)*.024,N=(F*2+(R>0?1:0))*10+1,Z=(X,Y,K)=>[R*X,f+H+K,Y],k=P+.016,G=b-.016;l([Z(S,k,T),Z(C,k,-T),Z(C,G,-T*.4),Z(S,G,T*.6)],[0,1,0],7,[[k-e,N],[k-e,N+1.6],[G-e,N+1.6],[G-e,N]]);for(let[X,Y,K]of[[[S,k,T],[S,G,T*.6],[-R,.4,0]],[[C,G,-T*.4],[C,k,-T],[R,.4,0]],[[C,k,-T],[S,k,T],[0,.4,-1]],[[S,G,T*.6],[C,G,-T*.4],[0,.4,1]]])l([[R*X[0],f,X[1]],[R*Y[0],f,Y[1]],[R*Y[0],f+H+Y[2],Y[1]],[R*X[0],f+H+X[2],X[1]]],K,7,[[X[1]-e,N],[Y[1]-e,N],[Y[1]-e,N+.1],[X[1]-e,N+.1]]);P=b,F%90===89&&(yield)}yield}for(let[R,P]of[[e-p,x],[E,n+p]])d(R,P,!0);for(let[R,P]of[[A(go),-1],[A(w-go),1]])for(let F of[-1,1])l([[F*h,u,R],[F*Ce,u,R],[F*Ce,f-.07,R],[F*h,f-.07,R]],[0,0,P],4,[[h,0],[Ce,0],[Ce,.3],[h,.3]]),l([[F*h,f-.07,R],[F*Ce,f-.07,R],[F*Ce,f,R],[F*(h+.07),f,R]],[0,0,P],4,[[h,.3],[Ce,.3],[Ce,.37],[h,.37]]);yield;let M=Ce-.15,L=.36,I=.17;for(let R=e+7,P=0;R<n-F_;R+=12,P++){P%4===3&&(yield);let F=g(Ce),B=g(M),b=0;for(let S=0;S<B.length-1;S++){let C=Math.hypot(B[S+1][0]-B[S][0],B[S+1][1]-B[S][1]),H=(T,N,Z,k,G)=>{let X=[S,S+1].map(Y=>{let[K,nt]=y(B[Y][0],B[Y][1]),st=Math.hypot(I,G);return G?[K*I/st,nt*I/st,G/st]:[K,nt,0]});l([[T[S][0],T[S][1],N],[T[S+1][0],T[S+1][1],N],[Z[S+1][0],Z[S+1][1],k],[Z[S][0],Z[S][1],k]],[X[0],X[1],X[1],X[0]],1,[[N-e,b],[N-e,b+C],[k-e,b+C],[k-e,b]])};H(F,R-L,B,R-L+I,-(Ce-M)),H(B,R-L+I,B,R+L-I,0),H(B,R+L-I,F,R+L,Ce-M),b+=C}}yield;let z=1;for(let R=e+13;R<n-9;R+=18){z=-z;let P=z*(Ce-.012),F=[-z,0,0],B=[[-.8,f],[-.8,1.35],[-.62,1.75],[-.32,2],[0,2.1],[.32,2],[.62,1.75],[.8,1.35],[.8,f]];r.set("aPart",4),r.poly(B.map(([b,S])=>a(P,S,R+b)),F,B.map(([b,S])=>[R+b-e,S]),B.map(([b,S])=>({...c(P,S,R+b),aPart:[4]})));for(let b=0;b<B.length-1;b++){let[S,C]=B[b],[H,T]=B[b+1],N=1.22,Z=G=>G>0?G*1+(G>1.2?.2:0):G,k=z*(Ce-.07);l([[k,C,R+S],[k,T,R+H],[k,Z(T),R+H*N],[k,Z(C),R+S*N]],F,6),l([[k,C,R+S],[k,T,R+H],[P,T,R+H],[P,C,R+S]],[0,-1,0],6)}}yield;let U=[[-1,1.02,.05],[-1,1.26,.035],[1,.86,.06],[1,3.85,.03]];for(let[R,P,F]of U){let B=R*(Ce-.22);for(let b=e+1.2;b<n-1.2;b+=3){let S=Math.min(n-1.2,b+3);l([[B-R*F,P-F,b],[B-R*F,P+F,b],[B-R*F,P+F,S],[B-R*F,P-F,S]],[-R,0,0],3),l([[B-R*F,P+F,b],[B+R*F,P+F,b],[B+R*F,P+F,S],[B-R*F,P+F,S]],[0,1,0],3),l([[B-R*F,P-F,b],[B+R*F,P-F,b],[B+R*F,P-F,S],[B-R*F,P-F,S]],[0,-1,0],3),l([[R*Ce,P-.03,b],[B-R*F,P-.03,b],[B-R*F,P+.03,b],[R*Ce,P+.03,b]],[0,0,1],3)}}yield;for(let R=0;;R++){let P=e+18+36*R;if(P>n-5)break;let F=R%2?1:-1;if(F<0&&n-P<z_)continue;let B=F*4.72,b=(S,C,H,T,N,Z,k)=>{for(let[G,X]of[[N,-1],[Z,1]])l([[S,H,G],[C,H,G],[C,T,G],[S,T,G]],[0,0,X],k);l([[S,H,N],[S,H,Z],[S,T,Z],[S,T,N]],[-1,0,0],k),l([[C,H,N],[C,H,Z],[C,T,Z],[C,T,N]],[1,0,0],k),l([[S,T,N],[C,T,N],[C,T,Z],[S,T,Z]],[0,1,0],3),l([[S,H,N],[C,H,N],[C,H,Z],[S,H,Z]],[0,-1,0],3)};b(B-.052,B+.052,2.47,2.65,P-.052,P+.052,5),b(B-.1,B+.1,2.65,2.72,P-.1,P+.1,3),b(B-.075,B+.075,2.41,2.47,P-.075,P+.075,3);for(let S of[-.062,.062])for(let C of[-.062,.062])b(B+S-.007,B+S+.007,2.47,2.65,P+C-.007,P+C+.007,3);b(B-.064,B+.064,2.555,2.568,P-.064,P+.064,3),b(Math.min(B,F*Ce),Math.max(B,F*Ce),2.74,2.79,P-.02,P+.02,3)}yield,o(r.geometry(),i.lining,s,{cast:!0,name:"tunnel-lining"});let V=new Ge({aLine:4,aPart:1}),O=[[Ce,u],...g(Ce).slice(3,-3),[-Ce,u]],D=e+9;V.poly(O.map(([R,P])=>a(R,P,D)),[0,0,1],O,O.map(([R,P])=>({aLine:[120,120,R,P],aPart:[2]}))),o(V.geometry(),i.lining,s,{cast:!1,receive:!1,name:"tunnel-end"})}var ru=Math.PI/180,vo=4936543,um=4863270,hm=15328470,xo=13187612,Ki=(i,t,e,n)=>({front:ii(i,0,t+n/2,0),back:ii(i,0,t-n/2,Math.PI),right:ii(i+e/2,0,t,Math.PI/2),left:ii(i-e/2,0,t,-Math.PI/2)});function lr(i,{cx:t=0,cz:e=0,hx:n,hz:s,tx:o,tz:r=.12,y0:a,rise:c,lift:l=.45,gable:u=0,kind:f=yt.SLATE,colour:h=vo,mode:p=0,rows:g=4,cols:y=6,thick:m=.2,ridge:d=!0,wall:x=hm,trim:E=3882823,under:w=5981748}){let A=U=>u?U<u?n+(o-n)*(U/u):o:n+(o-n)*U,_=U=>s+(r-s)*U,v=(U,V)=>a+c*(U*.7+U*U*.3)+l*Math.pow(Math.abs(V),3.2)*(1-U)*(1-U),M=(U,V,O)=>U<2?[t+V*A(O),v(O,V),e+(U?-1:1)*_(O)]:[t+(U===3?-1:1)*A(O),v(O,V),e+V*_(O)],L=[];for(let U=0;U<=g;U++)L.push(U/g);if(u){let U=1;for(;U<g-1&&L[U]<u-.01;)U++;L[U]=u}let I=(U,V,O)=>{let D=[V[0]-U[0],V[1]-U[1],V[2]-U[2]],R=[O[0]-U[0],O[1]-U[1],O[2]-U[2]],P=[D[1]*R[2]-D[2]*R[1],D[2]*R[0]-D[0]*R[2],D[0]*R[1]-D[1]*R[0]],F=(Math.hypot(...P)||1)*(P[1]<0?-1:1);return P.map(B=>B/F)},z=Math.hypot(c,s-r);for(let U=0;U<4;U++){wt(i,f,h,{mode:p});let V=[[0,0,1],[0,0,-1],[1,0,0],[-1,0,0]][U],O=U<2?y:Math.max(2,Math.round(y*s/n));for(let D=0;D<g&&!(u&&U>1&&L[D]>=u-.001);D++)for(let R=0;R<O;R++){let P=R/O*2-1,F=(R+1)/O*2-1,B=[M(U,P,L[D]),M(U,F,L[D]),M(U,F,L[D+1]),M(U,P,L[D+1])],b=U<2?0:2,S=B.map((C,H)=>[C[b],(H<2?L[D]:L[D+1])*z]);i.quad(B[0],B[1],B[2],B[3],I(B[0],B[1],Math.abs(B[2][0]-B[1][0])+Math.abs(B[2][2]-B[1][2])>.02?B[2]:B[3]),S)}for(let D=0;D<O;D++){let R=D/O*2-1,P=(D+1)/O*2-1,F=M(U,R,0),B=M(U,P,0),b=[F[0],F[1]-m,F[2]],S=[B[0],B[1]-m,B[2]];wt(i,yt.PAINT,E),i.quad(b,S,B,F,V);let C=H=>[t+(H[0]-t)*.62,a+c*.1,e+(H[2]-e)*.62];wt(i,yt.TIMBER,w),i.quad(b,S,C(B),C(F),[V[0]*-.2,-.98,V[2]*-.2])}}if(u){wt(i,yt.PLASTER,x);for(let U of[-1,1]){let V=t+U*(o-.35),O=v(u,0)+.05,D=_(u)*.86;i.poly([[V,O,e-D],[V,O,e+D],[V,v(1,0)-.2,e]],[U,0,0]),wt(i,yt.TIMBER,3352091);for(let R of[-1,1])i.beam([t+U*o,O+.02,e+R*_(u)],[t+U*o,v(1,0)+.04,e],.12,.26);wt(i,yt.PLASTER,x)}}if(d){wt(i,yt.LEAD,E),i.box(t-o-.12,v(1,0)-.06,e-.17,t+o+.12,v(1,0)+.34,e+.17);for(let U of[-1,1])i.frustum(t+U*(o+.06),v(1,0)+.26,e,.26,.42,.14,.1,.42);for(let U of[-1,1])for(let V of[-1,1]){let O=R=>[t+U*A(R),v(R,1)+.07,e+V*_(R)],D=u||1;for(let R=0;R<3;R++)i.beam(O(R/3*D),O((R+1)/3*D),.2,.17)}}return v(1,0)}function Ue(i,t,e,n,s,o,{id:r=1,panes:a=Math.max(2,Math.round(s/.85)),rows:c=3,wood:l=3811612,slats:u=!1}={}){wt(i,yt.GLASS,13616296,{id:r}),ds(i,t,e-s/2,n,e+s/2,n+o,.03),wt(i,yt.TIMBER,l);let f=(h,p,g,y,m=.08)=>xn(i,t,h,p,g,y,.02,m);f(e-s/2-.09,n-.09,e+s/2+.09,n,.14),f(e-s/2-.09,n+o,e+s/2+.09,n+o+.11,.14);for(let h=0;h<=a;h++){let p=e-s/2+s*h/a;f(p-.04,n,p+.04,n+o,.1)}if(u){let h=Math.round(s/.16);for(let p=1;p<h;p++){let g=e-s/2+s*p/h;f(g-.02,n,g+.02,n+o,.075)}}else for(let h=1;h<c;h++){let p=n+o*h/c;f(e-s/2,p-.018,e+s/2,p+.018,.065)}}function ps(i,t,e,n,s,o,r=um){wt(i,yt.TIMBER,r);for(let a=0;a<=o;a++){let c=-e/2+e*a/o;xn(i,t,Math.max(-e/2,c-.09),n,Math.min(e/2,c+.09),s,0,.05)}for(let a of[n,s-.18])xn(i,t,-e/2,a,e/2,a+.18,0,.06)}var hr=(i,t,e,n=0,s=0)=>{wt(i,yt.STONE,9078398),i.box(n-t/2-.15,-1.15,s-e/2-.15,n+t/2+.15,.28,s+e/2+.15,{bottom:!0})};function q_(i){hr(i,8.2,6),wt(i,yt.TIMBER,5060650),Wn(i,0,0,8.2,6,0,1.25),wt(i,yt.PLASTER,hm,{mode:1}),Wn(i,0,0,8.2,6,1.25,3.1),Wn(i,0,-.35,7,4.9,3.1,5.7);let n=Ki(0,0,8.2,6),s=Ki(0,-.35,7,4.9);for(let o of["front","back"])ps(i,n[o],8.2,.2,3.1,5);for(let o of["left","right"])ps(i,n[o],6,.2,3.1,3);Ue(i,n.front,-1.7,.35,3.3,2,{id:1}),Ue(i,n.front,2.2,.15,1.8,2.2,{id:2,slats:!0}),Ue(i,n.back,1.2,.9,2.4,1.3,{id:3}),Ue(i,n.right,.6,.9,1.8,1.3,{id:4}),Ue(i,s.front,-1.5,3.95,2.6,1.15,{id:5,rows:2}),Ue(i,s.front,1.8,3.95,1.8,1.15,{id:6,rows:2}),Ue(i,s.back,0,3.95,2.8,1.1,{id:7,rows:2}),Ue(i,s.left,0,3.95,1.5,1.1,{id:8,rows:2}),lr(i,{hx:8.2/2+.8,hz:6/2+.8,tx:3.5,tz:2.45,cz:0,y0:2.95,rise:.75,lift:.16,rows:1,cols:4,mode:3,ridge:!1}),lr(i,{cz:-.35,hx:4.45,hz:3.4,tx:2.6,y0:5.55,rise:1.95,lift:.28,gable:.42,rows:3,cols:4,mode:3})}function Y_(i){hr(i,10,6.2),wt(i,yt.PLASTER,13481098,{mode:1}),Wn(i,0,0,10,6.2,0,3);let n=Ki(0,0,10,6.2);for(let s of["front","back"])ps(i,n[s],10,.2,3,6);for(let s of["left","right"])ps(i,n[s],6.2,.2,3,3);for(let[s,o]of[[-3.3,1],[0,2],[3.3,3]])Ue(i,n.front,s,.5,2.8,1.95,{id:o});Ue(i,n.back,-2,1.1,2,1.1,{id:4}),Ue(i,n.right,0,1,1.8,1.2,{id:5}),wt(i,yt.TIMBER,8019008),i.box(-10/2,.3,6.2/2,10/2,.44,6.2/2+1.05,{bottom:!1});for(let s=0;s<=5;s++)i.box(-10/2+s*2-.06,-.7,6.2/2+.9,-10/2+s*2+.06,2.75,6.2/2+1.02);lr(i,{hx:10/2+1.1,hz:6.2/2+1.25,tx:3.6,y0:2.75,rise:2.7,lift:.4,gable:.5,rows:4,cols:5,mode:3})}function Z_(i){hr(i,6,4.8),wt(i,yt.PLASTER,15855334),Wn(i,0,0,6,4.8,1.7,5),wt(i,yt.SLATE,3422528),Wn(i,0,0,6+.12,4.8+.12,0,1.7);let s=Ki(0,0,6,4.8);wt(i,yt.PLASTER,15855334),xn(i,s.front,-1,.1,1,2.75,0,.22),wt(i,yt.TIMBER,2826265),xn(i,s.front,-.72,.1,.72,2.45,.2,.25);for(let[o,r]of[[s.front,1],[s.back,2],[s.right,3],[s.left,4]])wt(i,yt.PLASTER,15855334),xn(i,o,-.6,3.35,.6,4.45,0,.16),Ue(i,ii(o(0,0,.16)[0],0,o(0,0,.16)[2],o.yaw),0,3.5,.75,.75,{id:r,panes:3,rows:1});ga(i,{cx:0,cz:0,sx:6,sz:4.8,eaves:5,pitch:30*ru,over:.65,verge:.5,colour:vo,mode:3,gable:{kind:yt.PLASTER,colour:15855334},barge:15657696,ridge:3882823,gutter:!1}),Yl(i,[-1.5,3.1,4.8/2],[1.5,3.1,4.8/2],[1.5,2.8,4.8/2+1],[-1.5,2.8,4.8/2+1],{colour:vo})}function $_(i){hr(i,6.4,8.6),wt(i,yt.TIMBER,4140321),Wn(i,0,0,6.4,8.6,0,3),wt(i,yt.PLASTER,14272416,{mode:1}),Wn(i,0,-.6,6.4,8.6-1.2,3,5.2);let n=Ki(0,0,6.4,8.6),s=Ki(0,-.6,6.4,8.6-1.2);Ue(i,n.front,-1.1,.5,3.4,1.9,{id:1,slats:!0}),Ue(i,n.front,2.1,.1,1.4,2.3,{id:2,rows:2}),wt(i,yt.PAINT,2373214);for(let o=0;o<3;o++)ds(i,n.front,1.42+o*.47,1.65,1.84+o*.47,2.45,.24);ps(i,s.front,6.4,3.1,5.2,4),Ue(i,s.front,0,3.9,4.4,.85,{id:3,slats:!0});for(let o of[n.left,n.right])Ue(i,o,1.2,1,1.8,1.2,{id:4});Ue(i,n.back,0,.9,2.6,1.4,{id:5}),Yl(i,[-6.4/2-.25,3.35,8.6/2-1.25],[6.4/2+.25,3.35,8.6/2-1.25],[6.4/2+.25,2.7,8.6/2+.95],[-6.4/2-.25,2.7,8.6/2+.95],{colour:vo}),ga(i,{cx:0,cz:-.6,sx:6.4,sz:8.6-1.2,eaves:5.2,pitch:25*ru,over:.85,verge:.35,colour:vo,mode:3,gable:{kind:yt.PLASTER,colour:14272416,mode:1},barge:3352348,ridge:3882823,gutter:!1})}function K_(i){hr(i,11,7.6),wt(i,yt.TIMBER,5718319),Wn(i,0,0,11,7.6,0,2.5);let s=Ki(0,0,11,7.6);for(let o of[-3.6,0,3.6])Ue(i,s.front,o,.45,2.9,1.7,{id:2+o});Ue(i,s.back,1.5,.8,2.6,1.2,{id:9});for(let o of[s.left,s.right])Ue(i,o,0,.5,3.2,1.6,{id:10});ga(i,{cx:0,cz:0,sx:11,sz:7.6,eaves:2.5,pitch:57*ru,over:.75,verge:.55,kind:yt.STRAW,colour:8350540,mode:0,gable:{kind:yt.TIMBER,colour:5915698},barge:6048822,ridge:5917236,gutter:!1});for(let[o,r]of[[s.left,20],[s.right,24]])Ue(i,o,0,3,3.6,.95,{id:r,rows:2}),Ue(i,o,0,4.9,1.7,.85,{id:r+1,rows:2})}function J_(i){hr(i,9,5.4),wt(i,yt.TIMBER,5915957),Wn(i,0,0,9,5.4,0,3.3);let s=Ki(0,0,9,5.4);wt(i,yt.TIMBER,2891800),ds(i,s.front,-2.2,.1,1.2,2.6,.05),Ue(i,s.front,3,1.4,1.3,.9,{id:1}),wt(i,yt.TIMBER,7033402),i.beam([-4.2,1.9,3.5],[4.2,1.9,3.5],.1);for(let o of[-4.1,0,4.1])i.beam([o,-.6,3.5],[o,2.05,3.5],.1);wt(i,yt.STRAW,13215317);for(let o=0;o<17;o++)i.frustum(-4+o*.5,.85,3.5,.44,.62,.3,.16,1.14,{bottom:!0});ga(i,{cx:0,cz:0,sx:9,sz:5.4,eaves:3.3,pitch:28*ru,over:.8,verge:.5,colour:5857387,mode:3,gable:{kind:yt.PLASTER,colour:14208954},barge:3878176,ridge:3882823,gutter:!1})}var fm=6;function dm(){return[q_,Y_,Z_,$_,K_,J_].map(i=>{let t=Oe();return i(t),t.geometry()})}function*pm(i){wt(i,yt.STONE,10130827),i.frustum(0,-1.2,0,11.6,11.6,10.6,10.6,2.1);let t=.9;for(let e=0;e<5;e++){let n=3.15-e*.12,s=6.2-e*.62,o=Ki(0,0,s,s);wt(i,yt.PLASTER,15657178),Wn(i,0,0,s,s,t,t+n);let r=e*5+1;for(let h of Object.values(o)){wt(i,yt.PAINT,xo);for(let p of[-.5,-.17,.17,.5])xn(i,h,p*s-.12,t,p*s+.12,t+n,0,.1);xn(i,h,-s/2,t+n-.45,s/2,t+n-.2,0,.12),xn(i,h,-s/2,t,s/2,t+.2,0,.12),Ue(i,h,0,t+.35,s*.26,n-1.05,{id:r++,wood:3099194,panes:2}),wt(i,yt.PAINT,3103302);for(let p of[-.335,.335])for(let g=-2;g<=2;g++)xn(i,h,p*s+g*.17-.035,t+.6,p*s+g*.17+.035,t+n-.7,0,.05);if(e){wt(i,yt.PAINT,xo);let p=s/2+.55;for(let g of[.42,.78])xn(i,h,-p,t+g,p,t+g+.07,.5,.57);for(let g=0;g<=6;g++){let y=-p+2*p*g/6;xn(i,h,y-.035,t,y+.035,t+.85,.5,.57)}}wt(i,yt.TIMBER,9058852);for(let p=0;p<=7;p++){let g=-s/2+s*p/7;xn(i,h,g-.1,t+n-.2,g+.1,t+n+.12,0,.8)}}let a=e===4,c=2-e*.08;lr(i,{hx:s/2+c,hz:s/2+c,tx:a?.35:s/2-.32,tz:a?.35:s/2-.32,y0:t+n-.02,rise:a?2.1:1.05,lift:.62,rows:a?4:2,cols:6,colour:4541785,ridge:!1,under:10241064,trim:5387050}),wt(i,yt.LEAD,3882823);let l=t+n+(a?2.05:1),u=a?.35:s/2-.32,f=s/2+c;for(let h of[-1,1])for(let p of[-1,1])i.beam([h*f,t+n+.68,p*f],[h*(f+u)/2,t+n+(l-t-n)*.47+.16,p*(f+u)/2],.2),i.beam([h*(f+u)/2,t+n+(l-t-n)*.47+.16,p*(f+u)/2],[h*u,l+.08,p*u],.2);t+=n+(a?2:.95),yield}wt(i,yt.RUST,9075272),i.cube(0,t+.25,0,.9,.6,.9),i.cylinder(0,t+.5,0,.42,.3,.35,8),i.beam([0,t,0],[0,t+8.6,0],.14);for(let e=0;e<9;e++)i.cylinder(0,t+1.3+e*.58,0,.56-e*.025,.56-e*.025,.09,10,{capBottom:!0});i.cylinder(0,t+6.9,0,.1,.34,.5,6),i.cylinder(0,t+8.3,0,.16,.02,.5,6)}function ur(i,t,e=-1.5){let n=t/6,s=2.05*n;for(let a of[-1,1]){wt(i,yt.PAINT,xo);let c=a*(s+.22*n),l=a*s;i.cylinder(c,e,0,.31*n,.3*n,-e+.1,12,{cap:!1});for(let u=0;u<4;u++){let f=u/4,h=(u+1)/4,p=c+(l-c)*((f+h)/2);i.cylinder(p,.1+f*(t*.84),0,(.3-f*.06)*n,(.3-h*.06)*n,t*.21,12,{cap:!1})}wt(i,yt.PAINT,1841692),i.cylinder(c,0,0,.38*n,.36*n,.62*n,12)}wt(i,yt.PAINT,xo),i.box(-2.75*n,t*.665,-.13*n,2.75*n,t*.725,.13*n);for(let a of[-1,1])i.cube(a*(s+.28*n),t*.695,0,.12*n,.5*n,.4*n);i.box(-.17*n,t*.725,-.12*n,.17*n,t*.85,.12*n);let o=a=>[a*3.25*n,t*.87+Math.pow(Math.abs(a),2.4)*.34*n,0],r=8;for(let a=0;a<r;a++){let c=o(a/r*2-1),l=o((a+1)/r*2-1),u=(f,h)=>[f[0],f[1]+h,0];wt(i,yt.PAINT,xo),i.beam(c,l,.36*n,.3*n),wt(i,yt.PAINT,2434604),i.beam(u(c,.28*n),u(l,.28*n),.52*n,.25*n)}wt(i,yt.PAINT,2434604),i.cube(0,t*.79,.16*n,.62*n,.86*n,.07*n),wt(i,yt.PAINT,13214282),i.cube(0,t*.79,.2*n,.44*n,.66*n,.03*n)}function Ea(i,t,e,n,s=1){wt(i,yt.STONE,10262670),i.cylinder(t,e-.4,n,.42*s,.36*s,.4+.22*s,6,{smooth:!1}),i.cylinder(t,e+.2*s,n,.17*s,.14*s,.95*s,8),i.cylinder(t,e+1.13*s,n,.17*s,.38*s,.17*s,6,{smooth:!1}),wt(i,yt.LAMP,14272412),i.cube(t,e+1.48*s,n,.34*s,.34*s,.34*s),wt(i,yt.STONE,10262670);for(let r of[-1,1])for(let a of[-1,1])i.cube(t+r*.17*s,e+1.48*s,n+a*.17*s,.09*s,.37*s,.09*s);i.cylinder(t,e+1.65*s,n,.52*s,.12*s,.28*s,6,{smooth:!1,capBottom:!0}),i.cylinder(t,e+1.92*s,n,.12*s,.03*s,.22*s,6)}function u0(i){wt(i,yt.STONE,9407362),i.box(-2.3,-1.3,-2,2.3,.35,2.4,{bottom:!0});for(let e=0;e<3;e++)i.box(-.9,-.8,2.4+e*.35,.9,.23-e*.14,2.75+e*.35,{bottom:!0});wt(i,yt.PLASTER,15722971),Wn(i,0,-.3,2.8,2.4,.7,2.7);let t=Ki(0,-.3,2.8,2.4);for(let e of Object.values(t))ps(i,e,e===t.left||e===t.right?2.4:2.8,.7,2.7,2,xo);Ue(i,t.front,0,.95,1.5,1.35,{id:1,slats:!0}),wt(i,yt.PAINT,xo),i.box(-1.8,.55,-1.85,1.8,.7,1.75);for(let e of[-1,1])i.box(e*1.55-.09,.3,1.5,e*1.55+.09,2.65,1.68);wt(i,yt.STRAW,13480820),i.beam([-1.5,2.45,1.72],[1.5,2.45,1.72],.17),wt(i,yt.WHITE,16052712);for(let e of[-.9,-.3,.3,.9])i.box(e-.07,1.95,1.7,e+.07,2.4,1.73);lr(i,{cz:.1,hx:2.35,hz:2.5,tx:1.75,y0:2.6,rise:1.6,lift:.3,gable:.4,rows:4,cols:4,colour:5982778,wall:15722971})}function*h0({helpers:i,materials:t},e,n){let{track:s,terrain:o}=i,r=o.features(e),a=(u,f)=>{let h=s.X(f)+u;return[h,o.height(h,f,!1)]},c=Oe();if(e.type==="lake"){let u=null;for(let g=.86;g>.2&&!u;g-=.06){let y=r.cx-r.side*r.rx*g,m=r.cz+12,d=o.height(y,m,!1);d<r.level-.9&&(u=[y,m,d])}if(!u)return;let[f,h,p]=u;wn(c,-.1),c.at(f,r.level,h-e.zc,Math.PI/2),ur(c,13.5,p-r.level-1),c.pop(),yield,n(c.geometry(),t.built,e.zc,{cast:!0,name:"torii"});return}let l=u=>{let f=Math.sin(e.seed*1e-4+u*78.233)*43758.5453;return f-Math.floor(f)};for(let u=0;u<14;u++){let f=e.z0+(.15+.7*l(u))*(e.z1-e.z0),h=l(u+40)<.5?-1:1,p=15+l(u+80)*8;if(f<2200)continue;let g=o.lineStateAt(f);if(g.tunnel||g.bridge||o.townInfluence(s.X(f)+h*30,f))continue;let y=[];for(let x=0;x<9;x++)y.push(a(h*(p+x*2.6),f));let m=a(h*(p+28),f),d=[...y,m].map(x=>x[1]);if(!(Math.max(...d)-Math.min(...d)>3||Math.abs(d[0]-s.Y(f))>3.5)&&![...y,m].some(([x,E])=>{let w=o.waterLevelAt(x,f);return w!==null&&E<w+.4})){wn(c,i.horizonTan(m[0],m[1]+2,f)),wt(c,yt.GRAVEL,11775136);for(let x=0;x<9;x++){let[E,w]=y[x],[A,_]=x<8?y[x+1]:m;c.quad([E,w+.1,f-1.1-e.zc],[E,w+.1,f+1.1-e.zc],[A,_+.1,f+1.1-e.zc],[A,_+.1,f-1.1-e.zc],[0,1,0])}y.forEach(([x,E],w)=>{if(c.at(x,E,f-e.zc,Math.PI/2),ur(c,w?3.6:5.6,-1),c.pop(),w%3===0)for(let A of[-1,1])Ea(c,x-h*1.2,E,f+A*2.5-e.zc,.95)}),yield,c.at(m[0],m[1],f-e.zc,h>0?-Math.PI/2:Math.PI/2),u0(c),c.pop(),yield,n(c.geometry(),t.built,e.zc,{cast:!0,name:"shrine"});return}}}function*mm(i){wt(i,yt.STONE,9276036),i.box(-3.75-.1,-2.1,-21/2-.1,3.75+.1,.3,21/2+.1,{bottom:!0}),wt(i,yt.PLASTER,15723229),Wn(i,0,0,3.75*2,21,0,3.7);let s=ii(-3.75,0,0,-Math.PI/2),o=ii(3.75,0,0,Math.PI/2),r=[ii(0,0,21/2,0),ii(0,0,-21/2,Math.PI)];ps(i,s,21,.15,3.7,10),ps(i,o,21,.15,3.7,10);for(let h of r)ps(i,h,3.75*2,.15,3.7,4);let a=1;for(let h of[-8.4,-5.9,5.9,8.4])Ue(i,s,h,.8,1.9,1.9,{id:a++}),Ue(i,o,h,.8,1.9,1.9,{id:a++});for(let h of r)for(let p of[-1.9,1.9])Ue(i,h,p,.8,1.7,1.8,{id:a++});for(let h of[s,o]){wt(i,yt.LAMP,15258532),ds(i,h,-2.5,.05,2.5,2.75,.06),wt(i,yt.TIMBER,um);for(let p of[-2.6,-.85,.85,2.6])xn(i,h,p-.1,0,p+.1,2.95,0,.16);xn(i,h,-2.75,2.8,2.75,3.05,0,.2),wt(i,yt.PAINT,2242154);for(let p=0;p<6;p++)ds(i,h,-2.45+p*.83,1.85,-1.7+p*.83,2.75,.19);wt(i,yt.WHITE,15920866);for(let p of[-1.66,0,1.66])ds(i,h,p-.14,2.16,p+.14,2.44,.2)}yield,i.at(0,0,0,Math.PI/2),lr(i,{hx:21/2+1.2,hz:3.75+1.1,tx:7.6,y0:3.7-.05,rise:3.1,lift:.5,gable:.48,rows:5,cols:10,colour:vo}),i.pop(),yield;let c=-8.1,l=3.72,u=3.2;Yl(i,[-3.75-1,l-.1,-21/2],[-3.75-1,l-.1,21/2],[c,u,21/2],[c,u,-21/2],{colour:vo,mode:0}),wt(i,yt.TIMBER,6112304);let f=[];for(let h=-10;h<=10.01;h+=4){i.box(-7.62,0,h-.11,-7.4,u+.05,h+.11),i.beam([c+.1,u-.02,h],[-3.75,l-.2,h],.14,.2);for(let p of[-1,1])i.beam([-7.5,u-.75,h],[-7.5,u-.05,h+p*.75],.09)}i.beam([-7.5,u-.02,-10.3],[-7.5,u-.02,10.3],.16,.2);for(let h of[-8,-4,0,4,8])wt(i,yt.IRON,1776411),i.beam([-6.3,3.4,h],[-6.3,2.95,h],.02),wt(i,yt.SIGNAL,14176300),i.cylinder(-6.3,2.4,h,.13,.24,.14,10),i.cylinder(-6.3,2.54,h,.24,.24,.24,10),i.cylinder(-6.3,2.78,h,.24,.13,.14,10),wt(i,yt.IRON,1513242),i.cylinder(-6.3,2.92,h,.12,.12,.05,8),i.cylinder(-6.3,2.35,h,.12,.12,.05,8),h%8===0&&f.push([-6.3,2.6,h]);return[[4.35,12134948],[3.35,15330543],[-3.6,2843309]].forEach(([h,p])=>{let g=ii(-4.55,0,h,-Math.PI/2);wt(i,yt.PAINT,p),i.box(-3.75-.8,.05,h-.45,-3.75-.12,1.88,h+.45),wt(i,yt.SIGNAL,14674674),ds(i,g,-.38,.95,.38,1.76,.012);for(let y=0;y<3;y++)for(let m=0;m<6;m++)wt(i,yt.PAINT,[2914878,13121323,14722348,3825582,7029543,14277074][(m*5+y*2)%6]),i.cylinder(-3.75-.84,1+y*.25,h-.31+m*.125,.035,.035,.16,6);wt(i,yt.IRON,2303274),ds(i,g,-.3,.25,.3,.5,.012)}),f}var j_=.92;function au(i,t,e,n,s=3.1){wt(i,yt.TIMBER,3023129),i.box(t-.07,e-.4,n-.07,t+.07,e+s+.02,n+.07),i.cube(t,e+s,n,.46,.05,.46),wt(i,yt.LAMP,14996134),i.frustum(t,e+s+.03,n,.3,.3,.38,.38,.46),wt(i,yt.TIMBER,3023129);for(let o of[-1,1])for(let r of[-1,1])i.beam([t+o*.155,e+s+.02,n+r*.155],[t+o*.195,e+s+.5,n+r*.195],.035);i.frustum(t,e+s+.49,n,.66,.66,.1,.1,.2)}function Q_(i){wt(i,yt.IRON,1845794);for(let t of[-.82,.82])i.beam([-.22,0,t],[-.26,.92,t],.07,.05),i.beam([.27,0,t],[.23,.62,t],.06,.05),i.beam([-.24,.42,t],[.27,.42,t],.06,.05),i.beam([-.22,.64,t],[.25,.62,t],.075,.06);wt(i,yt.TIMBER,9067060);for(let t of[-.14,.03,.2])i.cube(t,.455,0,.14,.035,1.82);for(let[t,e]of[[-.245,.66],[-.262,.8]])i.cube(t,e,0,.032,.115,1.82)}function tM(i,t,e,n,{clear:s=!0,height:o=5.6}={}){wt(i,yt.STONE,10855326),i.cube(t,e-.1,n,.6,1,.6),wt(i,yt.IRON,9277846),i.cylinder(t,e,n,.09,.075,o,8),wt(i,yt.IRON,1381914),i.box(t-.3,e+o-1.5,n-.16,t+.3,e+o+.2,n-.1),i.box(t-.15,e+o-1.35,n-.3,t+.15,e+o+.05,n-.12),[[-.17,2348154,s],[-.65,15245344,!1],[-1.13,15739416,!s]].forEach(([r,a,c])=>{wt(i,c?yt.SIGNAL:yt.IRON,c?a:1710620),i.box(t-.1,e+o+r-.1,n-.33,t+.1,e+o+r+.1,n-.3)})}function eM(i,t,e,n,s){let o=n-.35;for(let r=0;r<9;r++)wt(i,yt.PAINT,r%2?1776413:15251488),i.box(t-.1,e-.4+r*.36,o-.1,t+.1,e-.04+r*.36,o+.1);wt(i,yt.IRON,1513498),i.box(t-.12,e+2.05,o-.5,t+.12,e+2.4,o+.5),wt(i,yt.SIGNAL,9180176);for(let r of[-1,1])for(let a of[-1,1])i.box(t+a*.13-.01,e+2.12,o+r*.3-.1,t+a*.13+.01,e+2.32,o+r*.3+.1);for(let r=0;r<10;r++)wt(i,yt.PAINT,r%2?1776413:15251488),i.beam([t,e+.9+r*.5,s+.4+r*.05],[t,e+1.4+r*.5,s+.45+r*.05],.07);wt(i,yt.IRON,3816770),i.box(t-.18,e-.4,s+.22,t+.18,e+1,s+.58)}function*gm({helpers:i,materials:t,signs:e},n,s,o,r,a){let{track:c,terrain:l}=i,u=n.station,f=u.side,h=u.zc,p=c.Y(h),g=T=>c.X(T),y=(T,N,Z)=>[g(Z)+T,c.Y(Z)+N,Z-s],m=(T,N)=>l.height(g(N)+T,N)-c.Y(N),d=i.horizonTan(g(h),p+4,h),x=Oe();wn(x,d);let E=u.building.z,w=u.platformLen/2,A=h-w,_=h+w,v=u.platformInner,M=u.platformOuter,L=j_,I=(T,N,Z,k,G,X,Y,K=1)=>{let nt=Math.max(1,Math.ceil((N-T)/4));for(let st=0;st<nt;st++){let rt=T+(N-T)*st/nt,Q=T+(N-T)*(st+1)/nt,j=[y(f*Z,G,rt),y(f*Z,G,Q),y(f*k,X,Q),y(f*k,X,rt)],tt=Math.abs(Y[1])>.7?[[rt*K,Z],[Q*K,Z],[Q*K,k],[rt*K,k]]:[[rt,G],[Q,G],[Q,X],[rt,X]];x.quad(j[0],j[1],j[2],j[3],Y,tt)}};for(let T=A;T<_-.05;T+=1.22){let N=Math.min(_,T+1.2);wt(x,yt.COPING,11314322);let Z=(k,G,X)=>y(f*k,G,X);x.hexa([Z(v-.09,L-.15,T),Z(v+.52,L-.15,T),Z(v+.52,L-.15,N),Z(v-.09,L-.15,N)],[Z(v-.09,L,T),Z(v+.52,L,T),Z(v+.52,L,N),Z(v-.09,L,N)])}wt(x,yt.WHITE,15328468),I(A,_,v-.05,v+.08,L+.018,L+.018,[0,1,0]),wt(x,yt.PAINT,15119394),I(A,_,v+.95,v+1.27,L+.012,L+.012,[0,1,0]),wt(x,yt.STONE,10065551),I(A,_,v+.07,v+.07,-.95,L-.14,[-f,0,0]),wt(x,yt.PAVING,10855067),I(A,_,v+.5,M,L-.004,L-.004,[0,1,0]),wt(x,yt.STONE,10065551);let z=Math.abs(u.building.d)-3.75;I(A,E-13,M,M,-1.2,L,[f,0,0]),I(E+13,_,M,M,-1.2,L,[f,0,0]),wt(x,yt.PAVING,10855067),I(E-13,E+13,M-.01,z+.35,L-.006,L-.006,[0,1,0]),wt(x,yt.STONE,10065551);for(let[T,N]of[[E-13,-1],[E+13,1]])x.quad(y(f*M,-1.2,T),y(f*(z+.35),-1.2,T),y(f*(z+.35),L,T),y(f*M,L,T),[0,0,N]);for(let[T,N]of[[A,-1],[_,1]]){let Z=T+N*7.5,k=Math.max(-.62,Math.min(-.45,m(f*5,Z)));wt(x,yt.PAVING,10131343),x.quad(y(f*v,L-.005,T),y(f*M,L-.005,T),y(f*M,k,Z),y(f*v,k,Z),[0,.985,N*.17]),wt(x,yt.STONE,10065551);for(let[G,X]of[[v,-f],[M,f]])x.poly([y(f*G,-1.2,T),y(f*G,L-.01,T),y(f*G,k,Z),y(f*G,-1.2,Z)],[X,0,0])}yield,o(x.geometry(),t.built,s,{cast:!0,name:"station-platform"}),x=Oe(),wn(x,d),yield,wt(x,yt.TIMBER,10521173);for(let[T,N]of[[A,E-13.2],[E+13.2,_]]){for(let Z=T+.1;Z<N;Z+=.19){let k=y(f*(M-.12),L,Z);x.box(k[0]-.012,k[1],k[2]-.045,k[0]+.012,k[1]+.98,k[2]+.045,{bottom:!0,side0:!0,side2:!0}),x.poly([[k[0],k[1]+.98,k[2]-.045],[k[0],k[1]+.98,k[2]+.045],[k[0],k[1]+1.08,k[2]]],[-f,0,0])}for(let Z=T;Z<N-.5;Z+=2.4){let k=Math.min(N,Z+2.4);for(let G of[.3,.78])x.beam(y(f*(M-.085),L+G,Z),y(f*(M-.085),L+G,k),.03,.07);x.beam(y(f*(M-.07),L,Z),y(f*(M-.07),L+1.12,Z),.1)}}yield,yield;let U=(T,N,Z,k)=>{let G=y(f*T,L,N);x.at(G[0],G[1],G[2],Z),k(x),x.pop()};for(let T of[h-37,h-26.6,h+13,h+31])U(6.9,T,f>0?Math.PI:0,Q_);for(let T of[h-41,h-33.6,h+21.5,h+26,h+41]){let N=y(f*7.05,L,T);wt(x,yt.TIMBER,5585183),x.cylinder(N[0],N[1],N[2],.28,.35,.42,9),wt(x,yt.PLASTER,3099166),x.cylinder(N[0],N[1]+.4,N[2],.33,.16,.24,7,{smooth:!1});for(let Z=0;Z<11;Z++){wt(x,yt.PAINT,Z%3===0?13124986:Z%3===1?15047352:15983594);let k=Z*2.4,G=.07+Z%4*.065;x.cube(N[0]+Math.cos(k)*G,N[1]+.66-G*.38,N[2]+Math.sin(k)*G,.065,.05,.065)}}for(let T of n.lamps){if(T.kind!=="platform"||T.z>E-14.5&&T.z<E+13.5)continue;let N=y(T.d,L,T.z);au(x,N[0],N[1],N[2],2.85);let Z=y(T.d-f*.9,L+.025,T.z);r.push({x:Z[0],y:Z[1],z:Z[2],r:3.1,flat:!0})}yield;let V=new Ge({}),O=(T,N,Z,k)=>{let G=ii(T[0],T[1],T[2],N);V.quad(G(-Z/2,-k/2,.082),G(Z/2,-k/2,.082),G(Z/2,k/2,.082),G(-Z/2,k/2,.082),G.normal,[[0,0],[1,0],[1,1],[0,1]]),wt(x,yt.IRON,7172729),xn(x,G,-Z/2-.07,-k/2-.07,Z/2+.07,k/2+.07,-.05,.045)},D=f>0?-Math.PI/2:Math.PI/2;for(let T of[h-30.3,h+18]){let N=y(f*6.75,L+1.72,T);O(N,D,3.2,1.2),wt(x,yt.IRON,9277846);for(let Z of[-1.72,1.72])x.beam(y(f*6.82,L,T+Z),y(f*6.82,L+2.42,T+Z),.11),x.cylinder(y(f*6.82,L+2.42,T+Z)[0],y(f*6.82,L+2.42,T+Z)[1],T+Z-s,.075,.01,.14,8)}O(y(f*(z-.3),L+3.3,E),D,1.9,.71),yield,o(x.geometry(),t.built,s,{cast:!0,name:"station-furniture"}),yield,o(V.geometry(),t.signMaterials[a],s,{cast:!1,name:"station-signs"}),yield,e[a].draw(n,-f),yield,x=Oe(),wn(x,d);let R=y(u.building.d,L,E),P=f>0?0:Math.PI;x.at(R[0],R[1],R[2],P);let F=yield*mm(x);x.pop();for(let[T,,N]of F){let Z=Math.cos(P);r.push({x:R[0]+T*Z,y:R[1]+.03,z:R[2]+N*Z,r:3.4,flat:!0})}yield,o(x.geometry(),t.built,s,{cast:!0,name:"station-house"}),x=Oe();let B=(T,N,Z,k=0,G=null)=>{let X=g(N)+T,Y=G??l.height(X,N);wn(x,i.horizonTan(X,Y+4,N)),x.at(X,Y,N-s,k),Z(x),x.pop()},b=u.signalBox,S=Math.sign(b.d);B(b.d+S*9,b.z,u0,S>0?-Math.PI/2:Math.PI/2);for(let T=0;T<5;T++)B(b.d+S*(4.6-T*1.25),b.z,N=>ur(N,T===4?4.2:3.1,-1),Math.PI/2);for(let T of[-1,1])B(b.d+S*.4,b.z+T*2.6,N=>Ea(N,0,0,0,.95));yield;for(let[T,N]of[[h-112,!0],[h+78,!0],[h+150,!1]]){let k=c.Y(T)-.7;wn(x,d),tM(x,g(T)+3.95,k,T-s,{clear:N,side:1})}yield;let C=u.crossingZ;wn(x,i.horizonTan(g(C),c.Y(C)+1,C));let H=2.5;for(let[T,N]of[[-.64,.64],[-3.3,-.87],[.87,3.3]]){let Z=Math.round((N-T)/.27);for(let k=0;k<Z;k++){let G=T+(N-T)*k/Z,X=T+(N-T)*(k+1)/Z-.02;wt(x,yt.TIMBER,k%3===0?5391930:4602414);let Y=(K,nt,st)=>y(K,nt,st);x.hexa([Y(G,-.2,C-H),Y(X,-.2,C-H),Y(X,-.2,C+H),Y(G,-.2,C+H)],[Y(G,-.012,C-H),Y(X,-.012,C-H),Y(X,-.012,C+H),Y(G,-.012,C+H)],{bottom:!0})}}for(let T of[-1,1]){let N=[3.3,4.3,5.8,7.6,9.6];for(let k=0;k<N.length-1;k++){let G=(K,nt)=>nt===0?-.025:nt===N.length-1?m(T*K,C)+.02:Math.max(m(T*K,C)+.06,-.03-(K-3.3)*.13),X=G(N[k],k),Y=G(N[k+1],k+1);wt(x,yt.GRAVEL,10127982),x.quad(y(T*N[k],X,C-H),y(T*N[k],X,C+H),y(T*N[k+1],Y,C+H),y(T*N[k+1],Y,C-H),[0,1,0]);for(let K of[-1,1])x.quad(y(T*N[k],-.9,C+K*H),y(T*N[k+1],-.9,C+K*H),y(T*N[k+1],Y,C+K*H),y(T*N[k],X,C+K*H),[0,0,K])}let Z=g(C)+T*3.85;eM(x,Z,c.Y(C)-.1,C-H+.05-s,C+H-.05-s),au(x,g(C)+T*4.6,c.Y(C)-.45,C-T*(H+.9)-s,2.7),r.push({x:g(C)+T*4.6,y:c.Y(C)-.02,z:C-T*(H+.9)-s,r:3,flat:!0})}o(x.geometry(),t.built,s,{cast:!0,name:"station-yard"})}var nM=48,iM=new Set(["station-furniture","station-signs","gardens","street-lamps","churchyard"]);function xm(i){let{ctx:t,materials:e}=i,{scene:n,origin:s}=t,o=dm(),r=[],a=0;function c(){return o.map((u,f)=>{let h=$i(u,e.builtInst,nM,{name:`houses-${f}`});return n.add(h),h})}r.push(c());function*l(u,f,h,p){let{helpers:g}=u,{track:y,terrain:m}=g,d=m.features(f).plan,x=Math.round(d.zc),E=[],w=a++%e.signMaterials.length;p.focus={z:d.zc,x:y.X(d.zc)},yield*gm(u,d,x,h,E,w),yield;let A=r.pop()??c();p.houseSet=A;let _=Array.from({length:fm},()=>[]);d.houses.forEach((S,C)=>{let H=y.X(S.z)+S.d,T=m.height(H,S.z)-.04;_[S.variant].push({x:H,y:T,z:S.z-x,yaw:S.yaw,sx:S.scale,sy:S.scale*(.96+Zt(C,5)*.1),sz:S.scale,d0:Zt(f.seed,C,1),d1:g.horizonTan(H,T+4,S.z),d2:0,d3:S.tint})}),_.forEach((S,C)=>{sr(A[C],S),A[C].visible=S.length>0,s.anchor(A[C],x)}),p.disposers.push(()=>{for(let S of A)S.count=0,S.visible=!1,s.release(S);r.push(A)}),yield;let v=Oe(),M=d.church,L=y.X(M.z)+M.d,I=m.height(L,M.z)-.02,z=g.horizonTan(L,I+9,M.z);wn(v,z);let U=M.yaw+(M.d<0?Math.PI:0);v.at(L,I,M.z-x,U),yield*pm(v),v.pop(),yield,h(v.geometry(),e.built,x,{cast:!0,name:"pagoda"}),v=Oe(),wn(v,z),yield;let V=Math.cos(U),O=Math.sin(U),D=(S,C)=>{let H=L+S*V+C*O,T=M.z-S*O+C*V;return[H,m.height(H,T),T]};{let[S,C,H]=D(-3.25,13.2);v.at(S,C,H-x,U),ur(v,5.8,-.8),v.pop()}for(let S=0;S<4;S++)for(let C of[-1,1]){let[H,T,N]=D(-3.25+C*2.1,7.4+S*1.6-(C>0?0:.01));Ea(v,H,T,N-x,.9),S%2&&E.push({x:H,y:T,z:N-x,r:2.6})}let R=[[-15.5,12.5],[18.5,12.5],[18.5,-12.5],[-15.5,-12.5]];for(let S=0;S<4;S++){let C=R[S],H=R[(S+1)%4],T=Math.hypot(H[0]-C[0],H[1]-C[1]),N=Math.ceil(T/2.4);for(let Z=0;Z<N;Z++){if(S===0&&Math.abs(C[0]+(H[0]-C[0])*(Z+.5)/N+3.25)<1.8)continue;let k=D(C[0]+(H[0]-C[0])*Z/N,C[1]+(H[1]-C[1])*Z/N),G=D(C[0]+(H[0]-C[0])*(Z+1)/N,C[1]+(H[1]-C[1])*(Z+1)/N);f0(v,k,G,x,"stone",1.35)}}yield,h(v.geometry(),e.built,x,{cast:!0,name:"churchyard"}),v=Oe(),wn(v,g.horizonTan(y.X(d.zc)+d.side*40,y.Y(d.zc)+2,d.zc));let P=(S,C)=>d.lanes.some(H=>Math.abs(C-H.z)<H.width/2+.9&&S>Math.min(H.d0,H.d1)-1&&S<Math.max(H.d0,H.d1)+1),F=(S,C)=>{let H=y.X(C)+S;return[H,m.height(H,C),C]},B=0;for(let S=0;S<d.houses.length;S++){let C=d.houses[S],H=d.streets.find(Q=>Math.abs(C.d-Q.d)<Q.width/2+9.5&&C.z>Q.z0-4&&C.z<Q.z1+4);if(!H)continue;let T=Math.sign(C.d-H.d),N=H.d+T*(H.width/2+1.25),Z=Zt(f.seed,S,21),k=Z<.4?"stone":Z<.62?"brick":Z<.84?"picket":"paling",G=k==="picket"?.92:k==="paling"?1.12:.88,X=4.4;for(let Q=C.z-X;Q<C.z+X-.2;Q+=1.85){let j=Math.min(C.z+X,Q+1.85);Math.abs((Q+j)/2-C.z)<.95||P(N,(Q+j)/2)||f0(v,F(N,Q),F(N,j),x,k,G)}let Y=C.d-T*3;wt(v,yt.PAVING,9274484);let K=F(N,C.z-.55),nt=F(N,C.z+.55),st=F(Y,C.z+.55),rt=F(Y,C.z-.55);if(v.quad(...[K,nt,st,rt].map(([Q,j,tt])=>[Q,j+.045,tt-x]),[0,1,0]),Z>.3){let Q=C.d+T*4.6;for(let j=0;j<5;j++){let tt=N+(Q-N)*j/5,et=N+(Q-N)*(j+1)/5;P((tt+et)/2,C.z+X)||f0(v,F(tt,C.z+X),F(et,C.z+X),x,Z>.65?"paling":"stone",.95)}}++B%7===0&&(yield)}yield,h(v.geometry(),e.built,x,{cast:!0,name:"gardens"}),v=Oe(),wn(v,g.horizonTan(y.X(d.zc),y.Y(d.zc)+4,d.zc));for(let S of d.lamps){if(S.kind!=="street"||P(S.d,S.z))continue;let[C,H,T]=F(S.d,S.z);au(v,C,H,T-x,3.45),E.push({x:C,y:H,z:T-x,r:4.6})}yield,h(v.geometry(),e.built,x,{cast:!0,name:"street-lamps"});let b=new Ge({});for(let S=0;S<E.length;S++){let C=E[S],H=C.flat?1:2,T=[];for(let N=0;N<=H;N++)for(let Z=0;Z<=H;Z++){let k=Z/H,G=N/H,X=C.x+(k-.5)*2*C.r,Y=C.z+(G-.5)*2*C.r,K=C.flat?C.y:m.height(X,Y+x,!1)+.1;T.push({p:[X,K,Y],uv:[k,G]})}for(let N=0;N<H;N++)for(let Z=0;Z<H;Z++){let k=N*(H+1)+Z,G=[T[k],T[k+1],T[k+H+2],T[k+H+1]];b.quad(G[0].p,G[1].p,G[2].p,G[3].p,[0,1,0],G.map(X=>X.uv))}S%10===9&&(yield)}if(b.size){let S=h(b.geometry(),e.glow,x,{cast:!1,receive:!1,name:"lamp-pools",renderOrder:6});S&&p.nightMeshes.push(S)}}return{build:l,update(u,f){if(!u.houseSet||!u.focus)return;let h=f.cameraTrue,p=Math.hypot(h.x-u.focus.x,h.z-u.focus.z),g=p<420;for(let y of u.houseSet)y.castShadow=g;for(let y of u.meshes)y.name!=="lamp-pools"&&(y.castShadow=g&&y.userData.cast,iM.has(y.name)&&(y.visible=p<950))},warmup(u){let f=r[r.length-1];if(f)for(let h of f)u?(h.userData.warmCount=h.count,h.count=Math.max(1,h.count)):h.count=h.userData.warmCount??0},prefabs:o}}function f0(i,t,e,n,s,o){let r=e[0]-t[0],a=e[2]-t[2],c=Math.hypot(r,a);if(c<.1)return;let l=r/c,u=a/c,f=-u,h=l,p=(y,m,d)=>[t[0]+r*y+f*m,t[1]+(e[1]-t[1])*y+d,t[2]+a*y-n+h*m],g=(y,m,d,x=0,E=1)=>i.hexa([p(x,-y,m),p(E,-y,m),p(E,y,m),p(x,y,m)],[p(x,-y,d),p(E,-y,d),p(E,y,d),p(x,y,d)]);if(s==="stone"||s==="brick")wt(i,yt.STONE,9144190),g(.17,-.35,.25),wt(i,yt.PLASTER,s==="stone"?15460056:13216892),g(.13,.25,o+.2),wt(i,yt.SLATE,4936543),g(.32,o+.2,o+.28),g(.12,o+.28,o+.42);else{let y=s==="picket";wt(i,yt.TIMBER,y?11047770:5916214);let m=y?.17:.24,d=y?.035:.075;for(let x=m/2;x<c;x+=m){let E=x/c,w=Zt(Math.round(t[2]*10),Math.round(x*100))*.07;i.beam(p(E,0,-.1),p(E,w*.3,o-w),d*1.6,.025)}for(let x of[o*.28,o*.76])i.beam(p(0,.03,x),p(1,.03,x),.03,.065);i.beam(p(0,.05,-.2),p(0,.05,o+.1),.09)}}var vm=6.75,fr=2.7,_m=[[-.74,-.2],[-.38,-.2],[.38,-.2],[.74,-.2],[-.58,-.72],[.58,-.72]];function sM(){let i=Oe();wt(i,yt.STONE,10197396),i.cylinder(0,-12.5,0,.155,.1,12.5,7,{cap:!0});for(let[t,e]of[[-.34,.92],[-.86,.74]]){wt(i,yt.TIMBER,4865329),i.cube(0,t,.1,e*2,.1,.085),wt(i,yt.IRON,2763304);for(let n of[-1,1])i.beam([n*e*.55,t-.04,.11],[n*.06,t-.42,.11],.03)}for(let[t,e]of _m)wt(i,yt.IRON,2105376),i.cube(t,e-.075,.1,.024,.09,.024),wt(i,yt.PAINT,14212566),i.cylinder(t,e-.05,.1,.042,.036,.075,6),i.cylinder(t,e+.025,.1,.026,.018,.03,6);return wt(i,yt.IRON,3354924),i.cylinder(0,0,0,.115,.04,.09,7),i.geometry()}function oM(){let i=Oe();return wt(i,yt.TIMBER,7168078),i.frustum(0,-.45,0,.14,.13,.12,.11,1.56,{top:!0,bottom:!0}),i.frustum(0,1.11,0,.12,.11,.045,.04,.075),i.geometry()}function rM(){let i=Oe();return wt(i,yt.TIMBER,7826006),i.cube(.07,0,.5,.034,.1,1.04),i.geometry()}function aM(){let i=Oe();wt(i,yt.STONE,9406330),i.frustum(0,-.4,0,.075,.075,.062,.062,.92),wt(i,yt.WHITE,12433060),i.cube(0,.6,0,.17,.15,.05),wt(i,yt.IRON,2104603);for(let t of[-.027,.027])i.cube(0,.6,t,.11,.018,.005);return i.geometry()}function ym(i=!1){let t=Oe(),e=.66,n=i?1.16:1.24,s=18,o=i?900:100,r=()=>Zt(++o,5151),a=(m,d)=>{let x=Math.min(255,Math.round((m>>16&255)*d)),E=Math.min(255,Math.round((m>>8&255)*d)),w=Math.min(255,Math.round((m&255)*d));return x<<16|E<<8|w},c=i?[10521174,9271370]:[12557650,11702346],l=[];for(let m=0;m<=s;m++){let d=m/s*Math.PI*2,x=Math.sin(d),E=Math.cos(d),w=x<-.66?i?.86:.9:x>0&&i?.93:1,A=x<0?1+.09*Math.min(1,-x*1.6):1;l.push([E*A,x*w])}l[s]=l[0];let u=[-n/2,-n/2+.09,-.2,.2,n/2-.09,n/2],f=[e*.93,e,e*.985,e*.975,e,e*.93],h=u.map(()=>Array.from({length:s},()=>1+(r()-.5)*(i?.085:.045))),p=e*.9,g=(m,d)=>f[m]*h[m][d%s];for(let m=0;m<u.length-1;m++)for(let d=0;d<s;d++){let[x,E]=l[d],[w,A]=l[d+1],_=I=>({aColor:Os(a(c[0],1-.52*Math.pow(Math.max(0,-I),.7)))});wt(t,yt.STRAW,c[0]);let v=(I,z,U,V)=>[I,p+V*z,U*z],M=d/s*4.1,L=(d+1)/s*4.1;t.quad(v(u[m],g(m,d),x,E),v(u[m],g(m,d+1),w,A),v(u[m+1],g(m+1,d+1),w,A),v(u[m+1],g(m+1,d),x,E),[[0,E,x],[0,A,w],[0,A,w],[0,E,x]],[[u[m],M],[u[m],L],[u[m+1],L],[u[m+1],M]],[_(E),_(A),_(A),_(E)])}for(let m of[-1,1]){let d=[.93,.8,.69,.55,.43,.29,.16,0],x=m<0?0:u.length-1;for(let E=0;E<d.length-1;E++)for(let w=0;w<s;w++){let[A,_]=l[w],[v,M]=l[w+1],L=Math.max(0,-(_+M)/2),I=E%2?i?9073728:11045184:i?10455378:12755029;wt(t,yt.STRAW,a(I,(1-.42*L)*(.93+r()*.14)*(E>4?.86:1)));let z=V=>m*(n/2+(.93-V)*(i?.035:.065)),U=(V,O,D,R)=>{let P=V===0?0:1+(Zt(Math.round(V*100),R%s,i?78:77)-.5)*.17,F=V===.93?g(x,R)/e:V*P;return[z(V),p+D*e*F,O*e*F]};t.quad(U(d[E],A,_,w),U(d[E],v,M,w+1),U(d[E+1],v,M,w+1),U(d[E+1],A,_,w),[m,0,0])}}let y=[];for(let m=0;m<22;m++){let d=m/22*Math.PI*2,x=.84+r()*.2;y.push([Math.cos(d)*(n/2+.12)*x,.075,Math.sin(d)*.82*x])}wt(t,yt.STRAW,i?3418127:4207119),t.poly(y,[0,1,0]);for(let m=0;m<70;m++){let d=r()*Math.PI*2,x=.8+r()*r()*.75,E=Math.cos(d)*(n/2+.06)*x,w=Math.sin(d)*.76*x,A=d+(r()-.5)*2.2,_=.14+r()*.26,v=r()<.3?.07+r()*.13:.015,M=Math.cos(A)*_,L=Math.sin(A)*_,I=-Math.sin(A)*.012,z=Math.cos(A)*.012;wt(t,yt.STRAW,a(c[m%2],.85+r()*.45)),t.poly([[E-I,.09,w-z],[E+I,.09,w+z],[E+M,.09+v,w+L]],[0,1,0])}return t.geometry()}function cM(){let i=Oe(),t=0,e=()=>Zt(++t,7373),n=[9142902,7695715,9865850,6643285,8351580],s=(1+Math.sqrt(5))/2,o=[[-1,s,0],[1,s,0],[-1,-s,0],[1,-s,0],[0,-1,s],[0,1,s],[0,-1,-s],[0,1,-s],[s,0,-1],[s,0,1],[-s,0,-1],[-s,0,1]],r=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let a=0;a<13;a++){let c=(e()-.5)*.85,l=(e()-.5)*.85,u=.018+e()*e()*e()*.06,f=.75+e()*.7,h=.4+e()*.45,p=.75+e()*.7,g=e()*6.283,y=Math.cos(g),m=Math.sin(g),d=u*h*.22,x=o.map(([E,w,A])=>{let _=u/1.9*(.62+e()*.76),v=E*_*f,M=w*_*h,L=A*_*p;return[c+v*y-L*m,d+M,l+v*m+L*y]});wt(i,yt.STONE,n[Math.floor(e()*n.length)]);for(let[E,w,A]of r){let _=x[E],v=x[w],M=x[A],L=v[0]-_[0],I=v[1]-_[1],z=v[2]-_[2],U=M[0]-_[0],V=M[1]-_[1],O=M[2]-_[2],D=I*O-z*V,R=z*U-L*O,P=L*V-I*U,F=Math.hypot(D,R,P)||1;D/=F,R=R/F+.45,P/=F;let B=Math.hypot(D,R,P)||1;i.poly([_,v,M],[D/B,R/B,P/B])}}return i.geometry()}function lM(){let i=Oe(),t=0,e=()=>Zt(++t,9191),n=[9274228,7103834,10720380,5524803,8612690,8026224];for(let s=0;s<74;s++){let o=(e()-.5)*1.1,r=(e()-.5)*1.1,a=.008+e()*e()*.024,c=e()*6.283,l=[0,1,2,3].map(f=>{let h=c+f/4*Math.PI*2+(e()-.5)*.9,p=a*(.7+e()*.8);return[o+Math.cos(h)*p,.004,r+Math.sin(h)*p]}),u=[o+(e()-.5)*a,.004+a*(.55+e()*.5),r+(e()-.5)*a];wt(i,yt.STONE,n[Math.floor(e()*n.length)]);for(let f=0;f<4;f++){let h=l[f],p=l[(f+1)%4],g=(h[0]+p[0])/2-o,y=(h[2]+p[2])/2-r,m=Math.hypot(g,y)||1;i.poly([u,h,p],[g/m*.55,.83,y/m*.55])}}return i.geometry()}function uM(){let i=Oe(),t=0,e=()=>Zt(++t,4242);[[-.3,.06,.64],[.06,.32,.58],[.32,.58,.5],[.58,.8,.43],[.8,.98,.37]].forEach(([s,o,r],a)=>{let c=-1.04+a%2*.1;for(;c<1;){let l=Math.min(.22+e()*.34,1.04-c),u=[8617324,7301724,9406324,6249550,7170640][Math.floor(e()*5)];wt(i,yt.STONE,u);let f=()=>(e()-.5)*.055,h=r/2;i.hexa([[-h+f(),s,c+.008],[h+f(),s,c+.008],[h+f(),s,c+l-.008],[-h+f(),s,c+l-.008]],[[-h*.94+f(),o+f()*.5,c+.02+f()],[h*.94+f(),o+f()*.5,c+.02+f()],[h*.94+f(),o+f()*.5,c+l-.02+f()],[-h*.94+f(),o+f()*.5,c+l-.02+f()]],{bottom:!0}),c+=l}});for(let s=-1;s<.98;s+=.135){let o=[9143410,7696479,6974796][Math.floor(e()*3)];wt(i,yt.STONE,o);let r=.16+e()*.13,a=.05+e()*.05,c=.17+e()*.05;i.hexa([[-c,.97,s],[c,.97,s],[c,.97,s+.1],[-c,.97,s+.1]],[[-c*.7,.97+r,s+a],[c*.6,.97+r*.9,s+a],[c*.6,.97+r*.9,s+a+.075],[-c*.7,.97+r,s+a+.075]],{bottom:!0})}return i.geometry()}function hM(){let i=Oe(),t=[[-1.03,-.46,1.06,7104344],[-.46,.04,.86,5591871],[.04,.62,1.12,7695965],[.62,1.03,.95,5197119]];for(let[e,n,s,o]of t)wt(i,yt.STONE,o),i.hexa([[-.31,-.3,e],[.31,-.3,e],[.31,-.3,n],[-.31,-.3,n]],[[-.16,s,e+.05],[.16,s-.07,e+.05],[.14,s-.02,n-.05],[-.18,s-.09,n-.05]],{bottom:!0});return i.geometry()}function Mm({ctx:i,helpers:t,materials:e},n){let{scene:s,origin:o}=i,{track:r,terrain:a}=t,c=new Map;function l(Q,j,tt,et,{capNear:ut,capFar:pt,near:mt,far:xt,cast:lt=!0,material:J=e.builtInst}){let dt=(Mt,Pt,ht)=>{let It=$i(Mt,J,Pt,{name:`${Q}-${ht}`});return It.frustumCulled=!0,s.add(It),It};return{kinds:j,nearMesh:ut?dt(tt,ut,"near"):null,farMesh:dt(et??tt,pt,"far"),near:mt,far:xt,cast:lt}}let u=e.hay,f=e.grit,h=[l("poles","poles",sM(),null,{capNear:24,capFar:90,near:190,far:1500}),l("posts","posts",oM(),null,{capNear:220,capFar:900,near:110,far:520}),l("rails","rails",rM(),null,{capNear:440,capFar:1800,near:110,far:520}),l("mileposts","miles",aM(),null,{capNear:0,capFar:16,near:0,far:700}),l("bales","bales",ym(),null,{capNear:48,capFar:150,near:170,far:1100,material:u}),l("bales-old","oldBales",ym(!0),null,{capNear:28,capFar:90,near:170,far:1100,material:u}),l("ballast-toe","toe",cM(),null,{capNear:0,capFar:560,near:0,far:38,cast:!1,material:f}),l("ballast-grit","toe",lM(),null,{capNear:0,capFar:220,near:0,far:30,cast:!1,material:f}),l("drystone","walls",uM(),hM(),{capNear:230,capFar:1300,near:150,far:1100}),...n.map((Q,j)=>l(`farm-${j}`,`farm${j}`,Q,null,{capNear:6,capFar:24,near:330,far:2300}))],p=360,g=new Mn;{let j=[],tt=[];for(let et=0;et<=12;et++)for(let ut of[-1,1])j.push(et/12,ut,0);for(let et=0;et<12;et++){let ut=et*2;tt.push(ut,ut+1,ut+2,ut+2,ut+1,ut+3)}g.setAttribute("position",new re(j,3)),g.setIndex(tt)}let y=new Xe(new Float32Array(p*4),4),m=new Xe(new Float32Array(p*4),4);g.setAttribute("iA",y),g.setAttribute("iB",m),g.instanceCount=0;let d=new oe(g,e.wire);d.name="telegraph-wires",d.frustumCulled=!1,d.matrixAutoUpdate=!1,d.visible=!1,s.add(d);let x=new Map;function E(Q,j){for(let tt of[-j,0,j]){let et=a.lineStateAt(Q+tt);if(et.tunnel||et.bridge)return!0}return!1}function w(Q,j=150){for(let tt of i.world.layout.inRange(Q-j-400,Q+j+400)){if(tt.type!=="town")continue;let et=a.features(tt).plan;if(Math.abs(Q-et.zc)<j)return et}return null}function A(Q){let j=x.get(Q);if(j!==void 0)return j;let tt=Q*Dl+(Zt(Q,301)-.5)*4,et=w(tt,170);if(E(tt,16)||et&&et.side>0&&Math.abs(tt-et.zc)<62||et&&Math.abs(tt-et.station.crossingZ)<5)j=null;else{let pt=t.lineAt(tt,{}),mt=pt.x+pt.sx*vm,xt=tt+pt.sz*vm,lt=a.height(mt,xt),J=a.waterLevelAt(mt,xt);if(J!==null&&lt<J+.2)j=null;else{let dt=Math.max(lt+7.3+Zt(Q,302)*.45,pt.y+5.3);j={z:xt,x:mt,y:dt,sx:pt.sx,sz:pt.sz,heading:pt.heading,roll:(Zt(Q,303)-.5)*.035,horizon:t.horizonTan(mt,dt-2,xt),k:Q}}}return x.set(Q,j),x.size>900&&x.delete(x.keys().next().value),j}let _=24,v=(Q,j)=>j*(10.1+.8*Math.sin(Q*.021+j*2)+.35*Math.sin(Q*.0067+j)),M=new Map;function L(Q,j){let tt=Q*2+(j>0?1:0),et=M.get(tt);if(et!==void 0)return et;let ut=Q*fr,pt=ut>cs.z0-120&&ut<cs.z1+40;if(et=j>0&&!pt&&Zt(Math.floor((ut-170)/430),j,321)<.5,et&&(et=!E(ut,22)&&!w(ut,168)),et){let mt=r.X(ut)+v(ut,j),xt=a.height(mt,ut,!1),lt=a.waterLevelAt(mt,ut);(lt!==null&&xt<lt+.25||xt-r.Y(ut)>5.5||xt-r.Y(ut)<-7||a.biomeAt(ut).pine>.55)&&(et=!1)}return M.set(tt,et),M.size>5e3&&M.delete(M.keys().next().value),et}function I(Q,j){if(!L(Q,j))return!1;let tt=1;for(let et=1;tt<_&&L(Q-et,j);et++)tt++;for(let et=1;tt<_&&L(Q+et,j);et++)tt++;return tt>=_}function z(Q,j,tt,et,ut){let pt=tt.x-j.x,mt=tt.y-j.y,xt=tt.z-j.z,lt=Math.hypot(pt,xt);for(let[J,dt]of[[.52,327],[.94,328]])Q.rails.push({x:j.x,y:j.y+J+(Zt(et,1,dt)-.5)*.05,z:j.z,yaw:Math.atan2(pt,xt),pitch:-Math.atan2(mt+(Zt(et,2,dt+7)-.5)*.05,lt),sz:Math.hypot(lt,mt),d0:Zt(et,3,dt+3),d1:ut})}function U(Q,j,tt,et,ut,pt){let mt=j,xt=4+Math.floor(Zt(ut,et,331)*4);for(let lt=1;lt<=xt;lt++){let J=j.z+(Zt(ut+lt,et,332)-.5)*.5,dt=j.x+et*lt*fr,Mt=a.height(dt,J),Pt=a.waterLevelAt(dt,J);if(Pt!==null&&Mt<Pt+.25||Math.abs(Mt-mt.y)>1.1)break;let ht={x:dt,y:Mt,z:J};z(Q,mt,ht,ut*31+lt+et,pt),Q.posts.push({x:dt,y:Mt,z:J,yaw:Math.PI/2+(Zt(ut+lt,et,333)-.5)*.3,roll:(Zt(ut+lt,et,334)-.5)*.13,sx:lt===xt?1.6:1,sz:lt===xt?1.6:1,sy:lt===xt?1.1:.9+Zt(ut+lt,et,335)*.12,d0:Zt(ut+lt,et,336),d1:pt}),mt=ht}}function V(Q,j,tt){for(let ut=0;ut*.5<$e;ut++){let pt=Q.z0+ut*.5;if(ut%16===0&&E(pt+5,6)){ut+=15;continue}for(let mt of[-1,1]){let xt=Mt=>Zt(Q.index*4099+ut,mt,700+Mt),lt=mt*(3.12+xt(1)*xt(1)*1.45),J=pt+xt(2)*.5;if(J>=Q.z0+$e)continue;let dt=r.X(J);j.items.toe.push({x:dt+lt,y:tt(lt,J-Q.z0)+.006,z:J,yaw:xt(3)*Math.PI*2,sx:.75+xt(4)*.6,sy:.7+xt(5)*.6,sz:.75+xt(4)*.6,d0:xt(6),d1:tt.horizon(lt,J)})}}}function*O(Q,j,tt){let et=Q.z0,ut=et+$e,pt=t.groundSampler(Q),mt=j.items;for(let dt=Math.ceil((et-2)/Dl);;dt++){let Mt=A(dt);if(Mt===null){if(dt*Dl>=ut)break;continue}if(Mt.z>=ut)break;if(Mt.z<et)continue;mt.poles.push({x:Mt.x,y:Mt.y,z:Mt.z,yaw:Mt.heading,roll:Mt.roll,d0:Zt(dt,304),d1:Mt.horizon,d3:0});let Pt=A(dt+1);!Pt||Pt.z-Mt.z>60||_m.forEach(([ht,It],bt)=>{let ct=q=>[q.x+q.sx*ht-Math.sin(q.heading)*-.1,q.y+It+.02,q.z+q.sz*ht+Math.cos(q.heading)*.1];mt.wires.push({a:ct(Mt),b:ct(Pt),sag:.72+Zt(dt,310+bt)*.34})})}yield;for(let dt of[-1,1]){let Mt=null,Pt=Math.ceil(et/fr);for(let ht=Pt-1;ht*fr<=ut+fr;ht++){if(!I(ht,dt)){Mt=null;continue}let It=ht*fr,bt=v(It,dt),ct=r.X(It)+bt,q=It>=et&&It<=ut?pt.height(bt,It):a.height(ct,It),W=pt.horizon(bt,Math.min(ut,Math.max(et,It))),at={x:ct,y:q,z:It};if(Mt&&Mt.z>=et&&Mt.z<ut&&z(mt,Mt,at,ht*2+dt,W),It>=et&&It<ut){let Et=!I(ht-1,dt),vt=!I(ht+1,dt),Lt=Et||vt;mt.posts.push({x:ct,y:q,z:It,yaw:Math.atan2(r.slopeX(It),1)+(Zt(ht,dt,323)-.5)*.3,roll:(Zt(ht,dt,324)-.5)*.09,sx:Lt?1.7:1,sz:Lt?1.7:1,sy:Lt?1.14:.93+Zt(ht,dt,325)*.14,d0:Zt(ht,dt,326),d1:W}),Lt&&U(mt,at,bt,dt,ht,W)}Mt=at}}yield;let xt=r.sOfZ(et),lt=r.sOfZ(ut);for(let dt=Math.ceil(xt/Nl);dt*Nl<lt;dt++){let Mt=r.zOfS(dt*Nl);if(E(Mt,8)||w(Mt,70))continue;let Pt=t.lineAt(Mt,{}),ht=-6.9,It=Pt.x+Pt.sx*ht;mt.miles.push({x:It,y:pt.height(ht,Mt),z:Mt+Pt.sz*ht,yaw:Pt.heading,d0:.5,d1:pt.horizon(ht,Mt)})}yield;let J={biome:a.biomeAt(et+100)};tt.horizon=pt.horizon,V(Q,j,tt),yield,yield*B(Q,j,J.biome)}let D=(Q,j,tt,et)=>{let ut=Q.trees?.data;if(!ut)return 0;let pt=0,mt=tt-Q.z0,xt=et*et;for(let lt=0;lt<ut.length;lt+=8){let J=ut[lt]-j,dt=ut[lt+2]-mt;if(J*J+dt*dt<xt&&++pt>1)break}return pt};function R(Q,j,tt,et){let ut=a.height(Q,j,!1),pt=Math.max(Math.abs(a.height(Q+et,j,!1)-ut),Math.abs(a.height(Q-et,j,!1)-ut),Math.abs(a.height(Q,j+et,!1)-ut),Math.abs(a.height(Q,j-et,!1)-ut))/et;if(pt>.11)return null;for(let[mt,xt]of[[0,0],[et*2,0],[-et*2,0],[0,et*2],[0,-et*2]]){let lt=a.waterLevelAt(Q+mt,j+xt);if(lt!==null&&a.height(Q+mt,j+xt,!1)<lt+1.2)return null}return a.townInfluence(Q,j)||a.forestAt(Q,j,ut,pt,tt,a.biomeAt(j))>.28?null:ut}function P(Q,j){let tt=Q.index;if(!(Zt(tt,401)>.55))for(let et=0;et<18;et++){let ut=q=>Zt(tt,et*31+q,402),pt=ut(1)<.5?-1:1,mt=pt*(52+ut(2)*ut(2)*230),xt=Q.z0+30+ut(3)*140;if(E(xt,90)||w(xt,330))continue;let lt=r.X(xt)+mt,J=a.fieldAt(lt,xt);if(J.kind!==0&&J.kind!==4||J.edge<5||R(lt,xt,mt,14)===null||D(Q,lt,xt,17)>1)continue;let dt=(pt>0?-Math.PI/2:Math.PI/2)+(ut(4)-.5)*1.1,Mt=Math.sin(dt),Pt=Math.cos(dt),ht=Pt,It=-Mt,bt=(q,W,at,Et,vt,Lt)=>{let Dt=lt+ht*W+Mt*at,St=xt+It*W+Pt*at,Tt=a.height(Dt,St)-.05;j.items[`farm${q}`].push({x:Dt,y:Tt,z:St,yaw:dt+Et,sx:vt,sy:vt,sz:vt,d0:ut(Lt),d1:t.horizonTan(Dt,Tt+4,St),d3:ut(Lt+1)})};bt(ut(5)<.55?4:1,0,0,0,1.02,6),bt(5,13.5,8,-Math.PI/2,1,8),ut(10)<.55&&bt(5,-4,21,Math.PI,.78,11),ut(13)<.4&&bt(2,-14,3,Math.PI/2,.92,14),j.yards.push({x:lt,z:xt,rx:ht,rz:It,fx:Mt,fz:Pt});let ct=[[-21,-7],[22,-7],[22,27],[-21,27]].map(([q,W])=>[lt+ht*q+Mt*W,xt+It*q+Pt*W]);for(let q=0;q<3;q++)F(j,ct[q],ct[q+1],q===2?.18:0);for(let q=0;q<7;q++){let W=20-q%4*1.35,at=-1+Math.floor(q/4)*1.5,Et=lt+ht*W+Mt*at,vt=xt+It*W+Pt*at;j.items[q%3===1?"oldBales":"bales"].push({x:Et,y:a.height(Et,vt)-.1+(q>=4?.04:0),z:vt,yaw:dt+(ut(20+q)-.5)*.3,sy:.93+ut(40+q)*.12,d0:ut(30+q),d1:-.2})}return}}function F(Q,j,tt,et=0,ut=null){let pt=Math.hypot(tt[0]-j[0],tt[1]-j[1]),mt=Math.max(1,Math.round(pt/2)),xt=null;for(let lt=0;lt<mt;lt++){let J=lt/mt,dt=(lt+1)/mt;if(et&&Math.abs((J+dt)/2-.5)<et/2){xt=null;continue}let Mt=j[0]+(tt[0]-j[0])*J,Pt=j[1]+(tt[1]-j[1])*J,ht=j[0]+(tt[0]-j[0])*dt,It=j[1]+(tt[1]-j[1])*dt,bt=xt??a.height(Mt,Pt,!1),ct=a.height(ht,It,!1);xt=ct;let q=ht-Mt,W=It-Pt,at=Math.hypot(q,W),Et=Math.round(Mt*3+Pt*7);Q.items.walls.push({x:(Mt+ht)/2,y:(bt+ct)/2-.15,z:(Pt+It)/2,yaw:Math.atan2(q,W),pitch:-Math.atan2(ct-bt,at),roll:(Zt(Et,61)-.5)*.05,sz:Math.hypot(at,ct-bt)/2.02,sy:.9+Zt(Et,62)*.16,sx:.94+Zt(Et,63)*.12,d0:Zt(Et,64),d1:ut?.horizon??-.2})}}function*B(Q,j,tt){let et=Math.max(tt.viaduct,tt.tunnel*.6),ut=et>.35?5:0,pt=-.23;for(let mt=0;mt<ut;mt++){let xt=ct=>Zt(Q.index,mt*53+ct,602),J=(xt(1)<.5?-1:1)*(16+xt(2)*(et>.35?420:150)),dt=Q.z0+xt(3)*$e,Mt=r.X(dt)+J,Pt=pt+Math.floor(xt(4)*4)*(Math.PI/2),ht=36+xt(5)*(et>.35?190:90),It=t.horizonTan(Mt,a.height(Mt,dt,!1)+1,dt),bt=8;for(let ct=0;ct<ht;ct+=bt){Pt+=(Zt(Q.index*31+mt,ct,603)-.5)*.22;let q=Mt+Math.sin(Pt)*bt,W=dt+Math.cos(Pt)*bt,at=q-r.X(W);if(Math.abs(at)<13)break;let Et=a.height(Mt,dt,!1),vt=a.height(q,W,!1);if(Math.abs(vt-Et)/bt>.55)break;let Lt=a.waterLevelAt(q,W);if(Lt!==null&&vt<Lt+.5||a.townInfluence(q,W))break;F(j,[Mt,dt],[q,W],0,{horizon:It}),Mt=q,dt=W,J=at}yield}}let b=new it(1e9,0,1e9),S=0,C=0,H=0,T=["poles","posts","rails","miles","bales","oldBales","toe","walls","farm0","farm1","farm2","farm3","farm4","farm5","wires"],N=[],Z=[],k=[],G=(Q,j)=>Q.dist-j.dist,X=null,Y=Q=>X!==null&&Q>X[0]&&Q<X[1];function K(Q,j,tt){N.length=0;for(let et of c.values())if(!(Math.max(et.z0-260-j.z,j.z-et.z0-460,0)>tt))for(let pt of et.items[Q]){if(Q==="poles"&&Y(pt.z))continue;let mt=pt.x-j.x,xt=(Q==="wires"?pt.a[2]:pt.z)-j.z,lt=mt*mt+xt*xt;lt<tt*tt&&(pt.dist=lt,N.push(pt))}return N}function nt(Q,j){K(Q.kinds,j,Q.far);let tt=(Q.nearMesh?.userData.capacity??0)+Q.farMesh.userData.capacity;(N.length>tt||Q.nearMesh)&&N.sort(G),Z.length=k.length=0;let et=Q.near*Q.near,ut=Q.nearMesh?.userData.capacity??0;for(let pt of N)pt.dist<et&&Z.length<ut?Z.push(pt):k.length<Q.farMesh.userData.capacity&&k.push(pt);for(let pt=0;pt<2;pt++){let mt=pt?Q.farMesh:Q.nearMesh;if(!mt)continue;let xt=pt?k:Z;sr(mt,xt,xt.length,C),mt.visible=xt.length>0,mt.castShadow=Q.cast&&pt===0,o.anchor(mt,C)}}function st(Q){N.length=0;for(let ut of c.values())for(let pt of ut.items.wires){if(Y(pt.a[2])||Y(pt.b[2]))continue;let mt=pt.a[0]-Q.x,xt=pt.a[2]-Q.z,lt=mt*mt+xt*xt;lt<420*420&&(pt.dist=lt,N.push(pt))}N.sort(G);let j=Math.min(N.length,p);H=C;let tt=y.array,et=m.array;for(let ut=0;ut<j;ut++){let pt=N[ut],mt=ut*4;tt[mt]=pt.a[0],tt[mt+1]=pt.a[1],tt[mt+2]=pt.a[2]-H,tt[mt+3]=pt.sag,et[mt]=pt.b[0],et[mt+1]=pt.b[1],et[mt+2]=pt.b[2]-H,et[mt+3]=.015}y.needsUpdate=m.needsUpdate=!0,g.instanceCount=j,d.visible=j>0,o.anchor(d,H)}let rt=!0;return{add(Q){let j={};for(let mt of T)j[mt]=[];let tt={z0:Q.z0,items:j,ready:!1,yards:[]};c.set(Q.index,tt),P(Q,tt);let et={index:Q.index,z0:Q.z0,ground:Q.ground},ut=Vl(Q);return{job:(function*(){yield*O(et,tt,ut),tt.ready=!0,rt=!0})(),yards:tt.yards}},remove(Q){c.delete(Q)&&(rt=!0)},update(Q){let j=Q.cameraTrue,tt=Q.clearPoles!==X;X=Q.clearPoles??null;let et=Q.dt===0||Q.jumped;tt&&!et&&(nt(h[0],b),st(b)),(rt||et||Math.hypot(j.x-b.x,j.z-b.z)>28)&&(S>h.length||et)&&(S=0,rt=!1,b.copy(j),C=Math.round(j.z/512)*512);let ut=et?h.length+1:1;for(;ut-- >0&&S<=h.length;)S===h.length?st(b):nt(h[S],b),S++},warmup(Q){for(let j of h)for(let tt of[j.nearMesh,j.farMesh])tt&&(Q?(tt.userData.warmCount=tt.count,tt.userData.warmCast=tt.castShadow,tt.count=Math.max(1,tt.count),tt.castShadow=!0):(tt.count=tt.userData.warmCount??0,tt.castShadow=tt.userData.warmCast??!1));Q?(d.userData.warm=g.instanceCount,g.instanceCount=Math.max(1,g.instanceCount)):g.instanceCount=d.userData.warm??0}}}function bm(i,t,e=[]){let{terrain:n,track:s,layout:o}=i,r=t.trees?.data;if(!r)return;let a=t.z0,c=[];for(let l of o.inRange(a-600,a+800))if(l.type==="tunnel"){let[u,f]=n.tunnelSpan(l);c.push([u-15,u+5,12.6],[f-5,f+15,12.6])}else if(l.type==="viaduct"||l.type==="river"){let[u,f]=n.bridgeSpan(l);c.push([u-9,u+7,11.5],[f-7,f+9,11.5])}if(!(!c.length&&!e.length))for(let l=0;l<r.length;l+=8){let u=r[l],f=r[l+2]+a,h=!1;for(let[p,g,y]of c)if(f>p&&f<g&&Math.abs(u-s.X(f))<y){h=!0;break}for(let p=0;!h&&p<e.length;p++){let g=e[p],y=u-g.x,m=f-g.z,d=y*g.rx+m*g.rz,x=y*g.fx+m*g.fz;h=d>-24&&d<25&&x>-10&&x<30}h&&(r[l+3]=.001)}}var Sm=2.2;function fM(i){let t=[];function e(n){let s=performance.now();n.gen.next().done&&(n.done=!0);let o=performance.now()-s;i.steps++,n.n=(n.n||0)+1,!i.flushing&&o>i.maxStep&&(i.maxStep=o,i.maxStepKey=n.key),!i.flushing&&o>3&&i.slow.length<60&&i.slow.push(`${n.key}#${n.n} ${o.toFixed(1)}`)}return{add(n,s,o){t.push({key:n,gen:s,z:o,done:!1})},cancel(n){for(let s=t.length-1;s>=0;s--)t[s].key===n&&t.splice(s,1)},run(n,s){if(!t.length)return;let o=performance.now();do{let r=0;for(let c=1;c<t.length;c++)Math.abs(t[c].z-s)<Math.abs(t[r].z-s)&&(r=c);let a=t[r];e(a),a.done&&t.splice(t.indexOf(a),1)}while(t.length&&performance.now()-o<n)},flushNear(n,s,o){i.flushing=!0;let r=performance.now();for(;performance.now()-r<o;){let a=-1;for(let l=0;l<t.length;l++){let u=Math.abs(t[l].z-n);u<s&&(a<0||u<Math.abs(t[a].z-n))&&(a=l)}if(a<0)break;let c=t[a];e(c),c.done&&t.splice(t.indexOf(c),1)}i.flushing=!1,i.maxJump=Math.max(i.maxJump,performance.now()-r)},flushAll(){for(i.flushing=!0;t.length;){let n=t[0];for(;!n.done;)e(n);t.shift()}i.flushing=!1},get length(){return t.length}}}function dM(i,t){let{terrain:e,track:n,layout:s}=i,o=t.trees?.data,r=t.trees?.cells;if(!o||!r)return;let a=t.z0,c=[];for(let u of s.inRange(a-900,a+500))u.type==="tunnel"&&c.push(e.tunnelSpan(u)[1]);if(!c.length)return;let l=ls[1]/ls[0];for(let u of r)for(let f=0;f<Ih;f++){let h=u.ranges[f*2],p=u.ranges[f*2+1],g=f===Ph.BUSH;for(let y=h*oa;y<(h+p)*oa;y+=oa){let m=o[y+2]+a,d=o[y]-n.X(m),x=(o[y+6]-.5)*9;for(let E of c){let w=m-E+x,A=(d>0?d<(g?16:31)+x:g&&d>-14-x)&&w>3&&w<200,_=w-l*d,v=!g&&d>0&&d<70+x&&_>12&&_<190;if(A||v){o[y+3]=.001;break}}}}}var pM=[3,5,7,9,11,14,17,20,24,29,36,44,52,62,72,98,130,170,220,285,365,465,590,740];function mM(i,t){let{terrain:e,track:n,layout:s}=i,o=t.ground?.albedo;if(!o)return;let r=t.z0;for(let a of s.inRange(r-100,r+260)){if(a.type!=="tunnel")continue;let c=e.tunnelSpan(a)[1];for(let l=0;l<ao;l++){let u=r+l*jo;if(u<=c||u>c+40)continue;let f=n.X(u),h=e.height(f,u,!1),p=-.2;for(let g of pM){let y=e.height(f+ls[0]*g,u+ls[1]*g,!1)-h-2.2;p=Math.max(p,y/g)}for(let g=Jo-2;g<=Jo+2;g++){let y=(l*Oi+g)*4+3;o[y]=Math.min(o[y],p)}}}}function gM(i,t){let e=(n,s,o=!0)=>{let r=new Ge(s);r.poly([[0,-400,0],[.01,-400,0],[0,-400,.01]],[0,1,0]);let a=new oe(r.geometry(),n);return a.castShadow=o,a.receiveShadow=!0,a.visible=!1,a.name="keeper",i.add(a),a};e(t.masonry,{aStone:4,aWall:3}),e(t.built,{aColor:3,aInfo:4}),e(t.track,{aTrack:4,aSide:2}),e(t.lining,{aLine:4,aPart:1}),e(t.ivy,{aLeaf:2});for(let n of t.signMaterials)e(n,{},!1);e(t.glow,{},!1),e(t.straw,{aStraw:4},!1),e(t.turf,{aTurf:2},!1)}function wm(i){let{scene:t,origin:e}=i,n=i.surf,s=yp(),o=[Xl(),Xl(),Xl()],r=_p(i,n,s,o),a=jp(i.world);i.materials=r,i.helpers=a;let c={slow:[],empty:[],maxJump:0,steps:0,maxStep:0,maxStepKey:"",flushing:!1,maxUpdate:0,sumUpdate:0,frames:0,maxAddChunk:0},l=fM(c),u={ctx:i,helpers:a,materials:r,signs:o,queue:l},f=em(u);gM(t,r);let h=new Set([r.built,r.builtInst,r.masonry,r.track,r.lining,r.wire,r.ivy,r.glow,r.straw,r.turf,...r.signMaterials]),p=null,g=new Map;function y(U){return(V,O,D,{cast:R=!0,receive:P=!0,name:F="structure",layer:B,renderOrder:b}={})=>{if(!V.index.count)return c.empty.push(`${U.seg.type}#${U.seg.index} ${F}`),V.dispose(),null;let S=new oe(V,O);return S.name=F,S.castShadow=R,S.userData.cast=R,S.receiveShadow=P,S.matrixAutoUpdate=!1,B!==void 0&&S.layers.set(B),b!==void 0&&(S.renderOrder=b),e.anchor(S,D),t.add(S),U.meshes.push(S),S}}let m=xm(u),d={viaduct:sm,river:om,tunnel:cm,town:m.build,lake:h0,fields:h0},x=Mm(u,m.prefabs),E=new it,w=new it,{layout:A,terrain:_}=i.world,v=0,M=null;function L(U,V){let[O,D]=_.bridgeSpan(U.seg),R=Math.max(O-V,V-D,0)<750;for(let P of U.meshes)P.castShadow=R&&P.userData.cast}function I(U){let V=U.cameraTrue.z;if(v-=U.dt,v<=0||U.jumped||U.dt===0){v=.5,M=null;let F=1e9;for(let B of A.inRange(V-900,V+900)){if(B.type!=="tunnel")continue;let[b,S]=_.tunnelSpan(B),C=V<b?b-V:V>S?V-S:0;C<F&&(F=C,M=[b,S])}}let O=r.tunnelU;O.zIn.value=M?M[0]-U.originZ:1e7,O.zOut.value=M?M[1]-U.originZ:10000001;let{consist:D}=i;D.localToWorld(0,...o0.cabGlow,E),D.localToWorld(0,...o0.headlamp,w);let R=D.vehicles[0].position.z,P=M&&R>M[0]-4&&R<M[1]+4;O.engine.value=P?1:0,O.cab.value.set(E.x,E.y,E.z-U.originZ),O.head.value.set(w.x,w.y,w.z-U.originZ)}let z=!1;return{debug:{stats:c,queue:l,profile(U,V){let O=i.world.layout.nextOfType(U,V),D={seg:O,meshes:[],disposers:[],nightMeshes:[]},R=d[U](u,O,y(D),D),P=[];for(;;){let F=performance.now(),B=R.next().done;if(P.push(Math.round((performance.now()-F)*10)/10),B)break}for(let F of D.meshes)e.release(F),t.remove(F),F.geometry.dispose(),F.dispose?.();for(let F of D.disposers)F();return{index:O.index,times:P}},hide(U){if(U&&!p){p=new Map;for(let V of t.children)h.has(V.material)&&(p.set(V,V.visible),V.visible=!1)}else if(!U&&p){for(let[V,O]of p)V.visible=O;p=null}},meshes:()=>t.children.filter(U=>h.has(U.material)&&U.visible&&(U.count===void 0||U.count>0))},update(U){let V=performance.now();l.run(U.dt===0?14:l.length>24?Sm*1.7:Sm,U.cameraTrue.z),f.update(U),x.update(U);let O=i.atmosphere.uniforms.lamps.value;for(let D of g.values()){for(let R of D.nightMeshes)R.visible=O>.02;D.seg.type==="town"&&m.update(D,U)}I(U),r.tunnelU.inside.value=Ot(0,.06,U.tunnelFactor),r.tunnelU.floor.value=1.2*(1-.86*O)/(1+(U.dazzle??0));for(let D of g.values()){if((D.seg.type==="viaduct"||D.seg.type==="river")&&L(D,U.cameraTrue.z),D.seg.type!=="tunnel")continue;let[R,P]=_.tunnelSpan(D.seg),F=Math.max(R-U.cameraTrue.z,U.cameraTrue.z-P,0);for(let B of D.meshes)if(B.name==="tunnel-lining")B.castShadow=F<260,B.visible=F<1500;else if(B.name==="tunnel-end")B.visible=U.cameraTrue.z>P+1&&F<700;else if(B.userData.face){let[b,S]=B.userData.face,C=(U.cameraTrue.z-b)*S;B.visible=C>-60&&C<650}}if(p)for(let D of t.children)h.has(D.material)&&(D.visible=!1);if(!U.jumped&&U.dt>0){let D=performance.now()-V;c.maxUpdate=Math.max(c.maxUpdate,D),c.sumUpdate+=D,c.frames++}},onJump(U){if(!z){z=!0,l.flushAll();return}l.flushNear(U.cameraTrue.z,650,24)},addChunk(U){let V=performance.now();mM(i.world,U),l.add(`chunk:${U.index}`,f.add(U),(U.index+.5)*200);let O=x.add(U);bm(i.world,U,O.yards),dM(i.world,U),l.add(`line:${U.index}`,O.job,(U.index+.5)*200),c.maxAddChunk=Math.max(c.maxAddChunk,performance.now()-V)},removeChunk(U){l.cancel(`chunk:${U}`),l.cancel(`line:${U}`),f.remove(U),x.remove(U)},addSegment(U){let V=d[U.type];if(!V)return;let O={seg:U,meshes:[],disposers:[],nightMeshes:[]};g.set(U.index,O),l.add(`seg:${U.index}`,V(u,U,y(O),O),U.zc)},removeSegment(U){let V=g.get(U.index);if(V){l.cancel(`seg:${U.index}`);for(let O of V.meshes)e.release(O),t.remove(O),O.geometry.dispose(),O.dispose?.();for(let O of V.disposers)O();g.delete(U.index)}},warmup(U){f.warmup(U),m.warmup(U),x.warmup(U)}}}var ms=i=>new Promise(t=>setTimeout(t,i)),d0=320;async function Em({canvas:i,quality:t=1,christmas:e=!1,workerUrl:n="worker.js",start:s={},progress:o=()=>{}}){let r=new Al({canvas:i,antialias:!0,powerPreference:"high-performance",stencil:!1});if(!r.capabilities.isWebGL2&&r.capabilities.isWebGL2!==void 0)throw new Error("WebGL 2");r.toneMapping=Gr,r.outputColorSpace=je,r.setClearColor(1315084,1),r.info.autoReset=!1;let a=new Ks;a.matrixWorldAutoUpdate=!0;let c=new Nn(40,1,.3,6e3),l=Zp(),{track:u,terrain:f,layout:h}=l,p=$p(),g=Jp({start:s.time??.1,speed:s.daySpeed??1}),y=Fp(l,{url:n});o(.04,"Laying the track");let m=s.s??u.sOfZ(Ld),d=Promise.all([y.run("noise"),y.run("surf")]);y.setFocus(u.zOfS(m)),await ms(0);let x=ct=>{let q=new Ei(ct,512,512,nn,qe);return q.wrapS=q.wrapT=hi,q.magFilter=Ve,q.minFilter=Sn,q.generateMipmaps=!0,q.anisotropy=4,q.needsUpdate=!0,q},[E,w]=await d;Wt.uNoise.value=x(E.noise),Wt.uSlope.value=x(E.normal);let A=ct=>{let q=new Li(ct,512,512,ct.length/1048576);return q.format=nn,q.type=qe,q.wrapS=q.wrapT=hi,q.magFilter=Ve,q.minFilter=Sn,q.generateMipmaps=!0,q.anisotropy=4,q.needsUpdate=!0,q};o(.15,"Waiting for the blossom"),await ms(0),Dh(g.params);let _=mp(a,u),v=xp(_),M=Bd(a),L=kd(a,p),I=Hd(a,p,l),z=rp({renderer:r,scene:a,origin:p,world:l});o(.3,"Flooding the paddies"),await ms(0);let U=cp(a),V=ip(r,a,t>1?2048:1536),O={scene:a,origin:p,world:l,camera:c,surf:{albedo:A(w.albedo),normal:A(w.normal)},atmosphere:{uniforms:{lamps:Wt.uLamps}},consist:{localToWorld:(ct,q,W,at,Et)=>_.localToWorld(ct,q,W,at,Et),vehicles:_.vehicles}},D=wm(O),R=Cp({scene:a,origin:p,world:l,materials:O.materials,helpers:O.helpers}),P=Ip({scene:a,origin:p,world:l,train:_,cabin:v,trees:z,helpers:O.helpers}),F=Np(a,_),B=Dp({world:l,train:_});y.onChunk({add(ct){D.addChunk(ct),L.add(ct),U.add(ct),z.add(ct),ct.terrain=null},remove(ct){D.removeChunk(ct),L.remove(ct),U.remove(ct),z.remove(ct)}}),y.onSegment({add(ct,q){D.addSegment(ct),I.add(ct,q)},remove(ct){D.removeSegment(ct),I.remove(ct)}});let b={s:m,v:(s.kmh??210)/3.6,want:(s.kmh??210)/3.6,time:0,shot:null,shotId:"drone",shotTime:0,cut:0,rig:null,auto:!1,next:0,busy:!1,level:-1,scale:1,eye:1,snap:!0,valley:null,stall:0,inside:0,frames:0,christmas:e,snow:e?1:0},S={pos:new it,target:new it(0,0,1),up:new it(0,1,0),fov:40,near:.3,roll:0,shadow:{half:[26,150],at:.9},held:!1,free:!1},C={yaw:0,pitch:0,zoom:1,ty:0,tp:0,tz:1,idle:0},H={side:-1,crowd:(...ct)=>z.crowd(...ct),get aspect(){return N.w/N.h},get s(){return b.s},get v(){return Math.max(1,b.v)},opening:!1},T={dt:0,cameraTrue:new it,camera:c,originZ:0,jumped:!0,interior:!1,tunnelFactor:0,clearPoles:null,dazzle:0},N={w:1,h:1,dpr:1};function Z(ct){ct!==b.level&&(b.level=ct,z.settings.near=[38,58,78][ct],z.settings.cast=[95,150,200][ct],z.density=[.6,.85,1][ct],U.build(ct),P.quality(ct),F.quality(ct))}Z(t);function k(ct,q,W=window.devicePixelRatio||1){N.w=ct,N.h=q,N.dpr=W;let at=[1.1,1.6,2][b.level];r.setPixelRatio(Un(Math.min(W,at)*b.scale,.5,3)),r.setSize(ct,q,!1),c.aspect=ct/q}k(i.clientWidth||1,i.clientHeight||1);function G(ct,q=null){let W=B.shots[ct];if(b.shot=W,b.shotId=ct,b.shotTime=0,b.cut++,b.snap=!0,C.yaw=C.pitch=C.ty=C.tp=0,C.zoom=C.tz=1,S.held=S.free=!1,S.roll=0,S.up.set(0,1,0),b.rig=W.make(H,q),H.opening=!1,b.next=le(W.secs[0],W.secs[1],Math.random()),T.clearPoles=null,ct==="tunnel"){let at=f.tunnelSpan(q)[1];T.clearPoles=[at-8,at+260]}ct==="seat"&&v.sit(H.side??-1),v.show(ct==="seat"?"seat":ct==="cab"?"cab":""),T.jumped=!0,X.cut?.(ct)}let X={};async function Y(ct,q=450,W=900){b.busy=!0;let at=u.zOfS(ct);for(y.setFocus(at);!y.isReady(at,q,W);)y.apply(3),await ms(12);b.s=ct,K();let Et=D.debug.queue,vt=performance.now();for(;Et.length&&performance.now()-vt<9e3;)Et.run(24,at),await ms(0);b.busy=!1}function K(){_.update(b.s,b.time,b.v,p.z),p.update(_.vehicles[0].position.z),T.jumped=!0,T.cameraTrue.copy(_.vehicles[0].position),T.originZ=p.z,D.onJump(T)}async function nt(ct,{cover:q=async()=>{},uncover:W=()=>{}}={}){let at=B.shots[ct];if(!at||b.busy)return;if(!at.natural){G(ct);return}let{start:Et,seg:vt}=at.natural(H),Lt=Et-b.s;if(Lt>-H.v*1.2&&Lt<H.v*3.5){G(ct,vt);return}b.busy=!0,await q(at.label),await Y(Et),G(ct,vt),lt(0),W()}function st(){for(let W of["tunnel","bridge","station"]){if(b.shotId===W||W==="station"&&Math.random()<.985)continue;let{start:at,seg:Et}=B.shots[W].natural(H),vt=at-b.s;if(Math.abs(vt)<H.v*.12&&b.shotTime>2.5){G(W,Et);return}}if(b.shotTime<b.next||b.rig.end&&b.s<b.rig.end)return;let q=(rt(b.s+H.v*3)||rt(b.s)?["seat","cab"]:["drone","drone","track","track","seat","cab"]).filter(W=>W!==b.shotId&&B.shots[W].fits(H));G(q[Math.floor(Math.random()*q.length)]??"seat")}let rt=ct=>f.lineStateAt(u.zOfS(ct)).tunnel,Q=new it,j=new it,tt=new We,et=new it,ut=new it,pt=new it,mt=new Pn(0,0,0,"YXZ");function xt(ct){C.idle+=ct;let q=1-Math.exp(-ct*9);C.idle>5&&!S.held&&(C.ty*=1-q*.12,C.tp*=1-q*.12),C.yaw+=(C.ty-C.yaw)*q,C.pitch+=(C.tp-C.pitch)*q,C.zoom+=(C.tz-C.zoom)*q,b.rig.update(H,b.shotTime,ct,S,C);let W=N.w/N.h,at=Zo.degToRad(S.fov),Et=Math.pow(1.78/Math.min(W,2.2),W<1.78?b.shotId==="cab"?.36:.5:1)*(S.free?1/C.zoom:1);c.fov=Zo.radToDeg(2*Math.atan(Math.tan(at/2)*Et)),c.near=S.near,c.far=S.near<.2?4200:6e3,c.updateProjectionMatrix(),Q.copy(S.pos),j.copy(S.target),Q.z-=p.z,j.z-=p.z,c.position.copy(Q),c.up.copy(S.up),c.lookAt(j),S.free&&(C.yaw||C.pitch)&&(mt.setFromQuaternion(c.quaternion),mt.y-=C.yaw*.8,mt.x=Un(mt.x+C.pitch*.8,-1.3,1.3),c.quaternion.setFromEuler(mt)),S.roll&&c.rotateZ(S.roll),c.updateMatrixWorld(),c.matrixWorldInverse.copy(c.matrixWorld).invert(),T.cameraTrue.copy(S.pos)}function lt(ct){_.update(b.s,b.time,b.v,p.z);let q=_.vehicles[0].position.z;p.update(q)&&_.update(b.s,b.time,b.v,p.z),xt(ct);let W=T.cameraTrue,at=B.inBore(W);b.inside=at,g.wantsNewDay&&at>.9&&g.newDay();let Et=g.params;Dh(Et,b.snow),Wt.uTime.value=b.time;let vt=u.Y(q)-33;b.valley=b.valley===null||T.jumped?vt:b.valley+(vt-b.valley)*(1-Math.exp(-ct*.4)),Wt.uValB.value=b.valley,Wt.uHaze.value=1-at*.9;let Lt=b.shotId==="seat",Dt=Lt?1.12+at*.7:1+at*2.4;b.eye=b.snap?Dt:b.eye+(Dt-b.eye)*(1-Math.exp(-ct/(Dt>b.eye?.9:.55))),b.snap=!1,r.toneMappingExposure=Et.exposure*b.eye,T.dt=ct,T.originZ=p.z,T.interior=Lt,T.tunnelFactor=at,D.update(T),Wt.uInside.value=Ot(0,.06,at);let St=_.vehicles[0].position.z>Wt.uTunIn.value+p.z&&_.vehicles[0].position.z<Wt.uTunOut.value+p.z?1:0,Tt=Math.max(Et.lamps,St*.8,b.snow*.35);_.shared.uBeam.value+=(Tt-_.shared.uBeam.value)*(ct?1-Math.exp(-ct*4):1),Wt.uHeadOn.value=_.shared.uBeam.value*.75,Wt.uHeadDir.value.set(0,-.045,1).normalize().applyQuaternion(_.vehicles[0].quaternion);let Nt=Lt?at:0;if(v.uniforms.uLight.value=.2+.2*Math.max(Et.lamps,Nt),_.shared.uHz.value=ht(q),b.frames%24===0)for(let Ft of a.children)(Ft.name==="rail-fittings"||Ft.name==="ballast-grit-far"||Ft.name==="ballast-toe-far")&&Ft.layers[b.level>1?"enable":"disable"](0);R.update(W.z,p.z,T.jumped),P.update(T,{dt:ct,snow:b.snow,time:b.time,s:b.s,v:b.v,shot:b.shotId,shotTime:b.shotTime,side:H.side??-1,cam:W,inside:at}),F.update(T,{dt:ct,shot:b.shotId,v:b.v,snow:b.snow,lamps:Et.lamps,land:b.valley+33-4}),M.update(ct,W,c,N.h*r.getPixelRatio(),b.cut,N.w/N.h,b.shotId==="seat"?H.side??-1:0,Et.t);let ot=u.X(W.z);U.update(W,c,p.z,ot,W.y-u.Y(W.z)<60&&at<.5),c.getWorldDirection(et);let Rt=S.shadow,Ct=S.pos.distanceTo(S.target);Rt.train!==void 0?ut.copy(_.vehicles[Rt.train].group.position).setY(_.vehicles[Rt.train].group.position.y+2).addScaledVector(tt.set(0,0,0,1)&&et,0).add(J.set(.4,0,3).applyQuaternion(_.vehicles[Rt.train].quaternion)):ut.copy(c.position).addScaledVector(et,Math.min(Ct,Rt.half[0]*1.1)*Rt.at),(b.shotId==="drone"||b.shotId==="tunnel"||b.shotId==="bridge")&&ut.lerpVectors(c.position,j,Math.min(1,Rt.at)),pt.copy(c.position).addScaledVector(et,Rt.half[1]*.7),b.shotId==="bridge"&&pt.copy(j),J.copy(pt),J.z+=p.z,z.update(W,J,c,p.z,T.jumped),r.info.reset(),V.render({centre:ut,half:Rt.half[0]},(b.frames&1)===0||T.jumped||b.level>1?{centre:pt,half:Rt.half[1]}:null),r.render(a,c),T.jumped=!1,b.frames++}let J=new it,dt=-1e9,Mt=-1,Pt=-1;function ht(ct){return Math.abs(ct-dt)>25&&(Mt=dt<-1e8?O.helpers.horizonTan(u.X(ct),u.Y(ct)+2,ct):Pt,Pt=O.helpers.horizonTan(u.X(ct+25),u.Y(ct+25)+2,ct+25),Math.abs(ct-dt)>60&&(Mt=Pt),dt=ct),le(Mt,Pt,Un((ct-dt)/25,0,1))}let It=0;function bt(ct){if(b.busy)return;ct=Math.min(ct,.08),b.time+=ct;let q=b.want-b.v;b.v+=Un(q,-ct*9,ct*6);let W=u.zOfS(b.s);b.v>.5&&!y.isReady(W,0,260+b.v*1.2)?b.stall=Math.min(1,b.stall+ct*2):b.stall=Math.max(0,b.stall-ct),b.s+=b.v*(1-b.stall*.97)*ct,b.shotTime+=ct;let at=b.christmas?1:0;b.snow!==at&&(b.snow=Un(b.snow+Math.sign(at-b.snow)*ct/2.6,0,1)),g.update(ct),(It-=ct)<0&&(It=.3,y.setFocus(u.zOfS(b.s))),y.apply(1),b.auto?st():b.rig.end&&b.s>b.rig.end&&G("drone"),lt(ct)}{let ct=u.zOfS(m),[q,W]=[Math.floor((ct-260)/200),Math.floor((ct+1e3)/200)],at=W-q+1,Et=0;for(;!y.isReady(ct,260,1e3);)Et+=y.apply(2),o(.35+.5*Math.min(1,Et/(at+3)),"Raising the viaducts"),await ms(10)}o(.9,"Boarding"),await ms(0),K();{let ct=D.debug.queue;for(;ct.length;)ct.run(30,u.zOfS(m)),await ms(0)}H.opening=!s.shot,G(s.shot&&B.shots[s.shot]&&!B.shots[s.shot].natural?s.shot:"drone"),o(.95,"Boarding"),lt(0);try{await Promise.race([r.compileAsync(a,c),ms(9e3)])}catch{}return o(1,"Ready"),{renderer:r,scene:a,camera:c,state:b,tod:g,look:C,train:_,cabin:v,world:l,cams:B,events:X,frame:T,out:S,c:H,streamer:y,structures:D,step:bt,draw:lt,show:nt,cutTo:G,travel:Y,resize:k,applyQuality:Z,settle:K,xmas:P,setChristmas(ct,q){b.christmas=!!ct,q&&(b.snow=ct?1:0)},setScale(ct){b.scale=ct,k(N.w,N.h,N.dpr)},nextStation(){let ct=u.zOfS(b.s),q=h.nextOfType("town",ct);return{name:q.town.name,kanji:q.town.kanji,metres:u.sOfZ(q.town.z)-b.s}},inTunnel:()=>rt(b.s-40),onBridge:()=>f.lineStateAt(u.zOfS(b.s-60)).bridge,place:()=>h.segmentAt(u.zOfS(b.s)).type,CABIN:Fn}}var Tm=(i,t,e)=>Math.max(t,Math.min(e,i));function Am(){let i=new(window.AudioContext||window.webkitAudioContext),t=i.createGain();t.gain.value=0;let e=i.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=5,t.connect(e).connect(i.destination);let n=(D,R)=>{let P=i.createBuffer(1,i.sampleRate*D,i.sampleRate),F=P.getChannelData(0),B=F.length,b=0;for(let H=0;H<B;H++){let T=Math.random()*2-1;R?(b=(b+.02*T)/1.02,F[H]=b*3.4):F[H]=T*.5}let S=Math.floor(i.sampleRate*.1);for(let H=0;H<S;H++){let T=H/S;F[H]=F[H]*T+F[B-S+H]*(1-T)}let C=i.createBufferSource();return C.buffer=P,C.loop=!0,C.loopEnd=(B-S)/i.sampleRate,C.start(),C},s=(D=0)=>{let R=i.createGain();return R.gain.value=D,R},o=(D,R,P=.7)=>{let F=i.createBiquadFilter();return F.type=D,F.frequency.value=R,F.Q.value=P,F},r=n(5,!0),a=n(4,!1),c=i.createConvolver();{let D=i.sampleRate*1.8,R=i.createBuffer(2,D,i.sampleRate);for(let P=0;P<2;P++){let F=R.getChannelData(P);for(let B=0;B<D;B++)F[B]=(Math.random()*2-1)*(1-B/D)**3.2}c.buffer=R}let l=s(.25);c.connect(l).connect(t);let u=s(1),f=o("lowpass",9e3);u.connect(f).connect(t);let h=s(),p=o("bandpass",180,.5);r.connect(p).connect(h).connect(u);let g=s(),y=o("bandpass",1400,.5);a.connect(y).connect(g).connect(u);let m=s(),d=o("lowpass",420);r.connect(d).connect(m).connect(t);let x=s(),E=o("bandpass",82,1.6);r.connect(E).connect(x).connect(t);let w=[1,1.5,2.01].map((D,R)=>{let P=i.createOscillator();P.type=R?"sine":"triangle";let F=s();return P.connect(F).connect(u),P.start(),{o:P,g:F,m:D}}),A=s();{let D=i.createOscillator();D.frequency.value=4350;let R=s(.5),P=i.createOscillator();P.type="square",P.frequency.value=23;let F=s(.5);P.connect(F).connect(R.gain);let B=s(.5),b=i.createOscillator();b.frequency.value=.9;let S=s(.5);b.connect(S).connect(B.gain),D.connect(R).connect(B).connect(A).connect(t),D.start(),P.start(),b.start()}let _=(D,R,P=.12)=>D.setTargetAtTime(R,i.currentTime,P);function v(D,R,P,F,B="sine",b=t,S=.4){let C=i.createOscillator(),H=s();if(C.type=B,C.frequency.value=D,H.gain.setValueAtTime(0,R),H.gain.linearRampToValueAtTime(F,R+.012),H.gain.exponentialRampToValueAtTime(4e-4,R+P),C.connect(H),H.connect(b),S){let T=s(S);H.connect(T).connect(c)}return C.start(R),C.stop(R+P+.05),C}function M(){let D=i.currentTime+.05,R=2400+Math.random()*1900,P=3+Math.floor(Math.random()*5),F=.012+Math.random()*.02,B=i.createStereoPanner?.();B&&(B.pan.value=Math.random()*1.6-.8,B.connect(t));for(let b=0;b<P;b++)v(R*(.9+Math.random()*.25),D,.11,F,"sine",B??t,.15).frequency.exponentialRampToValueAtTime(R*(.75+Math.random()*.7),D+.1),D+=.09+Math.random()*.11}function L(D,R){let P=i.createStereoPanner?.();P&&(P.pan.value=Math.random()*.8-.4,P.connect(t));for(let F=0;F<5;F++)v(3100+Math.random()*3900,D+Math.random()*.035,.1+Math.random()*.16,R*(.005+Math.random()*.008),"sine",P??t,.25)}let I=0,z=0,U=!1,V=2,O=!0;return{ac:i,get on(){return O},mute(D){O=!D,_(t.gain,O?.9:0,.15),O&&i.resume()},sleep(){i.suspend()},wake(){i.resume()},horn(){let D=i.currentTime+.01;for(let[R,P]of[[311,1],[370,.9],[466,.35]])for(let F of[-2,2.5]){let B=i.createOscillator(),b=s(),S=o("lowpass",2200);B.type="sawtooth",B.frequency.value=R+F*.4,B.detune.value=F,b.gain.setValueAtTime(0,D),b.gain.linearRampToValueAtTime(.06*P,D+.05),b.gain.setValueAtTime(.06*P,D+.75),b.gain.exponentialRampToValueAtTime(5e-4,D+1.25),B.connect(S).connect(b),b.connect(f),b.connect(c),B.start(D),B.stop(D+1.4)}},sleigh(){let D=i.currentTime+.05;for(let R=0;R<6;R++)L(D+R*.2,.9)},chime(D){let R=i.currentTime+.1;if(D){[[7,0],[7,1],[7,2],[7,4],[7,5],[7,6],[7,8],[10,9],[3,10],[5,11.5],[7,12]].forEach(([P,F])=>{let B=392*2**((P+2)/12),b=R+F*.2;v(B,b,1.1,.045,"sine"),v(B*2,b,.6,.016,"sine"),v(B*5.4,b,.12,.005,"sine")});return}[[587.3,0],[880,.32],[740,.64],[987.8,.96],[880,1.44]].forEach(([P,F])=>{v(P,R+F,1.5,.05,"sine"),v(P*2,R+F,.8,.014,"sine"),v(P*3.01,R+F,.3,.006,"sine")})},update(D,{v:R,near:P,inside:F,bore:B,closing:b,night:S,bridge:C,winter:H=0,santa:T=0}){if(!O)return;let N=Tm(R/88,0,1.1),Z=F>0,k=Tm(343/(343-b),.75,1.35);_(f.frequency,F===1?900:F===2?2200:2500+P*9e3),_(u.gain,Z?1:P),_(h.gain,(.12+N*.75)*(N>.01?1:0)*(C?1.35:1)),_(p.frequency,(110+N*190)*k*(C?.8:1)),_(g.gain,N*N*(Z?.12:.5)),_(y.frequency,(900+N*1500)*k),_(m.gain,Z?.1+N*N*.5:.07+P*N*.5),_(d.frequency,240+N*520),_(x.gain,B?1.1*N:0,.2);let G=N<.12?220+N*1500:N<.3?300+(N-.12)*1700:390+(N-.3)*620;if(w.forEach((Y,K)=>{_(Y.o.frequency,G*Y.m*k,.06),_(Y.g.gain,N>.01?[.016,.009,.006][K]*(1.25-N*.55):0)}),B!==U){U=B;let Y=i.currentTime,K=s(),nt=o("lowpass",150);K.gain.setValueAtTime(0,Y),K.gain.linearRampToValueAtTime(2.2*N,Y+.04),K.gain.exponentialRampToValueAtTime(.001,Y+.7),r.connect(nt).connect(K).connect(t),setTimeout(()=>{nt.disconnect(),K.disconnect(),r.disconnect(nt)},900)}if(z+=R*D,z>50&&R>3){z%=50;let Y=i.currentTime,K=(Z?.07:.05*P)*(.5+N*.5);for(let nt of[0,2.5/R])v(74,Y+nt,.09,K,"triangle",u,0).frequency.exponentialRampToValueAtTime(46,Y+nt+.08)}let X=Z?0:(1-P)*(1-N*.2)*(B?.2:1);_(A.gain,X*S*.02*(1-H),.6),T>.02&&i.state==="running"&&(I-=D)<0&&(I=.212,L(i.currentTime+.02,T*(Z?.35:.95)*(B?.2:1))),(V-=D)<0&&(V=1.4+Math.random()*5,X>.25&&H<.5&&S<.5&&i.state==="running"&&M())}}}var Rm="golden-shinkansen",Qt=i=>document.querySelector(i),Na=i=>[...document.querySelectorAll(i)];"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));var Je={get(i,t){try{let e=localStorage.getItem(Rm+":"+i);return e===null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem(Rm+":"+i,JSON.stringify(t))}catch{}}};window.appStarted=!0;var Cm=Qt("#net"),Pm=0,m0=()=>{clearTimeout(Pm),Cm.hidden=navigator.onLine,navigator.onLine||(Pm=setTimeout(()=>{Cm.hidden=!0},7e3))};addEventListener("online",m0);addEventListener("offline",m0);m0();var dr=new URLSearchParams(location.search),g0=matchMedia("(pointer: coarse)").matches,ai=Qt("#view"),hu=document.body,xM={level:g0?(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||8)<4?0:1:2},mr=Je.get("quality","auto"),Dm=()=>mr==="auto"?Je.get("auto",xM.level):+mr,Gt=null,vi=null,xi=!1,Ra=0,fu=!1,gr=Je.get("km",0),p0=0,Um=(i,t)=>{Qt("#load").classList.add("broken"),Qt("#stage").textContent=i,Qt("#why").textContent=t,Qt("#again").hidden=!1};ai.addEventListener("webglcontextlost",i=>{i.preventDefault(),Gt=null,Qt("#load").hidden=!1,Qt("#load").classList.remove("gone"),Um("The picture was lost","The phone took back its graphics memory. Start again, or choose Light in the settings.")});var zm=()=>[innerWidth,innerHeight];addEventListener("resize",()=>{Gt&&(Gt.resize(...zm()),xi||Gt.draw(0))});var lu=.56,Bn=dr.has("xmas")?dr.get("xmas")!=="0":Je.get("xmas",!1);Em({canvas:ai,quality:Dm(),christmas:Bn,start:{time:dr.has("time")?+dr.get("time"):Bn?lu:.1,shot:dr.get("cam")||void 0},progress(i,t){Qt("#load").style.setProperty("--p",i.toFixed(3)),Qt("#stage").textContent=t}}).then(i=>{Gt=i,i.resize(...zm()),i.events.cut=t=>uu(t),i.c.side=Je.get("side",-1),uu(i.state.shotId),i.draw(0),Qt("#load").classList.add("ready"),Qt("#board").hidden=Qt("#xmas0").hidden=!1,Om(),i.draw(0),g0||Qt("#board").focus({preventScroll:!0}),dr.has("debug")&&(window.ride=i),requestAnimationFrame(Bm)}).catch(i=>{console.error(i);let t=document.createElement("canvas").getContext("webgl2");Um(t?"The train could not start":"This phone has no WebGL 2",t?"Close other tabs and try again. If it keeps happening, update your browser.":"Update Chrome, Safari or Firefox and switch on hardware acceleration.")});Qt("#board").onclick=()=>{xi=!0,hu.classList.add("riding"),Qt("#load").classList.add("gone"),setTimeout(()=>{Qt("#load").hidden=!0},900);try{vi=Am(),vi.mute(Je.get("muted",!1))}catch{}b0(),Wm(),Je.get("tips",0)<2&&(Je.set("tips",Je.get("tips",0)+1),La(g0?"Drag to look around. Tap the view to hide the controls.":"Drag to look around. Click the view to hide the controls.",5200))};function Om(){for(let i of["#xmas","#xmas0"])Qt(i).setAttribute("aria-pressed",String(Bn));Qt("#xmas1").checked=Bn}var gi=null;function x0(i){if(!Gt)return;Bn=i,Je.set("xmas",i),Om(),Gt.setChristmas(i,!xi);let t=Gt.tod.t;i&&t<lu&&(xi?gi={from:t,p:0}:Gt.tod.set(lu)),!i&&!xi&&Gt.tod.set(.1),i||(gi=null),xi&&(La(i?"Merry Christmas! Look up: someone is keeping us company.":"The snow melts.",3600),i&&(vi?.sleigh(),setTimeout(()=>vi?.chime(!0),900)))}Qt("#xmas").onclick=Qt("#xmas0").onclick=()=>x0(!Bn);Qt("#xmas1").onchange=i=>x0(i.target.checked);var Ta={clock:Qt("#clock"),sky:Qt("#sky"),stop:Qt("#stop"),dist:Qt("#dist"),kmh:Qt("#kmh")},Aa=(i,t)=>{i.textContent!==t&&(i.textContent=t)},Ia=i=>{let t=Math.round(1092+i*178);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Fm=i=>i<.2?"Golden hour":i<.4?"Low sun":i<.54?"Sunset":i<.7?"Afterglow":i<.9?"Dusk":"Blue hour",Im=0,Lm="",cu=null,Ci={n:0,sum:0,t:0};function Bm(i){if(requestAnimationFrame(Bm),!Gt||document.hidden){Ra=i;return}let t=Math.min(.25,(i-Ra)/1e3||0);if(Ra=i,pr||Qt("#sharePanel"))return;if(gi){gi.p=Math.min(1,gi.p+t/2.6);let s=gi.p*gi.p*(3-2*gi.p);Gt.tod.set(gi.from+(lu-gi.from)*s),gi.p>=1&&(gi=null)}Gt.step(xi?t:Math.min(t,.04));let e=Gt.state,n=e.v;if(xi&&(gr+=n*Math.min(t,.08)/1e3,vM(t,i)),(Im+=t)>.2){Im=0;let s=Gt.nextStation(),o=Gt.tod.t,r=Math.round(n*3.6),a=s.metres<950?`${Math.max(0,Math.round(s.metres/50)*50)} m`:`${(s.metres/1e3).toFixed(1)} km`;Aa(Ta.clock,Ia(o)),Aa(Ta.sky,Gt.inTunnel()&&e.inside>.1?"In the tunnel":Fm(o)),Aa(Ta.stop,`${s.name} ${s.kanji}`),Aa(Ta.dist,a),Aa(Ta.kmh,String(r)),Gt.cabin.sign(s.metres<2600?`Next: ${s.name}`:`${r} km/h  \xB7  ${s.name} ${a}`),e.shotId==="cab"&&Gt.cabin.instruments({kmh:r,max:d0,next:s.name,dist:a,clock:Ia(o)}),s.metres<n*16&&Lm!==s.name&&(Lm=s.name,(e.shotId==="seat"||e.shotId==="station")&&vi?.chime(Bn)),Math.random()<.02&&Je.set("km",Math.round(gr*10)/10)}if(vi&&xi){let s=Gt.frame.cameraTrue,o=1e9;for(let l of Gt.train.vehicles)o=Math.min(o,Math.max(0,s.distanceTo(l.position)-12));let r=cu===null||t===0?0:Math.max(-95,Math.min(95,(cu-o)/Math.max(t,.008)));cu=o;let a=e.shotId==="seat"?1:e.shotId==="cab"?2:0,c=Gt.inTunnel();vi.update(t,{v:n,near:Math.min(1,14/(o+8))*(c&&!a&&e.inside<.1?.35:1),inside:a,bore:c&&(a>0||e.inside>.1),closing:a||e.shotId==="drone"?0:r,night:Gt.tod.params.lamps,bridge:Gt.onBridge(),winter:e.snow,santa:Gt.xmas.santa.group.visible?Math.min(1,24/(Gt.camera.position.distanceTo(Gt.xmas.santa.where)+4)):0})}}function vM(i,t){if(mr!=="auto"||pr||i>.2||(Ci.n++,Ci.sum+=i,Ci.sum<2.5))return;let e=Ci.sum/Ci.n*1e3;Ci.n=Ci.sum=0;let n=Gt.state;e>27?(n.scale>.72?Gt.setScale(n.scale-.14):n.level>0?(Je.set("auto",n.level-1),Gt.applyQuality(n.level-1),Gt.setScale(.9)):n.scale>.52&&Gt.setScale(n.scale-.1),Ci.t=t):e<17.6&&n.scale<1&&t-Ci.t>2e4&&(Gt.setScale(Math.min(1,n.scale+.07)),Ci.t=t)}var pr=!1;function uu(i){for(let t of Na("#cams button")){let e=t.dataset.cam===i,n=t.dataset.cam==="auto"&&Gt?.state.auto;t.classList.toggle("on",n||e&&!Gt?.state.auto),t.classList.toggle("live",!!(e&&Gt?.state.auto)),t.setAttribute("aria-pressed",String(!!(n||e)))}}async function km(i){if(!Gt||pr)return;if(i==="auto"){Gt.state.auto=!Gt.state.auto,uu(Gt.state.shotId),Gt.state.auto?(La("Director on: the cameras change by themselves."),M0()):_0();return}Gt.state.auto=!1,i==="seat"&&Gt.state.shotId==="seat"&&(Gt.c.side=-Gt.c.side,Je.set("side",Gt.c.side),La("You crossed the aisle."));let t=Qt("#veil");await Gt.show(i,{cover:async e=>{pr=!0,Qt("#where").textContent={Viaduct:"On to the next viaduct","Tunnel exit":"On to the next tunnel",Platform:"On to the next station"}[e]??e,t.classList.add("on"),await new Promise(n=>setTimeout(n,420))},uncover:()=>{pr=!1,Ra=performance.now(),cu=null,requestAnimationFrame(()=>t.classList.remove("on"))}}).catch(e=>{console.error(e),pr=!1,Gt.state.busy=!1,t.classList.remove("on")}),uu(Gt.state.shotId),Qt(`#cams [data-cam="${i}"]`)?.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}for(let i of Na("#cams button"))i.onclick=()=>{km(i.dataset.cam)};function Ca(i){let t=Math.round(Gt.state.want*3.6),e=Math.max(0,Math.min(d0,Math.round((t+i)/10)*10));Gt.state.want=e/3.6,e!==t&&La(e===0?"Stopping":`Set to ${e} km/h`,1100)}for(let[i,t]of[["#slower",-10],["#faster",10]]){let e=0,n=()=>clearTimeout(e);Qt(i).addEventListener("pointerdown",s=>{if(!Gt)return;s.preventDefault(),Ca(t);let o=()=>{Ca(t),e=setTimeout(o,110)};e=setTimeout(o,420)});for(let s of["pointerup","pointercancel","pointerleave"])Qt(i).addEventListener(s,n);Qt(i).addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),Ca(t))})}Qt("#horn").onclick=()=>{vi?.ac.resume(),vi?.horn(),navigator.vibrate?.(25)};var Vs=new Map,Pa=0,v0=0;ai.addEventListener("pointerdown",i=>{ai.setPointerCapture(i.pointerId),Vs.set(i.pointerId,[i.clientX,i.clientY]),Vs.size===1&&(v0=0),Pa=0});ai.addEventListener("pointermove",i=>{let t=Vs.get(i.pointerId);if(!t||!Gt)return;let e=i.clientX-t[0],n=i.clientY-t[1],s=Gt.look;if(Vs.set(i.pointerId,[i.clientX,i.clientY]),v0+=Math.abs(e)+Math.abs(n),s.idle=0,Vs.size===1){let o=2.2/Math.min(innerWidth,900),r=Gt.out.held,a=Gt.state.shot.orbit;s.ty+=1*e*o,s.tp+=n*o*(a?.6:.8),r&&(s.tp=Math.max(-.9,Math.min(.9,s.tp)),Gt.state.shotId==="cab"&&(s.ty=Math.max(-1.1,Math.min(1.1,s.ty)))),a&&(s.tp=Math.max(-.2,Math.min(1,s.tp)))}else{let[o,r]=[...Vs.values()],a=Math.hypot(o[0]-r[0],o[1]-r[1]);Pa&&(s.tz=Math.max(.6,Math.min(2.6,s.tz*(a/Pa)))),Pa=a}});var Hm=i=>{let t=Vs.size;Vs.delete(i.pointerId),Pa=0,t===1&&v0<9&&xi&&i.type==="pointerup"&&(fu?_0():y0())};ai.addEventListener("pointerup",Hm);ai.addEventListener("pointercancel",Hm);ai.addEventListener("wheel",i=>{Gt&&(i.preventDefault(),Gt.look.idle=0,Gt.look.tz=Math.max(.6,Math.min(2.6,Gt.look.tz*Math.exp(-i.deltaY*.001))))},{passive:!1});function y0(){fu=!0,hu.classList.add("clean")}function _0(){fu=!1,hu.classList.remove("clean"),clearTimeout(p0),Gt?.state.auto&&M0()}function M0(){clearTimeout(p0),p0=setTimeout(()=>{Gt?.state.auto&&!Qt("dialog[open]")&&y0()},5e3)}Qt("#hud").addEventListener("pointerdown",()=>{Gt?.state.auto&&M0()});var Nm=0;function La(i,t=2200){let e=Qt("#say");e.textContent=i,e.classList.add("on"),clearTimeout(Nm),Nm=setTimeout(()=>e.classList.remove("on"),t)}addEventListener("keydown",i=>{if(!xi||i.ctrlKey||i.metaKey||i.altKey||Qt("dialog[open]"))return;let t=i.key.toLowerCase(),e={1:"drone",2:"track",3:"bridge",4:"seat",5:"tunnel",6:"station",c:"cab",d:"auto"};e[t]?km(e[t]):t==="w"||t==="arrowup"?Ca(10):t==="s"||t==="arrowdown"?Ca(-10):t==="m"?Qt("#snd").click():t==="x"?x0(!Bn):t==="h"?fu?_0():y0():t==="b"&&Qt("#horn").click()});function b0(){let i=Je.get("muted",!1);Qt("#snd").setAttribute("aria-pressed",String(!i)),Qt("#snd").setAttribute("aria-label",i?"Sound is off. Turn it on":"Sound is on. Turn it off"),hu.classList.toggle("muted",i)}Qt("#snd").onclick=()=>{let i=!Je.get("muted",!1);Je.set("muted",i),vi?.mute(i),b0()};b0();var yM=Qt("#settings");Qt("#gear").onclick=()=>{Qt("#hour").value=Gt?Gt.tod.t:.1,Qt("#hourv").textContent=Ia(Gt?.tod.t??.1),Qt("#odo").textContent=gr.toFixed(gr<100?1:0),yM.showModal()};Qt("#hour").oninput=i=>{Gt?.tod.set(+i.target.value),Qt("#hourv").textContent=Ia(+i.target.value)};Qt("#flow").checked=Je.get("flow",!0);var Vm=()=>{Gt&&(Gt.tod.speed=Qt("#flow").checked?1:0)};Qt("#flow").onchange=()=>{Je.set("flow",Qt("#flow").checked),Vm()};var Gm=()=>{for(let i of Na("#quality button"))i.setAttribute("aria-pressed",String(i.dataset.q===String(mr)))};for(let i of Na("#quality button"))i.onclick=()=>{mr=i.dataset.q,Je.set("quality",mr),Gm(),Gt&&(Gt.applyQuality(Dm()),Gt.setScale(1),Ci.t=performance.now())};Gm();for(let i of Na("dialog"))i.addEventListener("click",t=>{(t.target===i||t.target.closest("[data-close]"))&&i.close()});Qt("#again").onclick=()=>location.reload();var _M=null;async function Wm(){try{_M=await navigator.wakeLock?.request("screen")}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden?(vi?.sleep(),Je.set("km",Math.round(gr*10)/10)):xi&&(Je.get("muted",!1)||vi?.wake(),Wm(),Ra=performance.now())});addEventListener("pagehide",()=>Je.set("km",Math.round(gr*10)/10));setInterval(Vm,2e3);var S0=new URL("./",location.href).href.replace(/[?#].*$/,""),Xm=()=>matchMedia("(hover: hover) and (pointer: fine)").matches,MM={fields:"the rice fields",lake:"the lake",pine:"the cedar woods",tunnel:"the tunnel",viaduct:"the great viaduct",town:"the station",river:"the river"};function bM(){Gt.draw(0);let i=1080,t=1350,e=document.createElement("canvas");e.width=i,e.height=t;let n=e.getContext("2d"),s=44,o=1010,r=i-s*2;n.fillStyle="#f6eedd",n.fillRect(0,0,i,t);let a=Math.max(r/ai.width,o/ai.height),c=r/a,l=o/a;n.drawImage(ai,(ai.width-c)/2,(ai.height-l)*.5,c,l,s,s,r,o),n.fillStyle=Bn?"#a51c26":"#12307a",n.fillRect(s,s+o+26,r,16),n.fillStyle="#c98a1e",n.fillRect(s,s+o+18,r,4);let u=(p,g)=>`${p} ${g}px "Zen Kaku Gothic New", system-ui, sans-serif`;n.fillStyle="#14182a",n.textBaseline="alphabetic",n.font=u(900,62),n.fillText(Bn?"Merry Christmas!":"Golden Shinkansen",s,1178);let f=Gt.tod.t,h=Math.round(Gt.state.v*3.6);return n.font=u(500,34),n.fillStyle="#4a4c5a",n.fillText(`${Ia(f)}, ${Fm(f).toLowerCase()} by ${MM[Gt.place()]??"the line"}, ${h} km/h`,s,1232,r),n.fillText(S0.replace(/^https?:\/\//,"").replace(/\/$/,""),s,1296,r-200),n.textAlign="right",n.font=u(700,46),n.fillStyle=Bn?"#a51c26":"#12307a",Bn&&(n.font=u(700,30)),n.fillText(Bn?"\u30E1\u30EA\u30FC\u30AF\u30EA\u30B9\u30DE\u30B9":"\u9EC4\u660F",i-s,1296),new Promise((p,g)=>e.toBlob(y=>y?p(y):g(new Error("no picture")),Xm()?"image/png":"image/jpeg",.92))}var qm=()=>S0+(Bn?"?xmas=1":""),SM=()=>Bn?`Merry Christmas from the Golden Shinkansen! ${Math.round(Gt.state.v*3.6)} km/h through the snow, and Santa is flying alongside. Hop on: ${qm()}`:`I'm riding the Golden Shinkansen at ${Math.round(Gt.state.v*3.6)} km/h, next stop ${Gt.nextStation().name}. Hop on: ${S0}`;Qt("#share").onclick=async()=>{if(!Gt)return;let i=SM(),t=null;try{let e=await bM();t=new File([e],`golden-shinkansen.${e.type==="image/png"?"png":"jpg"}`,{type:e.type})}catch{}wM(t,i)};function wM(i,t){Qt("#sharePanel")?.remove();let e=i&&URL.createObjectURL(i),n=document.createElement("dialog"),s=Xm(),o=!!navigator.share;n.id="sharePanel",n.setAttribute("aria-label","Share a postcard");let r=!s&&o;n.innerHTML=`<header><h2>Your postcard</h2><button type="button" data-a="close" aria-label="Close">\u2715</button></header>
    ${e?`<img src="${e}" alt="Postcard with the current view">`:""}
    ${r?"":'<textarea readonly rows="3" aria-label="Text to share"></textarea>'}
    <div>${r?`<button type="button" class="gold" data-a="send">Share</button>${e?'<button type="button" data-a="save">Save picture</button>':""}`:`${e?'<button type="button" class="gold" data-a="img">Copy picture</button>':""}<button type="button" data-a="txt">Copy text + link</button>${e?'<button type="button" data-a="save">Download picture</button>':""}${o?'<button type="button" data-a="more">More\u2026</button>':""}`}</div>
    <p role="status">${r?"":e?"Copy the picture and paste it (Ctrl+V, \u2318V on a Mac) into a chat or an email. Then do the same with the text and link.":"Copy the text and paste it into a chat or an email."}</p>`;let a=n.querySelector("textarea"),c=f=>{n.querySelector("[role=status]").textContent=f};a&&(a.value=t);let l=()=>{let f=document.createElement("a");f.href=e,f.download=i.name,document.body.append(f),f.click(),f.remove()},u=async()=>{i&&navigator.canShare?.({files:[i]})?await navigator.share({files:[i],text:t}):await navigator.share({title:"Golden Shinkansen",text:t,url:qm()})};n.onclose=()=>{n.remove(),e&&setTimeout(()=>URL.revokeObjectURL(e),5e3)},n.onclick=async f=>{if(f.target===n)return n.close();let h=f.target.closest("[data-a]")?.dataset.a;if(h==="close"&&n.close(),h==="send")try{await u(),n.close()}catch(p){if(p?.name!=="AbortError")try{await navigator.clipboard.writeText(t),c("Sharing did not open, so the text and link were copied.")}catch{c("Sharing did not open. Save the picture instead.")}}if(h==="img")try{await navigator.clipboard.write([new ClipboardItem({"image/png":i})]),c("Picture copied. Now paste it into your chat.")}catch{l(),c("The picture can't be copied here, so it was downloaded.")}if(h==="txt")try{await navigator.clipboard.writeText(t),c("Text and link copied.")}catch{a.select(),c("Text selected: press Ctrl+C to copy it.")}if(h==="save"&&(l(),c("Picture saved.")),h==="more")try{await u()}catch{}},document.body.append(n),n.showModal(),n.querySelector("div button").focus()}
