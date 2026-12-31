(()=>{var Op=0,Ru=1,Bp=2;var Hs=1,zp=2,qr=3,Pi=0,pn=1,Ut=2,Vs=0,Xr=1,vo=2,Cu=3,Pu=4,yo=5;var ss=100,Gp=101,Hp=102,Vp=103,Wp=104,Mo=200,qp=201,So=202,Xp=203,Iu=204,Lu=205,Kp=206,jp=207,Yp=208,Jp=209,Zp=210,$p=211,Qp=212,em=213,tm=214,Bc=0,zc=1,Gc=2,yr=3,Hc=4,Vc=5,Wc=6,qc=7,Nu=0,nm=1,im=2,Ii=0,Du=1,Fu=2,Uu=3,To=4,ku=5,Ou=6,Bu=7,uu="attached",sm="detached",zu=300,rs=301,ys=302,Ws=303,wo=304,Ti=1e3,Rn=1001,Mr=1002,zt=1003,Kr=1004;var Ao=1005;var Vt=1006,gl=1007;var Zn=1008;var yn=1009,Gu=1010,Hu=1011,jr=1012,bl=1013,ui=1014,mn=1015,On=1016,xl=1017,_l=1018,qs=1020,Vu=35902,Wu=35899,qu=1021,Xu=1022,Bn=1023,wi=1026,Li=1027,Yr=1028,vl=1029,Ni=1030,yl=1031;var Ml=1033,Eo=33776,Ro=33777,Co=33778,Po=33779,Sl=35840,Tl=35841,wl=35842,Al=35843,El=36196,Rl=37492,Cl=37496,Pl=37488,Il=37489,Io=37490,Ll=37491,Nl=37808,Dl=37809,Fl=37810,Ul=37811,kl=37812,Ol=37813,Bl=37814,zl=37815,Gl=37816,Hl=37817,Vl=37818,Wl=37819,ql=37820,Xl=37821,Kl=36492,jl=36494,Yl=36495,Jl=36283,Zl=36284,Lo=36285,$l=36286;var Ns=2300,Ds=2301,kc=2302,du=2303,fu=2400,pu=2401,mu=2402,rm=2500;var Ku=0,No=1,Jr=2,am=3200;var Ql=0,om=1,di="",Ft="srgb",Cn="srgb-linear",Ga="linear",At="srgb";var Oc=7680;var cm=519,lm=512,hm=513,um=514,ju=515,dm=516,fm=517,Yu=518,Ju=519,Zu=35044;var $u="300 es",jn=2e3,Sr=2001;function N0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var D0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(D0.Float16Array=Float16Array);function F0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Tr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pm(){let n=Tr("canvas");return n.style.display="block",n}var Bf={},wr=null;function Ha(...n){let e="THREE."+n.shift();wr?wr("log",e,...n):console.log(e,...n)}function mm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=mm(n);let e="THREE."+n.shift();if(wr)wr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Xe(...n){n=mm(n);let e="THREE."+n.shift();if(wr)wr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Yn(...n){let e=n.join(" ");e in Bf||(Bf[e]=!0,Ge(...n))}function gm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var bm={[Bc]:Bc,[Gc]:Wc,[Hc]:Hc,[yr]:Vc,[zc]:zc,[Wc]:Gc,[qc]:qc,[Vc]:yr},Ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zf=1234567,ka=Math.PI/180,Fs=180/Math.PI;function fi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function rt(n,e,t){return Math.max(e,Math.min(t,n))}function Qu(n,e){return(n%e+e)%e}function U0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function k0(n,e,t){return n!==e?(t-n)/(e-n):0}function Oa(n,e,t){return(1-t)*n+t*e}function O0(n,e,t,i){return Oa(n,e,1-Math.exp(-t*i))}function B0(n,e=1){return e-Math.abs(Qu(n,e*2)-e)}function z0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function G0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function H0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function V0(n,e){return n+Math.random()*(e-n)}function W0(n){return n*(.5-Math.random())}function q0(n){n!==void 0&&(zf=n);let e=zf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function X0(n){return n*ka}function K0(n){return n*Fs}function j0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Y0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Do(n){return Math.pow(2,Math.floor(Math.log2(n)))}function J0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),p=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*p,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*p,o*l);break;case"ZYZ":n.set(c*p,c*f,o*h,o*l);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function eh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ed(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function td(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=eh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var th={DEG2RAD:ka,RAD2DEG:Fs,generateUUID:fi,clamp:rt,euclideanModulo:Qu,mapLinear:U0,inverseLerp:k0,lerp:Oa,damp:O0,pingpong:B0,smoothstep:z0,smootherstep:G0,randInt:H0,randFloat:V0,randFloatSpread:W0,seededRandom:q0,degToRad:X0,radToDeg:K0,isPowerOfTwo:j0,ceilPowerOfTwo:Y0,floorPowerOfTwo:Do,setQuaternionFromProperEuler:J0,normalize:td,denormalize:ed},od=class od{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};od.prototype.isVector2=!0;var ae=od,Pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||c!==d||l!==f||h!==p){let g=c*d+l*f+h*p+u*x;g<0&&(d=-d,f=-f,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);m=Math.sin(m*_)/y,o=Math.sin(o*_)/y,c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+x*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+x*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+c*f-l*d,e[t+1]=c*p+h*d+l*u-o*f,e[t+2]=l*p+h*f+o*d-c*u,e[t+3]=h*p-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cd=class cd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fh.copy(this).projectOnVector(e),this.sub(Fh)}reflect(e){return this.sub(Fh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cd.prototype.isVector3=!0;var B=cd,Fh=new B,Gf=new Pn,ld=class ld{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],y=s[4],v=s[7],S=s[2],M=s[5],b=s[8];return r[0]=a*x+o*_+c*S,r[3]=a*g+o*y+c*M,r[6]=a*m+o*v+c*b,r[1]=l*x+h*_+u*S,r[4]=l*g+h*y+u*M,r[7]=l*m+h*v+u*b,r[2]=d*x+f*_+p*S,r[5]=d*g+f*y+p*M,r[8]=d*m+f*v+p*b,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=t*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*l-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uh.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uh.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ld.prototype.isMatrix3=!0;var Qe=ld,Uh=new Qe,Hf=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let n={enabled:!0,workingColorSpace:Cn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===di?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Cn]:{primaries:e,whitePoint:i,transfer:Ga,toXYZ:Hf,fromXYZ:Vf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:i,transfer:At,toXYZ:Hf,fromXYZ:Vf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),n}var dt=Z0();function Xi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var nr,Xc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{nr===void 0&&(nr=Tr("canvas")),nr.width=e.width,nr.height=e.height;let s=nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xi(t[i]/255)*255):t[i]=Xi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$0=0,Ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kh(s[a].image)):r.push(kh(s[a]))}else r=kh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function kh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Q0=0,Oh=new B,an=class n extends Ai{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Rn,s=Rn,r=Vt,a=Zn,o=Bn,c=yn,l=n.DEFAULT_ANISOTROPY,h=di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=fi(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oh).x}get height(){return this.source.getSize(Oh).y}get depth(){return this.source.getSize(Oh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ti:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case Mr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ti:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case Mr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=zu;an.DEFAULT_ANISOTROPY=1;var hd=class hd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=rt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(f+1)/2,S=(m+1)/2,M=(h+d)/4,b=(u+x)/4,T=(p+g)/4;return y>v&&y>S?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=M/i,r=b/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=T/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=b/r,s=T/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hd.prototype.isVector4=!0;var ft=hd,Kc=class extends Ai{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ar(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Kc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Va=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jc=class extends an{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ml=class ml{constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,p,x,g)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ml().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+p*l,t[5]=d-x*l,t[9]=-o*c,t[2]=x-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,p=l*h,x=l*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,p=l*h,x=l*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=c*h,t[4]=p*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,x=o*l;t[0]=c*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eb,e,tb)}lookAt(e,t,i){let s=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),hs.crossVectors(i,Wn),hs.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),hs.crossVectors(i,Wn)),hs.normalize(),nc.crossVectors(Wn,hs),s[0]=hs.x,s[4]=nc.x,s[8]=Wn.x,s[1]=hs.y,s[5]=nc.y,s[9]=Wn.y,s[2]=hs.z,s[6]=nc.z,s[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],y=i[7],v=i[11],S=i[15],M=s[0],b=s[4],T=s[8],F=s[12],P=s[1],R=s[5],U=s[9],A=s[13],L=s[2],N=s[6],O=s[10],D=s[14],W=s[3],V=s[7],J=s[11],ie=s[15];return r[0]=a*M+o*P+c*L+l*W,r[4]=a*b+o*R+c*N+l*V,r[8]=a*T+o*U+c*O+l*J,r[12]=a*F+o*A+c*D+l*ie,r[1]=h*M+u*P+d*L+f*W,r[5]=h*b+u*R+d*N+f*V,r[9]=h*T+u*U+d*O+f*J,r[13]=h*F+u*A+d*D+f*ie,r[2]=p*M+x*P+g*L+m*W,r[6]=p*b+x*R+g*N+m*V,r[10]=p*T+x*U+g*O+m*J,r[14]=p*F+x*A+g*D+m*ie,r[3]=_*M+y*P+v*L+S*W,r[7]=_*b+y*R+v*N+S*V,r[11]=_*T+y*U+v*O+S*J,r[15]=_*F+y*A+v*D+S*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],g=e[11],m=e[15],_=c*f-l*d,y=o*f-l*u,v=o*d-c*u,S=a*f-l*h,M=a*d-c*h,b=a*u-o*h;return t*(x*_-g*y+m*v)-i*(p*_-g*S+m*M)+s*(p*y-x*S+m*b)-r*(p*v-x*M+g*b)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],g=e[14],m=e[15],_=t*o-i*a,y=t*c-s*a,v=t*l-r*a,S=i*c-s*o,M=i*l-r*o,b=s*l-r*c,T=h*x-u*p,F=h*g-d*p,P=h*m-f*p,R=u*g-d*x,U=u*m-f*x,A=d*m-f*g,L=_*A-y*U+v*R+S*P-M*F+b*T;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/L;return e[0]=(o*A-c*U+l*R)*N,e[1]=(s*U-i*A-r*R)*N,e[2]=(x*b-g*M+m*S)*N,e[3]=(d*M-u*b-f*S)*N,e[4]=(c*P-a*A-l*F)*N,e[5]=(t*A-s*P+r*F)*N,e[6]=(g*v-p*b-m*y)*N,e[7]=(h*b-d*v+f*y)*N,e[8]=(a*U-o*P+l*T)*N,e[9]=(i*P-t*U-r*T)*N,e[10]=(p*M-x*v+m*_)*N,e[11]=(u*v-h*M-f*_)*N,e[12]=(o*F-a*R-c*T)*N,e[13]=(t*R-i*F+s*T)*N,e[14]=(x*y-p*S-g*_)*N,e[15]=(h*S-u*y+d*_)*N,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,x=a*h,g=a*u,m=o*u,_=c*l,y=c*h,v=c*u,S=i.x,M=i.y,b=i.z;return s[0]=(1-(x+m))*S,s[1]=(f+v)*S,s[2]=(p-y)*S,s[3]=0,s[4]=(f-v)*M,s[5]=(1-(d+m))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(p+y)*b,s[9]=(g-_)*b,s[10]=(1-(d+x))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ir.set(s[0],s[1],s[2]).length(),o=ir.set(s[4],s[5],s[6]).length(),c=ir.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ri.copy(this);let l=1/a,h=1/o,u=1/c;return ri.elements[0]*=l,ri.elements[1]*=l,ri.elements[2]*=l,ri.elements[4]*=h,ri.elements[5]*=h,ri.elements[6]*=h,ri.elements[8]*=u,ri.elements[9]*=u,ri.elements[10]*=u,t.setFromRotationMatrix(ri),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=jn,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s),p,x;if(c)p=r/(a-r),x=a*r/(a-r);else if(o===jn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Sr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=jn,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s),p,x;if(c)p=1/(a-r),x=a/(a-r);else if(o===jn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Sr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};ml.prototype.isMatrix4=!0;var Ye=ml,ir=new B,ri=new Ye,eb=new B(0,0,0),tb=new B(1,1,1),hs=new B,nc=new B,Wn=new B,Wf=new Ye,qf=new Pn,hi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(rt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qf.setFromEuler(this),this.setFromQuaternion(qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hi.DEFAULT_ORDER="XYZ";var Er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nb=0,Xf=new B,sr=new Pn,Bi=new Ye,ic=new B,Sa=new B,ib=new B,sb=new Pn,Kf=new B(1,0,0),jf=new B(0,1,0),Yf=new B(0,0,1),Jf={type:"added"},rb={type:"removed"},rr={type:"childadded",child:null},Bh={type:"childremoved",child:null},zh=!0,Gh=!0,Zt=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new hi,i=new Pn,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new Qe}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=zh,this.matrixWorldAutoUpdate=Gh,this.matrixWorldNeedsUpdate=!1,this.layers=new Er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Kf,e)}rotateY(e){return this.rotateOnAxis(jf,e)}rotateZ(e){return this.rotateOnAxis(Yf,e)}translateOnAxis(e,t){return Xf.copy(e).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kf,e)}translateY(e){return this.translateOnAxis(jf,e)}translateZ(e){return this.translateOnAxis(Yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ic.copy(e):ic.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Sa,ic,this.up):Bi.lookAt(ic,Sa,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Bi),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jf),rr.child=e,this.dispatchEvent(rr),rr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rb),Bh.child=e,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jf),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,e,ib),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sa,sb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),zh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gh=e}};Zt.DEFAULT_UP=new B(0,1,0);var Xt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ab={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),m=this._getHandJoint(l,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ab)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},xm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Hh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=Qu(e,1),t=rt(t,0,1),i=rt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Hh(a,r,e+1/3),this.g=Hh(a,r,e),this.b=Hh(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function i(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let i=xm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return dt.workingToColorSpace(_n.copy(this),e),Math.round(rt(_n.r*255,0,255))*65536+Math.round(rt(_n.g*255,0,255))*256+Math.round(rt(_n.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(_n.copy(this),t);let i=_n.r,s=_n.g,r=_n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Ft){dt.workingToColorSpace(_n.copy(this),e);let t=_n.r,i=_n.g,s=_n.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Rs),ai.s===0&&(ai.h=Rs.h),Rs.s===0&&(Rs.h=ai.h);let i=Oa(ai.h,Rs.h,t),s=Oa(ai.s,Rs.s,t),r=Oa(ai.l,Rs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new De;De.NAMES=xm;var Wa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Cr=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new B,zi=new B,Vh=new B,Gi=new B,ar=new B,or=new B,Zf=new B,Wh=new B,qh=new B,Xh=new B,Kh=new ft,jh=new ft,Yh=new ft,Pr=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){oi.subVectors(s,t),zi.subVectors(i,t),Vh.subVectors(e,t);let a=oi.dot(oi),o=oi.dot(zi),c=oi.dot(Vh),l=zi.dot(zi),h=zi.dot(Vh),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gi.x),c.addScaledVector(a,Gi.y),c.addScaledVector(o,Gi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Kh.setScalar(0),jh.setScalar(0),Yh.setScalar(0),Kh.fromBufferAttribute(e,t),jh.fromBufferAttribute(e,i),Yh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Kh,r.x),a.addScaledVector(jh,r.y),a.addScaledVector(Yh,r.z),a}static isFrontFacing(e,t,i,s){return oi.subVectors(i,t),zi.subVectors(e,t),oi.cross(zi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),oi.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ar.subVectors(s,i),or.subVectors(r,i),Wh.subVectors(e,i);let c=ar.dot(Wh),l=or.dot(Wh);if(c<=0&&l<=0)return t.copy(i);qh.subVectors(e,s);let h=ar.dot(qh),u=or.dot(qh);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(ar,a);Xh.subVectors(e,r);let f=ar.dot(Xh),p=or.dot(Xh);if(p>=0&&f<=p)return t.copy(r);let x=f*l-c*p;if(x<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(or,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Zf.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Zf,o);let m=1/(g+x+d);return a=x*m,o=d*m,t.copy(i).addScaledVector(ar,a).addScaledVector(or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},on=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sc.copy(i.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ta),rc.subVectors(this.max,Ta),cr.subVectors(e.a,Ta),lr.subVectors(e.b,Ta),hr.subVectors(e.c,Ta),!Jh(ob,cr,lr,hr,rc)))return!1;us.subVectors(lr,cr),ds.subVectors(hr,lr),Cs.subVectors(cr,hr);let t=[0,-us.z,us.y,0,-ds.z,ds.y,0,-Cs.z,Cs.y,us.z,0,-us.x,ds.z,0,-ds.x,Cs.z,0,-Cs.x,-us.y,us.x,0,-ds.y,ds.x,0,-Cs.y,Cs.x,0];return Jh(t,cr,lr,hr,rc)?(ac.crossVectors(us,ds),t=[ac.x,ac.y,ac.z],Jh(t,cr,lr,hr,rc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hi=[new B,new B,new B,new B,new B,new B,new B,new B],ci=new B,sc=new on,cr=new B,lr=new B,hr=new B,us=new B,ds=new B,Cs=new B,Ta=new B,rc=new B,ac=new B,Ps=new B,ob=[1,0,0,0,1,0,0,0,1];function Jh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ps.fromArray(n,r);let o=s.x*Math.abs(Ps.x)+s.y*Math.abs(Ps.y)+s.z*Math.abs(Ps.z),c=e.dot(Ps),l=t.dot(Ps),h=i.dot(Ps);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var sn=new B,oc=new ae,cb=0,Jt=class extends Ai{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zu,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=e!==void 0?eh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ed(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):td(e,this.array)}};var Ir=class extends Jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lr=class extends Jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var et=class extends Jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},lb=new on,wa=new B,Zh=new B,Un=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lb.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);let t=wa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(wa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(Zh)),this.expandByPoint(wa.copy(e.center).sub(Zh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hb=0,Kn=new Ye,$h=new Zt,ur=new B,qn=new on,Aa=new on,vi=new B,cc=new B,lc=new B,Rt=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hb++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(N0(e)?Lr:Ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,i){return Kn.makeTranslation(e,t,i),this.applyMatrix4(Kn),this}scale(e,t,i){return Kn.makeScale(e,t,i),this.applyMatrix4(Kn),this}lookAt(e){return $h.lookAt(e),$h.updateMatrix(),this.applyMatrix4($h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(cc.addVectors(this.boundingBox.min,qn.min),lc.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(cc),this.boundingBox.expandByPoint(lc)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(cc.addVectors(qn.min,Aa.min),lc.addVectors(qn.max,Aa.max),qn.expandByPoint(cc),qn.expandByPoint(lc)):(qn.expandByPoint(Aa.min),qn.expandByPoint(Aa.max))}qn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(vi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)vi.fromBufferAttribute(o,l),c&&(ur.fromBufferAttribute(e,l),vi.add(ur)),s=Math.max(s,i.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Jt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new B,c[F]=new B;let h=new B,u=new B,d=new B,f=new ae,p=new ae,x=new ae,g=new B,m=new B;function _(F,P,R){l[F]=l[P]=l[R]=1,h.fromBufferAttribute(i,F),u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,R),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(U),o[F].add(g),o[P].add(g),o[R].add(g),c[F].add(m),c[P].add(m),c[R].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let F=0,P=y.length;F<P;++F){let R=y[F],U=R.start,A=R.count;for(let L=U,N=Math.min(e.count,U+A);L<N;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new B,S=new B,M=new B,b=new B;function T(F){M.fromBufferAttribute(s,F),b.copy(M);let P=o[F];v.copy(P),v.sub(M.multiplyScalar(M.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(b.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(b,v).normalize()),S.crossVectors(b,P);let U=S.dot(c[F])<0?-1:1;a.setXYZW(F,v.x,v.y,v.z,U)}for(let F=0,P=i.count;F<P;++F)l[F]&&T(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?f=c[x]*o.data.stride+o.offset:f=c[x]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Jt(d,h,u)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zu,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function $f(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=fi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var En=new B,ms=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?eh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ed(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):td(e,this.data.array)}},Qh=new B,ub=new B,db=new Qe,li=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Qh.subVectors(i,t).cross(ub.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Qh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||db.getNormalMatrix(e),s=this.coplanarPoint(Qh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fb=0,In=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Xr,this.side=Pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Lu,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oc,this.stencilZFail=Oc,this.stencilZPass=Oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new li().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nr=class extends In{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dr,Ea=new B,fr=new B,pr=new B,mr=new ae,Ra=new ae,_m=new Ye,hc=new B,Ca=new B,uc=new B,Qf=new ae,eu=new ae,ep=new ae,qa=class extends Zt{constructor(e=new Nr){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new Rt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Us(t,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new ms(i,3,0,!1)),dr.setAttribute("uv",new ms(i,2,3,!1))}this.geometry=dr,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fr.setFromMatrixScale(this.matrixWorld),_m.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),pr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fr.multiplyScalar(-pr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;dc(hc.set(-.5,-.5,0),pr,a,fr,s,r),dc(Ca.set(.5,-.5,0),pr,a,fr,s,r),dc(uc.set(.5,.5,0),pr,a,fr,s,r),Qf.set(0,0),eu.set(1,0),ep.set(1,1);let o=e.ray.intersectTriangle(hc,Ca,uc,!1,Ea);if(o===null&&(dc(Ca.set(-.5,.5,0),pr,a,fr,s,r),eu.set(0,1),o=e.ray.intersectTriangle(hc,uc,Ca,!1,Ea),o===null))return;let c=e.ray.origin.distanceTo(Ea);c<e.near||c>e.far||t.push({distance:c,point:Ea.clone(),uv:Pr.getInterpolation(Ea,hc,Ca,uc,Qf,eu,ep,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function dc(n,e,t,i,s,r){mr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ra.x=r*mr.x-s*mr.y,Ra.y=s*mr.x+r*mr.y):Ra.copy(mr),n.copy(e),n.x+=Ra.x,n.y+=Ra.y,n.applyMatrix4(_m)}var Vi=new B,tu=new B,fc=new B,pc=new B,gs=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){tu.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),pc.copy(this.origin).sub(tu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fc),o=pc.dot(this.direction),c=-pc.dot(fc),l=pc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tu).addScaledVector(fc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);let i=Vi.dot(this.direction),s=Vi.dot(Vi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=i.x-a.x,_=i.y-a.y,y=i.z-a.z,v=Math.abs(c),S=Math.abs(l),M=Math.abs(h),b,T,F,P,R,U,A,L,N,O,D,W;if(v>=S&&v>=M?(F=c,U=u,N=p,W=m,c>=0?(b=l,T=h,P=d,R=f,A=x,L=g,O=_,D=y):(b=h,T=l,P=f,R=d,A=g,L=x,O=y,D=_)):S>=M?(F=l,U=d,N=x,W=_,l>=0?(b=h,T=c,P=f,R=u,A=g,L=p,O=y,D=m):(b=c,T=h,P=u,R=f,A=p,L=g,O=m,D=y)):(F=h,U=f,N=g,W=y,h>=0?(b=c,T=l,P=u,R=d,A=p,L=x,O=m,D=_):(b=l,T=c,P=d,R=u,A=x,L=p,O=_,D=m)),F===0)return null;let V=b/F,J=T/F,ie=1/F,he=P-V*U,Pe=R-J*U,Z=A-V*N,ye=L-J*N,Ce=O-V*W,He=D-J*W,Te=Ce*ye-He*Z,qe=he*He-Pe*Ce,Gt=Z*Pe-ye*he;if(s){if(Te<0||qe<0||Gt<0)return null}else if((Te<0||qe<0||Gt<0)&&(Te>0||qe>0||Gt>0))return null;let Ke=Te+qe+Gt;if(Ke===0)return null;let ut=ie*(Te*U+qe*N+Gt*W);return(Ke>0?ut<0:ut>0)?null:this.at(ut/Ke,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ln=class extends In{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},tp=new Ye,Is=new gs,mc=new Un,np=new B,gc=new B,bc=new B,xc=new B,ip=new B,sp=new B,rp=new B,_c=new ae,vc=new ae,yc=new ae,nu=new ft,Mc=new ft,ap=new B,Sc=new B,at=class extends Zt{constructor(e=new Rt,t=new Ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Mc.setScalar(0);for(let l=0,h=a.length;l<h;l++){let u=c[l];u!==0&&(nu.fromBufferAttribute(a[l],t),o?Mc.addScaledVector(nu,u):Mc.addScaledVector(nu.sub(i),u))}i.add(Mc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(mc.containsPoint(Is.origin)===!1&&(Is.intersectSphere(mc,np)===null||Is.origin.distanceToSquared(np)>(e.far-e.near)**2))&&(tp.copy(r).invert(),Is.copy(e.ray).applyMatrix4(tp),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,S=y;v<S;v+=3){let M=o.getX(v),b=o.getX(v+1),T=o.getX(v+2);s=Tc(this,m,e,i,l,h,u,M,b,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);s=Tc(this,a,e,i,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=_,S=y;v<S;v+=3){let M=v,b=v+1,T=v+2;s=Tc(this,m,e,i,l,h,u,M,b,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let g=p,m=x;g<m;g+=3){let _=g,y=g+1,v=g+2;s=Tc(this,a,e,i,l,h,u,_,y,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function pb(n,e,t,i,s,r,a,o){let c;if(e.side===pn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Pi,o),c===null)return null;Sc.copy(o),Sc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Sc);return l<t.near||l>t.far?null:{distance:l,point:Sc.clone(),object:n}}function Tc(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,gc),n.getVertexAttribute("position",c,bc),n.getVertexAttribute("position",l,xc);let h=pb(n,e,t,i,gc,bc,xc,ap);if(h){let u=new B;Pr.getBarycoord(ap,gc,bc,xc,u),s&&(n.getVertexAttribute("uv",o,_c),n.getVertexAttribute("uv",c,vc),n.getVertexAttribute("uv",l,yc),h.uv=new ae().addScaledVector(_c,u.x).addScaledVector(vc,u.y).addScaledVector(yc,u.z)),r&&(n.getVertexAttribute("uv1",o,_c),n.getVertexAttribute("uv1",c,vc),n.getVertexAttribute("uv1",l,yc),h.uv1=new ae().addScaledVector(_c,u.x).addScaledVector(vc,u.y).addScaledVector(yc,u.z)),a&&(n.getVertexAttribute("normal",o,ip),n.getVertexAttribute("normal",c,sp),n.getVertexAttribute("normal",l,rp),h.normal=new B().addScaledVector(ip,u.x).addScaledVector(sp,u.y).addScaledVector(rp,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new B,materialIndex:0};Pr.getNormal(gc,bc,xc,d.normal),h.face=d,h.barycoord=u}return h}var Pa=new ft,op=new ft,cp=new ft,lp=new ft,Ia=new ft,wc=new B,iu=new Un,hp=new Ye,su=new gs,Xa=class extends at{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uu,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new on),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,wc),this.boundingBox.expandByPoint(wc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Un),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,wc),this.boundingSphere.expandByPoint(wc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),iu.copy(this.boundingSphere),iu.applyMatrix4(s),e.ray.intersectsSphere(iu)!==!1&&(hp.copy(s).invert(),su.copy(e.ray).applyMatrix4(hp),!(this.boundingBox!==null&&su.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,su)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Ia.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Ia),i.x=Ia.x,i.y=Ia.y,i.z=Ia.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===sm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;op.fromBufferAttribute(s.attributes.skinIndex,e),cp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Pa.copy(t),t.set(0,0,0,0)):(Pa.set(t.x,t.y,t.z,1),t.set(0,0,0)),Pa.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=cp.getComponent(r);if(a!==0){let o=op.getComponent(r);lp.copy(Pa).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(lp,a)}}return t.isVector4&&(t.w=Pa.w),t.applyMatrix4(this.bindMatrixInverse)}},Dr=class extends Zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ki=class extends an{constructor(e=null,t=1,i=1,s,r,a,o,c,l=zt,h=zt,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},up=new Ye,mb=new Ye,Ka=class n{constructor(e=[],t=[]){this.uuid=fi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ye;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:mb;up.multiplyMatrices(o,t[r]),up.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ki(t,e,e,Bn,mn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new Dr),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},Jn=class extends Jt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gr=new Ye,dp=new Ye,Ac=[],fp=new on,gb=new Ye,La=new at,Na=new Un,ja=class extends at{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Jn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gr),fp.copy(e.boundingBox).applyMatrix4(gr),this.boundingBox.union(fp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Un),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,gr),Na.copy(e.boundingSphere).applyMatrix4(gr),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(i),e.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,gr),dp.multiplyMatrices(i,gr),La.matrixWorld=dp,La.raycast(e,Ac);for(let a=0,o=Ac.length;a<o;a++){let c=Ac[a];c.instanceId=r,c.object=this,t.push(c)}Ac.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ki(new Float32Array(s*this.count),s,this.count,Yr,mn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new Un,bb=new ae(.5,.5),Ec=new B,Ei=class{constructor(e=new li,t=new li,i=new li,s=new li,r=new li,a=new li){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=jn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],y=r[13],v=r[14],S=r[15];if(s[0].setComponents(l-a,f-h,m-p,S-_).normalize(),s[1].setComponents(l+a,f+h,m+p,S+_).normalize(),s[2].setComponents(l+o,f+u,m+x,S+y).normalize(),s[3].setComponents(l-o,f-u,m-x,S-y).normalize(),i)s[4].setComponents(c,d,g,v).normalize(),s[5].setComponents(l-c,f-d,m-g,S-v).normalize();else if(s[4].setComponents(l-c,f-d,m-g,S-v).normalize(),t===jn)s[5].setComponents(l+c,f+d,m+g,S+v).normalize();else if(t===Sr)s[5].setComponents(c,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=bb.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ec.x=s.normal.x>0?e.max.x:e.min.x,Ec.y=s.normal.y>0?e.max.y:e.min.y,Ec.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},pp=new Ye,Yc=class n{constructor(){this.coordinateSystem=jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];pp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ei),i[s].setFromProjectionMatrix(pp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ei),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var bs=class extends In{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jc=new B,Zc=new B,mp=new Ye,Da=new gs,Rc=new Un,ru=new B,gp=new B,ks=class extends Zt{constructor(e=new Rt,t=new bs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)Jc.fromBufferAttribute(t,s-1),Zc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=Jc.distanceTo(Zc);e.setAttribute("lineDistance",new et(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rc.copy(i.boundingSphere),Rc.applyMatrix4(s),Rc.radius+=r,e.ray.intersectsSphere(Rc)===!1)return;mp.copy(s).invert(),Da.copy(e.ray).applyMatrix4(mp);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let m=h.getX(x),_=h.getX(x+1),y=Cc(this,e,Da,c,m,_,x);y&&t.push(y)}if(this.isLineLoop){let x=h.getX(p-1),g=h.getX(f),m=Cc(this,e,Da,c,x,g,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,g=p-1;x<g;x+=l){let m=Cc(this,e,Da,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=Cc(this,e,Da,c,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cc(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(Jc.fromBufferAttribute(o,s),Zc.fromBufferAttribute(o,r),t.distanceSqToSegment(Jc,Zc,ru,gp)>i)return;ru.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ru);if(!(l<e.near||l>e.far))return{distance:l,point:gp.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var bp=new B,xp=new B,Os=class extends ks{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)bp.fromBufferAttribute(t,s),xp.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+bp.distanceTo(xp);e.setAttribute("lineDistance",new et(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ya=class extends ks{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fr=class extends In{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_p=new Ye,gu=new gs,Pc=new Un,Ic=new B,Ja=class extends Zt{constructor(e=new Rt,t=new Fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(s),Pc.radius+=r,e.ray.intersectsSphere(Pc)===!1)return;_p.copy(s).invert(),gu.copy(e.ray).applyMatrix4(_p);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let g=l.getX(p);Ic.fromBufferAttribute(u,g),vp(Ic,g,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Ic.fromBufferAttribute(u,p),vp(Ic,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vp(n,e,t,i,s,r,a){let o=gu.distanceSqToPoint(n);if(o<t){let c=new B;gu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Za=class extends an{constructor(e=[],t=rs,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ji=class extends an{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends an{constructor(e,t,i=ui,s,r,a,o=zt,c=zt,l,h=wi,u=1){if(h!==wi&&h!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},$a=class extends Yi{constructor(e,t=ui,i=rs,s,r,a=zt,o=zt,c,l=wi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Qa=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xs=class n extends Rt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(u,2));function p(x,g,m,_,y,v,S,M,b,T,F){let P=v/b,R=S/T,U=v/2,A=S/2,L=M/2,N=b+1,O=T+1,D=0,W=0,V=new B;for(let J=0;J<O;J++){let ie=J*R-A;for(let he=0;he<N;he++){let Pe=he*P-U;V[x]=Pe*_,V[g]=ie*y,V[m]=L,l.push(V.x,V.y,V.z),V[x]=0,V[g]=0,V[m]=M>0?1:-1,h.push(V.x,V.y,V.z),u.push(he/b),u.push(1-J/T),D+=1}}for(let J=0;J<T;J++)for(let ie=0;ie<b;ie++){let he=d+ie+N*J,Pe=d+ie+N*(J+1),Z=d+(ie+1)+N*(J+1),ye=d+(ie+1)+N*J;c.push(he,Pe,ye),c.push(Pe,Z,ye),W+=6}o.addGroup(f,W,F),f+=W,d+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ur=class n extends Rt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new B,h=new ae;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(o,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bs=class n extends Rt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],g=i/2,m=0;_(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new et(u,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(f,2));function _(){let v=new B,S=new B,M=0,b=(t-e)/i;for(let T=0;T<=r;T++){let F=[],P=T/r,R=P*(t-e)+e;for(let U=0;U<=s;U++){let A=U/s,L=A*c+o,N=Math.sin(L),O=Math.cos(L);S.x=R*N,S.y=-P*i+g,S.z=R*O,u.push(S.x,S.y,S.z),v.set(N,b,O).normalize(),d.push(v.x,v.y,v.z),f.push(A,1-P),F.push(p++)}x.push(F)}for(let T=0;T<s;T++)for(let F=0;F<r;F++){let P=x[F][T],R=x[F+1][T],U=x[F+1][T+1],A=x[F][T+1];(e>0||F!==0)&&(h.push(P,R,A),M+=3),(t>0||F!==r-1)&&(h.push(R,U,A),M+=3)}l.addGroup(m,M,0),m+=M}function y(v){let S=p,M=new ae,b=new B,T=0,F=v===!0?e:t,P=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,g*P,0),d.push(0,P,0),f.push(.5,.5),p++;let R=p;for(let U=0;U<=s;U++){let L=U/s*c+o,N=Math.cos(L),O=Math.sin(L);b.x=F*O,b.y=g*P,b.z=F*N,u.push(b.x,b.y,b.z),d.push(0,P,0),M.x=N*.5+.5,M.y=O*.5*P+.5,f.push(M.x,M.y),p++}for(let U=0;U<s;U++){let A=S+U,L=R+U;v===!0?h.push(L,L+1,A):h.push(L+1,L,A),T+=3}l.addGroup(m,T,v===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new ae:new B);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new B,s=[],r=[],a=[],o=new B,c=new Ye;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(rt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(rt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},kr=class extends Xn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new ae){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$c=class extends kr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nd(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var yp=new B,Mp=new B,au=new nd,ou=new nd,cu=new nd,Qc=class extends Xn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Mp.subVectors(s[0],s[1]).add(s[0]),l=Mp);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(yp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=yp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),au.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,x,g),ou.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,x,g),cu.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,x,g)}else this.curveType==="catmullrom"&&(au.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ou.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),cu.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(au.calc(c),ou.calc(c),cu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sp(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function xb(n,e){let t=1-n;return t*t*e}function _b(n,e){return 2*(1-n)*n*e}function vb(n,e){return n*n*e}function Ba(n,e,t,i){return xb(n,e)+_b(n,t)+vb(n,i)}function yb(n,e){let t=1-n;return t*t*t*e}function Mb(n,e){let t=1-n;return 3*t*t*n*e}function Sb(n,e){return 3*(1-n)*n*n*e}function Tb(n,e){return n*n*n*e}function za(n,e,t,i,s){return yb(n,e)+Mb(n,t)+Sb(n,i)+Tb(n,s)}var eo=class extends Xn{constructor(e=new ae,t=new ae,i=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(za(e,s.x,r.x,a.x,o.x),za(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},el=class extends Xn{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(za(e,s.x,r.x,a.x,o.x),za(e,s.y,r.y,a.y,o.y),za(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},to=class extends Xn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends Xn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends Xn{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ba(e,s.x,r.x,a.x),Ba(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends Xn{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ba(e,s.x,r.x,a.x),Ba(e,s.y,r.y,a.y),Ba(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},io=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Sp(o,c.x,l.x,h.x,u.x),Sp(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},bu=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:Qc,CubicBezierCurve:eo,CubicBezierCurve3:el,EllipseCurve:kr,LineCurve:to,LineCurve3:tl,QuadraticBezierCurve:no,QuadraticBezierCurve3:nl,SplineCurve:io}),il=class extends Xn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bu[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new bu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},so=class extends il{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new to(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new no(this.currentPoint.clone(),new ae(e,t),new ae(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new eo(this.currentPoint.clone(),new ae(e,t),new ae(i,s),new ae(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new io(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new kr(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ji=class extends so{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new so().fromJSON(s))}return this}};function wb(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=vm(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Pb(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let h=o,u=c;for(let d=t;d<s;d+=t){let f=n[d],p=n[d+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>u&&(u=p)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return ro(r,a,t,o,c,l,0),a}function vm(n,e,t,i,s){let r;if(s===Gb(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Tp(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Tp(a/i|0,n[a],n[a+1],r);return r&&Or(r,r.next)&&(oo(r),r=r.next),r}function zs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Or(t,t.next)||qt(t.prev,t,t.next)===0)){if(oo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ro(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Fb(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Eb(n,i,s,r):Ab(n)){e.push(c.i,n.i,l.i),oo(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Rb(zs(n),e),ro(n,e,t,i,s,r,2)):a===2&&Cb(n,e,t,i,s,r):ro(zs(n),e,t,i,s,r,1);break}}}function Ab(n){let e=n.prev,t=n,i=n.next;if(qt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(s,r,a),u=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Fa(s,o,r,c,a,l,p.x,p.y)&&qt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Eb(n,e,t,i){let s=n.prev,r=n,a=n.next;if(qt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(h,u,d),x=Math.max(o,c,l),g=Math.max(h,u,d),m=xu(f,p,e,t,i),_=xu(x,g,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=m&&v&&v.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Fa(o,h,c,u,l,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Fa(o,h,c,u,l,d,v.x,v.y)&&qt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=g&&y!==s&&y!==a&&Fa(o,h,c,u,l,d,y.x,y.y)&&qt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Fa(o,h,c,u,l,d,v.x,v.y)&&qt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Rb(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Or(i,s)&&Mm(i,t,t.next,s)&&ao(i,s)&&ao(s,i)&&(e.push(i.i,t.i,s.i),oo(t),oo(t.next),t=n=s),t=t.next}while(t!==n);return zs(t)}function Cb(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ob(a,o)){let c=Sm(a,o);a=zs(a,a.next),c=zs(c,c.next),ro(a,e,t,i,s,r,0),ro(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Pb(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=vm(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(kb(l))}s.sort(Ib);for(let r=0;r<s.length;r++)t=Lb(s[r],t);return t}function Ib(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Lb(n,e){let t=Nb(n,e);if(!t)return e;let i=Sm(t,n);return zs(i,i.next),zs(t,t.next)}function Nb(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Or(n,t))return t;do{if(Or(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&ym(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let u=Math.abs(s-t.y)/(i-t.x);ao(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Db(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Db(n,e){return qt(n.prev,n,e.prev)<0&&qt(e.next,n,n.next)<0}function Fb(n,e,t,i){let s=n;do s.z===0&&(s.z=xu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Ub(s)}function Ub(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function xu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function kb(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ym(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Fa(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&ym(n,e,t,i,s,r,a,o)}function Ob(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Bb(n,e)&&(ao(n,e)&&ao(e,n)&&zb(n,e)&&(qt(n.prev,n,e.prev)||qt(n,e.prev,e))||Or(n,e)&&qt(n.prev,n,n.next)>0&&qt(e.prev,e,e.next)>0)}function qt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Or(n,e){return n.x===e.x&&n.y===e.y}function Mm(n,e,t,i){let s=Nc(qt(n,e,t)),r=Nc(qt(n,e,i)),a=Nc(qt(t,i,n)),o=Nc(qt(t,i,e));return!!(s!==r&&a!==o||s===0&&Lc(n,t,e)||r===0&&Lc(n,i,e)||a===0&&Lc(t,n,i)||o===0&&Lc(t,e,i))}function Lc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Nc(n){return n>0?1:n<0?-1:0}function Bb(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Mm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ao(n,e){return qt(n.prev,n,n.next)<0?qt(n,e,n.next)>=0&&qt(n,n.prev,e)>=0:qt(n,e,n.prev)<0||qt(n,n.next,e)<0}function zb(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Sm(n,e){let t=_u(n.i,n.x,n.y),i=_u(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Tp(n,e,t,i){let s=_u(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _u(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Gb(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var vu=class{static triangulate(e,t,i=2){return wb(e,t,i)}},Mi=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];wp(e),Ap(i,e);let a=e.length;t.forEach(wp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Ap(i,t[c]);let o=vu.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function wp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ap(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Br=class n extends Rt{constructor(e=new Ji([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Hb,y,v=!1,S,M,b,T;if(m){y=m.getSpacedPoints(h),v=!0,d=!1;let se=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,se),M=new B,b=new B,T=new B}d||(g=0,f=0,p=0,x=0);let F=o.extractPoints(l),P=F.shape,R=F.holes;!Mi.isClockWise(P)&&(P=P.reverse());for(let se=0,me=R.length;se<me;se++){let de=R[se];Mi.isClockWise(de)&&(R[se]=de.reverse())}function A(se){let de=10000000000000001e-36,Le=se[0];for(let ve=1;ve<=se.length;ve++){let nt=ve%se.length,Ve=se[nt],mt=Ve.x-Le.x,xt=Ve.y-Le.y,St=mt*mt+xt*xt,G=Math.max(Math.abs(Ve.x),Math.abs(Ve.y),Math.abs(Le.x),Math.abs(Le.y)),tn=de*G*G;if(St<=tn){se.splice(nt,1),ve--;continue}Le=Ve}}A(P),R.forEach(A);let L=R.length,N=P;for(let se=0;se<L;se++){let me=R[se];P=P.concat(me)}function O(se,me,de){return me||Xe("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(me,de)}let D=P.length;function W(se,me,de){let Le,ve,nt,Ve=se.x-me.x,mt=se.y-me.y,xt=de.x-se.x,St=de.y-se.y,G=Ve*Ve+mt*mt,tn=Ve*St-mt*xt;if(Math.abs(tn)>Number.EPSILON){let gt=Math.sqrt(G),Lt=Math.sqrt(xt*xt+St*St),fe=me.x-mt/gt,jt=me.y+Ve/gt,je=de.x-St/Lt,$e=de.y+xt/Lt,C=((je-fe)*St-($e-jt)*xt)/(Ve*St-mt*xt);Le=fe+Ve*C-se.x,ve=jt+mt*C-se.y;let w=Le*Le+ve*ve;if(w<=2)return new ae(Le,ve);nt=Math.sqrt(w/2)}else{let gt=!1;Ve>Number.EPSILON?xt>Number.EPSILON&&(gt=!0):Ve<-Number.EPSILON?xt<-Number.EPSILON&&(gt=!0):Math.sign(mt)===Math.sign(St)&&(gt=!0),gt?(Le=-mt,ve=Ve,nt=Math.sqrt(G)):(Le=Ve,ve=mt,nt=Math.sqrt(G/2))}return new ae(Le/nt,ve/nt)}let V=[];for(let se=0,me=N.length,de=me-1,Le=se+1;se<me;se++,de++,Le++)de===me&&(de=0),Le===me&&(Le=0),V[se]=W(N[se],N[de],N[Le]);let J=[],ie,he=V.concat();for(let se=0,me=L;se<me;se++){let de=R[se];ie=[];for(let Le=0,ve=de.length,nt=ve-1,Ve=Le+1;Le<ve;Le++,nt++,Ve++)nt===ve&&(nt=0),Ve===ve&&(Ve=0),ie[Le]=W(de[Le],de[nt],de[Ve]);J.push(ie),he=he.concat(ie)}let Pe;if(g===0)Pe=Mi.triangulateShape(N,R);else{let se=[],me=[];for(let de=0;de<g;de++){let Le=de/g,ve=f*Math.cos(Le*Math.PI/2),nt=p*Math.sin(Le*Math.PI/2)+x;for(let Ve=0,mt=N.length;Ve<mt;Ve++){let xt=O(N[Ve],V[Ve],nt);qe(xt.x,xt.y,-ve),Le===0&&se.push(xt)}for(let Ve=0,mt=L;Ve<mt;Ve++){let xt=R[Ve];ie=J[Ve];let St=[];for(let G=0,tn=xt.length;G<tn;G++){let gt=O(xt[G],ie[G],nt);qe(gt.x,gt.y,-ve),Le===0&&St.push(gt)}Le===0&&me.push(St)}}Pe=Mi.triangulateShape(se,me)}let Z=Pe.length,ye=p+x;for(let se=0;se<D;se++){let me=d?O(P[se],he[se],ye):P[se];v?(b.copy(S.normals[0]).multiplyScalar(me.x),M.copy(S.binormals[0]).multiplyScalar(me.y),T.copy(y[0]).add(b).add(M),qe(T.x,T.y,T.z)):qe(me.x,me.y,0)}for(let se=1;se<=h;se++)for(let me=0;me<D;me++){let de=d?O(P[me],he[me],ye):P[me];v?(b.copy(S.normals[se]).multiplyScalar(de.x),M.copy(S.binormals[se]).multiplyScalar(de.y),T.copy(y[se]).add(b).add(M),qe(T.x,T.y,T.z)):qe(de.x,de.y,u/h*se)}for(let se=g-1;se>=0;se--){let me=se/g,de=f*Math.cos(me*Math.PI/2),Le=p*Math.sin(me*Math.PI/2)+x;for(let ve=0,nt=N.length;ve<nt;ve++){let Ve=O(N[ve],V[ve],Le);qe(Ve.x,Ve.y,u+de)}for(let ve=0,nt=R.length;ve<nt;ve++){let Ve=R[ve];ie=J[ve];for(let mt=0,xt=Ve.length;mt<xt;mt++){let St=O(Ve[mt],ie[mt],Le);v?qe(St.x,St.y+y[h-1].y,y[h-1].x+de):qe(St.x,St.y,u+de)}}}Ce(),He();function Ce(){let se=s.length/3;if(d){let me=0,de=D*me;for(let Le=0;Le<Z;Le++){let ve=Pe[Le];Gt(ve[2]+de,ve[1]+de,ve[0]+de)}me=h+g*2,de=D*me;for(let Le=0;Le<Z;Le++){let ve=Pe[Le];Gt(ve[0]+de,ve[1]+de,ve[2]+de)}}else{for(let me=0;me<Z;me++){let de=Pe[me];Gt(de[2],de[1],de[0])}for(let me=0;me<Z;me++){let de=Pe[me];Gt(de[0]+D*h,de[1]+D*h,de[2]+D*h)}}i.addGroup(se,s.length/3-se,0)}function He(){let se=s.length/3,me=0;Te(N,me),me+=N.length;for(let de=0,Le=R.length;de<Le;de++){let ve=R[de];Te(ve,me),me+=ve.length}i.addGroup(se,s.length/3-se,1)}function Te(se,me){let de=se.length;for(;--de>=0;){let Le=de,ve=de-1;ve<0&&(ve=se.length-1);for(let nt=0,Ve=h+g*2;nt<Ve;nt++){let mt=D*nt,xt=D*(nt+1),St=me+Le+mt,G=me+ve+mt,tn=me+ve+xt,gt=me+Le+xt;Ke(St,G,tn,gt)}}}function qe(se,me,de){c.push(se),c.push(me),c.push(de)}function Gt(se,me,de){ut(se),ut(me),ut(de);let Le=s.length/3,ve=_.generateTopUV(i,s,Le-3,Le-2,Le-1);vt(ve[0]),vt(ve[1]),vt(ve[2])}function Ke(se,me,de,Le){ut(se),ut(me),ut(Le),ut(me),ut(de),ut(Le);let ve=s.length/3,nt=_.generateSideWallUV(i,s,ve-6,ve-3,ve-2,ve-1);vt(nt[0]),vt(nt[1]),vt(nt[3]),vt(nt[1]),vt(nt[2]),vt(nt[3])}function ut(se){s.push(c[se*3+0]),s.push(c[se*3+1]),s.push(c[se*3+2])}function vt(se){r.push(se.x),r.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Vb(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new bu[s.type]().fromJSON(s)),new n(i,e.options)}},Hb={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new ae(r,a),new ae(o,c),new ae(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ae(a,1-c),new ae(l,1-u),new ae(d,1-p),new ae(x,1-m)]:[new ae(o,1-c),new ae(h,1-u),new ae(f,1-p),new ae(g,1-m)]}};function Vb(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var co=class n extends Rt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=rt(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,u=new B,d=new ae,f=new B,p=new B,x=new B,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=t;_++){let y=i+_*h*s,v=Math.sin(y),S=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*v,u.y=e[M].y,u.z=e[M].x*S,a.push(u.x,u.y,u.z),d.x=_/t,d.y=M/(e.length-1),o.push(d.x,d.y);let b=c[3*M+0]*v,T=c[3*M+1],F=c[3*M+0]*S;l.push(b,T,F)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,S=v,M=v+e.length,b=v+e.length+1,T=v+1;r.push(S,M,T),r.push(b,T,M)}this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("uv",new et(o,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Zi=class n extends Rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],p=[],x=[],g=[];for(let m=0;m<h;m++){let _=m*d-a;for(let y=0;y<l;y++){let v=y*u-r;p.push(v,-_,0),x.push(0,0,1),g.push(y/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let y=_+l*m,v=_+l*(m+1),S=_+1+l*(m+1),M=_+1+l*m;f.push(y,v,M),f.push(v,S,M)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var lo=class n extends Rt{constructor(e=new Ji([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(a,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;Mi.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=p.length;g<m;g++){let _=p[g];Mi.isClockWise(_)===!0&&(p[g]=_.reverse())}let x=Mi.triangulateShape(f,p);for(let g=0,m=p.length;g<m;g++){let _=p[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,m=x.length;g<m;g++){let _=x[g],y=_[0]+u,v=_[1]+u,S=_[2]+u;i.push(y,v,S),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Wb(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function Wb(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var ho=class n extends Rt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new B,d=new B,f=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let _=[],y=m/i,v=a+y*o,S=e*Math.cos(v),M=Math.sqrt(e*e-S*S),b=0;m===0&&a===0?b=.5/t:m===i&&c===Math.PI&&(b=-.5/t);for(let T=0;T<=t;T++){let F=T/t,P=s+F*r;u.x=-M*Math.cos(P),u.y=S,u.z=M*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(F+b,1-y),_.push(l++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<t;_++){let y=h[m][_+1],v=h[m][_],S=h[m+1][_],M=h[m+1][_+1];(m!==0||a>0)&&f.push(y,v,M),(m!==i-1||c<Math.PI)&&f.push(v,S,M)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(x,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Xs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Ep(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ep(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Mn(n){let e={};for(let t=0;t<n.length;t++){let i=Xs(n[t]);for(let s in i)e[s]=i[s]}return e}function Ep(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qb(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function id(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Tm={clone:Xs,merge:Mn},Xb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends In{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xb,this.fragmentShader=Kb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xs(e.uniforms),this.uniformsGroups=qb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(s.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Qe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ye().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sl=class extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ct=class extends In{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ql,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fn=class extends Ct{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return rt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Yn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var rl=class extends In{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},al=class extends In{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ps(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ua(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function jb(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Rp(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function Yb(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push(...a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Ri=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ol=class extends Ri{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fu,endingEnd:fu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pu:r=e,o=2*t-i;break;case mu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case pu:a=e,c=2*i-t;break;case mu:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-t)/(s-t),x=p*p,g=x*p,m=-d*g+2*d*x-d*p,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*p+1,y=(-1-f)*g+(1.5+f)*x+.5*p,v=f*g-f*x;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+_*a[l+S]+y*a[c+S]+v*a[u+S];return r}},cl=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},ll=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},hl=class extends Ri{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-t)/(s-t),x=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[l+p],g=a[c+p],m=f*d+p*2,_=u[m],y=u[m+1],v=e*d+p*2,S=h[v],M=h[v+1],b=Zb(i,t,_,S,s);r[p]=wm(b,x,y,M,g)}return r}};function wm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Jb(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Zb(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=wm(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Jb(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var kn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ps(t,this.TimeBufferType),this.values=ps(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ps(e.times,Array),values:ps(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ua(e.settings)&&(i.settings={inTangents:ps(e.settings.inTangents,Array),outTangents:ps(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ol(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ns:t=this.InterpolantFactoryMethodDiscrete;break;case Ds:t=this.InterpolantFactoryMethodLinear;break;case kc:t=this.InterpolantFactoryMethodSmooth;break;case du:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ns;case this.InterpolantFactoryMethodLinear:return Ds;case this.InterpolantFactoryMethodSmooth:return kc;case this.InterpolantFactoryMethodBezier:return du}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ua(this.settings)&&(Cp(this.settings.inTangents,e),Cp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ua(this.settings)&&(Pp(this.settings.inTangents,e),Pp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Xe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Xe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&F0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===kc,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Cp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Pp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Ds;var $i=class extends kn{constructor(e,t,i){super(e,t,i)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ns;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};uo.prototype.ValueTypeName="color";var Qi=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};Qi.prototype.ValueTypeName="number";var ul=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Pn.slerpFlat(r,0,a,l-o,a,l,c);return r}},es=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ul(this.times,this.values,this.getValueSize(),e)}};es.prototype.ValueTypeName="quaternion";es.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends kn{constructor(e,t,i){super(e,t,i)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ns;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends kn{constructor(e,t,i,s){super(e,t,i,s)}};_s.prototype.ValueTypeName="vector";var fo=class{constructor(e="",t=-1,i=[],s=rm){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Qb(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=i.length;r!==a;++r)t.push(kn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=jb(c);c=Rp(c,1,h),l=Rp(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Qi(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $b(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Qi;case"vector":case"vector2":case"vector3":case"vector4":return _s;case"color":return uo;case"quaternion":return es;case"bool":case"boolean":return $i;case"string":return ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Qb(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$b(n.type);if(n.times===void 0){let i=[],s=[];Yb(n.keys,i,s,"value"),n.times=i,n.values=s}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Ua(n.settings)&&(t.settings={inTangents:ps(n.settings.inTangents,Float32Array),outTangents:ps(n.settings.outTangents,Float32Array)}),t}var Si={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Ip(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Ip(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Ip(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var dl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Am=new dl,Ci=class{constructor(e){this.manager=e!==void 0?e:Am,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ci.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wi={},yu=class extends Error{constructor(e,t){super(e),this.response=t}},zr=class extends Ci{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Si.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Wi[e]!==void 0){Wi[e].push({onLoad:t,onProgress:i,onError:s});return}Wi[e]=[],Wi[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Wi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,g=new ReadableStream({start(m){_();function _(){u.read().then(({done:y,value:v})=>{if(y)m.close();else{x+=v.byteLength;let S=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let M=0,b=h.length;M<b;M++){let T=h[M];T.onProgress&&T.onProgress(S)}m.enqueue(v),_()}},y=>{m.error(y)})}}});return new Response(g)}else throw new yu(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Si.add(`file:${e}`,l);let h=Wi[e];delete Wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{let h=Wi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Wi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var br=new WeakMap,fl=class extends Ci{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Si.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=br.get(a);u===void 0&&(u=[],br.set(a,u)),u.push({onLoad:t,onError:s})}return a}let o=Tr("img");function c(){h(),t&&t(this);let u=br.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}br.delete(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),Si.remove(`image:${e}`);let d=br.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}br.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Si.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Gs=class extends Ci{constructor(e){super(e)}load(e,t,i,s){let r=new an,a=new fl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Gr=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var lu=new Ye,Lp=new B,Np=new B,Hr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=yn,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Lp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lp),Np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Np),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(lu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Sr||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(lu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dc=new B,Fc=new Pn,yi=new B,po=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Dc,Fc,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Fc,yi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Dc,Fc,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Dc,Fc,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new B,Dp=new ae,Fp=new ae,Qt=class extends po{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fs.x,fs.y).multiplyScalar(-e/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-e/fs.z)}getViewSize(e,t){return this.getViewBounds(e,Dp,Fp),t.subVectors(Fp,Dp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ka*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mu=class extends Hr{constructor(){super(new Qt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Fs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},mo=class extends Gr{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Mu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Su=class extends Hr{constructor(){super(new Qt(90,1,.5,500)),this.isPointLightShadow=!0}},go=class extends Gr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ns=class extends po{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tu=class extends Hr{constructor(){super(new ns(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vs=class extends Gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Tu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var is=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Vr=class extends Rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var hu=new WeakMap,bo=class extends Ci{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Si.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{hu.has(a)===!0?(s&&s(hu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Si.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),hu.set(c,l),Si.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Si.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var xr=-90,_r=1,Wr=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qt(xr,_r,e,t);s.layers=this.layers,this.add(s);let r=new Qt(xr,_r,e,t);r.layers=this.layers,this.add(r);let a=new Qt(xr,_r,e,t);a.layers=this.layers,this.add(a);let o=new Qt(xr,_r,e,t);o.layers=this.layers,this.add(o);let c=new Qt(xr,_r,e,t);c.layers=this.layers,this.add(c);let l=new Qt(xr,_r,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===jn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},pl=class extends Qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var sd="\\[\\]\\.:\\/",ex=new RegExp("["+sd+"]","g"),rd="[^"+sd+"]",tx="[^"+sd.replace("\\.","")+"]",nx=/((?:WC+[\/:])*)/.source.replace("WC",rd),ix=/(WCOD+)?/.source.replace("WCOD",tx),sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rd),rx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rd),ax=new RegExp("^"+nx+ix+sx+rx+"$"),ox=["material","materials","bones","map"],Uc=["__proto__","constructor","prototype"],wu=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ex,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ox.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Uc.includes(i)||Uc.includes(t.objectIndex)||Uc.includes(s)||Uc.includes(r)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=wu;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z1=new Float32Array(1);var Up=new Ye,xo=class{constructor(e,t,i=0,s=1/0){this.ray=new gs(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new Er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Up.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Up),this}intersectObject(e,t=!0,i=[]){return Au(e,this,i,t),i.sort(kp),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Au(e[s],this,i,t);return i.sort(kp),i}};function kp(n,e){return n.distance-e.distance}function Au(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Au(r[a],e,t,!0)}}var ud=class ud{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};ud.prototype.isMatrix2=!0;var Eu=ud;var qi=cx();function cx(){let n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(i[c]=0,i[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(i[c]=1024>>-l-14,i[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(i[c]=l+15<<10,i[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(i[c]=31744,i[c|256]=64512,s[c]=24,s[c|256]=24):(i[c]=31744,i[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function lx(n){Math.abs(n)>65504&&Ge("DataUtils.toHalfFloat(): Value out of range."),n=rt(n,-65504,65504),qi.floatView[0]=n;let e=qi.uint32View[0],t=e>>23&511;return qi.baseTable[t]+((e&8388607)>>qi.shiftTable[t])}function hx(n){let e=n>>10;return qi.uint32View[0]=qi.mantissaTable[qi.offsetTable[e]+(n&1023)]+qi.exponentTable[e],qi.floatView[0]}var _o=class{static toHalfFloat(e){return lx(e)}static fromHalfFloat(e){return hx(e)}};function ad(n,e,t,i){let s=ux(i);switch(t){case qu:return n*e;case Yr:return n*e/s.components*s.byteLength;case vl:return n*e/s.components*s.byteLength;case Ni:return n*e*2/s.components*s.byteLength;case yl:return n*e*2/s.components*s.byteLength;case Xu:return n*e*3/s.components*s.byteLength;case Bn:return n*e*4/s.components*s.byteLength;case Ml:return n*e*4/s.components*s.byteLength;case Eo:case Ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Co:case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Al:return Math.max(n,16)*Math.max(e,8)/4;case Sl:case wl:return Math.max(n,8)*Math.max(e,8)/2;case El:case Rl:case Pl:case Il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Io:case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case kl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Kl:case jl:case Yl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jl:case Zl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lo:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ux(n){switch(n){case yn:case Gu:return{byteLength:1,components:1};case jr:case Hu:case On:return{byteLength:2,components:1};case xl:case _l:return{byteLength:2,components:4};case ui:case bl:case mn:return{byteLength:4,components:1};case Vu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function fx(n){let e=new WeakMap;function t(c,l){let h=c.array,u=c.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,h,u),c.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function i(c,l,h){let u=l.array,d=l.updateRanges;if(n.bindBuffer(h,c),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],g=d[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let g=d[p];n.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let u=e.get(c);(!u||u.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var px=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mx=`#ifdef USE_ALPHAHASH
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
#endif`,gx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mx=`#ifdef USE_BATCHING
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
#endif`,Sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ex=`#ifdef USE_IRIDESCENCE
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
#endif`,Rx=`#ifdef USE_BUMPMAP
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
#endif`,Cx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Px=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ux=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kx=`#define PI 3.141592653589793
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
} // validated`,Ox=`vec3 transformedNormal = objectNormal;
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
#endif`,Bx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,r_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,c_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,u_=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,d_=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,f_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,g_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,b_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S_=`#if defined( USE_POINTS_UV )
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
#endif`,T_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E_=`#if defined( USE_MORPHCOLORS )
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
#endif`,R_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C_=`#ifdef USE_MORPHTARGETS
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
#endif`,P_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U_=`#ifdef USE_NORMALMAP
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
#endif`,k_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$_=`float getShadowMask() {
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
}`,Q_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ev=`#ifdef USE_SKINNING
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
#endif`,tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nv=`#ifdef USE_SKINNING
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
#endif`,iv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,av=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#ifdef USE_TRANSMISSION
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pv=`uniform sampler2D t2D;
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
}`,mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_v=`#include <common>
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
}`,vv=`#if DEPTH_PACKING == 3200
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
}`,yv=`#define DISTANCE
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
}`,Mv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`uniform float scale;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Ev=`#include <common>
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
}`,Rv=`uniform vec3 diffuse;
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
}`,Cv=`#define LAMBERT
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
}`,Pv=`#define LAMBERT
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
}`,Iv=`#define MATCAP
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
}`,Lv=`#define MATCAP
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
}`,Nv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Fv=`#define PHONG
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
}`,Uv=`#define PHONG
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
}`,kv=`#define STANDARD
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
}`,Ov=`#define STANDARD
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
}`,Bv=`#define TOON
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
}`,zv=`#define TOON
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
}`,Gv=`uniform float size;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Vv=`#include <common>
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
}`,Wv=`uniform vec3 color;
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
}`,qv=`uniform float rotation;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:px,alphahash_pars_fragment:mx,alphamap_fragment:gx,alphamap_pars_fragment:bx,alphatest_fragment:xx,alphatest_pars_fragment:_x,aomap_fragment:vx,aomap_pars_fragment:yx,batching_pars_vertex:Mx,batching_vertex:Sx,begin_vertex:Tx,beginnormal_vertex:wx,bsdfs:Ax,iridescence_fragment:Ex,bumpmap_pars_fragment:Rx,clipping_planes_fragment:Cx,clipping_planes_pars_fragment:Px,clipping_planes_pars_vertex:Ix,clipping_planes_vertex:Lx,color_fragment:Nx,color_pars_fragment:Dx,color_pars_vertex:Fx,color_vertex:Ux,common:kx,defaultnormal_vertex:Ox,displacementmap_pars_vertex:Bx,displacementmap_vertex:zx,emissivemap_fragment:Gx,emissivemap_pars_fragment:Hx,colorspace_fragment:Vx,colorspace_pars_fragment:Wx,envmap_fragment:qx,envmap_common_pars_fragment:Xx,envmap_pars_fragment:Kx,envmap_pars_vertex:jx,envmap_physical_pars_fragment:r_,envmap_vertex:Yx,fog_vertex:Jx,fog_pars_vertex:Zx,fog_fragment:$x,fog_pars_fragment:Qx,gradientmap_pars_fragment:e_,lightmap_pars_fragment:t_,lights_lambert_fragment:n_,lights_lambert_pars_fragment:i_,lights_pars_begin:s_,lights_toon_fragment:a_,lights_toon_pars_fragment:o_,lights_phong_fragment:c_,lights_phong_pars_fragment:l_,lights_physical_fragment:h_,lights_physical_pars_fragment:u_,lights_fragment_begin:d_,lights_fragment_maps:f_,lights_fragment_end:p_,lightprobes_pars_fragment:m_,logdepthbuf_fragment:g_,logdepthbuf_pars_fragment:b_,logdepthbuf_pars_vertex:x_,logdepthbuf_vertex:__,map_fragment:v_,map_pars_fragment:y_,map_particle_fragment:M_,map_particle_pars_fragment:S_,metalnessmap_fragment:T_,metalnessmap_pars_fragment:w_,morphinstance_vertex:A_,morphcolor_vertex:E_,morphnormal_vertex:R_,morphtarget_pars_vertex:C_,morphtarget_vertex:P_,normal_fragment_begin:I_,normal_fragment_maps:L_,normal_pars_fragment:N_,normal_pars_vertex:D_,normal_vertex:F_,normalmap_pars_fragment:U_,clearcoat_normal_fragment_begin:k_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:z_,opaque_fragment:G_,packing:H_,premultiplied_alpha_fragment:V_,project_vertex:W_,dithering_fragment:q_,dithering_pars_fragment:X_,roughnessmap_fragment:K_,roughnessmap_pars_fragment:j_,shadowmap_pars_fragment:Y_,shadowmap_pars_vertex:J_,shadowmap_vertex:Z_,shadowmask_pars_fragment:$_,skinbase_vertex:Q_,skinning_pars_vertex:ev,skinning_vertex:tv,skinnormal_vertex:nv,specularmap_fragment:iv,specularmap_pars_fragment:sv,tonemapping_fragment:rv,tonemapping_pars_fragment:av,transmission_fragment:ov,transmission_pars_fragment:cv,uv_pars_fragment:lv,uv_pars_vertex:hv,uv_vertex:uv,worldpos_vertex:dv,background_vert:fv,background_frag:pv,backgroundCube_vert:mv,backgroundCube_frag:gv,cube_vert:bv,cube_frag:xv,depth_vert:_v,depth_frag:vv,distance_vert:yv,distance_frag:Mv,equirect_vert:Sv,equirect_frag:Tv,linedashed_vert:wv,linedashed_frag:Av,meshbasic_vert:Ev,meshbasic_frag:Rv,meshlambert_vert:Cv,meshlambert_frag:Pv,meshmatcap_vert:Iv,meshmatcap_frag:Lv,meshnormal_vert:Nv,meshnormal_frag:Dv,meshphong_vert:Fv,meshphong_frag:Uv,meshphysical_vert:kv,meshphysical_frag:Ov,meshtoon_vert:Bv,meshtoon_frag:zv,points_vert:Gv,points_frag:Hv,shadow_vert:Vv,shadow_frag:Wv,sprite_vert:qv,sprite_frag:Xv},ko=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Za(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xs(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:Xs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Vs});r.uniforms.tEquirect.value=t;let a=new at(s,r),o=t.minFilter;return t.minFilter===Zn&&(t.minFilter=Vt),new Wr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},sh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wr(1,10,null),this._boxMesh=new at(new xs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===rs||e.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Em(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Em(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rh(n,e,t){return new ko(n,{minFilter:Zn,generateMipmaps:e,type:On,colorSpace:Cn,depthBuffer:t})}function Qr(n,e,t){return new cn({name:n,uniforms:e,vertexShader:it.cube_vert,fragmentShader:t,side:pn,blending:Vs,depthTest:!1,depthWrite:!1})}function Em(n){return Qr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rm(n){return Qr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kv=256,Cm=256,jv=512,pd=class{constructor(e){this._cubeMapGenerator=new sh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Do(6/r),16),Kv),o=Math.min(2*a,Cm),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=rh(a,!1,!1),i.texture.minFilter=Vt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Yv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===rs||e.mapping===ys?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Do(s),Cm),jv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Yv(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ee={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Fi={basic:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Mn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Mn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new De(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Mn([Ee.points,Ee.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Mn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Mn([Ee.common,Ee.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Mn([Ee.sprite,Ee.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:Mn([Ee.common,Ee.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:Mn([Ee.lights,Ee.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Fi.physical={uniforms:Mn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var nh={r:0,b:0,g:0},Jv=new Ye,Ym=new Qe;Ym.set(-1,0,0,0,1,0,0,0,1);function Zv(n,e,t,i,s,r){let a=new De(0),o=s===!0?0:1,c,l,h=null,u=0,d=null,f=new WeakMap,p=null;function x(S){let M=S.isScene===!0?S.background:null;if(M&&M.isTexture){let b=M.mapping;(b===rs||b===ys||b===Ws||b===wo)&&S.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(S):M=e.get(M)}return M}function g(S){let M=S.background,b=f.get(S);b===void 0&&(b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},f.set(S,b));let T=S.backgroundBlurriness;if(b.texture!==M||b.version!==M.pmremVersion||b.blurriness!==T){let F=M.image;if(!(F&&(M.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;p===null&&(p=new pd(n)),b.renderTarget=p.fromTexture(M,T,b.renderTarget),b.texture!==M&&(b.texture!==null&&b.texture.removeEventListener("dispose",b.onTextureDispose),M.addEventListener("dispose",b.onTextureDispose),b.texture=M),b.version=M.pmremVersion,b.blurriness=T}return b.renderTarget.texture}function m(S){let M=!1,b=x(S);b===null?y(a,o):b&&b.isColor&&(y(b,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(S,M){let b=x(M);b&&b.isCubeTexture?(l===void 0&&(l=new at(new xs(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:Xs(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,F,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=b,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(M.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ym),l.material.toneMapped=dt.getTransfer(b.colorSpace)!==At,(h!==b||u!==b.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new at(new Zi(2,2),new cn({name:"BackgroundMaterial",uniforms:Xs(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:Pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=dt.getTransfer(b.colorSpace)!==At,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=b,u=b.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function y(S,M){S.getRGB(nh,id(n)),t.buffers.color.setClear(nh.r,nh.g,nh.b,M,r)}function v(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,M=1){a.set(S),o=M,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,y(a,o)},render:m,addToRenderList:_,dispose:v}}function $v(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(R,U,A,L,N){let O=!1,D=u(R,L,A,U);r!==D&&(r=D,l(r.object)),O=f(R,L,A,N),O&&p(R,L,A,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(R,U,A,L),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return n.createVertexArray()}function l(R){return n.bindVertexArray(R)}function h(R){return n.deleteVertexArray(R)}function u(R,U,A,L){let N=L.wireframe===!0,O=i[U.id];O===void 0&&(O={},i[U.id]=O);let D=R.isInstancedMesh===!0?R.id:0,W=O[D];W===void 0&&(W={},O[D]=W);let V=W[A.id];V===void 0&&(V={},W[A.id]=V);let J=V[N];return J===void 0&&(J=d(c()),V[N]=J),J}function d(R){let U=[],A=[],L=[];for(let N=0;N<t;N++)U[N]=0,A[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:A,attributeDivisors:L,object:R,attributes:{},index:null}}function f(R,U,A,L){let N=r.attributes,O=U.attributes,D=0,W=A.getAttributes();for(let V in W)if(W[V].location>=0){let ie=N[V],he=O[V];if(he===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(he=R.instanceColor)),ie===void 0||ie.attribute!==he||he&&ie.data!==he.data)return!0;D++}return r.attributesNum!==D||r.index!==L}function p(R,U,A,L){let N={},O=U.attributes,D=0,W=A.getAttributes();for(let V in W)if(W[V].location>=0){let ie=O[V];ie===void 0&&(V==="instanceMatrix"&&R.instanceMatrix&&(ie=R.instanceMatrix),V==="instanceColor"&&R.instanceColor&&(ie=R.instanceColor));let he={};he.attribute=ie,ie&&ie.data&&(he.data=ie.data),N[V]=he,D++}r.attributes=N,r.attributesNum=D,r.index=L}function x(){let R=r.newAttributes;for(let U=0,A=R.length;U<A;U++)R[U]=0}function g(R){m(R,0)}function m(R,U){let A=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;A[R]=1,L[R]===0&&(n.enableVertexAttribArray(R),L[R]=1),N[R]!==U&&(n.vertexAttribDivisor(R,U),N[R]=U)}function _(){let R=r.newAttributes,U=r.enabledAttributes;for(let A=0,L=U.length;A<L;A++)U[A]!==R[A]&&(n.disableVertexAttribArray(A),U[A]=0)}function y(R,U,A,L,N,O,D){D===!0?n.vertexAttribIPointer(R,U,A,N,O):n.vertexAttribPointer(R,U,A,L,N,O)}function v(R,U,A,L){x();let N=L.attributes,O=A.getAttributes(),D=U.defaultAttributeValues;for(let W in O){let V=O[W];if(V.location>=0){let J=N[W];if(J===void 0&&(W==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),W==="instanceColor"&&R.instanceColor&&(J=R.instanceColor)),J!==void 0){let ie=J.normalized,he=J.itemSize,Pe=e.get(J);if(Pe===void 0)continue;let Z=Pe.buffer,ye=Pe.type,Ce=Pe.bytesPerElement,He=ye===n.INT||ye===n.UNSIGNED_INT||J.gpuType===bl;if(J.isInterleavedBufferAttribute){let Te=J.data,qe=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,Gt=J.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let Ke=0;Ke<V.locationSize;Ke++)m(V.location+Ke,Te.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let Ke=0;Ke<V.locationSize;Ke++)g(V.location+Ke);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ke=0;Ke<V.locationSize;Ke++)y(V.location+Ke,he/V.locationSize,ye,ie,qe*Ce,(Gt+he/V.locationSize*Ke)*Ce,He)}else{if(J.isInstancedBufferAttribute){for(let Te=0;Te<V.locationSize;Te++)m(V.location+Te,J.meshPerAttribute);R.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let Te=0;Te<V.locationSize;Te++)g(V.location+Te);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Te=0;Te<V.locationSize;Te++)y(V.location+Te,he/V.locationSize,ye,ie,he*Ce,he/V.locationSize*Te*Ce,He)}}else if(D!==void 0){let ie=D[W];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(V.location,ie);break;case 3:n.vertexAttrib3fv(V.location,ie);break;case 4:n.vertexAttrib4fv(V.location,ie);break;default:n.vertexAttrib1fv(V.location,ie)}}}}_()}function S(){F();for(let R in i){let U=i[R];for(let A in U){let L=U[A];for(let N in L){let O=L[N];for(let D in O)h(O[D].object),delete O[D];delete L[N]}}delete i[R]}}function M(R){if(i[R.id]===void 0)return;let U=i[R.id];for(let A in U){let L=U[A];for(let N in L){let O=L[N];for(let D in O)h(O[D].object),delete O[D];delete L[N]}}delete i[R.id]}function b(R){for(let U in i){let A=i[U];for(let L in A){let N=A[L];if(N[R.id]===void 0)continue;let O=N[R.id];for(let D in O)h(O[D].object),delete O[D];delete N[R.id]}}}function T(R){for(let U in i){let A=i[U],L=R.isInstancedMesh===!0?R.id:0,N=A[L];if(N!==void 0){for(let O in N){let D=N[O];for(let W in D)h(D[W].object),delete D[W];delete N[O]}delete A[L],Object.keys(A).length===0&&delete i[U]}}}function F(){P(),a=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Qv(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ey(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Bn&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let T=b===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==yn&&b!==mn&&!T&&i.convert(b)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(b){if(b==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ge("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,maxSamples:S,samples:M}}function ty(n){let e=this,t=null,i=0,s=!1,r=!1,a=new li,o=new Qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:i,y=_*4,v=m.clippingState||null;c.value=v,v=h(p,d,y,f);for(let S=0;S!==y;++S)v[S]=t[S];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,p!==!0||g===null){let m=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,v=f;y!==x;++y,v+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Pm=256,ny=3,iy=20,Jm=256,Zm=16,sy=3,ry=new B,ay=new De,$r=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=ry}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(ay));let g=new Wr(i,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pm,Do(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===ys?this._setSize(e.image.length===0?Pm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=rh(e,!1,!1),i=Math.log2(e)-ny;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=oy(),this._integrationMaterial=cy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-sy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Jm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ly());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function oy(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jm}u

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
	`)}function cy(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zm}},`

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
	`)}function ly(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${iy}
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
	`)}function hy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ws||f===wo)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ko(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",l),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ws||f===wo,x=f===rs||f===ys;if(p||x){let g=t.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new $r(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&c(_)?(i===null&&(i=new $r(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Ws?d.mapping=rs:f===wo&&(d.mapping=ys),d}function c(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function uy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Yn("WebGLRenderer: "+i+" extension not supported."),s}}}function dy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let g in x)e.update(x[g],n.ARRAY_BUFFER)}function u(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,y=g.count>=65535?Lr:Ir,v=new y(Math.ceil(_/3)*6,1),S=v.array;if(x!==null){let b=x.array;m=x.version;for(let T=0,F=0;T<_;T+=3){let P=b[T+0],R=b[T+1],U=b[T+2];S[F++]=P,S[F++]=R,S[F++]=R,S[F++]=U,S[F++]=U,S[F++]=P}}else{m=g.version;for(let b=0,T=0;b<_;b+=3){let F=b+0,P=b+1,R=b+2;S[T++]=F,S[T++]=P,S[T++]=P,S[T++]=R,S[T++]=R,S[T++]=F}}v.version=m;let M=r.get(p);M&&e.remove(M),r.set(p,v)}function d(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function fy(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function l(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let g=0;g<f;g++)x+=d[g];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function py(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function my(n,e,t){let i=new WeakMap,s=new ft;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let F=function(){b.dispose(),i.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),x===!0&&(y=3);let v=o.attributes.position.count*y,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*S*4*u),b=new Va(M,v,S,u);b.type=mn,b.needsUpdate=!0;let T=y*4;for(let P=0;P<u;P++){let R=g[P],U=m[P],A=_[P],L=v*S*4*P;for(let N=0;N<R.count;N++){let O=N*T;f===!0&&(s.fromBufferAttribute(R,N),M[L+O+0]=s.x,M[L+O+1]=s.y,M[L+O+2]=s.z,M[L+O+3]=0),p===!0&&(s.fromBufferAttribute(U,N),M[L+O+4]=s.x,M[L+O+5]=s.y,M[L+O+6]=s.z,M[L+O+7]=0),x===!0&&(s.fromBufferAttribute(A,N),M[L+O+8]=s.x,M[L+O+9]=s.y,M[L+O+10]=s.z,M[L+O+11]=A.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new ae(v,S)},i.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function gy(n,e,t,i,s){let r=new WeakMap;function a(l){let h=s.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var by={[Du]:"LINEAR_TONE_MAPPING",[Fu]:"REINHARD_TONE_MAPPING",[Uu]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[Ou]:"AGX_TONE_MAPPING",[Bu]:"NEUTRAL_TONE_MAPPING",[ku]:"CUSTOM_TONE_MAPPING"};function xy(n,e,t,i,s,r){let a=new vn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Rt;h.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new et([0,2,0,0,2,0],2));let u=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new at(h,u),f=new ns(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,y=[],v=!1,S=performance.now();this.setSize=function(M,b){a.setSize(M,b),o!==null&&o.setSize(M,b),c!==null&&c.setSize(M,b);for(let T=0;T<y.length;T++){let F=y[T];F.setSize&&F.setSize(M,b)}},this.setEffects=function(M){y=M,v=y.length>0&&y[0].isRenderPass===!0;let b=a.width,T=a.height;y.length>0&&o===null&&(o=new vn(b,T,{type:On,depthBuffer:!1,stencilBuffer:!1}),c=new vn(b,T,{type:On,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&y.some(P=>P.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&l===null&&(l=new Yi(b,T),r===!0&&(l.format=Li,l.type=qs)),a.dispose(),a.depthTexture=F?l:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let P=0;P<y.length;P++){let R=y[P];R.setSize&&R.setSize(b,T),F&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(M,b){if(g||M.toneMapping===Ii&&y.length===0)return!1;if(_=b,b!==null){let T=b.width,F=b.height;(a.width!==T||a.height!==F)&&this.setSize(T,F)}return v===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=Ii,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=m,g=!0;let b=performance.now(),T=(b-S)/1e3;S=b;let F=a,P=o;for(let R=0;R<y.length;R++){let U=y[R];U.enabled!==!1&&(U.render(M,P,F,T),U.needsSwap!==!1&&(F=P,P=P===o?c:o))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},dt.getTransfer(p)===At&&(u.defines.SRGB_TRANSFER="");let R=by[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=F.texture,M.setRenderTarget(_),M.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var $m=new an,Qm=new Yi(1,1),eg=new $a(1),tg=new Va,ng=new jc,ig=new Za,Im=[],Lm=[],Nm=new Float32Array(16),Dm=new Float32Array(9),Fm=new Float32Array(4);function ea(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Im[s];if(r===void 0&&(r=new Float32Array(s),Im[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function hn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function oh(n,e){let t=Lm[e];t===void 0&&(t=new Int32Array(e),Lm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _y(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),hn(t,e)}}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),hn(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),hn(t,e)}}function Sy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(ln(t,i))return;Fm.set(i),n.uniformMatrix2fv(this.addr,!1,Fm),hn(t,i)}}function Ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(ln(t,i))return;Dm.set(i),n.uniformMatrix3fv(this.addr,!1,Dm),hn(t,i)}}function wy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(ln(t,i))return;Nm.set(i),n.uniformMatrix4fv(this.addr,!1,Nm),hn(t,i)}}function Ay(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),hn(t,e)}}function Ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),hn(t,e)}}function Cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),hn(t,e)}}function Py(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),hn(t,e)}}function Ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),hn(t,e)}}function Ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),hn(t,e)}}function ch(n){return n.version===0&&(n.compareFunction=Ju,n.needsUpdate=!0),n}function Dy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ch(Qm):r=$m,t.setTexture2D(e||r,s)}function Fy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ng,s)}function Uy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ch(eg):r=ig,t.setTextureCube(e||r,s)}function ky(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||tg,s)}function Oy(n){switch(n){case 5126:return _y;case 35664:return vy;case 35665:return yy;case 35666:return My;case 35674:return Sy;case 35675:return Ty;case 35676:return wy;case 5124:case 35670:return Ay;case 35667:case 35671:return Ey;case 35668:case 35672:return Ry;case 35669:case 35673:return Cy;case 5125:return Py;case 36294:return Iy;case 36295:return Ly;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Fy;case 35680:case 36300:case 36308:case 36293:return Uy;case 36289:case 36303:case 36311:case 36292:return ky}}function By(n,e){n.uniform1fv(this.addr,e)}function zy(n,e){let t=ea(e,this.size,2);n.uniform2fv(this.addr,t)}function Gy(n,e){let t=ea(e,this.size,3);n.uniform3fv(this.addr,t)}function Hy(n,e){let t=ea(e,this.size,4);n.uniform4fv(this.addr,t)}function Vy(n,e){let t=ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wy(n,e){let t=ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function qy(n,e){let t=ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Xy(n,e){n.uniform1iv(this.addr,e)}function Ky(n,e){n.uniform2iv(this.addr,e)}function jy(n,e){n.uniform3iv(this.addr,e)}function Yy(n,e){n.uniform4iv(this.addr,e)}function Jy(n,e){n.uniform1uiv(this.addr,e)}function Zy(n,e){n.uniform2uiv(this.addr,e)}function $y(n,e){n.uniform3uiv(this.addr,e)}function Qy(n,e){n.uniform4uiv(this.addr,e)}function eM(n,e,t){let i=this.cache,s=e.length,r=oh(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ch(Qm):a=$m;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function tM(n,e,t){let i=this.cache,s=e.length,r=oh(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ng,r[a])}function nM(n,e,t){let i=this.cache,s=e.length,r=oh(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ch(eg):a=ig;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function iM(n,e,t){let i=this.cache,s=e.length,r=oh(t,s);ln(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||tg,r[a])}function sM(n){switch(n){case 5126:return By;case 35664:return zy;case 35665:return Gy;case 35666:return Hy;case 35674:return Vy;case 35675:return Wy;case 35676:return qy;case 5124:case 35670:return Xy;case 35667:case 35671:return Ky;case 35668:case 35672:return jy;case 35669:case 35673:return Yy;case 5125:return Jy;case 36294:return Zy;case 36295:return $y;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}var md=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Oy(t.type)}},gd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sM(t.type)}},bd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},dd=/(\w+)(\])?(\[|\.)?/g;function Um(n,e){n.seq.push(e),n.map[e.id]=e}function rM(n,e,t){let i=n.name,s=i.length;for(dd.lastIndex=0;;){let r=dd.exec(i),a=dd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Um(t,l===void 0?new md(o,n,e):new gd(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new bd(o),Um(t,u)),t=u}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);rM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function km(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var aM=37297,oM=0;function cM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Om=new Qe;function lM(n){dt._getMatrix(Om,dt.workingColorSpace,n);let e=`mat3( ${Om.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case Ga:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Bm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+cM(n.getShaderSource(e),o)}else return r}function hM(n,e){let t=lM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uM={[Du]:"Linear",[Fu]:"Reinhard",[Uu]:"Cineon",[To]:"ACESFilmic",[Ou]:"AgX",[Bu]:"Neutral",[ku]:"Custom"};function dM(n,e){let t=uM[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ih=new B;function fM(){dt.getLuminanceCoefficients(ih);let n=ih.x.toFixed(4),e=ih.y.toFixed(4),t=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function mM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Uo(n){return n!==""}function zm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bM=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(n){return n.replace(bM,xM)}function xM(n,e){let t=it[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return xd(t)}var _M=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hm(n){return n.replace(_M,vM)}function vM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vm(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var yM={[Hs]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"};function MM(n){return yM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SM={[ys]:"ENVMAP_MODE_REFRACTION"};function TM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":SM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wM={[Nu]:"ENVMAP_BLENDING_MULTIPLY",[nm]:"ENVMAP_BLENDING_MIX",[im]:"ENVMAP_BLENDING_ADD"};function AM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wM[n.combine]||"ENVMAP_BLENDING_NONE"}function EM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=MM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=TM(t),u=AM(t),d=pM(t),f=mM(r),p=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Uo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Uo).join(`
`),g.length>0&&(g+=`
`)):(x=[Vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),g=[Vm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?it.tonemapping_pars_fragment:"",t.toneMapping!==Ii?dM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,hM("linearToOutputTexel",t.outputColorSpace),fM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),a=xd(a),a=zm(a,t),a=Gm(a,t),o=xd(o),o=zm(o,t),o=Gm(o,t),a=Hm(a),o=Hm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,y=m+g+o,v=km(s,s.VERTEX_SHADER,_),S=km(s,s.FRAGMENT_SHADER,y);s.attachShader(p,v),s.attachShader(p,S),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(P){if(n.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(v)||"",A=s.getShaderInfoLog(S)||"",L=R.trim(),N=U.trim(),O=A.trim(),D=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,S);else{let V=Bm(s,v,"vertex"),J=Bm(s,S,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+V+`
`+J)}else L!==""?Ge("WebGLProgram: Program Info Log:",L):(N===""||O==="")&&(W=!1);W&&(P.diagnostics={runnable:D,programLog:L,vertexShader:{log:N,prefix:x},fragmentShader:{log:O,prefix:g}})}s.deleteShader(v),s.deleteShader(S),b=new Zr(s,p),T=gM(s,p)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,aM)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var RM=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new vd(e),t.set(e,i)),i}},vd=class{constructor(e){this.id=RM++,this.code=e,this.usedTimes=0}};function CM(n){return n===Ni||n===Io||n===Lo}function PM(n,e,t,i,s,r){let a=new Er,o=new _d,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,T,F,P,R,U){let A=P.fog,L=R.geometry,N=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,O=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,D=e.get(b.envMap||N,O),W=d[b.type],V=i.precision;b.precision!==null&&(V=i.getMaxPrecision(b.precision),V!==b.precision&&Ge("WebGLProgram.getParameters:",b.precision,"not supported, using",V,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ie=J!==void 0?J.length:0,he=0;L.morphAttributes.position!==void 0&&(he=1),L.morphAttributes.normal!==void 0&&(he=2),L.morphAttributes.color!==void 0&&(he=3);let Pe,Z,ye,Ce;if(W){let Ae=Fi[W];Pe=Ae.vertexShader,Z=Ae.fragmentShader}else{Pe=b.vertexShader,Z=b.fragmentShader;let Ae=o.getVertexShaderStage(b),lt=o.getFragmentShaderStage(b);o.update(b,Ae,lt),ye=Ae.id,Ce=lt.id}let He=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),qe=R.isInstancedMesh===!0,Gt=R.isBatchedMesh===!0,Ke=!!b.map,ut=!!b.matcap,vt=!!D,se=vt&&D.isPMREMTexture===!0,me=!!b.aoMap,de=!!b.lightMap,Le=!!b.bumpMap&&b.wireframe===!1,ve=!!b.normalMap,nt=!!b.displacementMap,Ve=!!b.emissiveMap,mt=!!b.metalnessMap,xt=!!b.roughnessMap,St=b.anisotropy>0,G=b.clearcoat>0,tn=b.diffuseRoughness>0,gt=b.dispersion>0,Lt=b.retroreflectivity>0,fe=b.iridescence>0,jt=b.sheen>0,je=b.transmission>0,$e=St&&!!b.anisotropyMap,C=G&&!!b.clearcoatMap,w=G&&!!b.clearcoatNormalMap,q=G&&!!b.clearcoatRoughnessMap,oe=tn&&!!b.diffuseRoughnessMap,ne=fe&&!!b.iridescenceMap,pe=fe&&!!b.iridescenceThicknessMap,be=jt&&!!b.sheenColorMap,Q=jt&&!!b.sheenRoughnessMap,te=!!b.specularMap,ge=!!b.specularColorMap,Ne=!!b.specularIntensityMap,k=je&&!!b.transmissionMap,$=je&&!!b.thicknessMap,ce=!!b.gradientMap,ue=!!b.alphaMap,Me=b.alphaTest>0,we=!!b.alphaHash,Je=!!b.extensions,le=Ii;b.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(le=n.toneMapping);let ot=se?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,ze={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:Pe,fragmentShader:Z,defines:b.defines,customVertexShaderID:ye,customFragmentShaderID:Ce,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:V,batching:Gt,batchingColor:Gt&&R._colorsTexture!==null,instancing:qe,instancingColor:qe&&R.instanceColor!==null,instancingMorph:qe&&R.morphTexture!==null,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ke,matcap:ut,envMap:vt,envMapMode:vt&&D.mapping,envMapPMREM:se,envMapMaxLod:se?ot.length-1:null,envMapSize:se?ot[0].width:null,aoMap:me,lightMap:de,bumpMap:Le,normalMap:ve,displacementMap:nt,emissiveMap:Ve,normalMapObjectSpace:ve&&b.normalMapType===om,normalMapTangentSpace:ve&&b.normalMapType===Ql,packedNormalMap:ve&&b.normalMapType===Ql&&CM(b.normalMap.format),metalnessMap:mt,roughnessMap:xt,anisotropy:St,anisotropyMap:$e,clearcoat:G,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:tn,diffuseRoughnessMap:oe,dispersion:gt,retroreflection:Lt,iridescence:fe,iridescenceMap:ne,iridescenceThicknessMap:pe,sheen:jt,sheenColorMap:be,sheenRoughnessMap:Q,specularMap:te,specularColorMap:ge,specularIntensityMap:Ne,transmission:je,transmissionMap:k,thicknessMap:$,gradientMap:ce,opaque:b.transparent===!1&&b.blending===Xr&&b.alphaToCoverage===!1,alphaMap:ue,alphaTest:Me,alphaHash:we,combine:b.combine,mapUv:Ke&&f(b.map.channel),aoMapUv:me&&f(b.aoMap.channel),lightMapUv:de&&f(b.lightMap.channel),bumpMapUv:Le&&f(b.bumpMap.channel),normalMapUv:ve&&f(b.normalMap.channel),displacementMapUv:nt&&f(b.displacementMap.channel),emissiveMapUv:Ve&&f(b.emissiveMap.channel),metalnessMapUv:mt&&f(b.metalnessMap.channel),roughnessMapUv:xt&&f(b.roughnessMap.channel),anisotropyMapUv:$e&&f(b.anisotropyMap.channel),clearcoatMapUv:C&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(b.sheenRoughnessMap.channel),specularMapUv:te&&f(b.specularMap.channel),specularColorMapUv:ge&&f(b.specularColorMap.channel),specularIntensityMapUv:Ne&&f(b.specularIntensityMap.channel),transmissionMapUv:k&&f(b.transmissionMap.channel),thicknessMapUv:$&&f(b.thicknessMap.channel),alphaMapUv:ue&&f(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ve||St),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!L.attributes.uv&&(Ke||ue),fog:!!A,useFog:b.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&ve===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Te,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:he,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Ke&&b.map.isVideoTexture===!0&&dt.getTransfer(b.map.colorSpace)===At,decodeVideoTextureEmissive:Ve&&b.emissiveMap.isVideoTexture===!0&&dt.getTransfer(b.emissiveMap.colorSpace)===At,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ut,flipSided:b.side===pn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Je&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&b.extensions.multiDraw===!0||Gt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function x(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let F in b.defines)T.push(F),T.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(g(T,b),m(T,b)),T.push(b.customProgramCacheKey),T.join()}function g(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapPMREM),b.push(T.envMapMaxLod),b.push(T.envMapSize),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.diffuseRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.numSunLights),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numSunLightShadows),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbeGrids),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function m(b,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function _(b){let T=d[b.type],F;if(T){let P=Fi[T];F=Tm.clone(P.uniforms)}else F=b.uniforms;return F}function y(b,T){let F=h.get(T);return F!==void 0?++F.usedTimes:(F=new EM(n,T,b,s),l.push(F),h.set(T,F)),F}function v(b){if(--b.usedTimes===0){let T=l.indexOf(b);l[T]=l[l.length-1],l.pop(),h.delete(b.cacheKey),b.destroy()}}function S(b){o.remove(b)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:y,releaseProgram:v,releaseShaderCache:S,programs:l,dispose:M}}function IM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function LM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Wm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,g,m){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:m},n[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=m),e++,_}function c(d,f,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let y=o(d,f,p,x,g,m);p.transmission>0?i.push(y):p.transparent===!0?s.push(y):t.push(y)}function l(d,f,p,x,g,m){let _=o(d,f,p,x,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||LM),i.length>1&&i.sort(f||Wm),s.length>1&&s.sort(f||Wm)}function u(){for(let d=e,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function NM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new qm,n.set(i,[a])):s>=r.length?(a=new qm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function DM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new De};break;case"SpotLight":t={position:new B,direction:new B,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function FM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var UM=0;function kM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function OM(n){let e=new DM,t=FM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Ye,a=new Ye;function o(l){let h=0,u=0,d=0,f=0,p=0,x=0,g=0,m=0,_=0,y=0,v=0,S=0,M=0,b=0,T=0,F=0;l.sort(kM);for(let R=0,U=l.length;R<U;R++){let A=l[R],L=A.color,N=A.intensity,O=A.distance,D=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Ni?D=A.shadow.map.texture:D=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=L.r*N,u+=L.g*N,d+=L.b*N;else if(A.isSunLight){let W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,J=t.get(A);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[p]=J,i.sunShadowMap[p]=D;let ie=V.getViewportCount();for(let he=0;he<ie;he++)i.sunShadowMatrix[x+he]=V.getMatrix(he),i.sunShadowCascade[x+he]=V._cascadeData[he];x+=ie,p++}i.sun[f]=W,f++}else if(A.isDirectionalLight){let W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let V=A.shadow,J=t.get(A);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,i.directionalShadow[g]=J,i.directionalShadowMap[g]=D,i.directionalShadowMatrix[g]=A.shadow.matrix,S++}i.directional[g]=W,g++}else if(A.isSpotLight){let W=e.get(A);W.position.setFromMatrixPosition(A.matrixWorld),W.color.copy(L).multiplyScalar(N),W.distance=O,W.coneCos=Math.cos(A.angle),W.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),W.decay=A.decay,i.spot[_]=W;let V=A.shadow;if(A.map&&(i.spotLightMap[T]=A.map,T++,V.updateMatrices(A),A.castShadow&&F++),i.spotLightMatrix[_]=V.matrix,A.castShadow){let J=t.get(A);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,i.spotShadow[_]=J,i.spotShadowMap[_]=D,b++}_++}else if(A.isRectAreaLight){let W=e.get(A);W.color.copy(L).multiplyScalar(N),W.halfWidth.set(A.width*.5,0,0),W.halfHeight.set(0,A.height*.5,0),i.rectArea[y]=W,y++}else if(A.isPointLight){let W=e.get(A);if(W.color.copy(A.color).multiplyScalar(A.intensity),W.distance=A.distance,W.decay=A.decay,A.castShadow){let V=A.shadow,J=t.get(A);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,i.pointShadow[m]=J,i.pointShadowMap[m]=D,i.pointShadowMatrix[m]=A.shadow.matrix,M++}i.point[m]=W,m++}else if(A.isHemisphereLight){let W=e.get(A);W.skyColor.copy(A.color).multiplyScalar(N),W.groundColor.copy(A.groundColor).multiplyScalar(N),i.hemi[v]=W,v++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ee.LTC_FLOAT_1,i.rectAreaLTC2=Ee.LTC_FLOAT_2):(i.rectAreaLTC1=Ee.LTC_HALF_1,i.rectAreaLTC2=Ee.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==g||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==y||P.hemiLength!==v||P.numSunShadows!==p||P.numDirectionalShadows!==S||P.numPointShadows!==M||P.numSpotShadows!==b||P.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=y,i.point.length=m,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+T-F,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=F,P.sunLength=f,P.directionalLength=g,P.pointLength=m,P.spotLength=_,P.rectAreaLength=y,P.hemiLength=v,P.numSunShadows=p,P.numDirectionalShadows=S,P.numPointShadows=M,P.numSpotShadows=b,P.numSpotMaps=T,i.version=UM++)}function c(l,h){let u=0,d=0,f=0,p=0,x=0,g=0,m=h.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){let v=l[_];if(v.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(v.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),x++}else if(v.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let S=i.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function Xm(n){let e=new OM(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function c(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function BM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Xm(n),e.set(s,[o])):r>=a.length?(o=new Xm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var zM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,HM=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],VM=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Km=new Ye,Fo=new B,fd=new B;function WM(n,e,t){let i=new Ei,s=new ae,r=new ae,a=new ft,o=new rl,c=new al,l={},h=t.maxTextureSize,u={[Pi]:pn,[pn]:Pi,[Ut]:Ut},d=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:zM,fragmentShader:GM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Rt;p.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new at(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let m=this.type;this.render=function(M,b,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===zp&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs);let F=n.getRenderTarget(),P=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Vs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let A=m!==this.type;A&&b.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(N=>N.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,N=M.length;L<N;L++){let O=M[L],D=O.shadow;if(D===void 0){Ge("WebGLShadowMap:",O,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let W=D.getFrameExtents();s.multiply(W),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,D.mapSize.y=r.y));let V=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=V,D.map===null||A===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===qr){if(O.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new vn(s.x,s.y,{format:Ni,type:On,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),D.map.texture.name=O.name+".shadowMap",D.map.depthTexture=new Yi(s.x,s.y,mn),D.map.depthTexture.name=O.name+".shadowMapDepth",D.map.depthTexture.format=wi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=zt,D.map.depthTexture.magFilter=zt}else O.isPointLight?(D.map=new ko(s.x),D.map.depthTexture=new $a(s.x,ui)):(D.map=new vn(s.x,s.y),D.map.depthTexture=new Yi(s.x,s.y,ui)),D.map.depthTexture.name=O.name+".shadowMap",D.map.depthTexture.format=wi,this.type===Hs?(D.map.depthTexture.compareFunction=V?Yu:ju,D.map.depthTexture.minFilter=Vt,D.map.depthTexture.magFilter=Vt):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=zt,D.map.depthTexture.magFilter=zt);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let J=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();O.isPointLight!==!0&&D.updateMatrices(O,T);let ie=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:T.layers;for(let he=0;he<J;he++){let Pe=D.getCamera(he);if(O.isPointLight){let Z=D.camera,ye=D.matrix,Ce=O.distance||Z.far;Ce!==Z.far&&(Z.far=Ce,Z.updateProjectionMatrix()),Fo.setFromMatrixPosition(O.matrixWorld),Z.position.copy(Fo),fd.copy(Z.position),fd.add(HM[he]),Z.up.copy(VM[he]),Z.lookAt(fd),Z.updateMatrixWorld(),ye.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Km.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Km,Z.coordinateSystem,Z.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,he),n.clear();else{he===0&&(n.setRenderTarget(D.map),n.clear());let Z=D.getViewport(he);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),U.viewport(a)}i=D.getFrustum(he),v(b,T,Pe,O,ie,this.type)}D.isPointLightShadow!==!0&&this.type===qr&&_(D,T),D.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(F,P,R)};function _(M,b){let T=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new vn(s.x,s.y,{format:Ni,type:On}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(b,null,T,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(b,null,T,f,x,null)}function y(M,b,T,F){let P=null,R=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)P=R;else if(P=T.isPointLight===!0?c:o,n.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let U=P.uuid,A=b.uuid,L=l[U];L===void 0&&(L={},l[U]=L);let N=L[A];N===void 0&&(N=P.clone(),L[A]=N,b.addEventListener("dispose",S)),P=N}if(P.visible=b.visible,P.wireframe=b.wireframe,F===qr?P.side=b.shadowSide!==null?b.shadowSide:b.side:P.side=b.shadowSide!==null?b.shadowSide:u[b.side],P.alphaMap=b.alphaMap,P.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,P.map=b.map,P.clipShadows=b.clipShadows,P.clippingPlanes=b.clippingPlanes,P.clipIntersection=b.clipIntersection,P.displacementMap=b.displacementMap,P.displacementScale=b.displacementScale,P.displacementBias=b.displacementBias,P.wireframeLinewidth=b.wireframeLinewidth,P.linewidth=b.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let U=n.properties.get(P);U.light=T}return P}function v(M,b,T,F,P,R){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===qr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let L=e.update(M),N=M.material;if(Array.isArray(N)){let O=L.groups;for(let D=0,W=O.length;D<W;D++){let V=O[D],J=N[V.materialIndex];if(J&&J.visible){let ie=y(M,J,F,R);M.onBeforeShadow(n,M,b,T,L,ie,V),n.renderBufferDirect(T,null,L,ie,M,V),M.onAfterShadow(n,M,b,T,L,ie,V)}}}else if(N.visible){let O=y(M,N,F,R);M.onBeforeShadow(n,M,b,T,L,O,null),n.renderBufferDirect(T,null,L,O,M,null),M.onAfterShadow(n,M,b,T,L,O,null)}}let A=M.children;for(let L=0,N=A.length;L<N;L++)v(A[L],b,T,F,P,R)}function S(M){M.target.removeEventListener("dispose",S);for(let T in l){let F=l[T],P=M.target.uuid;P in F&&(F[P].dispose(),delete F[P])}}}function qM(n,e){function t(){let k=!1,$=new ft,ce=null,ue=new ft(0,0,0,0);return{setMask:function(Me){ce!==Me&&!k&&(n.colorMask(Me,Me,Me,Me),ce=Me)},setLocked:function(Me){k=Me},setClear:function(Me,we,Je,le,ot){ot===!0&&(Me*=le,we*=le,Je*=le),$.set(Me,we,Je,le),ue.equals($)===!1&&(n.clearColor(Me,we,Je,le),ue.copy($))},reset:function(){k=!1,ce=null,ue.set(-1,0,0,0)}}}function i(){let k=!1,$=!1,ce=null,ue=null,Me=null;return{setReversed:function(we){if($!==we){let Je=e.get("EXT_clip_control");we?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),$=we;let le=Me;Me=null,this.setClear(le)}},getReversed:function(){return $},setTest:function(we){we?Te(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(we){ce!==we&&!k&&(n.depthMask(we),ce=we)},setFunc:function(we){if($&&(we=bm[we]),ue!==we){switch(we){case Bc:n.depthFunc(n.NEVER);break;case zc:n.depthFunc(n.ALWAYS);break;case Gc:n.depthFunc(n.LESS);break;case yr:n.depthFunc(n.LEQUAL);break;case Hc:n.depthFunc(n.EQUAL);break;case Vc:n.depthFunc(n.GEQUAL);break;case Wc:n.depthFunc(n.GREATER);break;case qc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=we}},setLocked:function(we){k=we},setClear:function(we){Me!==we&&(Me=we,$&&(we=1-we),n.clearDepth(we))},reset:function(){k=!1,ce=null,ue=null,Me=null,$=!1}}}function s(){let k=!1,$=null,ce=null,ue=null,Me=null,we=null,Je=null,le=null,ot=null;return{setTest:function(ze){k||(ze?Te(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(ze){$!==ze&&!k&&(n.stencilMask(ze),$=ze)},setFunc:function(ze,Ae,lt){(ce!==ze||ue!==Ae||Me!==lt)&&(n.stencilFunc(ze,Ae,lt),ce=ze,ue=Ae,Me=lt)},setOp:function(ze,Ae,lt){(we!==ze||Je!==Ae||le!==lt)&&(n.stencilOp(ze,Ae,lt),we=ze,Je=Ae,le=lt)},setLocked:function(ze){k=ze},setClear:function(ze){ot!==ze&&(n.clearStencil(ze),ot=ze)},reset:function(){k=!1,$=null,ce=null,ue=null,Me=null,we=null,Je=null,le=null,ot=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,y=null,v=null,S=null,M=null,b=null,T=new De(0,0,0),F=0,P=!1,R=null,U=null,A=null,L=null,N=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,W=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),D=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),D=W>=2);let J=null,ie={},he=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),Z=new ft().fromArray(he),ye=new ft().fromArray(Pe);function Ce(k,$,ce,ue){let Me=new Uint8Array(4),we=n.createTexture();n.bindTexture(k,we),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<ce;Je++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D($+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return we}let He={};He[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Te(n.DEPTH_TEST),a.setFunc(yr),ve(!1),nt(Ru),Te(n.CULL_FACE),de(Vs);function Te(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function qe(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Gt(k,$){return k===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===$&&d[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),d[n.DRAW_FRAMEBUFFER]=$,d[n.READ_FRAMEBUFFER]=$,!0):d[k]===$?!1:(n.bindFramebuffer(k,$),d[k]=$,!0)}function Ke(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),d[k]||null}function ut(k,$){let ce=p,ue=!1;if(k){ce=f.get($),ce===void 0&&(ce=[],f.set($,ce));let Me=k.textures;if(ce.length!==Me.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Je=Me.length;we<Je;we++)ce[we]=n.COLOR_ATTACHMENT0+we;ce.length=Me.length,ue=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,ue=!0);ue&&n.drawBuffers(ce)}function vt(k){return x!==k?(n.useProgram(k),x=k,!0):!1}let se={[ss]:n.FUNC_ADD,[Gp]:n.FUNC_SUBTRACT,[Hp]:n.FUNC_REVERSE_SUBTRACT};se[Vp]=n.MIN,se[Wp]=n.MAX;let me={[Mo]:n.ZERO,[qp]:n.ONE,[So]:n.SRC_COLOR,[Iu]:n.SRC_ALPHA,[Zp]:n.SRC_ALPHA_SATURATE,[Yp]:n.DST_COLOR,[Kp]:n.DST_ALPHA,[Xp]:n.ONE_MINUS_SRC_COLOR,[Lu]:n.ONE_MINUS_SRC_ALPHA,[Jp]:n.ONE_MINUS_DST_COLOR,[jp]:n.ONE_MINUS_DST_ALPHA,[$p]:n.CONSTANT_COLOR,[Qp]:n.ONE_MINUS_CONSTANT_COLOR,[em]:n.CONSTANT_ALPHA,[tm]:n.ONE_MINUS_CONSTANT_ALPHA};function de(k,$,ce,ue,Me,we,Je,le,ot,ze){if(k===Vs){g===!0&&(qe(n.BLEND),g=!1);return}if(g===!1&&(Te(n.BLEND),g=!0),k!==yo){if(k!==m||ze!==P){if((_!==ss||S!==ss)&&(n.blendEquation(n.FUNC_ADD),_=ss,S=ss),ze)switch(k){case Xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vo:n.blendFunc(n.ONE,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xe("WebGLState: Invalid blending: ",k);break}else switch(k){case Xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cu:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",k);break}y=null,v=null,M=null,b=null,T.set(0,0,0),F=0,m=k,P=ze}return}Me=Me||$,we=we||ce,Je=Je||ue,($!==_||Me!==S)&&(n.blendEquationSeparate(se[$],se[Me]),_=$,S=Me),(ce!==y||ue!==v||we!==M||Je!==b)&&(n.blendFuncSeparate(me[ce],me[ue],me[we],me[Je]),y=ce,v=ue,M=we,b=Je),(le.equals(T)===!1||ot!==F)&&(n.blendColor(le.r,le.g,le.b,ot),T.copy(le),F=ot),m=k,P=!1}function Le(k,$){k.side===Ut?qe(n.CULL_FACE):Te(n.CULL_FACE);let ce=k.side===pn;$&&(ce=!ce),ve(ce),k.blending===Xr&&k.transparent===!1?de(Vs):de(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let ue=k.stencilWrite;o.setTest(ue),ue&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),mt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Te(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(k){R!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),R=k)}function nt(k){k!==Op?(Te(n.CULL_FACE),k!==U&&(k===Ru?n.cullFace(n.BACK):k===Bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),U=k}function Ve(k){k!==A&&(D&&n.lineWidth(k),A=k)}function mt(k,$,ce){k?(Te(n.POLYGON_OFFSET_FILL),(L!==$||N!==ce)&&(L=$,N=ce,a.getReversed()&&($=-$,ce=-ce),n.polygonOffset($,ce))):qe(n.POLYGON_OFFSET_FILL)}function xt(k){k?Te(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function St(k){k===void 0&&(k=n.TEXTURE0+O-1),J!==k&&(n.activeTexture(k),J=k)}function G(k,$,ce){ce===void 0&&(J===null?ce=n.TEXTURE0+O-1:ce=J);let ue=ie[ce];ue===void 0&&(ue={type:void 0,texture:void 0},ie[ce]=ue),(ue.type!==k||ue.texture!==$)&&(J!==ce&&(n.activeTexture(ce),J=ce),n.bindTexture(k,$||He[k]),ue.type=k,ue.texture=$)}function tn(){let k=ie[J];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function gt(){try{n.compressedTexImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function Lt(){try{n.compressedTexImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function fe(){try{n.texSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function jt(){try{n.texSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function $e(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function C(){try{n.texStorage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function w(){try{n.texStorage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function q(){try{n.texImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function oe(){try{n.texImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function ne(k){return u[k]!==void 0?u[k]:n.getParameter(k)}function pe(k,$){u[k]!==$&&(n.pixelStorei(k,$),u[k]=$)}function be(k){Z.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Z.copy(k))}function Q(k){ye.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ye.copy(k))}function te(k,$){let ce=l.get($);ce===void 0&&(ce=new WeakMap,l.set($,ce));let ue=ce.get(k);ue===void 0&&(ue=n.getUniformBlockIndex($,k.name),n.uniformBlockBinding($,ue,ue),ce.set(k,ue))}function ge(k,$,ce){let Me=l.get($).get(k);c[Me]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,ce),c[Me]=ce)}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},J=null,ie={},d={},c={},f=new WeakMap,p=[],x=null,g=!1,m=null,_=null,y=null,v=null,S=null,M=null,b=null,T=new De(0,0,0),F=0,P=!1,R=null,U=null,A=null,L=null,N=null,Z.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Te,disable:qe,bindFramebuffer:Gt,getBoundFramebuffer:Ke,drawBuffers:ut,useProgram:vt,setBlending:de,setMaterial:Le,setFlipSided:ve,setCullFace:nt,setLineWidth:Ve,setPolygonOffset:mt,setScissorTest:xt,activeTexture:St,bindTexture:G,unbindTexture:tn,compressedTexImage2D:gt,compressedTexImage3D:Lt,texImage2D:q,texImage3D:oe,pixelStorei:pe,getParameter:ne,updateUBOMapping:te,uniformBlockBinding:ge,texStorage2D:C,texStorage3D:w,texSubImage2D:fe,texSubImage3D:jt,compressedTexSubImage2D:je,compressedTexSubImage3D:$e,scissor:be,viewport:Q,reset:Ne}}function XM(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ae,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,w){return g?new OffscreenCanvas(C,w):Tr("canvas")}function _(C,w,q){let oe=1,ne=$e(C);if((ne.width>q||ne.height>q)&&(oe=q/Math.max(ne.width,ne.height)),oe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pe=Math.floor(oe*ne.width),be=Math.floor(oe*ne.height);d===void 0&&(d=m(pe,be));let Q=w?m(pe,be):d;return Q.width=pe,Q.height=be,Q.getContext("2d").drawImage(C,0,0,pe,be),Ge("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+pe+"x"+be+")."),Q}else return"data"in C&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),C;return C}function y(C){return C.type===mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(C,w,q,oe,ne,pe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let be;oe&&(be=e.get("EXT_texture_norm16"),be||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=w;if(w===n.RED&&(q===n.FLOAT&&(Q=n.R32F),q===n.HALF_FLOAT&&(Q=n.R16F),q===n.UNSIGNED_BYTE&&(Q=n.R8),q===n.UNSIGNED_SHORT&&be&&(Q=be.R16_EXT),q===n.SHORT&&be&&(Q=be.R16_SNORM_EXT)),w===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.R8UI),q===n.UNSIGNED_SHORT&&(Q=n.R16UI),q===n.UNSIGNED_INT&&(Q=n.R32UI),q===n.BYTE&&(Q=n.R8I),q===n.SHORT&&(Q=n.R16I),q===n.INT&&(Q=n.R32I)),w===n.RG&&(q===n.FLOAT&&(Q=n.RG32F),q===n.HALF_FLOAT&&(Q=n.RG16F),q===n.UNSIGNED_BYTE&&(Q=n.RG8),q===n.UNSIGNED_SHORT&&be&&(Q=be.RG16_EXT),q===n.SHORT&&be&&(Q=be.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RG8UI),q===n.UNSIGNED_SHORT&&(Q=n.RG16UI),q===n.UNSIGNED_INT&&(Q=n.RG32UI),q===n.BYTE&&(Q=n.RG8I),q===n.SHORT&&(Q=n.RG16I),q===n.INT&&(Q=n.RG32I)),w===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),q===n.UNSIGNED_INT&&(Q=n.RGB32UI),q===n.BYTE&&(Q=n.RGB8I),q===n.SHORT&&(Q=n.RGB16I),q===n.INT&&(Q=n.RGB32I)),w===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),q===n.UNSIGNED_INT&&(Q=n.RGBA32UI),q===n.BYTE&&(Q=n.RGBA8I),q===n.SHORT&&(Q=n.RGBA16I),q===n.INT&&(Q=n.RGBA32I)),w===n.RGB&&(q===n.UNSIGNED_SHORT&&be&&(Q=be.RGB16_EXT),q===n.SHORT&&be&&(Q=be.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),w===n.RGBA){let te=pe?Ga:dt.getTransfer(ne);q===n.FLOAT&&(Q=n.RGBA32F),q===n.HALF_FLOAT&&(Q=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Q=te===At?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&be&&(Q=be.RGBA16_EXT),q===n.SHORT&&be&&(Q=be.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function b(C,w){let q;return C?w===null||w===ui||w===qs?q=n.DEPTH24_STENCIL8:w===mn?q=n.DEPTH32F_STENCIL8:w===jr&&(q=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ui||w===qs?q=n.DEPTH_COMPONENT24:w===mn?q=n.DEPTH_COMPONENT32F:w===jr&&(q=n.DEPTH_COMPONENT16),q}function T(C,w){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==zt&&C.minFilter!==Vt?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function F(C){let w=new WeakRef(C);i.get(C).__ref=w,p.add(w),x.register(C,w,w)}function P(C){let w=i.get(C).__ref;w!==void 0&&(p.delete(w),x.unregister(w))}function R(C){A(C.target)}function U(C){L(C.target)}function A(C){C.removeEventListener("dispose",R),P(C),O(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function L(C){C.removeEventListener("dispose",U),P(C),W(C)}function N(){for(let C of p){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):A(w))}p.clear(),u.clear()}function O(C){let w=i.get(C);if(w.__webglInit===void 0)return;let q=C.source,oe=f.get(q);if(oe){let ne=oe[w.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&D(C),Object.keys(oe).length===0&&f.delete(q)}i.remove(C)}function D(C){let w=i.get(C);n.deleteTexture(w.__webglTexture);let q=C.source,oe=f.get(q);delete oe[w.__cacheKey],a.memory.textures--}function W(C){let w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&A(q),C.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(w.__webglFramebuffer[ne]))for(let pe=0;pe<w.__webglFramebuffer[ne].length;pe++)n.deleteFramebuffer(w.__webglFramebuffer[ne][pe]);else n.deleteFramebuffer(w.__webglFramebuffer[ne]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ne])}else{if(Array.isArray(w.__webglFramebuffer))for(let ne=0;ne<w.__webglFramebuffer.length;ne++)n.deleteFramebuffer(w.__webglFramebuffer[ne]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ne=0;ne<w.__webglColorRenderbuffer.length;ne++)w.__webglColorRenderbuffer[ne]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ne]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let oe=C.textures;for(let ne=0,pe=oe.length;ne<pe;ne++){let be=i.get(oe[ne]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),a.memory.textures--),i.remove(oe[ne])}i.remove(C)}let V=0;function J(){V=0}function ie(){return V}function he(C){V=C}function Pe(){let C=V;return C>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,C}function Z(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function ye(C,w){let q=i.get(C);if(C.isVideoTexture&&jt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let oe=C.image;if(oe===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{de(q,C,w);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+w)}function Ce(C,w){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){de(q,C,w);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+w)}function He(C,w){let q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){de(q,C,w);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+w)}function Te(C,w){let q=i.get(C);if(C.version>0&&q.__version!==C.version){Le(q,C,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+w)}let qe={[Ti]:n.REPEAT,[Rn]:n.CLAMP_TO_EDGE,[Mr]:n.MIRRORED_REPEAT},Gt={[zt]:n.NEAREST,[Kr]:n.NEAREST_MIPMAP_NEAREST,[Ao]:n.NEAREST_MIPMAP_LINEAR,[Vt]:n.LINEAR,[gl]:n.LINEAR_MIPMAP_NEAREST,[Zn]:n.LINEAR_MIPMAP_LINEAR},Ke={[lm]:n.NEVER,[Ju]:n.ALWAYS,[hm]:n.LESS,[ju]:n.LEQUAL,[um]:n.EQUAL,[Yu]:n.GEQUAL,[dm]:n.GREATER,[fm]:n.NOTEQUAL};function ut(C,w){let q=w.magFilter,oe=w.minFilter;if(w.type===mn&&w.format!==wi&&w.format!==Li&&e.has("OES_texture_float_linear")===!1&&((q!==zt||oe!==zt&&oe!==Kr)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=zt,oe=oe!==zt&&oe!==Vt&&w.mipmaps.length>0?Kr:zt),n.texParameteri(C,n.TEXTURE_WRAP_S,qe[w.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,qe[w.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,qe[w.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,Gt[q]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,Gt[oe]),w.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ke[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===zt||w.minFilter!==Ao&&w.minFilter!==Zn||w.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function vt(C,w){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",R),F(w));let oe=w.source,ne=f.get(oe);ne===void 0&&(ne={},f.set(oe,ne));let pe=Z(w);if(pe!==C.__cacheKey){ne[pe]===void 0&&(ne[pe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ne[pe].usedTimes++;let be=ne[C.__cacheKey];be!==void 0&&(ne[C.__cacheKey].usedTimes--,be.usedTimes===0&&D(w)),C.__cacheKey=pe,C.__webglTexture=ne[pe].texture}return q}function se(C,w,q){return Math.floor(Math.floor(C/q)/w)}function me(C,w,q,oe){let pe=C.updateRanges;if(pe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,q,oe,w.data);else{pe.sort((Ne,k)=>Ne.start-k.start);let be=0;for(let Ne=1;Ne<pe.length;Ne++){let k=pe[be],$=pe[Ne],ce=k.start+k.count,ue=se($.start,w.width,4),Me=se(k.start,w.width,4);$.start<=ce+1&&ue===Me&&se($.start+$.count-1,w.width,4)===ue?k.count=Math.max(k.count,$.start+$.count-k.start):(++be,pe[be]=$)}pe.length=be+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Ne=0,k=pe.length;Ne<k;Ne++){let $=pe[Ne],ce=Math.floor($.start/4),ue=Math.ceil($.count/4),Me=ce%w.width,we=Math.floor(ce/w.width),Je=ue,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,we),t.texSubImage2D(n.TEXTURE_2D,0,Me,we,Je,le,q,oe,w.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function de(C,w,q){let oe=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(oe=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(oe=n.TEXTURE_3D);let ne=vt(C,w),pe=w.source;t.bindTexture(oe,C.__webglTexture,n.TEXTURE0+q);let be=i.get(pe);if(pe.version!==be.__version||ne===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let le=dt.getPrimaries(dt.workingColorSpace),ot=w.colorSpace===di?null:dt.getPrimaries(w.colorSpace),ze=w.colorSpace===di||le===ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let te=_(w.image,!1,s.maxTextureSize);te=je(w,te);let ge=r.convert(w.format,w.colorSpace),Ne=r.convert(w.type),k=M(w.internalFormat,ge,Ne,w.normalized,w.colorSpace,w.isVideoTexture);ut(oe,w);let $,ce=w.mipmaps,ue=w.isVideoTexture!==!0,Me=be.__version===void 0||ne===!0,we=pe.dataReady,Je=T(w,te);if(w.isDepthTexture)k=b(w.format===Li,w.type),Me&&(ue?t.texStorage2D(n.TEXTURE_2D,1,k,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,k,te.width,te.height,0,ge,Ne,null));else if(w.isDataTexture)if(ce.length>0){ue&&Me&&t.texStorage2D(n.TEXTURE_2D,Je,k,ce[0].width,ce[0].height);for(let le=0,ot=ce.length;le<ot;le++)$=ce[le],ue?we&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,$.width,$.height,ge,Ne,$.data):t.texImage2D(n.TEXTURE_2D,le,k,$.width,$.height,0,ge,Ne,$.data);w.generateMipmaps=!1}else ue?(Me&&t.texStorage2D(n.TEXTURE_2D,Je,k,te.width,te.height),we&&me(w,te,ge,Ne)):t.texImage2D(n.TEXTURE_2D,0,k,te.width,te.height,0,ge,Ne,te.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ue&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,k,ce[0].width,ce[0].height,te.depth);for(let le=0,ot=ce.length;le<ot;le++)if($=ce[le],w.format!==Bn)if(ge!==null)if(ue){if(we)if(w.layerUpdates.size>0){let ze=ad($.width,$.height,w.format,w.type);for(let Ae of w.layerUpdates){let lt=$.data.subarray(Ae*ze/$.data.BYTES_PER_ELEMENT,(Ae+1)*ze/$.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ae,$.width,$.height,1,ge,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,$.width,$.height,te.depth,ge,$.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,k,$.width,$.height,te.depth,0,$.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?we&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,$.width,$.height,te.depth,ge,Ne,$.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,k,$.width,$.height,te.depth,0,ge,Ne,$.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ue&&Me&&t.texStorage2D(n.TEXTURE_2D,Je,k,ce[0].width,ce[0].height);for(let le=0,ot=ce.length;le<ot;le++)$=ce[le],w.format!==Bn?ge!==null?ue?we&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,$.width,$.height,ge,$.data):t.compressedTexImage2D(n.TEXTURE_2D,le,k,$.width,$.height,0,$.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?we&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,$.width,$.height,ge,Ne,$.data):t.texImage2D(n.TEXTURE_2D,le,k,$.width,$.height,0,ge,Ne,$.data)}else if(w.isDataArrayTexture)if(ue){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,k,te.width,te.height,te.depth),we)if(w.layerUpdates.size>0){let le=ad(te.width,te.height,w.format,w.type);for(let ot of w.layerUpdates){let ze=te.data.subarray(ot*le/te.data.BYTES_PER_ELEMENT,(ot+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ot,te.width,te.height,1,ge,Ne,ze)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ge,Ne,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,te.width,te.height,te.depth,0,ge,Ne,te.data);else if(w.isData3DTexture)ue?(Me&&t.texStorage3D(n.TEXTURE_3D,Je,k,te.width,te.height,te.depth),we&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ge,Ne,te.data)):t.texImage3D(n.TEXTURE_3D,0,k,te.width,te.height,te.depth,0,ge,Ne,te.data);else if(w.isFramebufferTexture){if(Me)if(ue)t.texStorage2D(n.TEXTURE_2D,Je,k,te.width,te.height);else{let le=te.width,ot=te.height;for(let ze=0;ze<Je;ze++)t.texImage2D(n.TEXTURE_2D,ze,k,le,ot,0,ge,Ne,null),le>>=1,ot>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let le=n.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==le){le.appendChild(te),u.add(w),le.onpaint=lt=>{let nn=lt.changedElements;for(let ii of u)nn.includes(ii.image)&&(ii.needsUpdate=!0)},le.requestPaint();return}let ot;try{ot=le.getElementImageDefaultSize(te)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;le.requestPaint();return}let ze=Math.ceil(ot.width),Ae=Math.ceil(ot.height);if(ze===0||Ae===0)return;(Me||C.__width!==ze||C.__height!==Ae)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,Ae,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=ze,C.__height=Ae),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:ze,height:Ae}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ce.length>0){if(ue&&Me){let le=$e(ce[0]);t.texStorage2D(n.TEXTURE_2D,Je,k,le.width,le.height)}for(let le=0,ot=ce.length;le<ot;le++)$=ce[le],ue?we&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ge,Ne,$):t.texImage2D(n.TEXTURE_2D,le,k,ge,Ne,$);w.generateMipmaps=!1}else if(ue){if(Me){let le=$e(te);t.texStorage2D(n.TEXTURE_2D,Je,k,le.width,le.height)}we&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Ne,te)}else t.texImage2D(n.TEXTURE_2D,0,k,ge,Ne,te);y(w)&&w.mipmapsAutoUpdate===!0&&v(oe),be.__version=pe.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Le(C,w,q){if(w.image.length!==6)return;let oe=vt(C,w),ne=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+q);let pe=i.get(ne);if(ne.version!==pe.__version||oe===!0){t.activeTexture(n.TEXTURE0+q);let be=dt.getPrimaries(dt.workingColorSpace),Q=w.colorSpace===di?null:dt.getPrimaries(w.colorSpace),te=w.colorSpace===di||be===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ge=w.isCompressedTexture||w.image[0].isCompressedTexture,Ne=w.image[0]&&w.image[0].isDataTexture,k=[];for(let Ae=0;Ae<6;Ae++)!ge&&!Ne?k[Ae]=_(w.image[Ae],!0,s.maxCubemapSize):k[Ae]=Ne?w.image[Ae].image:w.image[Ae],k[Ae]=je(w,k[Ae]);let $=k[0],ce=r.convert(w.format,w.colorSpace),ue=r.convert(w.type),Me=M(w.internalFormat,ce,ue,w.normalized,w.colorSpace),we=w.isVideoTexture!==!0,Je=pe.__version===void 0||oe===!0,le=ne.dataReady,ot=T(w,$);ut(n.TEXTURE_CUBE_MAP,w);let ze;if(w.isDepthTexture){if(Me=b(w.format===Li,w.type),Je)if(we)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,$.width,$.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,$.width,$.height,0,ce,ue,null)}else if(ge){we&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Me,$.width,$.height);for(let Ae=0;Ae<6;Ae++){ze=k[Ae].mipmaps;for(let lt=0;lt<ze.length;lt++){let nn=ze[lt];w.format!==Bn?ce!==null?we?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,0,0,nn.width,nn.height,ce,nn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,Me,nn.width,nn.height,0,nn.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):we?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,0,0,nn.width,nn.height,ce,ue,nn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt,Me,nn.width,nn.height,0,ce,ue,nn.data)}}}else{if(ze=w.mipmaps,we&&Je){ze.length>0&&ot++;let Ae=$e(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ot,Me,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ne){we?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,k[Ae].width,k[Ae].height,ce,ue,k[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,k[Ae].width,k[Ae].height,0,ce,ue,k[Ae].data);for(let lt=0;lt<ze.length;lt++){let ii=ze[lt].image[Ae].image;we?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,0,0,ii.width,ii.height,ce,ue,ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,Me,ii.width,ii.height,0,ce,ue,ii.data)}}else{we?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ce,ue,k[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,ce,ue,k[Ae]);for(let lt=0;lt<ze.length;lt++){let nn=ze[lt];we?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,0,0,ce,ue,nn.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,lt+1,Me,ce,ue,nn.image[Ae])}}}y(w)&&w.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),pe.__version=ne.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ve(C,w,q,oe,ne,pe){let be=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),te=M(q.internalFormat,be,Q,q.normalized,q.colorSpace),ge=i.get(w),Ne=i.get(q);if(Ne.__renderTarget=w,!ge.__hasExternalTextures){let k=Math.max(1,w.width>>pe),$=Math.max(1,w.height>>pe);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,pe,te,k,$,w.depth,0,be,Q,null):t.texImage2D(ne,pe,te,k,$,0,be,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),fe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,oe,ne,Ne.__webglTexture,0,Lt(w)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,oe,ne,Ne.__webglTexture,pe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(C,w,q){if(n.bindRenderbuffer(n.RENDERBUFFER,C),w.depthBuffer){let oe=w.depthTexture,ne=oe&&oe.isDepthTexture?oe.type:null,pe=b(w.stencilBuffer,ne),be=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;fe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(w),pe,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(w),pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pe,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,C)}else{let oe=w.textures;for(let ne=0;ne<oe.length;ne++){let pe=oe[ne],be=r.convert(pe.format,pe.colorSpace),Q=r.convert(pe.type),te=M(pe.internalFormat,be,Q,pe.normalized,pe.colorSpace);fe(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Lt(w),te,w.width,w.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Lt(w),te,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,te,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ve(C,w,q){let oe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=i.get(w.depthTexture);ne.__renderTarget=w;let pe=oe?w.depthTexture.image[0]:w.depthTexture.image;(!ne.__webglTexture||pe.width!==w.width||pe.height!==w.height)&&(pe.width=w.width,pe.height=w.height,w.depthTexture.needsUpdate=!0),oe?Te(w.depthTexture,0):ye(w.depthTexture,0);let be=ne.__webglTexture,Q=Lt(w),te=oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,ge=w.depthTexture.format===Li?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===wi)fe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,te,be,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ge,te,be,0);else if(w.depthTexture.format===Li)fe(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,te,be,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,ge,te,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(C){let w=i.get(C),q=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let oe=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),oe){let ne=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,oe.removeEventListener("dispose",ne)};oe.addEventListener("dispose",ne),w.__depthDisposeCallback=ne}w.__boundDepthTexture=oe}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let oe=0;oe<6;oe++)Ve(w.__webglFramebuffer[oe],C,oe);else C.texture.mipmaps.length>0?Ve(w.__webglFramebuffer[0],C,0):Ve(w.__webglFramebuffer,C,0);else if(q){w.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[oe]),w.__webglDepthbuffer[oe]===void 0)w.__webglDepthbuffer[oe]=n.createRenderbuffer(),nt(w.__webglDepthbuffer[oe],C,!1);else{let ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer[oe];n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),nt(w.__webglDepthbuffer,C,!1);else{let ne=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,pe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(C,w,q){let oe=i.get(C);w!==void 0&&ve(oe.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&mt(C)}function St(C){let w=C.texture,q=i.get(C),oe=i.get(w);C.addEventListener("dispose",U),F(C);let ne=C.textures,pe=C.isWebGLCubeRenderTarget===!0,be=ne.length>1;if(be||(oe.__webglTexture===void 0&&(oe.__webglTexture=n.createTexture()),oe.__version=w.version,a.memory.textures++),pe){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let te=0;te<w.mipmaps.length;te++)q.__webglFramebuffer[Q][te]=n.createFramebuffer()}else q.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<w.mipmaps.length;Q++)q.__webglFramebuffer[Q]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(be)for(let Q=0,te=ne.length;Q<te;Q++){let ge=i.get(ne[Q]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&fe(C)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){let te=ne[Q];q.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let ge=r.convert(te.format,te.colorSpace),Ne=r.convert(te.type),k=M(te.internalFormat,ge,Ne,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),$=Lt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,k,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(pe){t.bindTexture(n.TEXTURE_CUBE_MAP,oe.__webglTexture),ut(n.TEXTURE_CUBE_MAP,w);for(let Q=0;Q<6;Q++)if(w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)ve(q.__webglFramebuffer[Q][te],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else ve(q.__webglFramebuffer[Q],C,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(w)?v(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(be){for(let Q=0,te=ne.length;Q<te;Q++){let ge=ne[Q],Ne=i.get(ge),k=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(k=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,Ne.__webglTexture),ut(k,ge),ve(q.__webglFramebuffer,C,ge,n.COLOR_ATTACHMENT0+Q,k,0),y(ge)&&v(k)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Q=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,oe.__webglTexture),ut(Q,w),w.mipmaps.length>0)for(let te=0;te<w.mipmaps.length;te++)ve(q.__webglFramebuffer[te],C,w,n.COLOR_ATTACHMENT0,Q,te);else ve(q.__webglFramebuffer,C,w,n.COLOR_ATTACHMENT0,Q,0);y(w)?v(Q):w.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&mt(C)}function G(C){let w=C.textures;for(let q=0,oe=w.length;q<oe;q++){let ne=w[q];if(y(ne)&&ne.mipmapsAutoUpdate===!0){let pe=S(C),be=i.get(ne).__webglTexture;t.bindTexture(pe,be),v(pe),t.unbindTexture()}}}let tn=[];function gt(C){if(C.samples>0){if(fe(C)===!1){let w=C.textures,q=C.width,oe=C.height,ne=n.COLOR_BUFFER_BIT,pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(C),Q=w.length>1;if(Q)for(let ge=0;ge<w.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ge=0;ge<w.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[ge]);let Ne=i.get(w[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,q,oe,0,0,q,oe,ne,n.NEAREST),c===!0&&(tn.length=0,tn.push(n.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&tn.push(pe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let ge=0;ge<w.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,be.__webglColorRenderbuffer[ge]);let Ne=i.get(w[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let w=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Lt(C){return Math.min(s.maxSamples,C.samples)}function fe(C){let w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function jt(C){let w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function je(C,w){let q=C.colorSpace,oe=C.format,ne=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Cn&&q!==di&&(dt.getTransfer(q)===At?(oe!==Bn||ne!==yn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",q)),w}function $e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Pe,this.resetTextureUnits=J,this.getTextureUnits=ie,this.setTextureUnits=he,this.setTexture2D=ye,this.setTexture2DArray=Ce,this.setTexture3D=He,this.setTextureCube=Te,this.rebindTextures=xt,this.setupRenderTarget=St,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=fe,this.dispose=N}function KM(n,e){function t(i,s=di){let r,a=dt.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Vu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gu)return n.BYTE;if(i===Hu)return n.SHORT;if(i===jr)return n.UNSIGNED_SHORT;if(i===bl)return n.INT;if(i===ui)return n.UNSIGNED_INT;if(i===mn)return n.FLOAT;if(i===On)return n.HALF_FLOAT;if(i===qu)return n.ALPHA;if(i===Xu)return n.RGB;if(i===Bn)return n.RGBA;if(i===wi)return n.DEPTH_COMPONENT;if(i===Li)return n.DEPTH_STENCIL;if(i===Yr)return n.RED;if(i===vl)return n.RED_INTEGER;if(i===Ni)return n.RG;if(i===yl)return n.RG_INTEGER;if(i===Ml)return n.RGBA_INTEGER;if(i===Eo||i===Ro||i===Co||i===Po)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sl||i===Tl||i===wl||i===Al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===El||i===Rl||i===Cl||i===Pl||i===Il||i===Io||i===Ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===El||i===Rl)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Cl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pl)return r.COMPRESSED_R11_EAC;if(i===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Io)return r.COMPRESSED_RG11_EAC;if(i===Ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Nl||i===Dl||i===Fl||i===Ul||i===kl||i===Ol||i===Bl||i===zl||i===Gl||i===Hl||i===Vl||i===Wl||i===ql||i===Xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Nl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ul)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ol)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ql)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Kl||i===jl||i===Yl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Kl)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jl||i===Zl||i===Lo||i===$l)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var jM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YM=`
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

}`,yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new cn({vertexShader:jM,fragmentShader:YM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Md=class extends Ai{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",g=new yd,m={},_=t.getContextAttributes(),y=null,v=null,S=[],M=[],b=new ae,T=null,F=null,P=new Qt;P.viewport=new ft;let R=new Qt;R.viewport=new ft;let U=[P,R],A=new pl,L=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ye=S[Z];return ye===void 0&&(ye=new Rr,S[Z]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Z){let ye=S[Z];return ye===void 0&&(ye=new Rr,S[Z]=ye),ye.getGripSpace()},this.getHand=function(Z){let ye=S[Z];return ye===void 0&&(ye=new Rr,S[Z]=ye),ye.getHandSpace()};function O(Z){let ye=M.indexOf(Z.inputSource);if(ye===-1)return;let Ce=S[ye];Ce!==void 0&&(Ce.update(Z.inputSource,Z.frame,l||a),Ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function D(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",W);for(let Z=0;Z<S.length;Z++){let ye=M[Z];ye!==null&&(M[Z]=null,S[Z].disconnect(ye))}L=null,N=null,g.reset();for(let Z in m)delete m[Z];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,v=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(b.width,b.height,!1),F!==null){let Z=F.camera;Z.fov=F.fov,Z.zoom=F.zoom,Z.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",D),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(b),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,He=null,Te=null;_.depth&&(Te=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=_.stencil?Li:wi,He=_.stencil?qs:ui);let qe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(qe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new vn(d.textureWidth,d.textureHeight,{format:Bn,type:yn,depthTexture:new Yi(d.textureWidth,d.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new vn(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Z){for(let ye=0;ye<Z.removed.length;ye++){let Ce=Z.removed[ye],He=M.indexOf(Ce);He>=0&&(M[He]=null,S[He].disconnect(Ce))}for(let ye=0;ye<Z.added.length;ye++){let Ce=Z.added[ye],He=M.indexOf(Ce);if(He===-1){for(let qe=0;qe<S.length;qe++)if(qe>=M.length){M.push(Ce),He=qe;break}else if(M[qe]===null){M[qe]=Ce,He=qe;break}if(He===-1)break}let Te=S[He];Te&&Te.connect(Ce)}}function V(Z,ye){ye===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ye.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ye=Z.near,Ce=Z.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),A.near=R.near=P.near=ye,A.far=R.far=P.far=Ce,(L!==A.near||N!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),L=A.near,N=A.far),A.layers.mask=Z.layers.mask|6,P.layers.mask=A.layers.mask&-5,R.layers.mask=A.layers.mask&-3;let He=Z.parent,Te=A.cameras;V(A,He);for(let qe=0;qe<Te.length;qe++)V(Te[qe],He);A.projectionMatrix.copy(P.projectionMatrix),A.projectionMatrixInverse.copy(P.projectionMatrixInverse),F===null&&Z.isPerspectiveCamera&&(F={camera:Z,fov:Z.fov,zoom:Z.zoom}),J(Z,A,He)};function J(Z,ye,Ce){Ce===null?Z.matrix.copy(ye.matrixWorld):(Z.matrix.copy(Ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ye.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ye.projectionMatrix),Z.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Fs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(Z){return m[Z]};let ie=null;function he(Z,ye){if(h=ye.getViewerPose(l||a),p=ye,h!==null){let Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let He=!1;Ce.length!==A.cameras.length&&(A.cameras.length=0,He=!0);for(let Ke=0;Ke<Ce.length;Ke++){let ut=Ce[Ke],vt=null;if(f!==null)vt=f.getViewport(ut);else{let me=u.getViewSubImage(d,ut);vt=me.viewport,Ke===0&&(e.setRenderTargetTextures(v,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(v))}let se=U[Ke];se===void 0&&(se=new Qt,se.layers.enable(Ke),se.viewport=new ft,U[Ke]=se),se.matrix.fromArray(ut.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ut.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(vt.x,vt.y,vt.width,vt.height),Ke===0&&(A.matrix.copy(se.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),He===!0&&A.cameras.push(se)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let Ke=u.getDepthInformation(Ce[0]);Ke&&Ke.isValid&&Ke.texture&&g.init(Ke,s.renderState)}if(Te&&Te.includes("camera-access")&&x){e.state.unbindTexture(),u=i.getBinding();for(let Ke=0;Ke<Ce.length;Ke++){let ut=Ce[Ke].camera;if(ut){let vt=m[ut];vt||(vt=new Qa,m[ut]=vt);let se=u.getCameraImage(ut);vt.sourceTexture=se}}}}for(let Ce=0;Ce<S.length;Ce++){let He=M[Ce],Te=S[Ce];He!==null&&Te!==void 0&&Te.update(He,ye,l||a)}ie&&ie(Z,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),p=null}let Pe=new jm;Pe.setAnimationLoop(he),this.setAnimationLoop=function(Z){ie=Z},this.dispose=function(){}}},JM=new Ye,sg=new Qe;sg.set(-1,0,0,0,1,0,0,0,1);function ZM(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,id(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,y,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,_,y):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===pn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===pn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=e.get(m),y=_.envMap,v=_.envMapRotation;y&&(g.envMap.value=y,g.envMapRotation.value.setFromMatrix4(JM.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(sg),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=y*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===pn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $M(n,e,t,i){let s={},r={};function a(_,y){let v=y.program;i.uniformBlockBinding(_,v,s[_.id])}function o(_,y){let v=s[_.id];v===void 0&&(p(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",g));let S=y.program;i.updateUBOMapping(_,S);let M=e.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let y=n.createBuffer(),v=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function l(_){let y=s[_.id],v=_.uniforms,S=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,b=v.length;M<b;M++){let T=v[M];if(Array.isArray(T))for(let F=0,P=T.length;F<P;F++)h(T[F],M,F,S);else h(T,M,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,v,S){if(d(_,y,v,S)===!0){let M=_.__offset,b=_.value;if(Array.isArray(b)){let T=0;for(let F=0;F<b.length;F++){let P=b[F],R=x(P,!0);u(P,_.__data,T),T+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function u(_,y,v){typeof _=="number"||typeof _=="boolean"?y[v]=_:_.isMatrix3?(y[v]=_.elements[0],y[v+1]=_.elements[1],y[v+2]=_.elements[2],y[v+3]=0,y[v+4]=_.elements[3],y[v+5]=_.elements[4],y[v+6]=_.elements[5],y[v+7]=0,y[v+8]=_.elements[6],y[v+9]=_.elements[7],y[v+10]=_.elements[8],y[v+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-v),v):_.toArray(y,v)}function d(_,y,v,S){let M=_.value,b=y+"_"+v;if(Array.isArray(M)){S[b]===void 0&&(S[b]=[]);let T=S[b],F=!1;for(let P=0;P<M.length;P++)f(M[P],T,P)===!0&&(F=!0);return F}return f(M,S,b)}function f(_,y,v){if(y[v]===void 0)return typeof _=="number"||typeof _=="boolean"?y[v]=_:ArrayBuffer.isView(_)?y[v]=_.slice():y[v]=_.clone(),!0;{let S=y[v];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return y[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function p(_){let y=_.uniforms,v=0,S=16;for(let b=0,T=y.length;b<T;b++){let F=Array.isArray(y[b])?y[b]:[y[b]];for(let P=0,R=F.length;P<R;P++){let U=F[P],A=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(y[b])||Array.isArray(U.value),N=v;for(let D=0,W=A.length;D<W;D++){let V=A[D],J=x(V,L),ie=v%S,he=ie%J.boundary,Pe=ie+he;v+=he,Pe!==0&&S-Pe<J.storage&&(v+=S-Pe),D===0&&(N=v),v+=J.storage}let O=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new O((v-N)/Float32Array.BYTES_PER_ELEMENT),U.__offset=N}}let M=v%S;return M>0&&(v+=S-M),_.__size=v,_.__cache={},this}function x(_,y){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let y=_.target;y.removeEventListener("dispose",g),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var QM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function eS(){return Di===null&&(Di=new Ki(QM,16,16,Ni,On),Di.name="DFG_LUT",Di.minFilter=Vt,Di.magFilter=Vt,Di.wrapS=Rn,Di.wrapT=Rn,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var ah=class{constructor(e={}){let{canvas:t=pm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,g=new Set([Ml,yl,vl]),m=new Set([yn,ui,jr,qs,xl,_l]),_=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,M=null,b=[],T=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,U=null,A=null,L=null,N=null;this._outputColorSpace=Ft;let O=0,D=0,W=null,V=-1,J=null,ie=new ft,he=new ft,Pe=null,Z=new De(0),ye=0,Ce=t.width,He=t.height,Te=1,qe=null,Gt=null,Ke=new ft(0,0,Ce,He),ut=new ft(0,0,Ce,He),vt=!1,se=new Ei,me=new Yc,de=!1,Le=!1,ve=new Ye,nt=new B,Ve=new ft,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function St(){return W===null?Te:1}let G=i;function tn(E,z){return t.getContext(E,z)}let gt,Lt,fe,jt,je,$e,C,w,q,oe,ne,pe,be,Q,te,ge,Ne,k,$,ce,ue,Me,we;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),G===null){let z="webgl2";if(G=tn(z,E),G===null)throw tn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(E){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Xe("WebGLRenderer: "+E.message),E}function Je(){gt=new uy(G),gt.init(),ue=new KM(G,gt),Lt=new ey(G,gt,e,ue),fe=new qM(G,gt),Lt.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),A=G.createFramebuffer(),L=G.createFramebuffer(),N=G.createFramebuffer(),jt=new py(G),je=new IM,$e=new XM(G,gt,fe,je,Lt,ue,jt),C=new hy(P),w=new fx(G),Me=new $v(G,w),q=new dy(G,w,jt,Me),oe=new gy(G,q,w,Me,jt),k=new my(G,Lt,$e),te=new ty(je),ne=new PM(P,C,gt,Lt,Me,te),pe=new ZM(P,je),be=new NM,Q=new BM(gt),Ne=new Zv(P,C,fe,oe,p,c),ge=new WM(P,oe,Lt),we=new $M(G,jt,Lt,fe),$=new Qv(G,gt,jt),ce=new fy(G,gt,jt),jt.programs=ne.programs,P.capabilities=Lt,P.extensions=gt,P.properties=je,P.renderLists=be,P.shadowMap=ge,P.state=fe,P.info=jt}x!==yn&&(F=new xy(x,t.width,t.height,o,s,r));let le=new Md(P,G);this.xr=le,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=gt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=gt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(E){E===void 0||E===Te||(Te=E,this.setSize(Ce,He,!1))},this.getSize=function(E){return E.set(Ce,He)},this.setSize=function(E,z,Y=!0){if(le.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=E,He=z,t.width=Math.floor(E*Te),t.height=Math.floor(z*Te),Y===!0&&(t.style.width=E+"px",t.style.height=z+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Ce*Te,He*Te).floor()},this.setDrawingBufferSize=function(E,z,Y){Ce=E,He=z,Te=Y,t.width=Math.floor(E*Y),t.height=Math.floor(z*Y),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(x===yn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ie)},this.getViewport=function(E){return E.copy(Ke)},this.setViewport=function(E,z,Y,X){E.isVector4?Ke.set(E.x,E.y,E.z,E.w):Ke.set(E,z,Y,X),fe.viewport(ie.copy(Ke).multiplyScalar(St()).round())},this.getScissor=function(E){return E.copy(ut)},this.setScissor=function(E,z,Y,X){E.isVector4?ut.set(E.x,E.y,E.z,E.w):ut.set(E,z,Y,X),fe.scissor(he.copy(ut).multiplyScalar(St()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(E){fe.setScissorTest(vt=E)},this.setOpaqueSort=function(E){qe=E},this.setTransparentSort=function(E){Gt=E},this.getClearColor=function(E){return E.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Y=!0){let X=0;if(E){let K=!1;if(W!==null){let xe=W.texture.format;K=g.has(xe)}if(K){let xe=W.texture.type,Fe=m.has(xe),_e=Ne.getClearColor(),Re=Ne.getClearAlpha(),We=_e.r,Ze=_e.g,_t=_e.b;Fe?(_[0]=We,_[1]=Ze,_[2]=_t,_[3]=Re,G.clearBufferuiv(G.COLOR,0,_)):(y[0]=We,y[1]=Ze,y[2]=_t,y[3]=Re,G.clearBufferiv(G.COLOR,0,y))}else X|=G.COLOR_BUFFER_BIT}z&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),U=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),F!==null&&F.dispose(),Ne.dispose(),be.dispose(),Q.dispose(),$e.dispose(),je.dispose(),C.dispose(),oe.dispose(),q.dispose(),Me.dispose(),we.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",Cf),le.removeEventListener("sessionend",Pf),ws.stop()};function ot(E){E.preventDefault(),Ha("WebGLRenderer: Context Lost."),R=!0}function ze(){Ha("WebGLRenderer: Context Restored."),R=!1;let E=jt.autoReset,z=ge.enabled,Y=ge.autoUpdate,X=ge.needsUpdate,K=ge.type;Je(),jt.autoReset=E,ge.enabled=z,ge.autoUpdate=Y,ge.needsUpdate=X,ge.type=K}function Ae(E){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){let z=E.target;z.removeEventListener("dispose",lt),nn(z)}function nn(E){ii(E),je.remove(E)}function ii(E){let z=je.get(E).programs;z!==void 0&&(z.forEach(function(Y){ne.releaseProgram(Y)}),(E.isShaderMaterial||E.isNodeMaterial)&&ne.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Y,X,K,xe){z===null&&(z=mt);let Fe=K.isMesh&&K.matrixWorld.determinantAffine()<0,_e=P0(E,z,Y,X,K);fe.setMaterial(X,Fe);let Re=Y.index,We=1;if(X.wireframe===!0){if(Re=q.getWireframeAttribute(Y),Re===void 0)return;We=2}let Ze=Y.drawRange,_t=Y.attributes.position,Oe=Ze.start*We,bt=(Ze.start+Ze.count)*We;xe!==null&&(Oe=Math.max(Oe,xe.start*We),bt=Math.min(bt,(xe.start+xe.count)*We)),Re!==null?(Oe=Math.max(Oe,0),bt=Math.min(bt,Re.count)):_t!=null&&(Oe=Math.max(Oe,0),bt=Math.min(bt,_t.count));let Yt=bt-Oe;if(Yt<0||Yt===1/0)return;Me.setup(K,X,_e,Y,Re);let Bt,Nt=$;if(Re!==null&&(Bt=w.get(Re),Nt=ce,Nt.setIndex(Bt)),K.isMesh)X.wireframe===!0?(fe.setLineWidth(X.wireframeLinewidth*St()),Nt.setMode(G.LINES)):Nt.setMode(G.TRIANGLES);else if(K.isLine){let gn=X.linewidth;gn===void 0&&(gn=1),fe.setLineWidth(gn*St()),K.isLineSegments?Nt.setMode(G.LINES):K.isLineLoop?Nt.setMode(G.LINE_LOOP):Nt.setMode(G.LINE_STRIP)}else K.isPoints?Nt.setMode(G.POINTS):K.isSprite&&Nt.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let gn=K._multiDrawStarts,Ue=K._multiDrawCounts,An=K._multiDrawCount,wt=Re?w.get(Re).bytesPerElement:1,As=je.get(X).currentProgram.getUniforms();for(let bn=0;bn<An;bn++)As.setValue(G,"_gl_DrawID",bn),Nt.render(gn[bn]/wt,Ue[bn])}else if(K.isInstancedMesh)Nt.renderInstances(Oe,Yt,K.count);else if(Y.isInstancedBufferGeometry){let gn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ue=Math.min(Y.instanceCount,gn);Nt.renderInstances(Oe,Yt,Ue)}else Nt.render(Oe,Yt)};function Rf(E,z,Y,X){U!==null&&E.isNodeMaterial&&U.setObject(X,E),de===!0&&te.setState(E,Y,!1),E.transparent===!0&&E.side===Ut&&E.forceSinglePass===!1?(E.side=pn,E.needsUpdate=!0,Ma(E,z,X),E.side=Pi,E.needsUpdate=!0,Ma(E,z,X),E.side=Ut):Ma(E,z,X)}this.compile=function(E,z,Y=null){Y===null&&(Y=E),U!==null&&U.renderStart(E,z,Y),M=Q.get(Y),M.init(z),T.push(M),Y.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),E!==Y&&E.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Le=this.localClippingEnabled,de=te.init(this.clippingPlanes,Le),de===!0&&te.setGlobalState(this.clippingPlanes,z),U!==null&&ge.render(M.state.shadowsArray,Y,z);let X=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let xe=K.material;if(xe)if(Array.isArray(xe))for(let Fe=0;Fe<xe.length;Fe++){let _e=xe[Fe];Rf(_e,Y,z,K),X.add(_e)}else Rf(xe,Y,z,K),X.add(xe)}),M=T.pop(),U!==null&&U.renderEnd(),X},this.compileAsync=function(E,z,Y=null){let X=this.compile(E,z,Y);return new Promise(K=>{function xe(){if(X.forEach(function(Fe){let Re=je.get(Fe).currentProgram;(Re===void 0||Re.isReady())&&X.delete(Fe)}),X.size===0){K(E);return}setTimeout(xe,10)}gt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let Nh=null;function R0(E){Nh&&Nh(E)}function Cf(){ws.stop()}function Pf(){ws.start()}let ws=new jm;ws.setAnimationLoop(R0),typeof self<"u"&&ws.setContext(self),this.setAnimationLoop=function(E){Nh=E,le.setAnimationLoop(E),E===null?ws.stop():ws.start()},le.addEventListener("sessionstart",Cf),le.addEventListener("sessionend",Pf),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;U!==null&&U.renderStart(E,z);let Y=le.enabled===!0&&le.isPresenting===!0,X=F!==null&&(W===null||Y)&&F.begin(P,W);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(z),z=le.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,z,W),M=Q.get(E,T.length),M.init(z),M.state.textureUnits=$e.getTextureUnits(),T.push(M),ve.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?me.setFromArrayCamera(z):se.setFromProjectionMatrix(ve,jn,z.reversedDepth),Le=this.localClippingEnabled,de=te.init(this.clippingPlanes,Le),S=be.get(E,b.length),S.init(),b.push(S),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Fe=P.xr.getDepthSensingMesh();Fe!==null&&Dh(Fe,z,-1/0,P.sortObjects)}Dh(E,z,0,P.sortObjects),S.finish(),U!==null&&U.updateLights(M.state.lightsArray),P.sortObjects===!0&&S.sort(qe,Gt),xt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,xt&&Ne.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),de===!0&&te.beginShadows();let K=M.state.shadowsArray;if(ge.render(K,E,z),de===!0&&te.endShadows(),(X&&F.hasRenderPass())===!1){let Fe=S.opaque,_e=S.transmissive;if(M.setupLights(),z.isArrayCamera){let Re=z.cameras;if(_e.length>0)for(let We=0,Ze=Re.length;We<Ze;We++){let _t=Re[We];Lf(Fe,_e,E,_t)}xt&&Ne.render(E);for(let We=0,Ze=Re.length;We<Ze;We++){let _t=Re[We];If(S,E,_t,_t.viewport)}}else _e.length>0&&Lf(Fe,_e,E,z),xt&&Ne.render(E),If(S,E,z)}W!==null&&D===0&&($e.updateMultisampleRenderTarget(W),$e.updateRenderTargetMipmap(W)),X&&F.end(P),E.isScene===!0&&E.onAfterRender(P,E,z),Me.resetDefaultState(),V=-1,J=null,T.pop(),T.length>0?(M=T[T.length-1],$e.setTextureUnits(M.state.textureUnits),de===!0&&te.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?S=b[b.length-1]:S=null,U!==null&&U.renderEnd()};function Dh(E,z,Y,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Fe=z.isArrayCamera?me:se;if(!E.frustumCulled||E.intersectsFrustum(Fe)){X&&Ve.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ve);let _e=oe.update(E),Re=E.material;Re.visible&&S.push(E,_e,Re,Y,Ve.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Fe=z.isArrayCamera?me:se;if(!E.frustumCulled||E.intersectsFrustum(Fe)){let _e=oe.update(E),Re=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ve.copy(E.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ve.copy(_e.boundingSphere.center)),Ve.applyMatrix4(E.matrixWorld).applyMatrix4(ve)),Array.isArray(Re)){let We=_e.groups;for(let Ze=0,_t=We.length;Ze<_t;Ze++){let Oe=We[Ze],bt=Re[Oe.materialIndex];bt&&bt.visible&&S.push(E,_e,bt,Y,Ve.z,Oe,z)}}else Re.visible&&S.push(E,_e,Re,Y,Ve.z,null,z)}}}let xe=E.children;for(let Fe=0,_e=xe.length;Fe<_e;Fe++)Dh(xe[Fe],z,Y,X)}function If(E,z,Y,X){let{opaque:K,transmissive:xe,transparent:Fe}=E;M.setupLightsView(Y),de===!0&&te.setGlobalState(P.clippingPlanes,Y),X&&fe.viewport(ie.copy(X)),K.length>0&&ec(K,z,Y),xe.length>0&&ec(xe,z,Y),Fe.length>0&&ec(Fe,z,Y),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Lf(E,z,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Oe=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new vn(1,1,{generateMipmaps:!0,type:Oe?On:yn,minFilter:Zn,samples:Math.max(4,Lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let xe=M.state.transmissionRenderTarget[X.id],Fe=X.viewport||ie;xe.setSize(Fe.z*P.transmissionResolutionScale,Fe.w*P.transmissionResolutionScale);let _e=P.getRenderTarget(),Re=P.getActiveCubeFace(),We=P.getActiveMipmapLevel();P.setRenderTarget(xe),P.getClearColor(Z),ye=P.getClearAlpha(),ye<1&&P.setClearColor(16777215,.5),P.clear(),xt&&Ne.render(Y);let Ze=P.toneMapping;P.toneMapping=Ii;let _t=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),de===!0&&te.setGlobalState(P.clippingPlanes,X),ec(E,Y,X),$e.updateMultisampleRenderTarget(xe),$e.updateRenderTargetMipmap(xe),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let bt=0,Yt=z.length;bt<Yt;bt++){let Bt=z[bt],{object:Nt,geometry:gn,material:Ue,group:An}=Bt;if(Ue.side===Ut&&Nt.layers.test(X.layers)){let wt=Ue.side;Ue.side=pn,Ue.needsUpdate=!0,Nf(Nt,Y,X,gn,Ue,An),Ue.side=wt,Ue.needsUpdate=!0,Oe=!0}}Oe===!0&&($e.updateMultisampleRenderTarget(xe),$e.updateRenderTargetMipmap(xe))}P.setRenderTarget(_e,Re,We),P.setClearColor(Z,ye),_t!==void 0&&(X.viewport=_t),P.toneMapping=Ze}function ec(E,z,Y){let X=z.isScene===!0?z.overrideMaterial:null;for(let K=0,xe=E.length;K<xe;K++){let Fe=E[K],{object:_e,geometry:Re,group:We}=Fe,Ze=Fe.material;Ze.allowOverride===!0&&X!==null&&(Ze=X),_e.layers.test(Y.layers)&&Nf(_e,z,Y,Re,Ze,We)}}function Nf(E,z,Y,X,K,xe){U!==null&&K.isNodeMaterial&&U.setObject(E,K),E.onBeforeRender(P,z,Y,X,K,xe),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(P,z,Y,X,E,xe),K.transparent===!0&&K.side===Ut&&K.forceSinglePass===!1?(K.side=pn,K.needsUpdate=!0,P.renderBufferDirect(Y,z,X,K,E,xe),K.side=Pi,K.needsUpdate=!0,P.renderBufferDirect(Y,z,X,K,E,xe),K.side=Ut):P.renderBufferDirect(Y,z,X,K,E,xe),E.onAfterRender(P,z,Y,X,K,xe)}function Df(E){let z=0;for(let Y of E)Y.texture!==null&&z++;return z}function Ma(E,z,Y){z.isScene!==!0&&(z=mt);let X=je.get(E),K=M.state.lights,xe=M.state.shadowsArray,Fe=K.state.version,_e=ne.getParameters(E,K.state,xe,z,Y,M.state.lightProbeGridArray),Re=ne.getProgramCacheKey(_e),We=X.programs;X.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let Ze=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;X.envMap=C.get(E.envMap||X.environment,Ze),X.envMapRotation=X.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,We===void 0&&(E.addEventListener("dispose",lt),We=new Map,X.programs=We,X.programVariants=new Map);let _t=We.get(Re);if(_t!==void 0){if(X.currentProgram===_t&&X.lightsStateVersion===Fe)return Uf(E,_e),_t}else _e.uniforms=ne.getUniforms(E),U!==null&&E.isNodeMaterial&&U.build(E,Y,_e),E.onBeforeCompile(_e,P),_t=ne.acquireProgram(_e,Re),We.set(Re,_t),X.uniforms=_e.uniforms;let Oe=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=te.uniform),Uf(E,_e),X.needsLights=L0(E),X.lightsStateVersion=Fe,X.needsLights&&(Oe.ambientLightColor.value=K.state.ambient,Oe.sunLights.value=K.state.sun,Oe.sunLightShadows.value=K.state.sunShadow,Oe.directionalLights.value=K.state.directional,Oe.directionalLightShadows.value=K.state.directionalShadow,Oe.spotLights.value=K.state.spot,Oe.spotLightShadows.value=K.state.spotShadow,Oe.rectAreaLights.value=K.state.rectArea,Oe.ltc_1.value=K.state.rectAreaLTC1,Oe.ltc_2.value=K.state.rectAreaLTC2,Oe.pointLights.value=K.state.point,Oe.pointLightShadows.value=K.state.pointShadow,Oe.hemisphereLights.value=K.state.hemi,Oe.sunShadowMatrix.value=K.state.sunShadowMatrix,Oe.sunShadowCascade.value=K.state.sunShadowCascade,Oe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Oe.spotLightMatrix.value=K.state.spotLightMatrix,Oe.spotLightMap.value=K.state.spotLightMap,Oe.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=Df(M.state.lightProbeGridArray),X.currentProgram=_t,X.uniformsList=null,_t}function C0(E,z,Y,X,K){let xe=je.get(E),Fe=xe.currentProgram.id+","+X+","+K,_e=xe.programVariants.get(Fe);return _e===void 0?(_e=Ma(E,z,Y),xe.programVariants.set(Fe,_e)):(xe.currentProgram=_e,xe.uniformsList=null,xe.outputColorSpace=X,xe.toneMapping=K),_e}function Ff(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Zr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Uf(E,z){let Y=je.get(E);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function P0(E,z,Y,X,K){z.isScene!==!0&&(z=mt),$e.resetTextureUnits();let xe=z.fog,Fe=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,_e=W===null?P.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:dt.workingColorSpace,Re=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,We=C.get(X.envMap||Fe,Re),Ze=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,_t=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Oe=!!Y.morphAttributes.position,bt=!!Y.morphAttributes.normal,Yt=!!Y.morphAttributes.color,Bt=Ii;X.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Bt=P.toneMapping);let Nt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,gn=Nt!==void 0?Nt.length:0,Ue=je.get(X),An=M.state.lights;if(de===!0&&(Le===!0||E!==J)){let Ht=E===J&&X.id===V;te.setState(X,E,Ht)}let wt=!1,As=!1;X.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==An.state.version||K.isBatchedMesh&&Ue.batching===!1||!K.isBatchedMesh&&Ue.batching===!0||K.isBatchedMesh&&Ue.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ue.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ue.instancing===!1||!K.isInstancedMesh&&Ue.instancing===!0||K.isSkinnedMesh&&Ue.skinning===!1||!K.isSkinnedMesh&&Ue.skinning===!0||K.isInstancedMesh&&Ue.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ue.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ue.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ue.instancingMorph===!1&&K.morphTexture!==null||Ue.envMap!==We||X.fog===!0&&Ue.fog!==xe||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==te.numPlanes||Ue.numIntersection!==te.numIntersection)||Ue.vertexAlphas!==Ze||Ue.vertexTangents!==_t||Ue.morphTargets!==Oe||Ue.morphNormals!==bt||Ue.morphColors!==Yt||Ue.morphTargetsCount!==gn||Ue.numLightProbeGrids!==Df(M.state.lightProbeGridArray)?wt=!0:(Ue.outputColorSpace!==_e||Ue.toneMapping!==Bt)&&(As=!0):(wt=!0,Ue.__version=X.version);let bn=Ue.currentProgram;(wt===!0||As===!0)&&(bn=As===!0?C0(X,z,K,_e,Bt):Ma(X,z,K),U&&X.isNodeMaterial&&U.onUpdateProgram(X,bn,Ue));let tc=!1,ls=!1,Es=!1,Mt=bn.getUniforms(),un=Ue.uniforms;if(fe.useProgram(bn.program)&&(tc=!0,ls=!0,Es=!0),X.id!==V&&(V=X.id,ls=!0),tc||J!==E){fe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Mt.setValue(G,"projectionMatrix",E.projectionMatrix),Mt.setValue(G,"viewMatrix",E.matrixWorldInverse);let rn=Mt.map.cameraPosition;rn!==void 0&&rn.setValue(G,nt.setFromMatrixPosition(E.matrixWorld)),Lt.logarithmicDepthBuffer&&Mt.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Mt.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),J!==E&&(J=E,ls=!0,Es=!0)}if(Ue.needsLights&&(An.state.sunShadowMap.length>0&&Mt.setValue(G,"sunShadowMap",An.state.sunShadowMap,$e),An.state.directionalShadowMap.length>0&&Mt.setValue(G,"directionalShadowMap",An.state.directionalShadowMap,$e),An.state.spotShadowMap.length>0&&Mt.setValue(G,"spotShadowMap",An.state.spotShadowMap,$e),An.state.pointShadowMap.length>0&&Mt.setValue(G,"pointShadowMap",An.state.pointShadowMap,$e)),K.isSkinnedMesh){Mt.setOptional(G,K,"bindMatrix"),Mt.setOptional(G,K,"bindMatrixInverse");let Ht=K.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Mt.setValue(G,"boneTexture",Ht.boneTexture,$e))}K.isBatchedMesh&&(Mt.setOptional(G,K,"batchingTexture"),Mt.setValue(G,"batchingTexture",K._matricesTexture,$e),Mt.setOptional(G,K,"batchingIdTexture"),Mt.setValue(G,"batchingIdTexture",K._indirectTexture,$e),Mt.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&Mt.setValue(G,"batchingColorTexture",K._colorsTexture,$e));let si=Y.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&k.update(K,Y,bn),(ls||Ue.receiveShadow!==K.receiveShadow)&&(Ue.receiveShadow=K.receiveShadow,Mt.setValue(G,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(un.envMapIntensity.value=z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=eS()),ls){if(Mt.setValue(G,"toneMappingExposure",P.toneMappingExposure),Ue.needsLights&&I0(un,Es),xe&&X.fog===!0&&pe.refreshFogUniforms(un,xe),pe.refreshMaterialUniforms(un,X,Te,He,M.state.transmissionRenderTarget[E.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Ht=v,rn=0;for(let _i of M.state.lightProbeGridArray)_i.texture!==null&&(Ht.textures[rn]=_i.texture,Ht.min[rn]=_i.boundingBox.min,Ht.max[rn]=_i.boundingBox.max,Ht.resolution[rn]=_i.resolution,Ht.intensity[rn]=_i.intensity,rn++);for(let _i in Ht)Ht[_i].length=rn;un.probesSH.value=Ht.textures,un.probesMin.value=Ht.min,un.probesMax.value=Ht.max,un.probesResolution.value=Ht.resolution,un.probesIntensity.value=Ht.intensity}Zr.upload(G,Ff(Ue),un,$e)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Zr.upload(G,Ff(Ue),un,$e),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Mt.setValue(G,"center",K.center),Mt.setValue(G,"modelViewMatrix",K.modelViewMatrix),Mt.setValue(G,"normalMatrix",K.normalMatrix),Mt.setValue(G,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){let Ht=X.uniformsGroups;for(let rn=0,_i=Ht.length;rn<_i;rn++){let Of=Ht[rn];we.update(Of,bn),we.bind(Of,bn)}}return bn}function I0(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function L0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(E,z,Y){let X=je.get(E);X.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),je.get(E.texture).__webglTexture=z,je.get(E.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Y,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let Y=je.get(E);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,Y=0){W=E,O=z,D=Y;let X=null,K=!1,xe=!1;if(E){let _e=je.get(E);if(_e.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(G.FRAMEBUFFER,_e.__webglFramebuffer),ie.copy(E.viewport),he.copy(E.scissor),Pe=E.scissorTest,fe.viewport(ie),fe.scissor(he),fe.setScissorTest(Pe),V=-1;return}else if(_e.__webglFramebuffer===void 0)$e.setupRenderTarget(E);else if(_e.__hasExternalTextures)$e.rebindTextures(E,je.get(E.texture).__webglTexture,je.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ze=E.depthTexture;if(_e.__boundDepthTexture!==Ze){if(Ze!==null&&je.has(Ze)&&(E.width!==Ze.image.width||E.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(E)}}let Re=E.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(xe=!0);let We=je.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[z])?X=We[z][Y]:X=We[z],K=!0):E.samples>0&&$e.useMultisampledRTT(E)===!1?X=je.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?X=We[Y]:X=We,ie.copy(E.viewport),he.copy(E.scissor),Pe=E.scissorTest}else ie.copy(Ke).multiplyScalar(Te).round(),he.copy(ut).multiplyScalar(Te).round(),Pe=vt;if(Y!==0&&(X=A),fe.bindFramebuffer(G.FRAMEBUFFER,X)&&fe.drawBuffers(E,X),fe.viewport(ie),fe.scissor(he),fe.setScissorTest(Pe),K){let _e=je.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e.__webglTexture,Y)}else if(xe){let _e=z;for(let Re=0;Re<E.textures.length;Re++){let We=je.get(E.textures[Re]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Re,We.__webglTexture,Y,_e)}}else if(E!==null&&Y!==0){let _e=je.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,_e.__webglTexture,Y)}V=-1};function kf(E){let z=je.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=Lt.textureFormatReadable(E.format),z.__typeReadable=Lt.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,Y,X,K,xe,Fe,_e=0){if(!(E&&E.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=je.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Re=Re[Fe]),Array.isArray(Re)&&(Re=Re[0]),Re){let We=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,Re);try{let Ze=E.textures[_e],_t=Ze.format,Oe=Ze.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+_e);let bt=kf(Ze);if(bt.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-X&&Y>=0&&Y<=E.height-K&&G.readPixels(z,Y,X,K,ue.convert(_t),ue.convert(Oe),xe)}finally{fe.bindFramebuffer(G.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(E,z,Y,X,K,xe,Fe,_e=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=je.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Re=Re[Fe]),Array.isArray(Re)&&(Re=Re[0]),Re)if(z>=0&&z<=E.width-X&&Y>=0&&Y<=E.height-K){let We=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,Re);let Ze=E.textures[_e],_t=Ze.format,Oe=Ze.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+_e);let bt=kf(Ze);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Yt),G.bufferData(G.PIXEL_PACK_BUFFER,xe.byteLength,G.STREAM_READ),G.readPixels(z,Y,X,K,ue.convert(_t),ue.convert(Oe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(G.READ_FRAMEBUFFER,We);let Bt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await gm(G,Bt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Yt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xe),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Yt),G.deleteSync(Bt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Y=0){let X=Math.pow(2,-Y),K=Math.floor(E.image.width*X),xe=Math.floor(E.image.height*X),Fe=z!==null?z.x:0,_e=z!==null?z.y:0;$e.setTexture2D(E,0),fe.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,Fe,_e,K,xe),fe.unbindTexture()},this.copyTextureToTexture=function(E,z,Y=null,X=null,K=0,xe=0){let Fe,_e,Re,We,Ze,_t,Oe,bt,Yt,Bt=E.isCompressedTexture?E.mipmaps[xe]:E.image;if(Y!==null)Fe=Y.max.x-Y.min.x,_e=Y.max.y-Y.min.y,Re=Y.isBox3?Y.max.z-Y.min.z:1,We=Y.min.x,Ze=Y.min.y,_t=Y.isBox3?Y.min.z:0;else{let Mt=Math.pow(2,-K);Fe=Math.floor(E.width*Mt),_e=Math.floor(E.height*Mt),E.isDataArrayTexture?Re=Bt.depth:E.isData3DTexture?Re=Math.floor(Bt.depth*Mt):Re=1,We=0,Ze=0,_t=0}X!==null?(Oe=X.x,bt=X.y,Yt=X.z):(Oe=0,bt=0,Yt=0);let Nt=ue.convert(z.format),gn=ue.convert(z.type),Ue;z.isData3DTexture?($e.setTexture3D(z,0),Ue=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?($e.setTexture2DArray(z,0),Ue=G.TEXTURE_2D_ARRAY):($e.setTexture2D(z,0),Ue=G.TEXTURE_2D),fe.activeTexture(G.TEXTURE0),fe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),fe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),fe.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let An=fe.getParameter(G.UNPACK_ROW_LENGTH),wt=fe.getParameter(G.UNPACK_IMAGE_HEIGHT),As=fe.getParameter(G.UNPACK_SKIP_PIXELS),bn=fe.getParameter(G.UNPACK_SKIP_ROWS),tc=fe.getParameter(G.UNPACK_SKIP_IMAGES);fe.pixelStorei(G.UNPACK_ROW_LENGTH,Bt.width),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Bt.height),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,We),fe.pixelStorei(G.UNPACK_SKIP_ROWS,Ze),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,_t);let ls=E.isDataArrayTexture||E.isData3DTexture,Es=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Mt=je.get(E),un=je.get(z),si=je.get(Mt.__renderTarget),Ht=je.get(un.__renderTarget);fe.bindFramebuffer(G.READ_FRAMEBUFFER,si.__webglFramebuffer),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let rn=0;rn<Re;rn++)ls&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,je.get(E).__webglTexture,K,_t+rn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,je.get(z).__webglTexture,xe,Yt+rn)),G.blitFramebuffer(We,Ze,We+Fe,Ze+_e,Oe,bt,Oe+Fe,bt+_e,G.DEPTH_BUFFER_BIT,G.NEAREST);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||je.has(E)){let Mt=je.get(E),un=je.get(z);fe.bindFramebuffer(G.READ_FRAMEBUFFER,L),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,N);for(let si=0;si<Re;si++)ls?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Mt.__webglTexture,K,_t+si):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Mt.__webglTexture,K),Es?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,un.__webglTexture,xe,Yt+si):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,un.__webglTexture,xe),K!==0?G.blitFramebuffer(We,Ze,We+Fe,Ze+_e,Oe,bt,Oe+Fe,bt+_e,G.COLOR_BUFFER_BIT,G.NEAREST):Es?G.copyTexSubImage3D(Ue,xe,Oe,bt,Yt+si,We,Ze,Fe,_e):G.copyTexSubImage2D(Ue,xe,Oe,bt,We,Ze,Fe,_e);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Es?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(Ue,xe,Oe,bt,Yt,Fe,_e,Re,Nt,gn,Bt.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Ue,xe,Oe,bt,Yt,Bt.width,Bt.height,Re,Nt,Bt.data):G.texSubImage3D(Ue,xe,Oe,bt,Yt,Fe,_e,Re,Nt,gn,Bt):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,xe,Oe,bt,Fe,_e,Nt,gn,Bt.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,xe,Oe,bt,Bt.width,Bt.height,Nt,Bt.data):G.texSubImage2D(G.TEXTURE_2D,xe,Oe,bt,Fe,_e,Nt,gn,Bt);fe.pixelStorei(G.UNPACK_ROW_LENGTH,An),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,wt),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,As),fe.pixelStorei(G.UNPACK_SKIP_ROWS,bn),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,tc),xe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Ue),fe.unbindTexture()},this.initRenderTarget=function(E){je.get(E).__webglFramebuffer===void 0&&$e.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$e.setTextureCube(E,0):E.isData3DTexture?$e.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$e.setTexture2DArray(E,0):$e.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){O=0,D=0,W=null,fe.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var nS=new Float64Array(1),DA=new Int32Array(nS.buffer);function Sd(n,e){if(e===Ku)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Jr||e===No){let t=n.getIndex();if(t===null){let r=[],a=n.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);n.setIndex(r),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Jr)for(let r=1;r<=i;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(s),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function rg(n){let e=new Map,t=new Map,i=n.clone();return ag(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function ag(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)ag(n.children[i],e.children[i],t)}var lh=class extends Ci{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Pd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new hh(t,pt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new hh(t,pt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wd(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=is.extractUrlBase(e);a=is.resolveURL(l,this.path)}else a=is.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new zr(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ug){try{a[pt.KHR_BINARY_GLTF]=new qd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[pt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $d(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case pt.KHR_MATERIALS_UNLIT:a[u]=new Rd;break;case pt.KHR_DRACO_MESH_COMPRESSION:a[u]=new Xd(r,this.dracoLoader);break;case pt.KHR_TEXTURE_TRANSFORM:a[u]=new Kd;break;case pt.KHR_MESH_QUANTIZATION:a[u]=new jd;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function iS(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function Kt(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var pt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ed=class{constructor(e){this.parser=e,this.name=pt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new De(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],Cn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new vs(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new go(h),l.distance=u;break;case"spot":l=new mo(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Ui(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},Rd=class{constructor(){this.name=pt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ln}extendParams(e,t,i){let s=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Cn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,Ft))}return Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=Kt(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let i=Kt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let r=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ae(r,r)}return Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let i=Kt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let i=Kt(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Nd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let i=Kt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let i=Kt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let r=i.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Cn)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,Ft)),i.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let i=Kt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let i=Kt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let r=i.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],Cn),Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_IOR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let i=Kt(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Od=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let i=Kt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let r=i.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],Cn),i.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,Ft)),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=pt.EXT_MATERIALS_BUMP}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let i=Kt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=pt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Kt(this.parser,e,this.name)!==null?fn:null}extendMaterialParams(e,t){let i=Kt(this.parser,e,this.name);if(i===null)return Promise.resolve();let s=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(s)}},Gd=class{constructor(e){this.parser=e,this.name=pt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Hd=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},Vd=class{constructor(e){this.parser=e,this.name=pt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return i.loadTextureImage(e,a.source,c)}},hh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},Wd=class{constructor(e){this.name=pt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==$n.TRIANGLES&&l.mode!==$n.TRIANGLE_STRIP&&l.mode!==$n.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(let p of u){let x=new Ye,g=new B,m=new Pn,_=new B(1,1,1),y=new ja(p.geometry,p.material,d);for(let S=0;S<d;S++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,S),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,S),c.SCALE&&_.fromBufferAttribute(c.SCALE,S),y.setMatrixAt(S,x.compose(g,m,_));let v=null;for(let S in c)if(S==="_COLOR_0"){let M=c[S];y.instanceColor=new Jn(M.array,M.itemSize,M.normalized)}else if(S!=="TRANSLATION"&&S!=="ROTATION"&&S!=="SCALE"){if(v===null){let b=y.geometry;v=new Rt,v.name=b.name;for(let T in b.attributes)v.setAttribute(T,b.attributes[T]);for(let T in b.morphAttributes)v.morphAttributes[T]=b.morphAttributes[T];b.index!==null&&v.setIndex(b.index),v.morphTargetsRelative=b.morphTargetsRelative;for(let T of b.groups)v.addGroup(T.start,T.count,T.materialIndex);b.boundingBox!==null&&(v.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(v.boundingSphere=b.boundingSphere.clone()),v.drawRange.start=b.drawRange.start,v.drawRange.count=b.drawRange.count,v.userData=Object.assign({},b.userData),y.geometry=v}let M=c[S];v.setAttribute(S,new Jn(M.array,M.itemSize,M.normalized))}Zt.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},ug="glTF",Oo=12,og={JSON:1313821514,BIN:5130562},qd=class{constructor(e){this.name=pt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Oo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ug)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Oo,r=new DataView(e,Oo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===og.JSON){let l=new Uint8Array(e,Oo+a,o);this.content=i.decode(l)}else if(c===og.BIN){let l=Oo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=pt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=Jd[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Jd[h]||h.toLowerCase();if(a[h]!==void 0){let d=i.accessors[e.attributes[h]],f=ta[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],g=c[p];g!==void 0&&(x.normalized=g)}u(f)},o,l,Cn,d)})})}},Kd=class{constructor(){this.name=pt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},jd=class{constructor(){this.name=pt.KHR_MESH_QUANTIZATION}},uh=class extends Ri{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(i-t)/h,d=u*u,f=d*u,p=e*l,x=p-l,g=-2*f+3*d,m=f-d,_=1-g,y=m-d+u;for(let v=0;v!==o;v++){let S=a[x+v+o],M=a[x+v+c]*h,b=a[p+v+o],T=a[p+v]*h;r[v]=_*S+y*M+g*b+m*T}return r}},sS=new Pn,Yd=class extends uh{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return sS.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ta={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cg={9728:zt,9729:Vt,9984:Kr,9985:gl,9986:Ao,9987:Zn},lg={33071:Rn,33648:Mr,10497:Ti},Td={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Jd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ms={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rS={CUBICSPLINE:void 0,LINEAR:Ds,STEP:Ns},wd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aS(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ct({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Pi})),n.DefaultMaterial}function Ks(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Ui(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function oS(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],d=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=d),n.morphTargetsRelative=!0,n})}function cS(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lS(n){let e,t=n.extensions&&n.extensions[pt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ad(t.attributes):e=n.indices+":"+Ad(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Ad(n.targets[i]);return e}function Ad(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Zd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hS(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uS=new Ye,$d=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?(this.textureLoader=new Gs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new bo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return Ks(r,o,s),Ui(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[pt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(is.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Td[s.type],o=ta[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Jt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Td[s.type],l=ta[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=s.byteOffset||0,f=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,x,g;if(f&&f!==u){let m=Math.floor(d/f),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,y=t.cache.get(_);y||(x=new l(o,m*f,s.count*f/h),y=new Us(x,f/h),t.cache.add(_,y)),g=new ms(y,c,d%f/h,p)}else o===null?x=new l(s.count*c):x=new l(o,d,s.count*c),g=new Jt(x,c,p);if(s.sparse!==void 0){let m=Td.SCALAR,_=ta[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,S=new _(a[1],y,s.sparse.count*m),M=new l(a[2],v,s.sparse.count*c);o!==null&&(g=new Jt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,T=S.length;b<T;b++){let F=S[b];if(g.setX(F,M[b*c]),c>=2&&g.setY(F,M[b*c+1]),c>=3&&g.setZ(F,M[b*c+2]),c>=4&&g.setW(F,M[b*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=cg[d.magFilter]||Vt,h.minFilter=cg[d.minFilter]||Zn,h.wrapS=lg[d.wrapS]||Ti,h.wrapT=lg[d.wrapT]||Ti,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==zt&&h.minFilter!==Vt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=i.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(g){let m=new an(g);m.needsUpdate=!0,f(m)}),t.load(is.resolveURL(d,r.path),x,void 0,p)})})}let u=h.then(function(d){return l===!0&&o.revokeObjectURL(c),Ui(d,a),d.userData.mimeType=a.mimeType||hS(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=u,u}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[pt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[pt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[pt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new Fr,In.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new bs,In.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Ct}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[pt.KHR_MATERIALS_UNLIT]){let u=s[pt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Cn),o.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,Ft)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ut);let h=r.alphaMode||wd.OPAQUE;if(h===wd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===wd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ln&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ae(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ln&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ln){let u=r.emissiveFactor;o.emissive=new De().setRGB(u[0],u[1],u[2],Cn)}return r.emissiveTexture!==void 0&&a!==Ln&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Ft)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Ui(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ks(s,u,r),u})}createUniqueName(e){let t=Dt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[pt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return hg(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=lS(l),u=s[h];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[pt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=hg(new Rt,l,t),l.mode===$n.TRIANGLE_STRIP?d=d.then(f=>Sd(f,No)):l.mode===$n.TRIANGLE_FAN&&(d=d.then(f=>Sd(f,Jr))),s[h]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?aS(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],g=a[f],m,_=l[f];if(g.mode===$n.TRIANGLES||g.mode===$n.TRIANGLE_STRIP||g.mode===$n.TRIANGLE_FAN||g.mode===void 0){let y=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");y&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=y&&v?new Xa(x,_):new at(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(g.mode===$n.LINES)m=new Os(x,_);else if(g.mode===$n.LINE_STRIP)m=new ks(x,_);else if(g.mode===$n.LINE_LOOP)m=new Ya(x,_);else if(g.mode===$n.POINTS)m=new Ja(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(m.geometry.morphAttributes).length>0&&cS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),Ui(m,r),g.extensions&&Ks(s,m,g),t.assignFinalMaterial(m),u.push(m)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ks(s,u[0],r),u[0];let d=new Xt;r.extensions&&Ks(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Qt(th.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new ns(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Ui(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let d=new Ye;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ka(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],p=s.samplers[f.sampler],x=f.target,g=x.node,m=s.parameters!==void 0?s.parameters[p.input]:p.input,_=s.parameters!==void 0?s.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],g=u[4],m=[];for(let y=0,v=d.length;y<v;y++){let S=d[y],M=f[y],b=p[y],T=x[y],F=g[y];if(S===void 0)continue;S.updateMatrix&&S.updateMatrix();let P=i._createAnimationTracks(S,M,b,T,F);if(P)for(let R=0;R<P.length;R++)m.push(P[R])}let _=new fo(r,void 0,m);return Ui(_,s),_})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,uS)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new B().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Dr:l.length>1?h=new Xt:l.length===1?h=l[0]:h=new Zt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Ui(h,r),r.extensions&&Ks(i,h,r),r.matrix!==void 0){let u=new Ye;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Xt;i.name&&(r.name=s.createUniqueName(i.name)),Ui(r,i),i.extensions&&Ks(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++){let d=c[h];d.parent!==null?r.add(rg(d)):r.add(d)}let l=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof In||d instanceof an)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Ms[r.path]===Ms.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let h;switch(Ms[r.path]){case Ms.weights:h=Qi;break;case Ms.rotation:h=es;break;case Ms.translation:case Ms.scale:h=_s;break;default:i.itemSize===1?h=Qi:h=_s;break}let u=s.interpolation!==void 0?rS[s.interpolation]:Ds,d=this._getArrayFromAccessor(i);for(let f=0,p=c.length;f<p;f++){let x=new h(c[f]+"."+Ms[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Zd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof es?Yd:uh;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function dS(n,e,t){let i=e.attributes,s=new on;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new B(c[0],c[1],c[2]),new B(l[0],l[1],l[2])),o.normalized){let h=Zd(ta[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new B,c=new B;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Zd(ta[d.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new Un;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function hg(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=Jd[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return dt.workingColorSpace!==Cn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),Ui(n,e),dS(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?oS(n,e.targets,t):n})}var dg=(function(){var n="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(n),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var _=new Uint8Array(m.length),y=0;y<m.length;++y){var v=m.charCodeAt(y);_[y]=v>96?v-97:v>64?v-39:v+4}for(var S=0,y=0;y<m.length;++y)_[S++]=_[y]<60?i[_[y]]:(_[y]-60)*64+_[++y];return _.buffer.slice(0,S)}function c(m,_,y,v,S,M,b){var T=m.exports.sbrk,F=v+3&-4,P=T(F*S),R=T(M.length),U=new Uint8Array(m.exports.memory.buffer);U.set(M,R);var A=_(P,v,S,R,M.length);if(A==0&&b&&b(P,F,S),y.set(U.subarray(P,P+v*S)),T(P-T(0)),A!=0)throw new Error("Malformed buffer data: "+A)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function f(m){var _={object:new Worker(m),pending:0,requests:{}};return _.object.onmessage=function(y){var v=y.data;_.pending-=v.count,_.requests[v.id][v.action](v.value),delete _.requests[v.id]},_}function p(m){for(var _="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),y=new Blob([_],{type:"text/javascript"}),v=URL.createObjectURL(y),S=u.length;S<m;++S)u[S]=f(v);for(var S=m;S<u.length;++S)u[S].object.postMessage({});u.length=m,URL.revokeObjectURL(v)}function x(m,_,y,v,S){for(var M=u[0],b=1;b<u.length;++b)u[b].pending<M.pending&&(M=u[b]);return new Promise(function(T,F){var P=new Uint8Array(y),R=++d;M.pending+=m,M.requests[R]={resolve:T,reject:F},M.object.postMessage({id:R,count:m,size:_,source:P,mode:v,filter:S},[P.buffer])})}function g(m){var _=m.data;self.ready.then(function(y){if(!_.id)return self.close();try{var v=new Uint8Array(_.count*_.size);c(y,y.exports[_.mode],v,_.count,_.size,_.source,y.exports[_.filter]),self.postMessage({id:_.id,count:_.count,action:"resolve",value:v},[v.buffer])}catch(S){self.postMessage({id:_.id,count:_.count,action:"reject",value:S})}})}return{ready:a,supported:!0,useWorkers:function(m){p(m)},decodeVertexBuffer:function(m,_,y,v,S){c(r,r.exports.meshopt_decodeVertexBuffer,m,_,y,v,r.exports[l[S]])},decodeIndexBuffer:function(m,_,y,v){c(r,r.exports.meshopt_decodeIndexBuffer,m,_,y,v)},decodeIndexSequence:function(m,_,y,v){c(r,r.exports.meshopt_decodeIndexSequence,m,_,y,v)},decodeGltfBuffer:function(m,_,y,v,S,M){c(r,r.exports[h[S]],m,_,y,v,r.exports[l[M]])},decodeGltfBufferAsync:function(m,_,y,v,S){return u.length>0?x(m,_,y,h[v],l[S]):a.then(function(){var M=new Uint8Array(m*_);return c(r,r.exports[h[v]],M,m,_,y,r.exports[l[S]]),M})}}})();var Be={mass:1250,R:.3,final:4.1,L:2.6,maxSteer:.62,Ie:.25,clMax:350,clK:15,idle:880,stallRpm:380,limit:6300,grip:6200,width:1.75,rear:.8,front:3.5,wheelFace:.815,tire:.2,ratios:{R:-3.4,N:0,1:3.6,2:2.05,3:1.4,4:1.03,5:.8}},ti=60/(2*Math.PI),yt=(n,e,t)=>n<e?e:n>t?t:n;function fS(n,e){if(e<=n[0][0])return n[0][1];for(let t=1;t<n.length;t++)if(e<=n[t][0]){let i=n[t-1],s=n[t];return i[1]+(s[1]-i[1])*(e-i[0])/(s[0]-i[0])}return n[n.length-1][1]}var pS=[[400,90],[1e3,115],[2e3,125],[4e3,132],[5500,120],[6500,80]];function mS(n,e){return n<.01&&e>1200?0:1-Math.exp(-(.06+1.9*n+n*n+14*n*n*n*n)*1e3/Math.max(e,300))}function vf(n){let e=yt((.75-n)/.45,0,1);return e*e*(3-2*e)}var tt={yMin:-66,yMax:-54,up:[48,70],down:[16,38],grade:.1,dir:-1};function kg(n,e){return e<tt.yMin||e>tt.yMax?0:n>=tt.up[0]&&n<=tt.up[1]?tt.grade*tt.dir:n>=tt.down[0]&&n<=tt.down[1]?-tt.grade*tt.dir:0}function Og(){return{x:0,y:0,h:0,v:0,we:0,engine:!1,crank:0,gear:"N",clutch:0,gas:0,brake:0,hb:!0,steer:0,blink:0,blinkTurn:0,tc:0,fd:0,skid:!1,offroad:!1,belt:!1,hazard:!1,ev:[]}}function gS(){return{gasKey:!1,brakeKey:!1,clutchKey:!1,biteKey:!1,left:!1,right:!1,gasPtr:null,brakePtr:null,clutchPtr:null,wheelPtr:!1}}function na(n,e,t,i){return n<e?Math.min(e,n+t*i):Math.max(e,n-t*i)}function bS(n,e,t){if(n.gas=e.gasPtr!=null?e.gasPtr:na(n.gas,e.gasKey?1:0,e.gasKey?n.gas<.3?.85:.22:3,t),n.brake=e.brakePtr!=null?e.brakePtr:na(n.brake,e.brakeKey?1:0,e.brakeKey?1.7:5,t),e.clutchPtr!=null)n.clutch=e.clutchPtr;else if(e.clutchKey)n.clutch=na(n.clutch,1,4.5,t);else if(e.biteKey)n.clutch=na(n.clutch,.6,1.2,t);else{let i=n.clutch>.72?2.2:n.clutch>.32?Math.abs(n.v)>1.5?.8:.2:1.6;n.clutch=na(n.clutch,0,i,t)}if(!e.wheelPtr){let i=(e.right?1:0)-(e.left?1:0);i?n.steer=yt(n.steer+i*(Math.sign(n.steer)===-i?2.2:1.05)*t,-1,1):n.steer=na(n.steer,0,Math.min(1,Math.abs(n.v)/4)*1.25,t)}}function $o(n){let e=Math.abs(n.v),t=e>1?Math.atan(Be.L*7/(e*e)):Be.maxSteer;return yt(n.steer*Be.maxSteer,-t,t)}function xS(n,e,t){let i=Be.ratios[n.gear]*Be.final,s=vf(n.clutch),r=n.v/Be.R*i,a=0;i!==0&&s>0&&(a=Be.clMax*s*s*yt((n.we-r)/Be.clK,-1,1)),n.tc=a;let o=n.we*ti,c;if(n.crank>0)n.crank-=e,n.we=26,a=0,n.crank<=0&&(n.engine=!0,n.we=1050/ti,n.ev.push("started")),c=0;else if(n.engine){let _=yt((Be.idle-o)/350,0,.6),y=1-(1-mS(n.gas,o))*(1-_);o>Be.limit&&(y=0),c=y*fS(pS,o)-(7+o*.0075)}else c=-(38+o*.012);n.crank<=0&&(n.we=Math.max(0,n.we+(c-a)/Be.Ie*e),n.engine&&n.we*ti<Be.stallRpm&&(n.engine=!1,n.ev.push("stall:"+(n.hb?"hb":n.brake>.15?"brake":+n.gear>=2?"high":"fast"))));let l=a*i/Be.R,h=yt(l,-Be.grip,Be.grip);n.fd=h,n.skid=Math.abs(l)>Be.grip;let u=n.x+Math.cos(n.h)*1.3,d=n.y+Math.sin(n.h)*1.3,f=-Be.mass*9.81*kg(u,d)*Math.cos(n.h),p=-.42*n.v*Math.abs(n.v);n.v+=(h+f+p)/Be.mass*e;let g=(n.brake*9e3+(n.hb?4500:0)+(t?170:620))/Be.mass*e;n.v=Math.abs(n.v)<=g?0:n.v-Math.sign(n.v)*g;let m=n.v/Be.L*Math.tan($o(n))*e;n.h+=m,n.blink&&(n.blinkTurn+=Math.abs(m)),n.x+=n.v*Math.cos(n.h)*e,n.y+=n.v*Math.sin(n.h)*e}var Tt={x:130,y:90},fa="yard",jo=8,yf=[[-100,-60,100,-60],[100,-60,100,60],[100,60,-100,60],[-100,60,-100,-60],[-100,0,100,0],[0,-60,0,60]],Bg=[[-96,0,-8,0],[8,0,96,0],[0,-56,0,-8],[0,8,0,56],[-96,-60,-8,-60],[8,-60,96,-60],[-96,60,-8,60],[8,60,96,60],[-100,-56,-100,-8],[-100,8,-100,56],[100,-56,100,-8],[100,8,100,56]],Se={x0:-51.9,x1:-48.1,y0:4,y1:10.6},pa=[[-70,-30,4],[-40,-40,3.4],[-22,-22,3],[-78,-14,2.8],[60,-25,4],[30,-38,3.2],[80,-40,2.8],[-70,30,3.6],[-30,32,4],[-84,44,3],[22,44,3],[84,42,3.6],[-118,-70,4],[118,75,4],[-118,76,3.6],[118,-76,4]],Qo=[[32,16,34,20]],zg={WALL:Tt,TREES:pa,BLDS:Qo,hill:{...tt},keep:[[33,3,47,15],[70,-68,76,-63]]};function Mf(n){let e=n;return()=>(e=e*16807%2147483647)/2147483647}function Gg(n,e,t){if(n==="exam")return Ph(e,t);let i=99;for(let s of yf)i=Math.min(i,Wg(e,t,s)-jo/2);return Math.min(i,Math.max(Se.x0-e,e-Se.x1,Se.y0-t,t-Se.y1))}function Hg(n,e){let t=Mf(e==="exam"?7:3),i=n.WALL,s=n.keep||[];for(let r=-i.x+3;r<=i.x-3;r+=8)for(let a=-i.y+3;a<=i.y-3;a+=8){let o=r+(t()-.5)*5,c=a+(t()-.5)*5,l=2.4+t()*1.4,h=Math.min(i.x-Math.abs(o),i.y-Math.abs(c)),u=t();h<2.5+l*.4||u>(h<16?.65:.12)||Gg(e,o,c)<l*.5+3.5||n.BLDS.some(([d,f,p,x])=>o>d-l-2&&o<d+p+l+2&&c>f-l-2&&c<f+x+l+2)||s.some(([d,f,p,x])=>o>d-l&&o<p+l&&c>f-l&&c<x+l)||n.TREES.some(([d,f,p])=>Math.hypot(d-o,f-c)<p+l+1.5)||n.TREES.push([+o.toFixed(1),+c.toFixed(1),+l.toFixed(1)])}}Hg(zg,"yard");function Vg(){return[[Se.x0,Se.y0],[Se.x1,Se.y0],[Se.x0,Se.y1],[Se.x1,Se.y1],[Se.x0,(Se.y0+Se.y1)/2],[Se.x1,(Se.y0+Se.y1)/2]].map(([n,e])=>({x:n,y:e,vx:0,vy:0,hit:!1}))}function Wg(n,e,[t,i,s,r]){let a=s-t,o=r-i,c=yt(((n-t)*a+(e-i)*o)/(a*a+o*o),0,1),l=n-t-c*a,h=e-i-c*o;return Math.sqrt(l*l+h*h)}function _S(n,e){if(fa==="exam")return Ph(n,e)<=.3;for(let t of yf)if(Wg(n,e,t)<=jo/2+.3)return!0;return n>=Se.x0-.3&&n<=Se.x1+.3&&e>=Se.y0-.3&&e<=Se.y1+.3}function _h(n,e=0){let t=Math.cos(n.h),i=Math.sin(n.h),s=Be.width/2+e,r=[];for(let[a,o]of[[Be.front+e,s],[Be.front+e,-s],[-Be.rear-e,s],[-Be.rear-e,-s]])r.push([n.x+a*t-o*i,n.y+a*i+o*t]);return r}function vS(n){for(let[i,s]of _h(n)){if(Math.abs(i)>Tt.x||Math.abs(s)>Tt.y)return"wall";for(let[r,a,o,c]of Qo)if(i>r&&i<r+o&&s>a&&s<a+c)return"bld";for(let[r,a,o]of pa)if(Math.hypot(i-r,s-a)<o*.45)return"tree"}let e=n.x+Math.cos(n.h)*1.3,t=n.y+Math.sin(n.h)*1.3;for(let[i,s,r]of pa)if(Math.hypot(e-i,t-s)<r*.45+.8)return"tree";return null}var Ot=n=>Math.abs(n.v)*3.6,qg=(n,e)=>{let t=n.x+Math.cos(n.h)*1.3,i=n.y+Math.sin(n.h)*1.3;return Math.abs(t-e.x)<e.w/2&&Math.abs(i-e.y)<e.h/2},kt=n=>n.engine||n.crank>0?null:{m:"Máy đang tắt. Đạp côn rồi nổ máy.",hl:["clutch","ign"]},Nn=n=>e=>e.gear===n?null:{m:`Xe cần ở số ${n==="R"?"lùi (R)":n}. Đạp hết côn rồi vào số.`,hl:["clutch","shifter"]},Vo=n=>n.hb?{m:"Phanh tay vẫn đang kéo. Nhả phanh tay.",hl:["hb"]}:null,Qd=n=>n.hb?null:{m:"Phanh tay đã nhả quá sớm. Đạp phanh cho xe dừng rồi kéo lại phanh tay.",hl:["brake","hb"]},yS={clutch:["Space","giữ để đạp côn"],bite:["X","giữ ở điểm bám"],gas:["I","ga"],brake:["K","phanh"],hb:["H","phanh tay"],ign:["F","nổ máy"],steer:["J L","đánh lái"],bl:["Q","xi nhan trái"],br:["E","xi nhan phải"],belt:["T","dây an toàn"],haz:["G","đèn khẩn cấp"],view:["V","đổi góc nhìn"],look:["B","nhìn sau"],side:["Z C","nhìn trái, phải"]},Wo=(n={})=>Object.assign({engine:!0,gear:"N",hb:!1},n);function Xg(n="1",e=10){return[{t:`Đạp côn, vào số ${n}, nhả côn từ từ rồi thêm ga tới ${e} km/h`,why:"Khi xe bắt đầu bò mới thêm ga. Nhả côn nhanh là chết máy.",keys:["clutch","gas"],hl:["clutch","shifter","gas"],need:[kt,Vo],done:t=>t.gear===n&&Ot(t)>=e&&t.clutch<.25}]}function fg(n,e,t,i,s){let r=i>0,a=r?"phải":"trái";return{id:n,name:e,sub:t,pose:Wo({x:-72,y:2,h:0}),zone:s,steps:[...Xg("1",12),{t:"Đạp côn, lên số 2, nhả côn",why:"Số 2 đủ khỏe để qua giao lộ ở tốc độ thấp.",keys:["clutch","gas"],hl:["clutch","shifter"],need:[kt],done:o=>o.gear==="2"&&o.clutch<.25},{t:`Bật xi nhan ${a}`,why:"Báo cho xe xung quanh trước khi rẽ, cách giao lộ khoảng 30 m.",keys:[r?"br":"bl"],hl:[r?"blinkR":"blinkL"],done:o=>o.blink===i},{t:"Rà phanh, giữ dưới 15 km/h, tới vạch dừng",why:"Giảm tốc xong rồi mới rẽ. Nếu vòng tua tụt dưới 1000, đạp thêm côn cho khỏi giật.",keys:["brake","clutch"],hl:["brake"],need:[kt],done:o=>o.x>-14&&Ot(o)<16},{t:`Qua vạch thì đánh lái ${a}, đi tới ô sáng`,why:r?"Rẽ phải vòng hẹp: ôm sát lề phải, vào đúng làn bên phải của đường mới.":"Rẽ trái vòng rộng: đi qua tâm giao lộ rồi mới vào làn bên phải của đường mới.",keys:["steer","gas","brake"],hl:["wheel"],need:[kt],done:o=>qg(o,s)}]}}var ma=[{id:"start",name:"Nổ máy và xuất phát",sub:"Côn, số 1, điểm bám, xe bò đi",pose:{x:-85,y:2,h:0,engine:!1,gear:"N",hb:!0},steps:[{t:"Đạp hết côn và giữ nguyên",why:"Côn tách máy khỏi bánh xe. Luôn đạp côn trước khi nổ máy hoặc vào số.",keys:["clutch"],hl:["clutch"],done:n=>n.clutch>.85},{t:"Nổ máy, chân vẫn giữ côn",why:"Kim vòng tua lên khoảng 800 là máy đã chạy không tải.",keys:["ign","clutch"],hl:["ign"],done:n=>n.engine},{t:"Vào số 1",why:"Số 1 khỏe nhất, chuyên dùng để xuất phát.",keys:["clutch"],hl:["shifter"],need:[kt],done:n=>n.gear==="1"},{t:"Nhả phanh tay",why:"Côn vẫn đang đạp nên xe chưa đi đâu cả.",keys:["hb","clutch"],hl:["hb"],need:[kt,Nn("1")],done:n=>!n.hb},{t:"Nhả côn thật chậm cho tới khi xe bò",why:"Tới vùng “bám”, vòng tua tụt nhẹ và xe nhúc nhích. Đây là điểm quan trọng nhất của số sàn. Giữ X để dừng chân ở đó.",keys:["bite"],hl:["clutch"],need:[kt,Nn("1"),Vo],done:n=>Ot(n)>1.5},{t:"Nhả hết côn, xe tự chạy khoảng 6 km/h",why:"Không cần ga xe vẫn bò được trên đường bằng ở số 1.",keys:[],hl:["clutch"],need:[kt,Nn("1")],done:n=>n.clutch<.05&&Ot(n)>2},{t:"Đạp ga nhẹ tới 15 km/h",why:"Đạp ga từng chút. Vòng tua quá 3000 là đã đến lúc lên số.",keys:["gas"],hl:["gas"],need:[kt,Nn("1")],done:n=>Ot(n)>=15}]},{id:"up",name:"Lên số",sub:"Từ số 1 lên số 3 trên đường thẳng",pose:Wo({x:-92,y:62,h:0}),steps:[...Xg("1",12),{t:"Nhả ga, đạp côn, vào số 2",why:"Ba động tác liền nhau: chân phải rời ga, chân trái đạp côn, tay vào số.",keys:["clutch","gas"],hl:["gas","clutch","shifter"],need:[kt],done:n=>n.gear==="2"},{t:"Nhả côn, thêm ga tới 25 km/h",why:"Vòng tua tụt xuống khi vừa lên số là bình thường.",keys:["gas"],hl:["clutch","gas"],need:[kt,Nn("2")],done:n=>n.clutch<.15&&Ot(n)>=25},{t:"Nhả ga, đạp côn, vào số 3",why:"Lên số quanh 2000 đến 2500 vòng cho xe êm và đỡ tốn xăng.",keys:["clutch"],hl:["gas","clutch","shifter"],need:[kt],done:n=>n.gear==="3"},{t:"Nhả côn, thêm ga tới 40 km/h",why:"Chú ý vòng tua: cùng tốc độ, số cao thì máy quay chậm hơn.",keys:["gas"],hl:["clutch","gas"],need:[kt,Nn("3")],done:n=>n.clutch<.15&&Ot(n)>=40}]},{id:"down",name:"Về số và dừng xe",sub:"Rà phanh, về số, đạp côn đúng lúc",pose:Wo({x:-92,y:62,h:0}),steps:[{t:"Chạy tới 30 km/h ở số 3",why:"Đi lần lượt số 1, số 2 rồi số 3.",keys:["clutch","gas"],hl:["clutch","shifter","gas"],need:[kt,Vo],done:n=>n.gear==="3"&&Ot(n)>=30&&n.clutch<.25},{t:"Nhả ga, rà phanh xuống 18 km/h",why:"Phanh giảm tốc, số chỉ để máy kéo khỏe ở tốc độ mới.",keys:["brake"],hl:["brake"],done:n=>Ot(n)<=18},{t:"Đạp côn, về số 2, nhả côn",why:"Về số thấp hơn để máy không bị ì.",keys:["clutch"],hl:["clutch","shifter"],need:[kt],done:n=>n.gear==="2"&&n.clutch<.25},{t:"Phanh tiếp, dưới 10 km/h thì đạp hết côn",why:"Không đạp côn trước khi xe dừng là chết máy, vì bánh xe dừng kéo máy dừng theo.",keys:["brake","clutch"],hl:["brake","clutch"],done:n=>Ot(n)<10&&n.clutch>.8},{t:"Giữ côn, phanh tới khi xe dừng hẳn",why:"Đạp phanh đều chân, gần dừng thì nhả bớt cho xe khỏi giật.",keys:["brake","clutch"],hl:["brake"],done:n=>Ot(n)<.3},{t:"Về số N, nhả côn, kéo phanh tay",why:"Thứ tự đỗ xe an toàn. Số N rồi mới được nhả côn.",keys:["hb"],hl:["shifter","hb"],done:n=>n.gear==="N"&&n.hb&&n.clutch<.2}]},fg("right","Rẽ phải","Xi nhan, giảm tốc, ôm cua vào làn phải",1,{x:-2,y:30,w:6,h:9}),fg("left","Rẽ trái","Đi qua tâm giao lộ rồi mới vào làn",-1,{x:2,y:-30,w:6,h:9}),{id:"rev",name:"Lùi xe",sub:"Vào số R, lùi thẳng, đuôi xe đi theo vô lăng",pose:Wo({x:-20,y:2,h:0}),steps:[{t:"Đạp hết côn, vào số lùi R",why:"Chỉ vào R khi xe đã dừng hẳn. Đèn lùi trắng sẽ bật.",keys:["clutch"],hl:["clutch","shifter"],need:[kt],done:n=>n.gear==="R"},{t:"Nhả côn thật chậm, lùi thẳng 6 m",why:"Vạch cam sau đuôi xe là đường xe sẽ đi. Lùi bằng nửa côn, gần như không cần ga.",keys:["bite","brake"],hl:["clutch"],need:[kt,Nn("R"),Vo],done:(n,e)=>e.back>=6},{t:"Đánh lái phải: đuôi xe đi sang phải",why:"Khi lùi, đánh lái bên nào thì đuôi xe đi về bên đó. Đầu xe văng sang phía ngược lại.",keys:["steer"],hl:["wheel"],need:[kt,Nn("R")],done:(n,e)=>n.steer>.3&&e.back>=7&&Math.abs(n.h-e.h0)>.3},{t:"Đánh lái trái để kéo đuôi xe về",why:"Quan sát vạch cam đổi hướng ngay khi xoay vô lăng.",keys:["steer"],hl:["wheel"],need:[kt,Nn("R")],done:(n,e)=>n.steer<-.3&&n.v<-.1},{t:"Đạp côn và phanh, dừng xe",why:"Luôn đạp côn cùng phanh khi xe gần dừng ở số thấp.",keys:["clutch","brake"],hl:["clutch","brake"],done:n=>Ot(n)<.3&&n.clutch>.7}]},{id:"bay",name:"Lùi vào chuồng",sub:"Bài sa hình: lùi vào khung, không đụng cọc",pose:Wo({x:-46.4,y:1.7,h:0}),bay:!0,steps:[{t:"Đạp hết côn, vào số lùi R",why:"Xe đã đứng đúng vị trí. Chuồng nằm phía sau, bên phải xe.",keys:["clutch"],hl:["clutch","shifter"],need:[kt],done:n=>n.gear==="R"},{t:"Đánh hết lái phải trước khi xe lăn bánh",why:"Xoay vô lăng khi xe đứng yên cho đủ lái. Xe chưa đi thì không tự trả lái.",keys:["steer"],hl:["wheel"],done:n=>n.steer>.9},{t:"Giữ nguyên lái, nhả côn thật chậm cho xe lùi",why:"Vẫn giữ phím L (hoặc giữ vô lăng) vì vô lăng tự trả về khi xe chạy. Giữ X ở nửa côn cho xe đi chậm, theo vạch cam vào giữa hai cọc.",keys:["steer","bite","brake"],hl:["clutch","wheel"],need:[kt,Nn("R")],done:n=>{let e=Math.abs(((n.h+Math.PI/2)%(2*Math.PI)+2*Math.PI)%(2*Math.PI));return Math.min(e,2*Math.PI-e)<.18}},{t:"Xe thẳng với chuồng thì trả lái, lùi tiếp",why:"Thả phím lái để vô lăng tự về giữa. Sửa nhẹ nếu xe lệch.",keys:["steer","bite","brake"],hl:["wheel","clutch"],need:[kt,Nn("R")],done:n=>_h(n).every(([e,t])=>e>Se.x0&&e<Se.x1&&t>Se.y0&&t<Se.y1)},{t:"Đạp côn và phanh, dừng trong khung",why:"Toàn bộ thân xe phải nằm trong vạch trắng khi dừng hẳn.",keys:["clutch","brake"],hl:["clutch","brake"],need:[n=>_h(n).every(([e,t])=>e>Se.x0&&e<Se.x1&&t>Se.y0&&t<Se.y1)?null:{m:"Xe đã ra khỏi khung. Chỉnh lại cho cả thân xe nằm trong vạch trắng.",hl:["clutch","brake","wheel"]}],done:n=>Ot(n)<.3}]},{id:"hill",name:"Khởi hành ngang dốc",sub:"Dốc 10%, không để xe trôi lùi",pose:{x:58,y:-62,h:Math.PI,engine:!0,gear:"N",hb:!0},zone:{x:43,y:-62,w:9,h:3.8},steps:[{t:"Đạp hết côn, vào số 1",why:"Xe đang đứng giữa dốc, nhờ có phanh tay giữ lại.",keys:["clutch"],hl:["clutch","shifter"],need:[kt,Qd],done:n=>n.gear==="1"},{t:"Nhả côn tới điểm bám rồi giữ nguyên",why:"Giữ X. Vòng tua tụt nhẹ, đầu xe hơi trồi lên. Lúc này máy đã bắt đầu kéo xe.",keys:["bite"],hl:["clutch"],need:[kt,Nn("1"),Qd],done:n=>vf(n.clutch)>.03&&n.hb},{t:"Thêm ga tới khoảng 1800 vòng",why:"Dốc cần nhiều lực hơn đường bằng, không có ga là chết máy.",keys:["gas","bite"],hl:["gas"],need:[kt,Nn("1"),Qd],done:n=>n.we*ti>1500&&n.gas>.05},{t:"Vẫn giữ ga và nửa côn, nhả phanh tay",why:"Máy đã đỡ xe, nên xe không bị trôi lùi. Nếu xe vẫn trôi, thêm ga và nhả thêm chút côn.",keys:["hb"],hl:["hb"],need:[kt,Nn("1")],done:n=>!n.hb},{t:"Nhả côn dần, giữ ga, chạy lên đỉnh dốc",why:"Đi tới ô sáng trên đỉnh dốc.",keys:["gas"],hl:["clutch","gas"],need:[kt,Nn("1"),Vo],done:n=>qg(n,{x:43,y:-62,w:9,h:3.8})}]}],er={id:"free",name:"Lái tự do",sub:"Toàn bộ sân tập, không có bài",pose:{x:-85,y:2,h:0,engine:!1,gear:"N",hb:!0},steps:[]},j=n=>document.getElementById(n),I=Og(),Wt=gS(),H=null,ga=Vg(),ke=null,Oi=0,ca={},ba={stalls:0,cones:0},oa=0,gi=!1,Ie={heading:!0,path:!0,sound:!0,view:"cab",fovK:.47,chaseD:7.5,mini:!0},ya=new Set;try{ya=new Set(JSON.parse(localStorage.getItem("sts-done")||"[]"))}catch{}try{let n=JSON.parse(localStorage.getItem("sts2-opt")||"null");n&&Object.assign(Ie,n)}catch{}bi.n=0;function os(n,e){try{(window.dataLayer=window.dataLayer||[]).push(Object.assign({event:n},e))}catch{}}var Qn={c:0,k:0,sc:0,sk:0};addEventListener("pointerdown",()=>{Qn.c++},{capture:!0,passive:!0});addEventListener("keydown",n=>{n.repeat||Qn.k++},{capture:!0});function Kg(){let n=Qn.c-Qn.sc,e=Qn.k-Qn.sk;!n&&!e||(Qn.sc=Qn.c,Qn.sk=Qn.k,os("session_clicks",{click_count:n,key_count:e,click_total:Qn.c,key_total:Qn.k}))}document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"&&Kg()});addEventListener("pagehide",Kg);function xi(){try{localStorage.setItem("sts-done",JSON.stringify([...ya])),localStorage.setItem("sts2-opt",JSON.stringify(Ie))}catch{}}var en={x:0,y:0,a:0,z:13},dn={pitch:0,vp:0,roll:0,vr:0,spin:0,shake:0},MS=matchMedia("(prefers-reduced-motion:reduce)");function SS(n,e){if(!n)return;let t=Math.abs(I.v)>.05?Math.sign(I.v)*(I.brake*9e3+(I.hb?4500:0)):0,i=yt((I.fd-t)/Be.mass*.009,-.035,.035),s=yt(-I.v*I.v/Be.L*Math.tan($o(I))*.011,-.05,.05),r=Math.ceil(n*120-.05),a=n/r,o=9,c=.42;for(let h=0;h<r;h++)dn.vp+=(o*o*(i-dn.pitch)-2*c*o*dn.vp)*a,dn.pitch+=dn.vp*a,dn.vr+=(o*o*(s-dn.roll)-2*c*o*dn.vr)*a,dn.roll+=dn.vr*a;dn.spin=(dn.spin+yt(I.v/Be.R*n,-.36,.36))%(2*Math.PI);let l=I.engine&&I.gear!=="N"?yt((720-I.we*ti)/300,0,1)*vf(I.clutch):0;dn.shake=MS.matches?0:l*.0045*Math.sin(e*.06)}function TS(n){Object.assign(dn,{pitch:0,vp:0,roll:0,vr:0,shake:0}),Object.assign(I,Og(),{x:n.x,y:n.y,h:n.h,gear:n.gear,hb:n.hb,engine:n.engine,we:n.engine?Be.idle/ti:0}),I.ev=[],en.x=n.x,en.y=n.y,en.a=n.h,Wt.clutchPtr=Wt.gasPtr=Wt.brakePtr=null}function bi(n){ke=n,Yo="",Oi=0,gi=!1,oa=0,ba={stalls:0,cones:0},JS(n.exam?"exam":"yard"),C1(),H=null,Js=null,ua=0,j("coach").style.opacity=0;for(let e in qo)delete qo[e];ca={back:0,h0:n.pose.h,rollback:0},ga=n.exam?[]:Vg(),TS(n.pose),j("menu").hidden=!0,j("lessonBtns").hidden=!0,j("need").hidden=!0,j("examBox").hidden=!n.exam,j("dangerFlash").hidden=!0,n.exam&&$S(n),bi.n++&&os("lesson_start",{lesson_id:n.id,lesson_name:n.name}),jg()}function df(n){return n.map(e=>{let[t,i]=yS[e];return`<span><kbd>${t}</kbd> ${i}</span>`}).join("")}function vh(n){document.querySelectorAll("[data-hl]").forEach(e=>e.classList.toggle("glow",n.includes(e.dataset.hl)))}function jg(){if(j("lessonName").textContent=ke.name,ke.exam){j("dots").hidden=!0,cs();return}let n=ke.steps.length;if(j("dots").innerHTML=ke.steps.map((t,i)=>`<i class="${i<Oi||gi?"done":i===Oi?"cur":""}"></i>`).join(""),j("dots").hidden=n===0,ke===er){j("stepNo").textContent="Không có bài",j("stepText").textContent="Đi đâu tùy ý: cua, dốc, chuồng đều có sẵn",j("stepWhy").textContent="Máy tắt thì đạp côn rồi nổ máy là đi được.",j("stepKeys").innerHTML=df(["clutch","bite","gas","brake","steer","hb","ign","bl","br","view","look","side"])+"<span><kbd>1-5 R N</kbd> vào số</span>",vh([]);return}if(gi){j("stepNo").textContent="Hoàn thành",j("stepText").textContent=ke.name+": xong";let t=[`Chết máy ${ba.stalls} lần`];ke.bay&&t.push(`đụng ${ba.cones} cọc`),ke.id==="hill"&&t.push(`xe trôi lùi ${ca.rollback.toFixed(1)} m`),j("stepWhy").textContent=t.join(", ")+".",j("stepKeys").innerHTML="",vh([]);let i=ma[ma.indexOf(ke)+1];j("lessonBtns").hidden=!1,j("lessonBtns").innerHTML=(i?`<button class="primary" id="btnNext">Bài tiếp: ${i.name}</button>`:'<button class="primary" id="btnNext">Lái tự do</button>')+'<button class="ghost" id="btnAgain">Làm lại</button>',j("btnNext").onclick=()=>bi(i||er),j("btnAgain").onclick=()=>bi(ke);return}let e=ke.steps[Oi];j("stepNo").textContent=`BƯỚC ${Oi+1} / ${n}`,j("stepText").textContent=e.t,j("stepWhy").textContent=e.why,j("stepKeys").innerHTML=df(e.keys||[])}function wS(n){if(ke&&ke.exam){n1(n);return}if(!ke||ke===er||gi)return;I.v<0&&(ca.back+=-I.v*n),(ke.id==="bay"||ke.id==="rev")&&I.v<-1.5&&Pt("Lùi hơi nhanh. Rà phanh cho xe chậm lại.","warn","slowrev"),ke.id==="hill"&&!I.hb&&I.v<0&&(ca.rollback+=-I.v*n,ca.rollback>.6&&Pt("Xe đang trôi lùi. Thêm ga, nhả thêm chút côn.","warn","roll"));let e=ke.steps[Oi],t=null;for(let s of e.need||[])if(t=s(I),t)break;let i=j("need");if(t){i.textContent!==t.m&&(i.textContent=t.m),i.hidden=!1,yh(t.hl),oa=0;return}i.hidden=!0,yh(e.hl||[]),e.done(I,ca)?(oa+=n,oa>.18&&(oa=0,Oi++,ht.tick(880),Oi>=ke.steps.length&&(gi=!0,os("lesson_complete",{lesson_id:ke.id,lesson_name:ke.name,stalls:ba.stalls}),ya.add(ke.id),xi(),ht.done(),Pt("Hoàn thành bài!","good","done"),i.hidden=!0),jg())):oa=0}var Yo="";function yh(n){let e=n.join();e!==Yo&&(Yo=e,vh(n))}var ua=0,qo={};function Pt(n,e="",t=n){let i=performance.now();if(qo[t]&&i-qo[t]<3e3)return;qo[t]=i;let s=j("coach");s.textContent=n,s.className=e,s.style.opacity=1,ua=i+3400}function Mh(n){if(n===I.gear)return;if(n==="N"){I.gear="N",ht.clunk();return}if(I.clutch<.72){ht.grind(),Pt("Đạp hết côn rồi mới vào số.","bad","noclutch"),Yg("clutch");return}if(n==="R"&&I.v>.3){ht.grind(),Pt("Dừng hẳn xe rồi mới vào số lùi.","bad","norev");return}if(n!=="R"&&I.v<-.3){ht.grind(),Pt("Xe đang lùi. Dừng lại rồi mới vào số tiến.","bad","nofwd");return}if(Math.abs(I.v)/Be.R*Be.ratios[n]*Be.final*ti>6600){ht.grind(),Pt(`Xe đang nhanh quá so với số ${n}. Giảm tốc trước.`,"bad","over");return}I.gear=n,ht.clunk(),n==="R"&&Ie.view==="cab"&&Pt("Giữ B để ngoái nhìn phía sau. Gương đã hạ xuống để thấy bánh sau.","","cabrev")}function Yg(n){let e=document.querySelector(`[data-hl="${n}"]`);e&&(e.classList.add("glow"),setTimeout(()=>{e.classList.remove("glow"),Yo=""},1200))}function Jg(){if(ht.init(),I.engine){I.engine=!1,I.crank=0;return}if(!(I.crank>0)){if(I.gear!=="N"&&I.clutch<.72){Pt("Đang vào số. Đạp hết côn hoặc về số N rồi mới nổ máy.","bad","startgear"),Yg("clutch"),ht.clunk();return}I.crank=.55,ht.starter()}}function Zg(){I.hb=!I.hb,ht.clunk()}function Sh(n){I.blink=I.blink===n?0:n,I.blinkTurn=0,ht.tick(620)}function $g(){I.belt=!I.belt,ht.tick(900)}function Qg(){I.hazard=!I.hazard,ht.tick(620)}var pg={Digit1:"1",Digit2:"2",Digit3:"3",Digit4:"4",Digit5:"5",Numpad1:"1",Numpad2:"2",Numpad3:"3",Numpad4:"4",Numpad5:"5",KeyR:"R",KeyN:"N",Digit0:"N",Numpad0:"N"};addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;let e=n.code;if(!j("welcome").hidden){e==="Escape"&&Ef();return}if(e==="Escape"){j("menu").hidden=!0,Zs(!0);return}if(!xa()){switch(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e)&&n.preventDefault(),ht.init(),e){case"KeyI":case"ArrowUp":Wt.gasKey=!0;break;case"KeyK":case"ArrowDown":Wt.brakeKey=!0;break;case"KeyJ":case"ArrowLeft":Wt.left=!0;break;case"KeyL":case"ArrowRight":Wt.right=!0;break;case"Space":Wt.clutchKey=!0;break;case"KeyX":Wt.biteKey=!0;break;case"KeyB":st.back=!0;break;case"KeyZ":st.side=-1;break;case"KeyC":st.side=1;break}n.repeat||(e==="KeyV"&&n0(),e==="KeyM"&&s0(),e==="KeyU"&&i0(),pg[e]&&Mh(pg[e]),e==="KeyT"&&$g(),e==="KeyG"&&Qg(),e==="KeyF"&&Jg(),e==="KeyH"&&Zg(),e==="KeyQ"&&Sh(-1),e==="KeyE"&&Sh(1))}});addEventListener("keyup",n=>{let e=n.code;switch(e==="Space"&&n.preventDefault(),e){case"KeyI":case"ArrowUp":Wt.gasKey=!1;break;case"KeyK":case"ArrowDown":Wt.brakeKey=!1;break;case"KeyJ":case"ArrowLeft":Wt.left=!1;break;case"KeyL":case"ArrowRight":Wt.right=!1;break;case"Space":Wt.clutchKey=!1;break;case"KeyX":Wt.biteKey=!1;break;case"KeyB":st.back=!1;break;case"KeyZ":st.side<0&&(st.side=0);break;case"KeyC":st.side>0&&(st.side=0);break}});addEventListener("blur",()=>{st.back=!1,st.side=0,Object.assign(Wt,{gasKey:!1,brakeKey:!1,clutchKey:!1,biteKey:!1,left:!1,right:!1})});function xa(){return!ee.ready||!j("menu").hidden||!j("welcome").hidden||!!Qs}function tr(n,e){n.addEventListener("pointerdown",t=>{t.button||xa()||(ht.init(),e())}),n.addEventListener("click",t=>{t.detail===0&&!xa()&&(ht.init(),e()),n.blur&&n.blur()})}var e0={};document.querySelectorAll(".pedal").forEach(n=>{let e=n.dataset.p,t=n.querySelector(".track"),i=e+"Ptr";e0[e]={plate:n.querySelector(".plate"),fill:n.querySelector(".fill"),pv:n.querySelector(".pv"),track:t};let s=a=>{let o=t.getBoundingClientRect();return yt((a.clientY-o.top-15)/(o.height-30),0,1)};t.addEventListener("pointerdown",a=>{ht.init(),t.setPointerCapture(a.pointerId),Wt[i]=s(a),a.preventDefault()}),t.addEventListener("pointermove",a=>{Wt[i]!=null&&(Wt[i]=s(a))});let r=()=>{Wt[i]=null};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",r)});{let n={1:[25,25],3:[60,25],5:[95,25],N:[60,75],2:[25,125],4:[60,125],R:[95,125]},e=j("slots");for(let t in n){let[i,s]=n[t],r=document.createElementNS("http://www.w3.org/2000/svg","g");r.setAttribute("class","slot"),r.setAttribute("role","button"),r.setAttribute("tabindex","0"),r.setAttribute("aria-label",t==="N"?"Số mo":t==="R"?"Số lùi":"Số "+t),r.innerHTML=`<rect class="hit" x="${i-17.5}" y="${s-25}" width="35" height="50"></rect><circle cx="${i}" cy="${s}" r="16"></circle><text x="${i}" y="${s}">${t}</text>`,tr(r,()=>Mh(t)),r.addEventListener("keydown",a=>{a.key==="Enter"&&Mh(t)}),e.appendChild(r)}window.__POS=n}tr(j("btnIgn"),Jg);tr(j("btnHb"),Zg);tr(j("blinkL"),()=>Sh(-1));tr(j("blinkR"),()=>Sh(1));tr(j("btnBelt"),$g);tr(j("btnHaz"),Qg);j("btnRestart").onclick=n=>{bi(ke),n.currentTarget.blur()};j("btnMin").onclick=n=>{let e=j("lesson").classList.toggle("min");n.currentTarget.textContent=e?"Mở rộng":"Thu gọn",n.currentTarget.setAttribute("aria-pressed",e),n.currentTarget.blur()};function t0(){let n=j("menuList");n.innerHTML="";let e=(s,r)=>{let a=document.createElement("button"),o=ya.has(s.id);a.className="mitem"+(o?" done":""),a.innerHTML=`<span class="tick">${o?"✓":r}</span><span><b>${s.name}</b><small>${s.sub}</small></span>`,a.onclick=()=>bi(s),n.appendChild(a)},t=s=>{let r=document.createElement("div");r.className="mhead",r.textContent=s,n.appendChild(r)};ma.forEach((s,r)=>e(s,r+1)),e(er,""),t("Thi sa hình hạng B"),e(Tf,""),t("Luyện từng bài thi"),Ih.forEach(s=>e(s,Vn[s.ids[0]].no||"!"));let i=document.createElement("p");i.className="mnote",i.textContent=zS,n.appendChild(i),j("menu").hidden=!1}j("lessonName").onclick=t0;j("menuClose").onclick=()=>{j("menu").hidden=!0};j("menu").addEventListener("click",n=>{n.target===j("menu")&&(j("menu").hidden=!0)});function n0(){Ie.view={cab:"chase",chase:"top",top:"cab"}[Ie.view]||"cab",st.back=!1,st.side=0,st.drag=0,st.yaw=0,st.pitch=0,Js=null,Fn(),xi()}j("optView").onclick=n=>{n0(),n.currentTarget.blur()};{let n=j("btnLook");n.addEventListener("pointerdown",o=>{n.setPointerCapture(o.pointerId),st.back=!0,o.preventDefault()});let e=()=>{st.back=!1};n.addEventListener("pointerup",e),n.addEventListener("pointercancel",e);let t=j("world"),i=null,s=0,r=null;t.addEventListener("pointerdown",o=>{if(xa())return;ht.init(),t.setPointerCapture(o.pointerId);let c=G1(),l=Math.hypot(o.clientX-c.x,(o.clientY-c.y)*1.15);c.ok&&l<c.r*1.25&&l>c.r*.35?(r={x:c.x,y:c.y,a:Math.atan2(o.clientY-c.y,o.clientX-c.x)},Wt.wheelPtr=!0,t.style.cursor="grabbing"):Ie.view!=="top"&&(i=o.clientX,s=o.clientY)}),t.addEventListener("pointermove",o=>{if(r){let l=Math.atan2(o.clientY-r.y,o.clientX-r.x),h=l-r.a;h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI),r.a=l,I.steer=yt(I.steer+h/(3*Math.PI),-1,1);return}if(i==null)return;let c=Ie.view==="chase"?Math.PI:2.2;st.drag=yt(st.drag-(o.clientX-i)*.0045,-c,c),st.pitch=yt(st.pitch+(o.clientY-s)*.003,-.7,.5),i=o.clientX,s=o.clientY});let a=()=>{r&&(r=null,Wt.wheelPtr=!1,t.style.cursor=""),i=null,st.drag=0,st.pitch=0};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a)}function Fn(){let n=Ie.view==="cab",e=Ie.view==="top";j("optView").firstChild.textContent={top:"Vào khoang lái ",cab:"Nhìn từ ngoài xe ",chase:"Nhìn từ trên cao "}[Ie.view],j("optCam").hidden=!e,j("btnLook").hidden=!n,j("optFov").hidden=!n,j("optPath").hidden=n;{let t=xh.reduce((i,s)=>Math.abs(s[0]-Ie.fovK)<Math.abs(i[0]-Ie.fovK)?s:i);j("optFov").textContent="Tầm nhìn "+t[1]}j("mini").hidden=!Ie.mini,j("view").classList.toggle("an",Ie.hud===!1),j("optHud").firstChild.textContent=Ie.hud===!1?"Hiện bảng nút ":"Ẩn bảng nút ",j("optMini").setAttribute("aria-pressed",Ie.mini);{let t=Lh();j("optHinh").textContent=t?"Hình Nhẹ":"Hình Đẹp",j("optHinh").title=(Ie.hinh?"Anh chị đang tự chọn mức này. ":"Web tự chọn theo máy. ")+(t?"Bấm để chuyển sang hình Đẹp.":"Bấm để chuyển sang hình Nhẹ, chạy mượt hơn.")}j("optCam").textContent=Ie.heading?"Xe luôn hướng lên":"Bản đồ cố định",j("optPath").setAttribute("aria-pressed",Ie.path),j("optSnd").setAttribute("aria-pressed",Ie.sound)}j("optFov").onclick=n=>{let e=xh.findIndex(t=>Math.abs(t[0]-Ie.fovK)<.03);Ie.fovK=xh[(e+1)%xh.length][0],Fn(),xi(),n.currentTarget.blur()};j("world").addEventListener("wheel",n=>{n.preventDefault();let e=n.deltaY>0;Ie.view==="top"?Ie.topK=yt((Ie.topK||1)*(e?.93:1.08),.35,2.4):Ie.view==="chase"?Ie.chaseD=yt(Ie.chaseD*(e?1.08:.93),4.5,18):Ie.fovK=yt(Ie.fovK*(e?.95:1.05),.36,.8),Fn(),clearTimeout(Fn.t),Fn.t=setTimeout(xi,400)},{passive:!1});j("optHinh").onclick=n=>{Ie.hinh=Lh()?"dep":"nhe",wf(),Fn(),xi(),n.currentTarget.blur()};function i0(){Ie.hud=Ie.hud===!1,Fn(),xi()}j("optHud").onclick=n=>{i0(),n.currentTarget.blur()};function s0(){Ie.mini=!Ie.mini,Fn(),xi()}j("optMini").onclick=n=>{s0(),n.currentTarget.blur()};j("optCam").onclick=n=>{Ie.heading=!Ie.heading,Fn(),xi(),n.currentTarget.blur()};j("optPath").onclick=n=>{Ie.path=!Ie.path,Fn(),xi(),n.currentTarget.blur()};j("optSnd").onclick=n=>{Ie.sound=!Ie.sound,ht.init(),Fn(),xi(),n.currentTarget.blur()};var ht={ac:null,init(){if(this.ac){this.ac.state==="suspended"&&this.ac.resume();return}let n=window.AudioContext||window.webkitAudioContext;if(n)try{let e=this.ac=new n;this.master=e.createGain(),this.master.gain.value=.55,this.master.connect(e.destination),this.eg=e.createGain(),this.eg.gain.value=0,this.flt=e.createBiquadFilter(),this.flt.type="lowpass",this.flt.frequency.value=300,this.o1=e.createOscillator(),this.o1.type="sawtooth",this.o2=e.createOscillator(),this.o2.type="square";let t=e.createGain();t.gain.value=.55,this.o1.connect(this.flt),this.o2.connect(t),t.connect(this.flt),this.flt.connect(this.eg),this.eg.connect(this.master),this.o1.start(),this.o2.start();let i=e.sampleRate*.5,s=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);for(let h=0;h<i;h++)r[h]=Math.random()*2-1;this.noise=s;let a=e.createBuffer(1,e.sampleRate*3,e.sampleRate),o=a.getChannelData(0);for(let h=0;h<o.length;h++)o[h]=Math.random()*2-1;let c=e.createBufferSource();c.buffer=a,c.loop=!0;let l=(h,u,d)=>{let f=e.createBiquadFilter(),p=e.createGain();return f.type=h,f.frequency.value=u,f.Q.value=d,p.gain.value=0,c.connect(f),f.connect(p),p.connect(this.master),{b:f,g:p}};this.road=l("lowpass",200,.5),this.wind=l("bandpass",650,.6),this.squeal=l("bandpass",1050,5),c.start()}catch{this.ac=null}},tone(n,e,t=.12,i="sine",s){if(!this.ac||!Ie.sound)return;let r=this.ac,a=r.createOscillator(),o=r.createGain();a.type=i,a.frequency.value=n,s&&a.frequency.exponentialRampToValueAtTime(s,r.currentTime+e),o.gain.setValueAtTime(t,r.currentTime),o.gain.exponentialRampToValueAtTime(8e-4,r.currentTime+e),a.connect(o),o.connect(this.master),a.start(),a.stop(r.currentTime+e)},nz(n,e,t,i){if(!this.ac||!Ie.sound)return;let s=this.ac,r=s.createBufferSource(),a=s.createBiquadFilter(),o=s.createGain();r.buffer=this.noise,r.loop=!0,a.type="bandpass",a.frequency.value=e,a.Q.value=t,o.gain.setValueAtTime(i,s.currentTime),o.gain.exponentialRampToValueAtTime(.001,s.currentTime+n),r.connect(a),a.connect(o),o.connect(this.master),r.start(),r.stop(s.currentTime+n)},tick(n=700){this.tone(n,.05,.1,"square")},clunk(){this.tone(130,.09,.28,"triangle",60),this.nz(.05,1200,1,.1)},grind(){this.nz(.32,2600,6,.5),this.tone(420,.3,.08,"sawtooth",280)},starter(){for(let n=0;n<6;n++)setTimeout(()=>this.tone(95,.075,.2,"sawtooth",70),n*85)},thud(){this.tone(75,.3,.45,"sine",32),this.nz(.15,300,1,.25)},done(){this.tone(660,.14,.14),setTimeout(()=>this.tone(990,.24,.14),130)},update(){if(!this.ac)return;let n=I.we*ti,e=this.ac.currentTime,t=I.engine&&Ie.sound,i=Math.max(18,n/30);if(this.o1.frequency.setTargetAtTime(i,e,.02),this.o2.frequency.setTargetAtTime(i/2,e,.02),this.flt.frequency.setTargetAtTime(170+n*.22+I.gas*500,e,.04),this.eg.gain.setTargetAtTime(t?.1+I.gas*.14+Math.min(n/6500,1)*.07:0,e,.04),!this.road)return;let s=Ie.sound&&!xa()?Math.abs(I.v):0,r=Ie.view==="cab"?.7:1,a=I.offroad?1.8:1;this.road.b.frequency.setTargetAtTime((300+s*60)*r*(I.offroad?1.5:1),e,.08),this.road.g.gain.setTargetAtTime(Math.pow(Math.min(s/17,1),.9)*.75*r*a,e,.08),this.wind.g.gain.setTargetAtTime(Math.pow(yt((s-5)/17,0,1),2)*.2*r,e,.15),this.squeal.g.gain.setTargetAtTime(s>.1&&I.skid?.75*r:0,e,.03)}};document.addEventListener("visibilitychange",()=>{ht.ac&&(document.hidden?ht.ac.suspend():ht.ac.resume())});var AS=()=>Math.min(window.devicePixelRatio||1,2);function ES(n){let e=n.getBoundingClientRect(),t=AS(),i=Math.round(e.width*t),s=Math.round(e.height*t);return(n.width!==i||n.height!==s)&&(n.width=i,n.height=s),{w:e.width,h:e.height,d:t}}function ef(n,e,t,i){let s=document.createElement("canvas");s.width=s.height=t;let r=s.getContext("2d");r.fillStyle=n,r.fillRect(0,0,t,t);let a=7,o=()=>(a=a*16807%2147483647)/2147483647;for(let[h,u,d]of e){r.fillStyle=h;for(let f=0;f<u;f++)r.beginPath(),r.arc(o()*t,o()*t,o()*d+.4,0,7),r.fill()}let c=document.createElement("canvas").getContext("2d"),l=c.createPattern(s,"repeat");return l.setTransform(new DOMMatrix().scale(i)),l.src=s,l.metres=t/i,l}var Jo={grass:ef("#5c7a44",[["#54703e",900,2.6],["#67864c",800,2],["#4c6838",260,3.2]],256,1/9),out:ef("#47603a",[["#3f5634",800,2.6],["#50693f",500,2]],256,1/9),road:ef("#3b4045",[["#34383d",1400,1.3],["#454a50",1200,1.1],["#2d3135",300,1.5]],256,1/18)};function Bo(n,e,t,i,s){n.moveTo(e,t),n.lineTo(i,s)}function RS(n){if(fa==="exam"){YS(n);return}n.fillStyle=Jo.grass,n.fillRect(-Tt.x,-Tt.y,Tt.x*2,Tt.y*2),n.lineJoin="round",n.lineCap="butt";let e=()=>{n.beginPath(),n.moveTo(-100,-60),n.lineTo(100,-60),n.lineTo(100,60),n.lineTo(-100,60),n.closePath(),n.moveTo(-100,0),n.lineTo(100,0),n.moveTo(0,-60),n.lineTo(0,60)};n.strokeStyle="#eceee8",n.lineWidth=jo+.3,e(),n.stroke(),n.strokeStyle=Jo.road,n.lineWidth=jo,e(),n.stroke();let t=(i,s,r)=>{n.save(),n.beginPath(),n.rect(i,-64,s-i,8),n.clip(),n.fillStyle=r?"#00000033":"#ffffff14",n.fillRect(i,-64,s-i,8),n.strokeStyle="#ffb53d66",n.lineWidth=.35;for(let a=i+1;a<s;a+=3){n.beginPath();let o=r?-1:1;n.moveTo(a-o,-63.4),n.lineTo(a+o*.5,-60),n.lineTo(a-o,-56.6),n.stroke()}n.restore()};t(tt.up[0],tt.up[1],!0),t(tt.down[0],tt.down[1],!1),n.fillStyle="#ffffff10",n.fillRect(tt.down[1],-64,tt.up[0]-tt.down[1],8),n.strokeStyle="#f0c23c",n.lineWidth=.16,n.setLineDash([2,2]),n.beginPath();for(let i of Bg)Bo(n,...i);n.stroke(),n.setLineDash([]),n.strokeStyle="#f4f5f0",n.lineWidth=.45,n.beginPath(),Bo(n,-8,0,-8,4),Bo(n,8,0,8,-4),Bo(n,0,-8,-4,-8),Bo(n,0,8,4,8),n.stroke(),n.beginPath(),n.moveTo(52,-64),n.lineTo(52,-60),n.stroke(),n.fillStyle="#ffffff0d",n.fillRect(Se.x0,Se.y0,Se.x1-Se.x0,Se.y1-Se.y0),n.strokeStyle="#f4f5f0",n.lineWidth=.14,n.beginPath(),n.moveTo(Se.x0,Se.y0),n.lineTo(Se.x0,Se.y1),n.lineTo(Se.x1,Se.y1),n.lineTo(Se.x1,Se.y0),n.stroke(),Th(n,"CHUỒNG",(Se.x0+Se.x1)/2,Se.y1+1.5,.8,"#f4f5f0cc"),Th(n,"DỐC 10%",59,-54,.95,"#ffb53d"),r0(n)}function r0(n){n.strokeStyle="#c9ced1",n.lineWidth=.5,n.setLineDash([3,1.2]),n.strokeRect(-Tt.x,-Tt.y,Tt.x*2,Tt.y*2),n.setLineDash([]);for(let[e,t,i,s]of Qo)n.fillStyle="#00000033",n.fillRect(e+.8,t+.8,i,s),n.fillStyle="#b5543c",n.fillRect(e,t,i,s),n.fillStyle="#c76750",n.fillRect(e,t,i,s/2),n.strokeStyle="#8f3f2c",n.lineWidth=.25,n.strokeRect(e,t,i,s),n.beginPath(),n.moveTo(e,t+s/2),n.lineTo(e+i,t+s/2),n.stroke(),Th(n,"TRƯỜNG LÁI",e+i/2,t+s/2,2,"#fff4e6");for(let[e,t,i]of pa)n.fillStyle="#00000030",n.beginPath(),n.arc(e+.7,t+.7,i,0,7),n.fill(),n.fillStyle="#3c6030",n.beginPath(),n.arc(e,t,i,0,7),n.fill(),n.fillStyle="#4c7a3a",n.beginPath(),n.arc(e-i*.2,t-i*.2,i*.68,0,7),n.fill(),n.fillStyle="#5d9046",n.beginPath(),n.arc(e-i*.34,t-i*.34,i*.35,0,7),n.fill()}function Th(n,e,t,i,s,r){n.save(),n.translate(t,i),Ie.heading&&n.rotate(en.a+Math.PI/2),n.scale(s/20,s/20),n.fillStyle=r,n.font='700 20px "Chakra Petch","Segoe UI",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText(e,0,0),n.restore()}function CS(n){for(let e of ga)n.fillStyle="#00000040",n.beginPath(),n.arc(e.x+.05,e.y+.05,.26,0,7),n.fill(),n.fillStyle=e.hit?"#8d4a24":"#ff7a1a",n.beginPath(),n.arc(e.x,e.y,.24,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(e.x,e.y,.11,0,7),n.fill()}function PS(n,e){let t=ke&&!gi&&ke.zone;if(!t)return;let i=.5+.5*Math.sin(e/300);n.fillStyle=`rgba(255,181,61,${.18+i*.22})`,n.fillRect(t.x-t.w/2,t.y-t.h/2,t.w,t.h),n.strokeStyle="#ffb53d",n.lineWidth=.22,n.strokeRect(t.x-t.w/2,t.y-t.h/2,t.w,t.h)}function IS(n,e){if(!ke||!ke.bay||gi)return;let t=.5+.5*Math.sin(e/300);n.fillStyle=`rgba(255,181,61,${.1+t*.14})`,n.fillRect(Se.x0,Se.y0,Se.x1-Se.x0,Se.y1-Se.y0)}function a0(){let n=I.gear==="R"||I.v<-.2,e=n?-1:1,t=$o(I),i=Math.tan(t)/Be.L,s=Be.width/2,r=t>=0?1:-1,a=n?9:14,o=a+(n?Be.rear:Be.front),c=(u,d,f)=>{let p=[],x=Math.ceil(f/.25);for(let g=0;g<=x;g++){let m=e*f*g/x,_=I.h+i*m,y=Math.cos(_),v=Math.sin(_),S=I.x+(Math.abs(i)<1e-6?m*Math.cos(I.h):(v-Math.sin(I.h))/i),M=I.y+(Math.abs(i)<1e-6?m*Math.sin(I.h):(Math.cos(I.h)-y)/i);p.push([S+u*y-d*v,M+u*v+d*y])}return p},l=c(Be.front,-r*s,n?o+Be.front:a),h=c(0,r*s,o);return r>0?{L:l,R:h,rev:n}:{L:h,R:l,rev:n}}function LS(n){if(!Ie.path||!I.engine&&I.v===0)return;let{L:e,R:t,rev:i}=a0();n.lineWidth=.13,n.lineCap="round",n.setLineDash([.55,.45]),n.strokeStyle=i?"#ff9d2e":"#8df0a2";for(let s of[e,t])n.beginPath(),s.forEach(([r,a],o)=>o?n.lineTo(r,a):n.moveTo(r,a)),n.stroke();n.setLineDash([]),n.lineCap="butt"}function ia(n,e,t,i,s,r){n.beginPath(),n.roundRect(e,t,i,s,r)}function NS(n,e){n.save(),n.translate(I.x,I.y),n.rotate(I.h);let t=Be.width,i=Be.front,s=-Be.rear,r=i-s;n.fillStyle="#00000045",ia(n,s+.08,-t/2+.14,r,t,.45),n.fill();let a=(h,u,d)=>{n.save(),n.translate(h,u),n.rotate(d),n.fillStyle="#14171a",ia(n,-.33,-Be.tire/2,.66,Be.tire,.05),n.fill(),n.restore()},o=$o(I),c=Be.wheelFace-Be.tire/2;n.fillStyle="#f4f5f2",ia(n,s,-t/2+.04,r,t-.08,[.5,.65,.65,.5]),n.fill(),n.strokeStyle="#b8bfc4",n.lineWidth=.03,n.stroke(),n.fillStyle="#e4e7e6",ia(n,2.2,-t/2+.2,1.15,t-.4,.3),n.fill(),n.fillStyle="#2b3a47",n.beginPath(),n.moveTo(2.1,-.66),n.quadraticCurveTo(2.32,0,2.1,.66),n.lineTo(1.5,.56),n.lineTo(1.5,-.56),n.closePath(),n.fill(),n.beginPath(),n.moveTo(-.2,-.6),n.lineTo(-.48,-.52),n.quadraticCurveTo(-.56,0,-.48,.52),n.lineTo(-.2,.6),n.closePath(),n.fill(),n.fillStyle="#fbfcfa",ia(n,-.2,-.62,1.7,1.24,.15),n.fill(),n.fillStyle="#1b63b8",ia(n,.3,-.46,.72,.92,.05),n.fill(),n.save(),n.translate(.66,0),n.rotate(Math.PI/2),n.scale(.0118,.0118),n.fillStyle="#fff",n.font='700 20px "Chakra Petch","Segoe UI",sans-serif',n.textAlign="center",n.textBaseline="middle",n.fillText("TẬP",0,-11),n.fillText("LÁI",0,11),n.restore(),a(0,c,0),a(0,-c,0),a(Be.L,c,o),a(Be.L,-c,o),n.save(),n.strokeStyle="#ffb53d",n.lineWidth=.04;for(let h of[c,-c])n.save(),n.translate(Be.L,h),n.rotate(o),n.beginPath(),n.moveTo(-.33,0),n.lineTo(.33,0),n.stroke(),n.restore();n.restore(),n.fillStyle="#fff6c8",n.fillRect(i-.09,-t/2+.16,.07,.34),n.fillRect(i-.09,t/2-.5,.07,.34);let l=I.brake>.05;if(n.fillStyle=l?"#ff2a1f":"#7a1c18",n.fillRect(s+.02,-t/2+.14,.08,.38),n.fillRect(s+.02,t/2-.52,.08,.38),l&&(n.fillStyle="#ff2a1f55",n.beginPath(),n.arc(s,-t/2+.33,.42,0,7),n.arc(s,t/2-.33,.42,0,7),n.fill()),I.gear==="R"&&(n.fillStyle="#ffffff",n.fillRect(s+.02,-.3,.08,.18),n.fillRect(s+.02,.12,.08,.18),n.fillStyle="#ffffff40",n.beginPath(),n.arc(s,0,.55,0,7),n.fill()),(I.blink||I.hazard)&&Math.floor(e/380)%2===0)for(let h of I.hazard?[1,-1]:[I.blink]){let u=h>0?t/2-.1:-t/2+.1;n.fillStyle="#ffb000",n.beginPath(),n.arc(i-.14,u,.13,0,7),n.arc(s+.14,u,.13,0,7),n.fill(),n.fillStyle="#ffb00055",n.beginPath(),n.arc(i-.14,u,.34,0,7),n.arc(s+.14,u,.34,0,7),n.fill()}n.restore()}var o0=0,tf=n=>1-Math.pow(1-n,o0*60);function c0(n,e){let t=Math.abs(I.v),s=(Math.min(n,e)<520?10.5:14)*yt(1.15-t/22,.58,1.15);en.z+=(s-en.z)*tf(.03);let r=yt(I.v*.5,-6,9),a=I.x+Math.cos(I.h)*(1.3+r),o=I.y+Math.sin(I.h)*(1.3+r),c=tf(.12);en.x+=(a-en.x)*c,en.y+=(o-en.y)*c;let l=I.h-en.a;l=Math.atan2(Math.sin(l),Math.cos(l)),en.a+=l*tf(.08)}function DS(n){n.fillStyle=Jo.out,n.fillRect(-Tt.x-200,-Tt.y-200,Tt.x*2+400,Tt.y*2+400)}var FS=0;function US(n){let e=j("mini");if(!e.offsetParent)return;let t=ES(e);Ie.view!=="top"&&c0(_a,va);{if(FS++%2)return;let i=e.getContext("2d");i.setTransform(1,0,0,1,0,0),i.fillStyle="#47603a",i.fillRect(0,0,e.width,e.height),i.save(),i.translate(e.width/2,e.height*.55),i.scale(t.d*5.2,t.d*5.2),Ie.heading&&i.rotate(-(en.a+Math.PI/2)),i.translate(-(I.x+Math.cos(I.h)*1.3),-(I.y+Math.sin(I.h)*1.3)),DS(i),RS(i),PS(i,n),IS(i,n),CS(i),LS(i),NS(i,n),i.restore()}}var as=(n,e,t,i)=>[[n,e,0],[t,e,0],[t,i,0],[n,i,0]];function Sn(n,e,t,i,s){let r=t-n,a=i-e,o=Math.hypot(r,a)||1,c=-a/o*s/2,l=r/o*s/2;return[[n+c,e+l,0],[t+c,i+l,0],[t-c,i-l,0],[n-c,e-l,0]]}function kS([n,e,t,i],s){return as(Math.min(n,t)-s/2,Math.min(e,i)-s/2,Math.max(n,t)+s/2,Math.max(e,i)+s/2)}function wn(n,e){if(e<tt.yMin||e>tt.yMax)return 0;let t=tt.grade*tt.dir;return t*(yt(n,tt.up[0],tt.up[1])-tt.up[0])-t*(yt(n,tt.down[0],tt.down[1])-tt.down[0])}function sa(n,e,t,i){let s=[],r=n.length,a=o=>(o[e]-t)*i>=0;for(let o=0;o<r;o++){let c=n[o],l=n[(o+1)%r],h=a(c),u=a(l);if(h&&s.push(c),h!==u){let d=(t-c[e])/(l[e]-c[e]);s.push([c[0]+(l[0]-c[0])*d,c[1]+(l[1]-c[1])*d,0])}}return s.length>2?s:null}function OS(n){let e=n.map(o=>o[0]),t=n.map(o=>o[1]);if(Math.max(...t)<tt.yMin||Math.min(...t)>tt.yMax||Math.max(...e)<Math.min(tt.up[0],tt.down[0])||Math.min(...e)>Math.max(tt.up[1],tt.down[1]))return[[n,!1]];if(n.length>12)return[[n,!1]];let i=[],s=sa(n,1,tt.yMin,-1),r=sa(n,1,tt.yMax,1);s&&i.push([s,!1]),r&&i.push([r,!1]);let a=sa(n,1,tt.yMin,1);if(a&&(a=sa(a,1,tt.yMax,-1)),a){let o=[a];for(let c of[...tt.up,...tt.down].sort((l,h)=>l-h)){let l=[];for(let h of o){let u=sa(h,0,c,-1),d=sa(h,0,c,1);u&&l.push(u),d&&l.push(d)}o=l}for(let c of o){let l=c.map(h=>[h[0],h[1],wn(h[0],h[1])]);i.push([l,l.some(h=>h[2]>.001)])}}return i}function BS(){let n=[],e=[];for(let r of Ch){let a=r.cap||[0,0],o=a[0]?r.w/2:0,c=a[1]?r.w/2:0;for(let l of[1,-1])n.push(d0(r.p,l*(r.w/2+It/2),o+It,c+It));r.end&&n.push(u0(r))}for(let r of Sf)n.push(mf(r,r[4]-It/2));for(let[r,a,o]of[[-3.5,-1.1,-16.175],[3.85,4.25,-15.825],[22.5,24.9,-15.825],[29.85,30.25,-16.175]])n.push([[r,o],[a,o]]);for(let[r,a,o]of[[16.175,32.5,35.275],[32.425,23.9,26.675]])n.push([[r,a],[r,o]]);for(let r of[Hn,Tn])e.push(...pf(r,.2+It/2,.2,.2+It));let t=[],i=.2+It,s=(r,a)=>[Hn,Tn].some(o=>o.open==="w"?a>o.y0-i&&a<o.y1+i&&r>o.x0-.1&&r<o.x1:r>o.x0-i&&r<o.x1+i&&a>o.y0-.1&&a<o.y1);for(let r of[...n,...e]){let a=0,o=e.includes(r),c=(l,h)=>Ph(l,h)>-.05&&(o||!s(l,h));for(let l=1;l<r.length;l++){let[h,u]=r[l-1],[d,f]=r[l],p=Math.hypot(d-h,f-u);if(!p)continue;let x=0;for(;x<p-1e-9;){let g=(a+x)%1,m=Math.min(p,x+1-g),_=Math.floor(a+x+1e-6)%2===0,y=Math.max(1,Math.round((m-x)/.05)),v=b=>{let T=(x+(m-x)*b/y)/p;return[h+(d-h)*T,u+(f-u)*T]},S=[.5,y/2,y-.5].map(b=>c(...v(b)));if(S[0]===S[1]&&S[1]===S[2])S[0]&&t.push([Sn(...v(0),...v(y),It),_]);else for(let b=0,T=-1;b<=y;b++){let F=b<y&&c(...v(b+.5));F&&T<0?T=b:!F&&T>=0&&(b-T>1&&t.push([Sn(...v(T),...v(b),It),_]),T=-1)}x=m}a+=p}}return t}var zS="Điểm trừ, danh mục và số thứ tự bài theo Thông tư 12/2025/TT-BCA. Sân bố trí theo kiểu thường gặp ở các trung tâm sát hạch, đi lần lượt từ bài 1 đến bài 11; kích thước hình các bài dựa theo QCVN 15:2026/BCA với xe dài 4,3 m, rộng 1,75 m (quanh co và hai ô ghép xe nới rộng như sân thật). Đây là công cụ ôn tập, không thay thế quy định và sân thi thật.",wh=24,mg=4e3,GS=1080,dh=Math.PI,WA=Math.PI/2,HS=-Math.PI/2,It=.35,Hn={x0:43.5,x1:49.3,y0:-13.4,y1:-10.6,open:"w"},Tn={x0:68,x1:75.4,y0:-22.5,y1:-19.9,open:"n"},Ah=Hn.x0+4.15,l0=n=>n.open==="w"?[n.y1-n.y0,n.x1-n.x0]:[n.x1-n.x0,n.y1-n.y0],ff=(n,e,t)=>n.open==="w"?[n.x0+t,n.y0+e]:[n.x0+e,n.y0+t],pf=(n,e,t,i)=>{let[s,r]=l0(n);return[[[-e,0],[-e,r+t]],[[-i,r+e],[s+i,r+e]],[[s+e,r+t],[s+e,0]]].map(a=>a.map(([o,c])=>ff(n,o,c)))},la=[-8.6,-4.9],zn=8.5,pi=Math.PI/180;function ei(n,e,t,i,s){let r=Math.max(2,Math.ceil(Math.abs(s-i)*t/.5)),a=[];for(let o=1;o<=r;o++){let c=i+(s-i)*o/r;a.push([n+t*Math.cos(c),e+t*Math.sin(c)])}return a}var Ch=[{w:7,p:[[32.6,27.4],[78,27.4],...ei(78,17.4,10,90*pi,0),[88,-32],...ei(78,-32,10,0,-90*pi),[-78,-42],...ei(-78,-32,10,-90*pi,-180*pi),[-88,26],...ei(-78,26,10,180*pi,90*pi),[16,36]]},{w:7,p:[[-88,0],[88,0]]},{w:7,p:[[0,-16],[0,36]]},{w:7,p:[[26,-16],[26,-20],...ei(32,-20,6,180*pi,270*pi),[88,-26]]},{w:7,end:!0,p:[[40,-26],[40,-5]]},{w:4.25,lw:3.85,cap:[0,1],p:[[16,37.75],[24,37.75]]},{w:4.25,lw:3.85,cap:[1,1],p:[[24,37.75],[24,29.15]]},{w:4.25,lw:3.85,cap:[1,0],p:[[24,29.15],[32.6,29.15]]},{w:5,lw:4.6,p:[[1.75,-16],...ei(8.25,-16,6.5,Math.PI,2*Math.PI),...ei(21.25,-16,6.5,Math.PI,0)]}],Sf=[[3.5,-3.5,1,-1,6],[-3.5,-3.5,-1,-1,6],[3.5,3.5,1,1,6],[-3.5,3.5,-1,1,6],[-84.5,-3.5,1,-1,5],[-84.5,3.5,1,1,5],[84.5,-3.5,-1,-1,5],[84.5,3.5,-1,1,5],[84.5,-22.5,-1,1,5],[36.5,-22.5,-1,1,4.5],[43.5,-22.5,1,1,7.5],[-3.5,32.5,-1,-1,5],[3.5,32.5,1,-1,5]],VS=(()=>{let e=[],t=Math.PI;e.push([[16,37.75+1.975],[24+1.975,37.75+1.975],[24+1.975,29.15+1.975],[32.6,29.15+1.975]],[[16,37.75-1.975],[24-1.975,37.75-1.975],[24-1.975,29.15-1.975],[32.6,29.15-1.975]]);let i=2.35;return e.push([[1.75-i,-16],...ei(8.25,-16,6.5+i,t,2*t),...ei(21.25,-16,6.5-i,t,0)]),e.push([[1.75+i,-16],...ei(8.25,-16,6.5-i,t,2*t),...ei(21.25,-16,6.5+i,t,0)]),e})(),h0=[];for(let n of Ch){let e=n.p,t=n.lw||n.w,i=n.cap||[0,0];for(let s=1;s<e.length;s++){let[r,a]=e[s-1],[o,c]=e[s],l=Math.hypot(o-r,c-a)||1;h0.push({a:r,b:a,l,ux:(o-r)/l,uy:(c-a)/l,hw:t/2,f0:s===1,f1:s===e.length-1,e0:i[0]?t/2:.05,e1:i[1]?t/2:.05})}}var mf=([n,e,t,i,s],r)=>{let a=n+t*s,o=e+i*s,c=Math.atan2(e-o,0),l=Math.atan2(0,n-a)-c;return l=Math.atan2(Math.sin(l),Math.cos(l)),[[a+r*Math.cos(c),o+r*Math.sin(c)],...ei(a,o,r,c,c+l)]};function Ph(n,e){let t=99;for(let i of h0){let s=n-i.a,r=e-i.b,a=i.l,o=i.hw,c=s*i.ux+r*i.uy,l=Math.abs(r*i.ux-s*i.uy);if(l-o>=t||-c-o>=t||c-a-o>=t)continue;let h;if(i.f0&&c<0)h=Math.max(l-o,-c-i.e0);else if(i.f1&&c>a)h=Math.max(l-o,c-a-i.e1);else{let u=c<0?-c:c>a?c-a:0;h=Math.sqrt(u*u+l*l)-o}h<t&&(t=h)}for(let[i,s,r,a,o]of Sf){let c=(n-i)*r,l=(e-s)*a;if(c>=0&&c<=o&&l>=0&&l<=o){let h=o-Math.hypot(n-i-r*o,e-s-a*o);h<t&&(t=h)}}for(let i of[Hn,Tn]){let s=i.open==="w"?.1:0,r=i.open==="n"?.1:0,a=Math.max(i.x0-s-n,n-i.x1),o=Math.max(i.y0-r-e,e-i.y1),c=Math.max(a,o);c<t&&(t=c)}return t}var WS=n=>[n[0],n[1],0],u0=n=>{let e=n.p.length,[t,i]=n.p[e-2],[s,r]=n.p[e-1],a=Math.hypot(s-t,r-i),o=(s-t)/a,c=(r-i)/a,l=s+o*It/2,h=r+c*It/2,u=n.w/2;return[[l-c*u,h+o*u],[l+c*u,h-o*u]]};function gh(n,e,t,i){let s=[],r=a=>{let[o,c]=n[a-1],[l,h]=n[a],[u,d]=n[a+1],f=Math.abs(Math.atan2((l-o)*(d-h)-(h-c)*(u-l),(l-o)*(u-l)+(h-c)*(d-h)));return Math.min(e/2,e/2*Math.tan(f/2))+.02};for(let a=1;a<n.length;a++){let[o,c]=n[a-1],[l,h]=n[a],u=Math.hypot(l-o,h-c)||1,d=(l-o)/u,f=(h-c)/u,p=a===1?t:r(a-1),x=a===n.length-1?i:r(a);s.push(Sn(o-d*p,c-f*p,l+d*x,h+f*x,e))}return s}function d0(n,e,t=0,i=0){let s=n.length,r=[],a=(h,u)=>{let d=Math.hypot(u[0]-h[0],u[1]-h[1])||1;return[-(u[1]-h[1])/d,(u[0]-h[0])/d]};for(let h=0;h<s;h++){let u=h>0?a(n[h-1],n[h]):a(n[0],n[1]),d=h<s-1?a(n[h],n[h+1]):u,f=u[0]+d[0],p=u[1]+d[1],x=Math.hypot(f,p)||1;f/=x,p/=x;let g=e/Math.max(.3,f*u[0]+p*u[1]);r.push([n[h][0]+f*g,n[h][1]+p*g])}let o=(h,u)=>{let d=Math.hypot(u[0]-h[0],u[1]-h[1])||1;return[(u[0]-h[0])/d,(u[1]-h[1])/d]},c=o(r[0],r[1]),l=o(r[s-2],r[s-1]);return r[0]=[r[0][0]-c[0]*t,r[0][1]-c[1]*t],r[s-1]=[r[s-1][0]+l[0]*i,r[s-1][1]+l[1]*i],r}function Xo(n,e,t,i,s){let r=[],a=0;for(let o=1;o<n.length;o++){let[c,l]=n[o-1],[h,u]=n[o],d=Math.hypot(h-c,u-l);if(!d)continue;let f=0;for(;f<d-1e-9;){let p=(a+f)%(t+i);if(p<t){let x=Math.min(d,f+t-p),g=c+(h-c)*f/d,m=l+(u-l)*f/d,_=c+(h-c)*x/d,y=l+(u-l)*x/d;s&&(s(g,m)||s(_,y))||r.push(Sn(g,m,_,y,e)),f=x}else f=Math.min(d,f+t+i-p)}a+=d}return r}function qS(n,e,t,i){let s=Math.cos(t),r=Math.sin(t),a=c=>[n+c[0]*s-c[1]*r,e+c[0]*r+c[1]*s,0],o=[];return i==="r"?o.push([[-2.4,-.14],[.14,-.14],[.14,.14],[-2.4,.14]].map(a),[[-.14,-.14],[.14,-.14],[.14,1],[-.14,1]].map(a),[[-.55,1],[.55,1],[0,1.9]].map(a)):o.push([[-2.4,-.14],[.4,-.14],[.4,.14],[-2.4,.14]].map(a),[[.4,-.55],[1.4,0],[.4,.55]].map(a)),o}function f0(){let n=[],e=(f,p,x,g,m=.45)=>n.push(Sn(f,p,x,g,m));e(-71,36,-71,39.5),e(-58,36,-58,39.5),e(Dn.stop,36,Dn.stop,39.5);for(let f=0;f<8;f++){let p=32.95+f*.87;e(-57.2,p,-53.4,p,.48)}for(let f=0;f<8;f++){let p=-3.05+f*.87;e(4.3,p,7.6,p,.48),e(-7.6,p,-4.3,p,.48),e(p,-7.6,p,-4.3,.48),e(p,4.3,p,7.6,.48)}e(zn,-3.5,zn,0),e(-zn,0,-zn,3.5),e(-3.5,-zn,0,-zn),e(0,zn,3.5,zn),e(60,-45.5,60,-42);for(let f of[35,10,-15])e(f,-45.5,f,-42,.25);e(40,0,40,3.5,.8);let t=[];for(let f of[53.565,55])t.push(Sn(f,-46,f,-38,.14));let i=[];for(let f=-45.6;f<=-38.4;f+=.9)i.push(Sn(53.08,f,55.48,f,.25));let s=[[0,0,11],[-88,0,10],[88,0,10],[88,-26,8],[0,36,10],[26,-16,2]],r=(f,p)=>s.some(([x,g,m])=>Math.abs(f-x)<m&&Math.abs(p-g)<m)||f>-60&&f<-4&&p>31&&p<41||f>50&&f<58&&p<-35||f>34&&f<46&&p>-30&&p<-4;for(let f of Ch)f.w===7&&n.push(...Xo(f.p,.15,3,3,r));for(let[f,p,x,g]of[[20,-1.75,Math.PI,"r"],[24,1.75,0,"s"],[75,-43.75,Math.PI,"s"],[32.5,-24.25,0,"r"],[-89.75,-15,Math.PI/2,"s"],[89.75,10,-Math.PI/2,"s"],[50,29.15,0,"s"],[-30,1.75,0,"s"],[1.75,18,-Math.PI/2,"s"]])n.push(...qS(f,p,x,g));for(let f of VS)n.push(...gh(f,.1,0,0));for(let f of[Hn,Tn])for(let[p,x]of pf(f,.05,.1,.1))n.push(Sn(...p,...x,.1));let a=[],o=[],c=[],l=It/2,h=.2;for(let f of[Hn,Tn]){let[p,x]=l0(f),[g,m]=ff(f,-h,-.4),[_,y]=ff(f,p+h,x+h);a.push(as(g,m,_,y));for(let v of pf(f,h+l,h+It,h+It))o.push(Sn(...v[0],...v[1],It)),c.push(...Xo(v,It,1,1))}let u=[],d=Dn.dir;for(let[f,p,x]of[[Dn.up[0],Dn.up[1],d],[Dn.down[0],Dn.down[1],-d]])for(let g=f+1;g<p;g+=3)u.push(Sn(g-x,32.9,g+x*.5,36,.28),Sn(g+x*.5,36,g-x,39.1,.28));return[["#3b4045",a],["#eceee8",o],["#c8423a",c],["#00000033",[as(Dn.up[0],32.5,Dn.up[1],39.5)]],["#ffffff14",[as(Dn.down[0],32.5,Dn.down[1],39.5)]],["#ffb53d88",u],["#6b5a44",i],["#c9ced1",t],["#cdb88a",[as(8,38.265,12.3,38.665)]],["#f4f5f0",n],["#ffc61a",[Sn(Ah,Hn.y0,Ah,Hn.y1,.16),Sn(Tn.x0,Tn.y0,Tn.x1,Tn.y0,.12)]]]}var Dn={yMin:31,yMax:41,up:[-46,-31],down:[-23,-8],grade:.1,dir:1,stop:-40},p0=null,$s=null,nf=null;function XS(){p0=f0();let n=[],e=[],t=[];for(let i of Ch){let s=i.cap||[0,0],r=i.w,a=s[0]?r/2:0,o=s[1]?r/2:0;n.push(...gh(i.p,r,a,o)),e.push(...gh(i.p,r+It*2,a+It,o+It));for(let c of[1,-1])t.push(...Xo(d0(i.p,c*(r/2+It/2),a+It,o+It),It,1,1));i.end&&t.push(...Xo(u0(i),It,1,1))}for(let i of Sf){let s=mf(i,i[4]),r=mf(i,i[4]-It/2);n.push([[i[0],i[1],0],...s.map(WS)]),e.push(...gh(r,It,.1,.1)),t.push(...Xo(r,It,1,1))}$s={white:e,red:t,road:n}}var m0=[[-60,42,"2"],[-48,42,"3"],[5,42,"4"],[12,-5.6,"5"],[-5.6,-12,"6"],[32.5,-20,"7"],[64,-19.5,"8"],[64,-47.6,"9"],[38,-47.6,"10"],[36,5.6,"11"]],KS=[[-73,44.5,"XUẤT PHÁT"],[-55,44.5,"NGƯỜI ĐI BỘ"],[-31,44.5,"DỐC 10%"],[7,44.5,"VỆT BÁNH XE"],[28,44.5,"VÒNG VUÔNG GÓC"],[24,-7,"NGÃ TƯ"],[8,-28,"QUANH CO"],[53.2,-12,"GHÉP DỌC"],[71,-17.5,"GHÉP NGANG"],[54,-49.5,"ĐƯỜNG SẮT"],[10,-49.5,"THAY ĐỔI SỐ"],[42,8,"KẾT THÚC"]];function jS(){return H&&H.light==="red"?"#ff3b2f":H&&H.light==="yellow"?"#ffc21a":"#35d35f"}function YS(n){if(n.fillStyle=Jo.grass,n.fillRect(-Tt.x,-Tt.y,Tt.x*2,Tt.y*2),!nf){let e=t=>{let i=new Path2D;for(let s of t)s.forEach((r,a)=>a?i.lineTo(r[0],r[1]):i.moveTo(r[0],r[1])),i.closePath();return i};nf=[["#eceee8",e($s.white)],["#c8423a",e($s.red)],["road",e($s.road)],...p0.map(([t,i])=>[t==="#3b4045"?"road":t,e(i)])]}for(let[e,t]of nf)n.fillStyle=e==="road"?Jo.road:e,n.fill(t);for(let[e,t,i]of KS)Th(n,i,e,t,.95,"#ffffffd9");n.fillStyle="#14181c",n.beginPath(),n.arc(la[0],la[1],.7,0,7),n.fill(),n.fillStyle=jS(),n.beginPath(),n.arc(la[0],la[1],.5,0,7),n.fill(),r0(n)}var zo={keep:[[-80,43,-68,50],[-23,-52,-7,-45],[-11,-7,-6,-2]],WALL:{x:104,y:64},TREES:[[-95,-56,3.6],[-62,-55,3.4],[40,-55,3.6],[76,-56,3.4],[97,-56,3],[-92,54,3.6],[-48,55,3.4],[-8,55,3.8],[52,54,3.4],[92,54,3.6],[97,-18,3.4],[97,12,3.6],[-97,12,3.6],[-97,-18,3.2]],BLDS:[[-30,-63,44,12]],hill:Dn};function JS(n){if(n===fa&&(n!=="exam"||$s))return;if(fa=n,n==="exam"&&!$s&&XS(),n==="exam"&&!zo.grown){zo.grown=!0;for(let[t,i]of m0)zo.keep.push([t-2,i-2,t+2,i+2]);Hg(zo,"exam")}let e=n==="exam"?zo:zg;Tt=e.WALL,pa=e.TREES,Qo=e.BLDS,Object.assign(tt,e.hill)}var Ys=()=>[I.x+Math.cos(I.h)*Be.front,I.y+Math.sin(I.h)*Be.front],$t=(n,e,t,i)=>()=>{let[s,r]=Ys();return s>=n&&s<=e&&r>=t&&r<=i};function g0(){let n=Math.cos(I.h),e=Math.sin(I.h),t=Be.wheelFace,i=[];for(let[s,r]of[[Be.L,t],[Be.L,-t],[0,t],[0,-t]])i.push([I.x+s*n-r*e,I.y+s*e+r*n]);return i}var gg=n=>_h(I).every(([e,t])=>e>n.x0&&e<n.x1&&t>n.y0&&t<n.y1),da=n=>Math.abs(n).toFixed(2).replace(".",",")+" m";function fh(n,e,t,i){n.d=t,!n.stopped&&(Math.abs(I.v)<.03&&t<=3&&t>-8?(n.still=(n.still||0)+e,n.still>.35&&(n.stopped=!0,i(t))):n.still=0)}function sf(n,e){n<0?Et(5,`${e}: dừng quá vạch ${da(n)}`):n>.5?Et(5,`${e}: dừng chưa tới vạch, còn cách ${da(n)}`):Pt(`Dừng đúng: cách vạch ${da(n)}`,"good")}var Vn={start:{no:1,name:"Xuất phát",pose:{x:-76,y:37.75,h:0,engine:!0,gear:"N",hb:!0},enter:()=>!0,exit:$t(-66,-48,31,43),text:"Thắt dây an toàn, chờ lệnh (đèn xanh trên xe bật). Có lệnh thì bật xi nhan trái và qua vạch xuất phát trong 20 giây. Tắt xi nhan trước khi qua vạch 5 m (đèn xanh trên xe tắt).",keys:["belt","bl","clutch","hb"],hl:[],zone:{x:-69,y:37.75,w:4,h:3.5},tick(n,e){if(n.t=(n.t||0)+e,n.t<2.5)return;n.go||(n.go=!0,ht.done(),Pt("Có lệnh xuất phát!","good"),n.t0=n.t);let t=n.t-n.t0,[i]=Ys();!n.crossed&&i>=-71&&(n.crossed=!0,I.belt||Et(5,"Xuất phát: không thắt dây an toàn"),I.blink!==-1&&Et(5,"Xuất phát: không bật xi nhan trái")),n.crossed||(t>20&&!n.l20&&(n.l20=!0,Et(5,"Xuất phát: quá 20 giây chưa qua vạch")),t>30&&Gn("Xuất phát: quá 30 giây chưa qua vạch"))},done(){I.blink===-1&&Et(5,"Xuất phát: không tắt xi nhan trái ở khoảng cách 5 m sau vạch")}},ped:{no:2,name:"Dừng xe nhường đường cho người đi bộ",pose:{x:-74,y:37.75,h:0,engine:!0,gear:"N",hb:!1},enter:$t(-64,-46,31,43),exit:$t(-51,-44,31,43),text:"Dừng sao cho cản trước cách vạch không quá 0,5 m, rồi đi tiếp.",keys:["brake","clutch"],hl:["brake","clutch"],zone:{x:-58.25,y:37.75,w:.5,h:3.5},tick(n,e){fh(n,e,-58-Ys()[0],t=>sf(t,"Người đi bộ"))},done(n){n.stopped||Et(5,"Người đi bộ: không dừng ở vạch")}},hill:{no:3,name:"Dừng và khởi hành xe trên dốc",pose:{x:-62,y:37.75,h:0,engine:!0,gear:"N",hb:!1},enter:$t(-50,-25,31,43),exit:$t(-8,2,31,43),text:"Dừng cách vạch không quá 0,5 m. Khởi hành trong 30 giây, không tụt quá 0,5 m. Dùng nửa côn, ga và phanh tay.",keys:["brake","hb","bite","gas"],hl:["brake","hb"],zone:{x:Dn.stop-.25,y:37.75,w:.5,h:3.5},tick(n,e){let t=Dn.stop-Ys()[0];!n.stopped&&t<-1&&Gn("Dốc: không dừng ở vạch"),fh(n,e,t,i=>{i<0?Gn(`Dốc: dừng quá vạch ${da(i)}`):i>.5?Et(5,`Dốc: dừng chưa tới vạch, còn cách ${da(i)}`):Pt(`Dừng đúng: cách vạch ${da(i)}`,"good"),n.x0=I.x,n.w=0}),n.stopped&&!H.over&&((n.x0-I.x)*Dn.dir>.5&&Gn("Dốc: xe tụt dốc quá 0,5 m"),n.passed||(n.w+=e,t<-.05&&(n.passed=!0),!n.passed&&n.w>30&&Gn("Dốc: quá 30 giây chưa khởi hành qua vạch")))}},vet:{no:4,name:"Qua vệt bánh xe và đường vòng vuông góc",pose:{x:-4,y:37.75,h:0,engine:!0,gear:"N",hb:!1},enter:$t(4,14,31,43),exit:$t(33,60,24,34),lines:!0,limit:120,text:"Cho hai bánh bên phải đi trên vệt bánh xe, rồi qua đường vòng vuông góc mà không đè vạch. Không quá 2 phút.",keys:["steer","bite","brake"],hl:["wheel"],zone:{x:10.15,y:38.465,w:4.3,h:.4},tick(n){let[e,,t]=g0(),i=Be.tire/2*Math.cos(I.h),s=(r,a,o)=>{!n[a]&&r[0]>=10.15&&(n[a]=!0,Math.abs(r[1]-i-38.465)>.3&&Gn(`Vệt bánh xe: bánh ${o} bên phải không đi qua vệt`))};s(e,"fOk","trước"),s(t,"rOk","sau")}},light:{no:5,name:"Qua ngã tư có đèn tín hiệu (rẽ phải)",pose:{x:40,y:-1.75,h:dh,engine:!0,gear:"N",hb:!1},enter:$t(2,30,-4,1),exit:$t(-1,5,-13,-8),text:"Đèn đỏ thì dừng trước vạch, không quá 0,5 m. Bật xi nhan phải. Đèn xanh hoặc vàng thì được đi, qua ngã tư trong 20 giây.",keys:["br","brake","steer"],hl:["blinkR","brake"],zone:{x:zn+.25,y:-1.75,w:.5,h:3.5},onEnter(n){n.t=0,n.g=0,H.full&&Math.random()<.35?(H.light="green",ke.zone=null):(H.light="red",n.red=6+Math.random()*6)},tick(n,e){n.t+=e,H.light==="red"?(H.lightLeft=n.red-n.t,n.t>=n.red&&(H.light="green",n.g=0,ht.tick(990))):H.lightLeft=0,H.light==="green"&&(n.g+=e);let[t,i]=Ys(),s=t-zn;H.light==="red"&&(fh(n,e,s,r=>{n.ran||sf(r,"Ngã tư"),n.fx0=zn+r}),!n.ran&&t<(n.stopped?Math.min(zn,n.fx0):zn)-.5&&(n.ran=!0,Et(10,"Ngã tư: vượt đèn đỏ"))),t<=zn&&I.blink===1&&(n.sig=!0),n.g>20&&!n.l20&&(n.l20=!0,Et(5,"Ngã tư: quá 20 giây từ khi đèn xanh chưa qua được")),n.g>30&&Gn("Ngã tư: quá 30 giây từ khi đèn xanh chưa qua được"),(t<-6||i>6)&&Gn("Ngã tư: đi sai hướng của bài thi")},done(n){n.sig||Et(5,"Ngã tư: không bật xi nhan phải"),H.light="green"}},curve:{no:6,name:"Qua đường vòng quanh co",pose:{x:1.75,y:-2,h:HS,engine:!0,gear:"N",hb:!1},enter:$t(-1,5,-18,-13),exit:$t(24,31,-24,-19),lines:!0,limit:120,text:"Đi trong vùng giới hạn, không đè vạch, hoàn thành trong 2 phút.",keys:["steer","bite","brake"],hl:["wheel"],zone:{x:27.75,y:-19,w:4.6,h:2}},doc:{no:7,name:"Ghép xe dọc vào nơi đỗ",pose:{x:29,y:-24.25,h:0,engine:!0,gear:"N",hb:!1},enter:()=>$t(36,44,-20.5,-4)()||$t(52,62,-30,-22)(),exit:$t(52,70,-30,-22),lines:!0,limit:120,text:"Rẽ phải vào nhánh, chuồng ở bên trái. Bám trái, cách vạch 30 cm, vai ngang giữa chuồng thì dừng. Lái hết phải, tiến tới khi xe chéo 45°. Số lùi, lái hết trái, lùi tới khi xe thẳng chuồng: trả lái, lùi cho bánh sau qua vạch vàng thì dừng. Ra: vai ngang cửa chuồng thì lái hết phải.",keys:["steer","bite","brake"],hl:["wheel","clutch"],zone:{x:46.4,y:-12,w:5.8,h:2.8},tick(n,e){let t=n.parked;bg(n,e,Hn,()=>Math.cos(I.h)<-.85),n.parked&&!t&&(ke.zone={x:54,y:-24.25,w:4,h:3.5}),xg(n,"doc")},done(n){_g(n,"Ghép dọc")}},ngang:{no:8,name:"Ghép xe ngang vào nơi đỗ",pose:{x:55,y:-24.25,h:0,engine:!0,gear:"N",hb:!1},enter:$t(62,95,-30,-16),exit:$t(86,94,-40,-31),lines:!0,limit:120,text:"Đi cách vạch vàng cửa chuồng 70 cm. Gương phải vừa thấy góc vạch vàng ở mép dưới (bánh sau ngang đầu chuồng): dừng. Số lùi, lái hết phải, lùi tới khi gương phải ngang vạch đầu chuồng: trả thẳng lái. Lùi tới khi gương phải ngang vạch vàng: lái hết trái, xe song song thì dừng. Ra: lái hết trái, xe chéo 45° thì trả lái.",keys:["steer","bite","brake"],hl:["wheel","clutch"],zone:{x:71.7,y:-21.2,w:7.4,h:2.6},tick(n,e){bg(n,e,Tn,()=>Math.cos(I.h)>.9),xg(n,"ngang")},done(n){_g(n,"Ghép ngang")}},rail:{no:9,name:"Tạm dừng ở chỗ có đường sắt chạy qua",pose:{x:76,y:-43.75,h:dh,engine:!0,gear:"N",hb:!1},enter:$t(61,80,-48,-38),exit:$t(42,50,-48,-38),text:"Dừng cách vạch không quá 0,5 m, rồi đi qua đường sắt.",keys:["brake","clutch"],hl:["brake","clutch"],zone:{x:60.25,y:-43.75,w:.5,h:3.5},tick(n,e){fh(n,e,Ys()[0]-60,t=>sf(t,"Đường sắt"))},done(n){n.stopped||Et(5,"Đường sắt: không dừng ở vạch")}},gear:{no:10,name:"Thay đổi số trên đường bằng",pose:{x:50,y:-43.75,h:dh,engine:!0,gear:"N",hb:!1},enter:$t(10,35,-48,-38),exit:$t(-40,-15,-48,-38),noSpeed:!0,limit:120,text:"Vào bài ở số 1. Trong 25 m đầu lên số 2 và vượt 24 km/h. Trong 25 m sau về số 1 và xuống từ 24 km/h trở xuống.",keys:["clutch","gas","brake"],hl:["shifter","clutch"],zone:{x:22.5,y:-43.75,w:25,h:3.5},onEnter(n){n.g1=I.gear==="1",n.g1||Pt("Vào bài này phải đang ở số 1.","warn")},tick(n){if(!n.mid&&Ys()[0]<=10){n.mid=!0,ke.zone={x:-2.5,y:-43.75,w:25,h:3.5};let e=n.g1&&I.gear==="2",t=Ot(I)>wh;!e&&!t?Et(5,"Thay đổi số: 25 m đầu sai cả số và tốc độ"):e?t?Pt("Đúng số và tốc độ. Giờ về số 1, giảm tốc.","good"):Et(5,`Thay đổi số: 25 m đầu chỉ đạt ${Math.round(Ot(I))} km/h`):Et(5,"Thay đổi số: 25 m đầu chưa đúng số")}},done(){let n=I.gear==="1",e=Ot(I)<=wh;!n&&!e?Et(5,"Thay đổi số: 25 m sau sai cả số và tốc độ"):n?e||Et(5,"Thay đổi số: 25 m sau chưa giảm tốc"):Et(5,"Thay đổi số: 25 m sau chưa về số 1")}},finish:{no:11,name:"Kết thúc",pose:{x:-20,y:1.75,h:0,engine:!0,gear:"N",hb:!1},enter:$t(10,38,-1,4),exit:$t(40,60,-1,4),text:"Bật xi nhan phải rồi đi qua vạch kết thúc.",keys:["br"],hl:["blinkR"],zone:{x:40,y:1.75,w:1,h:3.5},done(){I.blink!==1&&Et(5,"Kết thúc: không bật xi nhan phải khi qua vạch")}},danger:{no:0,name:"Thao tác khi gặp tình huống nguy hiểm",pose:{x:60,y:-1.75,h:dh,engine:!0,gear:"N",hb:!1},enter:()=>!0,exit:()=>H.d&&H.d.done,text:"Chạy trên 8 km/h, còi sẽ báo bất ngờ. Phanh dừng trong 3 giây, bật đèn khẩn cấp trong 5 giây. Có tín hiệu đi tiếp thì tắt đèn rồi mới đi.",keys:["clutch","gas","brake","haz"],hl:[],tick(n,e){n.t=(n.t||0)+e,!H.d&&Ot(I)>8&&n.t>2&&x0()}}};function bg(n,e,t,i){if(!n.parked)if(gg(t)&&i()&&(n.inside=!0),gg(t)&&Math.abs(I.v)<.05){if(n.p=(n.p||0)+e,n.p>.6){if(!i()){Gn(`${n===H.st?Vn[H.ids[H.i]].name:"Ghép xe"}: đi sai hình quy định`);return}n.parked=!0,ht.done(),Pt("Đã ghép đúng vị trí. Tiến ra và đi tiếp.","good"),ke.zone=null}}else n.p=0}var ra=[1.99,.92],rf=()=>{let n=I.h-Math.PI/2;return Math.atan2(Math.sin(n),Math.cos(n))*180/Math.PI};function xg(n,e){if(H.full)return;let t=Math.cos(I.h),i=Math.sin(I.h),s=(u,d=0)=>[I.x+u*t-d*i,I.y+u*i+d*t],r=Math.atan2(i,t)*180/Math.PI,a=n.ph||0,o=Math.abs(I.v)*.45,c=o/3.64*180/Math.PI,l=(u,d)=>{n.ph=d,n.xet=0,Pt(u,"good","park"+e+d),ua=performance.now()+6e3},h=n.parked?null:e==="doc"?a===1?(Hn.y0+Hn.y1)/2-.1-s(ni.x)[1]:a===2?(44-rf())*pi*3.64:a===3?(89-rf())*pi*3.64:a===4?Ah+.3-I.x:null:a===1?Tn.x1+.03-I.x:a===2?s(ra[0],ra[1])[0]-Tn.x1:a===3?(Tn.y0-s(ra[0],ra[1])[1])/Math.max(.2,Math.abs(i)):a===4?-r*pi*3.64:null;if(n.con=h,h!==null&&!n.xet&&Math.abs(I.v)<.02){n.xet=1;let u=e==="doc"?a>=3:a>=2,d=Math.max(10,Math.round(Math.abs(h)*20)*5);h>.1?(Pt(`Chưa tới mốc: giữ nguyên lái, ${u?"lùi":"tiến"} thêm khoảng ${d} cm.`,"warn","thieu"+e+a),n.xet=0):h<-.14&&(Pt(`Quá mốc khoảng ${d} cm: giữ nguyên lái, ${u?"tiến":"lùi"} lại từng ấy.`,"warn","qua"+e+a),n.xet=0)}if(e==="doc"){let u=rf(),d=s(ni.x);if(n.parked){a<5?l("Số 1, tiến thẳng ra. Vai ngang cửa chuồng mới đánh lái.",5):a===5&&d[0]<=Hn.x0?l("Vai ngang cửa chuồng: đánh hết lái phải, xe thẳng đường thì trả lái.",6):a===6&&d[1]<-17&&l("Tới đường chính: rẽ phải, đi tiếp.",7);return}n.ph===void 0?l("Bám trái, thân xe cách vạch cửa chuồng khoảng 30 cm, đi thật chậm.",0):a===0&&I.v>0&&Math.abs(u)<20&&d[1]>=(Hn.y0+Hn.y1)/2-.1-o?l("Vai ngang giữa chuồng: dừng, đánh hết lái phải, tiến chậm.",1):a===1&&u>=44-c?l("Xe chéo 45°: dừng, vào số lùi, đánh hết lái trái rồi lùi chậm.",2):a===2&&I.v<0&&u>=89-c?l("Xe đã thẳng chuồng: trả thẳng lái, lùi thẳng.",3):a===3&&I.x>=Ah+.3-o&&l("Bánh sau đã qua vạch vàng: dừng hẳn.",4)}else{let u=s(ra[0],ra[1]);if(n.parked){a<5&&l("Số 1, đánh hết lái trái, tiến chậm ra. Xe chéo 45° thì trả lái.",5);return}n.ph===void 0?l("Đi thật chậm, thân xe cách vạch vàng cửa chuồng khoảng 70 cm. Nhìn gương phải.",0):a===0&&I.v>0&&I.x>=Tn.x1+.03-o?l("Gương phải vừa thấy góc vạch vàng ở mép dưới, bánh sau ngang đầu chuồng: dừng, vào số lùi, đánh hết lái phải.",1):a===1&&I.v<0&&u[0]<=Tn.x1+o?l("Gương phải ngang vạch đầu chuồng: dừng, trả thẳng lái rồi lùi tiếp.",2):a===2&&I.v<0&&u[1]>=Tn.y0-o*Math.abs(i)?l("Gương phải ngang vạch vàng cửa chuồng: dừng, đánh hết lái trái rồi lùi tiếp.",3):a===3&&r>=-1-c&&l("Xe đã song song: dừng hẳn, chờ tiếng tút.",4)}}function _g(n,e){n.parked||(n.inside?Et(5,`${e}: ghép xe không đúng vị trí, không có tín hiệu báo kết thúc`):Gn(`${e}: chưa ghép được xe vào nơi đỗ`))}var ZS=n=>({id:"exam-"+n,name:Vn[n].name,sub:(Vn[n].lines?"Có vạch giới hạn, ":"")+"chấm điểm như thi thật",exam:!0,ids:[n],pose:Vn[n].pose,steps:[]}),Tf={id:"exam",name:"Thi thử sa hình đủ bài",sub:"11 bài và tình huống nguy hiểm, 18 phút, 100 điểm, đạt từ 80",exam:!0,full:!0,ids:["start","ped","hill","vet","light","curve","doc","ngang","rail","gear","finish"],pose:Vn.start.pose,steps:[]},Ih=["start","ped","hill","vet","light","curve","doc","ngang","rail","gear","finish","danger"].map(ZS);function $S(n){if(H={l:n,ids:n.ids,i:0,active:!1,st:{},score:100,log:[],t:0,sT:0,over:!1,reason:"",pass:!1,full:!!n.full,light:"green",speedT:0,timeT:0,rpmHigh:!1,lineOn:!1,lineT:0,d:null,dI:0,hudT:0},n.full){let e=[4,8,10];H.dI=e[Math.floor(Math.random()*e.length)]}ke.zone=null,cs()}var QS=0;function Et(n,e){!H||H.over||(!e.includes(":")&&H.active&&(e=Vn[H.ids[H.i]].name+": "+e),H.score-=n,H.log.push({n,why:e}),ht.tone(300,.14,.18,"square",200),Pt(`−${n} điểm: ${e}`,"bad","ded"+ ++QS),cs(),H.score<80&&Gn("Điểm dưới 80"))}function Gn(n){!H||H.over||(H.over=!0,H.pass=!1,H.reason=n,H.log.push({n:0,why:"Đình chỉ: "+n}),ht.thud(),Pt("Đình chỉ sát hạch: "+n,"bad","dq"),os("exam_fail",{lesson_id:H.l.id,lesson_name:H.l.name,score:H.score,reason:n}),b0())}function e1(){!H||H.over||(H.over=!0,H.pass=H.score>=80,os(H.pass?"exam_pass":"exam_fail",{lesson_id:H.l.id,lesson_name:H.l.name,score:H.score}),H.pass&&(ya.add(H.l.id),xi(),ht.done(),Pt(`Đạt: ${H.score} điểm`,"good","done")),b0())}function b0(){H.light="green",ke.zone=null,j("dangerFlash").hidden=!0,vh([]),Yo="",cs()}function x0(){H.d={t:0,phase:1,stopped:!1,hz:!1,fS:!1,fH:!1,done:!1},j("dangerFlash").hidden=!1,ke.zone=null,ht.grind(),cs()}function t1(n){let e=H.d;e.t+=n,e.phase===1?(Math.floor(e.t/.5)!==Math.floor((e.t-n)/.5)&&ht.tone(880,.2,.18,"square"),Ot(I)<.3&&(e.stopped=!0),I.hazard&&(e.hz=!0),e.t>3&&!e.stopped&&!e.fS&&(e.fS=!0,Et(10,"Tình huống nguy hiểm: không phanh dừng trong 3 giây")),e.t>5&&!e.hz&&!e.fH&&(e.fH=!0,Et(10,"Tình huống nguy hiểm: không bật đèn khẩn cấp trong 5 giây")),e.t>=7&&(e.phase=2,j("dangerFlash").hidden=!0,ht.done(),Pt("Có tín hiệu đi tiếp: tắt đèn khẩn cấp rồi mới đi.","good"),cs())):Math.abs(I.v)>.4&&(I.hazard&&Et(10,"Tình huống nguy hiểm: không tắt đèn trước khi đi tiếp"),e.done=!0,cs())}function n1(n){if(!H||H.over)return;H.t+=n,H.hudT+=n,H.hudT>.25&&(H.hudT=0,_0());let e=H.ids[H.i],t=Vn[e],i=I.we*ti;if(I.engine&&i>mg&&!H.rpmHigh?(H.rpmHigh=!0,Et(5,"Tốc độ động cơ quá 4000 vòng/phút")):i<mg-200&&(H.rpmHigh=!1),Ot(I)>wh&&!(H.active&&t.noSpeed)&&(H.speedT+=n,H.speedT>=3&&(H.speedT-=3,Et(1,`Quá tốc độ ${wh} km/h`))),H.full&&H.t>GS&&(H.timeT+=n,H.timeT>=3&&(H.timeT-=3,Et(1,"Tổng thời gian quá 18 phút"))),H.over)return;let s=-9;for(let[r,a]of g0()){let o=Ph(r,a);o>s&&(s=o)}if(H.active&&t.lines){if(s>1.2){Gn("Lái xe lên vỉa hè");return}s>0?H.lineOn?(H.lineT+=n,H.lineT>=5&&(H.lineT-=5,Et(5,"Bánh xe đè vạch quá 5 giây"))):(H.lineOn=!0,H.lineT=0,Et(5,"Bánh xe đè vạch giới hạn")):H.lineOn=!1}else if(s>.4){Gn("Lái xe lên vỉa hè");return}if(!H.over&&!(H.d&&!H.d.done&&(t1(n),H.over||H.full))){if(H.full&&!H.d&&!H.active&&H.i===H.dI&&Ot(I)>5&&(H.dW=(H.dW||0)+n,H.dW>1.2)){x0();return}if(H.full&&!H.d&&H.i>H.dI){let r=[8,10].find(a=>H.active?a>H.i:a>=H.i);r&&(H.dI=r,H.dW=0)}if(!H.active)if(ke.zone=t.zone||null,t.enter())H.active=!0,H.st={},H.sT=0,H.lineOn=!1,t.onEnter&&t.onEnter(H.st),t.no>1&&ht.tick(780),cs();else{yh([]);return}if(H.sT+=n,!(t.limit&&H.sT>=t.limit&&(H.sT-=t.limit,Et(5,`${t.name}: quá 2 phút`),H.over))&&(yh(t.hl||[]),t.tick&&t.tick(H.st,n),!H.over&&t.exit())){if(t.done&&t.done(H.st),H.over)return;if(H.active=!1,H.i++,H.i>=H.ids.length){e1();return}H.st={},ke.zone=Vn[H.ids[H.i]].zone||null,cs()}}}var gf=n=>{let e=Math.max(0,Math.floor(n));return String(Math.floor(e/60)).padStart(2,"0")+":"+String(e%60).padStart(2,"0")};function _0(){if(!H)return;let n=Vn[H.ids[H.i]],e=[`<b class="${H.score<85?"low":""}">${H.score}</b><span>/100 điểm</span>`];H.full&&e.push(`<i>Tổng ${gf(H.t)} / 18:00</i>`),!H.over&&H.active&&n&&n.limit&&e.push(`<i>Bài này ${gf(H.sT)} / 02:00</i>`),j("examHud").innerHTML=e.join("")}function cs(){if(!H)return;_0(),j("btnBelt").classList.toggle("on",I.belt);let n=j("examLog"),e=H.log.map(a=>`<li>${a.n?`<b>−${a.n}</b> `:""}${a.why}</li>`);if(H.over){j("stepNo").textContent=H.pass?"KẾT QUẢ: ĐẠT":"KẾT QUẢ: KHÔNG ĐẠT",j("stepText").textContent=H.pass?`Đạt ${H.score} điểm`:H.reason||"Không đạt",j("stepWhy").textContent=H.log.length?H.pass?"Các lỗi đã bị trừ điểm:":"Quá trình thi:":"Không có lỗi nào.",j("stepKeys").innerHTML="",j("need").hidden=!0,n.innerHTML=e.join(""),n.classList.add("all"),j("lessonBtns").hidden=!1,j("lessonBtns").innerHTML='<button class="primary" id="btnAgain">Thi lại</button><button class="ghost" id="btnPick">Chọn bài khác</button>',j("btnAgain").onclick=()=>bi(H.l),j("btnPick").onclick=t0;return}n.classList.remove("all"),n.innerHTML=e.slice(-3).join(""),j("lessonBtns").hidden=!0;let t=Vn[H.ids[H.i]],i=H.d,s=j("need");i&&!i.done&&H.full||i&&!i.done&&t.no===0?(s.hidden=!1,s.textContent=i.phase===1?"TÌNH HUỐNG NGUY HIỂM: phanh dừng ngay, bật đèn khẩn cấp (G).":"Tắt đèn khẩn cấp (G) rồi mới đi tiếp."):s.hidden=!0;let r=H.ids.length;j("stepNo").textContent=(H.full?`BÀI ${t.no} / ${r}`:"LUYỆN TỪNG BÀI")+(H.active?"":" · ĐANG ĐI TỚI"),j("stepText").textContent=t.name,j("stepWhy").textContent=t.text,j("stepKeys").innerHTML=df(t.keys||[])}var ha=new B(-.52,.69,-.5).normalize(),v0=.13,ee={r:null,sc:null,cam:null,worlds:{},W:null,tex:{},env:null,ready:!1,q:1,ema:1/60,qt:0},Ts={tNang:{value:null},oNang:{value:new ft(0,0,1,1)},hNang:{value:ha},tNhua:{value:null},tNhuaN:{value:null},tVimo:{value:null},tCo1:{value:null},tCo2:{value:null},tCoN:{value:null},tSdf:{value:null},oSdf:{value:new ft(0,0,1,1)},kAO:{value:1}};it.aomap_fragment=it.aomap_fragment.replace("float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;","float ambientOcclusion = texture2D( aoMap, vAoMapUv ).r; ambientOcclusion *= ambientOcclusion; ambientOcclusion = aoMapIntensity * ambientOcclusion / ( 1. + ( aoMapIntensity - 1. ) * ambientOcclusion );");var i1=`
varying vec3 vWP;uniform sampler2D tNang;uniform vec4 oNang;uniform vec3 hNang;
vec2 nangTai(vec3 p){vec2 g=p.xz-hNang.xz*(max(p.y,0.)/hNang.y);return texture2D(tNang,(g-oNang.xy)*oNang.zw+.5).rg;}
`;function Ko(n,e){return n.onBeforeCompile=t=>{for(let i of["tNang","oNang","hNang"])t.uniforms[i]=Ts[i];t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <project_vertex>",`#include <project_vertex>
      {vec4 w4=vec4(transformed,1.);
      #ifdef USE_INSTANCING
      w4=instanceMatrix*w4;
      #endif
      vWP=(modelMatrix*w4).xyz;}`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
`+i1).replace("#include <lights_fragment_begin>",it.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
directLight.color*=nangTai(vWP).r;`)),e&&e(t)},n.customProgramCacheKey=()=>"nang"+(e?e.ten:""),n}function bf(n){let e=s=>{for(let r of["tNhua","tNhuaN","tVimo","tCo1","tCo2","tCoN","tSdf","oSdf"])s.uniforms[r]=Ts[r];s.fragmentShader=s.fragmentShader.replace("void main() {",`
uniform sampler2D tNhua,tNhuaN,tVimo,tCo1,tCo2,tCoN,tSdf;uniform vec4 oSdf;vec3 gPh;float gRo;
void main() {`).replace("#include <map_fragment>",`
  vec2 p=vWP.xz;float sd=texture2D(tSdf,(p-oSdf.xy)*oSdf.zw+.5).r;
  float vm=texture2D(tVimo,p/23.).r,n1=texture2D(tVimo,p/61.).g,n2=texture2D(tVimo,p/9.7).b;
  ${n==="co"?`
  #ifdef CAT_MEP
  if(sd<${(It-.12).toFixed(2)})discard;
  #endif
  vec3 c1=texture2D(tCo1,p/2.3).rgb,c2=texture2D(tCo2,p/3.1).rgb,c3=texture2D(tCo2,p.yx/11.7).rgb;
  vec3 col=mix(c1*vec3(1.25,1.12,.9),c2*vec3(.92,.98,.72),smoothstep(.34,.66,n1+(n2-.5)*.5));
  col*=mix(vec3(1.),c3*3.6,.35)*(.72+.62*n2);
  col=mix(col,vec3(.19,.155,.10),.35*smoothstep(.66,.78,n2)*smoothstep(.45,.6,n1));
  vec3 nt=texture2D(tCoN,p/3.1).rgb;gPh=vec3((nt.xy-.5)*1.7,0.);gRo=.95;col*=mix(.62,1.,nt.b);
  `:`
  vec3 a1=texture2D(tNhua,p/2.7).rgb,a2=texture2D(tNhua,p.yx/6.9+.37).rgb;
  vec3 col=mix(a1,a2,.38);float hat=col.g;
  col*=vec3(1.0,.985,.955)*(.50+.50*vm+.30*(n1-.5)+.35*(n2-.5));
  float d=-sd,v1=(d-.95)*2.6,v2=(d-2.6)*2.6;
  float vet=exp(-v1*v1)+exp(-v2*v2);col*=1.-.13*vet;
  col=mix(col,vec3(.235,.205,.165)*(.7+.6*n2),.55*smoothstep(.55,-.05,d+(n2-.5)*.5)*step(-.6,d));
  vec3 nt=texture2D(tNhuaN,p/2.7).rgb;gPh=vec3((nt.xy-.5)*1.5,0.);gRo=mix(.80,.97,nt.b)-.10*vet;
  ${n==="son"?`
  float mon=smoothstep(.10,.34,hat*1.15+(n2-.5)*.55+(vm-.5)*.5+.10);
  col=mix(col,vColor.rgb*(.94+.22*n2),mon*.94);gRo=mix(gRo,.62,mon);gPh*=1.-.5*mon;
  `:""}`}
  diffuseColor.rgb=col;`).replace("#include <color_fragment>","").replace("#include <roughnessmap_fragment>","float roughnessFactor=gRo;").replace("#include <normal_fragment_maps>","{vec3 bn=inverseTransformDirection(normal,viewMatrix);bn=normalize(bn+vec3(gPh.x,0.,-gPh.y));normal=normalize((viewMatrix*vec4(bn,0.)).xyz);}").replace("#include <aomap_fragment>","{float th=nangTai(vWP).g;reflectedLight.indirectDiffuse*=th;reflectedLight.indirectSpecular*=th;}")};Object.defineProperty(e,"ten",{value:n+(n==="co"?Math.random():"")});let t=Ko(new Ct({color:16777215,roughness:1,metalness:0,vertexColors:n==="son",envMapIntensity:1,side:Ut}),e);t.polygonOffset=!0;let i=n==="son"?-3:n==="duong"?-1.5:0;return t.polygonOffsetFactor=i*.6,t.polygonOffsetUnits=i*3,t}var Zo=n=>new De(n),mi=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}tri(e,t,i,s,r,a,o,c){this.p.push(...e,...t,...i),this.n.push(...s,...s,...s),this.u.push(...r,...a,...o);for(let l=0;l<3;l++)this.c.push(c.r,c.g,c.b)}quad(e,t,i,s,r,a,o=2.5){let c=r.isColor?r:Zo(r),l=(p,x)=>[x[0]-p[0],x[1]-p[1],x[2]-p[2]],h=l(e,t),u=l(e,s),d=[h[1]*u[2]-h[2]*u[1],h[2]*u[0]-h[0]*u[2],h[0]*u[1]-h[1]*u[0]],f=Math.hypot(...d)||1;if(d=d.map(p=>p/f),!a){let p=Math.hypot(...h)/o,x=Math.hypot(...u)/o,g=(e[0]+e[2]*1.7+e[1])*.31;a=[[g,0],[g+p,0],[g+p,x],[g,x]]}this.tri(e,t,i,d,a[0],a[1],a[2],c),this.tri(e,i,s,d,a[0],a[2],a[3],c)}hop(e,t,i,s,r,a,o,c=0,l=""){let h=Math.cos(c),u=Math.sin(c),d=(x,g,m)=>[e+x*h+m*u,t+g,i-x*u+m*h],f=s/2,p=a/2;l.includes("t")||this.quad(d(-f,r,p),d(f,r,p),d(f,r,-p),d(-f,r,-p),o),l.includes("d")&&this.quad(d(-f,0,-p),d(f,0,-p),d(f,0,p),d(-f,0,p),o),this.quad(d(-f,0,p),d(f,0,p),d(f,r,p),d(-f,r,p),o),this.quad(d(f,0,-p),d(-f,0,-p),d(-f,r,-p),d(f,r,-p),o),this.quad(d(f,0,p),d(f,0,-p),d(f,r,-p),d(f,r,p),o),this.quad(d(-f,0,-p),d(-f,0,p),d(-f,r,p),d(-f,r,-p),o)}tru(e,t,i,s,r,a=10,o=!0){let c=Zo(r),l=new B(...e),h=new B(...t),u=h.clone().sub(l),d=u.length();u.normalize();let f=Math.abs(u.y)<.9?new B(0,1,0):new B(1,0,0),p=f.cross(u).normalize(),x=u.clone().cross(p),g=(m,_,y)=>{let v=y/a*2*Math.PI;return m.clone().addScaledVector(p,Math.cos(v)*_).addScaledVector(x,Math.sin(v)*_)};for(let m=0;m<a;m++){let _=[g(l,i,m),g(l,i,m+1),g(h,s,m+1),g(h,s,m)],y=[m,m+1,m+1,m].map(v=>g(new B,1,v));for(let v of[[0,1,2],[0,2,3]])for(let S of v)this.p.push(..._[S].toArray()),this.n.push(...y[S].toArray()),this.u.push((S===0||S===3?m:m+1)/a,S<2?0:d),this.c.push(c.r,c.g,c.b);if(o)for(let[v,S,M]of[[h,s,1]])S>.005&&this.tri(v.toArray(),g(v,S,m).toArray(),g(v,S,m+1).toArray(),u.clone().multiplyScalar(M).toArray(),[0,0],[0,0],[0,0],c)}}geo(){let e=new Rt;return e.setAttribute("position",new et(this.p,3)),e.setAttribute("normal",new et(this.n,3)),e.setAttribute("uv",new et(this.u,2)),e.setAttribute("color",new et(this.c,3)),e}};function ph(n,e=0){let t=[],i=[],s=[];for(let[a,o]of n){let c=a?Zo(a):null;for(let l of o)for(let[h]of OS(l)){let u=h.map(d=>[d[0],wn(d[0],d[1])+e,d[1]]);for(let d=1;d<u.length-1;d++){let f=u[0],p=u[d],x=u[d+1],g=[p[0]-f[0],p[1]-f[1],p[2]-f[2]],m=[x[0]-f[0],x[1]-f[1],x[2]-f[2]],_=[g[1]*m[2]-g[2]*m[1],g[2]*m[0]-g[0]*m[2],g[0]*m[1]-g[1]*m[0]],y=Math.hypot(..._);if(!(y<1e-9)&&(_[1]<0&&([p,x]=[x,p],_=_.map(v=>-v)),_=_.map(v=>v/y),t.push(...f,...p,...x),i.push(..._,..._,..._),c))for(let v=0;v<3;v++)s.push(c.r,c.g,c.b)}}}let r=new Rt;return r.setAttribute("position",new et(t,3)),r.setAttribute("normal",new et(i,3)),s.length&&r.setAttribute("color",new et(s,3)),r}function s1(n){let e=Tt.x*2+8,t=Tt.y*2+8,i=.25,s=Math.ceil(e/i),r=Math.ceil(t/i),a=new Uint16Array(s*r),o=_o.toHalfFloat;for(let l=0;l<r;l++)for(let h=0;h<s;h++){let u=(h+.5)/s*e-e/2,d=(l+.5)/r*t-t/2;a[l*s+h]=o(yt(Gg(n,u,d),-8,8))}let c=new Ki(a,s,r,Yr,On);return c.minFilter=c.magFilter=Vt,c.needsUpdate=!0,{t:c,o:new ft(0,0,1/e,1/t)}}function r1(){return new cn({uniforms:{t:{value:ee.tex.cay},k:{value:1.55},ng:{value:new B(0,1,0)},fogColor:{value:new De},fogDensity:{value:0}},fog:!0,side:Ut,alphaToCoverage:!0,vertexShader:`uniform vec3 ng;attribute vec4 aT;attribute vec4 aC;varying vec2 v0,v1;varying float vm;varying vec4 vC;varying float vY;
#include <fog_pars_vertex>
void main(){vec3 c=vec3(aT.x,aC.w,aT.y);vec2 d=cameraPosition.xz-c.xz;float L=max(length(d),.001);d/=L;
 float lat=fract(aT.x*7.31+aT.y*3.17)>.5?1.:1.;vec3 P=c+vec3(d.y,0.,-d.x)*position.x*aT.z*lat;P+=ng*position.y*aT.z;
 float a=atan(-d.y,d.x)/6.2831853*8.;a=mod(a+8.,8.);float i=floor(a),f=a-i;vm=smoothstep(.36,.64,f);
 float row=2.-aT.w;vec2 u=vec2(position.x*lat+.5,position.y);v0=vec2((mod(i,8.)+u.x)/8.,(row+u.y)/3.);v1=vec2((mod(i+1.,8.)+u.x)/8.,(row+u.y)/3.);
 vC=aC;vY=position.y;vec4 mvPosition=viewMatrix*vec4(P,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform sampler2D t;uniform float k;varying vec2 v0,v1;varying float vm;varying vec4 vC;varying float vY;
#include <common>
#include <fog_pars_fragment>
void main(){vec4 A=texture2D(t,v0),B=texture2D(t,v1);float a=mix(A.a,B.a,vm);
 vec2 dx=fwidth(v0*vec2(4096.,1536.));float lod=log2(max(max(dx.x,dx.y),1.));a*=1.+lod*.22;if(vY>1.-max(.008,exp2(lod)*1.5/512.))discard;/* mép trên khung ảnh lẫn sang ô bên cạnh */
 if(a<.08)discard;vec3 c=(A.rgb*A.a*(1.-vm)+B.rgb*B.a*vm)/max(A.a*(1.-vm)+B.a*vm,.01);
 float s=clamp((a-.5)/max(fwidth(a),.001)+.5,0.,1.);if(s<.02)discard;
 gl_FragColor=vec4(c*vC.rgb*k*mix(.62,1.,smoothstep(0.,.35,vY)),s);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`})}function vg(n){let e=new Vr;e.setAttribute("position",new et([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),e.setIndex([0,1,2,0,2,3]);let t=[],i=[];for(let[r,a,o,c,l,h]of n)t.push(r,a,o,c),i.push(...l,h||0);e.setAttribute("aT",new Jn(new Float32Array(t),4)),e.setAttribute("aC",new Jn(new Float32Array(i),4)),e.instanceCount=n.length;let s=new at(e,ee.mCay||(ee.mCay=r1()));return s.frustumCulled=!1,s}function a1(n){let e=Mf(n==="exam"?31:17),t=[],i=[],s=()=>{let r=.86+e()*.3;return[r*(.94+e()*.12),r,r*(.9+e()*.12)]};for(let[r,a,o]of pa){let c=e()<.62?0:1;t.push([r,a,(c?1.9:2.05)*o*(.92+e()*.2),c,s(),-.05])}for(let[r,a,o,c]of[[9,7,9,0],[17,9,13,2],[30,12,18,2],[52,15,21,2],[85,20,24,2]]){let l=Tt.x+r,h=Tt.y+r,u=(d,f)=>{e()<.08||i.push([d+(e()-.5)*a,f+(e()-.5)*a*.8,o*(.75+e()*.5),c===0?e()<.5?0:1:2,s(),-.3])};for(let d=-l;d<=l;d+=a)u(d,-h),u(d,h);for(let d=-h;d<=h;d+=a)u(-l,d),u(l,d)}return{trong:t,ngoai:i}}function o1(n){let e=Tt.x*2+60,t=Tt.y*2+60,i=Math.min(4096,ee.r.capabilities.maxTextureSize),s=new vn(i,Math.round(i*t/e),{format:Ni,type:yn,generateMipmaps:!0,minFilter:Zn,magFilter:Vt,depthBuffer:!1});s.texture.anisotropy=8;let r=new Cr,a=new ns(-1,1,1,-1,0,1),o={blending:yo,blendSrc:Mo,blendDst:So,blendEquation:ss,depthTest:!1,depthWrite:!1,side:Ut},c={S:{value:ha},b:{value:new ae(2/e,2/t)}},l="vec4 chieu(vec3 P,float y0){vec2 g=P.xz-S.xz*((P.y-y0)/S.y);return vec4(g.x*b.x,g.y*b.y,0.,1.);}",h=new cn({...o,uniforms:c,vertexShader:`uniform vec3 S;uniform vec2 b;${l}void main(){vec3 P=(modelMatrix*vec4(position,1.)).xyz;gl_Position=chieu(P,0.);}`,fragmentShader:"void main(){gl_FragColor=vec4(0.,1.,1.,1.);}"});for(let b of n.bong){let T=new at(b.geometry,h);T.frustumCulled=!1,r.add(T)}let u=new B(0,1,0).addScaledVector(ha,-ha.y).normalize(),d=new B().crossVectors(u,ha).normalize(),f=new Vr;f.setAttribute("position",new et([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),f.setIndex([0,1,2,0,2,3]);let p=n.cayTrong.geometry;f.setAttribute("aT",p.attributes.aT),f.instanceCount=p.instanceCount;let x=new cn({...o,uniforms:{...c,Up:{value:u},Rt:{value:d},t:{value:ee.tex.cayBong}},vertexShader:`attribute vec4 aT;uniform vec3 S,Up,Rt;uniform vec2 b;varying vec2 u;${l}
void main(){vec3 C=vec3(aT.x,aT.z*.5,aT.y),P=C+(Rt*position.x+Up*position.y)*1.1*aT.z;u=vec2((aT.w+position.x+.5)/3.,position.y+.5);gl_Position=chieu(P,0.);}`,fragmentShader:"uniform sampler2D t;varying vec2 u;void main(){float a=texture2D(t,u).r;gl_FragColor=vec4(1.-.93*a,1.,1.,1.);}"}),g=new at(f,x);g.frustumCulled=!1,r.add(g);let m=new cn({...o,uniforms:c,vertexShader:"attribute vec4 aT;uniform vec2 b;varying vec2 u;void main(){u=position.xy*2.;vec2 g=aT.xy+position.xy*aT.z*1.05;gl_Position=vec4(g*b,0.,1.);}",fragmentShader:"varying vec2 u;void main(){float d=length(u);float k=smoothstep(1.,.0,d);gl_FragColor=vec4(1.,1.-.5*k,1.,1.);}"}),_=new at(f,m);_.frustumCulled=!1,r.add(_);let y=[];for(let[b,T,F,P,R]of n.chan)y.push([b,T,F,P,R]);if(y.length){let b=[],T=[];for(let[P,R,U,A,L]of y){let O=[P-1.6,R-1.6],D=[U+1.6,A+1.6];for(let[W,V]of[[O[0],O[1]],[D[0],O[1]],[D[0],D[1]],[O[0],O[1]],[D[0],D[1]],[O[0],D[1]]])b.push(W,V,0),T.push(P,R,U,A)}let F=new Rt;F.setAttribute("position",new et(b,3)),F.setAttribute("q",new et(T,4)),r.add(new at(F,new cn({...o,uniforms:c,vertexShader:"attribute vec4 q;uniform vec2 b;varying vec2 p;varying vec4 Q;void main(){p=position.xy;Q=q;gl_Position=vec4(p*b,0.,1.);}",fragmentShader:"varying vec2 p;varying vec4 Q;void main(){vec2 d=max(Q.xy-p,p-Q.zw);float l=length(max(d,0.));gl_FragColor=vec4(1.,1.-.45*exp(-l*2.2),1.,1.);}"})))}let v=ee.r,S=new De;v.getClearColor(S);let M=v.getClearAlpha();v.setRenderTarget(s),v.setClearColor(16777215,1),v.clear(),v.render(r,a),v.setRenderTarget(null),v.setClearColor(S,M),n.nang={t:s.texture,o:new ft(0,0,1/e,1/t)}}var xf=class{constructor(e=2048,t=2048){this.cv=document.createElement("canvas"),this.cv.width=e,this.cv.height=t,this.c=this.cv.getContext("2d"),this.x=this.y=this.hh=0}o(e,t,i){this.x+e>this.cv.width&&(this.x=0,this.y+=this.hh+4,this.hh=0);let s=this.x,r=this.y,a=this.c;a.save(),a.beginPath(),a.rect(s,r,e,t),a.clip(),a.translate(s,r),i(a,e,t),a.restore(),this.x+=e+4,this.hh=Math.max(this.hh,t);let o=this.cv.width,c=this.cv.height;return[[s/o,1-(r+t)/c],[(s+e)/o,1-(r+t)/c],[(s+e)/o,1-r/c],[s/o,1-r/c]]}tex(){let e=new ji(this.cv);return e.colorSpace=Ft,e.anisotropy=8,e}};function y0(n,e,t,i,s,r,a="700",o=2){let c=[],l="";n.font=`${a} ${r}px "Be Vietnam Pro",sans-serif`;for(let h of e.split(" ")){let u=l?l+" "+h:h;n.measureText(u).width>s&&l?(c.push(l),l=h):l=u}if(c.push(l),c.length>o&&r>12)return y0(n,e,t,i,s,r*.9,a,o);n.textAlign="center",n.textBaseline="middle",c.forEach((h,u)=>n.fillText(h,t,i+(u-(c.length-1)/2)*r*1.18))}function M0(){if(ee.m)return ee.m;let n=ee.tex.betong,e=ee.tex.betongN;return ee.m={son:bf("son"),duong:bf("duong"),mat:Ko(new Ct({map:n,vertexColors:!0,roughness:.88,metalness:0,envMapIntensity:.9})),kl:new Ct({vertexColors:!0,roughness:.38,metalness:.75}),nhua:new Ct({vertexColors:!0,roughness:.45,metalness:0}),kinh:new Ct({color:1054749,roughness:.06,metalness:0,envMapIntensity:1.6})}}function c1(n,[e,t,i,s],r,a,o){let c=e+i/2,l=t+s/2,h=r<0?Math.PI:0,u=(R,U)=>c+r*R,d=(R,U)=>l+r*U,f=s/2,p=(R,U,A,L,N,O,D,W,V)=>R.hop(u(U,L),A,d(U,L),N,O,D,W,h,V),x=(R,U,A,L,N,O,D,W="#fff")=>R.quad([u(U-N/2,L),A,d(U-N/2,L)],[u(U+N/2,L),A,d(U+N/2,L)],[u(U+N/2,L),A+O,d(U+N/2,L)],[u(U-N/2,L),A+O,d(U-N/2,L)],W,D),g="#d9c79c",m="#ece9e0",_=3.5;p(n.mat,0,0,0,i,.7,s,"#8d8a84"),p(n.mat,0,.7,0,i-.1,_*2-.1,s-.1,g);let y=Math.round(i/4.4),v=i/y;for(let R=0;R<=y;R++)for(let U of[f,-f])p(n.mat,-i/2+R*v,0,U,.42,_*2+.7,.42,m);for(let R of[_+.45,_*2+.55])p(n.mat,0,R,0,i+.7,.28,s+.7,m);p(n.mat,0,_*2+.83,f+.18,i+.3,.75,.16,m),p(n.mat,0,_*2+.83,-f-.18,i+.3,.75,.16,m);for(let R of[-1,1])p(n.mat,R*(i/2+.18),_*2+.83,0,.16,.75,s+.3,m);let S=(R,U,A,L,N)=>{let O=A>0?1:-1,D=A;((V,J,ie,he)=>n.kinh.quad([u(V-O*ie/2,D),J,d(V-O*ie/2,D+O*.03)],[u(V+O*ie/2,D),J,d(V+O*ie/2,D+O*.03)],[u(V+O*ie/2,D),J+he,d(V+O*ie/2,D+O*.03)],[u(V-O*ie/2,D),J+he,d(V-O*ie/2,D+O*.03)],"#fff"))(R,U,L,N);for(let V of[-L/2,-L/6,L/6,L/2])p(n.nhua,R+V,U,D+O*.05,.07,N,.09,"#e9ebea");for(let V of[0,N*.68,N])p(n.nhua,R,U+V-.03,D+O*.05,L+.07,.07,.09,"#e9ebea");p(n.mat,R,U-.16,D+O*.12,L+.35,.1,.34,m),p(n.mat,R,U+N+.12,D+O*.22,L+.4,.1,.55,m)},M=Math.floor(y/2);for(let R=0;R<y;R++){let U=-i/2+(R+.5)*v;for(let A=0;A<2;A++)A===0&&R===M||S(U,1.45+A*_,f-.05,v-1.5,1.75),S(U,1.45+A*_,-f+.05,v-1.9,1.55)}let b=-i/2+(M+.5)*v;n.kinh.quad([u(b-1.6,f),.3,d(b-1.6,f)],[u(b+1.6,f),.3,d(b+1.6,f)],[u(b+1.6,f),3.1,d(b+1.6,f)],[u(b-1.6,f),3.1,d(b-1.6,f)],"#fff");for(let R of[-1.6,-.03,1.6])p(n.kl,b+R,.3,f+.03,.07,2.8,.08,"#b9bfc4");p(n.mat,b,3.35,f+1.5,5.4,.22,3.4,m);for(let R of[-2.4,2.4])p(n.mat,b+R,.3,f+2.9,.32,3.05,.32,m);p(n.mat,b,0,f+1.7,6.4,.15,4,"#a7a39b"),p(n.mat,b,.15,f+1.5,5.6,.15,3.4,"#b5b1a8");let T=o.o(1500,130,(R,U,A)=>{R.fillStyle="#0a3f86",R.fillRect(0,0,U,A),R.strokeStyle="#fff",R.lineWidth=5,R.strokeRect(7,7,U-14,A-14),R.fillStyle="#fff",R.font='800 74px "Be Vietnam Pro",sans-serif',R.textAlign="center",R.textBaseline="middle",R.fillText(a,U/2,A/2+4)}),F=Math.min(i*.62,22),P=F*130/1500;p(n.kl,0,_*2+1,f+.36,F+.2,P+.2,.12,"#c9ced2"),x(n.chu,0,_*2+1.1,f+.43,F,P,T);{let R=_*2+.9,U=1.9,A=i/2-1,L=s/2-1,N=(W,V,J)=>[u(W,J),V,d(W,J)],O="#8b4634",D=L;n.mat.quad(N(-A,R,L),N(A,R,L),N(A-D,R+U,0),N(-A+D,R+U,0),O),n.mat.quad(N(A,R,-L),N(-A,R,-L),N(-A+D,R+U,0),N(A-D,R+U,0),O),n.mat.quad(N(A,R,L),N(A,R,-L),N(A-D,R+U,0),N(A-D,R+U,0),O),n.mat.quad(N(-A,R,-L),N(-A,R,L),N(-A+D,R+U,0),N(-A+D,R+U,0),O)}for(let R of[-1,1]){let U=R*(i/2-3),A=_*2+2.2;n.kl.tru([u(U-1,0),A+.6,d(U-1,-1.5)],[u(U+1,0),A+.6,d(U+1,-1.5)],.55,.55,"#d3d7da",14),p(n.kl,U,A-1,-1.5,1.7,1.1,.7,"#8b9094")}for(let R=1;R<y;R+=2)p(n.nhua,-i/2+R*v+.9,_+.75,f+.28,.8,.55,.32,"#dfe1df")}function af(n,e,t,i,s){let r=4.4+e()*1.6,a=9+e()*5,o=2+Math.floor(e()*3.2),c=o*3.3+.6,l=["#d8c9a4","#c9d3cf","#d9b8a0","#b9c7d6","#e2ddd0","#cfd6b8","#c7a58c","#dcdcdc"][Math.floor(e()*8)],h=Math.cos(s),u=Math.sin(s),d=(f,p)=>[t+f*h+p*u,i-f*u+p*h];n.mat.hop(t,0,i,r,c,a,l,s),n.mat.hop(t,c,i,r+.3,.25,a+.3,"#e8e5dc",s);for(let f=0;f<o;f++){let p=.9+f*3.3,[x,g]=d(0,a/2+.03);n.kinh.hop(x,p,g,r*.62,1.7,.05,"#fff",s,"t");let[m,_]=d(0,a/2+.35);f&&n.mat.hop(m,p-.75,_,r*.9,.16,.8,"#e8e5dc",s);let[y,v]=d(0,a/2+.72);f&&n.kl.hop(y,p-.6,v,r*.9,.85,.05,"#5c6468",s)}if(e()<.6){let[f,p]=d(r*.15,-a*.2);n.kl.tru([f-.8*h,c+1.4,p+.8*u],[f+.8*h,c+1.4,p-.8*u],.5,.5,"#d3d7da",12),n.kl.hop(f,c+.2,p,1.3,.8,.6,"#8b9094",s)}else n.mat.hop(d(0,-a*.25)[0],c+.2,d(0,-a*.25)[1],r*.7,2.3,a*.35,l,s)}function aa(n,e,t,i,s){n.kl.tru([e,0,t],[e,6.6,t],.075,.05,"#9aa1a6",8),n.kl.tru([e,6.5,t],[e+i*1.5,7,t+s*1.5],.04,.035,"#9aa1a6",6),n.kl.hop(e+i*1.7,6.95,t+s*1.7,Math.abs(i)*.7+.22,.08,Math.abs(s)*.7+.22,"#c4c9cc")}function yg(n,e,t){let i=[];for(let[r,a]of e){n.mat.tru([r,0,a],[r,8.6,a],.17,.11,"#a9a69f",8);for(let o of[7.4,8.2])n.kl.hop(r,o,a,t==="x"?.1:1.9,.09,t==="x"?1.9:.1,"#6d7276")}for(let r=1;r<e.length;r++)for(let a of[7.5,8.3])for(let o of[-.8,0,.8]){let c=e[r-1],l=e[r],h=8;for(let u=0;u<h;u++)for(let d of[u/h,(u+1)/h])i.push(c[0]+(l[0]-c[0])*d+(t==="x"?0:o),a-1.1*4*d*(1-d)*.5,c[1]+(l[1]-c[1])*d+(t==="x"?o:0))}let s=new Rt;return s.setAttribute("position",new et(i,3)),new Os(s,new bs({color:1711134}))}function l1(){let n=new mi,e=Zo("#b02a22"),t=Zo("#dcdcd4"),i=h=>h.clone().multiplyScalar(.5),s=i(e),r=i(t),a=.15,o=.035,c=[0,0,0],l=(h,u,d,f,p,x)=>{let g=[u[0]-h[0],u[1]-h[1],u[2]-h[2]],m=[f[0]-h[0],f[1]-h[1],f[2]-h[2]],_=[g[1]*m[2]-g[2]*m[1],g[2]*m[0]-g[0]*m[2],g[0]*m[1]-g[1]*m[0]],y=Math.hypot(..._)||1;_=_.map(S=>S/y),_[0]*((h[0]+d[0])/2-c[0])+_[1]*((h[1]+d[1])/2-c[1])+_[2]*((h[2]+d[2])/2-c[2])<0&&([h,u,d,f]=[u,h,f,d],_=_.map(S=>-S));let v=[[h,p],[u,p],[d,x],[h,p],[d,x],[f,x]];for(let[S,M]of v)n.p.push(...S),n.n.push(..._),n.u.push((S[0]+S[2]*.7)*.4,S[1]*1.5+S[2]*.4),n.c.push(M.r,M.g,M.b)};for(let[h,u]of BS()){let d=u?e:t,f=u?s:r,p=h.map(M=>[M[0],wn(M[0],M[1]),M[1]]),x=(M,b)=>[M[0],M[1]+b,M[2]];c=[(p[0][0]+p[2][0])/2,(p[0][1]+p[2][1])/2+a*.4,(p[0][2]+p[2][2])/2];let g=(M,b,T)=>M.map((F,P)=>F+(b[P]-F)*T),m=Math.hypot(p[0][0]-p[3][0],p[0][2]-p[3][2])||1,_=o/m,y=p.map(M=>x(M,a-o)),v=[x(g(p[0],p[3],_),a),x(g(p[1],p[2],_),a),x(g(p[2],p[1],_),a),x(g(p[3],p[0],_),a)],S=l;S(v[0],v[1],v[2],v[3],d,d),S(p[1],p[0],y[0],y[1],f,d),S(y[1],y[0],v[0],v[1],d,d),S(p[3],p[2],y[2],y[3],f,d),S(y[3],y[2],v[2],v[3],d,d),S(p[0],p[3],y[3],y[0],f,d),S(p[2],p[1],y[1],y[2],f,d)}return n}var h1={2:-1,3:-1,4:-1,5:1,6:0,7:-1,8:-1,9:1,10:1,11:-1},u1={1:"XUẤT PHÁT",2:"DỪNG XE NHƯỜNG ĐƯỜNG CHO NGƯỜI ĐI BỘ",3:"DỪNG VÀ KHỞI HÀNH XE TRÊN DỐC",4:"QUA VỆT BÁNH XE VÀ ĐƯỜNG VÒNG VUÔNG GÓC",5:"QUA NGÃ TƯ CÓ ĐÈN TÍN HIỆU",6:"QUA ĐƯỜNG VÒNG QUANH CO",7:"GHÉP XE DỌC VÀO NƠI ĐỖ",8:"GHÉP XE NGANG VÀO NƠI ĐỖ",9:"TẠM DỪNG Ở CHỖ CÓ ĐƯỜNG SẮT",10:"THAY ĐỔI SỐ TRÊN ĐƯỜNG BẰNG",11:"KẾT THÚC"};function Mg(n,e,t,i,s){let r=h1[s]??-1,a=r===0?0:r>0?Math.PI/2:-Math.PI/2,o=Math.cos(a),c=Math.sin(a),l=(p,x,g)=>[t+p*o+g*c,x,i-p*c+g*o],h=1.9,u=1.2,d=1.55;for(let p of[-.75,.75]){let x=l(p,0,-.05);n.kl.tru(x,[x[0],d+u,x[2]],.035,.035,"#b9bfc3",8)}n.kl.hop(t,d,i,h+.06,u+.06,.04,"#aeb4b8",a);let f=e.o(480,304,(p,x,g)=>{p.fillStyle="#0c4a9c",p.fillRect(0,0,x,g),p.strokeStyle="#fff",p.lineWidth=7,p.strokeRect(9,9,x-18,g-18),p.fillStyle="#ffd21f",p.font='800 84px "Be Vietnam Pro",sans-serif',p.textAlign="center",p.textBaseline="middle",p.fillText("BÀI "+s,x/2,84),p.fillStyle="#fff",y0(p,u1[s]||"",x/2,206,x-50,40,"700",3)});n.chu.quad(l(-h/2,d+.03,.035),l(h/2,d+.03,.035),l(h/2,d+u+.03,.035),l(-h/2,d+u+.03,.035),"#fff",f)}function d1(n){let e=M0(),t={kl:new mi,den:new mi};t.kl.tru([0,0,0],[0,3.9,0],.075,.06,"#8f979c",12),t.kl.hop(0,0,0,.34,.05,.34,"#7d8589"),t.den.hop(.02,2.75,0,.2,1.08,.36,"#0d0f11"),t.den.hop(0,2.7,0,.03,1.18,.46,"#101214"),t.den.hop(.02,2.05,0,.16,.42,.56,"#0d0f11");for(let l=0;l<3;l++)for(let h=0;h<7;h++){let u=Math.PI*(h/6),d=Math.PI*((h+1)/6);if(h>5)break;let f=3.62-l*.34,p=.145;t.den.quad([.12,f+Math.sin(u)*p,-Math.cos(u)*p],[.12,f+Math.sin(d)*p,-Math.cos(d)*p],[.34,f+Math.sin(d)*p-.03,-Math.cos(d)*p],[.34,f+Math.sin(u)*p-.03,-Math.cos(u)*p],"#0d0f11")}let i=new at(t.kl.geo(),e.kl),s=new at(t.den.geo(),e.nhua.clone());s.material.side=Ut,n.add(i,s);let r=["#ff2a1c","#ffb314","#1fe06a"].map((l,h)=>{let u=new at(new Ur(.125,24),new Ln({color:1118481}));return u.rotation.y=Math.PI/2,u.position.set(.125,3.62-h*.34,0),u.userData.on=new De(l).multiplyScalar(1.9),n.add(u),u}),a=document.createElement("canvas");a.width=128,a.height=96;let o=new ji(a);o.colorSpace=Ft;let c=new at(new Zi(.5,.375),new Ln({map:o,color:new De(2.4,2.4,2.4)}));return c.rotation.y=Math.PI/2,c.position.set(.105,2.26,0),n.add(c),{lamps:r,cd:a,tx:o,key:"",bong:[i,s]}}function f1(n){for(let e of[53.565,55]){n.kl.hop(e,0,-42,.075,.022,9.4,"#9a9c9d");for(let t of[-.09,.09])n.nhua.hop(e+t,0,-42,.05,.008,7,"#1c1d1e")}for(let[e,t]of[[-47.6,-45.9],[-38.1,-36.4]]){for(let i of[53.565,55])n.kl.hop(i,.13,(e+t)/2,.075,.13,t-e,"#77716b");for(let i=e+.2;i<t;i+=.55)n.mat.hop(54.28,.08,i,2.3,.1,.22,"#8a867e")}for(let[e,t,i]of[[58.4,-46.9,1],[50.2,-37.1,-1]]){n.nhua.hop(e,0,t,.42,1.05,.42,"#d9a514");let s=[e,.95,t],r=[0,Math.sin(1.35),i*Math.cos(1.35)];for(let a=0;a<8;a++){let o=s.map((c,l)=>c+r[l]*.55);n.nhua.tru(s,o,.05,.05,a%2?"#e9e9e6":"#c3271e",8),s=o}n.kl.tru([e+i*1.1,0,t],[e+i*1.1,2.9,t],.04,.04,"#b9bfc3",8);for(let a of[-1,1])for(let c of[1,-1])n.nhua.quad([e+i*1.1+c*.05,2.6-a*.62*.5*c,t-.62*c],[e+i*1.1+c*.05,2.6+a*.62*.5*c,t+.62*c],[e+i*1.1+c*.05,2.75+a*.62*.5*c,t+.62*c],[e+i*1.1+c*.05,2.75-a*.62*.5*c,t-.62*c],a>0?"#e9e9e6":"#c3271e")}}function p1(n){let e=[...tt.up,...tt.down].sort((s,r)=>s-r),t=e[0],i=e[3];for(let[s,r]of[[tt.yMin,-1],[tt.yMax,1]]){for(let c=1;c<e.length;c++){let l=e[c-1],h=e[c],u=wn(l,s),d=wn(h,s),f=fa==="exam"?v0:.02,p=[l,-.05,s],x=[h,-.05,s],g=[h,d+f,s],m=[l,u+f,s];r>0?n.mat.quad(p,x,g,m,"#9d9a92"):n.mat.quad(x,p,m,g,"#9d9a92")}let a=s-r*.25,o=0;for(let c=t+1;c<=i-1+.01;c+=2,o++){let l=wn(c,a);if(n.nhua.tru([c,l,a],[c,l+.85,a],.045,.045,o%2?"#e6e6e2":"#c3271e",8),c+2<=i-1+.01)for(let h of[.45,.82])n.nhua.tru([c,l+h,a],[c+2,wn(c+2,a)+h,a],.03,.03,o%2?"#c3271e":"#e6e6e2",6,!1)}}}function m1(n){let e=new Xt,t={key:n,g:e,bong:[],chan:[],cones:null,coneM:[]},i=M0(),s=Mf(77),r=new xf,a={mat:new mi,kl:new mi,nhua:new mi,kinh:new mi,chu:new mi};t.mep=s1(n);let o=Tt.x,c=Tt.y,l=(g,m,_,y=0)=>{let v=new at(g,m);return v.receiveShadow=_,v.renderOrder=y,v.matrixAutoUpdate=!1,e.add(v),v},h=[[null,[as(-1500,-1500,1500,1500)]]],u=[],d=[];if(n==="exam"){let g=new Set(["#00000033","#ffffff14","#ffb53d88","#eceee8","#c8423a","#c9ced1","#6b5a44","#3b4045"]);for(let[m,_]of f0())m==="#3b4045"?d.push([null,_]):g.has(m)||u.push([m==="#cdb88a"?"#d8a531":m,_]);d.push([null,$s.road])}else{let g=[],m=(S,M,b,T,F=.15)=>g.push(Sn(S,M,b,T,F));((S,M,b,T)=>{m(S,M,b,M),m(b,M,b,T),m(b,T,S,T),m(S,T,S,M)})(-103.85,-63.85,103.85,63.85);for(let[S,M]of[[-96,-4],[4,96]])for(let[b,T]of[[-56,-4],[4,56]]){let F=S+-.15,P=M+.15,R=b-.15,U=T+.15;m(F,U,P,U),m(P,R,P,U),m(F,R,F,U),S<0&&b>0?(m(F,R,Se.x0,R),m(Se.x1,R,P,R)):m(F,R,P,R)}let y=[];for(let[S,M,b,T]of Bg){let F=Math.hypot(b-S,T-M),P=Math.floor(F/4);for(let R=0;R<P;R++){let U=R*4/F,A=(R*4+2)/F;y.push(Sn(S+(b-S)*U,M+(T-M)*U,S+(b-S)*A,M+(T-M)*A,.15))}}m(-8,0,-8,3.85,.45),m(8,0,8,-3.85,.45),m(0,-8,-3.85,-8,.45),m(0,8,3.85,8,.45),m(52,-63.85,52,-60,.45),m(Se.x0,Se.y0,Se.x0,Se.y1,.14),m(Se.x0,Se.y1,Se.x1,Se.y1,.14),m(Se.x1,Se.y1,Se.x1,Se.y0,.14),u=[["#e8b820",y],["#eeeee8",g]],d=[[null,yf.map(S=>kS(S,jo))],[null,[as(Se.x0-.6,Se.y0-.2,Se.x1+.6,Se.y1+.6)]],[null,[as(32,3.9,66,16)]]];let v=[];for(let S=0;S<=8;S++)v.push(Sn(36+S*2.9,10.6,36+S*2.9,15.6,.1));u.push(["#eeeee8",v])}if(t.co=bf("co"),n==="exam"&&(t.co.defines={...t.co.defines||{},CAT_MEP:1}),l(ph(u,0),i.son,!0,1),l(ph(d,0),i.duong,!0,2),l(ph(h,n==="exam"?v0:0),t.co,!0,3),n==="exam"&&l(ph([[null,[as(-o,-c,o,c)]]],-.03),i.duong,!1,4),n==="exam"){let g=l(l1().geo(),i.mat,!0,0);t.boVia=g}p1(a);for(let[g,m,_,y]of[[0,-c,o*2,.2],[0,c,o*2,.2],[-o,0,.2,c*2],[o,0,.2,c*2]])a.mat.hop(g,0,m,_,.5,y+(y<1?.08:0),"#8f8b82"),a.mat.hop(g,.5,m,_,1.35,y,"#cfc19a"),a.mat.hop(g,1.85,m,_+(_<1?.14:0),.1,y+(y<1?.14:0),"#e4e0d4"),t.chan.push([g-_/2,m-y/2,g+_/2,m+y/2,1]);for(let g=-o;g<=o+.1;g+=4)for(let m of[-c,c])a.mat.hop(g,0,m,.36,2.1,.36,"#ddd6c2");for(let g=-c+4;g<c;g+=4)for(let m of[-o,o])a.mat.hop(m,0,g,.36,2.1,.36,"#ddd6c2");for(let g of Qo)c1(a,g,n==="exam"?1:-1,n==="exam"?"TRUNG TÂM SÁT HẠCH LÁI XE":"TRƯỜNG DẠY LÁI XE",r),t.chan.push([g[0],g[1],g[0]+g[2],g[1]+g[3],1]);for(let g=-o-10;g<o+20;g+=5.6+s()*2.5)s()<.62&&af(a,s,g,c+24+s()*4,Math.PI);for(let g=-c;g<c;g+=5.8+s()*3)s()<.5&&af(a,s,o+25+s()*4,g,-Math.PI/2);for(let g=-c;g<c;g+=6+s()*8)s()<.35&&af(a,s,-o-26-s()*5,g,Math.PI/2);{let g=[],m=[];for(let _=-o-30;_<=o+30;_+=28)g.push([_,c+6.5]);for(let _=-c-20;_<=c+20;_+=28)m.push([o+6.5,_]);e.add(yg(a,g,"x"),yg(a,m,"z"))}if(n==="exam"){for(let[_,y,v]of m0)Mg(a,r,_,y,v);Mg(a,r,-78.5,42.2,"1"),f1(a);for(let _=-70;_<=70;_+=28)aa(a,_,-47.2,0,1);for(let _=-66;_<=2;_+=34)aa(a,_,41.9,0,-1);for(let _ of[-20,14])for(let y of[-1,1])aa(a,y*93.2,_,-y,0);for(let _ of[-60,-28,30,62])aa(a,_,5.2,0,-1);a.kl.tru([-12,0,-48.9],[-12,8,-48.9],.05,.03,"#d5d9db",8);let g=r.o(180,120,(_,y,v)=>{_.fillStyle="#d21a16",_.fillRect(0,0,y,v),_.fillStyle="#ffe600",_.beginPath();for(let S=0;S<10;S++){let M=S%2?14:36,b=-Math.PI/2+S*Math.PI/5;_.lineTo(y/2+M*Math.cos(b),v/2+M*Math.sin(b))}_.fill()});a.chu.quad([-11.95,6.6,-48.9],[-10,6.45,-48.6],[-10,7.75,-48.6],[-11.95,7.9,-48.9],"#fff",g),a.chu.quad([-10,6.45,-48.62],[-11.95,6.6,-48.92],[-11.95,7.9,-48.92],[-10,7.75,-48.62],"#fff",[g[1],g[0],g[3],g[2]]);let m=new Xt;m.position.set(la[0],0,la[1]),e.add(m),t.den=d1(m),m.updateMatrixWorld(!0),t.bong.push(...t.den.bong.map(_=>{let y=_.clone();return y.geometry=_.geometry.clone().applyMatrix4(_.matrixWorld),y}))}else{for(let m=-84;m<=84;m+=28)for(let _ of[-65.6,65.6])aa(a,m,_,0,_<0?1:-1);for(let m of[-70,-30,30,72])aa(a,m,-5.4,0,1);let g=r.o(200,200,(m,_,y)=>{m.fillStyle="#ffcf1a",m.strokeStyle="#c8201a",m.lineWidth=20,m.lineJoin="round",m.beginPath(),m.moveTo(100,16),m.lineTo(186,170),m.lineTo(14,170),m.closePath(),m.fill(),m.stroke(),m.fillStyle="#111",m.font='800 50px "Be Vietnam Pro",sans-serif',m.textAlign="center",m.fillText("10%",100,148)});a.kl.tru([73,0,-65.8],[73,2.6,-65.8],.035,.035,"#b9bfc3",8),a.chu.quad([73.05,1.75,-65.2],[73.05,1.75,-66.4],[73.05,2.95,-66.4],[73.05,2.95,-65.2],"#fff",g)}for(let g of["mat","kl","nhua","kinh"])if(a[g].p.length){let m=l(a[g].geo(),i[g],!1);g!=="kinh"&&t.bong.push(m)}a.chu.p.length&&l(a.chu.geo(),new Ct({map:r.tex(),roughness:.5,alphaTest:.5}),!1);let f=a1(n);t.cayTrong=vg(f.trong),t.cayNgoai=vg(f.ngoai),t.cayTrong.renderOrder=4,t.cayNgoai.renderOrder=5,e.add(t.cayTrong,t.cayNgoai),o1(t);let p=(g,m)=>new Ln({color:g,transparent:!0,opacity:m,depthWrite:!1,side:Ut,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-14,toneMapped:!1,fog:!1}),x=new Zi(1,1);x.rotateX(-Math.PI/2),t.zone=new at(x,p("#ffb53d",.3)),t.bay=new at(x,p("#ffb53d",.2)),t.pathGeo=new Rt,t.pathGeo.setAttribute("position",new Jt(new Float32Array(18*600),3)),t.path=new at(t.pathGeo,p("#6fe88c",.85)),t.path.frustumCulled=!1;for(let g of[t.zone,t.bay,t.path])g.renderOrder=20,e.add(g);return t}var ni={x:1.15,y:1.155,z:-.367},re={parts:{},g:null,than:null,mat:{},guong:{},so:{x:0,y:0},hb:1},ct=(n,e,t)=>new B(n,e,t),ki={k:{value:.05},a:{value:.05}};function g1(){let n=new Ct({color:0,roughness:.02,metalness:0,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:Ut,envMapIntensity:1});return n.onBeforeCompile=e=>{e.uniforms.kK=ki.k,e.uniforms.aK=ki.a,e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform float kK,aK;
void main() {`).replace("#include <opaque_fragment>","gl_FragColor=vec4(outgoingLight*kK,1.);").replace("#include <premultiplied_alpha_fragment>","gl_FragColor.a=aK;")},n}function b1(n){return new cn({uniforms:{t:{value:n},E:{value:ct()},C:{value:ct()},N:{value:ct()},Ux:{value:ct()},Uy:{value:ct()},R:{value:new ft},M:{value:new Ye},toi:{value:.88}},side:Ut,vertexShader:"uniform mat4 M;varying vec3 p;void main(){p=(M*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D t;uniform vec3 E,C,N,Ux,Uy;uniform vec4 R;uniform float toi;varying vec3 p;
void main(){vec3 d=p-E;vec3 q=E+d*(dot(C-E,N)/dot(d,N))-C;vec2 u=(vec2(dot(q,Ux),dot(q,Uy))-R.xy)/(R.zw-R.xy);gl_FragColor=vec4(texture2D(t,u).rgb*toi,1.);
#include <colorspace_fragment>
}`})}var _f={trai:{ten:"mir_left",k:.37,w:448,h:280,huong:[-1,-.165,-.16],huongHa:[-1,-.3,-.13]},phai:{ten:"mir_right",k:.3,w:448,h:280,huong:[-1,-.165,.17],huongHa:[-1,-.47,.135]},giua:{ten:"mir_rear",k:1,w:640,h:192,huong:[-1,-.035,-.02],huongHa:[-1,-.035,-.02]}};function Eh(n,e){let t=ct(...n.huong).lerp(ct(...n.huongHa),e).normalize(),i=ct(ni.x,ni.y,ni.z),s=n.C,r=s.clone().sub(i).normalize(),a=t.clone().sub(r).normalize(),o=i.clone().sub(s).dot(a),c=i.clone().addScaledVector(a,-2*o),l=s.clone().lerp(c,n.k),h=a.clone().negate(),u=ct(0,1,0).cross(h).normalize(),d=h.clone().cross(u),f=9,p=-9,x=9,g=-9,m=ct();for(let T of n.pts){m.copy(T).sub(i);let F=s.clone().sub(i).dot(a)/m.dot(a);m.multiplyScalar(F).add(i).sub(s);let P=m.dot(u),R=m.dot(d);f=Math.min(f,P),p=Math.max(p,P),x=Math.min(x,R),g=Math.max(g,R)}let _=n.mat.uniforms;_.E.value.copy(i),_.C.value.copy(s),_.N.value.copy(a),_.Ux.value.copy(u),_.Uy.value.copy(d),_.R.value.set(f,x,p,g);let y=s.clone().sub(l).dot(a),v=s.clone().sub(l).dot(u),S=s.clone().sub(l).dot(d),M=y+.035*n.k,b=M/y;n.cam.projectionMatrix.makePerspective((v+f)*b,(v+p)*b,(S+g)*b,(S+x)*b,M,500),n.cam.projectionMatrixInverse.copy(n.cam.projectionMatrix).invert(),n.cam.matrix.makeBasis(u,d,h).setPosition(l)}function js(n,e,t){return n.updateMatrix(),{o:n,m:n.matrix.clone(),P:ct(...e),A:ct(...t).normalize()}}var of=new Pn,bh=new Ye;function Go(n,e){of.setFromAxisAngle(n.A,e),bh.makeRotationFromQuaternion(of);let t=n.P.clone().applyQuaternion(of);bh.setPosition(n.P.x-t.x,n.P.y-t.y,n.P.z-t.z),n.o.matrixAutoUpdate=!1,n.o.matrix.multiplyMatrices(bh,n.m),n.o.matrixWorldNeedsUpdate=!0}function Sg(n,e,t,i,s,r,a){let o=document.createElement("canvas");o.width=o.height=512;let c=o.getContext("2d"),l=256,h=c.createRadialGradient(l,l,60,l,l,256);h.addColorStop(0,"#15181b"),h.addColorStop(.75,"#090b0c"),h.addColorStop(1,"#050607"),c.fillStyle=h,c.fillRect(0,0,512,512),c.translate(l,l);let u=f=>(-225+270*f/n)*Math.PI/180;c.strokeStyle="#5fb7ff55",c.lineWidth=3,c.beginPath(),c.arc(0,0,236,u(0),u(n)),c.stroke(),a&&(c.strokeStyle="#e0322a",c.lineWidth=12,c.beginPath(),c.arc(0,0,226,u(a),u(n)),c.stroke());for(let f=0;f<=n+1e-6;f+=t){let p=Math.abs(f/e-Math.round(f/e))<1e-6,x=u(f);c.strokeStyle=a&&f>=a?"#ff5a4a":"#f2f6f8",c.lineWidth=p?7:3,c.beginPath(),c.moveTo(Math.cos(x)*(p?196:212),Math.sin(x)*(p?196:212)),c.lineTo(Math.cos(x)*232,Math.sin(x)*232),c.stroke()}c.textAlign="center",c.textBaseline="middle",c.font='600 46px "Chakra Petch","Segoe UI",sans-serif';for(let f=0;f<=n+1e-6;f+=i){let p=u(f);c.fillStyle=a&&f>=a?"#ff6a5a":"#f4f7f8",c.fillText(String(f),Math.cos(p)*158,Math.sin(p)*158)}c.fillStyle="#9fb0bb",c.font='500 27px "Chakra Petch","Segoe UI",sans-serif',s.split("|").forEach((f,p,x)=>c.fillText(f,0,-92+p*28)),c.strokeStyle="#dfe7ea",c.lineWidth=5;for(let f=0;f<=4;f++){let p=(140-f*25)*Math.PI/180,x=f%2?100:92;c.beginPath(),c.moveTo(Math.cos(p)*x,84+Math.sin(p)*x),c.lineTo(Math.cos(p)*112,84+Math.sin(p)*112),c.stroke()}c.font='600 22px "Chakra Petch","Segoe UI",sans-serif',c.fillStyle=r==="E"?"#ff6a5a":"#9fc9ff",c.fillText(r,-52,132),c.fillStyle=r==="E"?"#f4f7f8":"#ff6a5a",c.fillText(r==="E"?"F":"H",52,132);let d=new ji(o);return d.colorSpace=Ft,d.anisotropy=8,d}function Tg(n,e){let t=new Xt,i=ct(0,0,1),s=e.clone().cross(i).normalize();t.matrixAutoUpdate=!1,t.matrix.makeBasis(i,s,e).setPosition(n.clone().addScaledVector(e,.0035));let r=new Ji;r.moveTo(-.0014,-.009),r.lineTo(.0014,-.009),r.lineTo(5e-4,.0435),r.lineTo(-5e-4,.0435);let a=new at(new lo(r),new Ln({color:new De(1.6,.16,.06),side:Ut}));a.position.z=8e-4;let o=new at(new Bs(.0072,.008,.005,24),new Ct({color:723981,roughness:.4}));return o.rotation.x=Math.PI/2,o.position.z=.0025,t.add(a,o),re.than.add(t),a}function wg(n){let e=n.geometry.attributes.position,t=new Float32Array(e.count*2),i=new on().setFromBufferAttribute(e),s=ct();for(let r=0;r<e.count;r++)s.fromBufferAttribute(e,r),t[r*2]=(s.z-i.min.z)/(i.max.z-i.min.z),t[r*2+1]=(s.y-i.min.y)/(i.max.y-i.min.y);n.geometry.setAttribute("uv",new Jt(t,2))}function x1(){let n=new Xt;n.position.set(1.853,.523,.002),re.than.add(n);let e=new Ct({color:789774,roughness:.38}),t=new Ct({color:12040893,roughness:.28,metalness:.9}),i=new Ct({color:1513498,roughness:.62,side:Ut,normalMap:re.mat.da&&re.mat.da.normalMap,normalScale:new ae(.6,.6)}),s=(S,M,b,T,F,P)=>{let R=new Ji,U=S/2,A=M/2;R.moveTo(-U+b,-A),R.lineTo(U-b,-A),R.quadraticCurveTo(U,-A,U,-A+b),R.lineTo(U,A-b),R.quadraticCurveTo(U,A,U-b,A),R.lineTo(-U+b,A),R.quadraticCurveTo(-U,A,-U,A-b),R.lineTo(-U,-A+b),R.quadraticCurveTo(-U,-A,-U+b,-A);let L=new at(new Br(R,{depth:T,bevelSize:.0015,bevelThickness:.0015,bevelSegments:2,curveSegments:8}),F);return L.rotation.x=-Math.PI/2,L.position.y=P,L.receiveShadow=L.castShadow=!0,n.add(L),L};s(.198,.132,.012,.004,e,-.004),s(.134,.104,.03,.004,t,.001),s(.124,.094,.026,.005,e,.0015);let r=new Xt;r.position.y=-.03,n.add(r);let a=new at(new Bs(.0058,.0065,.16,14),t);a.position.y=.08,r.add(a);let o=new at(new Bs(.0125,.0105,.022,20),t);o.position.y=.15,r.add(o);let c=[[1e-4,.2075],[.01,.2068],[.017,.2035],[.0215,.1965],[.0228,.187],[.0215,.175],[.0175,.1635],[.0128,.158]].map(([S,M])=>new ae(S,M)).reverse(),l=new at(new co(c,40),new Ct({color:1052947,roughness:.42}));r.add(l);let h=document.createElement("canvas");h.width=h.height=256;let u=h.getContext("2d");u.fillStyle="#d9dcde",u.beginPath(),u.arc(128,128,126,0,7),u.fill(),u.fillStyle="#17191b",u.beginPath(),u.arc(128,128,112,0,7),u.fill(),u.strokeStyle="#fff",u.lineWidth=8,u.lineCap="round",u.beginPath();for(let S of[74,128,182])u.moveTo(S,88),u.lineTo(S,168);u.moveTo(74,128),u.lineTo(182,128),u.stroke(),u.fillStyle="#fff",u.font='700 38px "Chakra Petch","Segoe UI",sans-serif',u.textAlign="center",u.textBaseline="middle",[["1",74,62],["3",128,56],["5",182,62],["2",74,196],["4",128,202],["R",182,196]].forEach(([S,M,b])=>u.fillText(S,M,b));let d=new ji(h);d.colorSpace=Ft,d.anisotropy=8;let f=new at(new Ur(.0165,32),new Ct({map:d,roughness:.3,transparent:!0}));f.rotation.set(-Math.PI/2,0,-Math.PI/2,"YXZ"),f.position.y=.2079,r.add(f);let p=14,x=48,g=new Float32Array((p+1)*(x+1)*3),m=new Float32Array((p+1)*(x+1)*2),_=[];for(let S=0;S<p;S++)for(let M=0;M<x;M++){let b=S*(x+1)+M,T=b+x+1;_.push(b,T,b+1,T,T+1,b+1)}let y=new Rt;y.setAttribute("position",new Jt(g,3)),y.setAttribute("uv",new Jt(m,2)),y.setIndex(_);for(let S=0;S<=p;S++)for(let M=0;M<=x;M++){let b=(S*(x+1)+M)*2;m[b]=M/x*3,m[b+1]=S/p*1.2}let v=new at(y,i);v.frustumCulled=!1,n.add(v);for(let S of[a,o,l])S.castShadow=!0;re.canSo={g:n,can:r,boc:v,pos:g,nR:p,nA:x,bg:y},S0()}function S0(){let n=re.canSo,e=re.so;n.can.rotation.set(e.x*.155,0,-e.y*.2,"ZXY"),n.can.updateMatrix();let t=ct(0,.108,0).applyMatrix4(n.can.matrix),i=ct(),s=0;for(let r=0;r<=n.nR;r++){let a=r/n.nR,o=a*a*(3-2*a);for(let c=0;c<=n.nA;c++){let l=c/n.nA*2*Math.PI,h=Math.cos(l),u=Math.sin(l),d=Math.pow(Math.abs(h),4)+Math.pow(Math.abs(u),4),f=1/Math.pow(d,.25),p=.058*f*(1-a)+.0115*a,x=.043*f*(1-a)+.0115*a,g=Math.sin(Math.PI*Math.pow(a,.7))*.01,m=Math.sin(a*Math.PI*4.2+h*.8)*.0028*Math.sin(Math.PI*a)+Math.sin(l*5+a*4)*.0014*Math.sin(Math.PI*a);n.pos[s++]=t.x*Math.pow(a,1.3)+h*(p+g+m),n.pos[s++]=.006+(t.y-.006)*Math.pow(a,.86),n.pos[s++]=t.z*Math.pow(a,1.3)+u*(x+g+m)}}n.bg.attributes.position.needsUpdate=!0,n.bg.computeVertexNormals()}var _1={1:[-1,1],3:[0,1],5:[1,1],N:[0,0],2:[-1,-1],4:[0,-1],R:[1,-1]};function Ho(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let s=i.getContext("2d");t(s,n,e);let r=new ji(i);return r.colorSpace=Ft,r.anisotropy=8,{c:i,x:s,t:r}}function v1(n,e){let t=re.g=new Xt,i=re.than=new Xt;t.add(i);let s=(A,L)=>{A.updateMatrixWorld(!0);let N=[];for(let O of[...A.children]){let D=O.name,W=new Xt;O.isMesh?N.push([D,O]):N.push([D,O])}return N},r=ee.tex.aoI,a=ee.tex.aoE;r.channel=a.channel=1;let o=new Map,c=(A,L)=>{let N=A.name+(L?"#e":"#i");if(o.has(N))return o.get(N);let O=A.name,D=new Ct({name:O,color:A.color,map:A.map,normalMap:A.normalMap,normalScale:A.normalScale,roughness:A.roughness,metalness:A.metalness,roughnessMap:A.roughnessMap,metalnessMap:A.metalnessMap,side:Ut,emissive:A.emissive,emissiveIntensity:.4}),W=(V,J,ie)=>{D.color.setRGB(...Array.isArray(V)?V:[V,V,V]),D.roughness=J,ie!=null&&(D.metalness=ie)};if(O==="dark_plastic_grainy"&&(W(.036,.6),D.emissive.setRGB(.005,.005,.0052),D.emissiveIntensity=1),O==="fabric_high"&&(W([.52,.5,.47],.95),D.map=null,D.emissive.setRGB(.085,.081,.075),D.emissiveIntensity=1),(O==="seat_fabric"||O==="leather")&&D.color.setScalar(1.6),(O==="M_Steering_wheel"||O==="M_dashboard")&&D.color.setScalar(1.7),O==="Material.021"&&(W([.02,.035,.06],.3),D.emissive.setRGB(.05,.09,.16)),O==="car_plastic_grainy_gray"&&(W([.42,.405,.38],.85),D.emissive.setRGB(.05,.048,.045),D.emissiveIntensity=1),O==="main_paint"&&W(.4,.4,.7),O==="klosz"&&W(.012,.08,0),O==="plastic1"&&W(.012,.5),O==="speaker"&&W(.02,.7),(O==="carpet.002"||O==="belts")&&W(.02,.95),O==="Material.010"&&W(.8,.5),O==="Material.008"&&W(.012,.6),O==="invisible_dark"&&W(.004,1),O==="Material.013"&&W(.02,.8,.3),O==="main_paint.001"){let V=new fn({name:O,side:Ut});return V.color.setRGB(.6,.61,.62),V.roughness=.38,V.metalness=0,V.clearcoat=1,V.clearcoatRoughness=.03,o.set(N,V),V.aoMap=a,V.userData.ao="e",Ko(V)}return O==="Material.005"&&(W([.32,.006,.006],.08,0),D.emissive.setRGB(1,.012,.008),D.emissiveIntensity=0,re.mat.do=D),O==="Material.003"&&(W(.5,.08,.1),D.emissive.setRGB(1,1,.95),D.emissiveIntensity=0,re.mat.trang=D),L&&O==="klosz"&&(W([.2,.215,.235],.12,.7),D.map=null),O==="leather"&&(re.mat.da=D),o.set(N,D),Ko(D)};for(let[A,L]of[[n,!1],[e,!0]]){A.updateMatrixWorld(!0);for(let N of[...A.children]){N.removeFromParent();let O=N.name;re.parts[O]=N;let D=[];N.traverse(W=>{W.isMesh&&D.push(W)});for(let W of D){let V=!!W.geometry.attributes.uv1,J=c(W.material,L);V&&!J.aoMap&&(J.aoMap=L?a:r),W.material=J,W.castShadow=W.receiveShadow=!0,W.frustumCulled=!1,L||W.layers.set(1)}(O.startsWith("w_")?t:i).add(N)}}re.aoI=[...o.entries()].filter(([A,L])=>A.endsWith("#i")&&L.aoMap).map(A=>A[1]),re.aoE=[...o.entries()].filter(([A,L])=>A.endsWith("#e")&&L.aoMap).map(A=>A[1]);let l=re.parts,h=(A,L)=>A.traverse(N=>{N.isMesh&&L(N)}),u=g1();for(let A of["glass_front","glass_rest","x_lens"])h(l[A],L=>{L.material=u,L.castShadow=L.receiveShadow=!1,L.renderOrder=30,L.layers.set(0)});{let A=()=>new Ct({color:2757891,roughness:.15,emissive:new De(1,.36,.01),emissiveIntensity:0,side:Ut});re.mat.xnL=A(),re.mat.xnR=A();let L=[];h(l.l_mirind,N=>L.push(N));for(let N of L){N.layers.set(0),N.updateWorldMatrix(!0,!1),re.than.updateMatrixWorld(!0);let O=new Ye().copy(re.than.matrixWorld).invert().multiply(N.matrixWorld),D=N.geometry.attributes.position,W=N.geometry.index,V=[],J=[],ie=ct();for(let Pe=0;Pe<W.count;Pe+=3)(ie.fromBufferAttribute(D,W.getX(Pe)).applyMatrix4(O).z<0?V:J).push(W.getX(Pe),W.getX(Pe+1),W.getX(Pe+2));let he=N.clone();he.geometry=N.geometry.clone(),he.geometry.setIndex(J),N.geometry=N.geometry.clone(),N.geometry.setIndex(V),N.material=re.mat.xnL,he.material=re.mat.xnR,he.layers.set(0),N.parent.add(he)}}i.updateMatrixWorld(!0);let d=i.matrixWorld.clone().invert();for(let A in _f){let L=_f[A],N=l[L.ten],O;h(N,Pe=>O=Pe);let D=new vn(L.w,L.h,{type:On,samples:4});D.texture.generateMipmaps=!1;let W=b1(D.texture);O.material=W,O.castShadow=!1,O.layers.set(1),O.updateWorldMatrix(!0,!1),W.uniforms.M.value.multiplyMatrices(d,O.matrixWorld);let V=O.geometry.attributes.position,J=[];for(let Pe=0;Pe<V.count;Pe++)J.push(ct().fromBufferAttribute(V,Pe).applyMatrix4(W.uniforms.M.value));let ie=new on().setFromPoints(J),he=new Qt;he.matrixAutoUpdate=!1,i.add(he),re.guong[A]={...L,mat:W,rt:D,pts:J,cam:he,C:ie.getCenter(ct()),me:O},Eh(re.guong[A],0)}let f=[-.9697,.2442,0];re.k={vl:js(l.steer,[1.8857,.8564,-.3668],f),xn:js(l.stalk,[1.968,.863,-.439],f),hb:js(l.handbrake,[1.4537,.5075,-.0592],[0,0,1]),hbb:js(l.hbboot,[1.4537,.5075,-.0592],[0,0,1]),gas:js(l.pedal_gas,[2.342,.633,-.198],[0,0,1]),brake:js(l.pedal_brake,[2.342,.6536,-.3574],[0,0,1]),clutch:js(l.pedal_clutch,[2.342,.6536,-.485],[0,0,1])},re.banh=["w_fl","w_fr","w_rl","w_rr"].map((A,L)=>{let N=l[A],O=[-.715,.715,-.715,.715][L],D=L<2?2.6:0,W=new Xt;W.position.set(D,.3,O),N.position.x-=D,N.position.y-=.3,N.position.z-=O;let V=new Xt;return V.add(N),W.add(V),t.add(W),{h:W,q:V,lai:L<2}});let p=(A,L,N)=>h(A,O=>{wg(O),O.castShadow=!1,O.material=new Ct({color:0,emissive:16777215,emissiveMap:L,emissiveIntensity:N,roughness:.35,side:Ut})});p(l.g_rpm,Sg(8,1,.25,1,"x1000|vòng/phút","C",6),.85),p(l.g_speed,Sg(180,20,5,20,"km/h","E"),.85);let x=ct(-.978,.21,0).normalize();re.kimR=Tg(ct(2.1585,.912,-.4726),x),re.kimV=Tg(ct(2.1585,.912,-.2757),x);{let A=new on().setFromObject(l.g_rpm),L=new on().setFromObject(l.g_speed);re.kimR.parent.matrix.setPosition(A.getCenter(ct()).addScaledVector(x,.004)),re.kimV.parent.matrix.setPosition(L.getCenter(ct()).addScaledVector(x,.004))}let g=(A,L)=>h(l.cabin,N=>{if(N.material.name!==A)return;let O=N.geometry.attributes.position,D=N.geometry.index,W=[],V=[ct(),ct(),ct()];N.updateWorldMatrix(!0,!1);let J=new Ye().copy(re.than.matrixWorld).invert().multiply(N.matrixWorld);for(let ie=0;ie<D.count;ie+=3){for(let he=0;he<3;he++)V[he].fromBufferAttribute(O,D.getX(ie+he)).applyMatrix4(J);L(V)||W.push(D.getX(ie),D.getX(ie+1),D.getX(ie+2))}N.geometry=N.geometry.clone(),N.geometry.setIndex(W)});g("Material.016",A=>A.some(L=>{let N=Math.abs(L.z);return L.y>.8865||N>.2735&&N<.33||N>.4755})),g("car_plastic_grainy_gray",A=>A.every(L=>{let N=Math.abs(L.z);return L.x>1.611&&L.x<1.767&&N>.163&&N<.547&&L.y>1.234&&L.y<1.311}));{re.than.updateMatrixWorld(!0);let A=[];h(l.cabin,O=>{O.material.name==="fabric_high"&&A.push(O)});let L=new xo;L.layers.enableAll();let N=(O,D)=>{L.set(ct(O,1.2,D).applyMatrix4(re.than.matrixWorld),ct(0,1,0));let W=L.intersectObjects(A,!1)[0];return W?1.2+W.distance:null};for(let O of[-1,1]){let V=N(1.612,O*.355),J=N(1.752,O*.355);if(V===null||J===null)continue;let ie=.385,he=Math.hypot(1.752-1.612,J-V),Pe=.022,Z=new Ji;Z.moveTo(-he/2+Pe,-ie/2),Z.lineTo(he/2-Pe,-ie/2),Z.quadraticCurveTo(he/2,-ie/2,he/2,-ie/2+Pe),Z.lineTo(he/2,ie/2-Pe),Z.quadraticCurveTo(he/2,ie/2,he/2-Pe,ie/2),Z.lineTo(-he/2+Pe,ie/2),Z.quadraticCurveTo(-he/2,ie/2,-he/2,ie/2-Pe),Z.lineTo(-he/2,-ie/2+Pe),Z.quadraticCurveTo(-he/2,-ie/2,-he/2+Pe,-ie/2);let ye=re.mat.cheNang||(re.mat.cheNang=new Ct({color:new De(.34,.33,.31),roughness:.95,emissive:new De(.075,.072,.067),envMapIntensity:.28})),Ce=new at(new Br(Z,{depth:.006,bevelSize:.004,bevelThickness:.004,bevelSegments:3,curveSegments:6}),ye),He=new Xt;Ce.rotation.x=Math.PI/2,He.add(Ce),He.rotation.z=Math.atan2(J-V,1.752-1.612),He.position.set((1.612+1.752)/2,(V+J)/2-.007,O*.355),Ce.layers.set(1),re.than.add(He)}}re.lcd=Ho(192,272,()=>{}),p(l.g_lcd,re.lcd.t,1.1),re.man=Ho(620,360,()=>{}),p(l.g_screen,re.man.t,.95),x1();let m=Ho(520,112,(A,L,N)=>{A.fillStyle="#f3f4f2",A.fillRect(0,0,L,N),A.strokeStyle="#15171a",A.lineWidth=6,A.strokeRect(6,6,L-12,N-12),A.fillStyle="#121417",A.font='800 76px "Be Vietnam Pro","Segoe UI",sans-serif',A.textAlign="center",A.textBaseline="middle",A.fillText("TẬP LÁI",L/2,N/2+4)}).t;for(let[A,L]of[["plate_front",1],["plate_rear",-1]])h(l[A],N=>{if(wg(N),L>0){let O=N.geometry.attributes.uv;for(let D=0;D<O.count;D++)O.setX(D,1-O.getX(D))}N.layers.set(0),N.material=new Ct({map:m,roughness:.5,side:Ut})});let _=Ho(512,160,(A,L,N)=>{A.fillStyle="#0d4fa8",A.fillRect(0,0,L,N),A.strokeStyle="#fff",A.lineWidth=6,A.strokeRect(9,9,L-18,N-18),A.fillStyle="#fff",A.font='800 92px "Be Vietnam Pro","Segoe UI",sans-serif',A.textAlign="center",A.textBaseline="middle",A.fillText("TẬP LÁI",L/2,N/2+5)}).t,y=new Ct({color:872360,roughness:.35}),v=new Ct({map:_,roughness:.35}),S=new at(new xs(.13,.155,.52),[v,v,y,y,y,y]);S.position.set(.98,1.485,0),S.castShadow=!0;{let A=S.geometry.attributes.position;for(let L=0;L<A.count;L++)A.getY(L)>0&&A.setX(L,A.getX(L)*.45);S.geometry.computeVertexNormals()}i.add(S),re.noc=S;let M=Ho(64,64,A=>{let L=A.createRadialGradient(32,32,0,32,32,32);L.addColorStop(0,"#ffffffff"),L.addColorStop(.25,"#ffffff88"),L.addColorStop(1,"#ffffff00"),A.fillStyle=L,A.fillRect(0,0,64,64)}).t,b=(A,L,N,O,D)=>{let W=new qa(new Nr({map:M,color:O,blending:vo,depthWrite:!1,transparent:!0,fog:!1}));return W.position.set(A,L,N),W.scale.setScalar(D),W.visible=!1,i.add(W),W},T=new De(1.3,.42,.01),F=new De(.75,.012,.006),P=new De(.7,.7,.66);re.den={L:[b(3.42,.7,-.8,T,.42),b(-.62,.7,-.74,T,.42)],R:[b(3.42,.7,.8,T,.42),b(-.62,.7,.74,T,.42)],P:[b(-.7,.84,-.62,F,.42),b(-.7,.84,.62,F,.42)],lui:[b(-.72,.86,-.45,P,.32),b(-.72,.86,.45,P,.32)]};let R=new Zi(5.4,3);R.rotateX(-Math.PI/2),re.gam=new at(R,new cn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-10,blending:yo,blendSrc:Mo,blendDst:So,vertexShader:"varying vec2 p;void main(){p=vec2(position.x,position.z);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;void main(){vec2 d=abs(p)-vec2(1.95,.72);float s=length(max(d,0.))+min(max(d.x,d.y),0.);float k=1.-.86*smoothstep(.42,-.42,s);gl_FragColor=vec4(vec3(k),1.);}"})),re.gam.position.set(1.35,.012,0),re.gam.renderOrder=8,t.add(re.gam);let U=new mi;U.hop(0,0,0,.36,.035,.36,"#1b1c1e");for(let[A,L,N,O,D]of[[.03,.2,.13,.098,"#ff5a12"],[.2,.34,.098,.07,"#f1f1ee"],[.34,.46,.07,.047,"#ff5a12"],[.46,.55,.047,.03,"#f1f1ee"],[.55,.66,.03,.014,"#ff5a12"]])U.tru([0,A,0],[0,L,0],N,O,D,20,!1);re.cocGeo=U.geo(),re.cocMat=Ko(new Ct({vertexColors:!0,roughness:.5})),re.coc=[],re.nangO=new vs(16777215,1)}function y1(){for(;re.coc.length<ga.length;){let n=new at(re.cocGeo,re.cocMat);n.castShadow=n.receiveShadow=!0,ee.sc.add(n),re.coc.push(n)}re.coc.forEach((n,e)=>{let t=ga[e];n.visible=!!t,t&&(n.position.set(t.x,wn(t.x,t.y)+(t.hit?.12:0),t.y),n.rotation.set(0,-Math.atan2(t.vy,t.vx)*(t.hit?1:0),t.hit?-1.45:0,"YXZ"))})}var Ag="",Eg="";function M1(n){let e=ke&&ke.exam&&H,t=e?Vn[H.ids[Math.min(H.i,H.ids.length-1)]]:null,i=e?null:ke,s=e?[H.score,H.i,H.active,H.over,Math.floor(H.t),Math.floor(H.sT),H.d&&H.d.phase].join():[i&&i.id,Oi,gi].join();if(s!==Ag){Ag=s;let{x:l,c:h,t:u}=re.man,d=h.width,f=h.height,p=(x,g=600)=>{l.font=`${g} ${x}px "Be Vietnam Pro","Segoe UI",sans-serif`};if(l.fillStyle="#07131f",l.fillRect(0,0,d,f),l.fillStyle="#0e3f73",l.fillRect(0,0,d,58),l.fillStyle="#fff",l.textBaseline="middle",l.textAlign="left",p(27,700),l.fillText(e?"THIẾT BỊ CHẤM ĐIỂM":"XE TẬP LÁI",20,31),l.textAlign="right",p(25),l.fillText(e?gf(H.t):"Hạng B",d-20,31),l.textAlign="left",e)if(H.d&&!H.d.done&&H.d.phase===1)l.fillStyle="#c81f16",l.fillRect(0,58,d,f-58),l.fillStyle="#fff",l.textAlign="center",p(56,800),l.fillText("NGUY HIỂM!",d/2,170),p(32),l.fillText("Dừng xe, bật đèn khẩn cấp",d/2,245);else{l.fillStyle=H.score<85?"#ff5b4a":"#3ee07a",p(150,800),l.fillText(String(H.score),20,155);let g=l.measureText(String(H.score)).width;l.fillStyle="#9db4c8",p(34),l.fillText("/100 điểm",34+g,190),l.fillStyle="#ffd34d",p(32,700),l.fillText(H.over?H.pass?"KẾT QUẢ: ĐẠT":"KẾT QUẢ: KHÔNG ĐẠT":t.no?"BÀI "+t.no+(H.active?"":"  (đang đi tới)"):"TÌNH HUỐNG",20,262),l.fillStyle="#fff",p(27);let m=H.over?"":t.name;for(;l.measureText(m).width>d-40;)m=m.slice(0,-2);l.fillText(m===(t&&t.name)||!m?m:m+"…",20,310)}else{l.fillStyle="#ffd34d",p(38,700),l.fillText(i?i.name:"",20,120),l.fillStyle="#d5e2ec",p(28);let x=i&&i.steps&&i.steps[Oi];if(gi)l.fillStyle="#3ee07a",p(44,800),l.fillText("Hoàn thành",20,200);else if(x){let g="",m=180;for(let _ of x.t.split(" ")){let y=g?g+" "+_:_;l.measureText(y).width>d-40?(l.fillText(g,20,m),g=_,m+=42):g=y}l.fillText(g,20,m)}else l.fillText("Lái tự do",20,180)}u.needsUpdate=!0}let r=Math.floor(n/380)%2===0,a=(I.blink===-1||I.hazard)&&r,o=(I.blink===1||I.hazard)&&r,c=[I.gear,Math.round(Ot(I)),I.hb,I.belt,a,o,I.engine].join();if(c!==Eg){Eg=c;let{x:l,c:h,t:u}=re.lcd,d=h.width,f=h.height;l.fillStyle="#05090c",l.fillRect(0,0,d,f),l.textAlign="center",l.textBaseline="middle";let p=(x,g,m)=>{l.fillStyle=m?"#2bff77":"#12251a",l.beginPath(),l.moveTo(x+g*26,34),l.lineTo(x,12),l.lineTo(x,25),l.lineTo(x-g*22,25),l.lineTo(x-g*22,43),l.lineTo(x,43),l.lineTo(x,56),l.closePath(),l.fill()};p(44,-1,a),p(148,1,o),l.fillStyle="#eaf6ff",l.font='700 96px "Chakra Petch","Segoe UI",sans-serif',l.fillText(I.gear,d/2,122),l.font='600 46px "Chakra Petch","Segoe UI",sans-serif',l.fillText(String(Math.round(Ot(I))),d/2,196),l.fillStyle="#7f96a6",l.font='500 20px "Chakra Petch","Segoe UI",sans-serif',l.fillText("km/h",d/2,228),l.font='700 24px "Segoe UI",sans-serif',I.hb&&(l.fillStyle="#ff3a2c",l.beginPath(),l.arc(36,252,15,0,7),l.lineWidth=3,l.strokeStyle="#ff3a2c",l.stroke(),l.font='700 18px "Segoe UI",sans-serif',l.fillText("P",36,253)),I.belt||(l.fillStyle="#ff3a2c",l.font='600 17px "Segoe UI",sans-serif',l.fillText("DÂY",100,253)),I.engine||(l.fillStyle="#ffae1c",l.font='600 17px "Segoe UI",sans-serif',l.fillText("MÁY",157,253)),u.needsUpdate=!0}}var cf=0,lf=0,Ss=0;function S1(n,e){let t=Math.cos(I.h),i=Math.sin(I.h),s=[I.x+t*Be.L,I.y+i*Be.L],r=wn(I.x,I.y),a=wn(...s),o=re.g;o.position.set(I.x,r,I.y),o.rotation.set(0,-I.h,Math.atan2(a-r,Be.L),"YXZ");let c=dn.roll,l=dn.pitch;re.than.rotation.set(c,0,l,"YXZ"),re.than.position.set(-Math.sin(l)*0+0,-1.35*Math.sin(l)+0+dn.shake*.5,0);let h=$o(I);for(let A of re.banh)A.lai&&(A.h.rotation.y=-h),A.q.rotation.z=-dn.spin;let u=re.k,d=1-Math.pow(.001,e*3);Go(u.vl,-I.steer*3*Math.PI),re.xn=(re.xn||0)+((I.blink||0)-(re.xn||0))*Math.min(1,d*2),Go(u.xn,-re.xn*.13),re.hb+=((I.hb?1:0)-re.hb)*Math.min(1,d*1.6),Go(u.hb,.42*re.hb),Go(u.hbb,.17*re.hb);for(let A of["gas","brake","clutch"])Go(u[A],I[A]*(A==="gas"?.2:.26));let[f,p]=_1[I.gear],x=re.so,g=e*11,m=p;Math.abs(x.x-f)>.04&&Math.abs(x.y)>.06&&(m=0);let _=x.x,y=x.y;x.y+=yt(m-x.y,-g,g),Math.abs(x.y)<.35&&(x.x+=yt(f-x.x,-g,g)),(x.x!==_||x.y!==y)&&S0();let v=I.we*ti;cf+=(v-cf)*Math.min(1,e*18),lf+=(Ot(I)-lf)*Math.min(1,e*14),re.kimR.rotation.z=(135-270*yt(cf/8e3,0,1))*Math.PI/180,re.kimV.rotation.z=(135-270*yt(lf/180,0,1))*Math.PI/180;let S=Math.floor(n/380)%2===0,M=S&&(I.blink===-1||I.hazard),b=S&&(I.blink===1||I.hazard),T=I.brake>.05,F=I.gear==="R"&&(I.engine||I.v);re.mat.do.emissiveIntensity=T?1.1:0,re.mat.trang.emissiveIntensity=F?1.2:0,re.mat.xnL.emissiveIntensity=M?1.8:0,re.mat.xnR.emissiveIntensity=b?1.8:0;for(let A of re.den.L)A.visible=M;for(let A of re.den.R)A.visible=b;for(let A of re.den.P)A.visible=T;for(let A of re.den.lui)A.visible=F;let P=ke&&ke.exam&&H&&!H.over?H.ids[H.i]:"",R=I.gear==="R"||["doc","ngang","vet","curve"].includes(P)||ke&&(ke.bay||ke.id==="rev")?1:0,U=Ss;Ss+=(R-Ss)*Math.min(1,e*3),Math.abs(R-Ss)<.004&&(Ss=R),Ss!==U&&(Eh(re.guong.trai,Ss),Eh(re.guong.phai,Ss)),o.updateMatrixWorld(!0),y1(),M1(n)}var xh=[[.4,"rộng"],[.47,"vừa"],[.58,"hẹp"]],st={yaw:0,drag:0,back:!1,side:0,pitch:0,py:0},T1=-.115,w1=.74,Rg=[["troi","troi.webp",1],["mt","moitruong.webp",0],["cay","cay.webp",1],["cayBong","cay-bong.webp",0],["nhua","nhua_d.webp",1],["nhuaN","nhua_n.webp",0],["betong","betong_d.webp",1],["betongN","betong_n.webp",0],["co1","co1.webp",1],["co2","co2.webp",1],["coN","co_n.webp",0],["vimo","vimo.webp",0],["aoI","ao_in.webp",0],["aoE","ao_ex.webp",0]];async function A1(n){let e=0,t=Rg.length+2,i=()=>n(++e/t),s=new Gs().setPath("assets/"),r=new lh().setPath("assets/").setMeshoptDecoder(dg),a=ee.r.capabilities.getMaxAnisotropy(),o=Rg.map(async([u,d,f])=>{let p=await s.loadAsync(d);p.colorSpace=f?Ft:di,p.wrapS=p.wrapT=Ti,p.anisotropy=Math.min(8,a),u==="troi"&&(p.wrapT=Rn,p.generateMipmaps=!1,p.minFilter=Vt),(u==="cay"||u==="cayBong")&&(p.wrapS=p.wrapT=Rn,p.anisotropy=4),u.startsWith("ao")&&(p.flipY=!1),ee.tex[u]=p,i()}),c=["cabin.glb","body.glb"].map(async u=>{let d=await r.loadAsync(u);return i(),d.scene});await Promise.all(o);for(let[u,d]of[["tNhua","nhua"],["tNhuaN","nhuaN"],["tVimo","vimo"],["tCo1","co1"],["tCo2","co2"],["tCoN","coN"]])Ts[u].value=ee.tex[d];let[l,h]=await Promise.all(c);return{cab:l,body:h}}function E1(){let n=ee.tex.mt.image,e=document.createElement("canvas");e.width=n.width,e.height=n.height;let t=e.getContext("2d",{willReadFrequently:!0});t.drawImage(n,0,0);let i=t.getImageData(0,0,e.width,e.height).data,s=e.width,r=e.height,a=new Float32Array(s*r*4);for(let h=0;h<r;h++)for(let u=0;u<s;u++){let d=(h*s+u)*4,f=((r-1-h)*s+u)*4;for(let p=0;p<3;p++){let x=i[d+p]/255;a[f+p]=x*x*3}a[f+3]=1}let o=new Ki(a,s,r,Bn,mn);o.mapping=Ws,o.minFilter=o.magFilter=Vt,o.needsUpdate=!0;let c=new $r(ee.r);ee.sc.environment=c.fromEquirectangular(o).texture,c.dispose(),o.dispose(),ee.sc.environmentIntensity=1.15;let l=new at(new ho(900,64,32,0,Math.PI*2,0,Math.PI*.52),new cn({side:pn,depthWrite:!1,uniforms:{t:{value:ee.tex.troi}},vertexShader:"varying vec3 d;void main(){d=position;vec4 q=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);gl_Position=q.xyww;gl_Position.z=q.w*.999999;}",fragmentShader:`uniform sampler2D t;varying vec3 d;
#include <common>
void main(){vec3 n=normalize(d);float u=atan(n.z,n.x)/6.2831853+.5,el=asin(clamp(n.y,-1.,1.))*57.29578;vec2 q=vec2(u,1.-clamp((90.-el)/93.,0.,1.));
 vec3 c=textureGrad(t,q,vec2(fwidth(n.x)*.1,0.),vec2(0.)).rgb*3.0;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));l.frustumCulled=!1,l.renderOrder=6,ee.sc.add(l),ee.troi=l}function R1(){let n=ee.r;n.outputColorSpace=Ft,n.toneMapping=To,n.toneMappingExposure=w1,n.shadowMap.enabled=!0,n.shadowMap.type=Hs,n.shadowMap.autoUpdate=!1,n.autoClear=!0;let e=ee.sc=new Cr;e.fog=new Wa(10465476,.0021),e.fog.color.setRGB(.6,.66,.74),ee.cam=new Qt(60,1,.06,1400),ee.cam.matrixAutoUpdate=!1,ee.cam.layers.enable(1),ee.phu=new Qt(14,1,.06,1400),ee.phu.matrixAutoUpdate=!1,ee.phu.layers.enable(1);let t=ee.nang=new vs(16773338,6.2);t.castShadow=!0,t.shadow.mapSize.set(2048,2048);let i=t.shadow.camera;i.left=i.bottom=-3.3,i.right=i.top=3.3,i.near=1,i.far=40,t.shadow.bias=-6e-4,t.shadow.normalBias=.012,t.shadow.radius=1.6,e.add(t,t.target)}function C1(){if(!ee.ready)return;let n=fa;if(ee.W&&ee.W.key===n)return;ee.W&&ee.sc.remove(ee.W.g);let e=ee.worlds[n]||(ee.worlds[n]=m1(n));ee.W=e,ee.sc.add(e.g),Ts.tNang.value=e.nang.t,Ts.oNang.value.copy(e.nang.o),Ts.tSdf.value=e.mep.t,Ts.oSdf.value.copy(e.mep.o)}var Cg=new Ye,Pg=new hi(0,0,0,"YXZ");function T0(n,e,t,i=0,s=0,r=0){Pg.set(t,-Math.PI/2-e,0),Cg.makeRotationFromEuler(Pg).setPosition(ni.x+i,ni.y+s,ni.z+r),n.matrix.multiplyMatrices(re.than.matrixWorld,Cg),n.matrixWorldNeedsUpdate=!0,n.updateMatrixWorld(!0)}var P1=()=>{if(st.back)return[2.84,-.12];if(st.side)return st.side<0?[-.98,-.14]:[1,-.16];let n=Ie.view==="cab"?yt(I.steer,-1,1)*(.1+.26*yt(1-Math.abs(Ot(I))/15,0,1))*(I.v<-.05?0:1):0;return[st.drag+n,st.pitch]},Js=null;function w0(n,e,t){let i=ee.cam,[s,r]=P1(),a=1-Math.exp(-t*(st.back||st.side?9:7));st.yaw+=(s-st.yaw)*a,st.py+=(r-st.py)*a,i.aspect=n/e;let o=Ie.view==="cab";ki.k.value=o?.03:1,ki.a.value=o?.035:.3;for(let c of re.aoI)c.aoMapIntensity=o?7:3;if(o){let c=Math.max(Ie.fovK,.4*e/n*1.18);i.fov=2*Math.atan(.5*e/(c*n))*180/Math.PI,i.near=.06;let l=yt((Math.abs(st.yaw)-.9)/1.7,0,1);T0(i,st.yaw,T1+st.py,-.02*l,.06*l,st.yaw>0?.24*l:-.05*l)}else if(Ie.view==="chase"){Js==null&&(Js=I.h);let c=I.h-Js;c=Math.atan2(Math.sin(c),Math.cos(c)),Js+=c*(1-Math.exp(-t*3.2)),i.fov=46,i.near=.3;let l=Ie.chaseD,h=Js+st.yaw*1,u=.24+st.py*-.8,d=I.x+Math.cos(I.h)*1.35,f=I.y+Math.sin(I.h)*1.35,p=wn(d,f),x=ct(d-Math.cos(h)*l*Math.cos(u),p+1+l*Math.sin(u),f-Math.sin(h)*l*Math.cos(u));x.x=yt(x.x,-Tt.x+.6,Tt.x-.6),x.z=yt(x.z,-Tt.y+.6,Tt.y-.6),i.matrix.lookAt(x,ct(d,p+.85,f),ct(0,1,0)).setPosition(x),i.updateMatrixWorld(!0)}else{c0(n,e);let c=Ie.heading?en.a:-Math.PI/2,l=1,h=en.z*1.5*(Ie.topK||1);i.fov=32,i.near=2;let u=e/(2*Math.tan(16*Math.PI/180)*h),d=wn(en.x,en.y),f=ct(en.x-Math.cos(c)*u*Math.cos(l),d+u*Math.sin(l),en.y-Math.sin(c)*u*Math.cos(l));i.matrix.lookAt(f,ct(en.x,d,en.y),ct(0,1,0)).setPosition(f),i.updateMatrixWorld(!0)}i.updateProjectionMatrix()}var Ig=new Ei,Lg=new on;function hf(n,e){return Ig.setFromProjectionMatrix(bh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse)),Lg.setFromObject(e.me),Ig.intersectsBox(Lg)}function I1(n){let e=re.guong[n],t=ee.r,i=e.cam;i.matrixWorldNeedsUpdate=!0,i.updateMatrixWorld(!0),i.layers.set(0),n==="giua"&&i.layers.enable(1);let s=ki.k.value,r=ki.a.value;ki.k.value=n==="giua"?.03:1,ki.a.value=n==="giua"?.1:.85,re.noc.visible=!1,t.setRenderTarget(e.rt),t.render(ee.sc,i),t.setRenderTarget(null),re.noc.visible=!0,ki.k.value=s,ki.a.value=r}var L1=/UHD|HD Graphics|SwiftShader|Basic Render|GMA|Mali|Adreno|PowerVR|Radeon(\(TM\))? (R[2-7]|HD|Vega [3-8]\b)/i,Lh=()=>(Ie.hinh||ee.may)==="nhe";function N1(){let n="";try{let e=ee.r.getContext(),t=e.getExtension("WEBGL_debug_renderer_info");n=String(e.getParameter(t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER))}catch{}ee.may=L1.test(n)?"nhe":"dep"}function wf(){let n=Lh()?2:4;if(re.guong)for(let e in re.guong){let t=re.guong[e].rt;t.samples!==n&&(t.dispose(),t.samples=n)}ee.q=1,ee.qt=0,ee.ema=16.7,ee.cho=5e3,ee.lenLuc=0,ee.r&&ee.ready&&Rh(!0)}function D1(n){if(!(n>200)&&(ee.ema+=(n-ee.ema)*.04,ee.qt+=n,ee.lenLuc+=n,!(ee.qt<1400))){if(ee.ema>20.5&&!Ie.hinh&&ee.may==="dep"){if(ee.qt<2600)return;ee.may="nhe",wf(),Fn();return}ee.ema>25&&ee.q>.55?(ee.lenLuc<9e3&&ee.daLen&&(ee.cho=Math.min(12e4,ee.cho*3)),ee.q=Math.max(.55,ee.q*.86),ee.qt=0,ee.daLen=!1,Rh(!0)):ee.ema<18&&ee.q<1&&ee.qt>ee.cho&&(ee.q=Math.min(1,ee.q*1.1),ee.qt=0,ee.lenLuc=0,ee.daLen=!0,Rh(!0))}}var uf=[];function F1(n){let e=re.than.matrixWorld.elements,t=[e[0],e[1],e[2],e[4],e[5],e[6],e[8],e[9],e[10],e[13]-n.y,I.steer*.4,I.hb?1:0,re.so.x,re.so.y,I.clutch*.2,I.brake*.2,I.gas*.2],i=uf.length?0:9;for(let r=0;r<t.length&&i<.004;r++)i+=Math.abs(t[r]-uf[r]);let s=ga.some(r=>Math.hypot(r.x-n.x,r.y-n.z)<6);if(i>=.004||s||ee.bongW!==ee.W){for(let r=0;r<t.length;r++)uf[r]=t[r];ee.bongW=ee.W,ee.r.shadowMap.needsUpdate=!0}else ee.nang.shadow.updateMatrices(ee.nang)}function U1(n,e){if(n.length<2)return n;let t=(e||I.gear==="R"?["phai","trai","phai","trai","giua"]:["trai","giua","phai"]).filter(i=>n.includes(i));return[t[A0%t.length]]}var _a=0,va=0;function Rh(n){let e=j("view").getBoundingClientRect(),t=Math.max(2,Math.round(e.width)),i=Math.max(2,Math.round(e.height));!n&&t===_a&&i===va||(_a=t,va=i,ee.r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)*ee.q),ee.r.setSize(t,i,!1))}function k1(){if(Ie.view!=="cab"||st.back||st.side)return!1;let n=ke&&ke.exam&&H&&!H.over&&H.active?H.ids[H.i]:"";return I.gear==="R"||I.blink===1||n==="ngang"||n==="vet"||n==="doc"||!!(ke&&(ke.bay||ke.id==="rev"))}function O1(n){let e=ee.W,t=ke&&!gi&&ke.zone,i=.5+.5*Math.sin(n/300),s=a=>{a.visible=!0};e.zone.visible=e.bay.visible=!1;let r=(a,o,c,l,h)=>{s(a),a.position.set(o,wn(o,c)+.012,c),a.scale.set(l,1,h);let u=wn(o+.5,c)-wn(o-.5,c);a.rotation.z=Math.atan(u),a.material.opacity=.14+i*.18};if(t&&r(e.zone,t.x,t.y,t.w,t.h),ke&&ke.bay&&!gi&&r(e.bay,(Se.x0+Se.x1)/2,(Se.y0+Se.y1)/2,Se.x1-Se.x0,Se.y1-Se.y0),e.path.visible=Ie.path&&Ie.view!=="cab"&&(I.engine||I.v!==0),e.path.visible){let{L:a,R:o,rev:c}=a0(),l=e.pathGeo.attributes.position,h=l.array,u=0;for(let d of[a,o])for(let f=1;f<d.length&&u<18*598;f++){if(f%4===0)continue;let[p,x]=d[f-1],[g,m]=d[f],_=Math.hypot(g-p,m-x)||1,y=-(m-x)/_*.05,v=(g-p)/_*.05,S=[p+y,x+v],M=[g+y,m+v],b=[g-y,m-v],T=[p-y,x-v];for(let[F,P]of[S,M,b,S,b,T])h[u++]=F,h[u++]=wn(F,P)+.02,h[u++]=P}e.pathGeo.setDrawRange(0,u/3),l.needsUpdate=!0,e.path.material.color.set(c?"#ff9d2e":"#6fe88c")}}function B1(n){let e=ee.W.den;if(!e)return;let t=H?H.light:"green",i=H&&t==="red"&&H.lightLeft>0?String(Math.ceil(H.lightLeft)).padStart(2,"0"):"",s=t+i;if(s===e.key)return;e.key=s,["red","yellow","green"].forEach((a,o)=>{let c=e.lamps[o];a===t?c.material.color.copy(c.userData.on):c.material.color.copy(c.userData.on).multiplyScalar(.012)});let r=e.cd.getContext("2d");r.fillStyle="#060708",r.fillRect(0,0,128,96),i&&(r.fillStyle="#ff3222",r.font='700 78px "Chakra Petch",monospace',r.textAlign="center",r.textBaseline="middle",r.fillText(i,64,52)),e.tx.needsUpdate=!0}var A0=0;function z1(n,e){let t=ee.r,i=ee.W;Rh(),S1(n,e),w0(_a,va,e||1e-4),O1(n),B1(n);let s=ct(I.x+Math.cos(I.h)*1.35,.6+re.g.position.y,I.y+Math.sin(I.h)*1.35);ee.nang.target.position.copy(s),ee.nang.position.copy(s).addScaledVector(ha,20),ee.nang.target.updateMatrixWorld(),ee.nang.updateMatrixWorld();let r=Ie.view==="cab",a=k1();if(j("guongPhai").hidden=!a,re.gam.visible=!0,ee.mCay.uniforms.k.value=1,ee.mCay.uniforms.ng.value.copy(Ie.view==="top"?ct().setFromMatrixColumn(ee.cam.matrix,1).lerp(ct(0,1,0),.45):ct(0,1,0)),r){A0++;let o=[];hf(ee.cam,re.guong.giua)&&o.push("giua"),hf(ee.cam,re.guong.trai)&&o.push("trai"),(a||hf(ee.cam,re.guong.phai))&&o.push("phai"),(Lh()?U1(o,a):o).forEach(I1)}if(F1(s),t.setRenderTarget(null),t.setViewport(0,0,_a,va),t.setScissorTest(!1),t.render(ee.sc,ee.cam),a){let o=j("guongPhai").getBoundingClientRect(),c=j("view").getBoundingClientRect(),l=o.width,h=o.height,u=ee.phu,d=re.guong.phai.C,f=d.x-ni.x,p=d.y-ni.y,x=d.z-ni.z,g=Math.atan2(x,f),m=Math.hypot(f,x);u.aspect=l/h,u.fov=2*Math.atan(.083/Math.hypot(m,p))*180/Math.PI,u.updateProjectionMatrix(),T0(u,g+.004,Math.atan2(p,m)),t.autoClear=!1;let _=o.left-c.left,y=c.bottom-o.bottom;t.setViewport(_,y,l,h),t.setScissor(_,y,l,h),t.setScissorTest(!0),t.clear(),t.render(ee.sc,u),t.setScissorTest(!1),t.autoClear=!0}}function G1(){let n=ct(1.8857,.8564,-.3668).applyMatrix4(re.than.matrixWorld),e=ct(1.8857,.8564,-.3668+.19).applyMatrix4(re.than.matrixWorld),t=a=>(a.project(ee.cam),[(a.x+1)/2*_a,(1-a.y)/2*va,a.z]),i=t(n),s=t(e),r=j("view").getBoundingClientRect();return{x:i[0]+r.left,y:i[1]+r.top,r:Math.hypot(s[0]-i[0],s[1]-i[1]),ok:i[2]<1&&Ie.view==="cab"}}var H1={lai:()=>[...ma.map((n,e)=>({so:e+1,ten:n.name,bai:n})),{so:"",ten:er.name,bai:er}],sahinh:()=>[{so:"★",ten:"Thi thử đủ 11 bài",bai:Tf,cach:"/huong-dan#cham-diem",chu:"Cách chấm"},...[["start","Xuất phát","xuat-phat"],["ped","Nhường người đi bộ","dung-xe-nhuong-nguoi-di-bo"],["hill","Dừng, khởi hành ngang dốc","dung-khoi-hanh-ngang-doc"],["vet","Vệt bánh xe, vuông góc","vet-banh-xe-duong-vong-vuong-goc"],["light","Ngã tư có đèn","nga-tu-den-tin-hieu"],["curve","Đường vòng quanh co","duong-vong-quanh-co"],["doc","Ghép xe dọc","ghep-xe-doc"],["ngang","Ghép xe ngang","ghep-xe-ngang"],["rail","Chỗ có đường sắt","duong-sat"],["gear","Thay đổi số","thay-doi-so"],["finish","Kết thúc","ket-thuc"],["danger","Tình huống nguy hiểm","tinh-huong-nguy-hiem"]].map(([n,e,t])=>({so:Vn[n].no||"!",ten:e,bai:Ih.find(i=>i.id==="exam-"+n),cach:"/sa-hinh/"+t,chu:"Cách làm"}))],lythuyet:()=>[["Học theo từng bài","#loTrinh"],["60 câu điểm liệt","#on-liet"],["Biển báo, vạch kẻ đường","#on-5"],["Quy tắc giao thông","#on-1"],["Sa hình và tình huống","#on-6"],["Ôn lại câu làm sai","#on-sai"],["Thi thử 30 câu",""]].map(([n,e])=>({ten:n,di:"/ly-thuyet/"+e})),mophong:()=>[["Học theo nhóm tình huống","#loTrinh"],["Xem cả 120 tình huống","#tat-ca"],["Ôn lại chỗ làm sai","#on-sai"]].map(([n,e])=>({ten:n,di:"/120-tinh-huong-mo-phong/"+e})),huongdan:()=>[{ten:"Phím bấm và cách dùng",lam:()=>E0()},{ten:"Điểm bám côn là gì",di:"/huong-dan#diem-bam"},{ten:"Các bước nổ máy, xuất phát",di:"/huong-dan#xuat-phat"},{ten:"Cách chấm điểm sa hình",di:"/huong-dan#cham-diem"},{ten:"Câu hỏi thường gặp",di:"/huong-dan#hoi-dap"},{ten:"Bản cũ, chạy nhẹ hơn",di:"/"}]},V1={lai:"Chọn bài để tập ngay trên sân",sahinh:"Bấm tên bài để vào lái, bấm Cách làm để xem các bước và video",lythuyet:"Bộ 600 câu lý thuyết, mở ở thẻ mới",mophong:"120 tình huống mô phỏng, mở ở thẻ mới",huongdan:"Hướng dẫn và giải đáp"},Qs="";function Zs(n){if(!Qs)return;let e=document.querySelector(`#mucHoc [data-mo="${Qs}"]`);Qs="",j("bangHoc").hidden=!0,j("view").style.top="",document.querySelectorAll("#mucHoc [data-mo]").forEach(t=>t.setAttribute("aria-expanded","false")),n?e.focus():document.activeElement&&document.activeElement.blur()}function W1(n){if(Qs===n){Zs();return}Qs=n,j("menu").hidden=!0,document.querySelectorAll("#mucHoc [data-mo]").forEach(t=>t.setAttribute("aria-expanded",String(t.dataset.mo===n))),j("bangLoi").textContent=V1[n];let e=j("bangDs");e.innerHTML="";for(let t of H1[n]()){let i=document.createElement("li"),s=document.createElement(t.di?"a":"button"),r=t.bai&&ya.has(t.bai.id);if(s.className="chinh",t.so!==void 0){let o=document.createElement("i");o.textContent=r?"✓":t.so,r&&(o.className="xong",o.title="Đã làm xong"),s.append(o)}let a=document.createElement("span");if(a.textContent=t.ten,s.append(a),t.di?(s.href=t.di,s.target="_blank",s.rel="noopener",s.addEventListener("click",()=>{os("study_menu",{item:t.di}),Zs()})):s.onclick=()=>{os("study_menu",{item:t.bai?t.bai.id:t.ten}),Zs(),t.bai?bi(t.bai):t.lam()},t.bai&&ke&&t.bai.id===ke.id&&s.setAttribute("aria-current","true"),i.append(s),t.cach){let o=document.createElement("a");o.className="cach",o.href=t.cach,o.target="_blank",o.rel="noopener",o.textContent=t.chu,o.setAttribute("aria-label",t.chu+": "+t.ten),o.addEventListener("click",()=>{os("study_menu",{item:t.cach}),Zs()}),i.append(o)}e.append(i)}j("bangHoc").hidden=!1,j("view").style.top=Ie.view==="top"?44+j("bangHoc").offsetHeight+"px":""}document.querySelectorAll("#mucHoc [data-mo]").forEach(n=>{n.onclick=()=>W1(n.dataset.mo)});j("bangDong").onclick=()=>Zs(!0);document.addEventListener("pointerdown",n=>{Qs&&!n.target.closest("#bangHoc,#mucHoc")&&Zs()});var q1=window.__POS,Ng="",Dg="",Fg="",Ug="";function X1(n){for(let h of["clutch","brake","gas"]){let u=I[h],d=e0[h];d.plate.style.top=`calc(${(u*100).toFixed(1)}% - ${(u*30).toFixed(1)}px)`,d.fill.style.height=(u*100).toFixed(1)+"%";let f=Math.round(u*100)+"%";d.pv.textContent!==f&&(d.pv.textContent=f,d.track.setAttribute("aria-valuenow",Math.round(u*100)))}let[e,t]=q1[I.gear];j("knob").style.transform=`translate(${e}px,${t}px)`,j("knobT").textContent!==I.gear&&(j("knobT").textContent=I.gear),j("btnIgn").classList.toggle("on",I.engine),j("btnIgn").firstChild.textContent=I.engine?"Tắt máy ":I.crank>0?"Đang đề ":"Nổ máy ",j("btnHb").classList.toggle("on",I.hb),j("btnHb").firstChild.textContent=I.hb?"Đang kéo ":"Phanh tay ",j("blinkL").classList.toggle("on",I.blink===-1),j("blinkR").classList.toggle("on",I.blink===1);let i=Math.round(Math.abs(I.steer)*100),s=i<4?"Thẳng":(I.steer>0?"Lái phải ":"Lái trái ")+i+"%";s!==Fg&&(j("wheelText").textContent=s,Fg=s);let r=I.we*ti,a="";{let h=[I.gear,Math.round(Ot(I)),Math.round(r/50)*50].join();h!==Ng&&(Ng=h,j("roGear").textContent=I.gear,j("roKmh").textContent=Math.round(Ot(I)),j("roRpm").textContent=Math.round(r/50)*50,j("roBar").style.width=yt(r/7e3*100,0,100)+"%")}j("vlIcon").style.transform=`rotate(${(I.steer*540).toFixed(1)}deg)`,I.engine&&I.gear!=="N"&&I.gear!=="R"&&I.clutch<.3&&(r>3200&&I.gear!=="5"?a="↑ Nên lên số":r<1050&&+I.gear>1&&Ot(I)>2&&(a="↓ Nên về số")),a!==Dg&&(j("reco").textContent=a,Dg=a);let o=kg(I.x+Math.cos(I.h)*1.3,I.y+Math.sin(I.h)*1.3),c="";o&&(c=(o*Math.cos(I.h)>0?"▲ Đang lên dốc":"▼ Đang xuống dốc")+" 10%"),c!==Ug&&(j("slopeChip").textContent=c,j("slopeChip").hidden=!c,Ug=c);let l=j("coach");ua&&n>ua&&(l.style.opacity=0,ua=0)}function K1(){for(let n of I.ev)if(n==="started")ht.tone(120,.2,.2,"sawtooth",60);else if(n.startsWith("stall")){ba.stalls++,ht.thud(),ke&&ke.exam&&H&&!H.over&&Et(5,"Xe bị chết máy");let e=n.split(":")[1];Pt({hb:"Chết máy: phanh tay chưa nhả nên xe không đi được.",brake:"Chết máy: xe gần dừng mà chưa đạp côn.",high:"Chết máy: số quá cao so với tốc độ. Về số thấp hơn.",fast:"Chết máy: nhả côn nhanh quá hoặc thiếu ga."}[e],"bad")}I.ev.length=0}var j1=1/240,mh=0;function Af(n){requestAnimationFrame(Af),mh&&D1(n-mh);let e=xa()?0:Math.min(.05,(n-mh)/1e3||0);mh=n,o0=e,bS(I,Wt,e);let t=I.x,i=I.y,s=I.h,r=_S(I.x+Math.cos(I.h)*1.3,I.y+Math.sin(I.h)*1.3);for(let h=Math.ceil(e/j1-.05),u=0;u<h;u++)xS(I,e/h,r);let a=vS(I);a&&(I.x=t,I.y=i,I.h=s,ke&&ke.exam&&H&&!H.over&&Math.abs(I.v)>.3&&Gn("Xử lý không hợp lý gây tai nạn"),Math.abs(I.v)>.8&&(ht.thud(),Pt(a==="wall"?"Đụng tường rào. Lùi lại.":a==="tree"?"Đụng cây. Lùi lại.":"Đụng nhà. Lùi lại.","bad","crash")),I.v=0),SS(e,n),I.blink&&I.blinkTurn>.75&&Math.abs(I.steer)<.15&&(I.blink=0),(I.blink||I.hazard)&&Math.floor(n/380)!==Math.floor((n-e*1e3)/380)&&ht.tick(520),j("btnBelt").classList.toggle("on",I.belt),j("btnHaz").classList.toggle("on",I.hazard);let o=Math.cos(I.h),c=Math.sin(I.h);for(let h of ga){let u=h.x-I.x,d=h.y-I.y,f=u*o+d*c,p=-u*c+d*o;f>-Be.rear-.2&&f<Be.front+.2&&Math.abs(p)<Be.width/2+.2&&Math.abs(I.v)>.05&&(h.vx=I.v*o*1.2+(p>=0?-c:c)*.7,h.vy=I.v*c*1.2+(p>=0?o:-o)*.7,h.hit||(h.hit=!0,ba.cones++,ht.tone(240,.1,.2,"triangle"),Pt("Đụng cọc!","bad","cone")));let x=Math.pow(.94,e*60);h.x+=h.vx*e,h.y+=h.vy*e,h.vx*=x,h.vy*=x}let l=I.we*ti;I.engine&&(l>5600&&I.clutch<.5&&I.gear!=="N"&&Pt("Máy gào quá. Lên số hoặc nhả ga.","warn","rev"),I.hb&&I.v>1.5&&Pt("Xe đang chạy mà phanh tay còn kéo.","warn","hbmove"),I.gear==="N"&&I.gas>.5&&l>3500&&Pt("Đang số N nên ga không làm xe đi.","warn","ngas")),I.offroad=!r,!r&&Math.abs(I.v)>1&&Pt("Xe đã ra khỏi đường.","warn","off"),K1(),wS(e),ht.update(),z1(n,e),US(n),X1(n)}Fn();function Y1(){let n={"xuat-phat":"start","dung-xe-nhuong-nguoi-di-bo":"ped","vet-banh-xe-duong-vong-vuong-goc":"vet","nga-tu-den-tin-hieu":"light","duong-vong-quanh-co":"curve","dung-khoi-hanh-ngang-doc":"hill","ghep-xe-doc":"doc","ghep-xe-ngang":"ngang","duong-sat":"rail","thay-doi-so":"gear","ket-thuc":"finish","tinh-huong-nguy-hiem":"danger"},e=null;try{e=n[new URLSearchParams(location.search).get("bai")]}catch{}e?(bi(Ih.find(t=>t.id==="exam-"+e)),os("lesson_deeplink",{lesson_id:"exam-"+e})):bi(ma[0])}function E0(){j("welcome").hidden=!1,j("welcomeStart").focus()}function Ef(){j("welcome").hidden=!0;try{localStorage.setItem("sts2-welcome","1")}catch{}}j("welcomeStart").addEventListener("click",Ef);j("welcome").addEventListener("click",n=>{n.target===j("welcome")&&Ef()});async function J1(){if(matchMedia("(pointer:coarse) and (max-width:1000px)").matches&&!/[?&]mo=1/.test(location.search)){j("taiO").hidden=!0,j("taiChu").innerHTML='Bản v2 làm cho máy tính có bàn phím. Trên điện thoại, <a href="/">bản thường</a> dễ lái hơn. <a href="?mo=1">Vẫn mở bản v2</a>';return}let n=(s,r)=>{j("taiThanh").style.width=Math.round(s*100)+"%",r&&(j("taiChu").textContent=r)};try{ee.r=new ah({canvas:j("world"),antialias:!0,powerPreference:"high-performance",stencil:!1})}catch{}if(!ee.r){j("taiChu").innerHTML='Máy hoặc trình duyệt này không chạy được đồ họa 3D. Anh chị dùng <a href="/">bản thường</a> nhé.',j("taiO").hidden=!0;return}try{R1();let{cab:s,body:r}=await A1(a=>n(a*.86));n(.9,"Đang dựng sân tập..."),await new Promise(a=>setTimeout(a,30));try{await document.fonts.load('800 40px "Be Vietnam Pro"',"TẬP LÁI"),await document.fonts.load('600 40px "Chakra Petch"')}catch{}N1(),E1(),v1(s,r),wf(),Fn(),ee.sc.add(re.g),ee.ready=!0,Y1(),n(.95,"Đang chuẩn bị hình...");try{w0(1280,720,.1);let a=[ee.r.compileAsync(ee.sc,ee.cam)];ee.r.setRenderTarget(re.guong.giua.rt),a.push(ee.r.compileAsync(ee.sc,ee.cam)),ee.r.setRenderTarget(null),await Promise.race([Promise.all(a),new Promise(o=>setTimeout(o,12e3))])}catch{}n(1)}catch(s){console.error(s),j("taiChu").innerHTML='Không tải được hình. Kiểm tra mạng rồi <a href="">tải lại trang</a>, hoặc dùng <a href="/">bản thường</a>.',j("taiO").hidden=!0;return}let e=null;try{e=localStorage.getItem("sts2-welcome")}catch{}let t=4,i=()=>{if(--t>0)return requestAnimationFrame(i);j("tai").classList.add("xong"),setTimeout(()=>{j("tai").hidden=!0,e||E0()},520)};requestAnimationFrame(s=>{Af(s),requestAnimationFrame(i)})}window.__v2={s:I,inp:Wt,opt:Ie,look:st,V:ee,X:re,U:Ts,EYE:ni,load:n=>bi([...ma,er,Tf,...Ih].find(e=>e.id===n)),get exam(){return H},get lesson(){return ke},shift:Mh,syncOpts:Fn,frame:Af,GUONG:_f,datGuong:Eh,ST:Vn};J1();})();
