var lf=0,Gu=1,uf=2;var Xr=1,hf=2,qo=3,Ns=0,Mn=1,Oe=2,so=0,Yo=1,gi=2,Wu=3,Xu=4,ff=5;var oo=100,df=101,pf=102,mf=103,gf=104,xf=200,vf=201,yf=202,_f=203,qu=204,Yu=205,Mf=206,bf=207,Sf=208,Ef=209,Tf=210,wf=211,Af=212,Rf=213,Cf=214,hc=0,fc=1,dc=2,Fo=3,pc=4,mc=5,gc=6,xc=7,Zu=0,If=1,Pf=2,Oi=0,$u=1,Ku=2,Ju=3,qr=4,ju=5,Qu=6,th=7;var eh=300,ro=301,Zo=302,Gc=303,Wc=304,di=1e3,hi=1001,vc=1002,sn=1003,Lf=1004;var Yr=1005;var Ge=1006,Xc=1007;var bn=1008;var Ze=1009,nh=1010,ih=1011,$o=1012,qc=1013,jn=1014,Vn=1015,Ii=1016,Yc=1017,Zc=1018,ao=1020,sh=35902,oh=35899,rh=1021,ah=1022,on=1023,cs=1026,hs=1027,Ko=1028,$c=1029,Ds=1030,Kc=1031;var Jc=1033,Zr=33776,$r=33777,Kr=33778,Jr=33779,jc=35840,Qc=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,ol=37488,rl=37489,jr=37490,al=37491,cl=37808,ll=37809,ul=37810,hl=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,vl=37818,yl=37819,_l=37820,Ml=37821,bl=36492,Sl=36494,El=36495,Tl=36283,wl=36284,Qr=36285,Al=36286;var Pr=2300,yc=2301,lc=2302,Ou=2303,Fu=2400,Bu=2401,ku=2402;var Nf=3200;var ch=0,Df=1,Qn="",tn="srgb",Lr="srgb-linear",Nr="linear",De="srgb";var uc=7680;var Uf=519,zf=512,Of=513,Ff=514,ta=515,Bf=516,kf=517,lh=518,uh=519,Hf=35044;var ea="300 es",fi=2e3,Dr=2001;function Km(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Jm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ur(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vf(){let n=Ur("canvas");return n.style.display="block",n}var D0={},Bo=null;function hh(...n){let t="THREE."+n.shift();Bo?Bo("log",t,...n):console.log(t,...n)}function Gf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ie(...n){n=Gf(n);let t="THREE."+n.shift();if(Bo)Bo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ce(...n){n=Gf(n);let t="THREE."+n.shift();if(Bo)Bo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Rr(...n){let t=n.join(" ");t in D0||(D0[t]=!0,ie(...n))}function Wf(n,t,e){return new Promise(function(i,s){function o(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:i()}}setTimeout(o,e)})}var Xf={[hc]:hc,[dc]:gc,[pc]:pc,[Fo]:mc,[fc]:fc,[gc]:dc,[xc]:xc,[mc]:Fo},Ui=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],U0=1234567,Cr=Math.PI/180,ko=180/Math.PI;function Jo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function Ee(n,t,e){return Math.max(t,Math.min(e,n))}function fh(n,t){return(n%t+t)%t}function jm(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Qm(n,t,e){return n!==t?(e-n)/(t-n):0}function Ir(n,t,e){return(1-e)*n+e*t}function t1(n,t,e,i){return Ir(n,t,1-Math.exp(-e*i))}function e1(n,t=1){return t-Math.abs(fh(n,t*2)-t)}function n1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function i1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function s1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function o1(n,t){return n+Math.random()*(t-n)}function r1(n){return n*(.5-Math.random())}function a1(n){n!==void 0&&(U0=n);let t=U0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function c1(n){return n*Cr}function l1(n){return n*ko}function u1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function h1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function dh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function f1(n,t,e,i,s){let o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+i)/2),u=r((t+i)/2),d=o((t-i)/2),h=r((t-i)/2),p=o((i-t)/2),g=r((i-t)/2);switch(s){case"XYX":n.set(a*u,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ph(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qf(n,t){if(t.constructor===Float32Array)return n;let e=ph(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Yf(n,t){if(t.constructor===Float32Array)return n;let e=ph(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var jo={DEG2RAD:Cr,RAD2DEG:ko,generateUUID:Jo,clamp:Ee,euclideanModulo:fh,mapLinear:jm,inverseLerp:Qm,lerp:Ir,damp:t1,pingpong:e1,smoothstep:n1,smootherstep:i1,randInt:s1,randFloat:o1,randFloatSpread:r1,seededRandom:a1,degToRad:c1,radToDeg:l1,isPowerOfTwo:u1,ceilPowerOfTwo:h1,floorPowerOfTwo:dh,setQuaternionFromProperEuler:f1,normalize:Yf,denormalize:qf},me=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*i-r*s+t.x,this.y=o*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ye=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,o,r,a){let l=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],h=o[r+0],p=o[r+1],g=o[r+2],y=o[r+3];if(d!==y||l!==h||c!==p||u!==g){let m=l*h+c*p+u*g+d*y;m<0&&(h=-h,p=-p,g=-g,y=-y,m=-m);let f=1-a;if(m<.9995){let x=Math.acos(m),E=Math.sin(x);f=Math.sin(f*x)/E,a=Math.sin(a*x)/E,l=l*f+h*a,c=c*f+p*a,u=u*f+g*a,d=d*f+y*a}else{l=l*f+h*a,c=c*f+p*a,u=u*f+g*a,d=d*f+y*a;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,o,r){let a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],d=o[r],h=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+u*d+l*p-c*h,t[e+1]=l*g+u*h+c*d-a*p,t[e+2]=c*g+u*p+a*h-l*d,t[e+3]=u*g-a*d-l*h-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),d=a(o/2),h=l(i/2),p=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"YXZ":this._x=h*u*d+c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"ZXY":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d-h*p*g;break;case"ZYX":this._x=h*u*d-c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d+h*p*g;break;case"YZX":this._x=h*u*d+c*p*g,this._y=c*p*d+h*u*g,this._z=c*u*g-h*p*d,this._w=c*u*d-h*p*g;break;case"XZY":this._x=h*u*d-c*p*g,this._y=c*p*d-h*u*g,this._z=c*u*g+h*p*d,this._w=c*u*d+h*p*g;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=i+a+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(o-c)*p,this._z=(r-s)*p}else if(i>a&&i>d){let p=2*Math.sqrt(1+i-a-d);this._w=(u-l)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+c)/p}else if(a>d){let p=2*Math.sqrt(1+a-i-d);this._w=(o-c)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+d-i-a);this._w=(r-s)/p,this._x=(o+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+r*a+s*c-o*l,this._y=s*u+r*l+o*a-i*c,this._z=o*u+r*c+i*l-s*a,this._w=r*u-i*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,o=t._z,r=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,o=-o,r=-r,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+o*e,this._w=this._w*l+r*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(z0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(z0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*i+o[6]*s,this.y=o[1]*e+o[4]*i+o[7]*s,this.z=o[2]*e+o[5]*i+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*i+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*i+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*i+o[10]*s+o[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*i),u=2*(a*e-o*s),d=2*(o*i-r*e);return this.x=e+l*c+r*d-a*u,this.y=i+l*u+a*c-o*d,this.z=s+l*d+o*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s,this.y=o[1]*e+o[5]*i+o[9]*s,this.z=o[2]*e+o[6]*i+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xu.copy(this).projectOnVector(t),this.sub(xu)}reflect(t){return this.sub(xu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xu=new nt,z0=new Ye,re=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,o,r,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c)}set(t,e,i,s,o,r,a,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=l,u[6]=i,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],p=i[5],g=i[8],y=s[0],m=s[3],f=s[6],x=s[1],E=s[4],S=s[7],T=s[2],_=s[5],v=s[8];return o[0]=r*y+a*x+l*T,o[3]=r*m+a*E+l*_,o[6]=r*f+a*S+l*v,o[1]=c*y+u*x+d*T,o[4]=c*m+u*E+d*_,o[7]=c*f+u*S+d*v,o[2]=h*y+p*x+g*T,o[5]=h*m+p*E+g*_,o[8]=h*f+p*S+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*a*c-i*o*u+i*a*l+s*o*c-s*r*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*r-a*c,h=a*l-u*o,p=c*o-r*l,g=e*d+i*h+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return t[0]=d*y,t[1]=(s*c-u*i)*y,t[2]=(a*i-s*r)*y,t[3]=h*y,t[4]=(u*e-s*l)*y,t[5]=(s*o-a*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(r*e-i*o)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,o,r,a){let l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vu.makeScale(t,e)),this}rotate(t){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vu.makeRotation(-t)),this}translate(t,e){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vu=new re,O0=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),F0=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function d1(){let n={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===De&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===De&&(s.r=Oo(s.r),s.g=Oo(s.g),s.b=Oo(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qn?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Lr]:{primaries:t,whitePoint:i,transfer:Nr,toXYZ:O0,fromXYZ:F0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:i,transfer:De,toXYZ:O0,fromXYZ:F0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var Se=d1();function as(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Oo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var So,_c=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{So===void 0&&(So=Ur("canvas")),So.width=t.width,So.height=t.height;let s=So.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=So}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ur("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=as(o[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(as(e[i]/255)*255):e[i]=as(e[i]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},p1=0,Ho=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Jo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(yu(s[r].image)):o.push(yu(s[r]))}else o=yu(s);i.url=o}return e||(t.images[this.uuid]=i),i}};function yu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?_c.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}var m1=0,_u=new nt,zn=class n extends Ui{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=hi,s=hi,o=Ge,r=bn,a=on,l=Ze,c=n.DEFAULT_ANISOTROPY,u=Qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Jo(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_u).x}get height(){return this.source.getSize(_u).y}get depth(){return this.source.getSize(_u).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case di:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case di:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=eh;zn.DEFAULT_ANISOTROPY=1;var Re=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,o,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],p=l[5],g=l[9],y=l[2],m=l[6],f=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,S=(p+1)/2,T=(f+1)/2,_=(u+h)/4,v=(d+y)/4,M=(g+m)/4;return E>S&&E>T?E<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(E),s=_/i,o=v/i):S>T?S<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(S),i=_/s,o=M/s):T<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(T),i=v/o,s=M/o),this.set(i,s,o,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-y)/x,this.z=(h-u)/x,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mc=class extends Ui{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let s=i.count;for(let o=0;o<s;o++)this.textures[o]=new zn({width:t,height:e,depth:i.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ge,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ho(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Mc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},zi=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var bc=class extends zn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var oe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,o,r,a,l,c,u,d,h,p,g,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,o,r,a,l,c,u,d,h,p,g,y,m)}set(t,e,i,s,o,r,a,l,c,u,d,h,p,g,y,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=g,f[11]=y,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Eo.setFromMatrixColumn(t,0).length(),o=1/Eo.setFromMatrixColumn(t,1).length(),r=1/Eo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*o,e[5]=i[5]*o,e[6]=i[6]*o,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,o=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){let h=r*u,p=r*d,g=a*u,y=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=p+g*c,e[5]=h-y*c,e[9]=-a*l,e[2]=y-h*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){let h=l*u,p=l*d,g=c*u,y=c*d;e[0]=h+y*a,e[4]=g*a-p,e[8]=r*c,e[1]=r*d,e[5]=r*u,e[9]=-a,e[2]=p*a-g,e[6]=y+h*a,e[10]=r*l}else if(t.order==="ZXY"){let h=l*u,p=l*d,g=c*u,y=c*d;e[0]=h-y*a,e[4]=-r*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*u,e[9]=y-h*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let h=r*u,p=r*d,g=a*u,y=a*d;e[0]=l*u,e[4]=g*c-p,e[8]=h*c+y,e[1]=l*d,e[5]=y*c+h,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let h=r*l,p=r*c,g=a*l,y=a*c;e[0]=l*u,e[4]=y-h*d,e[8]=g*d+p,e[1]=d,e[5]=r*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*d+g,e[10]=h-y*d}else if(t.order==="XZY"){let h=r*l,p=r*c,g=a*l,y=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+y,e[5]=r*u,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*u,e[10]=y*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(g1,t,x1)}lookAt(t,e,i){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Ms.crossVectors(i,Zn),Ms.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Ms.crossVectors(i,Zn)),Ms.normalize(),ka.crossVectors(Zn,Ms),s[0]=Ms.x,s[4]=ka.x,s[8]=Zn.x,s[1]=Ms.y,s[5]=ka.y,s[9]=Zn.y,s[2]=Ms.z,s[6]=ka.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,o=this.elements,r=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],p=i[13],g=i[2],y=i[6],m=i[10],f=i[14],x=i[3],E=i[7],S=i[11],T=i[15],_=s[0],v=s[4],M=s[8],P=s[12],R=s[1],U=s[5],F=s[9],W=s[13],O=s[2],z=s[6],L=s[10],C=s[14],B=s[3],N=s[7],A=s[11],b=s[15];return o[0]=r*_+a*R+l*O+c*B,o[4]=r*v+a*U+l*z+c*N,o[8]=r*M+a*F+l*L+c*A,o[12]=r*P+a*W+l*C+c*b,o[1]=u*_+d*R+h*O+p*B,o[5]=u*v+d*U+h*z+p*N,o[9]=u*M+d*F+h*L+p*A,o[13]=u*P+d*W+h*C+p*b,o[2]=g*_+y*R+m*O+f*B,o[6]=g*v+y*U+m*z+f*N,o[10]=g*M+y*F+m*L+f*A,o[14]=g*P+y*W+m*C+f*b,o[3]=x*_+E*R+S*O+T*B,o[7]=x*v+E*U+S*z+T*N,o[11]=x*M+E*F+S*L+T*A,o[15]=x*P+E*W+S*C+T*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],p=t[14],g=t[3],y=t[7],m=t[11],f=t[15],x=l*p-c*h,E=a*p-c*d,S=a*h-l*d,T=r*p-c*u,_=r*h-l*u,v=r*d-a*u;return e*(y*x-m*E+f*S)-i*(g*x-m*T+f*_)+s*(g*E-y*T+f*v)-o*(g*S-y*_+m*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(r*u-a*c)-i*(o*u-a*l)+s*(o*c-r*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],p=t[11],g=t[12],y=t[13],m=t[14],f=t[15],x=e*a-i*r,E=e*l-s*r,S=e*c-o*r,T=i*l-s*a,_=i*c-o*a,v=s*c-o*l,M=u*y-d*g,P=u*m-h*g,R=u*f-p*g,U=d*m-h*y,F=d*f-p*y,W=h*f-p*m,O=x*W-E*F+S*U+T*R-_*P+v*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(a*W-l*F+c*U)*z,t[1]=(s*F-i*W-o*U)*z,t[2]=(y*v-m*_+f*T)*z,t[3]=(h*_-d*v-p*T)*z,t[4]=(l*R-r*W-c*P)*z,t[5]=(e*W-s*R+o*P)*z,t[6]=(m*S-g*v-f*E)*z,t[7]=(u*v-h*S+p*E)*z,t[8]=(r*F-a*R+c*M)*z,t[9]=(i*R-e*F-o*M)*z,t[10]=(g*_-y*S+f*x)*z,t[11]=(d*S-u*_-p*x)*z,t[12]=(a*P-r*U-l*M)*z,t[13]=(e*U-i*P+s*M)*z,t[14]=(y*E-g*T-m*x)*z,t[15]=(u*T-d*E+h*x)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,o=t.z;return e[0]*=i,e[4]*=s,e[8]*=o,e[1]*=i,e[5]*=s,e[9]*=o,e[2]*=i,e[6]*=s,e[10]*=o,e[3]*=i,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),o=1-i,r=t.x,a=t.y,l=t.z,c=o*r,u=o*a;return this.set(c*r+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*r,0,c*l-s*a,u*l+s*r,o*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,o,r){return this.set(1,i,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,u=r+r,d=a+a,h=o*c,p=o*u,g=o*d,y=r*u,m=r*d,f=a*d,x=l*c,E=l*u,S=l*d,T=i.x,_=i.y,v=i.z;return s[0]=(1-(y+f))*T,s[1]=(p+S)*T,s[2]=(g-E)*T,s[3]=0,s[4]=(p-S)*_,s[5]=(1-(h+f))*_,s[6]=(m+x)*_,s[7]=0,s[8]=(g+E)*v,s[9]=(m-x)*v,s[10]=(1-(h+y))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let o=this.determinantAffine();if(o===0)return i.set(1,1,1),e.identity(),this;let r=Eo.set(s[0],s[1],s[2]).length(),a=Eo.set(s[4],s[5],s[6]).length(),l=Eo.set(s[8],s[9],s[10]).length();o<0&&(r=-r),Si.copy(this);let c=1/r,u=1/a,d=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,e.setFromRotationMatrix(Si),i.x=r,i.y=a,i.z=l,this}makePerspective(t,e,i,s,o,r,a=fi,l=!1){let c=this.elements,u=2*o/(e-t),d=2*o/(i-s),h=(e+t)/(e-t),p=(i+s)/(i-s),g,y;if(l)g=o/(r-o),y=r*o/(r-o);else if(a===fi)g=-(r+o)/(r-o),y=-2*r*o/(r-o);else if(a===Dr)g=-r/(r-o),y=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,o,r,a=fi,l=!1){let c=this.elements,u=2/(e-t),d=2/(i-s),h=-(e+t)/(e-t),p=-(i+s)/(i-s),g,y;if(l)g=1/(r-o),y=r/(r-o);else if(a===fi)g=-2/(r-o),y=-(r+o)/(r-o);else if(a===Dr)g=-1/(r-o),y=-o/(r-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Eo=new nt,Si=new oe,g1=new nt(0,0,0),x1=new nt(1,1,1),Ms=new nt,ka=new nt,Zn=new nt,B0=new oe,k0=new Ye,Cn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ee(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,p),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return B0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(B0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return k0.setFromEuler(this),this.setFromQuaternion(k0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},v1=0,H0=new nt,To=new Ye,ns=new oe,Ha=new nt,Mr=new nt,y1=new nt,_1=new Ye,V0=new nt(1,0,0),G0=new nt(0,1,0),W0=new nt(0,0,1),X0={type:"added"},M1={type:"removed"},wo={type:"childadded",child:null},Mu={type:"childremoved",child:null},Kn=class n extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new nt,e=new Cn,i=new Ye,s=new nt(1,1,1);function o(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(o),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new re}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.multiply(To),this}rotateOnWorldAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.premultiply(To),this}rotateX(t){return this.rotateOnAxis(V0,t)}rotateY(t){return this.rotateOnAxis(G0,t)}rotateZ(t){return this.rotateOnAxis(W0,t)}translateOnAxis(t,e){return H0.copy(t).applyQuaternion(this.quaternion),this.position.add(H0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(V0,t)}translateY(t){return this.translateOnAxis(G0,t)}translateZ(t){return this.translateOnAxis(W0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ha.copy(t):Ha.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Mr,Ha,this.up):ns.lookAt(Ha,Mr,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),To.setFromRotationMatrix(ns),this.quaternion.premultiply(To.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(X0),wo.child=t,this.dispatchEvent(wo),wo.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M1),Mu.child=t,this.dispatchEvent(Mu),Mu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(X0),wo.child=t,this.dispatchEvent(wo),wo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,y1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,_1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,o=this.matrix.elements;o[12]+=e-o[0]*e-o[4]*i-o[8]*s,o[13]+=i-o[1]*e-o[5]*i-o[9]*s,o[14]+=s-o[2]*e-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let o=this.children;for(let r=0,a=o.length;r<a;r++)o[r].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),d=r(t.shapes),h=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Kn.DEFAULT_UP=new nt(0,1,0);Kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=class extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},b1={type:"move"},Vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,o=null,r=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),f=this._getHandJoint(c,y);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Hn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Va={h:0,s:0,l:0};function bu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var fe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=fh(t,1),e=Ee(e,0,1),i=Ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let o=i<=.5?i*(1+e):i+e-i*e,r=2*i-o;this.r=bu(r,o,t+1/3),this.g=bu(r,o,t),this.b=bu(r,o,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function i(o){o!==void 0&&parseFloat(o)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,e);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let i=Zf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}copyLinearToSRGB(t){return this.r=Oo(t.r),this.g=Oo(t.g),this.b=Oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return Se.workingToColorSpace(Rn.copy(this),t),Math.round(Ee(Rn.r*255,0,255))*65536+Math.round(Ee(Rn.g*255,0,255))*256+Math.round(Ee(Rn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Rn.copy(this),e);let i=Rn.r,s=Rn.g,o=Rn.b,r=Math.max(i,s,o),a=Math.min(i,s,o),l,c,u=(a+r)/2;if(a===r)l=0,c=0;else{let d=r-a;switch(c=u<=.5?d/(r+a):d/(2-r-a),r){case i:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-i)/d+2;break;case o:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=tn){Se.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,i=Rn.g,s=Rn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+e,bs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bs),t.getHSL(Va);let i=Ir(bs.h,Va.h,e),s=Ir(bs.s,Va.s,e),o=Ir(bs.l,Va.l,e);return this.setHSL(i,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*i+o[6]*s,this.g=o[1]*e+o[4]*i+o[7]*s,this.b=o[2]*e+o[5]*i+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new fe;fe.NAMES=Zf;var to=class extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ei=new nt,is=new nt,Su=new nt,ss=new nt,Ao=new nt,Ro=new nt,q0=new nt,Eu=new nt,Tu=new nt,wu=new nt,Au=new Re,Ru=new Re,Cu=new Re,ws=class n{constructor(t=new nt,e=new nt,i=new nt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ei.subVectors(t,e),s.cross(Ei);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,i,s,o){Ei.subVectors(s,e),is.subVectors(i,e),Su.subVectors(t,e);let r=Ei.dot(Ei),a=Ei.dot(is),l=Ei.dot(Su),c=is.dot(is),u=is.dot(Su),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;let h=1/d,p=(c*l-a*u)*h,g=(r*u-a*l)*h;return o.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,i,s,o,r,a,l){return this.getBarycoord(t,e,i,s,ss)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,ss.x),l.addScaledVector(r,ss.y),l.addScaledVector(a,ss.z),l)}static getInterpolatedAttribute(t,e,i,s,o,r){return Au.setScalar(0),Ru.setScalar(0),Cu.setScalar(0),Au.fromBufferAttribute(t,e),Ru.fromBufferAttribute(t,i),Cu.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Au,o.x),r.addScaledVector(Ru,o.y),r.addScaledVector(Cu,o.z),r}static isFrontFacing(t,e,i,s){return Ei.subVectors(i,e),is.subVectors(t,e),Ei.cross(is).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),is.subVectors(this.a,this.b),Ei.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,o){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,o)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,o=this.c,r,a;Ao.subVectors(s,i),Ro.subVectors(o,i),Eu.subVectors(t,i);let l=Ao.dot(Eu),c=Ro.dot(Eu);if(l<=0&&c<=0)return e.copy(i);Tu.subVectors(t,s);let u=Ao.dot(Tu),d=Ro.dot(Tu);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),e.copy(i).addScaledVector(Ao,r);wu.subVectors(t,o);let p=Ao.dot(wu),g=Ro.dot(wu);if(g>=0&&p<=g)return e.copy(o);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Ro,a);let m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return q0.subVectors(o,s),a=(d-u)/(d-u+(p-g)),e.copy(s).addScaledVector(q0,a);let f=1/(m+y+h);return r=y*f,a=h*f,e.copy(i).addScaledVector(Ao,r).addScaledVector(Ro,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pi=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let o=i.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ti):Ti.fromBufferAttribute(o,r),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ga.copy(i.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),Wa.subVectors(this.max,br),Co.subVectors(t.a,br),Io.subVectors(t.b,br),Po.subVectors(t.c,br),Ss.subVectors(Io,Co),Es.subVectors(Po,Io),Ks.subVectors(Co,Po);let e=[0,-Ss.z,Ss.y,0,-Es.z,Es.y,0,-Ks.z,Ks.y,Ss.z,0,-Ss.x,Es.z,0,-Es.x,Ks.z,0,-Ks.x,-Ss.y,Ss.x,0,-Es.y,Es.x,0,-Ks.y,Ks.x,0];return!Iu(e,Co,Io,Po,Wa)||(e=[1,0,0,0,1,0,0,0,1],!Iu(e,Co,Io,Po,Wa))?!1:(Xa.crossVectors(Ss,Es),e=[Xa.x,Xa.y,Xa.z],Iu(e,Co,Io,Po,Wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(os[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),os[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),os[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),os[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),os[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),os[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),os[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),os[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(os),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},os=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],Ti=new nt,Ga=new pi,Co=new nt,Io=new nt,Po=new nt,Ss=new nt,Es=new nt,Ks=new nt,br=new nt,Wa=new nt,Xa=new nt,Js=new nt;function Iu(n,t,e,i,s){for(let o=0,r=n.length-3;o<=r;o+=3){Js.fromArray(n,o);let a=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),l=t.dot(Js),c=e.dot(Js),u=i.dot(Js);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var nn=new nt,qa=new me,S1=0,Ue=class extends Ui{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hf,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?ph(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qa.fromBufferAttribute(this,e),qa.applyMatrix3(t),this.setXY(e,qa.x,qa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,o){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),o=this._normalize(o)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yf(t,this.array)}};var eo=class extends Ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var no=class extends Ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var le=class extends Ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},E1=new pi,Sr=new nt,Pu=new nt,Ai=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):E1.setFromPoints(t).getCenter(i);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,i.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);let e=Sr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Sr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Pu)),this.expandByPoint(Sr.copy(t.center).sub(Pu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},T1=0,ui=new oe,Lu=new Kn,Lo=new nt,$n=new pi,Er=new pi,mn=new nt,Te=class n extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T1++}),this.uuid=Jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Km(t)?no:eo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let o=new re().getNormalMatrix(t);i.applyNormalMatrix(o),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ui.makeRotationFromQuaternion(t),this.applyMatrix4(ui),this}rotateX(t){return ui.makeRotationX(t),this.applyMatrix4(ui),this}rotateY(t){return ui.makeRotationY(t),this.applyMatrix4(ui),this}rotateZ(t){return ui.makeRotationZ(t),this.applyMatrix4(ui),this}translate(t,e,i){return ui.makeTranslation(t,e,i),this.applyMatrix4(ui),this}scale(t,e,i){return ui.makeScale(t,e,i),this.applyMatrix4(ui),this}lookAt(t){return Lu.lookAt(t),Lu.updateMatrix(),this.applyMatrix4(Lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lo).negate(),this.translate(Lo.x,Lo.y,Lo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,o=t.length;s<o;s++){let r=t[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new le(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let o=e[i];$n.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){let a=e[o];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors($n.min,Er.min),$n.expandByPoint(mn),mn.addVectors($n.max,Er.max),$n.expandByPoint(mn)):($n.expandByPoint(Er.min),$n.expandByPoint(Er.max))}$n.getCenter(i);let s=0;for(let o=0,r=t.count;o<r;o++)mn.fromBufferAttribute(t,o),s=Math.max(s,i.distanceToSquared(mn));if(e)for(let o=0,r=e.length;o<r;o++){let a=e[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)mn.fromBufferAttribute(a,c),l&&(Lo.fromBufferAttribute(t,c),mn.add(Lo)),s=Math.max(s,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,o=e.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Ue(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new nt,l[P]=new nt;let u=new nt,d=new nt,h=new nt,p=new me,g=new me,y=new me,m=new nt,f=new nt;function x(P,R,U){c[P]=c[R]=c[U]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,U),p.fromBufferAttribute(o,P),g.fromBufferAttribute(o,R),y.fromBufferAttribute(o,U),d.sub(u),h.sub(u),g.sub(p),y.sub(p);let F=1/(g.x*y.y-y.x*g.y);isFinite(F)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(F),f.copy(h).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(F),a[P].add(m),a[R].add(m),a[U].add(m),l[P].add(f),l[R].add(f),l[U].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let P=0,R=E.length;P<R;++P){let U=E[P],F=U.start,W=U.count;for(let O=F,z=F+W;O<z;O+=3)x(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let S=new nt,T=new nt,_=new nt,v=new nt;function M(P){_.fromBufferAttribute(s,P),v.copy(_);let R=a[P];S.copy(R),S.sub(_.multiplyScalar(_.dot(R))).normalize(),T.crossVectors(v,R);let F=T.dot(l[P])<0?-1:1;r.setXYZW(P,S.x,S.y,S.z,F)}for(let P=0,R=i.count;P<R;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new nt,o=new nt,r=new nt,a=new nt,l=new nt,c=new nt,u=new nt,d=new nt;if(t)for(let h=0,p=t.count;h<p;h+=3){let g=t.getX(h+0),y=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,y),r.fromBufferAttribute(e,m),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=e.count;h<p;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let f=0;f<u;f++)h[g++]=c[p++]}return new Ue(h,u,d)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let o=this.morphAttributes;for(let a in o){let l=[],c=o[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],p=t(h,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},o=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let p=c[d];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let o=t.morphAttributes;for(let c in o){let u=[],d=o[c];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,u=r.length;c<u;c++){let d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nu=new nt,w1=new nt,A1=new re,wi=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nu.subVectors(i,e).cross(w1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Nu),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/o;return i===!0&&(r<0||r>1)?null:e.copy(t.start).addScaledVector(s,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||A1.getNormalMatrix(t),s=this.coplanarPoint(Nu).applyMatrix4(t),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},R1=0,As=class extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Jo(),this.name="",this.type="Material",this.blending=Yo,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qu,this.blendDst=Yu,this.blendEquation=oo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new fe(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uc,this.stencilZFail=uc,this.stencilZPass=uc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){let r=[];for(let a in o){let l=o[a];delete l.metadata,r.push(l)}return r}if(e){let o=s(t.textures),r=s(t.images);o.length>0&&(i.textures=o),r.length>0&&(i.images=r)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new fe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=e[o].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var rs=new nt,Du=new nt,Ya=new nt,Za=new nt,Or=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Du.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Du);let o=t.distanceTo(e)*.5,r=-this.direction.dot(Ya),a=Za.dot(this.direction),l=-Za.dot(Ya),c=Za.lengthSq(),u=Math.abs(1-r*r),d,h,p,g;if(u>0)if(d=r*l-a,h=r*a-l,g=o*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,p=d*(d+r*h+2*a)+h*(r*d+h+2*l)+c}else h=o,d=Math.max(0,-(r*h+a)),p=-d*d+h*(h+2*l)+c;else h=-o,d=Math.max(0,-(r*h+a)),p=-d*d+h*(h+2*l)+c;else h<=-g?(d=Math.max(0,-(-r*o+a)),h=d>0?-o:Math.min(Math.max(-o,-l),o),p=-d*d+h*(h+2*l)+c):h<=g?(d=0,h=Math.min(Math.max(-o,-l),o),p=h*(h+2*l)+c):(d=Math.max(0,-(r*o+a)),h=d>0?o:Math.min(Math.max(-o,-l),o),p=-d*d+h*(h+2*l)+c);else h=r>0?-o:o,d=Math.max(0,-(r*h+a)),p=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Du).addScaledVector(Ya,h),p}intersectSphere(t,e){if(t.radius<0)return null;rs.subVectors(t.center,this.origin);let i=rs.dot(this.direction),s=rs.dot(rs)-i*i,o=t.radius*t.radius;if(s>o)return null;let r=Math.sqrt(o-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,o,r,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(o=(t.min.y-h.y)*u,r=(t.max.y-h.y)*u):(o=(t.max.y-h.y)*u,r=(t.min.y-h.y)*u),i>r||o>s||((o>i||isNaN(i))&&(i=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,i,s,o){let r=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-r.x,h=t.y-r.y,p=t.z-r.z,g=e.x-r.x,y=e.y-r.y,m=e.z-r.z,f=i.x-r.x,x=i.y-r.y,E=i.z-r.z,S=Math.abs(l),T=Math.abs(c),_=Math.abs(u),v,M,P,R,U,F,W,O,z,L,C,B;if(S>=T&&S>=_?(P=l,F=d,z=g,B=f,l>=0?(v=c,M=u,R=h,U=p,W=y,O=m,L=x,C=E):(v=u,M=c,R=p,U=h,W=m,O=y,L=E,C=x)):T>=_?(P=c,F=h,z=y,B=x,c>=0?(v=u,M=l,R=p,U=d,W=m,O=g,L=E,C=f):(v=l,M=u,R=d,U=p,W=g,O=m,L=f,C=E)):(P=u,F=p,z=m,B=E,u>=0?(v=l,M=c,R=d,U=h,W=g,O=y,L=f,C=x):(v=c,M=l,R=h,U=d,W=y,O=g,L=x,C=f)),P===0)return null;let N=v/P,A=M/P,b=1/P,I=R-N*F,H=U-A*F,w=W-N*z,D=O-A*z,q=L-N*B,k=C-A*B,V=q*D-k*w,X=I*k-H*q,Y=w*H-D*I;if(s){if(V<0||X<0||Y<0)return null}else if((V<0||X<0||Y<0)&&(V>0||X>0||Y>0))return null;let j=V+X+Y;if(j===0)return null;let et=b*(V*F+X*z+Y*B);return(j>0?et<0:et>0)?null:this.at(et/j,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rs=class extends As{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Y0=new oe,js=new Or,$a=new Ai,Z0=new nt,Ka=new nt,Ja=new nt,ja=new nt,Uu=new nt,Qa=new nt,$0=new nt,tc=new nt,ae=class extends Kn{constructor(t=new Te,e=new Rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){Qa.set(0,0,0);for(let l=0,c=o.length;l<c;l++){let u=a[l],d=o[l];u!==0&&(Uu.fromBufferAttribute(d,t),r?Qa.addScaledVector(Uu,u):Qa.addScaledVector(Uu.sub(e),u))}e.add(Qa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(o),js.copy(t.ray).recast(t.near),!($a.containsPoint(js.origin)===!1&&(js.intersectSphere($a,Z0)===null||js.origin.distanceToSquared(Z0)>(t.far-t.near)**2))&&(Y0.copy(o).invert(),js.copy(t.ray).applyMatrix4(Y0),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,js)))}_computeIntersections(t,e,i){let s,o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,h=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,y=h.length;g<y;g++){let m=h[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),E=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let S=x,T=E;S<T;S+=3){let _=a.getX(S),v=a.getX(S+1),M=a.getX(S+2);s=ec(this,f,t,i,c,u,d,_,v,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let x=a.getX(m),E=a.getX(m+1),S=a.getX(m+2);s=ec(this,r,t,i,c,u,d,x,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,y=h.length;g<y;g++){let m=h[g],f=r[m.materialIndex],x=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=x,T=E;S<T;S+=3){let _=S,v=S+1,M=S+2;s=ec(this,f,t,i,c,u,d,_,v,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,f=y;m<f;m+=3){let x=m,E=m+1,S=m+2;s=ec(this,r,t,i,c,u,d,x,E,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function C1(n,t,e,i,s,o,r,a){let l;if(t.side===Mn?l=i.intersectTriangle(r,o,s,!0,a):l=i.intersectTriangle(s,o,r,t.side===Ns,a),l===null)return null;tc.copy(a),tc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(tc);return c<e.near||c>e.far?null:{distance:c,point:tc.clone(),object:n}}function ec(n,t,e,i,s,o,r,a,l,c){n.getVertexPosition(a,Ka),n.getVertexPosition(l,Ja),n.getVertexPosition(c,ja);let u=C1(n,t,e,i,Ka,Ja,ja,$0);if(u){let d=new nt;ws.getBarycoord($0,Ka,Ja,ja,d),s&&(u.uv=ws.getInterpolatedAttribute(s,a,l,c,d,new me)),o&&(u.uv1=ws.getInterpolatedAttribute(o,a,l,c,d,new me)),r&&(u.normal=ws.getInterpolatedAttribute(r,a,l,c,d,new nt),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new nt,materialIndex:0};ws.getNormal(Ka,Ja,ja,h.normal),u.face=h,u.barycoord=d}return u}var Ri=class extends zn{constructor(t=null,e=1,i=1,s,o,r,a,l,c=sn,u=sn,d,h){super(null,r,a,l,c,u,s,o,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Je=class extends Ue{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},No=new oe,K0=new oe,nc=[],J0=new pi,I1=new oe,Tr=new ae,wr=new Ai,mi=class extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Je(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,I1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,No),J0.copy(t.boundingBox).applyMatrix4(No),this.boundingBox.union(J0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,No),wr.copy(t.boundingSphere).applyMatrix4(No),this.boundingSphere.union(wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=i.length+1,r=t*o+1;for(let a=0;a<i.length;a++)i[a]=s[r+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(i),t.ray.intersectsSphere(wr)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,No),K0.multiplyMatrices(i,No),Tr.matrixWorld=K0,Tr.raycast(t,nc);for(let r=0,a=nc.length;r<a;r++){let l=nc[r];l.instanceId=o,l.object=this,e.push(l)}nc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Je(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ri(new Float32Array(s*this.count),s,this.count,Ko,Vn));let o=this.morphTexture.source.data.data,r=0;for(let c=0;c<i.length;c++)r+=i[c];let a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;return o[l]=a,o.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Qs=new Ai,P1=new me(.5,.5),ic=new nt,io=class{constructor(t=new wi,e=new wi,i=new wi,s=new wi,o=new wi,r=new wi){this.planes=[t,e,i,s,o,r]}set(t,e,i,s,o,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=fi,i=!1){let s=this.planes,o=t.elements,r=o[0],a=o[1],l=o[2],c=o[3],u=o[4],d=o[5],h=o[6],p=o[7],g=o[8],y=o[9],m=o[10],f=o[11],x=o[12],E=o[13],S=o[14],T=o[15];if(s[0].setComponents(c-r,p-u,f-g,T-x).normalize(),s[1].setComponents(c+r,p+u,f+g,T+x).normalize(),s[2].setComponents(c+a,p+d,f+y,T+E).normalize(),s[3].setComponents(c-a,p-d,f-y,T-E).normalize(),i)s[4].setComponents(l,h,m,S).normalize(),s[5].setComponents(c-l,p-h,f-m,T-S).normalize();else if(s[4].setComponents(c-l,p-h,f-m,T-S).normalize(),e===fi)s[5].setComponents(c+l,p+h,f+m,T+S).normalize();else if(e===Dr)s[5].setComponents(l,h,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(t){Qs.center.set(0,0,0);let e=P1.distanceTo(t.center);return Qs.radius=.7071067811865476+e,Qs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ic.x=s.normal.x>0?t.max.x:t.min.x,ic.y=s.normal.y>0?t.max.y:t.min.y,ic.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ic)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},j0=new oe,Sc=class n{constructor(){this.coordinateSystem=fi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let o=e[s];j0.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),i[s]===void 0&&(i[s]=new io),i[s].setFromProjectionMatrix(j0,o.coordinateSystem,o.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new io),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ec=class extends As{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tc=new nt,wc=new nt,Q0=new oe,Ar=new Or,sc=new Ai,zu=new nt,tf=new nt,Ac=class extends Kn{constructor(t=new Te,e=new Ec){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,o=e.count;s<o;s++)Tc.fromBufferAttribute(e,s-1),wc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Tc.distanceTo(wc);t.setAttribute("lineDistance",new le(i,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sc.copy(i.boundingSphere),sc.applyMatrix4(s),sc.radius+=o,t.ray.intersectsSphere(sc)===!1)return;Q0.copy(s).invert(),Ar.copy(t.ray).applyMatrix4(Q0);let a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let p=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let y=p,m=g-1;y<m;y+=c){let f=u.getX(y),x=u.getX(y+1),E=oc(this,t,Ar,l,f,x,y);E&&e.push(E)}if(this.isLineLoop){let y=u.getX(g-1),m=u.getX(p),f=oc(this,t,Ar,l,y,m,g-1);f&&e.push(f)}}else{let p=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let y=p,m=g-1;y<m;y+=c){let f=oc(this,t,Ar,l,y,y+1,y);f&&e.push(f)}if(this.isLineLoop){let y=oc(this,t,Ar,l,g-1,p,g-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){let a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}};function oc(n,t,e,i,s,o,r){let a=n.geometry.attributes.position;if(Tc.fromBufferAttribute(a,s),wc.fromBufferAttribute(a,o),e.distanceSqToSegment(Tc,wc,zu,tf)>i)return;zu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(zu);if(!(c<t.near||c>t.far))return{distance:c,point:tf.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}var ef=new nt,nf=new nt,Go=class extends Ac{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,o=e.count;s<o;s+=2)ef.fromBufferAttribute(e,s),nf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ef.distanceTo(nf);t.setAttribute("lineDistance",new le(i,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fr=class extends zn{constructor(t=[],e=ro,i,s,o,r,a,l,c,u){super(t,e,i,s,o,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ls=class extends zn{constructor(t,e,i,s,o,r,a,l,c){super(t,e,i,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ci=class extends zn{constructor(t,e,i=jn,s,o,r,a=sn,l=sn,c,u=cs,d=1){if(u!==cs&&u!==hs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,o,r,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Br=class extends Ci{constructor(t,e=jn,i=ro,s,o,r=sn,a=sn,l,c=cs){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,s,o,r,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kr=class extends zn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wo=class n extends Te{constructor(t=1,e=1,i=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:o,depthSegments:r};let a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);let l=[],c=[],u=[],d=[],h=0,p=0;g("z","y","x",-1,-1,i,e,t,r,o,0),g("z","y","x",1,-1,i,e,-t,r,o,1),g("x","z","y",1,1,t,i,e,s,r,2),g("x","z","y",1,-1,t,i,-e,s,r,3),g("x","y","z",1,-1,t,e,i,s,o,4),g("x","y","z",-1,-1,t,e,-i,s,o,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(u,3)),this.setAttribute("uv",new le(d,2));function g(y,m,f,x,E,S,T,_,v,M,P){let R=S/v,U=T/M,F=S/2,W=T/2,O=_/2,z=v+1,L=M+1,C=0,B=0,N=new nt;for(let A=0;A<L;A++){let b=A*U-W;for(let I=0;I<z;I++){let H=I*R-F;N[y]=H*x,N[m]=b*E,N[f]=O,c.push(N.x,N.y,N.z),N[y]=0,N[m]=0,N[f]=_>0?1:-1,u.push(N.x,N.y,N.z),d.push(I/v),d.push(1-A/M),C+=1}}for(let A=0;A<M;A++)for(let b=0;b<v;b++){let I=h+b+z*A,H=h+b+z*(A+1),w=h+(b+1)+z*(A+1),D=h+(b+1)+z*A;l.push(I,H,D),l.push(H,w,D),B+=6}a.addGroup(p,B,P),p+=B,h+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Rc=class n extends Te{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let o=[],r=[];a(s),c(i),u(),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(o.slice(),3)),this.setAttribute("uv",new le(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let E=new nt,S=new nt,T=new nt;for(let _=0;_<e.length;_+=3)p(e[_+0],E),p(e[_+1],S),p(e[_+2],T),l(E,S,T,x)}function l(x,E,S,T){let _=T+1,v=[];for(let M=0;M<=_;M++){v[M]=[];let P=x.clone().lerp(S,M/_),R=E.clone().lerp(S,M/_),U=_-M;for(let F=0;F<=U;F++)F===0&&M===_?v[M][F]=P:v[M][F]=P.clone().lerp(R,F/U)}for(let M=0;M<_;M++)for(let P=0;P<2*(_-M)-1;P++){let R=Math.floor(P/2);P%2===0?(h(v[M][R+1]),h(v[M+1][R]),h(v[M][R])):(h(v[M][R+1]),h(v[M+1][R+1]),h(v[M+1][R]))}}function c(x){let E=new nt;for(let S=0;S<o.length;S+=3)E.x=o[S+0],E.y=o[S+1],E.z=o[S+2],E.normalize().multiplyScalar(x),o[S+0]=E.x,o[S+1]=E.y,o[S+2]=E.z}function u(){let x=new nt;for(let E=0;E<o.length;E+=3){x.x=o[E+0],x.y=o[E+1],x.z=o[E+2];let S=m(x)/2/Math.PI+.5,T=f(x)/Math.PI+.5;r.push(S,1-T)}g(),d()}function d(){for(let x=0;x<r.length;x+=6){let E=r[x+0],S=r[x+2],T=r[x+4],_=Math.max(E,S,T),v=Math.min(E,S,T);_>.9&&v<.1&&(E<.2&&(r[x+0]+=1),S<.2&&(r[x+2]+=1),T<.2&&(r[x+4]+=1))}}function h(x){o.push(x.x,x.y,x.z)}function p(x,E){let S=x*3;E.x=t[S+0],E.y=t[S+1],E.z=t[S+2]}function g(){let x=new nt,E=new nt,S=new nt,T=new nt,_=new me,v=new me,M=new me;for(let P=0,R=0;P<o.length;P+=9,R+=6){x.set(o[P+0],o[P+1],o[P+2]),E.set(o[P+3],o[P+4],o[P+5]),S.set(o[P+6],o[P+7],o[P+8]),_.set(r[R+0],r[R+1]),v.set(r[R+2],r[R+3]),M.set(r[R+4],r[R+5]),T.copy(x).add(E).add(S).divideScalar(3);let U=m(T);y(_,R+0,x,U),y(v,R+2,E,U),y(M,R+4,S,U)}}function y(x,E,S,T){T<0&&x.x===1&&(r[E]=x.x-1),S.x===0&&S.z===0&&(r[E]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function f(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Hr=class n extends Rc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var us=class n extends Te{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let o=t/2,r=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,d=t/a,h=e/l,p=[],g=[],y=[],m=[];for(let f=0;f<u;f++){let x=f*h-r;for(let E=0;E<c;E++){let S=E*d-o;g.push(S,-x,0),y.push(0,0,1),m.push(E/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let x=0;x<a;x++){let E=x+c*f,S=x+c*(f+1),T=x+1+c*(f+1),_=x+1+c*f;p.push(E,S,_),p.push(S,T,_)}this.setIndex(p),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var Vr=class n extends Te{constructor(t=1,e=32,i=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(r+a,Math.PI),c=0,u=[],d=new nt,h=new nt,p=[],g=[],y=[],m=[];for(let f=0;f<=i;f++){let x=[],E=f/i,S=r+E*a,T=t*Math.cos(S),_=Math.sqrt(t*t-T*T),v=0;f===0&&r===0?v=.5/e:f===i&&l===Math.PI&&(v=-.5/e);for(let M=0;M<=e;M++){let P=M/e,R=s+P*o;d.x=-_*Math.cos(R),d.y=T,d.z=_*Math.sin(R),g.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),m.push(P+v,1-E),x.push(c++)}u.push(x)}for(let f=0;f<i;f++)for(let x=0;x<e;x++){let E=u[f][x+1],S=u[f][x],T=u[f+1][x],_=u[f+1][x+1];(f!==0||r>0)&&p.push(E,S,_),(f!==i-1||l<Math.PI)&&p.push(S,T,_)}this.setIndex(p),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(y,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function co(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(sf(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(sf(s[0])){let o=[];for(let r=0,a=s.length;r<a;r++)o[r]=s[r].clone();t[e][i]=o}else t[e][i]=s.slice();else t[e][i]=s}}return t}function In(n){let t={};for(let e=0;e<n.length;e++){let i=co(n[e]);for(let s in i)t[s]=i[s]}return t}function sf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function L1(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function mh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var $f={clone:co,merge:In},N1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gn=class extends As{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N1,this.fragmentShader=D1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=co(t.uniforms),this.uniformsGroups=L1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new fe().setHex(s.value);break;case"v2":this.uniforms[i].value=new me().fromArray(s.value);break;case"v3":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Re().fromArray(s.value);break;case"m3":this.uniforms[i].value=new re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new oe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Cc=class extends gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ic=class extends As{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pc=class extends As{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Do(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function rc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],o=e[i-1];n:{t:{let r;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<o)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(o=s,s=e[++i],t<s)break t}r=e.length;break e}if(!(t>=o)){let a=e[1];t<a&&(i=2,o=a);for(let l=i-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=o,o=e[--i-1],t>=o)break t}r=i,i=0;break e}break n}for(;i<r;){let a=i+r>>>1;t<e[a]?r=a:i=a+1}if(s=e[i],o=e[i-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,o,s)}return this.interpolate_(i,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=i[o+r];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fu,endingEnd:Fu}}intervalChanged_(t,e,i){let s=this.parameterPositions,o=t-2,r=t+1,a=s[o],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Bu:o=t,a=2*e-i;break;case ku:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bu:r=t,l=2*i-e;break;case ku:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=o*u,this._offsetNext=r*u}interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),y=g*g,m=y*g,f=-h*m+2*h*y-h*g,x=(1+h)*m+(-1.5-2*h)*y+(-.5+h)*g+1,E=(-1-p)*m+(1.5+p)*y+.5*g,S=p*m-p*y;for(let T=0;T!==a;++T)o[T]=f*r[u+T]+x*r[c+T]+E*r[l+T]+S*r[d+T];return o}},Nc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(i-e)/(s-e),d=1-u;for(let h=0;h!==a;++h)o[h]=r[c+h]*d+r[l+h]*u;return o}},Dc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Uc=class extends Cs{interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(i-e)/(s-e),y=1-g;for(let m=0;m!==a;++m)o[m]=r[c+m]*y+r[l+m]*g;return o}let h=a*2,p=t-1;for(let g=0;g!==a;++g){let y=r[c+g],m=r[l+g],f=p*h+g*2,x=d[f],E=d[f+1],S=t*h+g*2,T=u[S],_=u[S+1],v=z1(i,e,x,T,s);o[g]=Kf(v,y,E,_,m)}return o}};function Kf(n,t,e,i,s){let o=1-n;return o*o*o*t+3*o*o*n*e+3*o*n*n*i+n*n*n*s}function U1(n,t,e,i,s){let o=1-n;return 3*o*o*(e-t)+6*o*n*(i-e)+3*n*n*(s-i)}function z1(n,t,e,i,s){let o=(n-t)/(s-t);for(let r=0;r<8;r++){let a=Kf(o,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=U1(o,t,e,i,s);if(Math.abs(l)<1e-10)break;o=Math.max(0,Math.min(1,o-a/l))}return o}var Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Do(e,this.TimeBufferType),this.values=Do(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Do(t.times,Array),values:Do(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),rc(t.settings)&&(i.settings={inTangents:Do(t.settings.inTangents,Array),outTangents:Do(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Uc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case yc:e=this.InterpolantFactoryMethodLinear;break;case lc:e=this.InterpolantFactoryMethodSmooth;break;case Ou:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ie("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return yc;case this.InterpolantFactoryMethodSmooth:return lc;case this.InterpolantFactoryMethodBezier:return Ou}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;rc(this.settings)&&(of(this.settings.inTangents,t),of(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;rc(this.settings)&&(rf(this.settings.inTangents,t),rf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,o=0,r=s-1;for(;o!==s&&i[o]<t;)++o;for(;r!==-1&&i[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);let a=this.getValueSize();this.times=i.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,o=i.length;o===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){ce("KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(s!==void 0&&Jm(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lc,o=t.length-1,r=1;for(let a=1;a<o;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,h=d-i,p=d+i;for(let g=0;g!==i;++g){let y=e[d+g];if(y!==e[h+g]||y!==e[p+g]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let d=a*i,h=r*i;for(let p=0;p!==i;++p)e[h+p]=e[d+p]}++r}}if(o>0){t[r]=t[o];for(let a=o*i,l=r*i,c=0;c!==i;++c)e[l+c]=e[a+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,rc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function of(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function rf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=yc;var Is=class extends Jn{constructor(t,e,i){super(t,e,i)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Pr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};zc.prototype.ValueTypeName="color";var Oc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Oc.prototype.ValueTypeName="number";var Fc=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let u=c+a;c!==u;c+=4)Ye.slerpFlat(o,0,r,c-a,r,c,l);return o}},Gr=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Fc(this.times,this.values,this.getValueSize(),t)}};Gr.prototype.ValueTypeName="quaternion";Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Jn{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Pr;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Jn{constructor(t,e,i,s){super(t,e,i,s)}};Bc.prototype.ValueTypeName="vector";var kc=class{constructor(t,e,i){let s=this,o=!1,r=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,o===!1&&s.onStart!==void 0&&s.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jf=new kc,Hc=class{constructor(t){this.manager=t!==void 0?t:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,o){i.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Hc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ac=new nt,cc=new Ye,Di=new nt,Wr=class extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ac,cc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,cc,Di.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ac,cc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,cc,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ts=new nt,af=new me,cf=new me,Un=class extends Wr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ts.x,Ts.y).multiplyScalar(-t/Ts.z)}getViewSize(t,e){return this.getViewBounds(t,af,cf),e.subVectors(cf,af)}setViewOffset(t,e,i,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,o=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*i/c,s*=r.width/l,i*=r.height/c}let a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ls=class extends Wr{constructor(t=-1,e=1,i=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=i-t,r=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var On=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Uo=-90,zo=1,Xo=class extends Kn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Un(Uo,zo,t,e);s.layers=this.layers,this.add(s);let o=new Un(Uo,zo,t,e);o.layers=this.layers,this.add(o);let r=new Un(Uo,zo,t,e);r.layers=this.layers,this.add(r);let a=new Un(Uo,zo,t,e);a.layers=this.layers,this.add(a);let l=new Un(Uo,zo,t,e);l.layers=this.layers,this.add(l);let c=new Un(Uo,zo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,o,r,a,l]=e;for(let c of e)this.remove(c);if(t===fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[o,r,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Vc=class extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gh="\\[\\]\\.:\\/",O1=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",F1="[^"+gh.replace("\\.","")+"]",B1=/((?:WC+[\/:])*)/.source.replace("WC",xh),k1=/(WCOD+)?/.source.replace("WCOD",F1),H1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),V1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),G1=new RegExp("^"+B1+k1+H1+V1+"$"),W1=["material","materials","bones","map"],Hu=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=i.length;s!==o;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O1,"")}static parseTrackName(t){let e=G1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=i.nodeName.substring(s+1);W1.indexOf(o)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=o)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(o){for(let r=0;r<o.length;r++){let a=o[r];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,o=i.length;s!==o;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,o=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[s];if(r===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Hu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var wM=new Float32Array(1);var Vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let o=this.elements;return o[0]=t,o[2]=e,o[1]=i,o[3]=s,this}};function vh(n,t,e,i){let s=X1(i);switch(e){case rh:return n*t;case Ko:return n*t/s.components*s.byteLength;case $c:return n*t/s.components*s.byteLength;case Ds:return n*t*2/s.components*s.byteLength;case Kc:return n*t*2/s.components*s.byteLength;case ah:return n*t*3/s.components*s.byteLength;case on:return n*t*4/s.components*s.byteLength;case Jc:return n*t*4/s.components*s.byteLength;case Zr:case $r:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qc:case el:return Math.max(n,16)*Math.max(t,8)/4;case jc:case tl:return Math.max(n,8)*Math.max(t,8)/2;case nl:case il:case ol:case rl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sl:case jr:case al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ul:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case yl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case bl:case Sl:case El:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Tl:case wl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Qr:case Al:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X1(n){switch(n){case Ze:case nh:return{byteLength:1,components:1};case $o:case ih:case Ii:return{byteLength:2,components:1};case Yc:case Zc:return{byteLength:2,components:4};case jn:case qc:case Vn:return{byteLength:4,components:1};case sh:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function yd(){let n=null,t=!1,e=null,i=null;function s(o,r){i=n.requestAnimationFrame(s),e(o,r)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){n=o}}}function Y1(n){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<d.length;p++){let g=d[h],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let p=0,g=d.length;p<g;p++){let y=d[p];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var Z1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Q1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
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
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ag=`#ifdef USE_IRIDESCENCE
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
#endif`,cg=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,gg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xg=`#define PI 3.141592653589793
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
} // validated`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Eg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dg=`#ifdef USE_GRADIENTMAP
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
}`,Ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bg=`#ifdef USE_ENVMAP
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,Xg=`uniform sampler2D dfgLUT;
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
}`,qg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$g=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ix=`#if defined( USE_POINTS_UV )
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
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ax=`#if defined( USE_MORPHCOLORS )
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
#endif`,cx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lx=`#ifdef USE_MORPHTARGETS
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
#endif`,ux=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gx=`#ifdef USE_NORMALMAP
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
#endif`,xx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ex=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lx=`float getShadowMask() {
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
}`,Nx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dx=`#ifdef USE_SKINNING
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
#endif`,Ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,Ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zx=`uniform sampler2D t2D;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kx=`uniform float backgroundBlurriness;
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qx=`#include <common>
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
}`,tv=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,nv=`#define DISTANCE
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,rv=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,cv=`uniform vec3 diffuse;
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
}`,lv=`#define LAMBERT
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
}`,uv=`#define LAMBERT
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
}`,hv=`#define MATCAP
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
}`,fv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,pv=`#define NORMAL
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
}`,mv=`#define PHONG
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
}`,gv=`#define PHONG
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
}`,xv=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,yv=`#define TOON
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
}`,_v=`#define TOON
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
}`,Mv=`uniform float size;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Sv=`#include <common>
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
}`,Ev=`uniform vec3 color;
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
}`,Tv=`uniform float rotation;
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
}`,wv=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:Z1,alphahash_pars_fragment:$1,alphamap_fragment:K1,alphamap_pars_fragment:J1,alphatest_fragment:j1,alphatest_pars_fragment:Q1,aomap_fragment:tg,aomap_pars_fragment:eg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:og,bsdfs:rg,iridescence_fragment:ag,bumpmap_pars_fragment:cg,clipping_planes_fragment:lg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:hg,clipping_planes_vertex:fg,color_fragment:dg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:xg,defaultnormal_vertex:vg,displacementmap_pars_vertex:yg,displacementmap_vertex:_g,emissivemap_fragment:Mg,emissivemap_pars_fragment:bg,colorspace_fragment:Sg,colorspace_pars_fragment:Eg,envmap_fragment:Tg,envmap_common_pars_fragment:wg,envmap_pars_fragment:Ag,envmap_pars_vertex:Rg,envmap_physical_pars_fragment:Bg,envmap_vertex:Cg,fog_vertex:Ig,fog_pars_vertex:Pg,fog_fragment:Lg,fog_pars_fragment:Ng,gradientmap_pars_fragment:Dg,lightmap_pars_fragment:Ug,lights_lambert_fragment:zg,lights_lambert_pars_fragment:Og,lights_pars_begin:Fg,lights_toon_fragment:kg,lights_toon_pars_fragment:Hg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Gg,lights_physical_fragment:Wg,lights_physical_pars_fragment:Xg,lights_fragment_begin:qg,lights_fragment_maps:Yg,lights_fragment_end:Zg,lightprobes_pars_fragment:$g,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:Qg,map_fragment:tx,map_pars_fragment:ex,map_particle_fragment:nx,map_particle_pars_fragment:ix,metalnessmap_fragment:sx,metalnessmap_pars_fragment:ox,morphinstance_vertex:rx,morphcolor_vertex:ax,morphnormal_vertex:cx,morphtarget_pars_vertex:lx,morphtarget_vertex:ux,normal_fragment_begin:hx,normal_fragment_maps:fx,normal_pars_fragment:dx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:xx,clearcoat_normal_fragment_maps:vx,clearcoat_pars_fragment:yx,iridescence_pars_fragment:_x,opaque_fragment:Mx,packing:bx,premultiplied_alpha_fragment:Sx,project_vertex:Ex,dithering_fragment:Tx,dithering_pars_fragment:wx,roughnessmap_fragment:Ax,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Ix,shadowmap_vertex:Px,shadowmask_pars_fragment:Lx,skinbase_vertex:Nx,skinning_pars_vertex:Dx,skinning_vertex:Ux,skinnormal_vertex:zx,specularmap_fragment:Ox,specularmap_pars_fragment:Fx,tonemapping_fragment:Bx,tonemapping_pars_fragment:kx,transmission_fragment:Hx,transmission_pars_fragment:Vx,uv_pars_fragment:Gx,uv_pars_vertex:Wx,uv_vertex:Xx,worldpos_vertex:qx,background_vert:Yx,background_frag:Zx,backgroundCube_vert:$x,backgroundCube_frag:Kx,cube_vert:Jx,cube_frag:jx,depth_vert:Qx,depth_frag:tv,distance_vert:ev,distance_frag:nv,equirect_vert:iv,equirect_frag:sv,linedashed_vert:ov,linedashed_frag:rv,meshbasic_vert:av,meshbasic_frag:cv,meshlambert_vert:lv,meshlambert_frag:uv,meshmatcap_vert:hv,meshmatcap_frag:fv,meshnormal_vert:dv,meshnormal_frag:pv,meshphong_vert:mv,meshphong_frag:gv,meshphysical_vert:xv,meshphysical_frag:vv,meshtoon_vert:yv,meshtoon_frag:_v,points_vert:Mv,points_frag:bv,shadow_vert:Sv,shadow_frag:Ev,sprite_vert:Tv,sprite_frag:wv},qt={common:{diffuse:{value:new fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new fe(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},Bi={basic:{uniforms:In([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:In([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new fe(0)},envMapIntensity:{value:1}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:In([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new fe(0)},specular:{value:new fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:In([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:In([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new fe(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:In([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:In([qt.points,qt.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:In([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:In([qt.common,qt.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:In([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:In([qt.sprite,qt.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distance:{uniforms:In([qt.common,qt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distance_vert,fragmentShader:ge.distance_frag},shadow:{uniforms:In([qt.lights,qt.fog,{color:{value:new fe(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};Bi.physical={uniforms:In([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new fe(0)},specularColor:{value:new fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};var Rl={r:0,b:0,g:0},Av=new oe,_d=new re;_d.set(-1,0,0,0,1,0,0,0,1);function Rv(n,t,e,i,s,o){let r=new fe(0),a=s===!0?0:1,l,c,u=null,d=0,h=null;function p(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){let S=x.backgroundBlurriness>0;E=t.get(E,S)}return E}function g(x){let E=!1,S=p(x);S===null?m(r,a):S&&S.isColor&&(m(S,1),E=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(x,E){let S=p(E);S&&S.isCubeTexture?(c===void 0&&(c=new ae(new Wo(1,1,1),new gn({name:"BackgroundCubeMaterial",uniforms:co(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,_,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(E.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(_d),c.material.toneMapped=Se.getTransfer(S.colorSpace)!==De,(u!==S||d!==S.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new ae(new us(2,2),new gn({name:"BackgroundMaterial",uniforms:co(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Se.getTransfer(S.colorSpace)!==De,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,h=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,E){x.getRGB(Rl,mh(n)),e.buffers.color.setClear(Rl.r,Rl.g,Rl.b,E,o)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(x,E=1){r.set(x),a=E,m(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(r,a)},render:g,addToRenderList:y,dispose:f}}function Cv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),o=s,r=!1;function a(U,F,W,O,z){let L=!1,C=d(U,O,W,F);o!==C&&(o=C,c(o.object)),L=p(U,O,W,z),L&&g(U,O,W,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(L||r)&&(r=!1,S(U,F,W,O),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function d(U,F,W,O){let z=O.wireframe===!0,L=i[F.id];L===void 0&&(L={},i[F.id]=L);let C=U.isInstancedMesh===!0?U.id:0,B=L[C];B===void 0&&(B={},L[C]=B);let N=B[W.id];N===void 0&&(N={},B[W.id]=N);let A=N[z];return A===void 0&&(A=h(l()),N[z]=A),A}function h(U){let F=[],W=[],O=[];for(let z=0;z<e;z++)F[z]=0,W[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:O,object:U,attributes:{},index:null}}function p(U,F,W,O){let z=o.attributes,L=F.attributes,C=0,B=W.getAttributes();for(let N in B)if(B[N].location>=0){let b=z[N],I=L[N];if(I===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(I=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(I=U.instanceColor)),b===void 0||b.attribute!==I||I&&b.data!==I.data)return!0;C++}return o.attributesNum!==C||o.index!==O}function g(U,F,W,O){let z={},L=F.attributes,C=0,B=W.getAttributes();for(let N in B)if(B[N].location>=0){let b=L[N];b===void 0&&(N==="instanceMatrix"&&U.instanceMatrix&&(b=U.instanceMatrix),N==="instanceColor"&&U.instanceColor&&(b=U.instanceColor));let I={};I.attribute=b,b&&b.data&&(I.data=b.data),z[N]=I,C++}o.attributes=z,o.attributesNum=C,o.index=O}function y(){let U=o.newAttributes;for(let F=0,W=U.length;F<W;F++)U[F]=0}function m(U){f(U,0)}function f(U,F){let W=o.newAttributes,O=o.enabledAttributes,z=o.attributeDivisors;W[U]=1,O[U]===0&&(n.enableVertexAttribArray(U),O[U]=1),z[U]!==F&&(n.vertexAttribDivisor(U,F),z[U]=F)}function x(){let U=o.newAttributes,F=o.enabledAttributes;for(let W=0,O=F.length;W<O;W++)F[W]!==U[W]&&(n.disableVertexAttribArray(W),F[W]=0)}function E(U,F,W,O,z,L,C){C===!0?n.vertexAttribIPointer(U,F,W,z,L):n.vertexAttribPointer(U,F,W,O,z,L)}function S(U,F,W,O){y();let z=O.attributes,L=W.getAttributes(),C=F.defaultAttributeValues;for(let B in L){let N=L[B];if(N.location>=0){let A=z[B];if(A===void 0&&(B==="instanceMatrix"&&U.instanceMatrix&&(A=U.instanceMatrix),B==="instanceColor"&&U.instanceColor&&(A=U.instanceColor)),A!==void 0){let b=A.normalized,I=A.itemSize,H=t.get(A);if(H===void 0)continue;let w=H.buffer,D=H.type,q=H.bytesPerElement,k=D===n.INT||D===n.UNSIGNED_INT||A.gpuType===qc;if(A.isInterleavedBufferAttribute){let V=A.data,X=V.isInterleavedBuffer===!0?V.stride:V.itemSize,Y=A.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let j=0;j<N.locationSize;j++)f(N.location+j,V.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let j=0;j<N.locationSize;j++)m(N.location+j);n.bindBuffer(n.ARRAY_BUFFER,w);for(let j=0;j<N.locationSize;j++)E(N.location+j,I/N.locationSize,D,b,X*q,(Y+I/N.locationSize*j)*q,k)}else{if(A.isInstancedBufferAttribute){for(let V=0;V<N.locationSize;V++)f(N.location+V,A.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=A.meshPerAttribute*A.count)}else for(let V=0;V<N.locationSize;V++)m(N.location+V);n.bindBuffer(n.ARRAY_BUFFER,w);for(let V=0;V<N.locationSize;V++)E(N.location+V,I/N.locationSize,D,b,I*q,I/N.locationSize*V*q,k)}}else if(C!==void 0){let b=C[B];if(b!==void 0)switch(b.length){case 2:n.vertexAttrib2fv(N.location,b);break;case 3:n.vertexAttrib3fv(N.location,b);break;case 4:n.vertexAttrib4fv(N.location,b);break;default:n.vertexAttrib1fv(N.location,b)}}}}x()}function T(){P();for(let U in i){let F=i[U];for(let W in F){let O=F[W];for(let z in O){let L=O[z];for(let C in L)u(L[C].object),delete L[C];delete O[z]}}delete i[U]}}function _(U){if(i[U.id]===void 0)return;let F=i[U.id];for(let W in F){let O=F[W];for(let z in O){let L=O[z];for(let C in L)u(L[C].object),delete L[C];delete O[z]}}delete i[U.id]}function v(U){for(let F in i){let W=i[F];for(let O in W){let z=W[O];if(z[U.id]===void 0)continue;let L=z[U.id];for(let C in L)u(L[C].object),delete L[C];delete z[U.id]}}}function M(U){for(let F in i){let W=i[F],O=U.isInstancedMesh===!0?U.id:0,z=W[O];if(z!==void 0){for(let L in z){let C=z[L];for(let B in C)u(C[B].object),delete C[B];delete z[L]}delete W[O],Object.keys(W).length===0&&delete i[F]}}}function P(){R(),r=!0,o!==s&&(o=s,c(o.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function Iv(n,t,e){let i;function s(l){i=l}function o(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function r(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];e.update(h,i,1)}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a}function Pv(n,t,e,i){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(v){return!(v!==on&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ze&&v!==Vn&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(ie("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:S,maxSamples:T,samples:_}}function Lv(n){let t=this,e=null,i=0,s=!1,o=!1,r=new wi,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,f=n.get(d);if(!s||g===null||g.length===0||o&&!m)o?u(null):c();else{let x=o?0:i,E=x*4,S=f.clippingState||null;l.value=S,S=u(g,h,E,p);for(let T=0;T!==E;++T)S[T]=e[T];f.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,h,p,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let f=p+y*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<f)&&(m=new Float32Array(f));for(let E=0,S=p;E!==y;++E,S+=4)r.copy(d[E]).applyMatrix4(x,a),r.normal.toArray(m,S),m[S+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var sa=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wo(5,5,5),o=new gn({name:"CubemapFromEquirect",uniforms:co(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:so});o.uniforms.tEquirect.value=e;let r=new ae(s,o),a=e.minFilter;return e.minFilter===bn&&(e.minFilter=Ge),new Xo(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,s);t.setRenderTarget(o)}},jf=256,Nv=3,Dv=20,Md=256,bd=16,Uv=3,zv=new nt,Ov=new fe,Il=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xo(1,10,null),this._boxMesh=new ae(new Wo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,o={}){let{size:r=256,position:a=zv}=o,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(Ov));let m=new Xo(i,s,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=g,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jf,dh(t))}_fromTexture(t,e){t.mapping===ro||t.mapping===Zo?this._setSize(t.image.length===0?jf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Qf(t,!1,!1),i=Math.log2(t)-Nv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Qf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,o=this._cubeCamera;s.material=i,o.renderTarget=t,o.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),o.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ro||t.mapping===Zo?(this._cubemapMaterial===null&&(this._cubemapMaterial=ed()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Fv(),this._integrationMaterial=Bv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(e/bd);for(let r=0;r<=i;r++){let a=n.lodToRoughness(r,i);if(r>i-Uv)o.roughness.value=a,this._renderCube(t,r,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Md*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,r,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kv());let i=this._blurMaterial,s=i.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(o,0,i)}};function Qf(n,t,e){return new sa(n,{minFilter:bn,generateMipmaps:t,type:Ii,colorSpace:Lr,depthBuffer:e})}function oa(n,t,e){return new gn({name:n,uniforms:t,vertexShader:ge.cube_vert,fragmentShader:e,side:Mn,blending:so,depthTest:!1,depthWrite:!1})}function Fv(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Md}u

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
	`)}function Bv(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bd}},`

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
	`)}function kv(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dv}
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
	`)}function td(){return oa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ed(){return oa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?r(h):o(h)}function o(h){if(h&&h.isTexture){let p=h.mapping;if(p===Gc||p===Wc)if(t.has(h)){let g=t.get(h).texture;return a(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new sa(g.height);return y.fromEquirectangularTexture(n,h),t.set(h,y),h.addEventListener("dispose",c),a(y.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,g=p===Gc||p===Wc,y=p===ro||p===Zo;if(g||y){let m=e.get(h),f=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Il(n)),m=g?i.fromEquirectangular(h,m):i.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let x=h.image;return g&&x&&x.height>0||y&&x&&l(x)?(i===null&&(i=new Il(n)),m=g?i.fromEquirectangular(h):i.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,p){return p===Gc?h.mapping=ro:p===Wc&&(h.mapping=Zo),h}function l(h){let p=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&p++;return p===g}function c(h){let p=h.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Vv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Rr("WebGLRenderer: "+i+" extension not supported."),s}}}function Gv(n,t,e,i){let s={},o=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],r.unregister(g);let y=o.get(g);y&&(t.remove(y),o.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),r.register(y,y.id,y),e.memory.geometries++),y}function u(g){let y=g.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function d(g){let y=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let x=y!==null?y.array.length:m.array.length/3-1,E=m.count>=65535?no:eo,S=new E(Math.ceil(x/3)*6,1),T=S.array;if(y!==null){let v=y.array;f=y.version;for(let M=0,P=0;M<x;M+=3){let R=v[M+0],U=v[M+1],F=v[M+2];T[P++]=R,T[P++]=U,T[P++]=U,T[P++]=F,T[P++]=F,T[P++]=R}}else{f=m.version;for(let v=0,M=0;v<x;v+=3){let P=v+0,R=v+1,U=v+2;T[M++]=P,T[M++]=R,T[M++]=R,T[M++]=U,T[M++]=U,T[M++]=P}}S.version=f;let _=o.get(g);_&&t.remove(_),o.set(g,S)}function h(g){let y=o.get(g);if(y){let m=g.index;m!==null&&y.version<m.version&&d(g)}else d(g);return o.get(g)}function p(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function Wv(n,t,e){let i;function s(d){i=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,h){n.drawElements(i,h,o,d*r),e.update(h,i,1)}function c(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,o,d*r,p),e.update(h,i,p))}function u(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,o,d,0,p);let y=0;for(let m=0;m<p;m++)y+=h[m];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Xv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,r,a){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=a*(o/3);break;case n.LINES:e.lines+=a*(o/2);break;case n.LINE_STRIP:e.lines+=a*(o-1);break;case n.LINE_LOOP:e.lines+=a*o;break;case n.POINTS:e.points+=a*o;break;default:ce("WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function qv(n,t,e){let i=new WeakMap,s=new Re;function o(r,a,l){let c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let P=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let S=a.attributes.position.count*E,T=1;S>t.maxTextureSize&&(T=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let _=new Float32Array(S*T*4*d),v=new zi(_,S,T,d);v.type=Vn,v.needsUpdate=!0;let M=E*4;for(let R=0;R<d;R++){let U=m[R],F=f[R],W=x[R],O=S*T*4*R;for(let z=0;z<U.count;z++){let L=z*M;p===!0&&(s.fromBufferAttribute(U,z),_[O+L+0]=s.x,_[O+L+1]=s.y,_[O+L+2]=s.z,_[O+L+3]=0),g===!0&&(s.fromBufferAttribute(F,z),_[O+L+4]=s.x,_[O+L+5]=s.y,_[O+L+6]=s.z,_[O+L+7]=0),y===!0&&(s.fromBufferAttribute(W,z),_[O+L+8]=s.x,_[O+L+9]=s.y,_[O+L+10]=s.z,_[O+L+11]=W.itemSize===4?s.w:1)}}h={count:d,texture:v,size:new me(S,T)},i.set(a,h),a.addEventListener("dispose",P)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:o}}function Yv(n,t,e,i,s){let o=new WeakMap;function r(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(o.get(h)!==u&&(t.update(h),o.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),o.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),o.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;o.get(p)!==u&&(p.update(),o.set(p,u))}return h}function a(){o=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:r,dispose:a}}var Zv={[$u]:"LINEAR_TONE_MAPPING",[Ku]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[qr]:"ACES_FILMIC_TONE_MAPPING",[Qu]:"AGX_TONE_MAPPING",[th]:"NEUTRAL_TONE_MAPPING",[ju]:"CUSTOM_TONE_MAPPING"};function $v(n,t,e,i,s,o){let r=new _n(t,e,{type:n,depthBuffer:s,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Te;u.setAttribute("position",new le([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new le([0,2,0,0,2,0],2));let d=new Cc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ae(u,d),p=new Ls(-1,1,1,-1,0,1),g=null,y=null,m=!1,f,x=null,E=[],S=!1;this.setSize=function(T,_){r.setSize(T,_),a!==null&&a.setSize(T,_),l!==null&&l.setSize(T,_);for(let v=0;v<E.length;v++){let M=E[v];M.setSize&&M.setSize(T,_)}},this.setEffects=function(T){E=T,S=E.length>0&&E[0].isRenderPass===!0;let _=r.width,v=r.height;E.length>0&&a===null&&(a=new _n(_,v,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),l=new _n(_,v,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(P=>P.needsDepthTexture===!0);M!==(r.depthTexture!==null)&&(M===!0&&c===null&&(c=new Ci(_,v),o===!0&&(c.format=hs,c.type=ao)),r.dispose(),r.depthTexture=M?c:null,r.resolveDepthBuffer=M,r.storeMultisampledDepthBuffer=M);for(let P=0;P<E.length;P++){let R=E[P];R.setSize&&R.setSize(_,v),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(T,_){if(m||T.toneMapping===Oi&&E.length===0)return!1;if(x=_,_!==null){let v=_.width,M=_.height;(r.width!==v||r.height!==M)&&this.setSize(v,M)}return S===!1&&T.setRenderTarget(r),f=T.toneMapping,T.toneMapping=Oi,!0},this.hasRenderPass=function(){return S},this.end=function(T,_){T.toneMapping=f,m=!0;let v=r,M=a;for(let P=0;P<E.length;P++){let R=E[P];R.enabled!==!1&&(R.render(T,M,v,_),R.needsSwap!==!1&&(v=M,M=M===a?l:a))}if(g!==T.outputColorSpace||y!==T.toneMapping){g=T.outputColorSpace,y=T.toneMapping,d.defines={},Se.getTransfer(g)===De&&(d.defines.SRGB_TRANSFER="");let P=Zv[y];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(x),T.render(h,p),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){r.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Sd=new zn,Ed=new Ci(1,1),Td=new Br(1),wd=new zi,Ad=new bc,Rd=new Fr,nd=[],id=[],sd=new Float32Array(16),od=new Float32Array(9),rd=new Float32Array(4);function tr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,o=nd[s];if(o===void 0&&(o=new Float32Array(s),nd[s]=o),t!==0){i.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,n[r].toArray(o,a)}return o}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function un(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ll(n,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),un(e,t)}}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),un(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),un(e,t)}}function t2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(ln(e,i))return;rd.set(i),n.uniformMatrix2fv(this.addr,!1,rd),un(e,i)}}function e2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(ln(e,i))return;od.set(i),n.uniformMatrix3fv(this.addr,!1,od),un(e,i)}}function n2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(ln(e,i))return;sd.set(i),n.uniformMatrix4fv(this.addr,!1,sd),un(e,i)}}function i2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function s2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),un(e,t)}}function o2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),un(e,t)}}function r2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),un(e,t)}}function a2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function c2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),un(e,t)}}function l2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),un(e,t)}}function u2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),un(e,t)}}function Nl(n){return n.version===0&&(n.compareFunction=uh,n.needsUpdate=!0),n}function h2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_2D_SHADOW?o=Nl(Ed):o=Sd,e.setTexture2D(t||o,s)}function f2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Ad,s)}function d2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Nl(Td):o=Rd,e.setTextureCube(t||o,s)}function p2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||wd,s)}function m2(n){switch(n){case 5126:return Kv;case 35664:return Jv;case 35665:return jv;case 35666:return Qv;case 35674:return t2;case 35675:return e2;case 35676:return n2;case 5124:case 35670:return i2;case 35667:case 35671:return s2;case 35668:case 35672:return o2;case 35669:case 35673:return r2;case 5125:return a2;case 36294:return c2;case 36295:return l2;case 36296:return u2;case 35678:case 36198:case 36298:case 36306:case 35682:return h2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return p2}}function g2(n,t){n.uniform1fv(this.addr,t)}function x2(n,t){let e=tr(t,this.size,2);n.uniform2fv(this.addr,e)}function v2(n,t){let e=tr(t,this.size,3);n.uniform3fv(this.addr,e)}function y2(n,t){let e=tr(t,this.size,4);n.uniform4fv(this.addr,e)}function _2(n,t){let e=tr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function M2(n,t){let e=tr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function b2(n,t){let e=tr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function S2(n,t){n.uniform1iv(this.addr,t)}function E2(n,t){n.uniform2iv(this.addr,t)}function T2(n,t){n.uniform3iv(this.addr,t)}function w2(n,t){n.uniform4iv(this.addr,t)}function A2(n,t){n.uniform1uiv(this.addr,t)}function R2(n,t){n.uniform2uiv(this.addr,t)}function C2(n,t){n.uniform3uiv(this.addr,t)}function I2(n,t){n.uniform4uiv(this.addr,t)}function P2(n,t,e){let i=this.cache,s=t.length,o=Ll(e,s);ln(i,o)||(n.uniform1iv(this.addr,o),un(i,o));let r;this.type===n.SAMPLER_2D_SHADOW?r=Nl(Ed):r=Sd;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||r,o[a])}function L2(n,t,e){let i=this.cache,s=t.length,o=Ll(e,s);ln(i,o)||(n.uniform1iv(this.addr,o),un(i,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Ad,o[r])}function N2(n,t,e){let i=this.cache,s=t.length,o=Ll(e,s);ln(i,o)||(n.uniform1iv(this.addr,o),un(i,o));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Nl(Td):r=Rd;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||r,o[a])}function D2(n,t,e){let i=this.cache,s=t.length,o=Ll(e,s);ln(i,o)||(n.uniform1iv(this.addr,o),un(i,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||wd,o[r])}function U2(n){switch(n){case 5126:return g2;case 35664:return x2;case 35665:return v2;case 35666:return y2;case 35674:return _2;case 35675:return M2;case 35676:return b2;case 5124:case 35670:return S2;case 35667:case 35671:return E2;case 35668:case 35672:return T2;case 35669:case 35673:return w2;case 5125:return A2;case 36294:return R2;case 36295:return C2;case 36296:return I2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return N2;case 36289:case 36303:case 36311:case 36292:return D2}}var Mh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=m2(e.type)}},bh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U2(e.type)}},Sh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let o=0,r=s.length;o!==r;++o){let a=s[o];a.setValue(t,e[a.id],i)}}},yh=/(\w+)(\])?(\[|\.)?/g;function ad(n,t){n.seq.push(t),n.map[t.id]=t}function z2(n,t,e){let i=n.name,s=i.length;for(yh.lastIndex=0;;){let o=yh.exec(i),r=yh.lastIndex,a=o[1],l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){ad(e,c===void 0?new Mh(a,n,t):new bh(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Sh(a),ad(e,d)),e=d}}}var Qo=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=t.getActiveUniform(e,r),l=t.getUniformLocation(e,a.name);z2(a,l,this)}let s=[],o=[];for(let r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(r):o.push(r);s.length>0&&(this.seq=s.concat(o))}setValue(t,e,i,s){let o=this.map[e];o!==void 0&&o.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let o=0,r=e.length;o!==r;++o){let a=e[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,o=t.length;s!==o;++s){let r=t[s];r.id in e&&i.push(r)}return i}};function cd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var O2=37297,F2=0;function B2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){let a=r+1;i.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return i.join(`
`)}var ld=new re;function k2(n){Se._getMatrix(ld,Se.workingColorSpace,n);let t=`mat3( ${ld.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case Nr:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ud(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),o=(n.getShaderInfoLog(t)||"").trim();if(i&&o==="")return"";let r=/ERROR: 0:(\d+)/.exec(o);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+o+`

`+B2(n.getShaderSource(t),a)}else return o}function H2(n,t){let e=k2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V2={[$u]:"Linear",[Ku]:"Reinhard",[Ju]:"Cineon",[qr]:"ACESFilmic",[Qu]:"AgX",[th]:"Neutral",[ju]:"Custom"};function G2(n,t){let e=V2[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cl=new nt;function W2(){Se.getLuminanceCoefficients(Cl);let n=Cl.x.toFixed(4),t=Cl.y.toFixed(4),e=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function q2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Y2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let o=n.getActiveAttrib(t,s),r=o.name,a=1;o.type===n.FLOAT_MAT2&&(a=2),o.type===n.FLOAT_MAT3&&(a=3),o.type===n.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:n.getAttribLocation(t,r),locationSize:a}}return e}function ia(n){return n!==""}function hd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(n){return n.replace(Z2,$2)}function $2(n,t){let e=ge[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eh(e)}var K2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(n){return n.replace(K2,J2)}function J2(n,t,e,i){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function pd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var j2={[Xr]:"SHADOWMAP_TYPE_PCF",[qo]:"SHADOWMAP_TYPE_VSM"};function Q2(n){return j2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ty={[Zo]:"ENVMAP_MODE_REFRACTION"};function ey(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ty[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ny={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[If]:"ENVMAP_BLENDING_MIX",[Pf]:"ENVMAP_BLENDING_ADD"};function iy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ny[n.combine]||"ENVMAP_BLENDING_NONE"}function sy(n,t,e,i){let s=n.getContext(),o=e.defines,r=e.vertexShader,a=e.fragmentShader,l=Q2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=ey(e),d=iy(e),h=X2(e),p=q2(o),g=s.createProgram(),y,m,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ia).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(y=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?ge.tonemapping_pars_fragment:"",e.toneMapping!==Oi?G2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,H2("linearToOutputTexel",e.outputColorSpace),W2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ia).join(`
`)),r=Eh(r),r=hd(r,e),r=fd(r,e),a=Eh(a),a=hd(a,e),a=fd(a,e),r=dd(r),a=dd(a),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===ea?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ea?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=f+y+r,E=f+m+a,S=cd(s,s.VERTEX_SHADER,x),T=cd(s,s.FRAGMENT_SHADER,E);s.attachShader(g,S),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function _(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(S)||"",W=s.getShaderInfoLog(T)||"",O=U.trim(),z=F.trim(),L=W.trim(),C=!0,B=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(C=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,T);else{let N=ud(s,S,"vertex"),A=ud(s,T,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+N+`
`+A)}else O!==""?ie("WebGLProgram: Program Info Log:",O):(z===""||L==="")&&(B=!1);B&&(R.diagnostics={runnable:C,programLog:O,vertexShader:{log:z,prefix:y},fragmentShader:{log:L,prefix:m}})}s.deleteShader(S),s.deleteShader(T),v=new Qo(s,g),M=Y2(s,g)}let v;this.getUniforms=function(){return v===void 0&&_(this),v};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,O2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=F2++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=T,this}var oy=0,Th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wh(t),e.set(t,i)),i}},wh=class{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}};function ry(n){return n===Ds||n===jr||n===Qr}function ay(n,t,e,i,s,o){let r=new zr,a=new Th,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,M,P,R,U,F){let W=R.fog,O=U.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,L=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,C=t.get(v.envMap||z,L),B=h[v.type],N=i.precision;v.precision!==null&&(N=i.getMaxPrecision(v.precision),N!==v.precision&&ie("WebGLProgram.getParameters:",v.precision,"not supported, using",N,"instead."));let A=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,b=A!==void 0?A.length:0,I=0;O.morphAttributes.position!==void 0&&(I=1),O.morphAttributes.normal!==void 0&&(I=2),O.morphAttributes.color!==void 0&&(I=3);let H,w,D,q;if(B){let Xt=Bi[B];H=Xt.vertexShader,w=Xt.fragmentShader}else{H=v.vertexShader,w=v.fragmentShader;let Xt=a.getVertexShaderStage(v),ze=a.getFragmentShaderStage(v);a.update(v,Xt,ze),D=Xt.id,q=ze.id}let k=n.getRenderTarget(),V=n.state.buffers.depth.getReversed(),X=U.isInstancedMesh===!0,Y=U.isBatchedMesh===!0,j=!!v.map,et=!!v.matcap,ot=!!C,at=ot&&C.isPMREMTexture===!0,dt=!!v.aoMap,J=!!v.lightMap,Q=!!v.bumpMap&&v.wireframe===!1,st=!!v.normalMap,ct=!!v.displacementMap,ht=!!v.emissiveMap,yt=!!v.metalnessMap,xt=!!v.roughnessMap,rt=v.anisotropy>0,K=v.clearcoat>0,Mt=v.diffuseRoughness>0,gt=v.dispersion>0,St=v.retroreflectivity>0,pt=v.iridescence>0,Et=v.sheen>0,tt=v.transmission>0,vt=rt&&!!v.anisotropyMap,Z=K&&!!v.clearcoatMap,G=K&&!!v.clearcoatNormalMap,lt=K&&!!v.clearcoatRoughnessMap,It=Mt&&!!v.diffuseRoughnessMap,_t=pt&&!!v.iridescenceMap,Lt=pt&&!!v.iridescenceThicknessMap,Nt=Et&&!!v.sheenColorMap,wt=Et&&!!v.sheenRoughnessMap,At=!!v.specularMap,Dt=!!v.specularColorMap,it=!!v.specularIntensityMap,Pt=tt&&!!v.transmissionMap,Ct=tt&&!!v.thicknessMap,Bt=!!v.gradientMap,Ot=!!v.alphaMap,kt=v.alphaTest>0,te=!!v.alphaHash,pe=!!v.extensions,zt=Oi;v.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(zt=n.toneMapping);let ee=at?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,de={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:H,fragmentShader:w,defines:v.defines,customVertexShaderID:D,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:N,batching:Y,batchingColor:Y&&U._colorsTexture!==null,instancing:X,instancingColor:X&&U.instanceColor!==null,instancingMorph:X&&U.morphTexture!==null,outputColorSpace:k===null?n.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:j,matcap:et,envMap:ot,envMapMode:ot&&C.mapping,envMapPMREM:at,envMapMaxLod:at?ee.length-1:null,envMapSize:at?ee[0].width:null,aoMap:dt,lightMap:J,bumpMap:Q,normalMap:st,displacementMap:ct,emissiveMap:ht,normalMapObjectSpace:st&&v.normalMapType===Df,normalMapTangentSpace:st&&v.normalMapType===ch,packedNormalMap:st&&v.normalMapType===ch&&ry(v.normalMap.format),metalnessMap:yt,roughnessMap:xt,anisotropy:rt,anisotropyMap:vt,clearcoat:K,clearcoatMap:Z,clearcoatNormalMap:G,clearcoatRoughnessMap:lt,diffuseRoughness:Mt,diffuseRoughnessMap:It,dispersion:gt,retroreflection:St,iridescence:pt,iridescenceMap:_t,iridescenceThicknessMap:Lt,sheen:Et,sheenColorMap:Nt,sheenRoughnessMap:wt,specularMap:At,specularColorMap:Dt,specularIntensityMap:it,transmission:tt,transmissionMap:Pt,thicknessMap:Ct,gradientMap:Bt,opaque:v.transparent===!1&&v.blending===Yo&&v.alphaToCoverage===!1,alphaMap:Ot,alphaTest:kt,alphaHash:te,combine:v.combine,mapUv:j&&p(v.map.channel),aoMapUv:dt&&p(v.aoMap.channel),lightMapUv:J&&p(v.lightMap.channel),bumpMapUv:Q&&p(v.bumpMap.channel),normalMapUv:st&&p(v.normalMap.channel),displacementMapUv:ct&&p(v.displacementMap.channel),emissiveMapUv:ht&&p(v.emissiveMap.channel),metalnessMapUv:yt&&p(v.metalnessMap.channel),roughnessMapUv:xt&&p(v.roughnessMap.channel),anisotropyMapUv:vt&&p(v.anisotropyMap.channel),clearcoatMapUv:Z&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:G&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:It&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:_t&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:wt&&p(v.sheenRoughnessMap.channel),specularMapUv:At&&p(v.specularMap.channel),specularColorMapUv:Dt&&p(v.specularColorMap.channel),specularIntensityMapUv:it&&p(v.specularIntensityMap.channel),transmissionMapUv:Pt&&p(v.transmissionMap.channel),thicknessMapUv:Ct&&p(v.thicknessMap.channel),alphaMapUv:Ot&&p(v.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(st||rt),vertexNormals:!!O.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(j||Ot),fog:!!W,useFog:v.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||O.attributes.normal===void 0&&st===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:V,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:b,morphTextureStride:I,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(Xt=>Xt.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:j&&v.map.isVideoTexture===!0&&Se.getTransfer(v.map.colorSpace)===De,decodeVideoTextureEmissive:ht&&v.emissiveMap.isVideoTexture===!0&&Se.getTransfer(v.emissiveMap.colorSpace)===De,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Oe,flipSided:v.side===Mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:pe&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&v.extensions.multiDraw===!0||Y)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function y(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)M.push(P),M.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(m(M,v),f(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function f(v,M){r.disableAll(),M.instancing&&r.enable(0),M.instancingColor&&r.enable(1),M.instancingMorph&&r.enable(2),M.matcap&&r.enable(3),M.envMap&&r.enable(4),M.normalMapObjectSpace&&r.enable(5),M.normalMapTangentSpace&&r.enable(6),M.clearcoat&&r.enable(7),M.iridescence&&r.enable(8),M.alphaTest&&r.enable(9),M.vertexColors&&r.enable(10),M.vertexAlphas&&r.enable(11),M.vertexUv1s&&r.enable(12),M.vertexUv2s&&r.enable(13),M.vertexUv3s&&r.enable(14),M.vertexTangents&&r.enable(15),M.anisotropy&&r.enable(16),M.alphaHash&&r.enable(17),M.batching&&r.enable(18),M.dispersion&&r.enable(19),M.retroreflection&&r.enable(24),M.diffuseRoughness&&r.enable(25),M.batchingColor&&r.enable(20),M.gradientMap&&r.enable(21),M.packedNormalMap&&r.enable(22),M.vertexNormals&&r.enable(23),v.push(r.mask),r.disableAll(),M.fog&&r.enable(0),M.useFog&&r.enable(1),M.flatShading&&r.enable(2),M.logarithmicDepthBuffer&&r.enable(3),M.reversedDepthBuffer&&r.enable(4),M.skinning&&r.enable(5),M.morphTargets&&r.enable(6),M.morphNormals&&r.enable(7),M.morphColors&&r.enable(8),M.premultipliedAlpha&&r.enable(9),M.shadowMapEnabled&&r.enable(10),M.doubleSided&&r.enable(11),M.flipSided&&r.enable(12),M.useDepthPacking&&r.enable(13),M.dithering&&r.enable(14),M.transmission&&r.enable(15),M.sheen&&r.enable(16),M.opaque&&r.enable(17),M.pointsUvs&&r.enable(18),M.decodeVideoTexture&&r.enable(19),M.decodeVideoTextureEmissive&&r.enable(20),M.alphaToCoverage&&r.enable(21),M.numLightProbeGrids>0&&r.enable(22),M.hasPositionAttribute&&r.enable(23),v.push(r.mask)}function x(v){let M=h[v.type],P;if(M){let R=Bi[M];P=$f.clone(R.uniforms)}else P=v.uniforms;return P}function E(v,M){let P=u.get(M);return P!==void 0?++P.usedTimes:(P=new sy(n,M,v,s),c.push(P),u.set(M,P)),P}function S(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function _(){a.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:E,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:_}}function cy(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function i(r){n.delete(r)}function s(r,a,l){n.get(r)[a]=l}function o(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:o}}function ly(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function md(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function gd(){let n=[],t=0,e=[],i=[],s=[];function o(){t=0,e.length=0,i.length=0,s.length=0}function r(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,g,y,m,f){let x=n[t];return x===void 0?(x={id:h.id,object:h,geometry:p,material:g,materialVariant:r(h),groupOrder:y,renderOrder:h.renderOrder,z:m,group:f},n[t]=x):(x.id=h.id,x.object=h,x.geometry=p,x.material=g,x.materialVariant=r(h),x.groupOrder=y,x.renderOrder=h.renderOrder,x.z=m,x.group=f),t++,x}function l(h,p,g,y,m,f,x){x.reversedDepth===!0&&(m=-m);let E=a(h,p,g,y,m,f);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(h,p,g,y,m,f){let x=a(h,p,g,y,m,f);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function u(h,p){e.length>1&&e.sort(h||ly),i.length>1&&i.sort(p||md),s.length>1&&s.sort(p||md)}function d(){for(let h=t,p=n.length;h<p;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:o,push:l,unshift:c,finish:d,sort:u}}function uy(){let n=new WeakMap;function t(i,s){let o=n.get(i),r;return o===void 0?(r=new gd,n.set(i,[r])):s>=o.length?(r=new gd,o.push(r)):r=o[s],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function hy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new fe};break;case"SpotLight":e={position:new nt,direction:new nt,color:new fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new fe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new fe,groundColor:new fe};break;case"RectAreaLight":e={color:new fe,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return n[t.id]=e,e}}}function fy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var dy=0;function py(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function my(n){let t=new hy,e=fy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new nt);let s=new nt,o=new oe,r=new oe;function a(c){let u=0,d=0,h=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,g=0,y=0,m=0,f=0,x=0,E=0,S=0,T=0,_=0,v=0,M=0,P=0,R=0;c.sort(py);for(let F=0,W=c.length;F<W;F++){let O=c[F],z=O.color,L=O.intensity,C=O.distance,B=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ds?B=O.shadow.map.texture:B=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=z.r*L,d+=z.g*L,h+=z.b*L;else if(O.isLightProbe){for(let N=0;N<9;N++)i.probe[N].addScaledVector(O.sh.coefficients[N],L);R++}else if(O.isSunLight){let N=t.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let A=O.shadow,b=e.get(O);b.shadowIntensity=A.intensity,b.shadowBias=A.bias,b.shadowNormalBias=A.normalBias,b.shadowRadius=A.radius,b.shadowMapSize.copy(A.mapSize).multiply(A.getFrameExtents()),i.sunShadow[g]=b,i.sunShadowMap[g]=B;let I=A.getViewportCount();for(let H=0;H<I;H++)i.sunShadowMatrix[y+H]=A.getMatrix(H),i.sunShadowCascade[y+H]=A._cascadeData[H];y+=I,g++}i.sun[p]=N,p++}else if(O.isDirectionalLight){let N=t.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let A=O.shadow,b=e.get(O);b.shadowIntensity=A.intensity,b.shadowBias=A.bias,b.shadowNormalBias=A.normalBias,b.shadowRadius=A.radius,b.shadowMapSize=A.mapSize,i.directionalShadow[m]=b,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=O.shadow.matrix,T++}i.directional[m]=N,m++}else if(O.isSpotLight){let N=t.get(O);N.position.setFromMatrixPosition(O.matrixWorld),N.color.copy(z).multiplyScalar(L),N.distance=C,N.coneCos=Math.cos(O.angle),N.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),N.decay=O.decay,i.spot[x]=N;let A=O.shadow;if(O.map&&(i.spotLightMap[M]=O.map,M++,A.updateMatrices(O),O.castShadow&&P++),i.spotLightMatrix[x]=A.matrix,O.castShadow){let b=e.get(O);b.shadowIntensity=A.intensity,b.shadowBias=A.bias,b.shadowNormalBias=A.normalBias,b.shadowRadius=A.radius,b.shadowMapSize=A.mapSize,i.spotShadow[x]=b,i.spotShadowMap[x]=B,v++}x++}else if(O.isRectAreaLight){let N=t.get(O);N.color.copy(z).multiplyScalar(L),N.halfWidth.set(O.width*.5,0,0),N.halfHeight.set(0,O.height*.5,0),i.rectArea[E]=N,E++}else if(O.isPointLight){let N=t.get(O);if(N.color.copy(O.color).multiplyScalar(O.intensity),N.distance=O.distance,N.decay=O.decay,O.castShadow){let A=O.shadow,b=e.get(O);b.shadowIntensity=A.intensity,b.shadowBias=A.bias,b.shadowNormalBias=A.normalBias,b.shadowRadius=A.radius,b.shadowMapSize=A.mapSize,b.shadowCameraNear=A.camera.near,b.shadowCameraFar=A.camera.far,i.pointShadow[f]=b,i.pointShadowMap[f]=B,i.pointShadowMatrix[f]=O.shadow.matrix,_++}i.point[f]=N,f++}else if(O.isHemisphereLight){let N=t.get(O);N.skyColor.copy(O.color).multiplyScalar(L),N.groundColor.copy(O.groundColor).multiplyScalar(L),i.hemi[S]=N,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qt.LTC_FLOAT_1,i.rectAreaLTC2=qt.LTC_FLOAT_2):(i.rectAreaLTC1=qt.LTC_HALF_1,i.rectAreaLTC2=qt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let U=i.hash;(U.sunLength!==p||U.directionalLength!==m||U.pointLength!==f||U.spotLength!==x||U.rectAreaLength!==E||U.hemiLength!==S||U.numSunShadows!==g||U.numDirectionalShadows!==T||U.numPointShadows!==_||U.numSpotShadows!==v||U.numSpotMaps!==M||U.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=m,i.spot.length=x,i.rectArea.length=E,i.point.length=f,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,U.sunLength=p,U.directionalLength=m,U.pointLength=f,U.spotLength=x,U.rectAreaLength=E,U.hemiLength=S,U.numSunShadows=g,U.numDirectionalShadows=T,U.numPointShadows=_,U.numSpotShadows=v,U.numSpotMaps=M,U.numLightProbes=R,i.version=dy++)}function l(c,u){let d=0,h=0,p=0,g=0,y=0,m=0,f=u.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let S=c[x];if(S.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(f),d++}else if(S.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),h++}else if(S.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),g++}else if(S.isRectAreaLight){let T=i.rectArea[y];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),r.identity(),o.copy(S.matrixWorld),o.premultiply(f),r.extractRotation(o),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),y++}else if(S.isPointLight){let T=i.point[p];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(f),m++}}}return{setup:a,setupView:l,state:i}}function xd(n){let t=new my(n),e=[],i=[],s=[];function o(d){u.camera=d,e.length=0,i.length=0,s.length=0}function r(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:a}}function gy(n){let t=new WeakMap;function e(s,o=0){let r=t.get(s),a;return r===void 0?(a=new xd(n),t.set(s,[a])):o>=r.length?(a=new xd(n),r.push(a)):a=r[o],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vy=`uniform sampler2D shadow_pass;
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
}`,yy=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],_y=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],vd=new oe,na=new nt,_h=new nt;function My(n,t,e){let i=new io,s=new me,o=new me,r=new Re,a=new Ic,l=new Pc,c={},u=e.maxTextureSize,d={[Ns]:Mn,[Mn]:Ns,[Oe]:Oe},h=new gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:xy,fragmentShader:vy}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new Te;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ae(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xr;let f=this.type;this.render=function(_,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===hf&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xr);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),F=n.state;F.setBlending(so),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let W=f!==this.type;W&&v.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=_.length;O<z;O++){let L=_[O],C=L.shadow;if(C===void 0){ie("WebGLShadowMap:",L,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let B=C.getFrameExtents();s.multiply(B),o.copy(C.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/B.x),s.x=o.x*B.x,C.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/B.y),s.y=o.y*B.y,C.mapSize.y=o.y));let N=n.state.buffers.depth.getReversed();if(C.camera._reversedDepth=N,C.map===null||W===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===qo){if(L.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new _n(s.x,s.y,{format:Ds,type:Ii,minFilter:Ge,magFilter:Ge,generateMipmaps:!1}),C.map.texture.name=L.name+".shadowMap",C.map.depthTexture=new Ci(s.x,s.y,Vn),C.map.depthTexture.name=L.name+".shadowMapDepth",C.map.depthTexture.format=cs,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=sn,C.map.depthTexture.magFilter=sn}else L.isPointLight?(C.map=new sa(s.x),C.map.depthTexture=new Br(s.x,jn)):(C.map=new _n(s.x,s.y),C.map.depthTexture=new Ci(s.x,s.y,jn)),C.map.depthTexture.name=L.name+".shadowMap",C.map.depthTexture.format=cs,this.type===Xr?(C.map.depthTexture.compareFunction=N?lh:ta,C.map.depthTexture.minFilter=Ge,C.map.depthTexture.magFilter=Ge):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=sn,C.map.depthTexture.magFilter=sn);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let A=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();L.isPointLight!==!0&&C.updateMatrices(L,M);let b=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:M.layers;for(let I=0;I<A;I++){let H=C.getCamera(I);if(L.isPointLight){let w=C.camera,D=C.matrix,q=L.distance||w.far;q!==w.far&&(w.far=q,w.updateProjectionMatrix()),na.setFromMatrixPosition(L.matrixWorld),w.position.copy(na),_h.copy(w.position),_h.add(yy[I]),w.up.copy(_y[I]),w.lookAt(_h),w.updateMatrixWorld(),D.makeTranslation(-na.x,-na.y,-na.z),vd.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),C._frustum.setFromProjectionMatrix(vd,w.coordinateSystem,w.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)n.setRenderTarget(C.map,I),n.clear();else{I===0&&(n.setRenderTarget(C.map),n.clear());let w=C.getViewport(I);r.set(o.x*w.x,o.y*w.y,o.x*w.z,o.y*w.w),F.viewport(r)}i=C.getFrustum(I),S(v,M,H,L,b,this.type)}C.isPointLightShadow!==!0&&this.type===qo&&x(C,M),C.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(P,R,U)};function x(_,v){let M=t.update(y);h.defines.VSM_SAMPLES!==_.blurSamples&&(h.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new _n(s.x,s.y,{format:Ds,type:Ii}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),h.uniforms.shadow_pass.value=_.map.depthTexture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(v,null,M,h,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(v,null,M,p,y,null)}function E(_,v,M,P){let R=null,U=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(U!==void 0)R=U;else if(R=M.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=R.uuid,W=v.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let z=O[W];z===void 0&&(z=R.clone(),O[W]=z,v.addEventListener("dispose",T)),R=z}if(R.visible=v.visible,R.wireframe=v.wireframe,P===qo?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=M}return R}function S(_,v,M,P,R,U){if(_.visible===!1)return;if(_.layers.test(R)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&U===qo)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let O=t.update(_),z=_.material;if(Array.isArray(z)){let L=O.groups;for(let C=0,B=L.length;C<B;C++){let N=L[C],A=z[N.materialIndex];if(A&&A.visible){let b=E(_,A,P,U);_.onBeforeShadow(n,_,v,M,O,b,N),n.renderBufferDirect(M,null,O,b,_,N),_.onAfterShadow(n,_,v,M,O,b,N)}}}else if(z.visible){let L=E(_,z,P,U);_.onBeforeShadow(n,_,v,M,O,L,null),n.renderBufferDirect(M,null,O,L,_,null),_.onAfterShadow(n,_,v,M,O,L,null)}}let W=_.children;for(let O=0,z=W.length;O<z;O++)S(W[O],v,M,P,R,U)}function T(_){_.target.removeEventListener("dispose",T);for(let M in c){let P=c[M],R=_.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function by(n,t){function e(){let it=!1,Pt=new Re,Ct=null,Bt=new Re(0,0,0,0);return{setMask:function(Ot){Ct!==Ot&&!it&&(n.colorMask(Ot,Ot,Ot,Ot),Ct=Ot)},setLocked:function(Ot){it=Ot},setClear:function(Ot,kt,te,pe,zt){zt===!0&&(Ot*=pe,kt*=pe,te*=pe),Pt.set(Ot,kt,te,pe),Bt.equals(Pt)===!1&&(n.clearColor(Ot,kt,te,pe),Bt.copy(Pt))},reset:function(){it=!1,Ct=null,Bt.set(-1,0,0,0)}}}function i(){let it=!1,Pt=!1,Ct=null,Bt=null,Ot=null;return{setReversed:function(kt){if(Pt!==kt){let te=t.get("EXT_clip_control");kt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),Pt=kt;let pe=Ot;Ot=null,this.setClear(pe)}},getReversed:function(){return Pt},setTest:function(kt){kt?V(n.DEPTH_TEST):X(n.DEPTH_TEST)},setMask:function(kt){Ct!==kt&&!it&&(n.depthMask(kt),Ct=kt)},setFunc:function(kt){if(Pt&&(kt=Xf[kt]),Bt!==kt){switch(kt){case hc:n.depthFunc(n.NEVER);break;case fc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case Fo:n.depthFunc(n.LEQUAL);break;case pc:n.depthFunc(n.EQUAL);break;case mc:n.depthFunc(n.GEQUAL);break;case gc:n.depthFunc(n.GREATER);break;case xc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Bt=kt}},setLocked:function(kt){it=kt},setClear:function(kt){Ot!==kt&&(Ot=kt,Pt&&(kt=1-kt),n.clearDepth(kt))},reset:function(){it=!1,Ct=null,Bt=null,Ot=null,Pt=!1}}}function s(){let it=!1,Pt=null,Ct=null,Bt=null,Ot=null,kt=null,te=null,pe=null,zt=null;return{setTest:function(ee){it||(ee?V(n.STENCIL_TEST):X(n.STENCIL_TEST))},setMask:function(ee){Pt!==ee&&!it&&(n.stencilMask(ee),Pt=ee)},setFunc:function(ee,de,Xt){(Ct!==ee||Bt!==de||Ot!==Xt)&&(n.stencilFunc(ee,de,Xt),Ct=ee,Bt=de,Ot=Xt)},setOp:function(ee,de,Xt){(kt!==ee||te!==de||pe!==Xt)&&(n.stencilOp(ee,de,Xt),kt=ee,te=de,pe=Xt)},setLocked:function(ee){it=ee},setClear:function(ee){zt!==ee&&(n.clearStencil(ee),zt=ee)},reset:function(){it=!1,Pt=null,Ct=null,Bt=null,Ot=null,kt=null,te=null,pe=null,zt=null}}}let o=new e,r=new i,a=new s,l={},c=new WeakMap,u={},d={},h={},p=new WeakMap,g=[],y=null,m=!1,f=null,x=null,E=null,S=null,T=null,_=null,v=null,M=new fe(0,0,0),P=0,R=!1,U=null,F=null,W=null,O=null,z=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,B=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(N)[1]),C=B>=1):N.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),C=B>=2);let A=null,b={},I=n.getParameter(n.SCISSOR_BOX),H=n.getParameter(n.VIEWPORT),w=new Re().fromArray(I),D=new Re().fromArray(H);function q(it,Pt,Ct,Bt){let Ot=new Uint8Array(4),kt=n.createTexture();n.bindTexture(it,kt),n.texParameteri(it,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(it,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<Ct;te++)it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?n.texImage3D(Pt,0,n.RGBA,1,1,Bt,0,n.RGBA,n.UNSIGNED_BYTE,Ot):n.texImage2D(Pt+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ot);return kt}let k={};k[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),V(n.DEPTH_TEST),r.setFunc(Fo),Q(!1),st(Gu),V(n.CULL_FACE),dt(so);function V(it){u[it]!==!0&&(n.enable(it),u[it]=!0)}function X(it){u[it]!==!1&&(n.disable(it),u[it]=!1)}function Y(it,Pt){return h[it]!==Pt?(n.bindFramebuffer(it,Pt),h[it]=Pt,it===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Pt),it===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Pt),!0):!1}function j(it,Pt){let Ct=g,Bt=!1;if(it){Ct=p.get(Pt),Ct===void 0&&(Ct=[],p.set(Pt,Ct));let Ot=it.textures;if(Ct.length!==Ot.length||Ct[0]!==n.COLOR_ATTACHMENT0){for(let kt=0,te=Ot.length;kt<te;kt++)Ct[kt]=n.COLOR_ATTACHMENT0+kt;Ct.length=Ot.length,Bt=!0}}else Ct[0]!==n.BACK&&(Ct[0]=n.BACK,Bt=!0);Bt&&n.drawBuffers(Ct)}function et(it){return y!==it?(n.useProgram(it),y=it,!0):!1}let ot={[oo]:n.FUNC_ADD,[df]:n.FUNC_SUBTRACT,[pf]:n.FUNC_REVERSE_SUBTRACT};ot[mf]=n.MIN,ot[gf]=n.MAX;let at={[xf]:n.ZERO,[vf]:n.ONE,[yf]:n.SRC_COLOR,[qu]:n.SRC_ALPHA,[Tf]:n.SRC_ALPHA_SATURATE,[Sf]:n.DST_COLOR,[Mf]:n.DST_ALPHA,[_f]:n.ONE_MINUS_SRC_COLOR,[Yu]:n.ONE_MINUS_SRC_ALPHA,[Ef]:n.ONE_MINUS_DST_COLOR,[bf]:n.ONE_MINUS_DST_ALPHA,[wf]:n.CONSTANT_COLOR,[Af]:n.ONE_MINUS_CONSTANT_COLOR,[Rf]:n.CONSTANT_ALPHA,[Cf]:n.ONE_MINUS_CONSTANT_ALPHA};function dt(it,Pt,Ct,Bt,Ot,kt,te,pe,zt,ee){if(it===so){m===!0&&(X(n.BLEND),m=!1);return}if(m===!1&&(V(n.BLEND),m=!0),it!==ff){if(it!==f||ee!==R){if((x!==oo||T!==oo)&&(n.blendEquation(n.FUNC_ADD),x=oo,T=oo),ee)switch(it){case Yo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gi:n.blendFunc(n.ONE,n.ONE);break;case Wu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ce("WebGLState: Invalid blending: ",it);break}else switch(it){case Yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case gi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wu:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xu:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",it);break}E=null,S=null,_=null,v=null,M.set(0,0,0),P=0,f=it,R=ee}return}Ot=Ot||Pt,kt=kt||Ct,te=te||Bt,(Pt!==x||Ot!==T)&&(n.blendEquationSeparate(ot[Pt],ot[Ot]),x=Pt,T=Ot),(Ct!==E||Bt!==S||kt!==_||te!==v)&&(n.blendFuncSeparate(at[Ct],at[Bt],at[kt],at[te]),E=Ct,S=Bt,_=kt,v=te),(pe.equals(M)===!1||zt!==P)&&(n.blendColor(pe.r,pe.g,pe.b,zt),M.copy(pe),P=zt),f=it,R=!1}function J(it,Pt){it.side===Oe?X(n.CULL_FACE):V(n.CULL_FACE);let Ct=it.side===Mn;Pt&&(Ct=!Ct),Q(Ct),it.blending===Yo&&it.transparent===!1?dt(so):dt(it.blending,it.blendEquation,it.blendSrc,it.blendDst,it.blendEquationAlpha,it.blendSrcAlpha,it.blendDstAlpha,it.blendColor,it.blendAlpha,it.premultipliedAlpha),r.setFunc(it.depthFunc),r.setTest(it.depthTest),r.setMask(it.depthWrite),o.setMask(it.colorWrite);let Bt=it.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(it.stencilWriteMask),a.setFunc(it.stencilFunc,it.stencilRef,it.stencilFuncMask),a.setOp(it.stencilFail,it.stencilZFail,it.stencilZPass)),ht(it.polygonOffset,it.polygonOffsetFactor,it.polygonOffsetUnits),it.alphaToCoverage===!0?V(n.SAMPLE_ALPHA_TO_COVERAGE):X(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(it){U!==it&&(it?n.frontFace(n.CW):n.frontFace(n.CCW),U=it)}function st(it){it!==lf?(V(n.CULL_FACE),it!==F&&(it===Gu?n.cullFace(n.BACK):it===uf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):X(n.CULL_FACE),F=it}function ct(it){it!==W&&(C&&n.lineWidth(it),W=it)}function ht(it,Pt,Ct){it?(V(n.POLYGON_OFFSET_FILL),(O!==Pt||z!==Ct)&&(O=Pt,z=Ct,r.getReversed()&&(Pt=-Pt,Ct=-Ct),n.polygonOffset(Pt,Ct))):X(n.POLYGON_OFFSET_FILL)}function yt(it){it?V(n.SCISSOR_TEST):X(n.SCISSOR_TEST)}function xt(it){it===void 0&&(it=n.TEXTURE0+L-1),A!==it&&(n.activeTexture(it),A=it)}function rt(it,Pt,Ct){Ct===void 0&&(A===null?Ct=n.TEXTURE0+L-1:Ct=A);let Bt=b[Ct];Bt===void 0&&(Bt={type:void 0,texture:void 0},b[Ct]=Bt),(Bt.type!==it||Bt.texture!==Pt)&&(A!==Ct&&(n.activeTexture(Ct),A=Ct),n.bindTexture(it,Pt||k[it]),Bt.type=it,Bt.texture=Pt)}function K(){let it=b[A];it!==void 0&&it.type!==void 0&&(n.bindTexture(it.type,null),it.type=void 0,it.texture=void 0)}function Mt(){try{n.compressedTexImage2D(...arguments)}catch(it){ce("WebGLState:",it)}}function gt(){try{n.compressedTexImage3D(...arguments)}catch(it){ce("WebGLState:",it)}}function St(){try{n.texSubImage2D(...arguments)}catch(it){ce("WebGLState:",it)}}function pt(){try{n.texSubImage3D(...arguments)}catch(it){ce("WebGLState:",it)}}function Et(){try{n.compressedTexSubImage2D(...arguments)}catch(it){ce("WebGLState:",it)}}function tt(){try{n.compressedTexSubImage3D(...arguments)}catch(it){ce("WebGLState:",it)}}function vt(){try{n.texStorage2D(...arguments)}catch(it){ce("WebGLState:",it)}}function Z(){try{n.texStorage3D(...arguments)}catch(it){ce("WebGLState:",it)}}function G(){try{n.texImage2D(...arguments)}catch(it){ce("WebGLState:",it)}}function lt(){try{n.texImage3D(...arguments)}catch(it){ce("WebGLState:",it)}}function It(it){return d[it]!==void 0?d[it]:n.getParameter(it)}function _t(it,Pt){d[it]!==Pt&&(n.pixelStorei(it,Pt),d[it]=Pt)}function Lt(it){w.equals(it)===!1&&(n.scissor(it.x,it.y,it.z,it.w),w.copy(it))}function Nt(it){D.equals(it)===!1&&(n.viewport(it.x,it.y,it.z,it.w),D.copy(it))}function wt(it,Pt){let Ct=c.get(Pt);Ct===void 0&&(Ct=new WeakMap,c.set(Pt,Ct));let Bt=Ct.get(it);Bt===void 0&&(Bt=n.getUniformBlockIndex(Pt,it.name),n.uniformBlockBinding(Pt,Bt,Bt),Ct.set(it,Bt))}function At(it,Pt,Ct){let Ot=c.get(Pt).get(it);l[Ot]!==Ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ot,Ct),l[Ot]=Ct)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},A=null,b={},h={},l={},p=new WeakMap,g=[],y=null,m=!1,f=null,x=null,E=null,S=null,T=null,_=null,v=null,M=new fe(0,0,0),P=0,R=!1,U=null,F=null,W=null,O=null,z=null,w.set(0,0,n.canvas.width,n.canvas.height),D.set(0,0,n.canvas.width,n.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:V,disable:X,bindFramebuffer:Y,drawBuffers:j,useProgram:et,setBlending:dt,setMaterial:J,setFlipSided:Q,setCullFace:st,setLineWidth:ct,setPolygonOffset:ht,setScissorTest:yt,activeTexture:xt,bindTexture:rt,unbindTexture:K,compressedTexImage2D:Mt,compressedTexImage3D:gt,texImage2D:G,texImage3D:lt,pixelStorei:_t,getParameter:It,updateUBOMapping:wt,uniformBlockBinding:At,texStorage2D:vt,texStorage3D:Z,texSubImage2D:St,texSubImage3D:pt,compressedTexSubImage2D:Et,compressedTexSubImage3D:tt,scissor:Lt,viewport:Nt,reset:Dt}}function Sy(n,t,e,i,s,o,r){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap,d=new Set,h,p=new WeakMap,g=new Set,y=new FinalizationRegistry(Z=>g.delete(Z)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(Z,G){return m?new OffscreenCanvas(Z,G):Ur("canvas")}function x(Z,G,lt){let It=1,_t=vt(Z);if((_t.width>lt||_t.height>lt)&&(It=lt/Math.max(_t.width,_t.height)),It<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let Lt=Math.floor(It*_t.width),Nt=Math.floor(It*_t.height);h===void 0&&(h=f(Lt,Nt));let wt=G?f(Lt,Nt):h;return wt.width=Lt,wt.height=Nt,wt.getContext("2d").drawImage(Z,0,0,Lt,Nt),ie("WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+Lt+"x"+Nt+")."),wt}else return"data"in Z&&ie("WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),Z;return Z}function E(Z){return Z.generateMipmaps}function S(Z){n.generateMipmap(Z)}function T(Z){return Z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?n.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(Z,G,lt,It,_t,Lt=!1){if(Z!==null){if(n[Z]!==void 0)return n[Z];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let Nt;It&&(Nt=t.get("EXT_texture_norm16"),Nt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let wt=G;if(G===n.RED&&(lt===n.FLOAT&&(wt=n.R32F),lt===n.HALF_FLOAT&&(wt=n.R16F),lt===n.UNSIGNED_BYTE&&(wt=n.R8),lt===n.UNSIGNED_SHORT&&Nt&&(wt=Nt.R16_EXT),lt===n.SHORT&&Nt&&(wt=Nt.R16_SNORM_EXT)),G===n.RED_INTEGER&&(lt===n.UNSIGNED_BYTE&&(wt=n.R8UI),lt===n.UNSIGNED_SHORT&&(wt=n.R16UI),lt===n.UNSIGNED_INT&&(wt=n.R32UI),lt===n.BYTE&&(wt=n.R8I),lt===n.SHORT&&(wt=n.R16I),lt===n.INT&&(wt=n.R32I)),G===n.RG&&(lt===n.FLOAT&&(wt=n.RG32F),lt===n.HALF_FLOAT&&(wt=n.RG16F),lt===n.UNSIGNED_BYTE&&(wt=n.RG8),lt===n.UNSIGNED_SHORT&&Nt&&(wt=Nt.RG16_EXT),lt===n.SHORT&&Nt&&(wt=Nt.RG16_SNORM_EXT)),G===n.RG_INTEGER&&(lt===n.UNSIGNED_BYTE&&(wt=n.RG8UI),lt===n.UNSIGNED_SHORT&&(wt=n.RG16UI),lt===n.UNSIGNED_INT&&(wt=n.RG32UI),lt===n.BYTE&&(wt=n.RG8I),lt===n.SHORT&&(wt=n.RG16I),lt===n.INT&&(wt=n.RG32I)),G===n.RGB_INTEGER&&(lt===n.UNSIGNED_BYTE&&(wt=n.RGB8UI),lt===n.UNSIGNED_SHORT&&(wt=n.RGB16UI),lt===n.UNSIGNED_INT&&(wt=n.RGB32UI),lt===n.BYTE&&(wt=n.RGB8I),lt===n.SHORT&&(wt=n.RGB16I),lt===n.INT&&(wt=n.RGB32I)),G===n.RGBA_INTEGER&&(lt===n.UNSIGNED_BYTE&&(wt=n.RGBA8UI),lt===n.UNSIGNED_SHORT&&(wt=n.RGBA16UI),lt===n.UNSIGNED_INT&&(wt=n.RGBA32UI),lt===n.BYTE&&(wt=n.RGBA8I),lt===n.SHORT&&(wt=n.RGBA16I),lt===n.INT&&(wt=n.RGBA32I)),G===n.RGB&&(lt===n.UNSIGNED_SHORT&&Nt&&(wt=Nt.RGB16_EXT),lt===n.SHORT&&Nt&&(wt=Nt.RGB16_SNORM_EXT),lt===n.UNSIGNED_INT_5_9_9_9_REV&&(wt=n.RGB9_E5),lt===n.UNSIGNED_INT_10F_11F_11F_REV&&(wt=n.R11F_G11F_B10F)),G===n.RGBA){let At=Lt?Nr:Se.getTransfer(_t);lt===n.FLOAT&&(wt=n.RGBA32F),lt===n.HALF_FLOAT&&(wt=n.RGBA16F),lt===n.UNSIGNED_BYTE&&(wt=At===De?n.SRGB8_ALPHA8:n.RGBA8),lt===n.UNSIGNED_SHORT&&Nt&&(wt=Nt.RGBA16_EXT),lt===n.SHORT&&Nt&&(wt=Nt.RGBA16_SNORM_EXT),lt===n.UNSIGNED_SHORT_4_4_4_4&&(wt=n.RGBA4),lt===n.UNSIGNED_SHORT_5_5_5_1&&(wt=n.RGB5_A1)}return(wt===n.R16F||wt===n.R32F||wt===n.RG16F||wt===n.RG32F||wt===n.RGBA16F||wt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),wt}function v(Z,G){let lt;return Z?G===null||G===jn||G===ao?lt=n.DEPTH24_STENCIL8:G===Vn?lt=n.DEPTH32F_STENCIL8:G===$o&&(lt=n.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):G===null||G===jn||G===ao?lt=n.DEPTH_COMPONENT24:G===Vn?lt=n.DEPTH_COMPONENT32F:G===$o&&(lt=n.DEPTH_COMPONENT16),lt}function M(Z,G){return E(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==sn&&Z.minFilter!==Ge?Math.log2(Math.max(G.width,G.height))+1:Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?G.mipmaps.length:1}function P(Z){let G=new WeakRef(Z);i.get(Z).__ref=G,g.add(G),y.register(Z,G,G)}function R(Z){let G=i.get(Z).__ref;G!==void 0&&(g.delete(G),y.unregister(G))}function U(Z){W(Z.target)}function F(Z){O(Z.target)}function W(Z){Z.removeEventListener("dispose",U),R(Z),L(Z),Z.isVideoTexture&&u.delete(Z),Z.isHTMLTexture&&d.delete(Z)}function O(Z){Z.removeEventListener("dispose",F),R(Z),B(Z)}function z(){for(let Z of g){let G=Z.deref();G!==void 0&&(G.isRenderTarget===!0?O(G):W(G))}g.clear(),d.clear()}function L(Z){let G=i.get(Z);if(G.__webglInit===void 0)return;let lt=Z.source,It=p.get(lt);if(It){let _t=It[G.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&C(Z),Object.keys(It).length===0&&p.delete(lt)}i.remove(Z)}function C(Z){let G=i.get(Z);n.deleteTexture(G.__webglTexture);let lt=Z.source,It=p.get(lt);delete It[G.__cacheKey],r.memory.textures--}function B(Z){let G=i.get(Z);G.__depthDisposeCallback&&G.__depthDisposeCallback();let lt=Z.depthTexture;if(lt&&lt.renderTarget===Z&&W(lt),Z.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(G.__webglFramebuffer[_t]))for(let Lt=0;Lt<G.__webglFramebuffer[_t].length;Lt++)n.deleteFramebuffer(G.__webglFramebuffer[_t][Lt]);else n.deleteFramebuffer(G.__webglFramebuffer[_t]);G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer[_t])}else{if(Array.isArray(G.__webglFramebuffer))for(let _t=0;_t<G.__webglFramebuffer.length;_t++)n.deleteFramebuffer(G.__webglFramebuffer[_t]);else n.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&n.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&n.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let _t=0;_t<G.__webglColorRenderbuffer.length;_t++)G.__webglColorRenderbuffer[_t]&&n.deleteRenderbuffer(G.__webglColorRenderbuffer[_t]);G.__webglDepthRenderbuffer&&n.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let It=Z.textures;for(let _t=0,Lt=It.length;_t<Lt;_t++){let Nt=i.get(It[_t]);Nt.__webglTexture&&(n.deleteTexture(Nt.__webglTexture),r.memory.textures--),i.remove(It[_t])}i.remove(Z)}let N=0;function A(){N=0}function b(){return N}function I(Z){N=Z}function H(){let Z=N;return Z>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(Z+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,Z}function w(Z){let G=[];return G.push(Z.wrapS),G.push(Z.wrapT),G.push(Z.wrapR||0),G.push(Z.magFilter),G.push(Z.minFilter),G.push(Z.anisotropy),G.push(Z.internalFormat),G.push(Z.format),G.push(Z.type),G.push(Z.generateMipmaps),G.push(Z.mipmapsAutoUpdate),G.push(Z.premultiplyAlpha),G.push(Z.flipY),G.push(Z.unpackAlignment),G.push(Z.colorSpace),G.join()}function D(Z,G){let lt=i.get(Z);if(Z.isVideoTexture&&Et(Z),Z.isRenderTargetTexture===!1&&Z.isExternalTexture!==!0&&Z.version>0&&lt.__version!==Z.version){let It=Z.image;if(It===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(It.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{J(lt,Z,G);return}}else Z.isExternalTexture&&(lt.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,lt.__webglTexture,n.TEXTURE0+G)}function q(Z,G){let lt=i.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&lt.__version!==Z.version){J(lt,Z,G);return}else Z.isExternalTexture&&(lt.__webglTexture=Z.sourceTexture?Z.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,lt.__webglTexture,n.TEXTURE0+G)}function k(Z,G){let lt=i.get(Z);if(Z.isRenderTargetTexture===!1&&Z.version>0&&lt.__version!==Z.version){J(lt,Z,G);return}e.bindTexture(n.TEXTURE_3D,lt.__webglTexture,n.TEXTURE0+G)}function V(Z,G){let lt=i.get(Z);if(Z.version>0&&lt.__version!==Z.version){Q(lt,Z,G);return}e.bindTexture(n.TEXTURE_CUBE_MAP,lt.__webglTexture,n.TEXTURE0+G)}let X={[di]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},Y={[sn]:n.NEAREST,[Lf]:n.NEAREST_MIPMAP_NEAREST,[Yr]:n.NEAREST_MIPMAP_LINEAR,[Ge]:n.LINEAR,[Xc]:n.LINEAR_MIPMAP_NEAREST,[bn]:n.LINEAR_MIPMAP_LINEAR},j={[zf]:n.NEVER,[uh]:n.ALWAYS,[Of]:n.LESS,[ta]:n.LEQUAL,[Ff]:n.EQUAL,[lh]:n.GEQUAL,[Bf]:n.GREATER,[kf]:n.NOTEQUAL};function et(Z,G){if(G.type===Vn&&t.has("OES_texture_float_linear")===!1&&(G.magFilter===Ge||G.magFilter===Xc||G.magFilter===Yr||G.magFilter===bn||G.minFilter===Ge||G.minFilter===Xc||G.minFilter===Yr||G.minFilter===bn)&&ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(Z,n.TEXTURE_WRAP_S,X[G.wrapS]),n.texParameteri(Z,n.TEXTURE_WRAP_T,X[G.wrapT]),(Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(Z,n.TEXTURE_WRAP_R,X[G.wrapR]),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,Y[G.magFilter]),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,Y[G.minFilter]),G.compareFunction&&(n.texParameteri(Z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(Z,n.TEXTURE_COMPARE_FUNC,j[G.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(G.magFilter===sn||G.minFilter!==Yr&&G.minFilter!==bn||G.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(G.anisotropy>1||i.get(G).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(Z,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(G.anisotropy,s.getMaxAnisotropy())),i.get(G).__currentAnisotropy=G.anisotropy}}}function ot(Z,G){let lt=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,G.addEventListener("dispose",U),P(G));let It=G.source,_t=p.get(It);_t===void 0&&(_t={},p.set(It,_t));let Lt=w(G);if(Lt!==Z.__cacheKey){_t[Lt]===void 0&&(_t[Lt]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,lt=!0),_t[Lt].usedTimes++;let Nt=_t[Z.__cacheKey];Nt!==void 0&&(_t[Z.__cacheKey].usedTimes--,Nt.usedTimes===0&&C(G)),Z.__cacheKey=Lt,Z.__webglTexture=_t[Lt].texture}return lt}function at(Z,G,lt){return Math.floor(Math.floor(Z/lt)/G)}function dt(Z,G,lt,It){let Lt=Z.updateRanges;if(Lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,G.width,G.height,lt,It,G.data);else{Lt.sort((it,Pt)=>it.start-Pt.start);let Nt=0;for(let it=1;it<Lt.length;it++){let Pt=Lt[Nt],Ct=Lt[it],Bt=Pt.start+Pt.count,Ot=at(Ct.start,G.width,4),kt=at(Pt.start,G.width,4);Ct.start<=Bt+1&&Ot===kt&&at(Ct.start+Ct.count-1,G.width,4)===Ot?Pt.count=Math.max(Pt.count,Ct.start+Ct.count-Pt.start):(++Nt,Lt[Nt]=Ct)}Lt.length=Nt+1;let wt=e.getParameter(n.UNPACK_ROW_LENGTH),At=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,G.width);for(let it=0,Pt=Lt.length;it<Pt;it++){let Ct=Lt[it],Bt=Math.floor(Ct.start/4),Ot=Math.ceil(Ct.count/4),kt=Bt%G.width,te=Math.floor(Bt/G.width),pe=Ot,zt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(n.UNPACK_SKIP_ROWS,te),e.texSubImage2D(n.TEXTURE_2D,0,kt,te,pe,zt,lt,It,G.data)}Z.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,wt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,At),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function J(Z,G,lt){let It=n.TEXTURE_2D;(G.isDataArrayTexture||G.isCompressedArrayTexture)&&(It=n.TEXTURE_2D_ARRAY),G.isData3DTexture&&(It=n.TEXTURE_3D);let _t=ot(Z,G),Lt=G.source;e.bindTexture(It,Z.__webglTexture,n.TEXTURE0+lt);let Nt=i.get(Lt);if(Lt.version!==Nt.__version||_t===!0){if(e.activeTexture(n.TEXTURE0+lt),(typeof ImageBitmap<"u"&&G.image instanceof ImageBitmap)===!1){let zt=Se.getPrimaries(Se.workingColorSpace),ee=G.colorSpace===Qn?null:Se.getPrimaries(G.colorSpace),de=G.colorSpace===Qn||zt===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,G.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}e.pixelStorei(n.UNPACK_ALIGNMENT,G.unpackAlignment);let At=x(G.image,!1,s.maxTextureSize);At=tt(G,At);let Dt=o.convert(G.format,G.colorSpace),it=o.convert(G.type),Pt=_(G.internalFormat,Dt,it,G.normalized,G.colorSpace,G.isVideoTexture);et(It,G);let Ct,Bt=G.mipmaps,Ot=G.isVideoTexture!==!0,kt=Nt.__version===void 0||_t===!0,te=Lt.dataReady,pe=M(G,At);if(G.isDepthTexture)Pt=v(G.format===hs,G.type),kt&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,Pt,At.width,At.height):e.texImage2D(n.TEXTURE_2D,0,Pt,At.width,At.height,0,Dt,it,null));else if(G.isDataTexture)if(Bt.length>0){Ot&&kt&&e.texStorage2D(n.TEXTURE_2D,pe,Pt,Bt[0].width,Bt[0].height);for(let zt=0,ee=Bt.length;zt<ee;zt++)Ct=Bt[zt],Ot?te&&e.texSubImage2D(n.TEXTURE_2D,zt,0,0,Ct.width,Ct.height,Dt,it,Ct.data):e.texImage2D(n.TEXTURE_2D,zt,Pt,Ct.width,Ct.height,0,Dt,it,Ct.data);G.generateMipmaps=!1}else Ot?(kt&&e.texStorage2D(n.TEXTURE_2D,pe,Pt,At.width,At.height),te&&dt(G,At,Dt,it)):e.texImage2D(n.TEXTURE_2D,0,Pt,At.width,At.height,0,Dt,it,At.data);else if(G.isCompressedTexture)if(G.isCompressedArrayTexture){Ot&&kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Pt,Bt[0].width,Bt[0].height,At.depth);for(let zt=0,ee=Bt.length;zt<ee;zt++)if(Ct=Bt[zt],G.format!==on)if(Dt!==null)if(Ot){if(te)if(G.layerUpdates.size>0){let de=vh(Ct.width,Ct.height,G.format,G.type);for(let Xt of G.layerUpdates){let ze=Ct.data.subarray(Xt*de/Ct.data.BYTES_PER_ELEMENT,(Xt+1)*de/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,zt,0,0,Xt,Ct.width,Ct.height,1,Dt,ze)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,zt,0,0,0,Ct.width,Ct.height,At.depth,Dt,Ct.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,zt,Pt,Ct.width,Ct.height,At.depth,0,Ct.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?te&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,zt,0,0,0,Ct.width,Ct.height,At.depth,Dt,it,Ct.data):e.texImage3D(n.TEXTURE_2D_ARRAY,zt,Pt,Ct.width,Ct.height,At.depth,0,Dt,it,Ct.data);G.layerUpdates.size>0&&G.clearLayerUpdates()}else{Ot&&kt&&e.texStorage2D(n.TEXTURE_2D,pe,Pt,Bt[0].width,Bt[0].height);for(let zt=0,ee=Bt.length;zt<ee;zt++)Ct=Bt[zt],G.format!==on?Dt!==null?Ot?te&&e.compressedTexSubImage2D(n.TEXTURE_2D,zt,0,0,Ct.width,Ct.height,Dt,Ct.data):e.compressedTexImage2D(n.TEXTURE_2D,zt,Pt,Ct.width,Ct.height,0,Ct.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?te&&e.texSubImage2D(n.TEXTURE_2D,zt,0,0,Ct.width,Ct.height,Dt,it,Ct.data):e.texImage2D(n.TEXTURE_2D,zt,Pt,Ct.width,Ct.height,0,Dt,it,Ct.data)}else if(G.isDataArrayTexture)if(Ot){if(kt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Pt,At.width,At.height,At.depth),te)if(G.layerUpdates.size>0){let zt=vh(At.width,At.height,G.format,G.type);for(let ee of G.layerUpdates){let de=At.data.subarray(ee*zt/At.data.BYTES_PER_ELEMENT,(ee+1)*zt/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ee,At.width,At.height,1,Dt,it,de)}G.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,Dt,it,At.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Pt,At.width,At.height,At.depth,0,Dt,it,At.data);else if(G.isData3DTexture)Ot?(kt&&e.texStorage3D(n.TEXTURE_3D,pe,Pt,At.width,At.height,At.depth),te&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,Dt,it,At.data)):e.texImage3D(n.TEXTURE_3D,0,Pt,At.width,At.height,At.depth,0,Dt,it,At.data);else if(G.isFramebufferTexture){if(kt)if(Ot)e.texStorage2D(n.TEXTURE_2D,pe,Pt,At.width,At.height);else{let zt=At.width,ee=At.height;for(let de=0;de<pe;de++)e.texImage2D(n.TEXTURE_2D,de,Pt,zt,ee,0,Dt,it,null),zt>>=1,ee>>=1}}else if(G.isHTMLTexture){if("texElementImage2D"in n){let zt=n.canvas;if(zt.hasAttribute("layoutsubtree")||zt.setAttribute("layoutsubtree","true"),At.parentNode!==zt){zt.appendChild(At),d.add(G),zt.onpaint=ee=>{let de=ee.changedElements;for(let Xt of d)de.includes(Xt.image)&&(Xt.needsUpdate=!0)},zt.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,At);else{let de=n.RGBA,Xt=n.RGBA,ze=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,de,Xt,ze,At)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Bt.length>0){if(Ot&&kt){let zt=vt(Bt[0]);e.texStorage2D(n.TEXTURE_2D,pe,Pt,zt.width,zt.height)}for(let zt=0,ee=Bt.length;zt<ee;zt++)Ct=Bt[zt],Ot?te&&e.texSubImage2D(n.TEXTURE_2D,zt,0,0,Dt,it,Ct):e.texImage2D(n.TEXTURE_2D,zt,Pt,Dt,it,Ct);G.generateMipmaps=!1}else if(Ot){if(kt){let zt=vt(At);e.texStorage2D(n.TEXTURE_2D,pe,Pt,zt.width,zt.height)}te&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,it,At)}else e.texImage2D(n.TEXTURE_2D,0,Pt,Dt,it,At);E(G)&&G.mipmapsAutoUpdate===!0&&S(It),Nt.__version=Lt.version,G.onUpdate&&G.onUpdate(G)}Z.__version=G.version}function Q(Z,G,lt){if(G.image.length!==6)return;let It=ot(Z,G),_t=G.source;e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+lt);let Lt=i.get(_t);if(_t.version!==Lt.__version||It===!0){e.activeTexture(n.TEXTURE0+lt);let Nt=Se.getPrimaries(Se.workingColorSpace),wt=G.colorSpace===Qn?null:Se.getPrimaries(G.colorSpace),At=G.colorSpace===Qn||Nt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,G.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,G.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Dt=G.isCompressedTexture||G.image[0].isCompressedTexture,it=G.image[0]&&G.image[0].isDataTexture,Pt=[];for(let Xt=0;Xt<6;Xt++)!Dt&&!it?Pt[Xt]=x(G.image[Xt],!0,s.maxCubemapSize):Pt[Xt]=it?G.image[Xt].image:G.image[Xt],Pt[Xt]=tt(G,Pt[Xt]);let Ct=Pt[0],Bt=o.convert(G.format,G.colorSpace),Ot=o.convert(G.type),kt=_(G.internalFormat,Bt,Ot,G.normalized,G.colorSpace),te=G.isVideoTexture!==!0,pe=Lt.__version===void 0||It===!0,zt=_t.dataReady,ee=M(G,Ct);et(n.TEXTURE_CUBE_MAP,G);let de;if(G.isDepthTexture){if(kt=v(G.format===hs,G.type),pe)if(te)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,kt,Ct.width,Ct.height);else for(let Xt=0;Xt<6;Xt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,kt,Ct.width,Ct.height,0,Bt,Ot,null)}else if(Dt){te&&pe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,kt,Ct.width,Ct.height);for(let Xt=0;Xt<6;Xt++){de=Pt[Xt].mipmaps;for(let ze=0;ze<de.length;ze++){let dn=de[ze];G.format!==on?Bt!==null?te?zt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ze,0,0,dn.width,dn.height,Bt,dn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ze,kt,dn.width,dn.height,0,dn.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ze,0,0,dn.width,dn.height,Bt,Ot,dn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ze,kt,dn.width,dn.height,0,Bt,Ot,dn.data)}}}else{if(de=G.mipmaps,te&&pe){de.length>0&&ee++;let Xt=vt(Pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ee,kt,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(it){te?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Pt[Xt].width,Pt[Xt].height,Bt,Ot,Pt[Xt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,kt,Pt[Xt].width,Pt[Xt].height,0,Bt,Ot,Pt[Xt].data);for(let ze=0;ze<de.length;ze++){let ys=de[ze].image[Xt].image;te?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ze+1,0,0,ys.width,ys.height,Bt,Ot,ys.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ze+1,kt,ys.width,ys.height,0,Bt,Ot,ys.data)}}else{te?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Bt,Ot,Pt[Xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,kt,Bt,Ot,Pt[Xt]);for(let ze=0;ze<de.length;ze++){let dn=de[ze];te?zt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ze+1,0,0,Bt,Ot,dn.image[Xt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,ze+1,kt,Bt,Ot,dn.image[Xt])}}}E(G)&&G.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Lt.__version=_t.version,G.onUpdate&&G.onUpdate(G)}Z.__version=G.version}function st(Z,G,lt,It,_t,Lt){let Nt=o.convert(lt.format,lt.colorSpace),wt=o.convert(lt.type),At=_(lt.internalFormat,Nt,wt,lt.normalized,lt.colorSpace),Dt=i.get(G),it=i.get(lt);if(it.__renderTarget=G,!Dt.__hasExternalTextures){let Pt=Math.max(1,G.width>>Lt),Ct=Math.max(1,G.height>>Lt);_t===n.TEXTURE_3D||_t===n.TEXTURE_2D_ARRAY?e.texImage3D(_t,Lt,At,Pt,Ct,G.depth,0,Nt,wt,null):e.texImage2D(_t,Lt,At,Pt,Ct,0,Nt,wt,null)}e.bindFramebuffer(n.FRAMEBUFFER,Z),pt(G)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,It,_t,it.__webglTexture,0,St(G)):(_t===n.TEXTURE_2D||_t>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,It,_t,it.__webglTexture,Lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(Z,G,lt){if(n.bindRenderbuffer(n.RENDERBUFFER,Z),G.depthBuffer){let It=G.depthTexture,_t=It&&It.isDepthTexture?It.type:null,Lt=v(G.stencilBuffer,_t),Nt=G.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pt(G)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(G),Lt,G.width,G.height):lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(G),Lt,G.width,G.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,G.width,G.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,Z)}else{let It=G.textures;for(let _t=0;_t<It.length;_t++){let Lt=It[_t],Nt=o.convert(Lt.format,Lt.colorSpace),wt=o.convert(Lt.type),At=_(Lt.internalFormat,Nt,wt,Lt.normalized,Lt.colorSpace);pt(G)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,St(G),At,G.width,G.height):lt?n.renderbufferStorageMultisample(n.RENDERBUFFER,St(G),At,G.width,G.height):n.renderbufferStorage(n.RENDERBUFFER,At,G.width,G.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ht(Z,G,lt){let It=G.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,Z),!(G.depthTexture&&G.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _t=i.get(G.depthTexture);_t.__renderTarget=G;let Lt=It?G.depthTexture.image[0]:G.depthTexture.image;(!_t.__webglTexture||Lt.width!==G.width||Lt.height!==G.height)&&(Lt.width=G.width,Lt.height=G.height,G.depthTexture.needsUpdate=!0),It?V(G.depthTexture,0):D(G.depthTexture,0);let Nt=_t.__webglTexture,wt=St(G),At=It?n.TEXTURE_CUBE_MAP_POSITIVE_X+lt:n.TEXTURE_2D,Dt=G.depthTexture.format===hs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(G.depthTexture.format===cs)pt(G)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,At,Nt,0,wt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,At,Nt,0);else if(G.depthTexture.format===hs)pt(G)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,At,Nt,0,wt):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,At,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(Z){let G=i.get(Z),lt=Z.isWebGLCubeRenderTarget===!0;if(G.__boundDepthTexture!==Z.depthTexture){let It=Z.depthTexture;if(G.__depthDisposeCallback&&G.__depthDisposeCallback(),It){let _t=()=>{delete G.__boundDepthTexture,delete G.__depthDisposeCallback,It.removeEventListener("dispose",_t)};It.addEventListener("dispose",_t),G.__depthDisposeCallback=_t}G.__boundDepthTexture=It}if(Z.depthTexture&&!G.__autoAllocateDepthBuffer)if(lt)for(let It=0;It<6;It++)ht(G.__webglFramebuffer[It],Z,It);else Z.texture.mipmaps.length>0?ht(G.__webglFramebuffer[0],Z,0):ht(G.__webglFramebuffer,Z,0);else if(lt){G.__webglDepthbuffer=[];for(let It=0;It<6;It++)if(e.bindFramebuffer(n.FRAMEBUFFER,G.__webglFramebuffer[It]),G.__webglDepthbuffer[It]===void 0)G.__webglDepthbuffer[It]=n.createRenderbuffer(),ct(G.__webglDepthbuffer[It],Z,!1);else{let _t=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=G.__webglDepthbuffer[It];n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,Lt)}}else if(Z.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,G.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,G.__webglFramebuffer),G.__webglDepthbuffer===void 0)G.__webglDepthbuffer=n.createRenderbuffer(),ct(G.__webglDepthbuffer,Z,!1);else{let _t=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=G.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,_t,n.RENDERBUFFER,Lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(Z,G,lt){let It=i.get(Z);G!==void 0&&st(It.__webglFramebuffer,Z,Z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),lt!==void 0&&yt(Z)}function rt(Z){let G=Z.texture,lt=i.get(Z),It=i.get(G);Z.addEventListener("dispose",F),P(Z);let _t=Z.textures,Lt=Z.isWebGLCubeRenderTarget===!0,Nt=_t.length>1;if(Nt||(It.__webglTexture===void 0&&(It.__webglTexture=n.createTexture()),It.__version=G.version,r.memory.textures++),Lt){lt.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(G.mipmaps.length>0){lt.__webglFramebuffer[wt]=[];for(let At=0;At<G.mipmaps.length;At++)lt.__webglFramebuffer[wt][At]=n.createFramebuffer()}else lt.__webglFramebuffer[wt]=n.createFramebuffer()}else{if(G.mipmaps.length>0){lt.__webglFramebuffer=[];for(let wt=0;wt<G.mipmaps.length;wt++)lt.__webglFramebuffer[wt]=n.createFramebuffer()}else lt.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let wt=0,At=_t.length;wt<At;wt++){let Dt=i.get(_t[wt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),r.memory.textures++)}if(Z.samples>0&&pt(Z)===!1){lt.__webglMultisampledFramebuffer=n.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let wt=0;wt<_t.length;wt++){let At=_t[wt];lt.__webglColorRenderbuffer[wt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,lt.__webglColorRenderbuffer[wt]);let Dt=o.convert(At.format,At.colorSpace),it=o.convert(At.type),Pt=_(At.internalFormat,Dt,it,At.normalized,At.colorSpace,Z.isXRRenderTarget===!0),Ct=St(Z);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,Pt,Z.width,Z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,lt.__webglColorRenderbuffer[wt])}n.bindRenderbuffer(n.RENDERBUFFER,null),Z.depthBuffer&&(lt.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(lt.__webglDepthRenderbuffer,Z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(n.TEXTURE_CUBE_MAP,It.__webglTexture),et(n.TEXTURE_CUBE_MAP,G);for(let wt=0;wt<6;wt++)if(G.mipmaps.length>0)for(let At=0;At<G.mipmaps.length;At++)st(lt.__webglFramebuffer[wt][At],Z,G,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,At);else st(lt.__webglFramebuffer[wt],Z,G,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);E(G)?S(n.TEXTURE_CUBE_MAP):G.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,G.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let wt=0,At=_t.length;wt<At;wt++){let Dt=_t[wt],it=i.get(Dt),Pt=n.TEXTURE_2D;(Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(Pt=Z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Pt,it.__webglTexture),et(Pt,Dt),st(lt.__webglFramebuffer,Z,Dt,n.COLOR_ATTACHMENT0+wt,Pt,0),E(Dt)&&S(Pt)}e.unbindTexture()}else{let wt=n.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(wt=Z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(wt,It.__webglTexture),et(wt,G),G.mipmaps.length>0)for(let At=0;At<G.mipmaps.length;At++)st(lt.__webglFramebuffer[At],Z,G,n.COLOR_ATTACHMENT0,wt,At);else st(lt.__webglFramebuffer,Z,G,n.COLOR_ATTACHMENT0,wt,0);E(G)?S(wt):G.mipmaps.length>0&&n.texParameteri(wt,n.TEXTURE_MAX_LEVEL,G.mipmaps.length-1),e.unbindTexture()}Z.depthBuffer&&yt(Z)}function K(Z){let G=Z.textures;for(let lt=0,It=G.length;lt<It;lt++){let _t=G[lt];if(E(_t)&&_t.mipmapsAutoUpdate===!0){let Lt=T(Z),Nt=i.get(_t).__webglTexture;e.bindTexture(Lt,Nt),S(Lt),e.unbindTexture()}}}let Mt=[];function gt(Z){if(Z.samples>0){if(pt(Z)===!1){let G=Z.textures,lt=Z.width,It=Z.height,_t=n.COLOR_BUFFER_BIT,Lt=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(Z),wt=G.length>1;if(wt)for(let Dt=0;Dt<G.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),Z.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Dt=0;Dt<G.length;Dt++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(_t|=n.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(_t|=n.STENCIL_BUFFER_BIT)),wt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let it=i.get(G[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,it,0)}n.blitFramebuffer(0,0,lt,It,0,0,lt,It,_t,n.NEAREST),l===!0&&(Mt.length=0,Mt.push(n.COLOR_ATTACHMENT0+Dt),Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&Mt.push(Lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),wt)for(let Dt=0;Dt<G.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Dt]);let it=i.get(G[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,it,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.storeMultisampledDepthBuffer===!1&&l){let G=Z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[G])}}}function St(Z){return Math.min(s.maxSamples,Z.samples)}function pt(Z){let G=i.get(Z);return Z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&G.__useRenderToTexture!==!1}function Et(Z){let G=r.render.frame;u.get(Z)!==G&&(u.set(Z,G),Z.update())}function tt(Z,G){let lt=Z.colorSpace,It=Z.format,_t=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||lt!==Lr&&lt!==Qn&&(Se.getTransfer(lt)===De?(It!==on||_t!==Ze)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",lt)),G}function vt(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(c.width=Z.naturalWidth||Z.width,c.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(c.width=Z.displayWidth,c.height=Z.displayHeight):(c.width=Z.width,c.height=Z.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=A,this.getTextureUnits=b,this.setTextureUnits=I,this.setTexture2D=D,this.setTexture2DArray=q,this.setTexture3D=k,this.setTextureCube=V,this.rebindTextures=xt,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=st,this.useMultisampledRTT=pt,this.dispose=z}function Ey(n,t){function e(i,s=Qn){let o,r=Se.getTransfer(s);if(i===Ze)return n.UNSIGNED_BYTE;if(i===Yc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===oh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===nh)return n.BYTE;if(i===ih)return n.SHORT;if(i===$o)return n.UNSIGNED_SHORT;if(i===qc)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===Vn)return n.FLOAT;if(i===Ii)return n.HALF_FLOAT;if(i===rh)return n.ALPHA;if(i===ah)return n.RGB;if(i===on)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===hs)return n.DEPTH_STENCIL;if(i===Ko)return n.RED;if(i===$c)return n.RED_INTEGER;if(i===Ds)return n.RG;if(i===Kc)return n.RG_INTEGER;if(i===Jc)return n.RGBA_INTEGER;if(i===Zr||i===$r||i===Kr||i===Jr)if(r===De)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Zr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$r)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Kr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Jr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Zr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$r)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Kr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Jr)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jc||i===Qc||i===tl||i===el)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===jc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nl||i===il||i===sl||i===ol||i===rl||i===jr||i===al)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(i===nl||i===il)return r===De?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===sl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===ol)return o.COMPRESSED_R11_EAC;if(i===rl)return o.COMPRESSED_SIGNED_R11_EAC;if(i===jr)return o.COMPRESSED_RG11_EAC;if(i===al)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cl||i===ll||i===ul||i===hl||i===fl||i===dl||i===pl||i===ml||i===gl||i===xl||i===vl||i===yl||i===_l||i===Ml)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(i===cl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ll)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yl)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===_l)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return r===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bl||i===Sl||i===El)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(i===bl)return r===De?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===wl||i===Qr||i===Al)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(i===Tl)return o.COMPRESSED_RED_RGTC1_EXT;if(i===wl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wy=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new gn({vertexShader:Ty,fragmentShader:wy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new us(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends Ui{constructor(t,e){super();let i=this,s=null,o=1,r=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,p=null,g=null,y=typeof XRWebGLBinding<"u",m=new Ah,f={},x=e.getContextAttributes(),E=null,S=null,T=[],_=[],v=new me,M=null,P=null,R=new Un;R.viewport=new Re;let U=new Un;U.viewport=new Re;let F=[R,U],W=new Vc,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let D=T[w];return D===void 0&&(D=new Vo,T[w]=D),D.getTargetRaySpace()},this.getControllerGrip=function(w){let D=T[w];return D===void 0&&(D=new Vo,T[w]=D),D.getGripSpace()},this.getHand=function(w){let D=T[w];return D===void 0&&(D=new Vo,T[w]=D),D.getHandSpace()};function L(w){let D=_.indexOf(w.inputSource);if(D===-1)return;let q=T[D];q!==void 0&&(q.update(w.inputSource,w.frame,c||r),q.dispatchEvent({type:w.type,data:w.inputSource}))}function C(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",B);for(let w=0;w<T.length;w++){let D=_[w];D!==null&&(_[w]=null,T[w].disconnect(D))}O=null,z=null,m.reset();for(let w in f)delete f[w];if(t.setRenderTarget(E),p=null,h=null,d=null,s=null,S=null,H.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),P!==null){let w=P.camera;w.fov=P.fov,w.zoom=P.zoom,w.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){o=w,i.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){a=w,i.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(w){c=w},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(w){if(s=w,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",C),s.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,k=null,V=null;x.depth&&(V=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=x.stencil?hs:cs,k=x.stencil?ao:jn);let X={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:o};d=this.getBinding(),h=d.createProjectionLayer(X),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new _n(h.textureWidth,h.textureHeight,{format:on,type:Ze,depthTexture:new Ci(h.textureWidth,h.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new _n(p.framebufferWidth,p.framebufferHeight,{format:on,type:Ze,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),H.setContext(s),H.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B(w){for(let D=0;D<w.removed.length;D++){let q=w.removed[D],k=_.indexOf(q);k>=0&&(_[k]=null,T[k].disconnect(q))}for(let D=0;D<w.added.length;D++){let q=w.added[D],k=_.indexOf(q);if(k===-1){for(let X=0;X<T.length;X++)if(X>=_.length){_.push(q),k=X;break}else if(_[X]===null){_[X]=q,k=X;break}if(k===-1)break}let V=T[k];V&&V.connect(q)}}function N(w,D){D===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(D.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(s===null)return;let D=w.near,q=w.far;m.texture!==null&&(m.depthNear>0&&(D=m.depthNear),m.depthFar>0&&(q=m.depthFar)),W.near=U.near=R.near=D,W.far=U.far=R.far=q,(O!==W.near||z!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),O=W.near,z=W.far),W.layers.mask=w.layers.mask|6,R.layers.mask=W.layers.mask&-5,U.layers.mask=W.layers.mask&-3;let k=w.parent,V=W.cameras;N(W,k);for(let X=0;X<V.length;X++)N(V[X],k);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&w.isPerspectiveCamera&&(P={camera:w,fov:w.fov,zoom:w.zoom}),A(w,W,k)};function A(w,D,q){q===null?w.matrix.copy(D.matrixWorld):(w.matrix.copy(q.matrixWorld),w.matrix.invert(),w.matrix.multiply(D.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(D.projectionMatrix),w.projectionMatrixInverse.copy(D.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=ko*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(w){l=w,h!==null&&(h.fixedFoveation=w),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=w)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(w){return f[w]};let b=null;function I(w,D){if(u=D.getViewerPose(c||r),g=D,u!==null){let q=u.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let k=!1;q.length!==W.cameras.length&&(W.cameras.length=0,k=!0);for(let j=0;j<q.length;j++){let et=q[j],ot=null;if(p!==null)ot=p.getViewport(et);else{let dt=d.getViewSubImage(h,et);ot=dt.viewport,j===0&&(t.setRenderTargetTextures(S,dt.colorTexture,dt.depthStencilTexture),t.setRenderTarget(S))}let at=F[j];at===void 0&&(at=new Un,at.layers.enable(j),at.viewport=new Re,F[j]=at),at.matrix.fromArray(et.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(et.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(ot.x,ot.y,ot.width,ot.height),j===0&&(W.matrix.copy(at.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),k===!0&&W.cameras.push(at)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let j=d.getDepthInformation(q[0]);j&&j.isValid&&j.texture&&m.init(j,s.renderState)}if(V&&V.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let j=0;j<q.length;j++){let et=q[j].camera;if(et){let ot=f[et];ot||(ot=new kr,f[et]=ot);let at=d.getCameraImage(et);ot.sourceTexture=at}}}}for(let q=0;q<T.length;q++){let k=_[q],V=T[q];k!==null&&V!==void 0&&V.update(k,D,c||r)}b&&b(w,D),D.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:D}),g=null}let H=new yd;H.setAnimationLoop(I),this.setAnimationLoop=function(w){b=w},this.dispose=function(){}}},Ay=new oe,Cd=new re;Cd.set(-1,0,0,0,1,0,0,0,1);function Ry(n,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,mh(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,x,E,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?o(m,f):f.isMeshLambertMaterial?(o(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(o(m,f),d(m,f)):f.isMeshPhongMaterial?(o(m,f),u(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(o(m,f),h(m,f),f.isMeshPhysicalMaterial&&p(m,f,S)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),y(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,x,E):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Mn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Mn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let x=t.get(f),E=x.envMap,S=x.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Cd),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,x,E){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*x,m.scale.value=E*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function d(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function h(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,x){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Mn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function y(m,f){let x=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cy(n,t,e,i){let s={},o={};function r(x,E){let S=E.program;i.uniformBlockBinding(x,S,s[x.id])}function a(x,E){let S=s[x.id];S===void 0&&(g(x),S=l(x),s[x.id]=S,x.addEventListener("dispose",m));let T=E.program;i.updateUBOMapping(x,T);let _=t.render.frame;o[x.id]!==_&&(c(x),o[x.id]=_)}function l(x){let E=n.createBuffer(),S=x.__size,T=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,T),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],S=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let _=0,v=S.length;_<v;_++){let M=S[_];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)u(M[P],_,P,T);else u(M,_,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,E,S,T){if(h(x,E,S,T)===!0){let _=x.__offset,v=x.value;if(Array.isArray(v)){let M=0;for(let P=0;P<v.length;P++){let R=v[P],U=y(R,!0);d(R,x.__data,M),M+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,x.__data)}}function d(x,E,S){typeof x=="number"||typeof x=="boolean"?E[S]=x:x.isMatrix3?(E[S]=x.elements[0],E[S+1]=x.elements[1],E[S+2]=x.elements[2],E[S+3]=0,E[S+4]=x.elements[3],E[S+5]=x.elements[4],E[S+6]=x.elements[5],E[S+7]=0,E[S+8]=x.elements[6],E[S+9]=x.elements[7],E[S+10]=x.elements[8],E[S+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-S),S):x.toArray(E,S)}function h(x,E,S,T){let _=x.value,v=E+"_"+S;if(Array.isArray(_)){T[v]===void 0&&(T[v]=[]);let M=T[v],P=!1;for(let R=0;R<_.length;R++)p(_[R],M,R)===!0&&(P=!0);return P}return p(_,T,v)}function p(x,E,S){if(E[S]===void 0)return typeof x=="number"||typeof x=="boolean"?E[S]=x:ArrayBuffer.isView(x)?E[S]=x.slice():E[S]=x.clone(),!0;{let T=E[S];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return E[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function g(x){let E=x.uniforms,S=0,T=16;for(let v=0,M=E.length;v<M;v++){let P=Array.isArray(E[v])?E[v]:[E[v]];for(let R=0,U=P.length;R<U;R++){let F=P[R],W=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(E[v])||Array.isArray(F.value),z=S;for(let C=0,B=W.length;C<B;C++){let N=W[C],A=y(N,O),b=S%T,I=b%A.boundary,H=b+I;S+=I,H!==0&&T-H<A.storage&&(S+=T-H),C===0&&(z=S),S+=A.storage}let L=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new L((S-z)/Float32Array.BYTES_PER_ELEMENT),F.__offset=z}}let _=S%T;return _>0&&(S+=T-_),x.__size=S,x.__cache={},this}function y(x,E){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=16,S.storage=48):x.isMatrix4?(S.boundary=16,S.storage=64):x.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(x){let E=x.target;E.removeEventListener("dispose",m),n.deleteBuffer(s[E.id]),delete s[E.id],delete o[E.id]}function f(){for(let x in s)n.deleteBuffer(s[x]);s={},o={}}return{bind:r,update:a,dispose:f}}var Iy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fi=null;function Py(){return Fi===null&&(Fi=new Ri(Iy,16,16,Ds,Ii),Fi.name="DFG_LUT",Fi.minFilter=Ge,Fi.magFilter=Ge,Fi.wrapS=hi,Fi.wrapT=hi,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}var Pl=class{constructor(t={}){let{canvas:e=Vf(),context:i=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Ze}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;let y=p,m=new Set([Jc,Kc,$c]),f=new Set([Ze,jn,$o,ao,Yc,Zc]),x=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},T=null,_=null,v=[],M=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,F=null,W=null,O=null,z=null;this._outputColorSpace=tn;let L=0,C=0,B=null,N=-1,A=null,b=new Re,I=new Re,H=null,w=new fe(0),D=0,q=e.width,k=e.height,V=1,X=null,Y=null,j=new Re(0,0,q,k),et=new Re(0,0,q,k),ot=!1,at=new io,dt=new Sc,J=!1,Q=!1,st=new oe,ct=new nt,ht=new Re,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function rt(){return B===null?V:1}let K=i;function Mt($,ft){return e.getContext($,ft)}let gt,St,pt,Et,tt,vt,Z,G,lt,It,_t,Lt,Nt,wt,At,Dt,it,Pt,Ct,Bt,Ot,kt,te;try{let $={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ee,!1),e.addEventListener("webglcontextrestored",de,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),K===null){let ft="webgl2";if(K=Mt(ft,$),K===null)throw Mt(ft)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch($){throw e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),ce("WebGLRenderer: "+$.message),$}function pe(){gt=new Vv(K),gt.init(),Ot=new Ey(K,gt),St=new Pv(K,gt,t,Ot),pt=new by(K,gt),St.reversedDepthBuffer&&h&&pt.buffers.depth.setReversed(!0),W=K.createFramebuffer(),O=K.createFramebuffer(),z=K.createFramebuffer(),Et=new Xv(K),tt=new cy,vt=new Sy(K,gt,pt,tt,St,Ot,Et),Z=new Hv(R),G=new Y1(K),kt=new Cv(K,G),lt=new Gv(K,G,Et,kt),It=new Yv(K,lt,G,kt,Et),Pt=new qv(K,St,vt),At=new Lv(tt),_t=new ay(R,Z,gt,St,kt,At),Lt=new Ry(R,tt),Nt=new uy,wt=new gy(gt),it=new Rv(R,Z,pt,It,g,l),Dt=new My(R,It,St),te=new Cy(K,Et,St,pt),Ct=new Iv(K,gt,Et),Bt=new Wv(K,gt,Et),Et.programs=_t.programs,R.capabilities=St,R.extensions=gt,R.properties=tt,R.renderLists=Nt,R.shadowMap=Dt,R.state=pt,R.info=Et}y!==Ze&&(P=new $v(y,e.width,e.height,a,s,o));let zt=new Rh(R,K);this.xr=zt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let $=gt.get("WEBGL_lose_context");$&&$.loseContext()},this.forceContextRestore=function(){let $=gt.get("WEBGL_lose_context");$&&$.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function($){$!==void 0&&(V=$,this.setSize(q,k,!1))},this.getSize=function($){return $.set(q,k)},this.setSize=function($,ft,Rt=!0){if(zt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}q=$,k=ft,e.width=Math.floor($*V),e.height=Math.floor(ft*V),Rt===!0&&(e.style.width=$+"px",e.style.height=ft+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,$,ft)},this.getDrawingBufferSize=function($){return $.set(q*V,k*V).floor()},this.setDrawingBufferSize=function($,ft,Rt){q=$,k=ft,V=Rt,e.width=Math.floor($*Rt),e.height=Math.floor(ft*Rt),this.setViewport(0,0,$,ft)},this.setEffects=function($){if(y===Ze){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if($){for(let ft=0;ft<$.length;ft++)if($[ft].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects($||[])},this.getCurrentViewport=function($){return $.copy(b)},this.getViewport=function($){return $.copy(j)},this.setViewport=function($,ft,Rt,bt){$.isVector4?j.set($.x,$.y,$.z,$.w):j.set($,ft,Rt,bt),pt.viewport(b.copy(j).multiplyScalar(rt()).round())},this.getScissor=function($){return $.copy(et)},this.setScissor=function($,ft,Rt,bt){$.isVector4?et.set($.x,$.y,$.z,$.w):et.set($,ft,Rt,bt),pt.scissor(I.copy(et).multiplyScalar(rt()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function($){pt.setScissorTest(ot=$)},this.setOpaqueSort=function($){X=$},this.setTransparentSort=function($){Y=$},this.getClearColor=function($){return $.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function($=!0,ft=!0,Rt=!0){let bt=0;if($){let Tt=!1;if(B!==null){let Vt=B.texture.format;Tt=m.has(Vt)}if(Tt){let Vt=B.texture.type,$t=f.has(Vt),Ht=it.getClearColor(),Yt=it.getClearAlpha(),jt=Ht.r,he=Ht.g,Me=Ht.b;$t?(x[0]=jt,x[1]=he,x[2]=Me,x[3]=Yt,K.clearBufferuiv(K.COLOR,0,x)):(E[0]=jt,E[1]=he,E[2]=Me,E[3]=Yt,K.clearBufferiv(K.COLOR,0,E))}else bt|=K.COLOR_BUFFER_BIT}ft&&(bt|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Rt&&(bt|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),bt!==0&&K.clear(bt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function($){$.setRenderer(this),F=$},this.dispose=function(){e.removeEventListener("webglcontextlost",ee,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),it.dispose(),Nt.dispose(),wt.dispose(),vt.dispose(),tt.dispose(),Z.dispose(),It.dispose(),lt.dispose(),kt.dispose(),te.dispose(),_t.dispose(),zt.dispose(),zt.removeEventListener("sessionstart",E0),zt.removeEventListener("sessionend",T0),Ys.stop()};function ee($){$.preventDefault(),hh("WebGLRenderer: Context Lost."),U=!0}function de(){hh("WebGLRenderer: Context Restored."),U=!1;let $=Et.autoReset,ft=Dt.enabled,Rt=Dt.autoUpdate,bt=Dt.needsUpdate,Tt=Dt.type;pe(),Et.autoReset=$,Dt.enabled=ft,Dt.autoUpdate=Rt,Dt.needsUpdate=bt,Dt.type=Tt}function Xt($){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",$.statusMessage)}function ze($){let ft=$.target;ft.removeEventListener("dispose",ze),dn(ft)}function dn($){ys($),tt.remove($)}function ys($){let ft=tt.get($).programs;ft!==void 0&&(ft.forEach(function(Rt){_t.releaseProgram(Rt)}),$.isShaderMaterial&&_t.releaseShaderCache($))}this.renderBufferDirect=function($,ft,Rt,bt,Tt,Vt){ft===null&&(ft=yt);let $t=Tt.isMesh&&Tt.matrixWorld.determinantAffine()<0,Ht=Ym($,ft,Rt,bt,Tt);pt.setMaterial(bt,$t);let Yt=Rt.index,jt=1;if(bt.wireframe===!0){if(Yt=lt.getWireframeAttribute(Rt),Yt===void 0)return;jt=2}let he=Rt.drawRange,Me=Rt.attributes.position,Kt=he.start*jt,be=(he.start+he.count)*jt;Vt!==null&&(Kt=Math.max(Kt,Vt.start*jt),be=Math.min(be,(Vt.start+Vt.count)*jt)),Yt!==null?(Kt=Math.max(Kt,0),be=Math.min(be,Yt.count)):Me!=null&&(Kt=Math.max(Kt,0),be=Math.min(be,Me.count));let en=be-Kt;if(en<0||en===1/0)return;kt.setup(Tt,bt,Ht,Rt,Yt);let Be,Fe=Ct;if(Yt!==null&&(Be=G.get(Yt),Fe=Bt,Fe.setIndex(Be)),Tt.isMesh)bt.wireframe===!0?(pt.setLineWidth(bt.wireframeLinewidth*rt()),Fe.setMode(K.LINES)):Fe.setMode(K.TRIANGLES);else if(Tt.isLine){let Tn=bt.linewidth;Tn===void 0&&(Tn=1),pt.setLineWidth(Tn*rt()),Tt.isLineSegments?Fe.setMode(K.LINES):Tt.isLineLoop?Fe.setMode(K.LINE_LOOP):Fe.setMode(K.LINE_STRIP)}else Tt.isPoints?Fe.setMode(K.POINTS):Tt.isSprite&&Fe.setMode(K.TRIANGLES);if(Tt.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Fe.renderMultiDraw(Tt._multiDrawStarts,Tt._multiDrawCounts,Tt._multiDrawCount);else{let Tn=Tt._multiDrawStarts,Jt=Tt._multiDrawCounts,Dn=Tt._multiDrawCount,Ne=Yt?G.get(Yt).bytesPerElement:1,Zs=tt.get(bt).currentProgram.getUniforms();for(let wn=0;wn<Dn;wn++)Zs.setValue(K,"_gl_DrawID",wn),Fe.render(Tn[wn]/Ne,Jt[wn])}else if(Tt.isInstancedMesh)Fe.renderInstances(Kt,en,Tt.count);else if(Rt.isInstancedBufferGeometry){let Tn=Rt._maxInstanceCount!==void 0?Rt._maxInstanceCount:1/0,Jt=Math.min(Rt.instanceCount,Tn);Fe.renderInstances(Kt,en,Jt)}else Fe.render(Kt,en)};function S0($,ft,Rt,bt){F!==null&&$.isNodeMaterial&&F.setObject(bt,$),J===!0&&At.setState($,Rt,!1),$.transparent===!0&&$.side===Oe&&$.forceSinglePass===!1?($.side=Mn,$.needsUpdate=!0,_r($,ft,bt),$.side=Ns,$.needsUpdate=!0,_r($,ft,bt),$.side=Oe):_r($,ft,bt)}this.compile=function($,ft,Rt=null){Rt===null&&(Rt=$),F!==null&&F.renderStart($,ft,Rt),_=wt.get(Rt),_.init(ft),M.push(_),Rt.traverseVisible(function(Tt){Tt.isLight&&Tt.layers.test(ft.layers)&&(_.pushLight(Tt),Tt.castShadow&&_.pushShadow(Tt))}),$!==Rt&&$.traverseVisible(function(Tt){Tt.isLight&&Tt.layers.test(ft.layers)&&(_.pushLight(Tt),Tt.castShadow&&_.pushShadow(Tt))}),_.setupLights(),F!==null&&F.updateLights(_.state.lightsArray),Q=this.localClippingEnabled,J=At.init(this.clippingPlanes,Q),J===!0&&At.setGlobalState(this.clippingPlanes,ft),F!==null&&Dt.render(_.state.shadowsArray,Rt,ft);let bt=new Set;return $.traverse(function(Tt){if(!(Tt.isMesh||Tt.isPoints||Tt.isLine||Tt.isSprite))return;let Vt=Tt.material;if(Vt)if(Array.isArray(Vt))for(let $t=0;$t<Vt.length;$t++){let Ht=Vt[$t];S0(Ht,Rt,ft,Tt),bt.add(Ht)}else S0(Vt,Rt,ft,Tt),bt.add(Vt)}),_=M.pop(),F!==null&&F.renderEnd(),bt},this.compileAsync=function($,ft,Rt=null){let bt=this.compile($,ft,Rt);return new Promise(Tt=>{function Vt(){if(bt.forEach(function($t){let Yt=tt.get($t).currentProgram;(Yt===void 0||Yt.isReady())&&bt.delete($t)}),bt.size===0){Tt($);return}setTimeout(Vt,10)}gt.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let mu=null;function Xm($){mu&&mu($)}function E0(){Ys.stop()}function T0(){Ys.start()}let Ys=new yd;Ys.setAnimationLoop(Xm),typeof self<"u"&&Ys.setContext(self),this.setAnimationLoop=function($){mu=$,zt.setAnimationLoop($),$===null?Ys.stop():Ys.start()},zt.addEventListener("sessionstart",E0),zt.addEventListener("sessionend",T0),this.render=function($,ft){if(ft!==void 0&&ft.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart($,ft);let Rt=zt.enabled===!0&&zt.isPresenting===!0,bt=P!==null&&(B===null||Rt)&&P.begin(R,B);if($.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ft.parent===null&&ft.matrixWorldAutoUpdate===!0&&ft.updateMatrixWorld(),zt.enabled===!0&&zt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(zt.cameraAutoUpdate===!0&&zt.updateCamera(ft),ft=zt.getCamera()),$.isScene===!0&&$.onBeforeRender(R,$,ft,B),_=wt.get($,M.length),_.init(ft),_.state.textureUnits=vt.getTextureUnits(),M.push(_),st.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),ft.isArrayCamera?dt.setFromArrayCamera(ft):at.setFromProjectionMatrix(st,fi,ft.reversedDepth),Q=this.localClippingEnabled,J=At.init(this.clippingPlanes,Q),T=Nt.get($,v.length),T.init(),v.push(T),this.info.render.frame++,zt.enabled===!0&&zt.isPresenting===!0){let $t=R.xr.getDepthSensingMesh();$t!==null&&gu($t,ft,-1/0,R.sortObjects)}gu($,ft,0,R.sortObjects),T.finish(),F!==null&&F.updateLights(_.state.lightsArray),R.sortObjects===!0&&T.sort(X,Y),xt=zt.enabled===!1||zt.isPresenting===!1||zt.hasDepthSensing()===!1,xt&&it.addToRenderList(T,$),this.info.autoReset===!0&&this.info.reset(),J===!0&&At.beginShadows();let Tt=_.state.shadowsArray;if(Dt.render(Tt,$,ft),J===!0&&At.endShadows(),(bt&&P.hasRenderPass())===!1){let $t=T.opaque,Ht=T.transmissive;if(_.setupLights(),ft.isArrayCamera){let Yt=ft.cameras;if(Ht.length>0)for(let jt=0,he=Yt.length;jt<he;jt++){let Me=Yt[jt];A0($t,Ht,$,Me)}xt&&it.render($);for(let jt=0,he=Yt.length;jt<he;jt++){let Me=Yt[jt];w0(T,$,Me,Me.viewport)}}else Ht.length>0&&A0($t,Ht,$,ft),xt&&it.render($),w0(T,$,ft)}B!==null&&C===0&&(vt.updateMultisampleRenderTarget(B),vt.updateRenderTargetMipmap(B)),bt&&P.end(R),$.isScene===!0&&$.onAfterRender(R,$,ft),kt.resetDefaultState(),N=-1,A=null,M.pop(),M.length>0?(_=M[M.length-1],vt.setTextureUnits(_.state.textureUnits),J===!0&&At.setGlobalState(R.clippingPlanes,_.state.camera)):_=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,F!==null&&F.renderEnd()};function gu($,ft,Rt,bt){if($.visible===!1)return;if($.layers.test(ft.layers)){if($.isGroup)Rt=$.renderOrder;else if($.isLOD)$.autoUpdate===!0&&$.update(ft);else if($.isLight)_.pushLight($),$.castShadow&&_.pushShadow($);else if($.isSprite){let $t=ft.isArrayCamera?dt:at;if(!$.frustumCulled||$.intersectsFrustum($t)){bt&&ht.setFromMatrixPosition($.matrixWorld).applyMatrix4(st);let Ht=It.update($),Yt=$.material;Yt.visible&&T.push($,Ht,Yt,Rt,ht.z,null,ft)}}else if($.isMesh||$.isLine||$.isPoints){let $t=ft.isArrayCamera?dt:at;if(!$.frustumCulled||$.intersectsFrustum($t)){let Ht=It.update($),Yt=$.material;if(bt&&($.boundingSphere!==void 0?($.boundingSphere===null&&$.computeBoundingSphere(),ht.copy($.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),ht.copy(Ht.boundingSphere.center)),ht.applyMatrix4($.matrixWorld).applyMatrix4(st)),Array.isArray(Yt)){let jt=Ht.groups;for(let he=0,Me=jt.length;he<Me;he++){let Kt=jt[he],be=Yt[Kt.materialIndex];be&&be.visible&&T.push($,Ht,be,Rt,ht.z,Kt,ft)}}else Yt.visible&&T.push($,Ht,Yt,Rt,ht.z,null,ft)}}}let Vt=$.children;for(let $t=0,Ht=Vt.length;$t<Ht;$t++)gu(Vt[$t],ft,Rt,bt)}function w0($,ft,Rt,bt){let{opaque:Tt,transmissive:Vt,transparent:$t}=$;_.setupLightsView(Rt),J===!0&&At.setGlobalState(R.clippingPlanes,Rt),bt&&pt.viewport(b.copy(bt)),Tt.length>0&&Fa(Tt,ft,Rt),Vt.length>0&&Fa(Vt,ft,Rt),$t.length>0&&Fa($t,ft,Rt),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function A0($,ft,Rt,bt){if((Rt.isScene===!0?Rt.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[bt.id]===void 0){let Kt=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[bt.id]=new _n(1,1,{generateMipmaps:!0,type:Kt?Ii:Ze,minFilter:bn,samples:Math.max(4,St.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let Vt=_.state.transmissionRenderTarget[bt.id],$t=bt.viewport||b;Vt.setSize($t.z*R.transmissionResolutionScale,$t.w*R.transmissionResolutionScale);let Ht=R.getRenderTarget(),Yt=R.getActiveCubeFace(),jt=R.getActiveMipmapLevel();R.setRenderTarget(Vt),R.getClearColor(w),D=R.getClearAlpha(),D<1&&R.setClearColor(16777215,.5),R.clear(),xt&&it.render(Rt);let he=R.toneMapping;R.toneMapping=Oi;let Me=bt.viewport;if(bt.viewport!==void 0&&(bt.viewport=void 0),_.setupLightsView(bt),J===!0&&At.setGlobalState(R.clippingPlanes,bt),Fa($,Rt,bt),vt.updateMultisampleRenderTarget(Vt),vt.updateRenderTargetMipmap(Vt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let be=0,en=ft.length;be<en;be++){let Be=ft[be],{object:Fe,geometry:Tn,material:Jt,group:Dn}=Be;if(Jt.side===Oe&&Fe.layers.test(bt.layers)){let Ne=Jt.side;Jt.side=Mn,Jt.needsUpdate=!0,R0(Fe,Rt,bt,Tn,Jt,Dn),Jt.side=Ne,Jt.needsUpdate=!0,Kt=!0}}Kt===!0&&(vt.updateMultisampleRenderTarget(Vt),vt.updateRenderTargetMipmap(Vt))}R.setRenderTarget(Ht,Yt,jt),R.setClearColor(w,D),Me!==void 0&&(bt.viewport=Me),R.toneMapping=he}function Fa($,ft,Rt){let bt=ft.isScene===!0?ft.overrideMaterial:null;for(let Tt=0,Vt=$.length;Tt<Vt;Tt++){let $t=$[Tt],{object:Ht,geometry:Yt,group:jt}=$t,he=$t.material;he.allowOverride===!0&&bt!==null&&(he=bt),Ht.layers.test(Rt.layers)&&R0(Ht,ft,Rt,Yt,he,jt)}}function R0($,ft,Rt,bt,Tt,Vt){F!==null&&Tt.isNodeMaterial&&F.setObject($,Tt),$.onBeforeRender(R,ft,Rt,bt,Tt,Vt),$.modelViewMatrix.multiplyMatrices(Rt.matrixWorldInverse,$.matrixWorld),$.normalMatrix.getNormalMatrix($.modelViewMatrix),Tt.onBeforeRender(R,ft,Rt,bt,$,Vt),Tt.transparent===!0&&Tt.side===Oe&&Tt.forceSinglePass===!1?(Tt.side=Mn,Tt.needsUpdate=!0,R.renderBufferDirect(Rt,ft,bt,Tt,$,Vt),Tt.side=Ns,Tt.needsUpdate=!0,R.renderBufferDirect(Rt,ft,bt,Tt,$,Vt),Tt.side=Oe):R.renderBufferDirect(Rt,ft,bt,Tt,$,Vt),$.onAfterRender(R,ft,Rt,bt,Tt,Vt)}function C0($){let ft=0;for(let Rt of $)Rt.texture!==null&&ft++;return ft}function _r($,ft,Rt){ft.isScene!==!0&&(ft=yt);let bt=tt.get($),Tt=_.state.lights,Vt=_.state.shadowsArray,$t=Tt.state.version,Ht=_t.getParameters($,Tt.state,Vt,ft,Rt,_.state.lightProbeGridArray),Yt=_t.getProgramCacheKey(Ht),jt=bt.programs;bt.environment=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?ft.environment:null,bt.fog=ft.fog;let he=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap;bt.envMap=Z.get($.envMap||bt.environment,he),bt.envMapRotation=bt.environment!==null&&$.envMap===null?ft.environmentRotation:$.envMapRotation,jt===void 0&&($.addEventListener("dispose",ze),jt=new Map,bt.programs=jt,bt.programVariants=new Map);let Me=jt.get(Yt);if(Me!==void 0){if(bt.currentProgram===Me&&bt.lightsStateVersion===$t)return P0($,Ht),Me}else Ht.uniforms=_t.getUniforms($),F!==null&&$.isNodeMaterial&&F.build($,Rt,Ht),$.onBeforeCompile(Ht,R),Me=_t.acquireProgram(Ht,Yt),jt.set(Yt,Me),bt.uniforms=Ht.uniforms;let Kt=bt.uniforms;return(!$.isShaderMaterial&&!$.isRawShaderMaterial||$.clipping===!0)&&(Kt.clippingPlanes=At.uniform),P0($,Ht),bt.needsLights=$m($),bt.lightsStateVersion=$t,bt.needsLights&&(Kt.ambientLightColor.value=Tt.state.ambient,Kt.lightProbe.value=Tt.state.probe,Kt.sunLights.value=Tt.state.sun,Kt.sunLightShadows.value=Tt.state.sunShadow,Kt.directionalLights.value=Tt.state.directional,Kt.directionalLightShadows.value=Tt.state.directionalShadow,Kt.spotLights.value=Tt.state.spot,Kt.spotLightShadows.value=Tt.state.spotShadow,Kt.rectAreaLights.value=Tt.state.rectArea,Kt.ltc_1.value=Tt.state.rectAreaLTC1,Kt.ltc_2.value=Tt.state.rectAreaLTC2,Kt.pointLights.value=Tt.state.point,Kt.pointLightShadows.value=Tt.state.pointShadow,Kt.hemisphereLights.value=Tt.state.hemi,Kt.sunShadowMatrix.value=Tt.state.sunShadowMatrix,Kt.sunShadowCascade.value=Tt.state.sunShadowCascade,Kt.directionalShadowMatrix.value=Tt.state.directionalShadowMatrix,Kt.spotLightMatrix.value=Tt.state.spotLightMatrix,Kt.spotLightMap.value=Tt.state.spotLightMap,Kt.pointShadowMatrix.value=Tt.state.pointShadowMatrix),bt.numLightProbeGrids=C0(_.state.lightProbeGridArray),bt.currentProgram=Me,bt.uniformsList=null,Me}function qm($,ft,Rt,bt,Tt){let Vt=tt.get($),$t=Vt.currentProgram.id+","+bt+","+Tt,Ht=Vt.programVariants.get($t);return Ht===void 0?(Ht=_r($,ft,Rt),Vt.programVariants.set($t,Ht)):(Vt.currentProgram=Ht,Vt.uniformsList=null,Vt.outputColorSpace=bt,Vt.toneMapping=Tt),Ht}function I0($){if($.uniformsList===null){let ft=$.currentProgram.getUniforms();$.uniformsList=Qo.seqWithValue(ft.seq,$.uniforms)}return $.uniformsList}function P0($,ft){let Rt=tt.get($);Rt.outputColorSpace=ft.outputColorSpace,Rt.batching=ft.batching,Rt.batchingColor=ft.batchingColor,Rt.instancing=ft.instancing,Rt.instancingColor=ft.instancingColor,Rt.instancingMorph=ft.instancingMorph,Rt.skinning=ft.skinning,Rt.morphTargets=ft.morphTargets,Rt.morphNormals=ft.morphNormals,Rt.morphColors=ft.morphColors,Rt.morphTargetsCount=ft.morphTargetsCount,Rt.numClippingPlanes=ft.numClippingPlanes,Rt.numIntersection=ft.numClipIntersection,Rt.vertexAlphas=ft.vertexAlphas,Rt.vertexTangents=ft.vertexTangents,Rt.toneMapping=ft.toneMapping}function Ym($,ft,Rt,bt,Tt){ft.isScene!==!0&&(ft=yt),vt.resetTextureUnits();let Vt=ft.fog,$t=bt.isMeshStandardMaterial||bt.isMeshLambertMaterial||bt.isMeshPhongMaterial?ft.environment:null,Ht=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Se.workingColorSpace,Yt=bt.isMeshStandardMaterial||bt.isMeshLambertMaterial&&!bt.envMap||bt.isMeshPhongMaterial&&!bt.envMap,jt=Z.get(bt.envMap||$t,Yt),he=bt.vertexColors===!0&&!!Rt.attributes.color&&Rt.attributes.color.itemSize===4,Me=!!Rt.attributes.tangent&&(!!bt.normalMap||bt.anisotropy>0),Kt=!!Rt.morphAttributes.position,be=!!Rt.morphAttributes.normal,en=!!Rt.morphAttributes.color,Be=Oi;bt.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Be=R.toneMapping);let Fe=Rt.morphAttributes.position||Rt.morphAttributes.normal||Rt.morphAttributes.color,Tn=Fe!==void 0?Fe.length:0,Jt=tt.get(bt),Dn=_.state.lights;if(J===!0&&(Q===!0||$!==A)){let Ke=$===A&&bt.id===N;At.setState(bt,$,Ke)}let Ne=!1,Zs=!1;bt.version===Jt.__version?Jt.needsLights&&Jt.lightsStateVersion!==Dn.state.version||Tt.isBatchedMesh&&Jt.batching===!1||!Tt.isBatchedMesh&&Jt.batching===!0||Tt.isBatchedMesh&&Jt.batchingColor===!0&&Tt._colorsTexture===null||Tt.isBatchedMesh&&Jt.batchingColor===!1&&Tt._colorsTexture!==null||Tt.isInstancedMesh&&Jt.instancing===!1||!Tt.isInstancedMesh&&Jt.instancing===!0||Tt.isSkinnedMesh&&Jt.skinning===!1||!Tt.isSkinnedMesh&&Jt.skinning===!0||Tt.isInstancedMesh&&Jt.instancingColor===!0&&Tt.instanceColor===null||Tt.isInstancedMesh&&Jt.instancingColor===!1&&Tt.instanceColor!==null||Tt.isInstancedMesh&&Jt.instancingMorph===!0&&Tt.morphTexture===null||Tt.isInstancedMesh&&Jt.instancingMorph===!1&&Tt.morphTexture!==null||Jt.envMap!==jt||bt.fog===!0&&Jt.fog!==Vt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==At.numPlanes||Jt.numIntersection!==At.numIntersection)||Jt.vertexAlphas!==he||Jt.vertexTangents!==Me||Jt.morphTargets!==Kt||Jt.morphNormals!==be||Jt.morphColors!==en||Jt.morphTargetsCount!==Tn||Jt.numLightProbeGrids!==C0(_.state.lightProbeGridArray)?Ne=!0:(Jt.outputColorSpace!==Ht||Jt.toneMapping!==Be)&&(Zs=!0):(Ne=!0,Jt.__version=bt.version);let wn=Jt.currentProgram;(Ne===!0||Zs===!0)&&(wn=Zs===!0?qm(bt,ft,Tt,Ht,Be):_r(bt,ft,Tt),F&&bt.isNodeMaterial&&F.onUpdateProgram(bt,wn,Jt));let Ba=!1,_s=!1,$s=!1,Ae=wn.getUniforms(),yn=Jt.uniforms;if(pt.useProgram(wn.program)&&(Ba=!0,_s=!0,$s=!0),bt.id!==N&&(N=bt.id,_s=!0),Ba||A!==$){pt.buffers.depth.getReversed()&&$.reversedDepth!==!0&&($._reversedDepth=!0,$.updateProjectionMatrix()),Ae.setValue(K,"projectionMatrix",$.projectionMatrix),Ae.setValue(K,"viewMatrix",$.matrixWorldInverse);let pn=Ae.map.cameraPosition;pn!==void 0&&pn.setValue(K,ct.setFromMatrixPosition($.matrixWorld)),St.logarithmicDepthBuffer&&Ae.setValue(K,"logDepthBufFC",2/(Math.log($.far+1)/Math.LN2)),(bt.isMeshPhongMaterial||bt.isMeshToonMaterial||bt.isMeshLambertMaterial||bt.isMeshBasicMaterial||bt.isMeshStandardMaterial||bt.isShaderMaterial)&&Ae.setValue(K,"isOrthographic",$.isOrthographicCamera===!0),A!==$&&(A=$,_s=!0,$s=!0)}if(Jt.needsLights&&(Dn.state.sunShadowMap.length>0&&Ae.setValue(K,"sunShadowMap",Dn.state.sunShadowMap,vt),Dn.state.directionalShadowMap.length>0&&Ae.setValue(K,"directionalShadowMap",Dn.state.directionalShadowMap,vt),Dn.state.spotShadowMap.length>0&&Ae.setValue(K,"spotShadowMap",Dn.state.spotShadowMap,vt),Dn.state.pointShadowMap.length>0&&Ae.setValue(K,"pointShadowMap",Dn.state.pointShadowMap,vt)),Tt.isSkinnedMesh){Ae.setOptional(K,Tt,"bindMatrix"),Ae.setOptional(K,Tt,"bindMatrixInverse");let Ke=Tt.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),Ae.setValue(K,"boneTexture",Ke.boneTexture,vt))}Tt.isBatchedMesh&&(Ae.setOptional(K,Tt,"batchingTexture"),Ae.setValue(K,"batchingTexture",Tt._matricesTexture,vt),Ae.setOptional(K,Tt,"batchingIdTexture"),Ae.setValue(K,"batchingIdTexture",Tt._indirectTexture,vt),Ae.setOptional(K,Tt,"batchingColorTexture"),Tt._colorsTexture!==null&&Ae.setValue(K,"batchingColorTexture",Tt._colorsTexture,vt));let bi=Rt.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&Pt.update(Tt,Rt,wn),(_s||Jt.receiveShadow!==Tt.receiveShadow)&&(Jt.receiveShadow=Tt.receiveShadow,Ae.setValue(K,"receiveShadow",Tt.receiveShadow)),(bt.isMeshStandardMaterial||bt.isMeshLambertMaterial||bt.isMeshPhongMaterial)&&bt.envMap===null&&ft.environment!==null&&(yn.envMapIntensity.value=ft.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=Py()),_s){if(Ae.setValue(K,"toneMappingExposure",R.toneMappingExposure),Jt.needsLights&&Zm(yn,$s),Vt&&bt.fog===!0&&Lt.refreshFogUniforms(yn,Vt),Lt.refreshMaterialUniforms(yn,bt,V,k,_.state.transmissionRenderTarget[$.id]),Jt.needsLights&&Jt.numLightProbeGrids>0){let Ke=S,pn=0;for(let es of _.state.lightProbeGridArray)es.texture!==null&&(Ke.textures[pn]=es.texture,Ke.min[pn]=es.boundingBox.min,Ke.max[pn]=es.boundingBox.max,Ke.resolution[pn]=es.resolution,pn++);for(let es in Ke)Ke[es].length=pn;yn.probesSH.value=Ke.textures,yn.probesMin.value=Ke.min,yn.probesMax.value=Ke.max,yn.probesResolution.value=Ke.resolution}Qo.upload(K,I0(Jt),yn,vt)}if(bt.isShaderMaterial&&bt.uniformsNeedUpdate===!0&&(Qo.upload(K,I0(Jt),yn,vt),bt.uniformsNeedUpdate=!1),bt.isSpriteMaterial&&Ae.setValue(K,"center",Tt.center),Ae.setValue(K,"modelViewMatrix",Tt.modelViewMatrix),Ae.setValue(K,"normalMatrix",Tt.normalMatrix),Ae.setValue(K,"modelMatrix",Tt.matrixWorld),bt.uniformsGroups!==void 0){let Ke=bt.uniformsGroups;for(let pn=0,es=Ke.length;pn<es;pn++){let N0=Ke[pn];te.update(N0,wn),te.bind(N0,wn)}}return wn}function Zm($,ft){$.ambientLightColor.needsUpdate=ft,$.lightProbe.needsUpdate=ft,$.sunLights.needsUpdate=ft,$.sunLightShadows.needsUpdate=ft,$.directionalLights.needsUpdate=ft,$.directionalLightShadows.needsUpdate=ft,$.pointLights.needsUpdate=ft,$.pointLightShadows.needsUpdate=ft,$.spotLights.needsUpdate=ft,$.spotLightShadows.needsUpdate=ft,$.rectAreaLights.needsUpdate=ft,$.hemisphereLights.needsUpdate=ft}function $m($){return $.isMeshLambertMaterial||$.isMeshToonMaterial||$.isMeshPhongMaterial||$.isMeshStandardMaterial||$.isShadowMaterial||$.isShaderMaterial&&$.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function($,ft,Rt){let bt=tt.get($);bt.__autoAllocateDepthBuffer=$.resolveDepthBuffer===!1,bt.__autoAllocateDepthBuffer===!1&&(bt.__useRenderToTexture=!1),tt.get($.texture).__webglTexture=ft,tt.get($.depthTexture).__webglTexture=bt.__autoAllocateDepthBuffer?void 0:Rt,bt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function($,ft){let Rt=tt.get($);Rt.__webglFramebuffer=ft,Rt.__useDefaultFramebuffer=ft===void 0},this.setRenderTarget=function($,ft=0,Rt=0){B=$,L=ft,C=Rt;let bt=null,Tt=!1,Vt=!1;if($){let Ht=tt.get($);if(Ht.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(K.FRAMEBUFFER,Ht.__webglFramebuffer),b.copy($.viewport),I.copy($.scissor),H=$.scissorTest,pt.viewport(b),pt.scissor(I),pt.setScissorTest(H),N=-1;return}else if(Ht.__webglFramebuffer===void 0)vt.setupRenderTarget($);else if(Ht.__hasExternalTextures)vt.rebindTextures($,tt.get($.texture).__webglTexture,tt.get($.depthTexture).__webglTexture);else if($.depthBuffer){let he=$.depthTexture;if(Ht.__boundDepthTexture!==he){if(he!==null&&tt.has(he)&&($.width!==he.image.width||$.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");vt.setupDepthRenderbuffer($)}}let Yt=$.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Vt=!0);let jt=tt.get($).__webglFramebuffer;$.isWebGLCubeRenderTarget?(Array.isArray(jt[ft])?bt=jt[ft][Rt]:bt=jt[ft],Tt=!0):$.samples>0&&vt.useMultisampledRTT($)===!1?bt=tt.get($).__webglMultisampledFramebuffer:Array.isArray(jt)?bt=jt[Rt]:bt=jt,b.copy($.viewport),I.copy($.scissor),H=$.scissorTest}else b.copy(j).multiplyScalar(V).floor(),I.copy(et).multiplyScalar(V).floor(),H=ot;if(Rt!==0&&(bt=W),pt.bindFramebuffer(K.FRAMEBUFFER,bt)&&pt.drawBuffers($,bt),pt.viewport(b),pt.scissor(I),pt.setScissorTest(H),Tt){let Ht=tt.get($.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Ht.__webglTexture,Rt)}else if(Vt){let Ht=ft;for(let Yt=0;Yt<$.textures.length;Yt++){let jt=tt.get($.textures[Yt]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Yt,jt.__webglTexture,Rt,Ht)}}else if($!==null&&Rt!==0){let Ht=tt.get($.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ht.__webglTexture,Rt)}N=-1};function L0($){let ft=tt.get($);return(ft.__readFormat!==$.format||ft.__readType!==$.type)&&(ft.__readFormat=$.format,ft.__readType=$.type,ft.__formatReadable=St.textureFormatReadable($.format),ft.__typeReadable=St.textureTypeReadable($.type)),ft}this.readRenderTargetPixels=function($,ft,Rt,bt,Tt,Vt,$t,Ht=0){if(!($&&$.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=tt.get($).__webglFramebuffer;if($.isWebGLCubeRenderTarget&&$t!==void 0&&(Yt=Yt[$t],Array.isArray(Yt)&&(Yt=Yt[0])),Yt){pt.bindFramebuffer(K.FRAMEBUFFER,Yt);try{let jt=$.textures[Ht],he=jt.format,Me=jt.type;$.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ht);let Kt=L0(jt);if(Kt.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ft>=0&&ft<=$.width-bt&&Rt>=0&&Rt<=$.height-Tt&&K.readPixels(ft,Rt,bt,Tt,Ot.convert(he),Ot.convert(Me),Vt)}finally{let jt=B!==null?tt.get(B).__webglFramebuffer:null;pt.bindFramebuffer(K.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function($,ft,Rt,bt,Tt,Vt,$t,Ht=0){if(!($&&$.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=tt.get($).__webglFramebuffer;if($.isWebGLCubeRenderTarget&&$t!==void 0&&(Yt=Yt[$t],Array.isArray(Yt)&&(Yt=Yt[0])),Yt)if(ft>=0&&ft<=$.width-bt&&Rt>=0&&Rt<=$.height-Tt){pt.bindFramebuffer(K.FRAMEBUFFER,Yt);let jt=$.textures[Ht],he=jt.format,Me=jt.type;$.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ht);let Kt=L0(jt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,be),K.bufferData(K.PIXEL_PACK_BUFFER,Vt.byteLength,K.STREAM_READ),K.readPixels(ft,Rt,bt,Tt,Ot.convert(he),Ot.convert(Me),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);let en=B!==null?tt.get(B).__webglFramebuffer:null;pt.bindFramebuffer(K.FRAMEBUFFER,en);let Be=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Wf(K,Be,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,be),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Vt),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(be),K.deleteSync(Be),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function($,ft=null,Rt=0){let bt=Math.pow(2,-Rt),Tt=Math.floor($.image.width*bt),Vt=Math.floor($.image.height*bt),$t=ft!==null?ft.x:0,Ht=ft!==null?ft.y:0;vt.setTexture2D($,0),K.copyTexSubImage2D(K.TEXTURE_2D,Rt,0,0,$t,Ht,Tt,Vt),pt.unbindTexture()},this.copyTextureToTexture=function($,ft,Rt=null,bt=null,Tt=0,Vt=0){let $t,Ht,Yt,jt,he,Me,Kt,be,en,Be=$.isCompressedTexture?$.mipmaps[Vt]:$.image;if(Rt!==null)$t=Rt.max.x-Rt.min.x,Ht=Rt.max.y-Rt.min.y,Yt=Rt.isBox3?Rt.max.z-Rt.min.z:1,jt=Rt.min.x,he=Rt.min.y,Me=Rt.isBox3?Rt.min.z:0;else{let Ae=Math.pow(2,-Tt);$t=Math.floor(Be.width*Ae),Ht=Math.floor(Be.height*Ae),$.isDataArrayTexture?Yt=Be.depth:$.isData3DTexture?Yt=Math.floor(Be.depth*Ae):Yt=1,jt=0,he=0,Me=0}bt!==null?(Kt=bt.x,be=bt.y,en=bt.z):(Kt=0,be=0,en=0);let Fe=Ot.convert(ft.format),Tn=Ot.convert(ft.type),Jt;ft.isData3DTexture?(vt.setTexture3D(ft,0),Jt=K.TEXTURE_3D):ft.isDataArrayTexture||ft.isCompressedArrayTexture?(vt.setTexture2DArray(ft,0),Jt=K.TEXTURE_2D_ARRAY):(vt.setTexture2D(ft,0),Jt=K.TEXTURE_2D),pt.activeTexture(K.TEXTURE0),pt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,ft.flipY),pt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ft.premultiplyAlpha),pt.pixelStorei(K.UNPACK_ALIGNMENT,ft.unpackAlignment);let Dn=pt.getParameter(K.UNPACK_ROW_LENGTH),Ne=pt.getParameter(K.UNPACK_IMAGE_HEIGHT),Zs=pt.getParameter(K.UNPACK_SKIP_PIXELS),wn=pt.getParameter(K.UNPACK_SKIP_ROWS),Ba=pt.getParameter(K.UNPACK_SKIP_IMAGES);pt.pixelStorei(K.UNPACK_ROW_LENGTH,Be.width),pt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Be.height),pt.pixelStorei(K.UNPACK_SKIP_PIXELS,jt),pt.pixelStorei(K.UNPACK_SKIP_ROWS,he),pt.pixelStorei(K.UNPACK_SKIP_IMAGES,Me);let _s=$.isDataArrayTexture||$.isData3DTexture,$s=ft.isDataArrayTexture||ft.isData3DTexture;if($.isDepthTexture){let Ae=tt.get($),yn=tt.get(ft),bi=tt.get(Ae.__renderTarget),Ke=tt.get(yn.__renderTarget);pt.bindFramebuffer(K.READ_FRAMEBUFFER,bi.__webglFramebuffer),pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let pn=0;pn<Yt;pn++)_s&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,tt.get($).__webglTexture,Tt,Me+pn),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,tt.get(ft).__webglTexture,Vt,en+pn)),K.blitFramebuffer(jt,he,jt+$t,he+Ht,Kt,be,Kt+$t,be+Ht,K.DEPTH_BUFFER_BIT,K.NEAREST);pt.bindFramebuffer(K.READ_FRAMEBUFFER,null),pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(Tt!==0||$.isRenderTargetTexture||tt.has($)){let Ae=tt.get($),yn=tt.get(ft);pt.bindFramebuffer(K.READ_FRAMEBUFFER,O),pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,z);for(let bi=0;bi<Yt;bi++)_s?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ae.__webglTexture,Tt,Me+bi):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ae.__webglTexture,Tt),$s?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,yn.__webglTexture,Vt,en+bi):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,yn.__webglTexture,Vt),Tt!==0?K.blitFramebuffer(jt,he,jt+$t,he+Ht,Kt,be,Kt+$t,be+Ht,K.COLOR_BUFFER_BIT,K.NEAREST):$s?K.copyTexSubImage3D(Jt,Vt,Kt,be,en+bi,jt,he,$t,Ht):K.copyTexSubImage2D(Jt,Vt,Kt,be,jt,he,$t,Ht);pt.bindFramebuffer(K.READ_FRAMEBUFFER,null),pt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else $s?$.isDataTexture||$.isData3DTexture?K.texSubImage3D(Jt,Vt,Kt,be,en,$t,Ht,Yt,Fe,Tn,Be.data):ft.isCompressedArrayTexture?K.compressedTexSubImage3D(Jt,Vt,Kt,be,en,$t,Ht,Yt,Fe,Be.data):K.texSubImage3D(Jt,Vt,Kt,be,en,$t,Ht,Yt,Fe,Tn,Be):$.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Vt,Kt,be,$t,Ht,Fe,Tn,Be.data):$.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Vt,Kt,be,Be.width,Be.height,Fe,Be.data):K.texSubImage2D(K.TEXTURE_2D,Vt,Kt,be,$t,Ht,Fe,Tn,Be);pt.pixelStorei(K.UNPACK_ROW_LENGTH,Dn),pt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ne),pt.pixelStorei(K.UNPACK_SKIP_PIXELS,Zs),pt.pixelStorei(K.UNPACK_SKIP_ROWS,wn),pt.pixelStorei(K.UNPACK_SKIP_IMAGES,Ba),Vt===0&&ft.generateMipmaps===!0&&ft.mipmapsAutoUpdate===!0&&K.generateMipmap(Jt),pt.unbindTexture()},this.initRenderTarget=function($){tt.get($).__webglFramebuffer===void 0&&vt.setupRenderTarget($)},this.initTexture=function($){$.isCubeTexture?vt.setTextureCube($,0):$.isData3DTexture?vt.setTexture3D($,0):$.isDataArrayTexture||$.isCompressedArrayTexture?vt.setTexture2DArray($,0):vt.setTexture2D($,0),pt.unbindTexture()},this.resetState=function(){L=0,C=0,B=null,pt.reset(),kt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var o5=Math.PI*2,Fn=(n,t,e)=>n<t?t:n>e?e:n,ki=n=>n<0?0:n>1?1:n,ue=(n,t,e)=>n+(t-n)*e;var Ft=(n,t,e)=>{let i=ki((e-n)/(t-n));return i*i*(3-2*i)},Dl=(n,t,e)=>{let i=ki((e-n)/(t-n));return i*i*i*(i*(i*6-15)+10)};var ra=n=>n*Math.PI/180,ye=n=>[n>>16&255,n>>8&255,n&255].map(e=>e/255).map(e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4),Xe=(n,t,e,i)=>(n[0]=t[0]+(e[0]-t[0])*i,n[1]=t[1]+(e[1]-t[1])*i,n[2]=t[2]+(e[2]-t[2])*i,n);var Id=1927,$e=200,Ch=1024,Pd=1675,xi=-2e3,fs={z0:1545,z1:2110,near:-78,lane:25,green:38,hedge:60.5,far:64},lo=ra(38),ds=[Math.sin(lo),Math.cos(lo)],Ly=1.435,Ny=.07,uo=Ly/2+Ny/2,Ul=-.17;var Ld=-.78,Ih=5,Ph=3,c5=Ph+Ih,zl=11,aa=9,Nd=2600,er=128,Hi=257,nr=2,ho=$e/nr+1,Lh={SPRUCE:0,PINE:1,OAK:2,POPLAR:3,BUSH:4},Nh=5,ca=8;var Ol=402.34,Fl=46;var Ce=n=>({value:n}),Pn=()=>Ce(new fe),Dd=n=>{let t=new Ri(new Uint8Array(n),1,1);return t.needsUpdate=!0,t},Zt={uTime:Ce(0),uSunDir:Ce(new nt(0,.2,1)),uLDir:Ce(new nt(0,.2,1)),uSunTan:Ce(.2),uSunC:Pn(),uSunVis:Ce(1),uZen:Pn(),uMid:Pn(),uHorS:Pn(),uHorA:Pn(),uGlow:Pn(),uFogS:Pn(),uFogA:Pn(),uFogD:Ce(2e-4),uValD:Ce(.0018),uValB:Ce(-30),uValF:Ce(1/19),uHaze:Ce(1),uCloudL:Pn(),uCloudS:Pn(),uCloudA:Ce(.45),uCloudSh:Ce(new me),uStars:Ce(0),uLamps:Ce(0),uHemiS:Pn(),uHemiG:Pn(),uEnvU:Pn(),uEnvD:Pn(),uGround:Pn(),uBounce:Pn(),uFill:Ce(1),uNoise:Ce(Dd([128,128,128,128])),uSlope:Ce(Dd([128,128,128,128])),uSh0:Ce(null),uSh1:Ce(null),uShM0:Ce(new oe),uShM1:Ce(new oe),uShOn:Ce(0),uShT:Ce(1/1536),uTunIn:Ce(1e7),uTunOut:Ce(10000001),uInside:Ce(0),uPix:Ce(.001),uHead:Ce(new nt(0,-1e3,0)),uHeadDir:Ce(new nt(0,0,1)),uHeadOn:Ce(0),uSnow:Ce(0)},Ud=n=>n.toFixed(6),la=[Math.sin(lo),Math.cos(lo)],Bl=`
precision highp sampler2DArray;
precision highp sampler2DShadow;
#define PI_ 3.14159265
#define SUNF vec2(${Ud(la[0])}, ${Ud(la[1])})
uniform float uTime, uSunTan, uSunVis, uFogD, uValD, uValB, uValF, uHaze, uCloudA, uStars, uLamps, uFill, uShOn, uShT, uTunIn, uTunOut, uInside, uPix, uHeadOn, uSnow;
uniform vec3 uSunDir, uLDir, uSunC, uZen, uMid, uHorS, uHorA, uGlow, uFogS, uFogA, uCloudL, uCloudS, uHemiS, uHemiG, uEnvU, uEnvD, uGround, uBounce, uHead, uHeadDir;
uniform vec2 uCloudSh;
uniform sampler2D uNoise, uSlope;
float sat(float x){ return clamp(x, 0., 1.); }
vec3 lin(vec3 c){ return c * c * (c * .305306 + .682171) + c * .012523; }
const vec3 SNOW = vec3(.69, .735, .82);
/** How much snow lies here: on whatever faces the sky, ragged at the rim. */
float snowOn(vec3 n, vec3 w){ return uSnow * smoothstep(.34, .62, n.y + (textureLod(uNoise, w.xz / 3. + w.y * .21, 0.).g - .5) * .4); }
vec3 bulbColour(float h){ return h < .24 ? vec3(1., .07, .04) : h < .46 ? vec3(1., .5, .1) : h < .66 ? vec3(.08, .85, .16) : h < .82 ? vec3(.1, .3, 1.) : vec3(1., .78, .46); }
float horizonVis(float h){ return smoothstep(h - .014, h + .03, uSunTan); }
`,Dy=Bl+`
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
`,Dh=Bl+`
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
`,Uh=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function _e({vs:n,fs:t,uniforms:e={},...i}){let s=new gn({vertexShader:Dy+n,fragmentShader:Dh+t.replace("/*OUT*/",Uh),...i});return s.uniforms={...Zt,...e},s}var zd=new nt;function Od(n,t){let e=ra(n);return t.set(Math.sin(lo)*Math.cos(e),Math.sin(e),Math.cos(lo)*Math.cos(e))}function zh(n,t=0){Od(n.sunElevation,zd),Zt.uSunDir.value.copy(zd),Od(Math.max(n.sunElevation,1.8),Zt.uLDir.value),Zt.uSunTan.value=Math.tan(ra(n.sunElevation)),Zt.uSunVis.value=Math.max(0,Math.min(1,(n.sunElevation+1)/2)),Zt.uSunC.value.copy(n.sunColor).multiplyScalar(n.sunIntensity),Zt.uZen.value.copy(n.skyZenith),Zt.uMid.value.copy(n.skyMid),Zt.uHorS.value.copy(n.skyHorizonSun).multiplyScalar(1.12),Zt.uHorA.value.copy(n.skyHorizonAway),Zt.uGlow.value.copy(n.skyGlow).multiplyScalar(n.glow),Zt.uFogS.value.copy(n.fogSun),Zt.uFogA.value.copy(n.fogAway),Zt.uFogD.value=n.fogDensity,Zt.uValD.value=n.valleyDensity,Zt.uCloudL.value.copy(n.cloudLit),Zt.uCloudS.value.copy(n.cloudShade),Zt.uCloudA.value=n.cloudAmount,Zt.uStars.value=n.stars,Zt.uLamps.value=n.lamps,Zt.uHemiS.value.copy(n.hemiSky).multiplyScalar(n.hemiIntensity),Zt.uHemiG.value.copy(n.hemiGround).multiplyScalar(n.hemiIntensity),Zt.uGround.value.copy(n.hemiGround).multiplyScalar(.8);let e=Zt.uEnvU.value,i=new fe;if(e.copy(n.skyZenith).multiplyScalar(.3).add(i.copy(n.skyMid).multiplyScalar(.42)).add(i.copy(n.skyHorizonSun).multiplyScalar(.16)).add(i.copy(n.skyHorizonAway).multiplyScalar(.12)).multiplyScalar(.55),Zt.uEnvD.value.copy(Zt.uGround.value).multiplyScalar(.55),Zt.uBounce.value.copy(n.sunColor).multiplyScalar(n.sunIntensity*.036*Zt.uSunVis.value),Zt.uFill.value=n.groundFill,Zt.uSnow.value=t,t>0){let s=Zt.uHemiS.value,o=s.r*.3+s.g*.5+s.b*.2;s.lerp(i.setRGB(o*.8,o*.98,o*1.3),t*.6),Zt.uHemiG.value.lerp(i.copy(Zt.uHemiS.value).multiplyScalar(.62),t*.75),Zt.uGround.value.lerp(i.copy(Zt.uHemiS.value).multiplyScalar(.36),t*.8),Zt.uEnvD.value.lerp(i.copy(e).multiplyScalar(.6),t*.7),Zt.uFogD.value*=1+t*.7,Zt.uCloudA.value=Math.min(.9,Zt.uCloudA.value+t*.12),Zt.uLamps.value=Math.max(Zt.uLamps.value,t*.42)}}var Oh=[{ring:.52,tile:9200,drift:.5,base:.04,rise:.038,air:.31,woods:.003,at:[.13,.71]},{ring:.6,tile:11500,drift:.4,base:.056,rise:.046,air:.53,woods:.0017,at:[.57,.23]},{ring:.46,tile:15e3,drift:.32,base:.071,rise:.056,air:.72,woods:0,at:[.31,.47]},{ring:.4,tile:19e3,drift:.26,base:.084,rise:.068,air:.86,woods:0,at:[.83,.05]}],Vi=n=>n.toFixed(5);function Fd(n){let t={value:Oh.map(a=>new me(...a.at))},e=a=>{let l=Oh[a];return`{
      vec2 p = fl * ${Vi(l.ring)} + uShift[${a}];
      vec4 s = textureLod(uNoise, p, ${a<2?"1.0":"1.4"});
      float pk = 1. - abs(s.g * 2. - 1.);
      float hgt = ((smoothstep(.22, .8, s.r) * .78 + pk * pk * .22) * ${Vi(l.rise)} + ${Vi(l.base)}) * saddle * (1. - plain * ${Vi([.3,.42,.56,.62][a])});
      float top = hgt ${l.woods?`+ (textureLod(uNoise, p * 7., .6).b - .45) * ${Vi(l.woods*2.2)} * (smoothstep(.34, .62, s.g) * .75 + .25)`:""};
      float under = hgt - el;
      float cover = smoothstep(-uPix, uPix, top - el);
      if (cover > 0.) {
        vec3 b = mix(land, air, ${Vi(l.air)} + nearSun * ${Vi((1-l.air)*.42)});
        float patchy = textureLod(uNoise, p * 2.3 + vec2(el * 5., el * -11.), 1.2).r * .7 + .65;
        b = mix(b, air * 1.06, sat(smoothstep(.003, ${Vi(.03+a*.004)}, under) * ${Vi([.46,.6,.72,.74][a])} * patchy));
        b += uGlow * pow(mu, 22.) * exp(max(under, 0.) * -420.) * ${Vi((1-l.air)*.42)};
        b = mix(b, air, smoothstep(.011, -.002, el));
        c = mix(c, b, cover);
      }
    }`},i=new gn({side:Mn,depthWrite:!1,vertexShader:Bl+`
      varying vec3 vD; varying vec3 vW; varying vec3 vN;
      void main(){ vD = position; vW = position; vN = vec3(0.); vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }`,fragmentShader:Dh+`
      varying vec3 vD;
      uniform vec2 uShift[4]; uniform vec2 uFuji;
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
          // Mount Fuji, far beyond the hills: broad concave slopes, a short flat crater rim, a white cap that reaches
          // down in long fingers, ridges running out from the summit, and a deep blue foot
          float fa = atan(fl.x * uFuji.y - fl.y * uFuji.x, dot(fl, uFuji)), fx = abs(fa) / .5;
          float plain = exp(fa * fa * -7.);                       // the near hills part in front of it
          if (fx < 1.) {
            float H = .168, rim = .03;
            float x = max(fx - rim, 0.) / (1. - rim);
            float hgt = H * (pow(1. - x, 1.9) * .8 + (1. - x) * .2);
            hgt += (textureLod(uNoise, vec2(fa * 3.1, .37), 0.).r - .5) * .0014 * smoothstep(.12, 0., fx);   // crater teeth
            hgt += .0035 * exp(pow((fa - .14) / .045, 2.) * -1.);                                         // the shoulder of the 1707 crater
            float cover = smoothstep(-uPix, uPix, hgt - el);
            if (cover > 0.) {
              float u = clamp(el / H, 0., 1.), down = 1. - u;
              float ray = fa / max(down + .06, .06);              // runs straight down from the summit
              vec2 perp = vec2(uFuji.y, -uFuji.x) * sign(fa);
              float slope = mix(.4, 1.25, u * u);
              float rib = textureLod(uNoise, vec2(ray * 1.9, u * .25 + .5), 0.).g - .5;      // ribs and gullies
              float fine = textureLod(uNoise, vec2(ray * 6.5, u * .4 + .2), 0.).b - .5;
              vec3 n = normalize(vec3(perp.x * slope - uFuji.x * .6, .8, perp.y * slope - uFuji.y * .6) + vec3(-perp.y, 0., perp.x) * sign(fa) * rib * .9);
              float lobe = textureLod(uNoise, vec2(ray * .7, .21), 0.).r * .7 + textureLod(uNoise, vec2(ray * 2.3, .47), 0.).g * .3, finger = textureLod(uNoise, vec2(ray * 1.7, u * .12 + .63), 0.).b;
              float line = mix(.53, .3, uSnow) + (.5 - lobe) * .32 - smoothstep(.62, .92, finger) * .24 + (.5 - textureLod(uNoise, vec2(ray * 9., u * 1.5), 0.).g) * .07;
              float snow = smoothstep(line - .012, line + .012, u);
              snow = max(snow, smoothstep(.7, .76, finger + fine * .15) * smoothstep(line - .12, line - .03, u) * .75);   // streaks of snow below the cap
              snow *= 1. - smoothstep(.1, .16, rib) * smoothstep(.3, .75, down) * .85;     // bare rock along the ribs
              float sh = max(dot(n, uLDir), 0.);
              vec3 sun = uSunC * sh * uSunVis * .42;
              vec3 sky = amb(n);
              float lee = dot(sign(fa) * perp, normalize(uLDir.xz + vec2(1e-4))) * -.5 + .5;   // the flank turned away from the sun
              vec3 white = vec3(.93, .95, 1.) * (sky * 1.15 + sun * 1.3) * mix(1.06, .8, lee);
              white = mix(white, white * vec3(.6, .68, .86), sat(smoothstep(.0, .22, -rib) * .45 + smoothstep(.08, .22, -fine) * .2) * mix(.5, 1., lee) * smoothstep(.02, .3, down));
              vec3 foot = vec3(.055, .07, .16) * (sky * 2.4 + sun * .5) * (1. - (rib + .5) * .25);
              vec3 b = mix(foot, white, snow);
              b = mix(b, air, mix(.55, .08, smoothstep(.0, .55, u)) * (1. - nearSun * .2));      // only its foot is in the haze
              b += uGlow * pow(mu, 22.) * .15;
              b = mix(b, air, smoothstep(.011, -.002, el));
              c = mix(c, b, cover);
            }
          }
          ${[3,2,1,0].map(e).join(`
`)}
          c += uGlow * (pow(mu, 60.) * .16 + pow(mu, 12.) * .035) * uSunVis;
        }
        gl_FragColor = vec4(c, 1.);
        ${Uh}
      }`}),s={value:new me(.7,.7)};i.uniforms={...Zt,uShift:t,uFuji:s};let o=-1,r=new ae(new Vr(1,32,16),i);return r.frustumCulled=!1,r.renderOrder=1e3,n.add(r),{dome:r,aimFuji(a,l,c=!1){let u=a.matrixWorld.elements,d=Math.atan2(-u[8],-u[10]),h=Math.atan(Math.tan(a.fov*Math.PI/360)*l),p=Math.atan2(la[0],la[1]),g=Math.min(.45,h*.5),y=f=>Math.abs(Math.atan2(Math.sin(f-p),Math.cos(f-p))),m=c?d-h*.38:[d+g,d-g].sort((f,x)=>y(x)-y(f))[y(d+g)>.3&&y(d-g)>.3?Math.random()<.5?0:1:0];s.value.set(Math.sin(m),Math.cos(m))},update(a,l,c,u,d=0,h=1,p=!1){d!==o&&(o=d,this.aimFuji(c,h,p)),Zt.uCloudSh.value.x+=a*42e-5,Zt.uCloudSh.value.y+=a*17e-5,Oh.forEach((g,y)=>{let m=l.x*g.drift/g.tile+g.at[0],f=l.z*g.drift/g.tile+g.at[1];t.value[y].set(m-Math.floor(m),f-Math.floor(f))}),Zt.uPix.value=Math.tan(c.fov*Math.PI/360)*2/Math.max(1,u)}}}function Bd(n,t){let e=_e({vs:`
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
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),i=new Map;return{material:e,add(s){let o=s.terrain,r=[],a=new Te;a.setAttribute("position",new Ue(o.position,3)),a.setAttribute("normal",new Ue(o.normal,4,!0)),a.setAttribute("aCol",new Ue(o.color,4,!0)),a.setAttribute("aW",new Ue(o.weights,4,!0)),a.setAttribute("aE",new Ue(o.extra,4,!0)),a.setAttribute("aF",new Ue(o.far,2)),o.parts.forEach((l,c)=>{if(!l.indices.length)return;let u=new Te;for(let[p,g]of Object.entries(a.attributes))u.setAttribute(p,g);u.setIndex(new Ue(l.indices,1));let d=l.box;u.boundingBox=new pi(new nt(d[0],d[1],d[2]),new nt(d[3],d[4],d[5])),u.boundingSphere=u.boundingBox.getBoundingSphere(new Ai);let h=new ae(u,e);h.matrixAutoUpdate=!1,h.castShadow=!1,h.renderOrder=5,t.anchor(h,s.z0),n.add(h),r.push(h)}),i.set(s.index,r)},remove(s){for(let o of i.get(s)??[])t.release(o),n.remove(o),o.geometry.dispose();i.delete(s)}}}function kd(n,t,e){let i=_e({transparent:!0,vs:`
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
      }`}),s=new Map;return{add(o,r){if(!r||!r.indices.length)return;let a=r.position.length/3,l=new Float32Array(a*4);for(let d=0;d<a;d++)l[d*4]=r.depth[d],l[d*4+1]=r.flow[d*2],l[d*4+2]=r.flow[d*2+1],l[d*4+3]=-.1;let c=new Te;c.setAttribute("position",new Ue(r.position,3)),c.setAttribute("normal",new Ue(new Float32Array(a*3).fill(0),3)),c.setAttribute("aWt",new Ue(l,4)),c.setIndex(new Ue(r.indices,1)),c.computeBoundingSphere();let u=new ae(c,i);u.matrixAutoUpdate=!1,u.renderOrder=8,t.anchor(u,r.zRef),n.add(u),s.set(o.index,u)},remove(o){let r=s.get(o.index);r&&(t.release(r),n.remove(r),r.geometry.dispose(),s.delete(o.index))}}}function ps(n,t=0,e=0){let i=2654435769^Math.imul(n|0,2246822507);return i=Math.imul(i^i>>>15,739982445),i^=Math.imul(t|0,3266489909),i=Math.imul(i^i>>>13,695872825),i^=Math.imul(e|0,668265263),i=Math.imul(i^i>>>16,374761393),(i^i>>>15)>>>0}var Wt=(n,t=0,e=0)=>ps(n,t,e)/4294967296;function Ln(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var fo=class{constructor(t){this.next=Ln(t)}range(t,e){return t+(e-t)*this.next()}int(t,e){return Math.floor(this.range(t,e+1))}sign(){return this.next()<.5?-1:1}chance(t){return this.next()<t}pick(t){return t[Math.floor(this.next()*t.length)]}shuffle(t){for(let e=t.length-1;e>0;e--){let i=Math.floor(this.next()*(e+1));[t[e],t[i]]=[t[i],t[e]]}return t}};function ua(n,t,e,i,{levels:s=7,cutoff:o=.5,anisotropy:r=4,colorSpace:a=Qn,wrap:l=!1}={}){let c=[{data:n,width:t,height:e}],u=o*255,d=i.map(g=>{let y=0;for(let m=g.y;m<g.y+g.h;m++)for(let f=g.x;f<g.x+g.w;f++)n[(m*t+f)*4+3]>u&&y++;return y/(g.w*g.h)}),h={data:n,width:t,height:e};for(let g=1;g<s;g++){let y=Math.max(1,h.width>>1),m=Math.max(1,h.height>>1),f=new Uint8Array(y*m*4),x=h.data,E=h.width;for(let T=0;T<m;T++)for(let _=0;_<y;_++){let v=0,M=0,P=0,R=0,U=0,F=0,W=0,O=0;for(let L=0;L<4;L++){let C=Math.min(h.width-1,_*2+(L&1)),N=(Math.min(h.height-1,T*2+(L>>1))*E+C)*4,A=x[N+3];v+=x[N]*A,M+=x[N+1]*A,P+=x[N+2]*A,U+=A,R+=A,F+=x[N],W+=x[N+1],O+=x[N+2]}let z=(T*y+_)*4;U>0?(f[z]=v/U,f[z+1]=M/U,f[z+2]=P/U):(f[z]=F/4,f[z+1]=W/4,f[z+2]=O/4),f[z+3]=R/4}let S={data:f,width:y,height:m};c.push(S),h=S}for(let g=c.length-2;g>=0;g--){let y=c[g],m=c[g+1],f=y.data;for(let x=0;x<y.height;x++)for(let E=0;E<y.width;E++){let S=(x*y.width+E)*4;if(f[S+3]>8)continue;let T=Math.min(m.width-1,E>>1),v=(Math.min(m.height-1,x>>1)*m.width+T)*4;f[S]=m.data[v],f[S+1]=m.data[v+1],f[S+2]=m.data[v+2]}}for(let g=1;g<c.length;g++){let y=c[g];for(let m=0;m<i.length;m++){let f=i[m],x=f.x>>g,E=f.y>>g,S=Math.max(x+1,f.x+f.w>>g),T=Math.max(E+1,f.y+f.h>>g),_=[];for(let R=E;R<T;R++)for(let U=x;U<S;U++)_.push(y.data[(R*y.width+U)*4+3]);if(!_.length||d[m]<=0)continue;_.sort((R,U)=>U-R);let v=Math.min(_.length-1,Math.max(0,Math.round(d[m]*_.length)-1)),M=Math.max(1,_[v]),P=Math.min(3.2,Math.max(1,(u+1)/M));for(let R=E;R<T;R++)for(let U=x;U<S;U++){let F=(R*y.width+U)*4+3;y.data[F]=Math.min(255,y.data[F]*P)}}}let p=new Ri(c[0].data,t,e,on,Ze);return p.mipmaps=c,p.generateMipmaps=!1,p.magFilter=Ge,p.minFilter=bn,p.anisotropy=r,p.colorSpace=a,p.wrapS=p.wrapT=l?di:hi,p.needsUpdate=!0,p}function kl(n,t){let e=document.createElement("canvas");e.width=n,e.height=t;let i=e.getContext("2d",{willReadFrequently:!0});return{canvas:e,ctx:i}}var xe=(n,t=0,e=0,i=1)=>`rgba(${Math.max(0,Math.min(255,n*255))|0},${Math.max(0,Math.min(255,t*255))|0},${Math.max(0,Math.min(255,e*255))|0},${i})`;function Hl(n,t,e){let i=n.getImageData(0,0,t,e);return new Uint8Array(i.data.buffer.slice(0))}var Bn=512,Gi=4,ve={OAK_A:0,OAK_B:1,BEECH:2,SPRUCE_A:3,SPRUCE_B:4,PINE_A:5,PINE_B:6,POPLAR:7,BIRCH:8,BUSH_A:9,BUSH_B:10,BRACKEN:11,SPRUCE_TOP:12,DENSE:13,BARK:14};function Vl(n){let t=5/(Bn*Gi),e=n%Gi,i=Math.floor(n/Gi);return[e/Gi+t,i/Gi+t,(e+1)/Gi-t,(i+1)/Gi-t]}function Uy(n,t,e,i,s){let o=i==="oak"?16:i==="tiny"?6:10,r=[],a=s()*6.28;for(let l=0;l<=o;l++){let c=l/o,u;i==="oak"?u=Math.sin(Math.PI*Math.pow(c,.72))*(.78+.34*Math.abs(Math.sin(c*Math.PI*4.1+a*.15))):i==="delta"?u=Math.pow(c<.32?c/.32:(1-c)/.68,.72)*(1+.06*Math.sin(c*34)):i==="birch"?u=Math.pow(c<.36?c/.36:(1-c)/.64,.8)*(1+.09*Math.sin(c*40)):u=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(c,.82))),.8),r.push([c*t,u*e*.5])}n.beginPath(),n.moveTo(0,0);for(let[l,c]of r)n.lineTo(l,c);for(let l=r.length-1;l>=0;l--)n.lineTo(r[l][0],-r[l][1]);n.closePath()}function Fh(n,t,e,i,s,o,r,a,l,c){n.save(),n.translate(e,i),n.rotate(s);let u=n.createLinearGradient(0,-r*.5,o*.25,r*.5);u.addColorStop(0,xe(l*1.14,c)),u.addColorStop(.48,xe(l*1.02,c)),u.addColorStop(.52,xe(l*.82,c*.8)),u.addColorStop(1,xe(l*.72,c*.8)),n.fillStyle=u,Uy(n,o,r,a,t),n.fill(),o>20&&(n.strokeStyle=xe(l*1.3,Math.min(1,c+.2),0,.75),n.lineWidth=Math.max(1,o*.028),n.beginPath(),n.moveTo(0,0),n.lineTo(o*.86,0),n.stroke()),n.restore()}function ms(n,t,e,i,s=.45){n.lineCap="round";for(let o=0;o<t.length-1;o++){let r=o/(t.length-1);n.strokeStyle=xe(s,.2,1),n.lineWidth=e+(i-e)*r,n.beginPath(),n.moveTo(t[o][0],t[o][1]),n.lineTo(t[o+1][0],t[o+1][1]),n.stroke()}}function Us(n,t,e,i=8){let s=[];for(let o=0;o<=i;o++){let r=o/i,a=1-r;s.push([a*a*n[0]+2*a*r*t[0]+r*r*e[0],a*a*n[1]+2*a*r*t[1]+r*r*e[1]])}return s}function po(n,t,{shape:e,leaf:i,aspect:s,count:o,blobs:r,spread:a,blobR:l,yellowBias:c=.35,squash:u=1,twigs:d=!0}){let h=Bn,p=h*.5,g=h*.5,y=[{x:p,y:g,r:l*1.35*h}],m=t()*6.28;for(let E=0;E<r;E++){let S=m+E/r*6.283+(t()-.5)*.9,T=a*h*(.7+.5*t());y.push({x:p+Math.cos(S)*T,y:g+Math.sin(S)*T*u,r:l*h*(.65+.55*t())})}if(d)for(let E=1;E<y.length;E++){let S=y[E];ms(n,Us([p+(t()-.5)*30,h*.8],[p,g],[S.x,S.y]),7,2,.4)}let f=y.reduce((E,S)=>E+S.r*S.r,0),x=[];for(let E of y){let S=Math.round(o*E.r*E.r/f),T=.86+t()*.28,_=c+(t()-.5)*.35;for(let v=0;v<S;v++){let M=t()*6.283,P=Math.pow(t(),.55),R=E.x+Math.cos(M)*P*E.r,U=E.y+Math.sin(M)*P*E.r*u,F=t();x.push({x:R,y:U,a:M+(t()-.5)*1.7+.35*Math.sin(M),depth:F,lum:(.3+.58*Math.pow(F,1.15))*T+(t()-.5)*.14,yellow:Math.max(0,Math.min(1,_+(t()-.5)*.5+F*.18-.08))})}}x.sort((E,S)=>E.depth-S.depth);for(let E of x){let S=i*h*(.74+t()*.5),T=E.x+Math.cos(E.a)*S,_=E.y+Math.sin(E.a)*S;T<10||T>h-10||_<10||_>h-10||E.x<10||E.x>h-10||E.y<10||E.y>h-10||Fh(n,t,E.x,E.y,E.a,S,S*s*(.85+t()*.3),e,E.lum,E.yellow)}}function Bh(n,t,e,i,s,o,r,a){n.strokeStyle=xe(r,a),n.lineWidth=o,n.beginPath(),n.moveTo(t,e),n.lineTo(t+Math.cos(i)*s,e+Math.sin(i)*s),n.stroke()}function Hd(n,t,e){let i=Bn,s=(t()-.5)*.05,o=l=>i*(.5+s*Math.sin(l*Math.PI));n.lineCap="round";let r=[];for(let l=.03;l<.9;l+=e?.052:.044)for(let c of[-1,1]){let u=l+(t()-.5)*.03;if(t()<.07)continue;let d=i*(.4*Math.pow(1-u,.75)+.05)*(.72+t()*.45),h=c*(.72+t()*.36-u*.12);r.push({u,ang:h,len:d,layer:t()})}r.sort((l,c)=>l.layer-c.layer),ms(n,[[i*.01,o(0)],[i*.5,o(.5)],[i*.93,o(.93)]],11,3,.4);let a=(l,c,u)=>{for(let d=0;d<l.length-1;d++){let[h,p]=l[d],[g,y]=l[d+1],m=Math.atan2(y-p,g-h),f=Math.hypot(g-h,y-p),x=Math.max(1,Math.round(f/4.2));for(let E=0;E<x;E++){let S=E/x,T=h+(g-h)*S,_=p+(y-p)*S,v=(d+S)/(l.length-1),M=Math.max(0,(v-.62)/.38)*u;for(let P of[-1,1]){let R=m+P*(.5+t()*.75),U=i*(.022+t()*.018)*(1-v*.3);T+Math.cos(R)*U<4||T+Math.cos(R)*U>i-4||_+Math.sin(R)*U<4||_+Math.sin(R)*U>i-4||Bh(n,T,_,R,U,3.1,c*(.72+t()*.55)+M*.22,.2+M*.7+t()*.15)}}}};for(let l of r){let c=i*l.u,u=o(l.u),d=Math.min(i*.975,c+Math.cos(l.ang)*l.len),h=Math.max(i*.03,Math.min(i*.97,u+Math.sin(l.ang)*l.len)),p=[(c+d)/2+l.len*.1,(u+h)/2],g=Us([c,u],p,[d,h],7);ms(n,g,3.4,1.4,.34),a(g,.34+l.layer*.34,.9);for(let y=2;y<g.length-1;y+=2){let[m,f]=g[y],x=l.ang+(t()<.5?-.8:.8),E=l.len*.28*(.6+t()*.6),S=[Math.min(i*.97,m+Math.cos(x)*E),Math.max(i*.03,Math.min(i*.97,f+Math.sin(x)*E))],T=[[m,f],[(m+S[0])/2+3,(f+S[1])/2],S];a(T,.38+l.layer*.34,1)}}a([[i*.05,o(.05)],[i*.5,o(.5)],[i*.97,o(.97)]],.62,.8)}function zy(n,t){let e=Bn,i=e*.5;ms(n,[[i,e*.99],[i,e*.04]],12,2,.35);for(let s=0;s<74;s++){let o=Math.pow(s/74,.92),r=e*(.97-o*.9),a=e*(.44*(1-o)+.035)*(.65+t()*.5),l=s%2?1:-1,c=[i+l*a,r+a*(.22+t()*.3)],u=Us([i,r],[i+l*a*.55,r-a*.08],c,7);for(let d=0;d<u.length-1;d++){let[h,p]=u[d],[g,y]=u[d+1],m=Math.atan2(y-p,g-h);for(let f=0;f<4;f++){let x=f/4,E=h+(g-h)*x,S=p+(y-p)*x;for(let T of[-1,1]){let _=m+T*(.6+t()*.8),v=e*(.018+t()*.018),M=d/u.length;Bh(n,E,S,_,v,3,.3+t()*.34+M*.24,.2+M*.4)}}}}}function Vd(n,t,e){let i=Bn,s=[i*.5,i*.86],o=e?11:9,r=[];for(let a=0;a<o;a++){let l=-Math.PI/2+((a+.5)/o-.5)*3.5+(t()-.5)*.35,c=i*(.16+t()*.2),u=[s[0]+Math.cos(l)*c*1.22,s[1]-i*.12+Math.sin(l)*c*.95];r.push({end:u,a:l,layer:t()})}r.push({end:[i*.5,i*.48],a:-Math.PI/2,layer:.9}),r.push({end:[i*.38,i*.62],a:-2.2,layer:.2}),r.push({end:[i*.64,i*.6],a:-.9,layer:.4}),r.sort((a,l)=>a.layer-l.layer),n.lineCap="round";for(let a of r){let l=[(s[0]+a.end[0])/2,(s[1]+a.end[1])/2+i*.05],c=Us(s,l,a.end,8);ms(n,c,8,3.5,.42);let u=.34+a.layer*.36;for(let d=0;d<150;d++){let h=.5+Math.pow(t(),.7)*.5,p=Math.min(c.length-2,Math.floor(h*(c.length-1))),g=h*(c.length-1)-p,y=c[p][0]+(c[p+1][0]-c[p][0])*g,m=c[p][1]+(c[p+1][1]-c[p][1])*g,f=a.a+(t()-.5)*(h>.92?3.4:2.5),x=i*(.085+t()*.085),E=y+Math.cos(f)*x,S=m+Math.sin(f)*x;if(E<6||E>i-6||S<6||S>i-6)continue;let T=u*(.7+t()*.6)+(h-.5)*.25;Bh(n,y,m,f,x,2.5,T,.25+t()*.3+(h-.7)*.5)}}}function Oy(n,t){let e=Bn,i=[];for(let s=0;s<17;s++){let o=e*(.14+.72*((s+t())/17)),r=e*(.04+t()*.26+Math.abs(o/e-.5)*.18);i.push({x:o,y:r,len:e*(.38+t()*.34),sway:(t()-.5)*.24,layer:t()})}i.sort((s,o)=>s.layer-o.layer),ms(n,Us([e*.5,e*.02],[e*.34,e*.06],[e*.14,e*.25]),5,2,.35),ms(n,Us([e*.5,e*.02],[e*.66,e*.06],[e*.86,e*.25]),5,2,.35);for(let s of i){let o=[s.x+s.sway*e,Math.min(e*.93,s.y+s.len)],r=Us([s.x,s.y],[s.x+(s.x-e*.5)*.18,s.y+s.len*.4],o,12);ms(n,r,2.4,1,.34);for(let a=1;a<r.length;a++)for(let l=0;l<3;l++){let[c,u]=r[a],d=(a+l)%2?1:-1,h=Math.PI/2+d*(.35+t()*1),p=e*(.04+t()*.024),g=c+(t()-.5)*14,y=u+(t()-.5)*20;g<16||g>e-16||y>e-40||y<10||Fh(n,t,g,y,h,p,p*.74,"birch",.42+s.layer*.34+t()*.22,.3+t()*.6)}}}function Fy(n,t){let e=Bn,i=[e*.5,e*.95],s=9;for(let o=0;o<s;o++){let r=((o+.5)/s-.5)*2.5+(t()-.5)*.25,a=e*(.48+t()*.3),l=[i[0]+Math.sin(r)*a*.45,i[1]-Math.cos(r)*a*.85],c=[i[0]+Math.sin(r)*a*.75,i[1]-Math.cos(r)*a*.72],u=Us(i,l,c,14);ms(n,u,4,1,.5);let d=.4+t()*.45,h=t();for(let p=2;p<u.length;p++){let g=p/u.length,[y,m]=u[p],f=Math.atan2(m-u[p-1][1],y-u[p-1][0]),x=e*.13*Math.sin(Math.PI*Math.min(.98,g*.92+.06))*(.8+t()*.35);for(let E of[-1,1]){let S=f+E*(.95+t()*.2),T=y+Math.cos(S)*x,_=m+Math.sin(S)*x;T<8||T>e-8||_<8||_>e-8||Fh(n,t,y,m,S,x,x*.3,"oak",d*(.85+t()*.3),h)}}}}function By(n,t){let e=Bn;n.fillStyle=xe(.52),n.fillRect(0,0,e,e);for(let i=0;i<900;i++){let s=t()*e,o=t()*e;n.strokeStyle=xe(.25+t()*.65,0,0,.75),n.lineWidth=2+t()*8,n.beginPath(),n.moveTo(s,o),n.lineTo(s+(t()-.5)*18,o+20+t()*90),n.stroke()}}function Gd(){let n=Bn*Gi,{ctx:t}=kl(n,n),e=[o=>po(t,o,{shape:"oak",leaf:.118,aspect:.62,count:235,blobs:6,spread:.24,blobR:.15,yellowBias:.32}),o=>po(t,o,{shape:"oak",leaf:.112,aspect:.6,count:175,blobs:7,spread:.27,blobR:.12,yellowBias:.46}),o=>po(t,o,{shape:"oval",leaf:.092,aspect:.64,count:290,blobs:7,spread:.24,blobR:.14,yellowBias:.4}),o=>Hd(t,o,0),o=>Hd(t,o,1),o=>Vd(t,o,0),o=>Vd(t,o,1),o=>po(t,o,{shape:"delta",leaf:.074,aspect:.82,count:330,blobs:6,spread:.23,blobR:.14,yellowBias:.45,squash:1.2}),o=>Oy(t,o),o=>po(t,o,{shape:"oval",leaf:.066,aspect:.62,count:470,blobs:8,spread:.25,blobR:.13,yellowBias:.34}),o=>po(t,o,{shape:"delta",leaf:.062,aspect:.7,count:390,blobs:8,spread:.27,blobR:.12,yellowBias:.55}),o=>Fy(t,o),o=>zy(t,o),o=>po(t,o,{shape:"oval",leaf:.075,aspect:.7,count:520,blobs:7,spread:.23,blobR:.17,yellowBias:.38,twigs:!1}),o=>By(t,o)],i=[];e.forEach((o,r)=>{let a=r%Gi*Bn,l=Math.floor(r/Gi)*Bn;i.push({x:a,y:l,w:Bn,h:Bn}),t.save(),t.beginPath(),t.rect(a,l,Bn,Bn),t.clip(),t.translate(a,l),o(Ln(1e3+r*77)),t.restore()});let s=Hl(t,n,n);return ua(s,n,n,i,{levels:7,cutoff:.45,anisotropy:4})}function ha(n,t,e){let i=Ln(n),s=new Float32Array(t*e);for(let o=0;o<s.length;o++)s[o]=i();return(o,r)=>{let a=Math.floor(o),l=Math.floor(r),c=o-a,u=r-l,d=(a%t+t)%t,h=(l%e+e)%e,p=(d+1)%t,g=(h+1)%e,y=c*c*(3-2*c),m=u*u*(3-2*u),f=s[h*t+d],x=s[h*t+p],E=s[g*t+d],S=s[g*t+p];return f+(x-f)*y+(E-f)*m+(f-x-E+S)*y*m}}function Wd(){let i=new Uint8Array(4194304),s=ha(5,16,16),o=ha(9,32,64),r=ha(13,64,256),a=ha(21,8,32),l=ha(23,12,24),c=Ln(41),u=(f,x,E)=>{let S=Ln(E),T=[];for(let _=0;_<x;_++)for(let v=0;v<f;v++)T.push([S(),S(),S()]);return(_,v)=>{let M=_*f,P=v*x,R=Math.floor(M),U=Math.floor(P),F=9,W=9,O=0;for(let z=-1;z<=1;z++)for(let L=-1;L<=1;L++){let C=(R+L+f*4)%f,B=(U+z+x*4)%x,N=T[B*f+C],A=R+L+N[0]-M,b=(U+z+N[1]-P)*.7,I=Math.hypot(A,b);I<F?(W=F,F=I,O=N[2]):I<W&&(W=I)}return[W-F,O]}},d=u(8,9,3),h=u(10,40,7),p=[];for(let f=0;f<240;f++)p.push({x:c()*256,y:c()*1024,w:6+c()*34,h:1.5+c()*4});let g=[];for(let f=0;f<13;f++)g.push({x:c()*256,y:c()*1024,w:16+c()*46,h:18+c()*60});let y=(f,x,E)=>{let S=Math.abs(f-x)%E;return S>E/2?E-S:S};for(let f=0;f<1024;f++){let x=f/1024;for(let E=0;E<1024;E++){let S=E/256|0,T=E%256,_=T/256,v=.6,M=0;if(S===0){let R=(s(_*16,x*16)-.5)*2.6+(a(_*8,x*32)-.5)*.9,U=Math.abs(o(_*11+R,x*9)-.5)*2,F=Math.abs(r(_*30+R*1.7,x*34)-.5)*2;v=.24+Math.pow(Math.min(1,U*2.1),.7)*.46+F*.2+(r(_*64,x*200)-.5)*.24}else if(S===1){let[R,U]=d(_+(s(_*16,x*16)-.5)*.16,x+(a(_*8,x*32)-.5)*.05),F=Math.min(1,R*2.4),W=(o(_*22,x*52)-.5)*.34+(r(_*52,x*150)-.5)*.24;v=.36+F*(.3+U*.24)+W}else if(S===2){v=.86+(o(_*32,x*64)-.5)*.16+(a(_*8,x*32)-.5)*.18;for(let R of p)if(!(Math.abs(f-R.y)>R.h)&&y(T,R.x,256)<R.w*.5*(1-Math.abs(f-R.y)/R.h)){M=.75,v*=.45;break}for(let R of g){let U=y(T,R.x,256)/R.w,F=y(f,R.y,1024)/R.h;if(U*U+F*F<.25+l(_*12,x*24)*.7){M=1,v=.16+r(_*64,x*256)*.2;break}}}else{let[R,U]=h(_,x);v=.3+Math.min(1,R*3)*(.35+U*.35)+(r(_*64,x*256)-.5)*.24}let P=(f*1024+E)*4;i[P]=Math.max(0,Math.min(255,v*255)),i[P+1]=M*255,i[P+2]=0,i[P+3]=255}}let m=ua(i,1024,1024,[{x:0,y:0,w:1024,h:1024}],{levels:8,anisotropy:4});return m.wrapT=di,m}var Ut=(n=0,t=0,e=0)=>new nt(n,t,e),ti=Ut(0,1,0),zs=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.data=[],this.col=[],this.idx=[],this.n=0}vert(t,e,i,s,o,r){return this.pos.push(t.x,t.y,t.z),this.nor.push(e.x,e.y,e.z),this.uv.push(i,s),this.data.push(o[0],o[1],o[2],o[3]),this.col.push(r[0],r[1],r[2]),this.n++}tri(t,e,i){this.idx.push(t,e,i)}build(){let t=new Te;return t.setAttribute("position",new le(this.pos,3)),t.setAttribute("normal",new le(this.nor,3)),t.setAttribute("uv",new le(this.uv,2)),t.setAttribute("aData",new le(this.data,4)),t.setAttribute("aColor",new le(this.col,3)),t.setIndex(this.n>65535?new no(this.idx,1):new eo(this.idx,1)),t}get triangles(){return this.idx.length/3}},fa=Ut(),Xd=Ut(),Wl=Ut(),Gl=Ut();function da(n,t,e,i,s){let{pts:o,radii:r}=t,a=null,l=0,c=[],u=Vl(ve.BARK),d=Math.max(.9,Math.PI*2*(r[0]*.8)*4);for(let h=0;h<o.length;h++){fa.copy(o[Math.min(o.length-1,h+1)]).sub(o[Math.max(0,h-1)]).normalize(),a||(a=Ut(1,0,0),Math.abs(fa.x)>.9&&a.set(0,0,1)),a.addScaledVector(fa,-a.dot(fa)).normalize();let p=Ut().crossVectors(fa,a).normalize();h>0&&(l+=o[h].distanceTo(o[h-1]));let g=[],y=i.color(o[h].y,t),m=i.ao?i.ao(o[h].y,t):1;for(let f=0;f<=e;f++){let x=f/e*Math.PI*2,E=Ut().addScaledVector(a,Math.cos(x)).addScaledVector(p,Math.sin(x)),S=Ut().copy(o[h]).addScaledVector(E,r[h]),T,_;s?(T=u[0]+(u[2]-u[0])*(f/e)*.5,_=u[1]+(u[3]-u[1])*Math.min(1,l/14)):(T=(t.strip??i.strip)*.25+f/e*.25,_=l/d),g.push(n.vert(S,E,T,_,[m,0,0,1],y))}c.push(g)}for(let h=0;h<c.length-1;h++)for(let p=0;p<e;p++){let g=c[h][p],y=c[h][p+1],m=c[h+1][p],f=c[h+1][p+1];n.tri(g,y,m),n.tri(y,f,m)}}function ky(n,t,e,i,s=Ut()){return Xd.set((n.x-t.c.x)/t.r.x,(n.y-t.c.y)/t.r.y,(n.z-t.c.z)/t.r.z).normalize(),s.copy(Xd).multiplyScalar(t.outer??.62),e&&(Wl.copy(n).sub(e).normalize(),s.addScaledVector(Wl,.5)),Gl.copy(i),Gl.dot(s)<0&&Gl.negate(),s.addScaledVector(Gl,.22),s.y+=.12,s.normalize()}function Hy(n,t,e){let i=Math.hypot((n.x-t.c.x)/t.r.x,(n.y-t.c.y)/t.r.y,(n.z-t.c.z)/t.r.z),s=Os(.22,1.02,i),o=Os(t.c.y-t.r.y,t.c.y+t.r.y*.6,n.y),r=(.2+.8*s)*(.55+.45*o);return e&&(Wl.copy(n).sub(e).normalize(),r*=.74+.26*(Wl.y*.5+.5)),[Math.min(1,r*1.12),Os(.55,1,i)]}var Os=(n,t,e)=>{let i=Math.max(0,Math.min(1,(e-n)/(t-n)));return i*i*(3-2*i)};function qd(n,t,e,i=1,s=!1){let{c:o,r,u:a,cell:l}=t,c=t.w*i,u=t.h*i,d=Vl(l),h=Ut().crossVectors(r,a).normalize(),p=[[-1,-1],[1,-1],[1,1],[-1,1]],g=[],y=t.col,m=(x,E,S)=>{let T=Ut().copy(o).addScaledVector(r,x*c*.5).addScaledVector(a,E*u*.5).addScaledVector(h,S),_=ky(T,e,t.clump,h),[v,M]=Hy(T,e,t.clump),P=d[0]+(d[2]-d[0])*(x*.5+.5),R=d[1]+(d[3]-d[1])*(.5-E*.5);return n.vert(T,_,P,R,[v*(t.ao??1),t.flutter??.55+.45*Math.abs(x*E),M,0],y)};for(let[x,E]of p)g.push(m(x,E,0));let f=s?0:(t.cup??.17)*Math.min(c,u);if(f===0)n.tri(g[0],g[1],g[2]),n.tri(g[0],g[2],g[3]);else{let x=m(0,0,f);for(let E=0;E<4;E++)n.tri(g[E],g[(E+1)%4],x)}}function Yd(n,t,e,i,s=1){let o=Vl(t.cell),r=Ut().crossVectors(ti,t.dir).normalize(),a=[];for(let l=0;l<=i;l++){let c=l/i,u=Ut().copy(t.base).addScaledVector(t.dir,t.len*c);u.y+=t.len*(-t.droop*Math.sin(c*Math.PI*.62)+t.lift*c*c*c);let d=[];for(let h=-1;h<=1;h++){let p=Ut().copy(u).addScaledVector(r,h*t.width*.5*s);p.y-=Math.abs(h)*t.width*t.roof*s;let g=Ut(p.x,0,p.z).normalize(),y=Ut().copy(g).multiplyScalar(.75).addScaledVector(ti,.62).addScaledVector(r,h*.5).normalize(),m=Math.hypot(p.x/e.r.x,p.z/e.r.z),f=1-Math.max(0,Math.min(1,(p.y-e.c.y+e.r.y)/(e.r.y*2))),x=Os(.05,.85,m/Math.max(.18,f)),E=Os(0,e.r.y*1.4,p.y),S=(.24+.76*(.35*x+.65*c))*(.6+.4*E)*(h===0?.86:1),T=o[0]+(o[2]-o[0])*c,_=o[1]+(o[3]-o[1])*(.5+h*.5);d.push(n.vert(p,y,T,_,[S,c*.7,Os(.5,1,c),0],t.col))}a.push(d)}for(let l=0;l<i;l++)for(let c=0;c<2;c++){let u=a[l][c],d=a[l][c+1],h=a[l+1][c],p=a[l+1][c+1];n.tri(u,h,d),n.tri(d,h,p)}}function Gh(n,t,e,i,s){let o=[1,s,0,0],r=n.vert(t,ti,0,0,o,i),a=e.map(l=>n.vert(l,ti,0,0,o,i));for(let l=0;l<a.length;l++)n.tri(r,a[l],a[(l+1)%a.length])}function kh(n,t,e,i,s){let{c:o,r,u:a}=t,l=[],c=s()*6.283;for(let u=0;u<e;u++){let d=c+u/e*Math.PI*2,h=(u%2?.42+s()*.16:.84+s()*.26)*i;l.push(Ut().copy(o).addScaledVector(r,Math.cos(d)*h*t.w*.5).addScaledVector(a,Math.sin(d)*h*t.h*.5))}Gh(n,o.clone(),l,t.col,.6)}function Hh(n,t,e){let i=(o,r)=>Ut().copy(t.c).addScaledVector(t.r,o*t.w*.5).addScaledVector(t.u,r*t.h*.5),s=[i(0,1)];for(let o of[-1,1]){let a=[.45,-.1,-.62,-.95].map((l,c)=>{let u=(1-(l+1)/2)*.82+.06;return[i(o*u*(.8+e()*.3),l),i(o*u*.45,l-.16)]}).flat();s.push(...o<0?a:a.reverse())}Gh(n,i(0,-.35),s,t.col,.1)}function Vh(n,t,e,i){let s=Ut().crossVectors(ti,t.dir).normalize(),o=(l,c)=>{let u=Ut().copy(t.base).addScaledVector(t.dir,t.len*l).addScaledVector(s,c*t.width*.5*i);return u.y+=t.len*(-t.droop*Math.sin(l*Math.PI*.62)+t.lift*l*l*l)-Math.abs(c)*t.width*t.roof*i,u},r=e>2?[[.2,.82],[.34,.34],[.52,.84],[.66,.28],[.8,.56]]:[[.4,.84]],a=[o(0,0)];for(let[l,c]of r)a.push(o(l,c));a.push(o(1.02,0));for(let l=r.length-1;l>=0;l--)a.push(o(r[l][0],-r[l][1]));Gh(n,o(.46,0),a,t.col,.5)}function Vy(n,t){let i=new Float32Array(11);for(let a of n)for(let l=0;l<a.pos.length;l+=3){let c=a.pos[l+1],u=Math.max(0,Math.min(10,Math.floor(c/t*11)));i[u]=Math.max(i[u],Math.abs(a.pos[l]))}let s=[],o=[];for(let a=0;a<=11;a++){let l=a/11*t,c=a===11?.05:(i[a]*.8+(a>0?i[a-1]:i[a])*.1)*(a%2?1:.84);if(s.push(-c,l,0,c,l,0),a<11){let u=a*2;o.push(u,u+1,u+2,u+1,u+3,u+2)}}let r=new Te;return r.setAttribute("position",new le(s,3)),r.setIndex(o),r}var Fs=class{constructor(t){this.rand=Ln(t),this.tubes=[],this.cards=[],this.midCards=[],this.sprays=[],this.midSprays=[]}range(t,e){return t+(e-t)*this.rand()}pick(t){return t[Math.floor(this.rand()*t.length)]}unit(t=Ut()){let e=this.range(-1,1),i=this.range(0,Math.PI*2),s=Math.sqrt(1-e*e);return t.set(s*Math.cos(i),e,s*Math.sin(i))}jitterColor(){return[this.range(-1,1),this.range(-1,1),this.rand()]}limb(t,e,i,s,o,{segments:r=4,pull:a=ti,strength:l=.18,wander:c=.14,level:u=1,strip:d}={}){let h=[t.clone()],p=[s],g=e.clone().normalize(),y=t.clone();for(let f=1;f<=r;f++)g.addScaledVector(a,l).addScaledVector(this.unit(),c).normalize(),y.addScaledVector(g,i/r),h.push(y.clone()),p.push(s+(o-s)*(f/r));let m={pts:h,radii:p,level:u,strip:d};return this.tubes.push(m),m}pointOn(t,e,i=Ut()){let s=e*(t.pts.length-1),o=Math.min(t.pts.length-2,Math.floor(s));return i.copy(t.pts[o]).lerp(t.pts[o+1],s-o)}radiusOn(t,e){let i=e*(t.radii.length-1),s=Math.min(t.radii.length-2,Math.floor(i));return t.radii[s]+(t.radii[s+1]-t.radii[s])*(i-s)}clump(t,e,{count:i,size:s,cells:o,crown:r,flat:a=1,upBias:l=0,hang:c=!1,upright:u=!1,aspect:d=1,midCount:h=3,midSize:p=1.55,midCells:g}){let y=this.jitterColor(),m=Ut().copy(t).sub(r.c);m.x/=r.r.x,m.y/=r.r.y,m.z/=r.r.z,m.normalize();let f=(x,E,S,T,_)=>{for(let v=0;v<E;v++){let M=this.unit();M.dot(m)<-.25&&this.rand()<.6&&M.negate();let P=(.32+.68*Math.sqrt(this.rand()))*_,R=Ut(M.x*e*P,M.y*e*P*a,M.z*e*P).add(t),U=Ut().copy(M).multiplyScalar(.9).addScaledVector(m,.55).addScaledVector(this.unit(),.75);U.y+=l,U.normalize();let F,W;if(c||u){let L=u?.32:.12;F=Ut(this.range(-L,L),1,this.range(-L,L)).normalize(),U.y*=.25,U.normalize(),W=Ut().crossVectors(F,U).normalize()}else{let L=l>.5?Ut().copy(M).addScaledVector(ti,.8):this.unit().addScaledVector(ti,.7);W=Ut().crossVectors(L.normalize(),U),W.lengthSq()<1e-4&&W.set(1,0,0),W.normalize(),F=Ut().crossVectors(U,W).normalize()}let O=s*S*this.range(.82,1.2),z=[y[0]+this.range(-.35,.35),y[1]+this.range(-.35,.35),this.rand()];x.push({c:R,r:W,u:F,w:O,h:O*d,cell:this.pick(T),clump:t,col:z,flutter:void 0})}};f(this.cards,i,1,o,1),f(this.midCards,h,p,g||o,.55)}},ir={OAK:0,PINE:1,BIRCH:2,SPRUCE:3},Xl=(n,t,e)=>()=>[n,t,e];function Zd(n,t){let e=new Fs(n),i=t===0,s={c:Ut(0,i?7.3:8.3,0),r:i?Ut(6.1,4.9,5.9):Ut(4.6,6.1,4.6)},o=i?2.5:2.9,r=Ut(e.range(-.12,.12),0,e.range(-.12,.12)),a=e.limb(Ut(0,0,0),Ut(r.x,1,r.z),o,i?.45:.37,i?.34:.3,{segments:4,strength:.4,wander:.05,level:0});a.radii[0]*=1.55,a.radii[1]*=1.06;let l=a.pts[a.pts.length-1],c=i?7:6,u=[],d=m=>{let f=Ut((m.x-s.c.x)/s.r.x,(m.y-s.c.y)/s.r.y,(m.z-s.c.z)/s.r.z),x=f.length();return x>.86&&(f.multiplyScalar(.86/x),m.set(s.c.x+f.x*s.r.x,s.c.y+f.y*s.r.y,s.c.z+f.z*s.r.z)),m},h=e.range(0,6.28);for(let m=0;m<c;m++){let f=h+m*2.39996+e.range(-.3,.3),x=i?e.range(.14,.95):e.range(.45,1.15),E=Ut(Math.cos(f)*Math.cos(x),Math.sin(x),Math.sin(f)*Math.cos(x)),S=e.pointOn(a,e.range(.78,1)),T=i?e.range(3.6,5.4):e.range(3,4.6),_=e.limb(S,E,T,.2,.07,{segments:4,strength:.16,wander:.2,level:1});u.push(d(_.pts[_.pts.length-1].clone()));for(let v=0;v<3;v++){let M=.42+v*.24+e.range(-.08,.08),P=e.pointOn(_,Math.min(1,M)),R=Ut().copy(E).addScaledVector(e.unit(),.8).addScaledVector(ti,.35).normalize(),U=e.limb(P,R,e.range(1.4,2.4),e.radiusOn(_,Math.min(1,M))*.66,.025,{segments:3,strength:.18,wander:.22,level:2});u.push(d(U.pts[U.pts.length-1].clone()))}}let p=e.limb(l,Ut(e.range(-.2,.2),1,e.range(-.2,.2)),i?5.2:7.6,.25,.05,{segments:5,strength:.25,wander:.14,level:1});u.push(d(p.pts[5].clone()),d(p.pts[3].clone().add(Ut(e.range(-1.5,1.5),.4,e.range(-1.5,1.5)))));let g=i?19:23;for(let m=0;m<g;m++){let f=.96-(m+.5)/g*1.7,x=Math.sqrt(Math.max(0,1-f*f)),E=m*2.39996+h,S=e.range(.66,.86);u.push(Ut(s.c.x+Math.cos(E)*x*s.r.x*S,s.c.y+f*s.r.y*S,s.c.z+Math.sin(E)*x*s.r.z*S))}let y=[];for(let m of u){if(y.some(x=>x.distanceTo(m)<1))continue;y.push(m);let f=e.range(1.08,1.6)*(i?1.03:.95);e.clump(m,f,{count:Math.round(14*(f/1.25)),size:i?1.16:1.06,crown:s,cells:i?[ve.OAK_A,ve.OAK_A,ve.OAK_B]:[ve.BEECH,ve.BEECH,ve.OAK_B],midCount:5,midSize:1.46,midCells:i?[ve.OAK_A,ve.DENSE,ve.OAK_B]:[ve.BEECH,ve.DENSE]})}for(let m=0;m<9;m++){let f=m*2.39996,x=Ut(s.c.x+Math.cos(f)*s.r.x*.28,s.c.y+(m/8-.5)*s.r.y*.9,s.c.z+Math.sin(f)*s.r.z*.28),E=Ut(Math.cos(f+1.3),e.range(-.3,.3),Math.sin(f+1.3)).normalize(),S=Ut(e.range(-.3,.3),1,e.range(-.3,.3)).normalize();E.addScaledVector(S,-E.dot(S)).normalize();let T={c:x,r:E,u:S,w:s.r.x*.62,h:s.r.y*.58,cell:ve.DENSE,clump:x,col:e.jitterColor(),cup:.2,ao:.62,flutter:.3};e.cards.push(T),e.midCards.push({...T,w:T.w*1.12,h:T.h*1.12})}return{g:e,crown:s,bark:{strip:ir.OAK,color:Xl(.105,.088,.066),ao:m=>m>o+1.2?.4:.85}}}function $d(n,t){let e=new Fs(n),i=t?18.5:16.5,s=t?2.55:3.25,o=t?2.1:1.25,r={c:Ut(0,i*.5,0),r:Ut(s,i*.5,s)};e.limb(Ut(0,0,0),ti,i-.4,t?.27:.32,.025,{segments:7,strength:.4,wander:.012,level:0}).radii[0]*=1.35;let a=[ve.SPRUCE_A,ve.SPRUCE_B],l=o,c=0;for(;l<i-1.05;){let d=(l-o)/(i-o),h=d>.82?4:5,p=e.range(0,6.28);for(let g=0;g<h;g++){if(t&&e.rand()<.16&&d<.7)continue;let y=p+g/h*6.283+e.range(-.35,.35),m=(s*Math.pow(1-d,.8)+.46)*e.range(.72,1.16),f=-.2+d*.72+e.range(-.14,.14),x=Ut(Math.cos(y)*Math.cos(f),Math.sin(f),Math.sin(y)*Math.cos(f)),E=Ut(Math.cos(y)*.08,l+e.range(-.2,.2),Math.sin(y)*.08),S=e.jitterColor(),T={base:E,dir:x,len:m,width:m*e.range(.62,.86)+.16,droop:e.range(.1,.26)*(1-d*.6),lift:e.range(.04,.2),roof:e.range(.14,.27),cell:e.pick(a),col:S};if(e.sprays.push(T),c%2===0&&e.midSprays.push(T),m>.9){let _=Ut().copy(E).addScaledVector(x,m*.55);_.y-=m*.16+.12;let v=Ut(x.x,x.y*.4,x.z).normalize();e.cards.push({c:_,r:v,u:ti.clone(),w:m*.82,h:m*.4+.2,cell:e.pick(a),clump:Ut(0,_.y,0),col:S,cup:0,ao:.72})}c++}l+=e.range(.4,.56)*(1-d*.28)}let u=(d,h,p,g,y,m)=>{for(let f=0;f<y;f++){let x=f/y*Math.PI+e.range(-.15,.15);d.push({c:Ut(0,(h+p)/2,0),r:Ut(Math.cos(x),0,Math.sin(x)),u:ti.clone(),w:g,h:p-h,cell:ve.SPRUCE_TOP,clump:Ut(0,(h+p)/2,0),col:e.jitterColor(),cup:0,ao:m,flutter:.15})}};return u(e.cards,i-3.1,i+.25,1.75,3,1),u(e.cards,o+.4,i-1.8,s*1.15,3,.45),u(e.midCards,i-3.6,i+.3,2.1,2,1),u(e.midCards,o-.2,i-1.2,s*1.65,3,.62),{g:e,crown:r,conifer:!0,bark:{strip:ir.SPRUCE,color:Xl(.12,.085,.062),ao:()=>.6}}}function Kd(n,t){let e=new Fs(n),i=t?13.5:16.2,s=t?4.6:8.6,o={c:Ut(0,(s+i)*.5+.7,0),r:Ut(t?3.4:4.1,(i-s)*.66,t?3.4:4.1),outer:.42},r=e.limb(Ut(0,0,0),Ut(e.range(-.07,.07),1,e.range(-.07,.07)),i-.9,t?.25:.31,.07,{segments:8,strength:.22,wander:.045,level:0});r.radii[0]*=1.4;for(let h=0;h<5;h++){let p=e.range(.3,s/i),g=e.range(0,6.28);e.limb(e.pointOn(r,p),Ut(Math.cos(g),e.range(-.15,.25),Math.sin(g)),e.range(.35,1.1),.045,.012,{segments:2,strength:.02,wander:.25,level:2})}let a=(h,p)=>{let g=e.range(1,1.38)*p;e.clump(h,g,{count:Math.round(22*p),size:1.02*Math.min(1.1,p+.1),crown:o,flat:.46,upBias:.85,cells:[ve.PINE_A,ve.PINE_B],midCount:8,midSize:1.3})},l=t?12:10,c=e.range(0,6.28);for(let h=0;h<l;h++){let p=(h+e.range(.1,.9))/l,g=s+p*(i-s-1.8),y=Math.min(.97,g/(i-.9)),m=c+h*2.39996+e.range(-.4,.4),f=e.range(-.02,.5)+p*.35,x=(t?2.7:3.4)*(1-.55*p*p)*e.range(.7,1.2),E=e.limb(e.pointOn(r,y),Ut(Math.cos(m)*Math.cos(f),Math.sin(f),Math.sin(m)*Math.cos(f)),x,.11,.03,{segments:4,strength:.13,wander:.26,level:1});a(E.pts[4].clone().add(Ut(0,.22,0)),1),e.rand()<.75&&a(e.pointOn(E,.6).add(Ut(e.range(-.5,.5),.42,e.range(-.5,.5))),.78)}let u=r.pts[r.pts.length-1];a(u.clone().add(Ut(0,.55,0)),1.08),a(u.clone().add(Ut(e.range(-1.1,1.1),-.35,e.range(-1.1,1.1))),.85),a(u.clone().add(Ut(e.range(-1.2,1.2),-.8,e.range(-1.2,1.2))),.8);let d=h=>{let p=Os(i*.22,i*.56,h);return[.11+.3*p,.082+.065*p,.064-.024*p]};return{g:e,crown:o,bark:{strip:ir.PINE,color:d,ao:h=>h>s+1.5?.62:1}}}function Gy(n){let t=new Fs(n),e=19.5,i={c:Ut(0,e*.54,0),r:Ut(1.75,e*.48,1.75),outer:.8},s=t.limb(Ut(0,0,0),ti,e-1.8,.33,.04,{segments:7,strength:.4,wander:.02,level:0});s.radii[0]*=1.45;let o=a=>{let l=Math.max(0,Math.min(1,(a-.9)/(e-.7)));return 1.72*Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(l,.68))),.55)};for(let a=0;a<18;a++){let l=t.range(.1,.78),c=t.range(0,6.28);t.limb(t.pointOn(s,l),Ut(Math.cos(c)*.36,1,Math.sin(c)*.36),t.range(2.2,4.2),.085,.018,{segments:3,strength:.3,wander:.07,level:2})}let r=74;for(let a=0;a<r;a++){let c=1.7+(a+t.range(.1,.9))/r*(e-2.4),u=a*2.39996+t.range(-.5,.5),d=o(c),h=d*t.range(.3,.7),p=Ut(Math.cos(u)*h,c,Math.sin(u)*h),g=Math.max(.36,Math.min(.78,d*.5))*t.range(.85,1.15);t.clump(p,g,{count:8,size:.7,aspect:1.45,upright:!0,crown:i,flat:1.5,cells:[ve.POPLAR,ve.POPLAR,ve.BEECH],midCount:3,midSize:1.55,midCells:[ve.POPLAR,ve.DENSE]})}return t.clump(Ut(0,e-.35,0),.4,{count:8,size:.55,aspect:1.7,upright:!0,crown:i,flat:2.2,cells:[ve.POPLAR],midCount:3,midSize:1.4}),{g:t,crown:i,bark:{strip:ir.OAK,color:Xl(.15,.12,.085),ao:()=>.55}}}function Wy(n){let t=new Fs(n),e=14.2,i={c:Ut(0,9.4,0),r:Ut(3.35,4.9,3.35)},s=t.range(0,6.28),o=t.limb(Ut(0,0,0),Ut(Math.cos(s)*.34,1,Math.sin(s)*.34),e-1.6,.19,.018,{segments:9,strength:.13,wander:.17,level:0});o.radii[0]*=1.45,o.radii[1]*=1.1;let r=t.limb(Ut(0,.2,0),Ut(-Math.cos(s)*.34,1,-Math.sin(s)*.34),e*.62,.12,.018,{segments:6,strength:.2,wander:.14,level:1}),a=(u,d,h)=>t.clump(u,d,{count:h,size:.82,aspect:1.45,crown:i,flat:1.15,hang:!0,cells:[ve.BIRCH,ve.BIRCH,ve.BIRCH,ve.BUSH_B],midCount:4,midSize:1.38}),l=t.range(0,6.28);for(let u=0;u<20;u++){let d=(u+t.range(.1,.9))/20,h=.34+d*.62,p=l+u*2.39996+t.range(-.4,.4),g=t.range(.4,.95),y=(2.9-1.5*d)*t.range(.75,1.2),m=t.limb(t.pointOn(o,h),Ut(Math.cos(p)*Math.cos(g),Math.sin(g),Math.sin(p)*Math.cos(g)),y,.06,.012,{segments:4,pull:Ut(0,-1,0),strength:.17,wander:.2,level:2});a(m.pts[4].clone().add(Ut(0,-.35,0)),t.range(.7,.98),10),d<.75&&a(t.pointOn(m,.55).add(Ut(t.range(-.4,.4),-.2,t.range(-.4,.4))),t.range(.55,.8),6)}a(o.pts[9].clone().add(Ut(0,.55,0)),.85,12),a(o.pts[8].clone().add(Ut(.5,.1,-.3)),.75,9),a(r.pts[6].clone().add(Ut(0,.2,0)),.8,11),a(r.pts[4].clone().add(Ut(t.range(-.5,.5),.1,t.range(-.5,.5))),.7,8);for(let u=0;u<9;u++){let d=t.pointOn(o,.48+u/9*.5),h=u*2.39996;a(d.add(Ut(Math.cos(h)*t.range(.25,.75),t.range(-.3,.2),Math.sin(h)*t.range(.25,.75))),t.range(.55,.82),7)}let c=(u,d)=>{if(d.level>=2)return[.075,.05,.036];if(u<1.5)return[.075,.062,.048];if(Math.sin(u*3.9+d.radii[0]*40)+Math.sin(u*1.65+1.3)>.85)return[.1,.086,.07];let p=Os(e*.5,e*.82,u),g=1-.14*Math.max(0,Math.sin(u*7.3));return[(.25-.16*p)*g,(.23-.16*p)*g,(.19-.14*p)*g]};return{g:t,crown:i,bark:{strip:ir.BIRCH,color:c,ao:u=>u>e*.34?.46:.72}}}function Jd(n,t){let e=new Fs(n),i=t===1,s=i?1.85:1.65,o=i?1.75:2.7,r={c:Ut(0,o*.42,0),r:Ut(s,o*.62,s)};for(let l=0;l<6;l++){let c=e.range(0,6.28);e.limb(Ut(Math.cos(c)*.2,0,Math.sin(c)*.2),Ut(Math.cos(c)*.55,1,Math.sin(c)*.55),o*e.range(.55,.85),.06,.012,{segments:3,strength:.1,wander:.22,level:1})}let a=i?15:17;for(let l=0;l<a;l++){let c=(l+.5)/a,u=l*2.39996+e.range(-.4,.4),d=Math.sqrt(c)*s*e.range(.62,.86),h=Math.max(.38,o*(.88-.62*c)*e.range(.82,1.12)),p=Ut(Math.cos(u)*d,h,Math.sin(u)*d);e.clump(p,e.range(.5,.78),{count:13,size:i?.72:.64,crown:r,flat:.85,cells:i?[ve.BRACKEN,ve.BRACKEN,ve.BUSH_B]:[ve.BUSH_A,ve.BUSH_A,ve.BUSH_B],midCount:2,midSize:1.85})}return{g:e,crown:r,bark:{strip:ir.OAK,color:Xl(.09,.065,.04),ao:()=>.45}}}var jd=[{name:"spruceA",grow:()=>$d(311,0)},{name:"spruceB",grow:()=>$d(927,1)},{name:"pineA",grow:()=>Kd(451,0)},{name:"pineB",grow:()=>Kd(188,1)},{name:"oak",grow:()=>Zd(73,0)},{name:"beech",grow:()=>Zd(1204,1)},{name:"poplar",grow:()=>Gy(52)},{name:"birch",grow:()=>Wy(634)},{name:"bush",grow:()=>Jd(815,0)},{name:"bracken",grow:()=>Jd(266,1)}],Xy=(n,t)=>n===0?10:n===1?6:t>.05?4:3;function Qd(n){let{g:t,crown:e,bark:i,conifer:s}=n.grow(),o=new zs,r=new zs;for(let f of t.tubes)da(o,f,Xy(f.level,f.radii[0]),i,!1);for(let f of t.cards)qd(r,f,e);for(let f of t.sprays)Yd(r,f,e,3);let a=new zs;for(let f of t.tubes){if(f.level>1)continue;let x=f.level===0?f:{pts:[f.pts[0],f.pts[f.pts.length>>1],f.pts[f.pts.length-1]],radii:[f.radii[0],f.radii[f.radii.length>>1],f.radii[f.radii.length-1]],level:1};s&&f.level>0||da(a,x,f.level===0?5:3,i,!0)}for(let f of t.midCards)qd(a,f,e,1,!0);for(let f of t.midSprays)Yd(a,f,e,1,1.45);let l=Ln(99),c=new zs,u=new zs;for(let f of t.tubes)f.level>1||(da(c,f,f.level===0?5:3,i,!0),f.level===0&&da(u,{pts:[f.pts[0],f.pts[f.pts.length-1]],radii:[f.radii[0]*.8,f.radii[f.radii.length-1]],level:0},3,i,!0));for(let f=0;f<t.cards.length;f+=2){let x=t.cards[f];x.cell===ve.SPRUCE_TOP?Hh(c,x,l):kh(c,x,8,1.08,l)}for(let f of t.sprays)Vh(c,f,5,1);for(let f=0;f<t.midCards.length;f++){let x=t.midCards[f];x.cell===ve.SPRUCE_TOP?Hh(u,x,l):f%2===0&&kh(u,x,6,1.2,l)}for(let f of t.midSprays)Vh(u,f,1,1.3);let d=new zs,h=t.tubes[0],p=h.pts[0].clone().lerp(h.pts[h.pts.length-1],.14);da(d,{pts:[h.pts[0],p],radii:[h.radii[0]*.8,h.radii[0]*.5],level:0},3,i,!0);for(let f=0,x=0;f<t.midCards.length;f++){let E=t.midCards[f];E.cell===ve.SPRUCE_TOP?Hh(d,E,l):x++%4===0&&kh(d,E,6,1.6,l)}for(let f=0;f<t.midSprays.length;f+=2)Vh(d,t.midSprays[f],1,1.8);let g={wood:o.build(),leaf:r.build(),mid:a.build(),caster:c.build(),casterFar:u.build(),casterCoarse:d.build()},y=0,m=0;for(let f of[r,o])for(let x=0;x<f.pos.length;x+=3)y=Math.max(y,f.pos[x+1]),m=Math.max(m,Math.hypot(f.pos[x],f.pos[x+2]));return g.silhouette=Vy([r,o],y),{name:n.name,geometries:g,height:y,radius:m,triangles:{near:o.triangles+r.triangles,mid:a.triangles,caster:c.triangles,casterFar:u.triangles}}}var Wh=[{pairs:[[.011,.026,.017],[.034,.061,.031],[.016,.032,.015],[.052,.076,.029],[.025,.038,.012],[.071,.085,.027],[.044,.032,.012],[.11,.076,.026]],autumn:.02,bark:[.07,.052,.038]},{pairs:[[.013,.029,.021],[.042,.069,.043],[.019,.036,.018],[.056,.084,.033],[.028,.043,.012],[.082,.096,.028],[.05,.036,.012],[.125,.085,.025]],autumn:.025,bark:[.07,.052,.038]},{pairs:[[.019,.038,.029],[.056,.083,.046],[.027,.047,.025],[.081,.102,.041],[.036,.052,.019],[.11,.118,.037],[.065,.052,.018],[.15,.115,.036]],autumn:.03,bark:[.3,.115,.034]},{pairs:[[.021,.041,.027],[.064,.091,.044],[.03,.05,.022],[.09,.11,.039],[.042,.058,.018],[.125,.128,.036],[.07,.055,.018],[.16,.12,.036]],autumn:.03,bark:[.23,.1,.036]},{pairs:[[.028,.05,.008],[.092,.128,.018],[.052,.067,.008],[.165,.172,.022],[.09,.078,.009],[.27,.2,.025],[.14,.055,.007],[.37,.16,.018]],autumn:.09,bark:[.09,.07,.048]},{pairs:[[.02,.046,.01],[.068,.116,.02],[.044,.07,.01],[.135,.178,.025],[.1,.092,.01],[.29,.228,.025],[.22,.115,.009],[.52,.28,.02]],autumn:.07,bark:[.1,.08,.058]},{pairs:[[.033,.057,.012],[.105,.14,.025],[.062,.074,.01],[.185,.185,.025],[.115,.098,.012],[.33,.245,.025],[.26,.17,.009],[.56,.38,.02]],autumn:.13,bark:[.095,.075,.052]},{pairs:[[.07,.092,.012],[.195,.215,.03],[.145,.132,.012],[.39,.315,.025],[.25,.172,.009],[.57,.4,.02],[.31,.185,.006],[.69,.45,.015]],autumn:.45,bark:[.16,.145,.12]},{pairs:[[.022,.039,.008],[.082,.11,.02],[.046,.057,.008],[.14,.145,.022],[.082,.07,.01],[.235,.172,.025],[.095,.03,.007],[.235,.083,.014]],autumn:.08,bark:[.055,.04,.027]},{pairs:[[.075,.048,.012],[.2,.13,.025],[.12,.05,.008],[.31,.13,.018],[.042,.056,.01],[.125,.135,.022],[.175,.075,.008],[.42,.2,.02]],autumn:.3,bark:[.06,.042,.027]}],tp=[[0,.5],[2,.3],[4,.45],[6,.42],[8,.22]];var ep=[0,1.6,2.6,3.1,3.8,4.6,5.5,6.6,7.8,aa,10.4,12,13.8,15.8,18,20.4,23,26,29,32.5,36,40,44,53,63.5,75,87.5,101,115.5,131,147.5,165,184,204.5,226,249,273.5,299,328,362,404,460,532,620,724,842,974,1122,1286,1466,1662,1874,2102,2346,Nd],Gn=[...ep.slice(1).reverse().map(n=>-n),...ep];function ql(n){let t=n.terrain.position,e=Gn.length,i=t.length/3/e,s=new Float32Array(i);for(let r=0;r<i;r++)s[r]=t[r*e*3+2];let o=(r,a,l)=>{let c=0,u=l-1;for(;u-c>1;){let d=c+u>>1;r[d]<=a?c=d:u=d}return c};return(r,a)=>{let l=o(Gn,r,e),c=o(s,a,i),u=Math.max(0,Math.min(1,(r-Gn[l])/(Gn[l+1]-Gn[l]||1))),d=Math.max(0,Math.min(1,(a-s[c])/(s[c+1]-s[c]||1))),h=(g,y)=>t[(g*e+y)*3+1];if(u+d<=1){let g=h(c,l);return g+(h(c,l+1)-g)*u+(h(c+1,l)-g)*d}let p=h(c+1,l+1);return p+(h(c+1,l)-p)*(1-u)+(h(c,l+1)-p)*(1-d)}}var pa=1;function np(n,t,e=1536){let i=new gn({side:Oe,colorWrite:!1,vertexShader:`void main(){
      #ifdef USE_INSTANCING
      gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.);
      #else
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      #endif
    }`,fragmentShader:"void main(){ gl_FragColor = vec4(1.); }",polygonOffset:!0,polygonOffsetFactor:1.6,polygonOffsetUnits:3}),s=new oe().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),o=()=>{let p=new _n(e,e,{depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1}),g=new Ci(e,e,jn);g.compareFunction=ta,g.minFilter=g.magFilter=Ge,p.depthTexture=g;let y=new Ls(-1,1,1,-1,1,2e3);return y.layers.set(pa),{target:p,cam:y}},r=[o(),o()];Zt.uSh0.value=r[0].target.depthTexture,Zt.uSh1.value=r[1].target.depthTexture,Zt.uShT.value=1/e;let a=[Zt.uShM0.value,Zt.uShM1.value],l=new nt,c=new nt,u=new nt,d=new nt(0,1,0);function h(p,g,y){let{target:m,cam:f}=r[p],x=Zt.uLDir.value;l.crossVectors(d,x).normalize(),c.crossVectors(x,l);let E=y*2/e,S=Math.round(g.dot(l)/E)*E,T=Math.round(g.dot(c)/E)*E,_=g.dot(x);u.set(0,0,0).addScaledVector(l,S).addScaledVector(c,T).addScaledVector(x,_),f.position.copy(u).addScaledVector(x,700),f.up.copy(c),f.lookAt(u),f.left=-y,f.right=y,f.top=y,f.bottom=-y,f.near=1,f.far=1500,f.updateProjectionMatrix(),f.updateMatrixWorld(),a[p].multiplyMatrices(s,f.projectionMatrix).multiply(f.matrixWorldInverse),n.setRenderTarget(m),n.clear(!1,!0,!1),n.render(t,f)}return{maps:r,render(p,g){t.traverse(f=>{f.castShadow?f.layers.enable(pa):f.layers.disable(pa)});let y=t.overrideMaterial,m=n.autoClear;t.overrideMaterial=i,n.autoClear=!1,Zt.uShOn.value=0,p&&h(0,p.centre,p.half),g&&h(1,g.centre,g.half),t.overrideMaterial=y,n.autoClear=m,n.setRenderTarget(null),Zt.uShOn.value=1}}}var Xh=8,qh=128,Yh=192,ma=jo.degToRad(9),ip=`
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
`,sp=`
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
`;function op({renderer:n,scene:t,origin:e,world:i}){let s=jd.map(Qd),o=Gd(),r=Wd(),a={uPal:{value:Wh.flatMap(z=>z.pairs.map(L=>new nt(...L)))},uAut:{value:Wh.map(z=>z.autumn)}},l=s.map(z=>new nt(z.radius*1.03,z.height*.5*Math.cos(ma)+z.radius*Math.sin(ma)*.8+.15,z.height*.5)),c=new _n(qh*Xh,Yh*s.length,{count:2,samples:4,type:Ze,generateMipmaps:!0,minFilter:bn,magFilter:Ge});for(let z of c.textures)z.colorSpace=Qn,z.anisotropy=2;let u=z=>new gn({glslVersion:ea,side:Oe,uniforms:{uTex:{value:z?r:o}},defines:z?{WOOD:1}:{},vertexShader:`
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
      }`});{let z=u(!1),L=u(!0),C=new Ls(-1,1,1,-1,.1,200),B=n.getClearColor(new fe),N=n.getClearAlpha(),A=n.autoClear;n.setClearColor(0,0),n.autoClear=!1,n.setRenderTarget(c),n.clear();let b=new to;s.forEach((I,H)=>{let w=l[H];b.clear();for(let[D,q]of[[I.geometries.leaf,z],[I.geometries.wood,L]]){let k=new ae(D,q);k.frustumCulled=!1,b.add(k)}C.left=-w.x,C.right=w.x,C.top=w.y,C.bottom=-w.y,C.updateProjectionMatrix();for(let D=0;D<Xh;D++){let q=D/Xh*Math.PI*2;C.position.set(Math.sin(q)*Math.cos(ma)*80,Math.sin(ma)*80+w.z,Math.cos(q)*Math.cos(ma)*80),C.lookAt(0,w.z,0),C.updateMatrixWorld(),c.viewport.set(D*qh,H*Yh,qh,Yh),c.scissor.copy(c.viewport),c.scissorTest=!0,n.setRenderTarget(c),n.render(b,C)}}),c.scissorTest=!1,n.setRenderTarget(null),n.setClearColor(B,N),n.autoClear=A,z.dispose(),L.dispose();for(let I of s)for(let H of["leaf","wood","caster","silhouette"])I.geometries[H].dispose()}let d={value:new Re(0,0,0,0)},h=new Te;h.setAttribute("position",new le([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),h.setIndex([0,1,2,0,2,3]);let p=_e({uniforms:{...a,uAlb:{value:c.textures[0]},uNor:{value:c.textures[1]},uFrame:{value:l},uNear:d},vs:ip+`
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
      }`,fs:sp+`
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
      }`}),g=_e({side:Oe,uniforms:{...a,uTex:{value:o}},vs:ip+`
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
      }`,fs:sp+`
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
      }`}),y=90,m=260,f=(z,L,C,B,N)=>{let A=new Te;for(let[I,H]of Object.entries(z.attributes))A.setAttribute(I,H);A.setIndex(z.index),N&&A.setAttribute("iT",new Je(new Float32Array(C*4),4));let b=new mi(A,L,C);return b.count=0,b.frustumCulled=!1,b.matrixAutoUpdate=!1,B&&(b.castShadow=!0,b.layers.set(pa)),t.add(b),b},x=new Rs,E=s.map(z=>({mid:f(z.geometries.mid,g,y,!1,!0),cast:f(z.geometries.casterFar,x,y,!0),coarse:f(z.geometries.casterCoarse,x,m,!0)})),S=new Map,T=new nt(1e9,0,1e9),_=!1,v=0,M=new oe,P=new Ye,R=new nt,U=new nt,F=new nt(0,1,0);function W(z,L,C,B,N,A,b,I,H,w,D,q){if(P.setFromAxisAngle(F,A),R.set(C,B,N),U.set(b,I,b),M.compose(R,P,U).toArray(z.instanceMatrix.array,L*16),H!==void 0){let k=z.geometry.attributes.iT.array;k[L*4]=H,k[L*4+1]=w,k[L*4+2]=D,k[L*4+3]=q}}function O(z,L){let C=[],{track:B,terrain:N,layout:A}=i,b=z.z0+200,I=(D,q,k,V)=>{if(q<z.z0||q>=b||Math.abs(D)>120)return;let X=B.X(q)+D,Y=L(D,q-z.z0),j=N.waterLevelAt(X,q);j!==null&&Y<j+.3||C.push({x:X,y:Y-.1,z:q,d:D,scale:k,r:V,horizon:-.1})},H=D=>(ps(z.index&65535,D)>>>0)/4294967296,w=null;for(let D of A.inRange(z.z0-260,b+260))D.type==="town"&&(w=N.features(D).plan);for(let D=0;D<4;D++){let q=z.z0+14+D*50+H(D)*22,k=H(D+9)<.5?-1:1,V=k*(12.5+H(D+20)*11),X=N.lineStateAt(q);if(X.tunnel||X.bridge||w&&Math.abs(q-w.zc)<150)continue;let Y=L(V,q-z.z0)-B.Y(q);Y>7||Y<-7||I(V,q,.38+H(D+30)*.34,H(D+40))}return w&&(I(-w.side*13.5,w.zc+8,.92,.3),w.houses.forEach((D,q)=>{let k=w.houses[q+1];k&&q%2===0&&Math.abs(D.d-k.d)<2.5&&Math.abs(D.z-k.z)>11&&Math.abs(D.z-k.z)<19&&I((D.d+k.d)/2,(D.z+k.z)/2,.24+D.tint*.1,D.tint)})),C}return{material:p,protos:s,settings:{near:62,cast:170},add(z){let L=z.trees.data,C=ql(z),B=L.length/8,N=O(z,C),A=B+N.length,b=new Float32Array(A*4),I=new Float32Array(A*4),H=0,w=1e9,D=-1e9;for(let V of N){let X=H++;b.set([V.x,V.y,V.z-z.z0,V.scale],X*4),I.set([V.r*6+20,.1,(V.r>.5?1:0)+V.r*17.3%1*.985,V.horizon],X*4)}for(let V of z.trees.cells)for(let X=0;X<5;X++){let[Y,j]=tp[X],et=V.ranges[X*2],ot=V.ranges[X*2+1];for(let at=et;at<et+ot;at++){let dt=at*8,J=L[dt+3];if(J<.01)continue;let Q=L[dt],st=L[dt+2],ct=L[dt+6],ht=z.z0+st,yt=Y+(ct*91.73%1<j?1:0),xt=Q-i.track.X(ht),rt=Math.abs(xt),K=Math.min(L[dt+1]+.1,C(xt,st))-.12-(rt>300?.35*J:0);rt<16&&K+s[yt].height*J>i.track.Y(ht)-1&&(J=Math.min(J,Math.max(.34,(rt-3.9)/(s[yt].radius*1.08))));let Mt=H++;b[Mt*4]=Q,b[Mt*4+1]=K,b[Mt*4+2]=st,b[Mt*4+3]=J,I[Mt*4]=(L[dt+4]%(Math.PI*2)+Math.PI*2)%(Math.PI*2)+(yt<4&&rt<70&&ct*37.7%1<.16?10:0),I[Mt*4+1]=L[dt+5],I[Mt*4+2]=yt+ct*17.31%1*.985,I[Mt*4+3]=L[dt+7],K<w&&(w=K),K>D&&(D=K)}}for(let V=H-1;V>N.length;V--){let X=N.length+(Math.imul(V,48271)>>>0)%(V+1-N.length);for(let Y=0;Y<4;Y++){let j=b[V*4+Y];b[V*4+Y]=b[X*4+Y],b[X*4+Y]=j,j=I[V*4+Y],I[V*4+Y]=I[X*4+Y],I[X*4+Y]=j}}let q=new On;q.setAttribute("position",h.attributes.position),q.setIndex(h.index),q.setAttribute("iA",new Je(b.slice(0,H*4),4)),q.setAttribute("iB",new Je(I.slice(0,H*4),4)),q.instanceCount=H;let k=new ae(q,p);k.frustumCulled=!1,k.matrixAutoUpdate=!1,k.renderOrder=4,e.anchor(k,z.z0),t.add(k),S.set(z.index,{extra:N,mesh:k,n:H,z0:z.z0,A:q.attributes.iA.array,B:q.attributes.iB.array}),_=!0},remove(z){let L=S.get(z);L&&(e.release(L.mesh),t.remove(L.mesh),L.mesh.geometry.dispose(),S.delete(z),_=!0)},crowd(z,L,C,B){let N=0;for(let A of S.values())if(!(A.z0>L||A.z0+200<z))for(let b=0;b<A.n;b++){if(A.B[b*4+2]>=8)continue;let I=A.A[b*4+2]+A.z0;if(I<z||I>L)continue;let H=A.A[b*4]-i.track.X(I);H>C&&H<B&&N++}return N},update(z,L,C,B,N){let A=C.matrixWorld.elements[10]<0?1:-1;for(let Y of S.values()){let j=(Y.z0+100-z.z)*1,et=-C.matrixWorld.elements[10],ot=-C.matrixWorld.elements[8],at=j*et+Math.abs(ot)*2400<-240;Y.mesh.visible=!at;let dt=Math.abs(j);Y.mesh.geometry.instanceCount=Math.floor(Y.n*(dt>1500?.55:dt>900?.8:1)*this.density)}if(!N&&!_&&v===B&&T.distanceToSquared(z)<64)return;_=!1,v=B,T.copy(z);let b=this.settings.near,I=this.settings.cast,H=s.map(()=>[0,0]),w=b,D=z.x,q=z.y,k=z.z,V=L.x,X=L.z;for(let Y of S.values()){let j=Math.max(Y.z0-k,k-Y.z0-200,0),et=Math.max(Y.z0-X,X-Y.z0-200,0);if(j>b&&et>I)continue;let{A:ot,B:at,n:dt}=Y;for(let J=0;J<dt;J++){let Q=J*4,st=ot[Q],ct=ot[Q+2]+Y.z0,ht=at[Q]>=20?2:at[Q]>=10?1:0,yt=at[Q]-ht*10;if(ht===2&&!this.fest)continue;let xt=st-D,rt=ct-k,K=(ot[Q+1]-q)*.3,Mt=xt*xt+rt*rt+K*K,gt=at[Q+2]|0,St=at[Q+2]-gt,pt=St*7.31%1*.24+.88;if(Mt<b*b){let vt=H[gt][0];if(vt<y){let Z=E[gt];W(Z.mid,vt,st,ot[Q+1],ct-B,yt,ot[Q+3]*pt,ot[Q+3],gt+(ht?.5:0),at[Q+1],St,at[Q+3]),W(Z.cast,vt,st,ot[Q+1],ct-B,yt,ot[Q+3]*pt,ot[Q+3]),H[gt][0]++;continue}}let Et=st-V,tt=ct-X;Et*Et+tt*tt<I*I&&H[gt][1]<m&&(gt<8||Et*Et+tt*tt<6400)&&W(E[gt].coarse,H[gt][1]++,st,ot[Q+1],ct-B,yt,ot[Q+3]*pt,ot[Q+3])}}E.forEach((Y,j)=>{Y.mid.count=Y.cast.count=H[j][0],Y.coarse.count=H[j][1];for(let et of[Y.mid,Y.cast,Y.coarse])et.visible=et.count>0,et.instanceMatrix.needsUpdate=!0;Y.mid.geometry.attributes.iT.needsUpdate=!0}),d.value.set(D,q,k-B,w)},density:1,fest:!1,refresh(){_=!0},festive(z,L){let C=[];for(let B of S.values())for(let N of B.extra)N.z>z&&N.z<L&&C.push(N);return C}}}var Wi=1024,mo=(n,t,e,i,s=3)=>[(n+s)/Wi,(t+s)/Wi,(n+e-s)/Wi,(t+i-s)/Wi],$h={ear:[0,1,2,3].map(n=>mo(n*128,0,128,512)),seed:[0,1,2,3].map(n=>mo(512+n*128,0,128,256)),flower:[0,1,2,3].map(n=>mo(512+n*128,256,128,128,4)),solid:mo(528,400,96,96,8),plume:mo(640,384,128,128,3),wheatCard:mo(0,512,1024,256,2),grassCard:mo(0,768,1024,256,2)},qy=[...[0,1,2,3].map(n=>({x:n*128,y:0,w:128,h:512})),...[0,1,2,3].map(n=>({x:512+n*128,y:0,w:128,h:256})),...[0,1,2,3].map(n=>({x:512+n*128,y:256,w:128,h:128})),{x:512,y:384,w:128,h:128},{x:640,y:384,w:128,h:128},{x:768,y:384,w:256,h:128},{x:0,y:512,w:1024,h:256},{x:0,y:768,w:1024,h:256}];function Xi(n,t,e,i,s,o,r){n.strokeStyle=r,n.lineWidth=o,n.beginPath(),n.moveTo(t,e),n.lineTo(i,s),n.stroke()}function or(n,t,e,i,s,o,r,a,l){n.strokeStyle=l,n.lineWidth=a,n.beginPath(),n.moveTo(t,e),n.quadraticCurveTo(i,s,o,r),n.stroke()}function Bs(n,t,e,i,s,o,r,a=1){n.save(),n.translate(t,e),n.rotate(i);let l=n.createLinearGradient(-o/2,0,o/2,0);l.addColorStop(0,xe(r*.62,a)),l.addColorStop(.45,xe(Math.min(1,r*1.12),a)),l.addColorStop(1,xe(r*.74,a)),n.fillStyle=l,n.beginPath(),n.moveTo(0,0),n.quadraticCurveTo(o*.72,-s*.42,0,-s),n.quadraticCurveTo(-o*.72,-s*.42,0,0),n.fill(),n.restore()}function Yy(n,t,e){n.lineCap="round";let i=64,s=e===2?.45:e===3?.78:1,o=215+e%2*22;Xi(n,i,512,i,480,7,xe(.55,.35));let r=e%2?11:13,a=(488-o)/r,l=(t()-.5)*12;for(let c=0;c<r;c++){let u=c/r,d=480-c*a,h=c%2?1:-1,p=i+h*11+l*Math.sin(u*3.14);for(let g=0;g<2;g++){let y=(150+t()*120)*s,m=p+h*(6+t()*34)*(1-u*.5)+(g-.5)*12,f=Math.max(6,d-42-y);or(n,p+h*8,d-36,p+h*(22+t()*12),d-42-y*.45,Math.max(6,Math.min(122,m)),f,2.1,xe(.66+t()*.3,.8))}}for(let c=0;c<r;c++){let u=c/r,d=484-c*a,h=c%2?1:-1,p=i+h*8+l*Math.sin(u*3.14),g=(.72+.42*Math.sin(Math.PI*(.12+u*.78)))*(.92+t()*.16);Bs(n,p-h*3,d+2,h*.1,50*g,25*g,.42+t()*.18),Bs(n,p+h*6,d,h*(.36+t()*.14),52*g,27*g,.66+t()*.3)}Bs(n,i+l*.2,o+26,0,46,20,.8)}function Zy(n,t,e){n.lineCap="round";let i=64;if(Xi(n,i,256,i,200,4.5,xe(.55,.2)),e===0)for(let s=0;s<520;s++){let o=t(),r=204-o*178,a=17*Math.sin(Math.PI*Math.min(.97,o*.9+.06)),l=i+(t()-.5)*a*1.5,c=-Math.PI/2+(t()-.5)*1.5;Xi(n,l,r,l+Math.cos(c)*11,r+Math.sin(c)*11,2.4,xe(.45+t()*.55,1))}else if(e===1){Xi(n,i,200,i+3,34,3,xe(.5,.4));for(let s=0;s<17;s++){let o=196-s*9.6,r=s%2?1:-1,a=52*(1-s/22)*(.7+t()*.5),l=i+r*a,c=o-22-t()*24;or(n,i,o,i+r*a*.4,o-28,l,c,1.8,xe(.6,.6));for(let u=0;u<8;u++){let d=.35+u/8*.65;Bs(n,i+(l-i)*d+(t()-.5)*8,o+(c-o)*d-Math.sin(d*3.1)*8,(t()-.5)*1.6,11+t()*5,5.5,.6+t()*.4)}}}else if(e===2){Xi(n,i,200,i-2,22,3,xe(.52,.4));for(let s=0;s<19;s++){let o=204-s*9.4,r=s%2?1:-1;Bs(n,i-1,o,r*(.34+t()*.2),30-s*.5,9.5,.55+t()*.45),Xi(n,i+r*9,o-20,i+r*15,o-40,1.4,xe(.75,.8))}}else{Xi(n,i,200,i,90,3.4,xe(.5,.3));for(let s=0;s<90;s++){let o=t(),r=176-o*130,a=26+t()*40*(1-o*.5),l=i+10+t()*40*(.3+o),c=r+(t()-.62)*a;or(n,i+(t()-.5)*5,r,i+20,r-a*.5,Math.min(122,l),c,1.7,xe(.5+t()*.5,1)),Bs(n,Math.min(120,l),c,1.9+t(),9,3.5,.6+t()*.4)}}}function Zh(n,t,e,i,s,o=0){n.save(),n.translate(64,64),n.rotate(t);let r=n.createLinearGradient(o,0,e,0);r.addColorStop(0,xe(s*.7,1)),r.addColorStop(.5,xe(s,1)),r.addColorStop(1,xe(Math.min(1,s*1.08),1)),n.fillStyle=r,n.beginPath(),n.moveTo(o,0),n.bezierCurveTo(e*.35,-i,e*1.02,-i*.72,e,0),n.bezierCurveTo(e*1.02,i*.72,e*.35,i,o,0),n.fill(),n.restore()}function sr(n,t,e,i,s){n.fillStyle=s,n.beginPath(),n.arc(t,e,i,0,6.2832),n.fill()}function $y(n,t,e){if(e===0){for(let i=0;i<19;i++)Zh(n,i/19*6.283+t()*.15,50+t()*9,8.5,.8+t()*.2,9);sr(n,64,64,16,xe(.7,0,1));for(let i=0;i<40;i++)sr(n,64+(t()-.5)*24,64+(t()-.5)*24,2.2,xe(.55+t()*.45,0,1))}else if(e===1){for(let i=0;i<5;i++)Zh(n,i/5*6.283,56,31,.76+t()*.24);sr(n,64,64,11,xe(.55,0,1))}else if(e===2){for(let i=0;i<4;i++)Zh(n,i/4*6.283+i%2*.15,55-i%2*6,46,.66+i%2*.3);sr(n,64,64,13,xe(.12,.2,0));for(let i=0;i<24;i++){let s=t()*6.283;sr(n,64+Math.cos(s)*17,64+Math.sin(s)*17,2.4,xe(.1,.2,0))}}else{for(let i=0;i<150;i++){let s=t()*6.283,o=20+t()*36;Xi(n,64+Math.cos(s)*8,64+Math.sin(s)*8,64+Math.cos(s)*o,64+Math.sin(s)*o,3,xe(.55+t()*.45,1))}sr(n,64,64,15,xe(.62,1,0))}}function Ky(n,t){n.lineCap="round";let e=[];for(let i=0;i<230;i++){let s=14+t()*996,o=Math.min(1,Math.min(s,1024-s)/110);e.push({x:s,h:(118+t()*118)*(.62+.38*o),lean:(t()-.5)*34,depth:t()})}e.sort((i,s)=>i.depth-s.depth);for(let i of e){let s=.36+i.depth*.5,o=i.x+i.lean,r=256-i.h;or(n,i.x,258,i.x+i.lean*.15,256-i.h*.55,o,r,3.4,xe(s*.9,0)),t()<.55&&or(n,i.x,256-i.h*.25,i.x+(t()-.5)*50,256-i.h*.5,i.x+(t()-.5)*78,256-i.h*.36,3.2,xe(s*.7,0));let a=i.lean>=0?1:-1,l=.35+t()*1.5,c=o,u=r;for(let d=0;d<6;d++){let h=-Math.PI/2+a*l*(d/6);c+=Math.cos(h)*5.2,u+=Math.sin(h)*5.2,Bs(n,c,u+5,h+Math.PI/2+(d%2?.45:-.45),13,7.5,Math.min(1,s+.16+t()*.2)),Xi(n,c,u,c+Math.cos(h+(t()-.5)*.9)*17,u+Math.sin(h+(t()-.5)*.9)*17,1.3,xe(Math.min(1,s+.24),.75))}}for(let i=0;i<520;i++){let s=6+t()*1012,o=24+t()*82*Math.min(1,Math.min(s,1024-s)/90);Xi(n,s,258,s+(t()-.5)*26,256-o,3.6,xe(.18+t()*.3,0))}}function Jy(n,t){n.lineCap="round";let e=[];for(let i=0;i<640;i++){let s=Math.floor(t()*11),o=50+s*92+(t()-.5)*110,r=Math.min(1,Math.max(.15,Math.min(o,1024-o)/100));e.push({x:Math.max(4,Math.min(1020,o)),h:(46+Math.pow(t(),1.4)*165*(.55+.45*Math.sin(s*2.3)**2))*r,lean:(t()-.5)*100,depth:t()})}e.sort((i,s)=>i.depth-s.depth);for(let i of e){let s=Math.max(3,Math.min(1021,i.x+i.lean)),o=256-i.h;if(or(n,i.x,258,i.x+i.lean*.18,256-i.h*.72,s,o,2.2+i.depth*2.2,xe(.3+i.depth*.55+t()*.12,0)),t()<.07)for(let r=0;r<10;r++)Bs(n,s+(t()-.5)*7,o-r*3+12,(t()-.5)*1.5,9,4,.7+t()*.3)}}function rp(){let{ctx:n}=kl(Wi,Wi),t=(i,s,o,r,a,l)=>{n.save(),n.beginPath(),n.rect(i,s,o,r),n.clip(),n.translate(i,s),l(Ln(a)),n.restore()};for(let i=0;i<4;i++)t(i*128,0,128,512,500+i,s=>Yy(n,s,i));for(let i=0;i<4;i++)t(512+i*128,0,128,256,600+i,s=>Zy(n,s,i));for(let i=0;i<4;i++)t(512+i*128,256,128,128,700+i,s=>$y(n,s,i));t(512,384,128,128,1,()=>{n.fillStyle=xe(.8,0,0),n.fillRect(0,0,128,128)}),t(0,512,1024,256,811,i=>Ky(n,i)),t(0,768,1024,256,913,i=>Jy(n,i));let e=Hl(n,Wi,Wi);return ua(e,Wi,Wi,qy,{levels:7,cutoff:.4,anisotropy:4})}var qi=6,Kh=Hi+1,Jh=ho;function ap(n){let t=(f,x,E,S)=>{let T=new zi(new f(Kh*Jh*qi*x),Kh,Jh,qi);return T.format=E,T.type=S,T.minFilter=T.magFilter=sn,T.generateMipmaps=!1,T.unpackAlignment=1,T.needsUpdate=!0,T},e=t(Float32Array,1,Ko,Vn),i=t(Uint8Array,4,on,Ze),s=t(Uint8Array,4,on,Ze),o=new Array(qi).fill(-1e9),r={value:new Float32Array(qi).fill(-1e9)},a=rp(),l=f=>`vec4(${f.map(x=>x.toFixed(5)).join(", ")})`,c=new Te,u=[],d=[];for(let f=0;f<2;f++){for(let[E,S]of[[-1,0],[1,0],[1,1],[-1,1]])u.push(E,S,f);let x=f*4;d.push(x,x+1,x+2,x,x+2,x+3)}c.setAttribute("position",new le(u,3)),c.setIndex(d);let h={uH:{value:e},uC:{value:i},uT:{value:s},uOwner:r,uTex:{value:a},uTrueZ:{value:0},uOrigin:{value:0}},p=[];function g(f,x,E,S,T){let _={...h,uGrid:{value:new Re},uCell:{value:x},uReach:{value:new Re(E,S,T,0)}},v=_e({side:Oe,uniforms:_,defines:{N:f},vs:`
        uniform highp sampler2DArray uH, uC, uT; uniform float uOwner[${qi}], uCell, uOrigin; uniform vec4 uGrid, uReach;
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
          int layer = int(mod(uGrid.w + ci, ${qi}.));
          if (abs(uOwner[layer] - (uGrid.w + ci)) > .5) return;
          float col = d + 128.;
          ivec2 p = ivec2(col, row); vec2 f = vec2(col, row) - vec2(p);
          float a = texelFetch(uH, ivec3(p, layer), 0).r, b = texelFetch(uH, ivec3(p + ivec2(1, 0), layer), 0).r;
          float c = texelFetch(uH, ivec3(p + ivec2(0, 1), layer), 0).r, e = texelFetch(uH, ivec3(p + ivec2(1, 1), layer), 0).r;
          float y = mix(mix(a, b, f.x), mix(c, e, f.x), f.y);
          float X = mix(texelFetch(uH, ivec3(${Hi}, p.y, layer), 0).r, texelFetch(uH, ivec3(${Hi}, p.y + 1, layer), 0).r, f.y);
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
          if (wheat) { tall = (.86 + r1 * .3) ; wide = s * 1.15; rc = ${l($h.wheatCard)}; }
          else {
            float verge = smoothstep(16., 4., abs(d));
            tall = mix(.22, .62, verge) * (.6 + r1 * .9) * (kind == 4. ? 1.35 : 1.) + .06; wide = s * (.75 + r2 * .4); rc = ${l($h.grassCard)};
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
        }`}),M=new On;M.setAttribute("position",c.attributes.position),M.setIndex(c.index),M.instanceCount=f*f;let P=new ae(M,v);P.frustumCulled=!1,P.renderOrder=3,n.add(P),p.push({mesh:P,u:_,cells:f,cell:x,r1:S})}let y=new Map,m=(f,x,E,S)=>{f.image.data.set(E,x*Kh*Jh*S),f.addLayerUpdate(x),f.needsUpdate=!0};return{rings:p,build(f){for(let x of p)n.remove(x.mesh),x.mesh.geometry.dispose(),x.mesh.material.dispose();p.length=0,f===0?g(56,1.15,0,34,1.5):f===1?(g(64,.55,0,19,.95),g(64,1.5,17,52,2)):(g(84,.5,0,23,.9),g(84,1.35,21,62,1.8),g(64,3.2,58,112,4))},add(f){y.set(f.index,f.grass)},remove(f){y.delete(f);for(let x=0;x<qi;x++)o[x]===f&&(o[x]=r.value[x]=-1e9)},update(f,x,E,S,T){let _=Math.floor(f.z/200);for(let F=_-1;F<=_+1;F++){let W=(F%qi+qi)%qi,O=y.get(F);o[W]===F||!O||(m(e,W,O.h,1),m(i,W,O.crop,4),m(s,W,O.tint,4),o[W]=r.value[W]=F)}h.uOrigin.value=E;let v=x.matrixWorld.elements,M=Math.hypot(v[8],v[10])||1,P=-v[8]/M,R=-v[10]/M,U=f.x-S;for(let F of p){if(F.mesh.visible=T,!T)continue;let W=F.cells*F.cell/2,O=Math.max(0,W-3)*.86,z=Math.floor((U+P*O-W)/F.cell),L=_-1,C=L*200,B=Math.floor((f.z+R*O-W)/F.cell),N=B*F.cell-C;F.u.uGrid.value.set(z,0,0,L),F.u.uGrid.value.y=B%4096,F.u.uGrid.value.z=N-B%4096*F.cell}}}}var Yi=8,jy=27,Qy=24.5,jh=.5,ni=3,Zi=5.05,Yl=2.5,cp=11;function rr(n){let t=n.length,e=new Array(t);for(let i=0;i<t;i++){let s=n[Math.max(0,i-1)],o=n[Math.min(t-1,i+1)];e[i]=(o[1]-s[1])/(o[0]-s[0]||1),i>0&&i<t-1&&(n[i][1]-s[1])*(o[1]-n[i][1])<=0&&(e[i]=0)}return i=>{if(i<=n[0][0])return n[0][1];if(i>=n[t-1][0])return n[t-1][1];let s=0;for(;i>n[s+1][0];)s++;let o=n[s+1][0]-n[s][0],r=(i-n[s][0])/o,a=r*r,l=a*r;return(2*l-3*a+1)*n[s][1]+(l-2*a+r)*o*e[s]+(3*a-2*l)*n[s+1][1]+(l-a)*o*e[s+1]}}var lp=rr([[0,3.65],[.1,3.58],[.2,3.3],[.32,2.8],[.45,2.32],[.6,1.92],[.75,1.6],[.88,1.3],[.96,1.07],[1,.82]]),t_=rr([[0,0],[.1,.06],[.2,.28],[.31,.5],[.41,.42],[.52,.17],[.63,.035],[.72,0]]),up=rr([[0,1.68],[.22,1.68],[.42,1.64],[.6,1.54],[.75,1.38],[.88,1.12],[.96,.78],[1,.4]]),hp=rr([[0,1.9],[.4,1.5],[.7,1.12],[1,.74]]),e_=rr([[0,.27],[.6,.25],[.86,.3],[1,.52]]),fp=rr([[0,3.4],[.4,2.7],[.7,2.35],[1,2.1]]),t0=44,ga=7,ei=t0+ga*2+1;function n_(n){let t=up(n),e=hp(n),i=lp(n),s=e_(n),o=fp(n),r=t_(n),a=[],l=c=>{let u=s+(e-s)*c,d=1-c;return[t*(1-.115*d**2.3),u]};for(let c=0;c<ga;c++)a.push(l(c/ga));for(let c=0;c<=t0;c++){let u=c/t0*Math.PI,d=Math.cos(u),h=Math.sin(u),p=t*Math.sign(d)*Math.abs(d)**(2/o),g=r*Math.exp(-((p/(.6*1.68))**4));a.push([p,e+(i-e)*Math.abs(h)**(2/o)+g*Math.min(1,h*3)])}for(let c=ga-1;c>=0;c--){let[u,d]=l(c/ga);a.push([-u,d])}return a}function dp(n,t){let e=t*Math.PI/2,i=fp(n),s=hp(n);return[up(n)*Math.cos(e)**(2/i),s+(lp(n)-s)*Math.sin(e)**(2/i)]}function Qh(n,t){let e=[],i=[],s=[],o=n.map(([u,d,h=1])=>n_(d).map(([p,g])=>[p*h,1.9+(g-1.9)*h,u]));o.forEach((u,d)=>{let h=o[Math.max(0,d-1)],p=o[Math.min(o.length-1,d+1)];for(let g=0;g<ei;g++){e.push(...u[g]);let y=u[Math.max(0,g-1)],m=u[Math.min(ei-1,g+1)],f=m[0]-y[0],x=m[1]-y[1],E=p[g][0]-h[g][0],S=p[g][1]-h[g][1],T=p[g][2]-h[g][2],_=x*T,v=-f*T,M=f*S-x*E,P=Math.hypot(_,v,M)||1;s.push(-_/P,-v/P,-M/P)}});let r=Math.floor(ei/2)*3+1;if((s[r]<0?-1:1)<0)for(let u=0;u<s.length;u++)s[u]=-s[u];let l=n[n.length-1][0]>n[0][0];for(let u=0;u<o.length-1;u++)for(let d=0;d<ei-1;d++){let h=u*ei+d,p=h+ei,g=h+1,y=p+1;l?i.push(h,g,p,g,y,p):i.push(h,p,g,g,p,y)}if(t)for(let u of t){let d=u<0?0:o.length-1,h=e.length/3,p=o[d];p.forEach(g=>{e.push(...g),s.push(0,0,u)}),e.push(0,1.4*1,p[0][2]),s.push(0,0,u),d&&n[d][1]>.9&&(e[e.length-2]=.68);for(let g=0;g<ei-1;g++)u<0?i.push(h+ei,h+g+1,h+g):i.push(h+ei,h+g,h+g+1);u<0?i.push(h+ei,h,h+ei-1):i.push(h+ei,h+ei-1,h)}let c=new Te;return c.setAttribute("position",new le(e,3)),c.setAttribute("normal",new le(s,3)),c.setIndex(i),c.computeBoundingSphere(),c.computeBoundingBox(),c}var $i=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.i=[]}face(t,e,i,s=0){let o=this.p.length/3;for(let p of t)this.p.push(...p),this.n.push(...e),this.c.push(...i),this.k.push(s);let r=t[1][0]-t[0][0],a=t[1][1]-t[0][1],l=t[1][2]-t[0][2],c=t[2][0]-t[0][0],u=t[2][1]-t[0][1],d=t[2][2]-t[0][2];(a*d-l*u)*e[0]+(l*c-r*d)*e[1]+(r*u-a*c)*e[2]>=0?this.i.push(o,o+1,o+2,o,o+2,o+3):this.i.push(o,o+2,o+1,o,o+3,o+2)}box(t,e,i,s,o,r,a,l=0){this.face([[t,o,i],[s,o,i],[s,o,r],[t,o,r]],[0,1,0],a,l),this.face([[t,e,i],[s,e,i],[s,e,r],[t,e,r]],[0,-1,0],a,l),this.face([[t,e,i],[t,o,i],[t,o,r],[t,e,r]],[-1,0,0],a,l),this.face([[s,e,i],[s,o,i],[s,o,r],[s,e,r]],[1,0,0],a,l),this.face([[t,e,i],[s,e,i],[s,o,i],[t,o,i]],[0,0,-1],a,l),this.face([[t,e,r],[s,e,r],[s,o,r],[t,o,r]],[0,0,1],a,l)}beam(t,e,i,s,o=0){let r=new nt(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=new nt().crossVectors(r,Math.abs(r.y)>.9?new nt(1,0,0):new nt(0,1,0)).normalize(),l=new nt().crossVectors(r,a),c=(u,d,h)=>[u[0]+(a.x*d+l.x*h)*i,u[1]+(a.y*d+l.y*h)*i,u[2]+(a.z*d+l.z*h)*i];for(let[u,d,h]of[[1,0,a],[-1,0,a],[0,1,l],[0,-1,l]]){let p=u+d,g=u?[[u,-1],[u,1]]:[[-1,d],[1,d]];this.face([c(t,...g[0]),c(e,...g[0]),c(e,...g[1]),c(t,...g[1])],[h.x*p,h.y*p,h.z*p],s,o)}}soft(t,e,i,s,o,r,a,l,c=0,u=0){let d=this.p.length/3,h=4,p=Math.cos(u),g=Math.sin(u),y=[[0,1,2],[1,2,0],[2,0,1]],m=[s/2,o/2,r/2],f=d;for(let[x,E,S]of y)for(let T of[-1,1])for(let _=0;_<=h;_++)for(let v=0;v<=h;v++){let M=[0,0,0],P=(z,L)=>{let C=[-1,-.8,0,.8,1][z];return Math.abs(C)===1?C*L:Math.sign(C)*Math.max(0,L-a)};M[x]=T*m[x],M[E]=P(v,m[E]),M[S]=P(_,m[S]);let R=M.map((z,L)=>Math.max(-m[L]+a,Math.min(m[L]-a,z))),U=M.map((z,L)=>z-R[L]),F=Math.hypot(...U)||1,W=U.map(z=>z/F),O=R.map((z,L)=>z+W[L]*a);if(this.p.push(t+O[0],e+O[1]*p-O[2]*g,i+O[1]*g+O[2]*p),this.n.push(W[0],W[1]*p-W[2]*g,W[1]*g+W[2]*p),this.c.push(...l),this.k.push(c),v<h&&_<h){let z=f;T>0?this.i.push(z,z+1,z+h+2,z,z+h+2,z+h+1):this.i.push(z,z+h+2,z+1,z,z+h+1,z+h+2)}f++}}geometry(){let t=new Te;return t.setAttribute("position",new le(this.p,3)),t.setAttribute("normal",new le(this.n,3)),t.setAttribute("aCol",new le(this.c,3)),t.setAttribute("aKind",new le(this.k,1)),t.setIndex(this.i),t.computeBoundingSphere(),t}},xa=`
vec3 onboard(vec3 alb, vec3 n, float ao, float hz){
  float b = borePos(vW.z);
  float sh = (1. - b) * hz;
  sh = sh > .004 ? sh * shadowAt(vW, n) : 0.;
  vec3 c = alb * (uSunC * (max(dot(n, uLDir), 0.) * sh / PI_) + amb(n) * ao * (1. - b * .95));
  return c + alb * (boreSpill(vW.z) * .5 + vec3(.03, .028, .024)) * b;
}
`,i_=`
varying vec3 vP, vPn, vLv;
void main(){ vP = position; vPn = normal; place(position, normal); vLv = (cameraPosition - vW) * mat3(modelMatrix); }`,s_=xa+`
varying vec3 vP, vPn, vLv;
uniform float uEnd, uTail, uSeed, uHz, uBeam;     // uEnd 1: this car has a nose
float box(vec2 p, vec2 h, float r){ vec2 q = abs(p) - h + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
float aa(float d){ float w = max(fwidth(d), 1e-4); return smoothstep(w, -w, d); }
void main(){
  vec3 n = normalize(vN), V = normalize(cameraPosition - vW);
  float x = vP.x, y = vP.y, z = vP.z, ax = abs(x);
  float nose = uEnd > .5 ? sat((z - ${Yl.toFixed(2)}) / ${cp.toFixed(2)}) : 0.;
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
  float endZ = uEnd > .5 ? ${(Yl-1.9).toFixed(2)} : 9.9;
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
}`;function pp(n,t){let e={uHz:{value:-1},uBeam:{value:0}},i=(C,B,N)=>_e({uniforms:{...e,uEnd:{value:C},uTail:{value:B},uSeed:{value:N}},vs:i_,fs:s_}),s=[[-13.5,0,.985],[-13.42,0]];for(let C of[-9,-4,0,Yl])s.push([C,0]);for(let C=1;C<=46;C++){let B=C/46,N=1-(1-B)**1.35*1;s.push([Yl+cp*N,N])}s.push([13.56,1,.97],[13.62,1,.9]);let o=Qh(s,[-1,1]),r=Qh([[-12.25,0,.985],[-12.17,0],[-6,0],[0,0],[6,0],[12.17,0],[12.25,0,.985]],[-1,1]),a=Qh([[-.5,0,.93],[.5,0,.93]]),l=_e({uniforms:e,vs:"attribute vec3 aCol; varying vec3 vC; void main(){ vC = aCol; place(position, normal); }",fs:xa+`varying vec3 vC; void main(){ vec3 n = normalize(vN); gl_FragColor = vec4(fogged(onboard(vC, n, 1., horizonVis(uHz))), 1.);
/*OUT*/
}`.replace("void main","uniform float uHz; void main")}),c=new $i,u=[.3,.31,.33],d=[.05,.052,.058];for(let C of[-6.2,5.4])c.soft(0,3.68,C,1.7,.2,3.2,.09,[.42,.44,.47]);let h=c.geometry(),p=new $i;for(let C of[-1,1])p.soft(C*1.12,3.86,0,.07,.62,5.2,.03,[.78,.8,.82]),p.beam([C*.42,3.75,-.9],[C*.42,3.92,-.9],.07,[.5,.2,.12]),p.beam([C*.42,3.75,.9],[C*.42,3.92,.9],.07,[.5,.2,.12]);p.box(-.55,3.9,-1,.55,3.97,1,u),p.beam([0,4,-.8],[0,4.5,.85],.045,d),p.beam([0,4.5,.85],[0,Zi-.06,-.25],.032,d),p.beam([-.62,Zi-.04,-.25],[.62,Zi-.04,-.25],.035,[.2,.2,.2]);for(let C of[-1,1])p.beam([C*.62,Zi-.04,-.25],[C*.86,Zi-.2,-.25],.025,[.2,.2,.2]);let g=p.geometry(),y=0,m=[];for(let C=0;C<Yi;C++){let B=C===0||C===Yi-1,N=B?jy:Qy,A=new Hn,b=new ae(B?o:r,i(B?1:0,C===Yi-1?1:0,C*1.37));C===Yi-1&&(b.rotation.y=Math.PI),b.castShadow=!0,A.add(b);let I=[],H=(w,D,q,k)=>{let V=new ae(w,D);V.position.z=q,k&&(V.rotation.y=Math.PI),V.castShadow=!0,A.add(V),I.push(V)};B||H(h,l,0),(C===1||C===Yi-2)&&H(g,l,C===1?-.6:.6,C!==1),C>0&&H(a,f(),N/2+jh/2),n.add(A),m.push({index:C,length:N,front:y,pivotFront:N/2-8.75,pivotRear:N/2+8.75,group:A,body:b,extras:I,position:new nt,quaternion:new Ye,curvature:0}),y+=N+jh}function f(){return f.m??=_e({uniforms:e,vs:"varying vec3 vP; void main(){ vP = position; place(position, normal); }",fs:xa+`uniform float uHz; varying vec3 vP; void main(){ float r = .5 + .5 * cos(vP.z * 60.); gl_FragColor = vec4(fogged(onboard(vec3(.035, .037, .04) * (.5 + r), normalize(vN), .7, horizonVis(uHz))), 1.);
/*OUT*/
}`})}let x=y-jh,E=new us(2,2),S=[],T=(C,B)=>_e({transparent:!0,depthWrite:!1,depthTest:!0,blending:gi,uniforms:{uCol:{value:new nt(...C)},uSize:{value:B},uAmt:e.uBeam,uDir:{value:new nt(0,0,1)}},vs:`uniform float uSize; uniform vec3 uDir; varying vec2 vQ; varying float vF;
      void main(){ vec4 c = modelMatrix * vec4(0., 0., 0., 1.); vec3 to = normalize(cameraPosition - c.xyz); vF = smoothstep(.05, .9, dot(to, uDir));
        vec4 v = viewMatrix * vec4(c.xyz + to * .6, 1.); float s = uSize * (1. + min(-v.z, 400.) * .018); v.xy += position.xy * s; vQ = position.xy; vW = c.xyz; vN = vec3(0.); gl_Position = projectionMatrix * v; }`,fs:`uniform vec3 uCol; uniform float uAmt; varying vec2 vQ; varying float vF;
      void main(){ float r = length(vQ); float g = pow(max(1. - r, 0.), 3.) + exp(-r * r * 60.) * 2.2; gl_FragColor = vec4(uCol * g * vF * uAmt * .5, 1.); }`});for(let C of[-1,1]){let B=new ae(E,T([1,.93,.8],1.5)),N=new ae(E,T([1,.06,.03],.6));B.position.set(C*.95,1.5,10.3),N.position.set(C*.95,1.5,-10.3),B.renderOrder=N.renderOrder=20,m[0].group.add(B),m[Yi-1].group.add(N),S.push([B,0,1],[N,Yi-1,-1])}let _={},v={},M=new oe,P=new Ye,R=new nt,U=new nt,F=new nt,W=new nt(0,1,0),O=new nt(0,0,1);function z(C,B,N,A){let b=Math.min(1,N/30);for(let I of m){t.frameAt(C-I.front-I.pivotFront,_),t.frameAt(C-I.front-I.pivotRear,v),I.position.set((_.x+v.x)/2,(_.y+v.y)/2,(_.z+v.z)/2),F.set(_.x-v.x,_.y-v.y,_.z-v.z).normalize(),R.crossVectors(W,F).normalize(),U.crossVectors(F,R),I.quaternion.setFromRotationMatrix(M.makeBasis(R,U,F)),I.curvature=(_.curvature+v.curvature)/2;let H=I.index*2.37;P.setFromAxisAngle(O,b*.0016*Math.sin(B*1.9+H)-I.curvature*Math.min(N*N,3600)*.0045),I.quaternion.multiply(P),I.position.y+=b*.003*Math.sin(B*7.4+H),I.group.position.set(I.position.x,I.position.y,I.position.z-A),I.group.quaternion.copy(I.quaternion)}for(let[I,H,w]of S)I.material.uniforms.uDir.value.set(0,0,w).applyQuaternion(m[H].quaternion),I.visible=e.uBeam.value>.01}let L={};return{vehicles:m,length:x,shared:e,update:z,partMaterial:l,localToWorld(C,B,N,A,b=new nt){let I=m[C];return b.set(B,N,A).applyQuaternion(I.quaternion).add(I.position)},pointAlong(C,B,N,A,b=new nt){return t.frameAt(C-B,L),b.set(L.x+L.sx*N,L.y+A,L.z+L.sz*N)}}}var ii=1.28,Wn=1.56,Zl=2.95,Ki=3.42,hn=-9.88,xn=9.88,ar=1.04,rn=2.33,mp=.33,go=.335;var o_=xa+`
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
}`,r_=`attribute vec3 aCol; attribute float aKind; varying vec3 vC, vP; varying float vK; void main(){ vC = aCol; vK = aKind; place(position, normal); vP = position;
#ifdef USE_INSTANCING
vP = (instanceMatrix * vec4(position, 1.)).xyz;
#endif
}`;function gp(n){let t=n.vehicles[ni],e=document.createElement("canvas");e.width=1024,e.height=160;let i=new ls(e);i.colorSpace=tn;let s={uHz:n.shared.uHz,uLight:{value:.3},uScreen:{value:i}},o=_e({side:Oe,uniforms:s,vs:r_,fs:o_}),r=new Hn;r.visible=!1;let a=new $i,l=[.5,.47,.42],c=[.56,.545,.51],u=[.3,.29,.28];a.face([[-Wn,ii,hn],[Wn,ii,hn],[Wn,ii,xn],[-Wn,ii,xn]],[0,1,0],[.1,.1,.1],6);let d=[hn],h=Math.ceil(hn/ar+.5),p=Math.floor(xn/ar-.5);for(let w of[-1,1]){let D=w*Wn,q=w*1.655,k=[-w,0,0],V=(j,et,ot,at,dt=D,J=D)=>a.face([[dt,j,et],[J,ot,et],[J,ot,at],[dt,j,at]],k,l);a.face([[D,ii,hn],[D,1.62,hn],[D,1.62,xn],[D,ii,xn]],k,[.4,.36,.31]),V(1.62,hn,rn-.4,xn),V(rn+.4,hn,Zl,xn);let X=hn;for(let j=h;j<=p;j++){let et=j*ar,ot=et-go,at=et+go;V(rn-.4,X,rn+.4,ot-.06),X=at+.06;let dt=.13,J=[],Q=[],st=(ct,ht,yt,xt)=>{for(let[rt,K,Mt]of[[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let gt=0;gt<=3;gt++){let St=(Mt+gt/3)*Math.PI/2;xt.push([et+rt*(ct-yt)+Math.cos(St)*yt,rn+K*(ht-yt)+Math.sin(St)*yt])}};st(go+.055,mp+.06,dt+.04,J),st(go-.02,mp-.015,dt,Q);for(let ct=0;ct<J.length;ct++){let ht=(ct+1)%J.length,yt=(J[ct][0]+J[ht][0])/2-et,xt=(J[ct][1]+J[ht][1])/2-rn,rt=Math.hypot(yt,xt);a.face([[D,J[ct][1],J[ct][0]],[D,J[ht][1],J[ht][0]],[q,Q[ht][1],Q[ht][0]],[q,Q[ct][1],Q[ct][0]]],[-w*.5,-xt/rt*.8,-yt/rt*.8],c);let K=St=>{let pt=Math.abs(St[0]-et)/(go+.06),Et=Math.abs(St[1]-rn)/.4,tt=Math.max(pt,Et)||1;return[et+(St[0]-et)/tt,rn+(St[1]-rn)/tt]},Mt=K(J[ct]),gt=K(J[ht]);if(a.face([[D,J[ct][1],J[ct][0]],[D,J[ht][1],J[ht][0]],[D,gt[1],gt[0]],[D,Mt[1],Mt[0]]],k,l),Math.abs(Mt[0]-gt[0])>1e-4&&Math.abs(Mt[1]-gt[1])>1e-4){let St=et+Math.sign(Mt[0]+gt[0]-2*et)*(go+.06),pt=rn+Math.sign(Mt[1]+gt[1]-2*rn)*.4;a.face([[D,Mt[1],Mt[0]],[D,gt[1],gt[0]],[D,pt,St],[D,pt,St]],k,l)}}a.box(Math.min(D,D-w*.05),rn-.43,ot,Math.max(D,D-w*.05),rn-.405,at,c),a.soft(D-w*.012,rn+.315,et,.02,.05,go*1.8,.008,[.8,.78,.72])}V(rn-.4,X,rn+.4,xn),a.face([[D,Zl,hn],[D,Ki+.2,hn],[D,Ki+.2,xn],[D,Zl,xn]],k,l);let Y=[[Wn,Zl],[1.5,3.12],[1.3,3.27],[.95,3.36],[.5,Ki],[0,Ki+.015]];for(let j=0;j<Y.length-1;j++){let[et,ot]=Y[j],[at,dt]=Y[j+1],J=Math.hypot(at-et,dt-ot);a.face([[w*et,ot,hn],[w*at,dt,hn],[w*at,dt,xn],[w*et,ot,xn]],[-w*(dt-ot)/J,-(et-at)/J,0],c)}a.box(Math.min(w*.86,w*.98),3.335,hn+.2,Math.max(w*.86,w*.98),3.35,xn-.2,c,2),a.box(Math.min(w*Wn,w*1.06),2.86,hn,Math.max(w*Wn,w*1.06),2.885,xn,[.5,.5,.5],4),a.box(Math.min(w*1.08,w*1.04),2.84,hn,Math.max(w*1.08,w*1.04),2.92,xn,[.6,.6,.62],4);for(let j=h;j<=p;j+=2)a.box(Math.min(w*Wn,w*1.06),2.8,(j+.5)*ar-.015,Math.max(w*Wn,w*1.06),2.862,(j+.5)*ar+.015,[.45,.45,.46],4);for(let[j,et]of[[-7.6,.52],[-4.1,.6],[1.2,.5],[3.4,.62],[6.1,.5]])a.soft(w*1.3,3,j*w,.36,.22,et,.05,w>0?[.3,.06,.05]:[.08,.1,.12])}for(let w of[-1,1]){let D=w<0?hn:xn,q=[0,0,-w];a.face([[-Wn,ii,D],[-.7,ii,D],[-.7,Ki,D],[-Wn,Ki,D]],q,l),a.face([[.16,ii,D],[Wn,ii,D],[Wn,Ki,D],[.16,Ki,D]],q,l),a.face([[-.7,3.2-.25,D],[.16,2.95,D],[.16,Ki,D],[-.7,Ki,D]],q,l),a.face([[-.7,ii,D+w*.03],[.16,ii,D+w*.03],[.16,2.95,D+w*.03],[-.7,2.95,D+w*.03]],q,[.33,.35,.38],4),a.face([[-.42,1.9,D+w*.02],[-.12,1.9,D+w*.02],[-.12,2.6,D+w*.02],[-.42,2.6,D+w*.02]],q,[.05,.06,.07],4),a.face([[-.55,2.98,D-w*.012],[.55,2.98,D-w*.012],[.55,3.15,D-w*.012],[-.55,3.15,D-w*.012]],q,[0,0,0],5)}let g=new ae(a.geometry(),o);g.castShadow=!0,r.add(g);let y=new $i;for(let w of[-1,1])y.face([[w*1.64,rn-.42,hn],[w*1.64,rn+.42,hn],[w*1.64,rn+.42,xn],[w*1.64,rn-.42,xn]],[-w,0,0],c);let m=new ae(y.geometry(),_e({side:Oe,transparent:!0,depthWrite:!1,blending:gi,uniforms:s,vs:"varying vec3 vP, vL; void main(){ vP = position; place(position, normal); vL = (vW - cameraPosition) * mat3(modelMatrix); }",fs:`uniform float uLight; varying vec3 vP, vL;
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
      }`}));m.renderOrder=30,r.add(m);let f=new $i,x=[.035,.075,.2],E=[.8,.79,.75],S=[.16,.165,.18];f.soft(0,1.69,.02,.43,.16,.48,.06,x,1),f.soft(0,2.08,-.27,.43,.76,.13,.055,x,1,-.2),f.soft(0,2.42,-.35,.37,.2,.15,.055,x,1,-.2),f.soft(0,2.43,-.333,.3,.2,.145,.05,E,1,-.2);for(let w of[-.235,.235])f.soft(w,1.9,-.06,.05,.05,.4,.02,S,4);f.box(-.2,ii,-.14,.2,1.6,.1,[.1,.105,.115]),f.soft(0,2.02,-.375,.36,.26,.02,.009,[.2,.2,.21],4,-.2);let T=[],_=[1.28,.8,.32,-.86,-1.3];for(let w=h;w<=p;w++)for(let D of _)T.push([D,w*ar-.2]);let v=new mi(f.geometry(),o,T.length),M=new oe;T.forEach(([w,D],q)=>v.setMatrixAt(q,M.makeTranslation(w,0,D))),v.castShadow=!0,v.frustumCulled=!1,r.add(v);let P=new $i,R=1.28,U=1.27;P.soft(R,1.985,U,.4,.02,.27,.009,[.34,.33,.32],4);for(let w of[-.17,.17])P.beam([R+w,1.975,U+.1],[R+w,1.87,U+.3],.008,[.4,.4,.4],4);P.box(R-.17,1.996,U-.1,R+.05,2.035,U+.07,[.02,.018,.018],4),P.box(R-.162,2.03,U-.092,R+.042,2.037,U+.062,[.3,.02,.015],0),P.box(R-.155,2.036,U-.085,R-.065,2.046,U+.055,[.82,.8,.74],0),P.soft(R-.11,2.048,U-.015,.022,.014,.022,.006,[.55,.03,.04]);for(let[w,D,q]of[[-.03,-.06,[.78,.5,.07]],[-.03,-.02,[.75,.22,.09]],[.015,-.05,[.1,.28,.05]],[.01,.02,[.45,.2,.07]],[-.035,.035,[.75,.3,.18]]])P.soft(R+w,2.045,U+D,.036,.022,.036,.009,q);P.beam([R-.16,2.048,U+.085],[R+.05,2.048,U+.075],.003,[.55,.36,.18]),P.beam([R-.16,2.048,U+.095],[R+.05,2.048,U+.083],.003,[.55,.36,.18]),P.soft(R+.125,2.08,U+.01,.062,.17,.062,.026,[.16,.3,.06],4),P.soft(R+.125,2.075,U+.01,.064,.085,.064,.027,[.7,.74,.55]),P.soft(R+.125,2.177,U+.01,.034,.026,.034,.01,[.8,.8,.78]);let F=new ae(P.geometry(),o);F.castShadow=!0,r.add(F),t.group.add(r);let W=new Hn;W.visible=!1;let O=document.createElement("canvas");O.width=1024,O.height=256;let z=new ls(O);z.colorSpace=tn;let L=new $i,C=[.028,.03,.034],B=[.06,.063,.07];L.soft(0,2.06,5.95,2.3,.12,.7,.05,C,1),L.soft(0,2.2,5.86,1.14,.34,.09,.04,C,1,.3),L.soft(0,1.98,5.5,2.2,.06,.5,.025,B,0);for(let w of[-1,1])L.soft(w*1.08,1.98,4.7,.24,.4,1.3,.05,B);L.face([[-1.6,.6,5.72],[1.6,.6,5.72],[1.6,2.1,5.72],[-1.6,2.1,5.72]],[0,0,-1],[.07,.072,.08]),L.face([[-1.6,1,2],[1.6,1,2],[1.6,1,6],[-1.6,1,6]],[0,1,0],[.05,.05,.055]);for(let w of[-1,1])L.face([[w*1.6,.9,2],[w*1.6,.9,6.6],[w*1.6,2.02,6.6],[w*1.6,2.02,2]],[-w,0,0],[.09,.092,.1]);for(let[w,D]of[[-.86,[.5,.5,.52]],[.86,[.4,.05,.04]]])L.beam([w,1.98,5.5],[w,2.14,5.44],.012,[.5,.5,.5],4),L.soft(w,2.15,5.435,.11,.035,.035,.015,D,4);let N=[];for(let w=0;w<=24;w++){let D=w/24*Math.PI;N.push([Math.cos(D)*1.5,1.98+Math.sin(D)**.62*1.2,6.1-Math.sin(D)*1])}for(let w=0;w<24;w++)L.beam(N[w],N[w+1],.055,C);for(let w=0;w<24;w++){let D=N[w],q=N[w+1];L.face([D,q,[q[0]*1.45,q[1]+.5,q[2]-.5],[D[0]*1.45,D[1]+.5,D[2]-.5]],[0,-.5,-.8],[.1,.1,.11])}L.beam([-.2,2.2,7],[.75,2.36,6.8],.008,[.02,.02,.02]);let A=new ae(L.geometry(),o);W.add(A);let b=new ae(new us(1.06,.265),new Rs({map:z,toneMapped:!1,side:Oe}));b.rotation.order="YXZ",b.rotation.set(-.3,Math.PI,0),b.position.set(0,2.215,5.79),W.add(b),n.vehicles[0].group.add(W);let I="",H="";return{group:r,desk:W,uniforms:s,sit(w){F.position.x=w>0?0:-2.58},show(w){r.visible=w==="seat",W.visible=w==="cab",t.body.layers[w==="seat"?"disable":"enable"](0),n.vehicles[0].body.layers[w==="cab"?"disable":"enable"](0);for(let D of t.extras)D.visible=w!=="seat"},sign(w){if(w===I)return;I=w;let D=e.getContext("2d");D.fillStyle="#0a0806",D.fillRect(0,0,1024,160),D.fillStyle="#ffb04a",D.font="600 92px system-ui, sans-serif",D.textAlign="center",D.textBaseline="middle",D.fillText(w,512,84,990),i.needsUpdate=!0},instruments({kmh:w,max:D,next:q,dist:k,clock:V}){let X=`${w}|${q}|${k}|${V}`;if(X===H)return;H=X;let Y=O.getContext("2d");Y.fillStyle="#06090d",Y.fillRect(0,0,1024,256),Y.strokeStyle="#1d2a36",Y.lineWidth=4;for(let j of[8,352,696])Y.strokeRect(j,8,320,240);Y.textAlign="center",Y.fillStyle="#e8f2fa",Y.font="700 120px system-ui, sans-serif",Y.fillText(w,512,150),Y.font="500 30px system-ui, sans-serif",Y.fillStyle="#7f95a8",Y.fillText("km/h",512,190),Y.fillStyle="#16222d",Y.fillRect(372,212,280,14),Y.fillStyle="#f0b04a",Y.fillRect(372,212,280*Math.min(1,w/D),14),Y.fillStyle="#7f95a8",Y.fillText("NEXT",168,60),Y.fillStyle="#ffce7a",Y.font="600 42px system-ui, sans-serif",Y.fillText(q,168,120,300),Y.fillStyle="#e8f2fa",Y.fillText(k,168,190),Y.fillStyle="#7f95a8",Y.font="500 30px system-ui, sans-serif",Y.fillText("TIME",856,60),Y.fillStyle="#e8f2fa",Y.font="600 72px system-ui, sans-serif",Y.fillText(V,856,150),Y.fillStyle="#3ddc84",Y.beginPath(),Y.arc(790,208,10,0,7),Y.fill(),Y.font="500 26px system-ui, sans-serif",Y.fillText("ATC",850,217),z.needsUpdate=!0}}}var an={ASHLAR:0,BRICK:1,SLATE:2,TILE:3,BALLAST:4,PAVING:5,PLASTER:6,TIMBER:7},xp=[4,2,2,2,1,3,4,2];function vp(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.clearRect(0,0,256,256);let i=Ln(911),s=(l,c,u,d,h)=>{e.save(),e.translate(l,c),e.rotate(d);let p=70+i()*38,g=38+i()*24;e.fillStyle=`hsl(${p} ${g}% ${h}%)`,e.beginPath(),e.moveTo(0,-u),e.quadraticCurveTo(u*.28,-u*.42,u*.86,-u*.3),e.quadraticCurveTo(u*.6,u*.2,u*.42,u*.5),e.quadraticCurveTo(u*.1,u*.42,0,u*.74),e.quadraticCurveTo(-u*.1,u*.42,-u*.42,u*.5),e.quadraticCurveTo(-u*.6,u*.2,-u*.86,-u*.3),e.quadraticCurveTo(-u*.28,-u*.42,0,-u),e.fill(),e.strokeStyle=`hsl(${p} ${g-8}% ${h+14}%)`,e.lineWidth=1,e.beginPath(),e.moveTo(0,u*.6),e.lineTo(0,-u*.75),e.stroke(),e.restore()},o=[],r=8;for(let l=0;l<r;l++){let c=-Math.PI/2+(l/(r-1)-.5)*4.3+(i()-.5)*.45,u=256*(.17+i()*.23),d=(i()-.5)*1.1,h=256/2+(i()-.5)*26,p=256*.57+(i()-.5)*26;e.strokeStyle="hsl(52 24% 12%)",e.lineWidth=2.6,e.beginPath(),e.moveTo(h,p);let g=7;for(let y=1;y<=g;y++){c+=d/g,h+=Math.cos(c)*u/g,p+=Math.sin(c)*u/g,e.lineTo(h,p);let m=(y%2?1:-1)*(6+i()*11);o.push([h-Math.sin(c)*m,p+Math.cos(c)*m,14.5-y/g*5+i()*5.5,c+Math.PI/2+(y%2?.75:-.75)]),i()<.45&&o.push([h+(i()-.5)*24,p+(i()-.5)*24,7+i()*7,i()*6.28])}e.stroke()}for(let l=0;l<o.length;l++){let[c,u,d,h]=o[l*37%o.length];s(c,u,d,h+(i()-.5)*.9,9+l/o.length*21+i()*7)}let a=new ls(t);return a.colorSpace=tn,a.anisotropy=4,a.premultiplyAlpha=!1,a}function $l(){let n=document.createElement("canvas");n.width=1024,n.height=192;let t=new ls(n);t.colorSpace=tn,t.anisotropy=8;function e(i){let s=n.getContext("2d",{willReadFrequently:!0});s.fillStyle="#e9e1c8",s.fillRect(0,0,1024,192),s.strokeStyle="#1f3a2c",s.lineWidth=14,s.strokeRect(13,13,998,166),s.lineWidth=3,s.strokeRect(30,30,964,132);let o=i.toUpperCase(),r=c=>`700 ${c}px "Gill Sans MT", "Gill Sans", "Trebuchet MS", Georgia, sans-serif`;s.font=r(100),s.font=r(Math.max(40,Math.min(104,Math.floor(100*900/s.measureText(o).width)))),s.fillStyle="#1d2f25",s.textAlign="center",s.textBaseline="middle",s.fillText(o,512,101);let a=s.createLinearGradient(0,110,0,192);a.addColorStop(0,"rgba(90,70,40,0)"),a.addColorStop(1,"rgba(90,70,40,0.3)"),s.fillStyle=a,s.fillRect(0,110,1024,82);let l=Ln(i.length*977+i.charCodeAt(0));for(let c=0;c<26;c++)s.fillStyle=`rgba(120,62,24,${.12+l()*.3})`,s.beginPath(),s.arc(l()*1024,l()<.5?l()*24:168+l()*24,1+l()*5,0,Math.PI*2),s.fill();t.needsUpdate=!0}return e("Thorncombe Junction"),{texture:t,draw:e}}var ut={PLASTER:0,BRICK:1,ASHLAR:2,SLATE:3,TILE:4,PAINT:5,GLASS:6,IRON:7,TIMBER:8,SLEEPER:9,RUST:10,LAMP:11,PAVING:12,WHITE:13,STONE:14,STRAW:15,SIGNAL:16,COPING:17,GRAVEL:18,LEAD:19},ks=n=>ye(n),cn=(n,t,e,i,s,o,r,a,l,c)=>({layer:n,tone:t,grain:e,joint:i,jointAmount:s,bump:o,ao:r,hue:a,weather:l,metres:c??xp[n]}),gs=an.PLASTER,e0=[cn(gs,.16,.14,9077364,0,.9,0,.1,.35),cn(an.BRICK,.34,.3,11049606,.85,1,.6,.55,.35),cn(an.ASHLAR,.28,.32,11181447,.8,1,.75,.45,.45),cn(an.SLATE,.3,.2,2303274,.75,1,.85,.35,.3),cn(an.TILE,.36,.28,4860958,.7,1,.8,.5,.5),cn(gs,.05,.06,0,0,.2,0,0,.2),cn(gs,0,0,0,0,.12,0,0,0),cn(gs,.1,.12,0,0,.3,0,.1,.25),cn(an.TIMBER,.28,.4,1314828,.85,1,.6,.2,.35),cn(an.TIMBER,.12,.62,525829,.9,1.2,.7,.25,.5,1.3),cn(gs,.35,.3,0,0,.6,0,.4,.5,1),cn(gs,0,.05,0,0,0,0,0,0),cn(an.PAVING,.2,.32,4998716,.85,1,.5,.25,.45),cn(gs,.05,.1,0,0,.2,0,0,.3),cn(an.BALLAST,.22,.4,0,0,.7,.25,.3,.3,.7),cn(an.TIMBER,.25,.55,5915418,.55,1.3,.55,.3,.35,.9),cn(gs,0,0,0,0,0,0,0,0),cn(an.PAVING,.14,.34,5919560,.5,.8,.35,.2,.45,2.4),cn(an.BALLAST,.3,.3,2761756,.35,.8,.45,.3,.45,.7),cn(gs,.2,.2,0,0,.4,0,.1,.4)],Ie=n=>`vec3(${ye(n).map(e=>e.toFixed(5)).join(", ")})`,Kl=n=>n.map(t=>new nt(...ye(t))),va=`
vec3 bumped(vec2 slope, float k){
  vec3 n = normalize(vN);
  bool flatN = abs(n.y) > .93;
  vec3 t = normalize(flatN ? vec3(1., 0., 0.) : vec3(n.z, 0., -n.x) + vec3(1e-5, 0., 0.));
  vec3 b = flatN ? vec3(0., 0., 1.) : cross(n, t);
  vec2 s = (slope - .5) * k * 4.;
  return normalize(n + t * s.x + b * s.y);
}
`;function yp(n,t,e,i){let s={uA:{value:t.albedo},uB:{value:t.normal}},o=`uniform sampler2DArray uA, uB;
`,r={uK0:{value:e0.map(_=>new Re(_.layer,1/_.metres,_.tone,_.grain))},uK1:{value:e0.map(_=>new Re(...ye(_.joint),_.jointAmount))},uK2:{value:e0.map(_=>new Re(_.bump,_.ao,_.hue,_.weather))},uRender:{value:Kl([14998731,14272416,13609844,13083281,11448988,15328990,12560780,14078146])},uBrick:{value:Kl([10112820,9062965,11100220,8144438,9656639,10508869,8802362,10047544])},uRoof:{value:Kl([9655358,8209974,5857387,10118472,5001820,7753797,6449010,8872274])},uDoor:{value:Kl([2312759,7153185,2308702,14209728,3878952,2905425,5906219,1912870])}},a=_=>_e({uniforms:{...s,...r},defines:_?{INST:1}:{},vs:`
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
      }`,fs:o+va+`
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
        else if (mode == 5) c = mix(c, ${Ie(9275776)}, smoothstep(.0, .4, fract(vDat.x * 7.7)) * .85);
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
      }`}),l=a(!1),c=a(!0),u=_e({side:Oe,vs:`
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
      }`}),d=_e({vs:`
      attribute vec3 aColor; attribute vec4 iData; varying vec3 vCol; varying vec4 vDat;
      void main(){ vCol = aColor; vDat = iData; place(position, normal); }`,fs:`
      varying vec3 vCol; varying vec4 vDat;
      void main(){
        vec3 c = vCol * (fract(vDat.x * 17.3) * .5 + .72);
        vec3 o = lit(c, normalize(vN), 1., horizonVis(vDat.y), 0.) + c * (uBounce * .8 + uMid * .13);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),h=_e({uniforms:s,vs:`
      attribute vec4 aStone; attribute vec3 aWall; varying vec2 vUv; varying vec4 vS; varying vec3 vWl;
      void main(){ vUv = uv; vS = aStone; vWl = aWall; place(position, normal); }`,fs:o+va+`
      varying vec2 vUv; varying vec4 vS; varying vec3 vWl;
      bool is(float k){ return abs(vWl.z - k) < .5; }
      void main(){
        bool reveal = is(5.), dressed = is(1.) || reveal, coping = is(2.), deck = is(3.), pitched = is(4.), rubble = is(7.);
        vec2 st = rubble ? vUv * .31 : deck ? vUv : pitched ? vUv * vec2(.074, .148) : (dressed || coping) ? vUv * .19 : vUv * .25;
        float layer = (deck || pitched || rubble) ? ${an.BALLAST}. : (dressed || coping) ? ${an.PAVING}. : ${an.ASHLAR}.;
        vec4 a = texture(uA, vec3(st, layer)), b = texture(uB, vec3(st, layer));
        vec3 c = mix(${Ie(8749689)}, ${Ie(9405042)}, vWl.x);
        c *= (a.r - .5) * (rubble ? .3 : dressed ? .34 : pitched ? .95 : .62) + 1.;
        c *= (a.b - .5) * .62 + 1.;
        c *= 1. + vec3(.22, .03, -.2) * (b.z - .5) * .55;
        c = mix(c, c * vec3(1.12, .86, .66), smoothstep(.84, .95, b.z) * .6);
        c = mix(c, c * .55, smoothstep(.82, .95, a.r) * .8);
        bool rough = pitched || rubble;
        c = mix(c, rough ? ${Ie(5919552)} : ${Ie(11183512)}, a.g * (rubble ? .22 : dressed ? .4 : pitched ? .42 : .68));
        c *= mix(1., a.a, rough ? .44 : .72);
        if (dressed) c *= 1.3;
        vec2 fl = vec2(vW.x + vW.z * .71, vW.y);
        float big = texture(uNoise, fl / 32.).g;
        float mid = texture(uNoise, fl / 8. + vec2(.37, .19)).g;
        float huge = texture(uNoise, (vW.xz + vec2(vW.y * .31, 0.)) / 128.).r;
        if (rubble) c = mix(c * vec3(.47, .43, .35), ${Ie(3355930)}, smoothstep(.5, .67, mid) * .85);
        c *= (huge - .5) * .42 + 1.;
        c = mix(c, c * vec3(.55, .52, .5), smoothstep(.52, .76, big) * .75);
        c = mix(c, ${Ie(11775640)}, smoothstep(.66, .84, mid) * smoothstep(.35, .65, 1. - big) * .42);
        float run = vUv.x + vW.x * .13;
        float sA = texture(uNoise, vec2(run / 5.2, vW.y / 48.)).g, sB = texture(uNoise, vec2(run / 2.9 + .43, vW.y / 24.)).b;
        bool wall = vWl.z < .5;
        float under = wall ? exp(vS.x * -.085) : 0.;
        c = mix(c, c * .4, smoothstep(.5, .7, sB * .7 + sA * .3) * (under * .8 + .12) * .85);
        bool portal = abs(vWl.z - .3) < .1;
        c = mix(c, ${Ie(13223352)}, smoothstep(.52, .72, sA * .65 + sB * .35) * under * (portal ? .34 : .7));
        if (wall) c *= 1. - exp(vS.x * -1.9) * .42;
        if (pitched) {
          c *= .62;
          float sod = mid * .5 + big * .35 + a.g * .2 + a.b * .1;
          c = mix(c, mix(${Ie(3421466)}, ${Ie(7694902)}, a.b), smoothstep(.42, .66, sod) * .9);
        }
        float moss = mid * .6 + a.b * .4;
        float upw = smoothstep(.55, .9, vN.y), foot = smoothstep(4.5, .3, vS.y);
        float cap = (coping ? .34 : 0.) + upw * .5;
        float mk = smoothstep(.66, .84, moss + cap * .2 + foot * .2 + smoothstep(1.2, .1, vS.x) * .09);
        if (!deck) c = mix(c, mix(${Ie(3421728)}, ${Ie(6117422)}, moss), clamp(mk * max(max(cap, foot), smoothstep(2.5, .2, vS.x) * .45), 0., .8));
        if (!deck) c = mix(c, c * .62, upw * smoothstep(.4, .7, mid) * .7);
        if (deck) c = ${Ie(5327426)} * ((a.r - .5) * .7 + 1.) * a.a;
        c = mix(c, vec3(.012, .011, .01), clamp(vS.w * (mid * .7 + .5) * .6, 0., .9));
        c *= vS.z;
        vec3 n = bumped(b.xy, rubble ? .5 : pitched ? .62 : 1.15);
        c = mix(c, SNOW, snowOn(normalize(vN), vW) * (deck ? .6 : .95));
        if (pitched) c = mix(c, SNOW, uSnow * smoothstep(.42, .6, a.b * .5 + mid * .5) * .7);
        vec3 o = lit(c, n, vS.z, reveal ? 0. : horizonVis(vWl.y), 0.);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),p=_e({uniforms:s,vs:`
      attribute vec4 aTrack; attribute vec2 aSide; varying vec2 vUv; varying vec4 vT; varying float vWide;
      void main(){
        vUv = uv; vT = aTrack;
        float vz = -(viewMatrix * modelMatrix * vec4(position, 1.)).z;
        float px = max(vz, .5) * uPix;
        float w = clamp(px * .85 / .075, 1., 3.4);
        vWide = w;
        place(position + vec3(aSide.x, 0., aSide.y) * (w - 1.), normal);
      }`,fs:o+va+`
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
          vec4 a = texture(uA, vec3(vUv, ${an.BALLAST}.)), b = texture(uB, vec3(vUv, ${an.BALLAST}.));
          float edge = abs(d) + (texture(uNoise, vW.xz / 2.).g - .5) * 1.1 - (a.a - .6) * .22;
          if (edge > 3.02 && !(tun > .0005 && abs(d) < 2.95)) discard;
          float broad = texture(uNoise, vW.xz / 16.).g;
          vec4 dr = texture(uNoise, vW.xz / 4. + vec2(.17, .71));
          c = ${Ie(10261385)} * ((a.r - .5) * .92 + 1.) * ((a.b - .5) * .5 + 1.) * ((dr.b - .5) * .7 + 1.) * ((dr.a - .45) * .6 + 1.);
          c *= 1. + vec3(.3, .05, -.25) * (b.z - .5);
          c = mix(c, c * vec3(1.05, .78, .6), smoothstep(.55, .06, abs(abs(d) - .75)) * .6);
          c *= smoothstep(1.55, 2.3, abs(d)) * .16 + 1.;
          c *= (a.a * .86 + .14) * ((broad - .5) * .34 + 1.);
          float ph = vUv.x / .65, bl = fwidth(ph);
          float bar = mix(step(fract(ph), .39), .39, smoothstep(.18, .55, bl));
          c = mix(c, ${Ie(7828589)}, bar * step(abs(d), 1.28) * smoothstep(300., 380., dist));
          float lies = smoothstep(.3, .5, dr.g * .5 + broad * .3 + a.r * .25 + smoothstep(1., 2.6, abs(d)) * .25 - smoothstep(.25, .0, abs(abs(d) - .75)) * .3);
          c = mix(c, SNOW, uSnow * lies * (1. - smoothstep(.0, .25, tun)) * .9);
          float face = clamp((b.x - .5) * 1.5 + (b.z - .5) * .7 + .46, .04, .9) * (1. - tun);
          o = lit(c, bumped(b.xy, 1.2), ao * (uFill * .7 + .3), hz, face);
          if (tun > .001) o += c * (boreSpill(vW.z) * .6 + .006) * tun;
        } else {
          float grime = texture(uNoise, vec2(vW.x * 2., vW.z) / 4.).g;
          vec3 rust = mix(${Ie(6043682)}, ${Ie(8145448)}, grime);
          vec3 steel = mix(${Ie(13485238)}, ${Ie(11049354)}, smoothstep(.45, .75, grime));
          c = top ? steel : kind == 4. ? mix(rust, ${Ie(10128508)}, .5) : kind == 5. ? mix(rust, ${Ie(8414542)}, .4) : kind == 3. ? rust * .62 : kind == 6. ? rust * .3 : rust;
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
      }`}),g=_e({uniforms:s,side:Oe,vs:`
      attribute vec4 aLine; attribute float aPart; varying vec2 vUv; varying vec4 vL; varying float vP;
      void main(){ vUv = uv; vL = aLine; vP = aPart; place(position, normal); }`,fs:o+va+`
      varying vec2 vUv; varying vec4 vL; varying float vP;
      bool is(float k){ return abs(vP - k) < .5; }
      void main(){
        vec4 a = texture(uA, vec3(vUv * .5, ${an.BRICK}.)), b = texture(uB, vec3(vUv * .5, ${an.BRICK}.));
        float big = texture(uNoise, vUv / vec2(16., 8.)).g, blotch = texture(uNoise, vUv / vec2(11., 17.) + vec2(.37, .71)).r;
        float wet = smoothstep(.54, .72, texture(uNoise, vec2(vUv.x / 6.2, vUv.y / 46.) + vec2(.21, .4)).g);
        vec3 c = ${Ie(6116943)} * ((a.r - .5) * 1.05 + 1.) * ((a.b - .5) * .55 + 1.);
        c = mix(c, ${Ie(6249042)}, a.g * .42) * mix(1., a.a, .9);
        c = mix(c, c * vec3(1.4, .95, .6), smoothstep(.55, .78, blotch) * .5);
        c = mix(c, vec3(.02), clamp(smoothstep(2.6, 7.4, vL.w) * .4 + smoothstep(.42, .72, big) * .4 + smoothstep(.5, -.6, vL.w) * .4, 0., .8));
        c *= 1. - wet * .5;
        if (is(1.) || is(6.)) c = mix(c, ${Ie(7235162)} * (blotch * .9 + .55), .8);
        if (is(2.)) c = ${Ie(3945774)} * (texture(uNoise, vUv).a * .9 + .5);
        if (is(7.)) c = ${Ie(5264474)} * (big * .5 + .5);
        if (is(3.)) c = ${Ie(2433311)};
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
      }`}),y=_e({side:Oe,transparent:!0,depthWrite:!1,vs:`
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
        vec3 o = ${Ie(3025446)} * (uSunC * .16 + amb(vec3(0., .6, 0.))) + skyBase(vec3(0., .5, -.8)) * .03;
        gl_FragColor = vec4(fogged(o), vC);
        /*OUT*/
      }`}),m=_e({side:Oe,uniforms:{uTex:{value:e}},vs:"attribute vec2 aLeaf; varying vec2 vUv, vL; void main(){ vUv = uv; vL = aLeaf; place(position, normal); }",fs:`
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
      }`}),f=_e({side:Oe,vs:"attribute vec4 aStraw; varying vec4 vS; varying float vA; void main(){ vS = aStraw; vA = uv.y; place(position, normal); }",fs:`
      varying vec4 vS; varying float vA;
      void main(){
        vec3 c = mix(clamp(vS.rgb, 0., 1.), SNOW * .8, uSnow * .6);
        float hz = horizonVis(vS.w), into = pow(max(dot(normalize(vW - cameraPosition), uSunDir), 0.), 3.);
        vec3 o = lit(c, normalize(vN), 1., hz, .1) + c * uSunC * (into * .9 + .04) * clamp(vA, 0., 1.) * .3 * uSunVis * hz;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),x=_e({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vs:"attribute vec2 aTurf; varying vec2 vUv, vT; void main(){ vUv = uv; vT = aTurf; place(position, normal); }",fs:va+`
      varying vec2 vUv, vT;
      void main(){
        vec2 bent = vUv + (texture(uNoise, vUv / vec2(1.7, 2.3)).rg - .5) * .9;
        float broad = texture(uNoise, vUv / vec2(11., 7.) + vec2(.17, .53)).g, mid = texture(uNoise, vUv / vec2(2.2, 1.6) + vec2(.31, .77)).g;
        vec4 th = texture(uNoise, bent / .78);
        if (vT.x + (mid - .5) * 1.5 + (th.b - .5) * .5 < .42) discard;
        vec3 c = mix(${Ie(3023636)}, ${Ie(8153142)}, smoothstep(.34, .66, mid + (th.b - .5) * .5));
        c = mix(c, mix(${Ie(1844752)}, ${Ie(5660714)}, th.b), smoothstep(.47, .6, broad + (mid - .5) * .45));
        c *= ((th.b - .5) * .35 + 1.) * (smoothstep(.05, .75, th.a) * .75 + .5);
        c = mix(c, SNOW, uSnow * smoothstep(.3, .5, mid + (th.a - .5) * .3) * .9);
        vec3 o = lit(c, bumped(texture(uSlope, bent / 1.3).xy, 1.1), 1., horizonVis(vT.y), .1);
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`}),E=i.map(_=>_e({uniforms:{uTex:{value:_.texture}},vs:"varying vec2 vUv; void main(){ vUv = uv; place(position, normal); }",fs:`
      uniform sampler2D uTex; varying vec2 vUv;
      void main(){
        vec3 c = texture(uTex, vUv).rgb;
        vec3 o = lit(c * .78, normalize(vN), 1., 1., 0.) + c * vec3(1., .7, .4) * uLamps * .16;
        gl_FragColor = vec4(fogged(o), 1.);
        /*OUT*/
      }`})),S=_e({transparent:!0,depthWrite:!1,blending:gi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vs:"varying vec2 vUv; void main(){ vUv = uv; place(position, normal); }",fs:`
      varying vec2 vUv;
      void main(){
        vec2 q = vUv * 2. - 1.;
        float k = pow(max(1. - dot(q, q), 0.), 2.2);
        gl_FragColor = vec4(vec3(1., .55, .2) * k * uLamps * .13, 1.);
        /*OUT*/
      }`}),T={zIn:Zt.uTunIn,zOut:Zt.uTunOut,inside:Zt.uInside,cab:{value:new nt},head:Zt.uHead,engine:{value:0},floor:{value:1}};return{built:l,builtInst:c,hay:u,grit:d,masonry:h,track:p,lining:g,wire:y,ivy:m,straw:f,turf:x,glow:S,signMaterials:E,tunnelU:T}}var Ji=new nt,ji=new nt,si=new nt,_p=new nt,xo=class{constructor(t=Float32Array,e=1024){this.a=new t(e),this.length=0}reserve(t){if(this.length+t<=this.a.length)return;let e=new this.a.constructor(Math.max(this.a.length*2,this.length+t));e.set(this.a),this.a=e}push2(t,e){this.reserve(2);let i=this.a,s=this.length;i[s++]=t,i[s++]=e,this.length=s}push3(t,e,i){this.reserve(3);let s=this.a,o=this.length;s[o++]=t,s[o++]=e,s[o++]=i,this.length=o}push4(t,e,i,s){this.reserve(4);let o=this.a,r=this.length;o[r++]=t,o[r++]=e,o[r++]=i,o[r++]=s,this.length=r}push1(t){this.reserve(1),this.a[this.length++]=t}copy(){return this.a.slice(0,this.length)}},qe=class{constructor(t={}){this.extras=t,this.names=Object.keys(t),this.reset()}reset(){this.p=new xo,this.n=new xo,this.u=new xo,this.idx=new xo(Uint32Array),this.x={},this.cur={};for(let t of this.names)this.x[t]=new xo,this.cur[t]=new Array(this.extras[t]).fill(0);this.count=0,this.matrix=null,this.normalMatrix=null,this.stack=[]}set(t,...e){let i=this.cur[t];for(let s=0;s<i.length;s++)i[s]=e[s]??0;return this}push(t){this.stack.push(this.matrix);let e=this.matrix?this.matrix.clone().multiply(t):t.clone();return this.matrix=e,this.normalMatrix=new re().getNormalMatrix(e),this}pop(){return this.matrix=this.stack.pop(),this.normalMatrix=this.matrix?new re().getNormalMatrix(this.matrix):null,this}at(t,e,i,s=0){let o=new oe().makeRotationY(s);return o.setPosition(t,e,i),this.push(o)}vert(t,e,i,s,o){let r=t[0],a=t[1],l=t[2],c=e[0],u=e[1],d=e[2];this.matrix&&(Ji.set(r,a,l).applyMatrix4(this.matrix),r=Ji.x,a=Ji.y,l=Ji.z,ji.set(c,u,d).applyMatrix3(this.normalMatrix).normalize(),c=ji.x,u=ji.y,d=ji.z),this.p.push3(r,a,l),this.n.push3(c,u,d),this.u.push2(i,s);for(let h=0;h<this.names.length;h++){let p=this.names[h],g=o?.[p]??this.cur[p],y=this.x[p],m=this.extras[p];y.reserve(m);for(let f=0;f<m;f++)y.a[y.length++]=g[f]??0}return this.count++}tri(t,e,i){this.idx.push3(t,e,i)}orientedTri(t,e,i){let s=this.p.a,o=this.n.a;Ji.set(s[e*3]-s[t*3],s[e*3+1]-s[t*3+1],s[e*3+2]-s[t*3+2]),ji.set(s[i*3]-s[t*3],s[i*3+1]-s[t*3+1],s[i*3+2]-s[t*3+2]),si.crossVectors(Ji,ji),_p.set(o[t*3]+o[e*3]+o[i*3],o[t*3+1]+o[e*3+1]+o[i*3+1],o[t*3+2]+o[e*3+2]+o[i*3+2]),si.dot(_p)>=0?this.idx.push3(t,e,i):this.idx.push3(t,i,e)}orientedQuad(t,e,i,s){this.orientedTri(t,e,i),this.orientedTri(t,i,s)}quad(t,e,i,s,o,r,a){let l;if(o)l=Array.isArray(o[0])?o:[o,o,o,o];else{Ji.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),ji.set(s[0]-t[0],s[1]-t[1],s[2]-t[2]),si.crossVectors(Ji,ji).normalize();let d=[si.x,si.y,si.z];l=[d,d,d,d]}let c=this.count,u=Array.isArray(a);for(let d=0;d<4;d++){let h=d===0?t:d===1?e:d===2?i:s,p=r?r[d]:Mp(h,l[d]);this.vert(h,l[d],p[0],p[1],u?a[d]:a)}return this.orientedQuad(c,c+1,c+2,c+3),this}poly(t,e,i,s){let o=t.map((r,a)=>{let l=i?i[a]:Mp(r,e);return this.vert(r,e,l[0],l[1],s?Array.isArray(s)?s[a]:s:void 0)});for(let r=1;r<o.length-1;r++)this.orientedTri(o[0],o[r],o[r+1]);return this}hexa(t,e,i={}){let s=[0,0,0];for(let r=0;r<4;r++)for(let a=0;a<3;a++)s[a]+=(t[r][a]+e[r][a])/8;let o=(r,a)=>{if(i[a])return;Ji.set(r[2][0]-r[0][0],r[2][1]-r[0][1],r[2][2]-r[0][2]),ji.set(r[3][0]-r[1][0],r[3][1]-r[1][1],r[3][2]-r[1][2]),si.crossVectors(Ji,ji).normalize();let l=(r[0][0]+r[1][0]+r[2][0]+r[3][0])/4-s[0],c=(r[0][1]+r[1][1]+r[2][1]+r[3][1])/4-s[1],u=(r[0][2]+r[1][2]+r[2][2]+r[3][2])/4-s[2],d=si.x*l+si.y*c+si.z*u<0?-1:1;this.quad(r[0],r[1],r[2],r[3],[si.x*d,si.y*d,si.z*d])};o([e[0],e[1],e[2],e[3]],"top"),o([t[0],t[1],t[2],t[3]],"bottom");for(let r=0;r<4;r++){let a=(r+1)%4;o([t[r],t[a],e[a],e[r]],`side${r}`)}return this}box(t,e,i,s,o,r,a){return this.hexa([[t,e,i],[s,e,i],[s,e,r],[t,e,r]],[[t,o,i],[s,o,i],[s,o,r],[t,o,r]],a)}cube(t,e,i,s,o,r,a){return this.box(t-s/2,e-o/2,i-r/2,t+s/2,e+o/2,i+r/2,a)}frustum(t,e,i,s,o,r,a,l,c){return this.hexa([[t-s/2,e,i-o/2],[t+s/2,e,i-o/2],[t+s/2,e,i+o/2],[t-s/2,e,i+o/2]],[[t-r/2,e+l,i-a/2],[t+r/2,e+l,i-a/2],[t+r/2,e+l,i+a/2],[t-r/2,e+l,i+a/2]],c)}beam(t,e,i,s=i,o){let r=new nt(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=Math.abs(r.y)>.95?new nt(1,0,0):new nt(0,1,0),l=new nt().crossVectors(r,a).normalize().multiplyScalar(i/2),c=new nt().crossVectors(l,r).normalize().multiplyScalar(s/2),u=d=>[[d[0]-l.x-c.x,d[1]-l.y-c.y,d[2]-l.z-c.z],[d[0]+l.x-c.x,d[1]+l.y-c.y,d[2]+l.z-c.z],[d[0]+l.x+c.x,d[1]+l.y+c.y,d[2]+l.z+c.z],[d[0]-l.x+c.x,d[1]-l.y+c.y,d[2]-l.z+c.z]];return this.hexa(u(t),u(e),o)}cylinder(t,e,i,s,o,r,a=8,{cap:l=!0,capBottom:c=!1,smooth:u=!0,phase:d=0}={}){let h=(s-o)/(r||1),p=[];for(let m=0;m<=a;m++){let f=m/a*Math.PI*2+d;p.push([Math.cos(f),Math.sin(f)])}let g=Math.PI*(s+o);for(let m=0;m<a;m++){let[f,x]=p[m],[E,S]=p[m+1],T=[f,h,x],_=[E,h,S];if(!u){let R=f+E,U=x+S,F=Math.hypot(R,U)||1;T=_=[R/F,h,U/F]}let v=R=>{let U=Math.hypot(R[0],R[1],R[2]);return[R[0]/U,R[1]/U,R[2]/U]},M=m/a*g,P=(m+1)/a*g;this.quad([t+f*s,e,i+x*s],[t+E*s,e,i+S*s],[t+E*o,e+r,i+S*o],[t+f*o,e+r,i+x*o],[v(T),v(_),v(_),v(T)],[[M,e],[P,e],[P,e+r],[M,e+r]])}let y=(m,f,x)=>{if(f<.001)return;let E=[];for(let S=0;S<a;S++)E.push([t+p[S][0]*f,m,i+p[S][1]*f]);this.poly(E,[0,x,0])};return l&&y(e+r,o,1),c&&y(e,s,-1),this}get size(){return this.count}geometry(){let t=new Te;t.setAttribute("position",new Ue(this.p.copy(),3)),t.setAttribute("normal",new Ue(this.n.copy(),3)),t.setAttribute("uv",new Ue(this.u.copy(),2));for(let e of this.names)t.setAttribute(e,new Ue(this.x[e].copy(),this.extras[e]));return t.setIndex(new Ue(this.idx.copy(),1)),t.computeBoundingBox(),t.computeBoundingSphere(),t}};function Mp(n,t){if(Math.abs(t[1])>.72)return[n[0],n[2]];let i=Math.hypot(t[0],t[2])||1,s=t[2]/i,o=-t[0]/i;return[n[0]*s+n[2]*o,n[1]]}var ke=()=>new qe({aColor:3,aInfo:4});function mt(n,t,e,{id:i=0,mode:s=0}={}){let o=ks(e);return n.cur.aColor[0]=o[0],n.cur.aColor[1]=o[1],n.cur.aColor[2]=o[2],n.cur.aInfo[0]=t,n.cur.aInfo[1]=i,n.cur.aInfo[2]=s,n}function Xn(n,t){return n.cur.aInfo[3]=t,n}function Pe(n,t,e,i){let s=Math.sin(i),o=Math.cos(i),r=s,a=o,l=o,c=-s,u=(d,h,p=0)=>[n+l*d+r*p,t+h,e+c*d+a*p];return u.normal=[r,0,a],u.right=[l,0,c],u.yaw=i,u}function Qi(n,t,e,i,s,o,r){n.quad(t(e,i,r),t(s,i,r),t(s,o,r),t(e,o,r),t.normal,[[e,i],[s,i],[s,o],[e,o]])}function we(n,t,e,i,s,o,r,a){n.hexa([t(e,i,r),t(s,i,r),t(s,i,a),t(e,i,a)],[t(e,o,r),t(s,o,r),t(s,o,a),t(e,o,a)],{side0:!0})}function se(n,t,e,i,s,o,{style:r="sash",id:a=1,stone:l=13616038,frame:c=15130831,surround:u=!0,frameMode:d=0}={}){let h=e-s/2,p=e+s/2,g=i,y=i+o;mt(n,ut.GLASS,2765628,{id:a}),Qi(n,t,h,g,p,y,.045),mt(n,ut.PAINT,c,{mode:d});let m=(E,S,T,_,v=.042)=>we(n,t,E,S,T,_,.03,v+.045),f=.062;m(h,g,h+f,y,.055),m(p-f,g,p,y,.055),m(h+f,g,p-f,g+f,.055),m(h+f,y-f,p-f,y,.055);let x=.028;if(r==="sash"){m(h+f,i+o*.5-.035,p-f,i+o*.5+.035,.05),m(e-x/2,g+f,e+x/2,y-f,.034);for(let E of[.25,.75])m(h+f,i+o*E-x/2,p-f,i+o*E+x/2,.032)}else if(r==="casement"){for(let E of[-.17,.17])m(e+s*E-.028,g+f,e+s*E+.028,y-f,.046);m(h+f,i+o*.66-x/2,p-f,i+o*.66+x/2,.032)}else if(r==="small")m(e-x/2,g+f,e+x/2,y-f),m(h+f,i+o/2-x/2,p-f,i+o/2+x/2);else if(r==="shop"){for(let E of[-.25,0,.25])m(e+s*E-x/2,g+f,e+s*E+x/2,y-f);m(h+f,i+o*.72,p-f,i+o*.72+.05)}u&&(mt(n,ut.COPING,l),we(n,t,h-.13,y,p+.13,y+.2,0,.135),we(n,t,h-.11,g-.11,p+.11,g,0,.175),we(n,t,h-.075,g,h,y,0,.115),we(n,t,p,g,p+.075,y,0,.115))}function oi(n,t,e,i,s,o,{id:r=40,colour:a=2902584,mode:l=4,stone:c=13616038,fanlight:u=!0,hood:d=!1}={}){let h=e-s/2,p=e+s/2;mt(n,ut.PAINT,a,{mode:l}),Qi(n,t,h,i,p,i+o,.045);for(let y of[-1,1]){let m=e+y*s*.23;we(n,t,m-s*.15,i+.18,m+s*.15,i+o*.42,.03,.075),we(n,t,m-s*.15,i+o*.5,m+s*.15,i+o-.18,.03,.075)}mt(n,ut.IRON,9071152),we(n,t,e+s*.05,i+o*.45,e+s*.11,i+o*.47,.03,.11);let g=i+o;if(u){mt(n,ut.GLASS,2765628,{id:r+1}),Qi(n,t,h,g,p,g+.45,.045),mt(n,ut.PAINT,15130831),we(n,t,h,g-.04,p,g+.05,.03,.1);for(let y of[-.25,0,.25])we(n,t,e+s*y-.015,g,e+s*y+.015,g+.45,.03,.082);g+=.45}if(mt(n,ut.COPING,c),we(n,t,h-.17,g,p+.17,g+.22,0,.12),we(n,t,h-.13,i-.02,h,g,0,.13),we(n,t,p,i-.02,p+.13,g,0,.13),we(n,t,h-.2,i-.22,p+.2,i-.02,0,.34),d){mt(n,ut.SLATE,5659750,{mode:3});let y=t(h-.35,g+.28,0),m=t(p+.35,g+.28,0),f=t(p+.35,g+.14,.72),x=t(h-.35,g+.14,.72);n.quad(y,m,f,x,[t.normal[0]*.2,.98,t.normal[2]*.2]),n.quad(y,m,f,x,[-t.normal[0]*.2,-.98,-t.normal[2]*.2]),mt(n,ut.PAINT,14538436);for(let E of[h-.28,p+.28])n.beam(t(E,g-.25,.02),t(E,g+.12,.62),.06)}}function Nn(n,t,e,i,s,o,r){let a=t-i/2,l=t+i/2,c=e-s/2,u=e+s/2;n.box(a,o,c,l,r,u,{top:!0,bottom:!0})}function vo(n,t,e,i,s,o,r,a=13022868){mt(n,ut.COPING,a);for(let l of[-1,1])for(let c of[-1,1]){let u=o;for(let d=0;u<r-.2;d++){let h=Math.min(.3,r-u),p=d%2?.46:.28,g=d%2?.28:.46,y=t+l*i/2,m=e+c*s/2;n.box(Math.min(y+l*.035,y-l*p),u,Math.min(m+c*.035,m-c*g),Math.max(y+l*.035,y-l*p),u+h-.02,Math.max(m+c*.035,m-c*g)),u+=h}}}function Sn(n,{cx:t,cz:e,sx:i,sz:s,eaves:o,pitch:r,axis:a="x",over:l=.32,verge:c=.28,kind:u=ut.SLATE,colour:d=5528164,mode:h=3,gable:p=null,barge:g=14933452,finial:y=!1,ridge:m=8014392,gutter:f=!0}){let x=a==="x",E=x?i:s,T=(x?s:i)/2,_=T*Math.tan(r),v=o+_,M=(C,B,N)=>x?[t+C,N,e+B]:[t+B,N,e+C],P=(C,B,N)=>x?[C,N,B]:[B,N,C];if(p){mt(n,p.kind,p.colour,{mode:p.mode??0});for(let C of[-1,1]){let B=C*E/2;n.poly([M(B,-T,o),M(B,T,o),M(B,0,v)],P(C,0,0),[[-T,o],[T,o],[0,v]])}}let R=T+l,U=o-l*Math.tan(r),F=E/2+c,W=Math.hypot(R,v-U),O=Math.cos(r),z=Math.sin(r),L=.13;for(let C of[-1,1]){mt(n,u,d,{mode:h}),n.quad(M(-F,C*R,U+L),M(F,C*R,U+L),M(F,0,v+L),M(-F,0,v+L),P(0,C*z,O),[[-F*C,0],[F*C,0],[F*C,W],[-F*C,W]]),mt(n,ut.TIMBER,6969928),n.quad(M(-F,C*R,U),M(F,C*R,U),M(F,0,v),M(-F,0,v),P(0,-C*z,-O)),mt(n,ut.PAINT,g),n.quad(M(-F,C*R,U),M(F,C*R,U),M(F,C*R,U+L),M(-F,C*R,U+L),P(0,C,0));for(let B of[-1,1]){let N=B*F;n.quad(M(N,C*R,U-.07),M(N,0,v-.07),M(N,0,v+L),M(N,C*R,U+L),P(B,0,0))}f&&(mt(n,ut.IRON,2303530),n.beam(M(-F,C*(R+.04),U+.01),M(F,C*(R+.04),U+.01),.11,.09),n.beam(M(E/2-.1,C*(T+.07),U),M(E/2-.1,C*(T+.07),.1),.075))}if(mt(n,ut.TILE,m),n.beam(M(-F,0,v+L+.02),M(F,0,v+L+.02),.24,.15),y){mt(n,ut.PAINT,g);for(let C of[-1,1]){let B=C*(F-.04);n.beam(M(B,0,v-.35),M(B,0,v+.75),.085),n.beam(M(B,0,v+.75),M(B,0,v+.98),.04)}}return v}function bp(n,{cx:t,cz:e,sx:i,sz:s,eaves:o,pitch:r,over:a=.4,kind:l=ut.SLATE,colour:c=5133406,mode:u=0}){let d=i/2+a,h=s/2+a,p=h>d,g=Math.min(d,h),y=Math.max(d,h),m=g*Math.tan(r),f=y-g,x=o-a*Math.tan(r)*.4,E=x+m,S=[[t-d,x,e-h],[t+d,x,e-h],[t+d,x,e+h],[t-d,x,e+h]],T=p?[[t,E,e-f],[t,E,e+f]]:[[t-f,E,e],[t+f,E,e]];mt(n,l,c,{mode:u});let _=(P,R)=>{let U=Math.hypot(...R),F=[R[0]/U,R[1]/U,R[2]/U],W=Math.abs(F[0])>Math.abs(F[2])?2:0;n.poly(P,F,P.map(O=>[O[W],(O[1]-x)/Math.sin(r)]))},v=Math.cos(r),M=Math.sin(r);p?(_([S[0],S[1],T[0]],[0,v,-M]),_([S[2],S[3],T[1]],[0,v,M]),_([S[1],S[2],T[1],T[0]],[M,v,0]),_([S[3],S[0],T[0],T[1]],[-M,v,0])):(_([S[0],S[1],T[1],T[0]],[0,v,-M]),_([S[2],S[3],T[0],T[1]],[0,v,M]),_([S[1],S[2],T[1]],[M,v,0]),_([S[3],S[0],T[0]],[-M,v,0])),mt(n,ut.TIMBER,6181186),n.poly([S[0],S[1],S[2],S[3]],[0,-1,0]),mt(n,ut.PAINT,14933452);for(let P=0;P<4;P++)n.beam(S[P],S[(P+1)%4],.09,.15);return mt(n,ut.LEAD,3948614),n.beam(T[0],T[1],.18,.12),E}function Pi(n,t,e,i,{width:s=.85,depth:o=.5,height:r=1.6,pots:a=2,brick:l=9194035,along:c="x"}={}){let u=c==="x"?s:o,d=c==="x"?o:s;mt(n,ut.BRICK,l),n.box(t-u/2,e-1.1,i-d/2,t+u/2,e+r,i+d/2,{bottom:!0}),mt(n,ut.COPING,12102544),n.box(t-u/2-.07,e+r-.24,i-d/2-.07,t+u/2+.07,e+r-.12,i+d/2+.07),n.box(t-u/2-.05,e+r,i-d/2-.05,t+u/2+.05,e+r+.09,i+d/2+.05),mt(n,ut.TILE,11558972);for(let h=0;h<a;h++){let p=(h-(a-1)/2)*(s/(a+.3)),g=c==="x"?t+p:t,y=c==="x"?i:i+p;n.cylinder(g,e+r+.09,y,.12,.095,.36,7,{cap:!0})}}function ya(n,t,e,i,s,{kind:o=ut.SLATE,colour:r=5528164,mode:a=3}={}){let l=e[0]-t[0],c=e[1]-t[1],u=e[2]-t[2],d=s[0]-t[0],h=s[1]-t[1],p=s[2]-t[2],g=new nt(c*p-u*h,u*d-l*p,l*h-c*d).normalize();g.y<0&&g.negate();let y=Math.hypot(l,c,u),m=Math.hypot(d,h,p),f=T=>[T[0],T[1]+.11,T[2]];mt(n,o,r,{mode:a}),n.quad(f(s),f(i),f(e),f(t),[g.x,g.y,g.z],[[0,0],[y,0],[y,m],[0,m]]),mt(n,ut.TIMBER,6969928),n.quad(s,i,e,t,[-g.x,-g.y,-g.z],[[0,0],[y,0],[y,m],[0,m]]),mt(n,ut.PAINT,14933452);let x=s[0]-t[0],E=s[2]-t[2],S=Math.hypot(x,E)||1;n.quad(s,i,f(i),f(s),[x/S,0,E/S])}function ts(n,t,e,{name:i="instances"}={}){let s=new Te;for(let[a,l]of Object.entries(n.attributes))s.setAttribute(a,l);s.setIndex(n.index);let o=new Je(new Float32Array(e*4),4);s.setAttribute("iData",o),s.boundingBox=n.boundingBox.clone(),s.boundingSphere=n.boundingSphere.clone();let r=new mi(s,t,e);return r.name=i,r.count=0,r.matrixAutoUpdate=!1,r.receiveShadow=!0,r.castShadow=!1,r.userData.data=o,r.userData.capacity=e,r}var Sp=new oe,Ep=new Ye,Tp=new nt,wp=new nt,Ap=new Cn(0,0,0,"YXZ");function cr(n,t,e=t.length,i=0){let s=Math.min(e,n.userData.capacity),o=n.instanceMatrix.array,r=n.userData.data.array;for(let a=0;a<s;a++){let l=t[a];Ap.set(l.pitch||0,l.yaw||0,l.roll||0),Ep.setFromEuler(Ap),Tp.set(l.x,l.y,l.z-i),wp.set(l.sx??1,l.sy??1,l.sz??1),Sp.compose(Tp,Ep,wp),Sp.toArray(o,a*16),r[a*4]=l.d0||0,r[a*4+1]=l.d1??-.2,r[a*4+2]=l.d2||0,r[a*4+3]=l.d3||0}n.count=s,n.instanceMatrix.needsUpdate=!0,n.userData.data.needsUpdate=!0,s&&n.computeBoundingSphere()}var Rp=50,_a=3.32,yo=6.35;function Cp({scene:n,origin:t,world:e,materials:i,helpers:s}){let{terrain:o,layout:r}=e,a=ke();mt(a,ut.PAINT,9147030),a.cylinder(-_a,-3.2,0,.14,.1,10.6,8),mt(a,ut.IRON,6975861),a.beam([-_a,6.95,0],[-.1,yo+.22,0],.055),a.beam([-_a,5.2,0],[-.75,6.4,0],.055),a.beam([-_a,5.45,0],[.35,5.45,0],.045),a.beam([.2,5.45,0],[-.2,Zi+.02,0],.025),a.beam([0,yo+.22,0],[0,yo,0],.03),mt(a,ut.PAINT,8011050);for(let T of[6.93,5.28,5.45])a.cylinder(-_a+.28,T-.07,0,.07,.07,.14,7);let l=ts(a.geometry(),i.builtInst,48,{name:"masts"});l.castShadow=!0,n.add(l);let c=420,u=new On,d=8,h=[],p=[];for(let T=0;T<=d;T++)for(let _ of[-1,1])h.push(T/d,_,0);for(let T=0;T<d;T++){let _=T*2;p.push(_,_+1,_+2,_+2,_+1,_+3)}u.setAttribute("position",new le(h,3)),u.setIndex(p);let g=new Je(new Float32Array(c*4),4),y=new Je(new Float32Array(c*4),4);u.setAttribute("iA",g),u.setAttribute("iB",y),u.instanceCount=0;let m=new ae(u,i.wire);m.frustumCulled=!1,m.matrixAutoUpdate=!1,m.renderOrder=12,n.add(m);let f=new Map;function x(T){let _=f.get(T);if(_)return _;let v=T*Rp,M=-1;for(let U of r.inRange(v-500,v+500)){if(U.type!=="town")continue;let F=o.features(U).plan;Math.abs(v-F.zc)<70&&(M=-F.side),Math.abs(v-F.station.crossingZ)<7&&(v+=11)}let P=o.lineStateAt(v),R=s.lineAt(v,{});return _={f:R,z:v,side:M,tunnel:P.tunnel,horizon:P.tunnel?0:s.horizonTan(R.x,R.y+5,v)},f.set(T,_),f.size>400&&f.delete(f.keys().next().value),_}let E=-1e9,S=-1;return{masts:l,wires:m,update(T,_,v){if(!v&&Math.abs(T-E)<40&&S===_)return;E=T,S=_;let M=Math.round(T/512)*512,P=Math.floor((T-700)/Rp),R=[],U=0,F=g.array,W=y.array,O=(L,C,B,N)=>{if(U>=c)return;let A=U++*4;F[A]=L[0],F[A+1]=L[1],F[A+2]=L[2]-M,F[A+3]=B,W[A]=C[0],W[A+1]=C[1],W[A+2]=C[2]-M,W[A+3]=N},z=(L,C,B)=>[L.f.x+L.f.sx*C,L.f.y+B,L.f.z+L.f.sz*C];for(let L=P;L<P+42;L++){let C=x(L),B=x(L+1),N=L%2?.2:-.2;C.tunnel||R.push({x:C.f.x,y:C.f.y,z:C.z,yaw:C.f.heading+(C.side>0?Math.PI:0),d0:.5,d1:C.horizon,d2:0,d3:0});let A=C.tunnel&&B.tunnel?.9:0;O(z(C,N,Zi),z(B,-N,Zi),.03,.014);let b=C.tunnel?yo-.5:yo,I=B.tunnel?yo-.5:yo,H=A?.35:.72;if(O(z(C,0,b),z(B,0,I),H,.014),Math.abs(C.z-T)<260)for(let w=1;w<8;w++){let D=w/8,q=N*(1-2*D),k=b+(I-b)*D-H*D*(1-D)*4,V=C.f.x+(B.f.x-C.f.x)*D,X=C.f.y+(B.f.y-C.f.y)*D,Y=C.f.z+(B.f.z-C.f.z)*D;O([V,X+k,Y],[V+C.f.sx*q,X+Zi-.03,Y+.01],0,.008)}}cr(l,R,R.length,M),t.anchor(l,M),u.instanceCount=U,g.needsUpdate=y.needsUpdate=!0,t.anchor(m,M)}}}var Ql=(n,t,e)=>Math.max(t,Math.min(e,n)),Gs=(n,t,e)=>n+(t-n)*e,s0=n=>(n=Ql(n,0,1),n*n*(3-2*n)),En=()=>new nt,lr=[[1,.05,.03],[1,.46,.08],[.06,.8,.13],[.08,.26,1],[1,.72,.36]],Ma=[1,.62,.24],a_=()=>_e({transparent:!0,depthWrite:!1,blending:gi,vs:`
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
    }`}),o0=new le([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3);function jl(n,t){let e=new On;e.setAttribute("position",o0),e.setIndex([0,1,2,0,2,3]);let i=new Je(new Float32Array(t*4),4),s=new Je(new Float32Array(t*4),4);e.setAttribute("iP",i),e.setAttribute("iC",s),e.instanceCount=0;let o=new ae(e,n);o.frustumCulled=!1,o.renderOrder=14;let r=0;return{mesh:o,clear(){r=0},add(a,l,c,u,d,h=1,p=0){if(r>=t)return;let g=r++*4,y=Math.sin(r*12.9898+a*3.1)*43758.5453%1;i.array[g]=a,i.array[g+1]=l,i.array[g+2]=c,i.array[g+3]=u,s.array[g]=d[0]*h,s.array[g+1]=d[1]*h,s.array[g+2]=d[2]*h,s.array[g+3]=p+Math.abs(y)*.98},done(){e.instanceCount=r,i.needsUpdate=s.needsUpdate=!0},get count(){return r}}}function c_(n,t){let e={value:new oe},i={value:En()},s={value:En()},o={value:0},r=_e({transparent:!0,depthWrite:!1,uniforms:{uCar:e,uVel:i,uWind:s,uShell:o},vs:`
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
      }`}),a=8200,l=new Float32Array(a*4);for(let p=0;p<l.length;p++)l[p]=Math.random();let c=new On;c.setAttribute("position",o0),c.setIndex([0,1,2,0,2,3]),c.setAttribute("iR",new Je(l,4));let u=new ae(c,r);u.frustumCulled=!1,u.renderOrder=15,u.visible=!1,n.add(u);let d=En(),h=!1;return{mesh:u,quality(p){c.instanceCount=[3e3,5400,a][p]},update(p,g){u.visible=g.snow>.01;let y=g.shot==="seat"?ni:g.shot==="cab"?0:-1;o.value=y<0?0:1,y>=0&&e.value.copy(t.vehicles[y].group.matrixWorld).invert(),s.value.set(g.time*.75,0,g.time*.3);let m=p.cameraTrue;g.dt>1e-4&&h&&!p.jumped?i.value.lerp(n0.copy(m).sub(d).divideScalar(g.dt).clampLength(0,95),.5):(g.dt>1e-4||!h)&&i.value.set(0,0,0),(y>=0||g.shot==="drone")&&i.value.lengthSq()<1&&i.value.set(0,0,g.v),n0.copy(i.value),n0.y+=1.4,i.value.copy(i.value),d.copy(m),h=!0}}}var n0=En(),tu=class{constructor(){this.p=[],this.n=[],this.c=[],this.k=[],this.l=[],this.i=[],this.leg=[0,0,0,0]}grid(t,e,i){let s=this.p.length/3;for(let o=0;o<=t;o++)for(let r=0;r<=e;r++){let[a,l,c,u]=i(r/e,o/t);this.p.push(...a),this.n.push(...l),this.c.push(...c),this.k.push(u),this.l.push(...this.leg)}for(let o=0;o<t;o++)for(let r=0;r<e;r++){let a=s+o*(e+1)+r,l=a+e+1;this.i.push(a,a+1,l,a+1,l+1,l)}}egg(t,e,i,s=0,o=0,r=0,a=10){let l=new Cn(o,0,r),c=En(),u=En();this.grid(Math.max(5,Math.round(a*.7)),a,(d,h)=>{let p=d*Math.PI*2,g=h*Math.PI,y=Math.sin(g)*Math.cos(p),m=Math.cos(g),f=Math.sin(g)*Math.sin(p);return c.set(y*e[0],m*e[1],f*e[2]).applyEuler(l),u.set(y/e[0],m/e[1],f/e[2]).normalize().applyEuler(l),[[t[0]+c.x,t[1]+c.y,t[2]+c.z],[u.x,u.y,u.z],i,s]})}tube(t,e,i=0,s=6){let o=t.map(l=>new nt(l[0],l[1],l[2])),r=[],a=En();o.forEach((l,c)=>{let u=o[Math.min(c+1,o.length-1)].clone().sub(o[Math.max(c-1,0)]).normalize();c||a.set(0,1,0).addScaledVector(u,-u.y),!c&&a.lengthSq()<.01&&a.set(1,0,0),a.addScaledVector(u,-a.dot(u)).normalize(),r.push([a.clone(),En().crossVectors(u,a)])}),this.grid(o.length-1,s,(l,c)=>{let u=Math.round(c*(o.length-1)),d=l*Math.PI*2,h=Math.cos(d),p=Math.sin(d),[g,y]=r[u],m=t[u][3],f=[g.x*h+y.x*p,g.y*h+y.y*p,g.z*h+y.z*p];return[[o[u].x+f[0]*m,o[u].y+f[1]*m,o[u].z+f[2]*m],f,e,i]})}box(t,e,i,s=0,o=0){let r=Math.cos(o),a=Math.sin(o);for(let[l,c,u]of[[0,1,2],[1,2,0],[2,0,1]])for(let d of[-1,1])this.grid(1,1,(h,p)=>{let g=[0,0,0],y=[0,0,0];return g[l]=d*e[l],y[l]=d,g[c]=(h*2-1)*e[c],g[u]=(p*2-1)*e[u],[[t[0]+g[0]*r+g[2]*a,t[1]+g[1],t[2]-g[0]*a+g[2]*r],[y[0]*r+y[2]*a,y[1],-y[0]*a+y[2]*r],i,s]})}geometry(){let t=new Te,e=(i,s)=>new le(i,s);return t.setAttribute("position",e(this.p,3)),t.setAttribute("normal",e(this.n,3)),t.setAttribute("aCol",e(this.c,3)),t.setAttribute("aKind",e(this.k,1)),t.setAttribute("aLeg",e(this.l,4)),t.setIndex(this.i),t}},_o=[.2,.105,.05],l_=[.085,.045,.024],i0=[.56,.46,.34],Jl=[.42,.29,.16],ai=[.43,.01,.014],Li=[.85,.5,.12],ri=[.82,.82,.8],u_=[.66,.34,.22],Vs=[.015,.014,.014],h_=[.02,.2,.06];function Ip(n){let t=new tu;t.egg([0,1.14,-.02],[.25,.29,.6],_o,0,.04,0,14),t.egg([0,1.19,.4],[.235,.32,.32],_o,0,0,0,12),t.egg([0,1.18,-.42],[.232,.282,.31],_o,0,0,0,10),t.egg([0,.98,0],[.19,.2,.5],i0),t.tube([[0,1.22,.48,.2],[0,1.42,.66,.165],[0,1.62,.82,.125],[0,1.74,.93,.11]],_o,0,9),t.tube([[0,1,.6,.12],[0,1.2,.74,.15],[0,1.42,.83,.11],[0,1.58,.92,.06]],i0,0,8),t.egg([0,1.77,1.02],[.105,.12,.2],_o,0,.35),t.egg([0,1.69,1.22],[.072,.075,.13],l_,0,.4),t.egg([0,1.67,1.3],[.062,.06,.06],i0),t.egg([0,1.695,1.365],n?[.062,.058,.055]:[.032,.026,.02],n?[1,.03,.02]:Vs,n?3:0),t.egg([0,1.28,-.74],[.065,.12,.06],ri,0,.6,0,7);for(let i of[-1,1]){t.egg([i*.092,1.82,1.1],[.02,.025,.025],Vs,0,0,0,6),t.egg([i*.17,1.84,.92],[.085,.035,.045],_o,0,0,i*.35,7),t.tube([[i*.05,1.87,.95,.024],[i*.16,2.02,.86,.023],[i*.3,2.22,.76,.02],[i*.33,2.44,.8,.016],[i*.25,2.6,.92,.007]],Jl,0,5),t.tube([[i*.1,1.94,.91,.02],[i*.12,2.04,1.08,.015],[i*.1,2.16,1.18,.006]],Jl,0,4),t.tube([[i*.28,2.18,.78,.017],[i*.42,2.32,.7,.012],[i*.45,2.46,.68,.005]],Jl,0,4),t.tube([[i*.33,2.36,.78,.015],[i*.42,2.52,.84,.005]],Jl,0,4);for(let[s,o,r]of[[.42,i*.28,0],[-.44,Math.PI*.82+i*.28,1]])t.leg=[1.02,s,o,1.5+r*.04],t.tube([[i*.13,1.1,s,r?.12:.09],[i*.135,.84,s-r*.03,.07],[i*.13,.54,s-r*.08,.042],[i*.13,.34,s-r*.05,.032],[i*.13,.12,s,.032]],_o,0,6),t.egg([i*.13,.06,s+.015],[.042,.065,.055],Vs,0,0,0,6),t.leg=[0,0,0,0]}let e=(i,s,o,r,a)=>Array.from({length:17},(l,c)=>{let u=c/16*Math.PI*2;return[Math.cos(u)*o,i+Math.sin(u)*r,s+Math.sin(u)*a,.02]});t.tube(e(1.15,.24,.262,.315,.02),ai,1,5),t.tube(e(1.27,.56,.225,.26,-.18),ai,1,5);for(let i of[-1,1]){t.tube([[i*.26,1.2,.5,.016],[i*.27,1.17,0,.016],[i*.23,1.14,-.5,.016]],ai,1,4);for(let s of[.36,.1,-.16])t.egg([i*.275,1.15,s],[.028,.028,.028],Li,2,0,0,6)}return t.egg([0,1,.8],[.045,.045,.045],Li,2,0,0,7),t.geometry()}function f_(){let n=new tu,t=(r,a)=>{let l=0;for(;l<a.length-2&&r>a[l+1][0];)l++;return Gs(a[l][1],a[l+1][1],s0((r-a[l][0])/(a[l+1][0]-a[l][0])))},e=r=>t(r,[[-1.25,1.75],[-.75,1.62],[.05,1.12],[.75,1.1],[1.35,1.52]]),i=r=>t(r,[[-1.25,.82],[-.9,.52],[.7,.5],[1.1,.74],[1.35,1.2]]),s=r=>t(r,[[-1.25,.6],[-.6,.72],[.5,.7],[1.35,.42]]);for(let r of[0,1])n.grid(20,18,(a,l)=>{let c=-1.25+l*2.6,u=e(c),d=i(c),h=s(c)-r*.04,p=a*2-1,g=Math.sign(p)*Math.min(1,Math.abs(p)*1),y=Math.abs(g),m=h*Math.sign(g)*Math.min(1,y*1.9)**.75,f=y<.45?d+r*.04+.06*(y/.45)**3:Gs(d+.06,u,(y-.45)/.55),x=s0((y-.3)/.25)*Math.sign(g),E=[x,-(1-Math.abs(x)),c>.8?.5*(1-Math.abs(x)):0],S=r?-1:1,T=Math.hypot(...E)||1;return[[m,f,c],E.map(_=>_/T*S),r?[.2,.05,.03]:ai,1]});for(let r of[-1.25,1.35])n.grid(6,8,(a,l)=>[[(a*2-1)*s(r)*(l<.2?.85:1),Gs(i(r),e(r)+.12*Math.cos((a-.5)*Math.PI),l),r],[0,0,Math.sign(r)],ai,1]);for(let r of[-1,1]){n.tube(Array.from({length:21},(a,l)=>{let c=-1.25+l/20*2.6;return[r*s(c),e(c)+.015,c,.035]}),Li,2,6),n.tube([...Array.from({length:9},(a,l)=>{let c=Math.PI*(1.55-l*.16);return[r*.42,1.66+Math.sin(c)*.14,1.4+Math.cos(c)*.14,.028]})],Li,2,6),n.tube(Array.from({length:22},(a,l)=>{let c=l*.42,u=.24*(1-l/25);return[r*(s(-.4)+.012),.98+Math.sin(c)*u,-.45+Math.cos(c)*u,.016]}),Li,2,4),n.tube([[r*.62,.24,-1.6,.03],[r*.62,.16,-1.3,.036],[r*.62,.14,-.3,.036],[r*.62,.14,.8,.036],...Array.from({length:15},(a,l)=>{let c=-Math.PI/2+l*.3,u=.5-l*.021;return[r*.62,.64+Math.sin(c)*u,1.3+Math.cos(c)*u,.036-l*.0011]})],Li,2,7);for(let a of[-.85,0,.75])n.tube([[r*.62,.14,a,.024],[r*.56,.56,a-.06,.024]],Li,2,5)}n.egg([0,1.5,-.78],[.56,.62,.44],[.27,.15,.07],0,-.1,0,14),n.egg([.05,2.1,-.82],[.2,.14,.18],[.2,.11,.05],0,0,0,8);let o=(r,a,l,c,u)=>{n.box(r,a,l,1,u),n.box(r,[a[0]*1.02,a[1]*1.02,.03],c,2,u),n.box(r,[.03,a[1]*1.02,a[2]*1.02],c,2,u),n.egg([r[0],r[1]+a[1]+.03,r[2]],[.07,.04,.04],c,2,0,0,6)};o([.4,1.86,-.62],[.16,.13,.16],h_,Li,.4),o([-.36,1.92,-.72],[.15,.17,.13],[.08,.14,.6],ri,-.3),o([.04,2.08,-.56],[.13,.1,.13],ai,Li,.2),o([.44,1.62,-1],[.14,.16,.14],ri,ai,.1),n.box([0,.86,-.12],[.6,.1,.26],[.16,.04,.02],0),n.egg([0,1.28,-.04],[.37,.43,.34],ai,0,.05,0,16),n.egg([0,1.6,-.06],[.31,.22,.24],ai,0,0,0,12),n.tube(Array.from({length:17},(r,a)=>{let l=a/16*Math.PI*2;return[Math.cos(l)*.375,1.19,-.04+Math.sin(l)*.35,.04]}),Vs,0,5),n.box([0,1.19,.315],[.07,.055,.02],Li,2),n.tube([[0,1.02,.28,.04],[0,1.25,.315,.04],[0,1.45,.28,.04]],ri,0,6);for(let r of[-1,1])n.tube([[r*.18,1,.1,.15],[r*.2,1.02,.46,.125],[r*.2,.78,.58,.1]],ai,0,8),n.tube([[r*.2,.8,.58,.115],[r*.2,.62,.6,.1]],Vs,0,8),n.egg([r*.2,.6,.68],[.09,.07,.15],Vs,0,0,0,7);n.egg([0,1.9,0],[.165,.18,.165],u_,0,0,0,12),n.egg([0,1.88,.165],[.035,.032,.035],[.75,.28,.2],0,0,0,7);for(let r of[-1,1])n.egg([r*.062,1.94,.15],[.016,.02,.012],Vs,0,0,0,5),n.egg([r*.085,1.865,.135],[.04,.03,.03],[.78,.26,.18],0,0,0,6),n.egg([r*.055,1.835,.17],[.07,.026,.03],ri,0,0,r*-.35,7);n.egg([0,1.74,.12],[.165,.2,.12],ri,0,.25,0,11),n.egg([0,1.58,.2],[.1,.14,.08],ri,0,.2,0,8),n.egg([0,2,-.02],[.195,.055,.19],ri,0,-.12,0,11),n.tube([[0,2.02,-.03,.17],[0,2.15,-.07,.13],[.02,2.25,-.18,.085],[.05,2.24,-.32,.05],[.07,2.14,-.41,.03]],ai,0,9),n.egg([.08,2.1,-.43],[.062,.062,.062],ri,0,0,0,8),n.tube([[-.3,1.6,0,.12],[-.4,1.38,.2,.1],[-.26,1.34,.48,.085]],ai,0,8),n.egg([-.24,1.34,.52],[.095,.095,.05],ri,0,0,0,8),n.egg([-.22,1.34,.6],[.07,.07,.08],Vs,0,0,0,7),n.leg=[1.6,0,0,-1],n.tube([[.3,1.6,-.02,.12],[.5,1.72,.02,.1],[.58,1.98,.05,.085]],ai,0,8),n.egg([.59,2.02,.05],[.095,.05,.095],ri,0,0,0,8),n.egg([.6,2.12,.05],[.075,.09,.055],ri,0,0,0,8),n.egg([.53,2.1,.07],[.03,.05,.03],ri,0,0,.6,6),n.leg=[0,0,0,0];for(let r of[-1,1])n.tube([[r*.5,1.5,1.2,.018],[r*.52,1.72,1.26,.018]],Li,2,5),n.egg([r*.52,1.8,1.26],[.06,.085,.06],[1,.66,.28],3,0,0,7);return n.geometry()}function d_({scene:n,train:t,world:e,lights:i}){let{track:s,terrain:o}=e,r=1.7,a=7.4,l=_e({side:Oe,uniforms:{uGo:{value:1}},vs:`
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
      }`}),c=new mi(Ip(!1),l,8),u=new mi(Ip(!0),l,1),d=new ae(f_(),l),h=new Hn;h.visible=!1;for(let X of[c,u,d])X.frustumCulled=!1,X.matrixAutoUpdate=!1,h.add(X);let p=new Te,g=new le(new Float32Array(60),3);p.setAttribute("position",g);let y=new Go(p,_e({vs:"void main(){ place(position, vec3(0., 1., 0.)); }",fs:`void main(){ gl_FragColor = vec4(fogged(vec3(.16, .03, .02) * (uMid + .2)), 1.);
/*OUT*/
}`}));y.frustumCulled=!1,h.add(y),n.add(h);let m={value:En()},f={value:En()},x=170,E=new On;E.setAttribute("position",o0),E.setIndex([0,1,2,0,2,3]),E.setAttribute("iR",new Je(Float32Array.from({length:x*4},Math.random),4)),E.instanceCount=x;let S=new ae(E,_e({transparent:!0,depthWrite:!1,blending:gi,uniforms:{uAt:m,uBack:f},vs:`attribute vec4 iR; uniform vec3 uAt, uBack; varying vec2 vQ; varying vec3 vC;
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
      }`}));S.frustumCulled=!1,S.renderOrder=16,h.add(S);let T=jl(i,4);h.add(T.mesh);let _=(X,Y,j=0)=>Math.sin(X/Y*Math.PI*2+j),v={drone:X=>[38+22*_(X,23,-.9),11*_(X,17,.3),12.5+2.6*_(X,11)],track:X=>[16+14*_(X,19,1),5+5*_(X,13),9.5+1.5*_(X,9)],bridge:X=>[40+60*_(X,29,-1),14*_(X,21),17+5*_(X,13)],seat:(X,Y)=>[P(Y)+14*_(X,21,2.4),Y.side*(35+6*_(X,15,1)),4+1.3*_(X,12,.6)],cab:X=>[-72+22*_(X,19,1.2),12*_(X,14,.4),15+4*_(X,11)],tunnel:X=>[-8+10*_(X,17),5*_(X,13),11+1.5*_(X,9)],station:X=>[10+16*_(X,19,1),-2+5*_(X,13),11+1.5*_(X,9)]},M=t.vehicles[ni].front+t.vehicles[ni].length/2-9,P=()=>M,R=[0,0,0],U=[0,0,0],F=[0,0,0],W=En(),O=En(),z=En(),L=En(),C=En(),B=En(),N=new oe,A=En().setScalar(r),b=new Ye,I=0,H=-1,w=0,D="",q=X=>{let Y=-1e9;for(let j=-20;j<=90;j+=18){let et=s.zOfS(X+j),ot=o.height(s.X(et)+R[1],et,!1)-s.Y(et),at=o.biomeAt(et);Y=Math.max(Y,ot+Math.max(at.pine,at.tunnel)*15)}return Y},k=(X,Y,j,et,ot)=>(t.pointAlong(V.s,X,Y,j,ot),ot.z-=et,ot),V={s:0};return{group:h,where:W,update(X,Y){let j=Y.snow<.35||Y.inside>.5;if(h.visible=!j,j){D="";return}let et=D!==Y.shot||X.jumped;D=Y.shot,V.s=Y.s;let ot=(v[Y.shot]??v.drone)(Y.time,Y),at=(1-s0((Y.snow-.35)/.65))*60;ot[2]+=at;for(let Mt=0;Mt<3;Mt++){let gt=et?ot[Mt]:R[Mt]+(ot[Mt]-R[Mt])*(1-Math.exp(-Y.dt*1.6));Y.dt>1e-4&&(U[Mt]=et?0:Gs(U[Mt],(gt-F[Mt])/Y.dt,1-Math.exp(-Y.dt*4))),R[Mt]=F[Mt]=gt}((H-=Y.dt)<0||et)&&(H=.15,w=Math.max(0,q(Y.s-R[0])+4-R[2])),I=et?w:I+(w-I)*(1-Math.exp(-Y.dt*(w>I?2.2:.8)));let dt=R[2]+I,J=X.originZ,Q=Ql(U[1]*.05,-.5,.5),st=Ql(U[2]*.06,-.35,.35),ct=2.35*r,ht=[],yt=(Mt,gt,St)=>{let pt=Mt*ct,Et=Math.sin(Y.time*1.5+Mt*.75);return k(R[0]-pt,R[1]+Q*pt*.6+Et*.28,dt+st*pt+Math.sin(Y.time*1.9+Mt*.8)*.28,J,O),k(R[0]-pt-2,R[1]+Q*(pt+2)*.6+Math.sin(Y.time*1.5+Mt*.75+.3)*.28,dt+st*(pt+2)+Math.sin(Y.time*1.9+Mt*.8+.3)*.28,J,z),B.copy(z).sub(O).normalize(),L.set(0,1,0).cross(B).normalize(),C.crossVectors(B,L),N.makeBasis(L,C,B),b.setFromRotationMatrix(N),b.multiply(m_.setFromAxisAngle(p_,-Q*.8+Math.sin(Y.time*1.1+Mt)*.04)),gt&&O.addScaledVector(L,gt*r),Mt&&(O.y+=Math.abs(Math.sin(Y.time*a*.5+Mt*1.7+(gt>0?.8:0)))*.12*r),St.compose(O,b,A),O};W.copy(yt(0,0,d.matrix)),d.matrixWorld.copy(d.matrix),ht.push(g_.copy(d.matrix));for(let Mt=0;Mt<4;Mt++)for(let gt of[0,1])yt(Mt+1.35,gt?.46:-.46,Hs),c.setMatrixAt(Mt*2+gt,Hs);yt(5.35,0,Hs),u.setMatrixAt(0,Hs);let xt=z.set(0,1.695,1.42).applyMatrix4(Hs);T.clear(),T.add(xt.x,xt.y,xt.z,.13,[1,.05,.03],1.5);for(let Mt of[-1,1])O.set(Mt*.52,1.8,1.26).applyMatrix4(d.matrix),T.add(O.x,O.y,O.z,.12,Ma,.9);T.done();let rt=0,K=Mt=>g.setXYZ(rt++,Mt.x,Mt.y,Mt.z);for(let Mt of[0,1]){O.set(-.22,1.34,.62).applyMatrix4(d.matrix);for(let gt=0;gt<5;gt++)gt<4?c.getMatrixAt(gt*2+Mt,Hs):u.getMatrixAt(0,Hs),K(O),O.set((Mt?1:-1)*(gt<4?.23:.2),1.3,.45).applyMatrix4(Hs),K(O)}g.needsUpdate=!0,c.instanceMatrix.needsUpdate=u.instanceMatrix.needsUpdate=!0,m.value.set(0,.4,-1.5).applyMatrix4(d.matrix),k(R[0]+40,R[1]-Q*12,dt-st*14,J,z).sub(W).normalize(),f.value.copy(z).multiplyScalar(26+Math.min(Y.v,88)*.35)}}}var p_=new nt(0,0,1),m_=new Ye,Hs=new oe,g_=new oe;function Pp({scene:n,origin:t,world:e,train:i,cabin:s,trees:o,helpers:r}){let{terrain:a,layout:l,track:c}=e,u=a_(),d=[],h=_e({vs:"void main(){ place(position, vec3(0., 1., 0.)); }",fs:`void main(){ if (uSnow < .3) discard; gl_FragColor = vec4(fogged(vec3(.01, .03, .015) * (uMid + .1)), 1.);
/*OUT*/
}`});for(let M of i.vehicles){let P=M.index===0||M.index===Yi-1,R=M.index===Yi-1,U=jl(u,260),F=[],W=P?-13:-11.9,O=P?12.6:11.9,z=Math.round((O-W)/.5),L=2.5;for(let N of[-1,1]){let A=null;for(let b=0;b<=z;b++){let I=Gs(W,O,b/z),H=(I-W)/L%1,w=4*H*(1-H),D=P?Ql((I-2.5)/11,0,1):0,[q,k]=dp(D,.45-w*.2*(1-D)+D*.08),V=R?-1:1,X=[N*(q+.035),k+.02,I*V];U.add(X[0],X[1],X[2],.05,lr[(b+M.index*2)%5],1),A&&F.push(...A,...X),A=X}}U.done(),M.group.add(U.mesh),d.push(U.mesh);let C=new Te;C.setAttribute("position",new le(F,3));let B=new Go(C,h);M.group.add(B),d.push(B)}let p=jl(u,300);for(let M of[-1,1])for(let P=0;P<=120;P++){let R=-9.6+P*.16,U=(R+9.6)/1.04%1;p.add(M*1.46,2.86-4*U*(1-U)*.075,R,.011,lr[P%5],.75)}p.done(),s.group.add(p.mesh),d.push(p.mesh);let g=jl(u,2600);n.add(g.mesh),d.push(g.mesh),g.mesh.matrixAutoUpdate=!1;let y=-1e9,m=-1,f=-1,x=!1,E={};function S(M,P,R,U,F,W,O,z,L,C){let B=Math.round((R-P)/W);for(let N=0;N<=B;N++){let A=Gs(P,R,N/B),b=(A-P)/z%1;r.lineAt(A,E),g.add(E.x+E.sx*U,E.y+F-4*b*(1-b)*O,E.z+E.sz*U-M,L,C[N%C.length],1)}}function T(M){let P=Math.round(M/512)*512;g.clear();let R=o.festive(M-250,M+900);f=R.length;for(let U of R)g.add(U.x,U.y+o.protos[U.r>.5?1:0].height*U.scale+.16,U.z-P,.2+U.scale*.2,[1,.66,.2],1.15,1);for(let U of l.inRange(M-350,M+950)){if(U.type==="town"){let F=a.features(U).plan,W=F.station,O=F.zc-W.platformLen/2+2,z=F.zc+W.platformLen/2-2;S(P,O,z,W.side*6.4,3.55,.62,.55,7.75,.05,lr);for(let L of F.streets){let C=F.lamps.filter(B=>B.kind==="street"&&Math.abs(B.d-L.d-L.width/2-.6)<.01).sort((B,N)=>B.z-N.z);for(let B=0;B+1<C.length;B++)for(let N=0;N<34;N++){let A=N/34,b=Gs(C[B].z,C[B+1].z,A),I=c.X(b)+C[B].d,H=C[B].y??=a.height(c.X(C[B].z)+C[B].d,C[B].z),w=C[B+1].y??=a.height(c.X(C[B+1].z)+C[B+1].d,C[B+1].z);g.add(I,Gs(H,w,A)+3.35-4*A*(1-A)*.9,b-P,.055,lr[(N+B)%5],1)}}}if(U.type==="viaduct"||U.type==="river"){let[F,W]=a.bridgeSpan(U);if(W>F)for(let O of[-1,1])S(P,F,W,O*(U.type==="viaduct"?4.15:4.3),U.type==="viaduct"?-.35:.5,1.15,.75,10.7,.075,[Ma,Ma,lr[0],Ma,Ma,lr[2]])}}g.done(),t.anchor(g.mesh,P)}let _=c_(n,i),v=d_({scene:n,train:i,world:e,lights:u});return{santa:v,far:g,quality(M){_.quality(M)},update(M,P){let R=P.snow>.01;if(R!==x){x=R,o.fest=R,o.refresh();for(let F of d)F.visible=R;y=-1e9}if(_.update(M,P),v.update(M,P),!R)return;let U=M.cameraTrue.z;(Math.abs(U-y)>60||m!==M.originZ||M.jumped)&&(y=U,m=M.originZ,T(U))}}}var x_=()=>new nt;function Lp({world:n,train:t}){let{track:e,terrain:i,layout:s,noise:o}=n,r=(m,f)=>o.noise1(m,f),a=m=>i.lineStateAt(e.zOfS(m)),l=(m,f)=>{for(let x=m;x<=f;x+=22)if(a(x).tunnel)return!0;return!1},c=m=>{let f=i.biomeAt(m);return Math.max(f.pine,f.tunnel*.8)*19},u=m=>{let f=i.waterLevelAt(m.x,m.z),x=i.height(m.x,m.z,!1);return f===null?x:Math.max(x,f)},d=(m,f)=>s.nextOfType(m,f),h=(m,f)=>m+(f-m)*Math.random(),p=(m,f,x=1)=>{for(let E=1;E<22;E++){let S=E/22;if(i.height(ue(m.x,f.x,S),ue(m.z,f.z,S),!1)>ue(m.y,f.y,S)-x*(1-S))return!1}return!0},g={drone:{label:"Drone",secs:[8,11],orbit:!0,fits:m=>!l(m.s-120,m.s+m.v*11+60),make(m){let f=e.zOfS(m.s),x=f+m.v*12+120,E=m.crowd(f-60,x,-46,-3),S=m.crowd(f-60,x,3,46),T=m.opening?-1:Math.abs(E-S)<4?Math.random()<.65?-1:1:E<S?-1:1,_=m.opening?.62:h(.5,.85),v=h(-.16,.16),M=m.opening?46:h(38,58),P=m.opening?.2:h(.17,.32),R=0,U=-1;return{update(F,W,O,z,L){let C=_+v*Math.sin(W*.11)+L.yaw,B=M*(1+.1*Math.sin(W*.07+1))/L.zoom,N=Fn(P+.03*Math.sin(W*.13)+L.pitch,.03,1.3),A=Math.sin(C)*B*Math.cos(N*.7),b=c(e.zOfS(F.s-10))/19,I=Math.cos(C)*B*Math.cos(N*.7)*(1-.72*b);if(t.pointAlong(F.s,14,0,2.2,z.target),t.pointAlong(F.s+A,14,T*I,2+B*Math.sin(N),z.pos),Math.abs(W-U)>.12||O===0){U=W;let w=0;for(let D of[0,.35,.7]){let q=x_().lerpVectors(z.pos,z.target,D);w=Math.max(w,u(q)+(D?1.5:3)+Math.max(c(q.z),c(q.z+F.v*1.4))*(D<.5?1:.4)-q.y)}this.need=w}let H=Math.max(0,this.need);R=O===0?H:R+(H-R)*(1-Math.exp(-O*(H>R?2.6:.7))),z.pos.y+=R,z.pos.x+=.25*r(W*.35,41),z.pos.y+=.18*r(W*.4,43),z.target.y+=.5,z.fov=36,z.near=.6,z.roll=.004*r(W*.3,47),z.shadow={half:[26,150],at:.9}}}}},track:{label:"Trackside",secs:[7,9],fits:m=>m.v>8&&!l(m.s-20,m.s+m.v*8+60),make(m){let f=null,x=h(0,100),E=(S,T)=>{for(let _=0;_<44;_++){let v=S.s+Math.max(70,S.v*T)+_*16,M=e.zOfS(v),P=i.lineStateAt(M);if(P.bridge||P.tunnel||s.inRange(M,M+1).some(z=>z.type==="town"&&Math.abs(M-z.zc)<80))continue;let U=-1,F=h(4.5,5.8),W=t.pointAlong(v,0,U*F,0),O=u(W)-e.Y(M);if(!(O>1.4||O<-3.4))return{s:v,d:U*F,h:Math.max(O+1.35,h(.6,1.5))}}return{s:S.s+S.v*T,d:-6.5,h:2.6}};return{update(S,T,_,v,M){(!f||S.s-f.s>t.length+S.v*1.6+20||f.s-S.s>1200)&&(f=E(S,f?3.2:2.6),f.far=0),t.pointAlong(f.s,0,f.d,f.h,v.pos);let P=S.s-f.s,R=P<-14?Fn(P+4,-90,-14):P<t.length?ue(-14,20,Dl(-14,60,P)):Math.min(90,20+(P-t.length)*1.2);t.pointAlong(f.s+R,0,ue(0,f.d*.1,.5),1.9,v.target);let U=Ft(60,0,Math.abs(P-t.length*.45)-t.length*.5)*Math.min(1,S.v/50);v.pos.x+=.022*U*r(T*13,x),v.pos.y+=.03*U*r(T*16,x+2),v.fov=ue(34,48,Ft(-90,10,P)),v.near=.2,v.roll=.006*U*r(T*9,x+4),v.free=!0,v.shadow={half:[22,130],at:.6}}}}},bridge:{label:"Viaduct",secs:[10,14],once:!0,lead:m=>25+m.v*.4,natural(m){let f=d("viaduct",e.zOfS(m.s)-100);return{start:e.sOfZ(i.bridgeSpan(f)[0])-this.lead(m),seg:f}},make(m,f){let[x,E]=i.bridgeSpan(f),S=i.features(f),T=(x+E)/2,_=e.sOfZ(x),v=e.sOfZ(E),M=null;for(let R of[-1,1])for(let U of[120,160,205,250])for(let F of[-.75,-.45,.1,.5,.8])for(let W of[-20,-6,9]){let O=T+F*(E-x)*.5,z=new nt(e.X(O)+R*U,S.deckY+W,O),L=u(z)+5;if(z.y<L&&(z.y=L),z.y>S.deckY+26)continue;let C=0;for(let B of[.15,.35,.5,.65,.85]){let N=x+(E-x)*B;p(z,new nt(e.X(N),S.deckY-4,N),9)&&(C+=1)}C+=R*.35*-1-Math.abs(z.y-S.deckY+4)*.012-Math.abs(U-190)*.003+(F<0?.25:0),(!M||C>M.score)&&(M={p:z,score:C})}let P=M.p;return{end:v+t.length+40,update(R,U,F,W,O){W.pos.copy(P),W.pos.y+=2.2*Dl(0,16,U),W.pos.x+=5*Dl(0,18,U);let z=Fn((R.s-60-_)/(v-_),.12,.88),L=x+(E-x)*ue(.5,z,.6);W.target.set(e.X(L),S.deckY-9,L),W.fov=44,W.near=1,W.free=!0,W.shadow={half:[70,260],at:1}}}}},seat:{label:"Window seat",secs:[9,13],interior:!0,fits:()=>!0,make(m){let f=m.side??-1;return{update(x,E,S,T,_){let v=Math.min(1,x.v/60),M=f*1,P=2.42+.0035*v*r(E*5,5),R=.84;t.localToWorld(ni,M+.004*r(E*.6,3),P,R,T.pos);let U=Fn((1.5-x.aspect)/.9,0,1),F=f*(.74+.3*U+.04*Math.sin(E*.09))+_.yaw,W=-.085+.03*U+_.pitch;t.localToWorld(ni,M+Math.sin(F)*Math.cos(W)*10,P+Math.sin(W)*10,R+Math.cos(F)*Math.cos(W)*10,T.target),T.up.set(0,1,0).applyQuaternion(t.vehicles[ni].quaternion),T.fov=60/_.zoom,T.near=.06,T.held=!0,T.shadow={half:[7,120],at:.12,train:ni}}}}},tunnel:{label:"Tunnel exit",secs:[8,10],once:!0,natural(m){let f=d("tunnel",e.zOfS(m.s)-700),x=e.sOfZ(i.tunnelSpan(f)[1]);for(;x-m.s<10;)f=d("tunnel",f.zc+1),x=e.sOfZ(i.tunnelSpan(f)[1]);return{start:x-Math.max(50,m.v*2.7),seg:f}},make(m,f){let x=e.sOfZ(i.tunnelSpan(f)[1]),E=64,S=h(0,50);return{end:x+t.length+m.v*1.1+60,update(T,_,v,M){let P=T.s-x,R=t.pointAlong(x+E,0,5.6,0),U=u(R)-e.Y(R.z);t.pointAlong(x+E+2*Ft(0,10,_),0,5.6,Math.max(2.6,U+1.5),M.pos),t.pointAlong(x+ue(6,E-8,Ft(0,E+30,P))+(P>t.length?-Ft(0,60,P-t.length)*30:0),0,ue(-.4,.9,Ft(0,70,P)),3.1,M.target);let F=Ft(10,60,P)*Ft(t.length+60,t.length,P)*Math.min(1,T.v/50);M.pos.y+=.028*F*r(_*15,S),M.target.y+=.06*F*r(_*12,S+3),M.fov=ue(31,46,Ft(-10,E,P)),M.near=.25,M.free=!0,M.shadow={half:[34,150],at:.8}}}}},station:{label:"Platform",secs:[8,11],once:!0,natural(m){let f=d("town",e.zOfS(m.s)-100),x=e.sOfZ(f.town.z);for(;x-m.s<30;)f=d("town",f.zc+1),x=e.sOfZ(f.town.z);return{start:x-Math.max(90,m.v*3),seg:f}},make(m,f){let x=i.features(f).plan,E=e.sOfZ(x.zc+30),S=x.side,T=h(0,50);return{end:E+t.length+m.v*2,update(_,v,M,P){let R=_.s-E;t.pointAlong(E,0,S*6.1,2.75,P.pos),t.pointAlong(E+(R<-10?Fn(R,-60,-12):ue(-12,46,Ft(0,t.length*1.15,R))),0,S*.6,2.35,P.target);let U=Ft(-20,10,R)*Ft(t.length+40,t.length,R);P.pos.y+=.012*U*r(v*11,T),P.fov=42,P.near=.15,P.free=!0,P.shadow={half:[24,130],at:.7}}}}},cab:{label:"Driver's cab",secs:[9,12],fits:()=>!0,make(){return{update(m,f,x,E,S){let T=Math.min(1,m.v/60);t.localToWorld(0,0,2.74+.004*T*r(f*6,9),4.5,E.pos);let _=S.yaw,v=-.085+S.pitch;t.localToWorld(0,Math.sin(_)*Math.cos(v)*20,2.74+Math.sin(v)*20,4.5+Math.cos(_)*Math.cos(v)*20,E.target),E.up.set(0,1,0).applyQuaternion(t.vehicles[0].quaternion),E.fov=58/S.zoom,E.near=.08,E.held=!0,E.shadow={half:[30,150],at:.5}}}}}};for(let[m,f]of Object.entries(g))f.id=m;function y(m){let f=i.lineStateAt(m.z);return!f.tunnel||Math.abs(m.x-e.X(m.z))>6.2||m.y-e.Y(m.z)>8.5?0:Ft(0,30,Math.min(m.z-f.span[0],f.span[1]-m.z))}return{shots:g,inBore:y,groundAt:u}}var Np=1100,Dp=2500,v_=1300,y_=2700,Up=220;function zp(n,{url:t,workers:e=Math.max(2,Math.min(3,(navigator.hardwareConcurrency||4)-2))}={}){let i=[],s=new Map,o=[],r=1;for(let S=0;S<e;S++){let T=new Worker(t),_={worker:T,busy:!1};T.onmessage=v=>{_.busy=!1;let{id:M,data:P,error:R}=v.data,U=s.get(M);s.delete(M),U&&(R?U.reject(new Error(R)):U.resolve(P)),a()},T.onerror=v=>console.error("[streamer] worker error",v.message),T.postMessage({type:"init",seed:n.seed}),i.push(_)}function a(){for(let S of i){if(S.busy||!o.length)continue;let T=0;for(let v=1;v<o.length;v++)o[v].priority<o[T].priority&&(T=v);let[_]=o.splice(T,1);S.busy=!0,S.worker.postMessage({type:_.type,index:_.index,id:_.id})}}function l(S,T,_){let v=r++,M=new Promise((P,R)=>s.set(v,{resolve:P,reject:R}));return o.push({id:v,type:S,index:T,priority:_}),{id:v,promise:M}}let c=[],u=[],d=new Map,h=new Map,p=[0],g=(S,T,_)=>[Math.floor((S-T)/$e),Math.floor((S+_)/$e)];function y(){let S=new Map;return p.forEach((T,_)=>{let[v,M]=g(T,Np,Dp);for(let P=v;P<=M;P++){let R=(P+.5)*$e-T,U=(R>=0?R:-R*1.8)+_*150;(!S.has(P)||S.get(P)>U)&&S.set(P,U)}}),S}function m(){let S=new Map;for(let T of p)for(let _ of n.layout.inRange(T-v_,T+y_))S.set(_.index,_);return S}function f(){let S=y();for(let[_,v]of S){let M=d.get(_);if(M){if(M.state==="queued"){let P=o.find(R=>R.id===M.jobId);P&&(P.priority=v)}}else{M={state:"queued",data:null},d.set(_,M);let P=l("chunk",_,v);M.jobId=P.id,P.promise.then(R=>{d.get(_)===M&&(M.data=R,M.state="ready")},R=>{console.error(`[streamer] chunk ${_}: ${R.message}`),d.delete(_)})}}for(let[_,v]of d){if(S.has(_))continue;let M=(_+.5)*$e;if(!p.some(P=>M>P-Np-Up&&M<P+Dp+Up)){if(v.state==="live")for(let P of c)P.remove(_);if(v.state==="queued"){let P=o.findIndex(R=>R.id===v.jobId);P>=0&&(o.splice(P,1),s.delete(v.jobId))}d.delete(_)}}let T=m();for(let[_,v]of T){if(h.has(_))continue;let M={seg:v,state:"ready",water:null};if(h.set(_,M),v.type==="lake"||v.type==="river"||v.type==="viaduct"){M.state="queued";let P=Math.min(...p.map(U=>Math.abs(v.zc-U)))*.5,R=l("water",_,P);M.jobId=R.id,R.promise.then(U=>{h.get(_)===M&&(M.water=U,M.state="ready")},U=>{console.error(`[streamer] water ${_}: ${U.message}`),M.state="ready"})}}for(let[_,v]of h)if(!T.has(_)){if(v.state==="live")for(let M of u)M.remove(v.seg);h.delete(_)}a()}function x(S=1){let T=0,_=[];for(let[v,M]of d)M.state==="ready"&&_.push([v,M]);if(_.length){_.sort((v,M)=>{let P=Math.min(...p.map(U=>Math.abs((v[0]+.5)*$e-U))),R=Math.min(...p.map(U=>Math.abs((M[0]+.5)*$e-U)));return P-R});for(let[v,M]of _){if(T>=S)break;for(let P of c)P.add(M.data);M.state="live",M.data=null,T++}}for(let v of h.values()){if(T>=S)break;if(v.state==="ready"){for(let M of u)M.add(v.seg,v.water);v.state="live",v.water=null,T++}}return T}function E(S,T=500,_=1300){let[v,M]=g(S,T,_);for(let P=v;P<=M;P++)if(d.get(P)?.state!=="live")return!1;for(let P of n.layout.inRange(S-T,S+_))if(h.get(P.index)?.state!=="live")return!1;return!0}return{run(S){let T=l(S,0,-1e9);return a(),T.promise},onChunk(S){c.push(S)},onSegment(S){u.push(S)},setFocus(...S){p=S,f()},apply:x,isReady:E,get pending(){return o.length+i.filter(S=>S.busy).length},dispose(){for(let S of i)S.worker.terminate()}}}var __=.5*(Math.sqrt(3)-1),ba=(3-Math.sqrt(3))/6,ur=[1,1,-1,1,1,-1,-1,-1,1,0,-1,0,0,1,0,-1];function Op(n){let t=Ln(n),e=new Uint8Array(256);for(let c=0;c<256;c++)e[c]=c;for(let c=255;c>0;c--){let u=Math.floor(t()*(c+1)),d=e[c];e[c]=e[u],e[u]=d}let i=new Uint8Array(512),s=new Uint8Array(512);for(let c=0;c<512;c++)i[c]=e[c&255],s[c]=(i[c]&7)*2;function o(c,u){let d=(c+u)*__,h=Math.floor(c+d),p=Math.floor(u+d),g=(h+p)*ba,y=c-h+g,m=u-p+g,f=y>m?1:0,x=y>m?0:1,E=y-f+ba,S=m-x+ba,T=y-1+2*ba,_=m-1+2*ba,v=h&255,M=p&255,P=0,R=.5-y*y-m*m;if(R>0){let W=s[v+i[M]];R*=R,P+=R*R*(ur[W]*y+ur[W+1]*m)}let U=.5-E*E-S*S;if(U>0){let W=s[v+f+i[M+x]];U*=U,P+=U*U*(ur[W]*E+ur[W+1]*S)}let F=.5-T*T-_*_;if(F>0){let W=s[v+1+i[M+1]];F*=F,P+=F*F*(ur[W]*T+ur[W+1]*_)}return 70*P}function r(c,u,d=4,h=.5,p=2.03){let g=0,y=.5,m=1;for(let f=0;f<d;f++)g+=y*o(c*m+f*17.13,u*m-f*9.71),m*=p,y*=h;return g}function a(c,u,d=4){let h=0,p=.5,g=1,y=1;for(let m=0;m<d;m++){let f=1-Math.abs(o(c*g+m*31.7,u*g+m*3.3));f*=f,h+=f*p*y,y=f,g*=2.07,p*=.5}return Math.min(1,h)}return{noise2:o,noise1:(c,u=0)=>o(c,u*57.31+.5),fbm:r,ridged:a}}var M_={fields:[480,760],lake:[640,860],pine:[460,700],tunnel:[620,760],viaduct:[760,900],town:[600,700],river:[420,560]},Fp=[["fields",2600],["fields",650],["lake",880],["pine",560],["tunnel",680],["viaduct",840],["fields",620],["town",640],["river",480]],Bp=["Ash","Elm","Mill","Kings","Alder","Raven","Stone","Otter","Hollin","Brack","Wick","Thorn","Marl","Fern","Gold","Harrow","Linden","Cray","Wren","Birch"],kp=["ford","combe","bury","wick","stead","ley","brook","mere","holt","by","dale","worth","field","gate","moor","thorpe"],b_=["","",""," Halt"," Junction"," Road"," Vale"," St. Anne"];function Hp(n){let t=[],e=new fo(ps(n,77)),i=xi,s=[],o=null,r=new Set;function a(p){for(let g=0;g<20;g++){let y=p.pick(Bp)+p.pick(kp)+p.pick(b_);if(!r.has(y))return r.add(y),y}return p.pick(Bp)+p.pick(kp)}function l(){let p=["fields","lake","pine","tunnel","viaduct","town","river","fields"];for(let g=0;g<60;g++){let y=e.shuffle(p.slice()),m=y.indexOf("tunnel"),f=e.chance(.6)?"viaduct":"lake",x=y.indexOf(f);y.splice(x,1),y.splice(y.indexOf("tunnel")+1,0,f);let E=m>=0,S=o;for(let T of y){if(T===S){E=!1;break}if(T==="town"&&(S==="tunnel"||S==="viaduct")||S==="town"&&(T==="tunnel"||T==="viaduct")){E=!1;break}S=T}if(E||g===59){s=y;return}}}function c(p,g){let y=t.length,m=new fo(ps(n,1e3+y,p.length*131+p.charCodeAt(0))),f=i,x=f+g,E=(f+x)/2,S={index:y,type:p,z0:f,z1:x,zc:E,length:g,side:m.sign(),seed:ps(n,y,4242)};p==="lake"?(y===2&&(S.side=1),S.lake={z:E+m.range(-40,60),offset:m.range(190,260),rx:m.range(120,165),rz:m.range(230,Math.min(320,g*.4))}):p==="viaduct"?S.valley={z:E+m.range(-20,20),half:m.range(205,245),depth:m.range(48,64),phase:m.range(0,6.283),amp:m.range(45,85)}:p==="tunnel"?S.ridge={z:E+m.range(-25,25),half:m.range(190,230),height:m.range(46,62),phase:m.range(0,6.283)}:p==="river"?S.river={z:E+m.range(-50,50),width:m.range(13,19),phase:m.range(0,6.283),amp:m.range(35,70),skew:m.range(-.25,.25)}:p==="town"&&(S.town={z:E,name:a(m)}),t.push(S),i=x,o=p}function u(){if(t.length<Fp.length){let[m,f]=Fp[t.length];c(m,f);return}s.length||l();let p=s.shift(),[g,y]=M_[p];c(p,Math.round(e.range(g,y)))}function d(p){for(;i<=p;)u()}function h(p){d(p+1);let g=0,y=t.length-1;for(;g<y;){let m=g+y+1>>1;t[m].z0<=p?g=m:y=m-1}return g}return{segments:t,ensure:d,segmentAt(p){return t[h(p)]},inRange(p,g){d(g+1);let y=[];for(let m=h(Math.max(p,xi));m<t.length&&t[m].z0<=g;m++)y.push(t[m]);return y},nextOfType(p,g){let y=h(g);for(;;){y>=t.length&&u();let m=t[y];if(m.type===p&&m.zc>g)return m;y++}}}}var eu=1,nu=2;function Vp(n,t){let e=_=>66*t.noise1(_/1280,3)+15*t.noise1(_/540,8),i=_=>3*t.noise1(_/1750,12)+.9*t.noise1(_/690,19),s=new Map,o=new Map;function r(_){let v=Math.floor(_/128),M=o.get(v);return M||(M=n.inRange(v*128-440,v*128+570).filter(P=>P.type==="town"||P.type==="viaduct"||P.type==="river"),o.set(v,M)),M}function a(_){let v=s.get(_.index);if(!v){let M=_.type==="viaduct"?_.valley.z:_.type==="river"?_.river.z:_.town.z;v={zc:M,dx:(e(M+5)-e(M-5))/10,y:i(M)},s.set(_.index,v)}return v}function l(_){let v=(e(_+2)-e(_-2))/4;for(let M of r(_)){if(M.type!=="town")continue;let P=a(M),R=Ft(430,165,Math.abs(_-P.zc));R>0&&(v=ue(v,P.dx,R))}return v}let c=[e(xi)];function u(_){for(;c.length<=_;){let v=xi+(c.length-1)*nu;c.push(c[c.length-1]+l(v+nu/2)*nu)}}function d(_){let v=Math.max(1,(_-xi)/nu),M=Math.floor(v);u(M+2);let P=v-M,R=c[M-1],U=c[M],F=c[M+1],W=c[M+2];return U+.5*P*(F-R+P*(2*R-5*U+4*F-W+P*(3*(U-F)+W-R)))}function h(_){let v=i(_);for(let M of r(_)){let P=a(M),R=M.type==="viaduct"?420:320,U=Ft(R,R-170,Math.abs(_-P.zc));U>0&&(v=ue(v,P.y,U))}return v}let p=_=>(d(_+1)-d(_-1))/2,g=_=>(h(_+1)-h(_-1))/2,y=[0],m=d(xi),f=h(xi);function x(){let _=xi+y.length*eu,v=d(_),M=h(_);y.push(y[y.length-1]+Math.hypot(v-m,M-f,eu)),m=v,f=M}function E(_){let v=Math.max(0,(_-xi)/eu),M=Math.floor(v);for(;y.length<=M+1;)x();return y[M]+(y[M+1]-y[M])*(v-M)}function S(_){for(;y[y.length-1]<=_;)x();let v=0,M=y.length-1;for(;M-v>1;){let R=v+M>>1;y[R]<=_?v=R:M=R}let P=y[M]-y[v]||1;return xi+(v+(_-y[v])/P)*eu}function T(_,v={}){let M=S(_),P=p(M),R=g(M),U=Math.hypot(P,R,1);v.s=_,v.x=d(M),v.y=h(M),v.z=M,v.tx=P/U,v.ty=R/U,v.tz=1/U;let F=Math.hypot(P,1);v.sx=1/F,v.sz=-P/F,v.heading=Math.atan2(P,1);let W=(p(M+6)-p(M-6))/12;return v.curvature=W/Math.pow(1+P*P,1.5),v}return{X:d,Y:h,slopeX:p,slopeY:g,sOfZ:E,zOfS:S,frameAt:T}}var Gp=6;function Wp(n){let t=new fo(ps(n.seed,99)),e=n.town.z,i=n.side,s={side:i,zc:e,platformLen:92,platformInner:2.35,platformOuter:7.6,building:{d:i*12.4,z:e-6,length:24,depth:7.5},waterTower:{d:-i*8.5,z:e+58},signalBox:{d:-i*7.2,z:e-66},crossingZ:e+118},o=[{d:i*30,z0:e-170,z1:e+170,width:6.5},{d:i*68,z0:e-130,z1:e+120,width:5.5},{d:-i*34,z0:e-90,z1:e+130,width:4.5}],r=[{z:s.crossingZ,d0:-i*90,d1:i*120,width:5},{z:e-74,d0:i*22,d1:i*110,width:4.5}],a={d:i*(94+t.range(-6,8)),z:e+t.range(-52,24),yaw:t.range(-.2,.2)},l=[],c=(d,h,p)=>{if(Math.abs(d-s.building.d)<14&&Math.abs(h-s.building.z)<24||Math.hypot(d-a.d,h-a.z)<p+17)return!0;for(let g of r)if(Math.abs(h-g.z)<g.width/2+p*.8&&d*Math.sign(g.d1)>-90)return!0;for(let g of o)if(Math.abs(d-g.d)<g.width/2+3.2&&h>g.z0-4&&h<g.z1+4)return!0;for(let g of l)if(Math.hypot(d-g.d,h-g.z)<p+g.radius+1.2)return!0;return Math.abs(d)<14};for(let d of o)for(let h=d.z0+6;h<d.z1;h+=t.range(11,16))for(let p of[-1,1]){if(!t.chance(.82))continue;let g=t.int(0,Gp-1),y=g>=4?7.2:5.6,m=d.d+p*(d.width/2+t.range(5.2,8.2)),f=h+t.range(-2,2);c(m,f,y)||l.push({d:m,z:f,radius:y,variant:g,yaw:(p>0?-Math.PI/2:Math.PI/2)+t.range(-.08,.08),scale:t.range(.9,1.12),tint:t.next()})}for(let d=0;d<40;d++){let h=(t.chance(.75)?i:-i)*t.range(40,165),p=e+t.range(-210,210),g=t.int(0,Gp-1),y=7;c(h,p,y)||l.push({d:h,z:p,radius:y,variant:g,yaw:t.range(0,Math.PI*2),scale:t.range(.85,1.05),tint:t.next()})}let u=[];for(let d=e-s.platformLen/2+8;d<=e+s.platformLen/2-6;d+=15.5)u.push({d:i*6.4,z:d,kind:"platform"});for(let d of o)for(let h=d.z0+10;h<d.z1;h+=34)u.push({d:d.d+d.width/2+.6,z:h+t.range(-3,3),kind:"street"});return{name:n.town.name,zc:e,side:i,station:s,streets:o,lanes:r,church:a,houses:l,lamps:u}}var Xp=720;function qp(n,t,e){let i=new Map,s=new Map;function o(A){let b=Math.floor(A/100),I=s.get(b);if(!I){I=n.inRange(b*100-Xp,b*100+100+Xp).filter(w=>w.type!=="fields"&&w.type!=="pine");let H={tunnel:0,viaduct:1,river:2,lake:3,town:4};I.sort((w,D)=>H[w.type]-H[D.type]||w.index-D.index),s.set(b,I)}return I}function r(A){let b=i.get(A.index);if(b)return b;if(A.type==="lake"){let{z:I,offset:H,rx:w,rz:D}=A.lake;b={cz:I,cx:t.X(I)+A.side*H,rx:w,rz:D,offset:H,side:A.side,level:t.Y(I)-3.4}}else if(A.type==="viaduct"){let I=A.valley,H=t.Y(I.z);b={zv:I.z,xv:t.X(I.z),half:I.half,depth:I.depth,phase:I.phase,amp:I.amp,deckY:H,floorY:H-I.depth},b.level=b.floorY-.5}else if(A.type==="tunnel"){let I=A.ridge;b={zt:I.z,half:I.half,height:I.height,phase:I.phase}}else if(A.type==="river"){let I=A.river;b={zr:I.z,xr:t.X(I.z),width:I.width,phase:I.phase,amp:I.amp,skew:I.skew,level:t.Y(I.z)-4}}else A.type==="town"?b={zc:A.town.z,side:A.side,y:t.Y(A.town.z),plan:Wp(A)}:b={};return i.set(A.index,b),b}function a(A,b,I){return b.zv+b.amp*(Math.sin((I-b.xv)*.0042+b.phase)-Math.sin(b.phase))+38*(e.noise1(I/430,A.index)-e.noise1(b.xv/430,A.index))}function l(A,b,I){return a(A,b,I)+34*Math.sin(I/97+b.phase*2)+14*e.noise1(I/61,A.index+3)}function c(A,b,I){return b.zr+b.skew*(I-b.xr)+b.amp*(Math.sin((I-b.xr)*.0085+b.phase)-Math.sin(b.phase))+16*(e.noise1(I/96,A.index)-e.noise1(b.xr/96,A.index))}function u(A,b,I){return(c(A,b,I+2)-c(A,b,I-2))/4}function d(A,b,I){return b.width*(1+.22*e.noise1(I/130,A.index+9))}function h(A,b,I){let H=(b-A.cx)/A.rx,w=(I-A.cz)/A.rz;return Math.sqrt(H*H+w*w)+.17*e.noise2(b/96,I/96)+.07*e.noise2(b/29,I/29)}function p(A,b,I,H,w){let D=Math.abs(I),q=H-1.1;q+=ue(2.4,31,Ft(30,520,D))*e.fbm(A/290,b/290,w?4:3)*1.5,q+=ue(.8,5.5,Ft(14,280,D))*e.fbm(A/78+5.1,b/78-2.7,w?3:2)*1.3,w&&(q+=.16*e.noise2(A/11,b/11)+.05*e.noise2(A/3.3,b/3.3));let k=Ft(560,1900,D);if(k>0){let V=Ft(-.4,.4,e.noise2(A/1900+11,b/1900-4)),X=e.ridged(A/840,b/840,w?4:3);q+=k*(18+235*(X>.46?.46+(X-.46)*.45:X)*V)}return q}function g(A,b,I=!0){let H=t.Y(b),w=A-t.X(b),D=p(A,b,w,H,I),q=o(b);for(let k=0;k<q.length;k++){let V=q[k],X=r(V);if(V.type==="tunnel"){let Y=X.zt+34*(Math.sin(w*.0058+X.phase)-Math.sin(X.phase)),j=Math.abs(b-Y)/X.half;if(j>=1)continue;let et=(1-j*j)*(1-j*j),ot=.86+.34*e.fbm(A/230,b/230,3)+.3*Ft(60,520,Math.abs(w));D+=X.height*et*ot+7*et*e.ridged(A/95,b/95,3)*Ft(8,60,Math.abs(w))}else if(V.type==="viaduct"){if(Math.abs(b-X.zv)>640)continue;let Y=a(V,X,A),j=1+.55*Ft(130,950,Math.abs(A-X.xv)),et=Math.abs(b-Y)/(X.half*j);if(et<1.4){et+=.1*e.noise2(A/135,b/135)*Ft(.12,.6,et);let ot=1-Ft(.24,1.06,et);if(ot>0){let J=X.floorY+1.4+2*e.fbm(A/150,b/150,3)+2.2*Ft(0,.3,et)+Math.abs(A-X.xv)*.004;D=ue(D,Math.min(D,Math.max(J,X.level+.45)),ot)}let at=Ft(120,240,Math.abs(w)),dt=Math.abs(b-l(V,X,A))/(1+.4*at);if(dt<16+10*at){let J=X.level-1.7+2.9*Ft(4,14,dt)+Math.max(0,dt-14)*.9*at,Q=2.4*at,st=Q>.01?Math.max(0,Q-Math.abs(D-J)):0;D=Math.min(D,J)-st*st/(4*Math.max(Q,.01))}}}else if(V.type==="river"){if(Math.abs(b-X.zr)>640)continue;let Y=Ft(1150,780,Math.abs(w));if(Y<=0)continue;let j=u(V,X,A),et=Math.abs(b-c(V,X,A))/Math.sqrt(1+j*j);if(et>=170)continue;let ot=d(V,X,A),at=X.level+1+Math.max(0,et-ot)*.075+.5*e.noise2(A/24,b/24);if(D=ue(D,Math.min(D,at),Ft(170,85,et)*Y),et<ot+5){let dt=X.level-2.4+3.3*Ft(ot*.45,ot+4,et);D=ue(D,Math.min(D,dt),Y)}}else if(V.type==="lake"){let Y=Math.abs(b-X.cz);if(Y>X.rz*2.1)continue;let j=X.side*w;if(j>5&&j<X.offset+20){let at=Ft(5,34,j)*Ft(X.rz*1.3,X.rz*.8,Y);at>0&&(D=ue(D,Math.min(D,X.level+2+.9*e.noise2(A/45,b/45)),at))}if(Math.abs(A-X.cx)>X.rx*2.1)continue;let et=h(X,A,b);if(et>=1.9)continue;let ot=Math.max(X.level-6.5,X.level+(et-1)*21);D=ue(D,Math.min(D,ot),Ft(1.9,1.28,et)),et<1.06?D=Math.min(D,X.level+(et-1)*14):D=Math.max(D,X.level+.3*Ft(1.06,1.16,et))}else if(V.type==="town"){let Y=Ft(310,185,Math.abs(b-X.zc))*Ft(255,150,Math.abs(w));if(Y>0){let j=X.y-.62+.22*e.noise2(A/42,b/42)+3.5*Ft(75,245,Math.abs(w))*e.fbm(A/120,b/120,2);D=ue(D,j,Y)}}}return D}function y(A,b,I){let H=A,w=A;for(;H>A-I&&b(H-1);)H-=1;for(;w<A+I&&b(w+1);)w+=1;return[H,w]}function m(A){let b=r(A);if(!b.span){let I=H=>g(t.X(H),H,!0)-t.Y(H)>zl;b.span=y(Math.round(b.zt),I,b.half)}return b.span}function f(A){let b=r(A);if(!b.span){let I=A.type==="viaduct"?6:2.7,H=D=>t.Y(D)-g(t.X(D),D,!0)>I,w=Math.round(A.type==="viaduct"?b.zv:b.zr);for(let D=0;D<90&&!H(w);D++)H(w+D)?w+=D:H(w-D)&&(w-=D);b.span=y(w,H,A.type==="viaduct"?340:70)}return b.span}function x(A){let b=o(A);for(let I of b)if(I.type==="tunnel"){let[H,w]=m(I);if(A>H&&A<w)return{tunnel:!0,bridge:!1,segment:I,span:[H,w]}}else if(I.type==="viaduct"||I.type==="river"){let[H,w]=f(I);if(A>H&&A<w)return{tunnel:!1,bridge:!0,segment:I,span:[H,w]}}return{tunnel:!1,bridge:!1,segment:null,span:null}}function E(A,b,I=!0){let H=g(A,b,I),w=o(b);for(let D=0;D<w.length;D++){let q=w[D];if(q.type!=="tunnel")continue;let[k,V]=m(q);if(b<k||b>V)continue;let X=t.Y(b),Y=Math.abs(A-t.X(b));if(Y<18){let j=X+zl+.2-4*Ft(aa+1,18,Y);H=Math.max(H,j);let et=Math.max(Ft(14,0,b-k),Ft(14,0,V-b))*Ft(15,aa,Y);et>0&&(H=ue(H,Math.min(H,X+zl+1.2),et))}}return H}function S(A,b){let I=t.slopeX(b);return(A-t.X(b))/Math.sqrt(1+I*I)}function T(A){for(let b of o(A)){if(b.type!=="tunnel")continue;let[I,H]=m(b),w=A<=I?I-A:A>=H?A-H:0;if(w<110)return Ft(110,40,w)}return 0}function _(A,b,I=!0){let H=E(A,b,I);if(Math.abs(A-t.X(b))>130)return H;let D=x(b);if(D.tunnel||D.bridge)return H;let q=Math.abs(S(A,b)),k=t.Y(b)+Ld;if(q<=3.1)return k;let V=H-k,X=T(b),Y=Math.max(4.5,V>0?V*ue(1.35,.55,X):-V*1.55);if(V<0&&A<t.X(b)){let ot=fs,at=Ft(ot.z0,ot.z0+50,b)*Ft(ot.z1,ot.z1-50,b);at>0&&(Y=ue(Y,Math.max(Y,-V*6.5,10),at))}let j=ki((q-3.1)/Y),et=ue(j,j*j*(3-2*j),.55);return ue(k,H,et)}function v(A,b){for(let I of o(b)){let H=r(I);if(I.type==="lake"){if(Math.abs(A-H.cx)<H.rx*1.35&&Math.abs(b-H.cz)<H.rz*1.35&&h(H,A,b)<1.07)return H.level}else if(I.type==="river"){if(Math.abs(A-t.X(b))<1150&&Math.abs(b-c(I,H,A))<d(I,H,A)+6)return H.level}else if(I.type==="viaduct"&&Math.abs(b-H.zv)<640&&Math.abs(b-l(I,H,A))<15)return H.level}return null}let M=Math.cos(.23),P=Math.sin(.23),R={id:0,kind:0,edge:0,tint:0,hedge:!1,track:!1,row:0};function U(A,b){let I=fs;if(b<=I.z0||b>=I.z1)return!1;let H=A-t.X(b);if(H<=I.near||H>=I.far)return!1;let w=Math.min(b-I.z0,I.z1-b),D=H>=0,q=H>=I.green,k=Math.abs(H-I.lane),V=Math.abs(H-I.green),X=Math.abs(H-I.hedge);return R.id=q?-3:D?-2:-1,R.kind=q?5:0,R.tint=q?.45:D?.28:.8,R.row=D?0:1,R.edge=Math.min(w,H-I.near,I.far-H,D?Math.min(k+.9,V+1.9,X):99),R.hedge=X<Math.min(k,V)&&w>4,R.track=D&&k<=Math.min(X,V),!0}function F(A,b){if(U(A,b))return R;let I=A*M-b*P,H=A*P+b*M,w=74,D=106,q=Math.floor(I/w),k=Math.floor(H/D),V=1e9,X=1e9,Y=0,j=0,et=0,ot=0;for(let Q=-1;Q<=1;Q++)for(let st=-1;st<=1;st++){let ct=q+Q,ht=k+st,yt=(ct+.24+.52*Wt(ct,ht,11))*w,xt=(ht+.24+.52*Wt(ct,ht,12))*D,rt=Math.max(Math.abs(I-yt)/w,Math.abs(H-xt)/D);rt<V?(X=V,et=Y,ot=j,V=rt,Y=ct,j=ht):rt<X&&(X=rt,et=ct,ot=ht)}let at=((2*Y+j)%5+5)%5,dt=Wt(Y,j,13);R.id=Y*7349+j|0,R.kind=dt<.09?5:dt>.9?0:[0,1,2,3,4][at],R.edge=(X-V)*44,R.tint=Wt(Y,j,14);let J=Wt(Math.min(Y,et)*31+Math.max(Y,et),Math.min(j,ot)*31+Math.max(j,ot),15);return R.hedge=J<.56,R.track=J>.87,R.row=Wt(Y,j,16)<.5?0:1,R}function W(A,b,I=90){let H=0;for(let w of n.inRange(b-I,b+I))w.type===A&&(H=Math.max(H,Ft(w.z0-I,w.z0+I*.5,b)*Ft(w.z1+I,w.z1-I*.5,b)));return H}function O(A,b){for(let I of o(b)){if(I.type!=="town")continue;let H=r(I),w=Ft(260,190,Math.abs(b-H.zc))*Ft(190,135,Math.abs(A-t.X(b)));if(w>0)return{m:w,plan:H.plan}}return null}function z(A,b,I,H,w,D){let q=Math.abs(w),k=e.fbm(A/250+3.1,b/250-8.2,3),V=Ft(.13,.34,k)*.62;if(D.pine>0){let et=Ft(.28,.55,e.noise2(A/74-4,b/74+9));V=ue(V,.97-et*.85,D.pine)}if(D.tunnel>0&&(V=ue(V,.85-.45*Ft(.1,.4,e.noise2(A/90,b/90)),D.tunnel)),D.viaduct>0){let et=Ft(.1,.24,H)*(.55+.45*Ft(-.25,.15,k));V=ue(V,Math.max(et,V*.5),D.viaduct)}let X=Ft(430,760,q)*Ft(-.18,.2,e.fbm(A/420,b/420,2));V=Math.max(V,X*.92);let Y=I-t.Y(b);V*=Ft(205,135,Y+45*e.noise2(A/160,b/160)),V*=Ft(1.25,.8,H);let j=ue(ue(.12,1,Ft(25,120,q)),1,Math.max(D.pine,D.tunnel*.8));return j<.999&&!x(b).tunnel&&(V*=j),ki(V)}function L(A){return{pine:W("pine",A),tunnel:W("tunnel",A,60),viaduct:W("viaduct",A,70),town:W("town",A),lake:W("lake",A)}}let C={wheatA:ye(12884548),wheatB:ye(14268514),wheatC:ye(11239988),pasture:ye(5663270),pastureB:ye(7700530),stubble:ye(12755560),plough:ye(5915954),meadow:ye(8486710),beet:ye(4544543),beetB:ye(6122020),verge:ye(7828538),dry:ye(11046738),soil:ye(7297603),forest:ye(3551256),forestMoss:ye(4539165),farForest:ye(2568733),rock:ye(8089701),rockWarm:ye(9666666),scree:ye(9208434),sand:ye(9403224),mud:ye(5194544),sedge:ye(5591071),reedBed:ye(7232042),road:ye(9666655),garden:ye(7107638),yard:ye(9074522),track:ye(10521190),cinder:ye(7431250),heath:ye(7233340)},B=[0,0,0];function N(A,b,I,H,w,D,q){let k=q.color,V=q.w,X=q.e,Y=Math.abs(w),j=Math.sqrt(Math.max(0,1-H*H))/Math.max(.05,H),et=e.noise2(A/37,b/37),ot=e.noise2(A/9.5+40,b/9.5),at=F(A,b),dt=D.viaduct>.35&&(at.kind===3||at.kind===2)?at.kind===3?4:1:at.kind,J=Ft(900,600,Y);V[0]=0,V[1]=0,V[2]=0,V[3]=0,X[0]=0,X[1]=0,X[2]=0;let Q=dt===2?1:dt===3?.9:dt===0?.3:dt===5?.55:0;dt===0?(Xe(k,C.wheatA,at.tint>.5?C.wheatB:C.wheatC,Math.abs(at.tint-.5)*1.6),V[1]=1):dt===1?(Xe(k,C.pasture,C.pastureB,at.tint),V[0]=1):dt===2?(Xe(k,C.stubble,C.dry,at.tint*.6),V[1]=.25,V[0]=.25):dt===3?Xe(k,C.plough,C.soil,at.tint*.7):dt===5?(Xe(k,C.beet,C.beetB,at.tint),V[0]=1):(Xe(k,C.meadow,C.dry,at.tint),V[0]=.9);let st=Ft(3.4,1.4,at.edge)*J;if(st>0){Q*=1-st;let Et=at.track?C.track:C.verge;Xe(k,k,Et,st),V[1]*=1-st,V[0]=ue(V[0],at.track?0:1,st),at.track&&(X[2]=st*.8)}let ct=Math.max(1-J,Ft(.16,.3,j),D.tunnel,D.viaduct*Ft(.1,.2,j));ct>0&&(Xe(B,C.meadow,C.heath,ki(.5+et)),Xe(k,k,B,ct),V[1]*=1-ct,V[0]=ue(V[0],.8,ct),Q*=1-ct);let ht=Y;if(Y<20){let Et=x(b);(Et.tunnel||Et.bridge)&&(ht=100)}let xt=b>fs.z0&&b<fs.z1?w<0?Ft(5.5+et*.7,4.5,ht):Ft(11+et*2,8,ht):Ft(10+et*3.5,6,ht);xt>0&&(Xe(B,C.verge,C.dry,ki(.55+ot*.8)),Xe(k,k,B,xt),V[1]*=1-xt,V[0]=ue(V[0],1,xt),X[2]*=1-xt,Q*=1-xt);let rt=z(A,b,I,j,w,D);if(rt>.05){let Et=Ft(.15,.6,rt)*Ft(7,11,ht);Xe(B,C.forest,C.forestMoss,ki(.5+ot)),Xe(B,B,C.farForest,Ft(350,800,Y)),Xe(k,k,B,Et),V[2]=Et,V[1]*=1-Et,V[0]*=1-Et*.65,Q*=1-Et}let K=Math.max(Ft(.62,.95,j+.1*et),Ft(185,235,I-t.Y(b)+30*et)*.9);K>0&&(Xe(B,C.rock,C.rockWarm,ki(.5+e.noise2(A/21,I/6))),Xe(k,k,B,K),V[3]=K,V[0]*=1-K,V[1]*=1-K,V[2]*=1-K*.7,Q*=1-K);let Mt=O(A,b);if(Mt){let Et=Mt.m;Xe(B,C.garden,C.yard,Ft(-.15,.35,e.noise2(A/14,b/14))),Xe(k,k,B,Et),V[1]*=1-Et,V[2]*=1-Et,V[0]=ue(V[0],.7,Et),Q*=1-Et;let tt=0;for(let vt of Mt.plan.streets)b>vt.z0&&b<vt.z1&&(tt=Math.max(tt,Ft(vt.width/2+.9,vt.width/2-.3,Math.abs(w-vt.d))));for(let vt of Mt.plan.lanes)w>Math.min(vt.d0,vt.d1)&&w<Math.max(vt.d0,vt.d1)&&(tt=Math.max(tt,Ft(vt.width/2+.9,vt.width/2-.3,Math.abs(b-vt.z))));tt>0&&(Xe(k,k,C.road,tt),X[2]=Math.max(X[2],tt),V[0]*=1-tt)}let gt=v(A,b);if(gt!==null){let Et=Ft(gt+1.9,gt+.35,I);Et>0&&(Xe(B,C.sedge,C.reedBed,ki(.5+ot*1.4)),Xe(B,B,C.sand,Ft(.35,.7,e.noise2(A/53+7,b/53))*.5),Xe(B,B,C.mud,Ft(gt+.12,gt-1.6,I)),Xe(k,k,B,Et),X[1]=Et,V[0]*=1-Et,V[1]*=1-Et,V[2]*=1-Et,Q*=1-Et)}let St=Ft(4.7,3.25,ht+ot*.75);St>0&&(Xe(k,k,C.cinder,St),X[0]=St,V[0]*=1-St,V[1]*=1-St,Q*=1-St),q.f&&(q.f[0]=Q,q.f[1]=(at.id>0||at.id<-3)&&at.edge<10?1-at.row:at.row);let pt=1+.13*et+.07*ot+.08*e.noise2(A/170,b/170);return k[0]*=pt,k[1]*=pt,k[2]*=pt,rt}return{features:r,near:o,height:_,natural:E,naturalRaw:g,perpendicularD:S,tunnelSpan:m,bridgeSpan:f,lineStateAt:x,waterLevelAt:v,fieldAt:F,forestAt:z,biomeAt:L,materialAt:N,townInfluence:O,valleyCentre:a,valleyRiverZ:l,riverZ:c,riverSlope:u,riverWidth:d,lakeQ:h}}function Yp(n=Id){let t=Op(n),e=Hp(n),i=Vp(e,t),s=qp(e,i,t);return{seed:n,noise:t,layout:e,track:i,terrain:s}}function Zp(){let n=new Map,t=[],e=0;function i(s,o){s.position.z=o-e,s.updateMatrix(),s.updateMatrixWorld(!0)}return{get z(){return e},anchor(s,o){return n.set(s,o),i(s,o),s},release(s){n.delete(s)},onShift(s){t.push(s)},update(s){let o=Math.floor(s/Ch)*Ch;if(o===e)return!1;let r=o-e;e=o;for(let[a,l]of n)i(a,l);for(let a of t)a(e,r);return!0}}}var iu=["sunColor","skyZenith","skyMid","skyHorizonSun","skyHorizonAway","skyGlow","fogSun","fogAway","hemiSky","hemiGround","cloudLit","cloudShade"],$p=[{t:0,sunElevation:11,sunIntensity:5.4,hemiIntensity:1,groundFill:.64,fogDensity:19e-5,valleyDensity:.0017,exposure:.98,lamps:0,cloudAmount:.46,glow:1,stars:0,sunColor:16762499,skyZenith:5470889,skyMid:11055803,skyHorizonSun:16174488,skyHorizonAway:14928812,skyGlow:16760178,fogSun:15318412,fogAway:12824998,hemiSky:11779026,hemiGround:9925706,cloudLit:16769206,cloudShade:9671327},{t:.24,sunElevation:6.2,sunIntensity:5,hemiIntensity:.92,groundFill:.68,fogDensity:21e-5,valleyDensity:.0021,exposure:1.02,lamps:0,cloudAmount:.48,glow:1.15,stars:0,sunColor:16755806,skyZenith:4745628,skyMid:9739698,skyHorizonSun:16760184,skyHorizonAway:12889256,skyGlow:16754259,fogSun:15376232,fogAway:10591660,hemiSky:9677010,hemiGround:8346428,cloudLit:16760970,cloudShade:8353936},{t:.46,sunElevation:1.8,sunIntensity:2.9,hemiIntensity:1.12,groundFill:.84,fogDensity:22e-5,valleyDensity:.0022,exposure:1.12,lamps:.3,cloudAmount:.5,glow:1.25,stars:0,sunColor:16742964,skyZenith:4020352,skyMid:9079698,skyHorizonSun:16747588,skyHorizonAway:9666718,skyGlow:16742960,fogSun:13990482,fogAway:8025236,hemiSky:9931956,hemiGround:7817519,cloudLit:16747864,cloudShade:5787507},{t:.6,sunElevation:-1.2,sunIntensity:.62,hemiIntensity:.9,groundFill:1,fogDensity:22e-5,valleyDensity:.002,exposure:1.24,lamps:.78,cloudAmount:.5,glow:.9,stars:.08,sunColor:16738886,skyZenith:2307939,skyMid:5331338,skyHorizonSun:15235150,skyHorizonAway:6120076,skyGlow:15885882,fogSun:10249062,fogAway:5331068,hemiSky:6714542,hemiGround:3353139,cloudLit:15301226,cloudShade:3488348},{t:.78,sunElevation:-4.2,sunIntensity:.3,hemiIntensity:.84,groundFill:1,fogDensity:2e-4,valleyDensity:.0017,exposure:1.38,lamps:1,cloudAmount:.46,glow:.55,stars:.4,sunColor:9080784,skyZenith:1319752,skyMid:3030380,skyHorizonSun:10248816,skyHorizonAway:3424876,skyGlow:11557464,fogSun:5786214,fogAway:3095393,hemiSky:5071004,hemiGround:1907752,cloudLit:8675450,cloudShade:2239306},{t:1,sunElevation:-7.5,sunIntensity:.26,hemiIntensity:.76,groundFill:1,fogDensity:18e-5,valleyDensity:.0014,exposure:1.5,lamps:1,cloudAmount:.42,glow:.28,stars:.85,sunColor:8162504,skyZenith:726580,skyMid:1845844,skyHorizonSun:5720684,skyHorizonAway:2174549,skyGlow:6047336,fogSun:3486799,fogAway:2042442,hemiSky:3755142,hemiGround:1316128,cloudLit:4537952,cloudShade:1449272}],S_=Object.keys($p[0]).filter(n=>n!=="t"&&!iu.includes(n)),Sa=[{to:.46,seconds:235},{to:.78,seconds:165},{to:1,seconds:110}],E_=70;function Kp({start:n=.04,speed:t=1}={}){let e=$p.map(o=>{let r={...o};for(let a of iu)r[a]=new fe(o[a]);return r}),i={t:n,held:0,params:{}};for(let o of iu)i.params[o]=new fe;function s(o){let r=Fn(o,0,1),a=0;for(;a<e.length-2&&r>e[a+1].t;)a++;let l=e[a],c=e[a+1],u=Ft(0,1,(r-l.t)/(c.t-l.t)),d=ue((r-l.t)/(c.t-l.t),u,.35);for(let h of S_)i.params[h]=ue(l[h],c[h],d);for(let h of iu)i.params[h].copy(l[h]).lerp(c[h],d);i.params.t=r}return s(n),{params:i.params,get t(){return i.t},set(o){i.t=Fn(o,0,1),i.held=0,s(i.t)},speed:t,update(o){let r=o*this.speed;if(i.t>=1){i.held+=r;return}let a=Sa.find(c=>i.t<c.to)||Sa[Sa.length-1],l=Sa[Sa.indexOf(a)-1]?.to??0;i.t=Math.min(1,i.t+r*(a.to-l)/a.seconds),s(i.t)},get wantsNewDay(){return i.t>=1&&i.held>E_},newDay(){i.t=.02,i.held=0,s(i.t)}}}function Jp(n){let{track:t,terrain:e}=n;function i(c,u={}){let d=t.slopeX(c),h=Math.hypot(d,1);return u.z=c,u.x=t.X(c),u.y=t.Y(c),u.sx=1/h,u.sz=-d/h,u.heading=Math.atan2(d,1),u.slopeY=t.slopeY(c),u}function s(c,u,d){return[c.x+c.sx*u,c.y+d,c.z+c.sz*u]}let o=[10,24,44,72,110,170,260,380,560,740];function r(c,u,d){let h=-.2;for(let p of o){let y=(e.naturalRaw(c+ds[0]*p,d+ds[1]*p,!1)-u-2.2)/p;y>h&&(h=y)}return h}function a(c){for(let u of e.near(c)){if(u.type!=="tunnel")continue;let[d,h]=e.tunnelSpan(u);if(c>d&&c<h)return Ft(0,13,Math.min(c-d,h-c))}return 0}function l(c){let u=c.ground.data,d=c.ground.albedo,h=c.z0,p=(g,y,m,f)=>{let x=Math.min(Hi-1.001,Math.max(0,m+er)),E=Math.min(ho-1.001,Math.max(0,(f-h)/nr)),S=Math.floor(x),T=Math.floor(E),_=x-S,v=E-T,M=(U,F)=>g[(F*Hi+U)*4+y],P=M(S,T)+(M(S+1,T)-M(S,T))*_,R=M(S,T+1)+(M(S+1,T+1)-M(S,T+1))*_;return P+(R-P)*v};return{height:(g,y)=>p(u,0,g,y),horizon:(g,y)=>p(d,3,g,y)}}return{lineAt:i,side:s,horizonTan:r,tunnelDepth:a,groundSampler:l,track:t,terrain:e,world:n}}var r0={cabGlow:[0,2.6,8],headlamp:[0,1.9,13.2]};var Ta=.65,a0=340,c0=1.25,jp=2.5,hr=[[-3.25,-.87],[-2.74,-.742],[-2.24,-.5],[-1.82,-.278],[-1.36,-.222],[-.45,-.214],[.45,-.214],[1.36,-.222],[1.82,-.278],[2.24,-.5],[2.74,-.742],[3.25,-.87]],T_=[.46,.34,.2,.1,.03,0,0,.03,.1,.2,.34,.46],w_=[.02,.075,.07,.035,.008,.006,.006,.008,.035,.07,.075,.02];function A_(n){for(let t=0;t<hr.length-1;t++){let[e,i]=hr[t],[s,o]=hr[t+1];if(n>=e&&n<=s)return i+(o-i)*(n-e)/(s-e)}return-.87}var wa=[[0,0],[.021,-.0012],[.0315,-.0052],[.0362,-.0135],[.0362,-.04],[.021,-.05],[.0095,-.059],[.0085,-.128],[.022,-.141],[.068,-.1495],[.07,-.159]];function Qp(n){let t=[];for(let e of[1,-1])for(let i=0;i<wa.length-1;i++){let s=[wa[i][0]*e,wa[i][1]],o=[wa[i+1][0]*e,wa[i+1][1]],r=i>=4&&i<=6?6:2;i<3?r=1:i===3&&(r=e===n?4:5);let a=o[0]-s[0],l=o[1]-s[1],c=Math.hypot(a,l)||1,u=-l/c,d=a/c;(u*e<0||Math.abs(u)<1e-6&&d<0)&&(u=-u,d=-d),i===0&&(d=Math.abs(d)),t.push({a:s,b:o,kind:r,na:[u,d],nb:[u,d],i,sign:e})}for(let e of t){if(e.i>2)continue;let i=t.find(a=>a.sign===e.sign&&a.i===e.i-1)??(e.i===0?{na:[0,1],nb:[0,1]}:null),s=t.find(a=>a.sign===e.sign&&a.i===e.i+1),o=(a,l)=>{let c=a[0]+l[0],u=a[1]+l[1],d=Math.hypot(c,u)||1;return[c/d,u/d]},r=[e.na[0],e.na[1]];e.na=e.i===0?[0,1]:o(r,i.flat??i.nb),e.nb=s&&e.i<2?o(r,s.na):r,e.flat=r}return t}function tm({ctx:n,helpers:t,materials:e}){let{scene:i,origin:s}=n,{track:o}=t,r=new Map,a=[];function l(){let A=new qe({aColor:3,aInfo:4}),b=Ul,I=Ul-.135;A.set("aColor",...ks(4010023)).set("aInfo",ut.SLEEPER,0,5,0);let H=(w,D,q)=>[[-w,q,-D],[w,q,-D],[w,q,D],[-w,q,D]];return A.hexa(H(1.28,.128,I),H(1.28,.128,b-.022),{top:!0,bottom:!0}),A.hexa(H(1.28,.128,b-.022),H(1.263,.106,b),{bottom:!0}),A.geometry()}function c(){let A=new qe({aColor:3,aInfo:4}),b=Ul;for(let I of[-uo,uo]){A.set("aColor",...ks(4861728)).set("aInfo",ut.RUST,0,0,0),A.cube(I,b+.0045,0,.34,.013,.19,{bottom:!0});for(let H of[-1,1]){A.cube(I+H*.087,b+.024,0,.045,.028,.085,{bottom:!0});for(let w of[-.055,.055])A.cylinder(I+H*.132,b+.008,w,.019,.017,.02,6,{smooth:!1}),A.cylinder(I+H*.132,b+.028,w,.01,.008,.016,5,{smooth:!1})}}return A.geometry()}let u=l(),d=c();function h(){let A=ts(u,e.builtInst,a0,{name:"sleepers"}),b=ts(d,e.builtInst,a0,{name:"rail-fittings"}),I=A.userData.data;return b.instanceMatrix=A.instanceMatrix,b.geometry.setAttribute("iData",I),b.userData.data=I,i.add(A,b),{timber:A,iron:b,data:I}}let p=()=>a.pop()??h();a.push(h());let g=Qp(1),y=Qp(-1);function m(A,b,I,H,w,D,q,k,V,X,Y,j,et,ot,at){A.p.push3(b,I,H),A.n.push3(w,D,q),A.u.push2(k,V),A.x.aTrack.push4(X,Y,j,et),A.x.aSide.push2(ot,at),A.count++}function*f(A){let b=A.z0,I=t.groundSampler(A),H=Math.round($e/c0)+1,w=o.sOfZ(b),D=Math.floor(w/65)*65,q=Math.floor(w/18.3)*18.3,k=[];for(let J=0;J<=10;J++){let Q=b+J/10*$e,st=t.terrain.lineStateAt(Q);k.push(st.bridge?t.horizonTan(o.X(Q),o.Y(Q),Q):I.horizon(0,Q))}let V=J=>{let Q=Math.min(9.999,Math.max(0,(J-b)/$e*10)),st=Math.floor(Q);return k[st]+(k[st+1]-k[st])*(Q-st)},X=new qe({aTrack:4,aSide:2}),Y=hr.length,j=X.size,et=Array.from({length:Y},()=>[0,0]);for(let J=0;J<H;J++){let Q=b+J*c0,st=t.lineAt(Q,{}),ct=o.sOfZ(Q),ht=Math.round(Q/c0),yt=V(Q),xt=t.tunnelDepth(Q);for(let rt=0;rt<Y;rt++){let K=hr[rt][0]+(Wt(ht,rt,71)-.5)*T_[rt],Mt=hr[rt][1]+(Wt(ht,rt,72)-.5)*w_[rt];et[rt][0]=K,et[rt][1]=Mt}for(let rt=0;rt<Y;rt++){let K=et[Math.max(0,rt-1)],Mt=et[Math.min(Y-1,rt+1)],gt=Mt[0]-K[0],St=Mt[1]-K[1],pt=Math.hypot(gt,St)||1,Et=-St/pt,tt=gt/pt,vt=et[rt][0],Z=et[rt][1];m(X,st.x+st.sx*vt,st.y+Z,Q-b+st.sz*vt,st.sx*Et,tt,st.sz*Et,ct-D,vt,0,yt,xt,vt,0,0)}}for(let J=0;J<H-1;J++)for(let Q=0;Q<Y-1;Q++){let st=j+J*Y+Q,ct=st+Y,ht=st+1,yt=ct+1;X.idx.push3(st,ct,ht),X.idx.push3(ht,ct,yt)}yield;let ot=Math.round($e/jp)+1,at=[];for(let J=0;J<ot;J++){let Q=b+J*jp,st=t.lineAt(Q,{});at.push({f:st,s:o.sOfZ(Q)-q,horizon:V(Q),tunnel:t.tunnelDepth(Q)})}for(let[J,Q]of[[-uo,g],[uo,y]]){for(let st of Q){let ct=X.size,ht=st.i*.03;for(let rt=0;rt<ot;rt++){let{f:K,s:Mt,horizon:gt,tunnel:St}=at[rt];for(let pt=0;pt<2;pt++){let Et=pt?st.b:st.a,tt=pt?st.nb:st.na,vt=J+Et[0];m(X,K.x+K.sx*vt,K.y+Et[1],K.z-b+K.sz*vt,K.sx*tt[0],tt[1],K.sz*tt[0],Mt,ht+pt*.03,st.kind,gt,St,vt,K.sx*Et[0],K.sz*Et[0])}}let yt=X.idx.length;X.orientedTri(ct,ct+2,ct+1);let xt=X.idx.a[yt+1]!==ct+2;X.idx.length=yt;for(let rt=0;rt<ot-1;rt++){let K=ct+rt*2,Mt=K+2;xt?(X.idx.push3(K,K+1,Mt),X.idx.push3(K+1,Mt+1,Mt)):(X.idx.push3(K,Mt,K+1),X.idx.push3(K+1,Mt,Mt+1))}}yield}let dt=o.sOfZ(b+$e);for(let J=Math.ceil(w/18.3);J*18.3<dt;J++){let Q=o.zOfS(J*18.3),st=t.lineAt(Q,{}),ct=V(Q),ht=t.tunnelDepth(Q),yt=new oe().makeRotationY(st.heading);yt.setPosition(st.x,st.y,Q-b),X.push(yt);for(let xt of[-uo,uo])for(let rt of[-1,1]){X.set("aTrack",3,ct,ht,xt).set("aSide",0,0);let K=xt+rt*.0185;X.cube(K,-.0945,0,.017,.07,.46);for(let Mt of[-.165,-.062,.062,.165])X.cube(xt+rt*.033,-.094,Mt,.016,.03,.03)}X.pop()}return yield,X.geometry()}let x=new oe,E=new Ye,S=new Cn(0,0,0,"YXZ"),T=new nt,_=new nt(1,1,1),v={};function M(A,b){let I=A.z0,H=t.groundSampler(A),w=o.sOfZ(I),D=o.sOfZ(I+$e),q=0,k=0,V=!1,X=-1,Y=b.data.array;for(let j=Math.ceil(w/Ta);j*Ta<D&&q<a0;j++){let et=o.zOfS(j*Ta),ot=t.lineAt(et,v),at=Math.floor((et-I)/20);at!==X&&(X=at,V=t.terrain.lineStateAt(et).bridge,k=V?t.horizonTan(ot.x,ot.y,et):H.horizon(0,et));let dt=Wt(j,81),J=Wt(j,82),Q=Wt(j,83);S.set(-Math.atan(ot.slopeY),ot.heading+(dt-.5)*.034,(J-.5)*.006),E.setFromEuler(S),T.set(ot.x,ot.y+(Q-.5)*.008,et-I),x.compose(T,E,_),x.toArray(b.timber.instanceMatrix.array,q*16),Y[q*4]=Wt(j,84),Y[q*4+1]=k,Y[q*4+2]=t.tunnelDepth(et),Y[q*4+3]=dt,q++}b.timber.count=q,b.iron.count=q,b.timber.instanceMatrix.needsUpdate=!0,b.data.needsUpdate=!0,b.timber.computeBoundingSphere(),b.iron.boundingSphere=b.timber.boundingSphere.clone(),s.anchor(b.timber,I),s.anchor(b.iron,I)}function*P(A){let b=r.get(A.index),I=yield*f(b.data);yield;let H=new ae(I,e.track);H.name="trackway",H.receiveShadow=!0,H.castShadow=!1,H.matrixAutoUpdate=!1,s.anchor(H,A.z0),i.add(H),b.mesh=H,yield,b.slot=p(),M(b.data,b.slot),b.slot.timber.visible=b.slot.iron.visible=!1,b.data=null}let R=2,U=34,F=150;function W(){let A=new qe({aColor:3,aInfo:4});A.set("aColor",...ks(8550250)).set("aInfo",ut.STONE,0,0,0);let b=[[1.05,.05,.1],[-.9,-.05,-.12],[.12,.66,-.08],[-.05,-.6,.05],[.1,.08,.86],[-.14,-.02,-.98]],I=[[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]];for(let[H,w,D]of I){let q=new nt().fromArray(b[w]).sub(new nt().fromArray(b[H])),k=new nt().fromArray(b[D]).sub(new nt().fromArray(b[H])),V=q.cross(k).normalize(),X=[0,1,2].map(Y=>b[H][Y]+b[w][Y]+b[D][Y]);V.x*X[0]+V.y*X[1]+V.z*X[2]<0&&V.negate(),A.poly([b[H],b[w],b[D]],[V.x,V.y,V.z],[[b[H][0]*.05,b[H][2]*.05],[b[w][0]*.05,b[w][2]*.05],[b[D][0]*.05,b[D][1]*.05]])}return A.geometry()}let O=ts(W(),e.builtInst,U*F,{name:"ballast-stones"}),z=O.userData.data;O.frustumCulled=!1,O.visible=!1,i.add(O);let L=new Int32Array(U).fill(-2147483648),C=null;function B(A,b,I){let H=O.instanceMatrix.array,w=A*F,D=b*R,q=o.zOfS(D+R*.5),k=t.tunnelDepth(q),V=t.terrain.lineStateAt(q),X=t.lineAt(o.zOfS(D),{}),Y=t.lineAt(o.zOfS(D+R),{}),j=t.horizonTan(X.x,X.y,X.z);for(let et=0;et<F;et++){let ot=Mt=>Wt(b,et,Mt),at=ot(1),dt=et<F*.27,J,Q=D+at*R;dt?(Q=(Math.floor(Q/Ta)+.5+(ot(2)-.5)*.46)*Ta,J=(ot(3)-.5)*2.6):J=(ot(4)<.5?-1:1)*(1.33+Math.pow(ot(3),1.15)*(V.bridge?1.6:1.95));let st=(Q-D)/R,ct=X.x+(Y.x-X.x)*st,ht=X.y+(Y.y-X.y)*st,yt=X.z+(Y.z-X.z)*st,xt=.017+ot(5)*ot(5)*.034,rt=A_(J),K=Math.max(rt,Math.abs(J)>2.8?-.79:-9)+xt*(dt?.1:.28);S.set((ot(6)-.5)*1.1,ot(7)*Math.PI*2,(ot(8)-.5)*1.1),E.setFromEuler(S),T.set(ct+X.sx*J,ht+K,yt+X.sz*J-I),_.set(xt*(.8+ot(9)*.5),xt*(.62+ot(10)*.5),xt*(.8+ot(11)*.5)),x.compose(T,E,_),x.toArray(H,(w+et)*16),z.array[(w+et)*4]=ot(12),z.array[(w+et)*4+1]=j,z.array[(w+et)*4+2]=k,z.array[(w+et)*4+3]=ot(13)}_.set(1,1,1)}function N(A){let b=A.cameraTrue,I=t.lineAt(b.z,v),H=Math.abs(b.x-I.x),w=b.y-I.y;if(H>26||w>14||w<-4||A.interior){O.visible=!1;return}O.visible=!0;let D=A.camera.matrixWorld.elements[10]<0?1:-1,k=Math.floor((o.sOfZ(b.z)+D*18)/R)-(U>>1),V=Math.round(b.z/256)*256;C!==V&&(C=V,L.fill(-2147483648),s.anchor(O,V));let X=0;for(let Y=k;Y<k+U&&X<(A.jumped||A.dt===0?U:5);Y++){let j=(Y%U+U)%U;L[j]!==Y&&(L[j]=Y,B(j,Y,V),O.instanceMatrix.addUpdateRange(j*F*16,F*16),z.addUpdateRange(j*F*4,F*4),X++)}X&&(O.instanceMatrix.needsUpdate=!0,z.needsUpdate=!0),O.count=U*F}return{add(A){return r.set(A.index,{data:{index:A.index,z0:A.z0,ground:A.ground},mesh:null,slot:null,z0:A.z0}),P(A)},remove(A){let b=r.get(A);if(b){if(b.mesh&&(s.release(b.mesh),i.remove(b.mesh),b.mesh.geometry.dispose(),b.mesh.dispose?.()),b.slot){for(let I of[b.slot.timber,b.slot.iron])I.count=0,I.visible=!1,s.release(I);a.push(b.slot)}r.delete(A)}},update(A){let b=A.cameraTrue;for(let I of r.values()){let H=Math.max(I.z0-b.z,b.z-I.z0-$e,0),w=Math.abs(b.x-o.X(I.z0+100)),D=Math.hypot(H,Math.max(0,w-12));I.mesh&&(I.mesh.castShadow=D<170,I.mesh.visible=D<2300),I.slot&&(I.slot.timber.visible=D<400,I.slot.iron.visible=D<95,I.slot.timber.castShadow=D<60)}N(A)},warmup(A){let b=a[a.length-1];for(let I of[b?.timber,b?.iron,O])I&&(A?(I.userData.warmCount=I.count,I.count=Math.max(1,I.count)):I.count=I.userData.warmCount??0)}}}var je=-.8,He=-1.12;function su(n,t,e,i,s){let{track:o,terrain:r}=n,a=new Map;function l(M){let P=Math.round(M*200),R=a.get(P);if(!R){let U=o.zOfS(M);R=n.lineAt(U,{}),a.set(P,R)}return R}function c(M,P,R){let U=l(M);return[U.x+U.sx*P,U.y+R,U.z-t+U.sz*P]}let u=(M,P,R=0)=>{let U=l(M),F=Math.hypot(1,R);return[U.sx*P/F,R/F,U.sz*P/F]},d=(M,P,R=0)=>{let U=l(M),F=Math.hypot(1,R);return[-U.sz*P/F,R/F,U.sx*P/F]};function h(M,P){let R=l(M);return r.height(R.x+R.sx*P,R.z+R.sz*P)-R.y}let p=12,g=[],y=[],m=[];for(let M=0;M<=p;M++){let P=i+(s-i)*M/p,R=l(P),U=Math.min(h(P,0),-6);g.push(n.horizonTan(R.x,R.y,R.z)),y.push(n.horizonTan(R.x,R.y+U,R.z)),m.push(U)}function f(M,P){let R=Math.min(p-.001,Math.max(0,(M-i)/(s-i)*p)),U=Math.floor(R),F=R-U,W=g[U]+(g[U+1]-g[U])*F,O=y[U]+(y[U+1]-y[U])*F,z=m[U]+(m[U+1]-m[U])*F,L=Math.min(1,Math.max(0,P/z));return W+(O-W)*L}let x=()=>new qe({aStone:4,aWall:3});function E(M,P,{ledge:R=He,base:U=-200,ao:F=1,soot:W=0,part:O=0}={}){return{aStone:[Math.max(0,R-P),Math.max(0,P-U),F,W],aWall:[e,f(M,P),O]}}function S(M,P,R,U={},F=null){let W=P.map(([L,C,B])=>c(L,C,B)),O=P.map(([L,,C],B)=>E(L,C,Array.isArray(U)?U[B]:U)),z=F??P.map(([L,C,B],N)=>{let A=Array.isArray(R[0])?R[N]:R;if(Math.abs(A[1])>.72)return[L-i,C];let b=l(L);return[Math.abs(A[0]*b.sx+A[2]*b.sz)>.7?L-i:C+(L-i)*.001,B]});M.quad(W[0],W[1],W[2],W[3],R,z,O)}function T(M,P,R,U,F,W,O={},z=null){let L=Math.max(1,Math.ceil((R-P)/U)),C=W.reduce((A,b)=>A+b[0],0)/W.length,B=W.reduce((A,b)=>A+b[1],0)/W.length,N=0;for(let A=0;A<W.length-1;A++){let[b,I]=W[A],[H,w]=W[A+1],D=Math.hypot(H-b,w-I),q=w-I,k=-(H-b),V=Math.hypot(q,k)||1;q/=V,k/=V,q*((b+H)/2-C)+k*((I+w)/2-B)<0&&(q=-q,k=-k);let X={...O,part:z?z[A]:O.part};for(let Y=0;Y<L;Y++){let j=P+(R-P)*Y/L,et=P+(R-P)*(Y+1)/L,ot=l(j),at=l(et),dt=[ot.sx*q*F,k,ot.sz*q*F],J=[at.sx*q*F,k,at.sz*q*F],Q=Math.abs(k)>.72,st=Q?b*F:I,ct=Q?H*F:w;S(M,[[j,b*F,I],[et,b*F,I],[et,H*F,w],[j,H*F,w]],[dt,J,J,dt],X,[[j-i,st],[et-i,st],[et-i,ct],[j-i,ct]])}N+=D}return N}function _(M,P,R,U,F,W={}){let O=U.map(([L,C])=>c(P,L*R,C)),z=U.map(([,L])=>E(P,L,W));M.poly(O,d(P,F),U.map(([L,C])=>[L,C]),z)}function v(M,P,R,U={},F={}){let W=P,O=R,z=[[W.s0,W.d0,W.y],[W.s1,W.d0,W.y],[W.s1,W.d1,W.y],[W.s0,W.d1,W.y]],L=[[O.s0,O.d0,O.y],[O.s1,O.d0,O.y],[O.s1,O.d1,O.y],[O.s0,O.d1,O.y]],C=(W.s0+W.s1)/2,B=Math.sign(W.d1-W.d0)||1,N=Math.max(.01,W.y-O.y);F.top||S(M,[z[0],z[1],z[2],z[3]],[0,1,0],{...U,part:F.topPart??U.part}),F.bottom||S(M,[L[0],L[1],L[2],L[3]],[0,-1,0],{...U,ao:(U.ao??1)*.6}),F.d0||S(M,[L[0],L[1],z[1],z[0]],u(C,-B,Math.abs(O.d0-W.d0)/N),U),F.d1||S(M,[L[3],L[2],z[2],z[3]],u(C,B,Math.abs(O.d1-W.d1)/N),U),F.s0||S(M,[L[0],L[3],z[3],z[0]],d(W.s0,-1,Math.abs(O.s0-W.s0)/N),F.sOpts??U),F.s1||S(M,[L[1],L[2],z[2],z[1]],d(W.s1,1,Math.abs(O.s1-W.s1)/N),F.sOpts??U)}return{frame:l,P:c,side:u,along:d,ground:h,horizon:f,makeWriter:x,data:E,face:S,sweep:T,cap:_,block:v,s0:i,s1:s,zRef:t,warmth:e}}function ou(n,t,e,i,s,o){let r=s+.07,a=[[s-.05,He],[s+.2,He+.06],[s+.28,He+.15],[s+.28,je-.02],[s+.06,je+.02]],l=[[s-.28,je-.01],[s-.28,.18],[s-.36,.18],[s-.36,.27],[s-.14,.37],[s+.14,.27],[s+.14,.18],[r,.18],[r,je-.01]];for(let c of[-1,1]){n.sweep(t,e,i,o,c,a,{ledge:je,part:2}),n.sweep(t,e,i,o,c,l,{ledge:.18},[0,2,2,2,2,2,2,0]);for(let[u,d]of[[e,-1],[i,1]])n.cap(t,u,c,l,d,{ledge:.18,part:0}),n.cap(t,u,c,a,d,{ledge:je,part:2})}}function fr(n,t,e,i,s,o){let r=Math.max(1,Math.ceil((i-e)/o)),a=s-.26;for(let l=0;l<r;l++){let c=e+(i-e)*l/r,u=e+(i-e)*(l+1)/r;n.face(t,[[c,-a,je],[u,-a,je],[u,a,je],[c,a,je]],[0,1,0],{part:3,ledge:0,ao:.85})}}function Aa(n,t,e,i,s=1,o=.82){let r=s/2,a=(l,c)=>({s0:e-r-l,s1:e+r+l,d0:i-r-l,d1:i+r+l,y:c});n.block(t,a(0,o),a(0,je-.9),{ledge:o,part:0}),n.block(t,a(.11,o+.18),a(.11,o),{ledge:o+.2,part:2}),n.block(t,a(-r+.06,o+.52),a(.06,o+.18),{ledge:o+.5,part:2},{bottom:!0})}function ru(n,t,{sa:e,sb:i,halfWidth:s,crown:o,rise:r,halfSpan:a,ring:l,base:c,segments:u=28,voussoir:d=.56,seed:h=1,rand:p}){let g=(e+i)/2,y=(a*a+r*r)/(2*r),m=o-y,f=o-r,x=Math.asin(Math.min(1,a/y)),E=(M,P=y)=>[g+P*Math.sin(M),m+P*Math.cos(M)],S=[];for(let M=0;M<=u;M++)S.push(E(-x+2*x*M/u));let T=[[e,f],...S.map(([M,P])=>[M,P]),[i,f]];for(let M of[-1,1]){let P=s*M;for(let R=0;R<T.length-1;R++){let[U,F]=T[R],[W,O]=T[R+1];W-U<1e-4||n.face(t,[[U,P,F],[W,P,O],[W,P,He],[U,P,He]],[n.side(U,M),n.side(W,M),n.side(W,M),n.side(U,M)],{base:c(U),ledge:He})}}let _=0;for(let M=0;M<u;M++){let P=-x+2*x*M/u,R=-x+2*x*(M+1)/u,[U,F]=E(P),[W,O]=E(R),z=y*(R-P),L=(B,N)=>{let A=n.frame(N),b=-Math.sin(B);return[-A.sz*b,-Math.cos(B),A.sx*b]},C=[-s,-s*.62,s*.62,s];for(let B=0;B<3;B++){let N=b=>Math.abs(b)>=s-.01?.84:.6,A=(b,I,H)=>({base:c(H),ledge:o-.4,ao:N(b)});n.face(t,[[U,C[B],F],[W,C[B],O],[W,C[B+1],O],[U,C[B+1],F]],[L(P,U),L(R,W),L(R,W),L(P,U)],[A(C[B],F,U),A(C[B],O,W),A(C[B+1],O,W),A(C[B+1],F,U)],[[C[B],_],[C[B],_+z],[C[B+1],_+z],[C[B+1],_]])}_+=z}let v=Math.max(7,Math.round(2*x*(y+l*.5)/d));v%2===0&&v++;for(let M of[-1,1])for(let P=0;P<v;P++){let R=P===(v-1)/2,U=.012/y,F=-x+2*x*P/v+U,W=-x+2*x*(P+1)/v-U,O=y-(R?.05:0),z=y+l+(R?.2:(p(P,h)-.5)*.045),L=(R?.19:.1)+p(P,h+3)*.03,C=E(F,O),B=E(W,O),N=E(W,z),A=E(F,z),b=(s+L)*M,I=(s-.02)*M,H=.9+p(P,h+7)*.2,w={base:c(g),ledge:He,part:1,ao:H},D=p(P,h+11)*40,q=V=>V.map(([X,Y])=>[X-n.s0+D,Y+D*.37]);n.face(t,[[C[0],b,C[1]],[B[0],b,B[1]],[N[0],b,N[1]],[A[0],b,A[1]]],n.side(g,M),w,q([C,B,N,A]));let k=[[A,N,[Math.sin((F+W)/2),Math.cos((F+W)/2)]],[C,A,[-Math.cos(F),Math.sin(F)]],[B,N,[Math.cos(W),-Math.sin(W)]],[C,B,[-Math.sin((F+W)/2),-Math.cos((F+W)/2)]]];for(let[V,X,[Y,j]]of k){let et=n.frame(g);n.face(t,[[V[0],I,V[1]],[X[0],I,X[1]],[X[0],b,X[1]],[V[0],b,V[1]]],[-et.sz*Y,j,et.sx*Y],w,[[0,D],[.5,D],[.5,D+.1],[0,D+.1]])}}return{spring:f,radius:y}}var qn=3.55,em=-2.55,nm=3.5,R_=21.4,C_=.94,I_=1/25,P_=1/27;function*im({helpers:n,materials:t},e,i){let{track:s,terrain:o}=n,[r,a]=o.bridgeSpan(e),l=o.features(e),c=s.sOfZ(r),u=s.sOfZ(a),d=Math.round((r+a)/2),h=.2+Wt(e.seed,3)*.55,p=su(n,d,h,c-4,u+4),g=(O,z)=>Wt(O,z,e.seed&65535),y=Math.max(3,Math.round((u-c)/R_)),m=(u-c)/y,f=(m-nm)/2,x=em-f,E=O=>nm/2+Math.max(0,x-O)*I_,S=O=>qn+Math.max(0,x-O)*P_,T=O=>Math.min(-5,p.ground(O,0));yield;let _=p.makeWriter(),v=0,M=()=>{_.size&&(i(_.geometry(),t.masonry,d,{cast:!0,name:`viaduct-${v++}`}),_=p.makeWriter())};for(let O=0;O<=y;O++){if(F(O),yield,O<y){let z=c+O*m;ru(p,_,{sa:z,sb:z+m,halfWidth:qn,crown:em,rise:f,halfSpan:f,ring:C_,base:T,segments:28,voussoir:.58,seed:O*17+5,rand:g}),U(z,z+m),yield}(O%3===2||O===y)&&(M(),yield)}let P=c-3.4,R=u-c+6.8;for(let O=0;O<4;O++)ou(p,_,P+R*O/4,P+R*(O+1)/4,qn,3.2),O%2===1&&M(),yield;fr(p,_,c-3.4,u+3.4,qn,6),W(c,-1),W(u,1);for(let[O,z]of[[c,-1],[u,1]])for(let L of[-1,1])Aa(p,_,O+z*3.9,L*(qn-.1),1.05,.78);M();function U(O,z){let C=Math.floor((z-O)/.92);for(let B=0;B<C;B++){let N=O+(B+.5)*((z-O)/C);if(!(N-O<1.5||z-N<1.5))for(let A of[-1,1])p.block(_,{s0:N-.15,s1:N+.15,d0:A*(qn-.02),d1:A*(qn+.23),y:He+.05},{s0:N-.15,s1:N+.15,d0:A*(qn-.02),d1:A*(qn+.08),y:He-.24},{ledge:He,part:2,base:-200,ao:.92},{top:!0})}}function F(O){let z=c+O*m,L=O%5===2,C=g(O,41)<.3?.3+g(O,42)*.35:g(O,43)*.16,B=.86+g(O,44)*.28,N=p.ground(z,0),A=N,b=Math.min(N,x-1);for(let ot of[-1,1])for(let at of[-1,1]){let dt=p.ground(z+ot*(E(b)+.4),at*(S(b)+.4));N=Math.min(N,dt),A=Math.max(A,dt)}let I=Math.min(N-2.2,x-2.5),H=Math.min(-5,A),w=(ot,at=0)=>({s0:z-E(ot)-at,s1:z+E(ot)+at,d0:-S(ot)-at,d1:S(ot)+at,y:ot}),D=x-.46;p.block(_,w(D),w(I),{ledge:D,base:H,ao:.97*B,soot:C},{top:!0,bottom:!0,sOpts:{ledge:D,base:H,ao:.76*B,soot:C}}),p.block(_,w(x+.04,.2),w(D,.2),{ledge:x,base:H,part:2}),p.block(_,w(D,.2),w(D-.24,.02),{ledge:D,base:H,part:2,ao:.8},{top:!0,bottom:!0}),p.block(_,w(He),w(x+.04),{ledge:He,base:H,ao:.98*B,soot:C*.6},{top:!0,bottom:!0,s0:!0,s1:!0});let q=L?4.5:1.55,k=L?1.05:.3;for(let ot of[-1,1]){let at=(J,Q,st=q)=>({s0:z-st/2-Q*.3,s1:z+st/2+Q*.3,d0:ot*(S(J)-.05),d1:ot*(S(J)+k+Q),y:J});if(p.block(_,at(D-.2,0),at(I,L?1.15:.45),{ledge:D,base:H,ao:1.04*B,soot:C*.5},{top:!0,bottom:!0}),L){let J=I+(D-I)*.55,Q=(st,ct)=>({s0:z-q/2-.55-ct*.3,s1:z+q/2+.55+ct*.3,d0:ot*(S(st)-.05),d1:ot*(S(st)+k+.65+ct),y:st});p.block(_,Q(J,0),Q(I,1.1),{ledge:J,base:H,ao:.98*B,soot:C*.4},{top:!0,bottom:!0}),p.block(_,at(J+.75,.04),Q(J,.05),{ledge:J+.8,base:H,part:2},{bottom:!0})}let dt=L?je-.1:He;if(p.block(_,at(dt,0),at(x+.04,0),{ledge:He,base:H,ao:1.02*B,soot:C*.5},{top:!L,bottom:!0}),L){let J=(Q,st,ct)=>({s0:z-q/2-Q,s1:z+q/2+Q,d0:ot*(qn-.1),d1:ot*(qn+ct+Q),y:st});p.block(_,J(.2,je+.1,k),J(0,je-.3,k),{ledge:je,base:H,part:2}),p.block(_,J(0,.86,k),J(0,je+.1,k),{ledge:.86,base:H,ao:B},{bottom:!0,top:!0}),p.block(_,J(.18,1.12,k),J(.18,.86,k),{ledge:1.12,base:H,part:2})}}let V=Math.min(A+.75,x-3.2);if(V>I+1){let ot=1.45+(L?.8:0),at=(dt,J)=>({s0:z-E(dt)-J,s1:z+E(dt)+J,d0:-S(dt)-J-.35,d1:S(dt)+J+.35,y:dt});p.block(_,at(V,ot),at(I,ot+.35),{ledge:V,base:H,part:0,ao:.82,soot:.4},{top:!1,bottom:!0})}let X=Math.min(A+2.3,x-1.8);if(X>I+1){let ot=.68+(L?.7:0),at=(dt,J)=>({s0:z-E(dt)-J,s1:z+E(dt)+J,d0:-S(dt)-J-.2,d1:S(dt)+J+.2,y:dt});p.block(_,at(X,ot),at(I,ot+.15),{ledge:X,base:H,part:0},{top:!0,bottom:!0}),p.block(_,at(X+.38,.12),at(X,ot+.12),{ledge:X+.4,base:H,part:2},{bottom:!0})}let Y=p.frame(z),j=o.valleyRiverZ(e,l,Y.x),et=l.level-Y.y;if(Math.abs(Y.z-j)<19&&A<et+1.6){let ot=et+2.4;for(let at of[-1,1]){let dt=S(ot)+.3,J=S(I)+.5,Q=E(ot)+.25,st=E(I)+.4,ct=[z,at*(dt+2.6),ot],ht=[z,at*(J+3.1),I];for(let yt of[-1,1]){let xt=[[z+yt*st,at*J,I],ht,ct,[z+yt*Q,at*dt,ot]],rt=p.along(z,yt),K=p.side(z,at),Mt=[(rt[0]+K[0])*.707,0,(rt[2]+K[2])*.707];p.face(_,xt,Mt,{ledge:ot,base:H,ao:.95}),p.face(_,[[z+yt*Q,at*dt,ot],ct,[z,at*(dt-.4),ot+1.3],[z+yt*.05,at*(dt-.4),ot+1.3]],[Mt[0]*.6,.8,Mt[2]*.6],{ledge:ot+1.3,base:H,part:2})}}}}function W(O,z){let L=O-z*1.4,C=O+z*3.2,B=Math.min(L,C),N=Math.max(L,C),A=10.5,b=Math.min(p.ground(L,-A),p.ground(L,A),p.ground(L,0),p.ground(L-z*2,0))-2.5,I=D=>Math.max(b+1.5,Math.min(-3.4,p.ground(L,D*A)+.9)),H=[[-A,b],[-A,I(-1)],[-qn-.5,He-.04],[qn+.5,He-.04],[A,I(1)],[A,b]];((D,q)=>{for(let k=0;k<H.length-1;k++){let[V,X]=H[k],[Y,j]=H[k+1];Math.abs(Y-V)<.01||p.face(_,[[D,V,b],[D,Y,b],[D,Y,j],[D,V,X]],q,{ledge:He,base:b+2.5})}})(L,p.along(L,-z));for(let D=0;D<H.length-1;D++){let[q,k]=H[D],[V,X]=H[D+1],Y=-(X-k),j=V-q,et=Math.hypot(Y,j);Y/=et,j/=et;let ot=p.side((B+N)/2,1),at=j>.5&&j<.99;p.face(_,[[B,q,k],[N,q,k],[N,V,X],[B,V,X]],[ot[0]*Y,j,ot[2]*Y],at?{ledge:90,base:b+2.5,part:4,ao:.95}:{ledge:He,base:b+2.5,part:0},at?[[0,q],[N-B,q],[N-B,V],[0,V]]:null)}for(let D of[-1,1]){let q=[D*(qn+.5),He+.02],k=[D*A,I(D)+.08],V=L-z*.18,X=L+z*.55;p.face(_,[[V,q[0],q[1]+.16],[X,q[0],q[1]+.16],[X,k[0],k[1]+.16],[V,k[0],k[1]+.16]],[0,1,0],{part:2,ledge:q[1]}),p.face(_,[[X,q[0],q[1]-.14],[X,k[0],k[1]-.14],[X,k[0],k[1]+.16],[X,q[0],q[1]+.16]],p.along(X,z),{part:2,ledge:q[1]+.2}),p.face(_,[[V,q[0],q[1]-.14],[V,k[0],k[1]-.14],[V,k[0],k[1]+.16],[V,q[0],q[1]+.16]],p.along(V,-z),{part:2,ledge:q[1]+.2})}}}function*sm({helpers:n,materials:t},e,i){let{track:s,terrain:o}=n,[r,a]=o.bridgeSpan(e),l=o.features(e),c=s.sOfZ(r)-.6,u=s.sOfZ(a)+.6,d=Math.round((r+a)/2),h=Wt(e.index,77)<.55,p=su(n,d,h?.55+Wt(e.seed,5)*.4:.3,c-4,u+4),g=(W,O)=>Wt(W,O,e.seed&65535),y=W=>l.level-p.frame(W).y,m=p.makeWriter();yield;function f(W,O,z,L,{noses:C=!0}={}){let B=Math.min(p.ground(W,-z),p.ground(W,z),p.ground(W,0))-1.2,N=Math.min(B,y(W)-2.2),A=y(W),b=(H,w)=>({s0:W-O/2-w,s1:W+O/2+w,d0:-z-w*.4,d1:z+w*.4,y:H});if(p.block(m,b(L,0),b(N,.28),{ledge:L,base:A-.2},{bottom:!0,top:!0}),p.block(m,b(L+.08,.16),b(L-.24,.16),{ledge:L+.1,base:A-.2,part:2}),!C)return;let I=Math.min(L-.35,A+1.35);for(let H of[-1,1]){let w=(D,q)=>[W,H*(z+2.1+q),D];for(let D of[-1,1]){let q=O/2+.06,k=[[W+D*(q+.24),H*z,N],w(N,.35),w(I,0),[W+D*q,H*z,I]],V=p.along(W,D),X=p.side(W,H),Y=[V[0]*.8+X[0]*.6,0,V[2]*.8+X[2]*.6];p.face(m,k,Y,{ledge:I,base:A-.25}),p.face(m,[[W+D*q,H*z,I],w(I,0),[W,H*z,I+.95],[W+D*.04,H*z,I+.95]],[Y[0]*.65,.76,Y[2]*.65],{ledge:I+1,base:A-.25,part:2})}}}function x(W,O,z){let L=W-O*1.2,C=W+O*2.6,B=Math.min(p.ground(L,0),p.ground(L,-9),p.ground(L,9),y(W))-1.6;p.block(m,{s0:Math.min(L,C),s1:Math.max(L,C),d0:-z-.15,d1:z+.15,y:He-.02},{s0:Math.min(L,C),s1:Math.max(L,C),d0:-z-.45,d1:z+.45,y:B},{ledge:He,base:y(W)-.2},{bottom:!0,top:!0});for(let N of[-1,1]){let b=[C-O*1.4,N*(z+.1)],I=[C-O*4.4,N*(z+6.5)],H=He+.05,w=Math.max(y(W)+.8,p.ground(I[0],I[1])+.35),D=.7,q=(V,X,Y)=>p.face(m,V,X,Y),k=p.along(b[0],-O);q([[b[0],b[1],B],[I[0],I[1],B],[I[0],I[1],w],[b[0],b[1],H]],k,{ledge:H,base:y(W)-.2}),q([[b[0]+O*D,b[1],B],[I[0]+O*D,I[1],B],[I[0]+O*D,I[1],w],[b[0]+O*D,b[1],H]],p.along(b[0],O),{ledge:H}),q([[b[0]-O*.12,b[1],H+.2],[I[0]-O*.12,I[1],w+.2],[I[0]+O*(D+.12),I[1],w+.2],[b[0]+O*(D+.12),b[1],H+.2]],[0,1,0],{part:2,ledge:H+.2}),q([[b[0]-O*.12,b[1],H-.1],[I[0]-O*.12,I[1],w-.1],[I[0]-O*.12,I[1],w+.2],[b[0]-O*.12,b[1],H+.2]],k,{part:2,ledge:H+.3}),q([[I[0],I[1],B],[I[0]+O*D,I[1],B],[I[0]+O*D,I[1],w+.2],[I[0],I[1],w+.2]],p.side(I[0],N),{ledge:w})}}let E=u-c;if(h){let O=Math.max(2,Math.round(E/15.5)),z=E/O,L=2,C=(z-L)/2,B=-1.68,N=0;for(let A=0;A<O;A++)N=Math.max(N,Math.min(C*.55,B-y(c+(A+.5)*z)-.45));N=Math.max(1.4,N);for(let A=0;A<O;A++)ru(p,m,{sa:c+A*z,sb:c+(A+1)*z,halfWidth:3.55,crown:B,rise:N,halfSpan:C,ring:.55,base:b=>y(b)-.2,segments:18,voussoir:.44,seed:A*13+2,rand:g}),yield;for(let A=1;A<O;A++){f(c+A*z,L,3.55,B-N);for(let b of[-1,1]){let I=c+A*z,H=(w,D)=>({s0:I-.75-w,s1:I+.75+w,d0:b*(3.55-.05),d1:b*(3.55+.3+w),y:D});p.block(m,H(0,.3),H(0,B-N),{ledge:He,base:y(I)-.2},{bottom:!0}),p.block(m,H(.12,.5),H(.12,.3),{ledge:.5,part:2})}}ou(p,m,c-2.6,u+2.6,3.55,2.6),fr(p,m,c-2.6,u+2.6,3.55,5),x(c,-1,3.55),x(u,1,3.55);for(let[A,b]of[[c,-1],[u,1]])for(let I of[-1,1])Aa(p,m,A+b*3.1,I*(3.55-.1),.95,.75);yield,i(m.geometry(),t.masonry,d,{cast:!0,name:"stone-river-bridge"});return}let S=Math.max(2,Math.round(E/19)),T=E/S,_=3.62,v=-2.35;for(let W=1;W<S;W++)f(c+W*T,2.4,3.95,v-.12);x(c,-1,3.8),x(u,1,3.8);for(let[W,O]of[[c,-1],[u,1]])for(let z of[-1,1])Aa(p,m,W+O*1.9,z*4.05,1.05,1.05);fr(p,m,c-2.4,c,3.55,3),fr(p,m,u,u+2.4,3.55,3),yield,i(m.geometry(),t.masonry,d,{cast:!0,name:"girder-piers"});let M=ke(),P=p.frame((c+u)/2);Xn(M,n.horizonTan(P.x,P.y,P.z));let R=Wt(e.seed,9)<.5?7223852:4148554,U=(W,O,z,L,C,B,N=C,A=B)=>M.hexa([p.P(W,z,C),p.P(O,z,N),p.P(O,L,N),p.P(W,L,C)],[p.P(W,z,B),p.P(O,z,A),p.P(O,L,A),p.P(W,L,B)]),F=-2.28;for(let W=0;W<S;W++){let O=c+W*T+.18,z=c+(W+1)*T-.18,L=B=>.36+.62*Math.sin(Math.PI*Math.min(1,Math.max(0,B*1.15-.075))),C=16;for(let B of[-1,1]){let N=B*_;for(let A=0;A<C;A++){let b=A/C,I=(A+1)/C,H=O+(z-O)*b,w=O+(z-O)*I;mt(M,ut.IRON,R),U(H,w,N-.035,N+.035,F,L(b),F,L(I)),U(H,w,N-.24,N+.24,L(b)-.03,L(b)+.07,L(I)-.03,L(I)+.07),U(H,w,N-.24,N+.24,F-.1,F+.02),mt(M,ut.RUST,5911590);for(let D=0;D<7;D++){let q=(D+.5)/7,k=H+(w-H)*q,V=L(b+(I-b)*q);for(let X of[V-.13,F+.13])M.cube(...p.P(k,N+B*.048,X),.05,.05,.05,{side0:!0})}}for(let A=0;A<=C;A++){let b=A/C,I=O+(z-O)*b;mt(M,ut.IRON,R),U(I-.045,I+.045,N+B*.03,N+B*.21,F,L(b)-.02),U(I-.045,I+.045,N-B*.2,N-B*.03,F,L(b)-.02),mt(M,ut.RUST,5911590);for(let H=F+.35;H<L(b)-.25;H+=.21)M.cube(...p.P(I,N+B*.222,H),.04,.045,.045)}mt(M,ut.IRON,2302751);for(let A of[O+.25,z-.25])U(A-.3,A+.3,N-.3,N+.3,v-.02,F-.1);yield}for(let B=O+.4;B<z;B+=2.4){mt(M,ut.IRON,2960424),U(B-.09,B+.09,-_,_,-1.75,je-.06);let N=Math.min(z-.4,B+2.4);M.beam(p.P(B,-_+.1,-2.1),p.P(N,_-.1,-2.1),.1,.05),M.beam(p.P(B,_-.1,-2.1),p.P(N,-_+.1,-2.1),.1,.05)}for(let B of[-.75,.75])mt(M,ut.IRON,2960424),U(O,z,B-.08,B+.08,-1.5,je-.06);mt(M,ut.TIMBER,4208170),U(O-.18,z+.18,-_+.05,_-.05,je-.07,je),yield}i(M.geometry(),t.built,d,{cast:!0,name:"plate-girders"})}var vn=Ih,ci=Ph,ne=.55,fn=-1.05,Yn=9.95,Le=vn+.035,L_=100,N_=.3,Mo=2,D_=34,Ws=[3.1,3.8,4.6,5.5,6.6,7.8,9,10.15];function*am({helpers:n,materials:t},e,i){let{track:s,terrain:o}=n,[r,a]=o.tunnelSpan(e),l=Math.round((r+a)/2);yield*om({helpers:n,materials:t},e,i,a,1,l),yield,yield*H_(t,s,r,a,l,i),yield,yield*om({helpers:n,materials:t},e,i,r,-1,l)}function*om({helpers:n,materials:t},e,i,s,o,r){let{track:a,terrain:l}=n,c=new qe({aStone:4,aWall:3}),u=(k,V=0)=>Wt(k,V+(o>0?500:0),e.seed&65535),d=.78,h=n.lineAt(s+o*2,{}),p=n.horizonTan(h.x,h.y+5,s+o*3),g=n.horizonTan(h.x,h.y+12.5,s+o*2),y=(k,V,X)=>{let Y=s+o*X;return[a.X(Y)+k,a.Y(Y)+V,Y-r]},m=[0,0,o],f=(k,V)=>{let X=k/3.4,Y=(V-9.1)/2.6;return Math.min(1,Math.exp(-(X*X+Y*Y))*1.25)},x=(k,V,X)=>({aStone:[Math.max(0,(X.ledge??10.4)-V),Math.max(0,V+.9),X.ao??1,X.soot??f(k,V)],aWall:[X.warm??d,X.sky??p+(g-p)*Math.min(1,Math.max(0,(V-5)/7.5)),X.part??0]}),E=(k,V,X={},Y=null)=>{let j=k.map(([at,dt,J])=>y(at,dt,J)),et=k.map(([at,dt])=>x(at,dt,X)),ot=Y??k.map(([at,dt,J])=>{let Q=Array.isArray(V[0])?V[0]:V;return Math.abs(Q[1])>.72?[at,J]:[Math.abs(Q[2])>.7?at:J,dt]});c.quad(j[0],j[1],j[2],j[3],V,ot,et)},S=(k,V,X,Y,j,et,ot={},at=.035)=>{let dt=Math.floor(u(Math.round(k*91+X*7),Math.round(et*13))*997),J=[dt%31*1.37,dt%17*.91],Q={part:1,ao:.9+dt%11/11*.18,...ot},st=gt=>gt.map(([St,pt])=>[St+J[0],pt+J[1]]),ct=k+at,ht=V-at,yt=X+at,xt=Y-at,rt=et,K=et-at;E([[ct,yt,rt],[ht,yt,rt],[ht,xt,rt],[ct,xt,rt]],m,Q,st([[ct,yt],[ht,yt],[ht,xt],[ct,xt]]));let Mt=(gt,St)=>E(gt,St,Q,st(gt.map(([pt,Et])=>[pt,Et])));Mt([[k,X,K],[V,X,K],[ht,yt,rt],[ct,yt,rt]],[0,-.7,o*.7]),Mt([[ct,xt,rt],[ht,xt,rt],[V,Y,K],[k,Y,K]],[0,.7,o*.7]),Mt([[k,X,K],[ct,yt,rt],[ct,xt,rt],[k,Y,K]],[-.7,0,o*.7]),Mt([[ht,yt,rt],[V,X,K],[V,Y,K],[ht,xt,rt]],[.7,0,o*.7]),K-j>.005&&(E([[k,X,j],[V,X,j],[V,X,K],[k,X,K]],[0,-1,0],Q),E([[k,Y,j],[V,Y,j],[V,Y,K],[k,Y,K]],[0,1,0],{...Q,part:ot.part??2}),E([[k,X,j],[k,X,K],[k,Y,K],[k,Y,j]],[-1,0,0],Q),E([[V,X,j],[V,X,K],[V,Y,K],[V,Y,j]],[1,0,0],Q))},T=[[-Yn,-1.6]],_=30;for(let k=0;k<=_;k++){let V=Math.PI-k/_*Math.PI;T.push([vn*Math.cos(V),ci+vn*Math.sin(V)])}let v=[0,.34,.68,1],M=10.5,P=(k,V,X,Y)=>{for(let j=0;j<v.length-1;j++){let et=(ot,at)=>ot+(M-ot)*v[at];E([[k,et(V,j),ne],[X,et(Y,j),ne],[X,et(Y,j+1),ne],[k,et(V,j+1),ne]],m,{ledge:10.4,part:N_})}};P(-Yn,-1.6,-7.4,-1.6),P(-7.4,-1.6,-vn,-1.6);for(let k=1;k<T.length-1;k++)P(T[k][0],T[k][1],T[k+1][0],T[k+1][1]);P(vn,-1.6,7.4,-1.6),P(7.4,-1.6,Yn,-1.6);let R=[[-vn,-1.6],...T.slice(1),[vn,-1.6]],U=0;for(let k=0;k<R.length-1;k++){let[V,X]=R[k],[Y,j]=R[k+1],et=Math.hypot(Y-V,j-X);if(et<1e-4)continue;let ot=j-X,at=-(Y-V);ot*-((V+Y)/2)+at*(2.2-(X+j)/2)<0&&(ot=-ot,at=-at);let dt=Math.hypot(ot,at);for(let[J,Q,st,ct]of[[fn,-.3,.45,.75],[-.3,ne,.8,.32]])E([[V,X,J],[Y,j,J],[Y,j,Q],[V,X,Q]],[ot/dt,at/dt,0],{ao:st,soot:ct,part:5},[[J,U],[J,U+et],[Q,U+et],[Q,U]]);U+=et}yield;let F=29;for(let k=0;k<F;k++){let V=k===(F-1)/2,X=.0035,Y=Math.PI-k/F*Math.PI-X,j=Math.PI-(k+1)/F*Math.PI+X,et=vn-.005,ot=V?vn+1.5:vn+(k%2?.98:1.14),at=ne+(V?.33:.26+u(k,3)*.05),dt=(St,pt)=>[pt*Math.cos(St),ci+pt*Math.sin(St)],J=dt(Y,et),Q=dt(j,et),st=dt(j,ot),ct=dt(Y,ot),ht=u(k,9)*30,yt={part:1,ao:.9+u(k,5)*.2,soot:f(0,7.5+Math.sin((Y+j)/2)*1.4)*.7*Math.sin((Y+j)/2)},xt=St=>St.map(([pt,Et])=>[pt+ht,Et+ht*.31]),rt=[(J[0]+Q[0]+st[0]+ct[0])/4,(J[1]+Q[1]+st[1]+ct[1])/4],K=([St,pt])=>{let Et=rt[0]-St,tt=rt[1]-pt,vt=Math.hypot(Et,tt);return[St+Et/vt*.065,pt+tt/vt*.065]},Mt=[J,Q,st,ct],gt=Mt.map(K);E(gt.map(([St,pt])=>[St,pt,at]),m,yt,xt(gt));for(let St=0;St<4;St++){let pt=Mt[St],Et=Mt[(St+1)%4],tt=gt[St],vt=gt[(St+1)%4],Z=(pt[0]+Et[0])/2-rt[0],G=(pt[1]+Et[1])/2-rt[1],lt=Math.hypot(Z,G);Z/=lt,G/=lt,E([[pt[0],pt[1],at-.05],[Et[0],Et[1],at-.05],[vt[0],vt[1],at],[tt[0],tt[1],at]],[Z*.7,G*.7,o*.7],yt,xt([pt,Et,vt,tt])),E([[pt[0],pt[1],ne-.03],[Et[0],Et[1],ne-.03],[Et[0],Et[1],at-.05],[pt[0],pt[1],at-.05]],[Z,G,0],yt,xt([pt,Et,Et,pt]))}}let W=36;for(let k=0;k<W;k++){let V=Math.PI-k/W*Math.PI,X=Math.PI-(k+1)/W*Math.PI,Y=(st,ct)=>[ct*Math.cos(st),ci+ct*Math.sin(st)],j=Y(V,vn+1.22),et=Y(X,vn+1.22),ot=Y(X,vn+1.44),at=Y(V,vn+1.44),dt=ne+.3,J={part:2,soot:f(0,8.5)*Math.max(0,Math.sin(V))*.5};E([[j[0],j[1],dt],[et[0],et[1],dt],[ot[0],ot[1],dt-.04],[at[0],at[1],dt-.04]],m,J);let Q=(V+X)/2;E([[at[0],at[1],dt-.04],[ot[0],ot[1],dt-.04],[ot[0],ot[1],ne],[at[0],at[1],ne]],[Math.cos(Q),Math.sin(Q),0],J),E([[j[0],j[1],ne],[et[0],et[1],ne],[et[0],et[1],dt],[j[0],j[1],dt]],[-Math.cos(Q),-Math.sin(Q),0],{...J,ao:.7})}yield;for(let k of[-1,1]){let V=(et,ot)=>k>0?[et,ot]:[-ot,-et],X=-1.6;for(let et=0;X<ci-.4;et++){let ot=Math.min(.56,ci-.36-X),[at,dt]=V(vn+.004,vn+(et%2?.86:1.28));S(at,dt,X,X+ot-.016,ne-.03,ne+.24+u(et,21)*.04),X+=ot}let[Y,j]=V(vn+.03,vn+1.46);S(Y,j,ci-.36,ci+.04,ne-.03,ne+.34,{part:2,ledge:ci,ao:.72},.07)}for(let k of[-1,1]){let V=(gt,St)=>k>0?[gt,St]:[-St,-gt],j=-1.6;for(let gt=0;j<10.2;gt++){let St=Math.min(.62,10.22-j);if(St<.15)break;let pt=gt%2?0:.09,[Et,tt]=V(6.62-pt,8.42+pt);S(Et,tt,j,j+St-.03,ne-.03,ne+.62+pt,{ledge:10.2},.05);let[vt,Z]=V(6.62+.05,8.42-.05);E([[vt,j+St-.03,ne+.52],[Z,j+St-.03,ne+.52],[Z,j+St,ne+.52],[vt,j+St,ne+.52]],m,{ao:.62,part:1}),j+=St}let[et,ot]=V(6.62-.2,8.42+.2);S(et,ot,10.2,10.5,fn,ne+.86,{part:2,ledge:10.5});let[at,dt]=V(6.62-.05,8.42+.05);S(at,dt,11,13.62,fn-.1,ne+.58,{part:0,ledge:13.6,warm:d},.04);let[J,Q]=V(6.62+.3,8.42-.3);S(J,Q,11.35,13.2,ne+.5,ne+.66,{ledge:13.6});let[st,ct]=V(6.62-.24,8.42+.24);S(st,ct,13.62,13.9,fn-.28,ne+.84,{part:2,ledge:13.9});let ht=(st+ct)/2,yt=(ct-st)/2-.2,xt=(fn-.28+ne+.84)/2,rt=(ne+.84-fn+.28)/2-.2,K=[ht,14.55,xt],Mt=[[ht-yt,13.9,xt-rt],[ht+yt,13.9,xt-rt],[ht+yt,13.9,xt+rt],[ht-yt,13.9,xt+rt]];for(let gt=0;gt<4;gt++){let St=Mt[gt],pt=Mt[(gt+1)%4],Et=[(St[0]+pt[0])/2-ht,.8,((St[2]+pt[2])/2-xt)*o],tt=Math.hypot(...Et);E([St,pt,K,K],[Et[0]/tt,Et[1]/tt,Et[2]/tt],{part:2,soot:.15},[[0,0],[1.4,0],[.7,.9],[.7,.9]])}}yield;for(let k=-6.2;k<=6.2;k+=.42)S(k-.11,k+.11,10.22,10.46,ne-.02,ne+.3,{part:1,soot:f(k,10.3)},.02);let O=[[10.46,10.62,.3],[10.62,10.84,.56],[10.84,11,.74]];for(let[k,V,X]of O)for(let Y=0;Y<11;Y++){let j=-Yn-.1+Y*(Yn*2+.2)/11,et=j+(Yn*2+.2)/11-.018;S(j,et,k,V,fn+.3,ne+X,{part:2,ledge:V,soot:f((j+et)/2,k)*.8},.025)}for(let k=0;k<8;k++){let V=-Yn+k*Yn*2/8,X=V+Yn*2/8;E([[V,11,ne-.04],[X,11,ne-.04],[X,12.9,ne-.04],[V,12.9,ne-.04]],m,{ledge:12.9}),E([[V,9.8,fn],[X,9.8,fn],[X,12.9,fn],[V,12.9,fn]],[0,0,-o],{ledge:12.9,soot:0}),S(V+.01,X-.01,12.9,13.2,fn-.24,ne+.2,{part:2,ledge:13.2,soot:.1},.04)}S(-2.5,2.5,13.2,13.56,fn-.1,ne+.14,{part:2,ledge:13.56}),S(-1.3,1.3,13.56,13.92,fn+.1,ne+.08,{part:2,ledge:13.92}),S(-1.9,1.9,11.28,12.62,ne-.05,ne+.16,{part:1,ledge:12.9},.09),S(-1.58,1.58,11.46,12.44,ne+.1,ne+.2,{part:1,ao:.82},.03);for(let k of[-1,1]){let V=k*Yn;E([[V,-1.6,fn],[V,-1.6,ne],[V,12.9,ne],[V,12.9,fn]],[k,0,0],{ledge:12.9,soot:0})}E([[-Yn,10.4,fn],[Yn,10.4,fn],[Yn,10.4,ne],[-Yn,10.4,ne]],[0,1,0],{part:2}),yield;let z=[s+o*.02],L=o>0?Math.ceil((s+.45)/2.5)*2.5:Math.floor((s-.45)/2.5)*2.5;for(let k=L;Math.abs(k-s)<19.5;k+=o*2.5)z.push(k);let C=.24,B=k=>C*Math.min(1,(19.5-k)/4),N={};for(let k of[-1,1]){let V=N[k]=z.map(X=>{let Y=(X-s)*o,j=Y<.1?s+o*.3:X,et=a.X(X),ot=a.Y(X),at=11.3-10.2*Math.min(1,Math.max(0,Y/18.5))**.9,dt=[],J=3.38,Q=l.height(et+k*3.1,j)-ot,st=xt=>l.height(et+k*xt,j)-ot,ct=Ws.map((xt,rt)=>rt<Ws.length-1?st(xt):st(9)+(st(10.4)-st(9))*((xt-9)/1.4)),ht=xt=>{let rt=0;for(;rt<Ws.length-2&&Ws[rt+1]<xt;)rt++;let K=(xt-Ws[rt])/(Ws[rt+1]-Ws[rt]);return ct[rt]+(ct[rt+1]-ct[rt])*K};Q=ht(3.38),dt.push([3.38,Q]);let yt=!1;for(let xt of Ws.slice(1)){if(yt){dt.push(dt[dt.length-1]);continue}let rt=ht(xt);if(rt>at){let K=Math.min(1,Math.max(0,(at-Q)/Math.max(.01,rt-Q)));dt.push([J+(xt-J)*K,Q+(rt-Q)*K]),yt=!0}else dt.push([xt,rt]),J=xt,Q=rt}return{ww:Y,pts:dt}});yield;for(let X=0;X<V.length-1;X++){let Y=V[X],j=V[X+1],et=rt=>B(rt.ww);for(let rt=0;rt<Y.pts.length-1;rt++){let K=[[k*Y.pts[rt][0],Y.pts[rt][1]+et(Y),Y.ww],[k*Y.pts[rt+1][0],Y.pts[rt+1][1]+et(Y),Y.ww],[k*j.pts[rt+1][0],j.pts[rt+1][1]+et(j),j.ww],[k*j.pts[rt][0],j.pts[rt][1]+et(j),j.ww]];if(Math.abs(K[1][0]-K[0][0])<.01&&Math.abs(K[2][0]-K[3][0])<.01)continue;let Mt=Y.pts[rt+1][0]-Y.pts[rt][0]||1,gt=Y.pts[rt+1][1]-Y.pts[rt][1],St=Math.hypot(Mt,gt),pt=[-k*gt/St,Mt/St,0],Et=(tt,vt)=>Math.hypot(tt-3.38,vt+.7);E(K,pt,{part:4,ledge:90,soot:0,warm:.42,ao:.92},K.map(([tt,vt,Z])=>[Z,Et(Math.abs(tt),vt)]))}let ot=rt=>[k*rt.pts[0][0],rt.pts[0][1]+et(rt),rt.ww],at=ot(Y),dt=ot(j);E([[at[0],at[1]-.9,at[2]],[dt[0],dt[1]-.9,dt[2]],dt,at],[-k,0,0],{part:7,ledge:90,warm:.3,ao:.42,soot:.25});let J=Y.pts[Y.pts.length-1],Q=j.pts[j.pts.length-1],st=[k*J[0],J[1]+et(Y),Y.ww],ct=[k*Q[0],Q[1]+et(j),j.ww],ht=.3,yt=.58,xt=Math.max(1,Math.round(Math.abs(j.ww-Y.ww)/.72));for(let rt=0;rt<xt;rt++){let K=X*53+rt+(k>0?900:0),Mt=rt/xt+.012,gt=(rt+1)/xt-.012,St=wt=>[st[0]+(ct[0]-st[0])*wt,st[1]+(ct[1]-st[1])*wt,st[2]+(ct[2]-st[2])*wt],pt=St(Mt),Et=St(gt),tt=(u(K,81)-.5)*.09,vt=(u(K,82)-.5)*.08,Z={part:7,ledge:90,soot:0,ao:.75+u(K,83)*.45},G=[pt[0]-k*(yt*.32+vt),pt[1]-.1,pt[2]],lt=[Et[0]-k*(yt*.32+vt),Et[1]-.1,Et[2]],It=[G[0]+k*.06,pt[1]+ht+tt,pt[2]],_t=[lt[0]+k*.06,Et[1]+ht+tt,Et[2]],Lt=[pt[0]+k*yt,pt[1]+ht+tt-.05,pt[2]],Nt=[Et[0]+k*yt,Et[1]+ht+tt-.05,Et[2]];E([G,lt,_t,It],[-k,.25,0],Z),E([It,_t,Nt,Lt],[0,1,0],Z),E([Lt,Nt,[Nt[0],Nt[1]-1.3,Nt[2]],[Lt[0],Lt[1]-1.3,Lt[2]]],[k,0,0],Z);for(let[wt,At,Dt,it]of[[G,It,Lt,-o],[lt,_t,Nt,o]])E([wt,At,Dt,[Dt[0],wt[1],Dt[2]]],[0,0,it],Z)}}}yield;for(let k of[-1,1]){let V=l0(N[k],k,B);for(let X=0;X<N[k].length-1;X++){let Y=N[k][X].ww,j=N[k][X+1].ww,et=V.length((Y+j)/2);if(et<.5)continue;let ot=Math.max(1,Math.round(et/.36));for(let at=0;at<ot;at++){let dt=Y;for(let J=0;dt<j-.02;J++){let Q=X*977+at*31+J+(k>0?5e3:0),st=Math.min(j,dt+.3+u(Q,41)*u(Q,45)*1.05);j-st<.22&&(st=j);let ct=.02+u(Q,42)**3*.095,ht=(u(Q,46)-.5)*.28;rm(c,y,x,V,dt+.012,st-.012,(at+.04+ht)/ot,(at+.96+ht*.6)/ot,ct,yt=>u(Q,50+yt),{part:7,ao:.66+u(Q,43)*.5,warm:.28+u(Q,44)*.5,ledge:90,soot:0}),dt=st}}yield}for(let[X,Y]of[[6.4,.46],[13.2,.38]]){let j=V.length(X);if(j<.9)continue;let et=Math.max(2,Math.round(j/.46));for(let ot=0;ot<et;ot++){let at=Math.round(X*10)*100+ot+(k>0?7e3:0),dt=Y*(ot%2?.62:.9)*(.75+u(at,62)*.6),J=(u(at,63)-.5)*.3,Q=.16-.08*(ot/et);rm(c,y,x,V,X+J-dt,X+J+dt,(ot+.04)/et,(ot+.96)/et,Q,st=>.5+(u(at,60+st)-.5)*.8,{part:7,ao:.72+u(at,61)*.5,warm:.45,ledge:90,soot:0})}}yield}let A=cu(n,s,o),b=u0(n);yield;for(let k of[-1,1]){for(let V=0;V<(o>0?k>0?0:22:9);V++){let X=V+(k>0?300:0),Y=18.4+u(X,71)**1.2*22,j=s+o*Y,et=3.75+u(X,72)*4.2;if(o>0&&V%2)continue;let ot=(.28+u(X,73)**2*.85)*(o>0?.7:1),at=b(k*et,j);at<.25||(au(c,y,x,k*et,at-ot*.56,Y,ot,dt=>u(X*97+dt,74),A(Y)),V%7===6&&(yield))}yield}for(let k of[-1,1]){let V=s+o*.3,X=a.X(s+o*.02),Y=a.Y(s+o*.02),j=a.X(V),et=dt=>l.height(j+k*dt,V)-a.Y(V),at=[3.1,3.8,4.6,5.5].map(dt=>[dt,et(dt)+.2]);for(let dt=0;dt<at.length-1;dt++){let[J,Q]=at[dt],[st,ct]=at[dt+1],ht=[[J,-1.7],[st,-1.7],[st,ct],[J,Math.max(-1.6,Q)]],yt=ht.map(([pt,Et])=>[X+k*pt,Y+Et,s+o*.015-r]);c.quad(yt[0],yt[1],yt[2],yt[3],[0,0,-o],ht,ht.map(([pt,Et])=>x(pt,Et,{part:0,ledge:Math.max(Q,ct),soot:.55,ao:.4})));for(let pt=0,Et=-1.1;Et<Math.max(Q,ct)-.1;pt++,Et+=.3)for(let tt=J+pt%2*.16;tt<st-.1;tt+=.34){let vt=pt*71+Math.round(tt*53)+(k>0?4e3:0),Z=Math.min(st-tt,.24+u(vt,91)*.14),G=Q+(ct-Q)*((tt+Z/2-J)/(st-J))-.06,lt=Math.min(Et+.27,G);if(lt-Et<.08)continue;let It=.02+u(vt,92)*.09,_t=(Dt,it,Pt)=>[X+k*Dt,Y+it,s+o*(.012-Pt)-r],Lt=x(tt,lt,{part:7,ledge:90,soot:.15,ao:.5+u(vt,93)*.4}),Nt=[Lt,Lt,Lt,Lt],wt=[[tt+.03,Et+.03],[tt+Z-.03,Et+.03],[tt+Z-.03,lt-.03],[tt+.03,lt-.03]],At=[[tt+.008,Et+.008],[tt+Z-.008,Et+.008],[tt+Z-.008,lt-.008],[tt+.008,lt-.008]];c.quad(_t(...wt[0],It),_t(...wt[1],It),_t(...wt[2],It),_t(...wt[3],It),[0,0,-o],wt,Nt);for(let Dt=0;Dt<4;Dt++){let it=[[0,-1],[1,0],[0,1],[-1,0]][Dt],Pt=At[Dt],Ct=At[(Dt+1)%4],Bt=wt[Dt],Ot=wt[(Dt+1)%4];c.quad(_t(...Pt,0),_t(...Ct,0),_t(...Ot,It),_t(...Bt,It),[k*it[0]*.7,it[1]*.7,-o*.7],[Pt,Ct,Ot,Bt],Nt)}}let xt=[Math.max(-1.6,Q),ct],rt=(pt,Et,tt)=>[X+k*pt,Y+Et,s+o*tt-r],K=Math.hypot(st-J,xt[1]-xt[0])||1,Mt=-(xt[1]-xt[0])/K,gt=(st-J)/K,St=Math.max(1,Math.round(K/.42));for(let pt=0;pt<St;pt++){let Et=dt*31+pt+(k>0?6e3:5500),tt=pt/St+.02,vt=(pt+1)/St-.02,Z=J+(st-J)*tt,G=J+(st-J)*vt,lt=xt[0]+(xt[1]-xt[0])*tt,It=xt[0]+(xt[1]-xt[0])*vt,_t=.07+u(Et,99)*.1,Lt=-.4-u(Et,100)*.07,Nt=x(Z,lt,{part:7,ledge:90,soot:.12,ao:.62+u(Et,101)*.5}),wt=[Nt,Nt,Nt,Nt],At=u(Et,102)*9;c.quad(rt(Z,lt+_t,Lt),rt(G,It+_t*.8,Lt),rt(G,It+_t*.8,.12),rt(Z,lt+_t,.12),[k*Mt,gt,0],[[At,0],[At+.42,0],[At+.42,.5],[At,.5]],wt),c.quad(rt(Z,lt-.12,Lt),rt(G,It-.12,Lt),rt(G,It+_t*.8,Lt),rt(Z,lt+_t,Lt),[0,0,-o],[[At,0],[At+.42,0],[At+.42,.24],[At,.24]],wt);for(let[Dt,it,Pt]of[[Z,lt,_t],[G,It,_t*.8]])c.quad(rt(Dt,it-.12,Lt),rt(Dt,it-.12,.12),rt(Dt,it+Pt,.12),rt(Dt,it+Pt,Lt),[k*(Dt===Z?-1:1),0,0],[[At,0],[At+.5,0],[At+.5,.2],[At,.2]],wt)}}}yield;for(let k of[-1,1]){for(let V=0;V<17;V++){let X=V+(k>0?800:700),Y=.62+u(X,95)**1.6*1.9,j=2.95+u(X,96)*1.75,et=.06+u(X,97)**2*.17,ot=b(k*j,s+o*Y);if(Y>=.95&&ot>-.25)continue;let at=Y<.95?-.6:Math.max(ot,-.78);au(c,y,x,k*j,at+et*.14,Y,et,dt=>u(X*83+dt,98),A(Y)),V%7===6&&(yield)}for(let V=0;V<(o>0?66:30);V++){let X=V+(k>0?1800:1600),Y=1.1+(V+u(X,121))/(o>0?66:30)*17.5,j=3.14+u(X,122)*.3,et=.06+u(X,123)**2*.14;au(c,y,x,k*j,b(k*j,s+o*Y)+et*.12,Y,et,ot=>u(X*91+ot,124),A(Y)),V%7===6&&(yield)}for(let V=0;V<(o>0?64:22);V++){let X=V+(k>0?1400:1200),Y=17.5+u(X,111)*29,j=3.4+u(X,112)**1.7*1.5,et=.05+u(X,113)**3*.2,ot=b(k*j,s+o*Y);ot<-.85||(au(c,y,x,k*j,ot+et*.1,Y,et,at=>u(X*89+at,114),A(Y)),V%7===6&&(yield))}}yield,i(c.geometry(),t.masonry,r,{cast:!0,name:o<0?"portal-in":"portal-out"}),yield;let I={[-1]:l0(N[-1],-1,B),1:l0(N[1],1,B)},H=k=>{k&&(k.userData.face=[s,o])},w=yield*k_(n,e,s,o,r,y,g,I);yield,i(w,t.ivy,r,{cast:!0,name:"portal-ivy"});let D=yield*O_(n,s,o,r);H(i(D,t.turf,r,{cast:!1,name:"portal-turf",renderOrder:-1})),yield;let q=yield*F_(n,e,s,o,r,y);yield,H(i(q,t.ivy,r,{cast:!1,name:"portal-scrub",renderOrder:-1}));for(let k of[-1,1]){let V=yield*z_(n,e,s,o,r,y,k);yield,H(i(V,t.straw,r,{cast:!1,name:"portal-grass",renderOrder:-1})),yield}}var U_=[[[4864790,14268262],[5588506,13213770],[4535571,14993536]],[[3351309,10250796],[3022860,8607011]],[[2238988,8224304],[1909771,6713386]],[[1384456,5204514],[1055239,4151838]]].map(n=>n.map(t=>t.map(ye)));function cu(n,t,e){let i=[14,22,30,39,48],s=i.map(o=>{let r=t+e*o;return n.horizonTan(n.track.X(r),n.track.Y(r)+3,r)});return o=>{let r=0;for(;r<i.length-2&&o>i[r+1];)r++;return s[r]+(s[r+1]-s[r])*Math.min(1,Math.max(0,(o-i[r])/(i[r+1]-i[r])))}}function*z_(n,t,e,i,s,o,r){let a=new qe({aStraw:4}),{track:l}=n,c=u0(n),u=cu(n,e,i);yield;let d=0,h=()=>Wt(++d,(i>0?17:13)+(r>0?40:0),t.seed&65535),p=(_,v)=>c(_,e+i*v),g=[0,0,0,0],y=[0,0,0,0],m=[0,0,0,0],f={aStraw:g},x={aStraw:y},E={aStraw:m},S=i>0?1550:450,T=i>0?500:150;for(let _=0;_<S+T;_++){_%12===11&&(yield);let v=_>=S,M=v?15+h()*33:8+h()*39,P=v?3.35+h()*h()*2.8:3.7+h()*h()*3+h()*4.6,R=p(r*P,M);if(R<(v?-.8:-.55)||R<cm(M)+.12)continue;let U=(p(r*(P+.4),M)-p(r*(P-.4),M))/.8;if(U<(v?.04:.16))continue;let F=Math.sin(M*.71+r*2)+Math.sin(P*1.9+M*.23)+(h()-.5)*.9,W=U_[F>.95?1:F<-.6?h()<.5?2:3:0],O=W[Math.floor(h()*W.length)],z=h()<.14?1.55:1,L=v?.14+h()*.2:(.24+h()*.34)*(r>0&&M>32&&P<7?.75:z),C=7+Math.floor(h()*4),B=u(M),N=.74+h()*.5;for(let A=0;A<3;A++)g[A]=O[0][A]*N*.7,m[A]=O[1][A]*N,y[A]=O[0][A]*N+(O[1][A]-O[0][A])*N*.55;g[3]=y[3]=m[3]=B;for(let A=0;A<C;A++){let b=(h()-.5)*.3,I=(h()-.5)*.4,H=r*(P+b),w=R+b*U-.03,D=M+I,q=L*(.6+h()*.75),k=(h()-.5)*1.3,V=.1+h()*.7,X=H-r*q*.24*V,Y=D+k*q*.42,j=w+q*.58,et=H-r*q*.6*V,ot=D+k*q*.9,at=w+q*(1-V*.72),dt=.022+h()*.024,J=[-r*.45,.85,.28*Math.sign(k||1)],Q=a.vert(o(H,w,D-dt),J,0,0,f);a.vert(o(H,w,D+dt),J,1,0,f),a.vert(o(X,j,Y+dt*.62),J,1,.55,x),a.vert(o(X,j,Y-dt*.62),J,0,.55,x),a.vert(o(et,at,ot),J,.5,1,E),a.orientedQuad(Q,Q+1,Q+2,Q+3),a.orientedTri(Q+3,Q+2,Q+4)}}return a.geometry()}function*O_(n,t,e,i){let{track:s,terrain:o}=n,r=new qe({aTurf:2}),a=cu(n,t,e);yield;let l=[{z:t+e*.02,sample:t+e*.3}],c=e>0?Math.ceil((t+.45)/2.5)*2.5:Math.floor((t-.45)/2.5)*2.5;for(let d=c;Math.abs(d-t)<52;d+=e*2.5)l.push({z:d,sample:d});let u=Gn.filter(d=>d>=3.05&&d<=14);for(let d of[-1,1]){let h=[];for(let g of l){let y=s.X(g.z);h.push(u.map(m=>[y+d*m,o.height(y+d*m,g.sample),g.z])),yield}let p=h.map((g,y)=>{let m=0,f=Math.abs(l[y].z-t);return g.map((x,E)=>{E&&(m+=Math.hypot(x[0]-g[E-1][0],x[1]-g[E-1][1]));let S=g[Math.max(0,E-1)],T=g[Math.min(g.length-1,E+1)],_=h[Math.max(0,y-1)][E],v=h[Math.min(h.length-1,y+1)][E],M=Math.abs(T[1]-S[1])/Math.max(.1,Math.abs(T[0]-S[0])),P=T[0]-S[0],R=T[1]-S[1],U=T[2]-S[2],F=v[0]-_[0],W=v[1]-_[1],O=v[2]-_[2],z=R*O-U*W,L=U*F-P*O,C=P*W-R*F,B=(Math.hypot(z,L,C)||1)*(L<0?-1:1);z/=B,L/=B,C/=B;let N=Math.min(E?1:.22,Math.max(0,(M-.07)/.28))*Math.min(1,Math.max(0,(50-f)/8));return{p:[x[0],x[1]+.025,x[2]-i],n:[z,L,C],uv:[l[y].z-t,m],vals:{aTurf:[N,a(f)]}}})});yield;for(let g=0;g<p.length-1;g++)for(let y=0;y<u.length-1;y++){let m=[p[g][y],p[g+1][y],p[g+1][y+1],p[g][y+1]];if(m.every(x=>x.vals.aTurf[0]<=.02))continue;let f=m.map(x=>r.vert(x.p,x.n,x.uv[0],x.uv[1],x.vals));d>0?(r.orientedTri(f[0],f[1],f[3]),r.orientedTri(f[3],f[1],f[2])):(r.orientedTri(f[0],f[1],f[2]),r.orientedTri(f[0],f[2],f[3]))}yield}return r.geometry()}var cm=n=>n<19.6?11.3-10.2*Math.min(1,Math.max(0,n/18.5))**.9:-9;function*F_(n,t,e,i,s,o){let r=new qe({aLeaf:2}),a=u0(n),l=cu(n,e,i);yield;let c=0,u=()=>Wt(++c,i>0?61:53,t.seed&65535),d=new nt,h=new nt,p=new nt,g=new nt(0,1,0),y=[0,0],m={aLeaf:y},f=(E,S,T,_,v,M,P,R)=>{d.set(v,M,P).normalize(),h.crossVectors(g,d),h.lengthSq()<1e-4&&h.set(1,0,0),h.normalize(),p.crossVectors(d,h);let U=Math.cos(R)*_*.5,F=Math.sin(R)*_*.5,W=h.x*U+p.x*F,O=h.y*U+p.y*F,z=h.z*U+p.z*F,L=p.x*U-h.x*F,C=p.y*U-h.y*F,B=p.z*U-h.z*F,N=[d.x,d.y,d.z*i];r.quad(o(E-W-L,S-O-C,T-z-B),o(E+W-L,S+O-C,T+z-B),o(E+W+L,S+O+C,T+z+B),o(E-W+L,S-O+C,T-z+B),N,[[0,0],[1,0],[1,1],[0,1]],m)},x=i>0?110:30;for(let E=0;E<x;E++){E%2&&(yield);let S=u()<.5?-1:1,T=9+u()*40,_=4.4+u()*7;if(i>0&&S>0&&T>31&&_<9)continue;let v=a(S*_,e+i*T);if(v<-.4||v<cm(T)+.25)continue;let M=a(S*(_+.5),e+i*T)-a(S*(_-.5),e+i*T),P=.3+u()*u()*.8,R=Math.sin(T*.43+S*1.7)+(u()-.5)*1.1,U=R>.95?1.25+u()*.5:R>.35?.75+u()*.3:.05+u()*.4;y[1]=l(T);let F=3+Math.floor(u()*3);for(let W=0;W<F;W++){let O=S*_+(u()-.5)*P*1.7,z=T+(u()-.5)*P*2.2,L=P*(.45+u()*.45),C=v+(O-S*_)*S*M+L*(.35+u()*.55),B=Math.round(14+L*34);for(let N=0;N<B;N++){let A=u()*Math.PI*2,b=u()*1.7-.7,I=Math.sqrt(Math.max(0,1-Math.min(1,b*b))),H=Math.cos(A)*I,w=Math.sin(A)*I,D=.62+u()*.55;y[0]=U+(u()-.5)*.3+Math.max(0,b)*.12,f(O+H*L*D,C+b*L*D*.85,z+w*L*D,.17+u()*.17,H+(u()-.5)*.9,b*.7+.45+(u()-.5)*.7,w+(u()-.5)*.9,(u()-.5)*3)}}}return r.geometry()}function u0({track:n,terrain:t}){let e=new Map,i=(s,o)=>{let r=s*4096+o,a=e.get(r);if(a===void 0){let l=s*2.5;a=t.height(n.X(l)+Gn[o],l),e.set(r,a)}return a};return(s,o)=>{let r=0;for(;r<Gn.length-2&&Gn[r+1]<s;)r++;let a=Math.min(1,Math.max(0,(s-Gn[r])/(Gn[r+1]-Gn[r]))),l=Math.floor(o/2.5),c=o/2.5-l,u=i(l,r)+(i(l,r+1)-i(l,r))*a,d=i(l+1,r)+(i(l+1,r+1)-i(l+1,r))*a;return u+(d-u)*c-n.Y(o)}}function l0(n,t,e){let i=o=>{let r=0;for(;r<n.length-2&&n[r+1].ww<o;)r++;let a=n[r],l=n[r+1],c=Math.min(1,Math.max(0,(o-a.ww)/(l.ww-a.ww||1)));return a.pts.map(([u,d],h)=>[u+(l.pts[h][0]-u)*c,d+(l.pts[h][1]-d)*c+e(o)])},s=o=>o.reduce((r,a,l)=>l?r+Math.hypot(a[0]-o[l-1][0],a[1]-o[l-1][1]):0,0);return{side:t,first:n[0].ww,last:n[n.length-1].ww,length:o=>s(i(o)),at(o,r){let a=i(o),l=s(a)*Math.min(1,Math.max(0,r)),c=1,u=0;for(;c<a.length-1&&(u=Math.hypot(a[c][0]-a[c-1][0],a[c][1]-a[c-1][1]),!(l<=u));c++)l-=u;let d=a[c-1],h=a[c];u=Math.hypot(h[0]-d[0],h[1]-d[1])||1e-6;let p=Math.min(1,l/u),g=h[0]-d[0]||1e-6,y=h[1]-d[1],m=Math.hypot(g,y);return{u:t*(d[0]+g*p),v:d[1]+y*p,ww:o,nu:-t*y/m,nv:g/m}}}}function rm(n,t,e,i,s,o,r,a,l,c,u){let d=[i.at(s,r),i.at(o,r),i.at(o,a),i.at(s,a)],h=(c(0)-.5)*.028,p=(c(1)-.5)*.028,g=[l+h,l-p,l-h,l+p].map(T=>Math.max(.015,T)),y=[0,1,2].map(T=>(T===0?d.reduce((_,v)=>_+v.u,0):T===1?d.reduce((_,v)=>_+v.v,0):d.reduce((_,v)=>_+v.ww,0))/4),m=d.map((T,_)=>{let v=.08+c(2+_)*.16;return[T.u+T.nu*g[_]+(y[0]-T.u)*v,T.v+T.nv*g[_]+(y[1]-T.v)*v,T.ww+(y[2]-T.ww)*v*.6]}),f=d.map(T=>[T.u,T.v,T.ww]),x=[c(8)*17,c(9)*11],E=(T,_,v,M)=>{let P=T[1][0]-T[0][0],R=T[1][1]-T[0][1],U=T[1][2]-T[0][2],F=Math.hypot(P,R,U)||1;P/=F,R/=F,U/=F;let W=v*U-M*R,O=M*P-_*U,z=_*R-v*P;return T.map(L=>{let C=L[0]-T[0][0],B=L[1]-T[0][1],N=L[2]-T[0][2];return[C*P+B*R+N*U+x[0],C*W+B*O+N*z+x[1]]})},S=T=>{let _=T.map(([I,H,w])=>t(I,H,w)),v=_[2][0]-_[0][0],M=_[2][1]-_[0][1],P=_[2][2]-_[0][2],R=_[3][0]-_[1][0],U=_[3][1]-_[1][1],F=_[3][2]-_[1][2],W=M*F-P*U,O=P*R-v*F,z=v*U-M*R,L=t(y[0]-d[0].nu*.25,y[1]-d[0].nv*.25,y[2]),C=_.reduce((I,H)=>I+H[0],0)/4-L[0],B=_.reduce((I,H)=>I+H[1],0)/4-L[1],N=_.reduce((I,H)=>I+H[2],0)/4-L[2],A=Math.hypot(W,O,z)||1,b=W*C+O*B+z*N<0?-1:1;W*=b/A,O*=b/A,z*=b/A,n.quad(_[0],_[1],_[2],_[3],[W,O,z],E(_,W,O,z),T.map(([I,H])=>e(I,H,u)))};S(m);for(let T=0;T<4;T++)S([f[T],f[(T+1)%4],m[(T+1)%4],m[T]])}var B_=(()=>{let n=new Hr(1,1),t=n.getAttribute("position"),e=[];for(let i=0;i<t.count;i+=3)e.push([0,1,2].map(s=>[t.getX(i+s),t.getY(i+s),t.getZ(i+s)]));return n.dispose(),e})();function au(n,t,e,i,s,o,r,a,l){let c=.8+a(1)*.55,u=.55+a(2)*.4,d=.9+a(3)*.9,h=(a(4)-.5)*.8,p=([g,y,m])=>{let f=Math.round((g*31+53)*7)*131+Math.round((y*29+47)*5)*17+Math.round((m*37+41)*3),E=.86+Math.sin(g*3.1+a(5)*6.28)*Math.sin(y*2.7+a(6)*6.28)*Math.sin(m*3.5+a(7)*6.28)*.34+a(10+f%977)*.24;return[i+g*r*c*E,s+(y*u+g*h*.35)*r*E,o+m*r*d*E]};for(let g of B_){let y=g.map(p),m=y.map(([O,z,L])=>t(O,z,L)),f=m[1][0]-m[0][0],x=m[1][1]-m[0][1],E=m[1][2]-m[0][2],S=m[2][0]-m[0][0],T=m[2][1]-m[0][1],_=m[2][2]-m[0][2],v=x*_-E*T,M=E*S-f*_,P=f*T-x*S,R=t(i,s,o),U=v*(m[0][0]-R[0])+M*(m[0][1]-R[1])+P*(m[0][2]-R[2])<0?-1:1,F=(Math.hypot(v,M,P)||1)*U;v/=F,M/=F,P/=F;let W=Math.abs(M)>.72;n.poly(m,[v,M,P],y.map(([O,z,L])=>W?[L,O]:[Math.abs(v)>.6?L:O,z]),y.map(([O,z])=>e(O,z,{part:7,ledge:90,soot:0,warm:.5,ao:.82,sky:l})))}}function*k_(n,t,e,i,s,o,r,a){let l=new qe({aLeaf:2}),c=0,u=()=>Wt(++c,i>0?7:3,t.seed&65535),d=()=>u()+u()+u()-1.5,h=(m,f,x,E,S,T,_,v)=>{let M=new nt(T,_,1).normalize(),P=new nt(1,0,0).addScaledVector(M,-M.x).normalize(),R=new nt().crossVectors(M,P),U=Math.cos(v),F=Math.sin(v),W=P.clone().multiplyScalar(U).addScaledVector(R,F).multiplyScalar(E/2),O=R.clone().multiplyScalar(U).addScaledVector(P,-F).multiplyScalar(E/2),z=(C,B)=>o(m+W.x*C+O.x*B,f+W.y*C+O.y*B,x+W.z*C+O.z*B),L=[M.x,M.y,M.z*i];l.quad(z(-1,-1),z(1,-1),z(1,1),z(-1,1),L,[[0,0],[1,0],[1,1],[0,1]],{aLeaf:[S,r]})},p=(m,f,x,E,S,T,_)=>{for(let v=0;v<T;v++){let M=d()*E,P=d()*S,R=Math.max(0,1-Math.hypot(M/(E*1.4),P/(S*1.4)));h(m+M,f+P,x+R*.34+u()*.14,.36+u()*.42,_+(u()-.5)*.5,(u()-.5)*1.3,(u()-.28)*1.1,(u()-.5)*1.8)}},g=(m,f,x,E,S,T,_)=>{for(let v=0;v<T;v++)h(m+d()*E,f+d()*S,x+d()*E*1.8+u()*.1,.13+u()*.17,_+(u()-.5)*.5,(u()-.5)*1.9,(u()-.3)*1.6,(u()-.5)*3)},y=u()<.5?-1:1;for(let m=0;m<16;m++){let f=5.5+m*.55;p(y*(8.5+d()*.5+Math.sin(m*.9)*.35),f,ne+.66,.5+.25*Math.sin(m*1.7),.4,24,.35+u()*.3)}p(y*7.5,13.7,ne+.8,.8,.35,50,.55),p(y*9.3,12.8,ne+.3,.7,.9,60,.4),p(-y*9.2,10.6,ne+.35,.65,1,55,.3),yield;for(let m=0;m<11;m++){let f=(u()-.5)*19;if(Math.abs(f)<2.4)continue;let x=.7+u()*2.1;for(let E=13.28;E>13.28-x;E-=.24)p(f+d()*.14+Math.sin(E*2.1+m)*.12,E,ne+(E>12.9?.24:E>11?.04:.62),.17,.1,4,.5)}for(let m=-11.5;m<=11.5;m+=.75){let f=.45+u()*.75;Math.abs(m)<2.2||p(m+d()*.2,12.7+u()*.55+f*.3,fn-.55-u()*.5,f*.62,f*.42,Math.round(12+f*12),.15+u()*.6)}yield;for(let m of[-1,1])for(let f=0;f<20;f++){let x=.8+u()*14,E=3.8+u()*5.4,S=e+i*x,T=11.3-10.2*Math.min(1,Math.max(0,x/18.5))**.9,_=R=>n.terrain.height(n.track.X(S)+m*R,S)-n.track.Y(S),v=_(E)+.25;if(v>T-.4)continue;let M=(_(E+.4)-_(E-.4))/.8,P=3+Math.floor(u()*6);for(let R=0;R<P;R++){let U=d()*.22;h(m*(E+U),v+U*M+.05+u()*.08,x+d()*.3,.16+u()*.2,.45+u()*.6,-m*(.8+u()*.8),.9+u()*.6,(u()-.5)*3)}}for(let m of[-1,1])for(let f=1.5;f<15;f+=1.6){if(u()<.35)continue;let x=e+i*f,E=11.3-10.2*Math.min(1,Math.max(0,f/18.5))**.9,S=3.6;for(;S<10.2&&n.terrain.height(n.track.X(x)+m*S,x,!1)-n.track.Y(x)<E;)S+=.5;let T=.15+u()*.5;for(let _=0;_<3;_++)g(m*(S+.5)+d()*.3,E+.2+u()*.16,f+d()*.9,.14+u()*.18,.06+u()*.08,5+Math.floor(u()*8),T)}for(let m of[-1,1]){yield;let f=a[m];for(let x=1.1+u();x<Math.min(17,f.last-1);x+=1.5+u()*2.1){if(f.length(x)<1.4)continue;let E=f.length(x),S=Math.min(E*.72,.9+u()*u()*4.6),T=.2+u()*.65;for(let _=0;_<S;_+=.26){let v=_/S,M=f.at(x+Math.sin(_*2.3+x)*.22+d()*.1,1-_/E),P=(1-v*.75)*(.46+.26*Math.sin(_*3.1+x*2)),R=Math.round(8*(1-v*.55)*Math.min(1,.25+_*.7));for(let U=0;U<R;U++){let F=d()*P,W=.08+u()*.14;h(M.u+M.nu*W,M.v+M.nv*W+d()*.1,M.ww+F,.15+u()*.22*(1-v*.4),T+(u()-.5)*.4,M.nu*(1.6+u()),M.nv*(1.2+u()),(u()-.5)*2.4)}}if(u()<.62){let _=f.at(x,1);for(let v=0;v<3;v++){let M=x+d()*1.3,P=u()*.45;g(_.u-m*(.02+P*.2),_.v+.1+u()*.12-P*.3,M,.1+u()*.14,.05+u()*.07,4+Math.floor(u()*7),T*.6)}}}}return yield,l.geometry()}function*H_(n,t,e,i,s,o){let r=new qe({aLine:4,aPart:1}),a=(L,C,B)=>[t.X(B)+L,t.Y(B)+C,B-s],l=(L,C,B)=>({aLine:[B-e,i-B,L,C]}),c=(L,C,B,N)=>{r.set("aPart",B);let A=L.map(([H,w,D])=>a(H,w,D)),b=L.map(([H,w,D])=>({...l(H,w,D),aPart:[B]})),I=N??L.map(([H,w,D])=>[D-e,w]);r.quad(A[0],A[1],A[2],A[3],C,I,b)},u=-.97,d=-.6,h=2.84,p=.06,g=L=>{let C=[[L,d],[L,.6],[L,1.8],[L,ci]],B=24;for(let N=1;N<=B;N++){let A=N/B*Math.PI;C.push([L*Math.cos(A),ci+L*Math.sin(A)])}return C.push([-L,1.8],[-L,.6],[-L,d]),C},y=(L,C)=>{if(C<=ci+.001)return[L>0?-1:1,0,0];let B=Math.hypot(L,C-ci)||1;return[-L/B,-(C-ci)/B,0]},m=(L,C,B,N)=>{let A=g(L),b=0;for(let I=0;I<A.length-1;I++){let[H,w]=A[I],[D,q]=A[I+1],k=Math.hypot(D-H,q-w),V=y(H,w),X=y(D,q),Y=Math.abs(D-H)<1e-4,j=Y?[H>0?-1:1,0,0]:V,et=Y?j:X;c([[H,w,C],[D,q,C],[D,q,B],[H,w,B]],[j,et,et,j],N,[[C-e,b],[C-e,b+k],[B-e,b+k],[B-e,b]]),b+=k}},f=(L,C,B=!1)=>{let N=(A,b,I,H,w,D)=>c([[A[0],A[1],L],[b[0],b[1],L],[b[0],b[1],C],[A[0],A[1],C]],I,H,[[L-e,w],[L-e,D],[C-e,D],[C-e,w]]);if(B){N([-Le,u],[Le,u],[0,1,0],2,-Le,Le);for(let A of[-1,1])N([A*Le,u],[A*Le,d],[-A,0,0],0,0,d-u);return}N([-h,u],[h,u],[0,1,0],2,-h,h);for(let A of[-1,1])N([A*h,u],[A*h,d-.07],[-A,0,0],7,0,.3),N([A*h,d-.07],[A*(h+.07),d],[-A*.7,.7,0],7,.3,.4),N([A*(h+.07),d],[A*Le,d],[0,1,0],2,.4,.4+Le-h-.07)},x=e+.6,E=i-.6,S=Math.ceil((E-x)/2.5),T=L=>x+(E-x)*L/S;for(let L=0;L<S;L++)m(Le,T(L),T(L+1),0),f(T(L),T(L+1),L<Mo||L>=S-Mo),L%11===10&&(yield),L===S>>1&&(o(r.geometry(),n.lining,s,{cast:!0,name:"tunnel-lining"}),r.reset(),yield);let _=0,v=()=>Wt(++_,29,s&65535);for(let L of[-1,1]){for(let C=T(Mo)+.05,B=0;C<T(S-Mo)-.4;B++){let N=.55+v()*.75,A=Math.min(T(S-Mo)-.03,C+N),b=h+.09+v()*.07,I=Le-.12-v()*v()*.5,H=.018+v()*.045,w=(v()-.5)*.024,D=(B*2+(L>0?1:0))*10+1,q=(X,Y,j)=>[L*X,d+H+j,Y],k=C+.016,V=A-.016;c([q(b,k,w),q(I,k,-w),q(I,V,-w*.4),q(b,V,w*.6)],[0,1,0],7,[[k-e,D],[k-e,D+1.6],[V-e,D+1.6],[V-e,D]]);for(let[X,Y,j]of[[[b,k,w],[b,V,w*.6],[-L,.4,0]],[[I,V,-w*.4],[I,k,-w],[L,.4,0]],[[I,k,-w],[b,k,w],[0,.4,-1]],[[b,V,w*.6],[I,V,-w*.4],[0,.4,1]]])c([[L*X[0],d,X[1]],[L*Y[0],d,Y[1]],[L*Y[0],d+H+Y[2],Y[1]],[L*X[0],d+H+X[2],X[1]]],j,7,[[X[1]-e,D],[Y[1]-e,D],[Y[1]-e,D+.1],[X[1]-e,D+.1]]);C=A,B%90===89&&(yield)}yield}for(let[L,C]of[[e-p,x],[E,i+p]])f(L,C,!0);for(let[L,C]of[[T(Mo),-1],[T(S-Mo),1]])for(let B of[-1,1])c([[B*h,u,L],[B*Le,u,L],[B*Le,d-.07,L],[B*h,d-.07,L]],[0,0,C],4,[[h,0],[Le,0],[Le,.3],[h,.3]]),c([[B*h,d-.07,L],[B*Le,d-.07,L],[B*Le,d,L],[B*(h+.07),d,L]],[0,0,C],4,[[h,.3],[Le,.3],[Le,.37],[h,.37]]);yield;let M=Le-.15,P=.36,R=.17;for(let L=e+7,C=0;L<i-D_;L+=12,C++){C%4===3&&(yield);let B=g(Le),N=g(M),A=0;for(let b=0;b<N.length-1;b++){let I=Math.hypot(N[b+1][0]-N[b][0],N[b+1][1]-N[b][1]),H=(w,D,q,k,V)=>{let X=[b,b+1].map(Y=>{let[j,et]=y(N[Y][0],N[Y][1]),ot=Math.hypot(R,V);return V?[j*R/ot,et*R/ot,V/ot]:[j,et,0]});c([[w[b][0],w[b][1],D],[w[b+1][0],w[b+1][1],D],[q[b+1][0],q[b+1][1],k],[q[b][0],q[b][1],k]],[X[0],X[1],X[1],X[0]],1,[[D-e,A],[D-e,A+I],[k-e,A+I],[k-e,A]])};H(B,L-P,N,L-P+R,-(Le-M)),H(N,L-P+R,N,L+P-R,0),H(N,L+P-R,B,L+P,Le-M),A+=I}}yield;let U=1;for(let L=e+13;L<i-9;L+=18){U=-U;let C=U*(Le-.012),B=[-U,0,0],N=[[-.8,d],[-.8,1.35],[-.62,1.75],[-.32,2],[0,2.1],[.32,2],[.62,1.75],[.8,1.35],[.8,d]];r.set("aPart",4),r.poly(N.map(([A,b])=>a(C,b,L+A)),B,N.map(([A,b])=>[L+A-e,b]),N.map(([A,b])=>({...l(C,b,L+A),aPart:[4]})));for(let A=0;A<N.length-1;A++){let[b,I]=N[A],[H,w]=N[A+1],D=1.22,q=V=>V>0?V*1+(V>1.2?.2:0):V,k=U*(Le-.07);c([[k,I,L+b],[k,w,L+H],[k,q(w),L+H*D],[k,q(I),L+b*D]],B,6),c([[k,I,L+b],[k,w,L+H],[C,w,L+H],[C,I,L+b]],[0,-1,0],6)}}yield;let F=[[-1,1.02,.05],[-1,1.26,.035],[1,.86,.06],[1,3.85,.03]];for(let[L,C,B]of F){let N=L*(Le-.22);for(let A=e+1.2;A<i-1.2;A+=3){let b=Math.min(i-1.2,A+3);c([[N-L*B,C-B,A],[N-L*B,C+B,A],[N-L*B,C+B,b],[N-L*B,C-B,b]],[-L,0,0],3),c([[N-L*B,C+B,A],[N+L*B,C+B,A],[N+L*B,C+B,b],[N-L*B,C+B,b]],[0,1,0],3),c([[N-L*B,C-B,A],[N+L*B,C-B,A],[N+L*B,C-B,b],[N-L*B,C-B,b]],[0,-1,0],3),c([[L*Le,C-.03,A],[N-L*B,C-.03,A],[N-L*B,C+.03,A],[L*Le,C+.03,A]],[0,0,1],3)}}yield;for(let L=0;;L++){let C=e+18+36*L;if(C>i-5)break;let B=L%2?1:-1;if(B<0&&i-C<L_)continue;let N=B*4.72,A=(b,I,H,w,D,q,k)=>{for(let[V,X]of[[D,-1],[q,1]])c([[b,H,V],[I,H,V],[I,w,V],[b,w,V]],[0,0,X],k);c([[b,H,D],[b,H,q],[b,w,q],[b,w,D]],[-1,0,0],k),c([[I,H,D],[I,H,q],[I,w,q],[I,w,D]],[1,0,0],k),c([[b,w,D],[I,w,D],[I,w,q],[b,w,q]],[0,1,0],3),c([[b,H,D],[I,H,D],[I,H,q],[b,H,q]],[0,-1,0],3)};A(N-.052,N+.052,2.47,2.65,C-.052,C+.052,5),A(N-.1,N+.1,2.65,2.72,C-.1,C+.1,3),A(N-.075,N+.075,2.41,2.47,C-.075,C+.075,3);for(let b of[-.062,.062])for(let I of[-.062,.062])A(N+b-.007,N+b+.007,2.47,2.65,C+I-.007,C+I+.007,3);A(N-.064,N+.064,2.555,2.568,C-.064,C+.064,3),A(Math.min(N,B*Le),Math.max(N,B*Le),2.74,2.79,C-.02,C+.02,3)}yield,o(r.geometry(),n.lining,s,{cast:!0,name:"tunnel-lining"});let W=new qe({aLine:4,aPart:1}),O=[[Le,u],...g(Le).slice(3,-3),[-Le,u]],z=e+9;W.poly(O.map(([L,C])=>a(L,C,z)),[0,0,1],O,O.map(([L,C])=>({aLine:[120,120,L,C],aPart:[2]}))),o(W.geometry(),n.lining,s,{cast:!1,receive:!1,name:"tunnel-end"})}var lm=6,vi=Math.PI/180;function xs(n,t,e,i,s,o=8748141){mt(n,ut.ASHLAR,o),n.box(t-i/2-.06,-1.15,e-s/2-.06,t+i/2+.06,.3,e+s/2+.06,{bottom:!0})}var Xs=(n,t,e,i)=>({front:Pe(n,0,t+i/2,0),back:Pe(n,0,t-i/2,Math.PI),right:Pe(n+e/2,0,t,Math.PI/2),left:Pe(n-e/2,0,t,-Math.PI/2)});function V_(n){mt(n,ut.BRICK,9654330,{mode:2}),Nn(n,0,0,8,5.6,0,4.9),xs(n,0,0,8,5.6);let s=Xs(0,0,8,5.6);oi(n,s.front,0,.12,1.05,2.1,{hood:!0,id:1});let o=3;for(let a of[-2.55,2.55])se(n,s.front,a,.85,1.15,1.45,{id:o++});for(let a of[-2.55,0,2.55])se(n,s.front,a,3.15,1.05,1.32,{id:o++});for(let a of[-2.2,2.2])se(n,s.back,a,.9,1,1.25,{id:o++,style:"casement"}),se(n,s.back,a,3.15,.95,1.2,{id:o++});se(n,s.right,.9,3.2,.78,1.05,{id:o++,style:"small"}),se(n,s.left,-.9,1,.78,1.05,{id:o++,style:"small"}),mt(n,ut.COPING,12562060);for(let a of[s.front,s.back])we(n,a,-8/2,2.72,8/2,2.86,0,.05);let r=Sn(n,{cx:0,cz:0,sx:8,sz:5.6,eaves:4.9,pitch:40*vi,gable:{kind:ut.BRICK,colour:9654330,mode:2}});for(let a of[-3.55,3.55])Pi(n,a,r,0,{along:"z",width:.95,height:1.25,pots:3})}function G_(n){let s=50*vi;mt(n,ut.PLASTER,14998731,{mode:1}),Nn(n,0,0,7.2,5.4,0,3.05),xs(n,0,0,7.2,5.4,7300955);let o=Xs(0,0,7.2,5.4);oi(n,o.front,-.8,.12,1,1.95,{fanlight:!1,hood:!0,id:1}),se(n,o.front,1.65,.95,1.5,1.15,{style:"casement",id:2,surround:!1,frame:3099194}),se(n,o.front,-2.65,.95,.95,1.1,{style:"casement",id:3,surround:!1,frame:3099194}),mt(n,ut.TIMBER,4864814);for(let[l,c]of[[1.65,.85],[-2.65,.58]])we(n,o.front,l-c,2.12,l+c,2.28,0,.1),we(n,o.front,l-c,.8,l+c,.93,0,.13);se(n,o.back,1.5,.95,1.3,1.1,{style:"casement",id:4}),se(n,o.back,-1.7,.95,1,1.1,{style:"casement",id:5}),se(n,o.right,0,3.3,.8,.95,{style:"small",id:6}),se(n,o.left,.7,1,.8,.95,{style:"small",id:7});let r=Sn(n,{cx:0,cz:0,sx:7.2,sz:5.4,eaves:3.05,pitch:s,kind:ut.TILE,colour:10507578,gable:{kind:ut.PLASTER,colour:14998731,mode:1}}),a=8;for(let l of[-1.75,1.75]){let u=3.05+.7500000000000002*Math.tan(s)-.1,d=u+1.15;mt(n,ut.PLASTER,14998731,{mode:1}),n.box(l-.65,u,1.95-1.25,l+.65,d,1.95,{bottom:!0,top:!0}),se(n,Pe(l,0,1.95,0),0,u+.2,.85,.8,{style:"casement",id:a++,surround:!1}),Sn(n,{cx:l,cz:1.95-.62,sx:1.3,sz:1.25,eaves:d,pitch:46*vi,axis:"z",over:.18,verge:.2,kind:ut.TILE,colour:10507578,gable:{kind:ut.PLASTER,colour:14998731,mode:1},gutter:!1})}Pi(n,2.9,r,0,{along:"z",width:.8,height:.95,pots:2,brick:9062965})}function W_(n){mt(n,ut.ASHLAR,10194810),Nn(n,0,0,7.6,5.6,0,4.5),xs(n,0,0,7.6,5.6),vo(n,0,0,7.6,5.6,.3,4.5-.05,12628630);let s=Xs(0,0,7.6,5.6),o=3;for(let a of[-2.3,2.3])se(n,s.front,a,.9,1.1,1.4,{id:o++});for(let a of[-2.3,0,2.3])se(n,s.front,a,2.95,1,1.15,{id:o++});for(let a of[-2,2])se(n,s.back,a,2.95,.95,1.15,{id:o++});se(n,s.back,1.6,.9,1.2,1.3,{id:o++}),se(n,s.right,0,3,.75,1,{id:o++,style:"small"}),oi(n,s.front,0,.12,1,2,{fanlight:!1,id:1,colour:7153185}),mt(n,ut.TIMBER,5718831);for(let a of[-.82,.82])n.box(a-.07,-.3,5.6/2+1,a+.07,2.35,5.6/2+1.14);mt(n,ut.ASHLAR,9405811);for(let a of[-.9,.78])n.box(a,-.5,5.6/2,a+.12,.85,5.6/2+1.08);Sn(n,{cx:0,cz:5.6/2+.6,sx:1.75,sz:1.2,eaves:2.35,pitch:42*vi,axis:"z",over:.16,verge:.2,gable:{kind:ut.PAINT,colour:14472127},finial:!0,gutter:!1});let r=Sn(n,{cx:0,cz:0,sx:7.6,sz:5.6,eaves:4.5,pitch:38*vi,gable:{kind:ut.ASHLAR,colour:10194810}});for(let a of[-3.3,3.3])Pi(n,a,r,0,{along:"z",width:.9,height:1.05,pots:2,brick:8879468})}function X_(n){let t={cx:0,cz:-.9,sx:8.2,sz:5,eaves:4.7},e={cx:-2.15,cz:2.45,sx:3.8,sz:2.4,eaves:4.7};mt(n,ut.PLASTER,14272416,{mode:1}),Nn(n,t.cx,t.cz,t.sx,t.sz,0,t.eaves),Nn(n,e.cx,e.cz-.4,e.sx,e.sz+.8,0,e.eaves),xs(n,t.cx,t.cz,t.sx,t.sz),xs(n,e.cx,e.cz,e.sx,e.sz);let i=Pe(e.cx,0,e.cz+e.sz/2,0);se(n,i,0,.85,1.7,1.5,{id:2,style:"casement"}),se(n,i,0,3,1.35,1.25,{id:3});let s=Pe(t.cx,0,t.cz+t.sz/2,0);oi(n,s,.75,.12,1.05,2.1,{id:4,hood:!0}),se(n,s,2.85,.9,1.1,1.4,{id:6}),se(n,s,.75,3.1,.9,1.15,{id:7}),se(n,s,2.85,3.1,1.05,1.25,{id:8});let o=Xs(t.cx,t.cz,t.sx,t.sz),r=9;for(let c of[-2.4,.2,2.4])se(n,o.back,c,3.1,.95,1.2,{id:r++}),se(n,o.back,c,.9,.95,1.2,{id:r++});se(n,o.right,.5,1,.85,1.15,{id:r++,style:"small"});let a={kind:ut.PLASTER,colour:14272416,mode:1},l=Sn(n,{...t,pitch:40*vi,kind:ut.TILE,colour:10113080,gable:a});Sn(n,{cx:e.cx,cz:e.cz-1.1,sx:e.sx,sz:e.sz+2.2,eaves:e.eaves,pitch:44*vi,axis:"z",over:.28,kind:ut.TILE,colour:10113080,gable:a,finial:!0}),Pi(n,3.4,l,t.cz,{along:"z",width:.95,height:1.2,pots:3}),Pi(n,-.2,l,t.cz,{along:"x",width:.85,height:1,pots:2})}function q_(n){mt(n,ut.ASHLAR,10720894),Nn(n,-.8,0,9.6,6.2,0,5.15),xs(n,-.8,0,9.6,6.2),vo(n,-.8,0,9.6,6.2,.3,5.15-.05);let s=Xs(-.8,0,9.6,6.2),o=3;oi(n,s.front,0,.14,1.15,2.2,{id:1,colour:2308702});for(let u of[-3.35,-1.75,1.75,3.35])se(n,s.front,u,.9,1,1.55,{id:o++});for(let u of[-3.35,-1.75,0,1.75,3.35])se(n,s.front,u,3.3,.95,1.35,{id:o++});for(let u of[-3,0,3])se(n,s.back,u,3.3,.9,1.25,{id:o++}),se(n,s.back,u,.95,.9,1.25,{id:o++});se(n,s.left,.9,3.35,.8,1.15,{id:o++}),se(n,s.left,-.9,1,.8,1.15,{id:o++});let r=Sn(n,{cx:-.8,cz:0,sx:9.6,sz:6.2,eaves:5.15,pitch:36*vi,gable:{kind:ut.ASHLAR,colour:10720894}});for(let u of[-5.1,-.8,3.5])Pi(n,u,r,0,{along:"z",width:1,height:1.15,pots:3,brick:9142384});let a=4,l=6.9;mt(n,ut.ASHLAR,9734260),n.box(a,-1.1,-2.9,l,2.35,2.2,{bottom:!0,top:!0});for(let u of[-2.9,2.2])n.poly([[a,2.35,u],[l,2.35,u],[a,3.45,u]],[0,0,u>0?1:-1]);ya(n,[a,3.5,-3.1],[a,3.5,2.4],[l+.35,2.28,2.4],[l+.35,2.28,-3.1]);let c=Pe(5.45,0,2.2,0);oi(n,c,-.55,.05,.95,1.9,{id:30,fanlight:!1,colour:3878952,mode:0}),se(n,c,.75,1,.75,.75,{id:31,style:"small"})}function Y_(n){mt(n,ut.TIMBER,6046513),Nn(n,0,0,11.4,6.2,.75,3.75),mt(n,ut.ASHLAR,9076588),n.box(-11.4/2-.1,-1.15,-6.2/2-.1,11.4/2+.1,.8,6.2/2+.1,{bottom:!0});let s=Xs(0,0,11.4,6.2);mt(n,ut.TIMBER,3089435),Qi(n,s.front,-.35,.05,3.05,3.25,.13),mt(n,ut.PAINT,13616300);for(let[o,r,a,l]of[[-.45,3.25,3.15,3.4],[-.45,.05,-.33,3.25],[3.03,.05,3.15,3.25],[1.31,.05,1.39,3.25]])we(n,s.front,o,r,a,l,.1,.18);mt(n,ut.IRON,1907739);for(let o of[.55,2.6])for(let[r,a]of[[-.35,.85],[1.85,3.05]])we(n,s.front,r,o,a,o+.08,.13,.17);mt(n,ut.TIMBER,3352349),we(n,s.front,-3.75,.8,-2.65,2.65,.01,.07),se(n,s.front,-4.75,1.7,.7,.6,{style:"small",id:2,surround:!1}),se(n,s.front,4.4,1.7,.7,.6,{style:"small",id:3,surround:!1});for(let o of[-3.2,0,3.2])mt(n,ut.IRON,1381135),we(n,s.back,o-.09,1.7,o+.09,2.8,0,.03);Sn(n,{cx:0,cz:0,sx:11.4,sz:6.2,eaves:3.75,pitch:40*vi,kind:ut.TILE,colour:9128501,over:.45,verge:.35,barge:4864556,gable:{kind:ut.TIMBER,colour:6046513}}),mt(n,ut.TIMBER,3221020),we(n,s.right,-.65,3.9,.65,5.05,0,.05),ya(n,[-11.4/2,3.2,-3],[-11.4/2,3.2,3],[-11.4/2-2.6,2.25,3],[-11.4/2-2.6,2.25,-3],{kind:ut.RUST,colour:8014388,mode:0}),mt(n,ut.TIMBER,4864039);for(let o of[-2.8,0,2.8])n.box(-11.4/2-2.45,-.6,o-.07,-11.4/2-2.31,2.3,o+.07)}function um(){return[V_,G_,W_,X_,q_,Y_].map(n=>{let t=ke();return n(t),t.geometry()})}function Ra(n,t,e,i,s,o,{id:r,depth:a=.05,glazed:l=!0}){let c=s/2,u=i+o-s*.866,d=[[-c,i],[c,i],[c,u]];for(let h=1;h<=5;h++){let p=h/5*(Math.PI/3);d.push([-c+s*Math.cos(p),u+s*Math.sin(p)])}for(let h=4;h>=0;h--){let p=h/5*(Math.PI/3);d.push([c-s*Math.cos(p),u+s*Math.sin(p)])}l?mt(n,ut.GLASS,2896184,{id:r}):mt(n,ut.IRON,1381135),n.poly(d.map(([h,p])=>t(e+h,p,a)),t.normal,d.map(([h,p])=>[e+h,p])),mt(n,ut.COPING,13352348);for(let h=0;h<d.length;h++){let p=d[h],g=d[(h+1)%d.length];Math.hypot(g[0]-p[0],g[1]-p[1])<.01||n.beam(t(e+p[0],p[1],.09),t(e+g[0],g[1],.09),.17,.14)}n.beam(t(e,i,.085),t(e,u+s*.42,.085),.075,.07),n.beam(t(e-c,u,.085),t(e+c,u,.085),.07,.06),n.beam(t(e,u+s*.42,.085),t(e-c*.62,u+s*.62,.085),.06,.06),n.beam(t(e,u+s*.42,.085),t(e+c*.62,u+s*.62,.085),.06,.06)}function Ca(n,t,e,i,s){let o=(r,a)=>{let l=[];for(let c=0;c<24;c++){let u=c/24*Math.PI*2;l.push([e+Math.cos(u)*r,i+Math.sin(u)*r])}n.poly(l.map(([c,u])=>t(c,u,a)),t.normal,l)};mt(n,ut.IRON,1842722),o(s*1.14,.05),mt(n,ut.WHITE,15656914),o(s,.065),mt(n,ut.IRON,1381914);for(let r=0;r<12;r++){let a=r/12*Math.PI*2;n.beam(t(e+Math.sin(a)*s*.74,i+Math.cos(a)*s*.74,.08),t(e+Math.sin(a)*s*.92,i+Math.cos(a)*s*.92,.08),s*.07,.02)}n.beam(t(e,i,.09),t(e-s*.52,i+s*.28,.09),s*.1,.02),n.beam(t(e,i,.1),t(e+s*.12,i-s*.76,.1),s*.065,.02)}function*hm(n){mt(n,ut.ASHLAR,11050117),Nn(n,2.2,0,15.2,8.6,0,5.8),xs(n,2.2,0,15.2,8.6),Sn(n,{cx:2.2,cz:0,sx:15.2,sz:8.6,eaves:5.8,pitch:49*vi,kind:ut.TILE,colour:9325364,mode:0,over:.4,verge:.18,barge:12365456,gable:{kind:ut.ASHLAR,colour:11050117},ridge:6042662}),mt(n,ut.ASHLAR,11050117),Nn(n,12.4,0,5.2,6.2,0,4.7),xs(n,12.4,0,5.2,6.2),Sn(n,{cx:12.4,cz:0,sx:5.2,sz:6.2,eaves:4.7,pitch:49*vi,kind:ut.TILE,colour:9325364,mode:0,over:.35,verge:.2,barge:12365456,gable:{kind:ut.ASHLAR,colour:11050117},ridge:6042662});let e=Pe(15,0,0,Math.PI/2);Ra(n,e,0,1.5,2.1,4.4,{id:1});let i=2;for(let c of[1,-1]){let u=Pe(2.2,0,c*4.3,c>0?0:Math.PI);for(let h of[-1.2,1.9,5])Ra(n,u,(h-0)*c-(c>0,0),1.5,1.15,3.35,{id:i++});mt(n,ut.ASHLAR,10195067);for(let h of[-2.75,.35,3.45,6.55,9.6]){let p=c*4.3;n.box(h-.32,-.8,Math.min(p,p+c*.85),h+.32,2.9,Math.max(p,p+c*.85),{bottom:!0}),n.hexa([[h-.32,2.9,p],[h+.32,2.9,p],[h+.32,2.9,p+c*.6],[h-.32,2.9,p+c*.6]],[[h-.32,5,p],[h+.32,5,p],[h+.32,4.45,p+c*.42],[h-.32,4.45,p+c*.42]])}let d=Pe(12.4,0,c*3.1,c>0?0:Math.PI);Ra(n,d,0,1.5,.9,2.5,{id:i++})}mt(n,ut.ASHLAR,11050117),n.box(-4.55,-1,4.3,-1.95,2.8,6.5,{bottom:!0,top:!0}),Sn(n,{cx:-3.25,cz:5.35,sx:2.6,sz:2.35,eaves:2.8,pitch:48*vi,axis:"z",over:.2,verge:.2,kind:ut.TILE,colour:9325364,mode:0,gable:{kind:ut.ASHLAR,colour:11050117},gutter:!1});let s=Pe(-3.25,0,6.5,0);mt(n,ut.TIMBER,3811868),n.poly([[-.75,0],[.75,0],[.75,1.65],[.45,2.2],[0,2.45],[-.45,2.2],[-.75,1.65]].map(([c,u])=>s(c,u,.05)),s.normal),yield;let o=-8,r=2.75,a=14669504;mt(n,ut.PLASTER,a),Nn(n,o,0,r*2,r*2,0,19.4),xs(n,o,0,r*2+.3,r*2+.3),vo(n,o,0,r*2,r*2,.3,19.2,12562578),mt(n,ut.COPING,12431509);for(let c of[7.3,13,19.2])n.box(o-r-.2,c,-r-.2,o+r+.2,c+.24,r+.2);let l=Xs(o,0,r*2,r*2);for(let[c,u]of Object.entries(l)){Ra(n,u,0,14,1.9,4,{id:60,glazed:!1}),mt(n,ut.TIMBER,3748394);for(let d=14.15;d<16.9;d+=.34)n.beam(u(-.88,d,.06),u(.88,d,.06),.1,.17);c!=="right"&&Ca(n,u,0,10.9,1.02),(c==="left"||c==="front")&&Ra(n,u,0,c==="left"?2.6:3.4,.9,2.7,{id:i++})}mt(n,ut.PLASTER,a);for(let c of Object.values(Xs(o,0,r*2+.1,r*2+.1))){we(n,c,-r,19.44,r,19.95,-.3,0);for(let u of[-1.65,0,1.65])we(n,c,u-.42,19.95,u+.42,20.4,-.3,0)}for(let c of[-1,1])for(let u of[-1,1]){let d=o+c*(r-.1),h=u*(r-.1);mt(n,ut.COPING,13155229),n.box(d-.28,19.4,h-.28,d+.28,20.8,h+.28),n.frustum(d,20.8,h,.7,.7,.02,.02,1.5)}mt(n,ut.SLATE,4672341),n.cylinder(o,19.9,0,2.55,.07,15.4,8,{smooth:!1,phase:Math.PI/8,cap:!1}),mt(n,ut.LEAD,5922406);for(let c=0;c<8;c++){let u=c/8*Math.PI*2+Math.PI/8;n.beam([o+Math.cos(u)*2.58,19.9,Math.sin(u)*2.58],[o+Math.cos(u)*.08,35.3,Math.sin(u)*.08],.1)}mt(n,ut.IRON,1842204),n.beam([o,35.2,0],[o,37.2,0],.07),n.beam([o-.55,36.55,0],[o+.55,36.55,0],.06),mt(n,ut.RUST,11766326),n.cylinder(o,35.35,0,.2,.2,.3,8)}var Z_=.92,dr=Math.PI/180,bo=2375727,pr=14668722;function lu(n,t,e,i,s=3.1){mt(n,ut.IRON,1911586),n.cylinder(t,e-.3,i,.16,.12,.75,8),n.cylinder(t,e+.45,i,.065,.045,s-.45,8,{cap:!1}),n.cylinder(t,e+s*.62,i,.075,.075,.09,8),n.beam([t-.32,e+s-.22,i],[t+.32,e+s-.22,i],.035),n.cylinder(t,e+s,i,.09,.13,.07,6),mt(n,ut.LAMP,13483930),n.cylinder(t,e+s+.07,i,.12,.215,.36,4,{smooth:!1,phase:Math.PI/4,cap:!1}),mt(n,ut.IRON,1911586);for(let o=0;o<4;o++){let r=o/4*Math.PI*2+Math.PI/4;n.beam([t+Math.cos(r)*.12,e+s+.07,i+Math.sin(r)*.12],[t+Math.cos(r)*.215,e+s+.43,i+Math.sin(r)*.215],.022)}n.cylinder(t,e+s+.43,i,.29,.07,.17,4,{smooth:!1,phase:Math.PI/4}),n.cylinder(t,e+s+.6,i,.045,.012,.18,6)}function dm(n){mt(n,ut.IRON,1845794);for(let t of[-.82,.82])n.beam([-.22,0,t],[-.26,.92,t],.07,.05),n.beam([.27,0,t],[.23,.62,t],.06,.05),n.beam([-.24,.42,t],[.27,.42,t],.06,.05),n.beam([-.22,.64,t],[.25,.62,t],.075,.06);mt(n,ut.TIMBER,9067060);for(let t of[-.14,.03,.2])n.cube(t,.455,0,.14,.035,1.82);for(let[t,e]of[[-.245,.66],[-.262,.8]])n.cube(t,e,0,.032,.115,1.82)}function $_(n){mt(n,ut.TIMBER,6965808),n.cube(0,.52,0,.85,.07,1.9);for(let e of[-.95,.95]){for(let i of[-.36,.36])n.beam([i,.52,e],[i,1.02,e],.05);n.beam([-.4,1,e],[.4,1,e],.05)}mt(n,ut.IRON,1513498);for(let e of[-.45,.45])for(let i of[-.65,.65]){n.at(e,.22,i);let s=[];for(let o=0;o<12;o++){let r=o/12*Math.PI*2;s.push([0,Math.sin(r)*.22,Math.cos(r)*.22])}n.poly(s,[e>0?1:-1,0,0]),n.pop()}n.beam([0,.52,.95],[0,.85,1.65],.045);let t=(e,i,s,o,r,a,l)=>{mt(n,ut.PAINT,l),n.cube(e,i+r/2,s,o,r,a),mt(n,ut.TIMBER,2759698);for(let c of[-a*.3,a*.3])n.cube(e,i+r/2,s+c,o+.012,r+.012,.045);mt(n,ut.IRON,10123834);for(let c of[-a*.48,a*.48])n.cube(e,i+r,s+c,o+.016,.03,.05)};t(0,.56,-.45,.62,.4,.82,5057050),t(.02,.56,.45,.58,.34,.72,2439212),t(-.03,.96,-.42,.48,.22,.6,8018484)}function K_(n,t,e,i){mt(n,ut.IRON,9343116),n.cylinder(t,e,i,.2,.2,.48,10,{cap:!1}),n.cylinder(t,e+.48,i,.2,.11,.16,10,{cap:!1}),n.cylinder(t,e+.64,i,.11,.13,.09,10),n.cylinder(t,e+.16,i,.212,.212,.035,10,{cap:!1})}function fm(n,t,e,i,s=.46){let o=Math.hypot(e[0]-t[0],e[2]-t[2]),r=Math.max(1,Math.round(o/.2));mt(n,ut.WHITE,15328207);let a=(l,c,u=0)=>[t[0]+(e[0]-t[0])*l+i[0]*u,t[1]+(e[1]-t[1])*l-c,t[2]+(e[2]-t[2])*l+i[2]*u];for(let l=0;l<r;l++){let c=(l+.04)/r,u=(l+.96)/r,d=(l+.5)/r;for(let[h,p]of[[.012,i],[-.012,[-i[0],0,-i[2]]]])n.poly([a(c,0,h),a(u,0,h),a(u,s*.7,h),a(d,s,h),a(c,s*.7,h)],p,[[c*o,0],[u*o,0],[u*o,-s*.7],[d*o,-s],[c*o,-s*.7]])}mt(n,ut.PAINT,bo),n.beam([t[0],t[1]+.07,t[2]],[e[0],e[1]+.07,e[2]],.07,.2)}function*J_(n){mt(n,ut.BRICK,10245179),Nn(n,0,-3.5,3.75*2,17,0,4.25),mt(n,ut.ASHLAR,9405812),n.box(-3.75-.08,-2.1,-12.08,3.75+.08,.34,5,{bottom:!0}),vo(n,0,-3.5,3.75*2,17,.36,4.2,13483933),Sn(n,{cx:0,cz:-3.5,sx:3.75*2,sz:17,eaves:4.25,pitch:39*dr,axis:"z",over:.35,verge:.3,colour:5067871,mode:0,gable:{kind:ut.BRICK,colour:10245179},finial:!0,barge:pr}),mt(n,ut.BRICK,10245179),n.box(-4.1,0,5,3.75,6,12,{top:!0,bottom:!0}),mt(n,ut.ASHLAR,9405812),n.box(-4.18,-2.1,4.92,3.75+.08,.34,12.08,{bottom:!0}),vo(n,-.175,8.5,7.85,7,.36,5.95,13483933),mt(n,ut.COPING,13483933),n.box(-4.17,3.3,4.93,3.75+.07,3.47,12.07);let o=Sn(n,{cx:-.175,cz:8.5,sx:7.85,sz:7,eaves:6,pitch:43*dr,axis:"x",over:.35,verge:.42,colour:5067871,mode:0,gable:{kind:ut.BRICK,colour:10245179},finial:!0,barge:pr});yield;let r=Pe(-3.75,0,-3.5,-Math.PI/2),a=1;for(let T of[-10.2,-7.6,-2.2,3])se(n,r,T+3.5,.95,1.15,1.9,{id:a++,stone:13483933});for(let[T,_]of[[-5,1.15],[.4,1.7]])oi(n,r,T+3.5,.02,_,2.45,{id:a+=2,colour:5906210,mode:0,stone:13483933});let l=Pe(-4.1,0,8.5,-Math.PI/2);se(n,l,-1.55,.95,1.2,1.9,{id:12,stone:13483933}),se(n,l,1.55,.95,1.2,1.9,{id:13,stone:13483933}),se(n,l,-1.55,3.95,1.05,1.5,{id:14,stone:13483933}),se(n,l,1.55,3.95,1.05,1.5,{id:15,stone:13483933}),Ca(n,l,0,7,.46),yield;let c=Pe(3.75,0,0,Math.PI/2);for(let T of[-10,-6.8,-.6,2.6,7,10])se(n,c,-T,1,1.05,1.7,{id:a++,stone:13483933});for(let T of[7,10])se(n,c,-T,3.95,1,1.45,{id:a++,stone:13483933});oi(n,c,3.7,.02,1.4,2.4,{id:30,colour:2308654,mode:0,stone:13483933,hood:!0}),mt(n,ut.COPING,10984840);for(let T=0;T<7;T++)n.box(3.75+.1+T*.29,-2.1,-4.7,3.75+.39+T*.29,-.03-T*.22,-2.7,{bottom:!0});let u=Pe(0,0,-12,Math.PI);se(n,u,-1.7,1,1.05,1.75,{id:40,stone:13483933}),se(n,u,1.7,1,1.05,1.75,{id:41,stone:13483933}),se(n,u,0,4.6,.8,1,{id:42,stone:13483933,style:"small"});let d=Pe(-.175,0,12,0);se(n,d,-1.8,1,1.05,1.75,{id:43,stone:13483933}),se(n,d,1.8,3.95,1,1.45,{id:44,stone:13483933});for(let T of[-9.4,-1.4])Pi(n,0,4.25+3.75*Math.tan(39*dr)-.35,T,{along:"x",width:1.35,depth:.6,height:1.55,pots:4,brick:9259572});Pi(n,1.9,o-.3,8.5,{along:"z",width:1.25,depth:.6,height:1.5,pots:3,brick:9259572}),yield;let h=-8.15,p=3.78,g=3.22,y=-12.7,m=4.75;ya(n,[-3.75,p,y],[-3.75,p,m],[h,g,m],[h,g,y],{kind:ut.LEAD,colour:5594212,mode:0}),fm(n,[h,g-.02,y],[h,g-.02,m],[-1,0,0]);for(let[T,_]of[[y,-1],[m,1]])fm(n,[h,g-.02,T],[-3.75-.05,p-.02,T],[0,0,_]);let f=[],x=-7.55,E=T=>g+(T-h)/(-3.75-h)*(p-g),S=[-11.6,-7.55,-3.5,.55,4.2];for(let T of S){let _=E(x)-.2;mt(n,ut.IRON,bo),n.cylinder(x,0,T,.15,.12,.5,8),n.cylinder(x,.5,T,.075,.058,_-.7,10,{cap:!1}),n.cylinder(x,_-.32,T,.1,.13,.14,8),n.cylinder(x,1.15,T,.092,.092,.07,8),mt(n,ut.PAINT,pr),n.cylinder(x,_-.18,T,.085,.085,.06,8),mt(n,ut.PAINT,bo),n.beam([h+.15,E(h+.15)-.1,T],[-3.75,p-.1,T],.11,.16);let v=(M,P,R)=>{let U=null;for(let F=0;F<=6;F++){let W=F/6*(Math.PI/2),O=R*(1-Math.cos(W)),z=[x+M*O,_-.95+Math.sin(W)*.8+M*O*(p-g)/(-3.75-h),T+P*O];U&&n.beam(U,z,.045,.06),U=z}n.beam([x+M*.05,_-.5,T+P*.05],[x+M*R*.5,_-.18,T+P*R*.5],.03),n.beam([x+M*R*.28,_-.52,T+P*R*.28],[x+M*R*.28,_-.14,T+P*R*.28],.025)};v(1,0,1.05),v(0,1,.9),v(0,-1,.9)}mt(n,ut.PAINT,bo),n.beam([x,E(x)-.2,y+.1],[x,E(x)-.2,m-.1],.13,.18);for(let T of[-9.6,-1.45])mt(n,ut.IRON,1907997),n.beam([-5.9,E(-5.9)-.1,T],[-5.9,2.92,T],.02),mt(n,ut.LAMP,14207392),n.frustum(-5.9,2.58,T,.22,.22,.34,.34,.3),mt(n,ut.IRON,1911586),n.frustum(-5.9,2.88,T,.46,.46,.1,.1,.13),f.push([-5.9,2.7,T]);mt(n,ut.IRON,1907997),n.beam([-6.4,E(-6.4)-.1,2.35],[-6.4,2.95,2.35],.035),n.cube(-6.4,2.68,2.35,.16,.6,.6),Ca(n,Pe(-6.48,0,2.35,-Math.PI/2),0,2.68,.25),Ca(n,Pe(-6.32,0,2.35,Math.PI/2),0,2.68,.25);for(let T of[-8.9,-1])n.at(-3.75-.42,0,T,Math.PI),dm(n),n.pop();mt(n,ut.TIMBER,3352348),we(n,r,5.2+.2,1.35,5.2+1.5,1.45,0,.12),mt(n,ut.PAINT,10693150);for(let T=0;T<3;T++){let _=r(5.65+T*.4,0,.18);n.cylinder(_[0],1,_[2],.11,.15,.3,9)}for(let[T,_]of[[-3.95+0,1981034],[-1.15+3.5-.1,9054752]])mt(n,ut.PAINT,15064256),we(n,r,T-.36,1.2,T+.36,2.35,0,.03),mt(n,ut.PAINT,_),Qi(n,r,T-.31,1.25,T+.31,2.3,.06),mt(n,ut.PAINT,15260072),Qi(n,r,T-.22,1.9,T+.22,2.08,.085),Qi(n,r,T-.24,1.45,T+.24,1.53,.085);return f}function j_(n){mt(n,ut.BRICK,9325622),n.frustum(0,-1,0,4.3,4.3,3.9,3.9,5.2),mt(n,ut.COPING,12365454),n.cube(0,4.32,0,4.3,.24,4.3),n.cube(0,.1,0,4.42,.3,4.42);let t=Pe(-2,0,0,-Math.PI/2);oi(n,t,0,0,1,2,{id:70,colour:2902584,mode:0,fanlight:!1});for(let[e,i,s]of[[0,0,2.02],[Math.PI,0,-2.02],[Math.PI/2,2.02,0]])se(n,Pe(i,0,s,e),0,1.9,.8,1.15,{id:71,style:"small"});mt(n,ut.IRON,3753022),n.cube(0,5.62,0,4.7,2.35,4.7),mt(n,ut.IRON,2765358);for(let e of[4.5,5.62,6.75])n.cube(0,e,0,4.86,.11,4.86);for(let e=-2;e<=2;e++){let i=e*1.17;for(let s of[-2.38,2.38])n.cube(i,5.62,s,.09,2.35,.09),n.cube(s,5.62,i,.09,2.35,.09)}mt(n,ut.RUST,6964012),n.cube(0,6.83,0,4.6,.06,4.6),mt(n,ut.IRON,2765358);for(let e of[6.9,7.25])for(let i of[-2.3,2.3])n.beam([-2.3,e+.2,i],[2.3,e+.2,i],.035),n.beam([i,e+.2,-2.3],[i,e+.2,2.3],.035)}function Q_(n){mt(n,ut.IRON,2304042),n.cylinder(0,-.8,0,.3,.2,1.4,10),n.cylinder(0,.6,0,.17,.14,3.45,10),n.cylinder(0,4.05,0,.21,.21,.18,10),n.beam([0,4.14,0],[.05,4.14,1.7],.18),n.beam([0,4.9,0],[.03,4.2,1.35],.04),n.cylinder(0,4.2,0,.06,.03,.75,8),mt(n,ut.RUST,4862498),n.beam([.05,4.1,1.62],[0,2.75,1.72],.2),n.cylinder(0,2.55,1.72,.13,.11,.22,9),mt(n,ut.PAINT,12070943),n.cube(-.18,1.35,0,.06,.42,.42)}function tM(n){mt(n,ut.BRICK,9391415),Nn(n,0,0,3.8,6.8,-1,2.75),mt(n,ut.COPING,12365454),n.cube(0,2.82,0,4,.16,7);let t=Pe(1.9,0,0,Math.PI/2);for(let s of[-2,0,2])se(n,t,s,.75,.85,1.05,{id:80+s,style:"small"});oi(n,Pe(0,0,3.4,0),-.7,0,.9,1.95,{id:85,colour:bo,mode:0,fanlight:!1}),mt(n,ut.PAINT,pr),Nn(n,0,0,3.9,6.9,2.9,3.78);let e=[[Pe(1.95,0,0,Math.PI/2),6.9,8],[Pe(-1.95,0,0,-Math.PI/2),6.9,8],[Pe(0,0,3.45,0),3.9,4],[Pe(0,0,-3.45,Math.PI),3.9,4]],i=90;for(let[s,o,r]of e){mt(n,ut.PAINT,bo);for(let l=-o/2+.2;l<o/2;l+=.42)we(n,s,l,2.95,l+.05,3.72,0,.025);we(n,s,-o/2-.04,3.74,o/2+.04,3.88,0,.1);let a=o/r;for(let l=0;l<r;l++){let c=-o/2+(l+.5)*a;mt(n,ut.GLASS,2897470,{id:i}),Qi(n,s,c-a/2,3.88,c+a/2,5.2,-.02),mt(n,ut.PAINT,15327948),we(n,s,c-a/2,3.88,c-a/2+.055,5.2,-.03,.04),we(n,s,c-.016,3.88,c+.016,5.2,-.03,.012),we(n,s,c-a/2,4.72,c+a/2,4.765,-.03,.02)}mt(n,ut.PAINT,pr),we(n,s,-o/2-.05,5.2,o/2+.05,5.42,-.1,.06)}i++,mt(n,ut.PAINT,3814186),n.cube(0,3.45,0,3.6,.1,6.6),bp(n,{cx:0,cz:0,sx:4,sz:7,eaves:5.42,pitch:31*dr,over:.55}),mt(n,ut.PAINT,pr);for(let s of[-1.5,1.5])n.beam([0,6.4,s],[0,7.45,s],.07);mt(n,ut.TIMBER,6969926),n.box(1.95,3.02,-3.9,2.6,3.14,3.9),mt(n,ut.PAINT,15327948);for(let s=-3.8;s<=3.81;s+=.95)n.beam([2.55,3.1,s],[2.55,4.02,s],.045);n.beam([2.55,4,-3.85],[2.55,4,3.85],.05);for(let s=0;s<14;s++)mt(n,ut.TIMBER,6048825),n.cube(-.2,3-s*.215,-3.95-s*.25,1,.06,.3);mt(n,ut.PAINT,15327948);for(let s of[-.72,.32]){n.beam([s,4,-3.9],[s,1.1,-7.3],.05),n.beam([s,3.05,-3.9],[s,.05,-7.4],.09,.16);for(let o=0;o<4;o++)n.beam([s,3-o*.75,-3.95-o*.88],[s,3.95-o*.75,-3.95-o*.88],.04)}}function eM(n,t,e,i,{clear:s=!0,height:o=7.2,side:r=1}={}){mt(n,ut.IRON,1776411),n.frustum(t,e-.6,i,.42,.42,.3,.3,1.9),mt(n,ut.WHITE,14998984),n.frustum(t,e+1.3,i,.28,.28,.16,.16,o-1.3),mt(n,ut.IRON,2105376),n.cylinder(t,e+o,i,.13,.02,.42,8),n.cylinder(t,e+o+.42,i,.07,.07,.14,8);let a=[t,e+o-.55,i-.13],l=s?43*dr:0,c=[r*Math.cos(l),Math.sin(l)],u=[-r*Math.sin(l),Math.cos(l)],d=(p,g,y=0)=>[a[0]+c[0]*p+u[0]*g,a[1]+c[1]*p+u[1]*g,a[2]+y],h=(p,g,y,m)=>{mt(n,ut.PAINT,y);for(let[f,x]of[[-.02-m,-1],[.02+m,1]])n.poly([d(p,-.15,f),d(g,-.15,f),d(g,.15,f),d(p,.15,f)],[0,0,x])};h(.18,1.72,11806492,0),h(1.28,1.5,15262413,.004),mt(n,ut.IRON,1842204),n.beam(d(-.34,-.06),d(.2,0),.09,.16),mt(n,ut.SIGNAL,s?2344042:14690328),n.cube(t-r*.02,e+o-.55,i-.19,.17,.19,.03),mt(n,ut.WHITE,14275261),n.cube(t-r*.25,e+o-.55,i,.24,.3,.24),mt(n,ut.IRON,2500134);for(let p of[-.16,.16])n.beam([t+p,e,i+.95],[t+p,e+o-.9,i+.16],.03);for(let p=.3;p<o-1;p+=.3){let g=p/(o-.9);n.beam([t-.16,e+p,i+.95-g*.79],[t+.16,e+p,i+.95-g*.79],.022)}n.cube(t,e+o-1.05,i+.2,.62,.04,.46)}function nM(n,t,e,i,s){mt(n,ut.WHITE,15262414);for(let r of[i-.16,s+.16])n.cube(t,e+.6,r,.2,1.75,.2),n.frustum(t,e+1.47,r,.24,.24,.02,.02,.17);let o=(i+s)/2;for(let[r,a]of[[i,o-.04],[o+.04,s]]){for(let l of[.22,.45,.68,.92,1.18])n.cube(t,e+l,(r+a)/2,.06,.09,a-r);for(let l of[r+.05,(r+a)/2,a-.05])n.cube(t,e+.7,l,.09,1.06,.09);n.beam([t,e+.24,r+.1],[t,e+1.14,a-.1],.04,.07)}mt(n,ut.PAINT,11806492);for(let r of[-.075,.075]){let a=[];for(let l=0;l<18;l++){let c=l/18*Math.PI*2;a.push([t+r,e+.74+Math.sin(c)*.36,o+Math.cos(c)*.36])}n.poly(a,[Math.sign(r),0,0])}mt(n,ut.IRON,1776411),n.cube(t,e+1.36,o,.18,.2,.18),mt(n,ut.SIGNAL,14690328);for(let r of[-.1,.1])n.cube(t+r,e+1.37,o,.02,.11,.11)}function*pm({helpers:n,materials:t,signs:e},i,s,o,r,a){let{track:l,terrain:c}=n,u=i.station,d=u.side,h=u.zc,p=l.Y(h),g=w=>l.X(w),y=(w,D,q)=>[g(q)+w,l.Y(q)+D,q-s],m=(w,D)=>c.height(g(D)+w,D)-l.Y(D),f=n.horizonTan(g(h),p+4,h),x=ke();Xn(x,f);let E=u.building.z,S=u.platformLen/2,T=h-S,_=h+S,v=u.platformInner,M=u.platformOuter,P=Z_,R=(w,D,q,k,V,X,Y,j=1)=>{let et=Math.max(1,Math.ceil((D-w)/4));for(let ot=0;ot<et;ot++){let at=w+(D-w)*ot/et,dt=w+(D-w)*(ot+1)/et,J=[y(d*q,V,at),y(d*q,V,dt),y(d*k,X,dt),y(d*k,X,at)],Q=Math.abs(Y[1])>.7?[[at*j,q],[dt*j,q],[dt*j,k],[at*j,k]]:[[at,V],[dt,V],[dt,X],[at,X]];x.quad(J[0],J[1],J[2],J[3],Y,Q)}};for(let w=T;w<_-.05;w+=1.22){let D=Math.min(_,w+1.2);mt(x,ut.COPING,11314322);let q=(k,V,X)=>y(d*k,V,X);x.hexa([q(v-.09,P-.15,w),q(v+.52,P-.15,w),q(v+.52,P-.15,D),q(v-.09,P-.15,D)],[q(v-.09,P,w),q(v+.52,P,w),q(v+.52,P,D),q(v-.09,P,D)])}mt(x,ut.WHITE,15328468),R(T,_,v-.05,v+.08,P+.018,P+.018,[0,1,0]),mt(x,ut.BRICK,6175276),R(T,_,v+.07,v+.07,-.95,P-.14,[-d,0,0]),mt(x,ut.PAVING,9406070),R(T,_,v+.5,M,P-.004,P-.004,[0,1,0]),mt(x,ut.BRICK,9063478);let U=Math.abs(u.building.d)-3.75;R(T,E-13,M,M,-1.2,P,[d,0,0]),R(E+13,_,M,M,-1.2,P,[d,0,0]),mt(x,ut.PAVING,9406070),R(E-13,E+13,M-.01,U+.35,P-.006,P-.006,[0,1,0]),mt(x,ut.BRICK,9063478);for(let[w,D]of[[E-13,-1],[E+13,1]])x.quad(y(d*M,-1.2,w),y(d*(U+.35),-1.2,w),y(d*(U+.35),P,w),y(d*M,P,w),[0,0,D]);for(let[w,D]of[[T,-1],[_,1]]){let q=w+D*7.5,k=Math.max(-.62,Math.min(-.45,m(d*5,q)));mt(x,ut.PAVING,8353642),x.quad(y(d*v,P-.005,w),y(d*M,P-.005,w),y(d*M,k,q),y(d*v,k,q),[0,.985,D*.17]),mt(x,ut.BRICK,7815983);for(let[V,X]of[[v,-d],[M,d]])x.poly([y(d*V,-1.2,w),y(d*V,P-.01,w),y(d*V,k,q),y(d*V,-1.2,q)],[X,0,0])}yield,o(x.geometry(),t.built,s,{cast:!0,name:"station-platform"}),x=ke(),Xn(x,f),yield,mt(x,ut.WHITE,14209468);for(let[w,D]of[[T,E-13.2],[E+13.2,_]]){for(let q=w+.1;q<D;q+=.19){let k=y(d*(M-.12),P,q);x.box(k[0]-.012,k[1],k[2]-.045,k[0]+.012,k[1]+.98,k[2]+.045,{bottom:!0,side0:!0,side2:!0}),x.poly([[k[0],k[1]+.98,k[2]-.045],[k[0],k[1]+.98,k[2]+.045],[k[0],k[1]+1.08,k[2]]],[-d,0,0])}for(let q=w;q<D-.5;q+=2.4){let k=Math.min(D,q+2.4);for(let V of[.3,.78])x.beam(y(d*(M-.085),P+V,q),y(d*(M-.085),P+V,k),.03,.07);x.beam(y(d*(M-.07),P,q),y(d*(M-.07),P+1.12,q),.1)}}yield,yield;let F=(w,D,q,k)=>{let V=y(d*w,P,D);x.at(V[0],V[1],V[2],q),k(x),x.pop()};for(let w of[h-37,h-27.5,h+15,h+31])F(6.9,w,d>0?Math.PI:0,dm);F(5.5,E+15.5,.08,$_);for(let w=0;w<5;w++){let D=y(d*(6.55+w%2*.46),P,h+36+w*.36);K_(x,D[0],D[1],D[2])}for(let w of[h-41,h-32,h+20,h+26,h+41]){let D=y(d*7.05,P,w);mt(x,ut.TIMBER,5585183),x.cylinder(D[0],D[1],D[2],.28,.35,.42,9),mt(x,ut.PLASTER,3099166),x.cylinder(D[0],D[1]+.4,D[2],.33,.16,.24,7,{smooth:!1});for(let q=0;q<11;q++){mt(x,ut.PAINT,q%3===0?12595231:q%3===1?14263850:14210244);let k=q*2.4,V=.07+q%4*.065;x.cube(D[0]+Math.cos(k)*V,D[1]+.66-V*.38,D[2]+Math.sin(k)*V,.065,.05,.065)}}for(let w of i.lamps){if(w.kind!=="platform"||w.z>E-14.5&&w.z<E+13.5)continue;let D=y(w.d,P,w.z);lu(x,D[0],D[1],D[2],2.85);let q=y(w.d-d*.9,P+.025,w.z);r.push({x:q[0],y:q[1],z:q[2],r:3.1,flat:!0})}yield;let W=new qe({}),O=(w,D,q,k)=>{let V=Pe(w[0],w[1],w[2],D);W.quad(V(-q/2,-k/2,.082),V(q/2,-k/2,.082),V(q/2,k/2,.082),V(-q/2,k/2,.082),V.normal,[[0,0],[1,0],[1,1],[0,1]]),mt(x,ut.PAINT,2045224),we(x,V,-q/2-.07,-k/2-.07,q/2+.07,k/2+.07,-.05,.045)},z=d>0?-Math.PI/2:Math.PI/2;for(let w of[h-33,h+24]){let D=y(d*6.75,P+1.78,w);O(D,z,3.7,.69),mt(x,ut.PAINT,14603707);for(let q of[-1.55,1.55])x.beam(y(d*6.82,P,w+q),y(d*6.82,P+2.22,w+q),.11),x.cylinder(y(d*6.82,P+2.22,w+q)[0],y(d*6.82,P+2.22,w+q)[1],w+q-s,.075,.01,.14,8)}O(y(d*(U-.04),P+2.95,E-7.9),z,3,.55),O(y(d*(U-.39),P+3.18,E+8.5),z,3,.52),yield,o(x.geometry(),t.built,s,{cast:!0,name:"station-furniture"}),yield,o(W.geometry(),t.signMaterials[a],s,{cast:!1,name:"station-signs"}),yield,e[a].draw(i.name),yield,x=ke(),Xn(x,f);let L=y(u.building.d,P,E),C=d>0?0:Math.PI;x.at(L[0],L[1],L[2],C);let B=yield*J_(x);x.pop();for(let[w,,D]of B){let q=Math.cos(C);r.push({x:L[0]+w*q,y:L[1]+.03,z:L[2]+D*q,r:3.4,flat:!0})}yield,o(x.geometry(),t.built,s,{cast:!0,name:"station-house"}),x=ke();let N=(w,D,q,k=0,V=null)=>{let X=g(D)+w,Y=V??c.height(X,D);Xn(x,n.horizonTan(X,Y+4,D)),x.at(X,Y,D-s,k),q(x),x.pop()},A=u.waterTower;N(A.d,A.z,j_,A.d>0?0:Math.PI),yield,N(Math.sign(A.d)*4.35,A.z-5.5,Q_,A.d>0?0:Math.PI);let b=u.signalBox;N(b.d,b.z,tM,b.d>0?Math.PI:0),yield;for(let[w,D]of[[h-112,!0],[h+78,!0],[h+150,!1]]){let k=l.Y(w)-.7;Xn(x,f),eM(x,g(w)+3.95,k,w-s,{clear:D,side:1})}yield;let I=u.crossingZ;Xn(x,n.horizonTan(g(I),l.Y(I)+1,I));let H=2.5;for(let[w,D]of[[-.64,.64],[-3.3,-.87],[.87,3.3]]){let q=Math.round((D-w)/.27);for(let k=0;k<q;k++){let V=w+(D-w)*k/q,X=w+(D-w)*(k+1)/q-.02;mt(x,ut.TIMBER,k%3===0?5391930:4602414);let Y=(j,et,ot)=>y(j,et,ot);x.hexa([Y(V,-.2,I-H),Y(X,-.2,I-H),Y(X,-.2,I+H),Y(V,-.2,I+H)],[Y(V,-.012,I-H),Y(X,-.012,I-H),Y(X,-.012,I+H),Y(V,-.012,I+H)],{bottom:!0})}}for(let w of[-1,1]){let D=[3.3,4.3,5.8,7.6,9.6];for(let k=0;k<D.length-1;k++){let V=(j,et)=>et===0?-.025:et===D.length-1?m(w*j,I)+.02:Math.max(m(w*j,I)+.06,-.03-(j-3.3)*.13),X=V(D[k],k),Y=V(D[k+1],k+1);mt(x,ut.GRAVEL,10127982),x.quad(y(w*D[k],X,I-H),y(w*D[k],X,I+H),y(w*D[k+1],Y,I+H),y(w*D[k+1],Y,I-H),[0,1,0]);for(let j of[-1,1])x.quad(y(w*D[k],-.9,I+j*H),y(w*D[k+1],-.9,I+j*H),y(w*D[k+1],Y,I+j*H),y(w*D[k],X,I+j*H),[0,0,j])}let q=g(I)+w*3.85;nM(x,q,l.Y(I)-.1,I-H+.05-s,I+H-.05-s),lu(x,g(I)+w*4.6,l.Y(I)-.45,I-w*(H+.9)-s,2.7),r.push({x:g(I)+w*4.6,y:l.Y(I)-.02,z:I-w*(H+.9)-s,r:3,flat:!0})}N(d*6.9,I+5.6,w=>{mt(w,ut.BRICK,9654586),Nn(w,0,0,2.6,3,-.8,2.35),se(w,Pe(-d*1.3,0,0,-d*Math.PI/2),0,.95,.9,1,{id:66,style:"small"}),oi(w,Pe(0,0,-1.5,Math.PI),0,0,.85,1.85,{id:67,colour:bo,mode:0,fanlight:!1});let D=Sn(w,{cx:0,cz:0,sx:2.6,sz:3,eaves:2.35,pitch:40*dr,axis:"z",over:.25,verge:.22,mode:0,gable:{kind:ut.BRICK,colour:9654586},finial:!0,gutter:!1});Pi(w,.6,D-.35,.7,{width:.45,depth:.45,height:.75,pots:1})}),o(x.geometry(),t.built,s,{cast:!0,name:"station-yard"})}var iM=48,sM=new Set(["station-furniture","station-signs","gardens","street-lamps","churchyard"]);function mm(n){let{ctx:t,materials:e}=n,{scene:i,origin:s}=t,o=um(),r=[],a=0;function l(){return o.map((u,d)=>{let h=ts(u,e.builtInst,iM,{name:`houses-${d}`});return i.add(h),h})}r.push(l());function*c(u,d,h,p){let{helpers:g}=u,{track:y,terrain:m}=g,f=m.features(d).plan,x=Math.round(f.zc),E=[],S=a++%e.signMaterials.length;p.focus={z:f.zc,x:y.X(f.zc)},yield*pm(u,f,x,h,E,S),yield;let T=r.pop()??l();p.houseSet=T;let _=Array.from({length:lm},()=>[]);f.houses.forEach((b,I)=>{let H=y.X(b.z)+b.d,w=m.height(H,b.z)-.04;_[b.variant].push({x:H,y:w,z:b.z-x,yaw:b.yaw,sx:b.scale,sy:b.scale*(.96+Wt(I,5)*.1),sz:b.scale,d0:Wt(d.seed,I,1),d1:g.horizonTan(H,w+4,b.z),d2:0,d3:b.tint})}),_.forEach((b,I)=>{cr(T[I],b),T[I].visible=b.length>0,s.anchor(T[I],x)}),p.disposers.push(()=>{for(let b of T)b.count=0,b.visible=!1,s.release(b);r.push(T)}),yield;let v=ke(),M=f.church,P=y.X(M.z)+M.d,R=m.height(P,M.z)-.02,U=g.horizonTan(P,R+9,M.z);Xn(v,U);let F=M.yaw+(M.d<0?Math.PI:0);v.at(P,R,M.z-x,F),yield*hm(v),v.pop(),yield,h(v.geometry(),e.built,x,{cast:!0,name:"church"}),v=ke(),Xn(v,U),yield;let W=Math.cos(F),O=Math.sin(F),z=(b,I)=>{let H=P+b*W+I*O,w=M.z-b*O+I*W;return[H,m.height(H,w),w]};for(let b=0;b<46;b++){let I=-13+Wt(b,11)*29,H=(Wt(b,12)<.7?1:-1)*(7.6+Math.floor(Wt(b,13)*3)*1.7);if(I>-5.6&&I<-.9&&H>0&&H<11)continue;let[w,D,q]=z(I,H);mt(v,ut.COPING,Wt(b,14)<.3?7828844:10262154),v.at(w,D,q-x,F+Math.PI/2+(Wt(b,15)-.5)*.25);let k=.55+Wt(b,16)*.5,V=.45+Wt(b,17)*.22;Wt(b,18)<.12?(v.box(-.07,-.2,-.06,.07,k+.45,.06),v.box(-.3,k+.05,-.06,.3,k+.2,.06)):(v.box(-V/2,-.2,-.065,V/2,k,.065),v.frustum(0,k,0,V,.13,V*.45,.13,.14)),v.pop()}let L=[[-15.5,12.5],[18.5,12.5],[18.5,-12.5],[-15.5,-12.5]];for(let b=0;b<4;b++){let I=L[b],H=L[(b+1)%4],w=Math.hypot(H[0]-I[0],H[1]-I[1]),D=Math.ceil(w/2.4);for(let q=0;q<D;q++){if(b===0&&Math.abs(I[0]+(H[0]-I[0])*(q+.5)/D+3.25)<1.8)continue;let k=z(I[0]+(H[0]-I[0])*q/D,I[1]+(H[1]-I[1])*q/D),V=z(I[0]+(H[0]-I[0])*(q+1)/D,I[1]+(H[1]-I[1])*(q+1)/D);h0(v,k,V,x,"stone",1.05)}}yield,h(v.geometry(),e.built,x,{cast:!0,name:"churchyard"}),v=ke(),Xn(v,g.horizonTan(y.X(f.zc)+f.side*40,y.Y(f.zc)+2,f.zc));let C=(b,I)=>f.lanes.some(H=>Math.abs(I-H.z)<H.width/2+.9&&b>Math.min(H.d0,H.d1)-1&&b<Math.max(H.d0,H.d1)+1),B=(b,I)=>{let H=y.X(I)+b;return[H,m.height(H,I),I]},N=0;for(let b=0;b<f.houses.length;b++){let I=f.houses[b],H=f.streets.find(dt=>Math.abs(I.d-dt.d)<dt.width/2+9.5&&I.z>dt.z0-4&&I.z<dt.z1+4);if(!H)continue;let w=Math.sign(I.d-H.d),D=H.d+w*(H.width/2+1.25),q=Wt(d.seed,b,21),k=q<.4?"stone":q<.62?"brick":q<.84?"picket":"paling",V=k==="picket"?.92:k==="paling"?1.12:.88,X=4.4;for(let dt=I.z-X;dt<I.z+X-.2;dt+=1.85){let J=Math.min(I.z+X,dt+1.85);Math.abs((dt+J)/2-I.z)<.95||C(D,(dt+J)/2)||h0(v,B(D,dt),B(D,J),x,k,V)}let Y=I.d-w*3;mt(v,ut.PAVING,9274484);let j=B(D,I.z-.55),et=B(D,I.z+.55),ot=B(Y,I.z+.55),at=B(Y,I.z-.55);if(v.quad(...[j,et,ot,at].map(([dt,J,Q])=>[dt,J+.045,Q-x]),[0,1,0]),q>.3){let dt=I.d+w*4.6;for(let J=0;J<5;J++){let Q=D+(dt-D)*J/5,st=D+(dt-D)*(J+1)/5;C((Q+st)/2,I.z+X)||h0(v,B(Q,I.z+X),B(st,I.z+X),x,q>.65?"paling":"stone",.95)}}++N%7===0&&(yield)}yield,h(v.geometry(),e.built,x,{cast:!0,name:"gardens"}),v=ke(),Xn(v,g.horizonTan(y.X(f.zc),y.Y(f.zc)+4,f.zc));for(let b of f.lamps){if(b.kind!=="street"||C(b.d,b.z))continue;let[I,H,w]=B(b.d,b.z);lu(v,I,H,w-x,3.45),E.push({x:I,y:H,z:w-x,r:4.6})}yield,h(v.geometry(),e.built,x,{cast:!0,name:"street-lamps"});let A=new qe({});for(let b=0;b<E.length;b++){let I=E[b],H=I.flat?1:2,w=[];for(let D=0;D<=H;D++)for(let q=0;q<=H;q++){let k=q/H,V=D/H,X=I.x+(k-.5)*2*I.r,Y=I.z+(V-.5)*2*I.r,j=I.flat?I.y:m.height(X,Y+x,!1)+.1;w.push({p:[X,j,Y],uv:[k,V]})}for(let D=0;D<H;D++)for(let q=0;q<H;q++){let k=D*(H+1)+q,V=[w[k],w[k+1],w[k+H+2],w[k+H+1]];A.quad(V[0].p,V[1].p,V[2].p,V[3].p,[0,1,0],V.map(X=>X.uv))}b%10===9&&(yield)}if(A.size){let b=h(A.geometry(),e.glow,x,{cast:!1,receive:!1,name:"lamp-pools",renderOrder:6});b&&p.nightMeshes.push(b)}}return{build:c,update(u,d){if(!u.houseSet||!u.focus)return;let h=d.cameraTrue,p=Math.hypot(h.x-u.focus.x,h.z-u.focus.z),g=p<420;for(let y of u.houseSet)y.castShadow=g;for(let y of u.meshes)y.name!=="lamp-pools"&&(y.castShadow=g&&y.userData.cast,sM.has(y.name)&&(y.visible=p<950))},warmup(u){let d=r[r.length-1];if(d)for(let h of d)u?(h.userData.warmCount=h.count,h.count=Math.max(1,h.count)):h.count=h.userData.warmCount??0},prefabs:o}}function h0(n,t,e,i,s,o){let r=e[0]-t[0],a=e[2]-t[2],l=Math.hypot(r,a);if(l<.1)return;let c=r/l,u=a/l,d=-u,h=c,p=(y,m,f)=>[t[0]+r*y+d*m,t[1]+(e[1]-t[1])*y+f,t[2]+a*y-i+h*m],g=(y,m,f,x=0,E=1)=>n.hexa([p(x,-y,m),p(E,-y,m),p(E,y,m),p(x,y,m)],[p(x,-y,f),p(E,-y,f),p(E,y,f),p(x,y,f)]);if(s==="stone"||s==="brick")mt(n,s==="stone"?ut.ASHLAR:ut.BRICK,s==="stone"?9734775:9062966),g(.15,-.35,o),mt(n,ut.COPING,10787720),g(.2,o,o+.1);else{let y=s==="picket";mt(n,y?ut.WHITE:ut.TIMBER,y?14472640:6968894);let m=y?.17:.24,f=y?.035:.075;for(let x=m/2;x<l;x+=m){let E=x/l,S=Wt(Math.round(t[2]*10),Math.round(x*100))*.07;n.beam(p(E,0,-.1),p(E,S*.3,o-S),f*1.6,.025)}for(let x of[o*.28,o*.76])n.beam(p(0,.03,x),p(1,.03,x),.03,.065);n.beam(p(0,.05,-.2),p(0,.05,o+.1),.09)}}var gm=6.75,mr=2.7,vm=[[-.74,-.2],[-.38,-.2],[.38,-.2],[.74,-.2],[-.58,-.72],[.58,-.72]];function oM(){let n=ke();mt(n,ut.TIMBER,5588538),n.cylinder(0,-12.5,0,.155,.1,12.5,7,{cap:!0});for(let[t,e]of[[-.34,.92],[-.86,.74]]){mt(n,ut.TIMBER,4865329),n.cube(0,t,.1,e*2,.1,.085),mt(n,ut.IRON,2763304);for(let i of[-1,1])n.beam([i*e*.55,t-.04,.11],[i*.06,t-.42,.11],.03)}for(let[t,e]of vm)mt(n,ut.IRON,2105376),n.cube(t,e-.075,.1,.024,.09,.024),mt(n,ut.PAINT,14212566),n.cylinder(t,e-.05,.1,.042,.036,.075,6),n.cylinder(t,e+.025,.1,.026,.018,.03,6);return mt(n,ut.IRON,3354924),n.cylinder(0,0,0,.115,.04,.09,7),n.geometry()}function rM(){let n=ke();return mt(n,ut.TIMBER,7168078),n.frustum(0,-.45,0,.14,.13,.12,.11,1.56,{top:!0,bottom:!0}),n.frustum(0,1.11,0,.12,.11,.045,.04,.075),n.geometry()}function aM(){let n=ke();return mt(n,ut.TIMBER,7826006),n.cube(.07,0,.5,.034,.1,1.04),n.geometry()}function cM(){let n=ke();mt(n,ut.STONE,9406330),n.frustum(0,-.4,0,.075,.075,.062,.062,.92),mt(n,ut.WHITE,12433060),n.cube(0,.6,0,.17,.15,.05),mt(n,ut.IRON,2104603);for(let t of[-.027,.027])n.cube(0,.6,t,.11,.018,.005);return n.geometry()}function xm(n=!1){let t=ke(),e=.66,i=n?1.16:1.24,s=18,o=n?900:100,r=()=>Wt(++o,5151),a=(m,f)=>{let x=Math.min(255,Math.round((m>>16&255)*f)),E=Math.min(255,Math.round((m>>8&255)*f)),S=Math.min(255,Math.round((m&255)*f));return x<<16|E<<8|S},l=n?[10521174,9271370]:[12557650,11702346],c=[];for(let m=0;m<=s;m++){let f=m/s*Math.PI*2,x=Math.sin(f),E=Math.cos(f),S=x<-.66?n?.86:.9:x>0&&n?.93:1,T=x<0?1+.09*Math.min(1,-x*1.6):1;c.push([E*T,x*S])}c[s]=c[0];let u=[-i/2,-i/2+.09,-.2,.2,i/2-.09,i/2],d=[e*.93,e,e*.985,e*.975,e,e*.93],h=u.map(()=>Array.from({length:s},()=>1+(r()-.5)*(n?.085:.045))),p=e*.9,g=(m,f)=>d[m]*h[m][f%s];for(let m=0;m<u.length-1;m++)for(let f=0;f<s;f++){let[x,E]=c[f],[S,T]=c[f+1],_=R=>({aColor:ks(a(l[0],1-.52*Math.pow(Math.max(0,-R),.7)))});mt(t,ut.STRAW,l[0]);let v=(R,U,F,W)=>[R,p+W*U,F*U],M=f/s*4.1,P=(f+1)/s*4.1;t.quad(v(u[m],g(m,f),x,E),v(u[m],g(m,f+1),S,T),v(u[m+1],g(m+1,f+1),S,T),v(u[m+1],g(m+1,f),x,E),[[0,E,x],[0,T,S],[0,T,S],[0,E,x]],[[u[m],M],[u[m],P],[u[m+1],P],[u[m+1],M]],[_(E),_(T),_(T),_(E)])}for(let m of[-1,1]){let f=[.93,.8,.69,.55,.43,.29,.16,0],x=m<0?0:u.length-1;for(let E=0;E<f.length-1;E++)for(let S=0;S<s;S++){let[T,_]=c[S],[v,M]=c[S+1],P=Math.max(0,-(_+M)/2),R=E%2?n?9073728:11045184:n?10455378:12755029;mt(t,ut.STRAW,a(R,(1-.42*P)*(.93+r()*.14)*(E>4?.86:1)));let U=W=>m*(i/2+(.93-W)*(n?.035:.065)),F=(W,O,z,L)=>{let C=W===0?0:1+(Wt(Math.round(W*100),L%s,n?78:77)-.5)*.17,B=W===.93?g(x,L)/e:W*C;return[U(W),p+z*e*B,O*e*B]};t.quad(F(f[E],T,_,S),F(f[E],v,M,S+1),F(f[E+1],v,M,S+1),F(f[E+1],T,_,S),[m,0,0])}}let y=[];for(let m=0;m<22;m++){let f=m/22*Math.PI*2,x=.84+r()*.2;y.push([Math.cos(f)*(i/2+.12)*x,.075,Math.sin(f)*.82*x])}mt(t,ut.STRAW,n?3418127:4207119),t.poly(y,[0,1,0]);for(let m=0;m<70;m++){let f=r()*Math.PI*2,x=.8+r()*r()*.75,E=Math.cos(f)*(i/2+.06)*x,S=Math.sin(f)*.76*x,T=f+(r()-.5)*2.2,_=.14+r()*.26,v=r()<.3?.07+r()*.13:.015,M=Math.cos(T)*_,P=Math.sin(T)*_,R=-Math.sin(T)*.012,U=Math.cos(T)*.012;mt(t,ut.STRAW,a(l[m%2],.85+r()*.45)),t.poly([[E-R,.09,S-U],[E+R,.09,S+U],[E+M,.09+v,S+P]],[0,1,0])}return t.geometry()}function lM(){let n=ke(),t=0,e=()=>Wt(++t,7373),i=[9142902,7695715,9865850,6643285,8351580],s=(1+Math.sqrt(5))/2,o=[[-1,s,0],[1,s,0],[-1,-s,0],[1,-s,0],[0,-1,s],[0,1,s],[0,-1,-s],[0,1,-s],[s,0,-1],[s,0,1],[-s,0,-1],[-s,0,1]],r=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];for(let a=0;a<13;a++){let l=(e()-.5)*.85,c=(e()-.5)*.85,u=.018+e()*e()*e()*.06,d=.75+e()*.7,h=.4+e()*.45,p=.75+e()*.7,g=e()*6.283,y=Math.cos(g),m=Math.sin(g),f=u*h*.22,x=o.map(([E,S,T])=>{let _=u/1.9*(.62+e()*.76),v=E*_*d,M=S*_*h,P=T*_*p;return[l+v*y-P*m,f+M,c+v*m+P*y]});mt(n,ut.STONE,i[Math.floor(e()*i.length)]);for(let[E,S,T]of r){let _=x[E],v=x[S],M=x[T],P=v[0]-_[0],R=v[1]-_[1],U=v[2]-_[2],F=M[0]-_[0],W=M[1]-_[1],O=M[2]-_[2],z=R*O-U*W,L=U*F-P*O,C=P*W-R*F,B=Math.hypot(z,L,C)||1;z/=B,L=L/B+.45,C/=B;let N=Math.hypot(z,L,C)||1;n.poly([_,v,M],[z/N,L/N,C/N])}}return n.geometry()}function uM(){let n=ke(),t=0,e=()=>Wt(++t,9191),i=[9274228,7103834,10720380,5524803,8612690,8026224];for(let s=0;s<74;s++){let o=(e()-.5)*1.1,r=(e()-.5)*1.1,a=.008+e()*e()*.024,l=e()*6.283,c=[0,1,2,3].map(d=>{let h=l+d/4*Math.PI*2+(e()-.5)*.9,p=a*(.7+e()*.8);return[o+Math.cos(h)*p,.004,r+Math.sin(h)*p]}),u=[o+(e()-.5)*a,.004+a*(.55+e()*.5),r+(e()-.5)*a];mt(n,ut.STONE,i[Math.floor(e()*i.length)]);for(let d=0;d<4;d++){let h=c[d],p=c[(d+1)%4],g=(h[0]+p[0])/2-o,y=(h[2]+p[2])/2-r,m=Math.hypot(g,y)||1;n.poly([u,h,p],[g/m*.55,.83,y/m*.55])}}return n.geometry()}function hM(){let n=ke(),t=0,e=()=>Wt(++t,4242);[[-.3,.06,.64],[.06,.32,.58],[.32,.58,.5],[.58,.8,.43],[.8,.98,.37]].forEach(([s,o,r],a)=>{let l=-1.04+a%2*.1;for(;l<1;){let c=Math.min(.22+e()*.34,1.04-l),u=[8617324,7301724,9406324,6249550,7170640][Math.floor(e()*5)];mt(n,ut.STONE,u);let d=()=>(e()-.5)*.055,h=r/2;n.hexa([[-h+d(),s,l+.008],[h+d(),s,l+.008],[h+d(),s,l+c-.008],[-h+d(),s,l+c-.008]],[[-h*.94+d(),o+d()*.5,l+.02+d()],[h*.94+d(),o+d()*.5,l+.02+d()],[h*.94+d(),o+d()*.5,l+c-.02+d()],[-h*.94+d(),o+d()*.5,l+c-.02+d()]],{bottom:!0}),l+=c}});for(let s=-1;s<.98;s+=.135){let o=[9143410,7696479,6974796][Math.floor(e()*3)];mt(n,ut.STONE,o);let r=.16+e()*.13,a=.05+e()*.05,l=.17+e()*.05;n.hexa([[-l,.97,s],[l,.97,s],[l,.97,s+.1],[-l,.97,s+.1]],[[-l*.7,.97+r,s+a],[l*.6,.97+r*.9,s+a],[l*.6,.97+r*.9,s+a+.075],[-l*.7,.97+r,s+a+.075]],{bottom:!0})}return n.geometry()}function fM(){let n=ke(),t=[[-1.03,-.46,1.06,7104344],[-.46,.04,.86,5591871],[.04,.62,1.12,7695965],[.62,1.03,.95,5197119]];for(let[e,i,s,o]of t)mt(n,ut.STONE,o),n.hexa([[-.31,-.3,e],[.31,-.3,e],[.31,-.3,i],[-.31,-.3,i]],[[-.16,s,e+.05],[.16,s-.07,e+.05],[.14,s-.02,i-.05],[-.18,s-.09,i-.05]],{bottom:!0});return n.geometry()}function ym({ctx:n,helpers:t,materials:e},i){let{scene:s,origin:o}=n,{track:r,terrain:a}=t,l=new Map;function c(J,Q,st,ct,{capNear:ht,capFar:yt,near:xt,far:rt,cast:K=!0,material:Mt=e.builtInst}){let gt=(St,pt,Et)=>{let tt=ts(St,Mt,pt,{name:`${J}-${Et}`});return tt.frustumCulled=!0,s.add(tt),tt};return{kinds:Q,nearMesh:ht?gt(st,ht,"near"):null,farMesh:gt(ct??st,yt,"far"),near:xt,far:rt,cast:K}}let u=e.hay,d=e.grit,h=[c("poles","poles",oM(),null,{capNear:24,capFar:90,near:190,far:1500}),c("posts","posts",rM(),null,{capNear:220,capFar:900,near:110,far:520}),c("rails","rails",aM(),null,{capNear:440,capFar:1800,near:110,far:520}),c("mileposts","miles",cM(),null,{capNear:0,capFar:16,near:0,far:700}),c("bales","bales",xm(),null,{capNear:48,capFar:150,near:170,far:1100,material:u}),c("bales-old","oldBales",xm(!0),null,{capNear:28,capFar:90,near:170,far:1100,material:u}),c("ballast-toe","toe",lM(),null,{capNear:0,capFar:560,near:0,far:38,cast:!1,material:d}),c("ballast-grit","toe",uM(),null,{capNear:0,capFar:220,near:0,far:30,cast:!1,material:d}),c("drystone","walls",hM(),fM(),{capNear:230,capFar:1300,near:150,far:1100}),...i.map((J,Q)=>c(`farm-${Q}`,`farm${Q}`,J,null,{capNear:6,capFar:24,near:330,far:2300}))],p=360,g=new On;{let Q=[],st=[];for(let ct=0;ct<=12;ct++)for(let ht of[-1,1])Q.push(ct/12,ht,0);for(let ct=0;ct<12;ct++){let ht=ct*2;st.push(ht,ht+1,ht+2,ht+2,ht+1,ht+3)}g.setAttribute("position",new le(Q,3)),g.setIndex(st)}let y=new Je(new Float32Array(p*4),4),m=new Je(new Float32Array(p*4),4);g.setAttribute("iA",y),g.setAttribute("iB",m),g.instanceCount=0;let f=new ae(g,e.wire);f.name="telegraph-wires",f.frustumCulled=!1,f.matrixAutoUpdate=!1,f.visible=!1,s.add(f);let x=new Map;function E(J,Q){for(let st of[-Q,0,Q]){let ct=a.lineStateAt(J+st);if(ct.tunnel||ct.bridge)return!0}return!1}function S(J,Q=150){for(let st of n.world.layout.inRange(J-Q-400,J+Q+400)){if(st.type!=="town")continue;let ct=a.features(st).plan;if(Math.abs(J-ct.zc)<Q)return ct}return null}function T(J){let Q=x.get(J);if(Q!==void 0)return Q;let st=J*Fl+(Wt(J,301)-.5)*4,ct=S(st,170);if(E(st,16)||ct&&ct.side>0&&Math.abs(st-ct.zc)<62||ct&&Math.abs(st-ct.station.crossingZ)<5)Q=null;else{let yt=t.lineAt(st,{}),xt=yt.x+yt.sx*gm,rt=st+yt.sz*gm,K=a.height(xt,rt),Mt=a.waterLevelAt(xt,rt);if(Mt!==null&&K<Mt+.2)Q=null;else{let gt=Math.max(K+7.3+Wt(J,302)*.45,yt.y+5.3);Q={z:rt,x:xt,y:gt,sx:yt.sx,sz:yt.sz,heading:yt.heading,roll:(Wt(J,303)-.5)*.035,horizon:t.horizonTan(xt,gt-2,rt),k:J}}}return x.set(J,Q),x.size>900&&x.delete(x.keys().next().value),Q}let _=24,v=(J,Q)=>Q*(10.1+.8*Math.sin(J*.021+Q*2)+.35*Math.sin(J*.0067+Q)),M=new Map;function P(J,Q){let st=J*2+(Q>0?1:0),ct=M.get(st);if(ct!==void 0)return ct;let ht=J*mr,yt=ht>fs.z0-120&&ht<fs.z1+40;if(ct=Q>0&&!yt&&Wt(Math.floor((ht-170)/430),Q,321)<.5,ct&&(ct=!E(ht,22)&&!S(ht,168)),ct){let xt=r.X(ht)+v(ht,Q),rt=a.height(xt,ht,!1),K=a.waterLevelAt(xt,ht);(K!==null&&rt<K+.25||rt-r.Y(ht)>5.5||rt-r.Y(ht)<-7||a.biomeAt(ht).pine>.55)&&(ct=!1)}return M.set(st,ct),M.size>5e3&&M.delete(M.keys().next().value),ct}function R(J,Q){if(!P(J,Q))return!1;let st=1;for(let ct=1;st<_&&P(J-ct,Q);ct++)st++;for(let ct=1;st<_&&P(J+ct,Q);ct++)st++;return st>=_}function U(J,Q,st,ct,ht){let yt=st.x-Q.x,xt=st.y-Q.y,rt=st.z-Q.z,K=Math.hypot(yt,rt);for(let[Mt,gt]of[[.52,327],[.94,328]])J.rails.push({x:Q.x,y:Q.y+Mt+(Wt(ct,1,gt)-.5)*.05,z:Q.z,yaw:Math.atan2(yt,rt),pitch:-Math.atan2(xt+(Wt(ct,2,gt+7)-.5)*.05,K),sz:Math.hypot(K,xt),d0:Wt(ct,3,gt+3),d1:ht})}function F(J,Q,st,ct,ht,yt){let xt=Q,rt=4+Math.floor(Wt(ht,ct,331)*4);for(let K=1;K<=rt;K++){let Mt=Q.z+(Wt(ht+K,ct,332)-.5)*.5,gt=Q.x+ct*K*mr,St=a.height(gt,Mt),pt=a.waterLevelAt(gt,Mt);if(pt!==null&&St<pt+.25||Math.abs(St-xt.y)>1.1)break;let Et={x:gt,y:St,z:Mt};U(J,xt,Et,ht*31+K+ct,yt),J.posts.push({x:gt,y:St,z:Mt,yaw:Math.PI/2+(Wt(ht+K,ct,333)-.5)*.3,roll:(Wt(ht+K,ct,334)-.5)*.13,sx:K===rt?1.6:1,sz:K===rt?1.6:1,sy:K===rt?1.1:.9+Wt(ht+K,ct,335)*.12,d0:Wt(ht+K,ct,336),d1:yt}),xt=Et}}function W(J,Q,st){for(let ht=0;ht*.5<$e;ht++){let yt=J.z0+ht*.5;if(ht%16===0&&E(yt+5,6)){ht+=15;continue}for(let xt of[-1,1]){let rt=St=>Wt(J.index*4099+ht,xt,700+St),K=xt*(3.12+rt(1)*rt(1)*1.45),Mt=yt+rt(2)*.5;if(Mt>=J.z0+$e)continue;let gt=r.X(Mt);Q.items.toe.push({x:gt+K,y:st(K,Mt-J.z0)+.006,z:Mt,yaw:rt(3)*Math.PI*2,sx:.75+rt(4)*.6,sy:.7+rt(5)*.6,sz:.75+rt(4)*.6,d0:rt(6),d1:st.horizon(K,Mt)})}}}function*O(J,Q,st){let ct=J.z0,ht=ct+$e,yt=t.groundSampler(J),xt=Q.items;for(let gt=Math.ceil((ct-2)/Fl);;gt++){let St=T(gt);if(St===null){if(gt*Fl>=ht)break;continue}if(St.z>=ht)break;if(St.z<ct)continue;xt.poles.push({x:St.x,y:St.y,z:St.z,yaw:St.heading,roll:St.roll,d0:Wt(gt,304),d1:St.horizon,d3:0});let pt=T(gt+1);!pt||pt.z-St.z>60||vm.forEach(([Et,tt],vt)=>{let Z=G=>[G.x+G.sx*Et-Math.sin(G.heading)*-.1,G.y+tt+.02,G.z+G.sz*Et+Math.cos(G.heading)*.1];xt.wires.push({a:Z(St),b:Z(pt),sag:.72+Wt(gt,310+vt)*.34})})}yield;for(let gt of[-1,1]){let St=null,pt=Math.ceil(ct/mr);for(let Et=pt-1;Et*mr<=ht+mr;Et++){if(!R(Et,gt)){St=null;continue}let tt=Et*mr,vt=v(tt,gt),Z=r.X(tt)+vt,G=tt>=ct&&tt<=ht?yt.height(vt,tt):a.height(Z,tt),lt=yt.horizon(vt,Math.min(ht,Math.max(ct,tt))),It={x:Z,y:G,z:tt};if(St&&St.z>=ct&&St.z<ht&&U(xt,St,It,Et*2+gt,lt),tt>=ct&&tt<ht){let _t=!R(Et-1,gt),Lt=!R(Et+1,gt),Nt=_t||Lt;xt.posts.push({x:Z,y:G,z:tt,yaw:Math.atan2(r.slopeX(tt),1)+(Wt(Et,gt,323)-.5)*.3,roll:(Wt(Et,gt,324)-.5)*.09,sx:Nt?1.7:1,sz:Nt?1.7:1,sy:Nt?1.14:.93+Wt(Et,gt,325)*.14,d0:Wt(Et,gt,326),d1:lt}),Nt&&F(xt,It,vt,gt,Et,lt)}St=It}}yield;let rt=r.sOfZ(ct),K=r.sOfZ(ht);for(let gt=Math.ceil(rt/Ol);gt*Ol<K;gt++){let St=r.zOfS(gt*Ol);if(E(St,8)||S(St,70))continue;let pt=t.lineAt(St,{}),Et=-6.9,tt=pt.x+pt.sx*Et;xt.miles.push({x:tt,y:yt.height(Et,St),z:St+pt.sz*Et,yaw:pt.heading,d0:.5,d1:yt.horizon(Et,St)})}yield;let Mt={biome:a.biomeAt(ct+100)};B(J,Q,yt),yield,st.horizon=yt.horizon,W(J,Q,st),yield,yield*A(J,Q,Mt.biome)}let z=(J,Q,st,ct)=>{let ht=J.trees?.data;if(!ht)return 0;let yt=0,xt=st-J.z0,rt=ct*ct;for(let K=0;K<ht.length;K+=8){let Mt=ht[K]-Q,gt=ht[K+2]-xt;if(Mt*Mt+gt*gt<rt&&++yt>1)break}return yt};function L(J,Q,st,ct){let ht=a.height(J,Q,!1),yt=Math.max(Math.abs(a.height(J+ct,Q,!1)-ht),Math.abs(a.height(J-ct,Q,!1)-ht),Math.abs(a.height(J,Q+ct,!1)-ht),Math.abs(a.height(J,Q-ct,!1)-ht))/ct;if(yt>.11)return null;for(let[xt,rt]of[[0,0],[ct*2,0],[-ct*2,0],[0,ct*2],[0,-ct*2]]){let K=a.waterLevelAt(J+xt,Q+rt);if(K!==null&&a.height(J+xt,Q+rt,!1)<K+1.2)return null}return a.townInfluence(J,Q)||a.forestAt(J,Q,ht,yt,st,a.biomeAt(Q))>.28?null:ht}function C(J,Q){let st=J.index;if(!(Wt(st,401)>.55))for(let ct=0;ct<7;ct++){let ht=Z=>Wt(st,ct*31+Z,402),yt=ht(1)<.5?-1:1,xt=yt*(52+ht(2)*ht(2)*230),rt=J.z0+30+ht(3)*140;if(E(rt,90)||S(rt,330))continue;let K=r.X(rt)+xt;if(L(K,rt,xt,14)===null||z(J,K,rt,17)>1)continue;let Mt=(yt>0?-Math.PI/2:Math.PI/2)+(ht(4)-.5)*1.1,gt=Math.sin(Mt),St=Math.cos(Mt),pt=St,Et=-gt,tt=(Z,G,lt,It,_t,Lt)=>{let Nt=K+pt*G+gt*lt,wt=rt+Et*G+St*lt,At=a.height(Nt,wt)-.05;Q.items[`farm${Z}`].push({x:Nt,y:At,z:wt,yaw:Mt+It,sx:_t,sy:_t,sz:_t,d0:ht(Lt),d1:t.horizonTan(Nt,At+4,wt),d3:ht(Lt+1)})};tt(ht(5)<.6?4:2,0,0,0,1.02,6),tt(5,13.5,8,-Math.PI/2,1,8),ht(10)<.55&&tt(5,-4,21,Math.PI,.78,11),ht(13)<.4&&tt(1,-14,3,Math.PI/2,.92,14),Q.yards.push({x:K,z:rt,rx:pt,rz:Et,fx:gt,fz:St});let vt=[[-21,-7],[22,-7],[22,27],[-21,27]].map(([Z,G])=>[K+pt*Z+gt*G,rt+Et*Z+St*G]);for(let Z=0;Z<3;Z++)N(Q,vt[Z],vt[Z+1],Z===2?.18:0);for(let Z=0;Z<7;Z++){let G=20-Z%4*1.35,lt=-1+Math.floor(Z/4)*1.5,It=K+pt*G+gt*lt,_t=rt+Et*G+St*lt;Q.items[Z%3===1?"oldBales":"bales"].push({x:It,y:a.height(It,_t)-.1+(Z>=4?.04:0),z:_t,yaw:Mt+(ht(20+Z)-.5)*.3,sy:.93+ht(40+Z)*.12,d0:ht(30+Z),d1:-.2})}return}}function B(J,Q,st){for(let ht=0;ht<Math.floor($e/15);ht++)for(let yt of[-1,1])for(let xt=0;xt<9;xt++){let rt=_t=>Wt(J.index*977+ht,xt*2+(yt>0?1:0),500+_t),K=Wt(Math.floor((J.z0+ht*15)/46),Math.floor(xt/3)+(yt>0?40:0),519);if(rt(0)>(K>.68?.72:.07))continue;let Mt=yt*(14+(xt+.15+rt(1)*.7)*15),gt=J.z0+(ht+.15+rt(2)*.7)*15;if(Math.abs(Mt)>126)continue;let St=r.X(gt)+Mt,pt=a.fieldAt(St,gt);if(pt.kind!==2||pt.edge<4||a.biomeAt(gt).viaduct>.35)continue;let Et=pt.row;if(E(gt,10)||S(gt,230)||a.waterLevelAt(St,gt)!==null)continue;let tt=st.height(Mt,gt);if(Math.abs(st.height(Mt+(Math.abs(Mt)<122?3:-3),gt)-tt)>.5||a.forestAt(St,gt,tt,.05,Mt,a.biomeAt(gt))>.2)continue;let vt=rt(7)<.36?"oldBales":"bales",Z=rt(8)<.24?(rt(9)-.5)*2.6:(rt(3)-.5)*.75,G=.87+rt(10)*.24,lt=-.23+(Et?Math.PI/2:0)+Z,It=st.horizon(Mt,gt);if(Q.items[vt].push({x:St,y:tt-.1,z:gt,yaw:lt,pitch:(rt(11)-.5)*.07,roll:(rt(12)-.5)*.09,sx:G*(.9+rt(4)*.2),sy:G*(.9+rt(5)*.17),sz:G*(.93+rt(13)*.14),d0:rt(6),d1:It}),rt(14)<.3){let _t=rt(15)<.5?1:-1,Lt=Math.sin(lt+Math.PI/2)*_t,Nt=Math.cos(lt+Math.PI/2)*_t,wt=1.35+rt(16)*.5,At=St+Lt*wt,Dt=gt+Nt*wt;Dt>J.z0&&Dt<J.z0+$e&&Q.items[rt(17)<.5?"bales":"oldBales"].push({x:At,y:a.height(At,Dt)-.1,z:Dt,yaw:lt+(rt(18)-.5)*.9,sx:G*.9,sy:G*(.82+rt(19)*.2),sz:G*.92,d0:rt(20),d1:It})}}}function N(J,Q,st,ct=0,ht=null){let yt=Math.hypot(st[0]-Q[0],st[1]-Q[1]),xt=Math.max(1,Math.round(yt/2)),rt=null;for(let K=0;K<xt;K++){let Mt=K/xt,gt=(K+1)/xt;if(ct&&Math.abs((Mt+gt)/2-.5)<ct/2){rt=null;continue}let St=Q[0]+(st[0]-Q[0])*Mt,pt=Q[1]+(st[1]-Q[1])*Mt,Et=Q[0]+(st[0]-Q[0])*gt,tt=Q[1]+(st[1]-Q[1])*gt,vt=rt??a.height(St,pt,!1),Z=a.height(Et,tt,!1);rt=Z;let G=Et-St,lt=tt-pt,It=Math.hypot(G,lt),_t=Math.round(St*3+pt*7);J.items.walls.push({x:(St+Et)/2,y:(vt+Z)/2-.15,z:(pt+tt)/2,yaw:Math.atan2(G,lt),pitch:-Math.atan2(Z-vt,It),roll:(Wt(_t,61)-.5)*.05,sz:Math.hypot(It,Z-vt)/2.02,sy:.9+Wt(_t,62)*.16,sx:.94+Wt(_t,63)*.12,d0:Wt(_t,64),d1:ht?.horizon??-.2})}}function*A(J,Q,st){let ct=Math.max(st.viaduct,st.tunnel*.6),ht=ct>.35?7:Wt(J.index,601)<.45?2:0,yt=-.23;for(let xt=0;xt<ht;xt++){let rt=Z=>Wt(J.index,xt*53+Z,602),Mt=(rt(1)<.5?-1:1)*(16+rt(2)*(ct>.35?420:150)),gt=J.z0+rt(3)*$e,St=r.X(gt)+Mt,pt=yt+Math.floor(rt(4)*4)*(Math.PI/2),Et=36+rt(5)*(ct>.35?190:90),tt=t.horizonTan(St,a.height(St,gt,!1)+1,gt),vt=8;for(let Z=0;Z<Et;Z+=vt){pt+=(Wt(J.index*31+xt,Z,603)-.5)*.22;let G=St+Math.sin(pt)*vt,lt=gt+Math.cos(pt)*vt,It=G-r.X(lt);if(Math.abs(It)<13)break;let _t=a.height(St,gt,!1),Lt=a.height(G,lt,!1);if(Math.abs(Lt-_t)/vt>.55)break;let Nt=a.waterLevelAt(G,lt);if(Nt!==null&&Lt<Nt+.5||a.townInfluence(G,lt))break;N(Q,[St,gt],[G,lt],0,{horizon:tt}),St=G,gt=lt,Mt=It}yield}}let b=new nt(1e9,0,1e9),I=0,H=0,w=0,D=["poles","posts","rails","miles","bales","oldBales","toe","walls","farm0","farm1","farm2","farm3","farm4","farm5","wires"],q=[],k=[],V=[],X=(J,Q)=>J.dist-Q.dist,Y=null,j=J=>Y!==null&&J>Y[0]&&J<Y[1];function et(J,Q,st){q.length=0;for(let ct of l.values())if(!(Math.max(ct.z0-260-Q.z,Q.z-ct.z0-460,0)>st))for(let yt of ct.items[J]){if(J==="poles"&&j(yt.z))continue;let xt=yt.x-Q.x,rt=(J==="wires"?yt.a[2]:yt.z)-Q.z,K=xt*xt+rt*rt;K<st*st&&(yt.dist=K,q.push(yt))}return q}function ot(J,Q){et(J.kinds,Q,J.far);let st=(J.nearMesh?.userData.capacity??0)+J.farMesh.userData.capacity;(q.length>st||J.nearMesh)&&q.sort(X),k.length=V.length=0;let ct=J.near*J.near,ht=J.nearMesh?.userData.capacity??0;for(let yt of q)yt.dist<ct&&k.length<ht?k.push(yt):V.length<J.farMesh.userData.capacity&&V.push(yt);for(let yt=0;yt<2;yt++){let xt=yt?J.farMesh:J.nearMesh;if(!xt)continue;let rt=yt?V:k;cr(xt,rt,rt.length,H),xt.visible=rt.length>0,xt.castShadow=J.cast&&yt===0,o.anchor(xt,H)}}function at(J){q.length=0;for(let ht of l.values())for(let yt of ht.items.wires){if(j(yt.a[2])||j(yt.b[2]))continue;let xt=yt.a[0]-J.x,rt=yt.a[2]-J.z,K=xt*xt+rt*rt;K<420*420&&(yt.dist=K,q.push(yt))}q.sort(X);let Q=Math.min(q.length,p);w=H;let st=y.array,ct=m.array;for(let ht=0;ht<Q;ht++){let yt=q[ht],xt=ht*4;st[xt]=yt.a[0],st[xt+1]=yt.a[1],st[xt+2]=yt.a[2]-w,st[xt+3]=yt.sag,ct[xt]=yt.b[0],ct[xt+1]=yt.b[1],ct[xt+2]=yt.b[2]-w,ct[xt+3]=.015}y.needsUpdate=m.needsUpdate=!0,g.instanceCount=Q,f.visible=Q>0,o.anchor(f,w)}let dt=!0;return{add(J){let Q={};for(let xt of D)Q[xt]=[];let st={z0:J.z0,items:Q,ready:!1,yards:[]};l.set(J.index,st),C(J,st);let ct={index:J.index,z0:J.z0,ground:J.ground},ht=ql(J);return{job:(function*(){yield*O(ct,st,ht),st.ready=!0,dt=!0})(),yards:st.yards}},remove(J){l.delete(J)&&(dt=!0)},update(J){let Q=J.cameraTrue,st=J.clearPoles!==Y;Y=J.clearPoles??null;let ct=J.dt===0||J.jumped;st&&!ct&&(ot(h[0],b),at(b)),(dt||ct||Math.hypot(Q.x-b.x,Q.z-b.z)>28)&&(I>h.length||ct)&&(I=0,dt=!1,b.copy(Q),H=Math.round(Q.z/512)*512);let ht=ct?h.length+1:1;for(;ht-- >0&&I<=h.length;)I===h.length?at(b):ot(h[I],b),I++},warmup(J){for(let Q of h)for(let st of[Q.nearMesh,Q.farMesh])st&&(J?(st.userData.warmCount=st.count,st.userData.warmCast=st.castShadow,st.count=Math.max(1,st.count),st.castShadow=!0):(st.count=st.userData.warmCount??0,st.castShadow=st.userData.warmCast??!1));J?(f.userData.warm=g.instanceCount,g.instanceCount=Math.max(1,g.instanceCount)):g.instanceCount=f.userData.warm??0}}}function _m(n,t,e=[]){let{terrain:i,track:s,layout:o}=n,r=t.trees?.data;if(!r)return;let a=t.z0,l=[];for(let c of o.inRange(a-600,a+800))if(c.type==="tunnel"){let[u,d]=i.tunnelSpan(c);l.push([u-15,u+5,12.6],[d-5,d+15,12.6])}else if(c.type==="viaduct"||c.type==="river"){let[u,d]=i.bridgeSpan(c);l.push([u-9,u+7,11.5],[d-7,d+9,11.5])}if(!(!l.length&&!e.length))for(let c=0;c<r.length;c+=8){let u=r[c],d=r[c+2]+a,h=!1;for(let[p,g,y]of l)if(d>p&&d<g&&Math.abs(u-s.X(d))<y){h=!0;break}for(let p=0;!h&&p<e.length;p++){let g=e[p],y=u-g.x,m=d-g.z,f=y*g.rx+m*g.rz,x=y*g.fx+m*g.fz;h=f>-24&&f<25&&x>-10&&x<30}h&&(r[c+3]=.001)}}var Mm=2.2;function dM(n){let t=[];function e(i){let s=performance.now();i.gen.next().done&&(i.done=!0);let o=performance.now()-s;n.steps++,i.n=(i.n||0)+1,!n.flushing&&o>n.maxStep&&(n.maxStep=o,n.maxStepKey=i.key),!n.flushing&&o>3&&n.slow.length<60&&n.slow.push(`${i.key}#${i.n} ${o.toFixed(1)}`)}return{add(i,s,o){t.push({key:i,gen:s,z:o,done:!1})},cancel(i){for(let s=t.length-1;s>=0;s--)t[s].key===i&&t.splice(s,1)},run(i,s){if(!t.length)return;let o=performance.now();do{let r=0;for(let l=1;l<t.length;l++)Math.abs(t[l].z-s)<Math.abs(t[r].z-s)&&(r=l);let a=t[r];e(a),a.done&&t.splice(t.indexOf(a),1)}while(t.length&&performance.now()-o<i)},flushNear(i,s,o){n.flushing=!0;let r=performance.now();for(;performance.now()-r<o;){let a=-1;for(let c=0;c<t.length;c++){let u=Math.abs(t[c].z-i);u<s&&(a<0||u<Math.abs(t[a].z-i))&&(a=c)}if(a<0)break;let l=t[a];e(l),l.done&&t.splice(t.indexOf(l),1)}n.flushing=!1,n.maxJump=Math.max(n.maxJump,performance.now()-r)},flushAll(){for(n.flushing=!0;t.length;){let i=t[0];for(;!i.done;)e(i);t.shift()}n.flushing=!1},get length(){return t.length}}}function pM(n,t){let{terrain:e,track:i,layout:s}=n,o=t.trees?.data,r=t.trees?.cells;if(!o||!r)return;let a=t.z0,l=[];for(let u of s.inRange(a-900,a+500))u.type==="tunnel"&&l.push(e.tunnelSpan(u)[1]);if(!l.length)return;let c=ds[1]/ds[0];for(let u of r)for(let d=0;d<Nh;d++){let h=u.ranges[d*2],p=u.ranges[d*2+1],g=d===Lh.BUSH;for(let y=h*ca;y<(h+p)*ca;y+=ca){let m=o[y+2]+a,f=o[y]-i.X(m),x=(o[y+6]-.5)*9;for(let E of l){let S=m-E+x,T=(f>0?f<(g?16:31)+x:g&&f>-14-x)&&S>3&&S<200,_=S-c*f,v=!g&&f>0&&f<70+x&&_>12&&_<190;if(T||v){o[y+3]=.001;break}}}}}var mM=[3,5,7,9,11,14,17,20,24,29,36,44,52,62,72,98,130,170,220,285,365,465,590,740];function gM(n,t){let{terrain:e,track:i,layout:s}=n,o=t.ground?.albedo;if(!o)return;let r=t.z0;for(let a of s.inRange(r-100,r+260)){if(a.type!=="tunnel")continue;let l=e.tunnelSpan(a)[1];for(let c=0;c<ho;c++){let u=r+c*nr;if(u<=l||u>l+40)continue;let d=i.X(u),h=e.height(d,u,!1),p=-.2;for(let g of mM){let y=e.height(d+ds[0]*g,u+ds[1]*g,!1)-h-2.2;p=Math.max(p,y/g)}for(let g=er-2;g<=er+2;g++){let y=(c*Hi+g)*4+3;o[y]=Math.min(o[y],p)}}}}function xM(n,t){let e=(i,s,o=!0)=>{let r=new qe(s);r.poly([[0,-400,0],[.01,-400,0],[0,-400,.01]],[0,1,0]);let a=new ae(r.geometry(),i);return a.castShadow=o,a.receiveShadow=!0,a.visible=!1,a.name="keeper",n.add(a),a};e(t.masonry,{aStone:4,aWall:3}),e(t.built,{aColor:3,aInfo:4}),e(t.track,{aTrack:4,aSide:2}),e(t.lining,{aLine:4,aPart:1}),e(t.ivy,{aLeaf:2});for(let i of t.signMaterials)e(i,{},!1);e(t.glow,{},!1),e(t.straw,{aStraw:4},!1),e(t.turf,{aTurf:2},!1)}function bm(n){let{scene:t,origin:e}=n,i=n.surf,s=vp(),o=[$l(),$l(),$l()],r=yp(n,i,s,o),a=Jp(n.world);n.materials=r,n.helpers=a;let l={slow:[],empty:[],maxJump:0,steps:0,maxStep:0,maxStepKey:"",flushing:!1,maxUpdate:0,sumUpdate:0,frames:0,maxAddChunk:0},c=dM(l),u={ctx:n,helpers:a,materials:r,signs:o,queue:c},d=tm(u);xM(t,r);let h=new Set([r.built,r.builtInst,r.masonry,r.track,r.lining,r.wire,r.ivy,r.glow,r.straw,r.turf,...r.signMaterials]),p=null,g=new Map;function y(F){return(W,O,z,{cast:L=!0,receive:C=!0,name:B="structure",layer:N,renderOrder:A}={})=>{if(!W.index.count)return l.empty.push(`${F.seg.type}#${F.seg.index} ${B}`),W.dispose(),null;let b=new ae(W,O);return b.name=B,b.castShadow=L,b.userData.cast=L,b.receiveShadow=C,b.matrixAutoUpdate=!1,N!==void 0&&b.layers.set(N),A!==void 0&&(b.renderOrder=A),e.anchor(b,z),t.add(b),F.meshes.push(b),b}}let m=mm(u),f={viaduct:im,river:sm,tunnel:am,town:m.build},x=ym(u,m.prefabs),E=new nt,S=new nt,{layout:T,terrain:_}=n.world,v=0,M=null;function P(F,W){let[O,z]=_.bridgeSpan(F.seg),L=Math.max(O-W,W-z,0)<750;for(let C of F.meshes)C.castShadow=L&&C.userData.cast}function R(F){let W=F.cameraTrue.z;if(v-=F.dt,v<=0||F.jumped||F.dt===0){v=.5,M=null;let B=1e9;for(let N of T.inRange(W-900,W+900)){if(N.type!=="tunnel")continue;let[A,b]=_.tunnelSpan(N),I=W<A?A-W:W>b?W-b:0;I<B&&(B=I,M=[A,b])}}let O=r.tunnelU;O.zIn.value=M?M[0]-F.originZ:1e7,O.zOut.value=M?M[1]-F.originZ:10000001;let{consist:z}=n;z.localToWorld(0,...r0.cabGlow,E),z.localToWorld(0,...r0.headlamp,S);let L=z.vehicles[0].position.z,C=M&&L>M[0]-4&&L<M[1]+4;O.engine.value=C?1:0,O.cab.value.set(E.x,E.y,E.z-F.originZ),O.head.value.set(S.x,S.y,S.z-F.originZ)}let U=!1;return{debug:{stats:l,queue:c,profile(F,W){let O=n.world.layout.nextOfType(F,W),z={seg:O,meshes:[],disposers:[],nightMeshes:[]},L=f[F](u,O,y(z),z),C=[];for(;;){let B=performance.now(),N=L.next().done;if(C.push(Math.round((performance.now()-B)*10)/10),N)break}for(let B of z.meshes)e.release(B),t.remove(B),B.geometry.dispose(),B.dispose?.();for(let B of z.disposers)B();return{index:O.index,times:C}},hide(F){if(F&&!p){p=new Map;for(let W of t.children)h.has(W.material)&&(p.set(W,W.visible),W.visible=!1)}else if(!F&&p){for(let[W,O]of p)W.visible=O;p=null}},meshes:()=>t.children.filter(F=>h.has(F.material)&&F.visible&&(F.count===void 0||F.count>0))},update(F){let W=performance.now();c.run(F.dt===0?14:c.length>24?Mm*1.7:Mm,F.cameraTrue.z),d.update(F),x.update(F);let O=n.atmosphere.uniforms.lamps.value;for(let z of g.values()){for(let L of z.nightMeshes)L.visible=O>.02;z.seg.type==="town"&&m.update(z,F)}R(F),r.tunnelU.inside.value=Ft(0,.06,F.tunnelFactor),r.tunnelU.floor.value=1.2*(1-.86*O)/(1+(F.dazzle??0));for(let z of g.values()){if((z.seg.type==="viaduct"||z.seg.type==="river")&&P(z,F.cameraTrue.z),z.seg.type!=="tunnel")continue;let[L,C]=_.tunnelSpan(z.seg),B=Math.max(L-F.cameraTrue.z,F.cameraTrue.z-C,0);for(let N of z.meshes)if(N.name==="tunnel-lining")N.castShadow=B<260,N.visible=B<1500;else if(N.name==="tunnel-end")N.visible=F.cameraTrue.z>C+1&&B<700;else if(N.userData.face){let[A,b]=N.userData.face,I=(F.cameraTrue.z-A)*b;N.visible=I>-60&&I<650}}if(p)for(let z of t.children)h.has(z.material)&&(z.visible=!1);if(!F.jumped&&F.dt>0){let z=performance.now()-W;l.maxUpdate=Math.max(l.maxUpdate,z),l.sumUpdate+=z,l.frames++}},onJump(F){if(!U){U=!0,c.flushAll();return}c.flushNear(F.cameraTrue.z,650,24)},addChunk(F){let W=performance.now();gM(n.world,F),c.add(`chunk:${F.index}`,d.add(F),(F.index+.5)*200);let O=x.add(F);_m(n.world,F,O.yards),pM(n.world,F),c.add(`line:${F.index}`,O.job,(F.index+.5)*200),l.maxAddChunk=Math.max(l.maxAddChunk,performance.now()-W)},removeChunk(F){c.cancel(`chunk:${F}`),c.cancel(`line:${F}`),d.remove(F),x.remove(F)},addSegment(F){let W=f[F.type];if(!W)return;let O={seg:F,meshes:[],disposers:[],nightMeshes:[]};g.set(F.index,O),c.add(`seg:${F.index}`,W(u,F,y(O),O),F.zc)},removeSegment(F){let W=g.get(F.index);if(W){c.cancel(`seg:${F.index}`);for(let O of W.meshes)e.release(O),t.remove(O),O.geometry.dispose(),O.dispose?.();for(let O of W.disposers)O();g.delete(F.index)}},warmup(F){d.warmup(F),m.warmup(F),x.warmup(F)}}}var vs=n=>new Promise(t=>setTimeout(t,n)),f0=320;async function Sm({canvas:n,quality:t=1,christmas:e=!1,workerUrl:i="worker.js",start:s={},progress:o=()=>{}}){let r=new Pl({canvas:n,antialias:!0,powerPreference:"high-performance",stencil:!1});if(!r.capabilities.isWebGL2&&r.capabilities.isWebGL2!==void 0)throw new Error("WebGL 2");r.toneMapping=qr,r.outputColorSpace=tn,r.setClearColor(1315084,1),r.info.autoReset=!1;let a=new to;a.matrixWorldAutoUpdate=!0;let l=new Un(40,1,.3,6e3),c=Yp(),{track:u,terrain:d,layout:h}=c,p=Zp(),g=Kp({start:s.time??.1,speed:s.daySpeed??1}),y=zp(c,{url:i});o(.04,"Laying the track");let m=s.s??u.sOfZ(Pd),f=Promise.all([y.run("noise"),y.run("surf")]);y.setFocus(u.zOfS(m)),await vs(0);let x=tt=>{let vt=new Ri(tt,512,512,on,Ze);return vt.wrapS=vt.wrapT=di,vt.magFilter=Ge,vt.minFilter=bn,vt.generateMipmaps=!0,vt.anisotropy=4,vt.needsUpdate=!0,vt},[E,S]=await f;Zt.uNoise.value=x(E.noise),Zt.uSlope.value=x(E.normal);let T=tt=>{let vt=new zi(tt,512,512,tt.length/1048576);return vt.format=on,vt.type=Ze,vt.wrapS=vt.wrapT=di,vt.magFilter=Ge,vt.minFilter=bn,vt.generateMipmaps=!0,vt.anisotropy=4,vt.needsUpdate=!0,vt};o(.15,"Growing the woods"),await vs(0),zh(g.params);let _=pp(a,u),v=gp(_),M=Fd(a),P=Bd(a,p),R=kd(a,p,c),U=op({renderer:r,scene:a,origin:p,world:c});o(.3,"Sowing the wheat"),await vs(0);let F=ap(a),W=np(r,a,t>1?2048:1536),O={scene:a,origin:p,world:c,camera:l,surf:{albedo:T(S.albedo),normal:T(S.normal)},atmosphere:{uniforms:{lamps:Zt.uLamps}},consist:{localToWorld:(tt,vt,Z,G,lt)=>_.localToWorld(tt,vt,Z,G,lt),vehicles:_.vehicles}},z=bm(O),L=Cp({scene:a,origin:p,world:c,materials:O.materials,helpers:O.helpers}),C=Pp({scene:a,origin:p,world:c,train:_,cabin:v,trees:U,helpers:O.helpers}),B=Lp({world:c,train:_});y.onChunk({add(tt){z.addChunk(tt),P.add(tt),F.add(tt),U.add(tt),tt.terrain=null},remove(tt){z.removeChunk(tt),P.remove(tt),F.remove(tt),U.remove(tt)}}),y.onSegment({add(tt,vt){z.addSegment(tt),R.add(tt,vt)},remove(tt){z.removeSegment(tt),R.remove(tt)}});let N={s:m,v:(s.kmh??210)/3.6,want:(s.kmh??210)/3.6,time:0,shot:null,shotId:"drone",shotTime:0,cut:0,rig:null,auto:!1,next:0,busy:!1,level:-1,scale:1,eye:1,snap:!0,valley:null,stall:0,inside:0,frames:0,christmas:e,snow:e?1:0},A={pos:new nt,target:new nt(0,0,1),up:new nt(0,1,0),fov:40,near:.3,roll:0,shadow:{half:[26,150],at:.9},held:!1,free:!1},b={yaw:0,pitch:0,zoom:1,ty:0,tp:0,tz:1,idle:0},I={side:-1,crowd:(...tt)=>U.crowd(...tt),get aspect(){return w.w/w.h},get s(){return N.s},get v(){return Math.max(1,N.v)},opening:!1},H={dt:0,cameraTrue:new nt,camera:l,originZ:0,jumped:!0,interior:!1,tunnelFactor:0,clearPoles:null,dazzle:0},w={w:1,h:1,dpr:1};function D(tt){tt!==N.level&&(N.level=tt,U.settings.near=[38,58,78][tt],U.settings.cast=[95,150,200][tt],U.density=[.6,.85,1][tt],F.build(tt),C.quality(tt))}D(t);function q(tt,vt,Z=window.devicePixelRatio||1){w.w=tt,w.h=vt,w.dpr=Z;let G=[1.1,1.6,2][N.level];r.setPixelRatio(Fn(Math.min(Z,G)*N.scale,.5,3)),r.setSize(tt,vt,!1),l.aspect=tt/vt}q(n.clientWidth||1,n.clientHeight||1);function k(tt,vt=null){let Z=B.shots[tt];if(N.shot=Z,N.shotId=tt,N.shotTime=0,N.cut++,N.snap=!0,b.yaw=b.pitch=b.ty=b.tp=0,b.zoom=b.tz=1,A.held=A.free=!1,A.roll=0,A.up.set(0,1,0),N.rig=Z.make(I,vt),I.opening=!1,N.next=ue(Z.secs[0],Z.secs[1],Math.random()),H.clearPoles=null,tt==="tunnel"){let G=d.tunnelSpan(vt)[1];H.clearPoles=[G-8,G+260]}tt==="seat"&&v.sit(I.side??-1),v.show(tt==="seat"?"seat":tt==="cab"?"cab":""),H.jumped=!0,V.cut?.(tt)}let V={};async function X(tt,vt=450,Z=900){N.busy=!0;let G=u.zOfS(tt);for(y.setFocus(G);!y.isReady(G,vt,Z);)y.apply(3),await vs(12);N.s=tt,Y();let lt=z.debug.queue,It=performance.now();for(;lt.length&&performance.now()-It<9e3;)lt.run(24,G),await vs(0);N.busy=!1}function Y(){_.update(N.s,N.time,N.v,p.z),p.update(_.vehicles[0].position.z),H.jumped=!0,H.cameraTrue.copy(_.vehicles[0].position),H.originZ=p.z,z.onJump(H)}async function j(tt,{cover:vt=async()=>{},uncover:Z=()=>{}}={}){let G=B.shots[tt];if(!G||N.busy)return;if(!G.natural){k(tt);return}let{start:lt,seg:It}=G.natural(I),_t=lt-N.s;if(_t>-I.v*1.2&&_t<I.v*3.5){k(tt,It);return}N.busy=!0,await vt(G.label),await X(lt),k(tt,It),xt(0),Z()}function et(){for(let Z of["tunnel","bridge","station"]){if(N.shotId===Z||Z==="station"&&Math.random()<.985)continue;let{start:G,seg:lt}=B.shots[Z].natural(I),It=G-N.s;if(Math.abs(It)<I.v*.12&&N.shotTime>2.5){k(Z,lt);return}}if(N.shotTime<N.next||N.rig.end&&N.s<N.rig.end)return;let vt=(ot(N.s+I.v*3)||ot(N.s)?["seat","cab"]:["drone","drone","track","track","seat","cab"]).filter(Z=>Z!==N.shotId&&B.shots[Z].fits(I));k(vt[Math.floor(Math.random()*vt.length)]??"seat")}let ot=tt=>d.lineStateAt(u.zOfS(tt)).tunnel,at=new nt,dt=new nt,J=new Ye,Q=new nt,st=new nt,ct=new nt,ht=new Cn(0,0,0,"YXZ");function yt(tt){b.idle+=tt;let vt=1-Math.exp(-tt*9);b.idle>5&&!A.held&&(b.ty*=1-vt*.12,b.tp*=1-vt*.12),b.yaw+=(b.ty-b.yaw)*vt,b.pitch+=(b.tp-b.pitch)*vt,b.zoom+=(b.tz-b.zoom)*vt,N.rig.update(I,N.shotTime,tt,A,b);let Z=w.w/w.h,G=jo.degToRad(A.fov),lt=Math.pow(1.78/Math.min(Z,2.2),Z<1.78?N.shotId==="cab"?.36:.5:1)*(A.free?1/b.zoom:1);l.fov=jo.radToDeg(2*Math.atan(Math.tan(G/2)*lt)),l.near=A.near,l.far=A.near<.2?4200:6e3,l.updateProjectionMatrix(),at.copy(A.pos),dt.copy(A.target),at.z-=p.z,dt.z-=p.z,l.position.copy(at),l.up.copy(A.up),l.lookAt(dt),A.free&&(b.yaw||b.pitch)&&(ht.setFromQuaternion(l.quaternion),ht.y-=b.yaw*.8,ht.x=Fn(ht.x+b.pitch*.8,-1.3,1.3),l.quaternion.setFromEuler(ht)),A.roll&&l.rotateZ(A.roll),l.updateMatrixWorld(),l.matrixWorldInverse.copy(l.matrixWorld).invert(),H.cameraTrue.copy(A.pos)}function xt(tt){_.update(N.s,N.time,N.v,p.z);let vt=_.vehicles[0].position.z;p.update(vt)&&_.update(N.s,N.time,N.v,p.z),yt(tt);let Z=H.cameraTrue,G=B.inBore(Z);N.inside=G,g.wantsNewDay&&G>.9&&g.newDay();let lt=g.params;zh(lt,N.snow),Zt.uTime.value=N.time;let It=u.Y(vt)-33;N.valley=N.valley===null||H.jumped?It:N.valley+(It-N.valley)*(1-Math.exp(-tt*.4)),Zt.uValB.value=N.valley,Zt.uHaze.value=1-G*.9;let _t=N.shotId==="seat",Lt=_t?1.12+G*.7:1+G*2.4;N.eye=N.snap?Lt:N.eye+(Lt-N.eye)*(1-Math.exp(-tt/(Lt>N.eye?.9:.55))),N.snap=!1,r.toneMappingExposure=lt.exposure*N.eye,H.dt=tt,H.originZ=p.z,H.interior=_t,H.tunnelFactor=G,z.update(H),Zt.uInside.value=Ft(0,.06,G);let Nt=_.vehicles[0].position.z>Zt.uTunIn.value+p.z&&_.vehicles[0].position.z<Zt.uTunOut.value+p.z?1:0,wt=Math.max(lt.lamps,Nt*.8,N.snow*.35);_.shared.uBeam.value+=(wt-_.shared.uBeam.value)*(tt?1-Math.exp(-tt*4):1),Zt.uHeadOn.value=_.shared.uBeam.value*.75,Zt.uHeadDir.value.set(0,-.045,1).normalize().applyQuaternion(_.vehicles[0].quaternion);let At=_t?G:0;if(v.uniforms.uLight.value=.2+.2*Math.max(lt.lamps,At),_.shared.uHz.value=St(vt),N.frames%24===0)for(let Ct of a.children)(Ct.name==="rail-fittings"||Ct.name==="ballast-grit-far"||Ct.name==="ballast-toe-far")&&Ct.layers[N.level>1?"enable":"disable"](0);L.update(Z.z,p.z,H.jumped),C.update(H,{dt:tt,snow:N.snow,time:N.time,s:N.s,v:N.v,shot:N.shotId,shotTime:N.shotTime,side:I.side??-1,cam:Z,inside:G}),M.update(tt,Z,l,w.h*r.getPixelRatio(),N.cut,w.w/w.h,N.shotId==="seat");let Dt=u.X(Z.z);F.update(Z,l,p.z,Dt,Z.y-u.Y(Z.z)<60&&G<.5),l.getWorldDirection(Q);let it=A.shadow,Pt=A.pos.distanceTo(A.target);it.train!==void 0?st.copy(_.vehicles[it.train].group.position).setY(_.vehicles[it.train].group.position.y+2).addScaledVector(J.set(0,0,0,1)&&Q,0).add(rt.set(.4,0,3).applyQuaternion(_.vehicles[it.train].quaternion)):st.copy(l.position).addScaledVector(Q,Math.min(Pt,it.half[0]*1.1)*it.at),(N.shotId==="drone"||N.shotId==="tunnel"||N.shotId==="bridge")&&st.lerpVectors(l.position,dt,Math.min(1,it.at)),ct.copy(l.position).addScaledVector(Q,it.half[1]*.7),N.shotId==="bridge"&&ct.copy(dt),rt.copy(ct),rt.z+=p.z,U.update(Z,rt,l,p.z,H.jumped),r.info.reset(),W.render({centre:st,half:it.half[0]},(N.frames&1)===0||H.jumped||N.level>1?{centre:ct,half:it.half[1]}:null),r.render(a,l),H.jumped=!1,N.frames++}let rt=new nt,K=-1e9,Mt=-1,gt=-1;function St(tt){return Math.abs(tt-K)>25&&(Mt=K<-1e8?O.helpers.horizonTan(u.X(tt),u.Y(tt)+2,tt):gt,gt=O.helpers.horizonTan(u.X(tt+25),u.Y(tt+25)+2,tt+25),Math.abs(tt-K)>60&&(Mt=gt),K=tt),ue(Mt,gt,Fn((tt-K)/25,0,1))}let pt=0;function Et(tt){if(N.busy)return;tt=Math.min(tt,.08),N.time+=tt;let vt=N.want-N.v;N.v+=Fn(vt,-tt*9,tt*6);let Z=u.zOfS(N.s);N.v>.5&&!y.isReady(Z,0,260+N.v*1.2)?N.stall=Math.min(1,N.stall+tt*2):N.stall=Math.max(0,N.stall-tt),N.s+=N.v*(1-N.stall*.97)*tt,N.shotTime+=tt;let G=N.christmas?1:0;N.snow!==G&&(N.snow=Fn(N.snow+Math.sign(G-N.snow)*tt/2.6,0,1)),g.update(tt),(pt-=tt)<0&&(pt=.3,y.setFocus(u.zOfS(N.s))),y.apply(1),N.auto?et():N.rig.end&&N.s>N.rig.end&&k("drone"),xt(tt)}{let tt=u.zOfS(m),[vt,Z]=[Math.floor((tt-260)/200),Math.floor((tt+1e3)/200)],G=Z-vt+1,lt=0;for(;!y.isReady(tt,260,1e3);)lt+=y.apply(2),o(.35+.5*Math.min(1,lt/(G+3)),"Raising the viaducts"),await vs(10)}o(.9,"Boarding"),await vs(0),Y();{let tt=z.debug.queue;for(;tt.length;)tt.run(30,u.zOfS(m)),await vs(0)}I.opening=!s.shot,k(s.shot&&B.shots[s.shot]&&!B.shots[s.shot].natural?s.shot:"drone"),o(.95,"Boarding"),xt(0);try{await Promise.race([r.compileAsync(a,l),vs(9e3)])}catch{}return o(1,"Ready"),{renderer:r,scene:a,camera:l,state:N,tod:g,look:b,train:_,cabin:v,world:c,cams:B,events:V,frame:H,out:A,c:I,streamer:y,structures:z,step:Et,draw:xt,show:j,cutTo:k,travel:X,resize:q,applyQuality:D,settle:Y,xmas:C,setChristmas(tt,vt){N.christmas=!!tt,vt&&(N.snow=tt?1:0)},setScale(tt){N.scale=tt,q(w.w,w.h,w.dpr)},nextStation(){let tt=u.zOfS(N.s),vt=h.nextOfType("town",tt);return{name:vt.town.name,metres:u.sOfZ(vt.town.z)-N.s}},inTunnel:()=>ot(N.s-40),onBridge:()=>d.lineStateAt(u.zOfS(N.s-60)).bridge,place:()=>h.segmentAt(u.zOfS(N.s)).type,CABIN:ni}}var Em=(n,t,e)=>Math.max(t,Math.min(e,n));function Tm(){let n=new(window.AudioContext||window.webkitAudioContext),t=n.createGain();t.gain.value=0;let e=n.createDynamicsCompressor();e.threshold.value=-16,e.ratio.value=5,t.connect(e).connect(n.destination);let i=(z,L)=>{let C=n.createBuffer(1,n.sampleRate*z,n.sampleRate),B=C.getChannelData(0),N=B.length,A=0;for(let H=0;H<N;H++){let w=Math.random()*2-1;L?(A=(A+.02*w)/1.02,B[H]=A*3.4):B[H]=w*.5}let b=Math.floor(n.sampleRate*.1);for(let H=0;H<b;H++){let w=H/b;B[H]=B[H]*w+B[N-b+H]*(1-w)}let I=n.createBufferSource();return I.buffer=C,I.loop=!0,I.loopEnd=(N-b)/n.sampleRate,I.start(),I},s=(z=0)=>{let L=n.createGain();return L.gain.value=z,L},o=(z,L,C=.7)=>{let B=n.createBiquadFilter();return B.type=z,B.frequency.value=L,B.Q.value=C,B},r=i(5,!0),a=i(4,!1),l=n.createConvolver();{let z=n.sampleRate*1.8,L=n.createBuffer(2,z,n.sampleRate);for(let C=0;C<2;C++){let B=L.getChannelData(C);for(let N=0;N<z;N++)B[N]=(Math.random()*2-1)*(1-N/z)**3.2}l.buffer=L}let c=s(.25);l.connect(c).connect(t);let u=s(1),d=o("lowpass",9e3);u.connect(d).connect(t);let h=s(),p=o("bandpass",180,.5);r.connect(p).connect(h).connect(u);let g=s(),y=o("bandpass",1400,.5);a.connect(y).connect(g).connect(u);let m=s(),f=o("lowpass",420);r.connect(f).connect(m).connect(t);let x=s(),E=o("bandpass",82,1.6);r.connect(E).connect(x).connect(t);let S=[1,1.5,2.01].map((z,L)=>{let C=n.createOscillator();C.type=L?"sine":"triangle";let B=s();return C.connect(B).connect(u),C.start(),{o:C,g:B,m:z}}),T=s();{let z=n.createOscillator();z.frequency.value=4350;let L=s(.5),C=n.createOscillator();C.type="square",C.frequency.value=23;let B=s(.5);C.connect(B).connect(L.gain);let N=s(.5),A=n.createOscillator();A.frequency.value=.9;let b=s(.5);A.connect(b).connect(N.gain),z.connect(L).connect(N).connect(T).connect(t),z.start(),C.start(),A.start()}let _=(z,L,C=.12)=>z.setTargetAtTime(L,n.currentTime,C);function v(z,L,C,B,N="sine",A=t,b=.4){let I=n.createOscillator(),H=s();if(I.type=N,I.frequency.value=z,H.gain.setValueAtTime(0,L),H.gain.linearRampToValueAtTime(B,L+.012),H.gain.exponentialRampToValueAtTime(4e-4,L+C),I.connect(H),H.connect(A),b){let w=s(b);H.connect(w).connect(l)}return I.start(L),I.stop(L+C+.05),I}function M(){let z=n.currentTime+.05,L=2400+Math.random()*1900,C=3+Math.floor(Math.random()*5),B=.012+Math.random()*.02,N=n.createStereoPanner?.();N&&(N.pan.value=Math.random()*1.6-.8,N.connect(t));for(let A=0;A<C;A++)v(L*(.9+Math.random()*.25),z,.11,B,"sine",N??t,.15).frequency.exponentialRampToValueAtTime(L*(.75+Math.random()*.7),z+.1),z+=.09+Math.random()*.11}function P(z,L){let C=n.createStereoPanner?.();C&&(C.pan.value=Math.random()*.8-.4,C.connect(t));for(let B=0;B<5;B++)v(3100+Math.random()*3900,z+Math.random()*.035,.1+Math.random()*.16,L*(.005+Math.random()*.008),"sine",C??t,.25)}let R=0,U=0,F=!1,W=2,O=!0;return{ac:n,get on(){return O},mute(z){O=!z,_(t.gain,O?.9:0,.15),O&&n.resume()},sleep(){n.suspend()},wake(){n.resume()},horn(){let z=n.currentTime+.01;for(let[L,C]of[[311,1],[370,.9],[466,.35]])for(let B of[-2,2.5]){let N=n.createOscillator(),A=s(),b=o("lowpass",2200);N.type="sawtooth",N.frequency.value=L+B*.4,N.detune.value=B,A.gain.setValueAtTime(0,z),A.gain.linearRampToValueAtTime(.06*C,z+.05),A.gain.setValueAtTime(.06*C,z+.75),A.gain.exponentialRampToValueAtTime(5e-4,z+1.25),N.connect(b).connect(A),A.connect(d),A.connect(l),N.start(z),N.stop(z+1.4)}},sleigh(){let z=n.currentTime+.05;for(let L=0;L<6;L++)P(z+L*.2,.9)},chime(z){let L=n.currentTime+.1;if(z){[[7,0],[7,1],[7,2],[7,4],[7,5],[7,6],[7,8],[10,9],[3,10],[5,11.5],[7,12]].forEach(([C,B])=>{let N=392*2**((C+2)/12),A=L+B*.2;v(N,A,1.1,.045,"sine"),v(N*2,A,.6,.016,"sine"),v(N*5.4,A,.12,.005,"sine")});return}[[587.3,0],[880,.32],[740,.64],[987.8,.96],[880,1.44]].forEach(([C,B])=>{v(C,L+B,1.5,.05,"sine"),v(C*2,L+B,.8,.014,"sine"),v(C*3.01,L+B,.3,.006,"sine")})},update(z,{v:L,near:C,inside:B,bore:N,closing:A,night:b,bridge:I,winter:H=0,santa:w=0}){if(!O)return;let D=Em(L/88,0,1.1),q=B>0,k=Em(343/(343-A),.75,1.35);_(d.frequency,B===1?900:B===2?2200:2500+C*9e3),_(u.gain,q?1:C),_(h.gain,(.12+D*.75)*(D>.01?1:0)*(I?1.35:1)),_(p.frequency,(110+D*190)*k*(I?.8:1)),_(g.gain,D*D*(q?.12:.5)),_(y.frequency,(900+D*1500)*k),_(m.gain,q?.1+D*D*.5:.07+C*D*.5),_(f.frequency,240+D*520),_(x.gain,N?1.1*D:0,.2);let V=D<.12?220+D*1500:D<.3?300+(D-.12)*1700:390+(D-.3)*620;if(S.forEach((Y,j)=>{_(Y.o.frequency,V*Y.m*k,.06),_(Y.g.gain,D>.01?[.016,.009,.006][j]*(1.25-D*.55):0)}),N!==F){F=N;let Y=n.currentTime,j=s(),et=o("lowpass",150);j.gain.setValueAtTime(0,Y),j.gain.linearRampToValueAtTime(2.2*D,Y+.04),j.gain.exponentialRampToValueAtTime(.001,Y+.7),r.connect(et).connect(j).connect(t),setTimeout(()=>{et.disconnect(),j.disconnect(),r.disconnect(et)},900)}if(U+=L*z,U>50&&L>3){U%=50;let Y=n.currentTime,j=(q?.07:.05*C)*(.5+D*.5);for(let et of[0,2.5/L])v(74,Y+et,.09,j,"triangle",u,0).frequency.exponentialRampToValueAtTime(46,Y+et+.08)}let X=q?0:(1-C)*(1-D*.2)*(N?.2:1);_(T.gain,X*b*.02*(1-H),.6),w>.02&&n.state==="running"&&(R-=z)<0&&(R=.212,P(n.currentTime+.02,w*(q?.35:.95)*(N?.2:1))),(W-=z)<0&&(W=1.4+Math.random()*5,X>.25&&H<.5&&b<.5&&n.state==="running"&&M())}}}var wm="golden-shinkansen",Qt=n=>document.querySelector(n),Oa=n=>[...document.querySelectorAll(n)];"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));var Qe={get(n,t){try{let e=localStorage.getItem(wm+":"+n);return e===null?t:JSON.parse(e)}catch{return t}},set(n,t){try{localStorage.setItem(wm+":"+n,JSON.stringify(t))}catch{}}};window.appStarted=!0;var Am=Qt("#net"),Rm=0,p0=()=>{clearTimeout(Rm),Am.hidden=navigator.onLine,navigator.onLine||(Rm=setTimeout(()=>{Am.hidden=!0},7e3))};addEventListener("online",p0);addEventListener("offline",p0);p0();var gr=new URLSearchParams(location.search),m0=matchMedia("(pointer: coarse)").matches,li=Qt("#view"),du=document.body,vM={level:m0?(navigator.hardwareConcurrency||4)<=4||(navigator.deviceMemory||8)<4?0:1:2},vr=Qe.get("quality","auto"),Lm=()=>vr==="auto"?Qe.get("auto",vM.level):+vr,Gt=null,Mi=null,_i=!1,La=0,pu=!1,yr=Qe.get("km",0),d0=0,Nm=(n,t)=>{Qt("#load").classList.add("broken"),Qt("#stage").textContent=n,Qt("#why").textContent=t,Qt("#again").hidden=!1};li.addEventListener("webglcontextlost",n=>{n.preventDefault(),Gt=null,Qt("#load").hidden=!1,Qt("#load").classList.remove("gone"),Nm("The picture was lost","The phone took back its graphics memory. Start again, or choose Light in the settings.")});var Dm=()=>[innerWidth,innerHeight];addEventListener("resize",()=>{Gt&&(Gt.resize(...Dm()),_i||Gt.draw(0))});var hu=.56,kn=gr.has("xmas")?gr.get("xmas")!=="0":Qe.get("xmas",!1);Sm({canvas:li,quality:Lm(),christmas:kn,start:{time:gr.has("time")?+gr.get("time"):kn?hu:.1,shot:gr.get("cam")||void 0},progress(n,t){Qt("#load").style.setProperty("--p",n.toFixed(3)),Qt("#stage").textContent=t}}).then(n=>{Gt=n,n.resize(...Dm()),n.events.cut=t=>fu(t),n.c.side=Qe.get("side",-1),fu(n.state.shotId),n.draw(0),Qt("#load").classList.add("ready"),Qt("#board").hidden=Qt("#xmas0").hidden=!1,Um(),n.draw(0),m0||Qt("#board").focus({preventScroll:!0}),gr.has("debug")&&(window.ride=n),requestAnimationFrame(Om)}).catch(n=>{console.error(n);let t=document.createElement("canvas").getContext("webgl2");Nm(t?"The train could not start":"This phone has no WebGL 2",t?"Close other tabs and try again. If it keeps happening, update your browser.":"Update Chrome, Safari or Firefox and switch on hardware acceleration.")});Qt("#board").onclick=()=>{_i=!0,du.classList.add("riding"),Qt("#load").classList.add("gone"),setTimeout(()=>{Qt("#load").hidden=!0},900);try{Mi=Tm(),Mi.mute(Qe.get("muted",!1))}catch{}M0(),Vm(),Qe.get("tips",0)<2&&(Qe.set("tips",Qe.get("tips",0)+1),za(m0?"Drag to look around. Tap the view to hide the controls.":"Drag to look around. Click the view to hide the controls.",5200))};function Um(){for(let n of["#xmas","#xmas0"])Qt(n).setAttribute("aria-pressed",String(kn));Qt("#xmas1").checked=kn}var yi=null;function g0(n){if(!Gt)return;kn=n,Qe.set("xmas",n),Um(),Gt.setChristmas(n,!_i);let t=Gt.tod.t;n&&t<hu&&(_i?yi={from:t,p:0}:Gt.tod.set(hu)),!n&&!_i&&Gt.tod.set(.1),n||(yi=null),_i&&(za(n?"Merry Christmas! Look up: someone is keeping us company.":"The snow melts.",3600),n&&(Mi?.sleigh(),setTimeout(()=>Mi?.chime(!0),900)))}Qt("#xmas").onclick=Qt("#xmas0").onclick=()=>g0(!kn);Qt("#xmas1").onchange=n=>g0(n.target.checked);var Ia={clock:Qt("#clock"),sky:Qt("#sky"),stop:Qt("#stop"),dist:Qt("#dist"),kmh:Qt("#kmh")},Pa=(n,t)=>{n.textContent!==t&&(n.textContent=t)},Ua=n=>{let t=Math.round(1092+n*178);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},zm=n=>n<.2?"Golden hour":n<.4?"Low sun":n<.54?"Sunset":n<.7?"Afterglow":n<.9?"Dusk":"Blue hour",Cm=0,Im="",uu=null,Ni={n:0,sum:0,t:0};function Om(n){if(requestAnimationFrame(Om),!Gt||document.hidden){La=n;return}let t=Math.min(.25,(n-La)/1e3||0);if(La=n,xr||Qt("#sharePanel"))return;if(yi){yi.p=Math.min(1,yi.p+t/2.6);let s=yi.p*yi.p*(3-2*yi.p);Gt.tod.set(yi.from+(hu-yi.from)*s),yi.p>=1&&(yi=null)}Gt.step(_i?t:Math.min(t,.04));let e=Gt.state,i=e.v;if(_i&&(yr+=i*Math.min(t,.08)/1e3,yM(t,n)),(Cm+=t)>.2){Cm=0;let s=Gt.nextStation(),o=Gt.tod.t,r=Math.round(i*3.6),a=s.metres<950?`${Math.max(0,Math.round(s.metres/50)*50)} m`:`${(s.metres/1e3).toFixed(1)} km`;Pa(Ia.clock,Ua(o)),Pa(Ia.sky,Gt.inTunnel()&&e.inside>.1?"In the tunnel":zm(o)),Pa(Ia.stop,s.name),Pa(Ia.dist,a),Pa(Ia.kmh,String(r)),Gt.cabin.sign(s.metres<2600?`Next: ${s.name}`:`${r} km/h  \xB7  ${s.name} ${a}`),e.shotId==="cab"&&Gt.cabin.instruments({kmh:r,max:f0,next:s.name,dist:a,clock:Ua(o)}),s.metres<i*16&&Im!==s.name&&(Im=s.name,(e.shotId==="seat"||e.shotId==="station")&&Mi?.chime(kn)),Math.random()<.02&&Qe.set("km",Math.round(yr*10)/10)}if(Mi&&_i){let s=Gt.frame.cameraTrue,o=1e9;for(let c of Gt.train.vehicles)o=Math.min(o,Math.max(0,s.distanceTo(c.position)-12));let r=uu===null||t===0?0:Math.max(-95,Math.min(95,(uu-o)/Math.max(t,.008)));uu=o;let a=e.shotId==="seat"?1:e.shotId==="cab"?2:0,l=Gt.inTunnel();Mi.update(t,{v:i,near:Math.min(1,14/(o+8))*(l&&!a&&e.inside<.1?.35:1),inside:a,bore:l&&(a>0||e.inside>.1),closing:a||e.shotId==="drone"?0:r,night:Gt.tod.params.lamps,bridge:Gt.onBridge(),winter:e.snow,santa:Gt.xmas.santa.group.visible?Math.min(1,24/(Gt.camera.position.distanceTo(Gt.xmas.santa.where)+4)):0})}}function yM(n,t){if(vr!=="auto"||xr||n>.2||(Ni.n++,Ni.sum+=n,Ni.sum<2.5))return;let e=Ni.sum/Ni.n*1e3;Ni.n=Ni.sum=0;let i=Gt.state;e>27?(i.scale>.72?Gt.setScale(i.scale-.14):i.level>0?(Qe.set("auto",i.level-1),Gt.applyQuality(i.level-1),Gt.setScale(.9)):i.scale>.52&&Gt.setScale(i.scale-.1),Ni.t=t):e<17.6&&i.scale<1&&t-Ni.t>2e4&&(Gt.setScale(Math.min(1,i.scale+.07)),Ni.t=t)}var xr=!1;function fu(n){for(let t of Oa("#cams button")){let e=t.dataset.cam===n,i=t.dataset.cam==="auto"&&Gt?.state.auto;t.classList.toggle("on",i||e&&!Gt?.state.auto),t.classList.toggle("live",!!(e&&Gt?.state.auto)),t.setAttribute("aria-pressed",String(!!(i||e)))}}async function Fm(n){if(!Gt||xr)return;if(n==="auto"){Gt.state.auto=!Gt.state.auto,fu(Gt.state.shotId),Gt.state.auto?(za("Director on: the cameras change by themselves."),_0()):y0();return}Gt.state.auto=!1,n==="seat"&&Gt.state.shotId==="seat"&&(Gt.c.side=-Gt.c.side,Qe.set("side",Gt.c.side),za("You crossed the aisle."));let t=Qt("#veil");await Gt.show(n,{cover:async e=>{xr=!0,Qt("#where").textContent={Viaduct:"On to the next viaduct","Tunnel exit":"On to the next tunnel",Platform:"On to the next station"}[e]??e,t.classList.add("on"),await new Promise(i=>setTimeout(i,420))},uncover:()=>{xr=!1,La=performance.now(),uu=null,requestAnimationFrame(()=>t.classList.remove("on"))}}).catch(e=>{console.error(e),xr=!1,Gt.state.busy=!1,t.classList.remove("on")}),fu(Gt.state.shotId),Qt(`#cams [data-cam="${n}"]`)?.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"})}for(let n of Oa("#cams button"))n.onclick=()=>{Fm(n.dataset.cam)};function Na(n){let t=Math.round(Gt.state.want*3.6),e=Math.max(0,Math.min(f0,Math.round((t+n)/10)*10));Gt.state.want=e/3.6,e!==t&&za(e===0?"Stopping":`Set to ${e} km/h`,1100)}for(let[n,t]of[["#slower",-10],["#faster",10]]){let e=0,i=()=>clearTimeout(e);Qt(n).addEventListener("pointerdown",s=>{if(!Gt)return;s.preventDefault(),Na(t);let o=()=>{Na(t),e=setTimeout(o,110)};e=setTimeout(o,420)});for(let s of["pointerup","pointercancel","pointerleave"])Qt(n).addEventListener(s,i);Qt(n).addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),s.stopPropagation(),Na(t))})}Qt("#horn").onclick=()=>{Mi?.ac.resume(),Mi?.horn(),navigator.vibrate?.(25)};var qs=new Map,Da=0,x0=0;li.addEventListener("pointerdown",n=>{li.setPointerCapture(n.pointerId),qs.set(n.pointerId,[n.clientX,n.clientY]),qs.size===1&&(x0=0),Da=0});li.addEventListener("pointermove",n=>{let t=qs.get(n.pointerId);if(!t||!Gt)return;let e=n.clientX-t[0],i=n.clientY-t[1],s=Gt.look;if(qs.set(n.pointerId,[n.clientX,n.clientY]),x0+=Math.abs(e)+Math.abs(i),s.idle=0,qs.size===1){let o=2.2/Math.min(innerWidth,900),r=Gt.out.held,a=Gt.state.shot.orbit;s.ty+=1*e*o,s.tp+=i*o*(a?.6:.8),r&&(s.tp=Math.max(-.9,Math.min(.9,s.tp)),Gt.state.shotId==="cab"&&(s.ty=Math.max(-1.1,Math.min(1.1,s.ty)))),a&&(s.tp=Math.max(-.2,Math.min(1,s.tp)))}else{let[o,r]=[...qs.values()],a=Math.hypot(o[0]-r[0],o[1]-r[1]);Da&&(s.tz=Math.max(.6,Math.min(2.6,s.tz*(a/Da)))),Da=a}});var Bm=n=>{let t=qs.size;qs.delete(n.pointerId),Da=0,t===1&&x0<9&&_i&&n.type==="pointerup"&&(pu?y0():v0())};li.addEventListener("pointerup",Bm);li.addEventListener("pointercancel",Bm);li.addEventListener("wheel",n=>{Gt&&(n.preventDefault(),Gt.look.idle=0,Gt.look.tz=Math.max(.6,Math.min(2.6,Gt.look.tz*Math.exp(-n.deltaY*.001))))},{passive:!1});function v0(){pu=!0,du.classList.add("clean")}function y0(){pu=!1,du.classList.remove("clean"),clearTimeout(d0),Gt?.state.auto&&_0()}function _0(){clearTimeout(d0),d0=setTimeout(()=>{Gt?.state.auto&&!Qt("dialog[open]")&&v0()},5e3)}Qt("#hud").addEventListener("pointerdown",()=>{Gt?.state.auto&&_0()});var Pm=0;function za(n,t=2200){let e=Qt("#say");e.textContent=n,e.classList.add("on"),clearTimeout(Pm),Pm=setTimeout(()=>e.classList.remove("on"),t)}addEventListener("keydown",n=>{if(!_i||n.ctrlKey||n.metaKey||n.altKey||Qt("dialog[open]"))return;let t=n.key.toLowerCase(),e={1:"drone",2:"track",3:"bridge",4:"seat",5:"tunnel",6:"station",c:"cab",d:"auto"};e[t]?Fm(e[t]):t==="w"||t==="arrowup"?Na(10):t==="s"||t==="arrowdown"?Na(-10):t==="m"?Qt("#snd").click():t==="x"?g0(!kn):t==="h"?pu?y0():v0():t==="b"&&Qt("#horn").click()});function M0(){let n=Qe.get("muted",!1);Qt("#snd").setAttribute("aria-pressed",String(!n)),Qt("#snd").setAttribute("aria-label",n?"Sound is off. Turn it on":"Sound is on. Turn it off"),du.classList.toggle("muted",n)}Qt("#snd").onclick=()=>{let n=!Qe.get("muted",!1);Qe.set("muted",n),Mi?.mute(n),M0()};M0();var _M=Qt("#settings");Qt("#gear").onclick=()=>{Qt("#hour").value=Gt?Gt.tod.t:.1,Qt("#hourv").textContent=Ua(Gt?.tod.t??.1),Qt("#odo").textContent=yr.toFixed(yr<100?1:0),_M.showModal()};Qt("#hour").oninput=n=>{Gt?.tod.set(+n.target.value),Qt("#hourv").textContent=Ua(+n.target.value)};Qt("#flow").checked=Qe.get("flow",!0);var km=()=>{Gt&&(Gt.tod.speed=Qt("#flow").checked?1:0)};Qt("#flow").onchange=()=>{Qe.set("flow",Qt("#flow").checked),km()};var Hm=()=>{for(let n of Oa("#quality button"))n.setAttribute("aria-pressed",String(n.dataset.q===String(vr)))};for(let n of Oa("#quality button"))n.onclick=()=>{vr=n.dataset.q,Qe.set("quality",vr),Hm(),Gt&&(Gt.applyQuality(Lm()),Gt.setScale(1),Ni.t=performance.now())};Hm();for(let n of Oa("dialog"))n.addEventListener("click",t=>{(t.target===n||t.target.closest("[data-close]"))&&n.close()});Qt("#again").onclick=()=>location.reload();var MM=null;async function Vm(){try{MM=await navigator.wakeLock?.request("screen")}catch{}}document.addEventListener("visibilitychange",()=>{document.hidden?(Mi?.sleep(),Qe.set("km",Math.round(yr*10)/10)):_i&&(Qe.get("muted",!1)||Mi?.wake(),Vm(),La=performance.now())});addEventListener("pagehide",()=>Qe.set("km",Math.round(yr*10)/10));setInterval(km,2e3);var b0=new URL("./",location.href).href.replace(/[?#].*$/,""),Gm=()=>matchMedia("(hover: hover) and (pointer: fine)").matches,bM={fields:"the wheat fields",lake:"the lake",pine:"the pine woods",tunnel:"the tunnel",viaduct:"the great viaduct",town:"the station",river:"the river"};function SM(){Gt.draw(0);let n=1080,t=1350,e=document.createElement("canvas");e.width=n,e.height=t;let i=e.getContext("2d"),s=44,o=1010,r=n-s*2;i.fillStyle="#f6eedd",i.fillRect(0,0,n,t);let a=Math.max(r/li.width,o/li.height),l=r/a,c=o/a;i.drawImage(li,(li.width-l)/2,(li.height-c)*.5,l,c,s,s,r,o),i.fillStyle=kn?"#a51c26":"#12307a",i.fillRect(s,s+o+26,r,16),i.fillStyle="#c98a1e",i.fillRect(s,s+o+18,r,4);let u=(p,g)=>`${p} ${g}px "Zen Kaku Gothic New", system-ui, sans-serif`;i.fillStyle="#14182a",i.textBaseline="alphabetic",i.font=u(900,62),i.fillText(kn?"Merry Christmas!":"Golden Shinkansen",s,1178);let d=Gt.tod.t,h=Math.round(Gt.state.v*3.6);return i.font=u(500,34),i.fillStyle="#4a4c5a",i.fillText(`${Ua(d)}, ${zm(d).toLowerCase()} by ${bM[Gt.place()]??"the line"}, ${h} km/h`,s,1232,r),i.fillText(b0.replace(/^https?:\/\//,"").replace(/\/$/,""),s,1296,r-200),i.textAlign="right",i.font=u(700,46),i.fillStyle=kn?"#a51c26":"#12307a",kn&&(i.font=u(700,30)),i.fillText(kn?"\u30E1\u30EA\u30FC\u30AF\u30EA\u30B9\u30DE\u30B9":"\u9EC4\u660F",n-s,1296),new Promise((p,g)=>e.toBlob(y=>y?p(y):g(new Error("no picture")),Gm()?"image/png":"image/jpeg",.92))}var Wm=()=>b0+(kn?"?xmas=1":""),EM=()=>kn?`Merry Christmas from the Golden Shinkansen! ${Math.round(Gt.state.v*3.6)} km/h through the snow, and Santa is flying alongside. Hop on: ${Wm()}`:`I'm riding the Golden Shinkansen at ${Math.round(Gt.state.v*3.6)} km/h, next stop ${Gt.nextStation().name}. Hop on: ${b0}`;Qt("#share").onclick=async()=>{if(!Gt)return;let n=EM(),t=null;try{let e=await SM();t=new File([e],`golden-shinkansen.${e.type==="image/png"?"png":"jpg"}`,{type:e.type})}catch{}TM(t,n)};function TM(n,t){Qt("#sharePanel")?.remove();let e=n&&URL.createObjectURL(n),i=document.createElement("dialog"),s=Gm(),o=!!navigator.share;i.id="sharePanel",i.setAttribute("aria-label","Share a postcard");let r=!s&&o;i.innerHTML=`<header><h2>Your postcard</h2><button type="button" data-a="close" aria-label="Close">\u2715</button></header>
    ${e?`<img src="${e}" alt="Postcard with the current view">`:""}
    ${r?"":'<textarea readonly rows="3" aria-label="Text to share"></textarea>'}
    <div>${r?`<button type="button" class="gold" data-a="send">Share</button>${e?'<button type="button" data-a="save">Save picture</button>':""}`:`${e?'<button type="button" class="gold" data-a="img">Copy picture</button>':""}<button type="button" data-a="txt">Copy text + link</button>${e?'<button type="button" data-a="save">Download picture</button>':""}${o?'<button type="button" data-a="more">More\u2026</button>':""}`}</div>
    <p role="status">${r?"":e?"Copy the picture and paste it (Ctrl+V, \u2318V on a Mac) into a chat or an email. Then do the same with the text and link.":"Copy the text and paste it into a chat or an email."}</p>`;let a=i.querySelector("textarea"),l=d=>{i.querySelector("[role=status]").textContent=d};a&&(a.value=t);let c=()=>{let d=document.createElement("a");d.href=e,d.download=n.name,document.body.append(d),d.click(),d.remove()},u=async()=>{n&&navigator.canShare?.({files:[n]})?await navigator.share({files:[n],text:t}):await navigator.share({title:"Golden Shinkansen",text:t,url:Wm()})};i.onclose=()=>{i.remove(),e&&setTimeout(()=>URL.revokeObjectURL(e),5e3)},i.onclick=async d=>{if(d.target===i)return i.close();let h=d.target.closest("[data-a]")?.dataset.a;if(h==="close"&&i.close(),h==="send")try{await u(),i.close()}catch(p){if(p?.name!=="AbortError")try{await navigator.clipboard.writeText(t),l("Sharing did not open, so the text and link were copied.")}catch{l("Sharing did not open. Save the picture instead.")}}if(h==="img")try{await navigator.clipboard.write([new ClipboardItem({"image/png":n})]),l("Picture copied. Now paste it into your chat.")}catch{c(),l("The picture can't be copied here, so it was downloaded.")}if(h==="txt")try{await navigator.clipboard.writeText(t),l("Text and link copied.")}catch{a.select(),l("Text selected: press Ctrl+C to copy it.")}if(h==="save"&&(c(),l("Picture saved.")),h==="more")try{await u()}catch{}},document.body.append(i),i.showModal(),i.querySelector("div button").focus()}
