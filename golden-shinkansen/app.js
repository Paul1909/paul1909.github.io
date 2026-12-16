var w0=0,gh=1,A0=2;var Ir=1,R0=2,Uo=3,Ss=0,Mn=1,Fe=2,Ys=0,Oo=1,ts=2,xh=3,vh=4,C0=5;var Zs=100,I0=101,P0=102,L0=103,N0=104,D0=200,U0=201,O0=202,z0=203,yh=204,_h=205,F0=206,B0=207,k0=208,H0=209,V0=210,G0=211,W0=212,X0=213,q0=214,Xa=0,qa=1,Ya=2,Ro=3,Za=4,$a=5,Ka=6,Ja=7,Mh=0,Y0=1,Z0=2,wi=0,bh=1,Sh=2,Eh=3,Pr=4,Th=5,wh=6,Ah=7;var Rh=300,$s=301,zo=302,_c=303,Mc=304,ri=1e3,ii=1001,ja=1002,en=1003,$0=1004;var Lr=1005;var Ge=1006,bc=1007;var bn=1008;var qe=1009,Ch=1010,Ih=1011,Fo=1012,Sc=1013,Yn=1014,zn=1015,yi=1016,Ec=1017,Tc=1018,Ks=1020,Ph=35902,Lh=35899,Nh=1021,Dh=1022,nn=1023,Ki=1026,es=1027,Bo=1028,wc=1029,Es=1030,Ac=1031;var Rc=1033,Nr=33776,Dr=33777,Ur=33778,Or=33779,Cc=35840,Ic=35841,Pc=35842,Lc=35843,Nc=36196,Dc=37492,Uc=37496,Oc=37488,zc=37489,zr=37490,Fc=37491,Bc=37808,kc=37809,Hc=37810,Vc=37811,Gc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,Zc=37817,$c=37818,Kc=37819,Jc=37820,jc=37821,Qc=36492,tl=36494,el=36495,nl=36283,il=36284,Fr=36285,sl=36286;var xr=2300,Qa=2301,Ga=2302,hh=2303,uh=2400,fh=2401,dh=2402;var K0=3200;var Uh=0,J0=1,Zn="",Je="srgb",vr="srgb-linear",yr="linear",Ne="srgb";var Wa=7680;var j0=519,Q0=512,tf=513,ef=514,Br=515,nf=516,sf=517,Oh=518,zh=519,of=35044;var kr="300 es",si=2e3,_r=2001;function rm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function am(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rf(){let n=Mr("canvas");return n.style.display="block",n}var n0={},Co=null;function Fh(...n){let t="THREE."+n.shift();Co?Co("log",t,...n):console.log(t,...n)}function af(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function se(...n){n=af(n);let t="THREE."+n.shift();if(Co)Co("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function re(...n){n=af(n);let t="THREE."+n.shift();if(Co)Co("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function pr(...n){let t=n.join(" ");t in n0||(n0[t]=!0,se(...n))}function cf(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}var lf={[Xa]:Xa,[Ya]:Ka,[Za]:Za,[Ro]:$a,[qa]:qa,[Ka]:Ya,[Ja]:Ja,[$a]:Ro},Si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],i0=1234567,mr=Math.PI/180,Io=180/Math.PI;function ko(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[e&63|128]+wn[e>>8&255]+"-"+wn[e>>16&255]+wn[e>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Bh(n,t){return(n%t+t)%t}function cm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function lm(n,t,e){return n!==t?(e-n)/(t-n):0}function gr(n,t,e){return(1-e)*n+e*t}function hm(n,t,e,i){return gr(n,t,1-Math.exp(-e*i))}function um(n,t=1){return t-Math.abs(Bh(n,t*2)-t)}function fm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function dm(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function pm(n,t){return n+Math.floor(Math.random()*(t-n+1))}function mm(n,t){return n+Math.random()*(t-n)}function gm(n){return n*(.5-Math.random())}function xm(n){n!==void 0&&(i0=n);let t=i0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vm(n){return n*mr}function ym(n){return n*Io}function _m(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Mm(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function kh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bm(n,t,e,i,s){let o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+i)/2),h=r((t+i)/2),d=o((t-i)/2),u=r((t-i)/2),p=o((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*h,a*c);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hf(n,t){if(t.constructor===Float32Array)return n;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function uf(n,t){if(t.constructor===Float32Array)return n;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ho={DEG2RAD:mr,RAD2DEG:Io,generateUUID:ko,clamp:Se,euclideanModulo:Bh,mapLinear:cm,inverseLerp:lm,lerp:gr,damp:hm,pingpong:um,smoothstep:fm,smootherstep:dm,randInt:pm,randFloat:mm,randFloatSpread:gm,seededRandom:xm,degToRad:vm,radToDeg:ym,isPowerOfTwo:_m,ceilPowerOfTwo:Mm,floorPowerOfTwo:kh,setQuaternionFromProperEuler:bm,normalize:uf,denormalize:hf},xe=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=o[r+0],p=o[r+1],g=o[r+2],y=o[r+3];if(d!==y||l!==u||c!==p||h!==g){let m=l*u+c*p+h*g+d*y;m<0&&(u=-u,p=-p,g=-g,y=-y,m=-m);let f=1-a;if(m<.9995){let x=Math.acos(m),E=Math.sin(x);f=Math.sin(f*x)/E,a=Math.sin(a*x)/E,l=l*f+u*a,c=c*f+p*a,h=h*f+g*a,d=d*f+y*a}else{l=l*f+u*a,c=c*f+p*a,h=h*f+g*a,d=d*f+y*a;let x=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=x,c*=x,h*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,o,r){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=o[r],u=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+h*d+l*p-c*u,t[e+1]=l*g+h*u+c*d-a*p,t[e+2]=c*g+h*p+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(o/2),u=l(i/2),p=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"YXZ":this._x=u*h*d+c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"ZXY":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d-u*p*g;break;case"ZYX":this._x=u*h*d-c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d+u*p*g;break;case"YZX":this._x=u*h*d+c*p*g,this._y=c*p*d+u*h*g,this._z=c*h*g-u*p*d,this._w=c*h*d-u*p*g;break;case"XZY":this._x=u*h*d-c*p*g,this._y=c*p*d-u*h*g,this._z=c*h*g+u*p*d,this._w=c*h*d+u*p*g;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-i*c,this._z=o*h+r*c+i*l-s*a,this._w=r*h-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},it=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(s0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(s0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),h=2*(a*e-o*s),d=2*(o*i-r*e);return this.x=e+l*c+r*d-a*h,this.y=i+l*h+a*c-o*d,this.z=s+l*d+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xl.copy(this).projectOnVector(t),this.sub(Xl)}reflect(t){return this.sub(Xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xl=new it,s0=new je,oe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],g=i[8],y=s[0],m=s[3],f=s[6],x=s[1],E=s[4],b=s[7],T=s[2],_=s[5],v=s[8];return o[0]=r*y+a*x+l*T,o[3]=r*m+a*E+l*_,o[6]=r*f+a*b+l*v,o[1]=c*y+h*x+d*T,o[4]=c*m+h*E+d*_,o[7]=c*f+h*b+d*v,o[2]=u*y+p*x+g*T,o[5]=u*m+p*E+g*_,o[8]=u*f+p*b+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-i*o*h+i*a*l+s*o*c-s*r*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,u=a*l-h*o,p=c*o-r*l,g=e*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*r)*y,t[3]=u*y,t[4]=(h*e-s*l)*y,t[5]=(s*o-a*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(r*e-i*o)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return pr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ql.makeScale(t,e)),this}rotate(t){return pr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ql.makeRotation(-t)),this}translate(t,e){return pr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ql=new oe,o0=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){let n={enabled:!0,workingColorSpace:vr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Ne&&(s.r=$i(s.r),s.g=$i(s.g),s.b=$i(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ne&&(s.r=Ao(s.r),s.g=Ao(s.g),s.b=Ao(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vr]:{primaries:t,whitePoint:i,transfer:yr,toXYZ:o0,fromXYZ:r0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:o0,fromXYZ:r0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),n}var be=Sm();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fo,tc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{fo===void 0&&(fo=Mr("canvas")),fo.width=t.width,fo.height=t.height;let s=fo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=fo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=$i(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($i(e[i]/255)*255):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Em=0,Po=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=ko(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Yl(s[r].image)):o.push(Yl(s[r]))}else o=Yl(s);i.url=o}return e||(t.images[this.uuid]=i),i}};function Yl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Tm=0,Zl=new it,Dn=class n extends Si{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ii,s=ii,o=Ge,r=bn,a=nn,l=qe,c=n.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ko(),this.name="",this.source=new Po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zl).x}get height(){return this.source.getSize(Zl).y}get depth(){return this.source.getSize(Zl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ri:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ri:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Rh;Dn.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],g=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,b=(p+1)/2,T=(f+1)/2,_=(h+u)/4,v=(d+y)/4,M=(g+m)/4;return E>b&&E>T?E<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(E),s=_/i,o=v/i):b>T?b<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(b),i=_/s,o=M/s):T<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),i=v/o,s=M/o),this.set(i,s,o,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-y)/x,this.z=(u-h)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ec=class extends Si{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=new Dn({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Po(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends ec{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ei=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nc=class extends Dn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=en,this.minFilter=en,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var le=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,o,r,a,l,c,h,d,u,p,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,h,d,u,p,g,y,m)}set(t,e,i,s,o,r,a,l,c,h,d,u,p,g,y,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/po.setFromMatrixColumn(t,0).length(),o=1/po.setFromMatrixColumn(t,1).length(),r=1/po.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){let u=r*h,p=r*d,g=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){let u=l*h,p=l*d,g=c*h,y=c*d;e[0]=u+y*a,e[4]=g*a-p,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=p*a-g,e[6]=y+u*a,e[10]=r*l}else if(t.order==="ZXY"){let u=l*h,p=l*d,g=c*h,y=c*d;e[0]=u-y*a,e[4]=-r*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*h,e[9]=y-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let u=r*h,p=r*d,g=a*h,y=a*d;e[0]=l*h,e[4]=g*c-p,e[8]=u*c+y,e[1]=l*d,e[5]=y*c+u,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let u=r*l,p=r*c,g=a*l,y=a*c;e[0]=l*h,e[4]=y-u*d,e[8]=g*d+p,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*d+g,e[10]=u-y*d}else if(t.order==="XZY"){let u=r*l,p=r*c,g=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+y,e[5]=r*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=y*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wm,t,Am)}lookAt(t,e,i){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),fs.crossVectors(i,Wn),fs.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),fs.crossVectors(i,Wn)),fs.normalize(),ba.crossVectors(Wn,fs),s[0]=fs.x,s[4]=ba.x,s[8]=Wn.x,s[1]=fs.y,s[5]=ba.y,s[9]=Wn.y,s[2]=fs.z,s[6]=ba.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],g=i[2],y=i[6],m=i[10],f=i[14],x=i[3],E=i[7],b=i[11],T=i[15],_=s[0],v=s[4],M=s[8],P=s[12],I=s[1],U=s[5],F=s[9],B=s[13],C=s[2],z=s[6],D=s[10],L=s[14],N=s[3],H=s[7],w=s[11],S=s[15];return o[0]=r*_+a*I+l*C+c*N,o[4]=r*v+a*U+l*z+c*H,o[8]=r*M+a*F+l*D+c*w,o[12]=r*P+a*B+l*L+c*S,o[1]=h*_+d*I+u*C+p*N,o[5]=h*v+d*U+u*z+p*H,o[9]=h*M+d*F+u*D+p*w,o[13]=h*P+d*B+u*L+p*S,o[2]=g*_+y*I+m*C+f*N,o[6]=g*v+y*U+m*z+f*H,o[10]=g*M+y*F+m*D+f*w,o[14]=g*P+y*B+m*L+f*S,o[3]=x*_+E*I+b*C+T*N,o[7]=x*v+E*U+b*z+T*H,o[11]=x*M+E*F+b*D+T*w,o[15]=x*P+E*B+b*L+T*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],g=t[3],y=t[7],m=t[11],f=t[15],x=l*p-c*u,E=a*p-c*d,b=a*u-l*d,T=r*p-c*h,_=r*u-l*h,v=r*d-a*h;return e*(y*x-m*E+f*b)-i*(g*x-m*T+f*_)+s*(g*E-y*T+f*v)-o*(g*b-y*_+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(r*h-a*c)-i*(o*h-a*l)+s*(o*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],g=t[12],y=t[13],m=t[14],f=t[15],x=e*a-i*r,E=e*l-s*r,b=e*c-o*r,T=i*l-s*a,_=i*c-o*a,v=s*c-o*l,M=h*y-d*g,P=h*m-u*g,I=h*f-p*g,U=d*m-u*y,F=d*f-p*y,B=u*f-p*m,C=x*B-E*F+b*U+T*I-_*P+v*M;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return t[0]=(a*B-l*F+c*U)*z,t[1]=(s*F-i*B-o*U)*z,t[2]=(y*v-m*_+f*T)*z,t[3]=(u*_-d*v-p*T)*z,t[4]=(l*I-r*B-c*P)*z,t[5]=(e*B-s*I+o*P)*z,t[6]=(m*b-g*v-f*E)*z,t[7]=(h*v-u*b+p*E)*z,t[8]=(r*F-a*I+c*M)*z,t[9]=(i*I-e*F-o*M)*z,t[10]=(g*_-y*b+f*x)*z,t[11]=(d*b-h*_-p*x)*z,t[12]=(a*P-r*U-l*M)*z,t[13]=(e*U-i*P+s*M)*z,t[14]=(y*E-g*T-m*x)*z,t[15]=(h*T-d*E+u*x)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,d=a+a,u=o*c,p=o*h,g=o*d,y=r*h,m=r*d,f=a*d,x=l*c,E=l*h,b=l*d,T=i.x,_=i.y,v=i.z;return s[0]=(1-(y+f))*T,s[1]=(p+b)*T,s[2]=(g-E)*T,s[3]=0,s[4]=(p-b)*_,s[5]=(1-(u+f))*_,s[6]=(m+x)*_,s[7]=0,s[8]=(g+E)*v,s[9]=(m-x)*v,s[10]=(1-(u+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=po.set(s[0],s[1],s[2]).length(),a=po.set(s[4],s[5],s[6]).length(),l=po.set(s[8],s[9],s[10]).length();o<0&&(r=-r),fi.copy(this);let c=1/r,h=1/a,d=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=d,fi.elements[9]*=d,fi.elements[10]*=d,e.setFromRotationMatrix(fi),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=si,l=!1){let c=this.elements,h=2*o/(e-t),d=2*o/(i-s),u=(e+t)/(e-t),p=(i+s)/(i-s),g,y;if(l)g=o/(r-o),y=r*o/(r-o);else if(a===si)g=-(r+o)/(r-o),y=-2*r*o/(r-o);else if(a===_r)g=-r/(r-o),y=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=si,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),p=-(i+s)/(i-s),g,y;if(l)g=1/(r-o),y=r/(r-o);else if(a===si)g=-2/(r-o),y=-(r+o)/(r-o);else if(a===_r)g=-1/(r-o),y=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},po=new it,fi=new le,wm=new it(0,0,0),Am=new it(1,1,1),fs=new it,ba=new it,Wn=new it,a0=new le,c0=new je,On=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return a0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(a0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return c0.setFromEuler(this),this.setFromQuaternion(c0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var br=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rm=0,l0=new it,mo=new je,Wi=new le,Sa=new it,cr=new it,Cm=new it,Im=new je,h0=new it(1,0,0),u0=new it(0,1,0),f0=new it(0,0,1),d0={type:"added"},Pm={type:"removed"},go={type:"childadded",child:null},$l={type:"childremoved",child:null},ai=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ko(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new it,e=new On,i=new je,s=new it(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new oe}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.multiply(mo),this}rotateOnWorldAxis(t,e){return mo.setFromAxisAngle(t,e),this.quaternion.premultiply(mo),this}rotateX(t){return this.rotateOnAxis(h0,t)}rotateY(t){return this.rotateOnAxis(u0,t)}rotateZ(t){return this.rotateOnAxis(f0,t)}translateOnAxis(t,e){return l0.copy(t).applyQuaternion(this.quaternion),this.position.add(l0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(h0,t)}translateY(t){return this.translateOnAxis(u0,t)}translateZ(t){return this.translateOnAxis(f0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sa.copy(t):Sa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(cr,Sa,this.up):Wi.lookAt(Sa,cr,this.up),this.quaternion.setFromRotationMatrix(Wi),s&&(Wi.extractRotation(s.matrixWorld),mo.setFromRotationMatrix(Wi),this.quaternion.premultiply(mo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(d0),go.child=t,this.dispatchEvent(go),go.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pm),$l.child=t,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(d0),go.child=t,this.dispatchEvent(go),go.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,Cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ai.DEFAULT_UP=new it(0,1,0);ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oi=class extends ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lm={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),f=this._getHandJoint(c,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new oi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Kl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var fe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=Bh(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=Kl(r,o,t+1/3),this.g=Kl(r,o,t),this.b=Kl(r,o,t-1/3)}return be.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function i(o){o!==void 0&&parseFloat(o)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let i=ff[t.toLowerCase()];return i!==void 0?this.setHex(i,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=Ao(t.r),this.g=Ao(t.g),this.b=Ao(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return be.workingToColorSpace(An.copy(this),t),Math.round(Se(An.r*255,0,255))*65536+Math.round(Se(An.g*255,0,255))*256+Math.round(Se(An.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(An.copy(this),e);let i=An.r,s=An.g,o=An.b,r=Math.max(i,s,o),a=Math.min(i,s,o),l,c,h=(a+r)/2;if(a===r)l=0,c=0;else{let d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case i:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-i)/d+2;break;case o:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Je){be.workingToColorSpace(An.copy(this),t);let e=An.r,i=An.g,s=An.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(Ea);let i=gr(ds.h,Ea.h,e),s=gr(ds.s,Ea.s,e),o=gr(ds.l,Ea.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new fe;fe.NAMES=ff;var Vs=class extends ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new it,Xi=new it,Jl=new it,qi=new it,xo=new it,vo=new it,p0=new it,jl=new it,Ql=new it,th=new it,eh=new we,nh=new we,ih=new we,xs=class n{constructor(t=new it,e=new it,i=new it){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),di.subVectors(t,e),s.cross(di);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){di.subVectors(s,e),Xi.subVectors(i,e),Jl.subVectors(t,e);let r=di.dot(di),a=di.dot(Xi),l=di.dot(Jl),c=Xi.dot(Xi),h=Xi.dot(Jl),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;let u=1/d,p=(c*l-a*h)*u,g=(r*h-a*l)*u;return o.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,qi.x),l.addScaledVector(r,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return eh.setScalar(0),nh.setScalar(0),ih.setScalar(0),eh.fromBufferAttribute(t,e),nh.fromBufferAttribute(t,i),ih.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(eh,o.x),r.addScaledVector(nh,o.y),r.addScaledVector(ih,o.z),r}static isFrontFacing(t,e,i,s){return di.subVectors(i,e),Xi.subVectors(t,e),di.cross(Xi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),di.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,r,a;xo.subVectors(s,i),vo.subVectors(o,i),jl.subVectors(t,i);let l=xo.dot(jl),c=vo.dot(jl);if(l<=0&&c<=0)return e.copy(i);Ql.subVectors(t,s);let h=xo.dot(Ql),d=vo.dot(Ql);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return r=l/(l-h),e.copy(i).addScaledVector(xo,r);th.subVectors(t,o);let p=xo.dot(th),g=vo.dot(th);if(g>=0&&p<=g)return e.copy(o);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(vo,a);let m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return p0.subVectors(o,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(p0,a);let f=1/(m+y+u);return r=y*f,a=u*f,e.copy(i).addScaledVector(xo,r).addScaledVector(vo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,pi):pi.fromBufferAttribute(o,r),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ta.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(t.matrixWorld),this.union(Ta)}let s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lr),wa.subVectors(this.max,lr),yo.subVectors(t.a,lr),_o.subVectors(t.b,lr),Mo.subVectors(t.c,lr),ps.subVectors(_o,yo),ms.subVectors(Mo,_o),Fs.subVectors(yo,Mo);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Fs.z,Fs.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Fs.z,0,-Fs.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Fs.y,Fs.x,0];return!sh(e,yo,_o,Mo,wa)||(e=[1,0,0,0,1,0,0,0,1],!sh(e,yo,_o,Mo,wa))?!1:(Aa.crossVectors(ps,ms),e=[Aa.x,Aa.y,Aa.z],sh(e,yo,_o,Mo,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new it,new it,new it,new it,new it,new it,new it,new it],pi=new it,Ta=new ci,yo=new it,_o=new it,Mo=new it,ps=new it,ms=new it,Fs=new it,lr=new it,wa=new it,Aa=new it,Bs=new it;function sh(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Bs.fromArray(n,o);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),l=t.dot(Bs),c=e.dot(Bs),h=i.dot(Bs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tn=new it,Ra=new xe,Nm=0,De=class extends Si{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=of,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ra.fromBufferAttribute(this,e),Ra.applyMatrix3(t),this.setXY(e,Ra.x,Ra.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uf(t,this.array)}};var Gs=class extends De{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ws=class extends De{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var pe=class extends De{constructor(t,e,i){super(new Float32Array(t),e,i)}},Dm=new ci,hr=new it,oh=new it,Ti=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Dm.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(hr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(oh)),this.expandByPoint(hr.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Um=0,ni=new le,rh=new ai,bo=new it,Xn=new ci,ur=new ci,pn=new it,Pe=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=ko(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rm(t)?Ws:Gs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new oe().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ni.makeRotationFromQuaternion(t),this.applyMatrix4(ni),this}rotateX(t){return ni.makeRotationX(t),this.applyMatrix4(ni),this}rotateY(t){return ni.makeRotationY(t),this.applyMatrix4(ni),this}rotateZ(t){return ni.makeRotationZ(t),this.applyMatrix4(ni),this}translate(t,e,i){return ni.makeTranslation(t,e,i),this.applyMatrix4(ni),this}scale(t,e,i){return ni.makeScale(t,e,i),this.applyMatrix4(ni),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];Xn.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){let a=e[o];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(Xn.min,ur.min),Xn.expandByPoint(pn),pn.addVectors(Xn.max,ur.max),Xn.expandByPoint(pn)):(Xn.expandByPoint(ur.min),Xn.expandByPoint(ur.max))}Xn.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)pn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(pn));if(e)for(let o=0,r=e.length;o<r;o++){let a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pn.fromBufferAttribute(a,c),l&&(bo.fromBufferAttribute(t,c),pn.add(bo)),s=Math.max(s,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new De(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new it,l[P]=new it;let h=new it,d=new it,u=new it,p=new xe,g=new xe,y=new xe,m=new it,f=new it;function x(P,I,U){c[P]=c[I]=c[U]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,I),u.fromBufferAttribute(i,U),p.fromBufferAttribute(o,P),g.fromBufferAttribute(o,I),y.fromBufferAttribute(o,U),d.sub(h),u.sub(h),g.sub(p),y.sub(p);let F=1/(g.x*y.y-y.x*g.y);isFinite(F)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(F),f.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(F),a[P].add(m),a[I].add(m),a[U].add(m),l[P].add(f),l[I].add(f),l[U].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,I=E.length;P<I;++P){let U=E[P],F=U.start,B=U.count;for(let C=F,z=F+B;C<z;C+=3)x(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new it,T=new it,_=new it,v=new it;function M(P){_.fromBufferAttribute(s,P),v.copy(_);let I=a[P];b.copy(I),b.sub(_.multiplyScalar(_.dot(I))).normalize(),T.crossVectors(v,I);let F=T.dot(l[P])<0?-1:1;r.setXYZW(P,b.x,b.y,b.z,F)}for(let P=0,I=i.count;P<I;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new De(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new it,o=new it,r=new it,a=new it,l=new it,c=new it,h=new it,d=new it;if(t)for(let u=0,p=t.count;u<p;u+=3){let g=t.getX(u+0),y=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,y),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let f=0;f<h;f++)u[g++]=c[p++]}return new De(u,h,d)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let o=t.morphAttributes;for(let c in o){let h=[],d=o[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,h=r.length;c<h;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ah=new it,Om=new it,zm=new oe,mi=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ah.subVectors(i,e).cross(Om.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ah),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||zm.getNormalMatrix(t),s=this.coplanarPoint(ah).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fm=0,Xs=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=ko(),this.name="",this.type="Material",this.blending=Oo,this.side=Ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yh,this.blendDst=_h,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=j0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(e){let o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new xe().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Zi=new it,ch=new it,Ca=new it,Ia=new it,ic=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ch.copy(t).add(e).multiplyScalar(.5),Ca.copy(e).sub(t).normalize(),Ia.copy(this.origin).sub(ch);let o=t.distanceTo(e)*.5,r=-this.direction.dot(Ca),a=Ia.dot(this.direction),l=-Ia.dot(Ca),c=Ia.lengthSq(),h=Math.abs(1-r*r),d,u,p,g;if(h>0)if(d=r*l-a,u=r*a-l,g=o*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,p=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=o,d=Math.max(0,-(r*u+a)),p=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(r*u+a)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-l),o),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-o,-l),o),p=u*(u+2*l)+c):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-l),o),p=-d*d+u*(u+2*l)+c);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ch).addScaledVector(Ca,u),p}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let i=Zi.dot(this.direction),s=Zi.dot(Zi)-i*i,o=t.radius*t.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(o=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(o=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,s,o){let r=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-r.x,u=t.y-r.y,p=t.z-r.z,g=e.x-r.x,y=e.y-r.y,m=e.z-r.z,f=i.x-r.x,x=i.y-r.y,E=i.z-r.z,b=Math.abs(l),T=Math.abs(c),_=Math.abs(h),v,M,P,I,U,F,B,C,z,D,L,N;if(b>=T&&b>=_?(P=l,F=d,z=g,N=f,l>=0?(v=c,M=h,I=u,U=p,B=y,C=m,D=x,L=E):(v=h,M=c,I=p,U=u,B=m,C=y,D=E,L=x)):T>=_?(P=c,F=u,z=y,N=x,c>=0?(v=h,M=l,I=p,U=d,B=m,C=g,D=E,L=f):(v=l,M=h,I=d,U=p,B=g,C=m,D=f,L=E)):(P=h,F=p,z=m,N=E,h>=0?(v=l,M=c,I=d,U=u,B=g,C=y,D=f,L=x):(v=c,M=l,I=u,U=d,B=y,C=g,D=x,L=f)),P===0)return null;let H=v/P,w=M/P,S=1/P,R=I-H*F,W=U-w*F,A=B-H*z,O=C-w*z,q=D-H*N,k=L-w*N,V=q*O-k*A,X=R*k-W*q,J=A*W-O*R;if(s){if(V<0||X<0||J<0)return null}else if((V<0||X<0||J<0)&&(V>0||X>0||J>0))return null;let j=V+X+J;if(j===0)return null;let et=S*(V*F+X*z+J*N);return(j>0?et<0:et>0)?null:this.at(et/j,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vs=class extends Xs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},m0=new le,ks=new ic,Pa=new Ti,g0=new it,La=new it,Na=new it,Da=new it,lh=new it,Ua=new it,x0=new it,Oa=new it,he=class extends ai{constructor(t=new Pe,e=new vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){Ua.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let h=a[l],d=o[l];h!==0&&(lh.fromBufferAttribute(d,t),r?Ua.addScaledVector(lh,h):Ua.addScaledVector(lh.sub(e),h))}e.add(Ua)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(o),ks.copy(t.ray).recast(t.near),!(Pa.containsPoint(ks.origin)===!1&&(ks.intersectSphere(Pa,g0)===null||ks.origin.distanceToSquared(g0)>(t.far-t.near)**2))&&(m0.copy(o).invert(),ks.copy(t.ray).applyMatrix4(m0),!(i.boundingBox!==null&&ks.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ks)))}_computeIntersections(t,e,i){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,y=u.length;g<y;g++){let m=u[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=x,T=E;b<T;b+=3){let _=a.getX(b),v=a.getX(b+1),M=a.getX(b+2);s=za(this,f,t,i,c,h,d,_,v,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let x=a.getX(m),E=a.getX(m+1),b=a.getX(m+2);s=za(this,r,t,i,c,h,d,x,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,y=u.length;g<y;g++){let m=u[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=x,T=E;b<T;b+=3){let _=b,v=b+1,M=b+2;s=za(this,f,t,i,c,h,d,_,v,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let x=m,E=m+1,b=m+2;s=za(this,r,t,i,c,h,d,x,E,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Bm(n,t,e,i,s,o,r,a){let l;if(t.side===Mn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===Ss,a),l===null)return null;Oa.copy(a),Oa.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Oa);return c<e.near||c>e.far?null:{distance:c,point:Oa.clone(),object:n}}function za(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,La),n.getVertexPosition(l,Na),n.getVertexPosition(c,Da);let h=Bm(n,t,e,i,La,Na,Da,x0);if(h){let d=new it;xs.getBarycoord(x0,La,Na,Da,d),s&&(h.uv=xs.getInterpolatedAttribute(s,a,l,c,d,new xe)),o&&(h.uv1=xs.getInterpolatedAttribute(o,a,l,c,d,new xe)),r&&(h.normal=xs.getInterpolatedAttribute(r,a,l,c,d,new it),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new it,materialIndex:0};xs.getNormal(La,Na,Da,u.normal),h.face=u,h.barycoord=d}return h}var gi=class extends Dn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=en,h=en,d,u){super(null,r,a,l,c,h,s,o,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _n=class extends De{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},So=new le,v0=new le,Fa=[],y0=new ci,km=new le,fr=new he,dr=new Ti,Ji=class extends he{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _n(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,km)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,So),y0.copy(t.boundingBox).applyMatrix4(So),this.boundingBox.union(y0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,So),dr.copy(t.boundingSphere).applyMatrix4(So),this.boundingSphere.union(dr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(fr.geometry=this.geometry,fr.material=this.material,fr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),dr.copy(this.boundingSphere),dr.applyMatrix4(i),t.ray.intersectsSphere(dr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,So),v0.multiplyMatrices(i,So),fr.matrixWorld=v0,fr.raycast(t,Fa);for(let r=0,a=Fa.length;r<a;r++){let l=Fa[r];l.instanceId=o,l.object=this,e.push(l)}Fa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _n(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new gi(new Float32Array(s*this.count),s,this.count,Bo,zn));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return o[l]=a,o.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hs=new Ti,Hm=new xe(.5,.5),Ba=new it,qs=class{constructor(t=new mi,e=new mi,i=new mi,s=new mi,o=new mi,r=new mi){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=si,i=!1){let s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],h=o[4],d=o[5],u=o[6],p=o[7],g=o[8],y=o[9],m=o[10],f=o[11],x=o[12],E=o[13],b=o[14],T=o[15];if(s[0].setComponents(c-r,p-h,f-g,T-x).normalize(),s[1].setComponents(c+r,p+h,f+g,T+x).normalize(),s[2].setComponents(c+a,p+d,f+y,T+E).normalize(),s[3].setComponents(c-a,p-d,f-y,T-E).normalize(),i)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,p-u,f-m,T-b).normalize();else if(s[4].setComponents(c-l,p-u,f-m,T-b).normalize(),e===si)s[5].setComponents(c+l,p+u,f+m,T+b).normalize();else if(e===_r)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=Hm.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ba.x=s.normal.x>0?t.max.x:t.min.x,Ba.y=s.normal.y>0?t.max.y:t.min.y,Ba.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_0=new le,sc=class n{constructor(){this.coordinateSystem=si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let o=e[s];_0.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[s]===void 0&&(i[s]=new qs),i[s].setFromProjectionMatrix(_0,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Sr=class extends Dn{constructor(t=[],e=$s,i,s,o,r,a,l,c,h){super(t,e,i,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ji=class extends Dn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends Dn{constructor(t,e,i=Yn,s,o,r,a=en,l=en,c,h=Ki,d=1){if(h!==Ki&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,o,r,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Po(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Er=class extends xi{constructor(t,e=Yn,i=$s,s,o,r=en,a=en,l,c=Ki){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,o,r,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tr=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},No=class n extends Pe{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],h=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function g(y,m,f,x,E,b,T,_,v,M,P){let I=b/v,U=T/M,F=b/2,B=T/2,C=_/2,z=v+1,D=M+1,L=0,N=0,H=new it;for(let w=0;w<D;w++){let S=w*U-B;for(let R=0;R<z;R++){let W=R*I-F;H[y]=W*x,H[m]=S*E,H[f]=C,c.push(H.x,H.y,H.z),H[y]=0,H[m]=0,H[f]=_>0?1:-1,h.push(H.x,H.y,H.z),d.push(R/v),d.push(1-w/M),L+=1}}for(let w=0;w<M;w++)for(let S=0;S<v;S++){let R=u+S+z*w,W=u+S+z*(w+1),A=u+(S+1)+z*(w+1),O=u+(S+1)+z*w;l.push(R,W,O),l.push(W,A,O),N+=6}a.addGroup(p,N,P),p+=N,u+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var oc=class n extends Pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let o=[],r=[];a(s),c(i),h(),this.setAttribute("position",new pe(o,3)),this.setAttribute("normal",new pe(o.slice(),3)),this.setAttribute("uv",new pe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let E=new it,b=new it,T=new it;for(let _=0;_<e.length;_+=3)p(e[_+0],E),p(e[_+1],b),p(e[_+2],T),l(E,b,T,x)}function l(x,E,b,T){let _=T+1,v=[];for(let M=0;M<=_;M++){v[M]=[];let P=x.clone().lerp(b,M/_),I=E.clone().lerp(b,M/_),U=_-M;for(let F=0;F<=U;F++)F===0&&M===_?v[M][F]=P:v[M][F]=P.clone().lerp(I,F/U)}for(let M=0;M<_;M++)for(let P=0;P<2*(_-M)-1;P++){let I=Math.floor(P/2);P%2===0?(u(v[M][I+1]),u(v[M+1][I]),u(v[M][I])):(u(v[M][I+1]),u(v[M+1][I+1]),u(v[M+1][I]))}}function c(x){let E=new it;for(let b=0;b<o.length;b+=3)E.x=o[b+0],E.y=o[b+1],E.z=o[b+2],E.normalize().multiplyScalar(x),o[b+0]=E.x,o[b+1]=E.y,o[b+2]=E.z}function h(){let x=new it;for(let E=0;E<o.length;E+=3){x.x=o[E+0],x.y=o[E+1],x.z=o[E+2];let b=m(x)/2/Math.PI+.5,T=f(x)/Math.PI+.5;r.push(b,1-T)}g(),d()}function d(){for(let x=0;x<r.length;x+=6){let E=r[x+0],b=r[x+2],T=r[x+4],_=Math.max(E,b,T),v=Math.min(E,b,T);_>.9&&v<.1&&(E<.2&&(r[x+0]+=1),b<.2&&(r[x+2]+=1),T<.2&&(r[x+4]+=1))}}function u(x){o.push(x.x,x.y,x.z)}function p(x,E){let b=x*3;E.x=t[b+0],E.y=t[b+1],E.z=t[b+2]}function g(){let x=new it,E=new it,b=new it,T=new it,_=new xe,v=new xe,M=new xe;for(let P=0,I=0;P<o.length;P+=9,I+=6){x.set(o[P+0],o[P+1],o[P+2]),E.set(o[P+3],o[P+4],o[P+5]),b.set(o[P+6],o[P+7],o[P+8]),_.set(r[I+0],r[I+1]),v.set(r[I+2],r[I+3]),M.set(r[I+4],r[I+5]),T.copy(x).add(E).add(b).divideScalar(3);let U=m(T);y(_,I+0,x,U),y(v,I+2,E,U),y(M,I+4,b,U)}}function y(x,E,b,T){T<0&&x.x===1&&(r[E]=x.x-1),b.x===0&&b.z===0&&(r[E]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var wr=class n extends oc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Qi=class n extends Pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,p=[],g=[],y=[],m=[];for(let f=0;f<h;f++){let x=f*u-r;for(let E=0;E<c;E++){let b=E*d-o;g.push(b,-x,0),y.push(0,0,1),m.push(E/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){let E=x+c*f,b=x+c*(f+1),T=x+1+c*(f+1),_=x+1+c*f;p.push(E,b,_),p.push(b,T,_)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ar=class n extends Pe{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(r+a,Math.PI),c=0,h=[],d=new it,u=new it,p=[],g=[],y=[],m=[];for(let f=0;f<=i;f++){let x=[],E=f/i,b=r+E*a,T=t*Math.cos(b),_=Math.sqrt(t*t-T*T),v=0;f===0&&r===0?v=.5/e:f===i&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let P=M/e,I=s+P*o;d.x=-_*Math.cos(I),d.y=T,d.z=_*Math.sin(I),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(P+v,1-E),x.push(c++)}h.push(x)}for(let f=0;f<i;f++)for(let x=0;x<e;x++){let E=h[f][x+1],b=h[f][x],T=h[f+1][x],_=h[f+1][x+1];(f!==0||r>0)&&p.push(E,b,_),(f!==i-1||l<Math.PI)&&p.push(b,T,_)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Js(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(M0(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(M0(s[0])){let o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=Js(n[e]);for(let s in i)t[s]=i[s]}return t}function M0(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Vm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Vh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var df={clone:Js,merge:Rn},Gm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Xs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=Vm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new fe().setHex(s.value);break;case"v2":this.uniforms[i].value=new xe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new it().fromArray(s.value);break;case"v4":this.uniforms[i].value=new we().fromArray(s.value);break;case"m3":this.uniforms[i].value=new oe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new le().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},rc=class extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ac=class extends Xs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=K0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cc=class extends Xs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Eo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ka(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ys=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let r;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=e[++i],t<s)break t}r=e.length;break e}if(!(t>=o)){let a=e[1];t<a&&(i=2,o=a);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=e[--i-1],t>=o)break t}r=i,i=0;break e}break n}for(;i<r;){let a=i+r>>>1;t<e[a]?r=a:i=a+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=i[o+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lc=class extends ys{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,r=t+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case fh:o=t,a=2*e-i;break;case dh:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:r=t,l=2*i-e;break;case dh:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=o*h,this._offsetNext=r*h}interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,f=-u*m+2*u*y-u*g,x=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,E=(-1-p)*m+(1.5+p)*y+.5*g,b=p*m-p*y;for(let T=0;T!==a;++T)o[T]=f*r[h+T]+x*r[c+T]+E*r[l+T]+b*r[d+T];return o}},hc=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==a;++u)o[u]=r[c+u]*d+r[l+u]*h;return o}},uc=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fc=class extends ys{interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(s-e),y=1-g;for(let m=0;m!==a;++m)o[m]=r[c+m]*y+r[l+m]*g;return o}let u=a*2,p=t-1;for(let g=0;g!==a;++g){let y=r[c+g],m=r[l+g],f=p*u+g*2,x=d[f],E=d[f+1],b=t*u+g*2,T=h[b],_=h[b+1],v=qm(i,e,x,T,s);o[g]=pf(v,y,E,_,m)}return o}};function pf(n,t,e,i,s){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*s}function Xm(n,t,e,i,s){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(s-i)}function qm(n,t,e,i,s){let o=(n-t)/(s-t);for(let r=0;r<8;r++){let a=pf(o,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Xm(o,t,e,i,s);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-a/l))}return o}var qn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Eo(e,this.TimeBufferType),this.values=Eo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Eo(t.times,Array),values:Eo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ka(t.settings)&&(i.settings={inTangents:Eo(t.settings.inTangents,Array),outTangents:Eo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case xr:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Ga:e=this.InterpolantFactoryMethodSmooth;break;case hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return se("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ka(this.settings)&&(b0(this.settings.inTangents,t),b0(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ka(this.settings)&&(S0(this.settings.inTangents,t),S0(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<t;)++o;for(;r!==-1&&i[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){re("KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(s!==void 0&&am(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ga,o=t.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let y=e[d+g];if(y!==e[u+g]||y!==e[p+g]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let d=a*i,u=r*i;for(let p=0;p!==i;++p)e[u+p]=e[d+p]}++r}}if(o>0){t[r]=t[o];for(let a=o*i,l=r*i,c=0;c!==i;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function b0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function S0(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}qn.prototype.ValueTypeName="";qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Qa;var _s=class extends qn{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=xr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};dc.prototype.ValueTypeName="color";var pc=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};pc.prototype.ValueTypeName="number";var mc=class extends ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)je.slerpFlat(o,0,r,c-a,r,c,l);return o}},Rr=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends qn{constructor(t,e,i){super(t,e,i)}};Ms.prototype.ValueTypeName="string";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=xr;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends qn{constructor(t,e,i,s){super(t,e,i,s)}};gc.prototype.ValueTypeName="vector";var xc=class{constructor(t,e,i){let s=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,o===!1&&s.onStart!==void 0&&s.onStart(h,r,a),o=!0},this.itemEnd=function(h){r++,s.onProgress!==void 0&&s.onProgress(h,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new xc,vc=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=new it,Va=new je,bi=new it,Cr=class extends ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ha,Va,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Va,bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ha,Va,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ha,Va,bi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new it,E0=new xe,T0=new xe,Nn=class extends Cr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Io*2*Math.atan(Math.tan(mr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,E0,T0),e.subVectors(T0,E0)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bs=class extends Cr{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var vi=class extends Pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var To=-90,wo=1,Do=class extends ai{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Nn(To,wo,t,e);s.layers=this.layers,this.add(s);let o=new Nn(To,wo,t,e);o.layers=this.layers,this.add(o);let r=new Nn(To,wo,t,e);r.layers=this.layers,this.add(r);let a=new Nn(To,wo,t,e);a.layers=this.layers,this.add(a);let l=new Nn(To,wo,t,e);l.layers=this.layers,this.add(l);let c=new Nn(To,wo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(let c of e)this.remove(c);if(t===si)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},yc=class extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gh="\\[\\]\\.:\\/",Ym=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",Zm="[^"+Gh.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",Wh),Km=/(WCOD+)?/.source.replace("WCOD",Zm),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),jm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),Qm=new RegExp("^"+$m+Km+Jm+jm+"$"),t1=["material","materials","bones","map"],ph=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(t){let e=Qm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);t1.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=ph;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);var mh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}};function Xh(n,t,e,i){let s=e1(i);switch(e){case Nh:return n*t;case Bo:return n*t/s.components*s.byteLength;case wc:return n*t/s.components*s.byteLength;case Es:return n*t*2/s.components*s.byteLength;case Ac:return n*t*2/s.components*s.byteLength;case Dh:return n*t*3/s.components*s.byteLength;case nn:return n*t*4/s.components*s.byteLength;case Rc:return n*t*4/s.components*s.byteLength;case Nr:case Dr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Or:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ic:case Lc:return Math.max(n,16)*Math.max(t,8)/4;case Cc:case Pc:return Math.max(n,8)*Math.max(t,8)/2;case Nc:case Dc:case Oc:case zc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uc:case zr:case Fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Qc:case tl:case el:return Math.ceil(n/4)*Math.ceil(t/4)*16;case nl:case il:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Fr:case sl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e1(n){switch(n){case qe:case Ch:return{byteLength:1,components:1};case Fo:case Ih:case yi:return{byteLength:2,components:1};case Ec:case Tc:return{byteLength:2,components:4};case Yn:case Sc:case zn:return{byteLength:4,components:1};case Ph:case Lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function zf(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function i1(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,h);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let y=d[p];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var s1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o1=`#ifdef USE_ALPHAHASH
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
#endif`,r1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,h1=`#ifdef USE_AOMAP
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
#endif`,u1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f1=`#ifdef USE_BATCHING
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
#endif`,d1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,m1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,g1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x1=`#ifdef USE_IRIDESCENCE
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
#endif`,v1=`#ifdef USE_BUMPMAP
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
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,S1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,A1=`#define PI 3.141592653589793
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
} // validated`,R1=`vec3 transformedNormal = objectNormal;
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
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N1="gl_FragColor = linearToOutputTexel( gl_FragColor );",D1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,U1=`#ifdef USE_ENVMAP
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
#endif`,O1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,k1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W1=`#ifdef USE_GRADIENTMAP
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
}`,X1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$1=`#ifdef USE_ENVMAP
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
#endif`,K1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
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
#endif`,eg=`uniform sampler2D dfgLUT;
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
}`,ng=`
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ug=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dg=`#if defined( USE_POINTS_UV )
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
#endif`,pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xg=`#if defined( USE_MORPHCOLORS )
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
#endif`,vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,wg=`#ifdef USE_NORMALMAP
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
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vg=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wg=`#ifdef USE_SKINNING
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
#endif`,Xg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ix=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sx=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rx=`uniform float backgroundBlurriness;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lx=`#include <common>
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
}`,hx=`#if DEPTH_PACKING == 3200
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
}`,ux=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,px=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`uniform float scale;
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
}`,gx=`uniform vec3 diffuse;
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
}`,xx=`#include <common>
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
}`,vx=`uniform vec3 diffuse;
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
}`,yx=`#define LAMBERT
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
}`,_x=`#define LAMBERT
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
}`,Mx=`#define MATCAP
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
}`,bx=`#define MATCAP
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
}`,Sx=`#define NORMAL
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
}`,Ex=`#define NORMAL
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
}`,Tx=`#define PHONG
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
}`,wx=`#define PHONG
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
}`,Ax=`#define STANDARD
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
}`,Rx=`#define STANDARD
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
}`,Cx=`#define TOON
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
}`,Ix=`#define TOON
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
}`,Px=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Nx=`#include <common>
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
}`,Dx=`uniform vec3 color;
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
}`,Ux=`uniform float rotation;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:s1,alphahash_pars_fragment:o1,alphamap_fragment:r1,alphamap_pars_fragment:a1,alphatest_fragment:c1,alphatest_pars_fragment:l1,aomap_fragment:h1,aomap_pars_fragment:u1,batching_pars_vertex:f1,batching_vertex:d1,begin_vertex:p1,beginnormal_vertex:m1,bsdfs:g1,iridescence_fragment:x1,bumpmap_pars_fragment:v1,clipping_planes_fragment:y1,clipping_planes_pars_fragment:_1,clipping_planes_pars_vertex:M1,clipping_planes_vertex:b1,color_fragment:S1,color_pars_fragment:E1,color_pars_vertex:T1,color_vertex:w1,common:A1,defaultnormal_vertex:R1,displacementmap_pars_vertex:C1,displacementmap_vertex:I1,emissivemap_fragment:P1,emissivemap_pars_fragment:L1,colorspace_fragment:N1,colorspace_pars_fragment:D1,envmap_fragment:U1,envmap_common_pars_fragment:O1,envmap_pars_fragment:z1,envmap_pars_vertex:F1,envmap_physical_pars_fragment:$1,envmap_vertex:B1,fog_vertex:k1,fog_pars_vertex:H1,fog_fragment:V1,fog_pars_fragment:G1,gradientmap_pars_fragment:W1,lightmap_pars_fragment:X1,lights_lambert_fragment:q1,lights_lambert_pars_fragment:Y1,lights_pars_begin:Z1,lights_toon_fragment:K1,lights_toon_pars_fragment:J1,lights_phong_fragment:j1,lights_phong_pars_fragment:Q1,lights_physical_fragment:tg,lights_physical_pars_fragment:eg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,lightprobes_pars_fragment:og,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:ag,logdepthbuf_pars_vertex:cg,logdepthbuf_vertex:lg,map_fragment:hg,map_pars_fragment:ug,map_particle_fragment:fg,map_particle_pars_fragment:dg,metalnessmap_fragment:pg,metalnessmap_pars_fragment:mg,morphinstance_vertex:gg,morphcolor_vertex:xg,morphnormal_vertex:vg,morphtarget_pars_vertex:yg,morphtarget_vertex:_g,normal_fragment_begin:Mg,normal_fragment_maps:bg,normal_pars_fragment:Sg,normal_pars_vertex:Eg,normal_vertex:Tg,normalmap_pars_fragment:wg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Rg,clearcoat_pars_fragment:Cg,iridescence_pars_fragment:Ig,opaque_fragment:Pg,packing:Lg,premultiplied_alpha_fragment:Ng,project_vertex:Dg,dithering_fragment:Ug,dithering_pars_fragment:Og,roughnessmap_fragment:zg,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Bg,shadowmap_pars_vertex:kg,shadowmap_vertex:Hg,shadowmask_pars_fragment:Vg,skinbase_vertex:Gg,skinning_pars_vertex:Wg,skinning_vertex:Xg,skinnormal_vertex:qg,specularmap_fragment:Yg,specularmap_pars_fragment:Zg,tonemapping_fragment:$g,tonemapping_pars_fragment:Kg,transmission_fragment:Jg,transmission_pars_fragment:jg,uv_pars_fragment:Qg,uv_pars_vertex:tx,uv_vertex:ex,worldpos_vertex:nx,background_vert:ix,background_frag:sx,backgroundCube_vert:ox,backgroundCube_frag:rx,cube_vert:ax,cube_frag:cx,depth_vert:lx,depth_frag:hx,distance_vert:ux,distance_frag:fx,equirect_vert:dx,equirect_frag:px,linedashed_vert:mx,linedashed_frag:gx,meshbasic_vert:xx,meshbasic_frag:vx,meshlambert_vert:yx,meshlambert_frag:_x,meshmatcap_vert:Mx,meshmatcap_frag:bx,meshnormal_vert:Sx,meshnormal_frag:Ex,meshphong_vert:Tx,meshphong_frag:wx,meshphysical_vert:Ax,meshphysical_frag:Rx,meshtoon_vert:Cx,meshtoon_frag:Ix,points_vert:Px,points_frag:Lx,shadow_vert:Nx,shadow_frag:Dx,sprite_vert:Ux,sprite_frag:Ox},Xt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Ri={basic:{uniforms:Rn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Rn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Rn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Rn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Rn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new fe(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Rn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Rn([Xt.points,Xt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Rn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Rn([Xt.common,Xt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Rn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Rn([Xt.sprite,Xt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Rn([Xt.common,Xt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Rn([Xt.lights,Xt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Ri.physical={uniforms:Rn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var ol={r:0,b:0,g:0},zx=new le,Ff=new oe;Ff.set(-1,0,0,0,1,0,0,0,1);function Fx(n,t,e,i,s,o){let r=new fe(0),a=s===!0?0:1,l,c,h=null,d=0,u=null;function p(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){let b=x.backgroundBlurriness>0;E=t.get(E,b)}return E}function g(x){let E=!1,b=p(x);b===null?m(r,a):b&&b.isColor&&(m(b,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(x,E){let b=p(E);b&&b.isCubeTexture?(c===void 0&&(c=new he(new No(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:Js(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,_,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zx.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ff),c.material.toneMapped=be.getTransfer(b.colorSpace)!==Ne,(h!==b||d!==b.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,d=b.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new he(new Qi(2,2),new mn({name:"BackgroundMaterial",uniforms:Js(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=be.getTransfer(b.colorSpace)!==Ne,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||d!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,d=b.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,E){x.getRGB(ol,Vh(n)),e.buffers.color.setClear(ol.r,ol.g,ol.b,E,o)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,E=1){r.set(x),a=E,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(r,a)},render:g,addToRenderList:y,dispose:f}}function Bx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),o=s,r=!1;function a(U,F,B,C,z){let D=!1,L=d(U,C,B,F);o!==L&&(o=L,c(o.object)),D=p(U,C,B,z),D&&g(U,C,B,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(D||r)&&(r=!1,b(U,F,B,C),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function d(U,F,B,C){let z=C.wireframe===!0,D=i[F.id];D===void 0&&(D={},i[F.id]=D);let L=U.isInstancedMesh===!0?U.id:0,N=D[L];N===void 0&&(N={},D[L]=N);let H=N[B.id];H===void 0&&(H={},N[B.id]=H);let w=H[z];return w===void 0&&(w=u(l()),H[z]=w),w}function u(U){let F=[],B=[],C=[];for(let z=0;z<e;z++)F[z]=0,B[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:C,object:U,attributes:{},index:null}}function p(U,F,B,C){let z=o.attributes,D=F.attributes,L=0,N=B.getAttributes();for(let H in N)if(N[H].location>=0){let S=z[H],R=D[H];if(R===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(R=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(R=U.instanceColor)),S===void 0||S.attribute!==R||R&&S.data!==R.data)return!0;L++}return o.attributesNum!==L||o.index!==C}function g(U,F,B,C){let z={},D=F.attributes,L=0,N=B.getAttributes();for(let H in N)if(N[H].location>=0){let S=D[H];S===void 0&&(H==="instanceMatrix"&&U.instanceMatrix&&(S=U.instanceMatrix),H==="instanceColor"&&U.instanceColor&&(S=U.instanceColor));let R={};R.attribute=S,S&&S.data&&(R.data=S.data),z[H]=R,L++}o.attributes=z,o.attributesNum=L,o.index=C}function y(){let U=o.newAttributes;for(let F=0,B=U.length;F<B;F++)U[F]=0}function m(U){f(U,0)}function f(U,F){let B=o.newAttributes,C=o.enabledAttributes,z=o.attributeDivisors;B[U]=1,C[U]===0&&(n.enableVertexAttribArray(U),C[U]=1),z[U]!==F&&(n.vertexAttribDivisor(U,F),z[U]=F)}function x(){let U=o.newAttributes,F=o.enabledAttributes;for(let B=0,C=F.length;B<C;B++)F[B]!==U[B]&&(n.disableVertexAttribArray(B),F[B]=0)}function E(U,F,B,C,z,D,L){L===!0?n.vertexAttribIPointer(U,F,B,z,D):n.vertexAttribPointer(U,F,B,C,z,D)}function b(U,F,B,C){y();let z=C.attributes,D=B.getAttributes(),L=F.defaultAttributeValues;for(let N in D){let H=D[N];if(H.location>=0){let w=z[N];if(w===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(w=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(w=U.instanceColor)),w!==void 0){let S=w.normalized,R=w.itemSize,W=t.get(w);if(W===void 0)continue;let A=W.buffer,O=W.type,q=W.bytesPerElement,k=O===n.INT||O===n.UNSIGNED_INT||w.gpuType===Sc;if(w.isInterleavedBufferAttribute){let V=w.data,X=V.isInterleavedBuffer===!0?V.stride:V.itemSize,J=w.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)f(H.location+j,V.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let j=0;j<H.locationSize;j++)m(H.location+j);n.bindBuffer(n.ARRAY_BUFFER,A);for(let j=0;j<H.locationSize;j++)E(H.location+j,R/H.locationSize,O,S,X*q,(J+R/H.locationSize*j)*q,k)}else{if(w.isInstancedBufferAttribute){for(let V=0;V<H.locationSize;V++)f(H.location+V,w.meshPerAttribute);U.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let V=0;V<H.locationSize;V++)m(H.location+V);n.bindBuffer(n.ARRAY_BUFFER,A);for(let V=0;V<H.locationSize;V++)E(H.location+V,R/H.locationSize,O,S,R*q,R/H.locationSize*V*q,k)}}else if(L!==void 0){let S=L[N];if(S!==void 0)switch(S.length){case 2:n.vertexAttrib2fv(H.location,S);break;case 3:n.vertexAttrib3fv(H.location,S);break;case 4:n.vertexAttrib4fv(H.location,S);break;default:n.vertexAttrib1fv(H.location,S)}}}}x()}function T(){P();for(let U in i){let F=i[U];for(let B in F){let C=F[B];for(let z in C){let D=C[z];for(let L in D)h(D[L].object),delete D[L];delete C[z]}}delete i[U]}}function _(U){if(i[U.id]===void 0)return;let F=i[U.id];for(let B in F){let C=F[B];for(let z in C){let D=C[z];for(let L in D)h(D[L].object),delete D[L];delete C[z]}}delete i[U.id]}function v(U){for(let F in i){let B=i[F];for(let C in B){let z=B[C];if(z[U.id]===void 0)continue;let D=z[U.id];for(let L in D)h(D[L].object),delete D[L];delete z[U.id]}}}function M(U){for(let F in i){let B=i[F],C=U.isInstancedMesh===!0?U.id:0,z=B[C];if(z!==void 0){for(let D in z){let L=z[D];for(let N in L)h(L[N].object),delete L[N];delete z[D]}delete B[C],Object.keys(B).length===0&&delete i[F]}}}function P(){I(),r=!0,o!==s&&(o=s,c(o.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function kx(n,t,e){let i;function s(l){i=l}function o(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Hx(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==nn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===yi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==qe&&v!==zn&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:b,maxSamples:T,samples:_}}function Vx(n){let t=this,e=null,i=0,s=!1,o=!1,r=new mi,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):c();else{let x=o?0:i,E=x*4,b=f.clippingState||null;l.value=b,b=h(g,u,E,p);for(let T=0;T!==E;++T)b[T]=e[T];f.clippingState=b,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let f=p+y*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,b=p;E!==y;++E,b+=4)r.copy(d[E]).applyMatrix4(x,a),r.normal.toArray(m,b),m[b+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Gr=class extends yn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new No(5,5,5),o=new mn({name:"CubemapFromEquirect",uniforms:Js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:Ys});o.uniforms.tEquirect.value=e;let r=new he(s,o),a=e.minFilter;return e.minFilter===bn&&(e.minFilter=Ge),new Do(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}},gf=256,Gx=3,Wx=20,Bf=256,kf=16,Xx=3,qx=new it,Yx=new fe,al=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Do(1,10,null),this._boxMesh=new he(new No(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){let{size:r=256,position:a=qx}=o,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Yx));let m=new Do(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(gf,kh(t))}_fromTexture(t,e){t.mapping===$s||t.mapping===zo?this._setSize(t.image.length===0?gf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=xf(t,!1,!1),i=Math.log2(t)-Gx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,o=this._cubeCamera;s.material=i,o.renderTarget=t,o.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),o.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===$s||t.mapping===zo?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Zx(),this._integrationMaterial=$x());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/kf);for(let r=0;r<=i;r++){let a=n.lodToRoughness(r,i);if(r>i-Xx)o.roughness.value=a,this._renderCube(t,r,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Bf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kx());let i=this._blurMaterial,s=i.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(o,0,i)}};function xf(n,t,e){return new Gr(n,{minFilter:bn,generateMipmaps:t,type:yi,colorSpace:vr,depthBuffer:e})}function Wr(n,t,e){return new mn({name:n,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Mn,blending:Ys,depthTest:!1,depthWrite:!1})}function Zx(){return Wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bf}u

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
	`)}function $x(){return Wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kf}},`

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
	`)}function Kx(){return Wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Wx}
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
	`)}function vf(){return Wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yf(){return Wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Jx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?r(u):o(u)}function o(u){if(u&&u.isTexture){let p=u.mapping;if(p===_c||p===Mc)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new Gr(g.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===_c||p===Mc,y=p===$s||p===zo;if(g||y){let m=e.get(u),f=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new al(n)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return g&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new al(n)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,p){return p===_c?u.mapping=$s:p===Mc&&(u.mapping=zo),u}function l(u){let p=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function jx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&pr("WebGLRenderer: "+i+" extension not supported."),s}}}function Qx(n,t,e,i){let s={},o=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],r.unregister(g);let y=o.get(g);y&&(t.remove(y),o.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),r.register(y,y.id,y),e.memory.geometries++),y}function h(g){let y=g.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function d(g){let y=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let x=y!==null?y.array.length:m.array.length/3-1,E=m.count>=65535?Ws:Gs,b=new E(Math.ceil(x/3)*6,1),T=b.array;if(y!==null){let v=y.array;f=y.version;for(let M=0,P=0;M<x;M+=3){let I=v[M+0],U=v[M+1],F=v[M+2];T[P++]=I,T[P++]=U,T[P++]=U,T[P++]=F,T[P++]=F,T[P++]=I}}else{f=m.version;for(let v=0,M=0;v<x;v+=3){let P=v+0,I=v+1,U=v+2;T[M++]=P,T[M++]=I,T[M++]=I,T[M++]=U,T[M++]=U,T[M++]=P}}b.version=f;let _=o.get(g);_&&t.remove(_),o.set(g,b)}function u(g){let y=o.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&d(g)}else d(g);return o.get(g)}function p(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function tv(n,t,e){let i;function s(d){i=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,u){n.drawElements(i,u,o,d*r),e.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,o,d*r,p),e.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,o,d,0,p);let y=0;for(let m=0;m<p;m++)y+=u[m];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ev(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:re("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function nv(n,t,e){let i=new WeakMap,s=new we;function o(r,a,l){let c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let P=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let b=a.attributes.position.count*E,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let _=new Float32Array(b*T*4*d),v=new Ei(_,b,T,d);v.type=zn,v.needsUpdate=!0;let M=E*4;for(let I=0;I<d;I++){let U=m[I],F=f[I],B=x[I],C=b*T*4*I;for(let z=0;z<U.count;z++){let D=z*M;p===!0&&(s.fromBufferAttribute(U,z),_[C+D+0]=s.x,_[C+D+1]=s.y,_[C+D+2]=s.z,_[C+D+3]=0),g===!0&&(s.fromBufferAttribute(F,z),_[C+D+4]=s.x,_[C+D+5]=s.y,_[C+D+6]=s.z,_[C+D+7]=0),y===!0&&(s.fromBufferAttribute(B,z),_[C+D+8]=s.x,_[C+D+9]=s.y,_[C+D+10]=s.z,_[C+D+11]=B.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new xe(b,T)},i.set(a,u),a.addEventListener("dispose",P)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:o}}function iv(n,t,e,i,s){let o=new WeakMap;function r(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(o.get(u)!==h&&(t.update(u),o.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;o.get(p)!==h&&(p.update(),o.set(p,h))}return u}function a(){o=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var sv={[bh]:"LINEAR_TONE_MAPPING",[Sh]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[Pr]:"ACES_FILMIC_TONE_MAPPING",[wh]:"AGX_TONE_MAPPING",[Ah]:"NEUTRAL_TONE_MAPPING",[Th]:"CUSTOM_TONE_MAPPING"};function ov(n,t,e,i,s,o){let r=new yn(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Pe;h.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pe([0,2,0,0,2,0],2));let d=new rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new he(h,d),p=new bs(-1,1,1,-1,0,1),g=null,y=null,m=!1,f,x=null,E=[],b=!1;this.setSize=function(T,_){r.setSize(T,_),a!==null&&a.setSize(T,_),l!==null&&l.setSize(T,_);for(let v=0;v<E.length;v++){let M=E[v];M.setSize&&M.setSize(T,_)}},this.setEffects=function(T){E=T,b=E.length>0&&E[0].isRenderPass===!0;let _=r.width,v=r.height;E.length>0&&a===null&&(a=new yn(_,v,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new yn(_,v,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(P=>P.needsDepthTexture===!0);M!==(r.depthTexture!==null)&&(M===!0&&c===null&&(c=new xi(_,v),o===!0&&(c.format=es,c.type=Ks)),r.dispose(),r.depthTexture=M?c:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M);for(let P=0;P<E.length;P++){let I=E[P];I.setSize&&I.setSize(_,v),M&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(T,_){if(m||T.toneMapping===wi&&E.length===0)return!1;if(x=_,_!==null){let v=_.width,M=_.height;(r.width!==v||r.height!==M)&&this.setSize(v,M)}return b===!1&&T.setRenderTarget(r),f=T.toneMapping,T.toneMapping=wi,!0},this.hasRenderPass=function(){return b},this.end=function(T,_){T.toneMapping=f,m=!0;let v=r,M=a;for(let P=0;P<E.length;P++){let I=E[P];I.enabled!==!1&&(I.render(T,M,v,_),I.needsSwap!==!1&&(v=M,M=M===a?l:a))}if(g!==T.outputColorSpace||y!==T.toneMapping){g=T.outputColorSpace,y=T.toneMapping,d.defines={},be.getTransfer(g)===Ne&&(d.defines.SRGB_TRANSFER="");let P=sv[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(x),T.render(u,p),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Hf=new Dn,Vf=new xi(1,1),Gf=new Er(1),Wf=new Ei,Xf=new nc,qf=new Sr,_f=[],Mf=[],bf=new Float32Array(16),Sf=new Float32Array(9),Ef=new Float32Array(4);function Go(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=_f[s];if(o===void 0&&(o=new Float32Array(s),_f[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function cn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ln(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ll(n,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function rv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2fv(this.addr,t),ln(e,t)}}function cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(cn(e,t))return;n.uniform3fv(this.addr,t),ln(e,t)}}function lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4fv(this.addr,t),ln(e,t)}}function hv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,i))return;Ef.set(i),n.uniformMatrix2fv(this.addr,!1,Ef),ln(e,i)}}function uv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,i))return;Sf.set(i),n.uniformMatrix3fv(this.addr,!1,Sf),ln(e,i)}}function fv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(cn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(cn(e,i))return;bf.set(i),n.uniformMatrix4fv(this.addr,!1,bf),ln(e,i)}}function dv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2iv(this.addr,t),ln(e,t)}}function mv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3iv(this.addr,t),ln(e,t)}}function gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4iv(this.addr,t),ln(e,t)}}function xv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(cn(e,t))return;n.uniform2uiv(this.addr,t),ln(e,t)}}function yv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(cn(e,t))return;n.uniform3uiv(this.addr,t),ln(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(cn(e,t))return;n.uniform4uiv(this.addr,t),ln(e,t)}}function hl(n){return n.version===0&&(n.compareFunction=zh,n.needsUpdate=!0),n}function Mv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?o=hl(Vf):o=Hf,e.setTexture2D(t||o,s)}function bv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Xf,s)}function Sv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=hl(Gf):o=qf,e.setTextureCube(t||o,s)}function Ev(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Wf,s)}function Tv(n){switch(n){case 5126:return rv;case 35664:return av;case 35665:return cv;case 35666:return lv;case 35674:return hv;case 35675:return uv;case 35676:return fv;case 5124:case 35670:return dv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return vv;case 36295:return yv;case 36296:return _v;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return bv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return Ev}}function wv(n,t){n.uniform1fv(this.addr,t)}function Av(n,t){let e=Go(t,this.size,2);n.uniform2fv(this.addr,e)}function Rv(n,t){let e=Go(t,this.size,3);n.uniform3fv(this.addr,e)}function Cv(n,t){let e=Go(t,this.size,4);n.uniform4fv(this.addr,e)}function Iv(n,t){let e=Go(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Pv(n,t){let e=Go(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Lv(n,t){let e=Go(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Nv(n,t){n.uniform1iv(this.addr,t)}function Dv(n,t){n.uniform2iv(this.addr,t)}function Uv(n,t){n.uniform3iv(this.addr,t)}function Ov(n,t){n.uniform4iv(this.addr,t)}function zv(n,t){n.uniform1uiv(this.addr,t)}function Fv(n,t){n.uniform2uiv(this.addr,t)}function Bv(n,t){n.uniform3uiv(this.addr,t)}function kv(n,t){n.uniform4uiv(this.addr,t)}function Hv(n,t,e){let i=this.cache,s=t.length,o=ll(e,s);cn(i,o)||(n.uniform1iv(this.addr,o),ln(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=hl(Vf):r=Hf;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function Vv(n,t,e){let i=this.cache,s=t.length,o=ll(e,s);cn(i,o)||(n.uniform1iv(this.addr,o),ln(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Xf,o[r])}function Gv(n,t,e){let i=this.cache,s=t.length,o=ll(e,s);cn(i,o)||(n.uniform1iv(this.addr,o),ln(i,o));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=hl(Gf):r=qf;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||r,o[a])}function Wv(n,t,e){let i=this.cache,s=t.length,o=ll(e,s);cn(i,o)||(n.uniform1iv(this.addr,o),ln(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Wf,o[r])}function Xv(n){switch(n){case 5126:return wv;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Iv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Nv;case 35667:case 35671:return Dv;case 35668:case 35672:return Uv;case 35669:case 35673:return Ov;case 5125:return zv;case 36294:return Fv;case 36295:return Bv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Wv}}var Zh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Tv(e.type)}},$h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xv(e.type)}},Kh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(t,e[a.id],i)}}},qh=/(\w+)(\])?(\[|\.)?/g;function Tf(n,t){n.seq.push(t),n.map[t.id]=t}function qv(n,t,e){let i=n.name,s=i.length;for(qh.lastIndex=0;;){let o=qh.exec(i),r=qh.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){Tf(e,c===void 0?new Zh(a,n,t):new $h(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Kh(a),Tf(e,d)),e=d}}}var Vo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);qv(a,l,this)}let s=[],o=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){let a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let r=t[s];r.id in e&&i.push(r)}return i}};function wf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Yv=37297,Zv=0;function $v(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}var Af=new oe;function Kv(n){be._getMatrix(Af,be.workingColorSpace,n);let t=`mat3( ${Af.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(n)){case yr:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Rf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+$v(n.getShaderSource(t),a)}else return o}function Jv(n,t){let e=Kv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jv={[bh]:"Linear",[Sh]:"Reinhard",[Eh]:"Cineon",[Pr]:"ACESFilmic",[wh]:"AgX",[Ah]:"Neutral",[Th]:"Custom"};function Qv(n,t){let e=jv[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rl=new it;function t2(){be.getLuminanceCoefficients(rl);let n=rl.x.toFixed(4),t=rl.y.toFixed(4),e=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function n2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function i2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function Vr(n){return n!==""}function Cf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function If(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(n){return n.replace(s2,o2)}function o2(n,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}var r2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(n){return n.replace(r2,a2)}function a2(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Lf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var c2={[Ir]:"SHADOWMAP_TYPE_PCF",[Uo]:"SHADOWMAP_TYPE_VSM"};function l2(n){return c2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h2={[zo]:"ENVMAP_MODE_REFRACTION"};function u2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":h2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f2={[Mh]:"ENVMAP_BLENDING_MULTIPLY",[Y0]:"ENVMAP_BLENDING_MIX",[Z0]:"ENVMAP_BLENDING_ADD"};function d2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":f2[n.combine]||"ENVMAP_BLENDING_NONE"}function p2(n,t,e,i){let s=n.getContext(),o=e.defines,r=e.vertexShader,a=e.fragmentShader,l=l2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=u2(e),d=d2(e),u=e2(e),p=n2(o),g=s.createProgram(),y,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Vr).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Vr).join(`
`),m.length>0&&(m+=`
`)):(y=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),m=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?me.tonemapping_pars_fragment:"",e.toneMapping!==wi?Qv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,Jv("linearToOutputTexel",e.outputColorSpace),t2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),r=Jh(r),r=Cf(r,e),r=If(r,e),a=Jh(a),a=Cf(a,e),a=If(a,e),r=Pf(r),a=Pf(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===kr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=f+y+r,E=f+m+a,b=wf(s,s.VERTEX_SHADER,x),T=wf(s,s.FRAGMENT_SHADER,E);s.attachShader(g,b),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(I){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(b)||"",B=s.getShaderInfoLog(T)||"",C=U.trim(),z=F.trim(),D=B.trim(),L=!0,N=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,T);else{let H=Rf(s,b,"vertex"),w=Rf(s,T,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+C+`
`+H+`
`+w)}else C!==""?se("WebGLProgram: Program Info Log:",C):(z===""||D==="")&&(N=!1);N&&(I.diagnostics={runnable:L,programLog:C,vertexShader:{log:z,prefix:y},fragmentShader:{log:D,prefix:m}})}s.deleteShader(b),s.deleteShader(T),v=new Vo(s,g),M=i2(s,g)}let v;this.getUniforms=function(){return v===void 0&&_(this),v};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,Yv)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=T,this}var m2=0,jh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qh(t),e.set(t,i)),i}},Qh=class{constructor(t){this.id=m2++,this.code=t,this.usedTimes=0}};function g2(n){return n===Es||n===zr||n===Fr}function x2(n,t,e,i,s,o){let r=new br,a=new jh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,P,I,U,F){let B=I.fog,C=U.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,L=t.get(v.envMap||z,D),N=u[v.type],H=i.precision;v.precision!==null&&(H=i.getMaxPrecision(v.precision),H!==v.precision&&se("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let w=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,S=w!==void 0?w.length:0,R=0;C.morphAttributes.position!==void 0&&(R=1),C.morphAttributes.normal!==void 0&&(R=2),C.morphAttributes.color!==void 0&&(R=3);let W,A,O,q;if(N){let Wt=Ri[N];W=Wt.vertexShader,A=Wt.fragmentShader}else{W=v.vertexShader,A=v.fragmentShader;let Wt=a.getVertexShaderStage(v),Oe=a.getFragmentShaderStage(v);a.update(v,Wt,Oe),O=Wt.id,q=Oe.id}let k=n.getRenderTarget(),V=n.state.buffers.depth.getReversed(),X=U.isInstancedMesh===!0,J=U.isBatchedMesh===!0,j=!!v.map,et=!!v.matcap,rt=!!L,at=rt&&L.isPMREMTexture===!0,gt=!!v.aoMap,K=!!v.lightMap,Q=!!v.bumpMap&&v.wireframe===!1,st=!!v.normalMap,lt=!!v.displacementMap,ft=!!v.emissiveMap,vt=!!v.metalnessMap,xt=!!v.roughnessMap,nt=v.anisotropy>0,$=v.clearcoat>0,Pt=v.diffuseRoughness>0,St=v.dispersion>0,Mt=v.retroreflectivity>0,pt=v.iridescence>0,tt=v.sheen>0,dt=v.transmission>0,Tt=nt&&!!v.anisotropyMap,Y=$&&!!v.clearcoatMap,G=$&&!!v.clearcoatNormalMap,ht=$&&!!v.clearcoatRoughnessMap,Rt=Pt&&!!v.diffuseRoughnessMap,yt=pt&&!!v.iridescenceMap,Nt=pt&&!!v.iridescenceThicknessMap,Dt=tt&&!!v.sheenColorMap,Et=tt&&!!v.sheenRoughnessMap,wt=!!v.specularMap,Lt=!!v.specularColorMap,ot=!!v.specularIntensityMap,It=dt&&!!v.transmissionMap,Ct=dt&&!!v.thicknessMap,Bt=!!v.gradientMap,zt=!!v.alphaMap,kt=v.alphaTest>0,Qt=!!v.alphaHash,de=!!v.extensions,Ot=wi;v.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ot=n.toneMapping);let te=at?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,ue={shaderID:N,shaderType:v.type,shaderName:v.name,vertexShader:W,fragmentShader:A,defines:v.defines,customVertexShaderID:O,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:J,batchingColor:J&&U._colorsTexture!==null,instancing:X,instancingColor:X&&U.instanceColor!==null,instancingMorph:X&&U.morphTexture!==null,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:j,matcap:et,envMap:rt,envMapMode:rt&&L.mapping,envMapPMREM:at,envMapMaxLod:at?te.length-1:null,envMapSize:at?te[0].width:null,aoMap:gt,lightMap:K,bumpMap:Q,normalMap:st,displacementMap:lt,emissiveMap:ft,normalMapObjectSpace:st&&v.normalMapType===J0,normalMapTangentSpace:st&&v.normalMapType===Uh,packedNormalMap:st&&v.normalMapType===Uh&&g2(v.normalMap.format),metalnessMap:vt,roughnessMap:xt,anisotropy:nt,anisotropyMap:Tt,clearcoat:$,clearcoatMap:Y,clearcoatNormalMap:G,clearcoatRoughnessMap:ht,diffuseRoughness:Pt,diffuseRoughnessMap:Rt,dispersion:St,retroreflection:Mt,iridescence:pt,iridescenceMap:yt,iridescenceThicknessMap:Nt,sheen:tt,sheenColorMap:Dt,sheenRoughnessMap:Et,specularMap:wt,specularColorMap:Lt,specularIntensityMap:ot,transmission:dt,transmissionMap:It,thicknessMap:Ct,gradientMap:Bt,opaque:v.transparent===!1&&v.blending===Oo&&v.alphaToCoverage===!1,alphaMap:zt,alphaTest:kt,alphaHash:Qt,combine:v.combine,mapUv:j&&p(v.map.channel),aoMapUv:gt&&p(v.aoMap.channel),lightMapUv:K&&p(v.lightMap.channel),bumpMapUv:Q&&p(v.bumpMap.channel),normalMapUv:st&&p(v.normalMap.channel),displacementMapUv:lt&&p(v.displacementMap.channel),emissiveMapUv:ft&&p(v.emissiveMap.channel),metalnessMapUv:vt&&p(v.metalnessMap.channel),roughnessMapUv:xt&&p(v.roughnessMap.channel),anisotropyMapUv:Tt&&p(v.anisotropyMap.channel),clearcoatMapUv:Y&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:G&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Rt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:Et&&p(v.sheenRoughnessMap.channel),specularMapUv:wt&&p(v.specularMap.channel),specularColorMapUv:Lt&&p(v.specularColorMap.channel),specularIntensityMapUv:ot&&p(v.specularIntensityMap.channel),transmissionMapUv:It&&p(v.transmissionMap.channel),thicknessMapUv:Ct&&p(v.thicknessMap.channel),alphaMapUv:zt&&p(v.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(st||nt),vertexNormals:!!C.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!C.attributes.uv&&(j||zt),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||C.attributes.normal===void 0&&st===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:V,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:S,morphTextureStride:R,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(Wt=>Wt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ot,decodeVideoTexture:j&&v.map.isVideoTexture===!0&&be.getTransfer(v.map.colorSpace)===Ne,decodeVideoTextureEmissive:ft&&v.emissiveMap.isVideoTexture===!0&&be.getTransfer(v.emissiveMap.colorSpace)===Ne,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Fe,flipSided:v.side===Mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:de&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&v.extensions.multiDraw===!0||J)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ue.vertexUv1s=l.has(1),ue.vertexUv2s=l.has(2),ue.vertexUv3s=l.has(3),l.clear(),ue}function y(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)M.push(P),M.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(M,v),f(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function f(v,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function x(v){let M=u[v.type],P;if(M){let I=Ri[M];P=df.clone(I.uniforms)}else P=v.uniforms;return P}function E(v,M){let P=h.get(M);return P!==void 0?++P.usedTimes:(P=new p2(n,M,v,s),c.push(P),h.set(M,P)),P}function b(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function _(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:E,releaseProgram:b,releaseShaderCache:T,programs:c,dispose:_}}function v2(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function y2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Nf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Df(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,g,y,m,f){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:p,material:g,materialVariant:r(u),groupOrder:y,renderOrder:u.renderOrder,z:m,group:f},n[t]=x):(x.id=u.id,x.object=u,x.geometry=p,x.material=g,x.materialVariant=r(u),x.groupOrder=y,x.renderOrder=u.renderOrder,x.z=m,x.group=f),t++,x}function l(u,p,g,y,m,f,x){x.reversedDepth===!0&&(m=-m);let E=a(u,p,g,y,m,f);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(u,p,g,y,m,f){let x=a(u,p,g,y,m,f);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,p){e.length>1&&e.sort(u||y2),i.length>1&&i.sort(p||Nf),s.length>1&&s.sort(p||Nf)}function d(){for(let u=t,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:c,finish:d,sort:h}}function _2(){let n=new WeakMap;function t(i,s){let o=n.get(i),r;return o===void 0?(r=new Df,n.set(i,[r])):s>=o.length?(r=new Df,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function M2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new fe};break;case"SpotLight":e={position:new it,direction:new it,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new it,halfWidth:new it,halfHeight:new it};break}return n[t.id]=e,e}}}function b2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var S2=0;function E2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function T2(n){let t=new M2,e=b2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new it);let s=new it,o=new le,r=new le;function a(c){let h=0,d=0,u=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,x=0,E=0,b=0,T=0,_=0,v=0,M=0,P=0,I=0;c.sort(E2);for(let F=0,B=c.length;F<B;F++){let C=c[F],z=C.color,D=C.intensity,L=C.distance,N=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Es?N=C.shadow.map.texture:N=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=z.r*D,d+=z.g*D,u+=z.b*D;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],D);I++}else if(C.isSunLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let w=C.shadow,S=e.get(C);S.shadowIntensity=w.intensity,S.shadowBias=w.bias,S.shadowNormalBias=w.normalBias,S.shadowRadius=w.radius,S.shadowMapSize.copy(w.mapSize).multiply(w.getFrameExtents()),i.sunShadow[g]=S,i.sunShadowMap[g]=N;let R=w.getViewportCount();for(let W=0;W<R;W++)i.sunShadowMatrix[y+W]=w.getMatrix(W),i.sunShadowCascade[y+W]=w._cascadeData[W];y+=R,g++}i.sun[p]=H,p++}else if(C.isDirectionalLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let w=C.shadow,S=e.get(C);S.shadowIntensity=w.intensity,S.shadowBias=w.bias,S.shadowNormalBias=w.normalBias,S.shadowRadius=w.radius,S.shadowMapSize=w.mapSize,i.directionalShadow[m]=S,i.directionalShadowMap[m]=N,i.directionalShadowMatrix[m]=C.shadow.matrix,T++}i.directional[m]=H,m++}else if(C.isSpotLight){let H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(z).multiplyScalar(D),H.distance=L,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[x]=H;let w=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,w.updateMatrices(C),C.castShadow&&P++),i.spotLightMatrix[x]=w.matrix,C.castShadow){let S=e.get(C);S.shadowIntensity=w.intensity,S.shadowBias=w.bias,S.shadowNormalBias=w.normalBias,S.shadowRadius=w.radius,S.shadowMapSize=w.mapSize,i.spotShadow[x]=S,i.spotShadowMap[x]=N,v++}x++}else if(C.isRectAreaLight){let H=t.get(C);H.color.copy(z).multiplyScalar(D),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[E]=H,E++}else if(C.isPointLight){let H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){let w=C.shadow,S=e.get(C);S.shadowIntensity=w.intensity,S.shadowBias=w.bias,S.shadowNormalBias=w.normalBias,S.shadowRadius=w.radius,S.shadowMapSize=w.mapSize,S.shadowCameraNear=w.camera.near,S.shadowCameraFar=w.camera.far,i.pointShadow[f]=S,i.pointShadowMap[f]=N,i.pointShadowMatrix[f]=C.shadow.matrix,_++}i.point[f]=H,f++}else if(C.isHemisphereLight){let H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(D),H.groundColor.copy(C.groundColor).multiplyScalar(D),i.hemi[b]=H,b++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let U=i.hash;(U.sunLength!==p||U.directionalLength!==m||U.pointLength!==f||U.spotLength!==x||U.rectAreaLength!==E||U.hemiLength!==b||U.numSunShadows!==g||U.numDirectionalShadows!==T||U.numPointShadows!==_||U.numSpotShadows!==v||U.numSpotMaps!==M||U.numLightProbes!==I)&&(i.sun.length=p,i.directional.length=m,i.spot.length=x,i.rectArea.length=E,i.point.length=f,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=I,U.sunLength=p,U.directionalLength=m,U.pointLength=f,U.spotLength=x,U.rectAreaLength=E,U.hemiLength=b,U.numSunShadows=g,U.numDirectionalShadows=T,U.numPointShadows=_,U.numSpotShadows=v,U.numSpotMaps=M,U.numLightProbes=I,i.version=S2++)}function l(c,h){let d=0,u=0,p=0,g=0,y=0,m=0,f=h.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let b=c[x];if(b.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(f),d++}else if(b.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),u++}else if(b.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),g++}else if(b.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),r.identity(),o.copy(b.matrixWorld),o.premultiply(f),r.extractRotation(o),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),y++}else if(b.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(f),p++}else if(b.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(f),m++}}}return{setup:a,setupView:l,state:i}}function Uf(n){let t=new T2(n),e=[],i=[],s=[];function o(d){h.camera=d,e.length=0,i.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:h,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function w2(n){let t=new WeakMap;function e(s,o=0){let r=t.get(s),a;return r===void 0?(a=new Uf(n),t.set(s,[a])):o>=r.length?(a=new Uf(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var A2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R2=`uniform sampler2D shadow_pass;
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
}`,C2=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],I2=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],Of=new le,Hr=new it,Yh=new it;function P2(n,t,e){let i=new qs,s=new xe,o=new xe,r=new we,a=new ac,l=new cc,c={},h=e.maxTextureSize,d={[Ss]:Mn,[Mn]:Ss,[Fe]:Fe},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:A2,fragmentShader:R2}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Pe;g.setAttribute("position",new De(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new he(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let f=this.type;this.render=function(_,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===R0&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let P=n.getRenderTarget(),I=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Ys),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let B=f!==this.type;B&&v.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=_.length;C<z;C++){let D=_[C],L=D.shadow;if(L===void 0){se("WebGLShadowMap:",D,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let N=L.getFrameExtents();s.multiply(N),o.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/N.x),s.x=o.x*N.x,L.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/N.y),s.y=o.y*N.y,L.mapSize.y=o.y));let H=n.state.buffers.depth.getReversed();if(L.camera._reversedDepth=H,L.map===null||B===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Uo){if(D.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new yn(s.x,s.y,{format:Es,type:yi,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),L.map.texture.name=D.name+".shadowMap",L.map.depthTexture=new xi(s.x,s.y,zn),L.map.depthTexture.name=D.name+".shadowMapDepth",L.map.depthTexture.format=Ki,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=en,L.map.depthTexture.magFilter=en}else D.isPointLight?(L.map=new Gr(s.x),L.map.depthTexture=new Er(s.x,Yn)):(L.map=new yn(s.x,s.y),L.map.depthTexture=new xi(s.x,s.y,Yn)),L.map.depthTexture.name=D.name+".shadowMap",L.map.depthTexture.format=Ki,this.type===Ir?(L.map.depthTexture.compareFunction=H?Oh:Br,L.map.depthTexture.minFilter=Ge,L.map.depthTexture.magFilter=Ge):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=en,L.map.depthTexture.magFilter=en);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let w=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();D.isPointLight!==!0&&L.updateMatrices(D,M);let S=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let R=0;R<w;R++){let W=L.getCamera(R);if(D.isPointLight){let A=L.camera,O=L.matrix,q=D.distance||A.far;q!==A.far&&(A.far=q,A.updateProjectionMatrix()),Hr.setFromMatrixPosition(D.matrixWorld),A.position.copy(Hr),Yh.copy(A.position),Yh.add(C2[R]),A.up.copy(I2[R]),A.lookAt(Yh),A.updateMatrixWorld(),O.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Of.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Of,A.coordinateSystem,A.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)n.setRenderTarget(L.map,R),n.clear();else{R===0&&(n.setRenderTarget(L.map),n.clear());let A=L.getViewport(R);r.set(o.x*A.x,o.y*A.y,o.x*A.z,o.y*A.w),F.viewport(r)}i=L.getFrustum(R),b(v,M,W,D,S,this.type)}L.isPointLightShadow!==!0&&this.type===Uo&&x(L,M),L.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(P,I,U)};function x(_,v){let M=t.update(y);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new yn(s.x,s.y,{format:Es,type:yi}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(v,null,M,u,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(v,null,M,p,y,null)}function E(_,v,M,P){let I=null,U=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(U!==void 0)I=U;else if(I=M.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=I.uuid,B=v.uuid,C=c[F];C===void 0&&(C={},c[F]=C);let z=C[B];z===void 0&&(z=I.clone(),C[B]=z,v.addEventListener("dispose",T)),I=z}if(I.visible=v.visible,I.wireframe=v.wireframe,P===Uo?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:d[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let F=n.properties.get(I);F.light=M}return I}function b(_,v,M,P,I,U){if(_.visible===!1)return;if(_.layers.test(I)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&U===Uo)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let C=t.update(_),z=_.material;if(Array.isArray(z)){let D=C.groups;for(let L=0,N=D.length;L<N;L++){let H=D[L],w=z[H.materialIndex];if(w&&w.visible){let S=E(_,w,P,U);_.onBeforeShadow(n,_,v,M,C,S,H),n.renderBufferDirect(M,null,C,S,_,H),_.onAfterShadow(n,_,v,M,C,S,H)}}}else if(z.visible){let D=E(_,z,P,U);_.onBeforeShadow(n,_,v,M,C,D,null),n.renderBufferDirect(M,null,C,D,_,null),_.onAfterShadow(n,_,v,M,C,D,null)}}let B=_.children;for(let C=0,z=B.length;C<z;C++)b(B[C],v,M,P,I,U)}function T(_){_.target.removeEventListener("dispose",T);for(let M in c){let P=c[M],I=_.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function L2(n,t){function e(){let ot=!1,It=new we,Ct=null,Bt=new we(0,0,0,0);return{setMask:function(zt){Ct!==zt&&!ot&&(n.colorMask(zt,zt,zt,zt),Ct=zt)},setLocked:function(zt){ot=zt},setClear:function(zt,kt,Qt,de,Ot){Ot===!0&&(zt*=de,kt*=de,Qt*=de),It.set(zt,kt,Qt,de),Bt.equals(It)===!1&&(n.clearColor(zt,kt,Qt,de),Bt.copy(It))},reset:function(){ot=!1,Ct=null,Bt.set(-1,0,0,0)}}}function i(){let ot=!1,It=!1,Ct=null,Bt=null,zt=null;return{setReversed:function(kt){if(It!==kt){let Qt=t.get("EXT_clip_control");kt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),It=kt;let de=zt;zt=null,this.setClear(de)}},getReversed:function(){return It},setTest:function(kt){kt?V(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(kt){Ct!==kt&&!ot&&(n.depthMask(kt),Ct=kt)},setFunc:function(kt){if(It&&(kt=lf[kt]),Bt!==kt){switch(kt){case Xa:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Ya:n.depthFunc(n.LESS);break;case Ro:n.depthFunc(n.LEQUAL);break;case Za:n.depthFunc(n.EQUAL);break;case $a:n.depthFunc(n.GEQUAL);break;case Ka:n.depthFunc(n.GREATER);break;case Ja:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Bt=kt}},setLocked:function(kt){ot=kt},setClear:function(kt){zt!==kt&&(zt=kt,It&&(kt=1-kt),n.clearDepth(kt))},reset:function(){ot=!1,Ct=null,Bt=null,zt=null,It=!1}}}function s(){let ot=!1,It=null,Ct=null,Bt=null,zt=null,kt=null,Qt=null,de=null,Ot=null;return{setTest:function(te){ot||(te?V(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(te){It!==te&&!ot&&(n.stencilMask(te),It=te)},setFunc:function(te,ue,Wt){(Ct!==te||Bt!==ue||zt!==Wt)&&(n.stencilFunc(te,ue,Wt),Ct=te,Bt=ue,zt=Wt)},setOp:function(te,ue,Wt){(kt!==te||Qt!==ue||de!==Wt)&&(n.stencilOp(te,ue,Wt),kt=te,Qt=ue,de=Wt)},setLocked:function(te){ot=te},setClear:function(te){Ot!==te&&(n.clearStencil(te),Ot=te)},reset:function(){ot=!1,It=null,Ct=null,Bt=null,zt=null,kt=null,Qt=null,de=null,Ot=null}}}let o=new e,r=new i,a=new s,l={},c=new WeakMap,h={},d={},u={},p=new WeakMap,g=[],y=null,m=!1,f=null,x=null,E=null,b=null,T=null,_=null,v=null,M=new fe(0,0,0),P=0,I=!1,U=null,F=null,B=null,C=null,z=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,N=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(H)[1]),L=N>=1):H.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),L=N>=2);let w=null,S={},R=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),A=new we().fromArray(R),O=new we().fromArray(W);function q(ot,It,Ct,Bt){let zt=new Uint8Array(4),kt=n.createTexture();n.bindTexture(ot,kt),n.texParameteri(ot,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ot,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qt=0;Qt<Ct;Qt++)ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?n.texImage3D(It,0,n.RGBA,1,1,Bt,0,n.RGBA,n.UNSIGNED_BYTE,zt):n.texImage2D(It+Qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,zt);return kt}let k={};k[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),V(n.DEPTH_TEST),r.setFunc(Ro),Q(!1),st(gh),V(n.CULL_FACE),gt(Ys);function V(ot){h[ot]!==!0&&(n.enable(ot),h[ot]=!0)}function X(ot){h[ot]!==!1&&(n.disable(ot),h[ot]=!1)}function J(ot,It){return u[ot]!==It?(n.bindFramebuffer(ot,It),u[ot]=It,ot===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=It),ot===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=It),!0):!1}function j(ot,It){let Ct=g,Bt=!1;if(ot){Ct=p.get(It),Ct===void 0&&(Ct=[],p.set(It,Ct));let zt=ot.textures;if(Ct.length!==zt.length||Ct[0]!==n.COLOR_ATTACHMENT0){for(let kt=0,Qt=zt.length;kt<Qt;kt++)Ct[kt]=n.COLOR_ATTACHMENT0+kt;Ct.length=zt.length,Bt=!0}}else Ct[0]!==n.BACK&&(Ct[0]=n.BACK,Bt=!0);Bt&&n.drawBuffers(Ct)}function et(ot){return y!==ot?(n.useProgram(ot),y=ot,!0):!1}let rt={[Zs]:n.FUNC_ADD,[I0]:n.FUNC_SUBTRACT,[P0]:n.FUNC_REVERSE_SUBTRACT};rt[L0]=n.MIN,rt[N0]=n.MAX;let at={[D0]:n.ZERO,[U0]:n.ONE,[O0]:n.SRC_COLOR,[yh]:n.SRC_ALPHA,[V0]:n.SRC_ALPHA_SATURATE,[k0]:n.DST_COLOR,[F0]:n.DST_ALPHA,[z0]:n.ONE_MINUS_SRC_COLOR,[_h]:n.ONE_MINUS_SRC_ALPHA,[H0]:n.ONE_MINUS_DST_COLOR,[B0]:n.ONE_MINUS_DST_ALPHA,[G0]:n.CONSTANT_COLOR,[W0]:n.ONE_MINUS_CONSTANT_COLOR,[X0]:n.CONSTANT_ALPHA,[q0]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(ot,It,Ct,Bt,zt,kt,Qt,de,Ot,te){if(ot===Ys){m===!0&&(X(n.BLEND),m=!1);return}if(m===!1&&(V(n.BLEND),m=!0),ot!==C0){if(ot!==f||te!==I){if((x!==Zs||T!==Zs)&&(n.blendEquation(n.FUNC_ADD),x=Zs,T=Zs),te)switch(ot){case Oo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ts:n.blendFunc(n.ONE,n.ONE);break;case xh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:re("WebGLState: Invalid blending: ",ot);break}else switch(ot){case Oo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xh:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",ot);break}E=null,b=null,_=null,v=null,M.set(0,0,0),P=0,f=ot,I=te}return}zt=zt||It,kt=kt||Ct,Qt=Qt||Bt,(It!==x||zt!==T)&&(n.blendEquationSeparate(rt[It],rt[zt]),x=It,T=zt),(Ct!==E||Bt!==b||kt!==_||Qt!==v)&&(n.blendFuncSeparate(at[Ct],at[Bt],at[kt],at[Qt]),E=Ct,b=Bt,_=kt,v=Qt),(de.equals(M)===!1||Ot!==P)&&(n.blendColor(de.r,de.g,de.b,Ot),M.copy(de),P=Ot),f=ot,I=!1}function K(ot,It){ot.side===Fe?X(n.CULL_FACE):V(n.CULL_FACE);let Ct=ot.side===Mn;It&&(Ct=!Ct),Q(Ct),ot.blending===Oo&&ot.transparent===!1?gt(Ys):gt(ot.blending,ot.blendEquation,ot.blendSrc,ot.blendDst,ot.blendEquationAlpha,ot.blendSrcAlpha,ot.blendDstAlpha,ot.blendColor,ot.blendAlpha,ot.premultipliedAlpha),r.setFunc(ot.depthFunc),r.setTest(ot.depthTest),r.setMask(ot.depthWrite),o.setMask(ot.colorWrite);let Bt=ot.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(ot.stencilWriteMask),a.setFunc(ot.stencilFunc,ot.stencilRef,ot.stencilFuncMask),a.setOp(ot.stencilFail,ot.stencilZFail,ot.stencilZPass)),ft(ot.polygonOffset,ot.polygonOffsetFactor,ot.polygonOffsetUnits),ot.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(ot){U!==ot&&(ot?n.frontFace(n.CW):n.frontFace(n.CCW),U=ot)}function st(ot){ot!==w0?(V(n.CULL_FACE),ot!==F&&(ot===gh?n.cullFace(n.BACK):ot===A0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),F=ot}function lt(ot){ot!==B&&(L&&n.lineWidth(ot),B=ot)}function ft(ot,It,Ct){ot?(V(n.POLYGON_OFFSET_FILL),(C!==It||z!==Ct)&&(C=It,z=Ct,r.getReversed()&&(It=-It,Ct=-Ct),n.polygonOffset(It,Ct))):X(n.POLYGON_OFFSET_FILL)}function vt(ot){ot?V(n.SCISSOR_TEST):X(n.SCISSOR_TEST)}function xt(ot){ot===void 0&&(ot=n.TEXTURE0+D-1),w!==ot&&(n.activeTexture(ot),w=ot)}function nt(ot,It,Ct){Ct===void 0&&(w===null?Ct=n.TEXTURE0+D-1:Ct=w);let Bt=S[Ct];Bt===void 0&&(Bt={type:void 0,texture:void 0},S[Ct]=Bt),(Bt.type!==ot||Bt.texture!==It)&&(w!==Ct&&(n.activeTexture(Ct),w=Ct),n.bindTexture(ot,It||k[ot]),Bt.type=ot,Bt.texture=It)}function $(){let ot=S[w];ot!==void 0&&ot.type!==void 0&&(n.bindTexture(ot.type,null),ot.type=void 0,ot.texture=void 0)}function Pt(){try{n.compressedTexImage2D(...arguments)}catch(ot){re("WebGLState:",ot)}}function St(){try{n.compressedTexImage3D(...arguments)}catch(ot){re("WebGLState:",ot)}}function Mt(){try{n.texSubImage2D(...arguments)}catch(ot){re("WebGLState:",ot)}}function pt(){try{n.texSubImage3D(...arguments)}catch(ot){re("WebGLState:",ot)}}function tt(){try{n.compressedTexSubImage2D(...arguments)}catch(ot){re("WebGLState:",ot)}}function dt(){try{n.compressedTexSubImage3D(...arguments)}catch(ot){re("WebGLState:",ot)}}function Tt(){try{n.texStorage2D(...arguments)}catch(ot){re("WebGLState:",ot)}}function Y(){try{n.texStorage3D(...arguments)}catch(ot){re("WebGLState:",ot)}}function G(){try{n.texImage2D(...arguments)}catch(ot){re("WebGLState:",ot)}}function ht(){try{n.texImage3D(...arguments)}catch(ot){re("WebGLState:",ot)}}function Rt(ot){return d[ot]!==void 0?d[ot]:n.getParameter(ot)}function yt(ot,It){d[ot]!==It&&(n.pixelStorei(ot,It),d[ot]=It)}function Nt(ot){A.equals(ot)===!1&&(n.scissor(ot.x,ot.y,ot.z,ot.w),A.copy(ot))}function Dt(ot){O.equals(ot)===!1&&(n.viewport(ot.x,ot.y,ot.z,ot.w),O.copy(ot))}function Et(ot,It){let Ct=c.get(It);Ct===void 0&&(Ct=new WeakMap,c.set(It,Ct));let Bt=Ct.get(ot);Bt===void 0&&(Bt=n.getUniformBlockIndex(It,ot.name),n.uniformBlockBinding(It,Bt,Bt),Ct.set(ot,Bt))}function wt(ot,It,Ct){let zt=c.get(It).get(ot);l[zt]!==Ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,zt,Ct),l[zt]=Ct)}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},w=null,S={},u={},l={},p=new WeakMap,g=[],y=null,m=!1,f=null,x=null,E=null,b=null,T=null,_=null,v=null,M=new fe(0,0,0),P=0,I=!1,U=null,F=null,B=null,C=null,z=null,A.set(0,0,n.canvas.width,n.canvas.height),O.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:V,disable:X,bindFramebuffer:J,drawBuffers:j,useProgram:et,setBlending:gt,setMaterial:K,setFlipSided:Q,setCullFace:st,setLineWidth:lt,setPolygonOffset:ft,setScissorTest:vt,activeTexture:xt,bindTexture:nt,unbindTexture:$,compressedTexImage2D:Pt,compressedTexImage3D:St,texImage2D:G,texImage3D:ht,pixelStorei:yt,getParameter:Rt,updateUBOMapping:Et,uniformBlockBinding:wt,texStorage2D:Tt,texStorage3D:Y,texSubImage2D:Mt,texSubImage3D:pt,compressedTexSubImage2D:tt,compressedTexSubImage3D:dt,scissor:Nt,viewport:Dt,reset:Lt}}function N2(n,t,e,i,s,o,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xe,h=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,y=new FinalizationRegistry(Y=>g.delete(Y)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(Y,G){return m?new OffscreenCanvas(Y,G):Mr("canvas")}function x(Y,G,ht){let Rt=1,yt=Tt(Y);if((yt.width>ht||yt.height>ht)&&(Rt=ht/Math.max(yt.width,yt.height)),Rt<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let Nt=Math.floor(Rt*yt.width),Dt=Math.floor(Rt*yt.height);u===void 0&&(u=f(Nt,Dt));let Et=G?f(Nt,Dt):u;return Et.width=Nt,Et.height=Dt,Et.getContext("2d").drawImage(Y,0,0,Nt,Dt),se("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Nt+"x"+Dt+")."),Et}else return"data"in Y&&se("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),Y;return Y}function E(Y){return Y.generateMipmaps}function b(Y){n.generateMipmap(Y)}function T(Y){return Y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?n.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(Y,G,ht,Rt,yt,Nt=!1){if(Y!==null){if(n[Y]!==void 0)return n[Y];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let Dt;Rt&&(Dt=t.get("EXT_texture_norm16"),Dt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Et=G;if(G===n.RED&&(ht===n.FLOAT&&(Et=n.R32F),ht===n.HALF_FLOAT&&(Et=n.R16F),ht===n.UNSIGNED_BYTE&&(Et=n.R8),ht===n.UNSIGNED_SHORT&&Dt&&(Et=Dt.R16_EXT),ht===n.SHORT&&Dt&&(Et=Dt.R16_SNORM_EXT)),G===n.RED_INTEGER&&(ht===n.UNSIGNED_BYTE&&(Et=n.R8UI),ht===n.UNSIGNED_SHORT&&(Et=n.R16UI),ht===n.UNSIGNED_INT&&(Et=n.R32UI),ht===n.BYTE&&(Et=n.R8I),ht===n.SHORT&&(Et=n.R16I),ht===n.INT&&(Et=n.R32I)),G===n.RG&&(ht===n.FLOAT&&(Et=n.RG32F),ht===n.HALF_FLOAT&&(Et=n.RG16F),ht===n.UNSIGNED_BYTE&&(Et=n.RG8),ht===n.UNSIGNED_SHORT&&Dt&&(Et=Dt.RG16_EXT),ht===n.SHORT&&Dt&&(Et=Dt.RG16_SNORM_EXT)),G===n.RG_INTEGER&&(ht===n.UNSIGNED_BYTE&&(Et=n.RG8UI),ht===n.UNSIGNED_SHORT&&(Et=n.RG16UI),ht===n.UNSIGNED_INT&&(Et=n.RG32UI),ht===n.BYTE&&(Et=n.RG8I),ht===n.SHORT&&(Et=n.RG16I),ht===n.INT&&(Et=n.RG32I)),G===n.RGB_INTEGER&&(ht===n.UNSIGNED_BYTE&&(Et=n.RGB8UI),ht===n.UNSIGNED_SHORT&&(Et=n.RGB16UI),ht===n.UNSIGNED_INT&&(Et=n.RGB32UI),ht===n.BYTE&&(Et=n.RGB8I),ht===n.SHORT&&(Et=n.RGB16I),ht===n.INT&&(Et=n.RGB32I)),G===n.RGBA_INTEGER&&(ht===n.UNSIGNED_BYTE&&(Et=n.RGBA8UI),ht===n.UNSIGNED_SHORT&&(Et=n.RGBA16UI),ht===n.UNSIGNED_INT&&(Et=n.RGBA32UI),ht===n.BYTE&&(Et=n.RGBA8I),ht===n.SHORT&&(Et=n.RGBA16I),ht===n.INT&&(Et=n.RGBA32I)),G===n.RGB&&(ht===n.UNSIGNED_SHORT&&Dt&&(Et=Dt.RGB16_EXT),ht===n.SHORT&&Dt&&(Et=Dt.RGB16_SNORM_EXT),ht===n.UNSIGNED_INT_5_9_9_9_REV&&(Et=n.RGB9_E5),ht===n.UNSIGNED_INT_10F_11F_11F_REV&&(Et=n.R11F_G11F_B10F)),G===n.RGBA){let wt=Nt?yr:be.getTransfer(yt);ht===n.FLOAT&&(Et=n.RGBA32F),ht===n.HALF_FLOAT&&(Et=n.RGBA16F),ht===n.UNSIGNED_BYTE&&(Et=wt===Ne?n.SRGB8_ALPHA8:n.RGBA8),ht===n.UNSIGNED_SHORT&&Dt&&(Et=Dt.RGBA16_EXT),ht===n.SHORT&&Dt&&(Et=Dt.RGBA16_SNORM_EXT),ht===n.UNSIGNED_SHORT_4_4_4_4&&(Et=n.RGBA4),ht===n.UNSIGNED_SHORT_5_5_5_1&&(Et=n.RGB5_A1)}return(Et===n.R16F||Et===n.R32F||Et===n.RG16F||Et===n.RG32F||Et===n.RGBA16F||Et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Et}function v(Y,G){let ht;return Y?G===null||G===Yn||G===Ks?ht=n.DEPTH24_STENCIL8:G===zn?ht=n.DEPTH32F_STENCIL8:G===Fo&&(ht=n.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):G===null||G===Yn||G===Ks?ht=n.DEPTH_COMPONENT24:G===zn?ht=n.DEPTH_COMPONENT32F:G===Fo&&(ht=n.DEPTH_COMPONENT16),ht}function M(Y,G){return E(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==en&&Y.minFilter!==Ge?Math.log2(Math.max(G.width,G.height))+1:Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?G.mipmaps.length:1}function P(Y){let G=new WeakRef(Y);i.get(Y).__ref=G,g.add(G),y.register(Y,G,G)}function I(Y){let G=i.get(Y).__ref;G!==void 0&&(g.delete(G),y.unregister(G))}function U(Y){B(Y.target)}function F(Y){C(Y.target)}function B(Y){Y.removeEventListener("dispose",U),I(Y),D(Y),Y.isVideoTexture&&h.delete(Y),Y.isHTMLTexture&&d.delete(Y)}function C(Y){Y.removeEventListener("dispose",F),I(Y),N(Y)}function z(){for(let Y of g){let G=Y.deref();G!==void 0&&(G.isRenderTarget===!0?C(G):B(G))}g.clear(),d.clear()}function D(Y){let G=i.get(Y);if(G.__webglInit===void 0)return;let ht=Y.source,Rt=p.get(ht);if(Rt){let yt=Rt[G.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&L(Y),Object.keys(Rt).length===0&&p.delete(ht)}i.remove(Y)}function L(Y){let G=i.get(Y);n.deleteTexture(G.__webglTexture);let ht=Y.source,Rt=p.get(ht);delete Rt[G.__cacheKey],r.memory.textures--}function N(Y){let G=i.get(Y);G.__depthDisposeCallback&&G.__depthDisposeCallback();let ht=Y.depthTexture;if(ht&&ht.renderTarget===Y&&B(ht),Y.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(G.__webglFramebuffer[yt]))for(let Nt=0;Nt<G.__webglFramebuffer[yt].length;Nt++)n.deleteFramebuffer(G.__webglFramebuffer[yt][Nt]);else n.deleteFramebuffer(G.__webglFramebuffer[yt]);G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer[yt])}else{if(Array.isArray(G.__webglFramebuffer))for(let yt=0;yt<G.__webglFramebuffer.length;yt++)n.deleteFramebuffer(G.__webglFramebuffer[yt]);else n.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&n.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let yt=0;yt<G.__webglColorRenderbuffer.length;yt++)G.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(G.__webglColorRenderbuffer[yt]);G.__webglDepthRenderbuffer&&n.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let Rt=Y.textures;for(let yt=0,Nt=Rt.length;yt<Nt;yt++){let Dt=i.get(Rt[yt]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),r.memory.textures--),i.remove(Rt[yt])}i.remove(Y)}let H=0;function w(){H=0}function S(){return H}function R(Y){H=Y}function W(){let Y=H;return Y>=s.maxTextures&&se("WebGLTextures: Trying to use "+(Y+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,Y}function A(Y){let G=[];return G.push(Y.wrapS),G.push(Y.wrapT),G.push(Y.wrapR||0),G.push(Y.magFilter),G.push(Y.minFilter),G.push(Y.anisotropy),G.push(Y.internalFormat),G.push(Y.format),G.push(Y.type),G.push(Y.generateMipmaps),G.push(Y.mipmapsAutoUpdate),G.push(Y.premultiplyAlpha),G.push(Y.flipY),G.push(Y.unpackAlignment),G.push(Y.colorSpace),G.join()}function O(Y,G){let ht=i.get(Y);if(Y.isVideoTexture&&tt(Y),Y.isRenderTargetTexture===!1&&Y.isExternalTexture!==!0&&Y.version>0&&ht.__version!==Y.version){let Rt=Y.image;if(Rt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(Rt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{K(ht,Y,G);return}}else Y.isExternalTexture&&(ht.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture,n.TEXTURE0+G)}function q(Y,G){let ht=i.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&ht.__version!==Y.version){K(ht,Y,G);return}else Y.isExternalTexture&&(ht.__webglTexture=Y.sourceTexture?Y.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,ht.__webglTexture,n.TEXTURE0+G)}function k(Y,G){let ht=i.get(Y);if(Y.isRenderTargetTexture===!1&&Y.version>0&&ht.__version!==Y.version){K(ht,Y,G);return}e.bindTexture(n.TEXTURE_3D,ht.__webglTexture,n.TEXTURE0+G)}function V(Y,G){let ht=i.get(Y);if(Y.version>0&&ht.__version!==Y.version){Q(ht,Y,G);return}e.bindTexture(n.TEXTURE_CUBE_MAP,ht.__webglTexture,n.TEXTURE0+G)}let X={[ri]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[ja]:n.MIRRORED_REPEAT},J={[en]:n.NEAREST,[$0]:n.NEAREST_MIPMAP_NEAREST,[Lr]:n.NEAREST_MIPMAP_LINEAR,[Ge]:n.LINEAR,[bc]:n.LINEAR_MIPMAP_NEAREST,[bn]:n.LINEAR_MIPMAP_LINEAR},j={[Q0]:n.NEVER,[zh]:n.ALWAYS,[tf]:n.LESS,[Br]:n.LEQUAL,[ef]:n.EQUAL,[Oh]:n.GEQUAL,[nf]:n.GREATER,[sf]:n.NOTEQUAL};function et(Y,G){if(G.type===zn&&t.has("OES_texture_float_linear")===!1&&(G.magFilter===Ge||G.magFilter===bc||G.magFilter===Lr||G.magFilter===bn||G.minFilter===Ge||G.minFilter===bc||G.minFilter===Lr||G.minFilter===bn)&&se("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(Y,n.TEXTURE_WRAP_S,X[G.wrapS]),n.texParameteri(Y,n.TEXTURE_WRAP_T,X[G.wrapT]),(Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(Y,n.TEXTURE_WRAP_R,X[G.wrapR]),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,J[G.magFilter]),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,J[G.minFilter]),G.compareFunction&&(n.texParameteri(Y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(Y,n.TEXTURE_COMPARE_FUNC,j[G.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(G.magFilter===en||G.minFilter!==Lr&&G.minFilter!==bn||G.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(G.anisotropy>1||i.get(G).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");n.texParameterf(Y,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(G.anisotropy,s.getMaxAnisotropy())),i.get(G).__currentAnisotropy=G.anisotropy}}}function rt(Y,G){let ht=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,G.addEventListener("dispose",U),P(G));let Rt=G.source,yt=p.get(Rt);yt===void 0&&(yt={},p.set(Rt,yt));let Nt=A(G);if(Nt!==Y.__cacheKey){yt[Nt]===void 0&&(yt[Nt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,ht=!0),yt[Nt].usedTimes++;let Dt=yt[Y.__cacheKey];Dt!==void 0&&(yt[Y.__cacheKey].usedTimes--,Dt.usedTimes===0&&L(G)),Y.__cacheKey=Nt,Y.__webglTexture=yt[Nt].texture}return ht}function at(Y,G,ht){return Math.floor(Math.floor(Y/ht)/G)}function gt(Y,G,ht,Rt){let Nt=Y.updateRanges;if(Nt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,G.width,G.height,ht,Rt,G.data);else{Nt.sort((ot,It)=>ot.start-It.start);let Dt=0;for(let ot=1;ot<Nt.length;ot++){let It=Nt[Dt],Ct=Nt[ot],Bt=It.start+It.count,zt=at(Ct.start,G.width,4),kt=at(It.start,G.width,4);Ct.start<=Bt+1&&zt===kt&&at(Ct.start+Ct.count-1,G.width,4)===zt?It.count=Math.max(It.count,Ct.start+Ct.count-It.start):(++Dt,Nt[Dt]=Ct)}Nt.length=Dt+1;let Et=e.getParameter(n.UNPACK_ROW_LENGTH),wt=e.getParameter(n.UNPACK_SKIP_PIXELS),Lt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,G.width);for(let ot=0,It=Nt.length;ot<It;ot++){let Ct=Nt[ot],Bt=Math.floor(Ct.start/4),zt=Math.ceil(Ct.count/4),kt=Bt%G.width,Qt=Math.floor(Bt/G.width),de=zt,Ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Qt),e.texSubImage2D(n.TEXTURE_2D,0,kt,Qt,de,Ot,ht,Rt,G.data)}Y.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,Et),e.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt)}}function K(Y,G,ht){let Rt=n.TEXTURE_2D;(G.isDataArrayTexture||G.isCompressedArrayTexture)&&(Rt=n.TEXTURE_2D_ARRAY),G.isData3DTexture&&(Rt=n.TEXTURE_3D);let yt=rt(Y,G),Nt=G.source;e.bindTexture(Rt,Y.__webglTexture,n.TEXTURE0+ht);let Dt=i.get(Nt);if(Nt.version!==Dt.__version||yt===!0){if(e.activeTexture(n.TEXTURE0+ht),(typeof ImageBitmap<"u"&&G.image instanceof ImageBitmap)===!1){let Ot=be.getPrimaries(be.workingColorSpace),te=G.colorSpace===Zn?null:be.getPrimaries(G.colorSpace),ue=G.colorSpace===Zn||Ot===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,G.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}e.pixelStorei(n.UNPACK_ALIGNMENT,G.unpackAlignment);let wt=x(G.image,!1,s.maxTextureSize);wt=dt(G,wt);let Lt=o.convert(G.format,G.colorSpace),ot=o.convert(G.type),It=_(G.internalFormat,Lt,ot,G.normalized,G.colorSpace,G.isVideoTexture);et(Rt,G);let Ct,Bt=G.mipmaps,zt=G.isVideoTexture!==!0,kt=Dt.__version===void 0||yt===!0,Qt=Nt.dataReady,de=M(G,wt);if(G.isDepthTexture)It=v(G.format===es,G.type),kt&&(zt?e.texStorage2D(n.TEXTURE_2D,1,It,wt.width,wt.height):e.texImage2D(n.TEXTURE_2D,0,It,wt.width,wt.height,0,Lt,ot,null));else if(G.isDataTexture)if(Bt.length>0){zt&&kt&&e.texStorage2D(n.TEXTURE_2D,de,It,Bt[0].width,Bt[0].height);for(let Ot=0,te=Bt.length;Ot<te;Ot++)Ct=Bt[Ot],zt?Qt&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,Ct.width,Ct.height,Lt,ot,Ct.data):e.texImage2D(n.TEXTURE_2D,Ot,It,Ct.width,Ct.height,0,Lt,ot,Ct.data);G.generateMipmaps=!1}else zt?(kt&&e.texStorage2D(n.TEXTURE_2D,de,It,wt.width,wt.height),Qt&&gt(G,wt,Lt,ot)):e.texImage2D(n.TEXTURE_2D,0,It,wt.width,wt.height,0,Lt,ot,wt.data);else if(G.isCompressedTexture)if(G.isCompressedArrayTexture){zt&&kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,de,It,Bt[0].width,Bt[0].height,wt.depth);for(let Ot=0,te=Bt.length;Ot<te;Ot++)if(Ct=Bt[Ot],G.format!==nn)if(Lt!==null)if(zt){if(Qt)if(G.layerUpdates.size>0){let ue=Xh(Ct.width,Ct.height,G.format,G.type);for(let Wt of G.layerUpdates){let Oe=Ct.data.subarray(Wt*ue/Ct.data.BYTES_PER_ELEMENT,(Wt+1)*ue/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,Wt,Ct.width,Ct.height,1,Lt,Oe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,0,Ct.width,Ct.height,wt.depth,Lt,Ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ot,It,Ct.width,Ct.height,wt.depth,0,Ct.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?Qt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Ot,0,0,0,Ct.width,Ct.height,wt.depth,Lt,ot,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Ot,It,Ct.width,Ct.height,wt.depth,0,Lt,ot,Ct.data);G.layerUpdates.size>0&&G.clearLayerUpdates()}else{zt&&kt&&e.texStorage2D(n.TEXTURE_2D,de,It,Bt[0].width,Bt[0].height);for(let Ot=0,te=Bt.length;Ot<te;Ot++)Ct=Bt[Ot],G.format!==nn?Lt!==null?zt?Qt&&e.compressedTexSubImage2D(n.TEXTURE_2D,Ot,0,0,Ct.width,Ct.height,Lt,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,Ot,It,Ct.width,Ct.height,0,Ct.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?Qt&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,Ct.width,Ct.height,Lt,ot,Ct.data):e.texImage2D(n.TEXTURE_2D,Ot,It,Ct.width,Ct.height,0,Lt,ot,Ct.data)}else if(G.isDataArrayTexture)if(zt){if(kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,de,It,wt.width,wt.height,wt.depth),Qt)if(G.layerUpdates.size>0){let Ot=Xh(wt.width,wt.height,G.format,G.type);for(let te of G.layerUpdates){let ue=wt.data.subarray(te*Ot/wt.data.BYTES_PER_ELEMENT,(te+1)*Ot/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,te,wt.width,wt.height,1,Lt,ot,ue)}G.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Lt,ot,wt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,It,wt.width,wt.height,wt.depth,0,Lt,ot,wt.data);else if(G.isData3DTexture)zt?(kt&&e.texStorage3D(n.TEXTURE_3D,de,It,wt.width,wt.height,wt.depth),Qt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Lt,ot,wt.data)):e.texImage3D(n.TEXTURE_3D,0,It,wt.width,wt.height,wt.depth,0,Lt,ot,wt.data);else if(G.isFramebufferTexture){if(kt)if(zt)e.texStorage2D(n.TEXTURE_2D,de,It,wt.width,wt.height);else{let Ot=wt.width,te=wt.height;for(let ue=0;ue<de;ue++)e.texImage2D(n.TEXTURE_2D,ue,It,Ot,te,0,Lt,ot,null),Ot>>=1,te>>=1}}else if(G.isHTMLTexture){if("texElementImage2D"in n){let Ot=n.canvas;if(Ot.hasAttribute("layoutsubtree")||Ot.setAttribute("layoutsubtree","true"),wt.parentNode!==Ot){Ot.appendChild(wt),d.add(G),Ot.onpaint=te=>{let ue=te.changedElements;for(let Wt of d)ue.includes(Wt.image)&&(Wt.needsUpdate=!0)},Ot.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,wt);else{let ue=n.RGBA,Wt=n.RGBA,Oe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ue,Wt,Oe,wt)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Bt.length>0){if(zt&&kt){let Ot=Tt(Bt[0]);e.texStorage2D(n.TEXTURE_2D,de,It,Ot.width,Ot.height)}for(let Ot=0,te=Bt.length;Ot<te;Ot++)Ct=Bt[Ot],zt?Qt&&e.texSubImage2D(n.TEXTURE_2D,Ot,0,0,Lt,ot,Ct):e.texImage2D(n.TEXTURE_2D,Ot,It,Lt,ot,Ct);G.generateMipmaps=!1}else if(zt){if(kt){let Ot=Tt(wt);e.texStorage2D(n.TEXTURE_2D,de,It,Ot.width,Ot.height)}Qt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Lt,ot,wt)}else e.texImage2D(n.TEXTURE_2D,0,It,Lt,ot,wt);E(G)&&G.mipmapsAutoUpdate===!0&&b(Rt),Dt.__version=Nt.version,G.onUpdate&&G.onUpdate(G)}Y.__version=G.version}function Q(Y,G,ht){if(G.image.length!==6)return;let Rt=rt(Y,G),yt=G.source;e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+ht);let Nt=i.get(yt);if(yt.version!==Nt.__version||Rt===!0){e.activeTexture(n.TEXTURE0+ht);let Dt=be.getPrimaries(be.workingColorSpace),Et=G.colorSpace===Zn?null:be.getPrimaries(G.colorSpace),wt=G.colorSpace===Zn||Dt===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,G.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,G.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Lt=G.isCompressedTexture||G.image[0].isCompressedTexture,ot=G.image[0]&&G.image[0].isDataTexture,It=[];for(let Wt=0;Wt<6;Wt++)!Lt&&!ot?It[Wt]=x(G.image[Wt],!0,s.maxCubemapSize):It[Wt]=ot?G.image[Wt].image:G.image[Wt],It[Wt]=dt(G,It[Wt]);let Ct=It[0],Bt=o.convert(G.format,G.colorSpace),zt=o.convert(G.type),kt=_(G.internalFormat,Bt,zt,G.normalized,G.colorSpace),Qt=G.isVideoTexture!==!0,de=Nt.__version===void 0||Rt===!0,Ot=yt.dataReady,te=M(G,Ct);et(n.TEXTURE_CUBE_MAP,G);let ue;if(G.isDepthTexture){if(kt=v(G.format===es,G.type),de)if(Qt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,kt,Ct.width,Ct.height);else for(let Wt=0;Wt<6;Wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,kt,Ct.width,Ct.height,0,Bt,zt,null)}else if(Lt){Qt&&de&&e.texStorage2D(n.TEXTURE_CUBE_MAP,te,kt,Ct.width,Ct.height);for(let Wt=0;Wt<6;Wt++){ue=It[Wt].mipmaps;for(let Oe=0;Oe<ue.length;Oe++){let fn=ue[Oe];G.format!==nn?Bt!==null?Qt?Ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Oe,0,0,fn.width,fn.height,Bt,fn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Oe,kt,fn.width,fn.height,0,fn.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Oe,0,0,fn.width,fn.height,Bt,zt,fn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Oe,kt,fn.width,fn.height,0,Bt,zt,fn.data)}}}else{if(ue=G.mipmaps,Qt&&de){ue.length>0&&te++;let Wt=Tt(It[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,te,kt,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(ot){Qt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,It[Wt].width,It[Wt].height,Bt,zt,It[Wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,kt,It[Wt].width,It[Wt].height,0,Bt,zt,It[Wt].data);for(let Oe=0;Oe<ue.length;Oe++){let hs=ue[Oe].image[Wt].image;Qt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Oe+1,0,0,hs.width,hs.height,Bt,zt,hs.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Oe+1,kt,hs.width,hs.height,0,Bt,zt,hs.data)}}else{Qt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,Bt,zt,It[Wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,kt,Bt,zt,It[Wt]);for(let Oe=0;Oe<ue.length;Oe++){let fn=ue[Oe];Qt?Ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Oe+1,0,0,Bt,zt,fn.image[Wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,Oe+1,kt,Bt,zt,fn.image[Wt])}}}E(G)&&G.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),Nt.__version=yt.version,G.onUpdate&&G.onUpdate(G)}Y.__version=G.version}function st(Y,G,ht,Rt,yt,Nt){let Dt=o.convert(ht.format,ht.colorSpace),Et=o.convert(ht.type),wt=_(ht.internalFormat,Dt,Et,ht.normalized,ht.colorSpace),Lt=i.get(G),ot=i.get(ht);if(ot.__renderTarget=G,!Lt.__hasExternalTextures){let It=Math.max(1,G.width>>Nt),Ct=Math.max(1,G.height>>Nt);yt===n.TEXTURE_3D||yt===n.TEXTURE_2D_ARRAY?e.texImage3D(yt,Nt,wt,It,Ct,G.depth,0,Dt,Et,null):e.texImage2D(yt,Nt,wt,It,Ct,0,Dt,Et,null)}e.bindFramebuffer(n.FRAMEBUFFER,Y),pt(G)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Rt,yt,ot.__webglTexture,0,Mt(G)):(yt===n.TEXTURE_2D||yt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Rt,yt,ot.__webglTexture,Nt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(Y,G,ht){if(n.bindRenderbuffer(n.RENDERBUFFER,Y),G.depthBuffer){let Rt=G.depthTexture,yt=Rt&&Rt.isDepthTexture?Rt.type:null,Nt=v(G.stencilBuffer,yt),Dt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(G)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(G),Nt,G.width,G.height):ht?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(G),Nt,G.width,G.height):n.renderbufferStorage(n.RENDERBUFFER,Nt,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,Y)}else{let Rt=G.textures;for(let yt=0;yt<Rt.length;yt++){let Nt=Rt[yt],Dt=o.convert(Nt.format,Nt.colorSpace),Et=o.convert(Nt.type),wt=_(Nt.internalFormat,Dt,Et,Nt.normalized,Nt.colorSpace);pt(G)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Mt(G),wt,G.width,G.height):ht?n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt(G),wt,G.width,G.height):n.renderbufferStorage(n.RENDERBUFFER,wt,G.width,G.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ft(Y,G,ht){let Rt=G.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,Y),!(G.depthTexture&&G.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=i.get(G.depthTexture);yt.__renderTarget=G;let Nt=Rt?G.depthTexture.image[0]:G.depthTexture.image;(!yt.__webglTexture||Nt.width!==G.width||Nt.height!==G.height)&&(Nt.width=G.width,Nt.height=G.height,G.depthTexture.needsUpdate=!0),Rt?V(G.depthTexture,0):O(G.depthTexture,0);let Dt=yt.__webglTexture,Et=Mt(G),wt=Rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+ht:n.TEXTURE_2D,Lt=G.depthTexture.format===es?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(G.depthTexture.format===Ki)pt(G)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,wt,Dt,0,Et):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,wt,Dt,0);else if(G.depthTexture.format===es)pt(G)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Lt,wt,Dt,0,Et):n.framebufferTexture2D(n.FRAMEBUFFER,Lt,wt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vt(Y){let G=i.get(Y),ht=Y.isWebGLCubeRenderTarget===!0;if(G.__boundDepthTexture!==Y.depthTexture){let Rt=Y.depthTexture;if(G.__depthDisposeCallback&&G.__depthDisposeCallback(),Rt){let yt=()=>{delete G.__boundDepthTexture,delete G.__depthDisposeCallback,Rt.removeEventListener("dispose",yt)};Rt.addEventListener("dispose",yt),G.__depthDisposeCallback=yt}G.__boundDepthTexture=Rt}if(Y.depthTexture&&!G.__autoAllocateDepthBuffer)if(ht)for(let Rt=0;Rt<6;Rt++)ft(G.__webglFramebuffer[Rt],Y,Rt);else Y.texture.mipmaps.length>0?ft(G.__webglFramebuffer[0],Y,0):ft(G.__webglFramebuffer,Y,0);else if(ht){G.__webglDepthbuffer=[];for(let Rt=0;Rt<6;Rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,G.__webglFramebuffer[Rt]),G.__webglDepthbuffer[Rt]===void 0)G.__webglDepthbuffer[Rt]=n.createRenderbuffer(),lt(G.__webglDepthbuffer[Rt],Y,!1);else{let yt=Y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=G.__webglDepthbuffer[Rt];n.bindRenderbuffer(n.RENDERBUFFER,Nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Nt)}}else if(Y.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,G.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,G.__webglFramebuffer),G.__webglDepthbuffer===void 0)G.__webglDepthbuffer=n.createRenderbuffer(),lt(G.__webglDepthbuffer,Y,!1);else{let yt=Y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=G.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(Y,G,ht){let Rt=i.get(Y);G!==void 0&&st(Rt.__webglFramebuffer,Y,Y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ht!==void 0&&vt(Y)}function nt(Y){let G=Y.texture,ht=i.get(Y),Rt=i.get(G);Y.addEventListener("dispose",F),P(Y);let yt=Y.textures,Nt=Y.isWebGLCubeRenderTarget===!0,Dt=yt.length>1;if(Dt||(Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture()),Rt.__version=G.version,r.memory.textures++),Nt){ht.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(G.mipmaps.length>0){ht.__webglFramebuffer[Et]=[];for(let wt=0;wt<G.mipmaps.length;wt++)ht.__webglFramebuffer[Et][wt]=n.createFramebuffer()}else ht.__webglFramebuffer[Et]=n.createFramebuffer()}else{if(G.mipmaps.length>0){ht.__webglFramebuffer=[];for(let Et=0;Et<G.mipmaps.length;Et++)ht.__webglFramebuffer[Et]=n.createFramebuffer()}else ht.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let Et=0,wt=yt.length;Et<wt;Et++){let Lt=i.get(yt[Et]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=n.createTexture(),r.memory.textures++)}if(Y.samples>0&&pt(Y)===!1){ht.__webglMultisampledFramebuffer=n.createFramebuffer(),ht.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer);for(let Et=0;Et<yt.length;Et++){let wt=yt[Et];ht.__webglColorRenderbuffer[Et]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ht.__webglColorRenderbuffer[Et]);let Lt=o.convert(wt.format,wt.colorSpace),ot=o.convert(wt.type),It=_(wt.internalFormat,Lt,ot,wt.normalized,wt.colorSpace,Y.isXRRenderTarget===!0),Ct=Mt(Y);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,It,Y.width,Y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Et,n.RENDERBUFFER,ht.__webglColorRenderbuffer[Et])}n.bindRenderbuffer(n.RENDERBUFFER,null),Y.depthBuffer&&(ht.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(ht.__webglDepthRenderbuffer,Y,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(n.TEXTURE_CUBE_MAP,Rt.__webglTexture),et(n.TEXTURE_CUBE_MAP,G);for(let Et=0;Et<6;Et++)if(G.mipmaps.length>0)for(let wt=0;wt<G.mipmaps.length;wt++)st(ht.__webglFramebuffer[Et][wt],Y,G,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,wt);else st(ht.__webglFramebuffer[Et],Y,G,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);E(G)?b(n.TEXTURE_CUBE_MAP):G.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,G.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let Et=0,wt=yt.length;Et<wt;Et++){let Lt=yt[Et],ot=i.get(Lt),It=n.TEXTURE_2D;(Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(It=Y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(It,ot.__webglTexture),et(It,Lt),st(ht.__webglFramebuffer,Y,Lt,n.COLOR_ATTACHMENT0+Et,It,0),E(Lt)&&b(It)}e.unbindTexture()}else{let Et=n.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(Et=Y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Et,Rt.__webglTexture),et(Et,G),G.mipmaps.length>0)for(let wt=0;wt<G.mipmaps.length;wt++)st(ht.__webglFramebuffer[wt],Y,G,n.COLOR_ATTACHMENT0,Et,wt);else st(ht.__webglFramebuffer,Y,G,n.COLOR_ATTACHMENT0,Et,0);E(G)?b(Et):G.mipmaps.length>0&&n.texParameteri(Et,n.TEXTURE_MAX_LEVEL,G.mipmaps.length-1),e.unbindTexture()}Y.depthBuffer&&vt(Y)}function $(Y){let G=Y.textures;for(let ht=0,Rt=G.length;ht<Rt;ht++){let yt=G[ht];if(E(yt)&&yt.mipmapsAutoUpdate===!0){let Nt=T(Y),Dt=i.get(yt).__webglTexture;e.bindTexture(Nt,Dt),b(Nt),e.unbindTexture()}}}let Pt=[];function St(Y){if(Y.samples>0){if(pt(Y)===!1){let G=Y.textures,ht=Y.width,Rt=Y.height,yt=n.COLOR_BUFFER_BIT,Nt=Y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(Y),Et=G.length>1;if(Et)for(let Lt=0;Lt<G.length;Lt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),Y.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Lt=0;Lt<G.length;Lt++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(yt|=n.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(yt|=n.STENCIL_BUFFER_BIT)),Et){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let ot=i.get(G[Lt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,ht,Rt,0,0,ht,Rt,yt,n.NEAREST),l===!0&&(Pt.length=0,Pt.push(n.COLOR_ATTACHMENT0+Lt),Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&Pt.push(Nt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Et)for(let Lt=0;Lt<G.length;Lt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let ot=i.get(G[Lt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Lt,n.TEXTURE_2D,ot,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.storeMultisampledDepthBuffer===!1&&l){let G=Y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[G])}}}function Mt(Y){return Math.min(s.maxSamples,Y.samples)}function pt(Y){let G=i.get(Y);return Y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&G.__useRenderToTexture!==!1}function tt(Y){let G=r.render.frame;h.get(Y)!==G&&(h.set(Y,G),Y.update())}function dt(Y,G){let ht=Y.colorSpace,Rt=Y.format,yt=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||ht!==vr&&ht!==Zn&&(be.getTransfer(ht)===Ne?(Rt!==nn||yt!==qe)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",ht)),G}function Tt(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(c.width=Y.displayWidth,c.height=Y.displayHeight):(c.width=Y.width,c.height=Y.height),c}this.allocateTextureUnit=W,this.resetTextureUnits=w,this.getTextureUnits=S,this.setTextureUnits=R,this.setTexture2D=O,this.setTexture2DArray=q,this.setTexture3D=k,this.setTextureCube=V,this.rebindTextures=xt,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=pt,this.dispose=z}function D2(n,t){function e(i,s=Zn){let o,r=be.getTransfer(s);if(i===qe)return n.UNSIGNED_BYTE;if(i===Ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ph)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ch)return n.BYTE;if(i===Ih)return n.SHORT;if(i===Fo)return n.UNSIGNED_SHORT;if(i===Sc)return n.INT;if(i===Yn)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===yi)return n.HALF_FLOAT;if(i===Nh)return n.ALPHA;if(i===Dh)return n.RGB;if(i===nn)return n.RGBA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===es)return n.DEPTH_STENCIL;if(i===Bo)return n.RED;if(i===wc)return n.RED_INTEGER;if(i===Es)return n.RG;if(i===Ac)return n.RG_INTEGER;if(i===Rc)return n.RGBA_INTEGER;if(i===Nr||i===Dr||i===Ur||i===Or)if(r===Ne)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Nr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ur)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Or)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Nr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dr)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ur)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Or)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cc||i===Ic||i===Pc||i===Lc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Cc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ic)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nc||i===Dc||i===Uc||i===Oc||i===zc||i===zr||i===Fc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===Nc||i===Dc)return r===Ne?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Uc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Oc)return o.COMPRESSED_R11_EAC;if(i===zc)return o.COMPRESSED_SIGNED_R11_EAC;if(i===zr)return o.COMPRESSED_RG11_EAC;if(i===Fc)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bc||i===kc||i===Hc||i===Vc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===$c||i===Kc||i===Jc||i===jc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Bc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$c)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return r===Ne?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qc||i===tl||i===el)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===Qc)return r===Ne?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===el)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nl||i===il||i===Fr||i===sl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===nl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===il)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ks?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var U2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O2=`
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

}`,tu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Tr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new mn({vertexShader:U2,fragmentShader:O2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new he(new Qi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eu=class extends Si{constructor(t,e){super();let i=this,s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new tu,f={},x=e.getContextAttributes(),E=null,b=null,T=[],_=[],v=new xe,M=null,P=null,I=new Nn;I.viewport=new we;let U=new Nn;U.viewport=new we;let F=[I,U],B=new yc,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let O=T[A];return O===void 0&&(O=new Lo,T[A]=O),O.getTargetRaySpace()},this.getControllerGrip=function(A){let O=T[A];return O===void 0&&(O=new Lo,T[A]=O),O.getGripSpace()},this.getHand=function(A){let O=T[A];return O===void 0&&(O=new Lo,T[A]=O),O.getHandSpace()};function D(A){let O=_.indexOf(A.inputSource);if(O===-1)return;let q=T[O];q!==void 0&&(q.update(A.inputSource,A.frame,c||r),q.dispatchEvent({type:A.type,data:A.inputSource}))}function L(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",N);for(let A=0;A<T.length;A++){let O=_[A];O!==null&&(_[A]=null,T[A].disconnect(O))}C=null,z=null,m.reset();for(let A in f)delete f[A];if(t.setRenderTarget(E),p=null,u=null,d=null,s=null,b=null,W.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),P!==null){let A=P.camera;A.fov=P.fov,A.zoom=P.zoom,A.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){o=A,i.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,i.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",L),s.addEventListener("inputsourceschange",N),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,k=null,V=null;x.depth&&(V=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=x.stencil?es:Ki,k=x.stencil?Ks:Yn);let X={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:o};d=this.getBinding(),u=d.createProjectionLayer(X),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new yn(u.textureWidth,u.textureHeight,{format:nn,type:qe,depthTexture:new xi(u.textureWidth,u.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new yn(p.framebufferWidth,p.framebufferHeight,{format:nn,type:qe,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),W.setContext(s),W.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(A){for(let O=0;O<A.removed.length;O++){let q=A.removed[O],k=_.indexOf(q);k>=0&&(_[k]=null,T[k].disconnect(q))}for(let O=0;O<A.added.length;O++){let q=A.added[O],k=_.indexOf(q);if(k===-1){for(let X=0;X<T.length;X++)if(X>=_.length){_.push(q),k=X;break}else if(_[X]===null){_[X]=q,k=X;break}if(k===-1)break}let V=T[k];V&&V.connect(q)}}function H(A,O){O===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(O.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let O=A.near,q=A.far;m.texture!==null&&(m.depthNear>0&&(O=m.depthNear),m.depthFar>0&&(q=m.depthFar)),B.near=U.near=I.near=O,B.far=U.far=I.far=q,(C!==B.near||z!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),C=B.near,z=B.far),B.layers.mask=A.layers.mask|6,I.layers.mask=B.layers.mask&-5,U.layers.mask=B.layers.mask&-3;let k=A.parent,V=B.cameras;H(B,k);for(let X=0;X<V.length;X++)H(V[X],k);B.projectionMatrix.copy(I.projectionMatrix),B.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&A.isPerspectiveCamera&&(P={camera:A,fov:A.fov,zoom:A.zoom}),w(A,B,k)};function w(A,O,q){q===null?A.matrix.copy(O.matrixWorld):(A.matrix.copy(q.matrixWorld),A.matrix.invert(),A.matrix.multiply(O.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(O.projectionMatrix),A.projectionMatrixInverse.copy(O.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Io*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(A){l=A,u!==null&&(u.fixedFoveation=A),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=A)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(A){return f[A]};let S=null;function R(A,O){if(h=O.getViewerPose(c||r),g=O,h!==null){let q=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let k=!1;q.length!==B.cameras.length&&(B.cameras.length=0,k=!0);for(let j=0;j<q.length;j++){let et=q[j],rt=null;if(p!==null)rt=p.getViewport(et);else{let gt=d.getViewSubImage(u,et);rt=gt.viewport,j===0&&(t.setRenderTargetTextures(b,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(b))}let at=F[j];at===void 0&&(at=new Nn,at.layers.enable(j),at.viewport=new we,F[j]=at),at.matrix.fromArray(et.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(et.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(rt.x,rt.y,rt.width,rt.height),j===0&&(B.matrix.copy(at.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),k===!0&&B.cameras.push(at)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let j=d.getDepthInformation(q[0]);j&&j.isValid&&j.texture&&m.init(j,s.renderState)}if(V&&V.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let j=0;j<q.length;j++){let et=q[j].camera;if(et){let rt=f[et];rt||(rt=new Tr,f[et]=rt);let at=d.getCameraImage(et);rt.sourceTexture=at}}}}for(let q=0;q<T.length;q++){let k=_[q],V=T[q];k!==null&&V!==void 0&&V.update(k,O,c||r)}S&&S(A,O),O.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:O}),g=null}let W=new zf;W.setAnimationLoop(R),this.setAnimationLoop=function(A){S=A},this.dispose=function(){}}},z2=new le,Yf=new oe;Yf.set(-1,0,0,0,1,0,0,0,1);function F2(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,Vh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,E,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?o(m,f):f.isMeshLambertMaterial?(o(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(o(m,f),d(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(o(m,f),u(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),y(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,x,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Mn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Mn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=t.get(f),E=x.envMap,b=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(z2.makeRotationFromEuler(b)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Yf),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=E*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Mn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function B2(n,t,e,i){let s={},o={};function r(x,E){let b=E.program;i.uniformBlockBinding(x,b,s[x.id])}function a(x,E){let b=s[x.id];b===void 0&&(g(x),b=l(x),s[x.id]=b,x.addEventListener("dispose",m));let T=E.program;i.updateUBOMapping(x,T);let _=t.render.frame;o[x.id]!==_&&(c(x),o[x.id]=_)}function l(x){let E=n.createBuffer(),b=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],b=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let _=0,v=b.length;_<v;_++){let M=b[_];if(Array.isArray(M))for(let P=0,I=M.length;P<I;P++)h(M[P],_,P,T);else h(M,_,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,E,b,T){if(u(x,E,b,T)===!0){let _=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let P=0;P<v.length;P++){let I=v[P],U=y(I,!0);d(I,x.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,x.__data)}}function d(x,E,b){typeof x=="number"||typeof x=="boolean"?E[b]=x:x.isMatrix3?(E[b]=x.elements[0],E[b+1]=x.elements[1],E[b+2]=x.elements[2],E[b+3]=0,E[b+4]=x.elements[3],E[b+5]=x.elements[4],E[b+6]=x.elements[5],E[b+7]=0,E[b+8]=x.elements[6],E[b+9]=x.elements[7],E[b+10]=x.elements[8],E[b+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-b),b):x.toArray(E,b)}function u(x,E,b,T){let _=x.value,v=E+"_"+b;if(Array.isArray(_)){T[v]===void 0&&(T[v]=[]);let M=T[v],P=!1;for(let I=0;I<_.length;I++)p(_[I],M,I)===!0&&(P=!0);return P}return p(_,T,v)}function p(x,E,b){if(E[b]===void 0)return typeof x=="number"||typeof x=="boolean"?E[b]=x:ArrayBuffer.isView(x)?E[b]=x.slice():E[b]=x.clone(),!0;{let T=E[b];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return E[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function g(x){let E=x.uniforms,b=0,T=16;for(let v=0,M=E.length;v<M;v++){let P=Array.isArray(E[v])?E[v]:[E[v]];for(let I=0,U=P.length;I<U;I++){let F=P[I],B=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(E[v])||Array.isArray(F.value),z=b;for(let L=0,N=B.length;L<N;L++){let H=B[L],w=y(H,C),S=b%T,R=S%w.boundary,W=S+R;b+=R,W!==0&&T-W<w.storage&&(b+=T-W),L===0&&(z=b),b+=w.storage}let D=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new D((b-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let _=b%T;return _>0&&(b+=T-_),x.__size=b,x.__cache={},this}function y(x,E){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):se("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(x){let E=x.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete o[E.id]}function f(){for(let x in s)n.deleteBuffer(s[x]);s={},o={}}return{bind:r,update:a,dispose:f}}var k2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function H2(){return Ai===null&&(Ai=new gi(k2,16,16,Es,yi),Ai.name="DFG_LUT",Ai.minFilter=Ge,Ai.magFilter=Ge,Ai.wrapS=ii,Ai.wrapT=ii,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var cl=class{constructor(t={}){let{canvas:e=rf(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=qe}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;let y=p,m=new Set([Rc,Ac,wc]),f=new Set([qe,Yn,Fo,Ks,Ec,Tc]),x=new Uint32Array(4),E=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},T=null,_=null,v=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,F=null,B=null,C=null,z=null;this._outputColorSpace=Je;let D=0,L=0,N=null,H=-1,w=null,S=new we,R=new we,W=null,A=new fe(0),O=0,q=e.width,k=e.height,V=1,X=null,J=null,j=new we(0,0,q,k),et=new we(0,0,q,k),rt=!1,at=new qs,gt=new sc,K=!1,Q=!1,st=new le,lt=new it,ft=new we,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function nt(){return N===null?V:1}let $=i;function Pt(Z,ut){return e.getContext(Z,ut)}let St,Mt,pt,tt,dt,Tt,Y,G,ht,Rt,yt,Nt,Dt,Et,wt,Lt,ot,It,Ct,Bt,zt,kt,Qt;try{let Z={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",ue,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),$===null){let ut="webgl2";if($=Pt(ut,Z),$===null)throw Pt(ut)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(Z){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),re("WebGLRenderer: "+Z.message),Z}function de(){St=new jx($),St.init(),zt=new D2($,St),Mt=new Hx($,St,t,zt),pt=new L2($,St),Mt.reversedDepthBuffer&&u&&pt.buffers.depth.setReversed(!0),B=$.createFramebuffer(),C=$.createFramebuffer(),z=$.createFramebuffer(),tt=new ev($),dt=new v2,Tt=new N2($,St,pt,dt,Mt,zt,tt),Y=new Jx(I),G=new i1($),kt=new Bx($,G),ht=new Qx($,G,tt,kt),Rt=new iv($,ht,G,kt,tt),It=new nv($,Mt,Tt),wt=new Vx(dt),yt=new x2(I,Y,St,Mt,kt,wt),Nt=new F2(I,dt),Dt=new _2,Et=new w2(St),ot=new Fx(I,Y,pt,Rt,g,l),Lt=new P2(I,Rt,Mt),Qt=new B2($,tt,Mt,pt),Ct=new kx($,St,tt),Bt=new tv($,St,tt),tt.programs=yt.programs,I.capabilities=Mt,I.extensions=St,I.properties=dt,I.renderLists=Dt,I.shadowMap=Lt,I.state=pt,I.info=tt}y!==qe&&(P=new ov(y,e.width,e.height,a,s,o));let Ot=new eu(I,$);this.xr=Ot,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let Z=St.get("WEBGL_lose_context");Z&&Z.loseContext()},this.forceContextRestore=function(){let Z=St.get("WEBGL_lose_context");Z&&Z.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(Z){Z!==void 0&&(V=Z,this.setSize(q,k,!1))},this.getSize=function(Z){return Z.set(q,k)},this.setSize=function(Z,ut,At=!0){if(Ot.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}q=Z,k=ut,e.width=Math.floor(Z*V),e.height=Math.floor(ut*V),At===!0&&(e.style.width=Z+"px",e.style.height=ut+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,Z,ut)},this.getDrawingBufferSize=function(Z){return Z.set(q*V,k*V).floor()},this.setDrawingBufferSize=function(Z,ut,At){q=Z,k=ut,V=At,e.width=Math.floor(Z*At),e.height=Math.floor(ut*At),this.setViewport(0,0,Z,ut)},this.setEffects=function(Z){if(y===qe){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(Z){for(let ut=0;ut<Z.length;ut++)if(Z[ut].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(Z||[])},this.getCurrentViewport=function(Z){return Z.copy(S)},this.getViewport=function(Z){return Z.copy(j)},this.setViewport=function(Z,ut,At,_t){Z.isVector4?j.set(Z.x,Z.y,Z.z,Z.w):j.set(Z,ut,At,_t),pt.viewport(S.copy(j).multiplyScalar(nt()).round())},this.getScissor=function(Z){return Z.copy(et)},this.setScissor=function(Z,ut,At,_t){Z.isVector4?et.set(Z.x,Z.y,Z.z,Z.w):et.set(Z,ut,At,_t),pt.scissor(R.copy(et).multiplyScalar(nt()).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(Z){pt.setScissorTest(rt=Z)},this.setOpaqueSort=function(Z){X=Z},this.setTransparentSort=function(Z){J=Z},this.getClearColor=function(Z){return Z.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(Z=!0,ut=!0,At=!0){let _t=0;if(Z){let bt=!1;if(N!==null){let Vt=N.texture.format;bt=m.has(Vt)}if(bt){let Vt=N.texture.type,Zt=f.has(Vt),Ht=ot.getClearColor(),qt=ot.getClearAlpha(),Jt=Ht.r,ce=Ht.g,_e=Ht.b;Zt?(x[0]=Jt,x[1]=ce,x[2]=_e,x[3]=qt,$.clearBufferuiv($.COLOR,0,x)):(E[0]=Jt,E[1]=ce,E[2]=_e,E[3]=qt,$.clearBufferiv($.COLOR,0,E))}else _t|=$.COLOR_BUFFER_BIT}ut&&(_t|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),At&&(_t|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_t!==0&&$.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(Z){Z.setRenderer(this),F=Z},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",ue,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),ot.dispose(),Dt.dispose(),Et.dispose(),Tt.dispose(),dt.dispose(),Y.dispose(),Rt.dispose(),ht.dispose(),kt.dispose(),Qt.dispose(),yt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",qu),Ot.removeEventListener("sessionend",Yu),Us.stop()};function te(Z){Z.preventDefault(),Fh("WebGLRenderer: Context Lost."),U=!0}function ue(){Fh("WebGLRenderer: Context Restored."),U=!1;let Z=tt.autoReset,ut=Lt.enabled,At=Lt.autoUpdate,_t=Lt.needsUpdate,bt=Lt.type;de(),tt.autoReset=Z,Lt.enabled=ut,Lt.autoUpdate=At,Lt.needsUpdate=_t,Lt.type=bt}function Wt(Z){re("WebGLRenderer: A WebGL context could not be created. Reason: ",Z.statusMessage)}function Oe(Z){let ut=Z.target;ut.removeEventListener("dispose",Oe),fn(ut)}function fn(Z){hs(Z),dt.remove(Z)}function hs(Z){let ut=dt.get(Z).programs;ut!==void 0&&(ut.forEach(function(At){yt.releaseProgram(At)}),Z.isShaderMaterial&&yt.releaseShaderCache(Z))}this.renderBufferDirect=function(Z,ut,At,_t,bt,Vt){ut===null&&(ut=vt);let Zt=bt.isMesh&&bt.matrixWorld.determinantAffine()<0,Ht=im(Z,ut,At,_t,bt);pt.setMaterial(_t,Zt);let qt=At.index,Jt=1;if(_t.wireframe===!0){if(qt=ht.getWireframeAttribute(At),qt===void 0)return;Jt=2}let ce=At.drawRange,_e=At.attributes.position,$t=ce.start*Jt,Me=(ce.start+ce.count)*Jt;Vt!==null&&($t=Math.max($t,Vt.start*Jt),Me=Math.min(Me,(Vt.start+Vt.count)*Jt)),qt!==null?($t=Math.max($t,0),Me=Math.min(Me,qt.count)):_e!=null&&($t=Math.max($t,0),Me=Math.min(Me,_e.count));let Qe=Me-$t;if(Qe<0||Qe===1/0)return;kt.setup(bt,_t,Ht,At,qt);let Be,ze=Ct;if(qt!==null&&(Be=G.get(qt),ze=Bt,ze.setIndex(Be)),bt.isMesh)_t.wireframe===!0?(pt.setLineWidth(_t.wireframeLinewidth*nt()),ze.setMode($.LINES)):ze.setMode($.TRIANGLES);else if(bt.isLine){let En=_t.linewidth;En===void 0&&(En=1),pt.setLineWidth(En*nt()),bt.isLineSegments?ze.setMode($.LINES):bt.isLineLoop?ze.setMode($.LINE_LOOP):ze.setMode($.LINE_STRIP)}else bt.isPoints?ze.setMode($.POINTS):bt.isSprite&&ze.setMode($.TRIANGLES);if(bt.isBatchedMesh)if(St.get("WEBGL_multi_draw"))ze.renderMultiDraw(bt._multiDrawStarts,bt._multiDrawCounts,bt._multiDrawCount);else{let En=bt._multiDrawStarts,Kt=bt._multiDrawCounts,Ln=bt._multiDrawCount,Ie=qt?G.get(qt).bytesPerElement:1,Os=dt.get(_t).currentProgram.getUniforms();for(let Tn=0;Tn<Ln;Tn++)Os.setValue($,"_gl_DrawID",Tn),ze.render(En[Tn]/Ie,Kt[Tn])}else if(bt.isInstancedMesh)ze.renderInstances($t,Qe,bt.count);else if(At.isInstancedBufferGeometry){let En=At._maxInstanceCount!==void 0?At._maxInstanceCount:1/0,Kt=Math.min(At.instanceCount,En);ze.renderInstances($t,Qe,Kt)}else ze.render($t,Qe)};function Xu(Z,ut,At,_t){F!==null&&Z.isNodeMaterial&&F.setObject(_t,Z),K===!0&&wt.setState(Z,At,!1),Z.transparent===!0&&Z.side===Fe&&Z.forceSinglePass===!1?(Z.side=Mn,Z.needsUpdate=!0,ar(Z,ut,_t),Z.side=Ss,Z.needsUpdate=!0,ar(Z,ut,_t),Z.side=Fe):ar(Z,ut,_t)}this.compile=function(Z,ut,At=null){At===null&&(At=Z),F!==null&&F.renderStart(Z,ut,At),_=Et.get(At),_.init(ut),M.push(_),At.traverseVisible(function(bt){bt.isLight&&bt.layers.test(ut.layers)&&(_.pushLight(bt),bt.castShadow&&_.pushShadow(bt))}),Z!==At&&Z.traverseVisible(function(bt){bt.isLight&&bt.layers.test(ut.layers)&&(_.pushLight(bt),bt.castShadow&&_.pushShadow(bt))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),Q=this.localClippingEnabled,K=wt.init(this.clippingPlanes,Q),K===!0&&wt.setGlobalState(this.clippingPlanes,ut),F!==null&&Lt.render(_.state.shadowsArray,At,ut);let _t=new Set;return Z.traverse(function(bt){if(!(bt.isMesh||bt.isPoints||bt.isLine||bt.isSprite))return;let Vt=bt.material;if(Vt)if(Array.isArray(Vt))for(let Zt=0;Zt<Vt.length;Zt++){let Ht=Vt[Zt];Xu(Ht,At,ut,bt),_t.add(Ht)}else Xu(Vt,At,ut,bt),_t.add(Vt)}),_=M.pop(),F!==null&&F.renderEnd(),_t},this.compileAsync=function(Z,ut,At=null){let _t=this.compile(Z,ut,At);return new Promise(bt=>{function Vt(){if(_t.forEach(function(Zt){let qt=dt.get(Zt).currentProgram;(qt===void 0||qt.isReady())&&_t.delete(Zt)}),_t.size===0){bt(Z);return}setTimeout(Vt,10)}St.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let Gl=null;function em(Z){Gl&&Gl(Z)}function qu(){Us.stop()}function Yu(){Us.start()}let Us=new zf;Us.setAnimationLoop(em),typeof self<"u"&&Us.setContext(self),this.setAnimationLoop=function(Z){Gl=Z,Ot.setAnimationLoop(Z),Z===null?Us.stop():Us.start()},Ot.addEventListener("sessionstart",qu),Ot.addEventListener("sessionend",Yu),this.render=function(Z,ut){if(ut!==void 0&&ut.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(Z,ut);let At=Ot.enabled===!0&&Ot.isPresenting===!0,_t=P!==null&&(N===null||At)&&P.begin(I,N);if(Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ut.parent===null&&ut.matrixWorldAutoUpdate===!0&&ut.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(ut),ut=Ot.getCamera()),Z.isScene===!0&&Z.onBeforeRender(I,Z,ut,N),_=Et.get(Z,M.length),_.init(ut),_.state.textureUnits=Tt.getTextureUnits(),M.push(_),st.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),ut.isArrayCamera?gt.setFromArrayCamera(ut):at.setFromProjectionMatrix(st,si,ut.reversedDepth),Q=this.localClippingEnabled,K=wt.init(this.clippingPlanes,Q),T=Dt.get(Z,v.length),T.init(),v.push(T),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let Zt=I.xr.getDepthSensingMesh();Zt!==null&&Wl(Zt,ut,-1/0,I.sortObjects)}Wl(Z,ut,0,I.sortObjects),T.finish(),F!==null&&F.updateLights(_.state.lightsArray),I.sortObjects===!0&&T.sort(X,J),xt=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,xt&&ot.addToRenderList(T,Z),this.info.autoReset===!0&&this.info.reset(),K===!0&&wt.beginShadows();let bt=_.state.shadowsArray;if(Lt.render(bt,Z,ut),K===!0&&wt.endShadows(),(_t&&P.hasRenderPass())===!1){let Zt=T.opaque,Ht=T.transmissive;if(_.setupLights(),ut.isArrayCamera){let qt=ut.cameras;if(Ht.length>0)for(let Jt=0,ce=qt.length;Jt<ce;Jt++){let _e=qt[Jt];$u(Zt,Ht,Z,_e)}xt&&ot.render(Z);for(let Jt=0,ce=qt.length;Jt<ce;Jt++){let _e=qt[Jt];Zu(T,Z,_e,_e.viewport)}}else Ht.length>0&&$u(Zt,Ht,Z,ut),xt&&ot.render(Z),Zu(T,Z,ut)}N!==null&&L===0&&(Tt.updateMultisampleRenderTarget(N),Tt.updateRenderTargetMipmap(N)),_t&&P.end(I),Z.isScene===!0&&Z.onAfterRender(I,Z,ut),kt.resetDefaultState(),H=-1,w=null,M.pop(),M.length>0?(_=M[M.length-1],Tt.setTextureUnits(_.state.textureUnits),K===!0&&wt.setGlobalState(I.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,F!==null&&F.renderEnd()};function Wl(Z,ut,At,_t){if(Z.visible===!1)return;if(Z.layers.test(ut.layers)){if(Z.isGroup)At=Z.renderOrder;else if(Z.isLOD)Z.autoUpdate===!0&&Z.update(ut);else if(Z.isLight)_.pushLight(Z),Z.castShadow&&_.pushShadow(Z);else if(Z.isSprite){let Zt=ut.isArrayCamera?gt:at;if(!Z.frustumCulled||Z.intersectsFrustum(Zt)){_t&&ft.setFromMatrixPosition(Z.matrixWorld).applyMatrix4(st);let Ht=Rt.update(Z),qt=Z.material;qt.visible&&T.push(Z,Ht,qt,At,ft.z,null,ut)}}else if(Z.isMesh||Z.isLine||Z.isPoints){let Zt=ut.isArrayCamera?gt:at;if(!Z.frustumCulled||Z.intersectsFrustum(Zt)){let Ht=Rt.update(Z),qt=Z.material;if(_t&&(Z.boundingSphere!==void 0?(Z.boundingSphere===null&&Z.computeBoundingSphere(),ft.copy(Z.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),ft.copy(Ht.boundingSphere.center)),ft.applyMatrix4(Z.matrixWorld).applyMatrix4(st)),Array.isArray(qt)){let Jt=Ht.groups;for(let ce=0,_e=Jt.length;ce<_e;ce++){let $t=Jt[ce],Me=qt[$t.materialIndex];Me&&Me.visible&&T.push(Z,Ht,Me,At,ft.z,$t,ut)}}else qt.visible&&T.push(Z,Ht,qt,At,ft.z,null,ut)}}}let Vt=Z.children;for(let Zt=0,Ht=Vt.length;Zt<Ht;Zt++)Wl(Vt[Zt],ut,At,_t)}function Zu(Z,ut,At,_t){let{opaque:bt,transmissive:Vt,transparent:Zt}=Z;_.setupLightsView(At),K===!0&&wt.setGlobalState(I.clippingPlanes,At),_t&&pt.viewport(S.copy(_t)),bt.length>0&&_a(bt,ut,At),Vt.length>0&&_a(Vt,ut,At),Zt.length>0&&_a(Zt,ut,At),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function $u(Z,ut,At,_t){if((At.isScene===!0?At.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[_t.id]===void 0){let $t=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[_t.id]=new yn(1,1,{generateMipmaps:!0,type:$t?yi:qe,minFilter:bn,samples:Math.max(4,Mt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Vt=_.state.transmissionRenderTarget[_t.id],Zt=_t.viewport||S;Vt.setSize(Zt.z*I.transmissionResolutionScale,Zt.w*I.transmissionResolutionScale);let Ht=I.getRenderTarget(),qt=I.getActiveCubeFace(),Jt=I.getActiveMipmapLevel();I.setRenderTarget(Vt),I.getClearColor(A),O=I.getClearAlpha(),O<1&&I.setClearColor(16777215,.5),I.clear(),xt&&ot.render(At);let ce=I.toneMapping;I.toneMapping=wi;let _e=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),_.setupLightsView(_t),K===!0&&wt.setGlobalState(I.clippingPlanes,_t),_a(Z,At,_t),Tt.updateMultisampleRenderTarget(Vt),Tt.updateRenderTargetMipmap(Vt),St.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Me=0,Qe=ut.length;Me<Qe;Me++){let Be=ut[Me],{object:ze,geometry:En,material:Kt,group:Ln}=Be;if(Kt.side===Fe&&ze.layers.test(_t.layers)){let Ie=Kt.side;Kt.side=Mn,Kt.needsUpdate=!0,Ku(ze,At,_t,En,Kt,Ln),Kt.side=Ie,Kt.needsUpdate=!0,$t=!0}}$t===!0&&(Tt.updateMultisampleRenderTarget(Vt),Tt.updateRenderTargetMipmap(Vt))}I.setRenderTarget(Ht,qt,Jt),I.setClearColor(A,O),_e!==void 0&&(_t.viewport=_e),I.toneMapping=ce}function _a(Z,ut,At){let _t=ut.isScene===!0?ut.overrideMaterial:null;for(let bt=0,Vt=Z.length;bt<Vt;bt++){let Zt=Z[bt],{object:Ht,geometry:qt,group:Jt}=Zt,ce=Zt.material;ce.allowOverride===!0&&_t!==null&&(ce=_t),Ht.layers.test(At.layers)&&Ku(Ht,ut,At,qt,ce,Jt)}}function Ku(Z,ut,At,_t,bt,Vt){F!==null&&bt.isNodeMaterial&&F.setObject(Z,bt),Z.onBeforeRender(I,ut,At,_t,bt,Vt),Z.modelViewMatrix.multiplyMatrices(At.matrixWorldInverse,Z.matrixWorld),Z.normalMatrix.getNormalMatrix(Z.modelViewMatrix),bt.onBeforeRender(I,ut,At,_t,Z,Vt),bt.transparent===!0&&bt.side===Fe&&bt.forceSinglePass===!1?(bt.side=Mn,bt.needsUpdate=!0,I.renderBufferDirect(At,ut,_t,bt,Z,Vt),bt.side=Ss,bt.needsUpdate=!0,I.renderBufferDirect(At,ut,_t,bt,Z,Vt),bt.side=Fe):I.renderBufferDirect(At,ut,_t,bt,Z,Vt),Z.onAfterRender(I,ut,At,_t,bt,Vt)}function Ju(Z){let ut=0;for(let At of Z)At.texture!==null&&ut++;return ut}function ar(Z,ut,At){ut.isScene!==!0&&(ut=vt);let _t=dt.get(Z),bt=_.state.lights,Vt=_.state.shadowsArray,Zt=bt.state.version,Ht=yt.getParameters(Z,bt.state,Vt,ut,At,_.state.lightProbeGridArray),qt=yt.getProgramCacheKey(Ht),Jt=_t.programs;_t.environment=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?ut.environment:null,_t.fog=ut.fog;let ce=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap;_t.envMap=Y.get(Z.envMap||_t.environment,ce),_t.envMapRotation=_t.environment!==null&&Z.envMap===null?ut.environmentRotation:Z.envMapRotation,Jt===void 0&&(Z.addEventListener("dispose",Oe),Jt=new Map,_t.programs=Jt,_t.programVariants=new Map);let _e=Jt.get(qt);if(_e!==void 0){if(_t.currentProgram===_e&&_t.lightsStateVersion===Zt)return Qu(Z,Ht),_e}else Ht.uniforms=yt.getUniforms(Z),F!==null&&Z.isNodeMaterial&&F.build(Z,At,Ht),Z.onBeforeCompile(Ht,I),_e=yt.acquireProgram(Ht,qt),Jt.set(qt,_e),_t.uniforms=Ht.uniforms;let $t=_t.uniforms;return(!Z.isShaderMaterial&&!Z.isRawShaderMaterial||Z.clipping===!0)&&($t.clippingPlanes=wt.uniform),Qu(Z,Ht),_t.needsLights=om(Z),_t.lightsStateVersion=Zt,_t.needsLights&&($t.ambientLightColor.value=bt.state.ambient,$t.lightProbe.value=bt.state.probe,$t.sunLights.value=bt.state.sun,$t.sunLightShadows.value=bt.state.sunShadow,$t.directionalLights.value=bt.state.directional,$t.directionalLightShadows.value=bt.state.directionalShadow,$t.spotLights.value=bt.state.spot,$t.spotLightShadows.value=bt.state.spotShadow,$t.rectAreaLights.value=bt.state.rectArea,$t.ltc_1.value=bt.state.rectAreaLTC1,$t.ltc_2.value=bt.state.rectAreaLTC2,$t.pointLights.value=bt.state.point,$t.pointLightShadows.value=bt.state.pointShadow,$t.hemisphereLights.value=bt.state.hemi,$t.sunShadowMatrix.value=bt.state.sunShadowMatrix,$t.sunShadowCascade.value=bt.state.sunShadowCascade,$t.directionalShadowMatrix.value=bt.state.directionalShadowMatrix,$t.spotLightMatrix.value=bt.state.spotLightMatrix,$t.spotLightMap.value=bt.state.spotLightMap,$t.pointShadowMatrix.value=bt.state.pointShadowMatrix),_t.numLightProbeGrids=Ju(_.state.lightProbeGridArray),_t.currentProgram=_e,_t.uniformsList=null,_e}function nm(Z,ut,At,_t,bt){let Vt=dt.get(Z),Zt=Vt.currentProgram.id+","+_t+","+bt,Ht=Vt.programVariants.get(Zt);return Ht===void 0?(Ht=ar(Z,ut,At),Vt.programVariants.set(Zt,Ht)):(Vt.currentProgram=Ht,Vt.uniformsList=null,Vt.outputColorSpace=_t,Vt.toneMapping=bt),Ht}function ju(Z){if(Z.uniformsList===null){let ut=Z.currentProgram.getUniforms();Z.uniformsList=Vo.seqWithValue(ut.seq,Z.uniforms)}return Z.uniformsList}function Qu(Z,ut){let At=dt.get(Z);At.outputColorSpace=ut.outputColorSpace,At.batching=ut.batching,At.batchingColor=ut.batchingColor,At.instancing=ut.instancing,At.instancingColor=ut.instancingColor,At.instancingMorph=ut.instancingMorph,At.skinning=ut.skinning,At.morphTargets=ut.morphTargets,At.morphNormals=ut.morphNormals,At.morphColors=ut.morphColors,At.morphTargetsCount=ut.morphTargetsCount,At.numClippingPlanes=ut.numClippingPlanes,At.numIntersection=ut.numClipIntersection,At.vertexAlphas=ut.vertexAlphas,At.vertexTangents=ut.vertexTangents,At.toneMapping=ut.toneMapping}function im(Z,ut,At,_t,bt){ut.isScene!==!0&&(ut=vt),Tt.resetTextureUnits();let Vt=ut.fog,Zt=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial?ut.environment:null,Ht=N===null?I.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:be.workingColorSpace,qt=_t.isMeshStandardMaterial||_t.isMeshLambertMaterial&&!_t.envMap||_t.isMeshPhongMaterial&&!_t.envMap,Jt=Y.get(_t.envMap||Zt,qt),ce=_t.vertexColors===!0&&!!At.attributes.color&&At.attributes.color.itemSize===4,_e=!!At.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),$t=!!At.morphAttributes.position,Me=!!At.morphAttributes.normal,Qe=!!At.morphAttributes.color,Be=wi;_t.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Be=I.toneMapping);let ze=At.morphAttributes.position||At.morphAttributes.normal||At.morphAttributes.color,En=ze!==void 0?ze.length:0,Kt=dt.get(_t),Ln=_.state.lights;if(K===!0&&(Q===!0||Z!==w)){let $e=Z===w&&_t.id===H;wt.setState(_t,Z,$e)}let Ie=!1,Os=!1;_t.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Ln.state.version||bt.isBatchedMesh&&Kt.batching===!1||!bt.isBatchedMesh&&Kt.batching===!0||bt.isBatchedMesh&&Kt.batchingColor===!0&&bt._colorsTexture===null||bt.isBatchedMesh&&Kt.batchingColor===!1&&bt._colorsTexture!==null||bt.isInstancedMesh&&Kt.instancing===!1||!bt.isInstancedMesh&&Kt.instancing===!0||bt.isSkinnedMesh&&Kt.skinning===!1||!bt.isSkinnedMesh&&Kt.skinning===!0||bt.isInstancedMesh&&Kt.instancingColor===!0&&bt.instanceColor===null||bt.isInstancedMesh&&Kt.instancingColor===!1&&bt.instanceColor!==null||bt.isInstancedMesh&&Kt.instancingMorph===!0&&bt.morphTexture===null||bt.isInstancedMesh&&Kt.instancingMorph===!1&&bt.morphTexture!==null||Kt.envMap!==Jt||_t.fog===!0&&Kt.fog!==Vt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==wt.numPlanes||Kt.numIntersection!==wt.numIntersection)||Kt.vertexAlphas!==ce||Kt.vertexTangents!==_e||Kt.morphTargets!==$t||Kt.morphNormals!==Me||Kt.morphColors!==Qe||Kt.morphTargetsCount!==En||Kt.numLightProbeGrids!==Ju(_.state.lightProbeGridArray)?Ie=!0:(Kt.outputColorSpace!==Ht||Kt.toneMapping!==Be)&&(Os=!0):(Ie=!0,Kt.__version=_t.version);let Tn=Kt.currentProgram;(Ie===!0||Os===!0)&&(Tn=Os===!0?nm(_t,ut,bt,Ht,Be):ar(_t,ut,bt),F&&_t.isNodeMaterial&&F.onUpdateProgram(_t,Tn,Kt));let Ma=!1,us=!1,zs=!1,Te=Tn.getUniforms(),vn=Kt.uniforms;if(pt.useProgram(Tn.program)&&(Ma=!0,us=!0,zs=!0),_t.id!==H&&(H=_t.id,us=!0),Ma||w!==Z){pt.buffers.depth.getReversed()&&Z.reversedDepth!==!0&&(Z._reversedDepth=!0,Z.updateProjectionMatrix()),Te.setValue($,"projectionMatrix",Z.projectionMatrix),Te.setValue($,"viewMatrix",Z.matrixWorldInverse);let dn=Te.map.cameraPosition;dn!==void 0&&dn.setValue($,lt.setFromMatrixPosition(Z.matrixWorld)),Mt.logarithmicDepthBuffer&&Te.setValue($,"logDepthBufFC",2/(Math.log(Z.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&Te.setValue($,"isOrthographic",Z.isOrthographicCamera===!0),w!==Z&&(w=Z,us=!0,zs=!0)}if(Kt.needsLights&&(Ln.state.sunShadowMap.length>0&&Te.setValue($,"sunShadowMap",Ln.state.sunShadowMap,Tt),Ln.state.directionalShadowMap.length>0&&Te.setValue($,"directionalShadowMap",Ln.state.directionalShadowMap,Tt),Ln.state.spotShadowMap.length>0&&Te.setValue($,"spotShadowMap",Ln.state.spotShadowMap,Tt),Ln.state.pointShadowMap.length>0&&Te.setValue($,"pointShadowMap",Ln.state.pointShadowMap,Tt)),bt.isSkinnedMesh){Te.setOptional($,bt,"bindMatrix"),Te.setOptional($,bt,"bindMatrixInverse");let $e=bt.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Te.setValue($,"boneTexture",$e.boneTexture,Tt))}bt.isBatchedMesh&&(Te.setOptional($,bt,"batchingTexture"),Te.setValue($,"batchingTexture",bt._matricesTexture,Tt),Te.setOptional($,bt,"batchingIdTexture"),Te.setValue($,"batchingIdTexture",bt._indirectTexture,Tt),Te.setOptional($,bt,"batchingColorTexture"),bt._colorsTexture!==null&&Te.setValue($,"batchingColorTexture",bt._colorsTexture,Tt));let ui=At.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&It.update(bt,At,Tn),(us||Kt.receiveShadow!==bt.receiveShadow)&&(Kt.receiveShadow=bt.receiveShadow,Te.setValue($,"receiveShadow",bt.receiveShadow)),(_t.isMeshStandardMaterial||_t.isMeshLambertMaterial||_t.isMeshPhongMaterial)&&_t.envMap===null&&ut.environment!==null&&(vn.envMapIntensity.value=ut.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=H2()),us){if(Te.setValue($,"toneMappingExposure",I.toneMappingExposure),Kt.needsLights&&sm(vn,zs),Vt&&_t.fog===!0&&Nt.refreshFogUniforms(vn,Vt),Nt.refreshMaterialUniforms(vn,_t,V,k,_.state.transmissionRenderTarget[Z.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let $e=b,dn=0;for(let Gi of _.state.lightProbeGridArray)Gi.texture!==null&&($e.textures[dn]=Gi.texture,$e.min[dn]=Gi.boundingBox.min,$e.max[dn]=Gi.boundingBox.max,$e.resolution[dn]=Gi.resolution,dn++);for(let Gi in $e)$e[Gi].length=dn;vn.probesSH.value=$e.textures,vn.probesMin.value=$e.min,vn.probesMax.value=$e.max,vn.probesResolution.value=$e.resolution}Vo.upload($,ju(Kt),vn,Tt)}if(_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(Vo.upload($,ju(Kt),vn,Tt),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&Te.setValue($,"center",bt.center),Te.setValue($,"modelViewMatrix",bt.modelViewMatrix),Te.setValue($,"normalMatrix",bt.normalMatrix),Te.setValue($,"modelMatrix",bt.matrixWorld),_t.uniformsGroups!==void 0){let $e=_t.uniformsGroups;for(let dn=0,Gi=$e.length;dn<Gi;dn++){let e0=$e[dn];Qt.update(e0,Tn),Qt.bind(e0,Tn)}}return Tn}function sm(Z,ut){Z.ambientLightColor.needsUpdate=ut,Z.lightProbe.needsUpdate=ut,Z.sunLights.needsUpdate=ut,Z.sunLightShadows.needsUpdate=ut,Z.directionalLights.needsUpdate=ut,Z.directionalLightShadows.needsUpdate=ut,Z.pointLights.needsUpdate=ut,Z.pointLightShadows.needsUpdate=ut,Z.spotLights.needsUpdate=ut,Z.spotLightShadows.needsUpdate=ut,Z.rectAreaLights.needsUpdate=ut,Z.hemisphereLights.needsUpdate=ut}function om(Z){return Z.isMeshLambertMaterial||Z.isMeshToonMaterial||Z.isMeshPhongMaterial||Z.isMeshStandardMaterial||Z.isShadowMaterial||Z.isShaderMaterial&&Z.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(Z,ut,At){let _t=dt.get(Z);_t.__autoAllocateDepthBuffer=Z.resolveDepthBuffer===!1,_t.__autoAllocateDepthBuffer===!1&&(_t.__useRenderToTexture=!1),dt.get(Z.texture).__webglTexture=ut,dt.get(Z.depthTexture).__webglTexture=_t.__autoAllocateDepthBuffer?void 0:At,_t.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(Z,ut){let At=dt.get(Z);At.__webglFramebuffer=ut,At.__useDefaultFramebuffer=ut===void 0},this.setRenderTarget=function(Z,ut=0,At=0){N=Z,D=ut,L=At;let _t=null,bt=!1,Vt=!1;if(Z){let Ht=dt.get(Z);if(Ht.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer($.FRAMEBUFFER,Ht.__webglFramebuffer),S.copy(Z.viewport),R.copy(Z.scissor),W=Z.scissorTest,pt.viewport(S),pt.scissor(R),pt.setScissorTest(W),H=-1;return}else if(Ht.__webglFramebuffer===void 0)Tt.setupRenderTarget(Z);else if(Ht.__hasExternalTextures)Tt.rebindTextures(Z,dt.get(Z.texture).__webglTexture,dt.get(Z.depthTexture).__webglTexture);else if(Z.depthBuffer){let ce=Z.depthTexture;if(Ht.__boundDepthTexture!==ce){if(ce!==null&&dt.has(ce)&&(Z.width!==ce.image.width||Z.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(Z)}}let qt=Z.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Vt=!0);let Jt=dt.get(Z).__webglFramebuffer;Z.isWebGLCubeRenderTarget?(Array.isArray(Jt[ut])?_t=Jt[ut][At]:_t=Jt[ut],bt=!0):Z.samples>0&&Tt.useMultisampledRTT(Z)===!1?_t=dt.get(Z).__webglMultisampledFramebuffer:Array.isArray(Jt)?_t=Jt[At]:_t=Jt,S.copy(Z.viewport),R.copy(Z.scissor),W=Z.scissorTest}else S.copy(j).multiplyScalar(V).floor(),R.copy(et).multiplyScalar(V).floor(),W=rt;if(At!==0&&(_t=B),pt.bindFramebuffer($.FRAMEBUFFER,_t)&&pt.drawBuffers(Z,_t),pt.viewport(S),pt.scissor(R),pt.setScissorTest(W),bt){let Ht=dt.get(Z.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+ut,Ht.__webglTexture,At)}else if(Vt){let Ht=ut;for(let qt=0;qt<Z.textures.length;qt++){let Jt=dt.get(Z.textures[qt]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+qt,Jt.__webglTexture,At,Ht)}}else if(Z!==null&&At!==0){let Ht=dt.get(Z.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ht.__webglTexture,At)}H=-1};function t0(Z){let ut=dt.get(Z);return(ut.__readFormat!==Z.format||ut.__readType!==Z.type)&&(ut.__readFormat=Z.format,ut.__readType=Z.type,ut.__formatReadable=Mt.textureFormatReadable(Z.format),ut.__typeReadable=Mt.textureTypeReadable(Z.type)),ut}this.readRenderTargetPixels=function(Z,ut,At,_t,bt,Vt,Zt,Ht=0){if(!(Z&&Z.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=dt.get(Z).__webglFramebuffer;if(Z.isWebGLCubeRenderTarget&&Zt!==void 0&&(qt=qt[Zt],Array.isArray(qt)&&(qt=qt[0])),qt){pt.bindFramebuffer($.FRAMEBUFFER,qt);try{let Jt=Z.textures[Ht],ce=Jt.format,_e=Jt.type;Z.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ht);let $t=t0(Jt);if($t.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ut>=0&&ut<=Z.width-_t&&At>=0&&At<=Z.height-bt&&$.readPixels(ut,At,_t,bt,zt.convert(ce),zt.convert(_e),Vt)}finally{let Jt=N!==null?dt.get(N).__webglFramebuffer:null;pt.bindFramebuffer($.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(Z,ut,At,_t,bt,Vt,Zt,Ht=0){if(!(Z&&Z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=dt.get(Z).__webglFramebuffer;if(Z.isWebGLCubeRenderTarget&&Zt!==void 0&&(qt=qt[Zt],Array.isArray(qt)&&(qt=qt[0])),qt)if(ut>=0&&ut<=Z.width-_t&&At>=0&&At<=Z.height-bt){pt.bindFramebuffer($.FRAMEBUFFER,qt);let Jt=Z.textures[Ht],ce=Jt.format,_e=Jt.type;Z.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ht);let $t=t0(Jt);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Me),$.bufferData($.PIXEL_PACK_BUFFER,Vt.byteLength,$.STREAM_READ),$.readPixels(ut,At,_t,bt,zt.convert(ce),zt.convert(_e),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);let Qe=N!==null?dt.get(N).__webglFramebuffer:null;pt.bindFramebuffer($.FRAMEBUFFER,Qe);let Be=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await cf($,Be,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Me),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Vt),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Me),$.deleteSync(Be),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(Z,ut=null,At=0){let _t=Math.pow(2,-At),bt=Math.floor(Z.image.width*_t),Vt=Math.floor(Z.image.height*_t),Zt=ut!==null?ut.x:0,Ht=ut!==null?ut.y:0;Tt.setTexture2D(Z,0),$.copyTexSubImage2D($.TEXTURE_2D,At,0,0,Zt,Ht,bt,Vt),pt.unbindTexture()},this.copyTextureToTexture=function(Z,ut,At=null,_t=null,bt=0,Vt=0){let Zt,Ht,qt,Jt,ce,_e,$t,Me,Qe,Be=Z.isCompressedTexture?Z.mipmaps[Vt]:Z.image;if(At!==null)Zt=At.max.x-At.min.x,Ht=At.max.y-At.min.y,qt=At.isBox3?At.max.z-At.min.z:1,Jt=At.min.x,ce=At.min.y,_e=At.isBox3?At.min.z:0;else{let Te=Math.pow(2,-bt);Zt=Math.floor(Be.width*Te),Ht=Math.floor(Be.height*Te),Z.isDataArrayTexture?qt=Be.depth:Z.isData3DTexture?qt=Math.floor(Be.depth*Te):qt=1,Jt=0,ce=0,_e=0}_t!==null?($t=_t.x,Me=_t.y,Qe=_t.z):($t=0,Me=0,Qe=0);let ze=zt.convert(ut.format),En=zt.convert(ut.type),Kt;ut.isData3DTexture?(Tt.setTexture3D(ut,0),Kt=$.TEXTURE_3D):ut.isDataArrayTexture||ut.isCompressedArrayTexture?(Tt.setTexture2DArray(ut,0),Kt=$.TEXTURE_2D_ARRAY):(Tt.setTexture2D(ut,0),Kt=$.TEXTURE_2D),pt.activeTexture($.TEXTURE0),pt.pixelStorei($.UNPACK_FLIP_Y_WEBGL,ut.flipY),pt.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),pt.pixelStorei($.UNPACK_ALIGNMENT,ut.unpackAlignment);let Ln=pt.getParameter($.UNPACK_ROW_LENGTH),Ie=pt.getParameter($.UNPACK_IMAGE_HEIGHT),Os=pt.getParameter($.UNPACK_SKIP_PIXELS),Tn=pt.getParameter($.UNPACK_SKIP_ROWS),Ma=pt.getParameter($.UNPACK_SKIP_IMAGES);pt.pixelStorei($.UNPACK_ROW_LENGTH,Be.width),pt.pixelStorei($.UNPACK_IMAGE_HEIGHT,Be.height),pt.pixelStorei($.UNPACK_SKIP_PIXELS,Jt),pt.pixelStorei($.UNPACK_SKIP_ROWS,ce),pt.pixelStorei($.UNPACK_SKIP_IMAGES,_e);let us=Z.isDataArrayTexture||Z.isData3DTexture,zs=ut.isDataArrayTexture||ut.isData3DTexture;if(Z.isDepthTexture){let Te=dt.get(Z),vn=dt.get(ut),ui=dt.get(Te.__renderTarget),$e=dt.get(vn.__renderTarget);pt.bindFramebuffer($.READ_FRAMEBUFFER,ui.__webglFramebuffer),pt.bindFramebuffer($.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let dn=0;dn<qt;dn++)us&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,dt.get(Z).__webglTexture,bt,_e+dn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,dt.get(ut).__webglTexture,Vt,Qe+dn)),$.blitFramebuffer(Jt,ce,Jt+Zt,ce+Ht,$t,Me,$t+Zt,Me+Ht,$.DEPTH_BUFFER_BIT,$.NEAREST);pt.bindFramebuffer($.READ_FRAMEBUFFER,null),pt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(bt!==0||Z.isRenderTargetTexture||dt.has(Z)){let Te=dt.get(Z),vn=dt.get(ut);pt.bindFramebuffer($.READ_FRAMEBUFFER,C),pt.bindFramebuffer($.DRAW_FRAMEBUFFER,z);for(let ui=0;ui<qt;ui++)us?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Te.__webglTexture,bt,_e+ui):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Te.__webglTexture,bt),zs?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,vn.__webglTexture,Vt,Qe+ui):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,vn.__webglTexture,Vt),bt!==0?$.blitFramebuffer(Jt,ce,Jt+Zt,ce+Ht,$t,Me,$t+Zt,Me+Ht,$.COLOR_BUFFER_BIT,$.NEAREST):zs?$.copyTexSubImage3D(Kt,Vt,$t,Me,Qe+ui,Jt,ce,Zt,Ht):$.copyTexSubImage2D(Kt,Vt,$t,Me,Jt,ce,Zt,Ht);pt.bindFramebuffer($.READ_FRAMEBUFFER,null),pt.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else zs?Z.isDataTexture||Z.isData3DTexture?$.texSubImage3D(Kt,Vt,$t,Me,Qe,Zt,Ht,qt,ze,En,Be.data):ut.isCompressedArrayTexture?$.compressedTexSubImage3D(Kt,Vt,$t,Me,Qe,Zt,Ht,qt,ze,Be.data):$.texSubImage3D(Kt,Vt,$t,Me,Qe,Zt,Ht,qt,ze,En,Be):Z.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Vt,$t,Me,Zt,Ht,ze,En,Be.data):Z.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Vt,$t,Me,Be.width,Be.height,ze,Be.data):$.texSubImage2D($.TEXTURE_2D,Vt,$t,Me,Zt,Ht,ze,En,Be);pt.pixelStorei($.UNPACK_ROW_LENGTH,Ln),pt.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ie),pt.pixelStorei($.UNPACK_SKIP_PIXELS,Os),pt.pixelStorei($.UNPACK_SKIP_ROWS,Tn),pt.pixelStorei($.UNPACK_SKIP_IMAGES,Ma),Vt===0&&ut.generateMipmaps===!0&&ut.mipmapsAutoUpdate===!0&&$.generateMipmap(Kt),pt.unbindTexture()},this.initRenderTarget=function(Z){dt.get(Z).__webglFramebuffer===void 0&&Tt.setupRenderTarget(Z)},this.initTexture=function(Z){Z.isCubeTexture?Tt.setTextureCube(Z,0):Z.isData3DTexture?Tt.setTexture3D(Z,0):Z.isDataArrayTexture||Z.isCompressedArrayTexture?Tt.setTexture2DArray(Z,0):Tt.setTexture2D(Z,0),pt.unbindTexture()},this.resetState=function(){D=0,L=0,N=null,pt.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};var f3=Math.PI*2,Fn=(n,t,e)=>n<t?t:n>e?e:n,Ci=n=>n<0?0:n>1?1:n,ae=(n,t,e)=>n+(t-n)*e;var Ft=(n,t,e)=>{let i=Ci((e-n)/(t-n));return i*i*(3-2*i)},ul=(n,t,e)=>{let i=Ci((e-n)/(t-n));return i*i*i*(i*(i*6-15)+10)};var Xr=n=>n*Math.PI/180,ye=n=>[n>>16&255,n>>8&255,n&255].map(e=>e/255).map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4),We=(n,t,e,i)=>(n[0]=t[0]+(e[0]-t[0])*i,n[1]=t[1]+(e[1]-t[1])*i,n[2]=t[2]+(e[2]-t[2])*i,n);var Zf=1927,Ze=200,nu=1024,$f=1675,li=-2e3,ns={z0:1545,z1:2110,near:-78,lane:25,green:38,hedge:60.5,far:64},js=Xr(38),is=[Math.sin(js),Math.cos(js)],V2=1.435,G2=.07,Qs=V2/2+G2/2,fl=-.17;var Kf=-.78,iu=5,su=3,m3=su+iu,dl=11,qr=9,Jf=2600,Wo=128,Ii=257,Xo=2,to=Ze/Xo+1,ou={SPRUCE:0,PINE:1,OAK:2,POPLAR:3,BUSH:4},ru=5,Yr=8;var pl=402.34,ml=46;var Le=n=>({value:n}),Cn=()=>Le(new fe),jf=n=>{let t=new gi(new Uint8Array(n),1,1);return t.needsUpdate=!0,t},jt={uTime:Le(0),uSunDir:Le(new it(0,.2,1)),uLDir:Le(new it(0,.2,1)),uSunTan:Le(.2),uSunC:Cn(),uSunVis:Le(1),uZen:Cn(),uMid:Cn(),uHorS:Cn(),uHorA:Cn(),uGlow:Cn(),uFogS:Cn(),uFogA:Cn(),uFogD:Le(2e-4),uValD:Le(.0018),uValB:Le(-30),uValF:Le(1/19),uHaze:Le(1),uCloudL:Cn(),uCloudS:Cn(),uCloudA:Le(.45),uCloudSh:Le(new xe),uStars:Le(0),uLamps:Le(0),uHemiS:Cn(),uHemiG:Cn(),uEnvU:Cn(),uEnvD:Cn(),uGround:Cn(),uBounce:Cn(),uFill:Le(1),uNoise:Le(jf([128,128,128,128])),uSlope:Le(jf([128,128,128,128])),uSh0:Le(null),uSh1:Le(null),uShM0:Le(new le),uShM1:Le(new le),uShOn:Le(0),uShT:Le(1/1536),uTunIn:Le(1e7),uTunOut:Le(10000001),uInside:Le(0),uPix:Le(.001),uHead:Le(new it(0,-1e3,0)),uHeadDir:Le(new it(0,0,1)),uHeadOn:Le(0)},Qf=n=>n.toFixed(6),td=[Math.sin(js),Math.cos(js)],gl=`
precision highp sampler2DArray;
precision highp sampler2DShadow;
#define PI_ 3.14159265
#define SUNF vec2(${Qf(td[0])}, ${Qf(td[1])})
uniform float uTime, uSunTan, uSunVis, uFogD, uValD, uValB, uValF, uHaze, uCloudA, uStars, uLamps, uFill, uShOn, uShT, uTunIn, uTunOut, uInside, uPix, uHeadOn;
uniform vec3 uSunDir, uLDir, uSunC, uZen, uMid, uHorS, uHorA, uGlow, uFogS, uFogA, uCloudL, uCloudS, uHemiS, uHemiG, uEnvU, uEnvD, uGround, uBounce, uHead, uHeadDir;
uniform vec2 uCloudSh;
uniform sampler2D uNoise, uSlope;
float sat(float x){ return clamp(x, 0., 1.); }
vec3 lin(vec3 c){ return c * c * (c * .305306 + .682171) + c * .012523; }
float horizonVis(float h){ return smoothstep(h - .014, h + .03, uSunTan); }
`,W2=gl+`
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
`,au=gl+`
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
`,cu=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function Ue({vs:n,fs:t,uniforms:e={},...i}){let s=new mn({vertexShader:W2+n,fragmentShader:au+t.replace("/*OUT*/",cu),...i});return s.uniforms={...jt,...e},s}var ed=new it;function nd(n,t){let e=Xr(n);return t.set(Math.sin(js)*Math.cos(e),Math.sin(e),Math.cos(js)*Math.cos(e))}function lu(n){nd(n.sunElevation,ed),jt.uSunDir.value.copy(ed),nd(Math.max(n.sunElevation,1.8),jt.uLDir.value),jt.uSunTan.value=Math.tan(Xr(n.sunElevation)),jt.uSunVis.value=Math.max(0,Math.min(1,(n.sunElevation+1)/2)),jt.uSunC.value.copy(n.sunColor).multiplyScalar(n.sunIntensity),jt.uZen.value.copy(n.skyZenith),jt.uMid.value.copy(n.skyMid),jt.uHorS.value.copy(n.skyHorizonSun).multiplyScalar(1.12),jt.uHorA.value.copy(n.skyHorizonAway),jt.uGlow.value.copy(n.skyGlow).multiplyScalar(n.glow),jt.uFogS.value.copy(n.fogSun),jt.uFogA.value.copy(n.fogAway),jt.uFogD.value=n.fogDensity,jt.uValD.value=n.valleyDensity,jt.uCloudL.value.copy(n.cloudLit),jt.uCloudS.value.copy(n.cloudShade),jt.uCloudA.value=n.cloudAmount,jt.uStars.value=n.stars,jt.uLamps.value=n.lamps,jt.uHemiS.value.copy(n.hemiSky).multiplyScalar(n.hemiIntensity),jt.uHemiG.value.copy(n.hemiGround).multiplyScalar(n.hemiIntensity),jt.uGround.value.copy(n.hemiGround).multiplyScalar(.8);let t=jt.uEnvU.value,e=new fe;t.copy(n.skyZenith).multiplyScalar(.3).add(e.copy(n.skyMid).multiplyScalar(.42)).add(e.copy(n.skyHorizonSun).multiplyScalar(.16)).add(e.copy(n.skyHorizonAway).multiplyScalar(.12)).multiplyScalar(.55),jt.uEnvD.value.copy(jt.uGround.value).multiplyScalar(.55),jt.uBounce.value.copy(n.sunColor).multiplyScalar(n.sunIntensity*.036*jt.uSunVis.value),jt.uFill.value=n.groundFill}var hu=[{ring:.52,tile:9200,drift:.5,base:.04,rise:.038,air:.31,woods:.003,at:[.13,.71]},{ring:.6,tile:11500,drift:.4,base:.056,rise:.046,air:.53,woods:.0017,at:[.57,.23]},{ring:.46,tile:15e3,drift:.32,base:.071,rise:.056,air:.72,woods:0,at:[.31,.47]},{ring:.4,tile:19e3,drift:.26,base:.084,rise:.068,air:.86,woods:0,at:[.83,.05]}],ss=n=>n.toFixed(5);function id(n){let t={value:hu.map(o=>new xe(...o.at))},e=o=>{let r=hu[o];return`{
      vec2 p = fl * ${ss(r.ring)} + uShift[${o}];
      vec4 s = textureLod(uNoise, p, ${o<2?"1.0":"1.4"});
      float pk = 1. - abs(s.g * 2. - 1.);
      float hgt = ((smoothstep(.22, .8, s.r) * .78 + pk * pk * .22) * ${ss(r.rise)} + ${ss(r.base)}) * saddle;
      float top = hgt ${r.woods?`+ (textureLod(uNoise, p * 7., .6).b - .45) * ${ss(r.woods*2.2)} * (smoothstep(.34, .62, s.g) * .75 + .25)`:""};
      float under = hgt - el;
      float cover = smoothstep(-uPix, uPix, top - el);
      if (cover > 0.) {
        vec3 b = mix(land, air, ${ss(r.air)} + nearSun * ${ss((1-r.air)*.42)});
        float patchy = textureLod(uNoise, p * 2.3 + vec2(el * 5., el * -11.), 1.2).r * .7 + .65;
        b = mix(b, air * 1.06, sat(smoothstep(.003, ${ss(.03+o*.004)}, under) * ${ss([.46,.6,.72,.74][o])} * patchy));
        b += uGlow * pow(mu, 22.) * exp(max(under, 0.) * -420.) * ${ss((1-r.air)*.42)};
        b = mix(b, air, smoothstep(.011, -.002, el));
        c = mix(c, b, cover);
      }
    }`},i=new mn({side:Mn,depthWrite:!1,vertexShader:gl+`
      varying vec3 vD; varying vec3 vW; varying vec3 vN;
      void main(){ vD = position; vW = position; vN = vec3(0.); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }`,fragmentShader:au+`
      varying vec3 vD;
      uniform vec2 uShift[4];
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
        vec3 air = haze(rd);
        c = mix(air, c, smoothstep(0., .075, up));
        float ang = length(rd - uSunDir);
        vec3 tint = mix(uSunC / max(uSunC.r, .001), vec3(1., .93, .82), exp(ang * -70.) * .55);
        c += tint * (exp(-ang * ang / (.0105 * .0105)) * 24. + exp(-ang / .024) * 3.2 + exp(-ang / .085) * .5) * uSunVis * smoothstep(-.004, .006, el);
        if (uStars > .01 && up > .06) {
          vec3 cell = rd * 300.;
          float h = fract(sin(dot(floor(cell), vec3(12.9898, 78.233, 37.719))) * 43758.5453);
          float dt = smoothstep(.42, 0., length(fract(cell) - .5));
          c += vec3(.75, .82, 1.) * smoothstep(.9965, 1., h) * dt * (sin(uTime * 2.3 + h * 400.) * .25 + .75) * uStars * smoothstep(.06, .35, up) * 2.2;
        }
        if (el < .175) {
          float nearSun = pow(max(toward, 0.), 5.);
          float saddle = 1. - exp((toward - 1.) * 16.) * .46;
          vec3 land = uGround * .42 + uFogA * .07;
          ${[3,2,1,0].map(e).join(`
`)}
          c += uGlow * (pow(mu, 60.) * .16 + pow(mu, 12.) * .035) * uSunVis;
        }
        gl_FragColor = vec4(c, 1.);
        ${cu}
      }`});i.uniforms={...jt,uShift:t};let s=new he(new Ar(1,32,16),i);return s.frustumCulled=!1,s.renderOrder=1e3,n.add(s),{dome:s,update(o,r,a,l){jt.uCloudSh.value.x+=o*42e-5,jt.uCloudSh.value.y+=o*17e-5,hu.forEach((c,h)=>{let d=r.x*c.drift/c.tile+c.at[0],u=r.z*c.drift/c.tile+c.at[1];t.value[h].set(d-Math.floor(d),u-Math.floor(u))}),jt.uPix.value=Math.tan(a.fov*Math.PI/360)*2/Math.max(1,l)}}}function sd(n,t){let e=Ue({vs:`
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
        float way = step(.5, vF.y);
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

        vec2 a = texture(uSlope, xz / 8.).xy - .5, b = texture(uSlope, xz / 64.).xy - .5;
        float rough = .55 + rock * 1.4 - vE.x * .4;
        vec3 n = normalize(vN) + vec3(a.x, 0., a.y) * smoothstep(320., 30., dist) * rough + vec3(b.x, 0., b.y) * rough * .55;
        n += vec3(SUNF.x, 0., SUNF.y) * (wheat * .85 + grass * .55) * .6;
        n = normalize(n);
        float cover = min(max(grass, wheat) * .85 + rows * .6, 1.);
        float lift = (mix(.13, .46, cover) + vE.x * ((n2.a - .5) * .5 + .2)) * (1. - rock) * (1. - forest * .8) * (1. - vE.y * .6);
        float hz = horizonVis(vF.x);
        vec3 o = lit(c, n, uFill, hz, lift);
        // toward the sun, crops and grass glow along their edges
        float mu = max(dot(to / dist, uSunDir), 0.);
        o += c * uSunC * pow(mu, 5.) * cover * .34 * uSunVis * hz;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),i=new Map;return{material:e,add(s){let o=s.terrain,r=[],a=new Pe;a.setAttribute("position",new De(o.position,3)),a.setAttribute("normal",new De(o.normal,4,!0)),a.setAttribute("aCol",new De(o.color,4,!0)),a.setAttribute("aW",new De(o.weights,4,!0)),a.setAttribute("aE",new De(o.extra,4,!0)),a.setAttribute("aF",new De(o.far,2)),o.parts.forEach((l,c)=>{if(!l.indices.length)return;let h=new Pe;for(let[p,g]of Object.entries(a.attributes))h.setAttribute(p,g);h.setIndex(new De(l.indices,1));let d=l.box;h.boundingBox=new ci(new it(d[0],d[1],d[2]),new it(d[3],d[4],d[5])),h.boundingSphere=h.boundingBox.getBoundingSphere(new Ti);let u=new he(h,e);u.matrixAutoUpdate=!1,u.castShadow=!1,u.renderOrder=5,t.anchor(u,s.z0),n.add(u),r.push(u)}),i.set(s.index,r)},remove(s){for(let o of i.get(s)??[])t.release(o),n.remove(o),o.geometry.dispose();i.delete(s)}}}function od(n,t,e){let i=Ue({transparent:!0,vs:`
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
        vec2 s = ((a * .35 + b * .4) * k + d * .25) * mix(.05, .34, wind);
        vec3 N = normalize(vec3(-s.x, 1., -s.y));
        float nv = max(dot(N, V), 0.);
        vec3 R = reflect(-V, N); R.y = abs(R.y) + .004 + wind * .03; R = normalize(R);
        vec3 sky = skyBase(R);
        vec2 proj = R.xz / (R.y + .11);
        float cl = texture(uNoise, proj * .115 + uCloudSh).r * .7 + texture(uNoise, proj * .36 + uCloudSh).g * .3;
        sky = mix(sky, mix(uCloudS, uCloudL, .6), smoothstep(.58, .8, cl) * smoothstep(.03, .25, R.y) * .7);
        float line = texture(uNoise, R.xz * 1.9 + vec2(.21, .63)).g * .1;
        sky = mix(sky, haze(R) * vec3(.3, .3, .26), smoothstep(line + .02, line - .015, R.y) * .85);
        float fr = .068 + .932 * pow(1. - max(nv, wind * .1), 5.);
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
        float shore = smoothstep(.0, .22, depth + (texture(uNoise, xz / 8.).g - .5) * .1);
        float alpha = (1. - (1. - fr) * through * .74) * shore;
        gl_FragColor = vec4(fogged(o), alpha);
        /*OUT*/
      }`}),s=new Map;return{add(o,r){if(!r||!r.indices.length)return;let a=r.position.length/3,l=new Float32Array(a*4);for(let d=0;d<a;d++)l[d*4]=r.depth[d],l[d*4+1]=r.flow[d*2],l[d*4+2]=r.flow[d*2+1],l[d*4+3]=-.1;let c=new Pe;c.setAttribute("position",new De(r.position,3)),c.setAttribute("normal",new De(new Float32Array(a*3).fill(0),3)),c.setAttribute("aWt",new De(l,4)),c.setIndex(new De(r.indices,1)),c.computeBoundingSphere();let h=new he(c,i);h.matrixAutoUpdate=!1,h.renderOrder=8,t.anchor(h,r.zRef),n.add(h),s.set(o.index,h)},remove(o){let r=s.get(o.index);r&&(t.release(r),n.remove(r),r.geometry.dispose(),s.delete(o.index))}}}function no(n,t=0,e=0){let i=2654435769^Math.imul(n|0,2246822507);return i=Math.imul(i^i>>>15,739982445),i^=Math.imul(t|0,3266489909),i=Math.imul(i^i>>>13,695872825),i^=Math.imul(e|0,668265263),i=Math.imul(i^i>>>16,374761393),(i^i>>>15)>>>0}var Gt=(n,t=0,e=0)=>no(n,t,e)/4294967296;function In(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var eo=class{constructor(t){this.next=In(t)}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}sign(){return this.next()<.5?-1:1}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}shuffle(t){for(let e=t.length-1;e>0;e--){let i=Math.floor(this.next()*(e+1));[t[e],t[i]]=[t[i],t[e]]}return t}};function Zr(n,t,e,i,{levels:s=7,cutoff:o=.5,anisotropy:r=4,colorSpace:a=Zn,wrap:l=!1}={}){let c=[{data:n,width:t,height:e}],h=o*255,d=i.map(g=>{let y=0;for(let m=g.y;m<g.y+g.h;m++)for(let f=g.x;f<g.x+g.w;f++)n[(m*t+f)*4+3]>h&&y++;return y/(g.w*g.h)}),u={data:n,width:t,height:e};for(let g=1;g<s;g++){let y=Math.max(1,u.width>>1),m=Math.max(1,u.height>>1),f=new Uint8Array(y*m*4),x=u.data,E=u.width;for(let T=0;T<m;T++)for(let _=0;_<y;_++){let v=0,M=0,P=0,I=0,U=0,F=0,B=0,C=0;for(let D=0;D<4;D++){let L=Math.min(u.width-1,_*2+(D&1)),H=(Math.min(u.height-1,T*2+(D>>1))*E+L)*4,w=x[H+3];v+=x[H]*w,M+=x[H+1]*w,P+=x[H+2]*w,U+=w,I+=w,F+=x[H],B+=x[H+1],C+=x[H+2]}let z=(T*y+_)*4;U>0?(f[z]=v/U,f[z+1]=M/U,f[z+2]=P/U):(f[z]=F/4,f[z+1]=B/4,f[z+2]=C/4),f[z+3]=I/4}let b={data:f,width:y,height:m};c.push(b),u=b}for(let g=c.length-2;g>=0;g--){let y=c[g],m=c[g+1],f=y.data;for(let x=0;x<y.height;x++)for(let E=0;E<y.width;E++){let b=(x*y.width+E)*4;if(f[b+3]>8)continue;let T=Math.min(m.width-1,E>>1),v=(Math.min(m.height-1,x>>1)*m.width+T)*4;f[b]=m.data[v],f[b+1]=m.data[v+1],f[b+2]=m.data[v+2]}}for(let g=1;g<c.length;g++){let y=c[g];for(let m=0;m<i.length;m++){let f=i[m],x=f.x>>g,E=f.y>>g,b=Math.max(x+1,f.x+f.w>>g),T=Math.max(E+1,f.y+f.h>>g),_=[];for(let I=E;I<T;I++)for(let U=x;U<b;U++)_.push(y.data[(I*y.width+U)*4+3]);if(!_.length||d[m]<=0)continue;_.sort((I,U)=>U-I);let v=Math.min(_.length-1,Math.max(0,Math.round(d[m]*_.length)-1)),M=Math.max(1,_[v]),P=Math.min(3.2,Math.max(1,(h+1)/M));for(let I=E;I<T;I++)for(let U=x;U<b;U++){let F=(I*y.width+U)*4+3;y.data[F]=Math.min(255,y.data[F]*P)}}}let p=new gi(c[0].data,t,e,nn,qe);return p.mipmaps=c,p.generateMipmaps=!1,p.magFilter=Ge,p.minFilter=bn,p.anisotropy=r,p.colorSpace=a,p.wrapS=p.wrapT=l?ri:ii,p.needsUpdate=!0,p}function xl(n,t){let e=document.createElement("canvas");e.width=n,e.height=t;let i=e.getContext("2d",{willReadFrequently:!0});return{canvas:e,ctx:i}}var ge=(n,t=0,e=0,i=1)=>`rgba(${Math.max(0,Math.min(255,n*255))|0},${Math.max(0,Math.min(255,t*255))|0},${Math.max(0,Math.min(255,e*255))|0},${i})`;function vl(n,t,e){let i=n.getImageData(0,0,t,e);return new Uint8Array(i.data.buffer.slice(0))}var Un=512,Pi=4,ve={OAK_A:0,OAK_B:1,BEECH:2,SPRUCE_A:3,SPRUCE_B:4,PINE_A:5,PINE_B:6,POPLAR:7,BIRCH:8,BUSH_A:9,BUSH_B:10,BRACKEN:11,SPRUCE_TOP:12,DENSE:13,BARK:14};function yl(n){let t=5/(Un*Pi),e=n%Pi,i=Math.floor(n/Pi);return[e/Pi+t,i/Pi+t,(e+1)/Pi-t,(i+1)/Pi-t]}function X2(n,t,e,i,s){let o=i==="oak"?16:i==="tiny"?6:10,r=[],a=s()*6.28;for(let l=0;l<=o;l++){let c=l/o,h;i==="oak"?h=Math.sin(Math.PI*Math.pow(c,.72))*(.78+.34*Math.abs(Math.sin(c*Math.PI*4.1+a*.15))):i==="delta"?h=Math.pow(c<.32?c/.32:(1-c)/.68,.72)*(1+.06*Math.sin(c*34)):i==="birch"?h=Math.pow(c<.36?c/.36:(1-c)/.64,.8)*(1+.09*Math.sin(c*40)):h=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(c,.82))),.8),r.push([c*t,h*e*.5])}n.beginPath(),n.moveTo(0,0);for(let[l,c]of r)n.lineTo(l,c);for(let l=r.length-1;l>=0;l--)n.lineTo(r[l][0],-r[l][1]);n.closePath()}function uu(n,t,e,i,s,o,r,a,l,c){n.save(),n.translate(e,i),n.rotate(s);let h=n.createLinearGradient(0,-r*.5,o*.25,r*.5);h.addColorStop(0,ge(l*1.14,c)),h.addColorStop(.48,ge(l*1.02,c)),h.addColorStop(.52,ge(l*.82,c*.8)),h.addColorStop(1,ge(l*.72,c*.8)),n.fillStyle=h,X2(n,o,r,a,t),n.fill(),o>20&&(n.strokeStyle=ge(l*1.3,Math.min(1,c+.2),0,.75),n.lineWidth=Math.max(1,o*.028),n.beginPath(),n.moveTo(0,0),n.lineTo(o*.86,0),n.stroke()),n.restore()}function os(n,t,e,i,s=.45){n.lineCap="round";for(let o=0;o<t.length-1;o++){let r=o/(t.length-1);n.strokeStyle=ge(s,.2,1),n.lineWidth=e+(i-e)*r,n.beginPath(),n.moveTo(t[o][0],t[o][1]),n.lineTo(t[o+1][0],t[o+1][1]),n.stroke()}}function Ts(n,t,e,i=8){let s=[];for(let o=0;o<=i;o++){let r=o/i,a=1-r;s.push([a*a*n[0]+2*a*r*t[0]+r*r*e[0],a*a*n[1]+2*a*r*t[1]+r*r*e[1]])}return s}function io(n,t,{shape:e,leaf:i,aspect:s,count:o,blobs:r,spread:a,blobR:l,yellowBias:c=.35,squash:h=1,twigs:d=!0}){let u=Un,p=u*.5,g=u*.5,y=[{x:p,y:g,r:l*1.35*u}],m=t()*6.28;for(let E=0;E<r;E++){let b=m+E/r*6.283+(t()-.5)*.9,T=a*u*(.7+.5*t());y.push({x:p+Math.cos(b)*T,y:g+Math.sin(b)*T*h,r:l*u*(.65+.55*t())})}if(d)for(let E=1;E<y.length;E++){let b=y[E];os(n,Ts([p+(t()-.5)*30,u*.8],[p,g],[b.x,b.y]),7,2,.4)}let f=y.reduce((E,b)=>E+b.r*b.r,0),x=[];for(let E of y){let b=Math.round(o*E.r*E.r/f),T=.86+t()*.28,_=c+(t()-.5)*.35;for(let v=0;v<b;v++){let M=t()*6.283,P=Math.pow(t(),.55),I=E.x+Math.cos(M)*P*E.r,U=E.y+Math.sin(M)*P*E.r*h,F=t();x.push({x:I,y:U,a:M+(t()-.5)*1.7+.35*Math.sin(M),depth:F,lum:(.3+.58*Math.pow(F,1.15))*T+(t()-.5)*.14,yellow:Math.max(0,Math.min(1,_+(t()-.5)*.5+F*.18-.08))})}}x.sort((E,b)=>E.depth-b.depth);for(let E of x){let b=i*u*(.74+t()*.5),T=E.x+Math.cos(E.a)*b,_=E.y+Math.sin(E.a)*b;T<10||T>u-10||_<10||_>u-10||E.x<10||E.x>u-10||E.y<10||E.y>u-10||uu(n,t,E.x,E.y,E.a,b,b*s*(.85+t()*.3),e,E.lum,E.yellow)}}function fu(n,t,e,i,s,o,r,a){n.strokeStyle=ge(r,a),n.lineWidth=o,n.beginPath(),n.moveTo(t,e),n.lineTo(t+Math.cos(i)*s,e+Math.sin(i)*s),n.stroke()}function rd(n,t,e){let i=Un,s=(t()-.5)*.05,o=l=>i*(.5+s*Math.sin(l*Math.PI));n.lineCap="round";let r=[];for(let l=.03;l<.9;l+=e?.052:.044)for(let c of[-1,1]){let h=l+(t()-.5)*.03;if(t()<.07)continue;let d=i*(.4*Math.pow(1-h,.75)+.05)*(.72+t()*.45),u=c*(.72+t()*.36-h*.12);r.push({u:h,ang:u,len:d,layer:t()})}r.sort((l,c)=>l.layer-c.layer),os(n,[[i*.01,o(0)],[i*.5,o(.5)],[i*.93,o(.93)]],11,3,.4);let a=(l,c,h)=>{for(let d=0;d<l.length-1;d++){let[u,p]=l[d],[g,y]=l[d+1],m=Math.atan2(y-p,g-u),f=Math.hypot(g-u,y-p),x=Math.max(1,Math.round(f/4.2));for(let E=0;E<x;E++){let b=E/x,T=u+(g-u)*b,_=p+(y-p)*b,v=(d+b)/(l.length-1),M=Math.max(0,(v-.62)/.38)*h;for(let P of[-1,1]){let I=m+P*(.5+t()*.75),U=i*(.022+t()*.018)*(1-v*.3);T+Math.cos(I)*U<4||T+Math.cos(I)*U>i-4||_+Math.sin(I)*U<4||_+Math.sin(I)*U>i-4||fu(n,T,_,I,U,3.1,c*(.72+t()*.55)+M*.22,.2+M*.7+t()*.15)}}}};for(let l of r){let c=i*l.u,h=o(l.u),d=Math.min(i*.975,c+Math.cos(l.ang)*l.len),u=Math.max(i*.03,Math.min(i*.97,h+Math.sin(l.ang)*l.len)),p=[(c+d)/2+l.len*.1,(h+u)/2],g=Ts([c,h],p,[d,u],7);os(n,g,3.4,1.4,.34),a(g,.34+l.layer*.34,.9);for(let y=2;y<g.length-1;y+=2){let[m,f]=g[y],x=l.ang+(t()<.5?-.8:.8),E=l.len*.28*(.6+t()*.6),b=[Math.min(i*.97,m+Math.cos(x)*E),Math.max(i*.03,Math.min(i*.97,f+Math.sin(x)*E))],T=[[m,f],[(m+b[0])/2+3,(f+b[1])/2],b];a(T,.38+l.layer*.34,1)}}a([[i*.05,o(.05)],[i*.5,o(.5)],[i*.97,o(.97)]],.62,.8)}function q2(n,t){let e=Un,i=e*.5;os(n,[[i,e*.99],[i,e*.04]],12,2,.35);for(let s=0;s<74;s++){let o=Math.pow(s/74,.92),r=e*(.97-o*.9),a=e*(.44*(1-o)+.035)*(.65+t()*.5),l=s%2?1:-1,c=[i+l*a,r+a*(.22+t()*.3)],h=Ts([i,r],[i+l*a*.55,r-a*.08],c,7);for(let d=0;d<h.length-1;d++){let[u,p]=h[d],[g,y]=h[d+1],m=Math.atan2(y-p,g-u);for(let f=0;f<4;f++){let x=f/4,E=u+(g-u)*x,b=p+(y-p)*x;for(let T of[-1,1]){let _=m+T*(.6+t()*.8),v=e*(.018+t()*.018),M=d/h.length;fu(n,E,b,_,v,3,.3+t()*.34+M*.24,.2+M*.4)}}}}}function ad(n,t,e){let i=Un,s=[i*.5,i*.86],o=e?11:9,r=[];for(let a=0;a<o;a++){let l=-Math.PI/2+((a+.5)/o-.5)*3.5+(t()-.5)*.35,c=i*(.16+t()*.2),h=[s[0]+Math.cos(l)*c*1.22,s[1]-i*.12+Math.sin(l)*c*.95];r.push({end:h,a:l,layer:t()})}r.push({end:[i*.5,i*.48],a:-Math.PI/2,layer:.9}),r.push({end:[i*.38,i*.62],a:-2.2,layer:.2}),r.push({end:[i*.64,i*.6],a:-.9,layer:.4}),r.sort((a,l)=>a.layer-l.layer),n.lineCap="round";for(let a of r){let l=[(s[0]+a.end[0])/2,(s[1]+a.end[1])/2+i*.05],c=Ts(s,l,a.end,8);os(n,c,8,3.5,.42);let h=.34+a.layer*.36;for(let d=0;d<150;d++){let u=.5+Math.pow(t(),.7)*.5,p=Math.min(c.length-2,Math.floor(u*(c.length-1))),g=u*(c.length-1)-p,y=c[p][0]+(c[p+1][0]-c[p][0])*g,m=c[p][1]+(c[p+1][1]-c[p][1])*g,f=a.a+(t()-.5)*(u>.92?3.4:2.5),x=i*(.085+t()*.085),E=y+Math.cos(f)*x,b=m+Math.sin(f)*x;if(E<6||E>i-6||b<6||b>i-6)continue;let T=h*(.7+t()*.6)+(u-.5)*.25;fu(n,y,m,f,x,2.5,T,.25+t()*.3+(u-.7)*.5)}}}function Y2(n,t){let e=Un,i=[];for(let s=0;s<17;s++){let o=e*(.14+.72*((s+t())/17)),r=e*(.04+t()*.26+Math.abs(o/e-.5)*.18);i.push({x:o,y:r,len:e*(.38+t()*.34),sway:(t()-.5)*.24,layer:t()})}i.sort((s,o)=>s.layer-o.layer),os(n,Ts([e*.5,e*.02],[e*.34,e*.06],[e*.14,e*.25]),5,2,.35),os(n,Ts([e*.5,e*.02],[e*.66,e*.06],[e*.86,e*.25]),5,2,.35);for(let s of i){let o=[s.x+s.sway*e,Math.min(e*.93,s.y+s.len)],r=Ts([s.x,s.y],[s.x+(s.x-e*.5)*.18,s.y+s.len*.4],o,12);os(n,r,2.4,1,.34);for(let a=1;a<r.length;a++)for(let l=0;l<3;l++){let[c,h]=r[a],d=(a+l)%2?1:-1,u=Math.PI/2+d*(.35+t()*1),p=e*(.04+t()*.024),g=c+(t()-.5)*14,y=h+(t()-.5)*20;g<16||g>e-16||y>e-40||y<10||uu(n,t,g,y,u,p,p*.74,"birch",.42+s.layer*.34+t()*.22,.3+t()*.6)}}}function Z2(n,t){let e=Un,i=[e*.5,e*.95],s=9;for(let o=0;o<s;o++){let r=((o+.5)/s-.5)*2.5+(t()-.5)*.25,a=e*(.48+t()*.3),l=[i[0]+Math.sin(r)*a*.45,i[1]-Math.cos(r)*a*.85],c=[i[0]+Math.sin(r)*a*.75,i[1]-Math.cos(r)*a*.72],h=Ts(i,l,c,14);os(n,h,4,1,.5);let d=.4+t()*.45,u=t();for(let p=2;p<h.length;p++){let g=p/h.length,[y,m]=h[p],f=Math.atan2(m-h[p-1][1],y-h[p-1][0]),x=e*.13*Math.sin(Math.PI*Math.min(.98,g*.92+.06))*(.8+t()*.35);for(let E of[-1,1]){let b=f+E*(.95+t()*.2),T=y+Math.cos(b)*x,_=m+Math.sin(b)*x;T<8||T>e-8||_<8||_>e-8||uu(n,t,y,m,b,x,x*.3,"oak",d*(.85+t()*.3),u)}}}}function $2(n,t){let e=Un;n.fillStyle=ge(.52),n.fillRect(0,0,e,e);for(let i=0;i<900;i++){let s=t()*e,o=t()*e;n.strokeStyle=ge(.25+t()*.65,0,0,.75),n.lineWidth=2+t()*8,n.beginPath(),n.moveTo(s,o),n.lineTo(s+(t()-.5)*18,o+20+t()*90),n.stroke()}}function cd(){let n=Un*Pi,{ctx:t}=xl(n,n),e=[o=>io(t,o,{shape:"oak",leaf:.118,aspect:.62,count:235,blobs:6,spread:.24,blobR:.15,yellowBias:.32}),o=>io(t,o,{shape:"oak",leaf:.112,aspect:.6,count:175,blobs:7,spread:.27,blobR:.12,yellowBias:.46}),o=>io(t,o,{shape:"oval",leaf:.092,aspect:.64,count:290,blobs:7,spread:.24,blobR:.14,yellowBias:.4}),o=>rd(t,o,0),o=>rd(t,o,1),o=>ad(t,o,0),o=>ad(t,o,1),o=>io(t,o,{shape:"delta",leaf:.074,aspect:.82,count:330,blobs:6,spread:.23,blobR:.14,yellowBias:.45,squash:1.2}),o=>Y2(t,o),o=>io(t,o,{shape:"oval",leaf:.066,aspect:.62,count:470,blobs:8,spread:.25,blobR:.13,yellowBias:.34}),o=>io(t,o,{shape:"delta",leaf:.062,aspect:.7,count:390,blobs:8,spread:.27,blobR:.12,yellowBias:.55}),o=>Z2(t,o),o=>q2(t,o),o=>io(t,o,{shape:"oval",leaf:.075,aspect:.7,count:520,blobs:7,spread:.23,blobR:.17,yellowBias:.38,twigs:!1}),o=>$2(t,o)],i=[];e.forEach((o,r)=>{let a=r%Pi*Un,l=Math.floor(r/Pi)*Un;i.push({x:a,y:l,w:Un,h:Un}),t.save(),t.beginPath(),t.rect(a,l,Un,Un),t.clip(),t.translate(a,l),o(In(1e3+r*77)),t.restore()});let s=vl(t,n,n);return Zr(s,n,n,i,{levels:7,cutoff:.45,anisotropy:4})}function $r(n,t,e){let i=In(n),s=new Float32Array(t*e);for(let o=0;o<s.length;o++)s[o]=i();return(o,r)=>{let a=Math.floor(o),l=Math.floor(r),c=o-a,h=r-l,d=(a%t+t)%t,u=(l%e+e)%e,p=(d+1)%t,g=(u+1)%e,y=c*c*(3-2*c),m=h*h*(3-2*h),f=s[u*t+d],x=s[u*t+p],E=s[g*t+d],b=s[g*t+p];return f+(x-f)*y+(E-f)*m+(f-x-E+b)*y*m}}function ld(){let i=new Uint8Array(4194304),s=$r(5,16,16),o=$r(9,32,64),r=$r(13,64,256),a=$r(21,8,32),l=$r(23,12,24),c=In(41),h=(f,x,E)=>{let b=In(E),T=[];for(let _=0;_<x;_++)for(let v=0;v<f;v++)T.push([b(),b(),b()]);return(_,v)=>{let M=_*f,P=v*x,I=Math.floor(M),U=Math.floor(P),F=9,B=9,C=0;for(let z=-1;z<=1;z++)for(let D=-1;D<=1;D++){let L=(I+D+f*4)%f,N=(U+z+x*4)%x,H=T[N*f+L],w=I+D+H[0]-M,S=(U+z+H[1]-P)*.7,R=Math.hypot(w,S);R<F?(B=F,F=R,C=H[2]):R<B&&(B=R)}return[B-F,C]}},d=h(8,9,3),u=h(10,40,7),p=[];for(let f=0;f<240;f++)p.push({x:c()*256,y:c()*1024,w:6+c()*34,h:1.5+c()*4});let g=[];for(let f=0;f<13;f++)g.push({x:c()*256,y:c()*1024,w:16+c()*46,h:18+c()*60});let y=(f,x,E)=>{let b=Math.abs(f-x)%E;return b>E/2?E-b:b};for(let f=0;f<1024;f++){let x=f/1024;for(let E=0;E<1024;E++){let b=E/256|0,T=E%256,_=T/256,v=.6,M=0;if(b===0){let I=(s(_*16,x*16)-.5)*2.6+(a(_*8,x*32)-.5)*.9,U=Math.abs(o(_*11+I,x*9)-.5)*2,F=Math.abs(r(_*30+I*1.7,x*34)-.5)*2;v=.24+Math.pow(Math.min(1,U*2.1),.7)*.46+F*.2+(r(_*64,x*200)-.5)*.24}else if(b===1){let[I,U]=d(_+(s(_*16,x*16)-.5)*.16,x+(a(_*8,x*32)-.5)*.05),F=Math.min(1,I*2.4),B=(o(_*22,x*52)-.5)*.34+(r(_*52,x*150)-.5)*.24;v=.36+F*(.3+U*.24)+B}else if(b===2){v=.86+(o(_*32,x*64)-.5)*.16+(a(_*8,x*32)-.5)*.18;for(let I of p)if(!(Math.abs(f-I.y)>I.h)&&y(T,I.x,256)<I.w*.5*(1-Math.abs(f-I.y)/I.h)){M=.75,v*=.45;break}for(let I of g){let U=y(T,I.x,256)/I.w,F=y(f,I.y,1024)/I.h;if(U*U+F*F<.25+l(_*12,x*24)*.7){M=1,v=.16+r(_*64,x*256)*.2;break}}}else{let[I,U]=u(_,x);v=.3+Math.min(1,I*3)*(.35+U*.35)+(r(_*64,x*256)-.5)*.24}let P=(f*1024+E)*4;i[P]=Math.max(0,Math.min(255,v*255)),i[P+1]=M*255,i[P+2]=0,i[P+3]=255}}let m=Zr(i,1024,1024,[{x:0,y:0,w:1024,h:1024}],{levels:8,anisotropy:4});return m.wrapT=ri,m}var Ut=(n=0,t=0,e=0)=>new it(n,t,e),$n=Ut(0,1,0),ws=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.data=[],this.col=[],this.idx=[],this.n=0}vert(t,e,i,s,o,r){return this.pos.push(t.x,t.y,t.z),this.nor.push(e.x,e.y,e.z),this.uv.push(i,s),this.data.push(o[0],o[1],o[2],o[3]),this.col.push(r[0],r[1],r[2]),this.n++}tri(t,e,i){this.idx.push(t,e,i)}build(){let t=new Pe;return t.setAttribute("position",new pe(this.pos,3)),t.setAttribute("normal",new pe(this.nor,3)),t.setAttribute("uv",new pe(this.uv,2)),t.setAttribute("aData",new pe(this.data,4)),t.setAttribute("aColor",new pe(this.col,3)),t.setIndex(this.n>65535?new Ws(this.idx,1):new Gs(this.idx,1)),t}get triangles(){return this.idx.length/3}},Kr=Ut(),hd=Ut(),Ml=Ut(),_l=Ut();function Jr(n,t,e,i,s){let{pts:o,radii:r}=t,a=null,l=0,c=[],h=yl(ve.BARK),d=Math.max(.9,Math.PI*2*(r[0]*.8)*4);for(let u=0;u<o.length;u++){Kr.copy(o[Math.min(o.length-1,u+1)]).sub(o[Math.max(0,u-1)]).normalize(),a||(a=Ut(1,0,0),Math.abs(Kr.x)>.9&&a.set(0,0,1)),a.addScaledVector(Kr,-a.dot(Kr)).normalize();let p=Ut().crossVectors(Kr,a).normalize();u>0&&(l+=o[u].distanceTo(o[u-1]));let g=[],y=i.color(o[u].y,t),m=i.ao?i.ao(o[u].y,t):1;for(let f=0;f<=e;f++){let x=f/e*Math.PI*2,E=Ut().addScaledVector(a,Math.cos(x)).addScaledVector(p,Math.sin(x)),b=Ut().copy(o[u]).addScaledVector(E,r[u]),T,_;s?(T=h[0]+(h[2]-h[0])*(f/e)*.5,_=h[1]+(h[3]-h[1])*Math.min(1,l/14)):(T=(t.strip??i.strip)*.25+f/e*.25,_=l/d),g.push(n.vert(b,E,T,_,[m,0,0,1],y))}c.push(g)}for(let u=0;u<c.length-1;u++)for(let p=0;p<e;p++){let g=c[u][p],y=c[u][p+1],m=c[u+1][p],f=c[u+1][p+1];n.tri(g,y,m),n.tri(y,f,m)}}function K2(n,t,e,i,s=Ut()){return hd.set((n.x-t.c.x)/t.r.x,(n.y-t.c.y)/t.r.y,(n.z-t.c.z)/t.r.z).normalize(),s.copy(hd).multiplyScalar(t.outer??.62),e&&(Ml.copy(n).sub(e).normalize(),s.addScaledVector(Ml,.5)),_l.copy(i),_l.dot(s)<0&&_l.negate(),s.addScaledVector(_l,.22),s.y+=.12,s.normalize()}function J2(n,t,e){let i=Math.hypot((n.x-t.c.x)/t.r.x,(n.y-t.c.y)/t.r.y,(n.z-t.c.z)/t.r.z),s=As(.22,1.02,i),o=As(t.c.y-t.r.y,t.c.y+t.r.y*.6,n.y),r=(.2+.8*s)*(.55+.45*o);return e&&(Ml.copy(n).sub(e).normalize(),r*=.74+.26*(Ml.y*.5+.5)),[Math.min(1,r*1.12),As(.55,1,i)]}var As=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)};function ud(n,t,e,i=1,s=!1){let{c:o,r,u:a,cell:l}=t,c=t.w*i,h=t.h*i,d=yl(l),u=Ut().crossVectors(r,a).normalize(),p=[[-1,-1],[1,-1],[1,1],[-1,1]],g=[],y=t.col,m=(x,E,b)=>{let T=Ut().copy(o).addScaledVector(r,x*c*.5).addScaledVector(a,E*h*.5).addScaledVector(u,b),_=K2(T,e,t.clump,u),[v,M]=J2(T,e,t.clump),P=d[0]+(d[2]-d[0])*(x*.5+.5),I=d[1]+(d[3]-d[1])*(.5-E*.5);return n.vert(T,_,P,I,[v*(t.ao??1),t.flutter??.55+.45*Math.abs(x*E),M,0],y)};for(let[x,E]of p)g.push(m(x,E,0));let f=s?0:(t.cup??.17)*Math.min(c,h);if(f===0)n.tri(g[0],g[1],g[2]),n.tri(g[0],g[2],g[3]);else{let x=m(0,0,f);for(let E=0;E<4;E++)n.tri(g[E],g[(E+1)%4],x)}}function fd(n,t,e,i,s=1){let o=yl(t.cell),r=Ut().crossVectors($n,t.dir).normalize(),a=[];for(let l=0;l<=i;l++){let c=l/i,h=Ut().copy(t.base).addScaledVector(t.dir,t.len*c);h.y+=t.len*(-t.droop*Math.sin(c*Math.PI*.62)+t.lift*c*c*c);let d=[];for(let u=-1;u<=1;u++){let p=Ut().copy(h).addScaledVector(r,u*t.width*.5*s);p.y-=Math.abs(u)*t.width*t.roof*s;let g=Ut(p.x,0,p.z).normalize(),y=Ut().copy(g).multiplyScalar(.75).addScaledVector($n,.62).addScaledVector(r,u*.5).normalize(),m=Math.hypot(p.x/e.r.x,p.z/e.r.z),f=1-Math.max(0,Math.min(1,(p.y-e.c.y+e.r.y)/(e.r.y*2))),x=As(.05,.85,m/Math.max(.18,f)),E=As(0,e.r.y*1.4,p.y),b=(.24+.76*(.35*x+.65*c))*(.6+.4*E)*(u===0?.86:1),T=o[0]+(o[2]-o[0])*c,_=o[1]+(o[3]-o[1])*(.5+u*.5);d.push(n.vert(p,y,T,_,[b,c*.7,As(.5,1,c),0],t.col))}a.push(d)}for(let l=0;l<i;l++)for(let c=0;c<2;c++){let h=a[l][c],d=a[l][c+1],u=a[l+1][c],p=a[l+1][c+1];n.tri(h,u,d),n.tri(d,u,p)}}function gu(n,t,e,i,s){let o=[1,s,0,0],r=n.vert(t,$n,0,0,o,i),a=e.map(l=>n.vert(l,$n,0,0,o,i));for(let l=0;l<a.length;l++)n.tri(r,a[l],a[(l+1)%a.length])}function du(n,t,e,i,s){let{c:o,r,u:a}=t,l=[],c=s()*6.283;for(let h=0;h<e;h++){let d=c+h/e*Math.PI*2,u=(h%2?.42+s()*.16:.84+s()*.26)*i;l.push(Ut().copy(o).addScaledVector(r,Math.cos(d)*u*t.w*.5).addScaledVector(a,Math.sin(d)*u*t.h*.5))}gu(n,o.clone(),l,t.col,.6)}function pu(n,t,e){let i=(o,r)=>Ut().copy(t.c).addScaledVector(t.r,o*t.w*.5).addScaledVector(t.u,r*t.h*.5),s=[i(0,1)];for(let o of[-1,1]){let a=[.45,-.1,-.62,-.95].map((l,c)=>{let h=(1-(l+1)/2)*.82+.06;return[i(o*h*(.8+e()*.3),l),i(o*h*.45,l-.16)]}).flat();s.push(...o<0?a:a.reverse())}gu(n,i(0,-.35),s,t.col,.1)}function mu(n,t,e,i){let s=Ut().crossVectors($n,t.dir).normalize(),o=(l,c)=>{let h=Ut().copy(t.base).addScaledVector(t.dir,t.len*l).addScaledVector(s,c*t.width*.5*i);return h.y+=t.len*(-t.droop*Math.sin(l*Math.PI*.62)+t.lift*l*l*l)-Math.abs(c)*t.width*t.roof*i,h},r=e>2?[[.2,.82],[.34,.34],[.52,.84],[.66,.28],[.8,.56]]:[[.4,.84]],a=[o(0,0)];for(let[l,c]of r)a.push(o(l,c));a.push(o(1.02,0));for(let l=r.length-1;l>=0;l--)a.push(o(r[l][0],-r[l][1]));gu(n,o(.46,0),a,t.col,.5)}function j2(n,t){let i=new Float32Array(11);for(let a of n)for(let l=0;l<a.pos.length;l+=3){let c=a.pos[l+1],h=Math.max(0,Math.min(10,Math.floor(c/t*11)));i[h]=Math.max(i[h],Math.abs(a.pos[l]))}let s=[],o=[];for(let a=0;a<=11;a++){let l=a/11*t,c=a===11?.05:(i[a]*.8+(a>0?i[a-1]:i[a])*.1)*(a%2?1:.84);if(s.push(-c,l,0,c,l,0),a<11){let h=a*2;o.push(h,h+1,h+2,h+1,h+3,h+2)}}let r=new Pe;return r.setAttribute("position",new pe(s,3)),r.setIndex(o),r}var Rs=class{constructor(t){this.rand=In(t),this.tubes=[],this.cards=[],this.midCards=[],this.sprays=[],this.midSprays=[]}range(t,e){return t+(e-t)*this.rand()}pick(t){return t[Math.floor(this.rand()*t.length)]}unit(t=Ut()){let e=this.range(-1,1),i=this.range(0,Math.PI*2),s=Math.sqrt(1-e*e);return t.set(s*Math.cos(i),e,s*Math.sin(i))}jitterColor(){return[this.range(-1,1),this.range(-1,1),this.rand()]}limb(t,e,i,s,o,{segments:r=4,pull:a=$n,strength:l=.18,wander:c=.14,level:h=1,strip:d}={}){let u=[t.clone()],p=[s],g=e.clone().normalize(),y=t.clone();for(let f=1;f<=r;f++)g.addScaledVector(a,l).addScaledVector(this.unit(),c).normalize(),y.addScaledVector(g,i/r),u.push(y.clone()),p.push(s+(o-s)*(f/r));let m={pts:u,radii:p,level:h,strip:d};return this.tubes.push(m),m}pointOn(t,e,i=Ut()){let s=e*(t.pts.length-1),o=Math.min(t.pts.length-2,Math.floor(s));return i.copy(t.pts[o]).lerp(t.pts[o+1],s-o)}radiusOn(t,e){let i=e*(t.radii.length-1),s=Math.min(t.radii.length-2,Math.floor(i));return t.radii[s]+(t.radii[s+1]-t.radii[s])*(i-s)}clump(t,e,{count:i,size:s,cells:o,crown:r,flat:a=1,upBias:l=0,hang:c=!1,upright:h=!1,aspect:d=1,midCount:u=3,midSize:p=1.55,midCells:g}){let y=this.jitterColor(),m=Ut().copy(t).sub(r.c);m.x/=r.r.x,m.y/=r.r.y,m.z/=r.r.z,m.normalize();let f=(x,E,b,T,_)=>{for(let v=0;v<E;v++){let M=this.unit();M.dot(m)<-.25&&this.rand()<.6&&M.negate();let P=(.32+.68*Math.sqrt(this.rand()))*_,I=Ut(M.x*e*P,M.y*e*P*a,M.z*e*P).add(t),U=Ut().copy(M).multiplyScalar(.9).addScaledVector(m,.55).addScaledVector(this.unit(),.75);U.y+=l,U.normalize();let F,B;if(c||h){let D=h?.32:.12;F=Ut(this.range(-D,D),1,this.range(-D,D)).normalize(),U.y*=.25,U.normalize(),B=Ut().crossVectors(F,U).normalize()}else{let D=l>.5?Ut().copy(M).addScaledVector($n,.8):this.unit().addScaledVector($n,.7);B=Ut().crossVectors(D.normalize(),U),B.lengthSq()<1e-4&&B.set(1,0,0),B.normalize(),F=Ut().crossVectors(U,B).normalize()}let C=s*b*this.range(.82,1.2),z=[y[0]+this.range(-.35,.35),y[1]+this.range(-.35,.35),this.rand()];x.push({c:I,r:B,u:F,w:C,h:C*d,cell:this.pick(T),clump:t,col:z,flutter:void 0})}};f(this.cards,i,1,o,1),f(this.midCards,u,p,g||o,.55)}},qo={OAK:0,PINE:1,BIRCH:2,SPRUCE:3},bl=(n,t,e)=>()=>[n,t,e];function dd(n,t){let e=new Rs(n),i=t===0,s={c:Ut(0,i?7.3:8.3,0),r:i?Ut(6.1,4.9,5.9):Ut(4.6,6.1,4.6)},o=i?2.5:2.9,r=Ut(e.range(-.12,.12),0,e.range(-.12,.12)),a=e.limb(Ut(0,0,0),Ut(r.x,1,r.z),o,i?.45:.37,i?.34:.3,{segments:4,strength:.4,wander:.05,level:0});a.radii[0]*=1.55,a.radii[1]*=1.06;let l=a.pts[a.pts.length-1],c=i?7:6,h=[],d=m=>{let f=Ut((m.x-s.c.x)/s.r.x,(m.y-s.c.y)/s.r.y,(m.z-s.c.z)/s.r.z),x=f.length();return x>.86&&(f.multiplyScalar(.86/x),m.set(s.c.x+f.x*s.r.x,s.c.y+f.y*s.r.y,s.c.z+f.z*s.r.z)),m},u=e.range(0,6.28);for(let m=0;m<c;m++){let f=u+m*2.39996+e.range(-.3,.3),x=i?e.range(.14,.95):e.range(.45,1.15),E=Ut(Math.cos(f)*Math.cos(x),Math.sin(x),Math.sin(f)*Math.cos(x)),b=e.pointOn(a,e.range(.78,1)),T=i?e.range(3.6,5.4):e.range(3,4.6),_=e.limb(b,E,T,.2,.07,{segments:4,strength:.16,wander:.2,level:1});h.push(d(_.pts[_.pts.length-1].clone()));for(let v=0;v<3;v++){let M=.42+v*.24+e.range(-.08,.08),P=e.pointOn(_,Math.min(1,M)),I=Ut().copy(E).addScaledVector(e.unit(),.8).addScaledVector($n,.35).normalize(),U=e.limb(P,I,e.range(1.4,2.4),e.radiusOn(_,Math.min(1,M))*.66,.025,{segments:3,strength:.18,wander:.22,level:2});h.push(d(U.pts[U.pts.length-1].clone()))}}let p=e.limb(l,Ut(e.range(-.2,.2),1,e.range(-.2,.2)),i?5.2:7.6,.25,.05,{segments:5,strength:.25,wander:.14,level:1});h.push(d(p.pts[5].clone()),d(p.pts[3].clone().add(Ut(e.range(-1.5,1.5),.4,e.range(-1.5,1.5)))));let g=i?19:23;for(let m=0;m<g;m++){let f=.96-(m+.5)/g*1.7,x=Math.sqrt(Math.max(0,1-f*f)),E=m*2.39996+u,b=e.range(.66,.86);h.push(Ut(s.c.x+Math.cos(E)*x*s.r.x*b,s.c.y+f*s.r.y*b,s.c.z+Math.sin(E)*x*s.r.z*b))}let y=[];for(let m of h){if(y.some(x=>x.distanceTo(m)<1))continue;y.push(m);let f=e.range(1.08,1.6)*(i?1.03:.95);e.clump(m,f,{count:Math.round(14*(f/1.25)),size:i?1.16:1.06,crown:s,cells:i?[ve.OAK_A,ve.OAK_A,ve.OAK_B]:[ve.BEECH,ve.BEECH,ve.OAK_B],midCount:5,midSize:1.46,midCells:i?[ve.OAK_A,ve.DENSE,ve.OAK_B]:[ve.BEECH,ve.DENSE]})}for(let m=0;m<9;m++){let f=m*2.39996,x=Ut(s.c.x+Math.cos(f)*s.r.x*.28,s.c.y+(m/8-.5)*s.r.y*.9,s.c.z+Math.sin(f)*s.r.z*.28),E=Ut(Math.cos(f+1.3),e.range(-.3,.3),Math.sin(f+1.3)).normalize(),b=Ut(e.range(-.3,.3),1,e.range(-.3,.3)).normalize();E.addScaledVector(b,-E.dot(b)).normalize();let T={c:x,r:E,u:b,w:s.r.x*.62,h:s.r.y*.58,cell:ve.DENSE,clump:x,col:e.jitterColor(),cup:.2,ao:.62,flutter:.3};e.cards.push(T),e.midCards.push({...T,w:T.w*1.12,h:T.h*1.12})}return{g:e,crown:s,bark:{strip:qo.OAK,color:bl(.105,.088,.066),ao:m=>m>o+1.2?.4:.85}}}function pd(n,t){let e=new Rs(n),i=t?18.5:16.5,s=t?2.55:3.25,o=t?2.1:1.25,r={c:Ut(0,i*.5,0),r:Ut(s,i*.5,s)};e.limb(Ut(0,0,0),$n,i-.4,t?.27:.32,.025,{segments:7,strength:.4,wander:.012,level:0}).radii[0]*=1.35;let a=[ve.SPRUCE_A,ve.SPRUCE_B],l=o,c=0;for(;l<i-1.05;){let d=(l-o)/(i-o),u=d>.82?4:5,p=e.range(0,6.28);for(let g=0;g<u;g++){if(t&&e.rand()<.16&&d<.7)continue;let y=p+g/u*6.283+e.range(-.35,.35),m=(s*Math.pow(1-d,.8)+.46)*e.range(.72,1.16),f=-.2+d*.72+e.range(-.14,.14),x=Ut(Math.cos(y)*Math.cos(f),Math.sin(f),Math.sin(y)*Math.cos(f)),E=Ut(Math.cos(y)*.08,l+e.range(-.2,.2),Math.sin(y)*.08),b=e.jitterColor(),T={base:E,dir:x,len:m,width:m*e.range(.62,.86)+.16,droop:e.range(.1,.26)*(1-d*.6),lift:e.range(.04,.2),roof:e.range(.14,.27),cell:e.pick(a),col:b};if(e.sprays.push(T),c%2===0&&e.midSprays.push(T),m>.9){let _=Ut().copy(E).addScaledVector(x,m*.55);_.y-=m*.16+.12;let v=Ut(x.x,x.y*.4,x.z).normalize();e.cards.push({c:_,r:v,u:$n.clone(),w:m*.82,h:m*.4+.2,cell:e.pick(a),clump:Ut(0,_.y,0),col:b,cup:0,ao:.72})}c++}l+=e.range(.4,.56)*(1-d*.28)}let h=(d,u,p,g,y,m)=>{for(let f=0;f<y;f++){let x=f/y*Math.PI+e.range(-.15,.15);d.push({c:Ut(0,(u+p)/2,0),r:Ut(Math.cos(x),0,Math.sin(x)),u:$n.clone(),w:g,h:p-u,cell:ve.SPRUCE_TOP,clump:Ut(0,(u+p)/2,0),col:e.jitterColor(),cup:0,ao:m,flutter:.15})}};return h(e.cards,i-3.1,i+.25,1.75,3,1),h(e.cards,o+.4,i-1.8,s*1.15,3,.45),h(e.midCards,i-3.6,i+.3,2.1,2,1),h(e.midCards,o-.2,i-1.2,s*1.65,3,.62),{g:e,crown:r,conifer:!0,bark:{strip:qo.SPRUCE,color:bl(.12,.085,.062),ao:()=>.6}}}function md(n,t){let e=new Rs(n),i=t?13.5:16.2,s=t?4.6:8.6,o={c:Ut(0,(s+i)*.5+.7,0),r:Ut(t?3.4:4.1,(i-s)*.66,t?3.4:4.1),outer:.42},r=e.limb(Ut(0,0,0),Ut(e.range(-.07,.07),1,e.range(-.07,.07)),i-.9,t?.25:.31,.07,{segments:8,strength:.22,wander:.045,level:0});r.radii[0]*=1.4;for(let u=0;u<5;u++){let p=e.range(.3,s/i),g=e.range(0,6.28);e.limb(e.pointOn(r,p),Ut(Math.cos(g),e.range(-.15,.25),Math.sin(g)),e.range(.35,1.1),.045,.012,{segments:2,strength:.02,wander:.25,level:2})}let a=(u,p)=>{let g=e.range(1,1.38)*p;e.clump(u,g,{count:Math.round(22*p),size:1.02*Math.min(1.1,p+.1),crown:o,flat:.46,upBias:.85,cells:[ve.PINE_A,ve.PINE_B],midCount:8,midSize:1.3})},l=t?12:10,c=e.range(0,6.28);for(let u=0;u<l;u++){let p=(u+e.range(.1,.9))/l,g=s+p*(i-s-1.8),y=Math.min(.97,g/(i-.9)),m=c+u*2.39996+e.range(-.4,.4),f=e.range(-.02,.5)+p*.35,x=(t?2.7:3.4)*(1-.55*p*p)*e.range(.7,1.2),E=e.limb(e.pointOn(r,y),Ut(Math.cos(m)*Math.cos(f),Math.sin(f),Math.sin(m)*Math.cos(f)),x,.11,.03,{segments:4,strength:.13,wander:.26,level:1});a(E.pts[4].clone().add(Ut(0,.22,0)),1),e.rand()<.75&&a(e.pointOn(E,.6).add(Ut(e.range(-.5,.5),.42,e.range(-.5,.5))),.78)}let h=r.pts[r.pts.length-1];a(h.clone().add(Ut(0,.55,0)),1.08),a(h.clone().add(Ut(e.range(-1.1,1.1),-.35,e.range(-1.1,1.1))),.85),a(h.clone().add(Ut(e.range(-1.2,1.2),-.8,e.range(-1.2,1.2))),.8);let d=u=>{let p=As(i*.22,i*.56,u);return[.11+.3*p,.082+.065*p,.064-.024*p]};return{g:e,crown:o,bark:{strip:qo.PINE,color:d,ao:u=>u>s+1.5?.62:1}}}function Q2(n){let t=new Rs(n),e=19.5,i={c:Ut(0,e*.54,0),r:Ut(1.75,e*.48,1.75),outer:.8},s=t.limb(Ut(0,0,0),$n,e-1.8,.33,.04,{segments:7,strength:.4,wander:.02,level:0});s.radii[0]*=1.45;let o=a=>{let l=Math.max(0,Math.min(1,(a-.9)/(e-.7)));return 1.72*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(l,.68))),.55)};for(let a=0;a<18;a++){let l=t.range(.1,.78),c=t.range(0,6.28);t.limb(t.pointOn(s,l),Ut(Math.cos(c)*.36,1,Math.sin(c)*.36),t.range(2.2,4.2),.085,.018,{segments:3,strength:.3,wander:.07,level:2})}let r=74;for(let a=0;a<r;a++){let c=1.7+(a+t.range(.1,.9))/r*(e-2.4),h=a*2.39996+t.range(-.5,.5),d=o(c),u=d*t.range(.3,.7),p=Ut(Math.cos(h)*u,c,Math.sin(h)*u),g=Math.max(.36,Math.min(.78,d*.5))*t.range(.85,1.15);t.clump(p,g,{count:8,size:.7,aspect:1.45,upright:!0,crown:i,flat:1.5,cells:[ve.POPLAR,ve.POPLAR,ve.BEECH],midCount:3,midSize:1.55,midCells:[ve.POPLAR,ve.DENSE]})}return t.clump(Ut(0,e-.35,0),.4,{count:8,size:.55,aspect:1.7,upright:!0,crown:i,flat:2.2,cells:[ve.POPLAR],midCount:3,midSize:1.4}),{g:t,crown:i,bark:{strip:qo.OAK,color:bl(.15,.12,.085),ao:()=>.55}}}function ty(n){let t=new Rs(n),e=14.2,i={c:Ut(0,9.4,0),r:Ut(3.35,4.9,3.35)},s=t.range(0,6.28),o=t.limb(Ut(0,0,0),Ut(Math.cos(s)*.34,1,Math.sin(s)*.34),e-1.6,.19,.018,{segments:9,strength:.13,wander:.17,level:0});o.radii[0]*=1.45,o.radii[1]*=1.1;let r=t.limb(Ut(0,.2,0),Ut(-Math.cos(s)*.34,1,-Math.sin(s)*.34),e*.62,.12,.018,{segments:6,strength:.2,wander:.14,level:1}),a=(h,d,u)=>t.clump(h,d,{count:u,size:.82,aspect:1.45,crown:i,flat:1.15,hang:!0,cells:[ve.BIRCH,ve.BIRCH,ve.BIRCH,ve.BUSH_B],midCount:4,midSize:1.38}),l=t.range(0,6.28);for(let h=0;h<20;h++){let d=(h+t.range(.1,.9))/20,u=.34+d*.62,p=l+h*2.39996+t.range(-.4,.4),g=t.range(.4,.95),y=(2.9-1.5*d)*t.range(.75,1.2),m=t.limb(t.pointOn(o,u),Ut(Math.cos(p)*Math.cos(g),Math.sin(g),Math.sin(p)*Math.cos(g)),y,.06,.012,{segments:4,pull:Ut(0,-1,0),strength:.17,wander:.2,level:2});a(m.pts[4].clone().add(Ut(0,-.35,0)),t.range(.7,.98),10),d<.75&&a(t.pointOn(m,.55).add(Ut(t.range(-.4,.4),-.2,t.range(-.4,.4))),t.range(.55,.8),6)}a(o.pts[9].clone().add(Ut(0,.55,0)),.85,12),a(o.pts[8].clone().add(Ut(.5,.1,-.3)),.75,9),a(r.pts[6].clone().add(Ut(0,.2,0)),.8,11),a(r.pts[4].clone().add(Ut(t.range(-.5,.5),.1,t.range(-.5,.5))),.7,8);for(let h=0;h<9;h++){let d=t.pointOn(o,.48+h/9*.5),u=h*2.39996;a(d.add(Ut(Math.cos(u)*t.range(.25,.75),t.range(-.3,.2),Math.sin(u)*t.range(.25,.75))),t.range(.55,.82),7)}let c=(h,d)=>{if(d.level>=2)return[.075,.05,.036];if(h<1.5)return[.075,.062,.048];if(Math.sin(h*3.9+d.radii[0]*40)+Math.sin(h*1.65+1.3)>.85)return[.1,.086,.07];let p=As(e*.5,e*.82,h),g=1-.14*Math.max(0,Math.sin(h*7.3));return[(.25-.16*p)*g,(.23-.16*p)*g,(.19-.14*p)*g]};return{g:t,crown:i,bark:{strip:qo.BIRCH,color:c,ao:h=>h>e*.34?.46:.72}}}function gd(n,t){let e=new Rs(n),i=t===1,s=i?1.85:1.65,o=i?1.75:2.7,r={c:Ut(0,o*.42,0),r:Ut(s,o*.62,s)};for(let l=0;l<6;l++){let c=e.range(0,6.28);e.limb(Ut(Math.cos(c)*.2,0,Math.sin(c)*.2),Ut(Math.cos(c)*.55,1,Math.sin(c)*.55),o*e.range(.55,.85),.06,.012,{segments:3,strength:.1,wander:.22,level:1})}let a=i?15:17;for(let l=0;l<a;l++){let c=(l+.5)/a,h=l*2.39996+e.range(-.4,.4),d=Math.sqrt(c)*s*e.range(.62,.86),u=Math.max(.38,o*(.88-.62*c)*e.range(.82,1.12)),p=Ut(Math.cos(h)*d,u,Math.sin(h)*d);e.clump(p,e.range(.5,.78),{count:13,size:i?.72:.64,crown:r,flat:.85,cells:i?[ve.BRACKEN,ve.BRACKEN,ve.BUSH_B]:[ve.BUSH_A,ve.BUSH_A,ve.BUSH_B],midCount:2,midSize:1.85})}return{g:e,crown:r,bark:{strip:qo.OAK,color:bl(.09,.065,.04),ao:()=>.45}}}var xd=[{name:"spruceA",grow:()=>pd(311,0)},{name:"spruceB",grow:()=>pd(927,1)},{name:"pineA",grow:()=>md(451,0)},{name:"pineB",grow:()=>md(188,1)},{name:"oak",grow:()=>dd(73,0)},{name:"beech",grow:()=>dd(1204,1)},{name:"poplar",grow:()=>Q2(52)},{name:"birch",grow:()=>ty(634)},{name:"bush",grow:()=>gd(815,0)},{name:"bracken",grow:()=>gd(266,1)}],ey=(n,t)=>n===0?10:n===1?6:t>.05?4:3;function vd(n){let{g:t,crown:e,bark:i,conifer:s}=n.grow(),o=new ws,r=new ws;for(let f of t.tubes)Jr(o,f,ey(f.level,f.radii[0]),i,!1);for(let f of t.cards)ud(r,f,e);for(let f of t.sprays)fd(r,f,e,3);let a=new ws;for(let f of t.tubes){if(f.level>1)continue;let x=f.level===0?f:{pts:[f.pts[0],f.pts[f.pts.length>>1],f.pts[f.pts.length-1]],radii:[f.radii[0],f.radii[f.radii.length>>1],f.radii[f.radii.length-1]],level:1};s&&f.level>0||Jr(a,x,f.level===0?5:3,i,!0)}for(let f of t.midCards)ud(a,f,e,1,!0);for(let f of t.midSprays)fd(a,f,e,1,1.45);let l=In(99),c=new ws,h=new ws;for(let f of t.tubes)f.level>1||(Jr(c,f,f.level===0?5:3,i,!0),f.level===0&&Jr(h,{pts:[f.pts[0],f.pts[f.pts.length-1]],radii:[f.radii[0]*.8,f.radii[f.radii.length-1]],level:0},3,i,!0));for(let f=0;f<t.cards.length;f+=2){let x=t.cards[f];x.cell===ve.SPRUCE_TOP?pu(c,x,l):du(c,x,8,1.08,l)}for(let f of t.sprays)mu(c,f,5,1);for(let f=0;f<t.midCards.length;f++){let x=t.midCards[f];x.cell===ve.SPRUCE_TOP?pu(h,x,l):f%2===0&&du(h,x,6,1.2,l)}for(let f of t.midSprays)mu(h,f,1,1.3);let d=new ws,u=t.tubes[0],p=u.pts[0].clone().lerp(u.pts[u.pts.length-1],.14);Jr(d,{pts:[u.pts[0],p],radii:[u.radii[0]*.8,u.radii[0]*.5],level:0},3,i,!0);for(let f=0,x=0;f<t.midCards.length;f++){let E=t.midCards[f];E.cell===ve.SPRUCE_TOP?pu(d,E,l):x++%4===0&&du(d,E,6,1.6,l)}for(let f=0;f<t.midSprays.length;f+=2)mu(d,t.midSprays[f],1,1.8);let g={wood:o.build(),leaf:r.build(),mid:a.build(),caster:c.build(),casterFar:h.build(),casterCoarse:d.build()},y=0,m=0;for(let f of[r,o])for(let x=0;x<f.pos.length;x+=3)y=Math.max(y,f.pos[x+1]),m=Math.max(m,Math.hypot(f.pos[x],f.pos[x+2]));return g.silhouette=j2([r,o],y),{name:n.name,geometries:g,height:y,radius:m,triangles:{near:o.triangles+r.triangles,mid:a.triangles,caster:c.triangles,casterFar:h.triangles}}}var xu=[{pairs:[[.011,.026,.017],[.034,.061,.031],[.016,.032,.015],[.052,.076,.029],[.025,.038,.012],[.071,.085,.027],[.044,.032,.012],[.11,.076,.026]],autumn:.02,bark:[.07,.052,.038]},{pairs:[[.013,.029,.021],[.042,.069,.043],[.019,.036,.018],[.056,.084,.033],[.028,.043,.012],[.082,.096,.028],[.05,.036,.012],[.125,.085,.025]],autumn:.025,bark:[.07,.052,.038]},{pairs:[[.019,.038,.029],[.056,.083,.046],[.027,.047,.025],[.081,.102,.041],[.036,.052,.019],[.11,.118,.037],[.065,.052,.018],[.15,.115,.036]],autumn:.03,bark:[.3,.115,.034]},{pairs:[[.021,.041,.027],[.064,.091,.044],[.03,.05,.022],[.09,.11,.039],[.042,.058,.018],[.125,.128,.036],[.07,.055,.018],[.16,.12,.036]],autumn:.03,bark:[.23,.1,.036]},{pairs:[[.028,.05,.008],[.092,.128,.018],[.052,.067,.008],[.165,.172,.022],[.09,.078,.009],[.27,.2,.025],[.14,.055,.007],[.37,.16,.018]],autumn:.09,bark:[.09,.07,.048]},{pairs:[[.02,.046,.01],[.068,.116,.02],[.044,.07,.01],[.135,.178,.025],[.1,.092,.01],[.29,.228,.025],[.22,.115,.009],[.52,.28,.02]],autumn:.07,bark:[.1,.08,.058]},{pairs:[[.033,.057,.012],[.105,.14,.025],[.062,.074,.01],[.185,.185,.025],[.115,.098,.012],[.33,.245,.025],[.26,.17,.009],[.56,.38,.02]],autumn:.13,bark:[.095,.075,.052]},{pairs:[[.07,.092,.012],[.195,.215,.03],[.145,.132,.012],[.39,.315,.025],[.25,.172,.009],[.57,.4,.02],[.31,.185,.006],[.69,.45,.015]],autumn:.45,bark:[.16,.145,.12]},{pairs:[[.022,.039,.008],[.082,.11,.02],[.046,.057,.008],[.14,.145,.022],[.082,.07,.01],[.235,.172,.025],[.095,.03,.007],[.235,.083,.014]],autumn:.08,bark:[.055,.04,.027]},{pairs:[[.075,.048,.012],[.2,.13,.025],[.12,.05,.008],[.31,.13,.018],[.042,.056,.01],[.125,.135,.022],[.175,.075,.008],[.42,.2,.02]],autumn:.3,bark:[.06,.042,.027]}],yd=[[0,.5],[2,.3],[4,.45],[6,.42],[8,.22]];var _d=[0,1.6,2.6,3.1,3.8,4.6,5.5,6.6,7.8,qr,10.4,12,13.8,15.8,18,20.4,23,26,29,32.5,36,40,44,53,63.5,75,87.5,101,115.5,131,147.5,165,184,204.5,226,249,273.5,299,328,362,404,460,532,620,724,842,974,1122,1286,1466,1662,1874,2102,2346,Jf],Bn=[..._d.slice(1).reverse().map(n=>-n),..._d];function Sl(n){let t=n.terrain.position,e=Bn.length,i=t.length/3/e,s=new Float32Array(i);for(let r=0;r<i;r++)s[r]=t[r*e*3+2];let o=(r,a,l)=>{let c=0,h=l-1;for(;h-c>1;){let d=c+h>>1;r[d]<=a?c=d:h=d}return c};return(r,a)=>{let l=o(Bn,r,e),c=o(s,a,i),h=Math.max(0,Math.min(1,(r-Bn[l])/(Bn[l+1]-Bn[l]||1))),d=Math.max(0,Math.min(1,(a-s[c])/(s[c+1]-s[c]||1))),u=(g,y)=>t[(g*e+y)*3+1];if(h+d<=1){let g=u(c,l);return g+(u(c,l+1)-g)*h+(u(c+1,l)-g)*d}let p=u(c+1,l+1);return p+(u(c+1,l)-p)*(1-h)+(u(c,l+1)-p)*(1-d)}}var jr=1;function Md(n,t,e=1536){let i=new mn({side:Fe,colorWrite:!1,vertexShader:`void main(){
      #ifdef USE_INSTANCING
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      #else
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      #endif
    }`,fragmentShader:"void main(){ gl_FragColor = vec4(1.); }",polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:3}),s=new le().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),o=()=>{let p=new yn(e,e,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),g=new xi(e,e,Yn);g.compareFunction=Br,g.minFilter=g.magFilter=Ge,p.depthTexture=g;let y=new bs(-1,1,1,-1,1,2e3);return y.layers.set(jr),{target:p,cam:y}},r=[o(),o()];jt.uSh0.value=r[0].target.depthTexture,jt.uSh1.value=r[1].target.depthTexture,jt.uShT.value=1/e;let a=[jt.uShM0.value,jt.uShM1.value],l=new it,c=new it,h=new it,d=new it(0,1,0);function u(p,g,y){let{target:m,cam:f}=r[p],x=jt.uLDir.value;l.crossVectors(d,x).normalize(),c.crossVectors(x,l);let E=y*2/e,b=Math.round(g.dot(l)/E)*E,T=Math.round(g.dot(c)/E)*E,_=g.dot(x);h.set(0,0,0).addScaledVector(l,b).addScaledVector(c,T).addScaledVector(x,_),f.position.copy(h).addScaledVector(x,700),f.up.copy(c),f.lookAt(h),f.left=-y,f.right=y,f.top=y,f.bottom=-y,f.near=1,f.far=1500,f.updateProjectionMatrix(),f.updateMatrixWorld(),a[p].multiplyMatrices(s,f.projectionMatrix).multiply(f.matrixWorldInverse),n.setRenderTarget(m),n.clear(!1,!0,!1),n.render(t,f)}return{maps:r,render(p,g){t.traverse(f=>{f.castShadow?f.layers.enable(jr):f.layers.disable(jr)});let y=t.overrideMaterial,m=n.autoClear;t.overrideMaterial=i,n.autoClear=!1,jt.uShOn.value=0,p&&u(0,p.centre,p.half),g&&u(1,g.centre,g.half),t.overrideMaterial=y,n.autoClear=m,n.setRenderTarget(null),jt.uShOn.value=1}}}var vu=8,yu=128,_u=192,Qr=Ho.degToRad(9),bd=`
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
}
`,Sd=`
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
`;function Ed({renderer:n,scene:t,origin:e,world:i}){let s=xd.map(vd),o=cd(),r=ld(),a={uPal:{value:xu.flatMap(C=>C.pairs.map(z=>new it(...z)))},uAut:{value:xu.map(C=>C.autumn)}},l=s.map(C=>new it(C.radius*1.03,C.height*.5*Math.cos(Qr)+C.radius*Math.sin(Qr)*.8+.15,C.height*.5)),c=new yn(yu*vu,_u*s.length,{count:2,samples:4,type:qe,generateMipmaps:!0,minFilter:bn,magFilter:Ge});for(let C of c.textures)C.colorSpace=Zn,C.anisotropy=2;let h=C=>new mn({glslVersion:kr,side:Fe,uniforms:{uTex:{value:C?r:o}},defines:C?{WOOD:1}:{},vertexShader:`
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
      }`});{let C=h(!1),z=h(!0),D=new bs(-1,1,1,-1,.1,200),L=n.getClearColor(new fe),N=n.getClearAlpha(),H=n.autoClear;n.setClearColor(0,0),n.autoClear=!1,n.setRenderTarget(c),n.clear();let w=new Vs;s.forEach((S,R)=>{let W=l[R];w.clear();for(let[A,O]of[[S.geometries.leaf,C],[S.geometries.wood,z]]){let q=new he(A,O);q.frustumCulled=!1,w.add(q)}D.left=-W.x,D.right=W.x,D.top=W.y,D.bottom=-W.y,D.updateProjectionMatrix();for(let A=0;A<vu;A++){let O=A/vu*Math.PI*2;D.position.set(Math.sin(O)*Math.cos(Qr)*80,Math.sin(Qr)*80+W.z,Math.cos(O)*Math.cos(Qr)*80),D.lookAt(0,W.z,0),D.updateMatrixWorld(),c.viewport.set(A*yu,R*_u,yu,_u),c.scissor.copy(c.viewport),c.scissorTest=!0,n.setRenderTarget(c),n.render(w,D)}}),c.scissorTest=!1,n.setRenderTarget(null),n.setClearColor(L,N),n.autoClear=H,C.dispose(),z.dispose();for(let S of s)for(let R of["leaf","wood","caster","silhouette"])S.geometries[R].dispose()}let d={value:new we(0,0,0,0)},u=new Pe;u.setAttribute("position",new pe([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),u.setIndex([0,1,2,0,2,3]);let p=Ue({uniforms:{...a,uAlb:{value:c.textures[0]},uNor:{value:c.textures[1]},uFrame:{value:l},uNear:d},vs:bd+`
      attribute vec4 iA, iB; uniform vec3 uFrame[10]; uniform vec4 uNear;
      varying vec2 vUv, vRot; varying vec3 vCA, vCB; varying float vHz, vTop;
      void main(){
        vec3 base = (modelMatrix * vec4(iA.xyz, 1.)).xyz;
        int p = int(iB.z); float rnd = fract(iB.z);
        vec3 f = uFrame[p];
        vec2 to = cameraPosition.xz - base.xz;
        vec3 q = base - uNear.xyz; q.y *= .3;
        if (iA.w < .01 || length(q) < uNear.w) { gl_Position = vec4(0., 0., -9., 1.); return; }
        vec2 d = normalize(to);
        float wide = fract(rnd * 7.31) * .24 + .88;
        // the photograph taken from nearest to where we stand
        float head = atan(d.x, d.y) - iB.x;
        float view = mod(floor(head / 6.28318 * 8. + .5), 8.);
        vec3 right = vec3(d.y, 0., -d.x);
        vW = base + right * position.x * f.x * iA.w * wide + vec3(0., (position.y * f.y + f.z) * iA.w, 0.);
        vN = vec3(d.x, 0., d.y);
        vUv = vec2((view + (position.x * .5 + .5) * .97 + .015) / 8., (float(p) + (position.y * .5 + .5) * .98 + .01) / 10.);
        vRot = vec2(cos(iB.x), sin(iB.x));
        vHz = iB.w; vTop = position.y * .5 + .5;
        leafColours(p, iB.y, rnd, base.xz, vCA, vCB);
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
      }`,fs:Sd+`
      uniform sampler2D uAlb, uNor;
      varying vec2 vUv, vRot; varying vec3 vCA, vCB; varying float vHz, vTop;
      void main(){
        vec4 t = texture(uAlb, vUv);
        float lod = max(0., log2(max(length(dFdx(vUv) * vec2(1024., 1920.)), length(dFdy(vUv) * vec2(1024., 1920.))))) ;
        if (t.a * (1. + lod * .28) < .45) discard;
        t.rgb /= max(t.a, .05);
        vec3 nt = texture(uNor, vUv).rgb / max(t.a, .05) * 2. - 1.;
        vec3 n = normalize(vec3(nt.x * vRot.x + nt.z * vRot.y, nt.y, nt.z * vRot.x - nt.x * vRot.y));
        vec3 leaf = mix(vCA, vCB, t.g) * t.r * 2.;
        vec3 c = mix(leaf, vec3(.1, .075, .052) * t.r * 2., t.b);
        vec3 o = leafLight(c, n, clamp(t.r * 1.6, .25, 1.), 1. - t.b, horizonVis(vHz));
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),g=Ue({side:Fe,uniforms:{...a,uTex:{value:o}},vs:bd+`
      attribute vec4 aData, iT; attribute vec3 aColor;
      varying vec2 vUv; varying vec4 vD; varying vec3 vCA, vCB, vJ; varying float vHz;
      void main(){
        vUv = uv; vD = aData; vJ = aColor; vHz = iT.w;
        mat4 m = modelMatrix * instanceMatrix;
        vec3 w = (m * vec4(position, 1.)).xyz;
        float ph = iT.z * 40. + w.x * .13 + w.z * .17;
        float h = position.y * .06;
        w.x += (sin(uTime * 1.12 + ph) * .5 + sin(uTime * 2.37 + ph * 1.7) * .25) * h * h * .22 + sin(uTime * 5.1 + ph + w.y * 3.) * aData.y * (1. - aData.w) * .03;
        vW = w; vN = normalize(mat3(m) * normal);
        leafColours(int(iT.x), iT.y, iT.z, vec2(m[3].x, m[3].z), vCA, vCB);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.);
      }`,fs:Sd+`
      uniform sampler2D uTex;
      varying vec2 vUv; varying vec4 vD; varying vec3 vCA, vCB, vJ; varying float vHz;
      void main(){
        vec4 t = texture(uTex, vUv);
        if (t.a < .45) discard;
        vec3 leaf = mix(vCA, vCB, clamp(t.g + vJ.x * .2, 0., 1.)) * (t.r * 1.55 + .14 + vJ.y * .07);
        vec3 c = mix(leaf, vec3(.075, .05, .03) * (t.r * 1.4 + .2), step(.5, t.b));
        c = mix(c, vJ * (t.r * .9 + .45), vD.w);
        c *= mix(.5, 1., vD.x);
        vec3 o = leafLight(c, normalize(vN), vD.x, vD.z * (1. - vD.w), horizonVis(vHz));
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),y=90,m=260,f=(C,z,D,L,N)=>{let H=new Pe;for(let[S,R]of Object.entries(C.attributes))H.setAttribute(S,R);H.setIndex(C.index),N&&H.setAttribute("iT",new _n(new Float32Array(D*4),4));let w=new Ji(H,z,D);return w.count=0,w.frustumCulled=!1,w.matrixAutoUpdate=!1,L&&(w.castShadow=!0,w.layers.set(jr)),t.add(w),w},x=new vs,E=s.map(C=>({mid:f(C.geometries.mid,g,y,!1,!0),cast:f(C.geometries.casterFar,x,y,!0),coarse:f(C.geometries.casterCoarse,x,m,!0)})),b=new Map,T=new it(1e9,0,1e9),_=!1,v=0,M=new le,P=new je,I=new it,U=new it,F=new it(0,1,0);function B(C,z,D,L,N,H,w,S,R,W,A,O){if(P.setFromAxisAngle(F,H),I.set(D,L,N),U.set(w,S,w),M.compose(I,P,U).toArray(C.instanceMatrix.array,z*16),R!==void 0){let q=C.geometry.attributes.iT.array;q[z*4]=R,q[z*4+1]=W,q[z*4+2]=A,q[z*4+3]=O}}return{material:p,protos:s,settings:{near:62,cast:170},add(C){let z=C.trees.data,D=Sl(C),L=z.length/8,N=new Float32Array(L*4),H=new Float32Array(L*4),w=0,S=1e9,R=-1e9;for(let O of C.trees.cells)for(let q=0;q<5;q++){let[k,V]=yd[q],X=O.ranges[q*2],J=O.ranges[q*2+1];for(let j=X;j<X+J;j++){let et=j*8,rt=z[et+3];if(rt<.01)continue;let at=z[et],gt=z[et+2],K=z[et+6],Q=C.z0+gt,st=k+(K*91.73%1<V?1:0),lt=at-i.track.X(Q),ft=Math.abs(lt),vt=Math.min(z[et+1]+.1,D(lt,gt))-.12-(ft>300?.35*rt:0);ft<16&&vt+s[st].height*rt>i.track.Y(Q)-1&&(rt=Math.min(rt,Math.max(.34,(ft-3.9)/(s[st].radius*1.08))));let xt=w++;N[xt*4]=at,N[xt*4+1]=vt,N[xt*4+2]=gt,N[xt*4+3]=rt,H[xt*4]=z[et+4]%(Math.PI*2),H[xt*4+1]=z[et+5],H[xt*4+2]=st+K*17.31%1*.985,H[xt*4+3]=z[et+7],vt<S&&(S=vt),vt>R&&(R=vt)}}for(let O=w-1;O>0;O--){let q=(Math.imul(O,48271)>>>0)%(O+1);for(let k=0;k<4;k++){let V=N[O*4+k];N[O*4+k]=N[q*4+k],N[q*4+k]=V,V=H[O*4+k],H[O*4+k]=H[q*4+k],H[q*4+k]=V}}let W=new vi;W.setAttribute("position",u.attributes.position),W.setIndex(u.index),W.setAttribute("iA",new _n(N.slice(0,w*4),4)),W.setAttribute("iB",new _n(H.slice(0,w*4),4)),W.instanceCount=w;let A=new he(W,p);A.frustumCulled=!1,A.matrixAutoUpdate=!1,A.renderOrder=4,e.anchor(A,C.z0),t.add(A),b.set(C.index,{mesh:A,n:w,z0:C.z0,A:W.attributes.iA.array,B:W.attributes.iB.array}),_=!0},remove(C){let z=b.get(C);z&&(e.release(z.mesh),t.remove(z.mesh),z.mesh.geometry.dispose(),b.delete(C),_=!0)},crowd(C,z,D,L){let N=0;for(let H of b.values())if(!(H.z0>z||H.z0+200<C))for(let w=0;w<H.n;w++){if(H.B[w*4+2]>=8)continue;let S=H.A[w*4+2]+H.z0;if(S<C||S>z)continue;let R=H.A[w*4]-i.track.X(S);R>D&&R<L&&N++}return N},update(C,z,D,L,N){let H=D.matrixWorld.elements[10]<0?1:-1;for(let X of b.values()){let J=(X.z0+100-C.z)*1,j=-D.matrixWorld.elements[10],et=-D.matrixWorld.elements[8],rt=J*j+Math.abs(et)*2400<-240;X.mesh.visible=!rt;let at=Math.abs(J);X.mesh.geometry.instanceCount=Math.floor(X.n*(at>1500?.55:at>900?.8:1)*this.density)}if(!N&&!_&&v===L&&T.distanceToSquared(C)<64)return;_=!1,v=L,T.copy(C);let w=this.settings.near,S=this.settings.cast,R=s.map(()=>[0,0]),W=w,A=C.x,O=C.y,q=C.z,k=z.x,V=z.z;for(let X of b.values()){let J=Math.max(X.z0-q,q-X.z0-200,0),j=Math.max(X.z0-V,V-X.z0-200,0);if(J>w&&j>S)continue;let{A:et,B:rt,n:at}=X;for(let gt=0;gt<at;gt++){let K=gt*4,Q=et[K],st=et[K+2]+X.z0,lt=Q-A,ft=st-q,vt=(et[K+1]-O)*.3,xt=lt*lt+ft*ft+vt*vt,nt=rt[K+2]|0,$=rt[K+2]-nt,Pt=$*7.31%1*.24+.88;if(xt<w*w){let pt=R[nt][0];if(pt<y){let tt=E[nt];B(tt.mid,pt,Q,et[K+1],st-L,rt[K],et[K+3]*Pt,et[K+3],nt,rt[K+1],$,rt[K+3]),B(tt.cast,pt,Q,et[K+1],st-L,rt[K],et[K+3]*Pt,et[K+3]),R[nt][0]++;continue}}let St=Q-k,Mt=st-V;St*St+Mt*Mt<S*S&&R[nt][1]<m&&(nt<8||St*St+Mt*Mt<6400)&&B(E[nt].coarse,R[nt][1]++,Q,et[K+1],st-L,rt[K],et[K+3]*Pt,et[K+3])}}E.forEach((X,J)=>{X.mid.count=X.cast.count=R[J][0],X.coarse.count=R[J][1];for(let j of[X.mid,X.cast,X.coarse])j.visible=j.count>0,j.instanceMatrix.needsUpdate=!0;X.mid.geometry.attributes.iT.needsUpdate=!0}),d.value.set(A,O,q-L,W)},density:1}}var Li=1024,so=(n,t,e,i,s=3)=>[(n+s)/Li,(t+s)/Li,(n+e-s)/Li,(t+i-s)/Li],bu={ear:[0,1,2,3].map(n=>so(n*128,0,128,512)),seed:[0,1,2,3].map(n=>so(512+n*128,0,128,256)),flower:[0,1,2,3].map(n=>so(512+n*128,256,128,128,4)),solid:so(528,400,96,96,8),plume:so(640,384,128,128,3),wheatCard:so(0,512,1024,256,2),grassCard:so(0,768,1024,256,2)},ny=[...[0,1,2,3].map(n=>({x:n*128,y:0,w:128,h:512})),...[0,1,2,3].map(n=>({x:512+n*128,y:0,w:128,h:256})),...[0,1,2,3].map(n=>({x:512+n*128,y:256,w:128,h:128})),{x:512,y:384,w:128,h:128},{x:640,y:384,w:128,h:128},{x:768,y:384,w:256,h:128},{x:0,y:512,w:1024,h:256},{x:0,y:768,w:1024,h:256}];function Ni(n,t,e,i,s,o,r){n.strokeStyle=r,n.lineWidth=o,n.beginPath(),n.moveTo(t,e),n.lineTo(i,s),n.stroke()}function Zo(n,t,e,i,s,o,r,a,l){n.strokeStyle=l,n.lineWidth=a,n.beginPath(),n.moveTo(t,e),n.quadraticCurveTo(i,s,o,r),n.stroke()}function Cs(n,t,e,i,s,o,r,a=1){n.save(),n.translate(t,e),n.rotate(i);let l=n.createLinearGradient(-o/2,0,o/2,0);l.addColorStop(0,ge(r*.62,a)),l.addColorStop(.45,ge(Math.min(1,r*1.12),a)),l.addColorStop(1,ge(r*.74,a)),n.fillStyle=l,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(o*.72,-s*.42,0,-s),n.quadraticCurveTo(-o*.72,-s*.42,0,0),n.fill(),n.restore()}function iy(n,t,e){n.lineCap="round";let i=64,s=e===2?.45:e===3?.78:1,o=215+e%2*22;Ni(n,i,512,i,480,7,ge(.55,.35));let r=e%2?11:13,a=(488-o)/r,l=(t()-.5)*12;for(let c=0;c<r;c++){let h=c/r,d=480-c*a,u=c%2?1:-1,p=i+u*11+l*Math.sin(h*3.14);for(let g=0;g<2;g++){let y=(150+t()*120)*s,m=p+u*(6+t()*34)*(1-h*.5)+(g-.5)*12,f=Math.max(6,d-42-y);Zo(n,p+u*8,d-36,p+u*(22+t()*12),d-42-y*.45,Math.max(6,Math.min(122,m)),f,2.1,ge(.66+t()*.3,.8))}}for(let c=0;c<r;c++){let h=c/r,d=484-c*a,u=c%2?1:-1,p=i+u*8+l*Math.sin(h*3.14),g=(.72+.42*Math.sin(Math.PI*(.12+h*.78)))*(.92+t()*.16);Cs(n,p-u*3,d+2,u*.1,50*g,25*g,.42+t()*.18),Cs(n,p+u*6,d,u*(.36+t()*.14),52*g,27*g,.66+t()*.3)}Cs(n,i+l*.2,o+26,0,46,20,.8)}function sy(n,t,e){n.lineCap="round";let i=64;if(Ni(n,i,256,i,200,4.5,ge(.55,.2)),e===0)for(let s=0;s<520;s++){let o=t(),r=204-o*178,a=17*Math.sin(Math.PI*Math.min(.97,o*.9+.06)),l=i+(t()-.5)*a*1.5,c=-Math.PI/2+(t()-.5)*1.5;Ni(n,l,r,l+Math.cos(c)*11,r+Math.sin(c)*11,2.4,ge(.45+t()*.55,1))}else if(e===1){Ni(n,i,200,i+3,34,3,ge(.5,.4));for(let s=0;s<17;s++){let o=196-s*9.6,r=s%2?1:-1,a=52*(1-s/22)*(.7+t()*.5),l=i+r*a,c=o-22-t()*24;Zo(n,i,o,i+r*a*.4,o-28,l,c,1.8,ge(.6,.6));for(let h=0;h<8;h++){let d=.35+h/8*.65;Cs(n,i+(l-i)*d+(t()-.5)*8,o+(c-o)*d-Math.sin(d*3.1)*8,(t()-.5)*1.6,11+t()*5,5.5,.6+t()*.4)}}}else if(e===2){Ni(n,i,200,i-2,22,3,ge(.52,.4));for(let s=0;s<19;s++){let o=204-s*9.4,r=s%2?1:-1;Cs(n,i-1,o,r*(.34+t()*.2),30-s*.5,9.5,.55+t()*.45),Ni(n,i+r*9,o-20,i+r*15,o-40,1.4,ge(.75,.8))}}else{Ni(n,i,200,i,90,3.4,ge(.5,.3));for(let s=0;s<90;s++){let o=t(),r=176-o*130,a=26+t()*40*(1-o*.5),l=i+10+t()*40*(.3+o),c=r+(t()-.62)*a;Zo(n,i+(t()-.5)*5,r,i+20,r-a*.5,Math.min(122,l),c,1.7,ge(.5+t()*.5,1)),Cs(n,Math.min(120,l),c,1.9+t(),9,3.5,.6+t()*.4)}}}function Mu(n,t,e,i,s,o=0){n.save(),n.translate(64,64),n.rotate(t);let r=n.createLinearGradient(o,0,e,0);r.addColorStop(0,ge(s*.7,1)),r.addColorStop(.5,ge(s,1)),r.addColorStop(1,ge(Math.min(1,s*1.08),1)),n.fillStyle=r,n.beginPath(),n.moveTo(o,0),n.bezierCurveTo(e*.35,-i,e*1.02,-i*.72,e,0),n.bezierCurveTo(e*1.02,i*.72,e*.35,i,o,0),n.fill(),n.restore()}function Yo(n,t,e,i,s){n.fillStyle=s,n.beginPath(),n.arc(t,e,i,0,6.2832),n.fill()}function oy(n,t,e){if(e===0){for(let i=0;i<19;i++)Mu(n,i/19*6.283+t()*.15,50+t()*9,8.5,.8+t()*.2,9);Yo(n,64,64,16,ge(.7,0,1));for(let i=0;i<40;i++)Yo(n,64+(t()-.5)*24,64+(t()-.5)*24,2.2,ge(.55+t()*.45,0,1))}else if(e===1){for(let i=0;i<5;i++)Mu(n,i/5*6.283,56,31,.76+t()*.24);Yo(n,64,64,11,ge(.55,0,1))}else if(e===2){for(let i=0;i<4;i++)Mu(n,i/4*6.283+i%2*.15,55-i%2*6,46,.66+i%2*.3);Yo(n,64,64,13,ge(.12,.2,0));for(let i=0;i<24;i++){let s=t()*6.283;Yo(n,64+Math.cos(s)*17,64+Math.sin(s)*17,2.4,ge(.1,.2,0))}}else{for(let i=0;i<150;i++){let s=t()*6.283,o=20+t()*36;Ni(n,64+Math.cos(s)*8,64+Math.sin(s)*8,64+Math.cos(s)*o,64+Math.sin(s)*o,3,ge(.55+t()*.45,1))}Yo(n,64,64,15,ge(.62,1,0))}}function ry(n,t){n.lineCap="round";let e=[];for(let i=0;i<230;i++){let s=14+t()*996,o=Math.min(1,Math.min(s,1024-s)/110);e.push({x:s,h:(118+t()*118)*(.62+.38*o),lean:(t()-.5)*34,depth:t()})}e.sort((i,s)=>i.depth-s.depth);for(let i of e){let s=.36+i.depth*.5,o=i.x+i.lean,r=256-i.h;Zo(n,i.x,258,i.x+i.lean*.15,256-i.h*.55,o,r,3.4,ge(s*.9,0)),t()<.55&&Zo(n,i.x,256-i.h*.25,i.x+(t()-.5)*50,256-i.h*.5,i.x+(t()-.5)*78,256-i.h*.36,3.2,ge(s*.7,0));let a=i.lean>=0?1:-1,l=.35+t()*1.5,c=o,h=r;for(let d=0;d<6;d++){let u=-Math.PI/2+a*l*(d/6);c+=Math.cos(u)*5.2,h+=Math.sin(u)*5.2,Cs(n,c,h+5,u+Math.PI/2+(d%2?.45:-.45),13,7.5,Math.min(1,s+.16+t()*.2)),Ni(n,c,h,c+Math.cos(u+(t()-.5)*.9)*17,h+Math.sin(u+(t()-.5)*.9)*17,1.3,ge(Math.min(1,s+.24),.75))}}for(let i=0;i<520;i++){let s=6+t()*1012,o=24+t()*82*Math.min(1,Math.min(s,1024-s)/90);Ni(n,s,258,s+(t()-.5)*26,256-o,3.6,ge(.18+t()*.3,0))}}function ay(n,t){n.lineCap="round";let e=[];for(let i=0;i<640;i++){let s=Math.floor(t()*11),o=50+s*92+(t()-.5)*110,r=Math.min(1,Math.max(.15,Math.min(o,1024-o)/100));e.push({x:Math.max(4,Math.min(1020,o)),h:(46+Math.pow(t(),1.4)*165*(.55+.45*Math.sin(s*2.3)**2))*r,lean:(t()-.5)*100,depth:t()})}e.sort((i,s)=>i.depth-s.depth);for(let i of e){let s=Math.max(3,Math.min(1021,i.x+i.lean)),o=256-i.h;if(Zo(n,i.x,258,i.x+i.lean*.18,256-i.h*.72,s,o,2.2+i.depth*2.2,ge(.3+i.depth*.55+t()*.12,0)),t()<.07)for(let r=0;r<10;r++)Cs(n,s+(t()-.5)*7,o-r*3+12,(t()-.5)*1.5,9,4,.7+t()*.3)}}function Td(){let{ctx:n}=xl(Li,Li),t=(i,s,o,r,a,l)=>{n.save(),n.beginPath(),n.rect(i,s,o,r),n.clip(),n.translate(i,s),l(In(a)),n.restore()};for(let i=0;i<4;i++)t(i*128,0,128,512,500+i,s=>iy(n,s,i));for(let i=0;i<4;i++)t(512+i*128,0,128,256,600+i,s=>sy(n,s,i));for(let i=0;i<4;i++)t(512+i*128,256,128,128,700+i,s=>oy(n,s,i));t(512,384,128,128,1,()=>{n.fillStyle=ge(.8,0,0),n.fillRect(0,0,128,128)}),t(0,512,1024,256,811,i=>ry(n,i)),t(0,768,1024,256,913,i=>ay(n,i));let e=vl(n,Li,Li);return Zr(e,Li,Li,ny,{levels:7,cutoff:.4,anisotropy:4})}var Di=6,Su=Ii+1,Eu=to;function wd(n){let t=(f,x,E,b)=>{let T=new Ei(new f(Su*Eu*Di*x),Su,Eu,Di);return T.format=E,T.type=b,T.minFilter=T.magFilter=en,T.generateMipmaps=!1,T.unpackAlignment=1,T.needsUpdate=!0,T},e=t(Float32Array,1,Bo,zn),i=t(Uint8Array,4,nn,qe),s=t(Uint8Array,4,nn,qe),o=new Array(Di).fill(-1e9),r={value:new Float32Array(Di).fill(-1e9)},a=Td(),l=f=>`vec4(${f.map(x=>x.toFixed(5)).join(", ")})`,c=new Pe,h=[],d=[];for(let f=0;f<2;f++){for(let[E,b]of[[-1,0],[1,0],[1,1],[-1,1]])h.push(E,b,f);let x=f*4;d.push(x,x+1,x+2,x,x+2,x+3)}c.setAttribute("position",new pe(h,3)),c.setIndex(d);let u={uH:{value:e},uC:{value:i},uT:{value:s},uOwner:r,uTex:{value:a},uTrueZ:{value:0},uOrigin:{value:0}},p=[];function g(f,x,E,b,T){let _={...u,uGrid:{value:new we},uCell:{value:x},uReach:{value:new we(E,b,T,0)}},v=Ue({side:Fe,uniforms:_,defines:{N:f},vs:`
        uniform highp sampler2DArray uH, uC, uT; uniform float uOwner[${Di}], uCell, uOrigin; uniform vec4 uGrid, uReach;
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
          int layer = int(mod(uGrid.w + ci, ${Di}.));
          if (abs(uOwner[layer] - (uGrid.w + ci)) > .5) return;
          float col = d + 128.;
          ivec2 p = ivec2(col, row); vec2 f = vec2(col, row) - vec2(p);
          float a = texelFetch(uH, ivec3(p, layer), 0).r, b = texelFetch(uH, ivec3(p + ivec2(1, 0), layer), 0).r;
          float c = texelFetch(uH, ivec3(p + ivec2(0, 1), layer), 0).r, e = texelFetch(uH, ivec3(p + ivec2(1, 1), layer), 0).r;
          float y = mix(mix(a, b, f.x), mix(c, e, f.x), f.y);
          float X = mix(texelFetch(uH, ivec3(${Ii}, p.y, layer), 0).r, texelFetch(uH, ivec3(${Ii}, p.y + 1, layer), 0).r, f.y);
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
          if (!wheat && abs(d) > 13. && cameraPosition.y - y > 5. + r1 * 3.) return;       // turf seen from the air is the ground's own texture
          float kind = floor(crop.b * 255. / 40. + .5);
          float s = uReach.z;
          float tall, wide;
          vec4 rc;
          if (wheat) { tall = (.86 + r1 * .3) ; wide = s * 1.15; rc = ${l(bu.wheatCard)}; }
          else {
            float verge = smoothstep(16., 4., abs(d));
            tall = mix(.22, .62, verge) * (.6 + r1 * .9) * (kind == 4. ? 1.35 : 1.) + .06; wide = s * (.75 + r2 * .4); rc = ${l(bu.grassCard)};
          }
          tall *= mix(.7, 1., fade);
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
          float hz = horizonVis(vHz);
          vec3 n = normalize(vec3(SUNF.x * .55, 1., SUNF.y * .55));
          float sh = hz > .004 ? hz * shadowAt(vW, n) : 0.;
          vec3 rd = normalize(vW - cameraPosition);
          vec3 o = c * (uSunC * sh / PI_ * (.34 + .34 * y) + amb(vec3(0., 1., 0.)) * uFill * mix(.45, 1., y));
          o += c * uSunC * sh * pow(max(dot(rd, uSunDir), 0.), 4.) * y * .5 * uSunVis;
          gl_FragColor = vec4(fogged(o), 1.);
          /*OUT*/
        }`}),M=new vi;M.setAttribute("position",c.attributes.position),M.setIndex(c.index),M.instanceCount=f*f;let P=new he(M,v);P.frustumCulled=!1,P.renderOrder=3,n.add(P),p.push({mesh:P,u:_,cells:f,cell:x,r1:b})}let y=new Map,m=(f,x,E,b)=>{f.image.data.set(E,x*Su*Eu*b),f.addLayerUpdate(x),f.needsUpdate=!0};return{rings:p,build(f){for(let x of p)n.remove(x.mesh),x.mesh.geometry.dispose(),x.mesh.material.dispose();p.length=0,f===0?g(56,1.15,0,34,1.5):f===1?(g(64,.55,0,19,.95),g(64,1.5,17,52,2)):(g(84,.5,0,23,.9),g(84,1.35,21,62,1.8),g(64,3.2,58,112,4))},add(f){y.set(f.index,f.grass)},remove(f){y.delete(f);for(let x=0;x<Di;x++)o[x]===f&&(o[x]=r.value[x]=-1e9)},update(f,x,E,b,T){let _=Math.floor(f.z/200);for(let F=_-1;F<=_+1;F++){let B=(F%Di+Di)%Di,C=y.get(F);o[B]===F||!C||(m(e,B,C.h,1),m(i,B,C.crop,4),m(s,B,C.tint,4),o[B]=r.value[B]=F)}u.uOrigin.value=E;let v=x.matrixWorld.elements,M=Math.hypot(v[8],v[10])||1,P=-v[8]/M,I=-v[10]/M,U=f.x-b;for(let F of p){if(F.mesh.visible=T,!T)continue;let B=F.cells*F.cell/2,C=Math.max(0,B-3)*.86,z=Math.floor((U+P*C-B)/F.cell),D=_-1,L=D*200,N=Math.floor((f.z+I*C-B)/F.cell),H=N*F.cell-L;F.u.uGrid.value.set(z,0,0,D),F.u.uGrid.value.y=N%4096,F.u.uGrid.value.z=H-N%4096*F.cell}}}}var oo=8,cy=27,ly=24.5,Tu=.5,rs=3,Ui=5.05,El=2.5,Ad=11;function $o(n){let t=n.length,e=new Array(t);for(let i=0;i<t;i++){let s=n[Math.max(0,i-1)],o=n[Math.min(t-1,i+1)];e[i]=(o[1]-s[1])/(o[0]-s[0]||1),i>0&&i<t-1&&(n[i][1]-s[1])*(o[1]-n[i][1])<=0&&(e[i]=0)}return i=>{if(i<=n[0][0])return n[0][1];if(i>=n[t-1][0])return n[t-1][1];let s=0;for(;i>n[s+1][0];)s++;let o=n[s+1][0]-n[s][0],r=(i-n[s][0])/o,a=r*r,l=a*r;return(2*l-3*a+1)*n[s][1]+(l-2*a+r)*o*e[s]+(3*a-2*l)*n[s+1][1]+(l-a)*o*e[s+1]}}var hy=$o([[0,3.65],[.1,3.58],[.2,3.3],[.32,2.8],[.45,2.32],[.6,1.92],[.75,1.6],[.88,1.3],[.96,1.07],[1,.82]]),uy=$o([[0,0],[.1,.06],[.2,.28],[.31,.5],[.41,.42],[.52,.17],[.63,.035],[.72,0]]),fy=$o([[0,1.68],[.22,1.68],[.42,1.64],[.6,1.54],[.75,1.38],[.88,1.12],[.96,.78],[1,.4]]),dy=$o([[0,1.9],[.4,1.5],[.7,1.12],[1,.74]]),py=$o([[0,.27],[.6,.25],[.86,.3],[1,.52]]),my=$o([[0,3.4],[.4,2.7],[.7,2.35],[1,2.1]]),Au=44,ta=7,Kn=Au+ta*2+1;function gy(n){let t=fy(n),e=dy(n),i=hy(n),s=py(n),o=my(n),r=uy(n),a=[],l=c=>{let h=s+(e-s)*c,d=1-c;return[t*(1-.115*d**2.3),h]};for(let c=0;c<ta;c++)a.push(l(c/ta));for(let c=0;c<=Au;c++){let h=c/Au*Math.PI,d=Math.cos(h),u=Math.sin(h),p=t*Math.sign(d)*Math.abs(d)**(2/o),g=r*Math.exp(-((p/(.6*1.68))**4));a.push([p,e+(i-e)*Math.abs(u)**(2/o)+g*Math.min(1,u*3)])}for(let c=ta-1;c>=0;c--){let[h,d]=l(c/ta);a.push([-h,d])}return a}function wu(n,t){let e=[],i=[],s=[],o=n.map(([h,d,u=1])=>gy(d).map(([p,g])=>[p*u,1.9+(g-1.9)*u,h]));o.forEach((h,d)=>{let u=o[Math.max(0,d-1)],p=o[Math.min(o.length-1,d+1)];for(let g=0;g<Kn;g++){e.push(...h[g]);let y=h[Math.max(0,g-1)],m=h[Math.min(Kn-1,g+1)],f=m[0]-y[0],x=m[1]-y[1],E=p[g][0]-u[g][0],b=p[g][1]-u[g][1],T=p[g][2]-u[g][2],_=x*T,v=-f*T,M=f*b-x*E,P=Math.hypot(_,v,M)||1;s.push(-_/P,-v/P,-M/P)}});let r=Math.floor(Kn/2)*3+1;if((s[r]<0?-1:1)<0)for(let h=0;h<s.length;h++)s[h]=-s[h];let l=n[n.length-1][0]>n[0][0];for(let h=0;h<o.length-1;h++)for(let d=0;d<Kn-1;d++){let u=h*Kn+d,p=u+Kn,g=u+1,y=p+1;l?i.push(u,g,p,g,y,p):i.push(u,p,g,g,p,y)}if(t)for(let h of t){let d=h<0?0:o.length-1,u=e.length/3,p=o[d];p.forEach(g=>{e.push(...g),s.push(0,0,h)}),e.push(0,1.4*1,p[0][2]),s.push(0,0,h),d&&n[d][1]>.9&&(e[e.length-2]=.68);for(let g=0;g<Kn-1;g++)h<0?i.push(u+Kn,u+g+1,u+g):i.push(u+Kn,u+g,u+g+1);h<0?i.push(u+Kn,u,u+Kn-1):i.push(u+Kn,u+Kn-1,u)}let c=new Pe;return c.setAttribute("position",new pe(e,3)),c.setAttribute("normal",new pe(s,3)),c.setIndex(i),c.computeBoundingSphere(),c.computeBoundingBox(),c}var Oi=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.i=[]}face(t,e,i,s=0){let o=this.p.length/3;for(let p of t)this.p.push(...p),this.n.push(...e),this.c.push(...i),this.k.push(s);let r=t[1][0]-t[0][0],a=t[1][1]-t[0][1],l=t[1][2]-t[0][2],c=t[2][0]-t[0][0],h=t[2][1]-t[0][1],d=t[2][2]-t[0][2];(a*d-l*h)*e[0]+(l*c-r*d)*e[1]+(r*h-a*c)*e[2]>=0?this.i.push(o,o+1,o+2,o,o+2,o+3):this.i.push(o,o+2,o+1,o,o+3,o+2)}box(t,e,i,s,o,r,a,l=0){this.face([[t,o,i],[s,o,i],[s,o,r],[t,o,r]],[0,1,0],a,l),this.face([[t,e,i],[s,e,i],[s,e,r],[t,e,r]],[0,-1,0],a,l),this.face([[t,e,i],[t,o,i],[t,o,r],[t,e,r]],[-1,0,0],a,l),this.face([[s,e,i],[s,o,i],[s,o,r],[s,e,r]],[1,0,0],a,l),this.face([[t,e,i],[s,e,i],[s,o,i],[t,o,i]],[0,0,-1],a,l),this.face([[t,e,r],[s,e,r],[s,o,r],[t,o,r]],[0,0,1],a,l)}beam(t,e,i,s,o=0){let r=new it(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=new it().crossVectors(r,Math.abs(r.y)>.9?new it(1,0,0):new it(0,1,0)).normalize(),l=new it().crossVectors(r,a),c=(h,d,u)=>[h[0]+(a.x*d+l.x*u)*i,h[1]+(a.y*d+l.y*u)*i,h[2]+(a.z*d+l.z*u)*i];for(let[h,d,u]of[[1,0,a],[-1,0,a],[0,1,l],[0,-1,l]]){let p=h+d,g=h?[[h,-1],[h,1]]:[[-1,d],[1,d]];this.face([c(t,...g[0]),c(e,...g[0]),c(e,...g[1]),c(t,...g[1])],[u.x*p,u.y*p,u.z*p],s,o)}}soft(t,e,i,s,o,r,a,l,c=0,h=0){let d=this.p.length/3,u=4,p=Math.cos(h),g=Math.sin(h),y=[[0,1,2],[1,2,0],[2,0,1]],m=[s/2,o/2,r/2],f=d;for(let[x,E,b]of y)for(let T of[-1,1])for(let _=0;_<=u;_++)for(let v=0;v<=u;v++){let M=[0,0,0],P=(z,D)=>{let L=[-1,-.8,0,.8,1][z];return Math.abs(L)===1?L*D:Math.sign(L)*Math.max(0,D-a)};M[x]=T*m[x],M[E]=P(v,m[E]),M[b]=P(_,m[b]);let I=M.map((z,D)=>Math.max(-m[D]+a,Math.min(m[D]-a,z))),U=M.map((z,D)=>z-I[D]),F=Math.hypot(...U)||1,B=U.map(z=>z/F),C=I.map((z,D)=>z+B[D]*a);if(this.p.push(t+C[0],e+C[1]*p-C[2]*g,i+C[1]*g+C[2]*p),this.n.push(B[0],B[1]*p-B[2]*g,B[1]*g+B[2]*p),this.c.push(...l),this.k.push(c),v<u&&_<u){let z=f;T>0?this.i.push(z,z+1,z+u+2,z,z+u+2,z+u+1):this.i.push(z,z+u+2,z+1,z,z+u+1,z+u+2)}f++}}geometry(){let t=new Pe;return t.setAttribute("position",new pe(this.p,3)),t.setAttribute("normal",new pe(this.n,3)),t.setAttribute("aCol",new pe(this.c,3)),t.setAttribute("aKind",new pe(this.k,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}},ea=`
vec3 onboard(vec3 alb, vec3 n, float ao, float hz){
  float b = borePos(vW.z);
  float sh = (1. - b) * hz;
  sh = sh > .004 ? sh * shadowAt(vW, n) : 0.;
  vec3 c = alb * (uSunC * (max(dot(n, uLDir), 0.) * sh / PI_) + amb(n) * ao * (1. - b * .95));
  return c + alb * (boreSpill(vW.z) * .5 + vec3(.03, .028, .024)) * b;
}
`,xy=`
varying vec3 vP, vPn, vLv;
void main(){ vP = position; vPn = normal; place(position, normal); vLv = (cameraPosition - vW) * mat3(modelMatrix); }`,vy=ea+`
varying vec3 vP, vPn, vLv;
uniform float uEnd, uTail, uSeed, uHz, uBeam;     // uEnd 1: this car has a nose
float box(vec2 p, vec2 h, float r){ vec2 q = abs(p) - h + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float aa(float d){ float w = max(fwidth(d), 1e-4); return smoothstep(w, -w, d); }
void main(){
  vec3 n = normalize(vN), V = normalize(cameraPosition - vW);
  float x = vP.x, y = vP.y, z = vP.z, ax = abs(x);
  float nose = uEnd > .5 ? sat((z - ${El.toFixed(2)}) / ${Ad.toFixed(2)}) : 0.;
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
  float endZ = uEnd > .5 ? ${(El-1.9).toFixed(2)} : 9.9;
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
}`;function Rd(n,t){let e={uHz:{value:-1},uBeam:{value:0}},i=(L,N,H)=>Ue({uniforms:{...e,uEnd:{value:L},uTail:{value:N},uSeed:{value:H}},vs:xy,fs:vy}),s=[[-13.5,0,.985],[-13.42,0]];for(let L of[-9,-4,0,El])s.push([L,0]);for(let L=1;L<=46;L++){let N=L/46,H=1-(1-N)**1.35*1;s.push([El+Ad*H,H])}s.push([13.56,1,.97],[13.62,1,.9]);let o=wu(s,[-1,1]),r=wu([[-12.25,0,.985],[-12.17,0],[-6,0],[0,0],[6,0],[12.17,0],[12.25,0,.985]],[-1,1]),a=wu([[-.5,0,.93],[.5,0,.93]]),l=Ue({uniforms:e,vs:"attribute vec3 aCol; varying vec3 vC; void main(){ vC = aCol; place(position, normal); }",fs:ea+`varying vec3 vC; void main(){ vec3 n = normalize(vN); gl_FragColor = vec4(fogged(onboard(vC, n, 1., horizonVis(uHz))), 1.);
/*OUT*/
}`.replace("void main","uniform float uHz; void main")}),c=new Oi,h=[.3,.31,.33],d=[.05,.052,.058];for(let L of[-6.2,5.4])c.soft(0,3.68,L,1.7,.2,3.2,.09,[.42,.44,.47]);let u=c.geometry(),p=new Oi;for(let L of[-1,1])p.soft(L*1.12,3.86,0,.07,.62,5.2,.03,[.78,.8,.82]),p.beam([L*.42,3.75,-.9],[L*.42,3.92,-.9],.07,[.5,.2,.12]),p.beam([L*.42,3.75,.9],[L*.42,3.92,.9],.07,[.5,.2,.12]);p.box(-.55,3.9,-1,.55,3.97,1,h),p.beam([0,4,-.8],[0,4.5,.85],.045,d),p.beam([0,4.5,.85],[0,Ui-.06,-.25],.032,d),p.beam([-.62,Ui-.04,-.25],[.62,Ui-.04,-.25],.035,[.2,.2,.2]);for(let L of[-1,1])p.beam([L*.62,Ui-.04,-.25],[L*.86,Ui-.2,-.25],.025,[.2,.2,.2]);let g=p.geometry(),y=0,m=[];for(let L=0;L<oo;L++){let N=L===0||L===oo-1,H=N?cy:ly,w=new oi,S=new he(N?o:r,i(N?1:0,L===oo-1?1:0,L*1.37));L===oo-1&&(S.rotation.y=Math.PI),S.castShadow=!0,w.add(S);let R=[],W=(A,O,q,k)=>{let V=new he(A,O);V.position.z=q,k&&(V.rotation.y=Math.PI),V.castShadow=!0,w.add(V),R.push(V)};N||W(u,l,0),(L===1||L===oo-2)&&W(g,l,L===1?-.6:.6,L!==1),L>0&&W(a,f(),H/2+Tu/2),n.add(w),m.push({index:L,length:H,front:y,pivotFront:H/2-8.75,pivotRear:H/2+8.75,group:w,body:S,extras:R,position:new it,quaternion:new je,curvature:0}),y+=H+Tu}function f(){return f.m??=Ue({uniforms:e,vs:"varying vec3 vP; void main(){ vP = position; place(position, normal); }",fs:ea+`uniform float uHz; varying vec3 vP; void main(){ float r = .5 + .5 * cos(vP.z * 60.); gl_FragColor = vec4(fogged(onboard(vec3(.035, .037, .04) * (.5 + r), normalize(vN), .7, horizonVis(uHz))), 1.);
/*OUT*/
}`})}let x=y-Tu,E=new Qi(2,2),b=[],T=(L,N)=>Ue({transparent:!0,depthWrite:!1,depthTest:!0,blending:ts,uniforms:{uCol:{value:new it(...L)},uSize:{value:N},uAmt:e.uBeam,uDir:{value:new it(0,0,1)}},vs:`uniform float uSize; uniform vec3 uDir; varying vec2 vQ; varying float vF;
      void main(){ vec4 c = modelMatrix * vec4(0., 0., 0., 1.); vec3 to = normalize(cameraPosition - c.xyz); vF = smoothstep(.05, .9, dot(to, uDir));
        vec4 v = viewMatrix * vec4(c.xyz + to * .6, 1.); float s = uSize * (1. + min(-v.z, 400.) * .018); v.xy += position.xy * s; vQ = position.xy; vW = c.xyz; vN = vec3(0.); gl_Position = projectionMatrix * v; }`,fs:`uniform vec3 uCol; uniform float uAmt; varying vec2 vQ; varying float vF;
      void main(){ float r = length(vQ); float g = pow(max(1. - r, 0.), 3.) + exp(-r * r * 60.) * 2.2; gl_FragColor = vec4(uCol * g * vF * uAmt * .5, 1.); }`});for(let L of[-1,1]){let N=new he(E,T([1,.93,.8],1.5)),H=new he(E,T([1,.06,.03],.6));N.position.set(L*.95,1.5,10.3),H.position.set(L*.95,1.5,-10.3),N.renderOrder=H.renderOrder=20,m[0].group.add(N),m[oo-1].group.add(H),b.push([N,0,1],[H,oo-1,-1])}let _={},v={},M=new le,P=new je,I=new it,U=new it,F=new it,B=new it(0,1,0),C=new it(0,0,1);function z(L,N,H,w){let S=Math.min(1,H/30);for(let R of m){t.frameAt(L-R.front-R.pivotFront,_),t.frameAt(L-R.front-R.pivotRear,v),R.position.set((_.x+v.x)/2,(_.y+v.y)/2,(_.z+v.z)/2),F.set(_.x-v.x,_.y-v.y,_.z-v.z).normalize(),I.crossVectors(B,F).normalize(),U.crossVectors(F,I),R.quaternion.setFromRotationMatrix(M.makeBasis(I,U,F)),R.curvature=(_.curvature+v.curvature)/2;let W=R.index*2.37;P.setFromAxisAngle(C,S*.0016*Math.sin(N*1.9+W)-R.curvature*Math.min(H*H,3600)*.0045),R.quaternion.multiply(P),R.position.y+=S*.003*Math.sin(N*7.4+W),R.group.position.set(R.position.x,R.position.y,R.position.z-w),R.group.quaternion.copy(R.quaternion)}for(let[R,W,A]of b)R.material.uniforms.uDir.value.set(0,0,A).applyQuaternion(m[W].quaternion),R.visible=e.uBeam.value>.01}let D={};return{vehicles:m,length:x,shared:e,update:z,partMaterial:l,localToWorld(L,N,H,w,S=new it){let R=m[L];return S.set(N,H,w).applyQuaternion(R.quaternion).add(R.position)},pointAlong(L,N,H,w,S=new it){return t.frameAt(L-N,D),S.set(D.x+D.sx*H,D.y+w,D.z+D.sz*H)}}}var Jn=1.28,kn=1.56,Tl=2.95,zi=3.42,hn=-9.88,gn=9.88,Ko=1.04,sn=2.33,Cd=.33,ro=.335;var yy=ea+`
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
}`,_y=`attribute vec3 aCol; attribute float aKind; varying vec3 vC, vP; varying float vK; void main(){ vC = aCol; vK = aKind; place(position, normal); vP = position;
#ifdef USE_INSTANCING
vP = (instanceMatrix * vec4(position, 1.)).xyz;
#endif
}`;function Id(n){let t=n.vehicles[rs],e=document.createElement("canvas");e.width=1024,e.height=160;let i=new ji(e);i.colorSpace=Je;let s={uHz:n.shared.uHz,uLight:{value:.3},uScreen:{value:i}},o=Ue({side:Fe,uniforms:s,vs:_y,fs:yy}),r=new oi;r.visible=!1;let a=new Oi,l=[.5,.47,.42],c=[.56,.545,.51],h=[.3,.29,.28];a.face([[-kn,Jn,hn],[kn,Jn,hn],[kn,Jn,gn],[-kn,Jn,gn]],[0,1,0],[.1,.1,.1],6);let d=[hn],u=Math.ceil(hn/Ko+.5),p=Math.floor(gn/Ko-.5);for(let A of[-1,1]){let O=A*kn,q=A*1.655,k=[-A,0,0],V=(j,et,rt,at,gt=O,K=O)=>a.face([[gt,j,et],[K,rt,et],[K,rt,at],[gt,j,at]],k,l);a.face([[O,Jn,hn],[O,1.62,hn],[O,1.62,gn],[O,Jn,gn]],k,[.4,.36,.31]),V(1.62,hn,sn-.4,gn),V(sn+.4,hn,Tl,gn);let X=hn;for(let j=u;j<=p;j++){let et=j*Ko,rt=et-ro,at=et+ro;V(sn-.4,X,sn+.4,rt-.06),X=at+.06;let gt=.13,K=[],Q=[],st=(lt,ft,vt,xt)=>{for(let[nt,$,Pt]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let St=0;St<=3;St++){let Mt=(Pt+St/3)*Math.PI/2;xt.push([et+nt*(lt-vt)+Math.cos(Mt)*vt,sn+$*(ft-vt)+Math.sin(Mt)*vt])}};st(ro+.055,Cd+.06,gt+.04,K),st(ro-.02,Cd-.015,gt,Q);for(let lt=0;lt<K.length;lt++){let ft=(lt+1)%K.length,vt=(K[lt][0]+K[ft][0])/2-et,xt=(K[lt][1]+K[ft][1])/2-sn,nt=Math.hypot(vt,xt);a.face([[O,K[lt][1],K[lt][0]],[O,K[ft][1],K[ft][0]],[q,Q[ft][1],Q[ft][0]],[q,Q[lt][1],Q[lt][0]]],[-A*.5,-xt/nt*.8,-vt/nt*.8],c);let $=Mt=>{let pt=Math.abs(Mt[0]-et)/(ro+.06),tt=Math.abs(Mt[1]-sn)/.4,dt=Math.max(pt,tt)||1;return[et+(Mt[0]-et)/dt,sn+(Mt[1]-sn)/dt]},Pt=$(K[lt]),St=$(K[ft]);if(a.face([[O,K[lt][1],K[lt][0]],[O,K[ft][1],K[ft][0]],[O,St[1],St[0]],[O,Pt[1],Pt[0]]],k,l),Math.abs(Pt[0]-St[0])>1e-4&&Math.abs(Pt[1]-St[1])>1e-4){let Mt=et+Math.sign(Pt[0]+St[0]-2*et)*(ro+.06),pt=sn+Math.sign(Pt[1]+St[1]-2*sn)*.4;a.face([[O,Pt[1],Pt[0]],[O,St[1],St[0]],[O,pt,Mt],[O,pt,Mt]],k,l)}}a.box(Math.min(O,O-A*.05),sn-.43,rt,Math.max(O,O-A*.05),sn-.405,at,c),a.soft(O-A*.012,sn+.315,et,.02,.05,ro*1.8,.008,[.8,.78,.72])}V(sn-.4,X,sn+.4,gn),a.face([[O,Tl,hn],[O,zi+.2,hn],[O,zi+.2,gn],[O,Tl,gn]],k,l);let J=[[kn,Tl],[1.5,3.12],[1.3,3.27],[.95,3.36],[.5,zi],[0,zi+.015]];for(let j=0;j<J.length-1;j++){let[et,rt]=J[j],[at,gt]=J[j+1],K=Math.hypot(at-et,gt-rt);a.face([[A*et,rt,hn],[A*at,gt,hn],[A*at,gt,gn],[A*et,rt,gn]],[-A*(gt-rt)/K,-(et-at)/K,0],c)}a.box(Math.min(A*.86,A*.98),3.335,hn+.2,Math.max(A*.86,A*.98),3.35,gn-.2,c,2),a.box(Math.min(A*kn,A*1.06),2.86,hn,Math.max(A*kn,A*1.06),2.885,gn,[.5,.5,.5],4),a.box(Math.min(A*1.08,A*1.04),2.84,hn,Math.max(A*1.08,A*1.04),2.92,gn,[.6,.6,.62],4);for(let j=u;j<=p;j+=2)a.box(Math.min(A*kn,A*1.06),2.8,(j+.5)*Ko-.015,Math.max(A*kn,A*1.06),2.862,(j+.5)*Ko+.015,[.45,.45,.46],4);for(let[j,et]of[[-7.6,.52],[-4.1,.6],[1.2,.5],[3.4,.62],[6.1,.5]])a.soft(A*1.3,3,j*A,.36,.22,et,.05,A>0?[.3,.06,.05]:[.08,.1,.12])}for(let A of[-1,1]){let O=A<0?hn:gn,q=[0,0,-A];a.face([[-kn,Jn,O],[-.7,Jn,O],[-.7,zi,O],[-kn,zi,O]],q,l),a.face([[.16,Jn,O],[kn,Jn,O],[kn,zi,O],[.16,zi,O]],q,l),a.face([[-.7,3.2-.25,O],[.16,2.95,O],[.16,zi,O],[-.7,zi,O]],q,l),a.face([[-.7,Jn,O+A*.03],[.16,Jn,O+A*.03],[.16,2.95,O+A*.03],[-.7,2.95,O+A*.03]],q,[.33,.35,.38],4),a.face([[-.42,1.9,O+A*.02],[-.12,1.9,O+A*.02],[-.12,2.6,O+A*.02],[-.42,2.6,O+A*.02]],q,[.05,.06,.07],4),a.face([[-.55,2.98,O-A*.012],[.55,2.98,O-A*.012],[.55,3.15,O-A*.012],[-.55,3.15,O-A*.012]],q,[0,0,0],5)}let g=new he(a.geometry(),o);g.castShadow=!0,r.add(g);let y=new Oi;for(let A of[-1,1])y.face([[A*1.64,sn-.42,hn],[A*1.64,sn+.42,hn],[A*1.64,sn+.42,gn],[A*1.64,sn-.42,gn]],[-A,0,0],c);let m=new he(y.geometry(),Ue({side:Fe,transparent:!0,depthWrite:!1,blending:ts,uniforms:s,vs:"varying vec3 vP, vL; void main(){ vP = position; place(position, normal); vL = (vW - cameraPosition) * mat3(modelMatrix); }",fs:`uniform float uLight; varying vec3 vP, vL;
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
      }`}));m.renderOrder=30,r.add(m);let f=new Oi,x=[.035,.075,.2],E=[.8,.79,.75],b=[.16,.165,.18];f.soft(0,1.69,.02,.43,.16,.48,.06,x,1),f.soft(0,2.08,-.27,.43,.76,.13,.055,x,1,-.2),f.soft(0,2.42,-.35,.37,.2,.15,.055,x,1,-.2),f.soft(0,2.43,-.333,.3,.2,.145,.05,E,1,-.2);for(let A of[-.235,.235])f.soft(A,1.9,-.06,.05,.05,.4,.02,b,4);f.box(-.2,Jn,-.14,.2,1.6,.1,[.1,.105,.115]),f.soft(0,2.02,-.375,.36,.26,.02,.009,[.2,.2,.21],4,-.2);let T=[],_=[1.28,.8,.32,-.86,-1.3];for(let A=u;A<=p;A++)for(let O of _)T.push([O,A*Ko-.2]);let v=new Ji(f.geometry(),o,T.length),M=new le;T.forEach(([A,O],q)=>v.setMatrixAt(q,M.makeTranslation(A,0,O))),v.castShadow=!0,v.frustumCulled=!1,r.add(v);let P=new Oi,I=1.28,U=1.27;P.soft(I,1.985,U,.4,.02,.27,.009,[.34,.33,.32],4);for(let A of[-.17,.17])P.beam([I+A,1.975,U+.1],[I+A,1.87,U+.3],.008,[.4,.4,.4],4);P.box(I-.17,1.996,U-.1,I+.05,2.035,U+.07,[.02,.018,.018],4),P.box(I-.162,2.03,U-.092,I+.042,2.037,U+.062,[.3,.02,.015],0),P.box(I-.155,2.036,U-.085,I-.065,2.046,U+.055,[.82,.8,.74],0),P.soft(I-.11,2.048,U-.015,.022,.014,.022,.006,[.55,.03,.04]);for(let[A,O,q]of[[-.03,-.06,[.78,.5,.07]],[-.03,-.02,[.75,.22,.09]],[.015,-.05,[.1,.28,.05]],[.01,.02,[.45,.2,.07]],[-.035,.035,[.75,.3,.18]]])P.soft(I+A,2.045,U+O,.036,.022,.036,.009,q);P.beam([I-.16,2.048,U+.085],[I+.05,2.048,U+.075],.003,[.55,.36,.18]),P.beam([I-.16,2.048,U+.095],[I+.05,2.048,U+.083],.003,[.55,.36,.18]),P.soft(I+.125,2.08,U+.01,.062,.17,.062,.026,[.16,.3,.06],4),P.soft(I+.125,2.075,U+.01,.064,.085,.064,.027,[.7,.74,.55]),P.soft(I+.125,2.177,U+.01,.034,.026,.034,.01,[.8,.8,.78]);let F=new he(P.geometry(),o);F.castShadow=!0,r.add(F),t.group.add(r);let B=new oi;B.visible=!1;let C=document.createElement("canvas");C.width=1024,C.height=256;let z=new ji(C);z.colorSpace=Je;let D=new Oi,L=[.028,.03,.034],N=[.06,.063,.07];D.soft(0,2.06,5.95,2.3,.12,.7,.05,L,1),D.soft(0,2.2,5.86,1.14,.34,.09,.04,L,1,.3),D.soft(0,1.98,5.5,2.2,.06,.5,.025,N,0);for(let A of[-1,1])D.soft(A*1.08,1.98,4.7,.24,.4,1.3,.05,N);D.face([[-1.6,.6,5.72],[1.6,.6,5.72],[1.6,2.1,5.72],[-1.6,2.1,5.72]],[0,0,-1],[.07,.072,.08]),D.face([[-1.6,1,2],[1.6,1,2],[1.6,1,6],[-1.6,1,6]],[0,1,0],[.05,.05,.055]);for(let A of[-1,1])D.face([[A*1.6,.9,2],[A*1.6,.9,6.6],[A*1.6,2.02,6.6],[A*1.6,2.02,2]],[-A,0,0],[.09,.092,.1]);for(let[A,O]of[[-.86,[.5,.5,.52]],[.86,[.4,.05,.04]]])D.beam([A,1.98,5.5],[A,2.14,5.44],.012,[.5,.5,.5],4),D.soft(A,2.15,5.435,.11,.035,.035,.015,O,4);let H=[];for(let A=0;A<=24;A++){let O=A/24*Math.PI;H.push([Math.cos(O)*1.5,1.98+Math.sin(O)**.62*1.2,6.1-Math.sin(O)*1])}for(let A=0;A<24;A++)D.beam(H[A],H[A+1],.055,L);for(let A=0;A<24;A++){let O=H[A],q=H[A+1];D.face([O,q,[q[0]*1.45,q[1]+.5,q[2]-.5],[O[0]*1.45,O[1]+.5,O[2]-.5]],[0,-.5,-.8],[.1,.1,.11])}D.beam([-.2,2.2,7],[.75,2.36,6.8],.008,[.02,.02,.02]);let w=new he(D.geometry(),o);B.add(w);let S=new he(new Qi(1.06,.265),new vs({map:z,toneMapped:!1,side:Fe}));S.rotation.order="YXZ",S.rotation.set(-.3,Math.PI,0),S.position.set(0,2.215,5.79),B.add(S),n.vehicles[0].group.add(B);let R="",W="";return{group:r,desk:B,uniforms:s,sit(A){F.position.x=A>0?0:-2.58},show(A){r.visible=A==="seat",B.visible=A==="cab",t.body.layers[A==="seat"?"disable":"enable"](0),n.vehicles[0].body.layers[A==="cab"?"disable":"enable"](0);for(let O of t.extras)O.visible=A!=="seat"},sign(A){if(A===R)return;R=A;let O=e.getContext("2d");O.fillStyle="#0a0806",O.fillRect(0,0,1024,160),O.fillStyle="#ffb04a",O.font="600 92px system-ui, sans-serif",O.textAlign="center",O.textBaseline="middle",O.fillText(A,512,84,990),i.needsUpdate=!0},instruments({kmh:A,max:O,next:q,dist:k,clock:V}){let X=`${A}|${q}|${k}|${V}`;if(X===W)return;W=X;let J=C.getContext("2d");J.fillStyle="#06090d",J.fillRect(0,0,1024,256),J.strokeStyle="#1d2a36",J.lineWidth=4;for(let j of[8,352,696])J.strokeRect(j,8,320,240);J.textAlign="center",J.fillStyle="#e8f2fa",J.font="700 120px system-ui, sans-serif",J.fillText(A,512,150),J.font="500 30px system-ui, sans-serif",J.fillStyle="#7f95a8",J.fillText("km/h",512,190),J.fillStyle="#16222d",J.fillRect(372,212,280,14),J.fillStyle="#f0b04a",J.fillRect(372,212,280*Math.min(1,A/O),14),J.fillStyle="#7f95a8",J.fillText("NEXT",168,60),J.fillStyle="#ffce7a",J.font="600 42px system-ui, sans-serif",J.fillText(q,168,120,300),J.fillStyle="#e8f2fa",J.fillText(k,168,190),J.fillStyle="#7f95a8",J.font="500 30px system-ui, sans-serif",J.fillText("TIME",856,60),J.fillStyle="#e8f2fa",J.font="600 72px system-ui, sans-serif",J.fillText(V,856,150),J.fillStyle="#3ddc84",J.beginPath(),J.arc(790,208,10,0,7),J.fill(),J.font="500 26px system-ui, sans-serif",J.fillText("ATC",850,217),z.needsUpdate=!0}}}var on={ASHLAR:0,BRICK:1,SLATE:2,TILE:3,BALLAST:4,PAVING:5,PLASTER:6,TIMBER:7},Pd=[4,2,2,2,1,3,4,2];function Ld(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.clearRect(0,0,256,256);let i=In(911),s=(l,c,h,d,u)=>{e.save(),e.translate(l,c),e.rotate(d);let p=70+i()*38,g=38+i()*24;e.fillStyle=`hsl(${p} ${g}% ${u}%)`,e.beginPath(),e.moveTo(0,-h),e.quadraticCurveTo(h*.28,-h*.42,h*.86,-h*.3),e.quadraticCurveTo(h*.6,h*.2,h*.42,h*.5),e.quadraticCurveTo(h*.1,h*.42,0,h*.74),e.quadraticCurveTo(-h*.1,h*.42,-h*.42,h*.5),e.quadraticCurveTo(-h*.6,h*.2,-h*.86,-h*.3),e.quadraticCurveTo(-h*.28,-h*.42,0,-h),e.fill(),e.strokeStyle=`hsl(${p} ${g-8}% ${u+14}%)`,e.lineWidth=1,e.beginPath(),e.moveTo(0,h*.6),e.lineTo(0,-h*.75),e.stroke(),e.restore()},o=[],r=8;for(let l=0;l<r;l++){let c=-Math.PI/2+(l/(r-1)-.5)*4.3+(i()-.5)*.45,h=256*(.17+i()*.23),d=(i()-.5)*1.1,u=256/2+(i()-.5)*26,p=256*.57+(i()-.5)*26;e.strokeStyle="hsl(52 24% 12%)",e.lineWidth=2.6,e.beginPath(),e.moveTo(u,p);let g=7;for(let y=1;y<=g;y++){c+=d/g,u+=Math.cos(c)*h/g,p+=Math.sin(c)*h/g,e.lineTo(u,p);let m=(y%2?1:-1)*(6+i()*11);o.push([u-Math.sin(c)*m,p+Math.cos(c)*m,14.5-y/g*5+i()*5.5,c+Math.PI/2+(y%2?.75:-.75)]),i()<.45&&o.push([u+(i()-.5)*24,p+(i()-.5)*24,7+i()*7,i()*6.28])}e.stroke()}for(let l=0;l<o.length;l++){let[c,h,d,u]=o[l*37%o.length];s(c,h,d,u+(i()-.5)*.9,9+l/o.length*21+i()*7)}let a=new ji(t);return a.colorSpace=Je,a.anisotropy=4,a.premultiplyAlpha=!1,a}function wl(){let n=document.createElement("canvas");n.width=1024,n.height=192;let t=new ji(n);t.colorSpace=Je,t.anisotropy=8;function e(i){let s=n.getContext("2d",{willReadFrequently:!0});s.fillStyle="#e9e1c8",s.fillRect(0,0,1024,192),s.strokeStyle="#1f3a2c",s.lineWidth=14,s.strokeRect(13,13,998,166),s.lineWidth=3,s.strokeRect(30,30,964,132);let o=i.toUpperCase(),r=c=>`700 ${c}px "Gill Sans MT", "Gill Sans", "Trebuchet MS", Georgia, sans-serif`;s.font=r(100),s.font=r(Math.max(40,Math.min(104,Math.floor(100*900/s.measureText(o).width)))),s.fillStyle="#1d2f25",s.textAlign="center",s.textBaseline="middle",s.fillText(o,512,101);let a=s.createLinearGradient(0,110,0,192);a.addColorStop(0,"rgba(90,70,40,0)"),a.addColorStop(1,"rgba(90,70,40,0.3)"),s.fillStyle=a,s.fillRect(0,110,1024,82);let l=In(i.length*977+i.charCodeAt(0));for(let c=0;c<26;c++)s.fillStyle=`rgba(120,62,24,${.12+l()*.3})`,s.beginPath(),s.arc(l()*1024,l()<.5?l()*24:168+l()*24,1+l()*5,0,Math.PI*2),s.fill();t.needsUpdate=!0}return e("Thorncombe Junction"),{texture:t,draw:e}}var ct={PLASTER:0,BRICK:1,ASHLAR:2,SLATE:3,TILE:4,PAINT:5,GLASS:6,IRON:7,TIMBER:8,SLEEPER:9,RUST:10,LAMP:11,PAVING:12,WHITE:13,STONE:14,STRAW:15,SIGNAL:16,COPING:17,GRAVEL:18,LEAD:19},Is=n=>ye(n),rn=(n,t,e,i,s,o,r,a,l,c)=>({layer:n,tone:t,grain:e,joint:i,jointAmount:s,bump:o,ao:r,hue:a,weather:l,metres:c??Pd[n]}),as=on.PLASTER,Ru=[rn(as,.16,.14,9077364,0,.9,0,.1,.35),rn(on.BRICK,.34,.3,11049606,.85,1,.6,.55,.35),rn(on.ASHLAR,.28,.32,11181447,.8,1,.75,.45,.45),rn(on.SLATE,.3,.2,2303274,.75,1,.85,.35,.3),rn(on.TILE,.36,.28,4860958,.7,1,.8,.5,.5),rn(as,.05,.06,0,0,.2,0,0,.2),rn(as,0,0,0,0,.12,0,0,0),rn(as,.1,.12,0,0,.3,0,.1,.25),rn(on.TIMBER,.28,.4,1314828,.85,1,.6,.2,.35),rn(on.TIMBER,.12,.62,525829,.9,1.2,.7,.25,.5,1.3),rn(as,.35,.3,0,0,.6,0,.4,.5,1),rn(as,0,.05,0,0,0,0,0,0),rn(on.PAVING,.2,.32,4998716,.85,1,.5,.25,.45),rn(as,.05,.1,0,0,.2,0,0,.3),rn(on.BALLAST,.22,.4,0,0,.7,.25,.3,.3,.7),rn(on.TIMBER,.25,.55,5915418,.55,1.3,.55,.3,.35,.9),rn(as,0,0,0,0,0,0,0,0),rn(on.PAVING,.14,.34,5919560,.5,.8,.35,.2,.45,2.4),rn(on.BALLAST,.3,.3,2761756,.35,.8,.45,.3,.45,.7),rn(as,.2,.2,0,0,.4,0,.1,.4)],Ae=n=>`vec3(${ye(n).map(e=>e.toFixed(5)).join(", ")})`,Al=n=>n.map(t=>new it(...ye(t))),na=`
vec3 bumped(vec2 slope, float k){
  vec3 n = normalize(vN);
  bool flatN = abs(n.y) > .93;
  vec3 t = normalize(flatN ? vec3(1., 0., 0.) : vec3(n.z, 0., -n.x) + vec3(1e-5, 0., 0.));
  vec3 b = flatN ? vec3(0., 0., 1.) : cross(n, t);
  vec2 s = (slope - .5) * k * 4.;
  return normalize(n + t * s.x + b * s.y);
}
`;function Nd(n,t,e,i){let s={uA:{value:t.albedo},uB:{value:t.normal}},o=`uniform sampler2DArray uA, uB;
`,r={uK0:{value:Ru.map(_=>new we(_.layer,1/_.metres,_.tone,_.grain))},uK1:{value:Ru.map(_=>new we(...ye(_.joint),_.jointAmount))},uK2:{value:Ru.map(_=>new we(_.bump,_.ao,_.hue,_.weather))},uRender:{value:Al([14998731,14272416,13609844,13083281,11448988,15328990,12560780,14078146])},uBrick:{value:Al([10112820,9062965,11100220,8144438,9656639,10508869,8802362,10047544])},uRoof:{value:Al([9655358,8209974,5857387,10118472,5001820,7753797,6449010,8872274])},uDoor:{value:Al([2312759,7153185,2308702,14209728,3878952,2905425,5906219,1912870])}},a=_=>Ue({uniforms:{...s,...r},defines:_?{INST:1}:{},vs:`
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
      }`,fs:o+na+`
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
        else if (mode == 5) c = mix(c, ${Ae(9275776)}, smoothstep(.0, .4, fract(vDat.x * 7.7)) * .85);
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
      }`}),l=a(!1),c=a(!0),h=Ue({side:Fe,vs:`
      attribute vec3 aColor; attribute vec4 iData; varying vec2 vUv; varying vec3 vCol; varying vec4 vDat;
      void main(){ vUv = uv; vCol = aColor; vDat = iData; place(position, normal); }`,fs:`
      varying vec2 vUv; varying vec3 vCol; varying vec4 vDat;
      void main(){
        vec3 n = normalize(vN), V = normalize(cameraPosition - vW);
        float wound = texture(uNoise, vUv * vec2(1.7, .23) + vec2(vDat.x, vDat.x * 3.7)).b;
        float cl = texture(uNoise, vUv * vec2(.55, .4) + vec2(vDat.x * 5.1, vDat.x)).g;
        vec3 c = vCol * ((wound - .5) * 1.25 + 1.) * ((cl - .5) * .55 + 1.) * ((fract(vDat.x * 13.7) - .5) * .3 + 1.);
        float hz = horizonVis(vDat.y);
        vec3 o = lit(c, n, 1., hz, .05);
        float gr = 1. - abs(dot(n, V)); gr *= gr;
        o += c * uSunC * .2 * pow(max(dot(-V, uSunDir), 0.), 3.) * gr * hz * uSunVis * 1.9 + c * uBounce * 1.05 + c * uHorS * .09;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),d=Ue({vs:`
      attribute vec3 aColor; attribute vec4 iData; varying vec3 vCol; varying vec4 vDat;
      void main(){ vCol = aColor; vDat = iData; place(position, normal); }`,fs:`
      varying vec3 vCol; varying vec4 vDat;
      void main(){
        vec3 c = vCol * (fract(vDat.x * 17.3) * .5 + .72);
        vec3 o = lit(c, normalize(vN), 1., horizonVis(vDat.y), 0.) + c * (uBounce * .8 + uMid * .13);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),u=Ue({uniforms:s,vs:`
      attribute vec4 aStone; attribute vec3 aWall; varying vec2 vUv; varying vec4 vS; varying vec3 vWl;
      void main(){ vUv = uv; vS = aStone; vWl = aWall; place(position, normal); }`,fs:o+na+`
      varying vec2 vUv; varying vec4 vS; varying vec3 vWl;
      bool is(float k){ return abs(vWl.z - k) < .5; }
      void main(){
        bool reveal = is(5.), dressed = is(1.) || reveal, coping = is(2.), deck = is(3.), pitched = is(4.), rubble = is(7.);
        vec2 st = rubble ? vUv * .31 : deck ? vUv : pitched ? vUv * vec2(.074, .148) : (dressed || coping) ? vUv * .19 : vUv * .25;
        float layer = (deck || pitched || rubble) ? ${on.BALLAST}. : (dressed || coping) ? ${on.PAVING}. : ${on.ASHLAR}.;
        vec4 a = texture(uA, vec3(st, layer)), b = texture(uB, vec3(st, layer));
        vec3 c = mix(${Ae(8749689)}, ${Ae(9405042)}, vWl.x);
        c *= (a.r - .5) * (rubble ? .3 : dressed ? .34 : pitched ? .95 : .62) + 1.;
        c *= (a.b - .5) * .62 + 1.;
        c *= 1. + vec3(.22, .03, -.2) * (b.z - .5) * .55;
        c = mix(c, c * vec3(1.12, .86, .66), smoothstep(.84, .95, b.z) * .6);
        c = mix(c, c * .55, smoothstep(.82, .95, a.r) * .8);
        bool rough = pitched || rubble;
        c = mix(c, rough ? ${Ae(5919552)} : ${Ae(11183512)}, a.g * (rubble ? .22 : dressed ? .4 : pitched ? .42 : .68));
        c *= mix(1., a.a, rough ? .44 : .72);
        if (dressed) c *= 1.3;
        vec2 fl = vec2(vW.x + vW.z * .71, vW.y);
        float big = texture(uNoise, fl / 32.).g;
        float mid = texture(uNoise, fl / 8. + vec2(.37, .19)).g;
        float huge = texture(uNoise, (vW.xz + vec2(vW.y * .31, 0.)) / 128.).r;
        if (rubble) c = mix(c * vec3(.47, .43, .35), ${Ae(3355930)}, smoothstep(.5, .67, mid) * .85);
        c *= (huge - .5) * .42 + 1.;
        c = mix(c, c * vec3(.55, .52, .5), smoothstep(.52, .76, big) * .75);
        c = mix(c, ${Ae(11775640)}, smoothstep(.66, .84, mid) * smoothstep(.35, .65, 1. - big) * .42);
        float run = vUv.x + vW.x * .13;
        float sA = texture(uNoise, vec2(run / 5.2, vW.y / 48.)).g, sB = texture(uNoise, vec2(run / 2.9 + .43, vW.y / 24.)).b;
        bool wall = vWl.z < .5;
        float under = wall ? exp(vS.x * -.085) : 0.;
        c = mix(c, c * .4, smoothstep(.5, .7, sB * .7 + sA * .3) * (under * .8 + .12) * .85);
        bool portal = abs(vWl.z - .3) < .1;
        c = mix(c, ${Ae(13223352)}, smoothstep(.52, .72, sA * .65 + sB * .35) * under * (portal ? .34 : .7));
        if (wall) c *= 1. - exp(vS.x * -1.9) * .42;
        if (pitched) {
          c *= .62;
          float sod = mid * .5 + big * .35 + a.g * .2 + a.b * .1;
          c = mix(c, mix(${Ae(3421466)}, ${Ae(7694902)}, a.b), smoothstep(.42, .66, sod) * .9);
        }
        float moss = mid * .6 + a.b * .4;
        float upw = smoothstep(.55, .9, vN.y), foot = smoothstep(4.5, .3, vS.y);
        float cap = (coping ? .34 : 0.) + upw * .5;
        float mk = smoothstep(.66, .84, moss + cap * .2 + foot * .2 + smoothstep(1.2, .1, vS.x) * .09);
        if (!deck) c = mix(c, mix(${Ae(3421728)}, ${Ae(6117422)}, moss), clamp(mk * max(max(cap, foot), smoothstep(2.5, .2, vS.x) * .45), 0., .8));
        if (!deck) c = mix(c, c * .62, upw * smoothstep(.4, .7, mid) * .7);
        if (deck) c = ${Ae(5327426)} * ((a.r - .5) * .7 + 1.) * a.a;
        c = mix(c, vec3(.012, .011, .01), clamp(vS.w * (mid * .7 + .5) * .6, 0., .9));
        c *= vS.z;
        vec3 n = bumped(b.xy, rubble ? .5 : pitched ? .62 : 1.15);
        vec3 o = lit(c, n, vS.z, reveal ? 0. : horizonVis(vWl.y), 0.);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),p=Ue({uniforms:s,vs:`
      attribute vec4 aTrack; attribute vec2 aSide; varying vec2 vUv; varying vec4 vT; varying float vWide;
      void main(){
        vUv = uv; vT = aTrack;
        float vz = -(viewMatrix * modelMatrix * vec4(position, 1.)).z;
        float px = max(vz, .5) * uPix;
        float w = clamp(px * .85 / .075, 1., 3.4);
        vWide = w;
        place(position + vec3(aSide.x, 0., aSide.y) * (w - 1.), normal);
      }`,fs:o+na+`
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
          c = ${Ae(10261385)} * ((a.r - .5) * .92 + 1.) * ((a.b - .5) * .5 + 1.) * ((dr.b - .5) * .7 + 1.) * ((dr.a - .45) * .6 + 1.);
          c *= 1. + vec3(.3, .05, -.25) * (b.z - .5);
          c = mix(c, c * vec3(1.05, .78, .6), smoothstep(.55, .06, abs(abs(d) - .75)) * .6);
          c *= smoothstep(1.55, 2.3, abs(d)) * .16 + 1.;
          c *= (a.a * .86 + .14) * ((broad - .5) * .34 + 1.);
          float ph = vUv.x / .65, bl = fwidth(ph);
          float bar = mix(step(fract(ph), .39), .39, smoothstep(.18, .55, bl));
          c = mix(c, ${Ae(7828589)}, bar * step(abs(d), 1.28) * smoothstep(300., 380., dist));
          float face = clamp((b.x - .5) * 1.5 + (b.z - .5) * .7 + .46, .04, .9) * (1. - tun);
          o = lit(c, bumped(b.xy, 1.2), ao * (uFill * .7 + .3), hz, face);
          if (tun > .001) o += c * (boreSpill(vW.z) * .6 + .006) * tun;
        } else {
          float grime = texture(uNoise, vec2(vW.x * 2., vW.z) / 4.).g;
          vec3 rust = mix(${Ae(6043682)}, ${Ae(8145448)}, grime);
          vec3 steel = mix(${Ae(13485238)}, ${Ae(11049354)}, smoothstep(.45, .75, grime));
          c = top ? steel : kind == 4. ? mix(rust, ${Ae(10128508)}, .5) : kind == 5. ? mix(rust, ${Ae(8414542)}, .4) : kind == 3. ? rust * .62 : kind == 6. ? rust * .3 : rust;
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
      }`}),g=Ue({uniforms:s,side:Fe,vs:`
      attribute vec4 aLine; attribute float aPart; varying vec2 vUv; varying vec4 vL; varying float vP;
      void main(){ vUv = uv; vL = aLine; vP = aPart; place(position, normal); }`,fs:o+na+`
      varying vec2 vUv; varying vec4 vL; varying float vP;
      bool is(float k){ return abs(vP - k) < .5; }
      void main(){
        vec4 a = texture(uA, vec3(vUv * .5, ${on.BRICK}.)), b = texture(uB, vec3(vUv * .5, ${on.BRICK}.));
        float big = texture(uNoise, vUv / vec2(16., 8.)).g, blotch = texture(uNoise, vUv / vec2(11., 17.) + vec2(.37, .71)).r;
        float wet = smoothstep(.54, .72, texture(uNoise, vec2(vUv.x / 6.2, vUv.y / 46.) + vec2(.21, .4)).g);
        vec3 c = ${Ae(6116943)} * ((a.r - .5) * 1.05 + 1.) * ((a.b - .5) * .55 + 1.);
        c = mix(c, ${Ae(6249042)}, a.g * .42) * mix(1., a.a, .9);
        c = mix(c, c * vec3(1.4, .95, .6), smoothstep(.55, .78, blotch) * .5);
        c = mix(c, vec3(.02), clamp(smoothstep(2.6, 7.4, vL.w) * .4 + smoothstep(.42, .72, big) * .4 + smoothstep(.5, -.6, vL.w) * .4, 0., .8));
        c *= 1. - wet * .5;
        if (is(1.) || is(6.)) c = mix(c, ${Ae(7235162)} * (blotch * .9 + .55), .8);
        if (is(2.)) c = ${Ae(3945774)} * (texture(uNoise, vUv).a * .9 + .5);
        if (is(7.)) c = ${Ae(5264474)} * (big * .5 + .5);
        if (is(3.)) c = ${Ae(2433311)};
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
      }`}),y=Ue({side:Fe,transparent:!0,depthWrite:!1,vs:`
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
        vec3 o = ${Ae(3025446)} * (uSunC * .16 + amb(vec3(0., .6, 0.))) + skyBase(vec3(0., .5, -.8)) * .03;
        gl_FragColor = vec4(fogged(o), vC);
        /*OUT*/
      }`}),m=Ue({side:Fe,uniforms:{uTex:{value:e}},vs:"attribute vec2 aLeaf; varying vec2 vUv, vL; void main(){ vUv = uv; vL = aLeaf; place(position, normal); }",fs:`
      uniform sampler2D uTex; varying vec2 vUv, vL;
      void main(){
        vec4 t = texture(uTex, vUv);
        if (t.a < .45) discard;
        vec3 g = mix(vec3(.62, .68, .55), vec3(1.14, .93, .56), clamp(vL.x, 0., 1.));
        vec3 c = t.rgb * mix(g, vec3(1.75, .76, .32), clamp(vL.x - 1., 0., 1.)) * .7;
        float hz = horizonVis(vL.y), into = pow(max(dot(normalize(vW - cameraPosition), uSunDir), 0.), 4.);
        vec3 o = lit(c, normalize(vN), 1., hz, .08) + c * vec3(1.4, 1.05, .35) * uSunC * (into * .75 + .02) * .3 * uSunVis * hz;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),f=Ue({side:Fe,vs:"attribute vec4 aStraw; varying vec4 vS; varying float vA; void main(){ vS = aStraw; vA = uv.y; place(position, normal); }",fs:`
      varying vec4 vS; varying float vA;
      void main(){
        vec3 c = clamp(vS.rgb, 0., 1.);
        float hz = horizonVis(vS.w), into = pow(max(dot(normalize(vW - cameraPosition), uSunDir), 0.), 3.);
        vec3 o = lit(c, normalize(vN), 1., hz, .1) + c * uSunC * (into * .9 + .04) * clamp(vA, 0., 1.) * .3 * uSunVis * hz;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),x=Ue({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vs:"attribute vec2 aTurf; varying vec2 vUv, vT; void main(){ vUv = uv; vT = aTurf; place(position, normal); }",fs:na+`
      varying vec2 vUv, vT;
      void main(){
        vec2 bent = vUv + (texture(uNoise, vUv / vec2(1.7, 2.3)).rg - .5) * .9;
        float broad = texture(uNoise, vUv / vec2(11., 7.) + vec2(.17, .53)).g, mid = texture(uNoise, vUv / vec2(2.2, 1.6) + vec2(.31, .77)).g;
        vec4 th = texture(uNoise, bent / .78);
        if (vT.x + (mid - .5) * 1.5 + (th.b - .5) * .5 < .42) discard;
        vec3 c = mix(${Ae(3023636)}, ${Ae(8153142)}, smoothstep(.34, .66, mid + (th.b - .5) * .5));
        c = mix(c, mix(${Ae(1844752)}, ${Ae(5660714)}, th.b), smoothstep(.47, .6, broad + (mid - .5) * .45));
        c *= ((th.b - .5) * .35 + 1.) * (smoothstep(.05, .75, th.a) * .75 + .5);
        vec3 o = lit(c, bumped(texture(uSlope, bent / 1.3).xy, 1.1), 1., horizonVis(vT.y), .1);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),E=i.map(_=>Ue({uniforms:{uTex:{value:_.texture}},vs:"varying vec2 vUv; void main(){ vUv = uv; place(position, normal); }",fs:`
      uniform sampler2D uTex; varying vec2 vUv;
      void main(){
        vec3 c = texture(uTex, vUv).rgb;
        vec3 o = lit(c * .78, normalize(vN), 1., 1., 0.) + c * vec3(1., .7, .4) * uLamps * .16;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`})),b=Ue({transparent:!0,depthWrite:!1,blending:ts,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vs:"varying vec2 vUv; void main(){ vUv = uv; place(position, normal); }",fs:`
      varying vec2 vUv;
      void main(){
        vec2 q = vUv * 2. - 1.;
        float k = pow(max(1. - dot(q, q), 0.), 2.2);
        gl_FragColor = vec4(vec3(1., .55, .2) * k * uLamps * .13, 1.);
        /*OUT*/
      }`}),T={zIn:jt.uTunIn,zOut:jt.uTunOut,inside:jt.uInside,cab:{value:new it},head:jt.uHead,engine:{value:0},floor:{value:1}};return{built:l,builtInst:c,hay:h,grit:d,masonry:u,track:p,lining:g,wire:y,ivy:m,straw:f,turf:x,glow:b,signMaterials:E,tunnelU:T}}var Fi=new it,Bi=new it,jn=new it,Dd=new it,ao=class{constructor(t=Float32Array,e=1024){this.a=new t(e),this.length=0}reserve(t){if(this.length+t<=this.a.length)return;let e=new this.a.constructor(Math.max(this.a.length*2,this.length+t));e.set(this.a),this.a=e}push2(t,e){this.reserve(2);let i=this.a,s=this.length;i[s++]=t,i[s++]=e,this.length=s}push3(t,e,i){this.reserve(3);let s=this.a,o=this.length;s[o++]=t,s[o++]=e,s[o++]=i,this.length=o}push4(t,e,i,s){this.reserve(4);let o=this.a,r=this.length;o[r++]=t,o[r++]=e,o[r++]=i,o[r++]=s,this.length=r}push1(t){this.reserve(1),this.a[this.length++]=t}copy(){return this.a.slice(0,this.length)}},Xe=class{constructor(t={}){this.extras=t,this.names=Object.keys(t),this.reset()}reset(){this.p=new ao,this.n=new ao,this.u=new ao,this.idx=new ao(Uint32Array),this.x={},this.cur={};for(let t of this.names)this.x[t]=new ao,this.cur[t]=new Array(this.extras[t]).fill(0);this.count=0,this.matrix=null,this.normalMatrix=null,this.stack=[]}set(t,...e){let i=this.cur[t];for(let s=0;s<i.length;s++)i[s]=e[s]??0;return this}push(t){this.stack.push(this.matrix);let e=this.matrix?this.matrix.clone().multiply(t):t.clone();return this.matrix=e,this.normalMatrix=new oe().getNormalMatrix(e),this}pop(){return this.matrix=this.stack.pop(),this.normalMatrix=this.matrix?new oe().getNormalMatrix(this.matrix):null,this}at(t,e,i,s=0){let o=new le().makeRotationY(s);return o.setPosition(t,e,i),this.push(o)}vert(t,e,i,s,o){let r=t[0],a=t[1],l=t[2],c=e[0],h=e[1],d=e[2];this.matrix&&(Fi.set(r,a,l).applyMatrix4(this.matrix),r=Fi.x,a=Fi.y,l=Fi.z,Bi.set(c,h,d).applyMatrix3(this.normalMatrix).normalize(),c=Bi.x,h=Bi.y,d=Bi.z),this.p.push3(r,a,l),this.n.push3(c,h,d),this.u.push2(i,s);for(let u=0;u<this.names.length;u++){let p=this.names[u],g=o?.[p]??this.cur[p],y=this.x[p],m=this.extras[p];y.reserve(m);for(let f=0;f<m;f++)y.a[y.length++]=g[f]??0}return this.count++}tri(t,e,i){this.idx.push3(t,e,i)}orientedTri(t,e,i){let s=this.p.a,o=this.n.a;Fi.set(s[e*3]-s[t*3],s[e*3+1]-s[t*3+1],s[e*3+2]-s[t*3+2]),Bi.set(s[i*3]-s[t*3],s[i*3+1]-s[t*3+1],s[i*3+2]-s[t*3+2]),jn.crossVectors(Fi,Bi),Dd.set(o[t*3]+o[e*3]+o[i*3],o[t*3+1]+o[e*3+1]+o[i*3+1],o[t*3+2]+o[e*3+2]+o[i*3+2]),jn.dot(Dd)>=0?this.idx.push3(t,e,i):this.idx.push3(t,i,e)}orientedQuad(t,e,i,s){this.orientedTri(t,e,i),this.orientedTri(t,i,s)}quad(t,e,i,s,o,r,a){let l;if(o)l=Array.isArray(o[0])?o:[o,o,o,o];else{Fi.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Bi.set(s[0]-t[0],s[1]-t[1],s[2]-t[2]),jn.crossVectors(Fi,Bi).normalize();let d=[jn.x,jn.y,jn.z];l=[d,d,d,d]}let c=this.count,h=Array.isArray(a);for(let d=0;d<4;d++){let u=d===0?t:d===1?e:d===2?i:s,p=r?r[d]:Ud(u,l[d]);this.vert(u,l[d],p[0],p[1],h?a[d]:a)}return this.orientedQuad(c,c+1,c+2,c+3),this}poly(t,e,i,s){let o=t.map((r,a)=>{let l=i?i[a]:Ud(r,e);return this.vert(r,e,l[0],l[1],s?Array.isArray(s)?s[a]:s:void 0)});for(let r=1;r<o.length-1;r++)this.orientedTri(o[0],o[r],o[r+1]);return this}hexa(t,e,i={}){let s=[0,0,0];for(let r=0;r<4;r++)for(let a=0;a<3;a++)s[a]+=(t[r][a]+e[r][a])/8;let o=(r,a)=>{if(i[a])return;Fi.set(r[2][0]-r[0][0],r[2][1]-r[0][1],r[2][2]-r[0][2]),Bi.set(r[3][0]-r[1][0],r[3][1]-r[1][1],r[3][2]-r[1][2]),jn.crossVectors(Fi,Bi).normalize();let l=(r[0][0]+r[1][0]+r[2][0]+r[3][0])/4-s[0],c=(r[0][1]+r[1][1]+r[2][1]+r[3][1])/4-s[1],h=(r[0][2]+r[1][2]+r[2][2]+r[3][2])/4-s[2],d=jn.x*l+jn.y*c+jn.z*h<0?-1:1;this.quad(r[0],r[1],r[2],r[3],[jn.x*d,jn.y*d,jn.z*d])};o([e[0],e[1],e[2],e[3]],"top"),o([t[0],t[1],t[2],t[3]],"bottom");for(let r=0;r<4;r++){let a=(r+1)%4;o([t[r],t[a],e[a],e[r]],`side${r}`)}return this}box(t,e,i,s,o,r,a){return this.hexa([[t,e,i],[s,e,i],[s,e,r],[t,e,r]],[[t,o,i],[s,o,i],[s,o,r],[t,o,r]],a)}cube(t,e,i,s,o,r,a){return this.box(t-s/2,e-o/2,i-r/2,t+s/2,e+o/2,i+r/2,a)}frustum(t,e,i,s,o,r,a,l,c){return this.hexa([[t-s/2,e,i-o/2],[t+s/2,e,i-o/2],[t+s/2,e,i+o/2],[t-s/2,e,i+o/2]],[[t-r/2,e+l,i-a/2],[t+r/2,e+l,i-a/2],[t+r/2,e+l,i+a/2],[t-r/2,e+l,i+a/2]],c)}beam(t,e,i,s=i,o){let r=new it(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=Math.abs(r.y)>.95?new it(1,0,0):new it(0,1,0),l=new it().crossVectors(r,a).normalize().multiplyScalar(i/2),c=new it().crossVectors(l,r).normalize().multiplyScalar(s/2),h=d=>[[d[0]-l.x-c.x,d[1]-l.y-c.y,d[2]-l.z-c.z],[d[0]+l.x-c.x,d[1]+l.y-c.y,d[2]+l.z-c.z],[d[0]+l.x+c.x,d[1]+l.y+c.y,d[2]+l.z+c.z],[d[0]-l.x+c.x,d[1]-l.y+c.y,d[2]-l.z+c.z]];return this.hexa(h(t),h(e),o)}cylinder(t,e,i,s,o,r,a=8,{cap:l=!0,capBottom:c=!1,smooth:h=!0,phase:d=0}={}){let u=(s-o)/(r||1),p=[];for(let m=0;m<=a;m++){let f=m/a*Math.PI*2+d;p.push([Math.cos(f),Math.sin(f)])}let g=Math.PI*(s+o);for(let m=0;m<a;m++){let[f,x]=p[m],[E,b]=p[m+1],T=[f,u,x],_=[E,u,b];if(!h){let I=f+E,U=x+b,F=Math.hypot(I,U)||1;T=_=[I/F,u,U/F]}let v=I=>{let U=Math.hypot(I[0],I[1],I[2]);return[I[0]/U,I[1]/U,I[2]/U]},M=m/a*g,P=(m+1)/a*g;this.quad([t+f*s,e,i+x*s],[t+E*s,e,i+b*s],[t+E*o,e+r,i+b*o],[t+f*o,e+r,i+x*o],[v(T),v(_),v(_),v(T)],[[M,e],[P,e],[P,e+r],[M,e+r]])}let y=(m,f,x)=>{if(f<.001)return;let E=[];for(let b=0;b<a;b++)E.push([t+p[b][0]*f,m,i+p[b][1]*f]);this.poly(E,[0,x,0])};return l&&y(e+r,o,1),c&&y(e,s,-1),this}get size(){return this.count}geometry(){let t=new Pe;t.setAttribute("position",new De(this.p.copy(),3)),t.setAttribute("normal",new De(this.n.copy(),3)),t.setAttribute("uv",new De(this.u.copy(),2));for(let e of this.names)t.setAttribute(e,new De(this.x[e].copy(),this.extras[e]));return t.setIndex(new De(this.idx.copy(),1)),t.computeBoundingBox(),t.computeBoundingSphere(),t}};function Ud(n,t){if(Math.abs(t[1])>.72)return[n[0],n[2]];let i=Math.hypot(t[0],t[2])||1,s=t[2]/i,o=-t[0]/i;return[n[0]*s+n[2]*o,n[1]]}var ke=()=>new Xe({aColor:3,aInfo:4});function mt(n,t,e,{id:i=0,mode:s=0}={}){let o=Is(e);return n.cur.aColor[0]=o[0],n.cur.aColor[1]=o[1],n.cur.aColor[2]=o[2],n.cur.aInfo[0]=t,n.cur.aInfo[1]=i,n.cur.aInfo[2]=s,n}function Hn(n,t){return n.cur.aInfo[3]=t,n}function Re(n,t,e,i){let s=Math.sin(i),o=Math.cos(i),r=s,a=o,l=o,c=-s,h=(d,u,p=0)=>[n+l*d+r*p,t+u,e+c*d+a*p];return h.normal=[r,0,a],h.right=[l,0,c],h.yaw=i,h}function ki(n,t,e,i,s,o,r){n.quad(t(e,i,r),t(s,i,r),t(s,o,r),t(e,o,r),t.normal,[[e,i],[s,i],[s,o],[e,o]])}function Ee(n,t,e,i,s,o,r,a){n.hexa([t(e,i,r),t(s,i,r),t(s,i,a),t(e,i,a)],[t(e,o,r),t(s,o,r),t(s,o,a),t(e,o,a)],{side0:!0})}function ne(n,t,e,i,s,o,{style:r="sash",id:a=1,stone:l=13616038,frame:c=15130831,surround:h=!0,frameMode:d=0}={}){let u=e-s/2,p=e+s/2,g=i,y=i+o;mt(n,ct.GLASS,2765628,{id:a}),ki(n,t,u,g,p,y,.045),mt(n,ct.PAINT,c,{mode:d});let m=(E,b,T,_,v=.042)=>Ee(n,t,E,b,T,_,.03,v+.045),f=.062;m(u,g,u+f,y,.055),m(p-f,g,p,y,.055),m(u+f,g,p-f,g+f,.055),m(u+f,y-f,p-f,y,.055);let x=.028;if(r==="sash"){m(u+f,i+o*.5-.035,p-f,i+o*.5+.035,.05),m(e-x/2,g+f,e+x/2,y-f,.034);for(let E of[.25,.75])m(u+f,i+o*E-x/2,p-f,i+o*E+x/2,.032)}else if(r==="casement"){for(let E of[-.17,.17])m(e+s*E-.028,g+f,e+s*E+.028,y-f,.046);m(u+f,i+o*.66-x/2,p-f,i+o*.66+x/2,.032)}else if(r==="small")m(e-x/2,g+f,e+x/2,y-f),m(u+f,i+o/2-x/2,p-f,i+o/2+x/2);else if(r==="shop"){for(let E of[-.25,0,.25])m(e+s*E-x/2,g+f,e+s*E+x/2,y-f);m(u+f,i+o*.72,p-f,i+o*.72+.05)}h&&(mt(n,ct.COPING,l),Ee(n,t,u-.13,y,p+.13,y+.2,0,.135),Ee(n,t,u-.11,g-.11,p+.11,g,0,.175),Ee(n,t,u-.075,g,u,y,0,.115),Ee(n,t,p,g,p+.075,y,0,.115))}function Qn(n,t,e,i,s,o,{id:r=40,colour:a=2902584,mode:l=4,stone:c=13616038,fanlight:h=!0,hood:d=!1}={}){let u=e-s/2,p=e+s/2;mt(n,ct.PAINT,a,{mode:l}),ki(n,t,u,i,p,i+o,.045);for(let y of[-1,1]){let m=e+y*s*.23;Ee(n,t,m-s*.15,i+.18,m+s*.15,i+o*.42,.03,.075),Ee(n,t,m-s*.15,i+o*.5,m+s*.15,i+o-.18,.03,.075)}mt(n,ct.IRON,9071152),Ee(n,t,e+s*.05,i+o*.45,e+s*.11,i+o*.47,.03,.11);let g=i+o;if(h){mt(n,ct.GLASS,2765628,{id:r+1}),ki(n,t,u,g,p,g+.45,.045),mt(n,ct.PAINT,15130831),Ee(n,t,u,g-.04,p,g+.05,.03,.1);for(let y of[-.25,0,.25])Ee(n,t,e+s*y-.015,g,e+s*y+.015,g+.45,.03,.082);g+=.45}if(mt(n,ct.COPING,c),Ee(n,t,u-.17,g,p+.17,g+.22,0,.12),Ee(n,t,u-.13,i-.02,u,g,0,.13),Ee(n,t,p,i-.02,p+.13,g,0,.13),Ee(n,t,u-.2,i-.22,p+.2,i-.02,0,.34),d){mt(n,ct.SLATE,5659750,{mode:3});let y=t(u-.35,g+.28,0),m=t(p+.35,g+.28,0),f=t(p+.35,g+.14,.72),x=t(u-.35,g+.14,.72);n.quad(y,m,f,x,[t.normal[0]*.2,.98,t.normal[2]*.2]),n.quad(y,m,f,x,[-t.normal[0]*.2,-.98,-t.normal[2]*.2]),mt(n,ct.PAINT,14538436);for(let E of[u-.28,p+.28])n.beam(t(E,g-.25,.02),t(E,g+.12,.62),.06)}}function Pn(n,t,e,i,s,o,r){let a=t-i/2,l=t+i/2,c=e-s/2,h=e+s/2;n.box(a,o,c,l,r,h,{top:!0,bottom:!0})}function co(n,t,e,i,s,o,r,a=13022868){mt(n,ct.COPING,a);for(let l of[-1,1])for(let c of[-1,1]){let h=o;for(let d=0;h<r-.2;d++){let u=Math.min(.3,r-h),p=d%2?.46:.28,g=d%2?.28:.46,y=t+l*i/2,m=e+c*s/2;n.box(Math.min(y+l*.035,y-l*p),h,Math.min(m+c*.035,m-c*g),Math.max(y+l*.035,y-l*p),h+u-.02,Math.max(m+c*.035,m-c*g)),h+=u}}}function Sn(n,{cx:t,cz:e,sx:i,sz:s,eaves:o,pitch:r,axis:a="x",over:l=.32,verge:c=.28,kind:h=ct.SLATE,colour:d=5528164,mode:u=3,gable:p=null,barge:g=14933452,finial:y=!1,ridge:m=8014392,gutter:f=!0}){let x=a==="x",E=x?i:s,T=(x?s:i)/2,_=T*Math.tan(r),v=o+_,M=(L,N,H)=>x?[t+L,H,e+N]:[t+N,H,e+L],P=(L,N,H)=>x?[L,H,N]:[N,H,L];if(p){mt(n,p.kind,p.colour,{mode:p.mode??0});for(let L of[-1,1]){let N=L*E/2;n.poly([M(N,-T,o),M(N,T,o),M(N,0,v)],P(L,0,0),[[-T,o],[T,o],[0,v]])}}let I=T+l,U=o-l*Math.tan(r),F=E/2+c,B=Math.hypot(I,v-U),C=Math.cos(r),z=Math.sin(r),D=.13;for(let L of[-1,1]){mt(n,h,d,{mode:u}),n.quad(M(-F,L*I,U+D),M(F,L*I,U+D),M(F,0,v+D),M(-F,0,v+D),P(0,L*z,C),[[-F*L,0],[F*L,0],[F*L,B],[-F*L,B]]),mt(n,ct.TIMBER,6969928),n.quad(M(-F,L*I,U),M(F,L*I,U),M(F,0,v),M(-F,0,v),P(0,-L*z,-C)),mt(n,ct.PAINT,g),n.quad(M(-F,L*I,U),M(F,L*I,U),M(F,L*I,U+D),M(-F,L*I,U+D),P(0,L,0));for(let N of[-1,1]){let H=N*F;n.quad(M(H,L*I,U-.07),M(H,0,v-.07),M(H,0,v+D),M(H,L*I,U+D),P(N,0,0))}f&&(mt(n,ct.IRON,2303530),n.beam(M(-F,L*(I+.04),U+.01),M(F,L*(I+.04),U+.01),.11,.09),n.beam(M(E/2-.1,L*(T+.07),U),M(E/2-.1,L*(T+.07),.1),.075))}if(mt(n,ct.TILE,m),n.beam(M(-F,0,v+D+.02),M(F,0,v+D+.02),.24,.15),y){mt(n,ct.PAINT,g);for(let L of[-1,1]){let N=L*(F-.04);n.beam(M(N,0,v-.35),M(N,0,v+.75),.085),n.beam(M(N,0,v+.75),M(N,0,v+.98),.04)}}return v}function Od(n,{cx:t,cz:e,sx:i,sz:s,eaves:o,pitch:r,over:a=.4,kind:l=ct.SLATE,colour:c=5133406,mode:h=0}){let d=i/2+a,u=s/2+a,p=u>d,g=Math.min(d,u),y=Math.max(d,u),m=g*Math.tan(r),f=y-g,x=o-a*Math.tan(r)*.4,E=x+m,b=[[t-d,x,e-u],[t+d,x,e-u],[t+d,x,e+u],[t-d,x,e+u]],T=p?[[t,E,e-f],[t,E,e+f]]:[[t-f,E,e],[t+f,E,e]];mt(n,l,c,{mode:h});let _=(P,I)=>{let U=Math.hypot(...I),F=[I[0]/U,I[1]/U,I[2]/U],B=Math.abs(F[0])>Math.abs(F[2])?2:0;n.poly(P,F,P.map(C=>[C[B],(C[1]-x)/Math.sin(r)]))},v=Math.cos(r),M=Math.sin(r);p?(_([b[0],b[1],T[0]],[0,v,-M]),_([b[2],b[3],T[1]],[0,v,M]),_([b[1],b[2],T[1],T[0]],[M,v,0]),_([b[3],b[0],T[0],T[1]],[-M,v,0])):(_([b[0],b[1],T[1],T[0]],[0,v,-M]),_([b[2],b[3],T[0],T[1]],[0,v,M]),_([b[1],b[2],T[1]],[M,v,0]),_([b[3],b[0],T[0]],[-M,v,0])),mt(n,ct.TIMBER,6181186),n.poly([b[0],b[1],b[2],b[3]],[0,-1,0]),mt(n,ct.PAINT,14933452);for(let P=0;P<4;P++)n.beam(b[P],b[(P+1)%4],.09,.15);return mt(n,ct.LEAD,3948614),n.beam(T[0],T[1],.18,.12),E}function _i(n,t,e,i,{width:s=.85,depth:o=.5,height:r=1.6,pots:a=2,brick:l=9194035,along:c="x"}={}){let h=c==="x"?s:o,d=c==="x"?o:s;mt(n,ct.BRICK,l),n.box(t-h/2,e-1.1,i-d/2,t+h/2,e+r,i+d/2,{bottom:!0}),mt(n,ct.COPING,12102544),n.box(t-h/2-.07,e+r-.24,i-d/2-.07,t+h/2+.07,e+r-.12,i+d/2+.07),n.box(t-h/2-.05,e+r,i-d/2-.05,t+h/2+.05,e+r+.09,i+d/2+.05),mt(n,ct.TILE,11558972);for(let u=0;u<a;u++){let p=(u-(a-1)/2)*(s/(a+.3)),g=c==="x"?t+p:t,y=c==="x"?i:i+p;n.cylinder(g,e+r+.09,y,.12,.095,.36,7,{cap:!0})}}function ia(n,t,e,i,s,{kind:o=ct.SLATE,colour:r=5528164,mode:a=3}={}){let l=e[0]-t[0],c=e[1]-t[1],h=e[2]-t[2],d=s[0]-t[0],u=s[1]-t[1],p=s[2]-t[2],g=new it(c*p-h*u,h*d-l*p,l*u-c*d).normalize();g.y<0&&g.negate();let y=Math.hypot(l,c,h),m=Math.hypot(d,u,p),f=T=>[T[0],T[1]+.11,T[2]];mt(n,o,r,{mode:a}),n.quad(f(s),f(i),f(e),f(t),[g.x,g.y,g.z],[[0,0],[y,0],[y,m],[0,m]]),mt(n,ct.TIMBER,6969928),n.quad(s,i,e,t,[-g.x,-g.y,-g.z],[[0,0],[y,0],[y,m],[0,m]]),mt(n,ct.PAINT,14933452);let x=s[0]-t[0],E=s[2]-t[2],b=Math.hypot(x,E)||1;n.quad(s,i,f(i),f(s),[x/b,0,E/b])}function Hi(n,t,e,{name:i="instances"}={}){let s=new Pe;for(let[a,l]of Object.entries(n.attributes))s.setAttribute(a,l);s.setIndex(n.index);let o=new _n(new Float32Array(e*4),4);s.setAttribute("iData",o),s.boundingBox=n.boundingBox.clone(),s.boundingSphere=n.boundingSphere.clone();let r=new Ji(s,t,e);return r.name=i,r.count=0,r.matrixAutoUpdate=!1,r.receiveShadow=!0,r.castShadow=!1,r.userData.data=o,r.userData.capacity=e,r}var zd=new le,Fd=new je,Bd=new it,kd=new it,Hd=new On(0,0,0,"YXZ");function Jo(n,t,e=t.length,i=0){let s=Math.min(e,n.userData.capacity),o=n.instanceMatrix.array,r=n.userData.data.array;for(let a=0;a<s;a++){let l=t[a];Hd.set(l.pitch||0,l.yaw||0,l.roll||0),Fd.setFromEuler(Hd),Bd.set(l.x,l.y,l.z-i),kd.set(l.sx??1,l.sy??1,l.sz??1),zd.compose(Bd,Fd,kd),zd.toArray(o,a*16),r[a*4]=l.d0||0,r[a*4+1]=l.d1??-.2,r[a*4+2]=l.d2||0,r[a*4+3]=l.d3||0}n.count=s,n.instanceMatrix.needsUpdate=!0,n.userData.data.needsUpdate=!0,s&&n.computeBoundingSphere()}var Vd=50,sa=3.32,lo=6.35;function Gd({scene:n,origin:t,world:e,materials:i,helpers:s}){let{terrain:o,layout:r}=e,a=ke();mt(a,ct.PAINT,9147030),a.cylinder(-sa,-3.2,0,.14,.1,10.6,8),mt(a,ct.IRON,6975861),a.beam([-sa,6.95,0],[-.1,lo+.22,0],.055),a.beam([-sa,5.2,0],[-.75,6.4,0],.055),a.beam([-sa,5.45,0],[.35,5.45,0],.045),a.beam([.2,5.45,0],[-.2,Ui+.02,0],.025),a.beam([0,lo+.22,0],[0,lo,0],.03),mt(a,ct.PAINT,8011050);for(let T of[6.93,5.28,5.45])a.cylinder(-sa+.28,T-.07,0,.07,.07,.14,7);let l=Hi(a.geometry(),i.builtInst,48,{name:"masts"});l.castShadow=!0,n.add(l);let c=420,h=new vi,d=8,u=[],p=[];for(let T=0;T<=d;T++)for(let _ of[-1,1])u.push(T/d,_,0);for(let T=0;T<d;T++){let _=T*2;p.push(_,_+1,_+2,_+2,_+1,_+3)}h.setAttribute("position",new pe(u,3)),h.setIndex(p);let g=new _n(new Float32Array(c*4),4),y=new _n(new Float32Array(c*4),4);h.setAttribute("iA",g),h.setAttribute("iB",y),h.instanceCount=0;let m=new he(h,i.wire);m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.renderOrder=12,n.add(m);let f=new Map;function x(T){let _=f.get(T);if(_)return _;let v=T*Vd,M=-1;for(let U of r.inRange(v-500,v+500)){if(U.type!=="town")continue;let F=o.features(U).plan;Math.abs(v-F.zc)<70&&(M=-F.side),Math.abs(v-F.station.crossingZ)<7&&(v+=11)}let P=o.lineStateAt(v),I=s.lineAt(v,{});return _={f:I,z:v,side:M,tunnel:P.tunnel,horizon:P.tunnel?0:s.horizonTan(I.x,I.y+5,v)},f.set(T,_),f.size>400&&f.delete(f.keys().next().value),_}let E=-1e9,b=-1;return{masts:l,wires:m,update(T,_,v){if(!v&&Math.abs(T-E)<40&&b===_)return;E=T,b=_;let M=Math.round(T/512)*512,P=Math.floor((T-700)/Vd),I=[],U=0,F=g.array,B=y.array,C=(D,L,N,H)=>{if(U>=c)return;let w=U++*4;F[w]=D[0],F[w+1]=D[1],F[w+2]=D[2]-M,F[w+3]=N,B[w]=L[0],B[w+1]=L[1],B[w+2]=L[2]-M,B[w+3]=H},z=(D,L,N)=>[D.f.x+D.f.sx*L,D.f.y+N,D.f.z+D.f.sz*L];for(let D=P;D<P+42;D++){let L=x(D),N=x(D+1),H=D%2?.2:-.2;L.tunnel||I.push({x:L.f.x,y:L.f.y,z:L.z,yaw:L.f.heading+(L.side>0?Math.PI:0),d0:.5,d1:L.horizon,d2:0,d3:0});let w=L.tunnel&&N.tunnel?.9:0;C(z(L,H,Ui),z(N,-H,Ui),.03,.014);let S=L.tunnel?lo-.5:lo,R=N.tunnel?lo-.5:lo,W=w?.35:.72;if(C(z(L,0,S),z(N,0,R),W,.014),Math.abs(L.z-T)<260)for(let A=1;A<8;A++){let O=A/8,q=H*(1-2*O),k=S+(R-S)*O-W*O*(1-O)*4,V=L.f.x+(N.f.x-L.f.x)*O,X=L.f.y+(N.f.y-L.f.y)*O,J=L.f.z+(N.f.z-L.f.z)*O;C([V,X+k,J],[V+L.f.sx*q,X+Ui-.03,J+.01],0,.008)}}Jo(l,I,I.length,M),t.anchor(l,M),h.instanceCount=U,g.needsUpdate=y.needsUpdate=!0,t.anchor(m,M)}}}var My=()=>new it;function Wd({world:n,train:t}){let{track:e,terrain:i,layout:s,noise:o}=n,r=(m,f)=>o.noise1(m,f),a=m=>i.lineStateAt(e.zOfS(m)),l=(m,f)=>{for(let x=m;x<=f;x+=22)if(a(x).tunnel)return!0;return!1},c=m=>{let f=i.biomeAt(m);return Math.max(f.pine,f.tunnel*.8)*13},h=m=>{let f=i.waterLevelAt(m.x,m.z),x=i.height(m.x,m.z,!1);return f===null?x:Math.max(x,f)},d=(m,f)=>s.nextOfType(m,f),u=(m,f)=>m+(f-m)*Math.random(),p=(m,f,x=1)=>{for(let E=1;E<22;E++){let b=E/22;if(i.height(ae(m.x,f.x,b),ae(m.z,f.z,b),!1)>ae(m.y,f.y,b)-x*(1-b))return!1}return!0},g={drone:{label:"Drone",secs:[8,11],orbit:!0,fits:m=>!l(m.s-120,m.s+m.v*11+60),make(m){let f=e.zOfS(m.s),x=f+m.v*12+120,E=m.crowd(f-60,x,-46,-3),b=m.crowd(f-60,x,3,46),T=m.opening?-1:Math.abs(E-b)<4?Math.random()<.65?-1:1:E<b?-1:1,_=m.opening?.62:u(.5,.85),v=u(-.16,.16),M=m.opening?46:u(38,58),P=m.opening?.2:u(.17,.32),I=0,U=-1;return{update(F,B,C,z,D){let L=_+v*Math.sin(B*.11)+D.yaw,N=M*(1+.1*Math.sin(B*.07+1))/D.zoom,H=Fn(P+.03*Math.sin(B*.13)+D.pitch,.03,1.3),w=Math.sin(L)*N*Math.cos(H*.7),S=Math.cos(L)*N*Math.cos(H*.7);if(t.pointAlong(F.s,14,0,2.2,z.target),t.pointAlong(F.s+w,14,T*S,2+N*Math.sin(H),z.pos),Math.abs(B-U)>.12||C===0){U=B;let W=0;for(let A of[0,.35,.7]){let O=My().lerpVectors(z.pos,z.target,A);W=Math.max(W,h(O)+(A?1.5:3)+c(O.z)*(A<.6?1:.2)-O.y)}this.need=W}let R=Math.max(0,this.need);I=C===0?R:I+(R-I)*(1-Math.exp(-C*(R>I?2.6:.7))),z.pos.y+=I,z.pos.x+=.25*r(B*.35,41),z.pos.y+=.18*r(B*.4,43),z.target.y+=.5,z.fov=36,z.near=.6,z.roll=.004*r(B*.3,47),z.shadow={half:[26,150],at:.9}}}}},track:{label:"Trackside",secs:[7,9],fits:m=>m.v>8&&!l(m.s-20,m.s+m.v*8+60),make(m){let f=null,x=u(0,100),E=(b,T)=>{for(let _=0;_<44;_++){let v=b.s+Math.max(70,b.v*T)+_*16,M=e.zOfS(v),P=i.lineStateAt(M);if(P.bridge||P.tunnel||s.inRange(M,M+1).some(z=>z.type==="town"&&Math.abs(M-z.zc)<80))continue;let U=-1,F=u(4.5,5.8),B=t.pointAlong(v,0,U*F,0),C=h(B)-e.Y(M);if(!(C>1.4||C<-3.4))return{s:v,d:U*F,h:Math.max(C+1.35,u(.6,1.5))}}return{s:b.s+b.v*T,d:-6.5,h:2.6}};return{update(b,T,_,v,M){(!f||b.s-f.s>t.length+b.v*1.6+20||f.s-b.s>1200)&&(f=E(b,f?3.2:2.6),f.far=0),t.pointAlong(f.s,0,f.d,f.h,v.pos);let P=b.s-f.s,I=P<-14?Fn(P+4,-90,-14):P<t.length?ae(-14,20,ul(-14,60,P)):Math.min(90,20+(P-t.length)*1.2);t.pointAlong(f.s+I,0,ae(0,f.d*.1,.5),1.9,v.target);let U=Ft(60,0,Math.abs(P-t.length*.45)-t.length*.5)*Math.min(1,b.v/50);v.pos.x+=.022*U*r(T*13,x),v.pos.y+=.03*U*r(T*16,x+2),v.fov=ae(34,48,Ft(-90,10,P)),v.near=.2,v.roll=.006*U*r(T*9,x+4),v.free=!0,v.shadow={half:[22,130],at:.6}}}}},bridge:{label:"Viaduct",secs:[10,14],once:!0,lead:m=>25+m.v*.4,natural(m){let f=d("viaduct",e.zOfS(m.s)-100);return{start:e.sOfZ(i.bridgeSpan(f)[0])-this.lead(m),seg:f}},make(m,f){let[x,E]=i.bridgeSpan(f),b=i.features(f),T=(x+E)/2,_=e.sOfZ(x),v=e.sOfZ(E),M=null;for(let I of[-1,1])for(let U of[120,160,205,250])for(let F of[-.75,-.45,.1,.5,.8])for(let B of[-20,-6,9]){let C=T+F*(E-x)*.5,z=new it(e.X(C)+I*U,b.deckY+B,C),D=h(z)+5;if(z.y<D&&(z.y=D),z.y>b.deckY+26)continue;let L=0;for(let N of[.15,.35,.5,.65,.85]){let H=x+(E-x)*N;p(z,new it(e.X(H),b.deckY-4,H),9)&&(L+=1)}L+=I*.35*-1-Math.abs(z.y-b.deckY+4)*.012-Math.abs(U-190)*.003+(F<0?.25:0),(!M||L>M.score)&&(M={p:z,score:L})}let P=M.p;return{end:v+t.length+40,update(I,U,F,B,C){B.pos.copy(P),B.pos.y+=2.2*ul(0,16,U),B.pos.x+=5*ul(0,18,U);let z=Fn((I.s-60-_)/(v-_),.12,.88),D=x+(E-x)*ae(.5,z,.6);B.target.set(e.X(D),b.deckY-9,D),B.fov=44,B.near=1,B.free=!0,B.shadow={half:[70,260],at:1}}}}},seat:{label:"Window seat",secs:[9,13],interior:!0,fits:()=>!0,make(m){let f=m.side??-1;return{update(x,E,b,T,_){let v=Math.min(1,x.v/60),M=f*1,P=2.53+.0035*v*r(E*5,5),I=.84;t.localToWorld(rs,M+.004*r(E*.6,3),P,I,T.pos);let U=Fn((1.5-x.aspect)/.9,0,1),F=f*(.74+.3*U+.04*Math.sin(E*.09))+_.yaw,B=-.15+.03*U+_.pitch;t.localToWorld(rs,M+Math.sin(F)*Math.cos(B)*10,P+Math.sin(B)*10,I+Math.cos(F)*Math.cos(B)*10,T.target),T.up.set(0,1,0).applyQuaternion(t.vehicles[rs].quaternion),T.fov=60/_.zoom,T.near=.06,T.held=!0,T.shadow={half:[7,120],at:.12,train:rs}}}}},tunnel:{label:"Tunnel exit",secs:[8,10],once:!0,natural(m){let f=d("tunnel",e.zOfS(m.s)-700),x=e.sOfZ(i.tunnelSpan(f)[1]);for(;x-m.s<10;)f=d("tunnel",f.zc+1),x=e.sOfZ(i.tunnelSpan(f)[1]);return{start:x-Math.max(50,m.v*2.7),seg:f}},make(m,f){let x=e.sOfZ(i.tunnelSpan(f)[1]),E=64,b=u(0,50);return{end:x+t.length+m.v*1.1+60,update(T,_,v,M){let P=T.s-x,I=t.pointAlong(x+E,0,5.6,0),U=h(I)-e.Y(I.z);t.pointAlong(x+E+2*Ft(0,10,_),0,5.6,Math.max(2.6,U+1.5),M.pos),t.pointAlong(x+ae(6,E-8,Ft(0,E+30,P))+(P>t.length?-Ft(0,60,P-t.length)*30:0),0,ae(-.4,.9,Ft(0,70,P)),3.1,M.target);let F=Ft(10,60,P)*Ft(t.length+60,t.length,P)*Math.min(1,T.v/50);M.pos.y+=.028*F*r(_*15,b),M.target.y+=.06*F*r(_*12,b+3),M.fov=ae(31,46,Ft(-10,E,P)),M.near=.25,M.free=!0,M.shadow={half:[34,150],at:.8}}}}},station:{label:"Platform",secs:[8,11],once:!0,natural(m){let f=d("town",e.zOfS(m.s)-100),x=e.sOfZ(f.town.z);for(;x-m.s<30;)f=d("town",f.zc+1),x=e.sOfZ(f.town.z);return{start:x-Math.max(90,m.v*3),seg:f}},make(m,f){let x=i.features(f).plan,E=e.sOfZ(x.zc+30),b=x.side,T=u(0,50);return{end:E+t.length+m.v*2,update(_,v,M,P){let I=_.s-E;t.pointAlong(E,0,b*6.1,2.75,P.pos),t.pointAlong(E+(I<-10?Fn(I,-60,-12):ae(-12,46,Ft(0,t.length*1.15,I))),0,b*.6,2.35,P.target);let U=Ft(-20,10,I)*Ft(t.length+40,t.length,I);P.pos.y+=.012*U*r(v*11,T),P.fov=42,P.near=.15,P.free=!0,P.shadow={half:[24,130],at:.7}}}}},cab:{label:"Driver's cab",secs:[9,12],fits:()=>!0,make(){return{update(m,f,x,E,b){let T=Math.min(1,m.v/60);t.localToWorld(0,0,2.74+.004*T*r(f*6,9),4.5,E.pos);let _=b.yaw,v=-.085+b.pitch;t.localToWorld(0,Math.sin(_)*Math.cos(v)*20,2.74+Math.sin(v)*20,4.5+Math.cos(_)*Math.cos(v)*20,E.target),E.up.set(0,1,0).applyQuaternion(t.vehicles[0].quaternion),E.fov=58/b.zoom,E.near=.08,E.held=!0,E.shadow={half:[30,150],at:.5}}}}}};for(let[m,f]of Object.entries(g))f.id=m;function y(m){let f=i.lineStateAt(m.z);return!f.tunnel||Math.abs(m.x-e.X(m.z))>6.2||m.y-e.Y(m.z)>8.5?0:Ft(0,30,Math.min(m.z-f.span[0],f.span[1]-m.z))}return{shots:g,inBore:y,groundAt:h}}var Xd=1100,qd=2500,by=1300,Sy=2700,Yd=220;function Zd(n,{url:t,workers:e=Math.max(2,Math.min(3,(navigator.hardwareConcurrency||4)-2))}={}){let i=[],s=new Map,o=[],r=1;for(let b=0;b<e;b++){let T=new Worker(t),_={worker:T,busy:!1};T.onmessage=v=>{_.busy=!1;let{id:M,data:P,error:I}=v.data,U=s.get(M);s.delete(M),U&&(I?U.reject(new Error(I)):U.resolve(P)),a()},T.onerror=v=>console.error("[streamer] worker error",v.message),T.postMessage({type:"init",seed:n.seed}),i.push(_)}function a(){for(let b of i){if(b.busy||!o.length)continue;let T=0;for(let v=1;v<o.length;v++)o[v].priority<o[T].priority&&(T=v);let[_]=o.splice(T,1);b.busy=!0,b.worker.postMessage({type:_.type,index:_.index,id:_.id})}}function l(b,T,_){let v=r++,M=new Promise((P,I)=>s.set(v,{resolve:P,reject:I}));return o.push({id:v,type:b,index:T,priority:_}),{id:v,promise:M}}let c=[],h=[],d=new Map,u=new Map,p=[0],g=(b,T,_)=>[Math.floor((b-T)/Ze),Math.floor((b+_)/Ze)];function y(){let b=new Map;return p.forEach((T,_)=>{let[v,M]=g(T,Xd,qd);for(let P=v;P<=M;P++){let I=(P+.5)*Ze-T,U=(I>=0?I:-I*1.8)+_*150;(!b.has(P)||b.get(P)>U)&&b.set(P,U)}}),b}function m(){let b=new Map;for(let T of p)for(let _ of n.layout.inRange(T-by,T+Sy))b.set(_.index,_);return b}function f(){let b=y();for(let[_,v]of b){let M=d.get(_);if(M){if(M.state==="queued"){let P=o.find(I=>I.id===M.jobId);P&&(P.priority=v)}}else{M={state:"queued",data:null},d.set(_,M);let P=l("chunk",_,v);M.jobId=P.id,P.promise.then(I=>{d.get(_)===M&&(M.data=I,M.state="ready")},I=>{console.error(`[streamer] chunk ${_}: ${I.message}`),d.delete(_)})}}for(let[_,v]of d){if(b.has(_))continue;let M=(_+.5)*Ze;if(!p.some(P=>M>P-Xd-Yd&&M<P+qd+Yd)){if(v.state==="live")for(let P of c)P.remove(_);if(v.state==="queued"){let P=o.findIndex(I=>I.id===v.jobId);P>=0&&(o.splice(P,1),s.delete(v.jobId))}d.delete(_)}}let T=m();for(let[_,v]of T){if(u.has(_))continue;let M={seg:v,state:"ready",water:null};if(u.set(_,M),v.type==="lake"||v.type==="river"||v.type==="viaduct"){M.state="queued";let P=Math.min(...p.map(U=>Math.abs(v.zc-U)))*.5,I=l("water",_,P);M.jobId=I.id,I.promise.then(U=>{u.get(_)===M&&(M.water=U,M.state="ready")},U=>{console.error(`[streamer] water ${_}: ${U.message}`),M.state="ready"})}}for(let[_,v]of u)if(!T.has(_)){if(v.state==="live")for(let M of h)M.remove(v.seg);u.delete(_)}a()}function x(b=1){let T=0,_=[];for(let[v,M]of d)M.state==="ready"&&_.push([v,M]);if(_.length){_.sort((v,M)=>{let P=Math.min(...p.map(U=>Math.abs((v[0]+.5)*Ze-U))),I=Math.min(...p.map(U=>Math.abs((M[0]+.5)*Ze-U)));return P-I});for(let[v,M]of _){if(T>=b)break;for(let P of c)P.add(M.data);M.state="live",M.data=null,T++}}for(let v of u.values()){if(T>=b)break;if(v.state==="ready"){for(let M of h)M.add(v.seg,v.water);v.state="live",v.water=null,T++}}return T}function E(b,T=500,_=1300){let[v,M]=g(b,T,_);for(let P=v;P<=M;P++)if(d.get(P)?.state!=="live")return!1;for(let P of n.layout.inRange(b-T,b+_))if(u.get(P.index)?.state!=="live")return!1;return!0}return{run(b){let T=l(b,0,-1e9);return a(),T.promise},onChunk(b){c.push(b)},onSegment(b){h.push(b)},setFocus(...b){p=b,f()},apply:x,isReady:E,get pending(){return o.length+i.filter(b=>b.busy).length},dispose(){for(let b of i)b.worker.terminate()}}}var Ey=.5*(Math.sqrt(3)-1),oa=(3-Math.sqrt(3))/6,jo=[1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1];function $d(n){let t=In(n),e=new Uint8Array(256);for(let c=0;c<256;c++)e[c]=c;for(let c=255;c>0;c--){let h=Math.floor(t()*(c+1)),d=e[c];e[c]=e[h],e[h]=d}let i=new Uint8Array(512),s=new Uint8Array(512);for(let c=0;c<512;c++)i[c]=e[c&255],s[c]=(i[c]&7)*2;function o(c,h){let d=(c+h)*Ey,u=Math.floor(c+d),p=Math.floor(h+d),g=(u+p)*oa,y=c-u+g,m=h-p+g,f=y>m?1:0,x=y>m?0:1,E=y-f+oa,b=m-x+oa,T=y-1+2*oa,_=m-1+2*oa,v=u&255,M=p&255,P=0,I=.5-y*y-m*m;if(I>0){let B=s[v+i[M]];I*=I,P+=I*I*(jo[B]*y+jo[B+1]*m)}let U=.5-E*E-b*b;if(U>0){let B=s[v+f+i[M+x]];U*=U,P+=U*U*(jo[B]*E+jo[B+1]*b)}let F=.5-T*T-_*_;if(F>0){let B=s[v+1+i[M+1]];F*=F,P+=F*F*(jo[B]*T+jo[B+1]*_)}return 70*P}function r(c,h,d=4,u=.5,p=2.03){let g=0,y=.5,m=1;for(let f=0;f<d;f++)g+=y*o(c*m+f*17.13,h*m-f*9.71),m*=p,y*=u;return g}function a(c,h,d=4){let u=0,p=.5,g=1,y=1;for(let m=0;m<d;m++){let f=1-Math.abs(o(c*g+m*31.7,h*g+m*3.3));f*=f,u+=f*p*y,y=f,g*=2.07,p*=.5}return Math.min(1,u)}return{noise2:o,noise1:(c,h=0)=>o(c,h*57.31+.5),fbm:r,ridged:a}}var Ty={fields:[480,760],lake:[640,860],pine:[460,700],tunnel:[620,760],viaduct:[760,900],town:[600,700],river:[420,560]},Kd=[["fields",2600],["fields",650],["lake",880],["pine",560],["tunnel",680],["viaduct",840],["fields",620],["town",640],["river",480]],Jd=["Ash","Elm","Mill","Kings","Alder","Raven","Stone","Otter","Hollin","Brack","Wick","Thorn","Marl","Fern","Gold","Harrow","Linden","Cray","Wren","Birch"],jd=["ford","combe","bury","wick","stead","ley","brook","mere","holt","by","dale","worth","field","gate","moor","thorpe"],wy=["","",""," Halt"," Junction"," Road"," Vale"," St. Anne"];function Qd(n){let t=[],e=new eo(no(n,77)),i=li,s=[],o=null,r=new Set;function a(p){for(let g=0;g<20;g++){let y=p.pick(Jd)+p.pick(jd)+p.pick(wy);if(!r.has(y))return r.add(y),y}return p.pick(Jd)+p.pick(jd)}function l(){let p=["fields","lake","pine","tunnel","viaduct","town","river","fields"];for(let g=0;g<60;g++){let y=e.shuffle(p.slice()),m=y.indexOf("tunnel"),f=e.chance(.6)?"viaduct":"lake",x=y.indexOf(f);y.splice(x,1),y.splice(y.indexOf("tunnel")+1,0,f);let E=m>=0,b=o;for(let T of y){if(T===b){E=!1;break}if(T==="town"&&(b==="tunnel"||b==="viaduct")||b==="town"&&(T==="tunnel"||T==="viaduct")){E=!1;break}b=T}if(E||g===59){s=y;return}}}function c(p,g){let y=t.length,m=new eo(no(n,1e3+y,p.length*131+p.charCodeAt(0))),f=i,x=f+g,E=(f+x)/2,b={index:y,type:p,z0:f,z1:x,zc:E,length:g,side:m.sign(),seed:no(n,y,4242)};p==="lake"?(y===2&&(b.side=1),b.lake={z:E+m.range(-40,60),offset:m.range(190,260),rx:m.range(120,165),rz:m.range(230,Math.min(320,g*.4))}):p==="viaduct"?b.valley={z:E+m.range(-20,20),half:m.range(205,245),depth:m.range(48,64),phase:m.range(0,6.283),amp:m.range(45,85)}:p==="tunnel"?b.ridge={z:E+m.range(-25,25),half:m.range(190,230),height:m.range(46,62),phase:m.range(0,6.283)}:p==="river"?b.river={z:E+m.range(-50,50),width:m.range(13,19),phase:m.range(0,6.283),amp:m.range(35,70),skew:m.range(-.25,.25)}:p==="town"&&(b.town={z:E,name:a(m)}),t.push(b),i=x,o=p}function h(){if(t.length<Kd.length){let[m,f]=Kd[t.length];c(m,f);return}s.length||l();let p=s.shift(),[g,y]=Ty[p];c(p,Math.round(e.range(g,y)))}function d(p){for(;i<=p;)h()}function u(p){d(p+1);let g=0,y=t.length-1;for(;g<y;){let m=g+y+1>>1;t[m].z0<=p?g=m:y=m-1}return g}return{segments:t,ensure:d,segmentAt(p){return t[u(p)]},inRange(p,g){d(g+1);let y=[];for(let m=u(Math.max(p,li));m<t.length&&t[m].z0<=g;m++)y.push(t[m]);return y},nextOfType(p,g){let y=u(g);for(;;){y>=t.length&&h();let m=t[y];if(m.type===p&&m.zc>g)return m;y++}}}}var Rl=1,Cl=2;function tp(n,t){let e=_=>66*t.noise1(_/1280,3)+15*t.noise1(_/540,8),i=_=>3*t.noise1(_/1750,12)+.9*t.noise1(_/690,19),s=new Map,o=new Map;function r(_){let v=Math.floor(_/128),M=o.get(v);return M||(M=n.inRange(v*128-440,v*128+570).filter(P=>P.type==="town"||P.type==="viaduct"||P.type==="river"),o.set(v,M)),M}function a(_){let v=s.get(_.index);if(!v){let M=_.type==="viaduct"?_.valley.z:_.type==="river"?_.river.z:_.town.z;v={zc:M,dx:(e(M+5)-e(M-5))/10,y:i(M)},s.set(_.index,v)}return v}function l(_){let v=(e(_+2)-e(_-2))/4;for(let M of r(_)){if(M.type!=="town")continue;let P=a(M),I=Ft(430,165,Math.abs(_-P.zc));I>0&&(v=ae(v,P.dx,I))}return v}let c=[e(li)];function h(_){for(;c.length<=_;){let v=li+(c.length-1)*Cl;c.push(c[c.length-1]+l(v+Cl/2)*Cl)}}function d(_){let v=Math.max(1,(_-li)/Cl),M=Math.floor(v);h(M+2);let P=v-M,I=c[M-1],U=c[M],F=c[M+1],B=c[M+2];return U+.5*P*(F-I+P*(2*I-5*U+4*F-B+P*(3*(U-F)+B-I)))}function u(_){let v=i(_);for(let M of r(_)){let P=a(M),I=M.type==="viaduct"?420:320,U=Ft(I,I-170,Math.abs(_-P.zc));U>0&&(v=ae(v,P.y,U))}return v}let p=_=>(d(_+1)-d(_-1))/2,g=_=>(u(_+1)-u(_-1))/2,y=[0],m=d(li),f=u(li);function x(){let _=li+y.length*Rl,v=d(_),M=u(_);y.push(y[y.length-1]+Math.hypot(v-m,M-f,Rl)),m=v,f=M}function E(_){let v=Math.max(0,(_-li)/Rl),M=Math.floor(v);for(;y.length<=M+1;)x();return y[M]+(y[M+1]-y[M])*(v-M)}function b(_){for(;y[y.length-1]<=_;)x();let v=0,M=y.length-1;for(;M-v>1;){let I=v+M>>1;y[I]<=_?v=I:M=I}let P=y[M]-y[v]||1;return li+(v+(_-y[v])/P)*Rl}function T(_,v={}){let M=b(_),P=p(M),I=g(M),U=Math.hypot(P,I,1);v.s=_,v.x=d(M),v.y=u(M),v.z=M,v.tx=P/U,v.ty=I/U,v.tz=1/U;let F=Math.hypot(P,1);v.sx=1/F,v.sz=-P/F,v.heading=Math.atan2(P,1);let B=(p(M+6)-p(M-6))/12;return v.curvature=B/Math.pow(1+P*P,1.5),v}return{X:d,Y:u,slopeX:p,slopeY:g,sOfZ:E,zOfS:b,frameAt:T}}var ep=6;function np(n){let t=new eo(no(n.seed,99)),e=n.town.z,i=n.side,s={side:i,zc:e,platformLen:92,platformInner:2.35,platformOuter:7.6,building:{d:i*12.4,z:e-6,length:24,depth:7.5},waterTower:{d:-i*8.5,z:e+58},signalBox:{d:-i*7.2,z:e-66},crossingZ:e+118},o=[{d:i*30,z0:e-170,z1:e+170,width:6.5},{d:i*68,z0:e-130,z1:e+120,width:5.5},{d:-i*34,z0:e-90,z1:e+130,width:4.5}],r=[{z:s.crossingZ,d0:-i*90,d1:i*120,width:5},{z:e-74,d0:i*22,d1:i*110,width:4.5}],a={d:i*(94+t.range(-6,8)),z:e+t.range(-52,24),yaw:t.range(-.2,.2)},l=[],c=(d,u,p)=>{if(Math.abs(d-s.building.d)<14&&Math.abs(u-s.building.z)<24||Math.hypot(d-a.d,u-a.z)<p+17)return!0;for(let g of r)if(Math.abs(u-g.z)<g.width/2+p*.8&&d*Math.sign(g.d1)>-90)return!0;for(let g of o)if(Math.abs(d-g.d)<g.width/2+3.2&&u>g.z0-4&&u<g.z1+4)return!0;for(let g of l)if(Math.hypot(d-g.d,u-g.z)<p+g.radius+1.2)return!0;return Math.abs(d)<14};for(let d of o)for(let u=d.z0+6;u<d.z1;u+=t.range(11,16))for(let p of[-1,1]){if(!t.chance(.82))continue;let g=t.int(0,ep-1),y=g>=4?7.2:5.6,m=d.d+p*(d.width/2+t.range(5.2,8.2)),f=u+t.range(-2,2);c(m,f,y)||l.push({d:m,z:f,radius:y,variant:g,yaw:(p>0?-Math.PI/2:Math.PI/2)+t.range(-.08,.08),scale:t.range(.9,1.12),tint:t.next()})}for(let d=0;d<40;d++){let u=(t.chance(.75)?i:-i)*t.range(40,165),p=e+t.range(-210,210),g=t.int(0,ep-1),y=7;c(u,p,y)||l.push({d:u,z:p,radius:y,variant:g,yaw:t.range(0,Math.PI*2),scale:t.range(.85,1.05),tint:t.next()})}let h=[];for(let d=e-s.platformLen/2+8;d<=e+s.platformLen/2-6;d+=15.5)h.push({d:i*6.4,z:d,kind:"platform"});for(let d of o)for(let u=d.z0+10;u<d.z1;u+=34)h.push({d:d.d+d.width/2+.6,z:u+t.range(-3,3),kind:"street"});return{name:n.town.name,zc:e,side:i,station:s,streets:o,lanes:r,church:a,houses:l,lamps:h}}var ip=720;function sp(n,t,e){let i=new Map,s=new Map;function o(w){let S=Math.floor(w/100),R=s.get(S);if(!R){R=n.inRange(S*100-ip,S*100+100+ip).filter(A=>A.type!=="fields"&&A.type!=="pine");let W={tunnel:0,viaduct:1,river:2,lake:3,town:4};R.sort((A,O)=>W[A.type]-W[O.type]||A.index-O.index),s.set(S,R)}return R}function r(w){let S=i.get(w.index);if(S)return S;if(w.type==="lake"){let{z:R,offset:W,rx:A,rz:O}=w.lake;S={cz:R,cx:t.X(R)+w.side*W,rx:A,rz:O,offset:W,side:w.side,level:t.Y(R)-3.4}}else if(w.type==="viaduct"){let R=w.valley,W=t.Y(R.z);S={zv:R.z,xv:t.X(R.z),half:R.half,depth:R.depth,phase:R.phase,amp:R.amp,deckY:W,floorY:W-R.depth},S.level=S.floorY-.5}else if(w.type==="tunnel"){let R=w.ridge;S={zt:R.z,half:R.half,height:R.height,phase:R.phase}}else if(w.type==="river"){let R=w.river;S={zr:R.z,xr:t.X(R.z),width:R.width,phase:R.phase,amp:R.amp,skew:R.skew,level:t.Y(R.z)-4}}else w.type==="town"?S={zc:w.town.z,side:w.side,y:t.Y(w.town.z),plan:np(w)}:S={};return i.set(w.index,S),S}function a(w,S,R){return S.zv+S.amp*(Math.sin((R-S.xv)*.0042+S.phase)-Math.sin(S.phase))+38*(e.noise1(R/430,w.index)-e.noise1(S.xv/430,w.index))}function l(w,S,R){return a(w,S,R)+34*Math.sin(R/97+S.phase*2)+14*e.noise1(R/61,w.index+3)}function c(w,S,R){return S.zr+S.skew*(R-S.xr)+S.amp*(Math.sin((R-S.xr)*.0085+S.phase)-Math.sin(S.phase))+16*(e.noise1(R/96,w.index)-e.noise1(S.xr/96,w.index))}function h(w,S,R){return(c(w,S,R+2)-c(w,S,R-2))/4}function d(w,S,R){return S.width*(1+.22*e.noise1(R/130,w.index+9))}function u(w,S,R){let W=(S-w.cx)/w.rx,A=(R-w.cz)/w.rz;return Math.sqrt(W*W+A*A)+.17*e.noise2(S/96,R/96)+.07*e.noise2(S/29,R/29)}function p(w,S,R,W,A){let O=Math.abs(R),q=W-1.1;q+=ae(2.4,31,Ft(30,520,O))*e.fbm(w/290,S/290,A?4:3)*1.5,q+=ae(.8,5.5,Ft(14,280,O))*e.fbm(w/78+5.1,S/78-2.7,A?3:2)*1.3,A&&(q+=.16*e.noise2(w/11,S/11)+.05*e.noise2(w/3.3,S/3.3));let k=Ft(560,1900,O);if(k>0){let V=Ft(-.4,.4,e.noise2(w/1900+11,S/1900-4)),X=e.ridged(w/840,S/840,A?4:3);q+=k*(18+235*(X>.46?.46+(X-.46)*.45:X)*V)}return q}function g(w,S,R=!0){let W=t.Y(S),A=w-t.X(S),O=p(w,S,A,W,R),q=o(S);for(let k=0;k<q.length;k++){let V=q[k],X=r(V);if(V.type==="tunnel"){let J=X.zt+34*(Math.sin(A*.0058+X.phase)-Math.sin(X.phase)),j=Math.abs(S-J)/X.half;if(j>=1)continue;let et=(1-j*j)*(1-j*j),rt=.86+.34*e.fbm(w/230,S/230,3)+.3*Ft(60,520,Math.abs(A));O+=X.height*et*rt+7*et*e.ridged(w/95,S/95,3)*Ft(8,60,Math.abs(A))}else if(V.type==="viaduct"){if(Math.abs(S-X.zv)>640)continue;let J=a(V,X,w),j=1+.55*Ft(130,950,Math.abs(w-X.xv)),et=Math.abs(S-J)/(X.half*j);if(et<1.4){et+=.1*e.noise2(w/135,S/135)*Ft(.12,.6,et);let rt=1-Ft(.24,1.06,et);if(rt>0){let K=X.floorY+1.4+2*e.fbm(w/150,S/150,3)+2.2*Ft(0,.3,et)+Math.abs(w-X.xv)*.004;O=ae(O,Math.min(O,Math.max(K,X.level+.45)),rt)}let at=Ft(120,240,Math.abs(A)),gt=Math.abs(S-l(V,X,w))/(1+.4*at);if(gt<16+10*at){let K=X.level-1.7+2.9*Ft(4,14,gt)+Math.max(0,gt-14)*.9*at,Q=2.4*at,st=Q>.01?Math.max(0,Q-Math.abs(O-K)):0;O=Math.min(O,K)-st*st/(4*Math.max(Q,.01))}}}else if(V.type==="river"){if(Math.abs(S-X.zr)>640)continue;let J=Ft(1150,780,Math.abs(A));if(J<=0)continue;let j=h(V,X,w),et=Math.abs(S-c(V,X,w))/Math.sqrt(1+j*j);if(et>=170)continue;let rt=d(V,X,w),at=X.level+1+Math.max(0,et-rt)*.075+.5*e.noise2(w/24,S/24);if(O=ae(O,Math.min(O,at),Ft(170,85,et)*J),et<rt+5){let gt=X.level-2.4+3.3*Ft(rt*.45,rt+4,et);O=ae(O,Math.min(O,gt),J)}}else if(V.type==="lake"){let J=Math.abs(S-X.cz);if(J>X.rz*2.1)continue;let j=X.side*A;if(j>5&&j<X.offset+20){let at=Ft(5,34,j)*Ft(X.rz*1.3,X.rz*.8,J);at>0&&(O=ae(O,Math.min(O,X.level+2+.9*e.noise2(w/45,S/45)),at))}if(Math.abs(w-X.cx)>X.rx*2.1)continue;let et=u(X,w,S);if(et>=1.9)continue;let rt=Math.max(X.level-6.5,X.level+(et-1)*21);O=ae(O,Math.min(O,rt),Ft(1.9,1.28,et)),et<1.06?O=Math.min(O,X.level+(et-1)*14):O=Math.max(O,X.level+.3*Ft(1.06,1.16,et))}else if(V.type==="town"){let J=Ft(310,185,Math.abs(S-X.zc))*Ft(255,150,Math.abs(A));if(J>0){let j=X.y-.62+.22*e.noise2(w/42,S/42)+3.5*Ft(75,245,Math.abs(A))*e.fbm(w/120,S/120,2);O=ae(O,j,J)}}}return O}function y(w,S,R){let W=w,A=w;for(;W>w-R&&S(W-1);)W-=1;for(;A<w+R&&S(A+1);)A+=1;return[W,A]}function m(w){let S=r(w);if(!S.span){let R=W=>g(t.X(W),W,!0)-t.Y(W)>dl;S.span=y(Math.round(S.zt),R,S.half)}return S.span}function f(w){let S=r(w);if(!S.span){let R=w.type==="viaduct"?6:2.7,W=O=>t.Y(O)-g(t.X(O),O,!0)>R,A=Math.round(w.type==="viaduct"?S.zv:S.zr);for(let O=0;O<90&&!W(A);O++)W(A+O)?A+=O:W(A-O)&&(A-=O);S.span=y(A,W,w.type==="viaduct"?340:70)}return S.span}function x(w){let S=o(w);for(let R of S)if(R.type==="tunnel"){let[W,A]=m(R);if(w>W&&w<A)return{tunnel:!0,bridge:!1,segment:R,span:[W,A]}}else if(R.type==="viaduct"||R.type==="river"){let[W,A]=f(R);if(w>W&&w<A)return{tunnel:!1,bridge:!0,segment:R,span:[W,A]}}return{tunnel:!1,bridge:!1,segment:null,span:null}}function E(w,S,R=!0){let W=g(w,S,R),A=o(S);for(let O=0;O<A.length;O++){let q=A[O];if(q.type!=="tunnel")continue;let[k,V]=m(q);if(S<k||S>V)continue;let X=t.Y(S),J=Math.abs(w-t.X(S));if(J<18){let j=X+dl+.2-4*Ft(qr+1,18,J);W=Math.max(W,j);let et=Math.max(Ft(14,0,S-k),Ft(14,0,V-S))*Ft(15,qr,J);et>0&&(W=ae(W,Math.min(W,X+dl+1.2),et))}}return W}function b(w,S){let R=t.slopeX(S);return(w-t.X(S))/Math.sqrt(1+R*R)}function T(w){for(let S of o(w)){if(S.type!=="tunnel")continue;let[R,W]=m(S),A=w<=R?R-w:w>=W?w-W:0;if(A<110)return Ft(110,40,A)}return 0}function _(w,S,R=!0){let W=E(w,S,R);if(Math.abs(w-t.X(S))>130)return W;let O=x(S);if(O.tunnel||O.bridge)return W;let q=Math.abs(b(w,S)),k=t.Y(S)+Kf;if(q<=3.1)return k;let V=W-k,X=T(S),J=Math.max(4.5,V>0?V*ae(1.35,.55,X):-V*1.55);if(V<0&&w<t.X(S)){let rt=ns,at=Ft(rt.z0,rt.z0+50,S)*Ft(rt.z1,rt.z1-50,S);at>0&&(J=ae(J,Math.max(J,-V*6.5,10),at))}let j=Ci((q-3.1)/J),et=ae(j,j*j*(3-2*j),.55);return ae(k,W,et)}function v(w,S){for(let R of o(S)){let W=r(R);if(R.type==="lake"){if(Math.abs(w-W.cx)<W.rx*1.35&&Math.abs(S-W.cz)<W.rz*1.35&&u(W,w,S)<1.07)return W.level}else if(R.type==="river"){if(Math.abs(w-t.X(S))<1150&&Math.abs(S-c(R,W,w))<d(R,W,w)+6)return W.level}else if(R.type==="viaduct"&&Math.abs(S-W.zv)<640&&Math.abs(S-l(R,W,w))<15)return W.level}return null}let M=Math.cos(.23),P=Math.sin(.23),I={id:0,kind:0,edge:0,tint:0,hedge:!1,track:!1,row:0};function U(w,S){let R=ns;if(S<=R.z0||S>=R.z1)return!1;let W=w-t.X(S);if(W<=R.near||W>=R.far)return!1;let A=Math.min(S-R.z0,R.z1-S),O=W>=0,q=W>=R.green,k=Math.abs(W-R.lane),V=Math.abs(W-R.green),X=Math.abs(W-R.hedge);return I.id=q?-3:O?-2:-1,I.kind=q?5:0,I.tint=q?.45:O?.28:.8,I.row=O?0:1,I.edge=Math.min(A,W-R.near,R.far-W,O?Math.min(k+.9,V+1.9,X):99),I.hedge=X<Math.min(k,V)&&A>4,I.track=O&&k<=Math.min(X,V),!0}function F(w,S){if(U(w,S))return I;let R=w*M-S*P,W=w*P+S*M,A=74,O=106,q=Math.floor(R/A),k=Math.floor(W/O),V=1e9,X=1e9,J=0,j=0,et=0,rt=0;for(let Q=-1;Q<=1;Q++)for(let st=-1;st<=1;st++){let lt=q+Q,ft=k+st,vt=(lt+.24+.52*Gt(lt,ft,11))*A,xt=(ft+.24+.52*Gt(lt,ft,12))*O,nt=Math.max(Math.abs(R-vt)/A,Math.abs(W-xt)/O);nt<V?(X=V,et=J,rt=j,V=nt,J=lt,j=ft):nt<X&&(X=nt,et=lt,rt=ft)}let at=((2*J+j)%5+5)%5,gt=Gt(J,j,13);I.id=J*7349+j|0,I.kind=gt<.09?5:gt>.9?0:[0,1,2,3,4][at],I.edge=(X-V)*44,I.tint=Gt(J,j,14);let K=Gt(Math.min(J,et)*31+Math.max(J,et),Math.min(j,rt)*31+Math.max(j,rt),15);return I.hedge=K<.56,I.track=K>.87,I.row=Gt(J,j,16)<.5?0:1,I}function B(w,S,R=90){let W=0;for(let A of n.inRange(S-R,S+R))A.type===w&&(W=Math.max(W,Ft(A.z0-R,A.z0+R*.5,S)*Ft(A.z1+R,A.z1-R*.5,S)));return W}function C(w,S){for(let R of o(S)){if(R.type!=="town")continue;let W=r(R),A=Ft(260,190,Math.abs(S-W.zc))*Ft(190,135,Math.abs(w-t.X(S)));if(A>0)return{m:A,plan:W.plan}}return null}function z(w,S,R,W,A,O){let q=Math.abs(A),k=e.fbm(w/250+3.1,S/250-8.2,3),V=Ft(.13,.34,k)*.62;if(O.pine>0){let et=Ft(.28,.55,e.noise2(w/74-4,S/74+9));V=ae(V,.97-et*.85,O.pine)}if(O.tunnel>0&&(V=ae(V,.85-.45*Ft(.1,.4,e.noise2(w/90,S/90)),O.tunnel)),O.viaduct>0){let et=Ft(.1,.24,W)*(.55+.45*Ft(-.25,.15,k));V=ae(V,Math.max(et,V*.5),O.viaduct)}let X=Ft(430,760,q)*Ft(-.18,.2,e.fbm(w/420,S/420,2));V=Math.max(V,X*.92);let J=R-t.Y(S);V*=Ft(205,135,J+45*e.noise2(w/160,S/160)),V*=Ft(1.25,.8,W);let j=ae(ae(.12,1,Ft(25,120,q)),1,Math.max(O.pine,O.tunnel*.8));return j<.999&&!x(S).tunnel&&(V*=j),Ci(V)}function D(w){return{pine:B("pine",w),tunnel:B("tunnel",w,60),viaduct:B("viaduct",w,70),town:B("town",w),lake:B("lake",w)}}let L={wheatA:ye(12884548),wheatB:ye(14268514),wheatC:ye(11239988),pasture:ye(5663270),pastureB:ye(7700530),stubble:ye(12755560),plough:ye(5915954),meadow:ye(8486710),beet:ye(4544543),beetB:ye(6122020),verge:ye(7828538),dry:ye(11046738),soil:ye(7297603),forest:ye(3551256),forestMoss:ye(4539165),farForest:ye(2568733),rock:ye(8089701),rockWarm:ye(9666666),scree:ye(9208434),sand:ye(9403224),mud:ye(5194544),sedge:ye(5591071),reedBed:ye(7232042),road:ye(9666655),garden:ye(7107638),yard:ye(9074522),track:ye(10521190),cinder:ye(7431250),heath:ye(7233340)},N=[0,0,0];function H(w,S,R,W,A,O,q){let k=q.color,V=q.w,X=q.e,J=Math.abs(A),j=Math.sqrt(Math.max(0,1-W*W))/Math.max(.05,W),et=e.noise2(w/37,S/37),rt=e.noise2(w/9.5+40,S/9.5),at=F(w,S),gt=O.viaduct>.35&&(at.kind===3||at.kind===2)?at.kind===3?4:1:at.kind,K=Ft(900,600,J);V[0]=0,V[1]=0,V[2]=0,V[3]=0,X[0]=0,X[1]=0,X[2]=0;let Q=gt===2?1:gt===3?.9:gt===0?.3:gt===5?.55:0;gt===0?(We(k,L.wheatA,at.tint>.5?L.wheatB:L.wheatC,Math.abs(at.tint-.5)*1.6),V[1]=1):gt===1?(We(k,L.pasture,L.pastureB,at.tint),V[0]=1):gt===2?(We(k,L.stubble,L.dry,at.tint*.6),V[1]=.25,V[0]=.25):gt===3?We(k,L.plough,L.soil,at.tint*.7):gt===5?(We(k,L.beet,L.beetB,at.tint),V[0]=1):(We(k,L.meadow,L.dry,at.tint),V[0]=.9);let st=Ft(3.4,1.4,at.edge)*K;if(st>0){Q*=1-st;let tt=at.track?L.track:L.verge;We(k,k,tt,st),V[1]*=1-st,V[0]=ae(V[0],at.track?0:1,st),at.track&&(X[2]=st*.8)}let lt=Math.max(1-K,Ft(.16,.3,j),O.tunnel,O.viaduct*Ft(.1,.2,j));lt>0&&(We(N,L.meadow,L.heath,Ci(.5+et)),We(k,k,N,lt),V[1]*=1-lt,V[0]=ae(V[0],.8,lt),Q*=1-lt);let ft=J;if(J<20){let tt=x(S);(tt.tunnel||tt.bridge)&&(ft=100)}let xt=S>ns.z0&&S<ns.z1?A<0?Ft(5.5+et*.7,4.5,ft):Ft(11+et*2,8,ft):Ft(10+et*3.5,6,ft);xt>0&&(We(N,L.verge,L.dry,Ci(.55+rt*.8)),We(k,k,N,xt),V[1]*=1-xt,V[0]=ae(V[0],1,xt),X[2]*=1-xt,Q*=1-xt);let nt=z(w,S,R,j,A,O);if(nt>.05){let tt=Ft(.15,.6,nt)*Ft(7,11,ft);We(N,L.forest,L.forestMoss,Ci(.5+rt)),We(N,N,L.farForest,Ft(350,800,J)),We(k,k,N,tt),V[2]=tt,V[1]*=1-tt,V[0]*=1-tt*.65,Q*=1-tt}let $=Math.max(Ft(.62,.95,j+.1*et),Ft(185,235,R-t.Y(S)+30*et)*.9);$>0&&(We(N,L.rock,L.rockWarm,Ci(.5+e.noise2(w/21,R/6))),We(k,k,N,$),V[3]=$,V[0]*=1-$,V[1]*=1-$,V[2]*=1-$*.7,Q*=1-$);let Pt=C(w,S);if(Pt){let tt=Pt.m;We(N,L.garden,L.yard,Ft(-.15,.35,e.noise2(w/14,S/14))),We(k,k,N,tt),V[1]*=1-tt,V[2]*=1-tt,V[0]=ae(V[0],.7,tt),Q*=1-tt;let dt=0;for(let Tt of Pt.plan.streets)S>Tt.z0&&S<Tt.z1&&(dt=Math.max(dt,Ft(Tt.width/2+.9,Tt.width/2-.3,Math.abs(A-Tt.d))));for(let Tt of Pt.plan.lanes)A>Math.min(Tt.d0,Tt.d1)&&A<Math.max(Tt.d0,Tt.d1)&&(dt=Math.max(dt,Ft(Tt.width/2+.9,Tt.width/2-.3,Math.abs(S-Tt.z))));dt>0&&(We(k,k,L.road,dt),X[2]=Math.max(X[2],dt),V[0]*=1-dt)}let St=v(w,S);if(St!==null){let tt=Ft(St+1.9,St+.35,R);tt>0&&(We(N,L.sedge,L.reedBed,Ci(.5+rt*1.4)),We(N,N,L.sand,Ft(.35,.7,e.noise2(w/53+7,S/53))*.5),We(N,N,L.mud,Ft(St+.12,St-1.6,R)),We(k,k,N,tt),X[1]=tt,V[0]*=1-tt,V[1]*=1-tt,V[2]*=1-tt,Q*=1-tt)}let Mt=Ft(4.7,3.25,ft+rt*.75);Mt>0&&(We(k,k,L.cinder,Mt),X[0]=Mt,V[0]*=1-Mt,V[1]*=1-Mt,Q*=1-Mt),q.f&&(q.f[0]=Q,q.f[1]=(at.id>0||at.id<-3)&&at.edge<10?1-at.row:at.row);let pt=1+.13*et+.07*rt+.08*e.noise2(w/170,S/170);return k[0]*=pt,k[1]*=pt,k[2]*=pt,nt}return{features:r,near:o,height:_,natural:E,naturalRaw:g,perpendicularD:b,tunnelSpan:m,bridgeSpan:f,lineStateAt:x,waterLevelAt:v,fieldAt:F,forestAt:z,biomeAt:D,materialAt:H,townInfluence:C,valleyCentre:a,valleyRiverZ:l,riverZ:c,riverSlope:h,riverWidth:d,lakeQ:u}}function op(n=Zf){let t=$d(n),e=Qd(n),i=tp(e,t),s=sp(e,i,t);return{seed:n,noise:t,layout:e,track:i,terrain:s}}function rp(){let n=new Map,t=[],e=0;function i(s,o){s.position.z=o-e,s.updateMatrix(),s.updateMatrixWorld(!0)}return{get z(){return e},anchor(s,o){return n.set(s,o),i(s,o),s},release(s){n.delete(s)},onShift(s){t.push(s)},update(s){let o=Math.floor(s/nu)*nu;if(o===e)return!1;let r=o-e;e=o;for(let[a,l]of n)i(a,l);for(let a of t)a(e,r);return!0}}}var Il=["sunColor","skyZenith","skyMid","skyHorizonSun","skyHorizonAway","skyGlow","fogSun","fogAway","hemiSky","hemiGround","cloudLit","cloudShade"],ap=[{t:0,sunElevation:11,sunIntensity:5.4,hemiIntensity:1,groundFill:.64,fogDensity:19e-5,valleyDensity:.0017,exposure:.98,lamps:0,cloudAmount:.46,glow:1,stars:0,sunColor:16762499,skyZenith:5470889,skyMid:11055803,skyHorizonSun:16174488,skyHorizonAway:14928812,skyGlow:16760178,fogSun:15318412,fogAway:12824998,hemiSky:11779026,hemiGround:9925706,cloudLit:16769206,cloudShade:9671327},{t:.24,sunElevation:6.2,sunIntensity:5,hemiIntensity:.92,groundFill:.68,fogDensity:21e-5,valleyDensity:.0021,exposure:1.02,lamps:0,cloudAmount:.48,glow:1.15,stars:0,sunColor:16755806,skyZenith:4745628,skyMid:9739698,skyHorizonSun:16760184,skyHorizonAway:12889256,skyGlow:16754259,fogSun:15376232,fogAway:10591660,hemiSky:9677010,hemiGround:8346428,cloudLit:16760970,cloudShade:8353936},{t:.46,sunElevation:1.8,sunIntensity:2.9,hemiIntensity:1.12,groundFill:.84,fogDensity:22e-5,valleyDensity:.0022,exposure:1.12,lamps:.3,cloudAmount:.5,glow:1.25,stars:0,sunColor:16742964,skyZenith:4020352,skyMid:9079698,skyHorizonSun:16747588,skyHorizonAway:9666718,skyGlow:16742960,fogSun:13990482,fogAway:8025236,hemiSky:9931956,hemiGround:7817519,cloudLit:16747864,cloudShade:5787507},{t:.6,sunElevation:-1.2,sunIntensity:.62,hemiIntensity:.9,groundFill:1,fogDensity:22e-5,valleyDensity:.002,exposure:1.24,lamps:.78,cloudAmount:.5,glow:.9,stars:.08,sunColor:16738886,skyZenith:2307939,skyMid:5331338,skyHorizonSun:15235150,skyHorizonAway:6120076,skyGlow:15885882,fogSun:10249062,fogAway:5331068,hemiSky:6714542,hemiGround:3353139,cloudLit:15301226,cloudShade:3488348},{t:.78,sunElevation:-4.2,sunIntensity:.3,hemiIntensity:.84,groundFill:1,fogDensity:2e-4,valleyDensity:.0017,exposure:1.38,lamps:1,cloudAmount:.46,glow:.55,stars:.4,sunColor:9080784,skyZenith:1319752,skyMid:3030380,skyHorizonSun:10248816,skyHorizonAway:3424876,skyGlow:11557464,fogSun:5786214,fogAway:3095393,hemiSky:5071004,hemiGround:1907752,cloudLit:8675450,cloudShade:2239306},{t:1,sunElevation:-7.5,sunIntensity:.26,hemiIntensity:.76,groundFill:1,fogDensity:18e-5,valleyDensity:.0014,exposure:1.5,lamps:1,cloudAmount:.42,glow:.28,stars:.85,sunColor:8162504,skyZenith:726580,skyMid:1845844,skyHorizonSun:5720684,skyHorizonAway:2174549,skyGlow:6047336,fogSun:3486799,fogAway:2042442,hemiSky:3755142,hemiGround:1316128,cloudLit:4537952,cloudShade:1449272}],Ay=Object.keys(ap[0]).filter(n=>n!=="t"&&!Il.includes(n)),ra=[{to:.46,seconds:235},{to:.78,seconds:165},{to:1,seconds:110}],Ry=70;function cp({start:n=.04,speed:t=1}={}){let e=ap.map(o=>{let r={...o};for(let a of Il)r[a]=new fe(o[a]);return r}),i={t:n,held:0,params:{}};for(let o of Il)i.params[o]=new fe;function s(o){let r=Fn(o,0,1),a=0;for(;a<e.length-2&&r>e[a+1].t;)a++;let l=e[a],c=e[a+1],h=Ft(0,1,(r-l.t)/(c.t-l.t)),d=ae((r-l.t)/(c.t-l.t),h,.35);for(let u of Ay)i.params[u]=ae(l[u],c[u],d);for(let u of Il)i.params[u].copy(l[u]).lerp(c[u],d);i.params.t=r}return s(n),{params:i.params,get t(){return i.t},set(o){i.t=Fn(o,0,1),i.held=0,s(i.t)},speed:t,update(o){let r=o*this.speed;if(i.t>=1){i.held+=r;return}let a=ra.find(c=>i.t<c.to)||ra[ra.length-1],l=ra[ra.indexOf(a)-1]?.to??0;i.t=Math.min(1,i.t+r*(a.to-l)/a.seconds),s(i.t)},get wantsNewDay(){return i.t>=1&&i.held>Ry},newDay(){i.t=.02,i.held=0,s(i.t)}}}function lp(n){let{track:t,terrain:e}=n;function i(c,h={}){let d=t.slopeX(c),u=Math.hypot(d,1);return h.z=c,h.x=t.X(c),h.y=t.Y(c),h.sx=1/u,h.sz=-d/u,h.heading=Math.atan2(d,1),h.slopeY=t.slopeY(c),h}function s(c,h,d){return[c.x+c.sx*h,c.y+d,c.z+c.sz*h]}let o=[10,24,44,72,110,170,260,380,560,740];function r(c,h,d){let u=-.2;for(let p of o){let y=(e.naturalRaw(c+is[0]*p,d+is[1]*p,!1)-h-2.2)/p;y>u&&(u=y)}return u}function a(c){for(let h of e.near(c)){if(h.type!=="tunnel")continue;let[d,u]=e.tunnelSpan(h);if(c>d&&c<u)return Ft(0,13,Math.min(c-d,u-c))}return 0}function l(c){let h=c.ground.data,d=c.ground.albedo,u=c.z0,p=(g,y,m,f)=>{let x=Math.min(Ii-1.001,Math.max(0,m+Wo)),E=Math.min(to-1.001,Math.max(0,(f-u)/Xo)),b=Math.floor(x),T=Math.floor(E),_=x-b,v=E-T,M=(U,F)=>g[(F*Ii+U)*4+y],P=M(b,T)+(M(b+1,T)-M(b,T))*_,I=M(b,T+1)+(M(b+1,T+1)-M(b,T+1))*_;return P+(I-P)*v};return{height:(g,y)=>p(h,0,g,y),horizon:(g,y)=>p(d,3,g,y)}}return{lineAt:i,side:s,horizonTan:r,tunnelDepth:a,groundSampler:l,track:t,terrain:e,world:n}}var Cu={cabGlow:[0,2.6,8],headlamp:[0,1.9,13.2]};var ca=.65,Iu=340,Pu=1.25,hp=2.5,Qo=[[-3.25,-.87],[-2.74,-.742],[-2.24,-.5],[-1.82,-.278],[-1.36,-.222],[-.45,-.214],[.45,-.214],[1.36,-.222],[1.82,-.278],[2.24,-.5],[2.74,-.742],[3.25,-.87]],Cy=[.46,.34,.2,.1,.03,0,0,.03,.1,.2,.34,.46],Iy=[.02,.075,.07,.035,.008,.006,.006,.008,.035,.07,.075,.02];function Py(n){for(let t=0;t<Qo.length-1;t++){let[e,i]=Qo[t],[s,o]=Qo[t+1];if(n>=e&&n<=s)return i+(o-i)*(n-e)/(s-e)}return-.87}var la=[[0,0],[.021,-.0012],[.0315,-.0052],[.0362,-.0135],[.0362,-.04],[.021,-.05],[.0095,-.059],[.0085,-.128],[.022,-.141],[.068,-.1495],[.07,-.159]];function up(n){let t=[];for(let e of[1,-1])for(let i=0;i<la.length-1;i++){let s=[la[i][0]*e,la[i][1]],o=[la[i+1][0]*e,la[i+1][1]],r=i>=4&&i<=6?6:2;i<3?r=1:i===3&&(r=e===n?4:5);let a=o[0]-s[0],l=o[1]-s[1],c=Math.hypot(a,l)||1,h=-l/c,d=a/c;(h*e<0||Math.abs(h)<1e-6&&d<0)&&(h=-h,d=-d),i===0&&(d=Math.abs(d)),t.push({a:s,b:o,kind:r,na:[h,d],nb:[h,d],i,sign:e})}for(let e of t){if(e.i>2)continue;let i=t.find(a=>a.sign===e.sign&&a.i===e.i-1)??(e.i===0?{na:[0,1],nb:[0,1]}:null),s=t.find(a=>a.sign===e.sign&&a.i===e.i+1),o=(a,l)=>{let c=a[0]+l[0],h=a[1]+l[1],d=Math.hypot(c,h)||1;return[c/d,h/d]},r=[e.na[0],e.na[1]];e.na=e.i===0?[0,1]:o(r,i.flat??i.nb),e.nb=s&&e.i<2?o(r,s.na):r,e.flat=r}return t}function fp({ctx:n,helpers:t,materials:e}){let{scene:i,origin:s}=n,{track:o}=t,r=new Map,a=[];function l(){let w=new Xe({aColor:3,aInfo:4}),S=fl,R=fl-.135;w.set("aColor",...Is(4010023)).set("aInfo",ct.SLEEPER,0,5,0);let W=(A,O,q)=>[[-A,q,-O],[A,q,-O],[A,q,O],[-A,q,O]];return w.hexa(W(1.28,.128,R),W(1.28,.128,S-.022),{top:!0,bottom:!0}),w.hexa(W(1.28,.128,S-.022),W(1.263,.106,S),{bottom:!0}),w.geometry()}function c(){let w=new Xe({aColor:3,aInfo:4}),S=fl;for(let R of[-Qs,Qs]){w.set("aColor",...Is(4861728)).set("aInfo",ct.RUST,0,0,0),w.cube(R,S+.0045,0,.34,.013,.19,{bottom:!0});for(let W of[-1,1]){w.cube(R+W*.087,S+.024,0,.045,.028,.085,{bottom:!0});for(let A of[-.055,.055])w.cylinder(R+W*.132,S+.008,A,.019,.017,.02,6,{smooth:!1}),w.cylinder(R+W*.132,S+.028,A,.01,.008,.016,5,{smooth:!1})}}return w.geometry()}let h=l(),d=c();function u(){let w=Hi(h,e.builtInst,Iu,{name:"sleepers"}),S=Hi(d,e.builtInst,Iu,{name:"rail-fittings"}),R=w.userData.data;return S.instanceMatrix=w.instanceMatrix,S.geometry.setAttribute("iData",R),S.userData.data=R,i.add(w,S),{timber:w,iron:S,data:R}}let p=()=>a.pop()??u();a.push(u());let g=up(1),y=up(-1);function m(w,S,R,W,A,O,q,k,V,X,J,j,et,rt,at){w.p.push3(S,R,W),w.n.push3(A,O,q),w.u.push2(k,V),w.x.aTrack.push4(X,J,j,et),w.x.aSide.push2(rt,at),w.count++}function*f(w){let S=w.z0,R=t.groundSampler(w),W=Math.round(Ze/Pu)+1,A=o.sOfZ(S),O=Math.floor(A/65)*65,q=Math.floor(A/18.3)*18.3,k=[];for(let K=0;K<=10;K++){let Q=S+K/10*Ze,st=t.terrain.lineStateAt(Q);k.push(st.bridge?t.horizonTan(o.X(Q),o.Y(Q),Q):R.horizon(0,Q))}let V=K=>{let Q=Math.min(9.999,Math.max(0,(K-S)/Ze*10)),st=Math.floor(Q);return k[st]+(k[st+1]-k[st])*(Q-st)},X=new Xe({aTrack:4,aSide:2}),J=Qo.length,j=X.size,et=Array.from({length:J},()=>[0,0]);for(let K=0;K<W;K++){let Q=S+K*Pu,st=t.lineAt(Q,{}),lt=o.sOfZ(Q),ft=Math.round(Q/Pu),vt=V(Q),xt=t.tunnelDepth(Q);for(let nt=0;nt<J;nt++){let $=Qo[nt][0]+(Gt(ft,nt,71)-.5)*Cy[nt],Pt=Qo[nt][1]+(Gt(ft,nt,72)-.5)*Iy[nt];et[nt][0]=$,et[nt][1]=Pt}for(let nt=0;nt<J;nt++){let $=et[Math.max(0,nt-1)],Pt=et[Math.min(J-1,nt+1)],St=Pt[0]-$[0],Mt=Pt[1]-$[1],pt=Math.hypot(St,Mt)||1,tt=-Mt/pt,dt=St/pt,Tt=et[nt][0],Y=et[nt][1];m(X,st.x+st.sx*Tt,st.y+Y,Q-S+st.sz*Tt,st.sx*tt,dt,st.sz*tt,lt-O,Tt,0,vt,xt,Tt,0,0)}}for(let K=0;K<W-1;K++)for(let Q=0;Q<J-1;Q++){let st=j+K*J+Q,lt=st+J,ft=st+1,vt=lt+1;X.idx.push3(st,lt,ft),X.idx.push3(ft,lt,vt)}yield;let rt=Math.round(Ze/hp)+1,at=[];for(let K=0;K<rt;K++){let Q=S+K*hp,st=t.lineAt(Q,{});at.push({f:st,s:o.sOfZ(Q)-q,horizon:V(Q),tunnel:t.tunnelDepth(Q)})}for(let[K,Q]of[[-Qs,g],[Qs,y]]){for(let st of Q){let lt=X.size,ft=st.i*.03;for(let nt=0;nt<rt;nt++){let{f:$,s:Pt,horizon:St,tunnel:Mt}=at[nt];for(let pt=0;pt<2;pt++){let tt=pt?st.b:st.a,dt=pt?st.nb:st.na,Tt=K+tt[0];m(X,$.x+$.sx*Tt,$.y+tt[1],$.z-S+$.sz*Tt,$.sx*dt[0],dt[1],$.sz*dt[0],Pt,ft+pt*.03,st.kind,St,Mt,Tt,$.sx*tt[0],$.sz*tt[0])}}let vt=X.idx.length;X.orientedTri(lt,lt+2,lt+1);let xt=X.idx.a[vt+1]!==lt+2;X.idx.length=vt;for(let nt=0;nt<rt-1;nt++){let $=lt+nt*2,Pt=$+2;xt?(X.idx.push3($,$+1,Pt),X.idx.push3($+1,Pt+1,Pt)):(X.idx.push3($,Pt,$+1),X.idx.push3($+1,Pt,Pt+1))}}yield}let gt=o.sOfZ(S+Ze);for(let K=Math.ceil(A/18.3);K*18.3<gt;K++){let Q=o.zOfS(K*18.3),st=t.lineAt(Q,{}),lt=V(Q),ft=t.tunnelDepth(Q),vt=new le().makeRotationY(st.heading);vt.setPosition(st.x,st.y,Q-S),X.push(vt);for(let xt of[-Qs,Qs])for(let nt of[-1,1]){X.set("aTrack",3,lt,ft,xt).set("aSide",0,0);let $=xt+nt*.0185;X.cube($,-.0945,0,.017,.07,.46);for(let Pt of[-.165,-.062,.062,.165])X.cube(xt+nt*.033,-.094,Pt,.016,.03,.03)}X.pop()}return yield,X.geometry()}let x=new le,E=new je,b=new On(0,0,0,"YXZ"),T=new it,_=new it(1,1,1),v={};function M(w,S){let R=w.z0,W=t.groundSampler(w),A=o.sOfZ(R),O=o.sOfZ(R+Ze),q=0,k=0,V=!1,X=-1,J=S.data.array;for(let j=Math.ceil(A/ca);j*ca<O&&q<Iu;j++){let et=o.zOfS(j*ca),rt=t.lineAt(et,v),at=Math.floor((et-R)/20);at!==X&&(X=at,V=t.terrain.lineStateAt(et).bridge,k=V?t.horizonTan(rt.x,rt.y,et):W.horizon(0,et));let gt=Gt(j,81),K=Gt(j,82),Q=Gt(j,83);b.set(-Math.atan(rt.slopeY),rt.heading+(gt-.5)*.034,(K-.5)*.006),E.setFromEuler(b),T.set(rt.x,rt.y+(Q-.5)*.008,et-R),x.compose(T,E,_),x.toArray(S.timber.instanceMatrix.array,q*16),J[q*4]=Gt(j,84),J[q*4+1]=k,J[q*4+2]=t.tunnelDepth(et),J[q*4+3]=gt,q++}S.timber.count=q,S.iron.count=q,S.timber.instanceMatrix.needsUpdate=!0,S.data.needsUpdate=!0,S.timber.computeBoundingSphere(),S.iron.boundingSphere=S.timber.boundingSphere.clone(),s.anchor(S.timber,R),s.anchor(S.iron,R)}function*P(w){let S=r.get(w.index),R=yield*f(S.data);yield;let W=new he(R,e.track);W.name="trackway",W.receiveShadow=!0,W.castShadow=!1,W.matrixAutoUpdate=!1,s.anchor(W,w.z0),i.add(W),S.mesh=W,yield,S.slot=p(),M(S.data,S.slot),S.slot.timber.visible=S.slot.iron.visible=!1,S.data=null}let I=2,U=34,F=150;function B(){let w=new Xe({aColor:3,aInfo:4});w.set("aColor",...Is(8550250)).set("aInfo",ct.STONE,0,0,0);let S=[[1.05,.05,.1],[-.9,-.05,-.12],[.12,.66,-.08],[-.05,-.6,.05],[.1,.08,.86],[-.14,-.02,-.98]],R=[[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]];for(let[W,A,O]of R){let q=new it().fromArray(S[A]).sub(new it().fromArray(S[W])),k=new it().fromArray(S[O]).sub(new it().fromArray(S[W])),V=q.cross(k).normalize(),X=[0,1,2].map(J=>S[W][J]+S[A][J]+S[O][J]);V.x*X[0]+V.y*X[1]+V.z*X[2]<0&&V.negate(),w.poly([S[W],S[A],S[O]],[V.x,V.y,V.z],[[S[W][0]*.05,S[W][2]*.05],[S[A][0]*.05,S[A][2]*.05],[S[O][0]*.05,S[O][1]*.05]])}return w.geometry()}let C=Hi(B(),e.builtInst,U*F,{name:"ballast-stones"}),z=C.userData.data;C.frustumCulled=!1,C.visible=!1,i.add(C);let D=new Int32Array(U).fill(-2147483648),L=null;function N(w,S,R){let W=C.instanceMatrix.array,A=w*F,O=S*I,q=o.zOfS(O+I*.5),k=t.tunnelDepth(q),V=t.terrain.lineStateAt(q),X=t.lineAt(o.zOfS(O),{}),J=t.lineAt(o.zOfS(O+I),{}),j=t.horizonTan(X.x,X.y,X.z);for(let et=0;et<F;et++){let rt=Pt=>Gt(S,et,Pt),at=rt(1),gt=et<F*.27,K,Q=O+at*I;gt?(Q=(Math.floor(Q/ca)+.5+(rt(2)-.5)*.46)*ca,K=(rt(3)-.5)*2.6):K=(rt(4)<.5?-1:1)*(1.33+Math.pow(rt(3),1.15)*(V.bridge?1.6:1.95));let st=(Q-O)/I,lt=X.x+(J.x-X.x)*st,ft=X.y+(J.y-X.y)*st,vt=X.z+(J.z-X.z)*st,xt=.017+rt(5)*rt(5)*.034,nt=Py(K),$=Math.max(nt,Math.abs(K)>2.8?-.79:-9)+xt*(gt?.1:.28);b.set((rt(6)-.5)*1.1,rt(7)*Math.PI*2,(rt(8)-.5)*1.1),E.setFromEuler(b),T.set(lt+X.sx*K,ft+$,vt+X.sz*K-R),_.set(xt*(.8+rt(9)*.5),xt*(.62+rt(10)*.5),xt*(.8+rt(11)*.5)),x.compose(T,E,_),x.toArray(W,(A+et)*16),z.array[(A+et)*4]=rt(12),z.array[(A+et)*4+1]=j,z.array[(A+et)*4+2]=k,z.array[(A+et)*4+3]=rt(13)}_.set(1,1,1)}function H(w){let S=w.cameraTrue,R=t.lineAt(S.z,v),W=Math.abs(S.x-R.x),A=S.y-R.y;if(W>26||A>14||A<-4||w.interior){C.visible=!1;return}C.visible=!0;let O=w.camera.matrixWorld.elements[10]<0?1:-1,k=Math.floor((o.sOfZ(S.z)+O*18)/I)-(U>>1),V=Math.round(S.z/256)*256;L!==V&&(L=V,D.fill(-2147483648),s.anchor(C,V));let X=0;for(let J=k;J<k+U&&X<(w.jumped||w.dt===0?U:5);J++){let j=(J%U+U)%U;D[j]!==J&&(D[j]=J,N(j,J,V),C.instanceMatrix.addUpdateRange(j*F*16,F*16),z.addUpdateRange(j*F*4,F*4),X++)}X&&(C.instanceMatrix.needsUpdate=!0,z.needsUpdate=!0),C.count=U*F}return{add(w){return r.set(w.index,{data:{index:w.index,z0:w.z0,ground:w.ground},mesh:null,slot:null,z0:w.z0}),P(w)},remove(w){let S=r.get(w);if(S){if(S.mesh&&(s.release(S.mesh),i.remove(S.mesh),S.mesh.geometry.dispose(),S.mesh.dispose?.()),S.slot){for(let R of[S.slot.timber,S.slot.iron])R.count=0,R.visible=!1,s.release(R);a.push(S.slot)}r.delete(w)}},update(w){let S=w.cameraTrue;for(let R of r.values()){let W=Math.max(R.z0-S.z,S.z-R.z0-Ze,0),A=Math.abs(S.x-o.X(R.z0+100)),O=Math.hypot(W,Math.max(0,A-12));R.mesh&&(R.mesh.castShadow=O<170,R.mesh.visible=O<2300),R.slot&&(R.slot.timber.visible=O<400,R.slot.iron.visible=O<95,R.slot.timber.castShadow=O<60)}H(w)},warmup(w){let S=a[a.length-1];for(let R of[S?.timber,S?.iron,C])R&&(w?(R.userData.warmCount=R.count,R.count=Math.max(1,R.count)):R.count=R.userData.warmCount??0)}}}var Ke=-.8,He=-1.12;function Pl(n,t,e,i,s){let{track:o,terrain:r}=n,a=new Map;function l(M){let P=Math.round(M*200),I=a.get(P);if(!I){let U=o.zOfS(M);I=n.lineAt(U,{}),a.set(P,I)}return I}function c(M,P,I){let U=l(M);return[U.x+U.sx*P,U.y+I,U.z-t+U.sz*P]}let h=(M,P,I=0)=>{let U=l(M),F=Math.hypot(1,I);return[U.sx*P/F,I/F,U.sz*P/F]},d=(M,P,I=0)=>{let U=l(M),F=Math.hypot(1,I);return[-U.sz*P/F,I/F,U.sx*P/F]};function u(M,P){let I=l(M);return r.height(I.x+I.sx*P,I.z+I.sz*P)-I.y}let p=12,g=[],y=[],m=[];for(let M=0;M<=p;M++){let P=i+(s-i)*M/p,I=l(P),U=Math.min(u(P,0),-6);g.push(n.horizonTan(I.x,I.y,I.z)),y.push(n.horizonTan(I.x,I.y+U,I.z)),m.push(U)}function f(M,P){let I=Math.min(p-.001,Math.max(0,(M-i)/(s-i)*p)),U=Math.floor(I),F=I-U,B=g[U]+(g[U+1]-g[U])*F,C=y[U]+(y[U+1]-y[U])*F,z=m[U]+(m[U+1]-m[U])*F,D=Math.min(1,Math.max(0,P/z));return B+(C-B)*D}let x=()=>new Xe({aStone:4,aWall:3});function E(M,P,{ledge:I=He,base:U=-200,ao:F=1,soot:B=0,part:C=0}={}){return{aStone:[Math.max(0,I-P),Math.max(0,P-U),F,B],aWall:[e,f(M,P),C]}}function b(M,P,I,U={},F=null){let B=P.map(([D,L,N])=>c(D,L,N)),C=P.map(([D,,L],N)=>E(D,L,Array.isArray(U)?U[N]:U)),z=F??P.map(([D,L,N],H)=>{let w=Array.isArray(I[0])?I[H]:I;if(Math.abs(w[1])>.72)return[D-i,L];let S=l(D);return[Math.abs(w[0]*S.sx+w[2]*S.sz)>.7?D-i:L+(D-i)*.001,N]});M.quad(B[0],B[1],B[2],B[3],I,z,C)}function T(M,P,I,U,F,B,C={},z=null){let D=Math.max(1,Math.ceil((I-P)/U)),L=B.reduce((w,S)=>w+S[0],0)/B.length,N=B.reduce((w,S)=>w+S[1],0)/B.length,H=0;for(let w=0;w<B.length-1;w++){let[S,R]=B[w],[W,A]=B[w+1],O=Math.hypot(W-S,A-R),q=A-R,k=-(W-S),V=Math.hypot(q,k)||1;q/=V,k/=V,q*((S+W)/2-L)+k*((R+A)/2-N)<0&&(q=-q,k=-k);let X={...C,part:z?z[w]:C.part};for(let J=0;J<D;J++){let j=P+(I-P)*J/D,et=P+(I-P)*(J+1)/D,rt=l(j),at=l(et),gt=[rt.sx*q*F,k,rt.sz*q*F],K=[at.sx*q*F,k,at.sz*q*F],Q=Math.abs(k)>.72,st=Q?S*F:R,lt=Q?W*F:A;b(M,[[j,S*F,R],[et,S*F,R],[et,W*F,A],[j,W*F,A]],[gt,K,K,gt],X,[[j-i,st],[et-i,st],[et-i,lt],[j-i,lt]])}H+=O}return H}function _(M,P,I,U,F,B={}){let C=U.map(([D,L])=>c(P,D*I,L)),z=U.map(([,D])=>E(P,D,B));M.poly(C,d(P,F),U.map(([D,L])=>[D,L]),z)}function v(M,P,I,U={},F={}){let B=P,C=I,z=[[B.s0,B.d0,B.y],[B.s1,B.d0,B.y],[B.s1,B.d1,B.y],[B.s0,B.d1,B.y]],D=[[C.s0,C.d0,C.y],[C.s1,C.d0,C.y],[C.s1,C.d1,C.y],[C.s0,C.d1,C.y]],L=(B.s0+B.s1)/2,N=Math.sign(B.d1-B.d0)||1,H=Math.max(.01,B.y-C.y);F.top||b(M,[z[0],z[1],z[2],z[3]],[0,1,0],{...U,part:F.topPart??U.part}),F.bottom||b(M,[D[0],D[1],D[2],D[3]],[0,-1,0],{...U,ao:(U.ao??1)*.6}),F.d0||b(M,[D[0],D[1],z[1],z[0]],h(L,-N,Math.abs(C.d0-B.d0)/H),U),F.d1||b(M,[D[3],D[2],z[2],z[3]],h(L,N,Math.abs(C.d1-B.d1)/H),U),F.s0||b(M,[D[0],D[3],z[3],z[0]],d(B.s0,-1,Math.abs(C.s0-B.s0)/H),F.sOpts??U),F.s1||b(M,[D[1],D[2],z[2],z[1]],d(B.s1,1,Math.abs(C.s1-B.s1)/H),F.sOpts??U)}return{frame:l,P:c,side:h,along:d,ground:u,horizon:f,makeWriter:x,data:E,face:b,sweep:T,cap:_,block:v,s0:i,s1:s,zRef:t,warmth:e}}function Ll(n,t,e,i,s,o){let r=s+.07,a=[[s-.05,He],[s+.2,He+.06],[s+.28,He+.15],[s+.28,Ke-.02],[s+.06,Ke+.02]],l=[[s-.28,Ke-.01],[s-.28,.18],[s-.36,.18],[s-.36,.27],[s-.14,.37],[s+.14,.27],[s+.14,.18],[r,.18],[r,Ke-.01]];for(let c of[-1,1]){n.sweep(t,e,i,o,c,a,{ledge:Ke,part:2}),n.sweep(t,e,i,o,c,l,{ledge:.18},[0,2,2,2,2,2,2,0]);for(let[h,d]of[[e,-1],[i,1]])n.cap(t,h,c,l,d,{ledge:.18,part:0}),n.cap(t,h,c,a,d,{ledge:Ke,part:2})}}function tr(n,t,e,i,s,o){let r=Math.max(1,Math.ceil((i-e)/o)),a=s-.26;for(let l=0;l<r;l++){let c=e+(i-e)*l/r,h=e+(i-e)*(l+1)/r;n.face(t,[[c,-a,Ke],[h,-a,Ke],[h,a,Ke],[c,a,Ke]],[0,1,0],{part:3,ledge:0,ao:.85})}}function ha(n,t,e,i,s=1,o=.82){let r=s/2,a=(l,c)=>({s0:e-r-l,s1:e+r+l,d0:i-r-l,d1:i+r+l,y:c});n.block(t,a(0,o),a(0,Ke-.9),{ledge:o,part:0}),n.block(t,a(.11,o+.18),a(.11,o),{ledge:o+.2,part:2}),n.block(t,a(-r+.06,o+.52),a(.06,o+.18),{ledge:o+.5,part:2},{bottom:!0})}function Nl(n,t,{sa:e,sb:i,halfWidth:s,crown:o,rise:r,halfSpan:a,ring:l,base:c,segments:h=28,voussoir:d=.56,seed:u=1,rand:p}){let g=(e+i)/2,y=(a*a+r*r)/(2*r),m=o-y,f=o-r,x=Math.asin(Math.min(1,a/y)),E=(M,P=y)=>[g+P*Math.sin(M),m+P*Math.cos(M)],b=[];for(let M=0;M<=h;M++)b.push(E(-x+2*x*M/h));let T=[[e,f],...b.map(([M,P])=>[M,P]),[i,f]];for(let M of[-1,1]){let P=s*M;for(let I=0;I<T.length-1;I++){let[U,F]=T[I],[B,C]=T[I+1];B-U<1e-4||n.face(t,[[U,P,F],[B,P,C],[B,P,He],[U,P,He]],[n.side(U,M),n.side(B,M),n.side(B,M),n.side(U,M)],{base:c(U),ledge:He})}}let _=0;for(let M=0;M<h;M++){let P=-x+2*x*M/h,I=-x+2*x*(M+1)/h,[U,F]=E(P),[B,C]=E(I),z=y*(I-P),D=(N,H)=>{let w=n.frame(H),S=-Math.sin(N);return[-w.sz*S,-Math.cos(N),w.sx*S]},L=[-s,-s*.62,s*.62,s];for(let N=0;N<3;N++){let H=S=>Math.abs(S)>=s-.01?.84:.6,w=(S,R,W)=>({base:c(W),ledge:o-.4,ao:H(S)});n.face(t,[[U,L[N],F],[B,L[N],C],[B,L[N+1],C],[U,L[N+1],F]],[D(P,U),D(I,B),D(I,B),D(P,U)],[w(L[N],F,U),w(L[N],C,B),w(L[N+1],C,B),w(L[N+1],F,U)],[[L[N],_],[L[N],_+z],[L[N+1],_+z],[L[N+1],_]])}_+=z}let v=Math.max(7,Math.round(2*x*(y+l*.5)/d));v%2===0&&v++;for(let M of[-1,1])for(let P=0;P<v;P++){let I=P===(v-1)/2,U=.012/y,F=-x+2*x*P/v+U,B=-x+2*x*(P+1)/v-U,C=y-(I?.05:0),z=y+l+(I?.2:(p(P,u)-.5)*.045),D=(I?.19:.1)+p(P,u+3)*.03,L=E(F,C),N=E(B,C),H=E(B,z),w=E(F,z),S=(s+D)*M,R=(s-.02)*M,W=.9+p(P,u+7)*.2,A={base:c(g),ledge:He,part:1,ao:W},O=p(P,u+11)*40,q=V=>V.map(([X,J])=>[X-n.s0+O,J+O*.37]);n.face(t,[[L[0],S,L[1]],[N[0],S,N[1]],[H[0],S,H[1]],[w[0],S,w[1]]],n.side(g,M),A,q([L,N,H,w]));let k=[[w,H,[Math.sin((F+B)/2),Math.cos((F+B)/2)]],[L,w,[-Math.cos(F),Math.sin(F)]],[N,H,[Math.cos(B),-Math.sin(B)]],[L,N,[-Math.sin((F+B)/2),-Math.cos((F+B)/2)]]];for(let[V,X,[J,j]]of k){let et=n.frame(g);n.face(t,[[V[0],R,V[1]],[X[0],R,X[1]],[X[0],S,X[1]],[V[0],S,V[1]]],[-et.sz*J,j,et.sx*J],A,[[0,O],[.5,O],[.5,O+.1],[0,O+.1]])}}return{spring:f,radius:y}}var Vn=3.55,dp=-2.55,pp=3.5,Ly=21.4,Ny=.94,Dy=1/25,Uy=1/27;function*mp({helpers:n,materials:t},e,i){let{track:s,terrain:o}=n,[r,a]=o.bridgeSpan(e),l=o.features(e),c=s.sOfZ(r),h=s.sOfZ(a),d=Math.round((r+a)/2),u=.2+Gt(e.seed,3)*.55,p=Pl(n,d,u,c-4,h+4),g=(C,z)=>Gt(C,z,e.seed&65535),y=Math.max(3,Math.round((h-c)/Ly)),m=(h-c)/y,f=(m-pp)/2,x=dp-f,E=C=>pp/2+Math.max(0,x-C)*Dy,b=C=>Vn+Math.max(0,x-C)*Uy,T=C=>Math.min(-5,p.ground(C,0));yield;let _=p.makeWriter(),v=0,M=()=>{_.size&&(i(_.geometry(),t.masonry,d,{cast:!0,name:`viaduct-${v++}`}),_=p.makeWriter())};for(let C=0;C<=y;C++){if(F(C),yield,C<y){let z=c+C*m;Nl(p,_,{sa:z,sb:z+m,halfWidth:Vn,crown:dp,rise:f,halfSpan:f,ring:Ny,base:T,segments:28,voussoir:.58,seed:C*17+5,rand:g}),U(z,z+m),yield}(C%3===2||C===y)&&(M(),yield)}let P=c-3.4,I=h-c+6.8;for(let C=0;C<4;C++)Ll(p,_,P+I*C/4,P+I*(C+1)/4,Vn,3.2),C%2===1&&M(),yield;tr(p,_,c-3.4,h+3.4,Vn,6),B(c,-1),B(h,1);for(let[C,z]of[[c,-1],[h,1]])for(let D of[-1,1])ha(p,_,C+z*3.9,D*(Vn-.1),1.05,.78);M();function U(C,z){let L=Math.floor((z-C)/.92);for(let N=0;N<L;N++){let H=C+(N+.5)*((z-C)/L);if(!(H-C<1.5||z-H<1.5))for(let w of[-1,1])p.block(_,{s0:H-.15,s1:H+.15,d0:w*(Vn-.02),d1:w*(Vn+.23),y:He+.05},{s0:H-.15,s1:H+.15,d0:w*(Vn-.02),d1:w*(Vn+.08),y:He-.24},{ledge:He,part:2,base:-200,ao:.92},{top:!0})}}function F(C){let z=c+C*m,D=C%5===2,L=g(C,41)<.3?.3+g(C,42)*.35:g(C,43)*.16,N=.86+g(C,44)*.28,H=p.ground(z,0),w=H,S=Math.min(H,x-1);for(let rt of[-1,1])for(let at of[-1,1]){let gt=p.ground(z+rt*(E(S)+.4),at*(b(S)+.4));H=Math.min(H,gt),w=Math.max(w,gt)}let R=Math.min(H-2.2,x-2.5),W=Math.min(-5,w),A=(rt,at=0)=>({s0:z-E(rt)-at,s1:z+E(rt)+at,d0:-b(rt)-at,d1:b(rt)+at,y:rt}),O=x-.46;p.block(_,A(O),A(R),{ledge:O,base:W,ao:.97*N,soot:L},{top:!0,bottom:!0,sOpts:{ledge:O,base:W,ao:.76*N,soot:L}}),p.block(_,A(x+.04,.2),A(O,.2),{ledge:x,base:W,part:2}),p.block(_,A(O,.2),A(O-.24,.02),{ledge:O,base:W,part:2,ao:.8},{top:!0,bottom:!0}),p.block(_,A(He),A(x+.04),{ledge:He,base:W,ao:.98*N,soot:L*.6},{top:!0,bottom:!0,s0:!0,s1:!0});let q=D?4.5:1.55,k=D?1.05:.3;for(let rt of[-1,1]){let at=(K,Q,st=q)=>({s0:z-st/2-Q*.3,s1:z+st/2+Q*.3,d0:rt*(b(K)-.05),d1:rt*(b(K)+k+Q),y:K});if(p.block(_,at(O-.2,0),at(R,D?1.15:.45),{ledge:O,base:W,ao:1.04*N,soot:L*.5},{top:!0,bottom:!0}),D){let K=R+(O-R)*.55,Q=(st,lt)=>({s0:z-q/2-.55-lt*.3,s1:z+q/2+.55+lt*.3,d0:rt*(b(st)-.05),d1:rt*(b(st)+k+.65+lt),y:st});p.block(_,Q(K,0),Q(R,1.1),{ledge:K,base:W,ao:.98*N,soot:L*.4},{top:!0,bottom:!0}),p.block(_,at(K+.75,.04),Q(K,.05),{ledge:K+.8,base:W,part:2},{bottom:!0})}let gt=D?Ke-.1:He;if(p.block(_,at(gt,0),at(x+.04,0),{ledge:He,base:W,ao:1.02*N,soot:L*.5},{top:!D,bottom:!0}),D){let K=(Q,st,lt)=>({s0:z-q/2-Q,s1:z+q/2+Q,d0:rt*(Vn-.1),d1:rt*(Vn+lt+Q),y:st});p.block(_,K(.2,Ke+.1,k),K(0,Ke-.3,k),{ledge:Ke,base:W,part:2}),p.block(_,K(0,.86,k),K(0,Ke+.1,k),{ledge:.86,base:W,ao:N},{bottom:!0,top:!0}),p.block(_,K(.18,1.12,k),K(.18,.86,k),{ledge:1.12,base:W,part:2})}}let V=Math.min(w+.75,x-3.2);if(V>R+1){let rt=1.45+(D?.8:0),at=(gt,K)=>({s0:z-E(gt)-K,s1:z+E(gt)+K,d0:-b(gt)-K-.35,d1:b(gt)+K+.35,y:gt});p.block(_,at(V,rt),at(R,rt+.35),{ledge:V,base:W,part:0,ao:.82,soot:.4},{top:!1,bottom:!0})}let X=Math.min(w+2.3,x-1.8);if(X>R+1){let rt=.68+(D?.7:0),at=(gt,K)=>({s0:z-E(gt)-K,s1:z+E(gt)+K,d0:-b(gt)-K-.2,d1:b(gt)+K+.2,y:gt});p.block(_,at(X,rt),at(R,rt+.15),{ledge:X,base:W,part:0},{top:!0,bottom:!0}),p.block(_,at(X+.38,.12),at(X,rt+.12),{ledge:X+.4,base:W,part:2},{bottom:!0})}let J=p.frame(z),j=o.valleyRiverZ(e,l,J.x),et=l.level-J.y;if(Math.abs(J.z-j)<19&&w<et+1.6){let rt=et+2.4;for(let at of[-1,1]){let gt=b(rt)+.3,K=b(R)+.5,Q=E(rt)+.25,st=E(R)+.4,lt=[z,at*(gt+2.6),rt],ft=[z,at*(K+3.1),R];for(let vt of[-1,1]){let xt=[[z+vt*st,at*K,R],ft,lt,[z+vt*Q,at*gt,rt]],nt=p.along(z,vt),$=p.side(z,at),Pt=[(nt[0]+$[0])*.707,0,(nt[2]+$[2])*.707];p.face(_,xt,Pt,{ledge:rt,base:W,ao:.95}),p.face(_,[[z+vt*Q,at*gt,rt],lt,[z,at*(gt-.4),rt+1.3],[z+vt*.05,at*(gt-.4),rt+1.3]],[Pt[0]*.6,.8,Pt[2]*.6],{ledge:rt+1.3,base:W,part:2})}}}}function B(C,z){let D=C-z*1.4,L=C+z*3.2,N=Math.min(D,L),H=Math.max(D,L),w=10.5,S=Math.min(p.ground(D,-w),p.ground(D,w),p.ground(D,0),p.ground(D-z*2,0))-2.5,R=O=>Math.max(S+1.5,Math.min(-3.4,p.ground(D,O*w)+.9)),W=[[-w,S],[-w,R(-1)],[-Vn-.5,He-.04],[Vn+.5,He-.04],[w,R(1)],[w,S]];((O,q)=>{for(let k=0;k<W.length-1;k++){let[V,X]=W[k],[J,j]=W[k+1];Math.abs(J-V)<.01||p.face(_,[[O,V,S],[O,J,S],[O,J,j],[O,V,X]],q,{ledge:He,base:S+2.5})}})(D,p.along(D,-z));for(let O=0;O<W.length-1;O++){let[q,k]=W[O],[V,X]=W[O+1],J=-(X-k),j=V-q,et=Math.hypot(J,j);J/=et,j/=et;let rt=p.side((N+H)/2,1),at=j>.5&&j<.99;p.face(_,[[N,q,k],[H,q,k],[H,V,X],[N,V,X]],[rt[0]*J,j,rt[2]*J],at?{ledge:90,base:S+2.5,part:4,ao:.95}:{ledge:He,base:S+2.5,part:0},at?[[0,q],[H-N,q],[H-N,V],[0,V]]:null)}for(let O of[-1,1]){let q=[O*(Vn+.5),He+.02],k=[O*w,R(O)+.08],V=D-z*.18,X=D+z*.55;p.face(_,[[V,q[0],q[1]+.16],[X,q[0],q[1]+.16],[X,k[0],k[1]+.16],[V,k[0],k[1]+.16]],[0,1,0],{part:2,ledge:q[1]}),p.face(_,[[X,q[0],q[1]-.14],[X,k[0],k[1]-.14],[X,k[0],k[1]+.16],[X,q[0],q[1]+.16]],p.along(X,z),{part:2,ledge:q[1]+.2}),p.face(_,[[V,q[0],q[1]-.14],[V,k[0],k[1]-.14],[V,k[0],k[1]+.16],[V,q[0],q[1]+.16]],p.along(V,-z),{part:2,ledge:q[1]+.2})}}}function*gp({helpers:n,materials:t},e,i){let{track:s,terrain:o}=n,[r,a]=o.bridgeSpan(e),l=o.features(e),c=s.sOfZ(r)-.6,h=s.sOfZ(a)+.6,d=Math.round((r+a)/2),u=Gt(e.index,77)<.55,p=Pl(n,d,u?.55+Gt(e.seed,5)*.4:.3,c-4,h+4),g=(B,C)=>Gt(B,C,e.seed&65535),y=B=>l.level-p.frame(B).y,m=p.makeWriter();yield;function f(B,C,z,D,{noses:L=!0}={}){let N=Math.min(p.ground(B,-z),p.ground(B,z),p.ground(B,0))-1.2,H=Math.min(N,y(B)-2.2),w=y(B),S=(W,A)=>({s0:B-C/2-A,s1:B+C/2+A,d0:-z-A*.4,d1:z+A*.4,y:W});if(p.block(m,S(D,0),S(H,.28),{ledge:D,base:w-.2},{bottom:!0,top:!0}),p.block(m,S(D+.08,.16),S(D-.24,.16),{ledge:D+.1,base:w-.2,part:2}),!L)return;let R=Math.min(D-.35,w+1.35);for(let W of[-1,1]){let A=(O,q)=>[B,W*(z+2.1+q),O];for(let O of[-1,1]){let q=C/2+.06,k=[[B+O*(q+.24),W*z,H],A(H,.35),A(R,0),[B+O*q,W*z,R]],V=p.along(B,O),X=p.side(B,W),J=[V[0]*.8+X[0]*.6,0,V[2]*.8+X[2]*.6];p.face(m,k,J,{ledge:R,base:w-.25}),p.face(m,[[B+O*q,W*z,R],A(R,0),[B,W*z,R+.95],[B+O*.04,W*z,R+.95]],[J[0]*.65,.76,J[2]*.65],{ledge:R+1,base:w-.25,part:2})}}}function x(B,C,z){let D=B-C*1.2,L=B+C*2.6,N=Math.min(p.ground(D,0),p.ground(D,-9),p.ground(D,9),y(B))-1.6;p.block(m,{s0:Math.min(D,L),s1:Math.max(D,L),d0:-z-.15,d1:z+.15,y:He-.02},{s0:Math.min(D,L),s1:Math.max(D,L),d0:-z-.45,d1:z+.45,y:N},{ledge:He,base:y(B)-.2},{bottom:!0,top:!0});for(let H of[-1,1]){let S=[L-C*1.4,H*(z+.1)],R=[L-C*4.4,H*(z+6.5)],W=He+.05,A=Math.max(y(B)+.8,p.ground(R[0],R[1])+.35),O=.7,q=(V,X,J)=>p.face(m,V,X,J),k=p.along(S[0],-C);q([[S[0],S[1],N],[R[0],R[1],N],[R[0],R[1],A],[S[0],S[1],W]],k,{ledge:W,base:y(B)-.2}),q([[S[0]+C*O,S[1],N],[R[0]+C*O,R[1],N],[R[0]+C*O,R[1],A],[S[0]+C*O,S[1],W]],p.along(S[0],C),{ledge:W}),q([[S[0]-C*.12,S[1],W+.2],[R[0]-C*.12,R[1],A+.2],[R[0]+C*(O+.12),R[1],A+.2],[S[0]+C*(O+.12),S[1],W+.2]],[0,1,0],{part:2,ledge:W+.2}),q([[S[0]-C*.12,S[1],W-.1],[R[0]-C*.12,R[1],A-.1],[R[0]-C*.12,R[1],A+.2],[S[0]-C*.12,S[1],W+.2]],k,{part:2,ledge:W+.3}),q([[R[0],R[1],N],[R[0]+C*O,R[1],N],[R[0]+C*O,R[1],A+.2],[R[0],R[1],A+.2]],p.side(R[0],H),{ledge:A})}}let E=h-c;if(u){let C=Math.max(2,Math.round(E/15.5)),z=E/C,D=2,L=(z-D)/2,N=-1.68,H=0;for(let w=0;w<C;w++)H=Math.max(H,Math.min(L*.55,N-y(c+(w+.5)*z)-.45));H=Math.max(1.4,H);for(let w=0;w<C;w++)Nl(p,m,{sa:c+w*z,sb:c+(w+1)*z,halfWidth:3.55,crown:N,rise:H,halfSpan:L,ring:.55,base:S=>y(S)-.2,segments:18,voussoir:.44,seed:w*13+2,rand:g}),yield;for(let w=1;w<C;w++){f(c+w*z,D,3.55,N-H);for(let S of[-1,1]){let R=c+w*z,W=(A,O)=>({s0:R-.75-A,s1:R+.75+A,d0:S*(3.55-.05),d1:S*(3.55+.3+A),y:O});p.block(m,W(0,.3),W(0,N-H),{ledge:He,base:y(R)-.2},{bottom:!0}),p.block(m,W(.12,.5),W(.12,.3),{ledge:.5,part:2})}}Ll(p,m,c-2.6,h+2.6,3.55,2.6),tr(p,m,c-2.6,h+2.6,3.55,5),x(c,-1,3.55),x(h,1,3.55);for(let[w,S]of[[c,-1],[h,1]])for(let R of[-1,1])ha(p,m,w+S*3.1,R*(3.55-.1),.95,.75);yield,i(m.geometry(),t.masonry,d,{cast:!0,name:"stone-river-bridge"});return}let b=Math.max(2,Math.round(E/19)),T=E/b,_=3.62,v=-2.35;for(let B=1;B<b;B++)f(c+B*T,2.4,3.95,v-.12);x(c,-1,3.8),x(h,1,3.8);for(let[B,C]of[[c,-1],[h,1]])for(let z of[-1,1])ha(p,m,B+C*1.9,z*4.05,1.05,1.05);tr(p,m,c-2.4,c,3.55,3),tr(p,m,h,h+2.4,3.55,3),yield,i(m.geometry(),t.masonry,d,{cast:!0,name:"girder-piers"});let M=ke(),P=p.frame((c+h)/2);Hn(M,n.horizonTan(P.x,P.y,P.z));let I=Gt(e.seed,9)<.5?7223852:4148554,U=(B,C,z,D,L,N,H=L,w=N)=>M.hexa([p.P(B,z,L),p.P(C,z,H),p.P(C,D,H),p.P(B,D,L)],[p.P(B,z,N),p.P(C,z,w),p.P(C,D,w),p.P(B,D,N)]),F=-2.28;for(let B=0;B<b;B++){let C=c+B*T+.18,z=c+(B+1)*T-.18,D=N=>.36+.62*Math.sin(Math.PI*Math.min(1,Math.max(0,N*1.15-.075))),L=16;for(let N of[-1,1]){let H=N*_;for(let w=0;w<L;w++){let S=w/L,R=(w+1)/L,W=C+(z-C)*S,A=C+(z-C)*R;mt(M,ct.IRON,I),U(W,A,H-.035,H+.035,F,D(S),F,D(R)),U(W,A,H-.24,H+.24,D(S)-.03,D(S)+.07,D(R)-.03,D(R)+.07),U(W,A,H-.24,H+.24,F-.1,F+.02),mt(M,ct.RUST,5911590);for(let O=0;O<7;O++){let q=(O+.5)/7,k=W+(A-W)*q,V=D(S+(R-S)*q);for(let X of[V-.13,F+.13])M.cube(...p.P(k,H+N*.048,X),.05,.05,.05,{side0:!0})}}for(let w=0;w<=L;w++){let S=w/L,R=C+(z-C)*S;mt(M,ct.IRON,I),U(R-.045,R+.045,H+N*.03,H+N*.21,F,D(S)-.02),U(R-.045,R+.045,H-N*.2,H-N*.03,F,D(S)-.02),mt(M,ct.RUST,5911590);for(let W=F+.35;W<D(S)-.25;W+=.21)M.cube(...p.P(R,H+N*.222,W),.04,.045,.045)}mt(M,ct.IRON,2302751);for(let w of[C+.25,z-.25])U(w-.3,w+.3,H-.3,H+.3,v-.02,F-.1);yield}for(let N=C+.4;N<z;N+=2.4){mt(M,ct.IRON,2960424),U(N-.09,N+.09,-_,_,-1.75,Ke-.06);let H=Math.min(z-.4,N+2.4);M.beam(p.P(N,-_+.1,-2.1),p.P(H,_-.1,-2.1),.1,.05),M.beam(p.P(N,_-.1,-2.1),p.P(H,-_+.1,-2.1),.1,.05)}for(let N of[-.75,.75])mt(M,ct.IRON,2960424),U(C,z,N-.08,N+.08,-1.5,Ke-.06);mt(M,ct.TIMBER,4208170),U(C-.18,z+.18,-_+.05,_-.05,Ke-.07,Ke),yield}i(M.geometry(),t.built,d,{cast:!0,name:"plate-girders"})}var xn=iu,ti=su,ee=.55,un=-1.05,Gn=9.95,Ce=xn+.035,Oy=100,zy=.3,ho=2,Fy=34,Ps=[3.1,3.8,4.6,5.5,6.6,7.8,9,10.15];function*yp({helpers:n,materials:t},e,i){let{track:s,terrain:o}=n,[r,a]=o.tunnelSpan(e),l=Math.round((r+a)/2);yield*xp({helpers:n,materials:t},e,i,a,1,l),yield,yield*Xy(t,s,r,a,l,i),yield,yield*xp({helpers:n,materials:t},e,i,r,-1,l)}function*xp({helpers:n,materials:t},e,i,s,o,r){let{track:a,terrain:l}=n,c=new Xe({aStone:4,aWall:3}),h=(k,V=0)=>Gt(k,V+(o>0?500:0),e.seed&65535),d=.78,u=n.lineAt(s+o*2,{}),p=n.horizonTan(u.x,u.y+5,s+o*3),g=n.horizonTan(u.x,u.y+12.5,s+o*2),y=(k,V,X)=>{let J=s+o*X;return[a.X(J)+k,a.Y(J)+V,J-r]},m=[0,0,o],f=(k,V)=>{let X=k/3.4,J=(V-9.1)/2.6;return Math.min(1,Math.exp(-(X*X+J*J))*1.25)},x=(k,V,X)=>({aStone:[Math.max(0,(X.ledge??10.4)-V),Math.max(0,V+.9),X.ao??1,X.soot??f(k,V)],aWall:[X.warm??d,X.sky??p+(g-p)*Math.min(1,Math.max(0,(V-5)/7.5)),X.part??0]}),E=(k,V,X={},J=null)=>{let j=k.map(([at,gt,K])=>y(at,gt,K)),et=k.map(([at,gt])=>x(at,gt,X)),rt=J??k.map(([at,gt,K])=>{let Q=Array.isArray(V[0])?V[0]:V;return Math.abs(Q[1])>.72?[at,K]:[Math.abs(Q[2])>.7?at:K,gt]});c.quad(j[0],j[1],j[2],j[3],V,rt,et)},b=(k,V,X,J,j,et,rt={},at=.035)=>{let gt=Math.floor(h(Math.round(k*91+X*7),Math.round(et*13))*997),K=[gt%31*1.37,gt%17*.91],Q={part:1,ao:.9+gt%11/11*.18,...rt},st=St=>St.map(([Mt,pt])=>[Mt+K[0],pt+K[1]]),lt=k+at,ft=V-at,vt=X+at,xt=J-at,nt=et,$=et-at;E([[lt,vt,nt],[ft,vt,nt],[ft,xt,nt],[lt,xt,nt]],m,Q,st([[lt,vt],[ft,vt],[ft,xt],[lt,xt]]));let Pt=(St,Mt)=>E(St,Mt,Q,st(St.map(([pt,tt])=>[pt,tt])));Pt([[k,X,$],[V,X,$],[ft,vt,nt],[lt,vt,nt]],[0,-.7,o*.7]),Pt([[lt,xt,nt],[ft,xt,nt],[V,J,$],[k,J,$]],[0,.7,o*.7]),Pt([[k,X,$],[lt,vt,nt],[lt,xt,nt],[k,J,$]],[-.7,0,o*.7]),Pt([[ft,vt,nt],[V,X,$],[V,J,$],[ft,xt,nt]],[.7,0,o*.7]),$-j>.005&&(E([[k,X,j],[V,X,j],[V,X,$],[k,X,$]],[0,-1,0],Q),E([[k,J,j],[V,J,j],[V,J,$],[k,J,$]],[0,1,0],{...Q,part:rt.part??2}),E([[k,X,j],[k,X,$],[k,J,$],[k,J,j]],[-1,0,0],Q),E([[V,X,j],[V,X,$],[V,J,$],[V,J,j]],[1,0,0],Q))},T=[[-Gn,-1.6]],_=30;for(let k=0;k<=_;k++){let V=Math.PI-k/_*Math.PI;T.push([xn*Math.cos(V),ti+xn*Math.sin(V)])}let v=[0,.34,.68,1],M=10.5,P=(k,V,X,J)=>{for(let j=0;j<v.length-1;j++){let et=(rt,at)=>rt+(M-rt)*v[at];E([[k,et(V,j),ee],[X,et(J,j),ee],[X,et(J,j+1),ee],[k,et(V,j+1),ee]],m,{ledge:10.4,part:zy})}};P(-Gn,-1.6,-7.4,-1.6),P(-7.4,-1.6,-xn,-1.6);for(let k=1;k<T.length-1;k++)P(T[k][0],T[k][1],T[k+1][0],T[k+1][1]);P(xn,-1.6,7.4,-1.6),P(7.4,-1.6,Gn,-1.6);let I=[[-xn,-1.6],...T.slice(1),[xn,-1.6]],U=0;for(let k=0;k<I.length-1;k++){let[V,X]=I[k],[J,j]=I[k+1],et=Math.hypot(J-V,j-X);if(et<1e-4)continue;let rt=j-X,at=-(J-V);rt*-((V+J)/2)+at*(2.2-(X+j)/2)<0&&(rt=-rt,at=-at);let gt=Math.hypot(rt,at);for(let[K,Q,st,lt]of[[un,-.3,.45,.75],[-.3,ee,.8,.32]])E([[V,X,K],[J,j,K],[J,j,Q],[V,X,Q]],[rt/gt,at/gt,0],{ao:st,soot:lt,part:5},[[K,U],[K,U+et],[Q,U+et],[Q,U]]);U+=et}yield;let F=29;for(let k=0;k<F;k++){let V=k===(F-1)/2,X=.0035,J=Math.PI-k/F*Math.PI-X,j=Math.PI-(k+1)/F*Math.PI+X,et=xn-.005,rt=V?xn+1.5:xn+(k%2?.98:1.14),at=ee+(V?.33:.26+h(k,3)*.05),gt=(Mt,pt)=>[pt*Math.cos(Mt),ti+pt*Math.sin(Mt)],K=gt(J,et),Q=gt(j,et),st=gt(j,rt),lt=gt(J,rt),ft=h(k,9)*30,vt={part:1,ao:.9+h(k,5)*.2,soot:f(0,7.5+Math.sin((J+j)/2)*1.4)*.7*Math.sin((J+j)/2)},xt=Mt=>Mt.map(([pt,tt])=>[pt+ft,tt+ft*.31]),nt=[(K[0]+Q[0]+st[0]+lt[0])/4,(K[1]+Q[1]+st[1]+lt[1])/4],$=([Mt,pt])=>{let tt=nt[0]-Mt,dt=nt[1]-pt,Tt=Math.hypot(tt,dt);return[Mt+tt/Tt*.065,pt+dt/Tt*.065]},Pt=[K,Q,st,lt],St=Pt.map($);E(St.map(([Mt,pt])=>[Mt,pt,at]),m,vt,xt(St));for(let Mt=0;Mt<4;Mt++){let pt=Pt[Mt],tt=Pt[(Mt+1)%4],dt=St[Mt],Tt=St[(Mt+1)%4],Y=(pt[0]+tt[0])/2-nt[0],G=(pt[1]+tt[1])/2-nt[1],ht=Math.hypot(Y,G);Y/=ht,G/=ht,E([[pt[0],pt[1],at-.05],[tt[0],tt[1],at-.05],[Tt[0],Tt[1],at],[dt[0],dt[1],at]],[Y*.7,G*.7,o*.7],vt,xt([pt,tt,Tt,dt])),E([[pt[0],pt[1],ee-.03],[tt[0],tt[1],ee-.03],[tt[0],tt[1],at-.05],[pt[0],pt[1],at-.05]],[Y,G,0],vt,xt([pt,tt,tt,pt]))}}let B=36;for(let k=0;k<B;k++){let V=Math.PI-k/B*Math.PI,X=Math.PI-(k+1)/B*Math.PI,J=(st,lt)=>[lt*Math.cos(st),ti+lt*Math.sin(st)],j=J(V,xn+1.22),et=J(X,xn+1.22),rt=J(X,xn+1.44),at=J(V,xn+1.44),gt=ee+.3,K={part:2,soot:f(0,8.5)*Math.max(0,Math.sin(V))*.5};E([[j[0],j[1],gt],[et[0],et[1],gt],[rt[0],rt[1],gt-.04],[at[0],at[1],gt-.04]],m,K);let Q=(V+X)/2;E([[at[0],at[1],gt-.04],[rt[0],rt[1],gt-.04],[rt[0],rt[1],ee],[at[0],at[1],ee]],[Math.cos(Q),Math.sin(Q),0],K),E([[j[0],j[1],ee],[et[0],et[1],ee],[et[0],et[1],gt],[j[0],j[1],gt]],[-Math.cos(Q),-Math.sin(Q),0],{...K,ao:.7})}yield;for(let k of[-1,1]){let V=(et,rt)=>k>0?[et,rt]:[-rt,-et],X=-1.6;for(let et=0;X<ti-.4;et++){let rt=Math.min(.56,ti-.36-X),[at,gt]=V(xn+.004,xn+(et%2?.86:1.28));b(at,gt,X,X+rt-.016,ee-.03,ee+.24+h(et,21)*.04),X+=rt}let[J,j]=V(xn+.03,xn+1.46);b(J,j,ti-.36,ti+.04,ee-.03,ee+.34,{part:2,ledge:ti,ao:.72},.07)}for(let k of[-1,1]){let V=(St,Mt)=>k>0?[St,Mt]:[-Mt,-St],j=-1.6;for(let St=0;j<10.2;St++){let Mt=Math.min(.62,10.22-j);if(Mt<.15)break;let pt=St%2?0:.09,[tt,dt]=V(6.62-pt,8.42+pt);b(tt,dt,j,j+Mt-.03,ee-.03,ee+.62+pt,{ledge:10.2},.05);let[Tt,Y]=V(6.62+.05,8.42-.05);E([[Tt,j+Mt-.03,ee+.52],[Y,j+Mt-.03,ee+.52],[Y,j+Mt,ee+.52],[Tt,j+Mt,ee+.52]],m,{ao:.62,part:1}),j+=Mt}let[et,rt]=V(6.62-.2,8.42+.2);b(et,rt,10.2,10.5,un,ee+.86,{part:2,ledge:10.5});let[at,gt]=V(6.62-.05,8.42+.05);b(at,gt,11,13.62,un-.1,ee+.58,{part:0,ledge:13.6,warm:d},.04);let[K,Q]=V(6.62+.3,8.42-.3);b(K,Q,11.35,13.2,ee+.5,ee+.66,{ledge:13.6});let[st,lt]=V(6.62-.24,8.42+.24);b(st,lt,13.62,13.9,un-.28,ee+.84,{part:2,ledge:13.9});let ft=(st+lt)/2,vt=(lt-st)/2-.2,xt=(un-.28+ee+.84)/2,nt=(ee+.84-un+.28)/2-.2,$=[ft,14.55,xt],Pt=[[ft-vt,13.9,xt-nt],[ft+vt,13.9,xt-nt],[ft+vt,13.9,xt+nt],[ft-vt,13.9,xt+nt]];for(let St=0;St<4;St++){let Mt=Pt[St],pt=Pt[(St+1)%4],tt=[(Mt[0]+pt[0])/2-ft,.8,((Mt[2]+pt[2])/2-xt)*o],dt=Math.hypot(...tt);E([Mt,pt,$,$],[tt[0]/dt,tt[1]/dt,tt[2]/dt],{part:2,soot:.15},[[0,0],[1.4,0],[.7,.9],[.7,.9]])}}yield;for(let k=-6.2;k<=6.2;k+=.42)b(k-.11,k+.11,10.22,10.46,ee-.02,ee+.3,{part:1,soot:f(k,10.3)},.02);let C=[[10.46,10.62,.3],[10.62,10.84,.56],[10.84,11,.74]];for(let[k,V,X]of C)for(let J=0;J<11;J++){let j=-Gn-.1+J*(Gn*2+.2)/11,et=j+(Gn*2+.2)/11-.018;b(j,et,k,V,un+.3,ee+X,{part:2,ledge:V,soot:f((j+et)/2,k)*.8},.025)}for(let k=0;k<8;k++){let V=-Gn+k*Gn*2/8,X=V+Gn*2/8;E([[V,11,ee-.04],[X,11,ee-.04],[X,12.9,ee-.04],[V,12.9,ee-.04]],m,{ledge:12.9}),E([[V,9.8,un],[X,9.8,un],[X,12.9,un],[V,12.9,un]],[0,0,-o],{ledge:12.9,soot:0}),b(V+.01,X-.01,12.9,13.2,un-.24,ee+.2,{part:2,ledge:13.2,soot:.1},.04)}b(-2.5,2.5,13.2,13.56,un-.1,ee+.14,{part:2,ledge:13.56}),b(-1.3,1.3,13.56,13.92,un+.1,ee+.08,{part:2,ledge:13.92}),b(-1.9,1.9,11.28,12.62,ee-.05,ee+.16,{part:1,ledge:12.9},.09),b(-1.58,1.58,11.46,12.44,ee+.1,ee+.2,{part:1,ao:.82},.03);for(let k of[-1,1]){let V=k*Gn;E([[V,-1.6,un],[V,-1.6,ee],[V,12.9,ee],[V,12.9,un]],[k,0,0],{ledge:12.9,soot:0})}E([[-Gn,10.4,un],[Gn,10.4,un],[Gn,10.4,ee],[-Gn,10.4,ee]],[0,1,0],{part:2}),yield;let z=[s+o*.02],D=o>0?Math.ceil((s+.45)/2.5)*2.5:Math.floor((s-.45)/2.5)*2.5;for(let k=D;Math.abs(k-s)<19.5;k+=o*2.5)z.push(k);let L=.24,N=k=>L*Math.min(1,(19.5-k)/4),H={};for(let k of[-1,1]){let V=H[k]=z.map(X=>{let J=(X-s)*o,j=J<.1?s+o*.3:X,et=a.X(X),rt=a.Y(X),at=11.3-10.2*Math.min(1,Math.max(0,J/18.5))**.9,gt=[],K=3.38,Q=l.height(et+k*3.1,j)-rt,st=xt=>l.height(et+k*xt,j)-rt,lt=Ps.map((xt,nt)=>nt<Ps.length-1?st(xt):st(9)+(st(10.4)-st(9))*((xt-9)/1.4)),ft=xt=>{let nt=0;for(;nt<Ps.length-2&&Ps[nt+1]<xt;)nt++;let $=(xt-Ps[nt])/(Ps[nt+1]-Ps[nt]);return lt[nt]+(lt[nt+1]-lt[nt])*$};Q=ft(3.38),gt.push([3.38,Q]);let vt=!1;for(let xt of Ps.slice(1)){if(vt){gt.push(gt[gt.length-1]);continue}let nt=ft(xt);if(nt>at){let $=Math.min(1,Math.max(0,(at-Q)/Math.max(.01,nt-Q)));gt.push([K+(xt-K)*$,Q+(nt-Q)*$]),vt=!0}else gt.push([xt,nt]),K=xt,Q=nt}return{ww:J,pts:gt}});yield;for(let X=0;X<V.length-1;X++){let J=V[X],j=V[X+1],et=nt=>N(nt.ww);for(let nt=0;nt<J.pts.length-1;nt++){let $=[[k*J.pts[nt][0],J.pts[nt][1]+et(J),J.ww],[k*J.pts[nt+1][0],J.pts[nt+1][1]+et(J),J.ww],[k*j.pts[nt+1][0],j.pts[nt+1][1]+et(j),j.ww],[k*j.pts[nt][0],j.pts[nt][1]+et(j),j.ww]];if(Math.abs($[1][0]-$[0][0])<.01&&Math.abs($[2][0]-$[3][0])<.01)continue;let Pt=J.pts[nt+1][0]-J.pts[nt][0]||1,St=J.pts[nt+1][1]-J.pts[nt][1],Mt=Math.hypot(Pt,St),pt=[-k*St/Mt,Pt/Mt,0],tt=(dt,Tt)=>Math.hypot(dt-3.38,Tt+.7);E($,pt,{part:4,ledge:90,soot:0,warm:.42,ao:.92},$.map(([dt,Tt,Y])=>[Y,tt(Math.abs(dt),Tt)]))}let rt=nt=>[k*nt.pts[0][0],nt.pts[0][1]+et(nt),nt.ww],at=rt(J),gt=rt(j);E([[at[0],at[1]-.9,at[2]],[gt[0],gt[1]-.9,gt[2]],gt,at],[-k,0,0],{part:7,ledge:90,warm:.3,ao:.42,soot:.25});let K=J.pts[J.pts.length-1],Q=j.pts[j.pts.length-1],st=[k*K[0],K[1]+et(J),J.ww],lt=[k*Q[0],Q[1]+et(j),j.ww],ft=.3,vt=.58,xt=Math.max(1,Math.round(Math.abs(j.ww-J.ww)/.72));for(let nt=0;nt<xt;nt++){let $=X*53+nt+(k>0?900:0),Pt=nt/xt+.012,St=(nt+1)/xt-.012,Mt=Et=>[st[0]+(lt[0]-st[0])*Et,st[1]+(lt[1]-st[1])*Et,st[2]+(lt[2]-st[2])*Et],pt=Mt(Pt),tt=Mt(St),dt=(h($,81)-.5)*.09,Tt=(h($,82)-.5)*.08,Y={part:7,ledge:90,soot:0,ao:.75+h($,83)*.45},G=[pt[0]-k*(vt*.32+Tt),pt[1]-.1,pt[2]],ht=[tt[0]-k*(vt*.32+Tt),tt[1]-.1,tt[2]],Rt=[G[0]+k*.06,pt[1]+ft+dt,pt[2]],yt=[ht[0]+k*.06,tt[1]+ft+dt,tt[2]],Nt=[pt[0]+k*vt,pt[1]+ft+dt-.05,pt[2]],Dt=[tt[0]+k*vt,tt[1]+ft+dt-.05,tt[2]];E([G,ht,yt,Rt],[-k,.25,0],Y),E([Rt,yt,Dt,Nt],[0,1,0],Y),E([Nt,Dt,[Dt[0],Dt[1]-1.3,Dt[2]],[Nt[0],Nt[1]-1.3,Nt[2]]],[k,0,0],Y);for(let[Et,wt,Lt,ot]of[[G,Rt,Nt,-o],[ht,yt,Dt,o]])E([Et,wt,Lt,[Lt[0],Et[1],Lt[2]]],[0,0,ot],Y)}}}yield;for(let k of[-1,1]){let V=Lu(H[k],k,N);for(let X=0;X<H[k].length-1;X++){let J=H[k][X].ww,j=H[k][X+1].ww,et=V.length((J+j)/2);if(et<.5)continue;let rt=Math.max(1,Math.round(et/.36));for(let at=0;at<rt;at++){let gt=J;for(let K=0;gt<j-.02;K++){let Q=X*977+at*31+K+(k>0?5e3:0),st=Math.min(j,gt+.3+h(Q,41)*h(Q,45)*1.05);j-st<.22&&(st=j);let lt=.02+h(Q,42)**3*.095,ft=(h(Q,46)-.5)*.28;vp(c,y,x,V,gt+.012,st-.012,(at+.04+ft)/rt,(at+.96+ft*.6)/rt,lt,vt=>h(Q,50+vt),{part:7,ao:.66+h(Q,43)*.5,warm:.28+h(Q,44)*.5,ledge:90,soot:0}),gt=st}}yield}for(let[X,J]of[[6.4,.46],[13.2,.38]]){let j=V.length(X);if(j<.9)continue;let et=Math.max(2,Math.round(j/.46));for(let rt=0;rt<et;rt++){let at=Math.round(X*10)*100+rt+(k>0?7e3:0),gt=J*(rt%2?.62:.9)*(.75+h(at,62)*.6),K=(h(at,63)-.5)*.3,Q=.16-.08*(rt/et);vp(c,y,x,V,X+K-gt,X+K+gt,(rt+.04)/et,(rt+.96)/et,Q,st=>.5+(h(at,60+st)-.5)*.8,{part:7,ao:.72+h(at,61)*.5,warm:.45,ledge:90,soot:0})}}yield}let w=Ul(n,s,o),S=Nu(n);yield;for(let k of[-1,1]){for(let V=0;V<(o>0?k>0?0:22:9);V++){let X=V+(k>0?300:0),J=18.4+h(X,71)**1.2*22,j=s+o*J,et=3.75+h(X,72)*4.2;if(o>0&&V%2)continue;let rt=(.28+h(X,73)**2*.85)*(o>0?.7:1),at=S(k*et,j);at<.25||(Dl(c,y,x,k*et,at-rt*.56,J,rt,gt=>h(X*97+gt,74),w(J)),V%7===6&&(yield))}yield}for(let k of[-1,1]){let V=s+o*.3,X=a.X(s+o*.02),J=a.Y(s+o*.02),j=a.X(V),et=gt=>l.height(j+k*gt,V)-a.Y(V),at=[3.1,3.8,4.6,5.5].map(gt=>[gt,et(gt)+.2]);for(let gt=0;gt<at.length-1;gt++){let[K,Q]=at[gt],[st,lt]=at[gt+1],ft=[[K,-1.7],[st,-1.7],[st,lt],[K,Math.max(-1.6,Q)]],vt=ft.map(([pt,tt])=>[X+k*pt,J+tt,s+o*.015-r]);c.quad(vt[0],vt[1],vt[2],vt[3],[0,0,-o],ft,ft.map(([pt,tt])=>x(pt,tt,{part:0,ledge:Math.max(Q,lt),soot:.55,ao:.4})));for(let pt=0,tt=-1.1;tt<Math.max(Q,lt)-.1;pt++,tt+=.3)for(let dt=K+pt%2*.16;dt<st-.1;dt+=.34){let Tt=pt*71+Math.round(dt*53)+(k>0?4e3:0),Y=Math.min(st-dt,.24+h(Tt,91)*.14),G=Q+(lt-Q)*((dt+Y/2-K)/(st-K))-.06,ht=Math.min(tt+.27,G);if(ht-tt<.08)continue;let Rt=.02+h(Tt,92)*.09,yt=(Lt,ot,It)=>[X+k*Lt,J+ot,s+o*(.012-It)-r],Nt=x(dt,ht,{part:7,ledge:90,soot:.15,ao:.5+h(Tt,93)*.4}),Dt=[Nt,Nt,Nt,Nt],Et=[[dt+.03,tt+.03],[dt+Y-.03,tt+.03],[dt+Y-.03,ht-.03],[dt+.03,ht-.03]],wt=[[dt+.008,tt+.008],[dt+Y-.008,tt+.008],[dt+Y-.008,ht-.008],[dt+.008,ht-.008]];c.quad(yt(...Et[0],Rt),yt(...Et[1],Rt),yt(...Et[2],Rt),yt(...Et[3],Rt),[0,0,-o],Et,Dt);for(let Lt=0;Lt<4;Lt++){let ot=[[0,-1],[1,0],[0,1],[-1,0]][Lt],It=wt[Lt],Ct=wt[(Lt+1)%4],Bt=Et[Lt],zt=Et[(Lt+1)%4];c.quad(yt(...It,0),yt(...Ct,0),yt(...zt,Rt),yt(...Bt,Rt),[k*ot[0]*.7,ot[1]*.7,-o*.7],[It,Ct,zt,Bt],Dt)}}let xt=[Math.max(-1.6,Q),lt],nt=(pt,tt,dt)=>[X+k*pt,J+tt,s+o*dt-r],$=Math.hypot(st-K,xt[1]-xt[0])||1,Pt=-(xt[1]-xt[0])/$,St=(st-K)/$,Mt=Math.max(1,Math.round($/.42));for(let pt=0;pt<Mt;pt++){let tt=gt*31+pt+(k>0?6e3:5500),dt=pt/Mt+.02,Tt=(pt+1)/Mt-.02,Y=K+(st-K)*dt,G=K+(st-K)*Tt,ht=xt[0]+(xt[1]-xt[0])*dt,Rt=xt[0]+(xt[1]-xt[0])*Tt,yt=.07+h(tt,99)*.1,Nt=-.4-h(tt,100)*.07,Dt=x(Y,ht,{part:7,ledge:90,soot:.12,ao:.62+h(tt,101)*.5}),Et=[Dt,Dt,Dt,Dt],wt=h(tt,102)*9;c.quad(nt(Y,ht+yt,Nt),nt(G,Rt+yt*.8,Nt),nt(G,Rt+yt*.8,.12),nt(Y,ht+yt,.12),[k*Pt,St,0],[[wt,0],[wt+.42,0],[wt+.42,.5],[wt,.5]],Et),c.quad(nt(Y,ht-.12,Nt),nt(G,Rt-.12,Nt),nt(G,Rt+yt*.8,Nt),nt(Y,ht+yt,Nt),[0,0,-o],[[wt,0],[wt+.42,0],[wt+.42,.24],[wt,.24]],Et);for(let[Lt,ot,It]of[[Y,ht,yt],[G,Rt,yt*.8]])c.quad(nt(Lt,ot-.12,Nt),nt(Lt,ot-.12,.12),nt(Lt,ot+It,.12),nt(Lt,ot+It,Nt),[k*(Lt===Y?-1:1),0,0],[[wt,0],[wt+.5,0],[wt+.5,.2],[wt,.2]],Et)}}}yield;for(let k of[-1,1]){for(let V=0;V<17;V++){let X=V+(k>0?800:700),J=.62+h(X,95)**1.6*1.9,j=2.95+h(X,96)*1.75,et=.06+h(X,97)**2*.17,rt=S(k*j,s+o*J);if(J>=.95&&rt>-.25)continue;let at=J<.95?-.6:Math.max(rt,-.78);Dl(c,y,x,k*j,at+et*.14,J,et,gt=>h(X*83+gt,98),w(J)),V%7===6&&(yield)}for(let V=0;V<(o>0?66:30);V++){let X=V+(k>0?1800:1600),J=1.1+(V+h(X,121))/(o>0?66:30)*17.5,j=3.14+h(X,122)*.3,et=.06+h(X,123)**2*.14;Dl(c,y,x,k*j,S(k*j,s+o*J)+et*.12,J,et,rt=>h(X*91+rt,124),w(J)),V%7===6&&(yield)}for(let V=0;V<(o>0?64:22);V++){let X=V+(k>0?1400:1200),J=17.5+h(X,111)*29,j=3.4+h(X,112)**1.7*1.5,et=.05+h(X,113)**3*.2,rt=S(k*j,s+o*J);rt<-.85||(Dl(c,y,x,k*j,rt+et*.1,J,et,at=>h(X*89+at,114),w(J)),V%7===6&&(yield))}}yield,i(c.geometry(),t.masonry,r,{cast:!0,name:o<0?"portal-in":"portal-out"}),yield;let R={[-1]:Lu(H[-1],-1,N),1:Lu(H[1],1,N)},W=k=>{k&&(k.userData.face=[s,o])},A=yield*Wy(n,e,s,o,r,y,g,R);yield,i(A,t.ivy,r,{cast:!0,name:"portal-ivy"});let O=yield*Hy(n,s,o,r);W(i(O,t.turf,r,{cast:!1,name:"portal-turf",renderOrder:-1})),yield;let q=yield*Vy(n,e,s,o,r,y);yield,W(i(q,t.ivy,r,{cast:!1,name:"portal-scrub",renderOrder:-1}));for(let k of[-1,1]){let V=yield*ky(n,e,s,o,r,y,k);yield,W(i(V,t.straw,r,{cast:!1,name:"portal-grass",renderOrder:-1})),yield}}var By=[[[4864790,14268262],[5588506,13213770],[4535571,14993536]],[[3351309,10250796],[3022860,8607011]],[[2238988,8224304],[1909771,6713386]],[[1384456,5204514],[1055239,4151838]]].map(n=>n.map(t=>t.map(ye)));function Ul(n,t,e){let i=[14,22,30,39,48],s=i.map(o=>{let r=t+e*o;return n.horizonTan(n.track.X(r),n.track.Y(r)+3,r)});return o=>{let r=0;for(;r<i.length-2&&o>i[r+1];)r++;return s[r]+(s[r+1]-s[r])*Math.min(1,Math.max(0,(o-i[r])/(i[r+1]-i[r])))}}function*ky(n,t,e,i,s,o,r){let a=new Xe({aStraw:4}),{track:l}=n,c=Nu(n),h=Ul(n,e,i);yield;let d=0,u=()=>Gt(++d,(i>0?17:13)+(r>0?40:0),t.seed&65535),p=(_,v)=>c(_,e+i*v),g=[0,0,0,0],y=[0,0,0,0],m=[0,0,0,0],f={aStraw:g},x={aStraw:y},E={aStraw:m},b=i>0?1550:450,T=i>0?500:150;for(let _=0;_<b+T;_++){_%12===11&&(yield);let v=_>=b,M=v?15+u()*33:8+u()*39,P=v?3.35+u()*u()*2.8:3.7+u()*u()*3+u()*4.6,I=p(r*P,M);if(I<(v?-.8:-.55)||I<_p(M)+.12)continue;let U=(p(r*(P+.4),M)-p(r*(P-.4),M))/.8;if(U<(v?.04:.16))continue;let F=Math.sin(M*.71+r*2)+Math.sin(P*1.9+M*.23)+(u()-.5)*.9,B=By[F>.95?1:F<-.6?u()<.5?2:3:0],C=B[Math.floor(u()*B.length)],z=u()<.14?1.55:1,D=v?.14+u()*.2:(.24+u()*.34)*(r>0&&M>32&&P<7?.75:z),L=7+Math.floor(u()*4),N=h(M),H=.74+u()*.5;for(let w=0;w<3;w++)g[w]=C[0][w]*H*.7,m[w]=C[1][w]*H,y[w]=C[0][w]*H+(C[1][w]-C[0][w])*H*.55;g[3]=y[3]=m[3]=N;for(let w=0;w<L;w++){let S=(u()-.5)*.3,R=(u()-.5)*.4,W=r*(P+S),A=I+S*U-.03,O=M+R,q=D*(.6+u()*.75),k=(u()-.5)*1.3,V=.1+u()*.7,X=W-r*q*.24*V,J=O+k*q*.42,j=A+q*.58,et=W-r*q*.6*V,rt=O+k*q*.9,at=A+q*(1-V*.72),gt=.022+u()*.024,K=[-r*.45,.85,.28*Math.sign(k||1)],Q=a.vert(o(W,A,O-gt),K,0,0,f);a.vert(o(W,A,O+gt),K,1,0,f),a.vert(o(X,j,J+gt*.62),K,1,.55,x),a.vert(o(X,j,J-gt*.62),K,0,.55,x),a.vert(o(et,at,rt),K,.5,1,E),a.orientedQuad(Q,Q+1,Q+2,Q+3),a.orientedTri(Q+3,Q+2,Q+4)}}return a.geometry()}function*Hy(n,t,e,i){let{track:s,terrain:o}=n,r=new Xe({aTurf:2}),a=Ul(n,t,e);yield;let l=[{z:t+e*.02,sample:t+e*.3}],c=e>0?Math.ceil((t+.45)/2.5)*2.5:Math.floor((t-.45)/2.5)*2.5;for(let d=c;Math.abs(d-t)<52;d+=e*2.5)l.push({z:d,sample:d});let h=Bn.filter(d=>d>=3.05&&d<=14);for(let d of[-1,1]){let u=[];for(let g of l){let y=s.X(g.z);u.push(h.map(m=>[y+d*m,o.height(y+d*m,g.sample),g.z])),yield}let p=u.map((g,y)=>{let m=0,f=Math.abs(l[y].z-t);return g.map((x,E)=>{E&&(m+=Math.hypot(x[0]-g[E-1][0],x[1]-g[E-1][1]));let b=g[Math.max(0,E-1)],T=g[Math.min(g.length-1,E+1)],_=u[Math.max(0,y-1)][E],v=u[Math.min(u.length-1,y+1)][E],M=Math.abs(T[1]-b[1])/Math.max(.1,Math.abs(T[0]-b[0])),P=T[0]-b[0],I=T[1]-b[1],U=T[2]-b[2],F=v[0]-_[0],B=v[1]-_[1],C=v[2]-_[2],z=I*C-U*B,D=U*F-P*C,L=P*B-I*F,N=(Math.hypot(z,D,L)||1)*(D<0?-1:1);z/=N,D/=N,L/=N;let H=Math.min(E?1:.22,Math.max(0,(M-.07)/.28))*Math.min(1,Math.max(0,(50-f)/8));return{p:[x[0],x[1]+.025,x[2]-i],n:[z,D,L],uv:[l[y].z-t,m],vals:{aTurf:[H,a(f)]}}})});yield;for(let g=0;g<p.length-1;g++)for(let y=0;y<h.length-1;y++){let m=[p[g][y],p[g+1][y],p[g+1][y+1],p[g][y+1]];if(m.every(x=>x.vals.aTurf[0]<=.02))continue;let f=m.map(x=>r.vert(x.p,x.n,x.uv[0],x.uv[1],x.vals));d>0?(r.orientedTri(f[0],f[1],f[3]),r.orientedTri(f[3],f[1],f[2])):(r.orientedTri(f[0],f[1],f[2]),r.orientedTri(f[0],f[2],f[3]))}yield}return r.geometry()}var _p=n=>n<19.6?11.3-10.2*Math.min(1,Math.max(0,n/18.5))**.9:-9;function*Vy(n,t,e,i,s,o){let r=new Xe({aLeaf:2}),a=Nu(n),l=Ul(n,e,i);yield;let c=0,h=()=>Gt(++c,i>0?61:53,t.seed&65535),d=new it,u=new it,p=new it,g=new it(0,1,0),y=[0,0],m={aLeaf:y},f=(E,b,T,_,v,M,P,I)=>{d.set(v,M,P).normalize(),u.crossVectors(g,d),u.lengthSq()<1e-4&&u.set(1,0,0),u.normalize(),p.crossVectors(d,u);let U=Math.cos(I)*_*.5,F=Math.sin(I)*_*.5,B=u.x*U+p.x*F,C=u.y*U+p.y*F,z=u.z*U+p.z*F,D=p.x*U-u.x*F,L=p.y*U-u.y*F,N=p.z*U-u.z*F,H=[d.x,d.y,d.z*i];r.quad(o(E-B-D,b-C-L,T-z-N),o(E+B-D,b+C-L,T+z-N),o(E+B+D,b+C+L,T+z+N),o(E-B+D,b-C+L,T-z+N),H,[[0,0],[1,0],[1,1],[0,1]],m)},x=i>0?110:30;for(let E=0;E<x;E++){E%2&&(yield);let b=h()<.5?-1:1,T=9+h()*40,_=4.4+h()*7;if(i>0&&b>0&&T>31&&_<9)continue;let v=a(b*_,e+i*T);if(v<-.4||v<_p(T)+.25)continue;let M=a(b*(_+.5),e+i*T)-a(b*(_-.5),e+i*T),P=.3+h()*h()*.8,I=Math.sin(T*.43+b*1.7)+(h()-.5)*1.1,U=I>.95?1.25+h()*.5:I>.35?.75+h()*.3:.05+h()*.4;y[1]=l(T);let F=3+Math.floor(h()*3);for(let B=0;B<F;B++){let C=b*_+(h()-.5)*P*1.7,z=T+(h()-.5)*P*2.2,D=P*(.45+h()*.45),L=v+(C-b*_)*b*M+D*(.35+h()*.55),N=Math.round(14+D*34);for(let H=0;H<N;H++){let w=h()*Math.PI*2,S=h()*1.7-.7,R=Math.sqrt(Math.max(0,1-Math.min(1,S*S))),W=Math.cos(w)*R,A=Math.sin(w)*R,O=.62+h()*.55;y[0]=U+(h()-.5)*.3+Math.max(0,S)*.12,f(C+W*D*O,L+S*D*O*.85,z+A*D*O,.17+h()*.17,W+(h()-.5)*.9,S*.7+.45+(h()-.5)*.7,A+(h()-.5)*.9,(h()-.5)*3)}}}return r.geometry()}function Nu({track:n,terrain:t}){let e=new Map,i=(s,o)=>{let r=s*4096+o,a=e.get(r);if(a===void 0){let l=s*2.5;a=t.height(n.X(l)+Bn[o],l),e.set(r,a)}return a};return(s,o)=>{let r=0;for(;r<Bn.length-2&&Bn[r+1]<s;)r++;let a=Math.min(1,Math.max(0,(s-Bn[r])/(Bn[r+1]-Bn[r]))),l=Math.floor(o/2.5),c=o/2.5-l,h=i(l,r)+(i(l,r+1)-i(l,r))*a,d=i(l+1,r)+(i(l+1,r+1)-i(l+1,r))*a;return h+(d-h)*c-n.Y(o)}}function Lu(n,t,e){let i=o=>{let r=0;for(;r<n.length-2&&n[r+1].ww<o;)r++;let a=n[r],l=n[r+1],c=Math.min(1,Math.max(0,(o-a.ww)/(l.ww-a.ww||1)));return a.pts.map(([h,d],u)=>[h+(l.pts[u][0]-h)*c,d+(l.pts[u][1]-d)*c+e(o)])},s=o=>o.reduce((r,a,l)=>l?r+Math.hypot(a[0]-o[l-1][0],a[1]-o[l-1][1]):0,0);return{side:t,first:n[0].ww,last:n[n.length-1].ww,length:o=>s(i(o)),at(o,r){let a=i(o),l=s(a)*Math.min(1,Math.max(0,r)),c=1,h=0;for(;c<a.length-1&&(h=Math.hypot(a[c][0]-a[c-1][0],a[c][1]-a[c-1][1]),!(l<=h));c++)l-=h;let d=a[c-1],u=a[c];h=Math.hypot(u[0]-d[0],u[1]-d[1])||1e-6;let p=Math.min(1,l/h),g=u[0]-d[0]||1e-6,y=u[1]-d[1],m=Math.hypot(g,y);return{u:t*(d[0]+g*p),v:d[1]+y*p,ww:o,nu:-t*y/m,nv:g/m}}}}function vp(n,t,e,i,s,o,r,a,l,c,h){let d=[i.at(s,r),i.at(o,r),i.at(o,a),i.at(s,a)],u=(c(0)-.5)*.028,p=(c(1)-.5)*.028,g=[l+u,l-p,l-u,l+p].map(T=>Math.max(.015,T)),y=[0,1,2].map(T=>(T===0?d.reduce((_,v)=>_+v.u,0):T===1?d.reduce((_,v)=>_+v.v,0):d.reduce((_,v)=>_+v.ww,0))/4),m=d.map((T,_)=>{let v=.08+c(2+_)*.16;return[T.u+T.nu*g[_]+(y[0]-T.u)*v,T.v+T.nv*g[_]+(y[1]-T.v)*v,T.ww+(y[2]-T.ww)*v*.6]}),f=d.map(T=>[T.u,T.v,T.ww]),x=[c(8)*17,c(9)*11],E=(T,_,v,M)=>{let P=T[1][0]-T[0][0],I=T[1][1]-T[0][1],U=T[1][2]-T[0][2],F=Math.hypot(P,I,U)||1;P/=F,I/=F,U/=F;let B=v*U-M*I,C=M*P-_*U,z=_*I-v*P;return T.map(D=>{let L=D[0]-T[0][0],N=D[1]-T[0][1],H=D[2]-T[0][2];return[L*P+N*I+H*U+x[0],L*B+N*C+H*z+x[1]]})},b=T=>{let _=T.map(([R,W,A])=>t(R,W,A)),v=_[2][0]-_[0][0],M=_[2][1]-_[0][1],P=_[2][2]-_[0][2],I=_[3][0]-_[1][0],U=_[3][1]-_[1][1],F=_[3][2]-_[1][2],B=M*F-P*U,C=P*I-v*F,z=v*U-M*I,D=t(y[0]-d[0].nu*.25,y[1]-d[0].nv*.25,y[2]),L=_.reduce((R,W)=>R+W[0],0)/4-D[0],N=_.reduce((R,W)=>R+W[1],0)/4-D[1],H=_.reduce((R,W)=>R+W[2],0)/4-D[2],w=Math.hypot(B,C,z)||1,S=B*L+C*N+z*H<0?-1:1;B*=S/w,C*=S/w,z*=S/w,n.quad(_[0],_[1],_[2],_[3],[B,C,z],E(_,B,C,z),T.map(([R,W])=>e(R,W,h)))};b(m);for(let T=0;T<4;T++)b([f[T],f[(T+1)%4],m[(T+1)%4],m[T]])}var Gy=(()=>{let n=new wr(1,1),t=n.getAttribute("position"),e=[];for(let i=0;i<t.count;i+=3)e.push([0,1,2].map(s=>[t.getX(i+s),t.getY(i+s),t.getZ(i+s)]));return n.dispose(),e})();function Dl(n,t,e,i,s,o,r,a,l){let c=.8+a(1)*.55,h=.55+a(2)*.4,d=.9+a(3)*.9,u=(a(4)-.5)*.8,p=([g,y,m])=>{let f=Math.round((g*31+53)*7)*131+Math.round((y*29+47)*5)*17+Math.round((m*37+41)*3),E=.86+Math.sin(g*3.1+a(5)*6.28)*Math.sin(y*2.7+a(6)*6.28)*Math.sin(m*3.5+a(7)*6.28)*.34+a(10+f%977)*.24;return[i+g*r*c*E,s+(y*h+g*u*.35)*r*E,o+m*r*d*E]};for(let g of Gy){let y=g.map(p),m=y.map(([C,z,D])=>t(C,z,D)),f=m[1][0]-m[0][0],x=m[1][1]-m[0][1],E=m[1][2]-m[0][2],b=m[2][0]-m[0][0],T=m[2][1]-m[0][1],_=m[2][2]-m[0][2],v=x*_-E*T,M=E*b-f*_,P=f*T-x*b,I=t(i,s,o),U=v*(m[0][0]-I[0])+M*(m[0][1]-I[1])+P*(m[0][2]-I[2])<0?-1:1,F=(Math.hypot(v,M,P)||1)*U;v/=F,M/=F,P/=F;let B=Math.abs(M)>.72;n.poly(m,[v,M,P],y.map(([C,z,D])=>B?[D,C]:[Math.abs(v)>.6?D:C,z]),y.map(([C,z])=>e(C,z,{part:7,ledge:90,soot:0,warm:.5,ao:.82,sky:l})))}}function*Wy(n,t,e,i,s,o,r,a){let l=new Xe({aLeaf:2}),c=0,h=()=>Gt(++c,i>0?7:3,t.seed&65535),d=()=>h()+h()+h()-1.5,u=(m,f,x,E,b,T,_,v)=>{let M=new it(T,_,1).normalize(),P=new it(1,0,0).addScaledVector(M,-M.x).normalize(),I=new it().crossVectors(M,P),U=Math.cos(v),F=Math.sin(v),B=P.clone().multiplyScalar(U).addScaledVector(I,F).multiplyScalar(E/2),C=I.clone().multiplyScalar(U).addScaledVector(P,-F).multiplyScalar(E/2),z=(L,N)=>o(m+B.x*L+C.x*N,f+B.y*L+C.y*N,x+B.z*L+C.z*N),D=[M.x,M.y,M.z*i];l.quad(z(-1,-1),z(1,-1),z(1,1),z(-1,1),D,[[0,0],[1,0],[1,1],[0,1]],{aLeaf:[b,r]})},p=(m,f,x,E,b,T,_)=>{for(let v=0;v<T;v++){let M=d()*E,P=d()*b,I=Math.max(0,1-Math.hypot(M/(E*1.4),P/(b*1.4)));u(m+M,f+P,x+I*.34+h()*.14,.36+h()*.42,_+(h()-.5)*.5,(h()-.5)*1.3,(h()-.28)*1.1,(h()-.5)*1.8)}},g=(m,f,x,E,b,T,_)=>{for(let v=0;v<T;v++)u(m+d()*E,f+d()*b,x+d()*E*1.8+h()*.1,.13+h()*.17,_+(h()-.5)*.5,(h()-.5)*1.9,(h()-.3)*1.6,(h()-.5)*3)},y=h()<.5?-1:1;for(let m=0;m<16;m++){let f=5.5+m*.55;p(y*(8.5+d()*.5+Math.sin(m*.9)*.35),f,ee+.66,.5+.25*Math.sin(m*1.7),.4,24,.35+h()*.3)}p(y*7.5,13.7,ee+.8,.8,.35,50,.55),p(y*9.3,12.8,ee+.3,.7,.9,60,.4),p(-y*9.2,10.6,ee+.35,.65,1,55,.3),yield;for(let m=0;m<11;m++){let f=(h()-.5)*19;if(Math.abs(f)<2.4)continue;let x=.7+h()*2.1;for(let E=13.28;E>13.28-x;E-=.24)p(f+d()*.14+Math.sin(E*2.1+m)*.12,E,ee+(E>12.9?.24:E>11?.04:.62),.17,.1,4,.5)}for(let m=-11.5;m<=11.5;m+=.75){let f=.45+h()*.75;Math.abs(m)<2.2||p(m+d()*.2,12.7+h()*.55+f*.3,un-.55-h()*.5,f*.62,f*.42,Math.round(12+f*12),.15+h()*.6)}yield;for(let m of[-1,1])for(let f=0;f<20;f++){let x=.8+h()*14,E=3.8+h()*5.4,b=e+i*x,T=11.3-10.2*Math.min(1,Math.max(0,x/18.5))**.9,_=I=>n.terrain.height(n.track.X(b)+m*I,b)-n.track.Y(b),v=_(E)+.25;if(v>T-.4)continue;let M=(_(E+.4)-_(E-.4))/.8,P=3+Math.floor(h()*6);for(let I=0;I<P;I++){let U=d()*.22;u(m*(E+U),v+U*M+.05+h()*.08,x+d()*.3,.16+h()*.2,.45+h()*.6,-m*(.8+h()*.8),.9+h()*.6,(h()-.5)*3)}}for(let m of[-1,1])for(let f=1.5;f<15;f+=1.6){if(h()<.35)continue;let x=e+i*f,E=11.3-10.2*Math.min(1,Math.max(0,f/18.5))**.9,b=3.6;for(;b<10.2&&n.terrain.height(n.track.X(x)+m*b,x,!1)-n.track.Y(x)<E;)b+=.5;let T=.15+h()*.5;for(let _=0;_<3;_++)g(m*(b+.5)+d()*.3,E+.2+h()*.16,f+d()*.9,.14+h()*.18,.06+h()*.08,5+Math.floor(h()*8),T)}for(let m of[-1,1]){yield;let f=a[m];for(let x=1.1+h();x<Math.min(17,f.last-1);x+=1.5+h()*2.1){if(f.length(x)<1.4)continue;let E=f.length(x),b=Math.min(E*.72,.9+h()*h()*4.6),T=.2+h()*.65;for(let _=0;_<b;_+=.26){let v=_/b,M=f.at(x+Math.sin(_*2.3+x)*.22+d()*.1,1-_/E),P=(1-v*.75)*(.46+.26*Math.sin(_*3.1+x*2)),I=Math.round(8*(1-v*.55)*Math.min(1,.25+_*.7));for(let U=0;U<I;U++){let F=d()*P,B=.08+h()*.14;u(M.u+M.nu*B,M.v+M.nv*B+d()*.1,M.ww+F,.15+h()*.22*(1-v*.4),T+(h()-.5)*.4,M.nu*(1.6+h()),M.nv*(1.2+h()),(h()-.5)*2.4)}}if(h()<.62){let _=f.at(x,1);for(let v=0;v<3;v++){let M=x+d()*1.3,P=h()*.45;g(_.u-m*(.02+P*.2),_.v+.1+h()*.12-P*.3,M,.1+h()*.14,.05+h()*.07,4+Math.floor(h()*7),T*.6)}}}}return yield,l.geometry()}function*Xy(n,t,e,i,s,o){let r=new Xe({aLine:4,aPart:1}),a=(D,L,N)=>[t.X(N)+D,t.Y(N)+L,N-s],l=(D,L,N)=>({aLine:[N-e,i-N,D,L]}),c=(D,L,N,H)=>{r.set("aPart",N);let w=D.map(([W,A,O])=>a(W,A,O)),S=D.map(([W,A,O])=>({...l(W,A,O),aPart:[N]})),R=H??D.map(([W,A,O])=>[O-e,A]);r.quad(w[0],w[1],w[2],w[3],L,R,S)},h=-.97,d=-.6,u=2.84,p=.06,g=D=>{let L=[[D,d],[D,.6],[D,1.8],[D,ti]],N=24;for(let H=1;H<=N;H++){let w=H/N*Math.PI;L.push([D*Math.cos(w),ti+D*Math.sin(w)])}return L.push([-D,1.8],[-D,.6],[-D,d]),L},y=(D,L)=>{if(L<=ti+.001)return[D>0?-1:1,0,0];let N=Math.hypot(D,L-ti)||1;return[-D/N,-(L-ti)/N,0]},m=(D,L,N,H)=>{let w=g(D),S=0;for(let R=0;R<w.length-1;R++){let[W,A]=w[R],[O,q]=w[R+1],k=Math.hypot(O-W,q-A),V=y(W,A),X=y(O,q),J=Math.abs(O-W)<1e-4,j=J?[W>0?-1:1,0,0]:V,et=J?j:X;c([[W,A,L],[O,q,L],[O,q,N],[W,A,N]],[j,et,et,j],H,[[L-e,S],[L-e,S+k],[N-e,S+k],[N-e,S]]),S+=k}},f=(D,L,N=!1)=>{let H=(w,S,R,W,A,O)=>c([[w[0],w[1],D],[S[0],S[1],D],[S[0],S[1],L],[w[0],w[1],L]],R,W,[[D-e,A],[D-e,O],[L-e,O],[L-e,A]]);if(N){H([-Ce,h],[Ce,h],[0,1,0],2,-Ce,Ce);for(let w of[-1,1])H([w*Ce,h],[w*Ce,d],[-w,0,0],0,0,d-h);return}H([-u,h],[u,h],[0,1,0],2,-u,u);for(let w of[-1,1])H([w*u,h],[w*u,d-.07],[-w,0,0],7,0,.3),H([w*u,d-.07],[w*(u+.07),d],[-w*.7,.7,0],7,.3,.4),H([w*(u+.07),d],[w*Ce,d],[0,1,0],2,.4,.4+Ce-u-.07)},x=e+.6,E=i-.6,b=Math.ceil((E-x)/2.5),T=D=>x+(E-x)*D/b;for(let D=0;D<b;D++)m(Ce,T(D),T(D+1),0),f(T(D),T(D+1),D<ho||D>=b-ho),D%11===10&&(yield),D===b>>1&&(o(r.geometry(),n.lining,s,{cast:!0,name:"tunnel-lining"}),r.reset(),yield);let _=0,v=()=>Gt(++_,29,s&65535);for(let D of[-1,1]){for(let L=T(ho)+.05,N=0;L<T(b-ho)-.4;N++){let H=.55+v()*.75,w=Math.min(T(b-ho)-.03,L+H),S=u+.09+v()*.07,R=Ce-.12-v()*v()*.5,W=.018+v()*.045,A=(v()-.5)*.024,O=(N*2+(D>0?1:0))*10+1,q=(X,J,j)=>[D*X,d+W+j,J],k=L+.016,V=w-.016;c([q(S,k,A),q(R,k,-A),q(R,V,-A*.4),q(S,V,A*.6)],[0,1,0],7,[[k-e,O],[k-e,O+1.6],[V-e,O+1.6],[V-e,O]]);for(let[X,J,j]of[[[S,k,A],[S,V,A*.6],[-D,.4,0]],[[R,V,-A*.4],[R,k,-A],[D,.4,0]],[[R,k,-A],[S,k,A],[0,.4,-1]],[[S,V,A*.6],[R,V,-A*.4],[0,.4,1]]])c([[D*X[0],d,X[1]],[D*J[0],d,J[1]],[D*J[0],d+W+J[2],J[1]],[D*X[0],d+W+X[2],X[1]]],j,7,[[X[1]-e,O],[J[1]-e,O],[J[1]-e,O+.1],[X[1]-e,O+.1]]);L=w,N%90===89&&(yield)}yield}for(let[D,L]of[[e-p,x],[E,i+p]])f(D,L,!0);for(let[D,L]of[[T(ho),-1],[T(b-ho),1]])for(let N of[-1,1])c([[N*u,h,D],[N*Ce,h,D],[N*Ce,d-.07,D],[N*u,d-.07,D]],[0,0,L],4,[[u,0],[Ce,0],[Ce,.3],[u,.3]]),c([[N*u,d-.07,D],[N*Ce,d-.07,D],[N*Ce,d,D],[N*(u+.07),d,D]],[0,0,L],4,[[u,.3],[Ce,.3],[Ce,.37],[u,.37]]);yield;let M=Ce-.15,P=.36,I=.17;for(let D=e+7,L=0;D<i-Fy;D+=12,L++){L%4===3&&(yield);let N=g(Ce),H=g(M),w=0;for(let S=0;S<H.length-1;S++){let R=Math.hypot(H[S+1][0]-H[S][0],H[S+1][1]-H[S][1]),W=(A,O,q,k,V)=>{let X=[S,S+1].map(J=>{let[j,et]=y(H[J][0],H[J][1]),rt=Math.hypot(I,V);return V?[j*I/rt,et*I/rt,V/rt]:[j,et,0]});c([[A[S][0],A[S][1],O],[A[S+1][0],A[S+1][1],O],[q[S+1][0],q[S+1][1],k],[q[S][0],q[S][1],k]],[X[0],X[1],X[1],X[0]],1,[[O-e,w],[O-e,w+R],[k-e,w+R],[k-e,w]])};W(N,D-P,H,D-P+I,-(Ce-M)),W(H,D-P+I,H,D+P-I,0),W(H,D+P-I,N,D+P,Ce-M),w+=R}}yield;let U=1;for(let D=e+13;D<i-9;D+=18){U=-U;let L=U*(Ce-.012),N=[-U,0,0],H=[[-.8,d],[-.8,1.35],[-.62,1.75],[-.32,2],[0,2.1],[.32,2],[.62,1.75],[.8,1.35],[.8,d]];r.set("aPart",4),r.poly(H.map(([w,S])=>a(L,S,D+w)),N,H.map(([w,S])=>[D+w-e,S]),H.map(([w,S])=>({...l(L,S,D+w),aPart:[4]})));for(let w=0;w<H.length-1;w++){let[S,R]=H[w],[W,A]=H[w+1],O=1.22,q=V=>V>0?V*1+(V>1.2?.2:0):V,k=U*(Ce-.07);c([[k,R,D+S],[k,A,D+W],[k,q(A),D+W*O],[k,q(R),D+S*O]],N,6),c([[k,R,D+S],[k,A,D+W],[L,A,D+W],[L,R,D+S]],[0,-1,0],6)}}yield;let F=[[-1,1.02,.05],[-1,1.26,.035],[1,.86,.06],[1,3.85,.03]];for(let[D,L,N]of F){let H=D*(Ce-.22);for(let w=e+1.2;w<i-1.2;w+=3){let S=Math.min(i-1.2,w+3);c([[H-D*N,L-N,w],[H-D*N,L+N,w],[H-D*N,L+N,S],[H-D*N,L-N,S]],[-D,0,0],3),c([[H-D*N,L+N,w],[H+D*N,L+N,w],[H+D*N,L+N,S],[H-D*N,L+N,S]],[0,1,0],3),c([[H-D*N,L-N,w],[H+D*N,L-N,w],[H+D*N,L-N,S],[H-D*N,L-N,S]],[0,-1,0],3),c([[D*Ce,L-.03,w],[H-D*N,L-.03,w],[H-D*N,L+.03,w],[D*Ce,L+.03,w]],[0,0,1],3)}}yield;for(let D=0;;D++){let L=e+18+36*D;if(L>i-5)break;let N=D%2?1:-1;if(N<0&&i-L<Oy)continue;let H=N*4.72,w=(S,R,W,A,O,q,k)=>{for(let[V,X]of[[O,-1],[q,1]])c([[S,W,V],[R,W,V],[R,A,V],[S,A,V]],[0,0,X],k);c([[S,W,O],[S,W,q],[S,A,q],[S,A,O]],[-1,0,0],k),c([[R,W,O],[R,W,q],[R,A,q],[R,A,O]],[1,0,0],k),c([[S,A,O],[R,A,O],[R,A,q],[S,A,q]],[0,1,0],3),c([[S,W,O],[R,W,O],[R,W,q],[S,W,q]],[0,-1,0],3)};w(H-.052,H+.052,2.47,2.65,L-.052,L+.052,5),w(H-.1,H+.1,2.65,2.72,L-.1,L+.1,3),w(H-.075,H+.075,2.41,2.47,L-.075,L+.075,3);for(let S of[-.062,.062])for(let R of[-.062,.062])w(H+S-.007,H+S+.007,2.47,2.65,L+R-.007,L+R+.007,3);w(H-.064,H+.064,2.555,2.568,L-.064,L+.064,3),w(Math.min(H,N*Ce),Math.max(H,N*Ce),2.74,2.79,L-.02,L+.02,3)}yield,o(r.geometry(),n.lining,s,{cast:!0,name:"tunnel-lining"});let B=new Xe({aLine:4,aPart:1}),C=[[Ce,h],...g(Ce).slice(3,-3),[-Ce,h]],z=e+9;B.poly(C.map(([D,L])=>a(D,L,z)),[0,0,1],C,C.map(([D,L])=>({aLine:[120,120,D,L],aPart:[2]}))),o(B.geometry(),n.lining,s,{cast:!1,receive:!1,name:"tunnel-end"})}var Mp=6,hi=Math.PI/180;function cs(n,t,e,i,s,o=8748141){mt(n,ct.ASHLAR,o),n.box(t-i/2-.06,-1.15,e-s/2-.06,t+i/2+.06,.3,e+s/2+.06,{bottom:!0})}var Ls=(n,t,e,i)=>({front:Re(n,0,t+i/2,0),back:Re(n,0,t-i/2,Math.PI),right:Re(n+e/2,0,t,Math.PI/2),left:Re(n-e/2,0,t,-Math.PI/2)});function qy(n){mt(n,ct.BRICK,9654330,{mode:2}),Pn(n,0,0,8,5.6,0,4.9),cs(n,0,0,8,5.6);let s=Ls(0,0,8,5.6);Qn(n,s.front,0,.12,1.05,2.1,{hood:!0,id:1});let o=3;for(let a of[-2.55,2.55])ne(n,s.front,a,.85,1.15,1.45,{id:o++});for(let a of[-2.55,0,2.55])ne(n,s.front,a,3.15,1.05,1.32,{id:o++});for(let a of[-2.2,2.2])ne(n,s.back,a,.9,1,1.25,{id:o++,style:"casement"}),ne(n,s.back,a,3.15,.95,1.2,{id:o++});ne(n,s.right,.9,3.2,.78,1.05,{id:o++,style:"small"}),ne(n,s.left,-.9,1,.78,1.05,{id:o++,style:"small"}),mt(n,ct.COPING,12562060);for(let a of[s.front,s.back])Ee(n,a,-8/2,2.72,8/2,2.86,0,.05);let r=Sn(n,{cx:0,cz:0,sx:8,sz:5.6,eaves:4.9,pitch:40*hi,gable:{kind:ct.BRICK,colour:9654330,mode:2}});for(let a of[-3.55,3.55])_i(n,a,r,0,{along:"z",width:.95,height:1.25,pots:3})}function Yy(n){let s=50*hi;mt(n,ct.PLASTER,14998731,{mode:1}),Pn(n,0,0,7.2,5.4,0,3.05),cs(n,0,0,7.2,5.4,7300955);let o=Ls(0,0,7.2,5.4);Qn(n,o.front,-.8,.12,1,1.95,{fanlight:!1,hood:!0,id:1}),ne(n,o.front,1.65,.95,1.5,1.15,{style:"casement",id:2,surround:!1,frame:3099194}),ne(n,o.front,-2.65,.95,.95,1.1,{style:"casement",id:3,surround:!1,frame:3099194}),mt(n,ct.TIMBER,4864814);for(let[l,c]of[[1.65,.85],[-2.65,.58]])Ee(n,o.front,l-c,2.12,l+c,2.28,0,.1),Ee(n,o.front,l-c,.8,l+c,.93,0,.13);ne(n,o.back,1.5,.95,1.3,1.1,{style:"casement",id:4}),ne(n,o.back,-1.7,.95,1,1.1,{style:"casement",id:5}),ne(n,o.right,0,3.3,.8,.95,{style:"small",id:6}),ne(n,o.left,.7,1,.8,.95,{style:"small",id:7});let r=Sn(n,{cx:0,cz:0,sx:7.2,sz:5.4,eaves:3.05,pitch:s,kind:ct.TILE,colour:10507578,gable:{kind:ct.PLASTER,colour:14998731,mode:1}}),a=8;for(let l of[-1.75,1.75]){let h=3.05+.7500000000000002*Math.tan(s)-.1,d=h+1.15;mt(n,ct.PLASTER,14998731,{mode:1}),n.box(l-.65,h,1.95-1.25,l+.65,d,1.95,{bottom:!0,top:!0}),ne(n,Re(l,0,1.95,0),0,h+.2,.85,.8,{style:"casement",id:a++,surround:!1}),Sn(n,{cx:l,cz:1.95-.62,sx:1.3,sz:1.25,eaves:d,pitch:46*hi,axis:"z",over:.18,verge:.2,kind:ct.TILE,colour:10507578,gable:{kind:ct.PLASTER,colour:14998731,mode:1},gutter:!1})}_i(n,2.9,r,0,{along:"z",width:.8,height:.95,pots:2,brick:9062965})}function Zy(n){mt(n,ct.ASHLAR,10194810),Pn(n,0,0,7.6,5.6,0,4.5),cs(n,0,0,7.6,5.6),co(n,0,0,7.6,5.6,.3,4.5-.05,12628630);let s=Ls(0,0,7.6,5.6),o=3;for(let a of[-2.3,2.3])ne(n,s.front,a,.9,1.1,1.4,{id:o++});for(let a of[-2.3,0,2.3])ne(n,s.front,a,2.95,1,1.15,{id:o++});for(let a of[-2,2])ne(n,s.back,a,2.95,.95,1.15,{id:o++});ne(n,s.back,1.6,.9,1.2,1.3,{id:o++}),ne(n,s.right,0,3,.75,1,{id:o++,style:"small"}),Qn(n,s.front,0,.12,1,2,{fanlight:!1,id:1,colour:7153185}),mt(n,ct.TIMBER,5718831);for(let a of[-.82,.82])n.box(a-.07,-.3,5.6/2+1,a+.07,2.35,5.6/2+1.14);mt(n,ct.ASHLAR,9405811);for(let a of[-.9,.78])n.box(a,-.5,5.6/2,a+.12,.85,5.6/2+1.08);Sn(n,{cx:0,cz:5.6/2+.6,sx:1.75,sz:1.2,eaves:2.35,pitch:42*hi,axis:"z",over:.16,verge:.2,gable:{kind:ct.PAINT,colour:14472127},finial:!0,gutter:!1});let r=Sn(n,{cx:0,cz:0,sx:7.6,sz:5.6,eaves:4.5,pitch:38*hi,gable:{kind:ct.ASHLAR,colour:10194810}});for(let a of[-3.3,3.3])_i(n,a,r,0,{along:"z",width:.9,height:1.05,pots:2,brick:8879468})}function $y(n){let t={cx:0,cz:-.9,sx:8.2,sz:5,eaves:4.7},e={cx:-2.15,cz:2.45,sx:3.8,sz:2.4,eaves:4.7};mt(n,ct.PLASTER,14272416,{mode:1}),Pn(n,t.cx,t.cz,t.sx,t.sz,0,t.eaves),Pn(n,e.cx,e.cz-.4,e.sx,e.sz+.8,0,e.eaves),cs(n,t.cx,t.cz,t.sx,t.sz),cs(n,e.cx,e.cz,e.sx,e.sz);let i=Re(e.cx,0,e.cz+e.sz/2,0);ne(n,i,0,.85,1.7,1.5,{id:2,style:"casement"}),ne(n,i,0,3,1.35,1.25,{id:3});let s=Re(t.cx,0,t.cz+t.sz/2,0);Qn(n,s,.75,.12,1.05,2.1,{id:4,hood:!0}),ne(n,s,2.85,.9,1.1,1.4,{id:6}),ne(n,s,.75,3.1,.9,1.15,{id:7}),ne(n,s,2.85,3.1,1.05,1.25,{id:8});let o=Ls(t.cx,t.cz,t.sx,t.sz),r=9;for(let c of[-2.4,.2,2.4])ne(n,o.back,c,3.1,.95,1.2,{id:r++}),ne(n,o.back,c,.9,.95,1.2,{id:r++});ne(n,o.right,.5,1,.85,1.15,{id:r++,style:"small"});let a={kind:ct.PLASTER,colour:14272416,mode:1},l=Sn(n,{...t,pitch:40*hi,kind:ct.TILE,colour:10113080,gable:a});Sn(n,{cx:e.cx,cz:e.cz-1.1,sx:e.sx,sz:e.sz+2.2,eaves:e.eaves,pitch:44*hi,axis:"z",over:.28,kind:ct.TILE,colour:10113080,gable:a,finial:!0}),_i(n,3.4,l,t.cz,{along:"z",width:.95,height:1.2,pots:3}),_i(n,-.2,l,t.cz,{along:"x",width:.85,height:1,pots:2})}function Ky(n){mt(n,ct.ASHLAR,10720894),Pn(n,-.8,0,9.6,6.2,0,5.15),cs(n,-.8,0,9.6,6.2),co(n,-.8,0,9.6,6.2,.3,5.15-.05);let s=Ls(-.8,0,9.6,6.2),o=3;Qn(n,s.front,0,.14,1.15,2.2,{id:1,colour:2308702});for(let h of[-3.35,-1.75,1.75,3.35])ne(n,s.front,h,.9,1,1.55,{id:o++});for(let h of[-3.35,-1.75,0,1.75,3.35])ne(n,s.front,h,3.3,.95,1.35,{id:o++});for(let h of[-3,0,3])ne(n,s.back,h,3.3,.9,1.25,{id:o++}),ne(n,s.back,h,.95,.9,1.25,{id:o++});ne(n,s.left,.9,3.35,.8,1.15,{id:o++}),ne(n,s.left,-.9,1,.8,1.15,{id:o++});let r=Sn(n,{cx:-.8,cz:0,sx:9.6,sz:6.2,eaves:5.15,pitch:36*hi,gable:{kind:ct.ASHLAR,colour:10720894}});for(let h of[-5.1,-.8,3.5])_i(n,h,r,0,{along:"z",width:1,height:1.15,pots:3,brick:9142384});let a=4,l=6.9;mt(n,ct.ASHLAR,9734260),n.box(a,-1.1,-2.9,l,2.35,2.2,{bottom:!0,top:!0});for(let h of[-2.9,2.2])n.poly([[a,2.35,h],[l,2.35,h],[a,3.45,h]],[0,0,h>0?1:-1]);ia(n,[a,3.5,-3.1],[a,3.5,2.4],[l+.35,2.28,2.4],[l+.35,2.28,-3.1]);let c=Re(5.45,0,2.2,0);Qn(n,c,-.55,.05,.95,1.9,{id:30,fanlight:!1,colour:3878952,mode:0}),ne(n,c,.75,1,.75,.75,{id:31,style:"small"})}function Jy(n){mt(n,ct.TIMBER,6046513),Pn(n,0,0,11.4,6.2,.75,3.75),mt(n,ct.ASHLAR,9076588),n.box(-11.4/2-.1,-1.15,-6.2/2-.1,11.4/2+.1,.8,6.2/2+.1,{bottom:!0});let s=Ls(0,0,11.4,6.2);mt(n,ct.TIMBER,3089435),ki(n,s.front,-.35,.05,3.05,3.25,.13),mt(n,ct.PAINT,13616300);for(let[o,r,a,l]of[[-.45,3.25,3.15,3.4],[-.45,.05,-.33,3.25],[3.03,.05,3.15,3.25],[1.31,.05,1.39,3.25]])Ee(n,s.front,o,r,a,l,.1,.18);mt(n,ct.IRON,1907739);for(let o of[.55,2.6])for(let[r,a]of[[-.35,.85],[1.85,3.05]])Ee(n,s.front,r,o,a,o+.08,.13,.17);mt(n,ct.TIMBER,3352349),Ee(n,s.front,-3.75,.8,-2.65,2.65,.01,.07),ne(n,s.front,-4.75,1.7,.7,.6,{style:"small",id:2,surround:!1}),ne(n,s.front,4.4,1.7,.7,.6,{style:"small",id:3,surround:!1});for(let o of[-3.2,0,3.2])mt(n,ct.IRON,1381135),Ee(n,s.back,o-.09,1.7,o+.09,2.8,0,.03);Sn(n,{cx:0,cz:0,sx:11.4,sz:6.2,eaves:3.75,pitch:40*hi,kind:ct.TILE,colour:9128501,over:.45,verge:.35,barge:4864556,gable:{kind:ct.TIMBER,colour:6046513}}),mt(n,ct.TIMBER,3221020),Ee(n,s.right,-.65,3.9,.65,5.05,0,.05),ia(n,[-11.4/2,3.2,-3],[-11.4/2,3.2,3],[-11.4/2-2.6,2.25,3],[-11.4/2-2.6,2.25,-3],{kind:ct.RUST,colour:8014388,mode:0}),mt(n,ct.TIMBER,4864039);for(let o of[-2.8,0,2.8])n.box(-11.4/2-2.45,-.6,o-.07,-11.4/2-2.31,2.3,o+.07)}function bp(){return[qy,Yy,Zy,$y,Ky,Jy].map(n=>{let t=ke();return n(t),t.geometry()})}function ua(n,t,e,i,s,o,{id:r,depth:a=.05,glazed:l=!0}){let c=s/2,h=i+o-s*.866,d=[[-c,i],[c,i],[c,h]];for(let u=1;u<=5;u++){let p=u/5*(Math.PI/3);d.push([-c+s*Math.cos(p),h+s*Math.sin(p)])}for(let u=4;u>=0;u--){let p=u/5*(Math.PI/3);d.push([c-s*Math.cos(p),h+s*Math.sin(p)])}l?mt(n,ct.GLASS,2896184,{id:r}):mt(n,ct.IRON,1381135),n.poly(d.map(([u,p])=>t(e+u,p,a)),t.normal,d.map(([u,p])=>[e+u,p])),mt(n,ct.COPING,13352348);for(let u=0;u<d.length;u++){let p=d[u],g=d[(u+1)%d.length];Math.hypot(g[0]-p[0],g[1]-p[1])<.01||n.beam(t(e+p[0],p[1],.09),t(e+g[0],g[1],.09),.17,.14)}n.beam(t(e,i,.085),t(e,h+s*.42,.085),.075,.07),n.beam(t(e-c,h,.085),t(e+c,h,.085),.07,.06),n.beam(t(e,h+s*.42,.085),t(e-c*.62,h+s*.62,.085),.06,.06),n.beam(t(e,h+s*.42,.085),t(e+c*.62,h+s*.62,.085),.06,.06)}function fa(n,t,e,i,s){let o=(r,a)=>{let l=[];for(let c=0;c<24;c++){let h=c/24*Math.PI*2;l.push([e+Math.cos(h)*r,i+Math.sin(h)*r])}n.poly(l.map(([c,h])=>t(c,h,a)),t.normal,l)};mt(n,ct.IRON,1842722),o(s*1.14,.05),mt(n,ct.WHITE,15656914),o(s,.065),mt(n,ct.IRON,1381914);for(let r=0;r<12;r++){let a=r/12*Math.PI*2;n.beam(t(e+Math.sin(a)*s*.74,i+Math.cos(a)*s*.74,.08),t(e+Math.sin(a)*s*.92,i+Math.cos(a)*s*.92,.08),s*.07,.02)}n.beam(t(e,i,.09),t(e-s*.52,i+s*.28,.09),s*.1,.02),n.beam(t(e,i,.1),t(e+s*.12,i-s*.76,.1),s*.065,.02)}function*Sp(n){mt(n,ct.ASHLAR,11050117),Pn(n,2.2,0,15.2,8.6,0,5.8),cs(n,2.2,0,15.2,8.6),Sn(n,{cx:2.2,cz:0,sx:15.2,sz:8.6,eaves:5.8,pitch:49*hi,kind:ct.TILE,colour:9325364,mode:0,over:.4,verge:.18,barge:12365456,gable:{kind:ct.ASHLAR,colour:11050117},ridge:6042662}),mt(n,ct.ASHLAR,11050117),Pn(n,12.4,0,5.2,6.2,0,4.7),cs(n,12.4,0,5.2,6.2),Sn(n,{cx:12.4,cz:0,sx:5.2,sz:6.2,eaves:4.7,pitch:49*hi,kind:ct.TILE,colour:9325364,mode:0,over:.35,verge:.2,barge:12365456,gable:{kind:ct.ASHLAR,colour:11050117},ridge:6042662});let e=Re(15,0,0,Math.PI/2);ua(n,e,0,1.5,2.1,4.4,{id:1});let i=2;for(let c of[1,-1]){let h=Re(2.2,0,c*4.3,c>0?0:Math.PI);for(let u of[-1.2,1.9,5])ua(n,h,(u-0)*c-(c>0,0),1.5,1.15,3.35,{id:i++});mt(n,ct.ASHLAR,10195067);for(let u of[-2.75,.35,3.45,6.55,9.6]){let p=c*4.3;n.box(u-.32,-.8,Math.min(p,p+c*.85),u+.32,2.9,Math.max(p,p+c*.85),{bottom:!0}),n.hexa([[u-.32,2.9,p],[u+.32,2.9,p],[u+.32,2.9,p+c*.6],[u-.32,2.9,p+c*.6]],[[u-.32,5,p],[u+.32,5,p],[u+.32,4.45,p+c*.42],[u-.32,4.45,p+c*.42]])}let d=Re(12.4,0,c*3.1,c>0?0:Math.PI);ua(n,d,0,1.5,.9,2.5,{id:i++})}mt(n,ct.ASHLAR,11050117),n.box(-4.55,-1,4.3,-1.95,2.8,6.5,{bottom:!0,top:!0}),Sn(n,{cx:-3.25,cz:5.35,sx:2.6,sz:2.35,eaves:2.8,pitch:48*hi,axis:"z",over:.2,verge:.2,kind:ct.TILE,colour:9325364,mode:0,gable:{kind:ct.ASHLAR,colour:11050117},gutter:!1});let s=Re(-3.25,0,6.5,0);mt(n,ct.TIMBER,3811868),n.poly([[-.75,0],[.75,0],[.75,1.65],[.45,2.2],[0,2.45],[-.45,2.2],[-.75,1.65]].map(([c,h])=>s(c,h,.05)),s.normal),yield;let o=-8,r=2.75,a=14669504;mt(n,ct.PLASTER,a),Pn(n,o,0,r*2,r*2,0,19.4),cs(n,o,0,r*2+.3,r*2+.3),co(n,o,0,r*2,r*2,.3,19.2,12562578),mt(n,ct.COPING,12431509);for(let c of[7.3,13,19.2])n.box(o-r-.2,c,-r-.2,o+r+.2,c+.24,r+.2);let l=Ls(o,0,r*2,r*2);for(let[c,h]of Object.entries(l)){ua(n,h,0,14,1.9,4,{id:60,glazed:!1}),mt(n,ct.TIMBER,3748394);for(let d=14.15;d<16.9;d+=.34)n.beam(h(-.88,d,.06),h(.88,d,.06),.1,.17);c!=="right"&&fa(n,h,0,10.9,1.02),(c==="left"||c==="front")&&ua(n,h,0,c==="left"?2.6:3.4,.9,2.7,{id:i++})}mt(n,ct.PLASTER,a);for(let c of Object.values(Ls(o,0,r*2+.1,r*2+.1))){Ee(n,c,-r,19.44,r,19.95,-.3,0);for(let h of[-1.65,0,1.65])Ee(n,c,h-.42,19.95,h+.42,20.4,-.3,0)}for(let c of[-1,1])for(let h of[-1,1]){let d=o+c*(r-.1),u=h*(r-.1);mt(n,ct.COPING,13155229),n.box(d-.28,19.4,u-.28,d+.28,20.8,u+.28),n.frustum(d,20.8,u,.7,.7,.02,.02,1.5)}mt(n,ct.SLATE,4672341),n.cylinder(o,19.9,0,2.55,.07,15.4,8,{smooth:!1,phase:Math.PI/8,cap:!1}),mt(n,ct.LEAD,5922406);for(let c=0;c<8;c++){let h=c/8*Math.PI*2+Math.PI/8;n.beam([o+Math.cos(h)*2.58,19.9,Math.sin(h)*2.58],[o+Math.cos(h)*.08,35.3,Math.sin(h)*.08],.1)}mt(n,ct.IRON,1842204),n.beam([o,35.2,0],[o,37.2,0],.07),n.beam([o-.55,36.55,0],[o+.55,36.55,0],.06),mt(n,ct.RUST,11766326),n.cylinder(o,35.35,0,.2,.2,.3,8)}var jy=.92,er=Math.PI/180,uo=2375727,nr=14668722;function Ol(n,t,e,i,s=3.1){mt(n,ct.IRON,1911586),n.cylinder(t,e-.3,i,.16,.12,.75,8),n.cylinder(t,e+.45,i,.065,.045,s-.45,8,{cap:!1}),n.cylinder(t,e+s*.62,i,.075,.075,.09,8),n.beam([t-.32,e+s-.22,i],[t+.32,e+s-.22,i],.035),n.cylinder(t,e+s,i,.09,.13,.07,6),mt(n,ct.LAMP,13483930),n.cylinder(t,e+s+.07,i,.12,.215,.36,4,{smooth:!1,phase:Math.PI/4,cap:!1}),mt(n,ct.IRON,1911586);for(let o=0;o<4;o++){let r=o/4*Math.PI*2+Math.PI/4;n.beam([t+Math.cos(r)*.12,e+s+.07,i+Math.sin(r)*.12],[t+Math.cos(r)*.215,e+s+.43,i+Math.sin(r)*.215],.022)}n.cylinder(t,e+s+.43,i,.29,.07,.17,4,{smooth:!1,phase:Math.PI/4}),n.cylinder(t,e+s+.6,i,.045,.012,.18,6)}function Tp(n){mt(n,ct.IRON,1845794);for(let t of[-.82,.82])n.beam([-.22,0,t],[-.26,.92,t],.07,.05),n.beam([.27,0,t],[.23,.62,t],.06,.05),n.beam([-.24,.42,t],[.27,.42,t],.06,.05),n.beam([-.22,.64,t],[.25,.62,t],.075,.06);mt(n,ct.TIMBER,9067060);for(let t of[-.14,.03,.2])n.cube(t,.455,0,.14,.035,1.82);for(let[t,e]of[[-.245,.66],[-.262,.8]])n.cube(t,e,0,.032,.115,1.82)}function Qy(n){mt(n,ct.TIMBER,6965808),n.cube(0,.52,0,.85,.07,1.9);for(let e of[-.95,.95]){for(let i of[-.36,.36])n.beam([i,.52,e],[i,1.02,e],.05);n.beam([-.4,1,e],[.4,1,e],.05)}mt(n,ct.IRON,1513498);for(let e of[-.45,.45])for(let i of[-.65,.65]){n.at(e,.22,i);let s=[];for(let o=0;o<12;o++){let r=o/12*Math.PI*2;s.push([0,Math.sin(r)*.22,Math.cos(r)*.22])}n.poly(s,[e>0?1:-1,0,0]),n.pop()}n.beam([0,.52,.95],[0,.85,1.65],.045);let t=(e,i,s,o,r,a,l)=>{mt(n,ct.PAINT,l),n.cube(e,i+r/2,s,o,r,a),mt(n,ct.TIMBER,2759698);for(let c of[-a*.3,a*.3])n.cube(e,i+r/2,s+c,o+.012,r+.012,.045);mt(n,ct.IRON,10123834);for(let c of[-a*.48,a*.48])n.cube(e,i+r,s+c,o+.016,.03,.05)};t(0,.56,-.45,.62,.4,.82,5057050),t(.02,.56,.45,.58,.34,.72,2439212),t(-.03,.96,-.42,.48,.22,.6,8018484)}function t_(n,t,e,i){mt(n,ct.IRON,9343116),n.cylinder(t,e,i,.2,.2,.48,10,{cap:!1}),n.cylinder(t,e+.48,i,.2,.11,.16,10,{cap:!1}),n.cylinder(t,e+.64,i,.11,.13,.09,10),n.cylinder(t,e+.16,i,.212,.212,.035,10,{cap:!1})}function Ep(n,t,e,i,s=.46){let o=Math.hypot(e[0]-t[0],e[2]-t[2]),r=Math.max(1,Math.round(o/.2));mt(n,ct.WHITE,15328207);let a=(l,c,h=0)=>[t[0]+(e[0]-t[0])*l+i[0]*h,t[1]+(e[1]-t[1])*l-c,t[2]+(e[2]-t[2])*l+i[2]*h];for(let l=0;l<r;l++){let c=(l+.04)/r,h=(l+.96)/r,d=(l+.5)/r;for(let[u,p]of[[.012,i],[-.012,[-i[0],0,-i[2]]]])n.poly([a(c,0,u),a(h,0,u),a(h,s*.7,u),a(d,s,u),a(c,s*.7,u)],p,[[c*o,0],[h*o,0],[h*o,-s*.7],[d*o,-s],[c*o,-s*.7]])}mt(n,ct.PAINT,uo),n.beam([t[0],t[1]+.07,t[2]],[e[0],e[1]+.07,e[2]],.07,.2)}function*e_(n){mt(n,ct.BRICK,10245179),Pn(n,0,-3.5,3.75*2,17,0,4.25),mt(n,ct.ASHLAR,9405812),n.box(-3.75-.08,-2.1,-12.08,3.75+.08,.34,5,{bottom:!0}),co(n,0,-3.5,3.75*2,17,.36,4.2,13483933),Sn(n,{cx:0,cz:-3.5,sx:3.75*2,sz:17,eaves:4.25,pitch:39*er,axis:"z",over:.35,verge:.3,colour:5067871,mode:0,gable:{kind:ct.BRICK,colour:10245179},finial:!0,barge:nr}),mt(n,ct.BRICK,10245179),n.box(-4.1,0,5,3.75,6,12,{top:!0,bottom:!0}),mt(n,ct.ASHLAR,9405812),n.box(-4.18,-2.1,4.92,3.75+.08,.34,12.08,{bottom:!0}),co(n,-.175,8.5,7.85,7,.36,5.95,13483933),mt(n,ct.COPING,13483933),n.box(-4.17,3.3,4.93,3.75+.07,3.47,12.07);let o=Sn(n,{cx:-.175,cz:8.5,sx:7.85,sz:7,eaves:6,pitch:43*er,axis:"x",over:.35,verge:.42,colour:5067871,mode:0,gable:{kind:ct.BRICK,colour:10245179},finial:!0,barge:nr});yield;let r=Re(-3.75,0,-3.5,-Math.PI/2),a=1;for(let T of[-10.2,-7.6,-2.2,3])ne(n,r,T+3.5,.95,1.15,1.9,{id:a++,stone:13483933});for(let[T,_]of[[-5,1.15],[.4,1.7]])Qn(n,r,T+3.5,.02,_,2.45,{id:a+=2,colour:5906210,mode:0,stone:13483933});let l=Re(-4.1,0,8.5,-Math.PI/2);ne(n,l,-1.55,.95,1.2,1.9,{id:12,stone:13483933}),ne(n,l,1.55,.95,1.2,1.9,{id:13,stone:13483933}),ne(n,l,-1.55,3.95,1.05,1.5,{id:14,stone:13483933}),ne(n,l,1.55,3.95,1.05,1.5,{id:15,stone:13483933}),fa(n,l,0,7,.46),yield;let c=Re(3.75,0,0,Math.PI/2);for(let T of[-10,-6.8,-.6,2.6,7,10])ne(n,c,-T,1,1.05,1.7,{id:a++,stone:13483933});for(let T of[7,10])ne(n,c,-T,3.95,1,1.45,{id:a++,stone:13483933});Qn(n,c,3.7,.02,1.4,2.4,{id:30,colour:2308654,mode:0,stone:13483933,hood:!0}),mt(n,ct.COPING,10984840);for(let T=0;T<7;T++)n.box(3.75+.1+T*.29,-2.1,-4.7,3.75+.39+T*.29,-.03-T*.22,-2.7,{bottom:!0});let h=Re(0,0,-12,Math.PI);ne(n,h,-1.7,1,1.05,1.75,{id:40,stone:13483933}),ne(n,h,1.7,1,1.05,1.75,{id:41,stone:13483933}),ne(n,h,0,4.6,.8,1,{id:42,stone:13483933,style:"small"});let d=Re(-.175,0,12,0);ne(n,d,-1.8,1,1.05,1.75,{id:43,stone:13483933}),ne(n,d,1.8,3.95,1,1.45,{id:44,stone:13483933});for(let T of[-9.4,-1.4])_i(n,0,4.25+3.75*Math.tan(39*er)-.35,T,{along:"x",width:1.35,depth:.6,height:1.55,pots:4,brick:9259572});_i(n,1.9,o-.3,8.5,{along:"z",width:1.25,depth:.6,height:1.5,pots:3,brick:9259572}),yield;let u=-8.15,p=3.78,g=3.22,y=-12.7,m=4.75;ia(n,[-3.75,p,y],[-3.75,p,m],[u,g,m],[u,g,y],{kind:ct.LEAD,colour:5594212,mode:0}),Ep(n,[u,g-.02,y],[u,g-.02,m],[-1,0,0]);for(let[T,_]of[[y,-1],[m,1]])Ep(n,[u,g-.02,T],[-3.75-.05,p-.02,T],[0,0,_]);let f=[],x=-7.55,E=T=>g+(T-u)/(-3.75-u)*(p-g),b=[-11.6,-7.55,-3.5,.55,4.2];for(let T of b){let _=E(x)-.2;mt(n,ct.IRON,uo),n.cylinder(x,0,T,.15,.12,.5,8),n.cylinder(x,.5,T,.075,.058,_-.7,10,{cap:!1}),n.cylinder(x,_-.32,T,.1,.13,.14,8),n.cylinder(x,1.15,T,.092,.092,.07,8),mt(n,ct.PAINT,nr),n.cylinder(x,_-.18,T,.085,.085,.06,8),mt(n,ct.PAINT,uo),n.beam([u+.15,E(u+.15)-.1,T],[-3.75,p-.1,T],.11,.16);let v=(M,P,I)=>{let U=null;for(let F=0;F<=6;F++){let B=F/6*(Math.PI/2),C=I*(1-Math.cos(B)),z=[x+M*C,_-.95+Math.sin(B)*.8+M*C*(p-g)/(-3.75-u),T+P*C];U&&n.beam(U,z,.045,.06),U=z}n.beam([x+M*.05,_-.5,T+P*.05],[x+M*I*.5,_-.18,T+P*I*.5],.03),n.beam([x+M*I*.28,_-.52,T+P*I*.28],[x+M*I*.28,_-.14,T+P*I*.28],.025)};v(1,0,1.05),v(0,1,.9),v(0,-1,.9)}mt(n,ct.PAINT,uo),n.beam([x,E(x)-.2,y+.1],[x,E(x)-.2,m-.1],.13,.18);for(let T of[-9.6,-1.45])mt(n,ct.IRON,1907997),n.beam([-5.9,E(-5.9)-.1,T],[-5.9,2.92,T],.02),mt(n,ct.LAMP,14207392),n.frustum(-5.9,2.58,T,.22,.22,.34,.34,.3),mt(n,ct.IRON,1911586),n.frustum(-5.9,2.88,T,.46,.46,.1,.1,.13),f.push([-5.9,2.7,T]);mt(n,ct.IRON,1907997),n.beam([-6.4,E(-6.4)-.1,2.35],[-6.4,2.95,2.35],.035),n.cube(-6.4,2.68,2.35,.16,.6,.6),fa(n,Re(-6.48,0,2.35,-Math.PI/2),0,2.68,.25),fa(n,Re(-6.32,0,2.35,Math.PI/2),0,2.68,.25);for(let T of[-8.9,-1])n.at(-3.75-.42,0,T,Math.PI),Tp(n),n.pop();mt(n,ct.TIMBER,3352348),Ee(n,r,5.2+.2,1.35,5.2+1.5,1.45,0,.12),mt(n,ct.PAINT,10693150);for(let T=0;T<3;T++){let _=r(5.65+T*.4,0,.18);n.cylinder(_[0],1,_[2],.11,.15,.3,9)}for(let[T,_]of[[-3.95+0,1981034],[-1.15+3.5-.1,9054752]])mt(n,ct.PAINT,15064256),Ee(n,r,T-.36,1.2,T+.36,2.35,0,.03),mt(n,ct.PAINT,_),ki(n,r,T-.31,1.25,T+.31,2.3,.06),mt(n,ct.PAINT,15260072),ki(n,r,T-.22,1.9,T+.22,2.08,.085),ki(n,r,T-.24,1.45,T+.24,1.53,.085);return f}function n_(n){mt(n,ct.BRICK,9325622),n.frustum(0,-1,0,4.3,4.3,3.9,3.9,5.2),mt(n,ct.COPING,12365454),n.cube(0,4.32,0,4.3,.24,4.3),n.cube(0,.1,0,4.42,.3,4.42);let t=Re(-2,0,0,-Math.PI/2);Qn(n,t,0,0,1,2,{id:70,colour:2902584,mode:0,fanlight:!1});for(let[e,i,s]of[[0,0,2.02],[Math.PI,0,-2.02],[Math.PI/2,2.02,0]])ne(n,Re(i,0,s,e),0,1.9,.8,1.15,{id:71,style:"small"});mt(n,ct.IRON,3753022),n.cube(0,5.62,0,4.7,2.35,4.7),mt(n,ct.IRON,2765358);for(let e of[4.5,5.62,6.75])n.cube(0,e,0,4.86,.11,4.86);for(let e=-2;e<=2;e++){let i=e*1.17;for(let s of[-2.38,2.38])n.cube(i,5.62,s,.09,2.35,.09),n.cube(s,5.62,i,.09,2.35,.09)}mt(n,ct.RUST,6964012),n.cube(0,6.83,0,4.6,.06,4.6),mt(n,ct.IRON,2765358);for(let e of[6.9,7.25])for(let i of[-2.3,2.3])n.beam([-2.3,e+.2,i],[2.3,e+.2,i],.035),n.beam([i,e+.2,-2.3],[i,e+.2,2.3],.035)}function i_(n){mt(n,ct.IRON,2304042),n.cylinder(0,-.8,0,.3,.2,1.4,10),n.cylinder(0,.6,0,.17,.14,3.45,10),n.cylinder(0,4.05,0,.21,.21,.18,10),n.beam([0,4.14,0],[.05,4.14,1.7],.18),n.beam([0,4.9,0],[.03,4.2,1.35],.04),n.cylinder(0,4.2,0,.06,.03,.75,8),mt(n,ct.RUST,4862498),n.beam([.05,4.1,1.62],[0,2.75,1.72],.2),n.cylinder(0,2.55,1.72,.13,.11,.22,9),mt(n,ct.PAINT,12070943),n.cube(-.18,1.35,0,.06,.42,.42)}function s_(n){mt(n,ct.BRICK,9391415),Pn(n,0,0,3.8,6.8,-1,2.75),mt(n,ct.COPING,12365454),n.cube(0,2.82,0,4,.16,7);let t=Re(1.9,0,0,Math.PI/2);for(let s of[-2,0,2])ne(n,t,s,.75,.85,1.05,{id:80+s,style:"small"});Qn(n,Re(0,0,3.4,0),-.7,0,.9,1.95,{id:85,colour:uo,mode:0,fanlight:!1}),mt(n,ct.PAINT,nr),Pn(n,0,0,3.9,6.9,2.9,3.78);let e=[[Re(1.95,0,0,Math.PI/2),6.9,8],[Re(-1.95,0,0,-Math.PI/2),6.9,8],[Re(0,0,3.45,0),3.9,4],[Re(0,0,-3.45,Math.PI),3.9,4]],i=90;for(let[s,o,r]of e){mt(n,ct.PAINT,uo);for(let l=-o/2+.2;l<o/2;l+=.42)Ee(n,s,l,2.95,l+.05,3.72,0,.025);Ee(n,s,-o/2-.04,3.74,o/2+.04,3.88,0,.1);let a=o/r;for(let l=0;l<r;l++){let c=-o/2+(l+.5)*a;mt(n,ct.GLASS,2897470,{id:i}),ki(n,s,c-a/2,3.88,c+a/2,5.2,-.02),mt(n,ct.PAINT,15327948),Ee(n,s,c-a/2,3.88,c-a/2+.055,5.2,-.03,.04),Ee(n,s,c-.016,3.88,c+.016,5.2,-.03,.012),Ee(n,s,c-a/2,4.72,c+a/2,4.765,-.03,.02)}mt(n,ct.PAINT,nr),Ee(n,s,-o/2-.05,5.2,o/2+.05,5.42,-.1,.06)}i++,mt(n,ct.PAINT,3814186),n.cube(0,3.45,0,3.6,.1,6.6),Od(n,{cx:0,cz:0,sx:4,sz:7,eaves:5.42,pitch:31*er,over:.55}),mt(n,ct.PAINT,nr);for(let s of[-1.5,1.5])n.beam([0,6.4,s],[0,7.45,s],.07);mt(n,ct.TIMBER,6969926),n.box(1.95,3.02,-3.9,2.6,3.14,3.9),mt(n,ct.PAINT,15327948);for(let s=-3.8;s<=3.81;s+=.95)n.beam([2.55,3.1,s],[2.55,4.02,s],.045);n.beam([2.55,4,-3.85],[2.55,4,3.85],.05);for(let s=0;s<14;s++)mt(n,ct.TIMBER,6048825),n.cube(-.2,3-s*.215,-3.95-s*.25,1,.06,.3);mt(n,ct.PAINT,15327948);for(let s of[-.72,.32]){n.beam([s,4,-3.9],[s,1.1,-7.3],.05),n.beam([s,3.05,-3.9],[s,.05,-7.4],.09,.16);for(let o=0;o<4;o++)n.beam([s,3-o*.75,-3.95-o*.88],[s,3.95-o*.75,-3.95-o*.88],.04)}}function o_(n,t,e,i,{clear:s=!0,height:o=7.2,side:r=1}={}){mt(n,ct.IRON,1776411),n.frustum(t,e-.6,i,.42,.42,.3,.3,1.9),mt(n,ct.WHITE,14998984),n.frustum(t,e+1.3,i,.28,.28,.16,.16,o-1.3),mt(n,ct.IRON,2105376),n.cylinder(t,e+o,i,.13,.02,.42,8),n.cylinder(t,e+o+.42,i,.07,.07,.14,8);let a=[t,e+o-.55,i-.13],l=s?43*er:0,c=[r*Math.cos(l),Math.sin(l)],h=[-r*Math.sin(l),Math.cos(l)],d=(p,g,y=0)=>[a[0]+c[0]*p+h[0]*g,a[1]+c[1]*p+h[1]*g,a[2]+y],u=(p,g,y,m)=>{mt(n,ct.PAINT,y);for(let[f,x]of[[-.02-m,-1],[.02+m,1]])n.poly([d(p,-.15,f),d(g,-.15,f),d(g,.15,f),d(p,.15,f)],[0,0,x])};u(.18,1.72,11806492,0),u(1.28,1.5,15262413,.004),mt(n,ct.IRON,1842204),n.beam(d(-.34,-.06),d(.2,0),.09,.16),mt(n,ct.SIGNAL,s?2344042:14690328),n.cube(t-r*.02,e+o-.55,i-.19,.17,.19,.03),mt(n,ct.WHITE,14275261),n.cube(t-r*.25,e+o-.55,i,.24,.3,.24),mt(n,ct.IRON,2500134);for(let p of[-.16,.16])n.beam([t+p,e,i+.95],[t+p,e+o-.9,i+.16],.03);for(let p=.3;p<o-1;p+=.3){let g=p/(o-.9);n.beam([t-.16,e+p,i+.95-g*.79],[t+.16,e+p,i+.95-g*.79],.022)}n.cube(t,e+o-1.05,i+.2,.62,.04,.46)}function r_(n,t,e,i,s){mt(n,ct.WHITE,15262414);for(let r of[i-.16,s+.16])n.cube(t,e+.6,r,.2,1.75,.2),n.frustum(t,e+1.47,r,.24,.24,.02,.02,.17);let o=(i+s)/2;for(let[r,a]of[[i,o-.04],[o+.04,s]]){for(let l of[.22,.45,.68,.92,1.18])n.cube(t,e+l,(r+a)/2,.06,.09,a-r);for(let l of[r+.05,(r+a)/2,a-.05])n.cube(t,e+.7,l,.09,1.06,.09);n.beam([t,e+.24,r+.1],[t,e+1.14,a-.1],.04,.07)}mt(n,ct.PAINT,11806492);for(let r of[-.075,.075]){let a=[];for(let l=0;l<18;l++){let c=l/18*Math.PI*2;a.push([t+r,e+.74+Math.sin(c)*.36,o+Math.cos(c)*.36])}n.poly(a,[Math.sign(r),0,0])}mt(n,ct.IRON,1776411),n.cube(t,e+1.36,o,.18,.2,.18),mt(n,ct.SIGNAL,14690328);for(let r of[-.1,.1])n.cube(t+r,e+1.37,o,.02,.11,.11)}function*wp({helpers:n,materials:t,signs:e},i,s,o,r,a){let{track:l,terrain:c}=n,h=i.station,d=h.side,u=h.zc,p=l.Y(u),g=A=>l.X(A),y=(A,O,q)=>[g(q)+A,l.Y(q)+O,q-s],m=(A,O)=>c.height(g(O)+A,O)-l.Y(O),f=n.horizonTan(g(u),p+4,u),x=ke();Hn(x,f);let E=h.building.z,b=h.platformLen/2,T=u-b,_=u+b,v=h.platformInner,M=h.platformOuter,P=jy,I=(A,O,q,k,V,X,J,j=1)=>{let et=Math.max(1,Math.ceil((O-A)/4));for(let rt=0;rt<et;rt++){let at=A+(O-A)*rt/et,gt=A+(O-A)*(rt+1)/et,K=[y(d*q,V,at),y(d*q,V,gt),y(d*k,X,gt),y(d*k,X,at)],Q=Math.abs(J[1])>.7?[[at*j,q],[gt*j,q],[gt*j,k],[at*j,k]]:[[at,V],[gt,V],[gt,X],[at,X]];x.quad(K[0],K[1],K[2],K[3],J,Q)}};for(let A=T;A<_-.05;A+=1.22){let O=Math.min(_,A+1.2);mt(x,ct.COPING,11314322);let q=(k,V,X)=>y(d*k,V,X);x.hexa([q(v-.09,P-.15,A),q(v+.52,P-.15,A),q(v+.52,P-.15,O),q(v-.09,P-.15,O)],[q(v-.09,P,A),q(v+.52,P,A),q(v+.52,P,O),q(v-.09,P,O)])}mt(x,ct.WHITE,15328468),I(T,_,v-.05,v+.08,P+.018,P+.018,[0,1,0]),mt(x,ct.BRICK,6175276),I(T,_,v+.07,v+.07,-.95,P-.14,[-d,0,0]),mt(x,ct.PAVING,9406070),I(T,_,v+.5,M,P-.004,P-.004,[0,1,0]),mt(x,ct.BRICK,9063478);let U=Math.abs(h.building.d)-3.75;I(T,E-13,M,M,-1.2,P,[d,0,0]),I(E+13,_,M,M,-1.2,P,[d,0,0]),mt(x,ct.PAVING,9406070),I(E-13,E+13,M-.01,U+.35,P-.006,P-.006,[0,1,0]),mt(x,ct.BRICK,9063478);for(let[A,O]of[[E-13,-1],[E+13,1]])x.quad(y(d*M,-1.2,A),y(d*(U+.35),-1.2,A),y(d*(U+.35),P,A),y(d*M,P,A),[0,0,O]);for(let[A,O]of[[T,-1],[_,1]]){let q=A+O*7.5,k=Math.max(-.62,Math.min(-.45,m(d*5,q)));mt(x,ct.PAVING,8353642),x.quad(y(d*v,P-.005,A),y(d*M,P-.005,A),y(d*M,k,q),y(d*v,k,q),[0,.985,O*.17]),mt(x,ct.BRICK,7815983);for(let[V,X]of[[v,-d],[M,d]])x.poly([y(d*V,-1.2,A),y(d*V,P-.01,A),y(d*V,k,q),y(d*V,-1.2,q)],[X,0,0])}yield,o(x.geometry(),t.built,s,{cast:!0,name:"station-platform"}),x=ke(),Hn(x,f),yield,mt(x,ct.WHITE,14209468);for(let[A,O]of[[T,E-13.2],[E+13.2,_]]){for(let q=A+.1;q<O;q+=.19){let k=y(d*(M-.12),P,q);x.box(k[0]-.012,k[1],k[2]-.045,k[0]+.012,k[1]+.98,k[2]+.045,{bottom:!0,side0:!0,side2:!0}),x.poly([[k[0],k[1]+.98,k[2]-.045],[k[0],k[1]+.98,k[2]+.045],[k[0],k[1]+1.08,k[2]]],[-d,0,0])}for(let q=A;q<O-.5;q+=2.4){let k=Math.min(O,q+2.4);for(let V of[.3,.78])x.beam(y(d*(M-.085),P+V,q),y(d*(M-.085),P+V,k),.03,.07);x.beam(y(d*(M-.07),P,q),y(d*(M-.07),P+1.12,q),.1)}}yield,yield;let F=(A,O,q,k)=>{let V=y(d*A,P,O);x.at(V[0],V[1],V[2],q),k(x),x.pop()};for(let A of[u-37,u-27.5,u+15,u+31])F(6.9,A,d>0?Math.PI:0,Tp);F(5.5,E+15.5,.08,Qy);for(let A=0;A<5;A++){let O=y(d*(6.55+A%2*.46),P,u+36+A*.36);t_(x,O[0],O[1],O[2])}for(let A of[u-41,u-32,u+20,u+26,u+41]){let O=y(d*7.05,P,A);mt(x,ct.TIMBER,5585183),x.cylinder(O[0],O[1],O[2],.28,.35,.42,9),mt(x,ct.PLASTER,3099166),x.cylinder(O[0],O[1]+.4,O[2],.33,.16,.24,7,{smooth:!1});for(let q=0;q<11;q++){mt(x,ct.PAINT,q%3===0?12595231:q%3===1?14263850:14210244);let k=q*2.4,V=.07+q%4*.065;x.cube(O[0]+Math.cos(k)*V,O[1]+.66-V*.38,O[2]+Math.sin(k)*V,.065,.05,.065)}}for(let A of i.lamps){if(A.kind!=="platform"||A.z>E-14.5&&A.z<E+13.5)continue;let O=y(A.d,P,A.z);Ol(x,O[0],O[1],O[2],2.85);let q=y(A.d-d*.9,P+.025,A.z);r.push({x:q[0],y:q[1],z:q[2],r:3.1,flat:!0})}yield;let B=new Xe({}),C=(A,O,q,k)=>{let V=Re(A[0],A[1],A[2],O);B.quad(V(-q/2,-k/2,.082),V(q/2,-k/2,.082),V(q/2,k/2,.082),V(-q/2,k/2,.082),V.normal,[[0,0],[1,0],[1,1],[0,1]]),mt(x,ct.PAINT,2045224),Ee(x,V,-q/2-.07,-k/2-.07,q/2+.07,k/2+.07,-.05,.045)},z=d>0?-Math.PI/2:Math.PI/2;for(let A of[u-33,u+24]){let O=y(d*6.75,P+1.78,A);C(O,z,3.7,.69),mt(x,ct.PAINT,14603707);for(let q of[-1.55,1.55])x.beam(y(d*6.82,P,A+q),y(d*6.82,P+2.22,A+q),.11),x.cylinder(y(d*6.82,P+2.22,A+q)[0],y(d*6.82,P+2.22,A+q)[1],A+q-s,.075,.01,.14,8)}C(y(d*(U-.04),P+2.95,E-7.9),z,3,.55),C(y(d*(U-.39),P+3.18,E+8.5),z,3,.52),yield,o(x.geometry(),t.built,s,{cast:!0,name:"station-furniture"}),yield,o(B.geometry(),t.signMaterials[a],s,{cast:!1,name:"station-signs"}),yield,e[a].draw(i.name),yield,x=ke(),Hn(x,f);let D=y(h.building.d,P,E),L=d>0?0:Math.PI;x.at(D[0],D[1],D[2],L);let N=yield*e_(x);x.pop();for(let[A,,O]of N){let q=Math.cos(L);r.push({x:D[0]+A*q,y:D[1]+.03,z:D[2]+O*q,r:3.4,flat:!0})}yield,o(x.geometry(),t.built,s,{cast:!0,name:"station-house"}),x=ke();let H=(A,O,q,k=0,V=null)=>{let X=g(O)+A,J=V??c.height(X,O);Hn(x,n.horizonTan(X,J+4,O)),x.at(X,J,O-s,k),q(x),x.pop()},w=h.waterTower;H(w.d,w.z,n_,w.d>0?0:Math.PI),yield,H(Math.sign(w.d)*4.35,w.z-5.5,i_,w.d>0?0:Math.PI);let S=h.signalBox;H(S.d,S.z,s_,S.d>0?Math.PI:0),yield;for(let[A,O]of[[u-112,!0],[u+78,!0],[u+150,!1]]){let k=l.Y(A)-.7;Hn(x,f),o_(x,g(A)+3.95,k,A-s,{clear:O,side:1})}yield;let R=h.crossingZ;Hn(x,n.horizonTan(g(R),l.Y(R)+1,R));let W=2.5;for(let[A,O]of[[-.64,.64],[-3.3,-.87],[.87,3.3]]){let q=Math.round((O-A)/.27);for(let k=0;k<q;k++){let V=A+(O-A)*k/q,X=A+(O-A)*(k+1)/q-.02;mt(x,ct.TIMBER,k%3===0?5391930:4602414);let J=(j,et,rt)=>y(j,et,rt);x.hexa([J(V,-.2,R-W),J(X,-.2,R-W),J(X,-.2,R+W),J(V,-.2,R+W)],[J(V,-.012,R-W),J(X,-.012,R-W),J(X,-.012,R+W),J(V,-.012,R+W)],{bottom:!0})}}for(let A of[-1,1]){let O=[3.3,4.3,5.8,7.6,9.6];for(let k=0;k<O.length-1;k++){let V=(j,et)=>et===0?-.025:et===O.length-1?m(A*j,R)+.02:Math.max(m(A*j,R)+.06,-.03-(j-3.3)*.13),X=V(O[k],k),J=V(O[k+1],k+1);mt(x,ct.GRAVEL,10127982),x.quad(y(A*O[k],X,R-W),y(A*O[k],X,R+W),y(A*O[k+1],J,R+W),y(A*O[k+1],J,R-W),[0,1,0]);for(let j of[-1,1])x.quad(y(A*O[k],-.9,R+j*W),y(A*O[k+1],-.9,R+j*W),y(A*O[k+1],J,R+j*W),y(A*O[k],X,R+j*W),[0,0,j])}let q=g(R)+A*3.85;r_(x,q,l.Y(R)-.1,R-W+.05-s,R+W-.05-s),Ol(x,g(R)+A*4.6,l.Y(R)-.45,R-A*(W+.9)-s,2.7),r.push({x:g(R)+A*4.6,y:l.Y(R)-.02,z:R-A*(W+.9)-s,r:3,flat:!0})}H(d*6.9,R+5.6,A=>{mt(A,ct.BRICK,9654586),Pn(A,0,0,2.6,3,-.8,2.35),ne(A,Re(-d*1.3,0,0,-d*Math.PI/2),0,.95,.9,1,{id:66,style:"small"}),Qn(A,Re(0,0,-1.5,Math.PI),0,0,.85,1.85,{id:67,colour:uo,mode:0,fanlight:!1});let O=Sn(A,{cx:0,cz:0,sx:2.6,sz:3,eaves:2.35,pitch:40*er,axis:"z",over:.25,verge:.22,mode:0,gable:{kind:ct.BRICK,colour:9654586},finial:!0,gutter:!1});_i(A,.6,O-.35,.7,{width:.45,depth:.45,height:.75,pots:1})}),o(x.geometry(),t.built,s,{cast:!0,name:"station-yard"})}var a_=48,c_=new Set(["station-furniture","station-signs","gardens","street-lamps","churchyard"]);function Ap(n){let{ctx:t,materials:e}=n,{scene:i,origin:s}=t,o=bp(),r=[],a=0;function l(){return o.map((h,d)=>{let u=Hi(h,e.builtInst,a_,{name:`houses-${d}`});return i.add(u),u})}r.push(l());function*c(h,d,u,p){let{helpers:g}=h,{track:y,terrain:m}=g,f=m.features(d).plan,x=Math.round(f.zc),E=[],b=a++%e.signMaterials.length;p.focus={z:f.zc,x:y.X(f.zc)},yield*wp(h,f,x,u,E,b),yield;let T=r.pop()??l();p.houseSet=T;let _=Array.from({length:Mp},()=>[]);f.houses.forEach((S,R)=>{let W=y.X(S.z)+S.d,A=m.height(W,S.z)-.04;_[S.variant].push({x:W,y:A,z:S.z-x,yaw:S.yaw,sx:S.scale,sy:S.scale*(.96+Gt(R,5)*.1),sz:S.scale,d0:Gt(d.seed,R,1),d1:g.horizonTan(W,A+4,S.z),d2:0,d3:S.tint})}),_.forEach((S,R)=>{Jo(T[R],S),T[R].visible=S.length>0,s.anchor(T[R],x)}),p.disposers.push(()=>{for(let S of T)S.count=0,S.visible=!1,s.release(S);r.push(T)}),yield;let v=ke(),M=f.church,P=y.X(M.z)+M.d,I=m.height(P,M.z)-.02,U=g.horizonTan(P,I+9,M.z);Hn(v,U);let F=M.yaw+(M.d<0?Math.PI:0);v.at(P,I,M.z-x,F),yield*Sp(v),v.pop(),yield,u(v.geometry(),e.built,x,{cast:!0,name:"church"}),v=ke(),Hn(v,U),yield;let B=Math.cos(F),C=Math.sin(F),z=(S,R)=>{let W=P+S*B+R*C,A=M.z-S*C+R*B;return[W,m.height(W,A),A]};for(let S=0;S<46;S++){let R=-13+Gt(S,11)*29,W=(Gt(S,12)<.7?1:-1)*(7.6+Math.floor(Gt(S,13)*3)*1.7);if(R>-5.6&&R<-.9&&W>0&&W<11)continue;let[A,O,q]=z(R,W);mt(v,ct.COPING,Gt(S,14)<.3?7828844:10262154),v.at(A,O,q-x,F+Math.PI/2+(Gt(S,15)-.5)*.25);let k=.55+Gt(S,16)*.5,V=.45+Gt(S,17)*.22;Gt(S,18)<.12?(v.box(-.07,-.2,-.06,.07,k+.45,.06),v.box(-.3,k+.05,-.06,.3,k+.2,.06)):(v.box(-V/2,-.2,-.065,V/2,k,.065),v.frustum(0,k,0,V,.13,V*.45,.13,.14)),v.pop()}let D=[[-15.5,12.5],[18.5,12.5],[18.5,-12.5],[-15.5,-12.5]];for(let S=0;S<4;S++){let R=D[S],W=D[(S+1)%4],A=Math.hypot(W[0]-R[0],W[1]-R[1]),O=Math.ceil(A/2.4);for(let q=0;q<O;q++){if(S===0&&Math.abs(R[0]+(W[0]-R[0])*(q+.5)/O+3.25)<1.8)continue;let k=z(R[0]+(W[0]-R[0])*q/O,R[1]+(W[1]-R[1])*q/O),V=z(R[0]+(W[0]-R[0])*(q+1)/O,R[1]+(W[1]-R[1])*(q+1)/O);Du(v,k,V,x,"stone",1.05)}}yield,u(v.geometry(),e.built,x,{cast:!0,name:"churchyard"}),v=ke(),Hn(v,g.horizonTan(y.X(f.zc)+f.side*40,y.Y(f.zc)+2,f.zc));let L=(S,R)=>f.lanes.some(W=>Math.abs(R-W.z)<W.width/2+.9&&S>Math.min(W.d0,W.d1)-1&&S<Math.max(W.d0,W.d1)+1),N=(S,R)=>{let W=y.X(R)+S;return[W,m.height(W,R),R]},H=0;for(let S=0;S<f.houses.length;S++){let R=f.houses[S],W=f.streets.find(gt=>Math.abs(R.d-gt.d)<gt.width/2+9.5&&R.z>gt.z0-4&&R.z<gt.z1+4);if(!W)continue;let A=Math.sign(R.d-W.d),O=W.d+A*(W.width/2+1.25),q=Gt(d.seed,S,21),k=q<.4?"stone":q<.62?"brick":q<.84?"picket":"paling",V=k==="picket"?.92:k==="paling"?1.12:.88,X=4.4;for(let gt=R.z-X;gt<R.z+X-.2;gt+=1.85){let K=Math.min(R.z+X,gt+1.85);Math.abs((gt+K)/2-R.z)<.95||L(O,(gt+K)/2)||Du(v,N(O,gt),N(O,K),x,k,V)}let J=R.d-A*3;mt(v,ct.PAVING,9274484);let j=N(O,R.z-.55),et=N(O,R.z+.55),rt=N(J,R.z+.55),at=N(J,R.z-.55);if(v.quad(...[j,et,rt,at].map(([gt,K,Q])=>[gt,K+.045,Q-x]),[0,1,0]),q>.3){let gt=R.d+A*4.6;for(let K=0;K<5;K++){let Q=O+(gt-O)*K/5,st=O+(gt-O)*(K+1)/5;L((Q+st)/2,R.z+X)||Du(v,N(Q,R.z+X),N(st,R.z+X),x,q>.65?"paling":"stone",.95)}}++H%7===0&&(yield)}yield,u(v.geometry(),e.built,x,{cast:!0,name:"gardens"}),v=ke(),Hn(v,g.horizonTan(y.X(f.zc),y.Y(f.zc)+4,f.zc));for(let S of f.lamps){if(S.kind!=="street"||L(S.d,S.z))continue;let[R,W,A]=N(S.d,S.z);Ol(v,R,W,A-x,3.45),E.push({x:R,y:W,z:A-x,r:4.6})}yield,u(v.geometry(),e.built,x,{cast:!0,name:"street-lamps"});let w=new Xe({});for(let S=0;S<E.length;S++){let R=E[S],W=R.flat?1:2,A=[];for(let O=0;O<=W;O++)for(let q=0;q<=W;q++){let k=q/W,V=O/W,X=R.x+(k-.5)*2*R.r,J=R.z+(V-.5)*2*R.r,j=R.flat?R.y:m.height(X,J+x,!1)+.1;A.push({p:[X,j,J],uv:[k,V]})}for(let O=0;O<W;O++)for(let q=0;q<W;q++){let k=O*(W+1)+q,V=[A[k],A[k+1],A[k+W+2],A[k+W+1]];w.quad(V[0].p,V[1].p,V[2].p,V[3].p,[0,1,0],V.map(X=>X.uv))}S%10===9&&(yield)}if(w.size){let S=u(w.geometry(),e.glow,x,{cast:!1,receive:!1,name:"lamp-pools",renderOrder:6});S&&p.nightMeshes.push(S)}}return{build:c,update(h,d){if(!h.houseSet||!h.focus)return;let u=d.cameraTrue,p=Math.hypot(u.x-h.focus.x,u.z-h.focus.z),g=p<420;for(let y of h.houseSet)y.castShadow=g;for(let y of h.meshes)y.name!=="lamp-pools"&&(y.castShadow=g&&y.userData.cast,c_.has(y.name)&&(y.visible=p<950))},warmup(h){let d=r[r.length-1];if(d)for(let u of d)h?(u.userData.warmCount=u.count,u.count=Math.max(1,u.count)):u.count=u.userData.warmCount??0},prefabs:o}}function Du(n,t,e,i,s,o){let r=e[0]-t[0],a=e[2]-t[2],l=Math.hypot(r,a);if(l<.1)return;let c=r/l,h=a/l,d=-h,u=c,p=(y,m,f)=>[t[0]+r*y+d*m,t[1]+(e[1]-t[1])*y+f,t[2]+a*y-i+u*m],g=(y,m,f,x=0,E=1)=>n.hexa([p(x,-y,m),p(E,-y,m),p(E,y,m),p(x,y,m)],[p(x,-y,f),p(E,-y,f),p(E,y,f),p(x,y,f)]);if(s==="stone"||s==="brick")mt(n,s==="stone"?ct.ASHLAR:ct.BRICK,s==="stone"?9734775:9062966),g(.15,-.35,o),mt(n,ct.COPING,10787720),g(.2,o,o+.1);else{let y=s==="picket";mt(n,y?ct.WHITE:ct.TIMBER,y?14472640:6968894);let m=y?.17:.24,f=y?.035:.075;for(let x=m/2;x<l;x+=m){let E=x/l,b=Gt(Math.round(t[2]*10),Math.round(x*100))*.07;n.beam(p(E,0,-.1),p(E,b*.3,o-b),f*1.6,.025)}for(let x of[o*.28,o*.76])n.beam(p(0,.03,x),p(1,.03,x),.03,.065);n.beam(p(0,.05,-.2),p(0,.05,o+.1),.09)}}var Rp=6.75,ir=2.7,Ip=[[-.74,-.2],[-.38,-.2],[.38,-.2],[.74,-.2],[-.58,-.72],[.58,-.72]];function l_(){let n=ke();mt(n,ct.TIMBER,5588538),n.cylinder(0,-12.5,0,.155,.1,12.5,7,{cap:!0});for(let[t,e]of[[-.34,.92],[-.86,.74]]){mt(n,ct.TIMBER,4865329),n.cube(0,t,.1,e*2,.1,.085),mt(n,ct.IRON,2763304);for(let i of[-1,1])n.beam([i*e*.55,t-.04,.11],[i*.06,t-.42,.11],.03)}for(let[t,e]of Ip)mt(n,ct.IRON,2105376),n.cube(t,e-.075,.1,.024,.09,.024),mt(n,ct.PAINT,14212566),n.cylinder(t,e-.05,.1,.042,.036,.075,6),n.cylinder(t,e+.025,.1,.026,.018,.03,6);return mt(n,ct.IRON,3354924),n.cylinder(0,0,0,.115,.04,.09,7),n.geometry()}function h_(){let n=ke();return mt(n,ct.TIMBER,7168078),n.frustum(0,-.45,0,.14,.13,.12,.11,1.56,{top:!0,bottom:!0}),n.frustum(0,1.11,0,.12,.11,.045,.04,.075),n.geometry()}function u_(){let n=ke();return mt(n,ct.TIMBER,7826006),n.cube(.07,0,.5,.034,.1,1.04),n.geometry()}function f_(){let n=ke();mt(n,ct.STONE,9406330),n.frustum(0,-.4,0,.075,.075,.062,.062,.92),mt(n,ct.WHITE,12433060),n.cube(0,.6,0,.17,.15,.05),mt(n,ct.IRON,2104603);for(let t of[-.027,.027])n.cube(0,.6,t,.11,.018,.005);return n.geometry()}function Cp(n=!1){let t=ke(),e=.66,i=n?1.16:1.24,s=18,o=n?900:100,r=()=>Gt(++o,5151),a=(m,f)=>{let x=Math.min(255,Math.round((m>>16&255)*f)),E=Math.min(255,Math.round((m>>8&255)*f)),b=Math.min(255,Math.round((m&255)*f));return x<<16|E<<8|b},l=n?[10521174,9271370]:[12557650,11702346],c=[];for(let m=0;m<=s;m++){let f=m/s*Math.PI*2,x=Math.sin(f),E=Math.cos(f),b=x<-.66?n?.86:.9:x>0&&n?.93:1,T=x<0?1+.09*Math.min(1,-x*1.6):1;c.push([E*T,x*b])}c[s]=c[0];let h=[-i/2,-i/2+.09,-.2,.2,i/2-.09,i/2],d=[e*.93,e,e*.985,e*.975,e,e*.93],u=h.map(()=>Array.from({length:s},()=>1+(r()-.5)*(n?.085:.045))),p=e*.9,g=(m,f)=>d[m]*u[m][f%s];for(let m=0;m<h.length-1;m++)for(let f=0;f<s;f++){let[x,E]=c[f],[b,T]=c[f+1],_=I=>({aColor:Is(a(l[0],1-.52*Math.pow(Math.max(0,-I),.7)))});mt(t,ct.STRAW,l[0]);let v=(I,U,F,B)=>[I,p+B*U,F*U],M=f/s*4.1,P=(f+1)/s*4.1;t.quad(v(h[m],g(m,f),x,E),v(h[m],g(m,f+1),b,T),v(h[m+1],g(m+1,f+1),b,T),v(h[m+1],g(m+1,f),x,E),[[0,E,x],[0,T,b],[0,T,b],[0,E,x]],[[h[m],M],[h[m],P],[h[m+1],P],[h[m+1],M]],[_(E),_(T),_(T),_(E)])}for(let m of[-1,1]){let f=[.93,.8,.69,.55,.43,.29,.16,0],x=m<0?0:h.length-1;for(let E=0;E<f.length-1;E++)for(let b=0;b<s;b++){let[T,_]=c[b],[v,M]=c[b+1],P=Math.max(0,-(_+M)/2),I=E%2?n?9073728:11045184:n?10455378:12755029;mt(t,ct.STRAW,a(I,(1-.42*P)*(.93+r()*.14)*(E>4?.86:1)));let U=B=>m*(i/2+(.93-B)*(n?.035:.065)),F=(B,C,z,D)=>{let L=B===0?0:1+(Gt(Math.round(B*100),D%s,n?78:77)-.5)*.17,N=B===.93?g(x,D)/e:B*L;return[U(B),p+z*e*N,C*e*N]};t.quad(F(f[E],T,_,b),F(f[E],v,M,b+1),F(f[E+1],v,M,b+1),F(f[E+1],T,_,b),[m,0,0])}}let y=[];for(let m=0;m<22;m++){let f=m/22*Math.PI*2,x=.84+r()*.2;y.push([Math.cos(f)*(i/2+.12)*x,.075,Math.sin(f)*.82*x])}mt(t,ct.STRAW,n?3418127:4207119),t.poly(y,[0,1,0]);for(let m=0;m<70;m++){let f=r()*Math.PI*2,x=.8+r()*r()*.75,E=Math.cos(f)*(i/2+.06)*x,b=Math.sin(f)*.76*x,T=f+(r()-.5)*2.2,_=.14+r()*.26,v=r()<.3?.07+r()*.13:.015,M=Math.cos(T)*_,P=Math.sin(T)*_,I=-Math.sin(T)*.012,U=Math.cos(T)*.012;mt(t,ct.STRAW,a(l[m%2],.85+r()*.45)),t.poly([[E-I,.09,b-U],[E+I,.09,b+U],[E+M,.09+v,b+P]],[0,1,0])}return t.geometry()}function d_(){let n=ke(),t=0,e=()=>Gt(++t,7373),i=[9142902,7695715,9865850,6643285,8351580],s=(1+Math.sqrt(5))/2,o=[[-1,s,0],[1,s,0],[-1,-s,0],[1,-s,0],[0,-1,s],[0,1,s],[0,-1,-s],[0,1,-s],[s,0,-1],[s,0,1],[-s,0,-1],[-s,0,1]],r=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let a=0;a<13;a++){let l=(e()-.5)*.85,c=(e()-.5)*.85,h=.018+e()*e()*e()*.06,d=.75+e()*.7,u=.4+e()*.45,p=.75+e()*.7,g=e()*6.283,y=Math.cos(g),m=Math.sin(g),f=h*u*.22,x=o.map(([E,b,T])=>{let _=h/1.9*(.62+e()*.76),v=E*_*d,M=b*_*u,P=T*_*p;return[l+v*y-P*m,f+M,c+v*m+P*y]});mt(n,ct.STONE,i[Math.floor(e()*i.length)]);for(let[E,b,T]of r){let _=x[E],v=x[b],M=x[T],P=v[0]-_[0],I=v[1]-_[1],U=v[2]-_[2],F=M[0]-_[0],B=M[1]-_[1],C=M[2]-_[2],z=I*C-U*B,D=U*F-P*C,L=P*B-I*F,N=Math.hypot(z,D,L)||1;z/=N,D=D/N+.45,L/=N;let H=Math.hypot(z,D,L)||1;n.poly([_,v,M],[z/H,D/H,L/H])}}return n.geometry()}function p_(){let n=ke(),t=0,e=()=>Gt(++t,9191),i=[9274228,7103834,10720380,5524803,8612690,8026224];for(let s=0;s<74;s++){let o=(e()-.5)*1.1,r=(e()-.5)*1.1,a=.008+e()*e()*.024,l=e()*6.283,c=[0,1,2,3].map(d=>{let u=l+d/4*Math.PI*2+(e()-.5)*.9,p=a*(.7+e()*.8);return[o+Math.cos(u)*p,.004,r+Math.sin(u)*p]}),h=[o+(e()-.5)*a,.004+a*(.55+e()*.5),r+(e()-.5)*a];mt(n,ct.STONE,i[Math.floor(e()*i.length)]);for(let d=0;d<4;d++){let u=c[d],p=c[(d+1)%4],g=(u[0]+p[0])/2-o,y=(u[2]+p[2])/2-r,m=Math.hypot(g,y)||1;n.poly([h,u,p],[g/m*.55,.83,y/m*.55])}}return n.geometry()}function m_(){let n=ke(),t=0,e=()=>Gt(++t,4242);[[-.3,.06,.64],[.06,.32,.58],[.32,.58,.5],[.58,.8,.43],[.8,.98,.37]].forEach(([s,o,r],a)=>{let l=-1.04+a%2*.1;for(;l<1;){let c=Math.min(.22+e()*.34,1.04-l),h=[8617324,7301724,9406324,6249550,7170640][Math.floor(e()*5)];mt(n,ct.STONE,h);let d=()=>(e()-.5)*.055,u=r/2;n.hexa([[-u+d(),s,l+.008],[u+d(),s,l+.008],[u+d(),s,l+c-.008],[-u+d(),s,l+c-.008]],[[-u*.94+d(),o+d()*.5,l+.02+d()],[u*.94+d(),o+d()*.5,l+.02+d()],[u*.94+d(),o+d()*.5,l+c-.02+d()],[-u*.94+d(),o+d()*.5,l+c-.02+d()]],{bottom:!0}),l+=c}});for(let s=-1;s<.98;s+=.135){let o=[9143410,7696479,6974796][Math.floor(e()*3)];mt(n,ct.STONE,o);let r=.16+e()*.13,a=.05+e()*.05,l=.17+e()*.05;n.hexa([[-l,.97,s],[l,.97,s],[l,.97,s+.1],[-l,.97,s+.1]],[[-l*.7,.97+r,s+a],[l*.6,.97+r*.9,s+a],[l*.6,.97+r*.9,s+a+.075],[-l*.7,.97+r,s+a+.075]],{bottom:!0})}return n.geometry()}function g_(){let n=ke(),t=[[-1.03,-.46,1.06,7104344],[-.46,.04,.86,5591871],[.04,.62,1.12,7695965],[.62,1.03,.95,5197119]];for(let[e,i,s,o]of t)mt(n,ct.STONE,o),n.hexa([[-.31,-.3,e],[.31,-.3,e],[.31,-.3,i],[-.31,-.3,i]],[[-.16,s,e+.05],[.16,s-.07,e+.05],[.14,s-.02,i-.05],[-.18,s-.09,i-.05]],{bottom:!0});return n.geometry()}function Pp({ctx:n,helpers:t,materials:e},i){let{scene:s,origin:o}=n,{track:r,terrain:a}=t,l=new Map;function c(K,Q,st,lt,{capNear:ft,capFar:vt,near:xt,far:nt,cast:$=!0,material:Pt=e.builtInst}){let St=(Mt,pt,tt)=>{let dt=Hi(Mt,Pt,pt,{name:`${K}-${tt}`});return dt.frustumCulled=!0,s.add(dt),dt};return{kinds:Q,nearMesh:ft?St(st,ft,"near"):null,farMesh:St(lt??st,vt,"far"),near:xt,far:nt,cast:$}}let h=e.hay,d=e.grit,u=[c("poles","poles",l_(),null,{capNear:24,capFar:90,near:190,far:1500}),c("posts","posts",h_(),null,{capNear:220,capFar:900,near:110,far:520}),c("rails","rails",u_(),null,{capNear:440,capFar:1800,near:110,far:520}),c("mileposts","miles",f_(),null,{capNear:0,capFar:16,near:0,far:700}),c("bales","bales",Cp(),null,{capNear:48,capFar:150,near:170,far:1100,material:h}),c("bales-old","oldBales",Cp(!0),null,{capNear:28,capFar:90,near:170,far:1100,material:h}),c("ballast-toe","toe",d_(),null,{capNear:0,capFar:560,near:0,far:38,cast:!1,material:d}),c("ballast-grit","toe",p_(),null,{capNear:0,capFar:220,near:0,far:30,cast:!1,material:d}),c("drystone","walls",m_(),g_(),{capNear:230,capFar:1300,near:150,far:1100}),...i.map((K,Q)=>c(`farm-${Q}`,`farm${Q}`,K,null,{capNear:6,capFar:24,near:330,far:2300}))],p=360,g=new vi;{let Q=[],st=[];for(let lt=0;lt<=12;lt++)for(let ft of[-1,1])Q.push(lt/12,ft,0);for(let lt=0;lt<12;lt++){let ft=lt*2;st.push(ft,ft+1,ft+2,ft+2,ft+1,ft+3)}g.setAttribute("position",new pe(Q,3)),g.setIndex(st)}let y=new _n(new Float32Array(p*4),4),m=new _n(new Float32Array(p*4),4);g.setAttribute("iA",y),g.setAttribute("iB",m),g.instanceCount=0;let f=new he(g,e.wire);f.name="telegraph-wires",f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.visible=!1,s.add(f);let x=new Map;function E(K,Q){for(let st of[-Q,0,Q]){let lt=a.lineStateAt(K+st);if(lt.tunnel||lt.bridge)return!0}return!1}function b(K,Q=150){for(let st of n.world.layout.inRange(K-Q-400,K+Q+400)){if(st.type!=="town")continue;let lt=a.features(st).plan;if(Math.abs(K-lt.zc)<Q)return lt}return null}function T(K){let Q=x.get(K);if(Q!==void 0)return Q;let st=K*ml+(Gt(K,301)-.5)*4,lt=b(st,170);if(E(st,16)||lt&&lt.side>0&&Math.abs(st-lt.zc)<62||lt&&Math.abs(st-lt.station.crossingZ)<5)Q=null;else{let vt=t.lineAt(st,{}),xt=vt.x+vt.sx*Rp,nt=st+vt.sz*Rp,$=a.height(xt,nt),Pt=a.waterLevelAt(xt,nt);if(Pt!==null&&$<Pt+.2)Q=null;else{let St=Math.max($+7.3+Gt(K,302)*.45,vt.y+5.3);Q={z:nt,x:xt,y:St,sx:vt.sx,sz:vt.sz,heading:vt.heading,roll:(Gt(K,303)-.5)*.035,horizon:t.horizonTan(xt,St-2,nt),k:K}}}return x.set(K,Q),x.size>900&&x.delete(x.keys().next().value),Q}let _=24,v=(K,Q)=>Q*(10.1+.8*Math.sin(K*.021+Q*2)+.35*Math.sin(K*.0067+Q)),M=new Map;function P(K,Q){let st=K*2+(Q>0?1:0),lt=M.get(st);if(lt!==void 0)return lt;let ft=K*ir,vt=ft>ns.z0-120&&ft<ns.z1+40;if(lt=Q>0&&!vt&&Gt(Math.floor((ft-170)/430),Q,321)<.5,lt&&(lt=!E(ft,22)&&!b(ft,168)),lt){let xt=r.X(ft)+v(ft,Q),nt=a.height(xt,ft,!1),$=a.waterLevelAt(xt,ft);($!==null&&nt<$+.25||nt-r.Y(ft)>5.5||nt-r.Y(ft)<-7||a.biomeAt(ft).pine>.55)&&(lt=!1)}return M.set(st,lt),M.size>5e3&&M.delete(M.keys().next().value),lt}function I(K,Q){if(!P(K,Q))return!1;let st=1;for(let lt=1;st<_&&P(K-lt,Q);lt++)st++;for(let lt=1;st<_&&P(K+lt,Q);lt++)st++;return st>=_}function U(K,Q,st,lt,ft){let vt=st.x-Q.x,xt=st.y-Q.y,nt=st.z-Q.z,$=Math.hypot(vt,nt);for(let[Pt,St]of[[.52,327],[.94,328]])K.rails.push({x:Q.x,y:Q.y+Pt+(Gt(lt,1,St)-.5)*.05,z:Q.z,yaw:Math.atan2(vt,nt),pitch:-Math.atan2(xt+(Gt(lt,2,St+7)-.5)*.05,$),sz:Math.hypot($,xt),d0:Gt(lt,3,St+3),d1:ft})}function F(K,Q,st,lt,ft,vt){let xt=Q,nt=4+Math.floor(Gt(ft,lt,331)*4);for(let $=1;$<=nt;$++){let Pt=Q.z+(Gt(ft+$,lt,332)-.5)*.5,St=Q.x+lt*$*ir,Mt=a.height(St,Pt),pt=a.waterLevelAt(St,Pt);if(pt!==null&&Mt<pt+.25||Math.abs(Mt-xt.y)>1.1)break;let tt={x:St,y:Mt,z:Pt};U(K,xt,tt,ft*31+$+lt,vt),K.posts.push({x:St,y:Mt,z:Pt,yaw:Math.PI/2+(Gt(ft+$,lt,333)-.5)*.3,roll:(Gt(ft+$,lt,334)-.5)*.13,sx:$===nt?1.6:1,sz:$===nt?1.6:1,sy:$===nt?1.1:.9+Gt(ft+$,lt,335)*.12,d0:Gt(ft+$,lt,336),d1:vt}),xt=tt}}function B(K,Q,st){for(let ft=0;ft*.5<Ze;ft++){let vt=K.z0+ft*.5;if(ft%16===0&&E(vt+5,6)){ft+=15;continue}for(let xt of[-1,1]){let nt=Mt=>Gt(K.index*4099+ft,xt,700+Mt),$=xt*(3.12+nt(1)*nt(1)*1.45),Pt=vt+nt(2)*.5;if(Pt>=K.z0+Ze)continue;let St=r.X(Pt);Q.items.toe.push({x:St+$,y:st($,Pt-K.z0)+.006,z:Pt,yaw:nt(3)*Math.PI*2,sx:.75+nt(4)*.6,sy:.7+nt(5)*.6,sz:.75+nt(4)*.6,d0:nt(6),d1:st.horizon($,Pt)})}}}function*C(K,Q,st){let lt=K.z0,ft=lt+Ze,vt=t.groundSampler(K),xt=Q.items;for(let St=Math.ceil((lt-2)/ml);;St++){let Mt=T(St);if(Mt===null){if(St*ml>=ft)break;continue}if(Mt.z>=ft)break;if(Mt.z<lt)continue;xt.poles.push({x:Mt.x,y:Mt.y,z:Mt.z,yaw:Mt.heading,roll:Mt.roll,d0:Gt(St,304),d1:Mt.horizon,d3:0});let pt=T(St+1);!pt||pt.z-Mt.z>60||Ip.forEach(([tt,dt],Tt)=>{let Y=G=>[G.x+G.sx*tt-Math.sin(G.heading)*-.1,G.y+dt+.02,G.z+G.sz*tt+Math.cos(G.heading)*.1];xt.wires.push({a:Y(Mt),b:Y(pt),sag:.72+Gt(St,310+Tt)*.34})})}yield;for(let St of[-1,1]){let Mt=null,pt=Math.ceil(lt/ir);for(let tt=pt-1;tt*ir<=ft+ir;tt++){if(!I(tt,St)){Mt=null;continue}let dt=tt*ir,Tt=v(dt,St),Y=r.X(dt)+Tt,G=dt>=lt&&dt<=ft?vt.height(Tt,dt):a.height(Y,dt),ht=vt.horizon(Tt,Math.min(ft,Math.max(lt,dt))),Rt={x:Y,y:G,z:dt};if(Mt&&Mt.z>=lt&&Mt.z<ft&&U(xt,Mt,Rt,tt*2+St,ht),dt>=lt&&dt<ft){let yt=!I(tt-1,St),Nt=!I(tt+1,St),Dt=yt||Nt;xt.posts.push({x:Y,y:G,z:dt,yaw:Math.atan2(r.slopeX(dt),1)+(Gt(tt,St,323)-.5)*.3,roll:(Gt(tt,St,324)-.5)*.09,sx:Dt?1.7:1,sz:Dt?1.7:1,sy:Dt?1.14:.93+Gt(tt,St,325)*.14,d0:Gt(tt,St,326),d1:ht}),Dt&&F(xt,Rt,Tt,St,tt,ht)}Mt=Rt}}yield;let nt=r.sOfZ(lt),$=r.sOfZ(ft);for(let St=Math.ceil(nt/pl);St*pl<$;St++){let Mt=r.zOfS(St*pl);if(E(Mt,8)||b(Mt,70))continue;let pt=t.lineAt(Mt,{}),tt=-6.9,dt=pt.x+pt.sx*tt;xt.miles.push({x:dt,y:vt.height(tt,Mt),z:Mt+pt.sz*tt,yaw:pt.heading,d0:.5,d1:vt.horizon(tt,Mt)})}yield;let Pt={biome:a.biomeAt(lt+100)};N(K,Q,vt),yield,st.horizon=vt.horizon,B(K,Q,st),yield,yield*w(K,Q,Pt.biome)}let z=(K,Q,st,lt)=>{let ft=K.trees?.data;if(!ft)return 0;let vt=0,xt=st-K.z0,nt=lt*lt;for(let $=0;$<ft.length;$+=8){let Pt=ft[$]-Q,St=ft[$+2]-xt;if(Pt*Pt+St*St<nt&&++vt>1)break}return vt};function D(K,Q,st,lt){let ft=a.height(K,Q,!1),vt=Math.max(Math.abs(a.height(K+lt,Q,!1)-ft),Math.abs(a.height(K-lt,Q,!1)-ft),Math.abs(a.height(K,Q+lt,!1)-ft),Math.abs(a.height(K,Q-lt,!1)-ft))/lt;if(vt>.11)return null;for(let[xt,nt]of[[0,0],[lt*2,0],[-lt*2,0],[0,lt*2],[0,-lt*2]]){let $=a.waterLevelAt(K+xt,Q+nt);if($!==null&&a.height(K+xt,Q+nt,!1)<$+1.2)return null}return a.townInfluence(K,Q)||a.forestAt(K,Q,ft,vt,st,a.biomeAt(Q))>.28?null:ft}function L(K,Q){let st=K.index;if(!(Gt(st,401)>.55))for(let lt=0;lt<7;lt++){let ft=Y=>Gt(st,lt*31+Y,402),vt=ft(1)<.5?-1:1,xt=vt*(52+ft(2)*ft(2)*230),nt=K.z0+30+ft(3)*140;if(E(nt,90)||b(nt,330))continue;let $=r.X(nt)+xt;if(D($,nt,xt,14)===null||z(K,$,nt,17)>1)continue;let Pt=(vt>0?-Math.PI/2:Math.PI/2)+(ft(4)-.5)*1.1,St=Math.sin(Pt),Mt=Math.cos(Pt),pt=Mt,tt=-St,dt=(Y,G,ht,Rt,yt,Nt)=>{let Dt=$+pt*G+St*ht,Et=nt+tt*G+Mt*ht,wt=a.height(Dt,Et)-.05;Q.items[`farm${Y}`].push({x:Dt,y:wt,z:Et,yaw:Pt+Rt,sx:yt,sy:yt,sz:yt,d0:ft(Nt),d1:t.horizonTan(Dt,wt+4,Et),d3:ft(Nt+1)})};dt(ft(5)<.6?4:2,0,0,0,1.02,6),dt(5,13.5,8,-Math.PI/2,1,8),ft(10)<.55&&dt(5,-4,21,Math.PI,.78,11),ft(13)<.4&&dt(1,-14,3,Math.PI/2,.92,14),Q.yards.push({x:$,z:nt,rx:pt,rz:tt,fx:St,fz:Mt});let Tt=[[-21,-7],[22,-7],[22,27],[-21,27]].map(([Y,G])=>[$+pt*Y+St*G,nt+tt*Y+Mt*G]);for(let Y=0;Y<3;Y++)H(Q,Tt[Y],Tt[Y+1],Y===2?.18:0);for(let Y=0;Y<7;Y++){let G=20-Y%4*1.35,ht=-1+Math.floor(Y/4)*1.5,Rt=$+pt*G+St*ht,yt=nt+tt*G+Mt*ht;Q.items[Y%3===1?"oldBales":"bales"].push({x:Rt,y:a.height(Rt,yt)-.1+(Y>=4?.04:0),z:yt,yaw:Pt+(ft(20+Y)-.5)*.3,sy:.93+ft(40+Y)*.12,d0:ft(30+Y),d1:-.2})}return}}function N(K,Q,st){for(let ft=0;ft<Math.floor(Ze/15);ft++)for(let vt of[-1,1])for(let xt=0;xt<9;xt++){let nt=yt=>Gt(K.index*977+ft,xt*2+(vt>0?1:0),500+yt),$=Gt(Math.floor((K.z0+ft*15)/46),Math.floor(xt/3)+(vt>0?40:0),519);if(nt(0)>($>.68?.72:.07))continue;let Pt=vt*(14+(xt+.15+nt(1)*.7)*15),St=K.z0+(ft+.15+nt(2)*.7)*15;if(Math.abs(Pt)>126)continue;let Mt=r.X(St)+Pt,pt=a.fieldAt(Mt,St);if(pt.kind!==2||pt.edge<4||a.biomeAt(St).viaduct>.35)continue;let tt=pt.row;if(E(St,10)||b(St,230)||a.waterLevelAt(Mt,St)!==null)continue;let dt=st.height(Pt,St);if(Math.abs(st.height(Pt+(Math.abs(Pt)<122?3:-3),St)-dt)>.5||a.forestAt(Mt,St,dt,.05,Pt,a.biomeAt(St))>.2)continue;let Tt=nt(7)<.36?"oldBales":"bales",Y=nt(8)<.24?(nt(9)-.5)*2.6:(nt(3)-.5)*.75,G=.87+nt(10)*.24,ht=-.23+(tt?Math.PI/2:0)+Y,Rt=st.horizon(Pt,St);if(Q.items[Tt].push({x:Mt,y:dt-.1,z:St,yaw:ht,pitch:(nt(11)-.5)*.07,roll:(nt(12)-.5)*.09,sx:G*(.9+nt(4)*.2),sy:G*(.9+nt(5)*.17),sz:G*(.93+nt(13)*.14),d0:nt(6),d1:Rt}),nt(14)<.3){let yt=nt(15)<.5?1:-1,Nt=Math.sin(ht+Math.PI/2)*yt,Dt=Math.cos(ht+Math.PI/2)*yt,Et=1.35+nt(16)*.5,wt=Mt+Nt*Et,Lt=St+Dt*Et;Lt>K.z0&&Lt<K.z0+Ze&&Q.items[nt(17)<.5?"bales":"oldBales"].push({x:wt,y:a.height(wt,Lt)-.1,z:Lt,yaw:ht+(nt(18)-.5)*.9,sx:G*.9,sy:G*(.82+nt(19)*.2),sz:G*.92,d0:nt(20),d1:Rt})}}}function H(K,Q,st,lt=0,ft=null){let vt=Math.hypot(st[0]-Q[0],st[1]-Q[1]),xt=Math.max(1,Math.round(vt/2)),nt=null;for(let $=0;$<xt;$++){let Pt=$/xt,St=($+1)/xt;if(lt&&Math.abs((Pt+St)/2-.5)<lt/2){nt=null;continue}let Mt=Q[0]+(st[0]-Q[0])*Pt,pt=Q[1]+(st[1]-Q[1])*Pt,tt=Q[0]+(st[0]-Q[0])*St,dt=Q[1]+(st[1]-Q[1])*St,Tt=nt??a.height(Mt,pt,!1),Y=a.height(tt,dt,!1);nt=Y;let G=tt-Mt,ht=dt-pt,Rt=Math.hypot(G,ht),yt=Math.round(Mt*3+pt*7);K.items.walls.push({x:(Mt+tt)/2,y:(Tt+Y)/2-.15,z:(pt+dt)/2,yaw:Math.atan2(G,ht),pitch:-Math.atan2(Y-Tt,Rt),roll:(Gt(yt,61)-.5)*.05,sz:Math.hypot(Rt,Y-Tt)/2.02,sy:.9+Gt(yt,62)*.16,sx:.94+Gt(yt,63)*.12,d0:Gt(yt,64),d1:ft?.horizon??-.2})}}function*w(K,Q,st){let lt=Math.max(st.viaduct,st.tunnel*.6),ft=lt>.35?7:Gt(K.index,601)<.45?2:0,vt=-.23;for(let xt=0;xt<ft;xt++){let nt=Y=>Gt(K.index,xt*53+Y,602),Pt=(nt(1)<.5?-1:1)*(16+nt(2)*(lt>.35?420:150)),St=K.z0+nt(3)*Ze,Mt=r.X(St)+Pt,pt=vt+Math.floor(nt(4)*4)*(Math.PI/2),tt=36+nt(5)*(lt>.35?190:90),dt=t.horizonTan(Mt,a.height(Mt,St,!1)+1,St),Tt=8;for(let Y=0;Y<tt;Y+=Tt){pt+=(Gt(K.index*31+xt,Y,603)-.5)*.22;let G=Mt+Math.sin(pt)*Tt,ht=St+Math.cos(pt)*Tt,Rt=G-r.X(ht);if(Math.abs(Rt)<13)break;let yt=a.height(Mt,St,!1),Nt=a.height(G,ht,!1);if(Math.abs(Nt-yt)/Tt>.55)break;let Dt=a.waterLevelAt(G,ht);if(Dt!==null&&Nt<Dt+.5||a.townInfluence(G,ht))break;H(Q,[Mt,St],[G,ht],0,{horizon:dt}),Mt=G,St=ht,Pt=Rt}yield}}let S=new it(1e9,0,1e9),R=0,W=0,A=0,O=["poles","posts","rails","miles","bales","oldBales","toe","walls","farm0","farm1","farm2","farm3","farm4","farm5","wires"],q=[],k=[],V=[],X=(K,Q)=>K.dist-Q.dist,J=null,j=K=>J!==null&&K>J[0]&&K<J[1];function et(K,Q,st){q.length=0;for(let lt of l.values())if(!(Math.max(lt.z0-260-Q.z,Q.z-lt.z0-460,0)>st))for(let vt of lt.items[K]){if(K==="poles"&&j(vt.z))continue;let xt=vt.x-Q.x,nt=(K==="wires"?vt.a[2]:vt.z)-Q.z,$=xt*xt+nt*nt;$<st*st&&(vt.dist=$,q.push(vt))}return q}function rt(K,Q){et(K.kinds,Q,K.far);let st=(K.nearMesh?.userData.capacity??0)+K.farMesh.userData.capacity;(q.length>st||K.nearMesh)&&q.sort(X),k.length=V.length=0;let lt=K.near*K.near,ft=K.nearMesh?.userData.capacity??0;for(let vt of q)vt.dist<lt&&k.length<ft?k.push(vt):V.length<K.farMesh.userData.capacity&&V.push(vt);for(let vt=0;vt<2;vt++){let xt=vt?K.farMesh:K.nearMesh;if(!xt)continue;let nt=vt?V:k;Jo(xt,nt,nt.length,W),xt.visible=nt.length>0,xt.castShadow=K.cast&&vt===0,o.anchor(xt,W)}}function at(K){q.length=0;for(let ft of l.values())for(let vt of ft.items.wires){if(j(vt.a[2])||j(vt.b[2]))continue;let xt=vt.a[0]-K.x,nt=vt.a[2]-K.z,$=xt*xt+nt*nt;$<420*420&&(vt.dist=$,q.push(vt))}q.sort(X);let Q=Math.min(q.length,p);A=W;let st=y.array,lt=m.array;for(let ft=0;ft<Q;ft++){let vt=q[ft],xt=ft*4;st[xt]=vt.a[0],st[xt+1]=vt.a[1],st[xt+2]=vt.a[2]-A,st[xt+3]=vt.sag,lt[xt]=vt.b[0],lt[xt+1]=vt.b[1],lt[xt+2]=vt.b[2]-A,lt[xt+3]=.015}y.needsUpdate=m.needsUpdate=!0,g.instanceCount=Q,f.visible=Q>0,o.anchor(f,A)}let gt=!0;return{add(K){let Q={};for(let xt of O)Q[xt]=[];let st={z0:K.z0,items:Q,ready:!1,yards:[]};l.set(K.index,st),L(K,st);let lt={index:K.index,z0:K.z0,ground:K.ground},ft=Sl(K);return{job:(function*(){yield*C(lt,st,ft),st.ready=!0,gt=!0})(),yards:st.yards}},remove(K){l.delete(K)&&(gt=!0)},update(K){let Q=K.cameraTrue,st=K.clearPoles!==J;J=K.clearPoles??null;let lt=K.dt===0||K.jumped;st&&!lt&&(rt(u[0],S),at(S)),(gt||lt||Math.hypot(Q.x-S.x,Q.z-S.z)>28)&&(R>u.length||lt)&&(R=0,gt=!1,S.copy(Q),W=Math.round(Q.z/512)*512);let ft=lt?u.length+1:1;for(;ft-- >0&&R<=u.length;)R===u.length?at(S):rt(u[R],S),R++},warmup(K){for(let Q of u)for(let st of[Q.nearMesh,Q.farMesh])st&&(K?(st.userData.warmCount=st.count,st.userData.warmCast=st.castShadow,st.count=Math.max(1,st.count),st.castShadow=!0):(st.count=st.userData.warmCount??0,st.castShadow=st.userData.warmCast??!1));K?(f.userData.warm=g.instanceCount,g.instanceCount=Math.max(1,g.instanceCount)):g.instanceCount=f.userData.warm??0}}}function Lp(n,t,e=[]){let{terrain:i,track:s,layout:o}=n,r=t.trees?.data;if(!r)return;let a=t.z0,l=[];for(let c of o.inRange(a-600,a+800))if(c.type==="tunnel"){let[h,d]=i.tunnelSpan(c);l.push([h-15,h+5,12.6],[d-5,d+15,12.6])}else if(c.type==="viaduct"||c.type==="river"){let[h,d]=i.bridgeSpan(c);l.push([h-9,h+7,11.5],[d-7,d+9,11.5])}if(!(!l.length&&!e.length))for(let c=0;c<r.length;c+=8){let h=r[c],d=r[c+2]+a,u=!1;for(let[p,g,y]of l)if(d>p&&d<g&&Math.abs(h-s.X(d))<y){u=!0;break}for(let p=0;!u&&p<e.length;p++){let g=e[p],y=h-g.x,m=d-g.z,f=y*g.rx+m*g.rz,x=y*g.fx+m*g.fz;u=f>-24&&f<25&&x>-10&&x<30}u&&(r[c+3]=.001)}}var Np=2.2;function x_(n){let t=[];function e(i){let s=performance.now();i.gen.next().done&&(i.done=!0);let o=performance.now()-s;n.steps++,i.n=(i.n||0)+1,!n.flushing&&o>n.maxStep&&(n.maxStep=o,n.maxStepKey=i.key),!n.flushing&&o>3&&n.slow.length<60&&n.slow.push(`${i.key}#${i.n} ${o.toFixed(1)}`)}return{add(i,s,o){t.push({key:i,gen:s,z:o,done:!1})},cancel(i){for(let s=t.length-1;s>=0;s--)t[s].key===i&&t.splice(s,1)},run(i,s){if(!t.length)return;let o=performance.now();do{let r=0;for(let l=1;l<t.length;l++)Math.abs(t[l].z-s)<Math.abs(t[r].z-s)&&(r=l);let a=t[r];e(a),a.done&&t.splice(t.indexOf(a),1)}while(t.length&&performance.now()-o<i)},flushNear(i,s,o){n.flushing=!0;let r=performance.now();for(;performance.now()-r<o;){let a=-1;for(let c=0;c<t.length;c++){let h=Math.abs(t[c].z-i);h<s&&(a<0||h<Math.abs(t[a].z-i))&&(a=c)}if(a<0)break;let l=t[a];e(l),l.done&&t.splice(t.indexOf(l),1)}n.flushing=!1,n.maxJump=Math.max(n.maxJump,performance.now()-r)},flushAll(){for(n.flushing=!0;t.length;){let i=t[0];for(;!i.done;)e(i);t.shift()}n.flushing=!1},get length(){return t.length}}}function v_(n,t){let{terrain:e,track:i,layout:s}=n,o=t.trees?.data,r=t.trees?.cells;if(!o||!r)return;let a=t.z0,l=[];for(let h of s.inRange(a-900,a+500))h.type==="tunnel"&&l.push(e.tunnelSpan(h)[1]);if(!l.length)return;let c=is[1]/is[0];for(let h of r)for(let d=0;d<ru;d++){let u=h.ranges[d*2],p=h.ranges[d*2+1],g=d===ou.BUSH;for(let y=u*Yr;y<(u+p)*Yr;y+=Yr){let m=o[y+2]+a,f=o[y]-i.X(m),x=(o[y+6]-.5)*9;for(let E of l){let b=m-E+x,T=(f>0?f<(g?16:31)+x:g&&f>-14-x)&&b>3&&b<200,_=b-c*f,v=!g&&f>0&&f<70+x&&_>12&&_<190;if(T||v){o[y+3]=.001;break}}}}}var y_=[3,5,7,9,11,14,17,20,24,29,36,44,52,62,72,98,130,170,220,285,365,465,590,740];function __(n,t){let{terrain:e,track:i,layout:s}=n,o=t.ground?.albedo;if(!o)return;let r=t.z0;for(let a of s.inRange(r-100,r+260)){if(a.type!=="tunnel")continue;let l=e.tunnelSpan(a)[1];for(let c=0;c<to;c++){let h=r+c*Xo;if(h<=l||h>l+40)continue;let d=i.X(h),u=e.height(d,h,!1),p=-.2;for(let g of y_){let y=e.height(d+is[0]*g,h+is[1]*g,!1)-u-2.2;p=Math.max(p,y/g)}for(let g=Wo-2;g<=Wo+2;g++){let y=(c*Ii+g)*4+3;o[y]=Math.min(o[y],p)}}}}function M_(n,t){let e=(i,s,o=!0)=>{let r=new Xe(s);r.poly([[0,-400,0],[.01,-400,0],[0,-400,.01]],[0,1,0]);let a=new he(r.geometry(),i);return a.castShadow=o,a.receiveShadow=!0,a.visible=!1,a.name="keeper",n.add(a),a};e(t.masonry,{aStone:4,aWall:3}),e(t.built,{aColor:3,aInfo:4}),e(t.track,{aTrack:4,aSide:2}),e(t.lining,{aLine:4,aPart:1}),e(t.ivy,{aLeaf:2});for(let i of t.signMaterials)e(i,{},!1);e(t.glow,{},!1),e(t.straw,{aStraw:4},!1),e(t.turf,{aTurf:2},!1)}function Dp(n){let{scene:t,origin:e}=n,i=n.surf,s=Ld(),o=[wl(),wl(),wl()],r=Nd(n,i,s,o),a=lp(n.world);n.materials=r,n.helpers=a;let l={slow:[],empty:[],maxJump:0,steps:0,maxStep:0,maxStepKey:"",flushing:!1,maxUpdate:0,sumUpdate:0,frames:0,maxAddChunk:0},c=x_(l),h={ctx:n,helpers:a,materials:r,signs:o,queue:c},d=fp(h);M_(t,r);let u=new Set([r.built,r.builtInst,r.masonry,r.track,r.lining,r.wire,r.ivy,r.glow,r.straw,r.turf,...r.signMaterials]),p=null,g=new Map;function y(F){return(B,C,z,{cast:D=!0,receive:L=!0,name:N="structure",layer:H,renderOrder:w}={})=>{if(!B.index.count)return l.empty.push(`${F.seg.type}#${F.seg.index} ${N}`),B.dispose(),null;let S=new he(B,C);return S.name=N,S.castShadow=D,S.userData.cast=D,S.receiveShadow=L,S.matrixAutoUpdate=!1,H!==void 0&&S.layers.set(H),w!==void 0&&(S.renderOrder=w),e.anchor(S,z),t.add(S),F.meshes.push(S),S}}let m=Ap(h),f={viaduct:mp,river:gp,tunnel:yp,town:m.build},x=Pp(h,m.prefabs),E=new it,b=new it,{layout:T,terrain:_}=n.world,v=0,M=null;function P(F,B){let[C,z]=_.bridgeSpan(F.seg),D=Math.max(C-B,B-z,0)<750;for(let L of F.meshes)L.castShadow=D&&L.userData.cast}function I(F){let B=F.cameraTrue.z;if(v-=F.dt,v<=0||F.jumped||F.dt===0){v=.5,M=null;let N=1e9;for(let H of T.inRange(B-900,B+900)){if(H.type!=="tunnel")continue;let[w,S]=_.tunnelSpan(H),R=B<w?w-B:B>S?B-S:0;R<N&&(N=R,M=[w,S])}}let C=r.tunnelU;C.zIn.value=M?M[0]-F.originZ:1e7,C.zOut.value=M?M[1]-F.originZ:10000001;let{consist:z}=n;z.localToWorld(0,...Cu.cabGlow,E),z.localToWorld(0,...Cu.headlamp,b);let D=z.vehicles[0].position.z,L=M&&D>M[0]-4&&D<M[1]+4;C.engine.value=L?1:0,C.cab.value.set(E.x,E.y,E.z-F.originZ),C.head.value.set(b.x,b.y,b.z-F.originZ)}let U=!1;return{debug:{stats:l,queue:c,profile(F,B){let C=n.world.layout.nextOfType(F,B),z={seg:C,meshes:[],disposers:[],nightMeshes:[]},D=f[F](h,C,y(z),z),L=[];for(;;){let N=performance.now(),H=D.next().done;if(L.push(Math.round((performance.now()-N)*10)/10),H)break}for(let N of z.meshes)e.release(N),t.remove(N),N.geometry.dispose(),N.dispose?.();for(let N of z.disposers)N();return{index:C.index,times:L}},hide(F){if(F&&!p){p=new Map;for(let B of t.children)u.has(B.material)&&(p.set(B,B.visible),B.visible=!1)}else if(!F&&p){for(let[B,C]of p)B.visible=C;p=null}},meshes:()=>t.children.filter(F=>u.has(F.material)&&F.visible&&(F.count===void 0||F.count>0))},update(F){let B=performance.now();c.run(F.dt===0?14:c.length>24?Np*1.7:Np,F.cameraTrue.z),d.update(F),x.update(F);let C=n.atmosphere.uniforms.lamps.value;for(let z of g.values()){for(let D of z.nightMeshes)D.visible=C>.02;z.seg.type==="town"&&m.update(z,F)}I(F),r.tunnelU.inside.value=Ft(0,.06,F.tunnelFactor),r.tunnelU.floor.value=1.2*(1-.86*C)/(1+(F.dazzle??0));for(let z of g.values()){if((z.seg.type==="viaduct"||z.seg.type==="river")&&P(z,F.cameraTrue.z),z.seg.type!=="tunnel")continue;let[D,L]=_.tunnelSpan(z.seg),N=Math.max(D-F.cameraTrue.z,F.cameraTrue.z-L,0);for(let H of z.meshes)if(H.name==="tunnel-lining")H.castShadow=N<260,H.visible=N<1500;else if(H.name==="tunnel-end")H.visible=F.cameraTrue.z>L+1&&N<700;else if(H.userData.face){let[w,S]=H.userData.face,R=(F.cameraTrue.z-w)*S;H.visible=R>-60&&R<650}}if(p)for(let z of t.children)u.has(z.material)&&(z.visible=!1);if(!F.jumped&&F.dt>0){let z=performance.now()-B;l.maxUpdate=Math.max(l.maxUpdate,z),l.sumUpdate+=z,l.frames++}},onJump(F){if(!U){U=!0,c.flushAll();return}c.flushNear(F.cameraTrue.z,650,24)},addChunk(F){let B=performance.now();__(n.world,F),c.add(`chunk:${F.index}`,d.add(F),(F.index+.5)*200);let C=x.add(F);Lp(n.world,F,C.yards),v_(n.world,F),c.add(`line:${F.index}`,C.job,(F.index+.5)*200),l.maxAddChunk=Math.max(l.maxAddChunk,performance.now()-B)},removeChunk(F){c.cancel(`chunk:${F}`),c.cancel(`line:${F}`),d.remove(F),x.remove(F)},addSegment(F){let B=f[F.type];if(!B)return;let C={seg:F,meshes:[],disposers:[],nightMeshes:[]};g.set(F.index,C),c.add(`seg:${F.index}`,B(h,F,y(C),C),F.zc)},removeSegment(F){let B=g.get(F.index);if(B){c.cancel(`seg:${F.index}`);for(let C of B.meshes)e.release(C),t.remove(C),C.geometry.dispose(),C.dispose?.();for(let C of B.disposers)C();g.delete(F.index)}},warmup(F){d.warmup(F),m.warmup(F),x.warmup(F)}}}var ls=n=>new Promise(t=>setTimeout(t,n)),Uu=320;async function Up({canvas:n,quality:t=1,view:e=null,workerUrl:i="worker.js",start:s={},progress:o=()=>{}}){let r=new cl({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1});if(!r.capabilities.isWebGL2&&r.capabilities.isWebGL2!==void 0)throw new Error("WebGL 2");r.toneMapping=Pr,r.outputColorSpace=Je,r.setClearColor(1315084,1),r.info.autoReset=!1;let a=new Vs;a.matrixWorldAutoUpdate=!0;let l=new Nn(40,1,.3,6e3),c=op(),{track:h,terrain:d,layout:u}=c,p=rp(),g=cp({start:s.time??.1,speed:s.daySpeed??1}),y=Zd(c,{url:i});o(.04,"Laying the track");let m=s.s??h.sOfZ($f),f=Promise.all([y.run("noise"),y.run("surf")]);y.setFocus(h.zOfS(m)),await ls(0);let x=tt=>{let dt=new gi(tt,512,512,nn,qe);return dt.wrapS=dt.wrapT=ri,dt.magFilter=Ge,dt.minFilter=bn,dt.generateMipmaps=!0,dt.anisotropy=4,dt.needsUpdate=!0,dt},[E,b]=await f;jt.uNoise.value=x(E.noise),jt.uSlope.value=x(E.normal);let T=tt=>{let dt=new Ei(tt,512,512,tt.length/1048576);return dt.format=nn,dt.type=qe,dt.wrapS=dt.wrapT=ri,dt.magFilter=Ge,dt.minFilter=bn,dt.generateMipmaps=!0,dt.anisotropy=4,dt.needsUpdate=!0,dt};o(.15,"Growing the woods"),await ls(0),lu(g.params);let _=Rd(a,h),v=Id(_),M=id(a),P=sd(a,p),I=od(a,p,c),U=Ed({renderer:r,scene:a,origin:p,world:c});o(.3,"Sowing the wheat"),await ls(0);let F=wd(a),B=Md(r,a,t>1?2048:1536),C={scene:a,origin:p,world:c,camera:l,surf:{albedo:T(b.albedo),normal:T(b.normal)},atmosphere:{uniforms:{lamps:jt.uLamps}},consist:{localToWorld:(tt,dt,Tt,Y,G)=>_.localToWorld(tt,dt,Tt,Y,G),vehicles:_.vehicles}},z=Dp(C),D=Gd({scene:a,origin:p,world:c,materials:C.materials,helpers:C.helpers}),L=Wd({world:c,train:_});y.onChunk({add(tt){z.addChunk(tt),P.add(tt),F.add(tt),U.add(tt),tt.terrain=null},remove(tt){z.removeChunk(tt),P.remove(tt),F.remove(tt),U.remove(tt)}}),y.onSegment({add(tt,dt){z.addSegment(tt),I.add(tt,dt)},remove(tt){z.removeSegment(tt),I.remove(tt)}});let N={s:m,v:(s.kmh??210)/3.6,want:(s.kmh??210)/3.6,time:0,shot:null,shotId:"drone",shotTime:0,cut:0,rig:null,auto:!1,next:0,busy:!1,level:-1,scale:1,eye:1,snap:!0,valley:null,stall:0,inside:0,frames:0},H={pos:new it,target:new it(0,0,1),up:new it(0,1,0),fov:40,near:.3,roll:0,shadow:{half:[26,150],at:.9},held:!1,free:!1},w={yaw:0,pitch:0,zoom:1,ty:0,tp:0,tz:1,idle:0},S={side:-1,crowd:(...tt)=>U.crowd(...tt),get aspect(){return W.w/W.h},get s(){return N.s},get v(){return Math.max(1,N.v)},opening:!1},R={dt:0,cameraTrue:new it,camera:l,originZ:0,jumped:!0,interior:!1,tunnelFactor:0,clearPoles:null,dazzle:0},W={w:1,h:1,dpr:1};function A(tt){tt!==N.level&&(N.level=tt,U.settings.near=[38,58,78][tt],U.settings.cast=[95,150,200][tt],U.density=[.6,.85,1][tt],F.build(tt))}A(t);function O(tt,dt,Tt=window.devicePixelRatio||1){W.w=tt,W.h=dt,W.dpr=Tt;let Y=[1.1,1.6,2][N.level];r.setPixelRatio(Fn(Math.min(Tt,Y)*N.scale,.5,3)),r.setSize(tt,dt,!1),l.aspect=tt/dt}O(n.clientWidth||1,n.clientHeight||1);function q(tt,dt=null){let Tt=L.shots[tt];if(N.shot=Tt,N.shotId=tt,N.shotTime=0,N.cut++,N.snap=!0,w.yaw=w.pitch=w.ty=w.tp=0,w.zoom=w.tz=1,H.held=H.free=!1,H.roll=0,H.up.set(0,1,0),N.rig=Tt.make(S,dt),S.opening=!1,N.next=ae(Tt.secs[0],Tt.secs[1],Math.random()),R.clearPoles=null,tt==="tunnel"){let Y=d.tunnelSpan(dt)[1];R.clearPoles=[Y-8,Y+260]}tt==="seat"&&v.sit(S.side??-1),v.show(tt==="seat"?"seat":tt==="cab"?"cab":""),R.jumped=!0,k.cut?.(tt)}let k={};async function V(tt,dt=450,Tt=900){N.busy=!0;let Y=h.zOfS(tt);for(y.setFocus(Y);!y.isReady(Y,dt,Tt);)y.apply(3),await ls(12);N.s=tt,X();let G=z.debug.queue,ht=performance.now();for(;G.length&&performance.now()-ht<9e3;)G.run(24,Y),await ls(0);N.busy=!1}function X(){_.update(N.s,N.time,N.v,p.z),p.update(_.vehicles[0].position.z),R.jumped=!0,R.cameraTrue.copy(_.vehicles[0].position),R.originZ=p.z,z.onJump(R)}async function J(tt,{cover:dt=async()=>{},uncover:Tt=()=>{}}={}){let Y=L.shots[tt];if(!Y||N.busy)return;if(!Y.natural){q(tt);return}let{start:G,seg:ht}=Y.natural(S),Rt=G-N.s;if(Rt>-S.v*1.2&&Rt<S.v*3.5){q(tt,ht);return}N.busy=!0,await dt(Y.label),await V(G),q(tt,ht),vt(0),Tt()}function j(){for(let Tt of["tunnel","bridge","station"]){if(N.shotId===Tt||Tt==="station"&&Math.random()<.985)continue;let{start:Y,seg:G}=L.shots[Tt].natural(S),ht=Y-N.s;if(Math.abs(ht)<S.v*.12&&N.shotTime>2.5){q(Tt,G);return}}if(N.shotTime<N.next||N.rig.end&&N.s<N.rig.end)return;let dt=(et(N.s+S.v*3)||et(N.s)?["seat","cab"]:["drone","drone","track","track","seat","cab"]).filter(Tt=>Tt!==N.shotId&&L.shots[Tt].fits(S));q(dt[Math.floor(Math.random()*dt.length)]??"seat")}let et=tt=>d.lineStateAt(h.zOfS(tt)).tunnel,rt=new it,at=new it,gt=new je,K=new it,Q=new it,st=new it,lt=new On(0,0,0,"YXZ");function ft(tt){w.idle+=tt;let dt=1-Math.exp(-tt*9);w.idle>5&&!H.held&&(w.ty*=1-dt*.12,w.tp*=1-dt*.12),w.yaw+=(w.ty-w.yaw)*dt,w.pitch+=(w.tp-w.pitch)*dt,w.zoom+=(w.tz-w.zoom)*dt,N.rig.update(S,N.shotTime,tt,H,w);let Tt=W.w/W.h,Y=Ho.degToRad(H.fov),G=Math.pow(1.78/Math.min(Tt,2.2),Tt<1.78?N.shotId==="cab"?.36:.5:1)*(H.free?1/w.zoom:1);l.fov=Ho.radToDeg(2*Math.atan(Math.tan(Y/2)*G)),l.near=H.near,l.far=H.near<.2?4200:6e3,l.updateProjectionMatrix(),rt.copy(H.pos),at.copy(H.target),rt.z-=p.z,at.z-=p.z,l.position.copy(rt),l.up.copy(H.up),l.lookAt(at),H.free&&(w.yaw||w.pitch)&&(lt.setFromQuaternion(l.quaternion),lt.y-=w.yaw*.8,lt.x=Fn(lt.x+w.pitch*.8,-1.3,1.3),l.quaternion.setFromEuler(lt)),H.roll&&l.rotateZ(H.roll),l.updateMatrixWorld(),l.matrixWorldInverse.copy(l.matrixWorld).invert(),R.cameraTrue.copy(H.pos)}function vt(tt){_.update(N.s,N.time,N.v,p.z);let dt=_.vehicles[0].position.z;p.update(dt)&&_.update(N.s,N.time,N.v,p.z),ft(tt);let Tt=R.cameraTrue,Y=L.inBore(Tt);N.inside=Y,g.wantsNewDay&&Y>.9&&g.newDay();let G=g.params;lu(G),jt.uTime.value=N.time;let ht=h.Y(dt)-33;N.valley=N.valley===null||R.jumped?ht:N.valley+(ht-N.valley)*(1-Math.exp(-tt*.4)),jt.uValB.value=N.valley,jt.uHaze.value=1-Y*.9;let Rt=N.shotId==="seat",yt=Rt?1.12+Y*.7:1+Y*2.4;N.eye=N.snap?yt:N.eye+(yt-N.eye)*(1-Math.exp(-tt/(yt>N.eye?.9:.55))),N.snap=!1,r.toneMappingExposure=G.exposure*N.eye,R.dt=tt,R.originZ=p.z,R.interior=Rt,R.tunnelFactor=Y,z.update(R),jt.uInside.value=Ft(0,.06,Y);let Nt=_.vehicles[0].position.z>jt.uTunIn.value+p.z&&_.vehicles[0].position.z<jt.uTunOut.value+p.z?1:0,Dt=Math.max(G.lamps,Nt*.8);_.shared.uBeam.value+=(Dt-_.shared.uBeam.value)*(tt?1-Math.exp(-tt*4):1),jt.uHeadOn.value=_.shared.uBeam.value*.75,jt.uHeadDir.value.set(0,-.045,1).normalize().applyQuaternion(_.vehicles[0].quaternion);let Et=Rt?Y:0;if(v.uniforms.uLight.value=.2+.2*Math.max(G.lamps,Et),_.shared.uHz.value=St(dt),N.frames%24===0)for(let It of a.children)(It.name==="rail-fittings"||It.name==="ballast-grit-far"||It.name==="ballast-toe-far")&&It.layers[N.level>1?"enable":"disable"](0);D.update(Tt.z,p.z,R.jumped),M.update(tt,Tt,l,W.h*r.getPixelRatio());let wt=h.X(Tt.z);F.update(Tt,l,p.z,wt,Tt.y-h.Y(Tt.z)<60&&Y<.5),l.getWorldDirection(K);let Lt=H.shadow,ot=H.pos.distanceTo(H.target);Lt.train!==void 0?Q.copy(_.vehicles[Lt.train].group.position).setY(_.vehicles[Lt.train].group.position.y+2).addScaledVector(gt.set(0,0,0,1)&&K,0).add(xt.set(.4,0,3).applyQuaternion(_.vehicles[Lt.train].quaternion)):Q.copy(l.position).addScaledVector(K,Math.min(ot,Lt.half[0]*1.1)*Lt.at),(N.shotId==="drone"||N.shotId==="tunnel"||N.shotId==="bridge")&&Q.lerpVectors(l.position,at,Math.min(1,Lt.at)),st.copy(l.position).addScaledVector(K,Lt.half[1]*.7),N.shotId==="bridge"&&st.copy(at),xt.copy(st),xt.z+=p.z,U.update(Tt,xt,l,p.z,R.jumped),r.info.reset(),B.render({centre:Q,half:Lt.half[0]},(N.frames&1)===0||R.jumped||N.level>1?{centre:st,half:Lt.half[1]}:null),r.render(a,l),R.jumped=!1,N.frames++}let xt=new it,nt=-1e9,$=-1,Pt=-1;function St(tt){return Math.abs(tt-nt)>25&&($=nt<-1e8?C.helpers.horizonTan(h.X(tt),h.Y(tt)+2,tt):Pt,Pt=C.helpers.horizonTan(h.X(tt+25),h.Y(tt+25)+2,tt+25),Math.abs(tt-nt)>60&&($=Pt),nt=tt),ae($,Pt,Fn((tt-nt)/25,0,1))}let Mt=0;function pt(tt){if(N.busy)return;tt=Math.min(tt,.08),N.time+=tt;let dt=N.want-N.v;N.v+=Fn(dt,-tt*9,tt*6);let Tt=h.zOfS(N.s);N.v>.5&&!y.isReady(Tt,0,260+N.v*1.2)?N.stall=Math.min(1,N.stall+tt*2):N.stall=Math.max(0,N.stall-tt),N.s+=N.v*(1-N.stall*.97)*tt,N.shotTime+=tt,g.update(tt),(Mt-=tt)<0&&(Mt=.3,y.setFocus(h.zOfS(N.s))),y.apply(1),N.auto?j():N.rig.end&&N.s>N.rig.end&&q("drone"),vt(tt)}{let tt=h.zOfS(m),[dt,Tt]=[Math.floor((tt-260)/200),Math.floor((tt+1e3)/200)],Y=Tt-dt+1,G=0;for(;!y.isReady(tt,260,1e3);)G+=y.apply(2),o(.35+.5*Math.min(1,G/(Y+3)),"Raising the viaducts"),await ls(10)}o(.9,"Boarding"),await ls(0),X();{let tt=z.debug.queue;for(;tt.length;)tt.run(30,h.zOfS(m)),await ls(0)}S.opening=!s.shot,q(s.shot&&L.shots[s.shot]&&!L.shots[s.shot].natural?s.shot:"drone"),o(.95,"Boarding"),vt(0);try{await Promise.race([r.compileAsync(a,l),ls(9e3)])}catch{}return o(1,"Ready"),{renderer:r,scene:a,camera:l,state:N,tod:g,look:w,train:_,cabin:v,world:c,cams:L,events:k,frame:R,out:H,c:S,streamer:y,structures:z,step:pt,draw:vt,show:J,cutTo:q,travel:V,resize:O,applyQuality:A,settle:X,setScale(tt){N.scale=tt,O(W.w,W.h,W.dpr)},nextStation(){let tt=h.zOfS(N.s),dt=u.nextOfType("town",tt);return{name:dt.town.name,metres:h.sOfZ(dt.town.z)-N.s}},inTunnel:()=>et(N.s-40),onBridge:()=>d.lineStateAt(h.zOfS(N.s-60)).bridge,place:()=>u.segmentAt(h.zOfS(N.s)).type,CABIN:rs}}var Op=(n,t,e)=>Math.max(t,Math.min(e,n));function zp(){let n=new(window.AudioContext||window.webkitAudioContext),t=n.createGain();t.gain.value=0;let e=n.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=5,t.connect(e).connect(n.destination);let i=(B,C)=>{let z=n.createBuffer(1,n.sampleRate*B,n.sampleRate),D=z.getChannelData(0),L=D.length,N=0;for(let S=0;S<L;S++){let R=Math.random()*2-1;C?(N=(N+.02*R)/1.02,D[S]=N*3.4):D[S]=R*.5}let H=Math.floor(n.sampleRate*.1);for(let S=0;S<H;S++){let R=S/H;D[S]=D[S]*R+D[L-H+S]*(1-R)}let w=n.createBufferSource();return w.buffer=z,w.loop=!0,w.loopEnd=(L-H)/n.sampleRate,w.start(),w},s=(B=0)=>{let C=n.createGain();return C.gain.value=B,C},o=(B,C,z=.7)=>{let D=n.createBiquadFilter();return D.type=B,D.frequency.value=C,D.Q.value=z,D},r=i(5,!0),a=i(4,!1),l=n.createConvolver();{let B=n.sampleRate*1.8,C=n.createBuffer(2,B,n.sampleRate);for(let z=0;z<2;z++){let D=C.getChannelData(z);for(let L=0;L<B;L++)D[L]=(Math.random()*2-1)*(1-L/B)**3.2}l.buffer=C}let c=s(.25);l.connect(c).connect(t);let h=s(1),d=o("lowpass",9e3);h.connect(d).connect(t);let u=s(),p=o("bandpass",180,.5);r.connect(p).connect(u).connect(h);let g=s(),y=o("bandpass",1400,.5);a.connect(y).connect(g).connect(h);let m=s(),f=o("lowpass",420);r.connect(f).connect(m).connect(t);let x=s(),E=o("bandpass",82,1.6);r.connect(E).connect(x).connect(t);let b=[1,1.5,2.01].map((B,C)=>{let z=n.createOscillator();z.type=C?"sine":"triangle";let D=s();return z.connect(D).connect(h),z.start(),{o:z,g:D,m:B}}),T=s();{let B=n.createOscillator();B.frequency.value=4350;let C=s(.5),z=n.createOscillator();z.type="square",z.frequency.value=23;let D=s(.5);z.connect(D).connect(C.gain);let L=s(.5),N=n.createOscillator();N.frequency.value=.9;let H=s(.5);N.connect(H).connect(L.gain),B.connect(C).connect(L).connect(T).connect(t),B.start(),z.start(),N.start()}let _=(B,C,z=.12)=>B.setTargetAtTime(C,n.currentTime,z);function v(B,C,z,D,L="sine",N=t,H=.4){let w=n.createOscillator(),S=s();if(w.type=L,w.frequency.value=B,S.gain.setValueAtTime(0,C),S.gain.linearRampToValueAtTime(D,C+.012),S.gain.exponentialRampToValueAtTime(4e-4,C+z),w.connect(S),S.connect(N),H){let R=s(H);S.connect(R).connect(l)}return w.start(C),w.stop(C+z+.05),w}function M(){let B=n.currentTime+.05,C=2400+Math.random()*1900,z=3+Math.floor(Math.random()*5),D=.012+Math.random()*.02,L=n.createStereoPanner?.();L&&(L.pan.value=Math.random()*1.6-.8,L.connect(t));for(let N=0;N<z;N++)v(C*(.9+Math.random()*.25),B,.11,D,"sine",L??t,.15).frequency.exponentialRampToValueAtTime(C*(.75+Math.random()*.7),B+.1),B+=.09+Math.random()*.11}let P=0,I=!1,U=2,F=!0;return{ac:n,get on(){return F},mute(B){F=!B,_(t.gain,F?.9:0,.15),F&&n.resume()},sleep(){n.suspend()},wake(){n.resume()},horn(){let B=n.currentTime+.01;for(let[C,z]of[[311,1],[370,.9],[466,.35]])for(let D of[-2,2.5]){let L=n.createOscillator(),N=s(),H=o("lowpass",2200);L.type="sawtooth",L.frequency.value=C+D*.4,L.detune.value=D,N.gain.setValueAtTime(0,B),N.gain.linearRampToValueAtTime(.06*z,B+.05),N.gain.setValueAtTime(.06*z,B+.75),N.gain.exponentialRampToValueAtTime(5e-4,B+1.25),L.connect(H).connect(N),N.connect(d),N.connect(l),L.start(B),L.stop(B+1.4)}},chime(){let B=n.currentTime+.1;[[587.3,0],[880,.32],[740,.64],[987.8,.96],[880,1.44]].forEach(([C,z])=>{v(C,B+z,1.5,.05,"sine"),v(C*2,B+z,.8,.014,"sine"),v(C*3.01,B+z,.3,.006,"sine")})},update(B,{v:C,near:z,inside:D,bore:L,closing:N,night:H,bridge:w}){if(!F)return;let S=Op(C/88,0,1.1),R=D>0,W=Op(343/(343-N),.75,1.35);_(d.frequency,D===1?900:D===2?2200:2500+z*9e3),_(h.gain,R?1:z),_(u.gain,(.12+S*.75)*(S>.01?1:0)*(w?1.35:1)),_(p.frequency,(110+S*190)*W*(w?.8:1)),_(g.gain,S*S*(R?.12:.5)),_(y.frequency,(900+S*1500)*W),_(m.gain,R?.1+S*S*.5:.07+z*S*.5),_(f.frequency,240+S*520),_(x.gain,L?1.1*S:0,.2);let A=S<.12?220+S*1500:S<.3?300+(S-.12)*1700:390+(S-.3)*620;if(b.forEach((q,k)=>{_(q.o.frequency,A*q.m*W,.06),_(q.g.gain,S>.01?[.016,.009,.006][k]*(1.25-S*.55):0)}),L!==I){I=L;let q=n.currentTime,k=s(),V=o("lowpass",150);k.gain.setValueAtTime(0,q),k.gain.linearRampToValueAtTime(2.2*S,q+.04),k.gain.exponentialRampToValueAtTime(.001,q+.7),r.connect(V).connect(k).connect(t),setTimeout(()=>{V.disconnect(),k.disconnect(),r.disconnect(V)},900)}if(P+=C*B,P>50&&C>3){P%=50;let q=n.currentTime,k=(R?.07:.05*z)*(.5+S*.5);for(let V of[0,2.5/C])v(74,q+V,.09,k,"triangle",h,0).frequency.exponentialRampToValueAtTime(46,q+V+.08)}let O=R?0:(1-z)*(1-S*.2)*(L?.2:1);_(T.gain,O*H*.02,.6),(U-=B)<0&&(U=1.4+Math.random()*5,O>.25&&H<.5&&n.state==="running"&&M())}}}var Fp="golden-shinkansen",ie=n=>document.querySelector(n),ya=n=>[...document.querySelectorAll(n)];"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));var an={get(n,t){try{let e=localStorage.getItem(Fp+":"+n);return e===null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem(Fp+":"+n,JSON.stringify(t))}catch{}}};window.appStarted=!0;var Bp=ie("#net"),kp=0,zu=()=>{clearTimeout(kp),Bp.hidden=navigator.onLine,navigator.onLine||(kp=setTimeout(()=>{Bp.hidden=!0},7e3))};addEventListener("online",zu);addEventListener("offline",zu);zu();var zl=new URLSearchParams(location.search),Fu=matchMedia("(pointer: coarse)").matches,ei=ie("#view"),Hl=document.body,b_={level:Fu?(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||8)<4?0:1:2},or=an.get("quality","auto"),Wp=()=>or==="auto"?an.get("auto",b_.level):+or,Yt=null,Vi=null,Ds=!1,ma=0,Vl=!1,rr=an.get("km",0),Ou=0,Xp=(n,t)=>{ie("#load").classList.add("broken"),ie("#stage").textContent=n,ie("#why").textContent=t,ie("#again").hidden=!1};ei.addEventListener("webglcontextlost",n=>{n.preventDefault(),Yt=null,ie("#load").hidden=!1,ie("#load").classList.remove("gone"),Xp("The picture was lost","The phone took back its graphics memory. Start again, or choose Light in the settings.")});var qp=()=>[innerWidth,innerHeight];addEventListener("resize",()=>{Yt&&(Yt.resize(...qp()),Ds||Yt.draw(0))});Up({canvas:ei,quality:Wp(),start:{time:zl.has("time")?+zl.get("time"):.1,shot:zl.get("cam")||void 0},progress(n,t){ie("#load").style.setProperty("--p",n.toFixed(3)),ie("#stage").textContent=t}}).then(n=>{Yt=n,n.resize(...qp()),n.events.cut=t=>Bl(t),n.c.side=an.get("side",-1),Bl(n.state.shotId),n.draw(0),ie("#load").classList.add("ready"),ie("#board").hidden=!1,Fu||ie("#board").focus({preventScroll:!0}),zl.has("debug")&&(window.ride=n),requestAnimationFrame(Zp)}).catch(n=>{console.error(n);let t=document.createElement("canvas").getContext("webgl2");Xp(t?"The train could not start":"This phone has no WebGL 2",t?"Close other tabs and try again. If it keeps happening, update your browser.":"Update Chrome, Safari or Firefox and switch on hardware acceleration.")});ie("#board").onclick=()=>{Ds=!0,Hl.classList.add("riding"),ie("#load").classList.add("gone"),setTimeout(()=>{ie("#load").hidden=!0},900);try{Vi=zp(),Vi.mute(an.get("muted",!1))}catch{}Gu(),Qp(),an.get("tips",0)<2&&(an.set("tips",an.get("tips",0)+1),kl(Fu?"Drag to look around. Tap the view to hide the controls.":"Drag to look around. Click the view to hide the controls.",5200))};var da={clock:ie("#clock"),sky:ie("#sky"),stop:ie("#stop"),dist:ie("#dist"),kmh:ie("#kmh")},pa=(n,t)=>{n.textContent!==t&&(n.textContent=t)},va=n=>{let t=Math.round(1092+n*178);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Yp=n=>n<.2?"Golden hour":n<.4?"Low sun":n<.54?"Sunset":n<.7?"Afterglow":n<.9?"Dusk":"Blue hour",Hp=0,Vp="",Fl=null,Mi={n:0,sum:0,t:0};function Zp(n){if(requestAnimationFrame(Zp),!Yt||document.hidden){ma=n;return}let t=Math.min(.25,(n-ma)/1e3||0);if(ma=n,sr||ie("#sharePanel"))return;Yt.step(Ds?t:Math.min(t,.04));let e=Yt.state,i=e.v;if(Ds&&(rr+=i*Math.min(t,.08)/1e3,S_(t,n)),(Hp+=t)>.2){Hp=0;let s=Yt.nextStation(),o=Yt.tod.t,r=Math.round(i*3.6),a=s.metres<950?`${Math.max(0,Math.round(s.metres/50)*50)} m`:`${(s.metres/1e3).toFixed(1)} km`;pa(da.clock,va(o)),pa(da.sky,Yt.inTunnel()&&e.inside>.1?"In the tunnel":Yp(o)),pa(da.stop,s.name),pa(da.dist,a),pa(da.kmh,String(r)),Yt.cabin.sign(s.metres<2600?`Next: ${s.name}`:`${r} km/h  \xB7  ${s.name} ${a}`),e.shotId==="cab"&&Yt.cabin.instruments({kmh:r,max:Uu,next:s.name,dist:a,clock:va(o)}),s.metres<i*16&&Vp!==s.name&&(Vp=s.name,(e.shotId==="seat"||e.shotId==="station")&&Vi?.chime()),Math.random()<.02&&an.set("km",Math.round(rr*10)/10)}if(Vi&&Ds){let s=Yt.frame.cameraTrue,o=1e9;for(let c of Yt.train.vehicles)o=Math.min(o,Math.max(0,s.distanceTo(c.position)-12));let r=Fl===null||t===0?0:Math.max(-95,Math.min(95,(Fl-o)/Math.max(t,.008)));Fl=o;let a=e.shotId==="seat"?1:e.shotId==="cab"?2:0,l=Yt.inTunnel();Vi.update(t,{v:i,near:Math.min(1,14/(o+8))*(l&&!a&&e.inside<.1?.35:1),inside:a,bore:l&&(a>0||e.inside>.1),closing:a||e.shotId==="drone"?0:r,night:Yt.tod.params.lamps,bridge:Yt.onBridge()})}}function S_(n,t){if(or!=="auto"||sr||n>.2||(Mi.n++,Mi.sum+=n,Mi.sum<2.5))return;let e=Mi.sum/Mi.n*1e3;Mi.n=Mi.sum=0;let i=Yt.state;e>27?(i.scale>.72?Yt.setScale(i.scale-.14):i.level>0?(an.set("auto",i.level-1),Yt.applyQuality(i.level-1),Yt.setScale(.9)):i.scale>.52&&Yt.setScale(i.scale-.1),Mi.t=t):e<17.6&&i.scale<1&&t-Mi.t>2e4&&(Yt.setScale(Math.min(1,i.scale+.07)),Mi.t=t)}var sr=!1;function Bl(n){for(let t of ya("#cams button")){let e=t.dataset.cam===n,i=t.dataset.cam==="auto"&&Yt?.state.auto;t.classList.toggle("on",i||e&&!Yt?.state.auto),t.classList.toggle("live",!!(e&&Yt?.state.auto)),t.setAttribute("aria-pressed",String(!!(i||e)))}}async function $p(n){if(!Yt||sr)return;if(n==="auto"){Yt.state.auto=!Yt.state.auto,Bl(Yt.state.shotId),Yt.state.auto?(kl("Director on: the cameras change by themselves."),Vu()):Hu();return}Yt.state.auto=!1,n==="seat"&&Yt.state.shotId==="seat"&&(Yt.c.side=-Yt.c.side,an.set("side",Yt.c.side),kl("You crossed the aisle."));let t=ie("#veil");await Yt.show(n,{cover:async e=>{sr=!0,ie("#where").textContent={Viaduct:"On to the next viaduct","Tunnel exit":"On to the next tunnel",Platform:"On to the next station"}[e]??e,t.classList.add("on"),await new Promise(i=>setTimeout(i,420))},uncover:()=>{sr=!1,ma=performance.now(),Fl=null,requestAnimationFrame(()=>t.classList.remove("on"))}}).catch(e=>{console.error(e),sr=!1,Yt.state.busy=!1,t.classList.remove("on")}),Bl(Yt.state.shotId),ie(`#cams [data-cam="${n}"]`)?.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}for(let n of ya("#cams button"))n.onclick=()=>{$p(n.dataset.cam)};function ga(n){let t=Math.round(Yt.state.want*3.6),e=Math.max(0,Math.min(Uu,Math.round((t+n)/10)*10));Yt.state.want=e/3.6,e!==t&&kl(e===0?"Stopping":`Set to ${e} km/h`,1100)}for(let[n,t]of[["#slower",-10],["#faster",10]]){let e=0,i=()=>clearTimeout(e);ie(n).addEventListener("pointerdown",s=>{if(!Yt)return;s.preventDefault(),ga(t);let o=()=>{ga(t),e=setTimeout(o,110)};e=setTimeout(o,420)});for(let s of["pointerup","pointercancel","pointerleave"])ie(n).addEventListener(s,i);ie(n).addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),ga(t))})}ie("#horn").onclick=()=>{Vi?.ac.resume(),Vi?.horn(),navigator.vibrate?.(25)};var Ns=new Map,xa=0,Bu=0;ei.addEventListener("pointerdown",n=>{ei.setPointerCapture(n.pointerId),Ns.set(n.pointerId,[n.clientX,n.clientY]),Ns.size===1&&(Bu=0),xa=0});ei.addEventListener("pointermove",n=>{let t=Ns.get(n.pointerId);if(!t||!Yt)return;let e=n.clientX-t[0],i=n.clientY-t[1],s=Yt.look;if(Ns.set(n.pointerId,[n.clientX,n.clientY]),Bu+=Math.abs(e)+Math.abs(i),s.idle=0,Ns.size===1){let o=2.2/Math.min(innerWidth,900),r=Yt.out.held,a=Yt.state.shot.orbit;s.ty+=1*e*o,s.tp+=i*o*(a?.6:.8),r&&(s.tp=Math.max(-.9,Math.min(.9,s.tp)),Yt.state.shotId==="cab"&&(s.ty=Math.max(-1.1,Math.min(1.1,s.ty)))),a&&(s.tp=Math.max(-.2,Math.min(1,s.tp)))}else{let[o,r]=[...Ns.values()],a=Math.hypot(o[0]-r[0],o[1]-r[1]);xa&&(s.tz=Math.max(.6,Math.min(2.6,s.tz*(a/xa)))),xa=a}});var Kp=n=>{let t=Ns.size;Ns.delete(n.pointerId),xa=0,t===1&&Bu<9&&Ds&&n.type==="pointerup"&&(Vl?Hu():ku())};ei.addEventListener("pointerup",Kp);ei.addEventListener("pointercancel",Kp);ei.addEventListener("wheel",n=>{Yt&&(n.preventDefault(),Yt.look.idle=0,Yt.look.tz=Math.max(.6,Math.min(2.6,Yt.look.tz*Math.exp(-n.deltaY*.001))))},{passive:!1});function ku(){Vl=!0,Hl.classList.add("clean")}function Hu(){Vl=!1,Hl.classList.remove("clean"),clearTimeout(Ou),Yt?.state.auto&&Vu()}function Vu(){clearTimeout(Ou),Ou=setTimeout(()=>{Yt?.state.auto&&!ie("dialog[open]")&&ku()},5e3)}ie("#hud").addEventListener("pointerdown",()=>{Yt?.state.auto&&Vu()});var Gp=0;function kl(n,t=2200){let e=ie("#say");e.textContent=n,e.classList.add("on"),clearTimeout(Gp),Gp=setTimeout(()=>e.classList.remove("on"),t)}addEventListener("keydown",n=>{if(!Ds||n.ctrlKey||n.metaKey||n.altKey||ie("dialog[open]"))return;let t=n.key.toLowerCase(),e={1:"drone",2:"track",3:"bridge",4:"seat",5:"tunnel",6:"station",c:"cab",d:"auto"};e[t]?$p(e[t]):t==="w"||t==="arrowup"?ga(10):t==="s"||t==="arrowdown"?ga(-10):t==="m"?ie("#snd").click():t==="h"?Vl?Hu():ku():t==="b"&&ie("#horn").click()});function Gu(){let n=an.get("muted",!1);ie("#snd").setAttribute("aria-pressed",String(!n)),ie("#snd").setAttribute("aria-label",n?"Sound is off. Turn it on":"Sound is on. Turn it off"),Hl.classList.toggle("muted",n)}ie("#snd").onclick=()=>{let n=!an.get("muted",!1);an.set("muted",n),Vi?.mute(n),Gu()};Gu();var E_=ie("#settings");ie("#gear").onclick=()=>{ie("#hour").value=Yt?Yt.tod.t:.1,ie("#hourv").textContent=va(Yt?.tod.t??.1),ie("#odo").textContent=rr.toFixed(rr<100?1:0),E_.showModal()};ie("#hour").oninput=n=>{Yt?.tod.set(+n.target.value),ie("#hourv").textContent=va(+n.target.value)};ie("#flow").checked=an.get("flow",!0);var Jp=()=>{Yt&&(Yt.tod.speed=ie("#flow").checked?1:0)};ie("#flow").onchange=()=>{an.set("flow",ie("#flow").checked),Jp()};var jp=()=>{for(let n of ya("#quality button"))n.setAttribute("aria-pressed",String(n.dataset.q===String(or)))};for(let n of ya("#quality button"))n.onclick=()=>{or=n.dataset.q,an.set("quality",or),jp(),Yt&&(Yt.applyQuality(Wp()),Yt.setScale(1),Mi.t=performance.now())};jp();for(let n of ya("dialog"))n.addEventListener("click",t=>{(t.target===n||t.target.closest("[data-close]"))&&n.close()});ie("#again").onclick=()=>location.reload();var T_=null;async function Qp(){try{T_=await navigator.wakeLock?.request("screen")}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden?(Vi?.sleep(),an.set("km",Math.round(rr*10)/10)):Ds&&(an.get("muted",!1)||Vi?.wake(),Qp(),ma=performance.now())});addEventListener("pagehide",()=>an.set("km",Math.round(rr*10)/10));setInterval(Jp,2e3);var Wu=new URL("./",location.href).href.replace(/[?#].*$/,""),tm=()=>matchMedia("(hover: hover) and (pointer: fine)").matches,w_={fields:"the wheat fields",lake:"the lake",pine:"the pine woods",tunnel:"the tunnel",viaduct:"the great viaduct",town:"the station",river:"the river"};function A_(){Yt.draw(0);let n=1080,t=1350,e=document.createElement("canvas");e.width=n,e.height=t;let i=e.getContext("2d"),s=44,o=1010,r=n-s*2;i.fillStyle="#f6eedd",i.fillRect(0,0,n,t);let a=Math.max(r/ei.width,o/ei.height),l=r/a,c=o/a;i.drawImage(ei,(ei.width-l)/2,(ei.height-c)*.5,l,c,s,s,r,o),i.fillStyle="#12307a",i.fillRect(s,s+o+26,r,16),i.fillStyle="#c98a1e",i.fillRect(s,s+o+18,r,4);let h=(p,g)=>`${p} ${g}px "Zen Kaku Gothic New", system-ui, sans-serif`;i.fillStyle="#14182a",i.textBaseline="alphabetic",i.font=h(900,62),i.fillText("Golden Shinkansen",s,1178);let d=Yt.tod.t,u=Math.round(Yt.state.v*3.6);return i.font=h(500,34),i.fillStyle="#4a4c5a",i.fillText(`${va(d)}, ${Yp(d).toLowerCase()} by ${w_[Yt.place()]??"the line"}, ${u} km/h`,s,1232,r),i.fillText(Wu.replace(/^https?:\/\//,"").replace(/\/$/,""),s,1296,r-200),i.textAlign="right",i.font=h(700,46),i.fillStyle="#12307a",i.fillText("\u9EC4\u660F",n-s,1296),new Promise((p,g)=>e.toBlob(y=>y?p(y):g(new Error("no picture")),tm()?"image/png":"image/jpeg",.92))}var R_=()=>`I'm riding the Golden Shinkansen at ${Math.round(Yt.state.v*3.6)} km/h, next stop ${Yt.nextStation().name}. Hop on: ${Wu}`;ie("#share").onclick=async()=>{if(!Yt)return;let n=R_(),t=null;try{let e=await A_();t=new File([e],`golden-shinkansen.${e.type==="image/png"?"png":"jpg"}`,{type:e.type})}catch{}C_(t,n)};function C_(n,t){ie("#sharePanel")?.remove();let e=n&&URL.createObjectURL(n),i=document.createElement("dialog"),s=tm(),o=!!navigator.share;i.id="sharePanel",i.setAttribute("aria-label","Share a postcard");let r=!s&&o;i.innerHTML=`<header><h2>Your postcard</h2><button type="button" data-a="close" aria-label="Close">\u2715</button></header>
    ${e?`<img src="${e}" alt="Postcard with the current view">`:""}
    ${r?"":'<textarea readonly rows="3" aria-label="Text to share"></textarea>'}
    <div>${r?`<button type="button" class="gold" data-a="send">Share</button>${e?'<button type="button" data-a="save">Save picture</button>':""}`:`${e?'<button type="button" class="gold" data-a="img">Copy picture</button>':""}<button type="button" data-a="txt">Copy text + link</button>${e?'<button type="button" data-a="save">Download picture</button>':""}${o?'<button type="button" data-a="more">More\u2026</button>':""}`}</div>
    <p role="status">${r?"":e?"Copy the picture and paste it (Ctrl+V, \u2318V on a Mac) into a chat or an email. Then do the same with the text and link.":"Copy the text and paste it into a chat or an email."}</p>`;let a=i.querySelector("textarea"),l=d=>{i.querySelector("[role=status]").textContent=d};a&&(a.value=t);let c=()=>{let d=document.createElement("a");d.href=e,d.download=n.name,document.body.append(d),d.click(),d.remove()},h=async()=>{n&&navigator.canShare?.({files:[n]})?await navigator.share({files:[n],text:t}):await navigator.share({title:"Golden Shinkansen",text:t,url:Wu})};i.onclose=()=>{i.remove(),e&&setTimeout(()=>URL.revokeObjectURL(e),5e3)},i.onclick=async d=>{if(d.target===i)return i.close();let u=d.target.closest("[data-a]")?.dataset.a;if(u==="close"&&i.close(),u==="send")try{await h(),i.close()}catch(p){if(p?.name!=="AbortError")try{await navigator.clipboard.writeText(t),l("Sharing did not open, so the text and link were copied.")}catch{l("Sharing did not open. Save the picture instead.")}}if(u==="img")try{await navigator.clipboard.write([new ClipboardItem({"image/png":n})]),l("Picture copied. Now paste it into your chat.")}catch{c(),l("The picture can't be copied here, so it was downloaded.")}if(u==="txt")try{await navigator.clipboard.writeText(t),l("Text and link copied.")}catch{a.select(),l("Text selected: press Ctrl+C to copy it.")}if(u==="save"&&(c(),l("Picture saved.")),u==="more")try{await h()}catch{}},document.body.append(i),i.showModal(),i.querySelector("div button").focus()}
