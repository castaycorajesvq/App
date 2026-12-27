(()=>{var Hh=0,Nc=1,Wh=2;var oa=1,qh=2,hr=3,ri=0,fn=1,Ct=2,Ts=0,es=1,As=2,Uc=3,Fc=4,Xh=5;var Es=100,Yh=101,Zh=102,Jh=103,$h=104,Kh=200,jh=201,Qh=202,ef=203,Oc=204,Bc=205,tf=206,nf=207,sf=208,rf=209,af=210,of=211,lf=212,cf=213,uf=214,so=0,ro=1,ao=2,Qs=3,oo=4,lo=5,co=6,uo=7,zc=0,hf=1,ff=2,Xn=0,kc=1,Gc=2,Vc=3,Hc=4,Wc=5,qc=6,Xc=7;var Yc=300,Li=301,ts=302,la=303,ca=304,er=1e3,Hn=1001,ho=1002,Vt=1003,Ho=1004;var Zc=1005;var Bt=1006,df=1007;var Yn=1008;var Cn=1009,Jc=1010,$c=1011,fr=1012,Wo=1013,ai=1014,Dn=1015,dn=1016,qo=1017,Xo=1018,Cs=1020,Kc=35902,jc=35899,Qc=1021,eu=1022,Rn=1023,di=1026,gi=1027,tu=1028,Yo=1029,ns=1030,Zo=1031;var Jo=1033,ua=33776,ha=33777,fa=33778,da=33779,$o=35840,Ko=35841,jo=35842,Qo=35843,el=36196,tl=37492,nl=37496,il=37488,sl=37489,pa=37490,rl=37491,al=37808,ol=37809,ll=37810,cl=37811,ul=37812,hl=37813,fl=37814,dl=37815,pl=37816,ml=37817,gl=37818,xl=37819,vl=37820,_l=37821,yl=36492,Ml=36494,bl=36495,Sl=36283,wl=36284,ma=36285,Tl=36286;var Nr=2300,fo=2301,to=2302,wc=2303,Tc=2400,Ac=2401,Ec=2402;var pf=3200;var nu=0,mf=1,Di="",hn="srgb",_s="srgb-linear",Ur="linear",At="srgb";var no=7680;var gf=519,xf=512,vf=513,_f=514,iu=515,yf=516,Mf=517,su=518,ru=519,bf=35044,Pn=35048;var vt="300 es",Wn=2e3,Fr=2001;function Kd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var jd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jd.Float16Array=Float16Array);function Qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=tr("canvas");return i.style.display="block",i}var lh={},nr=null;function au(...i){let e="THREE."+i.shift();nr?nr("log",e,...i):console.log(e,...i)}function wf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=wf(i);let e="THREE."+i.shift();if(nr)nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=wf(i);let e="THREE."+i.shift();if(nr)nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fi(...i){let e=i.join(" ");e in lh||(lh[e]=!0,Je(...i))}function Tf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Af={[so]:so,[ao]:co,[oo]:oo,[Qs]:lo,[ro]:ro,[co]:ao,[uo]:uo,[lo]:Qs},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kl=Math.PI/180,po=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function ep(i,e){return(i%e+e)%e}function jl(i,e,t){return(1-t)*i+t*e}function Al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ou(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ou(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function np(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ou(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var du=class du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;var Me=du,En=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(f!==_||l!==d||c!==p||h!==g){let x=l*d+c*p+h*g+f*_;x<0&&(d=-d,p=-p,g=-g,_=-_,x=-x);let v=1-o;if(x<.9995){let T=Math.acos(x),u=Math.sin(T);v=Math.sin(v*T)/u,o=Math.sin(o*T)/u,l=l*v+d*o,c=c*v+p*o,h=h*v+g*o,f=f*v+_*o}else{l=l*v+d*o,c=c*v+p*o,h=h*v+g*o,f=f*v+_*o;let T=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=T,c*=T,h*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*f+l*p-c*d,e[t+1]=l*g+h*d+c*f-o*p,e[t+2]=c*g+h*p+o*d-l*f,e[t+3]=h*g-o*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},pu=class pu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ql.copy(this).projectOnVector(e),this.sub(Ql)}reflect(e){return this.sub(Ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};pu.prototype.isVector3=!0;var k=pu,Ql=new k,ch=new En,mu=class mu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],_=s[0],x=s[3],v=s[6],T=s[1],u=s[4],M=s[7],b=s[2],y=s[5],m=s[8];return r[0]=a*_+o*T+l*b,r[3]=a*x+o*u+l*y,r[6]=a*v+o*M+l*m,r[1]=c*_+h*T+f*b,r[4]=c*x+h*u+f*y,r[7]=c*v+h*M+f*m,r[2]=d*_+p*T+g*b,r[5]=d*x+p*u+g*y,r[8]=d*v+p*M+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ec.makeScale(e,t)),this}rotate(e){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ec.makeRotation(-e)),this}translate(e,t){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ec.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};mu.prototype.isMatrix3=!0;var it=mu,ec=new it,uh=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ip(){let i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===At&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===At&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Ur:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:e,whitePoint:n,transfer:Ur,toXYZ:uh,fromXYZ:hh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:e,whitePoint:n,transfer:At,toXYZ:uh,fromXYZ:hh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}}),i}var xt=ip();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,mo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bs===void 0&&(Bs=tr("canvas")),Bs.width=e.width,Bs.height=e.height;let s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},sp=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tc(s[a].image)):r.push(tc(s[a]))}else r=tc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var rp=0,nc=new k,Mn=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=Bt,a=Yn,o=Rn,l=Cn,c=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=dr(),this.name="",this.source=new ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nc).x}get height(){return this.source.getSize(nc).y}get depth(){return this.source.getSize(nc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case Hn:e.x=e.x<0?0:1;break;case ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case Hn:e.y=e.y<0?0:1;break;case ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Yc;Mn.DEFAULT_ANISOTROPY=1;var gu=class gu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],_=l[2],x=l[6],v=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let u=(c+1)/2,M=(p+1)/2,b=(v+1)/2,y=(h+d)/4,m=(f+_)/4,S=(g+x)/4;return u>M&&u>b?u<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(u),s=y/n,r=m/n):M>b?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=y/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=m/r,s=S/r),this.set(n,s,r,t),this}let T=Math.sqrt((x-g)*(x-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(x-g)/T,this.y=(f-_)/T,this.z=(d-h)/T,this.w=Math.acos((c+p+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};gu.prototype.isVector4=!0;var It=gu,go=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ys=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var xo=class extends Mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Vo=class Vo{constructor(e,t,n,s,r,a,o,l,c,h,f,d,p,g,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,d,p,g,_,x)}set(e,t,n,s,r,a,o,l,c,h,f,d,p,g,_,x){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=f,v[14]=d,v[3]=p,v[7]=g,v[11]=_,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),a=1/zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*f,g=o*h,_=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*f,g=c*h,_=c*f;t[0]=d+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*f,g=c*h,_=c*f;t[0]=d-_*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*f,g=o*h,_=o*f;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*f,t[8]=g*f+p,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*f+g,t[10]=d-_*f}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+_,t[5]=a*h,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*h,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ap,e,op)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ki.crossVectors(n,Un),ki.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ki.crossVectors(n,Un)),ki.normalize(),Aa.crossVectors(Un,ki),s[0]=ki.x,s[4]=Aa.x,s[8]=Un.x,s[1]=ki.y,s[5]=Aa.y,s[9]=Un.y,s[2]=ki.z,s[6]=Aa.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],_=n[6],x=n[10],v=n[14],T=n[3],u=n[7],M=n[11],b=n[15],y=s[0],m=s[4],S=s[8],C=s[12],R=s[1],P=s[5],I=s[9],D=s[13],U=s[2],V=s[6],q=s[10],H=s[14],j=s[3],X=s[7],ee=s[11],Y=s[15];return r[0]=a*y+o*R+l*U+c*j,r[4]=a*m+o*P+l*V+c*X,r[8]=a*S+o*I+l*q+c*ee,r[12]=a*C+o*D+l*H+c*Y,r[1]=h*y+f*R+d*U+p*j,r[5]=h*m+f*P+d*V+p*X,r[9]=h*S+f*I+d*q+p*ee,r[13]=h*C+f*D+d*H+p*Y,r[2]=g*y+_*R+x*U+v*j,r[6]=g*m+_*P+x*V+v*X,r[10]=g*S+_*I+x*q+v*ee,r[14]=g*C+_*D+x*H+v*Y,r[3]=T*y+u*R+M*U+b*j,r[7]=T*m+u*P+M*V+b*X,r[11]=T*S+u*I+M*q+b*ee,r[15]=T*C+u*D+M*H+b*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],g=e[3],_=e[7],x=e[11],v=e[15],T=l*p-c*d,u=o*p-c*f,M=o*d-l*f,b=a*p-c*h,y=a*d-l*h,m=a*f-o*h;return t*(_*T-x*u+v*M)-n*(g*T-x*b+v*y)+s*(g*u-_*b+v*m)-r*(g*M-_*y+x*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],g=e[12],_=e[13],x=e[14],v=e[15],T=t*o-n*a,u=t*l-s*a,M=t*c-r*a,b=n*l-s*o,y=n*c-r*o,m=s*c-r*l,S=h*_-f*g,C=h*x-d*g,R=h*v-p*g,P=f*x-d*_,I=f*v-p*_,D=d*v-p*x,U=T*D-u*I+M*P+b*R-y*C+m*S;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return e[0]=(o*D-l*I+c*P)*V,e[1]=(s*I-n*D-r*P)*V,e[2]=(_*m-x*y+v*b)*V,e[3]=(d*y-f*m-p*b)*V,e[4]=(l*R-a*D-c*C)*V,e[5]=(t*D-s*R+r*C)*V,e[6]=(x*M-g*m-v*u)*V,e[7]=(h*m-d*M+p*u)*V,e[8]=(a*I-o*R+c*S)*V,e[9]=(n*R-t*I-r*S)*V,e[10]=(g*y-_*M+v*T)*V,e[11]=(f*M-h*y-p*T)*V,e[12]=(o*C-a*P-l*S)*V,e[13]=(t*P-n*C+s*S)*V,e[14]=(_*u-g*b-x*T)*V,e[15]=(h*b-f*u+d*T)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,d=r*c,p=r*h,g=r*f,_=a*h,x=a*f,v=o*f,T=l*c,u=l*h,M=l*f,b=n.x,y=n.y,m=n.z;return s[0]=(1-(_+v))*b,s[1]=(p+M)*b,s[2]=(g-u)*b,s[3]=0,s[4]=(p-M)*y,s[5]=(1-(d+v))*y,s[6]=(x+T)*y,s[7]=0,s[8]=(g+u)*m,s[9]=(x-T)*m,s[10]=(1-(d+_))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let c=1/a,h=1/o,f=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=f,jn.elements[9]*=f,jn.elements[10]*=f,t.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Wn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Fr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),p=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Wn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Fr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Vo.prototype.isMatrix4=!0;var Et=Vo,zs=new k,jn=new Et,ap=new k(0,0,0),op=new k(1,1,1),ki=new k,Aa=new k,Un=new k,fh=new Et,dh=new En,mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lp=0,ph=new k,ks=new En,wi=new Et,Ea=new k,Ar=new k,cp=new k,up=new En,mh=new k(1,0,0),gh=new k(0,1,0),xh=new k(0,0,1),vh={type:"added"},hp={type:"removed"},Gs={type:"childadded",child:null},ic={type:"childremoved",child:null},sc=!0,rc=!0,ii=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new mi,n=new En,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new it}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=sc,this.matrixWorldAutoUpdate=rc,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(mh,e)}rotateY(e){return this.rotateOnAxis(gh,e)}rotateZ(e){return this.rotateOnAxis(xh,e)}translateOnAxis(e,t){return ph.copy(e).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mh,e)}translateY(e){return this.translateOnAxis(gh,e)}translateZ(e){return this.translateOnAxis(xh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Ar,Ea,this.up):wi.lookAt(Ea,Ar,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(wi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vh),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hp),ic.child=e,this.dispatchEvent(ic),ic.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vh),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),sc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rc=e}};ii.DEFAULT_UP=new k(0,1,0);var Ot=class extends ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},fp={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,n),v=this._getHandJoint(c,_);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},ds={h:0,s:0,l:0};function ac(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=ep(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ac(a,r,e+1/3),this.g=ac(a,r,e),this.b=ac(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return xt.workingToColorSpace(_n.copy(this),e),Math.round(ht(_n.r*255,0,255))*65536+Math.round(ht(_n.g*255,0,255))*256+Math.round(ht(_n.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(_n.copy(this),t);let n=_n.r,s=_n.g,r=_n.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=hn){xt.workingToColorSpace(_n.copy(this),e);let t=_n.r,n=_n.g,s=_n.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(ds),Qn.s===0&&(Qn.h=ds.h),ds.s===0&&(ds.h=Qn.h);let n=jl(Qn.h,ds.h,t),s=jl(Qn.s,ds.s,t),r=jl(Qn.l,ds.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new et;et.NAMES=Ef;var Wi=class extends ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new k,Ti=new k,oc=new k,Ai=new k,Vs=new k,Hs=new k,_h=new k,lc=new k,cc=new k,uc=new k,hc=new It,fc=new It,dc=new It,Br=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ei.subVectors(s,t),Ti.subVectors(n,t),oc.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Ti),l=ei.dot(oc),c=Ti.dot(Ti),h=Ti.dot(oc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return hc.setScalar(0),fc.setScalar(0),dc.setScalar(0),hc.fromBufferAttribute(e,t),fc.fromBufferAttribute(e,n),dc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hc,r.x),a.addScaledVector(fc,r.y),a.addScaledVector(dc,r.z),a}static isFrontFacing(e,t,n,s){return ei.subVectors(n,t),Ti.subVectors(e,t),ei.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ei.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,n),Hs.subVectors(r,n),lc.subVectors(e,n);let l=Vs.dot(lc),c=Hs.dot(lc);if(l<=0&&c<=0)return t.copy(n);cc.subVectors(e,s);let h=Vs.dot(cc),f=Hs.dot(cc);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Vs,a);uc.subVectors(e,r);let p=Vs.dot(uc),g=Hs.dot(uc);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Hs,o);let x=h*g-p*f;if(x<=0&&f-h>=0&&p-g>=0)return _h.subVectors(r,s),o=(f-h)/(f-h+(p-g)),t.copy(s).addScaledVector(_h,o);let v=1/(x+_+d);return a=_*v,o=d*v,t.copy(n).addScaledVector(Vs,a).addScaledVector(Hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qi=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Er),Ra.subVectors(this.max,Er),Ws.subVectors(e.a,Er),qs.subVectors(e.b,Er),Xs.subVectors(e.c,Er),!pc(dp,Ws,qs,Xs,Ra)))return!1;Gi.subVectors(qs,Ws),Vi.subVectors(Xs,qs),ps.subVectors(Ws,Xs);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-ps.z,ps.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,ps.z,0,-ps.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-ps.y,ps.x,0];return pc(t,Ws,qs,Xs,Ra)?(Pa.crossVectors(Gi,Vi),t=[Pa.x,Pa.y,Pa.z],pc(t,Ws,qs,Xs,Ra)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new k,new k,new k,new k,new k,new k,new k,new k],ti=new k,Ca=new qi,Ws=new k,qs=new k,Xs=new k,Gi=new k,Vi=new k,ps=new k,Er=new k,Ra=new k,Pa=new k,ms=new k,dp=[1,0,0,0,1,0,0,0,1];function pc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ms.fromArray(i,r);let o=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=e.dot(ms),c=t.dot(ms),h=n.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qt=new k,Ia=new Me,pp=0,Ve=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bf,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=e!==void 0?ou(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ia.fromBufferAttribute(this,t),Ia.applyMatrix3(e),this.setXY(t,Ia.x,Ia.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):np(e,this.array)}};var zr=class extends Ve{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var kr=class extends Ve{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends Ve{constructor(e,t,n){super(new Float32Array(e),t,n)}},mp=new qi,Cr=new k,mc=new k,Ms=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):mp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(mc)),this.expandByPoint(Cr.copy(e.center).sub(mc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gp=0,Vn=new Et,gc=new ii,Ys=new k,Fn=new qi,Rr=new qi,ui=new k,La=new k,Da=new k,Ht=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kd(e)?kr:zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return gc.lookAt(e),gc.updateMatrix(),this.applyMatrix4(gc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(La.addVectors(this.boundingBox.min,Fn.min),Da.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(La),this.boundingBox.expandByPoint(Da)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Rr.setFromBufferAttribute(o),this.morphTargetsRelative?(La.addVectors(Fn.min,Rr.min),Da.addVectors(Fn.max,Rr.max),Fn.expandByPoint(La),Fn.expandByPoint(Da)):(Fn.expandByPoint(Rr.min),Fn.expandByPoint(Rr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ui.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ui));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ui.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(e,c),ui.add(Ys)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new k,l[C]=new k;let h=new k,f=new k,d=new k,p=new Me,g=new Me,_=new Me,x=new k,v=new k;function T(C,R,P){c[C]=c[R]=c[P]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,P),p.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,P),f.sub(h),d.sub(h),g.sub(p),_.sub(p);let I=1/(g.x*_.y-_.x*g.y);isFinite(I)&&(x.copy(f).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(I),v.copy(d).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(I),o[C].add(x),o[R].add(x),o[P].add(x),l[C].add(v),l[R].add(v),l[P].add(v))}let u=this.groups;u.length===0&&(u=[{start:0,count:e.count}]);for(let C=0,R=u.length;C<R;++C){let P=u[C],I=P.start,D=P.count;for(let U=I,V=Math.min(e.count,I+D);U<V;U+=3)T(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let M=new k,b=new k,y=new k,m=new k;function S(C){y.fromBufferAttribute(s,C),m.copy(y);let R=o[C];M.copy(R),M.sub(y.multiplyScalar(y.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),b.crossVectors(m,R);let I=b.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,I)}for(let C=0,R=n.count;C<R;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ve(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,h=new k,f=new k;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),_=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,x),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let _=0,x=l.length;_<x;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let v=0;v<h;v++)d[g++]=c[p++]}return new Ve(d,h,f)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xc=new k,xp=new k,vp=new it,ni=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=xc.subVectors(n,t).cross(xp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(xc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vp.getNormalMatrix(e),s=this.coplanarPoint(xc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_p=0,Xi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=es,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=Bc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ci=new k,vc=new k,Na=new k,Ua=new k,Gr=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vc.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(vc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Na),o=Ua.dot(this.direction),l=-Ua.dot(Na),c=Ua.lengthSq(),h=Math.abs(1-a*a),f,d,p,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let _=1/h;f*=_,d*=_,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(vc).addScaledVector(Na,d),p}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,d=e.y-a.y,p=e.z-a.z,g=t.x-a.x,_=t.y-a.y,x=t.z-a.z,v=n.x-a.x,T=n.y-a.y,u=n.z-a.z,M=Math.abs(l),b=Math.abs(c),y=Math.abs(h),m,S,C,R,P,I,D,U,V,q,H,j;if(M>=b&&M>=y?(C=l,I=f,V=g,j=v,l>=0?(m=c,S=h,R=d,P=p,D=_,U=x,q=T,H=u):(m=h,S=c,R=p,P=d,D=x,U=_,q=u,H=T)):b>=y?(C=c,I=d,V=_,j=T,c>=0?(m=h,S=l,R=p,P=f,D=x,U=g,q=u,H=v):(m=l,S=h,R=f,P=p,D=g,U=x,q=v,H=u)):(C=h,I=p,V=x,j=u,h>=0?(m=l,S=c,R=f,P=d,D=g,U=_,q=v,H=T):(m=c,S=l,R=d,P=f,D=_,U=g,q=T,H=v)),C===0)return null;let X=m/C,ee=S/C,Y=1/C,W=R-X*I,ue=P-ee*I,N=D-X*V,ne=U-ee*V,te=q-X*j,ce=H-ee*j,fe=te*ne-ce*N,Ee=W*ce-ue*te,st=N*ue-ne*W;if(s){if(fe<0||Ee<0||st<0)return null}else if((fe<0||Ee<0||st<0)&&(fe>0||Ee>0||st>0))return null;let be=fe+Ee+st;if(be===0)return null;let Ye=Y*(fe*I+Ee*V+st*j);return(be>0?Ye<0:Ye>0)?null:this.at(Ye/be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yi=class extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=zc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yh=new Et,gs=new Gr,Fa=new Ms,Mh=new k,Oa=new k,Ba=new k,za=new k,bh=new k,Sh=new k,wh=new k,ka=new Me,Ga=new Me,Va=new Me,_c=new It,Ha=new It,Th=new k,Wa=new k,Ne=class extends ii{constructor(e=new Ht,t=new Yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ha.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(_c.fromBufferAttribute(a[c],t),o?Ha.addScaledVector(_c,f):Ha.addScaledVector(_c.sub(n),f))}n.add(Ha)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fa.copy(n.boundingSphere),Fa.applyMatrix4(r),gs.copy(e.ray).recast(e.near),!(Fa.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Fa,Mh)===null||gs.origin.distanceToSquared(Mh)>(e.far-e.near)**2))&&(yh.copy(r).invert(),gs.copy(e.ray).applyMatrix4(yh),!(n.boundingBox!==null&&gs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let x=d[g],v=a[x.materialIndex],T=Math.max(x.start,p.start),u=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let M=T,b=u;M<b;M+=3){let y=o.getX(M),m=o.getX(M+1),S=o.getX(M+2);s=qa(this,v,e,n,c,h,f,y,m,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let x=g,v=_;x<v;x+=3){let T=o.getX(x),u=o.getX(x+1),M=o.getX(x+2);s=qa(this,a,e,n,c,h,f,T,u,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let x=d[g],v=a[x.materialIndex],T=Math.max(x.start,p.start),u=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let M=T,b=u;M<b;M+=3){let y=M,m=M+1,S=M+2;s=qa(this,v,e,n,c,h,f,y,m,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=g,v=_;x<v;x+=3){let T=x,u=x+1,M=x+2;s=qa(this,a,e,n,c,h,f,T,u,M),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function yp(i,e,t,n,s,r,a,o){let l;if(e.side===fn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ri,o),l===null)return null;Wa.copy(o),Wa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wa);return c<t.near||c>t.far?null:{distance:c,point:Wa.clone(),object:i}}function qa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Oa),i.getVertexAttribute("position",l,Ba),i.getVertexAttribute("position",c,za);let h=yp(i,e,t,n,Oa,Ba,za,Th);if(h){let f=new k;Br.getBarycoord(Th,Oa,Ba,za,f),s&&(i.getVertexAttribute("uv",o,ka),i.getVertexAttribute("uv",l,Ga),i.getVertexAttribute("uv",c,Va),h.uv=new Me().addScaledVector(ka,f.x).addScaledVector(Ga,f.y).addScaledVector(Va,f.z)),r&&(i.getVertexAttribute("uv1",o,ka),i.getVertexAttribute("uv1",l,Ga),i.getVertexAttribute("uv1",c,Va),h.uv1=new Me().addScaledVector(ka,f.x).addScaledVector(Ga,f.y).addScaledVector(Va,f.z)),a&&(i.getVertexAttribute("normal",o,bh),i.getVertexAttribute("normal",l,Sh),i.getVertexAttribute("normal",c,wh),h.normal=new k().addScaledVector(bh,f.x).addScaledVector(Sh,f.y).addScaledVector(wh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new k,materialIndex:0};Br.getNormal(Oa,Ba,za,d.normal),h.face=d,h.barycoord=f}return h}var Zi=class extends Mn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Vt,h=Vt,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mt=class extends Ve{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var xs=new Ms,Mp=new Me(.5,.5),Xa=new k,bs=class{constructor(e=new ni,t=new ni,n=new ni,s=new ni,r=new ni,a=new ni){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],p=r[7],g=r[8],_=r[9],x=r[10],v=r[11],T=r[12],u=r[13],M=r[14],b=r[15];if(s[0].setComponents(c-a,p-h,v-g,b-T).normalize(),s[1].setComponents(c+a,p+h,v+g,b+T).normalize(),s[2].setComponents(c+o,p+f,v+_,b+u).normalize(),s[3].setComponents(c-o,p-f,v-_,b-u).normalize(),n)s[4].setComponents(l,d,x,M).normalize(),s[5].setComponents(c-l,p-d,v-x,b-M).normalize();else if(s[4].setComponents(c-l,p-d,v-x,b-M).normalize(),t===Wn)s[5].setComponents(c+l,p+d,v+x,b+M).normalize();else if(t===Fr)s[5].setComponents(l,d,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=Mp.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xa.x=s.normal.x>0?e.max.x:e.min.x,Xa.y=s.normal.y>0?e.max.y:e.min.y,Xa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ah=new Et,vo=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ah.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(Ah,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var rr=class extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_o=new k,yo=new k,Eh=new Et,Pr=new Gr,Ya=new Ms,yc=new k,Ch=new k,Mo=class extends ii{constructor(e=new Ht,t=new rr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)_o.fromBufferAttribute(t,s-1),yo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=_o.distanceTo(yo);e.setAttribute("lineDistance",new wt(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ya.copy(n.boundingSphere),Ya.applyMatrix4(s),Ya.radius+=r,e.ray.intersectsSphere(Ya)===!1)return;Eh.copy(s).invert(),Pr.copy(e.ray).applyMatrix4(Eh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=p,x=g-1;_<x;_+=c){let v=h.getX(_),T=h.getX(_+1),u=Za(this,e,Pr,l,v,T,_);u&&t.push(u)}if(this.isLineLoop){let _=h.getX(g-1),x=h.getX(p),v=Za(this,e,Pr,l,_,x,g-1);v&&t.push(v)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,x=g-1;_<x;_+=c){let v=Za(this,e,Pr,l,_,_+1,_);v&&t.push(v)}if(this.isLineLoop){let _=Za(this,e,Pr,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Za(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(_o.fromBufferAttribute(o,s),yo.fromBufferAttribute(o,r),t.distanceSqToSegment(_o,yo,yc,Ch)>n)return;yc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(yc);if(!(c<e.near||c>e.far))return{distance:c,point:Ch.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Rh=new k,Ph=new k,Vr=class extends Mo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Rh.fromBufferAttribute(t,s),Ph.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Rh.distanceTo(Ph);e.setAttribute("lineDistance",new wt(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Hr=class extends Mn{constructor(e=[],t=Li,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wr=class extends Mn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends Mn{constructor(e,t,n=ai,s,r,a,o=Vt,l=Vt,c,h=di,f=1){if(h!==di&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qr=class extends Ii{constructor(e,t=ai,n=Li,s,r,a=Vt,o=Vt,l,c=di){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xr=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},qn=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(f,2));function g(_,x,v,T,u,M,b,y,m,S,C){let R=M/m,P=b/S,I=M/2,D=b/2,U=y/2,V=m+1,q=S+1,H=0,j=0,X=new k;for(let ee=0;ee<q;ee++){let Y=ee*P-D;for(let W=0;W<V;W++){let ue=W*R-I;X[_]=ue*T,X[x]=Y*u,X[v]=U,c.push(X.x,X.y,X.z),X[_]=0,X[x]=0,X[v]=y>0?1:-1,h.push(X.x,X.y,X.z),f.push(W/m),f.push(1-ee/S),H+=1}}for(let ee=0;ee<S;ee++)for(let Y=0;Y<m;Y++){let W=d+Y+V*ee,ue=d+Y+V*(ee+1),N=d+(Y+1)+V*(ee+1),ne=d+(Y+1)+V*ee;l.push(W,ue,ne),l.push(ue,N,ne),j+=6}o.addGroup(p,j,C),p+=j,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ar=class i extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new k,h=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let p=n+f/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new wt(a,3)),this.setAttribute("normal",new wt(o,3)),this.setAttribute("uv",new wt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zt=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],g=0,_=[],x=n/2,v=0;T(),a===!1&&(e>0&&u(!0),t>0&&u(!1)),this.setIndex(h),this.setAttribute("position",new wt(f,3)),this.setAttribute("normal",new wt(d,3)),this.setAttribute("uv",new wt(p,2));function T(){let M=new k,b=new k,y=0,m=(t-e)/n;for(let S=0;S<=r;S++){let C=[],R=S/r,P=R*(t-e)+e;for(let I=0;I<=s;I++){let D=I/s,U=D*l+o,V=Math.sin(U),q=Math.cos(U);b.x=P*V,b.y=-R*n+x,b.z=P*q,f.push(b.x,b.y,b.z),M.set(V,m,q).normalize(),d.push(M.x,M.y,M.z),p.push(D,1-R),C.push(g++)}_.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let R=_[C][S],P=_[C+1][S],I=_[C+1][S+1],D=_[C][S+1];(e>0||C!==0)&&(h.push(R,P,D),y+=3),(t>0||C!==r-1)&&(h.push(P,I,D),y+=3)}c.addGroup(v,y,0),v+=y}function u(M){let b=g,y=new Me,m=new k,S=0,C=M===!0?e:t,R=M===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,x*R,0),d.push(0,R,0),p.push(.5,.5),g++;let P=g;for(let I=0;I<=s;I++){let U=I/s*l+o,V=Math.cos(U),q=Math.sin(U);m.x=C*q,m.y=x*R,m.z=C*V,f.push(m.x,m.y,m.z),d.push(0,R,0),y.x=V*.5+.5,y.y=q*.5*R+.5,p.push(y.x,y.y),g++}for(let I=0;I<s;I++){let D=b+I,U=P+I;M===!0?h.push(U,U+1,D):h.push(U+1,U,D),S+=3}c.addGroup(v,S,M===!0?1:2),v+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new Et;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ht(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ht(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends On{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bo=class extends or{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ih=new k,Lh=new k,Mc=new lu,bc=new lu,Sc=new lu,So=class extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Lh.subVectors(s[0],s[1]).add(s[0]),c=Lh);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ih.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ih),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),Mc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,_,x),bc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,_,x),Sc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,_,x)}else this.curveType==="catmullrom"&&(Mc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),bc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Sc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Mc.calc(l),bc.calc(l),Sc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function bp(i,e){let t=1-i;return t*t*e}function Sp(i,e){return 2*(1-i)*i*e}function wp(i,e){return i*i*e}function Lr(i,e,t,n){return bp(i,e)+Sp(i,t)+wp(i,n)}function Tp(i,e){let t=1-i;return t*t*t*e}function Ap(i,e){let t=1-i;return 3*t*t*i*e}function Ep(i,e){return 3*(1-i)*i*i*e}function Cp(i,e){return i*i*i*e}function Dr(i,e,t,n,s){return Tp(i,e)+Ap(i,t)+Ep(i,n)+Cp(i,s)}var Yr=class extends On{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Dr(e,s.x,r.x,a.x,o.x),Dr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wo=class extends On{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Dr(e,s.x,r.x,a.x,o.x),Dr(e,s.y,r.y,a.y,o.y),Dr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zr=class extends On{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends On{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends On{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(e,s.x,r.x,a.x),Lr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends On{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(e,s.x,r.x,a.x),Lr(e,s.y,r.y,a.y),Lr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$r=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Dh(o,l.x,c.x,h.x,f.x),Dh(o,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Cc=Object.freeze({__proto__:null,ArcCurve:bo,CatmullRomCurve3:So,CubicBezierCurve:Yr,CubicBezierCurve3:wo,EllipseCurve:or,LineCurve:Zr,LineCurve3:To,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:Ao,SplineCurve:$r}),Eo=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Cc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Kr=class extends Eo{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zr(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Jr(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Yr(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $r(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new or(e,t,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ss=class extends Kr{constructor(e){super(e),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Kr().fromJSON(s))}return this}};function Rp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Cf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Np(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,f=l;for(let d=t;d<s;d+=t){let p=i[d],g=i[d+1];p<o&&(o=p),g<l&&(l=g),p>h&&(h=p),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return jr(r,a,t,o,l,c,0),a}function Cf(i,e,t,n,s){let r;if(s===qp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Nh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Nh(a/n|0,i[a],i[a+1],r);return r&&lr(r,r.next)&&(ea(r),r=r.next),r}function ws(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(lr(t,t.next)||Gt(t.prev,t,t.next)===0)){if(ea(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function jr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&zp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Ip(i,n,s,r):Pp(i)){e.push(l.i,i.i,c.i),ea(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Lp(ws(i),e),jr(i,e,t,n,s,r,2)):a===2&&Dp(i,e,t,n,s,r):jr(ws(i),e,t,n,s,r,1);break}}}function Pp(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=p&&Ir(s,o,r,l,a,c,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ip(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,p=Math.min(o,l,c),g=Math.min(h,f,d),_=Math.max(o,l,c),x=Math.max(h,f,d),v=Rc(p,g,e,t,n),T=Rc(_,x,e,t,n),u=i.prevZ,M=i.nextZ;for(;u&&u.z>=v&&M&&M.z<=T;){if(u.x>=p&&u.x<=_&&u.y>=g&&u.y<=x&&u!==s&&u!==a&&Ir(o,h,l,f,c,d,u.x,u.y)&&Gt(u.prev,u,u.next)>=0||(u=u.prevZ,M.x>=p&&M.x<=_&&M.y>=g&&M.y<=x&&M!==s&&M!==a&&Ir(o,h,l,f,c,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;u&&u.z>=v;){if(u.x>=p&&u.x<=_&&u.y>=g&&u.y<=x&&u!==s&&u!==a&&Ir(o,h,l,f,c,d,u.x,u.y)&&Gt(u.prev,u,u.next)>=0)return!1;u=u.prevZ}for(;M&&M.z<=T;){if(M.x>=p&&M.x<=_&&M.y>=g&&M.y<=x&&M!==s&&M!==a&&Ir(o,h,l,f,c,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Lp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!lr(n,s)&&Pf(n,t,t.next,s)&&Qr(n,s)&&Qr(s,n)&&(e.push(n.i,t.i,s.i),ea(t),ea(t.next),t=i=s),t=t.next}while(t!==i);return ws(t)}function Dp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Vp(a,o)){let l=If(a,o);a=ws(a,a.next),l=ws(l,l.next),jr(a,e,t,n,s,r,0),jr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Np(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Cf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Gp(c))}s.sort(Up);for(let r=0;r<s.length;r++)t=Fp(s[r],t);return t}function Up(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Fp(i,e){let t=Op(i,e);if(!t)return e;let n=If(t,i);return ws(n,n.next),ws(t,t.next)}function Op(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(lr(i,t))return t;do{if(lr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Rf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);Qr(t,i)&&(f<h||f===h&&(t.x>a.x||t.x===a.x&&Bp(a,t)))&&(a=t,h=f)}t=t.next}while(t!==o);return a}function Bp(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function zp(i,e,t,n){let s=i;do s.z===0&&(s.z=Rc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kp(s)}function kp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Rc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Gp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ir(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Rf(i,e,t,n,s,r,a,o)}function Vp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Hp(i,e)&&(Qr(i,e)&&Qr(e,i)&&Wp(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||lr(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function lr(i,e){return i.x===e.x&&i.y===e.y}function Pf(i,e,t,n){let s=$a(Gt(i,e,t)),r=$a(Gt(i,e,n)),a=$a(Gt(t,n,i)),o=$a(Gt(t,n,e));return!!(s!==r&&a!==o||s===0&&Ja(i,t,e)||r===0&&Ja(i,n,e)||a===0&&Ja(t,i,n)||o===0&&Ja(t,e,n))}function Ja(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function $a(i){return i>0?1:i<0?-1:0}function Hp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Pf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Qr(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function Wp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function If(i,e){let t=Pc(i.i,i.x,i.y),n=Pc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Nh(i,e,t,n){let s=Pc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ic=class{static triangulate(e,t,n=2){return Rp(e,t,n)}},vs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Uh(e),Fh(n,e);let a=e.length;t.forEach(Uh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Fh(n,t[l]);let o=Ic.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Uh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var cr=class i extends Ht{constructor(e=new Ss([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new wt(s,3)),this.setAttribute("uv",new wt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,T=t.UVGenerator!==void 0?t.UVGenerator:Xp,u,M=!1,b,y,m,S;if(v){u=v.getSpacedPoints(h),M=!0,d=!1;let K=v.isCatmullRomCurve3?v.closed:!1;b=v.computeFrenetFrames(h,K),y=new k,m=new k,S=new k}d||(x=0,p=0,g=0,_=0);let C=o.extractPoints(c),R=C.shape,P=C.holes;!vs.isClockWise(R)&&(R=R.reverse());for(let K=0,ie=P.length;K<ie;K++){let oe=P[K];vs.isClockWise(oe)&&(P[K]=oe.reverse())}function D(K){let oe=10000000000000001e-36,xe=K[0];for(let ge=1;ge<=K.length;ge++){let Ge=ge%K.length,De=K[Ge],Fe=De.x-xe.x,Oe=De.y-xe.y,mt=Fe*Fe+Oe*Oe,O=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(xe.x),Math.abs(xe.y)),Kt=oe*O*O;if(mt<=Kt){K.splice(Ge,1),ge--;continue}xe=De}}D(R),P.forEach(D);let U=P.length,V=R;for(let K=0;K<U;K++){let ie=P[K];R=R.concat(ie)}function q(K,ie,oe){return ie||Ke("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ie,oe)}let H=R.length;function j(K,ie,oe){let xe,ge,Ge,De=K.x-ie.x,Fe=K.y-ie.y,Oe=oe.x-K.x,mt=oe.y-K.y,O=De*De+Fe*Fe,Kt=De*mt-Fe*Oe;if(Math.abs(Kt)>Number.EPSILON){let dt=Math.sqrt(O),Rt=Math.sqrt(Oe*Oe+mt*mt),_e=ie.x-Fe/dt,Xt=ie.y+De/dt,$e=oe.x-mt/Rt,tt=oe.y+Oe/Rt,L=(($e-_e)*mt-(tt-Xt)*Oe)/(De*mt-Fe*Oe);xe=_e+De*L-K.x,ge=Xt+Fe*L-K.y;let A=xe*xe+ge*ge;if(A<=2)return new Me(xe,ge);Ge=Math.sqrt(A/2)}else{let dt=!1;De>Number.EPSILON?Oe>Number.EPSILON&&(dt=!0):De<-Number.EPSILON?Oe<-Number.EPSILON&&(dt=!0):Math.sign(Fe)===Math.sign(mt)&&(dt=!0),dt?(xe=-Fe,ge=De,Ge=Math.sqrt(O)):(xe=De,ge=Fe,Ge=Math.sqrt(O/2))}return new Me(xe/Ge,ge/Ge)}let X=[];for(let K=0,ie=V.length,oe=ie-1,xe=K+1;K<ie;K++,oe++,xe++)oe===ie&&(oe=0),xe===ie&&(xe=0),X[K]=j(V[K],V[oe],V[xe]);let ee=[],Y,W=X.concat();for(let K=0,ie=U;K<ie;K++){let oe=P[K];Y=[];for(let xe=0,ge=oe.length,Ge=ge-1,De=xe+1;xe<ge;xe++,Ge++,De++)Ge===ge&&(Ge=0),De===ge&&(De=0),Y[xe]=j(oe[xe],oe[Ge],oe[De]);ee.push(Y),W=W.concat(Y)}let ue;if(x===0)ue=vs.triangulateShape(V,P);else{let K=[],ie=[];for(let oe=0;oe<x;oe++){let xe=oe/x,ge=p*Math.cos(xe*Math.PI/2),Ge=g*Math.sin(xe*Math.PI/2)+_;for(let De=0,Fe=V.length;De<Fe;De++){let Oe=q(V[De],X[De],Ge);Ee(Oe.x,Oe.y,-ge),xe===0&&K.push(Oe)}for(let De=0,Fe=U;De<Fe;De++){let Oe=P[De];Y=ee[De];let mt=[];for(let O=0,Kt=Oe.length;O<Kt;O++){let dt=q(Oe[O],Y[O],Ge);Ee(dt.x,dt.y,-ge),xe===0&&mt.push(dt)}xe===0&&ie.push(mt)}}ue=vs.triangulateShape(K,ie)}let N=ue.length,ne=g+_;for(let K=0;K<H;K++){let ie=d?q(R[K],W[K],ne):R[K];M?(m.copy(b.normals[0]).multiplyScalar(ie.x),y.copy(b.binormals[0]).multiplyScalar(ie.y),S.copy(u[0]).add(m).add(y),Ee(S.x,S.y,S.z)):Ee(ie.x,ie.y,0)}for(let K=1;K<=h;K++)for(let ie=0;ie<H;ie++){let oe=d?q(R[ie],W[ie],ne):R[ie];M?(m.copy(b.normals[K]).multiplyScalar(oe.x),y.copy(b.binormals[K]).multiplyScalar(oe.y),S.copy(u[K]).add(m).add(y),Ee(S.x,S.y,S.z)):Ee(oe.x,oe.y,f/h*K)}for(let K=x-1;K>=0;K--){let ie=K/x,oe=p*Math.cos(ie*Math.PI/2),xe=g*Math.sin(ie*Math.PI/2)+_;for(let ge=0,Ge=V.length;ge<Ge;ge++){let De=q(V[ge],X[ge],xe);Ee(De.x,De.y,f+oe)}for(let ge=0,Ge=P.length;ge<Ge;ge++){let De=P[ge];Y=ee[ge];for(let Fe=0,Oe=De.length;Fe<Oe;Fe++){let mt=q(De[Fe],Y[Fe],xe);M?Ee(mt.x,mt.y+u[h-1].y,u[h-1].x+oe):Ee(mt.x,mt.y,f+oe)}}}te(),ce();function te(){let K=s.length/3;if(d){let ie=0,oe=H*ie;for(let xe=0;xe<N;xe++){let ge=ue[xe];st(ge[2]+oe,ge[1]+oe,ge[0]+oe)}ie=h+x*2,oe=H*ie;for(let xe=0;xe<N;xe++){let ge=ue[xe];st(ge[0]+oe,ge[1]+oe,ge[2]+oe)}}else{for(let ie=0;ie<N;ie++){let oe=ue[ie];st(oe[2],oe[1],oe[0])}for(let ie=0;ie<N;ie++){let oe=ue[ie];st(oe[0]+H*h,oe[1]+H*h,oe[2]+H*h)}}n.addGroup(K,s.length/3-K,0)}function ce(){let K=s.length/3,ie=0;fe(V,ie),ie+=V.length;for(let oe=0,xe=P.length;oe<xe;oe++){let ge=P[oe];fe(ge,ie),ie+=ge.length}n.addGroup(K,s.length/3-K,1)}function fe(K,ie){let oe=K.length;for(;--oe>=0;){let xe=oe,ge=oe-1;ge<0&&(ge=K.length-1);for(let Ge=0,De=h+x*2;Ge<De;Ge++){let Fe=H*Ge,Oe=H*(Ge+1),mt=ie+xe+Fe,O=ie+ge+Fe,Kt=ie+ge+Oe,dt=ie+xe+Oe;be(mt,O,Kt,dt)}}}function Ee(K,ie,oe){l.push(K),l.push(ie),l.push(oe)}function st(K,ie,oe){Ye(K),Ye(ie),Ye(oe);let xe=s.length/3,ge=T.generateTopUV(n,s,xe-3,xe-2,xe-1);z(ge[0]),z(ge[1]),z(ge[2])}function be(K,ie,oe,xe){Ye(K),Ye(ie),Ye(xe),Ye(ie),Ye(oe),Ye(xe);let ge=s.length/3,Ge=T.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);z(Ge[0]),z(Ge[1]),z(Ge[3]),z(Ge[1]),z(Ge[2]),z(Ge[3])}function Ye(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function z(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Cc[s.type]().fromJSON(s)),new i(n,e.options)}},Xp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],x=e[r*3+1],v=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-f),new Me(d,1-g),new Me(_,1-v)]:[new Me(o,1-l),new Me(h,1-f),new Me(p,1-g),new Me(x,1-v)]}};function Yp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Zt=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,d=t/l,p=[],g=[],_=[],x=[];for(let v=0;v<h;v++){let T=v*d-a;for(let u=0;u<c;u++){let M=u*f-r;g.push(M,-T,0),_.push(0,0,1),x.push(u/o),x.push(1-v/l)}}for(let v=0;v<l;v++)for(let T=0;T<o;T++){let u=T+c*v,M=T+c*(v+1),b=T+1+c*(v+1),y=T+1+c*v;p.push(u,M,y),p.push(M,b,y)}this.setIndex(p),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ta=class i extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=e,d=(t-e)/s,p=new k,g=new Me;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){let v=r+x/n*a;p.x=f*Math.cos(v),p.y=f*Math.sin(v),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}f+=d}for(let _=0;_<s;_++){let x=_*(n+1);for(let v=0;v<n;v++){let T=v+x,u=T,M=T+n+1,b=T+n+2,y=T+1;o.push(u,M,y),o.push(M,b,y)}}this.setIndex(o),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(c,3)),this.setAttribute("uv",new wt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var si=class i extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new k,d=new k,p=[],g=[],_=[],x=[];for(let v=0;v<=n;v++){let T=[],u=v/n,M=a+u*o,b=e*Math.cos(M),y=Math.sqrt(e*e-b*b),m=0;v===0&&a===0?m=.5/t:v===n&&l===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let C=S/t,R=s+C*r;f.x=-y*Math.cos(R),f.y=b,f.z=y*Math.sin(R),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),x.push(C+m,1-u),T.push(c++)}h.push(T)}for(let v=0;v<n;v++)for(let T=0;T<t;T++){let u=h[v][T+1],M=h[v][T],b=h[v+1][T],y=h[v+1][T+1];(v!==0||a>0)&&p.push(u,M,y),(v!==n-1||l<Math.PI)&&p.push(M,b,y)}this.setIndex(p),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(_,3)),this.setAttribute("uv",new wt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var na=class i extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new k,p=new k,g=new k;for(let _=0;_<=n;_++){let x=a+_/n*o;for(let v=0;v<=s;v++){let T=v/s*r;p.x=(e+t*Math.cos(x))*Math.cos(T),p.y=(e+t*Math.cos(x))*Math.sin(T),p.z=t*Math.sin(x),c.push(p.x,p.y,p.z),d.x=e*Math.cos(T),d.y=e*Math.sin(T),g.subVectors(p,d).normalize(),h.push(g.x,g.y,g.z),f.push(v/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){let v=(s+1)*_+x-1,T=(s+1)*(_-1)+x-1,u=(s+1)*(_-1)+x,M=(s+1)*_+x;l.push(v,T,M),l.push(T,u,M)}this.setIndex(l),this.setAttribute("position",new wt(c,3)),this.setAttribute("normal",new wt(h,3)),this.setAttribute("uv",new wt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Oh(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Oh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Oh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Zp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function cu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Lf={clone:Rs,merge:bn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rt=class extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Zp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new It().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Co=class extends rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ro=class extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Po=class extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ka(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Io=class extends Ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ac:r=e,o=2*t-n;break;case Ec:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:a=e,l=2*n-t;break;case Ec:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),_=g*g,x=_*g,v=-d*x+2*d*_-d*g,T=(1+d)*x+(-1.5-2*d)*_+(-.5+d)*g+1,u=(-1-p)*x+(1.5+p)*_+.5*g,M=p*x-p*_;for(let b=0;b!==o;++b)r[b]=v*a[h+b]+T*a[c+b]+u*a[l+b]+M*a[f+b];return r}},Lo=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Do=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},No=class extends Ji{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-t)/(s-t),_=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*_+a[l+x]*g;return r}let d=o*2,p=e-1;for(let g=0;g!==o;++g){let _=a[c+g],x=a[l+g],v=p*d+g*2,T=f[v],u=f[v+1],M=e*d+g*2,b=h[M],y=h[M+1],m=jp(n,t,T,b,s);r[g]=Df(m,_,u,y,x)}return r}};function Df(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Kp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Df(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Kp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zs(t,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zs(e.times,Array),values:Zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ka(e.settings)&&(n.settings={inTangents:Zs(e.settings.inTangents,Array),outTangents:Zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new No(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Nr:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case to:t=this.InterpolantFactoryMethodSmooth;break;case wc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return wc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ka(this.settings)&&(Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ka(this.settings)&&(zh(this.settings.inTangents,e),zh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Qd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===to,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let _=t[f+g];if(_!==t[d+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=fo;var $i=class extends Bn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Nr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Uo.prototype.ValueTypeName="color";var Fo=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Fo.prototype.ValueTypeName="number";var Oo=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)En.slerpFlat(r,0,a,c-o,a,c,l);return r}},ia=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}};ia.prototype.ValueTypeName="quaternion";ia.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Bn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Nr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Bo.prototype.ValueTypeName="vector";var io={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(kh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!kh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function kh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var zo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new zo,ur=class{constructor(e){this.manager=e!==void 0?e:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=new WeakMap,ko=class extends ur{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=io.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=Js.get(a);f===void 0&&(f=[],Js.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=tr("img");function l(){h(),t&&t(this);let f=Js.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}Js.delete(this),r.manager.itemEnd(e)}function c(f){h(),s&&s(f),io.remove(`image:${e}`);let d=Js.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(f)}Js.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),io.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var sa=class extends ur{constructor(e){super(e)}load(e,t,n,s){let r=new Mn,a=new ko(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ja=new k,Qa=new En,hi=new k,ra=class extends ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Qa,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ja,Qa,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new k,Gh=new Me,Vh=new Me,yn=class extends ra{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(Kl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,Gh,Vh),t.subVectors(Vh,Gh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ji=class extends ra{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Wt=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var $s=-90,Ks=1,Qi=class extends ii{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn($s,Ks,e,t);s.layers=this.layers,this.add(s);let r=new yn($s,Ks,e,t);r.layers=this.layers,this.add(r);let a=new yn($s,Ks,e,t);a.layers=this.layers,this.add(a);let o=new yn($s,Ks,e,t);o.layers=this.layers,this.add(o);let l=new yn($s,Ks,e,t);l.layers=this.layers,this.add(l);let c=new yn($s,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Go=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uu="\\[\\]\\.:\\/",Qp=new RegExp("["+uu+"]","g"),hu="[^"+uu+"]",em="[^"+uu.replace("\\.","")+"]",tm=/((?:WC+[\/:])*)/.source.replace("WC",hu),nm=/(WCOD+)?/.source.replace("WCOD",em),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),rm=new RegExp("^"+tm+nm+im+sm+"$"),am=["material","materials","bones","map"],eo=["__proto__","constructor","prototype"],Lc=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(e){let t=rm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(eo.includes(n)||eo.includes(t.objectIndex)||eo.includes(s)||eo.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Lc;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var R_=new Float32Array(1);var xu=class xu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};xu.prototype.isMatrix2=!0;var Dc=xu;var Ri=om();function om(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function lm(i){Math.abs(i)>65504&&Je("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),Ri.floatView[0]=i;let e=Ri.uint32View[0],t=e>>23&511;return Ri.baseTable[t]+((e&8388607)>>Ri.shiftTable[t])}function cm(i){let e=i>>10;return Ri.uint32View[0]=Ri.mantissaTable[Ri.offsetTable[e]+(i&1023)]+Ri.exponentTable[e],Ri.floatView[0]}var aa=class{static toHalfFloat(e){return lm(e)}static fromHalfFloat(e){return cm(e)}};function fu(i,e,t,n){let s=um(n);switch(t){case Qc:return i*e;case tu:return i*e/s.components*s.byteLength;case Yo:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case Zo:return i*e*2/s.components*s.byteLength;case eu:return i*e*3/s.components*s.byteLength;case Rn:return i*e*4/s.components*s.byteLength;case Jo:return i*e*4/s.components*s.byteLength;case ua:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fa:case da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:case Qo:return Math.max(i,16)*Math.max(e,8)/4;case $o:case jo:return Math.max(i,8)*Math.max(e,8)/2;case el:case tl:case il:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nl:case pa:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case yl:case Ml:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sl:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ma:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function um(i){switch(i){case Cn:case Jc:return{byteLength:1,components:1};case fr:case $c:case dn:return{byteLength:2,components:1};case qo:case Xo:return{byteLength:2,components:4};case ai:case Wo:case Dn:return{byteLength:4,components:1};case Kc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dm(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let p=0;for(let g=1;g<d.length;g++){let _=d[p],x=d[g];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++p,d[p]=x)}d.length=p+1;for(let g=0,_=d.length;g<_;g++){let x=d[g];i.bufferSubData(h,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Em=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e0=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,r0=`#ifdef USE_ANISOTROPY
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
#endif`,a0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,f0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,p0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,y0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S0=`#if defined( USE_POINTS_UV )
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
#endif`,w0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E0=`#if defined( USE_MORPHCOLORS )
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
#endif`,C0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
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
#endif`,P0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F0=`#ifdef USE_NORMALMAP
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
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,k0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,V0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pg=`uniform sampler2D t2D;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform float backgroundBlurriness;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Pg=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define MATCAP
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,kg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Wg=`uniform vec3 color;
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
}`,qg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:xm,alphatest_fragment:vm,alphatest_pars_fragment:_m,aomap_fragment:ym,aomap_pars_fragment:Mm,batching_pars_vertex:bm,batching_vertex:Sm,begin_vertex:wm,beginnormal_vertex:Tm,bsdfs:Am,iridescence_fragment:Em,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Pm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Lm,color_fragment:Dm,color_pars_fragment:Nm,color_pars_vertex:Um,color_vertex:Fm,common:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:zm,displacementmap_vertex:km,emissivemap_fragment:Gm,emissivemap_pars_fragment:Vm,colorspace_fragment:Hm,colorspace_pars_fragment:Wm,envmap_fragment:qm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:Ym,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:r0,envmap_vertex:Jm,fog_vertex:$m,fog_pars_vertex:Km,fog_fragment:jm,fog_pars_fragment:Qm,gradientmap_pars_fragment:e0,lightmap_pars_fragment:t0,lights_lambert_fragment:n0,lights_lambert_pars_fragment:i0,lights_pars_begin:s0,lights_toon_fragment:a0,lights_toon_pars_fragment:o0,lights_phong_fragment:l0,lights_phong_pars_fragment:c0,lights_physical_fragment:u0,lights_physical_pars_fragment:h0,lights_fragment_begin:f0,lights_fragment_maps:d0,lights_fragment_end:p0,lightprobes_pars_fragment:m0,logdepthbuf_fragment:g0,logdepthbuf_pars_fragment:x0,logdepthbuf_pars_vertex:v0,logdepthbuf_vertex:_0,map_fragment:y0,map_pars_fragment:M0,map_particle_fragment:b0,map_particle_pars_fragment:S0,metalnessmap_fragment:w0,metalnessmap_pars_fragment:T0,morphinstance_vertex:A0,morphcolor_vertex:E0,morphnormal_vertex:C0,morphtarget_pars_vertex:R0,morphtarget_vertex:P0,normal_fragment_begin:I0,normal_fragment_maps:L0,normal_pars_fragment:D0,normal_pars_vertex:N0,normal_vertex:U0,normalmap_pars_fragment:F0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:k0,opaque_fragment:G0,packing:V0,premultiplied_alpha_fragment:H0,project_vertex:W0,dithering_fragment:q0,dithering_pars_fragment:X0,roughnessmap_fragment:Y0,roughnessmap_pars_fragment:Z0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:$0,shadowmap_vertex:K0,shadowmask_pars_fragment:j0,skinbase_vertex:Q0,skinning_pars_vertex:eg,skinning_vertex:tg,skinnormal_vertex:ng,specularmap_fragment:ig,specularmap_pars_fragment:sg,tonemapping_fragment:rg,tonemapping_pars_fragment:ag,transmission_fragment:og,transmission_pars_fragment:lg,uv_pars_fragment:cg,uv_pars_vertex:ug,uv_vertex:hg,worldpos_vertex:fg,background_vert:dg,background_frag:pg,backgroundCube_vert:mg,backgroundCube_frag:gg,cube_vert:xg,cube_frag:vg,depth_vert:_g,depth_frag:yg,distance_vert:Mg,distance_frag:bg,equirect_vert:Sg,equirect_frag:wg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Eg,meshbasic_frag:Cg,meshlambert_vert:Rg,meshlambert_frag:Pg,meshmatcap_vert:Ig,meshmatcap_frag:Lg,meshnormal_vert:Dg,meshnormal_frag:Ng,meshphong_vert:Ug,meshphong_frag:Fg,meshphysical_vert:Og,meshphysical_frag:Bg,meshtoon_vert:zg,meshtoon_frag:kg,points_vert:Gg,points_frag:Vg,shadow_vert:Hg,shadow_frag:Wg,sprite_vert:qg,sprite_frag:Xg},Ps=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qn(5,5,5),r=new rt({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:Ts});r.uniforms.tEquirect.value=t;let a=new Ne(s,r),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Bt),new Qi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Rl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qi(1,10,null),this._boxMesh=new Ne(new qn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Li||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pl(i,e,t){return new Ps(i,{minFilter:Yn,generateMipmaps:e,type:dn,colorSpace:_s,depthBuffer:t})}function mr(i,e,t){return new rt({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:fn,blending:Ts,depthTest:!1,depthWrite:!1})}function Uf(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ff(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yg=256,Of=256,Zg=512,yu=class{constructor(e){this._cubeMapGenerator=new Rl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Al(6/r),16),Yg),o=Math.min(2*a,Of),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Pl(a,!1,!1),n.texture.minFilter=Bt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Jg());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Li||e.mapping===ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Al(s),Of),Zg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Jg(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},vi={basic:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:bn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:bn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:bn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:bn([Ie.points,Ie.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:bn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:bn([Ie.common,Ie.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:bn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:bn([Ie.sprite,Ie.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:bn([Ie.common,Ie.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:bn([Ie.lights,Ie.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};vi.physical={uniforms:bn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var El={r:0,b:0,g:0},$g=new Et,id=new it;id.set(-1,0,0,0,1,0,0,0,1);function Kg(i,e,t,n,s,r){let a=new et(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,p=new WeakMap,g=null;function _(b){let y=b.isScene===!0?b.background:null;if(y&&y.isTexture){let m=y.mapping;(m===Li||m===ts||m===la||m===ca)&&b.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=x(b):y=e.get(y)}return y}function x(b){let y=b.background,m=p.get(b);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(b,m));let S=b.backgroundBlurriness;if(m.texture!==y||m.version!==y.pmremVersion||m.blurriness!==S){let C=y.image;if(!(C&&(y.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new yu(i)),m.renderTarget=g.fromTexture(y,S,m.renderTarget),m.texture!==y&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),y.addEventListener("dispose",m.onTextureDispose),m.texture=y),m.version=y.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function v(b){let y=!1,m=_(b);m===null?u(a,o):m&&m.isColor&&(u(m,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(b,y){let m=_(y);m&&m.isCubeTexture?(c===void 0&&(c=new Ne(new qn(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:Rs(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(y.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(id),c.material.toneMapped=xt.getTransfer(m.colorSpace)!==At,(h!==m||f!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,d=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ne(new Zt(2,2),new rt({name:"BackgroundMaterial",uniforms:Rs(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xt.getTransfer(m.colorSpace)!==At,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,d=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function u(b,y){b.getRGB(El,cu(i)),t.buffers.color.setClear(El.r,El.g,El.b,y,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),o=y,u(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,u(a,o)},render:v,addToRenderList:T,dispose:M}}function jg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,I,D,U,V){let q=!1,H=f(P,U,D,I);r!==H&&(r=H,c(r.object)),q=p(P,U,D,V),q&&g(P,U,D,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(P,I,D,U),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,I,D,U){let V=U.wireframe===!0,q=n[I.id];q===void 0&&(q={},n[I.id]=q);let H=P.isInstancedMesh===!0?P.id:0,j=q[H];j===void 0&&(j={},q[H]=j);let X=j[D.id];X===void 0&&(X={},j[D.id]=X);let ee=X[V];return ee===void 0&&(ee=d(l()),X[V]=ee),ee}function d(P){let I=[],D=[],U=[];for(let V=0;V<t;V++)I[V]=0,D[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:U,object:P,attributes:{},index:null}}function p(P,I,D,U){let V=r.attributes,q=I.attributes,H=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let Y=V[X],W=q[X];if(W===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(W=P.instanceColor)),Y===void 0||Y.attribute!==W||W&&Y.data!==W.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(P,I,D,U){let V={},q=I.attributes,H=0,j=D.getAttributes();for(let X in j)if(j[X].location>=0){let Y=q[X];Y===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));let W={};W.attribute=Y,Y&&Y.data&&(W.data=Y.data),V[X]=W,H++}r.attributes=V,r.attributesNum=H,r.index=U}function _(){let P=r.newAttributes;for(let I=0,D=P.length;I<D;I++)P[I]=0}function x(P){v(P,0)}function v(P,I){let D=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;D[P]=1,U[P]===0&&(i.enableVertexAttribArray(P),U[P]=1),V[P]!==I&&(i.vertexAttribDivisor(P,I),V[P]=I)}function T(){let P=r.newAttributes,I=r.enabledAttributes;for(let D=0,U=I.length;D<U;D++)I[D]!==P[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function u(P,I,D,U,V,q,H){H===!0?i.vertexAttribIPointer(P,I,D,V,q):i.vertexAttribPointer(P,I,D,U,V,q)}function M(P,I,D,U){_();let V=U.attributes,q=D.getAttributes(),H=I.defaultAttributeValues;for(let j in q){let X=q[j];if(X.location>=0){let ee=V[j];if(ee===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(ee=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(ee=P.instanceColor)),ee!==void 0){let Y=ee.normalized,W=ee.itemSize,ue=e.get(ee);if(ue===void 0)continue;let N=ue.buffer,ne=ue.type,te=ue.bytesPerElement,ce=ne===i.INT||ne===i.UNSIGNED_INT||ee.gpuType===Wo;if(ee.isInterleavedBufferAttribute){let fe=ee.data,Ee=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,st=ee.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let be=0;be<X.locationSize;be++)v(X.location+be,fe.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let be=0;be<X.locationSize;be++)x(X.location+be);i.bindBuffer(i.ARRAY_BUFFER,N);for(let be=0;be<X.locationSize;be++)u(X.location+be,W/X.locationSize,ne,Y,Ee*te,(st+W/X.locationSize*be)*te,ce)}else{if(ee.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)v(X.location+fe,ee.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let fe=0;fe<X.locationSize;fe++)x(X.location+fe);i.bindBuffer(i.ARRAY_BUFFER,N);for(let fe=0;fe<X.locationSize;fe++)u(X.location+fe,W/X.locationSize,ne,Y,W*te,W/X.locationSize*fe*te,ce)}}else if(H!==void 0){let Y=H[j];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(X.location,Y);break;case 3:i.vertexAttrib3fv(X.location,Y);break;case 4:i.vertexAttrib4fv(X.location,Y);break;default:i.vertexAttrib1fv(X.location,Y)}}}}T()}function b(){C();for(let P in n){let I=n[P];for(let D in I){let U=I[D];for(let V in U){let q=U[V];for(let H in q)h(q[H].object),delete q[H];delete U[V]}}delete n[P]}}function y(P){if(n[P.id]===void 0)return;let I=n[P.id];for(let D in I){let U=I[D];for(let V in U){let q=U[V];for(let H in q)h(q[H].object),delete q[H];delete U[V]}}delete n[P.id]}function m(P){for(let I in n){let D=n[I];for(let U in D){let V=D[U];if(V[P.id]===void 0)continue;let q=V[P.id];for(let H in q)h(q[H].object),delete q[H];delete V[P.id]}}}function S(P){for(let I in n){let D=n[I],U=P.isInstancedMesh===!0?P.id:0,V=D[U];if(V!==void 0){for(let q in V){let H=V[q];for(let j in H)h(H[j].object),delete H[j];delete V[q]}delete D[U],Object.keys(D).length===0&&delete n[I]}}}function C(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:x,disableUnusedAttributes:T}}function Qg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ex(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Rn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Cn&&m!==Dn&&!S&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:T,maxVaryings:u,maxFragmentUniforms:M,maxSamples:b,samples:y}}function tx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ni,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,_=f.clipIntersection,x=f.clipShadows,v=i.get(f);if(!s||g===null||g.length===0||r&&!x)r?h(null):c();else{let T=r?0:n,u=T*4,M=v.clippingState||null;l.value=M,M=h(g,d,u,p);for(let b=0;b!==u;++b)M[b]=t[b];v.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,p,g){let _=f!==null?f.length:0,x=null;if(_!==0){if(x=l.value,g!==!0||x===null){let v=p+_*4,T=d.matrixWorldInverse;o.getNormalMatrix(T),(x===null||x.length<v)&&(x=new Float32Array(v));for(let u=0,M=p;u!==_;++u,M+=4)a.copy(f[u]).applyMatrix4(T,o),a.normal.toArray(x,M),x[M+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}var Bf=256,nx=3,ix=20,sd=256,rd=16,sx=3,rx=new k,ax=new et,Il=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Rl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=rx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(ax));let x=new Qi(n,s,h);return x.position.copy(o),x.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bf,Al(e))}_fromTexture(e,t){e.mapping===Li||e.mapping===ts?this._setSize(e.image.length===0?Bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pl(e,!1,!1),n=Math.log2(e)-nx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ox(),this._integrationMaterial=lx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/rd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-sx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(sd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ox(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sd}u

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
	`)}function lx(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function cx(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ix}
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
	`)}function ux(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?a(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===la||p===ca)if(e.has(d)){let g=e.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Ps(g.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===la||p===ca,_=p===Li||p===ts;if(g||_){let x=t.get(d),v=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return n===null&&(n=new Il(i)),x=g?n.fromEquirectangular(d,x):n.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let T=d.image;return g&&T&&T.height>0||_&&T&&l(T)?(n===null&&(n=new Il(i)),x=g?n.fromEquirectangular(d):n.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",h),x.texture):null}}}return d}function o(d,p){return p===la?d.mapping=Li:p===ca&&(d.mapping=ts),d}function l(d){let p=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function fx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let x in _)e.update(_[x],i.ARRAY_BUFFER)}function f(g){let _=g.index,x=g.attributes.position,v=0;if(x===void 0)return;let T=_!==null?_.count:x.count-1,u=x.count>=65535?kr:zr,M=new u(Math.ceil(T/3)*6,1),b=M.array;if(_!==null){let m=_.array;v=_.version;for(let S=0,C=0;S<T;S+=3){let R=m[S+0],P=m[S+1],I=m[S+2];b[C++]=R,b[C++]=P,b[C++]=P,b[C++]=I,b[C++]=I,b[C++]=R}}else{v=x.version;for(let m=0,S=0;m<T;m+=3){let C=m+0,R=m+1,P=m+2;b[S++]=C,b[S++]=R,b[S++]=R,b[S++]=P,b[S++]=P,b[S++]=C}}M.version=v;let y=r.get(g);y&&e.remove(y),r.set(g,M)}function d(g){let _=r.get(g);if(_){let x=g.index;x!==null&&_.version<x.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function dx(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),t.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let _=0;for(let x=0;x<p;x++)_+=d[x];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function px(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mx(i,e,t){let n=new WeakMap,s=new It;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let C=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],T=o.morphAttributes.color||[],u=0;p===!0&&(u=1),g===!0&&(u=2),_===!0&&(u=3);let M=o.attributes.position.count*u,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let y=new Float32Array(M*b*4*f),m=new ys(y,M,b,f);m.type=Dn,m.needsUpdate=!0;let S=u*4;for(let R=0;R<f;R++){let P=x[R],I=v[R],D=T[R],U=M*b*4*R;for(let V=0;V<P.count;V++){let q=V*S;p===!0&&(s.fromBufferAttribute(P,V),y[U+q+0]=s.x,y[U+q+1]=s.y,y[U+q+2]=s.z,y[U+q+3]=0),g===!0&&(s.fromBufferAttribute(I,V),y[U+q+4]=s.x,y[U+q+5]=s.y,y[U+q+6]=s.z,y[U+q+7]=0),_===!0&&(s.fromBufferAttribute(D,V),y[U+q+8]=s.x,y[U+q+9]=s.y,y[U+q+10]=s.z,y[U+q+11]=D.itemSize===4?s.w:1)}}d={count:f,texture:m,size:new Me(M,b)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function gx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var xx={[kc]:"LINEAR_TONE_MAPPING",[Gc]:"REINHARD_TONE_MAPPING",[Vc]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[qc]:"AGX_TONE_MAPPING",[Xc]:"NEUTRAL_TONE_MAPPING",[Wc]:"CUSTOM_TONE_MAPPING"};function vx(i,e,t,n,s,r){let a=new rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ht;h.setAttribute("position",new wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new wt([0,2,0,0,2,0],2));let f=new Co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ne(h,f),p=new ji(-1,1,1,-1,0,1),g=null,_=null,x=!1,v,T=null,u=[],M=!1,b=performance.now();this.setSize=function(y,m){a.setSize(y,m),o!==null&&o.setSize(y,m),l!==null&&l.setSize(y,m);for(let S=0;S<u.length;S++){let C=u[S];C.setSize&&C.setSize(y,m)}},this.setEffects=function(y){u=y,M=u.length>0&&u[0].isRenderPass===!0;let m=a.width,S=a.height;u.length>0&&o===null&&(o=new rn(m,S,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(m,S,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&u.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ii(m,S),r===!0&&(c.format=gi,c.type=Cs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<u.length;R++){let P=u[R];P.setSize&&P.setSize(m,S),C&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(y,m){if(x||y.toneMapping===Xn&&u.length===0)return!1;if(T=m,m!==null){let S=m.width,C=m.height;(a.width!==S||a.height!==C)&&this.setSize(S,C)}return M===!1&&y.setRenderTarget(a),v=y.toneMapping,y.toneMapping=Xn,!0},this.hasRenderPass=function(){return M},this.end=function(y){y.toneMapping=v,x=!0;let m=performance.now(),S=(m-b)/1e3;b=m;let C=a,R=o;for(let P=0;P<u.length;P++){let I=u[P];I.enabled!==!1&&(I.render(y,R,C,S),I.needsSwap!==!1&&(C=R,R=R===o?l:o))}if(g!==y.outputColorSpace||_!==y.toneMapping){g=y.outputColorSpace,_=y.toneMapping,f.defines={},xt.getTransfer(g)===At&&(f.defines.SRGB_TRANSFER="");let P=xx[_];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,y.setRenderTarget(T),y.render(d,p),T=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var ad=new Mn,od=new Ii(1,1),ld=new qr(1),cd=new ys,ud=new xo,hd=new Hr,zf=[],kf=[],Gf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function gr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dl(i,e){let t=kf[e];t===void 0&&(t=new Int32Array(e),kf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _x(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function Sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),on(t,n)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),on(t,n)}}function Tx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),on(t,n)}}function Ax(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function Rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function Px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Nl(i){return i.version===0&&(i.compareFunction=ru,i.needsUpdate=!0),i}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Nl(od):r=ad,t.setTexture2D(e||r,s)}function Ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ud,s)}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Nl(ld):r=hd,t.setTextureCube(e||r,s)}function Ox(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cd,s)}function Bx(i){switch(i){case 5126:return _x;case 35664:return yx;case 35665:return Mx;case 35666:return bx;case 35674:return Sx;case 35675:return wx;case 35676:return Tx;case 5124:case 35670:return Ax;case 35667:case 35671:return Ex;case 35668:case 35672:return Cx;case 35669:case 35673:return Rx;case 5125:return Px;case 36294:return Ix;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Nx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}function zx(i,e){i.uniform1fv(this.addr,e)}function kx(i,e){let t=gr(e,this.size,2);i.uniform2fv(this.addr,t)}function Gx(i,e){let t=gr(e,this.size,3);i.uniform3fv(this.addr,t)}function Vx(i,e){let t=gr(e,this.size,4);i.uniform4fv(this.addr,t)}function Hx(i,e){let t=gr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Wx(i,e){let t=gr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qx(i,e){let t=gr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xx(i,e){i.uniform1iv(this.addr,e)}function Yx(i,e){i.uniform2iv(this.addr,e)}function Zx(i,e){i.uniform3iv(this.addr,e)}function Jx(i,e){i.uniform4iv(this.addr,e)}function $x(i,e){i.uniform1uiv(this.addr,e)}function Kx(i,e){i.uniform2uiv(this.addr,e)}function jx(i,e){i.uniform3uiv(this.addr,e)}function Qx(i,e){i.uniform4uiv(this.addr,e)}function ev(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Nl(od):a=ad;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function tv(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ud,r[a])}function nv(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Nl(ld):a=hd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function iv(i,e,t){let n=this.cache,s=e.length,r=Dl(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cd,r[a])}function sv(i){switch(i){case 5126:return zx;case 35664:return kx;case 35665:return Gx;case 35666:return Vx;case 35674:return Hx;case 35675:return Wx;case 35676:return qx;case 5124:case 35670:return Xx;case 35667:case 35671:return Yx;case 35668:case 35672:return Zx;case 35669:case 35673:return Jx;case 5125:return $x;case 36294:return Kx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return ev;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Bx(t.type)}},bu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sv(t.type)}},Su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},vu=/(\w+)(\])?(\[|\.)?/g;function Wf(i,e){i.seq.push(e),i.map[e.id]=e}function rv(i,e,t){let n=i.name,s=n.length;for(vu.lastIndex=0;;){let r=vu.exec(n),a=vu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wf(t,c===void 0?new Mu(o,i,e):new bu(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Su(o),Wf(t,f)),t=f}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);rv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var av=37297,ov=0;function lv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Xf=new it;function cv(i){xt._getMatrix(Xf,xt.workingColorSpace,i);let e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Ur:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+lv(i.getShaderSource(e),o)}else return r}function uv(i,e){let t=cv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[kc]:"Linear",[Gc]:"Reinhard",[Vc]:"Cineon",[Hc]:"ACESFilmic",[qc]:"AgX",[Xc]:"Neutral",[Wc]:"Custom"};function fv(i,e){let t=hv[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cl=new k;function dv(){xt.getLuminanceCoefficients(Cl);let i=Cl.x.toFixed(4),e=Cl.y.toFixed(4),t=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function mv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xa(i){return i!==""}function Zf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wu(i){return i.replace(xv,vv)}function vv(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wu(t)}var _v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(_v,yv)}function yv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Mv={[oa]:"SHADOWMAP_TYPE_PCF",[hr]:"SHADOWMAP_TYPE_VSM"};function bv(i){return Mv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[ts]:"ENVMAP_MODE_REFRACTION"};function wv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tv={[zc]:"ENVMAP_BLENDING_MULTIPLY",[hf]:"ENVMAP_BLENDING_MIX",[ff]:"ENVMAP_BLENDING_ADD"};function Av(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tv[i.combine]||"ENVMAP_BLENDING_NONE"}function Ev(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=bv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wv(t),f=Av(t),d=pv(t),p=mv(r),g=s.createProgram(),_,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(xa).join(`
`),x.length>0&&(x+=`
`)):(_=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),x=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?ut.tonemapping_pars_fragment:"",t.toneMapping!==Xn?fv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,uv("linearToOutputTexel",t.outputColorSpace),dv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=wu(a),a=Zf(a,t),a=Jf(a,t),o=wu(o),o=Zf(o,t),o=Jf(o,t),a=$f(a),o=$f(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",t.glslVersion===vt?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let T=v+_+a,u=v+x+o,M=qf(s,s.VERTEX_SHADER,T),b=qf(s,s.FRAGMENT_SHADER,u);s.attachShader(g,M),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function y(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(b)||"",U=P.trim(),V=I.trim(),q=D.trim(),H=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,b);else{let X=Yf(s,M,"vertex"),ee=Yf(s,b,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+X+`
`+ee)}else U!==""?Je("WebGLProgram: Program Info Log:",U):(V===""||q==="")&&(j=!1);j&&(R.diagnostics={runnable:H,programLog:U,vertexShader:{log:V,prefix:_},fragmentShader:{log:q,prefix:x}})}s.deleteShader(M),s.deleteShader(b),m=new pr(s,g),S=gv(s,g)}let m;this.getUniforms=function(){return m===void 0&&y(this),m};let S;this.getAttributes=function(){return S===void 0&&y(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,av)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ov++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var Cv=0,Tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Au(e),t.set(e,n)),n}},Au=class{constructor(e){this.id=Cv++,this.code=e,this.usedTimes=0}};function Rv(i){return i===ns||i===pa||i===ma}function Pv(i,e,t,n,s,r){let a=new Or,o=new Tu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,S,C,R,P,I){let D=R.fog,U=P.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=e.get(m.envMap||V,q),j=d[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&Je("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let ee=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Y=ee!==void 0?ee.length:0,W=0;U.morphAttributes.position!==void 0&&(W=1),U.morphAttributes.normal!==void 0&&(W=2),U.morphAttributes.color!==void 0&&(W=3);let ue,N,ne,te;if(j){let Pe=vi[j];ue=Pe.vertexShader,N=Pe.fragmentShader}else{ue=m.vertexShader,N=m.fragmentShader;let Pe=o.getVertexShaderStage(m),ct=o.getFragmentShaderStage(m);o.update(m,Pe,ct),ne=Pe.id,te=ct.id}let ce=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ee=P.isInstancedMesh===!0,st=P.isBatchedMesh===!0,be=!!m.map,Ye=!!m.matcap,z=!!H,K=z&&H.isPMREMTexture===!0,ie=!!m.aoMap,oe=!!m.lightMap,xe=!!m.bumpMap&&m.wireframe===!1,ge=!!m.normalMap,Ge=!!m.displacementMap,De=!!m.emissiveMap,Fe=!!m.metalnessMap,Oe=!!m.roughnessMap,mt=m.anisotropy>0,O=m.clearcoat>0,Kt=m.diffuseRoughness>0,dt=m.dispersion>0,Rt=m.retroreflectivity>0,_e=m.iridescence>0,Xt=m.sheen>0,$e=m.transmission>0,tt=mt&&!!m.anisotropyMap,L=O&&!!m.clearcoatMap,A=O&&!!m.clearcoatNormalMap,Z=O&&!!m.clearcoatRoughnessMap,de=Kt&&!!m.diffuseRoughnessMap,le=_e&&!!m.iridescenceMap,ye=_e&&!!m.iridescenceThicknessMap,we=Xt&&!!m.sheenColorMap,re=Xt&&!!m.sheenRoughnessMap,ae=!!m.specularMap,Se=!!m.specularColorMap,Ue=!!m.specularIntensityMap,F=$e&&!!m.transmissionMap,se=$e&&!!m.thicknessMap,pe=!!m.gradientMap,ve=!!m.alphaMap,Ce=m.alphaTest>0,Re=!!m.alphaHash,je=!!m.extensions,me=Xn;m.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(me=i.toneMapping);let ot=K?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,qe={shaderID:j,shaderType:m.type,shaderName:m.name,vertexShader:ue,fragmentShader:N,defines:m.defines,customVertexShaderID:ne,customFragmentShaderID:te,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:st,batchingColor:st&&P._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&P.instanceColor!==null,instancingMorph:Ee&&P.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:be,matcap:Ye,envMap:z,envMapMode:z&&H.mapping,envMapPMREM:K,envMapMaxLod:K?ot.length-1:null,envMapSize:K?ot[0].width:null,aoMap:ie,lightMap:oe,bumpMap:xe,normalMap:ge,displacementMap:Ge,emissiveMap:De,normalMapObjectSpace:ge&&m.normalMapType===mf,normalMapTangentSpace:ge&&m.normalMapType===nu,packedNormalMap:ge&&m.normalMapType===nu&&Rv(m.normalMap.format),metalnessMap:Fe,roughnessMap:Oe,anisotropy:mt,anisotropyMap:tt,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:Z,diffuseRoughness:Kt,diffuseRoughnessMap:de,dispersion:dt,retroreflection:Rt,iridescence:_e,iridescenceMap:le,iridescenceThicknessMap:ye,sheen:Xt,sheenColorMap:we,sheenRoughnessMap:re,specularMap:ae,specularColorMap:Se,specularIntensityMap:Ue,transmission:$e,transmissionMap:F,thicknessMap:se,gradientMap:pe,opaque:m.transparent===!1&&m.blending===es&&m.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ce,alphaHash:Re,combine:m.combine,mapUv:be&&p(m.map.channel),aoMapUv:ie&&p(m.aoMap.channel),lightMapUv:oe&&p(m.lightMap.channel),bumpMapUv:xe&&p(m.bumpMap.channel),normalMapUv:ge&&p(m.normalMap.channel),displacementMapUv:Ge&&p(m.displacementMap.channel),emissiveMapUv:De&&p(m.emissiveMap.channel),metalnessMapUv:Fe&&p(m.metalnessMap.channel),roughnessMapUv:Oe&&p(m.roughnessMap.channel),anisotropyMapUv:tt&&p(m.anisotropyMap.channel),clearcoatMapUv:L&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:le&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:re&&p(m.sheenRoughnessMap.channel),specularMapUv:ae&&p(m.specularMap.channel),specularColorMapUv:Se&&p(m.specularColorMap.channel),specularIntensityMapUv:Ue&&p(m.specularIntensityMap.channel),transmissionMapUv:F&&p(m.transmissionMap.channel),thicknessMapUv:se&&p(m.thicknessMap.channel),alphaMapUv:ve&&p(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ge||mt),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(be||ve),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&ge===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:W,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:be&&m.map.isVideoTexture===!0&&xt.getTransfer(m.map.colorSpace)===At,decodeVideoTextureEmissive:De&&m.emissiveMap.isVideoTexture===!0&&xt.getTransfer(m.emissiveMap.colorSpace)===At,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ct,flipSided:m.side===fn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:je&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&m.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function _(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)S.push(C),S.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(x(S,m),v(S,m)),S.push(m.customProgramCacheKey),S.join()}function x(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function v(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function T(m){let S=d[m.type],C;if(S){let R=vi[S];C=Lf.clone(R.uniforms)}else C=m.uniforms;return C}function u(m,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new Ev(i,S,m,s),c.push(C),h.set(S,C)),C}function M(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function b(m){o.remove(m)}function y(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:T,acquireProgram:u,releaseProgram:M,releaseShaderCache:b,programs:c,dispose:y}}function Iv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Lv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,g,_,x,v){let T=i[e];return T===void 0?(T={id:d.id,object:d,geometry:p,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:x,group:v},i[e]=T):(T.id=d.id,T.object=d,T.geometry=p,T.material=g,T.materialVariant=a(d),T.groupOrder=_,T.renderOrder=d.renderOrder,T.z=x,T.group=v),e++,T}function l(d,p,g,_,x,v,T){T.reversedDepth===!0&&(x=-x);let u=o(d,p,g,_,x,v);g.transmission>0?n.push(u):g.transparent===!0?s.push(u):t.push(u)}function c(d,p,g,_,x,v){let T=o(d,p,g,_,x,v);g.transmission>0?n.unshift(T):g.transparent===!0?s.unshift(T):t.unshift(T)}function h(d,p){t.length>1&&t.sort(d||Lv),n.length>1&&n.sort(p||jf),s.length>1&&s.sort(p||jf)}function f(){for(let d=e,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Dv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Qf,i.set(n,[a])):s>=r.length?(a=new Qf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new et};break;case"SpotLight":t={position:new k,direction:new k,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Uv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fv=0;function Ov(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bv(i){let e=new Nv,t=Uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new Et,a=new Et;function o(c){let h=0,f=0,d=0,p=0,g=0,_=0,x=0,v=0,T=0,u=0,M=0,b=0,y=0,m=0,S=0,C=0;c.sort(Ov);for(let P=0,I=c.length;P<I;P++){let D=c[P],U=D.color,V=D.intensity,q=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ns?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=U.r*V,f+=U.g*V,d+=U.b*V;else if(D.isSunLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,ee=t.get(D);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=H;let Y=X.getViewportCount();for(let W=0;W<Y;W++)n.sunShadowMatrix[_+W]=X.getMatrix(W),n.sunShadowCascade[_+W]=X._cascadeData[W];_+=Y,g++}n.sun[p]=j,p++}else if(D.isDirectionalLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,ee=t.get(D);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,n.directionalShadow[x]=ee,n.directionalShadowMap[x]=H,n.directionalShadowMatrix[x]=D.shadow.matrix,b++}n.directional[x]=j,x++}else if(D.isSpotLight){let j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(U).multiplyScalar(V),j.distance=q,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[T]=j;let X=D.shadow;if(D.map&&(n.spotLightMap[S]=D.map,S++,X.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[T]=X.matrix,D.castShadow){let ee=t.get(D);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,n.spotShadow[T]=ee,n.spotShadowMap[T]=H,m++}T++}else if(D.isRectAreaLight){let j=e.get(D);j.color.copy(U).multiplyScalar(V),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[u]=j,u++}else if(D.isPointLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let X=D.shadow,ee=t.get(D);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,ee.shadowCameraNear=X.camera.near,ee.shadowCameraFar=X.camera.far,n.pointShadow[v]=ee,n.pointShadowMap[v]=H,n.pointShadowMatrix[v]=D.shadow.matrix,y++}n.point[v]=j,v++}else if(D.isHemisphereLight){let j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(V),j.groundColor.copy(D.groundColor).multiplyScalar(V),n.hemi[M]=j,M++}}u>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let R=n.hash;(R.sunLength!==p||R.directionalLength!==x||R.pointLength!==v||R.spotLength!==T||R.rectAreaLength!==u||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==b||R.numPointShadows!==y||R.numSpotShadows!==m||R.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=x,n.spot.length=T,n.rectArea.length=u,n.point.length=v,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,R.sunLength=p,R.directionalLength=x,R.pointLength=v,R.spotLength=T,R.rectAreaLength=u,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=b,R.numPointShadows=y,R.numSpotShadows=m,R.numSpotMaps=S,n.version=Fv++)}function l(c,h){let f=0,d=0,p=0,g=0,_=0,x=0,v=h.matrixWorldInverse;for(let T=0,u=c.length;T<u;T++){let M=c[T];if(M.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(v),f++}else if(M.isDirectionalLight){let b=n.directional[d];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(v),d++}else if(M.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(v),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(v),g++}else if(M.isRectAreaLight){let b=n.rectArea[_];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(v),a.identity(),r.copy(M.matrixWorld),r.premultiply(v),a.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(v),p++}else if(M.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(v),x++}}}return{setup:o,setupView:l,state:n}}function ed(i){let e=new Bv(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ed(i),e.set(s,[o])):r>=a.length?(o=new ed(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var kv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`,Vv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Hv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],td=new Et,ga=new k,_u=new k;function Wv(i,e,t){let n=new bs,s=new Me,r=new Me,a=new It,o=new Ro,l=new Po,c={},h=t.maxTextureSize,f={[ri]:fn,[fn]:ri,[Ct]:Ct},d=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:kv,fragmentShader:Gv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ne(g,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oa;let v=this.type;this.render=function(y,m,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||y.length===0)return;this.type===qh&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=oa);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ts),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=v!==this.type;D&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=y.length;U<V;U++){let q=y[U],H=q.shadow;if(H===void 0){Je("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();s.multiply(j),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===hr){if(q.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new rn(s.x,s.y,{format:ns,type:dn,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new Ii(s.x,s.y,Dn),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=di,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt}else q.isPointLight?(H.map=new Ps(s.x),H.map.depthTexture=new qr(s.x,ai)):(H.map=new rn(s.x,s.y),H.map.depthTexture=new Ii(s.x,s.y,ai)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=di,this.type===oa?(H.map.depthTexture.compareFunction=X?su:iu,H.map.depthTexture.minFilter=Bt,H.map.depthTexture.magFilter=Bt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,S);let Y=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let W=0;W<ee;W++){let ue=H.getCamera(W);if(q.isPointLight){let N=H.camera,ne=H.matrix,te=q.distance||N.far;te!==N.far&&(N.far=te,N.updateProjectionMatrix()),ga.setFromMatrixPosition(q.matrixWorld),N.position.copy(ga),_u.copy(N.position),_u.add(Vv[W]),N.up.copy(Hv[W]),N.lookAt(_u),N.updateMatrixWorld(),ne.makeTranslation(-ga.x,-ga.y,-ga.z),td.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),H._frustum.setFromProjectionMatrix(td,N.coordinateSystem,N.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,W),i.clear();else{W===0&&(i.setRenderTarget(H.map),i.clear());let N=H.getViewport(W);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),I.viewport(a)}n=H.getFrustum(W),M(m,S,ue,q,Y,this.type)}H.isPointLightShadow!==!0&&this.type===hr&&T(H,S),H.needsUpdate=!1}v=this.type,x.needsUpdate=!1,i.setRenderTarget(C,R,P)};function T(y,m){let S=e.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null?y.mapPass=new rn(s.x,s.y,{format:ns,type:dn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(m,null,S,d,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value.set(y.map.width,y.map.height),p.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(m,null,S,p,_,null)}function u(y,m,S,C){let R=null,P=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)R=P;else if(R=S.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let I=R.uuid,D=m.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let V=U[D];V===void 0&&(V=R.clone(),U[D]=V,m.addEventListener("dispose",b)),R=V}if(R.visible=m.visible,R.wireframe=m.wireframe,C===hr?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:f[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=i.properties.get(R);I.light=S}return R}function M(y,m,S,C,R,P){if(y.visible===!1)return;if(y.layers.test(R)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&P===hr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let U=e.update(y),V=y.material;if(Array.isArray(V)){let q=U.groups;for(let H=0,j=q.length;H<j;H++){let X=q[H],ee=V[X.materialIndex];if(ee&&ee.visible){let Y=u(y,ee,C,P);y.onBeforeShadow(i,y,m,S,U,Y,X),i.renderBufferDirect(S,null,U,Y,y,X),y.onAfterShadow(i,y,m,S,U,Y,X)}}}else if(V.visible){let q=u(y,V,C,P);y.onBeforeShadow(i,y,m,S,U,q,null),i.renderBufferDirect(S,null,U,q,y,null),y.onAfterShadow(i,y,m,S,U,q,null)}}let D=y.children;for(let U=0,V=D.length;U<V;U++)M(D[U],m,S,C,R,P)}function b(y){y.target.removeEventListener("dispose",b);for(let S in c){let C=c[S],R=y.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function qv(i,e){function t(){let F=!1,se=new It,pe=null,ve=new It(0,0,0,0);return{setMask:function(Ce){pe!==Ce&&!F&&(i.colorMask(Ce,Ce,Ce,Ce),pe=Ce)},setLocked:function(Ce){F=Ce},setClear:function(Ce,Re,je,me,ot){ot===!0&&(Ce*=me,Re*=me,je*=me),se.set(Ce,Re,je,me),ve.equals(se)===!1&&(i.clearColor(Ce,Re,je,me),ve.copy(se))},reset:function(){F=!1,pe=null,ve.set(-1,0,0,0)}}}function n(){let F=!1,se=!1,pe=null,ve=null,Ce=null;return{setReversed:function(Re){if(se!==Re){let je=e.get("EXT_clip_control");Re?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),se=Re;let me=Ce;Ce=null,this.setClear(me)}},getReversed:function(){return se},setTest:function(Re){Re?fe(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(Re){pe!==Re&&!F&&(i.depthMask(Re),pe=Re)},setFunc:function(Re){if(se&&(Re=Af[Re]),ve!==Re){switch(Re){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=Re}},setLocked:function(Re){F=Re},setClear:function(Re){Ce!==Re&&(Ce=Re,se&&(Re=1-Re),i.clearDepth(Re))},reset:function(){F=!1,pe=null,ve=null,Ce=null,se=!1}}}function s(){let F=!1,se=null,pe=null,ve=null,Ce=null,Re=null,je=null,me=null,ot=null;return{setTest:function(qe){F||(qe?fe(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(qe){se!==qe&&!F&&(i.stencilMask(qe),se=qe)},setFunc:function(qe,Pe,ct){(pe!==qe||ve!==Pe||Ce!==ct)&&(i.stencilFunc(qe,Pe,ct),pe=qe,ve=Pe,Ce=ct)},setOp:function(qe,Pe,ct){(Re!==qe||je!==Pe||me!==ct)&&(i.stencilOp(qe,Pe,ct),Re=qe,je=Pe,me=ct)},setLocked:function(qe){F=qe},setClear:function(qe){ot!==qe&&(i.clearStencil(qe),ot=qe)},reset:function(){F=!1,se=null,pe=null,ve=null,Ce=null,Re=null,je=null,me=null,ot=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},p=new WeakMap,g=[],_=null,x=!1,v=null,T=null,u=null,M=null,b=null,y=null,m=null,S=new et(0,0,0),C=0,R=!1,P=null,I=null,D=null,U=null,V=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=j>=1):X.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=j>=2);let ee=null,Y={},W=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),N=new It().fromArray(W),ne=new It().fromArray(ue);function te(F,se,pe,ve){let Ce=new Uint8Array(4),Re=i.createTexture();i.bindTexture(F,Re),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<pe;je++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(se+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Re}let ce={};ce[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(Qs),ge(!1),Ge(Nc),fe(i.CULL_FACE),oe(Ts);function fe(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ee(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function st(F,se){return F===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===se&&d[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),d[i.DRAW_FRAMEBUFFER]=se,d[i.READ_FRAMEBUFFER]=se,!0):d[F]===se?!1:(i.bindFramebuffer(F,se),d[F]=se,!0)}function be(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),d[F]||null}function Ye(F,se){let pe=g,ve=!1;if(F){pe=p.get(se),pe===void 0&&(pe=[],p.set(se,pe));let Ce=F.textures;if(pe.length!==Ce.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,je=Ce.length;Re<je;Re++)pe[Re]=i.COLOR_ATTACHMENT0+Re;pe.length=Ce.length,ve=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,ve=!0);ve&&i.drawBuffers(pe)}function z(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let K={[Es]:i.FUNC_ADD,[Yh]:i.FUNC_SUBTRACT,[Zh]:i.FUNC_REVERSE_SUBTRACT};K[Jh]=i.MIN,K[$h]=i.MAX;let ie={[Kh]:i.ZERO,[jh]:i.ONE,[Qh]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[af]:i.SRC_ALPHA_SATURATE,[sf]:i.DST_COLOR,[tf]:i.DST_ALPHA,[ef]:i.ONE_MINUS_SRC_COLOR,[Bc]:i.ONE_MINUS_SRC_ALPHA,[rf]:i.ONE_MINUS_DST_COLOR,[nf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[lf]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(F,se,pe,ve,Ce,Re,je,me,ot,qe){if(F===Ts){x===!0&&(Ee(i.BLEND),x=!1);return}if(x===!1&&(fe(i.BLEND),x=!0),F!==Xh){if(F!==v||qe!==R){if((T!==Es||b!==Es)&&(i.blendEquation(i.FUNC_ADD),T=Es,b=Es),qe)switch(F){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFunc(i.ONE,i.ONE);break;case Uc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",F);break}else switch(F){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Uc:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fc:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",F);break}u=null,M=null,y=null,m=null,S.set(0,0,0),C=0,v=F,R=qe}return}Ce=Ce||se,Re=Re||pe,je=je||ve,(se!==T||Ce!==b)&&(i.blendEquationSeparate(K[se],K[Ce]),T=se,b=Ce),(pe!==u||ve!==M||Re!==y||je!==m)&&(i.blendFuncSeparate(ie[pe],ie[ve],ie[Re],ie[je]),u=pe,M=ve,y=Re,m=je),(me.equals(S)===!1||ot!==C)&&(i.blendColor(me.r,me.g,me.b,ot),S.copy(me),C=ot),v=F,R=!1}function xe(F,se){F.side===Ct?Ee(i.CULL_FACE):fe(i.CULL_FACE);let pe=F.side===fn;se&&(pe=!pe),ge(pe),F.blending===es&&F.transparent===!1?oe(Ts):oe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ve=F.stencilWrite;o.setTest(ve),ve&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Fe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(F){P!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),P=F)}function Ge(F){F!==Hh?(fe(i.CULL_FACE),F!==I&&(F===Nc?i.cullFace(i.BACK):F===Wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),I=F}function De(F){F!==D&&(H&&i.lineWidth(F),D=F)}function Fe(F,se,pe){F?(fe(i.POLYGON_OFFSET_FILL),(U!==se||V!==pe)&&(U=se,V=pe,a.getReversed()&&(se=-se,pe=-pe),i.polygonOffset(se,pe))):Ee(i.POLYGON_OFFSET_FILL)}function Oe(F){F?fe(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function mt(F){F===void 0&&(F=i.TEXTURE0+q-1),ee!==F&&(i.activeTexture(F),ee=F)}function O(F,se,pe){pe===void 0&&(ee===null?pe=i.TEXTURE0+q-1:pe=ee);let ve=Y[pe];ve===void 0&&(ve={type:void 0,texture:void 0},Y[pe]=ve),(ve.type!==F||ve.texture!==se)&&(ee!==pe&&(i.activeTexture(pe),ee=pe),i.bindTexture(F,se||ce[F]),ve.type=F,ve.texture=se)}function Kt(){let F=Y[ee];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Rt(){try{i.compressedTexImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function _e(){try{i.texSubImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Xt(){try{i.texSubImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function $e(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function L(){try{i.texStorage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function A(){try{i.texStorage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Z(){try{i.texImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function de(){try{i.texImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function le(F){return f[F]!==void 0?f[F]:i.getParameter(F)}function ye(F,se){f[F]!==se&&(i.pixelStorei(F,se),f[F]=se)}function we(F){N.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),N.copy(F))}function re(F){ne.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ne.copy(F))}function ae(F,se){let pe=c.get(se);pe===void 0&&(pe=new WeakMap,c.set(se,pe));let ve=pe.get(F);ve===void 0&&(ve=i.getUniformBlockIndex(se,F.name),i.uniformBlockBinding(se,ve,ve),pe.set(F,ve))}function Se(F,se,pe){let Ce=c.get(se).get(F);l[Ce]!==pe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,pe),l[Ce]=pe)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ee=null,Y={},d={},l={},p=new WeakMap,g=[],_=null,x=!1,v=null,T=null,u=null,M=null,b=null,y=null,m=null,S=new et(0,0,0),C=0,R=!1,P=null,I=null,D=null,U=null,V=null,N.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ee,bindFramebuffer:st,getBoundFramebuffer:be,drawBuffers:Ye,useProgram:z,setBlending:oe,setMaterial:xe,setFlipSided:ge,setCullFace:Ge,setLineWidth:De,setPolygonOffset:Fe,setScissorTest:Oe,activeTexture:mt,bindTexture:O,unbindTexture:Kt,compressedTexImage2D:dt,compressedTexImage3D:Rt,texImage2D:Z,texImage3D:de,pixelStorei:ye,getParameter:le,updateUBOMapping:ae,uniformBlockBinding:Se,texStorage2D:L,texStorage3D:A,texSubImage2D:_e,texSubImage3D:Xt,compressedTexSubImage2D:$e,compressedTexSubImage3D:tt,scissor:we,viewport:re,reset:Ue}}function Xv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,f=new Set,d,p=new WeakMap,g=new Set,_=new FinalizationRegistry(L=>g.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,A){return x?new OffscreenCanvas(L,A):tr("canvas")}function T(L,A,Z){let de=1,le=tt(L);if((le.width>Z||le.height>Z)&&(de=Z/Math.max(le.width,le.height)),de<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ye=Math.floor(de*le.width),we=Math.floor(de*le.height);d===void 0&&(d=v(ye,we));let re=A?v(ye,we):d;return re.width=ye,re.height=we,re.getContext("2d").drawImage(L,0,0,ye,we),Je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ye+"x"+we+")."),re}else return"data"in L&&Je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function u(L){return L.type===Dn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){i.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,A,Z,de,le,ye=!1){if(L!==null){if(i[L]!==void 0)return i[L];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let we;de&&(we=e.get("EXT_texture_norm16"),we||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=A;if(A===i.RED&&(Z===i.FLOAT&&(re=i.R32F),Z===i.HALF_FLOAT&&(re=i.R16F),Z===i.UNSIGNED_BYTE&&(re=i.R8),Z===i.UNSIGNED_SHORT&&we&&(re=we.R16_EXT),Z===i.SHORT&&we&&(re=we.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.R8UI),Z===i.UNSIGNED_SHORT&&(re=i.R16UI),Z===i.UNSIGNED_INT&&(re=i.R32UI),Z===i.BYTE&&(re=i.R8I),Z===i.SHORT&&(re=i.R16I),Z===i.INT&&(re=i.R32I)),A===i.RG&&(Z===i.FLOAT&&(re=i.RG32F),Z===i.HALF_FLOAT&&(re=i.RG16F),Z===i.UNSIGNED_BYTE&&(re=i.RG8),Z===i.UNSIGNED_SHORT&&we&&(re=we.RG16_EXT),Z===i.SHORT&&we&&(re=we.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RG8UI),Z===i.UNSIGNED_SHORT&&(re=i.RG16UI),Z===i.UNSIGNED_INT&&(re=i.RG32UI),Z===i.BYTE&&(re=i.RG8I),Z===i.SHORT&&(re=i.RG16I),Z===i.INT&&(re=i.RG32I)),A===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGB16UI),Z===i.UNSIGNED_INT&&(re=i.RGB32UI),Z===i.BYTE&&(re=i.RGB8I),Z===i.SHORT&&(re=i.RGB16I),Z===i.INT&&(re=i.RGB32I)),A===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),Z===i.UNSIGNED_INT&&(re=i.RGBA32UI),Z===i.BYTE&&(re=i.RGBA8I),Z===i.SHORT&&(re=i.RGBA16I),Z===i.INT&&(re=i.RGBA32I)),A===i.RGB&&(Z===i.UNSIGNED_SHORT&&we&&(re=we.RGB16_EXT),Z===i.SHORT&&we&&(re=we.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),A===i.RGBA){let ae=ye?Ur:xt.getTransfer(le);Z===i.FLOAT&&(re=i.RGBA32F),Z===i.HALF_FLOAT&&(re=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(re=ae===At?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&we&&(re=we.RGBA16_EXT),Z===i.SHORT&&we&&(re=we.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function m(L,A){let Z;return L?A===null||A===ai||A===Cs?Z=i.DEPTH24_STENCIL8:A===Dn?Z=i.DEPTH32F_STENCIL8:A===fr&&(Z=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ai||A===Cs?Z=i.DEPTH_COMPONENT24:A===Dn?Z=i.DEPTH_COMPONENT32F:A===fr&&(Z=i.DEPTH_COMPONENT16),Z}function S(L,A){return u(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vt&&L.minFilter!==Bt?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function C(L){let A=new WeakRef(L);n.get(L).__ref=A,g.add(A),_.register(L,A,A)}function R(L){let A=n.get(L).__ref;A!==void 0&&(g.delete(A),_.unregister(A))}function P(L){D(L.target)}function I(L){U(L.target)}function D(L){L.removeEventListener("dispose",P),R(L),q(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function U(L){L.removeEventListener("dispose",I),R(L),j(L)}function V(){for(let L of g){let A=L.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):D(A))}g.clear(),f.clear()}function q(L){let A=n.get(L);if(A.__webglInit===void 0)return;let Z=L.source,de=p.get(Z);if(de){let le=de[A.__cacheKey];le.usedTimes--,le.usedTimes===0&&H(L),Object.keys(de).length===0&&p.delete(Z)}n.remove(L)}function H(L){let A=n.get(L);i.deleteTexture(A.__webglTexture);let Z=L.source,de=p.get(Z);delete de[A.__cacheKey],a.memory.textures--}function j(L){let A=n.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&D(Z),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(A.__webglFramebuffer[le]))for(let ye=0;ye<A.__webglFramebuffer[le].length;ye++)i.deleteFramebuffer(A.__webglFramebuffer[le][ye]);else i.deleteFramebuffer(A.__webglFramebuffer[le]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[le])}else{if(Array.isArray(A.__webglFramebuffer))for(let le=0;le<A.__webglFramebuffer.length;le++)i.deleteFramebuffer(A.__webglFramebuffer[le]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let le=0;le<A.__webglColorRenderbuffer.length;le++)A.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[le]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let de=L.textures;for(let le=0,ye=de.length;le<ye;le++){let we=n.get(de[le]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(de[le])}n.remove(L)}let X=0;function ee(){X=0}function Y(){return X}function W(L){X=L}function ue(){let L=X;return L>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,L}function N(L){let A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ne(L,A){let Z=n.get(L);if(L.isVideoTexture&&Xt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let de=L.image;if(de===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(Z,L,A);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+A)}function te(L,A){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){oe(Z,L,A);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+A)}function ce(L,A){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){oe(Z,L,A);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+A)}function fe(L,A){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){xe(Z,L,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+A)}let Ee={[er]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},st={[Vt]:i.NEAREST,[Ho]:i.NEAREST_MIPMAP_NEAREST,[Zc]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[df]:i.LINEAR_MIPMAP_NEAREST,[Yn]:i.LINEAR_MIPMAP_LINEAR},be={[xf]:i.NEVER,[ru]:i.ALWAYS,[vf]:i.LESS,[iu]:i.LEQUAL,[_f]:i.EQUAL,[su]:i.GEQUAL,[yf]:i.GREATER,[Mf]:i.NOTEQUAL};function Ye(L,A){let Z=A.magFilter,de=A.minFilter;if(A.type===Dn&&A.format!==di&&A.format!==gi&&e.has("OES_texture_float_linear")===!1&&((Z!==Vt||de!==Vt&&de!==Ho)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Vt,de=de!==Vt&&de!==Bt&&A.mipmaps.length>0?Ho:Vt),i.texParameteri(L,i.TEXTURE_WRAP_S,Ee[A.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ee[A.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ee[A.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,st[Z]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,st[de]),A.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,be[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Vt||A.minFilter!==Zc&&A.minFilter!==Yn||A.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function z(L,A){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",P),C(A));let de=A.source,le=p.get(de);le===void 0&&(le={},p.set(de,le));let ye=N(A);if(ye!==L.__cacheKey){le[ye]===void 0&&(le[ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),le[ye].usedTimes++;let we=le[L.__cacheKey];we!==void 0&&(le[L.__cacheKey].usedTimes--,we.usedTimes===0&&H(A)),L.__cacheKey=ye,L.__webglTexture=le[ye].texture}return Z}function K(L,A,Z){return Math.floor(Math.floor(L/Z)/A)}function ie(L,A,Z,de){let ye=L.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Z,de,A.data);else{ye.sort((Ue,F)=>Ue.start-F.start);let we=0;for(let Ue=1;Ue<ye.length;Ue++){let F=ye[we],se=ye[Ue],pe=F.start+F.count,ve=K(se.start,A.width,4),Ce=K(F.start,A.width,4);se.start<=pe+1&&ve===Ce&&K(se.start+se.count-1,A.width,4)===ve?F.count=Math.max(F.count,se.start+se.count-F.start):(++we,ye[we]=se)}ye.length=we+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ue=0,F=ye.length;Ue<F;Ue++){let se=ye[Ue],pe=Math.floor(se.start/4),ve=Math.ceil(se.count/4),Ce=pe%A.width,Re=Math.floor(pe/A.width),je=ve,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Re,je,me,Z,de,A.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function oe(L,A,Z){let de=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(de=i.TEXTURE_3D);let le=z(L,A),ye=A.source;t.bindTexture(de,L.__webglTexture,i.TEXTURE0+Z);let we=n.get(ye);if(ye.version!==we.__version||le===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let me=xt.getPrimaries(xt.workingColorSpace),ot=A.colorSpace===Di?null:xt.getPrimaries(A.colorSpace),qe=A.colorSpace===Di||me===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ae=T(A.image,!1,s.maxTextureSize);ae=$e(A,ae);let Se=r.convert(A.format,A.colorSpace),Ue=r.convert(A.type),F=y(A.internalFormat,Se,Ue,A.normalized,A.colorSpace,A.isVideoTexture);Ye(de,A);let se,pe=A.mipmaps,ve=A.isVideoTexture!==!0,Ce=we.__version===void 0||le===!0,Re=ye.dataReady,je=S(A,ae);if(A.isDepthTexture)F=m(A.format===gi,A.type),Ce&&(ve?t.texStorage2D(i.TEXTURE_2D,1,F,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,F,ae.width,ae.height,0,Se,Ue,null));else if(A.isDataTexture)if(pe.length>0){ve&&Ce&&t.texStorage2D(i.TEXTURE_2D,je,F,pe[0].width,pe[0].height);for(let me=0,ot=pe.length;me<ot;me++)se=pe[me],ve?Re&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,Se,Ue,se.data):t.texImage2D(i.TEXTURE_2D,me,F,se.width,se.height,0,Se,Ue,se.data);A.generateMipmaps=!1}else ve?(Ce&&t.texStorage2D(i.TEXTURE_2D,je,F,ae.width,ae.height),Re&&ie(A,ae,Se,Ue)):t.texImage2D(i.TEXTURE_2D,0,F,ae.width,ae.height,0,Se,Ue,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ve&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,F,pe[0].width,pe[0].height,ae.depth);for(let me=0,ot=pe.length;me<ot;me++)if(se=pe[me],A.format!==Rn)if(Se!==null)if(ve){if(Re)if(A.layerUpdates.size>0){let qe=fu(se.width,se.height,A.format,A.type);for(let Pe of A.layerUpdates){let ct=se.data.subarray(Pe*qe/se.data.BYTES_PER_ELEMENT,(Pe+1)*qe/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Pe,se.width,se.height,1,Se,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ae.depth,Se,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,F,se.width,se.height,ae.depth,0,se.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ae.depth,Se,Ue,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,F,se.width,se.height,ae.depth,0,Se,Ue,se.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ve&&Ce&&t.texStorage2D(i.TEXTURE_2D,je,F,pe[0].width,pe[0].height);for(let me=0,ot=pe.length;me<ot;me++)se=pe[me],A.format!==Rn?Se!==null?ve?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,Se,se.data):t.compressedTexImage2D(i.TEXTURE_2D,me,F,se.width,se.height,0,se.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Re&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,Se,Ue,se.data):t.texImage2D(i.TEXTURE_2D,me,F,se.width,se.height,0,Se,Ue,se.data)}else if(A.isDataArrayTexture)if(ve){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,F,ae.width,ae.height,ae.depth),Re)if(A.layerUpdates.size>0){let me=fu(ae.width,ae.height,A.format,A.type);for(let ot of A.layerUpdates){let qe=ae.data.subarray(ot*me/ae.data.BYTES_PER_ELEMENT,(ot+1)*me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ae.width,ae.height,1,Se,Ue,qe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,Ue,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ae.width,ae.height,ae.depth,0,Se,Ue,ae.data);else if(A.isData3DTexture)ve?(Ce&&t.texStorage3D(i.TEXTURE_3D,je,F,ae.width,ae.height,ae.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,Ue,ae.data)):t.texImage3D(i.TEXTURE_3D,0,F,ae.width,ae.height,ae.depth,0,Se,Ue,ae.data);else if(A.isFramebufferTexture){if(Ce)if(ve)t.texStorage2D(i.TEXTURE_2D,je,F,ae.width,ae.height);else{let me=ae.width,ot=ae.height;for(let qe=0;qe<je;qe++)t.texImage2D(i.TEXTURE_2D,qe,F,me,ot,0,Se,Ue,null),me>>=1,ot>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==me){me.appendChild(ae),f.add(A),me.onpaint=ct=>{let jt=ct.changedElements;for(let $n of f)jt.includes($n.image)&&($n.needsUpdate=!0)},me.requestPaint();return}let ot;try{ot=me.getElementImageDefaultSize(ae)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;me.requestPaint();return}let qe=Math.ceil(ot.width),Pe=Math.ceil(ot.height);if(qe===0||Pe===0)return;(Ce||L.__width!==qe||L.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=qe,L.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ae,{width:qe,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(ve&&Ce){let me=tt(pe[0]);t.texStorage2D(i.TEXTURE_2D,je,F,me.width,me.height)}for(let me=0,ot=pe.length;me<ot;me++)se=pe[me],ve?Re&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Se,Ue,se):t.texImage2D(i.TEXTURE_2D,me,F,Se,Ue,se);A.generateMipmaps=!1}else if(ve){if(Ce){let me=tt(ae);t.texStorage2D(i.TEXTURE_2D,je,F,me.width,me.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,Ue,ae)}else t.texImage2D(i.TEXTURE_2D,0,F,Se,Ue,ae);u(A)&&A.mipmapsAutoUpdate===!0&&M(de),we.__version=ye.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function xe(L,A,Z){if(A.image.length!==6)return;let de=z(L,A),le=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let ye=n.get(le);if(le.version!==ye.__version||de===!0){t.activeTexture(i.TEXTURE0+Z);let we=xt.getPrimaries(xt.workingColorSpace),re=A.colorSpace===Di?null:xt.getPrimaries(A.colorSpace),ae=A.colorSpace===Di||we===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let Se=A.isCompressedTexture||A.image[0].isCompressedTexture,Ue=A.image[0]&&A.image[0].isDataTexture,F=[];for(let Pe=0;Pe<6;Pe++)!Se&&!Ue?F[Pe]=T(A.image[Pe],!0,s.maxCubemapSize):F[Pe]=Ue?A.image[Pe].image:A.image[Pe],F[Pe]=$e(A,F[Pe]);let se=F[0],pe=r.convert(A.format,A.colorSpace),ve=r.convert(A.type),Ce=y(A.internalFormat,pe,ve,A.normalized,A.colorSpace),Re=A.isVideoTexture!==!0,je=ye.__version===void 0||de===!0,me=le.dataReady,ot=S(A,se);Ye(i.TEXTURE_CUBE_MAP,A);let qe;if(A.isDepthTexture){if(Ce=m(A.format===gi,A.type),je)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,se.width,se.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ce,se.width,se.height,0,pe,ve,null)}else if(Se){Re&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ce,se.width,se.height);for(let Pe=0;Pe<6;Pe++){qe=F[Pe].mipmaps;for(let ct=0;ct<qe.length;ct++){let jt=qe[ct];A.format!==Rn?pe!==null?Re?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct,0,0,jt.width,jt.height,pe,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct,Ce,jt.width,jt.height,0,jt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct,0,0,jt.width,jt.height,pe,ve,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct,Ce,jt.width,jt.height,0,pe,ve,jt.data)}}}else{if(qe=A.mipmaps,Re&&je){qe.length>0&&ot++;let Pe=tt(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ce,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Ue){Re?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,F[Pe].width,F[Pe].height,pe,ve,F[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ce,F[Pe].width,F[Pe].height,0,pe,ve,F[Pe].data);for(let ct=0;ct<qe.length;ct++){let $n=qe[ct].image[Pe].image;Re?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct+1,0,0,$n.width,$n.height,pe,ve,$n.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct+1,Ce,$n.width,$n.height,0,pe,ve,$n.data)}}else{Re?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,pe,ve,F[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ce,pe,ve,F[Pe]);for(let ct=0;ct<qe.length;ct++){let jt=qe[ct];Re?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct+1,0,0,pe,ve,jt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,ct+1,Ce,pe,ve,jt.image[Pe])}}}u(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ye.__version=le.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function ge(L,A,Z,de,le,ye){let we=r.convert(Z.format,Z.colorSpace),re=r.convert(Z.type),ae=y(Z.internalFormat,we,re,Z.normalized,Z.colorSpace),Se=n.get(A),Ue=n.get(Z);if(Ue.__renderTarget=A,!Se.__hasExternalTextures){let F=Math.max(1,A.width>>ye),se=Math.max(1,A.height>>ye);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ye,ae,F,se,A.depth,0,we,re,null):t.texImage2D(le,ye,ae,F,se,0,we,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),_e(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,le,Ue.__webglTexture,0,Rt(A)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,le,Ue.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(L,A,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),A.depthBuffer){let de=A.depthTexture,le=de&&de.isDepthTexture?de.type:null,ye=m(A.stencilBuffer,le),we=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(A),ye,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(A),ye,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ye,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,L)}else{let de=A.textures;for(let le=0;le<de.length;le++){let ye=de[le],we=r.convert(ye.format,ye.colorSpace),re=r.convert(ye.type),ae=y(ye.internalFormat,we,re,ye.normalized,ye.colorSpace);_e(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt(A),ae,A.width,A.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt(A),ae,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ae,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(L,A,Z){let de=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(A.depthTexture);le.__renderTarget=A;let ye=de?A.depthTexture.image[0]:A.depthTexture.image;(!le.__webglTexture||ye.width!==A.width||ye.height!==A.height)&&(ye.width=A.width,ye.height=A.height,A.depthTexture.needsUpdate=!0),de?fe(A.depthTexture,0):ne(A.depthTexture,0);let we=le.__webglTexture,re=Rt(A),ae=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Se=A.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===di)_e(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ae,we,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ae,we,0);else if(A.depthTexture.format===gi)_e(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,ae,we,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,Se,ae,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fe(L){let A=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){let de=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),de){let le=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,de.removeEventListener("dispose",le)};de.addEventListener("dispose",le),A.__depthDisposeCallback=le}A.__boundDepthTexture=de}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(Z)for(let de=0;de<6;de++)De(A.__webglFramebuffer[de],L,de);else L.texture.mipmaps.length>0?De(A.__webglFramebuffer[0],L,0):De(A.__webglFramebuffer,L,0);else if(Z){A.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[de]),A.__webglDepthbuffer[de]===void 0)A.__webglDepthbuffer[de]=i.createRenderbuffer(),Ge(A.__webglDepthbuffer[de],L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ye)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Ge(A.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(L,A,Z){let de=n.get(L);A!==void 0&&ge(de.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Fe(L)}function mt(L){let A=L.texture,Z=n.get(L),de=n.get(A);L.addEventListener("dispose",I),C(L);let le=L.textures,ye=L.isWebGLCubeRenderTarget===!0,we=le.length>1;if(we||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=A.version,a.memory.textures++),ye){Z.__webglFramebuffer=[];for(let re=0;re<6;re++)if(A.mipmaps.length>0){Z.__webglFramebuffer[re]=[];for(let ae=0;ae<A.mipmaps.length;ae++)Z.__webglFramebuffer[re][ae]=i.createFramebuffer()}else Z.__webglFramebuffer[re]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let re=0;re<A.mipmaps.length;re++)Z.__webglFramebuffer[re]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(we)for(let re=0,ae=le.length;re<ae;re++){let Se=n.get(le[re]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&_e(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let re=0;re<le.length;re++){let ae=le[re];Z.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[re]);let Se=r.convert(ae.format,ae.colorSpace),Ue=r.convert(ae.type),F=y(ae.internalFormat,Se,Ue,ae.normalized,ae.colorSpace,L.isXRRenderTarget===!0),se=Rt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,F,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Z.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,A);for(let re=0;re<6;re++)if(A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)ge(Z.__webglFramebuffer[re][ae],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else ge(Z.__webglFramebuffer[re],L,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);u(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(we){for(let re=0,ae=le.length;re<ae;re++){let Se=le[re],Ue=n.get(Se),F=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Ue.__webglTexture),Ye(F,Se),ge(Z.__webglFramebuffer,L,Se,i.COLOR_ATTACHMENT0+re,F,0),u(Se)&&M(F)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,de.__webglTexture),Ye(re,A),A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)ge(Z.__webglFramebuffer[ae],L,A,i.COLOR_ATTACHMENT0,re,ae);else ge(Z.__webglFramebuffer,L,A,i.COLOR_ATTACHMENT0,re,0);u(A)?M(re):A.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Fe(L)}function O(L){let A=L.textures;for(let Z=0,de=A.length;Z<de;Z++){let le=A[Z];if(u(le)&&le.mipmapsAutoUpdate===!0){let ye=b(L),we=n.get(le).__webglTexture;t.bindTexture(ye,we),M(ye),t.unbindTexture()}}}let Kt=[];function dt(L){if(L.samples>0){if(_e(L)===!1){let A=L.textures,Z=L.width,de=L.height,le=i.COLOR_BUFFER_BIT,ye=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(L),re=A.length>1;if(re)for(let Se=0;Se<A.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Se=0;Se<A.length;Se++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);let Ue=n.get(A[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,Z,de,0,0,Z,de,le,i.NEAREST),l===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+Se),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Kt.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let Se=0;Se<A.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,we.__webglColorRenderbuffer[Se]);let Ue=n.get(A[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let A=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Rt(L){return Math.min(s.maxSamples,L.samples)}function _e(L){let A=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Xt(L){let A=a.render.frame;h.get(L)!==A&&(h.set(L,A),L.update())}function $e(L,A){let Z=L.colorSpace,de=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==_s&&Z!==Di&&(xt.getTransfer(Z)===At?(de!==Rn||le!==Cn)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",Z)),A}function tt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=ee,this.getTextureUnits=Y,this.setTextureUnits=W,this.setTexture2D=ne,this.setTexture2DArray=te,this.setTexture3D=ce,this.setTextureCube=fe,this.rebindTextures=Oe,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=_e,this.dispose=V}function Yv(i,e){function t(n,s=Di){let r,a=xt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===qo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jc)return i.BYTE;if(n===$c)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Wo)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===Dn)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===Qc)return i.ALPHA;if(n===eu)return i.RGB;if(n===Rn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===tu)return i.RED;if(n===Yo)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===Zo)return i.RG_INTEGER;if(n===Jo)return i.RGBA_INTEGER;if(n===ua||n===ha||n===fa||n===da)if(a===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Ko||n===jo||n===Qo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===tl||n===nl||n===il||n===sl||n===pa||n===rl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===el||n===tl)return a===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===nl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===il)return r.COMPRESSED_R11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pa)return r.COMPRESSED_RG11_EAC;if(n===rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ol||n===ll||n===cl||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===al)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ol)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ll)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ml)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vl)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return a===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yl||n===Ml||n===bl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yl)return a===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===wl||n===ma||n===Tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jv=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rt({vertexShader:Zv,fragmentShader:Jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cu=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null,_=typeof XRWebGLBinding<"u",x=new Eu,v={},T=t.getContextAttributes(),u=null,M=null,b=[],y=[],m=new Me,S=null,C=null,R=new yn;R.viewport=new It;let P=new yn;P.viewport=new It;let I=[R,P],D=new Go,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let ne=b[N];return ne===void 0&&(ne=new sr,b[N]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(N){let ne=b[N];return ne===void 0&&(ne=new sr,b[N]=ne),ne.getGripSpace()},this.getHand=function(N){let ne=b[N];return ne===void 0&&(ne=new sr,b[N]=ne),ne.getHandSpace()};function q(N){let ne=y.indexOf(N.inputSource);if(ne===-1)return;let te=b[ne];te!==void 0&&(te.update(N.inputSource,N.frame,c||a),te.dispatchEvent({type:N.type,data:N.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let N=0;N<b.length;N++){let ne=y[N];ne!==null&&(y[N]=null,b[N].disconnect(ne))}U=null,V=null,x.reset();for(let N in v)delete v[N];if(e.setRenderTarget(u),p=null,d=null,f=null,s=null,M=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),C!==null){let N=C.camera;N.fov=C.fov,N.zoom=C.zoom,N.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ce=null,fe=null;T.depth&&(fe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=T.stencil?gi:di,ce=T.stencil?Cs:ai);let Ee={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Ee),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new rn(d.textureWidth,d.textureHeight,{format:Rn,type:Cn,depthTexture:new Ii(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let te={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new rn(p.framebufferWidth,p.framebufferHeight,{format:Rn,type:Cn,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(N){for(let ne=0;ne<N.removed.length;ne++){let te=N.removed[ne],ce=y.indexOf(te);ce>=0&&(y[ce]=null,b[ce].disconnect(te))}for(let ne=0;ne<N.added.length;ne++){let te=N.added[ne],ce=y.indexOf(te);if(ce===-1){for(let Ee=0;Ee<b.length;Ee++)if(Ee>=y.length){y.push(te),ce=Ee;break}else if(y[Ee]===null){y[Ee]=te,ce=Ee;break}if(ce===-1)break}let fe=b[ce];fe&&fe.connect(te)}}function X(N,ne){ne===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(ne.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let ne=N.near,te=N.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(te=x.depthFar)),D.near=P.near=R.near=ne,D.far=P.far=R.far=te,(U!==D.near||V!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),U=D.near,V=D.far),D.layers.mask=N.layers.mask|6,R.layers.mask=D.layers.mask&-5,P.layers.mask=D.layers.mask&-3;let ce=N.parent,fe=D.cameras;X(D,ce);for(let Ee=0;Ee<fe.length;Ee++)X(fe[Ee],ce);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&N.isPerspectiveCamera&&(C={camera:N,fov:N.fov,zoom:N.zoom}),ee(N,D,ce)};function ee(N,ne,te){te===null?N.matrix.copy(ne.matrixWorld):(N.matrix.copy(te.matrixWorld),N.matrix.invert(),N.matrix.multiply(ne.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(ne.projectionMatrix),N.projectionMatrixInverse.copy(ne.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=po*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=N)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(D)},this.getCameraTexture=function(N){return v[N]};let Y=null;function W(N,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){let te=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let ce=!1;te.length!==D.cameras.length&&(D.cameras.length=0,ce=!0);for(let be=0;be<te.length;be++){let Ye=te[be],z=null;if(p!==null)z=p.getViewport(Ye);else{let ie=f.getViewSubImage(d,Ye);z=ie.viewport,be===0&&(e.setRenderTargetTextures(M,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(M))}let K=I[be];K===void 0&&(K=new yn,K.layers.enable(be),K.viewport=new It,I[be]=K),K.matrix.fromArray(Ye.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ye.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(z.x,z.y,z.width,z.height),be===0&&(D.matrix.copy(K.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ce===!0&&D.cameras.push(K)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let be=f.getDepthInformation(te[0]);be&&be.isValid&&be.texture&&x.init(be,s.renderState)}if(fe&&fe.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let be=0;be<te.length;be++){let Ye=te[be].camera;if(Ye){let z=v[Ye];z||(z=new Xr,v[Ye]=z);let K=f.getCameraImage(Ye);z.sourceTexture=K}}}}for(let te=0;te<b.length;te++){let ce=y[te],fe=b[te];ce!==null&&fe!==void 0&&fe.update(ce,ne,c||a)}Y&&Y(N,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let ue=new nd;ue.setAnimationLoop(W),this.setAnimationLoop=function(N){Y=N},this.dispose=function(){}}},$v=new Et,fd=new it;fd.set(-1,0,0,0,1,0,0,0,1);function Kv(i,e){function t(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function n(x,v){v.color.getRGB(x.fogColor.value,cu(i)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function s(x,v,T,u,M){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(x,v):v.isMeshLambertMaterial?(r(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(x,v),f(x,v)):v.isMeshPhongMaterial?(r(x,v),h(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(x,v),d(x,v),v.isMeshPhysicalMaterial&&p(x,v,M)):v.isMeshMatcapMaterial?(r(x,v),g(x,v)):v.isMeshDepthMaterial?r(x,v):v.isMeshDistanceMaterial?(r(x,v),_(x,v)):v.isMeshNormalMaterial?r(x,v):v.isLineBasicMaterial?(a(x,v),v.isLineDashedMaterial&&o(x,v)):v.isPointsMaterial?l(x,v,T,u):v.isSpriteMaterial?c(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,t(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===fn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,t(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===fn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,t(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,t(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);let T=e.get(v),u=T.envMap,M=T.envMapRotation;u&&(x.envMap.value=u,x.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(M)).transpose(),u.isCubeTexture&&u.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(fd),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,x.aoMapTransform))}function a(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform))}function o(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function l(x,v,T,u){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*T,x.scale.value=u*.5,v.map&&(x.map.value=v.map,t(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function c(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function h(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function f(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function d(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function p(x,v,T){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===fn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=T.texture,x.transmissionSamplerSize.value.set(T.width,T.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,v){v.matcap&&(x.matcap.value=v.matcap)}function _(x,v){let T=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(T.matrixWorld),x.nearDistance.value=T.shadow.camera.near,x.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jv(i,e,t,n){let s={},r={};function a(T,u){let M=u.program;n.uniformBlockBinding(T,M,s[T.id])}function o(T,u){let M=s[T.id];M===void 0&&(g(T),M=l(T),s[T.id]=M,T.addEventListener("dispose",x));let b=u.program;n.updateUBOMapping(T,b);let y=e.render.frame;r[T.id]!==y&&(c(T),r[T.id]=y)}function l(T){let u=i.createBuffer(),M=T.__size,b=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,u),i.bufferData(i.UNIFORM_BUFFER,M,b),i.bindBuffer(i.UNIFORM_BUFFER,null),u}function c(T){let u=s[T.id],M=T.uniforms,b=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,u);for(let y=0,m=M.length;y<m;y++){let S=M[y];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)h(S[C],y,C,b);else h(S,y,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(T,u,M,b){if(d(T,u,M,b)===!0){let y=T.__offset,m=T.value;if(Array.isArray(m)){let S=0;for(let C=0;C<m.length;C++){let R=m[C],P=_(R,!0);f(R,T.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,T.__data)}}function f(T,u,M){typeof T=="number"||typeof T=="boolean"?u[M]=T:T.isMatrix3?(u[M]=T.elements[0],u[M+1]=T.elements[1],u[M+2]=T.elements[2],u[M+3]=0,u[M+4]=T.elements[3],u[M+5]=T.elements[4],u[M+6]=T.elements[5],u[M+7]=0,u[M+8]=T.elements[6],u[M+9]=T.elements[7],u[M+10]=T.elements[8],u[M+11]=0):ArrayBuffer.isView(T)?u.set(T.subarray(0,u.length-M),M):T.toArray(u,M)}function d(T,u,M,b){let y=T.value,m=u+"_"+M;if(Array.isArray(y)){b[m]===void 0&&(b[m]=[]);let S=b[m],C=!1;for(let R=0;R<y.length;R++)p(y[R],S,R)===!0&&(C=!0);return C}return p(y,b,m)}function p(T,u,M){if(u[M]===void 0)return typeof T=="number"||typeof T=="boolean"?u[M]=T:ArrayBuffer.isView(T)?u[M]=T.slice():u[M]=T.clone(),!0;{let b=u[M];if(typeof T=="number"||typeof T=="boolean"){if(b!==T)return u[M]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(b.equals(T)===!1)return b.copy(T),!0}}return!1}function g(T){let u=T.uniforms,M=0,b=16;for(let m=0,S=u.length;m<S;m++){let C=Array.isArray(u[m])?u[m]:[u[m]];for(let R=0,P=C.length;R<P;R++){let I=C[R],D=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(u[m])||Array.isArray(I.value),V=M;for(let H=0,j=D.length;H<j;H++){let X=D[H],ee=_(X,U),Y=M%b,W=Y%ee.boundary,ue=Y+W;M+=W,ue!==0&&b-ue<ee.storage&&(M+=b-ue),H===0&&(V=M),M+=ee.storage}let q=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new q((M-V)/Float32Array.BYTES_PER_ELEMENT),I.__offset=V}}let y=M%b;return y>0&&(M+=b-y),T.__size=M,T.__cache={},this}function _(T,u){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=16,M.storage=48):T.isMatrix4?(M.boundary=16,M.storage=64):T.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(M.boundary=16,M.storage=T.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",T),u===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function x(T){let u=T.target;u.removeEventListener("dispose",x),i.deleteBuffer(s[u.id]),delete s[u.id],delete r[u.id]}function v(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:o,dispose:v}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function e_(){return xi===null&&(xi=new Zi(Qv,16,16,ns,dn),xi.name="DFG_LUT",xi.minFilter=Bt,xi.magFilter=Bt,xi.wrapS=Hn,xi.wrapT=Hn,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Ll=class{constructor(e={}){let{canvas:t=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Cn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=p,x=new Set([Jo,Zo,Yo]),v=new Set([Cn,ai,fr,Cs,qo,Xo]),T=new Uint32Array(4),u=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,y=null,m=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,I=null,D=null,U=null,V=null;this._outputColorSpace=hn;let q=0,H=0,j=null,X=-1,ee=null,Y=new It,W=new It,ue=null,N=new et(0),ne=0,te=t.width,ce=t.height,fe=1,Ee=null,st=null,be=new It(0,0,te,ce),Ye=new It(0,0,te,ce),z=!1,K=new bs,ie=new vo,oe=!1,xe=!1,ge=new Et,Ge=new k,De=new It,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function mt(){return j===null?fe:1}let O=n;function Kt(E,G){return t.getContext(E,G)}let dt,Rt,_e,Xt,$e,tt,L,A,Z,de,le,ye,we,re,ae,Se,Ue,F,se,pe,ve,Ce,Re;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),O===null){let G="webgl2";if(O=Kt(G,E),O===null)throw Kt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(E){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Ke("WebGLRenderer: "+E.message),E}function je(){dt=new hx(O),dt.init(),ve=new Yv(O,dt),Rt=new ex(O,dt,e,ve),_e=new qv(O,dt),Rt.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),D=O.createFramebuffer(),U=O.createFramebuffer(),V=O.createFramebuffer(),Xt=new px(O),$e=new Iv,tt=new Xv(O,dt,_e,$e,Rt,ve,Xt),L=new ux(R),A=new dm(O),Ce=new jg(O,A),Z=new fx(O,A,Xt,Ce),de=new gx(O,Z,A,Ce,Xt),F=new mx(O,Rt,tt),ae=new tx($e),le=new Pv(R,L,dt,Rt,Ce,ae),ye=new Kv(R,$e),we=new Dv,re=new zv(dt),Ue=new Kg(R,L,_e,de,g,l),Se=new Wv(R,de,Rt),Re=new jv(O,Xt,Rt,_e),se=new Qg(O,dt,Xt),pe=new dx(O,dt,Xt),Xt.programs=le.programs,R.capabilities=Rt,R.extensions=dt,R.properties=$e,R.renderLists=we,R.shadowMap=Se,R.state=_e,R.info=Xt}_!==Cn&&(C=new vx(_,t.width,t.height,o,s,r));let me=new Cu(R,O);this.xr=me,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(E){E===void 0||E===fe||(fe=E,this.setSize(te,ce,!1))},this.getSize=function(E){return E.set(te,ce)},this.setSize=function(E,G,Q=!0){if(me.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}te=E,ce=G,t.width=Math.floor(E*fe),t.height=Math.floor(G*fe),Q===!0&&(t.style.width=E+"px",t.style.height=G+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(te*fe,ce*fe).floor()},this.setDrawingBufferSize=function(E,G,Q){te=E,ce=G,fe=Q,t.width=Math.floor(E*Q),t.height=Math.floor(G*Q),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(_===Cn){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Y)},this.getViewport=function(E){return E.copy(be)},this.setViewport=function(E,G,Q,J){E.isVector4?be.set(E.x,E.y,E.z,E.w):be.set(E,G,Q,J),_e.viewport(Y.copy(be).multiplyScalar(mt()).round())},this.getScissor=function(E){return E.copy(Ye)},this.setScissor=function(E,G,Q,J){E.isVector4?Ye.set(E.x,E.y,E.z,E.w):Ye.set(E,G,Q,J),_e.scissor(W.copy(Ye).multiplyScalar(mt()).round())},this.getScissorTest=function(){return z},this.setScissorTest=function(E){_e.setScissorTest(z=E)},this.setOpaqueSort=function(E){Ee=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,Q=!0){let J=0;if(E){let $=!1;if(j!==null){let Te=j.texture.format;$=x.has(Te)}if($){let Te=j.texture.type,Be=v.has(Te),Ae=Ue.getClearColor(),Le=Ue.getClearAlpha(),Ze=Ae.r,Qe=Ae.g,gt=Ae.b;Be?(T[0]=Ze,T[1]=Qe,T[2]=gt,T[3]=Le,O.clearBufferuiv(O.COLOR,0,T)):(u[0]=Ze,u[1]=Qe,u[2]=gt,u[3]=Le,O.clearBufferiv(O.COLOR,0,u))}else J|=O.COLOR_BUFFER_BIT}G&&(J|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(J|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&O.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),C!==null&&C.dispose(),Ue.dispose(),we.dispose(),re.dispose(),tt.dispose(),$e.dispose(),L.dispose(),de.dispose(),Z.dispose(),Ce.dispose(),Re.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",ju),me.removeEventListener("sessionend",Qu),us.stop()};function ot(E){E.preventDefault(),au("WebGLRenderer: Context Lost."),P=!0}function qe(){au("WebGLRenderer: Context Restored."),P=!1;let E=Xt.autoReset,G=Se.enabled,Q=Se.autoUpdate,J=Se.needsUpdate,$=Se.type;je(),Xt.autoReset=E,Se.enabled=G,Se.autoUpdate=Q,Se.needsUpdate=J,Se.type=$}function Pe(E){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ct(E){let G=E.target;G.removeEventListener("dispose",ct),jt(G)}function jt(E){$n(E),$e.remove(E)}function $n(E){let G=$e.get(E).programs;G!==void 0&&(G.forEach(function(Q){le.releaseProgram(Q)}),(E.isShaderMaterial||E.isNodeMaterial)&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,Q,J,$,Te){G===null&&(G=Fe);let Be=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ae=Zd(E,G,Q,J,$);_e.setMaterial(J,Be);let Le=Q.index,Ze=1;if(J.wireframe===!0){if(Le=Z.getWireframeAttribute(Q),Le===void 0)return;Ze=2}let Qe=Q.drawRange,gt=Q.attributes.position,He=Qe.start*Ze,pt=(Qe.start+Qe.count)*Ze;Te!==null&&(He=Math.max(He,Te.start*Ze),pt=Math.min(pt,(Te.start+Te.count)*Ze)),Le!==null?(He=Math.max(He,0),pt=Math.min(pt,Le.count)):gt!=null&&(He=Math.max(He,0),pt=Math.min(pt,gt.count));let Yt=pt-He;if(Yt<0||Yt===1/0)return;Ce.setup($,J,Ae,Q,Le);let Dt,Pt=se;if(Le!==null&&(Dt=A.get(Le),Pt=pe,Pt.setIndex(Dt)),$.isMesh)J.wireframe===!0?(_e.setLineWidth(J.wireframeLinewidth*mt()),Pt.setMode(O.LINES)):Pt.setMode(O.TRIANGLES);else if($.isLine){let gn=J.linewidth;gn===void 0&&(gn=1),_e.setLineWidth(gn*mt()),$.isLineSegments?Pt.setMode(O.LINES):$.isLineLoop?Pt.setMode(O.LINE_LOOP):Pt.setMode(O.LINE_STRIP)}else $.isPoints?Pt.setMode(O.POINTS):$.isSprite&&Pt.setMode(O.TRIANGLES);if($.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Pt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let gn=$._multiDrawStarts,ze=$._multiDrawCounts,An=$._multiDrawCount,St=Le?A.get(Le).bytesPerElement:1,hs=$e.get(J).currentProgram.getUniforms();for(let xn=0;xn<An;xn++)hs.setValue(O,"_gl_DrawID",xn),Pt.render(gn[xn]/St,ze[xn])}else if($.isInstancedMesh)Pt.renderInstances(He,Yt,$.count);else if(Q.isInstancedBufferGeometry){let gn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ze=Math.min(Q.instanceCount,gn);Pt.renderInstances(He,Yt,ze)}else Pt.render(He,Yt)};function Ku(E,G,Q,J){I!==null&&E.isNodeMaterial&&I.setObject(J,E),oe===!0&&ae.setState(E,Q,!1),E.transparent===!0&&E.side===Ct&&E.forceSinglePass===!1?(E.side=fn,E.needsUpdate=!0,Tr(E,G,J),E.side=ri,E.needsUpdate=!0,Tr(E,G,J),E.side=Ct):Tr(E,G,J)}this.compile=function(E,G,Q=null){Q===null&&(Q=E),I!==null&&I.renderStart(E,G,Q),y=re.get(Q),y.init(G),S.push(y),Q.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),E!==Q&&E.traverseVisible(function($){$.isLight&&$.layers.test(G.layers)&&(y.pushLight($),$.castShadow&&y.pushShadow($))}),y.setupLights(),I!==null&&I.updateLights(y.state.lightsArray),xe=this.localClippingEnabled,oe=ae.init(this.clippingPlanes,xe),oe===!0&&ae.setGlobalState(this.clippingPlanes,G),I!==null&&Se.render(y.state.shadowsArray,Q,G);let J=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Te=$.material;if(Te)if(Array.isArray(Te))for(let Be=0;Be<Te.length;Be++){let Ae=Te[Be];Ku(Ae,Q,G,$),J.add(Ae)}else Ku(Te,Q,G,$),J.add(Te)}),y=S.pop(),I!==null&&I.renderEnd(),J},this.compileAsync=function(E,G,Q=null){let J=this.compile(E,G,Q);return new Promise($=>{function Te(){if(J.forEach(function(Be){let Le=$e.get(Be).currentProgram;(Le===void 0||Le.isReady())&&J.delete(Be)}),J.size===0){$(E);return}setTimeout(Te,10)}dt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Jl=null;function Xd(E){Jl&&Jl(E)}function ju(){us.stop()}function Qu(){us.start()}let us=new nd;us.setAnimationLoop(Xd),typeof self<"u"&&us.setContext(self),this.setAnimationLoop=function(E){Jl=E,me.setAnimationLoop(E),E===null?us.stop():us.start()},me.addEventListener("sessionstart",ju),me.addEventListener("sessionend",Qu),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(E,G);let Q=me.enabled===!0&&me.isPresenting===!0,J=C!==null&&(j===null||Q)&&C.begin(R,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(G),G=me.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,G,j),y=re.get(E,S.length),y.init(G),y.state.textureUnits=tt.getTextureUnits(),S.push(y),ge.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?ie.setFromArrayCamera(G):K.setFromProjectionMatrix(ge,Wn,G.reversedDepth),xe=this.localClippingEnabled,oe=ae.init(this.clippingPlanes,xe),b=we.get(E,m.length),b.init(),m.push(b),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Be=R.xr.getDepthSensingMesh();Be!==null&&$l(Be,G,-1/0,R.sortObjects)}$l(E,G,0,R.sortObjects),b.finish(),I!==null&&I.updateLights(y.state.lightsArray),R.sortObjects===!0&&b.sort(Ee,st),Oe=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Oe&&Ue.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),oe===!0&&ae.beginShadows();let $=y.state.shadowsArray;if(Se.render($,E,G),oe===!0&&ae.endShadows(),(J&&C.hasRenderPass())===!1){let Be=b.opaque,Ae=b.transmissive;if(y.setupLights(),G.isArrayCamera){let Le=G.cameras;if(Ae.length>0)for(let Ze=0,Qe=Le.length;Ze<Qe;Ze++){let gt=Le[Ze];th(Be,Ae,E,gt)}Oe&&Ue.render(E);for(let Ze=0,Qe=Le.length;Ze<Qe;Ze++){let gt=Le[Ze];eh(b,E,gt,gt.viewport)}}else Ae.length>0&&th(Be,Ae,E,G),Oe&&Ue.render(E),eh(b,E,G)}j!==null&&H===0&&(tt.updateMultisampleRenderTarget(j),tt.updateRenderTargetMipmap(j)),J&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,G),Ce.resetDefaultState(),X=-1,ee=null,S.pop(),S.length>0?(y=S[S.length-1],tt.setTextureUnits(y.state.textureUnits),oe===!0&&ae.setGlobalState(R.clippingPlanes,y.state.camera)):y=null,m.pop(),m.length>0?b=m[m.length-1]:b=null,I!==null&&I.renderEnd()};function $l(E,G,Q,J){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)y.pushLight(E),E.castShadow&&y.pushShadow(E);else if(E.isSprite){let Be=G.isArrayCamera?ie:K;if(!E.frustumCulled||E.intersectsFrustum(Be)){J&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let Ae=de.update(E),Le=E.material;Le.visible&&b.push(E,Ae,Le,Q,De.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let Be=G.isArrayCamera?ie:K;if(!E.frustumCulled||E.intersectsFrustum(Be)){let Ae=de.update(E),Le=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),De.copy(Ae.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(Le)){let Ze=Ae.groups;for(let Qe=0,gt=Ze.length;Qe<gt;Qe++){let He=Ze[Qe],pt=Le[He.materialIndex];pt&&pt.visible&&b.push(E,Ae,pt,Q,De.z,He,G)}}else Le.visible&&b.push(E,Ae,Le,Q,De.z,null,G)}}}let Te=E.children;for(let Be=0,Ae=Te.length;Be<Ae;Be++)$l(Te[Be],G,Q,J)}function eh(E,G,Q,J){let{opaque:$,transmissive:Te,transparent:Be}=E;y.setupLightsView(Q),oe===!0&&ae.setGlobalState(R.clippingPlanes,Q),J&&_e.viewport(Y.copy(J)),$.length>0&&wa($,G,Q),Te.length>0&&wa(Te,G,Q),Be.length>0&&wa(Be,G,Q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function th(E,G,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[J.id]===void 0){let He=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[J.id]=new rn(1,1,{generateMipmaps:!0,type:He?dn:Cn,minFilter:Yn,samples:Math.max(4,Rt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Te=y.state.transmissionRenderTarget[J.id],Be=J.viewport||Y;Te.setSize(Be.z*R.transmissionResolutionScale,Be.w*R.transmissionResolutionScale);let Ae=R.getRenderTarget(),Le=R.getActiveCubeFace(),Ze=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(N),ne=R.getClearAlpha(),ne<1&&R.setClearColor(16777215,.5),R.clear(),Oe&&Ue.render(Q);let Qe=R.toneMapping;R.toneMapping=Xn;let gt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),y.setupLightsView(J),oe===!0&&ae.setGlobalState(R.clippingPlanes,J),wa(E,Q,J),tt.updateMultisampleRenderTarget(Te),tt.updateRenderTargetMipmap(Te),dt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let pt=0,Yt=G.length;pt<Yt;pt++){let Dt=G[pt],{object:Pt,geometry:gn,material:ze,group:An}=Dt;if(ze.side===Ct&&Pt.layers.test(J.layers)){let St=ze.side;ze.side=fn,ze.needsUpdate=!0,nh(Pt,Q,J,gn,ze,An),ze.side=St,ze.needsUpdate=!0,He=!0}}He===!0&&(tt.updateMultisampleRenderTarget(Te),tt.updateRenderTargetMipmap(Te))}R.setRenderTarget(Ae,Le,Ze),R.setClearColor(N,ne),gt!==void 0&&(J.viewport=gt),R.toneMapping=Qe}function wa(E,G,Q){let J=G.isScene===!0?G.overrideMaterial:null;for(let $=0,Te=E.length;$<Te;$++){let Be=E[$],{object:Ae,geometry:Le,group:Ze}=Be,Qe=Be.material;Qe.allowOverride===!0&&J!==null&&(Qe=J),Ae.layers.test(Q.layers)&&nh(Ae,G,Q,Le,Qe,Ze)}}function nh(E,G,Q,J,$,Te){I!==null&&$.isNodeMaterial&&I.setObject(E,$),E.onBeforeRender(R,G,Q,J,$,Te),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(R,G,Q,J,E,Te),$.transparent===!0&&$.side===Ct&&$.forceSinglePass===!1?($.side=fn,$.needsUpdate=!0,R.renderBufferDirect(Q,G,J,$,E,Te),$.side=ri,$.needsUpdate=!0,R.renderBufferDirect(Q,G,J,$,E,Te),$.side=Ct):R.renderBufferDirect(Q,G,J,$,E,Te),E.onAfterRender(R,G,Q,J,$,Te)}function ih(E){let G=0;for(let Q of E)Q.texture!==null&&G++;return G}function Tr(E,G,Q){G.isScene!==!0&&(G=Fe);let J=$e.get(E),$=y.state.lights,Te=y.state.shadowsArray,Be=$.state.version,Ae=le.getParameters(E,$.state,Te,G,Q,y.state.lightProbeGridArray),Le=le.getProgramCacheKey(Ae),Ze=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,J.fog=G.fog;let Qe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=L.get(E.envMap||J.environment,Qe),J.envMapRotation=J.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Ze===void 0&&(E.addEventListener("dispose",ct),Ze=new Map,J.programs=Ze,J.programVariants=new Map);let gt=Ze.get(Le);if(gt!==void 0){if(J.currentProgram===gt&&J.lightsStateVersion===Be)return rh(E,Ae),gt}else Ae.uniforms=le.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,Q,Ae),E.onBeforeCompile(Ae,R),gt=le.acquireProgram(Ae,Le),Ze.set(Le,gt),J.uniforms=Ae.uniforms;let He=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(He.clippingPlanes=ae.uniform),rh(E,Ae),J.needsLights=$d(E),J.lightsStateVersion=Be,J.needsLights&&(He.ambientLightColor.value=$.state.ambient,He.sunLights.value=$.state.sun,He.sunLightShadows.value=$.state.sunShadow,He.directionalLights.value=$.state.directional,He.directionalLightShadows.value=$.state.directionalShadow,He.spotLights.value=$.state.spot,He.spotLightShadows.value=$.state.spotShadow,He.rectAreaLights.value=$.state.rectArea,He.ltc_1.value=$.state.rectAreaLTC1,He.ltc_2.value=$.state.rectAreaLTC2,He.pointLights.value=$.state.point,He.pointLightShadows.value=$.state.pointShadow,He.hemisphereLights.value=$.state.hemi,He.sunShadowMatrix.value=$.state.sunShadowMatrix,He.sunShadowCascade.value=$.state.sunShadowCascade,He.directionalShadowMatrix.value=$.state.directionalShadowMatrix,He.spotLightMatrix.value=$.state.spotLightMatrix,He.spotLightMap.value=$.state.spotLightMap,He.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=ih(y.state.lightProbeGridArray),J.currentProgram=gt,J.uniformsList=null,gt}function Yd(E,G,Q,J,$){let Te=$e.get(E),Be=Te.currentProgram.id+","+J+","+$,Ae=Te.programVariants.get(Be);return Ae===void 0?(Ae=Tr(E,G,Q),Te.programVariants.set(Be,Ae)):(Te.currentProgram=Ae,Te.uniformsList=null,Te.outputColorSpace=J,Te.toneMapping=$),Ae}function sh(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=pr.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function rh(E,G){let Q=$e.get(E);Q.outputColorSpace=G.outputColorSpace,Q.batching=G.batching,Q.batchingColor=G.batchingColor,Q.instancing=G.instancing,Q.instancingColor=G.instancingColor,Q.instancingMorph=G.instancingMorph,Q.skinning=G.skinning,Q.morphTargets=G.morphTargets,Q.morphNormals=G.morphNormals,Q.morphColors=G.morphColors,Q.morphTargetsCount=G.morphTargetsCount,Q.numClippingPlanes=G.numClippingPlanes,Q.numIntersection=G.numClipIntersection,Q.vertexAlphas=G.vertexAlphas,Q.vertexTangents=G.vertexTangents,Q.toneMapping=G.toneMapping}function Zd(E,G,Q,J,$){G.isScene!==!0&&(G=Fe),tt.resetTextureUnits();let Te=G.fog,Be=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?G.environment:null,Ae=j===null?R.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xt.workingColorSpace,Le=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ze=L.get(J.envMap||Be,Le),Qe=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,gt=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),He=!!Q.morphAttributes.position,pt=!!Q.morphAttributes.normal,Yt=!!Q.morphAttributes.color,Dt=Xn;J.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Dt=R.toneMapping);let Pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,gn=Pt!==void 0?Pt.length:0,ze=$e.get(J),An=y.state.lights;if(oe===!0&&(xe===!0||E!==ee)){let Ut=E===ee&&J.id===X;ae.setState(J,E,Ut)}let St=!1,hs=!1;J.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==An.state.version||$.isBatchedMesh&&ze.batching===!1||!$.isBatchedMesh&&ze.batching===!0||$.isBatchedMesh&&ze.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ze.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ze.instancing===!1||!$.isInstancedMesh&&ze.instancing===!0||$.isSkinnedMesh&&ze.skinning===!1||!$.isSkinnedMesh&&ze.skinning===!0||$.isInstancedMesh&&ze.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ze.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ze.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ze.instancingMorph===!1&&$.morphTexture!==null||ze.envMap!==Ze||J.fog===!0&&ze.fog!==Te||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==ae.numPlanes||ze.numIntersection!==ae.numIntersection)||ze.vertexAlphas!==Qe||ze.vertexTangents!==gt||ze.morphTargets!==He||ze.morphNormals!==pt||ze.morphColors!==Yt||ze.morphTargetsCount!==gn||ze.numLightProbeGrids!==ih(y.state.lightProbeGridArray)?St=!0:(ze.outputColorSpace!==Ae||ze.toneMapping!==Dt)&&(hs=!0):(St=!0,ze.__version=J.version);let xn=ze.currentProgram;(St===!0||hs===!0)&&(xn=hs===!0?Yd(J,G,$,Ae,Dt):Tr(J,G,$),I&&J.isNodeMaterial&&I.onUpdateProgram(J,xn,ze));let Ta=!1,zi=!1,fs=!1,yt=xn.getUniforms(),un=ze.uniforms;if(_e.useProgram(xn.program)&&(Ta=!0,zi=!0,fs=!0),J.id!==X&&(X=J.id,zi=!0),Ta||ee!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),yt.setValue(O,"projectionMatrix",E.projectionMatrix),yt.setValue(O,"viewMatrix",E.matrixWorldInverse);let sn=yt.map.cameraPosition;sn!==void 0&&sn.setValue(O,Ge.setFromMatrixPosition(E.matrixWorld)),Rt.logarithmicDepthBuffer&&yt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&yt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),ee!==E&&(ee=E,zi=!0,fs=!0)}if(ze.needsLights&&(An.state.sunShadowMap.length>0&&yt.setValue(O,"sunShadowMap",An.state.sunShadowMap,tt),An.state.directionalShadowMap.length>0&&yt.setValue(O,"directionalShadowMap",An.state.directionalShadowMap,tt),An.state.spotShadowMap.length>0&&yt.setValue(O,"spotShadowMap",An.state.spotShadowMap,tt),An.state.pointShadowMap.length>0&&yt.setValue(O,"pointShadowMap",An.state.pointShadowMap,tt)),$.isSkinnedMesh){yt.setOptional(O,$,"bindMatrix"),yt.setOptional(O,$,"bindMatrixInverse");let Ut=$.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),yt.setValue(O,"boneTexture",Ut.boneTexture,tt))}$.isBatchedMesh&&(yt.setOptional(O,$,"batchingTexture"),yt.setValue(O,"batchingTexture",$._matricesTexture,tt),yt.setOptional(O,$,"batchingIdTexture"),yt.setValue(O,"batchingIdTexture",$._indirectTexture,tt),yt.setOptional(O,$,"batchingColorTexture"),$._colorsTexture!==null&&yt.setValue(O,"batchingColorTexture",$._colorsTexture,tt));let Kn=Q.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&F.update($,Q,xn),(zi||ze.receiveShadow!==$.receiveShadow)&&(ze.receiveShadow=$.receiveShadow,yt.setValue(O,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&G.environment!==null&&(un.envMapIntensity.value=G.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=e_()),zi){if(yt.setValue(O,"toneMappingExposure",R.toneMappingExposure),ze.needsLights&&Jd(un,fs),Te&&J.fog===!0&&ye.refreshFogUniforms(un,Te),ye.refreshMaterialUniforms(un,J,fe,ce,y.state.transmissionRenderTarget[E.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Ut=M,sn=0;for(let ci of y.state.lightProbeGridArray)ci.texture!==null&&(Ut.textures[sn]=ci.texture,Ut.min[sn]=ci.boundingBox.min,Ut.max[sn]=ci.boundingBox.max,Ut.resolution[sn]=ci.resolution,Ut.intensity[sn]=ci.intensity,sn++);for(let ci in Ut)Ut[ci].length=sn;un.probesSH.value=Ut.textures,un.probesMin.value=Ut.min,un.probesMax.value=Ut.max,un.probesResolution.value=Ut.resolution,un.probesIntensity.value=Ut.intensity}pr.upload(O,sh(ze),un,tt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(pr.upload(O,sh(ze),un,tt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&yt.setValue(O,"center",$.center),yt.setValue(O,"modelViewMatrix",$.modelViewMatrix),yt.setValue(O,"normalMatrix",$.normalMatrix),yt.setValue(O,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Ut=J.uniformsGroups;for(let sn=0,ci=Ut.length;sn<ci;sn++){let oh=Ut[sn];Re.update(oh,xn),Re.bind(oh,xn)}}return xn}function Jd(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function $d(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,G,Q){let J=$e.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),$e.get(E.texture).__webglTexture=G,$e.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let Q=$e.get(E);Q.__webglFramebuffer=G,Q.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,Q=0){j=E,q=G,H=Q;let J=null,$=!1,Te=!1;if(E){let Ae=$e.get(E);if(Ae.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(O.FRAMEBUFFER,Ae.__webglFramebuffer),Y.copy(E.viewport),W.copy(E.scissor),ue=E.scissorTest,_e.viewport(Y),_e.scissor(W),_e.setScissorTest(ue),X=-1;return}else if(Ae.__webglFramebuffer===void 0)tt.setupRenderTarget(E);else if(Ae.__hasExternalTextures)tt.rebindTextures(E,$e.get(E.texture).__webglTexture,$e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qe=E.depthTexture;if(Ae.__boundDepthTexture!==Qe){if(Qe!==null&&$e.has(Qe)&&(E.width!==Qe.image.width||E.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(E)}}let Le=E.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Te=!0);let Ze=$e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?J=Ze[G][Q]:J=Ze[G],$=!0):E.samples>0&&tt.useMultisampledRTT(E)===!1?J=$e.get(E).__webglMultisampledFramebuffer:Array.isArray(Ze)?J=Ze[Q]:J=Ze,Y.copy(E.viewport),W.copy(E.scissor),ue=E.scissorTest}else Y.copy(be).multiplyScalar(fe).round(),W.copy(Ye).multiplyScalar(fe).round(),ue=z;if(Q!==0&&(J=D),_e.bindFramebuffer(O.FRAMEBUFFER,J)&&_e.drawBuffers(E,J),_e.viewport(Y),_e.scissor(W),_e.setScissorTest(ue),$){let Ae=$e.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ae.__webglTexture,Q)}else if(Te){let Ae=G;for(let Le=0;Le<E.textures.length;Le++){let Ze=$e.get(E.textures[Le]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Le,Ze.__webglTexture,Q,Ae)}}else if(E!==null&&Q!==0){let Ae=$e.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ae.__webglTexture,Q)}X=-1};function ah(E){let G=$e.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=Rt.textureFormatReadable(E.format),G.__typeReadable=Rt.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,Q,J,$,Te,Be,Ae=0){if(!(E&&E.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=$e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ze=_e.getBoundFramebuffer(O.READ_FRAMEBUFFER);_e.bindFramebuffer(O.READ_FRAMEBUFFER,Le);try{let Qe=E.textures[Ae],gt=Qe.format,He=Qe.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ae);let pt=ah(Qe);if(pt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-J&&Q>=0&&Q<=E.height-$&&O.readPixels(G,Q,J,$,ve.convert(gt),ve.convert(He),Te)}finally{_e.bindFramebuffer(O.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(E,G,Q,J,$,Te,Be,Ae=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=$e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Be!==void 0&&(Le=Le[Be]),Array.isArray(Le)&&(Le=Le[0]),Le)if(G>=0&&G<=E.width-J&&Q>=0&&Q<=E.height-$){let Ze=_e.getBoundFramebuffer(O.READ_FRAMEBUFFER);_e.bindFramebuffer(O.READ_FRAMEBUFFER,Le);let Qe=E.textures[Ae],gt=Qe.format,He=Qe.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ae);let pt=ah(Qe);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Yt),O.bufferData(O.PIXEL_PACK_BUFFER,Te.byteLength,O.STREAM_READ),O.readPixels(G,Q,J,$,ve.convert(gt),ve.convert(He),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(O.READ_FRAMEBUFFER,Ze);let Dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Tf(O,Dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Yt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Te),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Yt),O.deleteSync(Dt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,Q=0){let J=Math.pow(2,-Q),$=Math.floor(E.image.width*J),Te=Math.floor(E.image.height*J),Be=G!==null?G.x:0,Ae=G!==null?G.y:0;tt.setTexture2D(E,0),_e.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,Be,Ae,$,Te),_e.unbindTexture()},this.copyTextureToTexture=function(E,G,Q=null,J=null,$=0,Te=0){let Be,Ae,Le,Ze,Qe,gt,He,pt,Yt,Dt=E.isCompressedTexture?E.mipmaps[Te]:E.image;if(Q!==null)Be=Q.max.x-Q.min.x,Ae=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,Ze=Q.min.x,Qe=Q.min.y,gt=Q.isBox3?Q.min.z:0;else{let yt=Math.pow(2,-$);Be=Math.floor(E.width*yt),Ae=Math.floor(E.height*yt),E.isDataArrayTexture?Le=Dt.depth:E.isData3DTexture?Le=Math.floor(Dt.depth*yt):Le=1,Ze=0,Qe=0,gt=0}J!==null?(He=J.x,pt=J.y,Yt=J.z):(He=0,pt=0,Yt=0);let Pt=ve.convert(G.format),gn=ve.convert(G.type),ze;G.isData3DTexture?(tt.setTexture3D(G,0),ze=O.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(tt.setTexture2DArray(G,0),ze=O.TEXTURE_2D_ARRAY):(tt.setTexture2D(G,0),ze=O.TEXTURE_2D),_e.activeTexture(O.TEXTURE0),_e.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,G.flipY),_e.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),_e.pixelStorei(O.UNPACK_ALIGNMENT,G.unpackAlignment);let An=_e.getParameter(O.UNPACK_ROW_LENGTH),St=_e.getParameter(O.UNPACK_IMAGE_HEIGHT),hs=_e.getParameter(O.UNPACK_SKIP_PIXELS),xn=_e.getParameter(O.UNPACK_SKIP_ROWS),Ta=_e.getParameter(O.UNPACK_SKIP_IMAGES);_e.pixelStorei(O.UNPACK_ROW_LENGTH,Dt.width),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dt.height),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,Ze),_e.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,gt);let zi=E.isDataArrayTexture||E.isData3DTexture,fs=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let yt=$e.get(E),un=$e.get(G),Kn=$e.get(yt.__renderTarget),Ut=$e.get(un.__renderTarget);_e.bindFramebuffer(O.READ_FRAMEBUFFER,Kn.__webglFramebuffer),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let sn=0;sn<Le;sn++)zi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.get(E).__webglTexture,$,gt+sn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.get(G).__webglTexture,Te,Yt+sn)),O.blitFramebuffer(Ze,Qe,Ze+Be,Qe+Ae,He,pt,He+Be,pt+Ae,O.DEPTH_BUFFER_BIT,O.NEAREST);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||$e.has(E)){let yt=$e.get(E),un=$e.get(G);_e.bindFramebuffer(O.READ_FRAMEBUFFER,U),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let Kn=0;Kn<Le;Kn++)zi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,yt.__webglTexture,$,gt+Kn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yt.__webglTexture,$),fs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,un.__webglTexture,Te,Yt+Kn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,un.__webglTexture,Te),$!==0?O.blitFramebuffer(Ze,Qe,Ze+Be,Qe+Ae,He,pt,He+Be,pt+Ae,O.COLOR_BUFFER_BIT,O.NEAREST):fs?O.copyTexSubImage3D(ze,Te,He,pt,Yt+Kn,Ze,Qe,Be,Ae):O.copyTexSubImage2D(ze,Te,He,pt,Ze,Qe,Be,Ae);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else fs?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(ze,Te,He,pt,Yt,Be,Ae,Le,Pt,gn,Dt.data):G.isCompressedArrayTexture?O.compressedTexSubImage3D(ze,Te,He,pt,Yt,Dt.width,Dt.height,Le,Pt,Dt.data):O.texSubImage3D(ze,Te,He,pt,Yt,Be,Ae,Le,Pt,gn,Dt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Te,He,pt,Be,Ae,Pt,gn,Dt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Te,He,pt,Dt.width,Dt.height,Pt,Dt.data):O.texSubImage2D(O.TEXTURE_2D,Te,He,pt,Be,Ae,Pt,gn,Dt);_e.pixelStorei(O.UNPACK_ROW_LENGTH,An),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,St),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,hs),_e.pixelStorei(O.UNPACK_SKIP_ROWS,xn),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,Ta),Te===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&O.generateMipmap(ze),_e.unbindTexture()},this.initRenderTarget=function(E){$e.get(E).__webglFramebuffer===void 0&&tt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?tt.setTextureCube(E,0):E.isData3DTexture?tt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?tt.setTexture2DArray(E,0):tt.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){q=0,H=0,j=null,_e.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Ru=(i,e,t)=>new k(i,e,t),Xe={t:{value:0},camP:{value:Ru(0,0,0)},mir:{value:0},res:{value:new Me(1,1)},ref:{value:null},refOn:{value:0},fogC:{value:new et(.012,.014,.022)},fogK:{value:.006},dP:{value:Array.from({length:6},()=>Ru(0,-99,0))},dC:{value:Array.from({length:6},()=>Ru(0,0,0))},lmR:{value:8},tarj:{value:0},amb:{value:new et(.17,.21,.3)},suel:{value:new et(.1,.085,.08)},exc:{value:0},inf:{value:0}};async function Fl(i){let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);if(!("DecompressionStream"in self))throw Error("navegador antiguo");return await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var Is="uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/330.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+3.6);}return s;}",Ls="uniform vec3 fogC;uniform float fogK;vec3 nie(vec3 c,float d){return mix(c,fogC,1.-exp(-d*fogK));}";function Ol(i){let e=new DataView(i),t=e.getUint32(0,!0);return{J:JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),b:4+t,buf:i}}var t_=aa.fromHalfFloat;function dd(i,e,t,n){let s=i.J[e],r=s.n,a=new Ht,o=(m,S)=>new m(i.buf.slice(i.b+S[0],i.b+S[0]+S[1]*m.BYTES_PER_ELEMENT)),l=o(Int16Array,s.p),c=o(Uint16Array,s.uv),h=o(Uint16Array,s.lm),f=o(Int8Array,s.nr),d=o(Uint8Array,s.col),p=o(Uint8Array,s.em),g=new Int16Array(r*16),_=new Float32Array(r*8),x=new Uint16Array(r*8),v=new Int8Array(r*16),T=new Uint8Array(r*16),u=new Float32Array(r*12),M=new Uint32Array(r*6);for(let m=0;m<r;m++){let S=Math.pow(2,p[3*r+m]-128)/255;for(let C=0;C<4;C++){let R=m*4+C;for(let P=0;P<3;P++)g[R*4+P]=l[P*r*4+R],v[R*4+P]=f[P*r+m],T[R*4+P]=d[P*r+m],u[R*3+P]=p[P*r+m]*S;for(let P=0;P<2;P++)_[R*2+P]=t_(c[P*r*4+R]),x[R*2+P]=h[P*r*4+R]}M.set([m*4,m*4+1,m*4+2,m*4,m*4+2,m*4+3],m*6)}a.setAttribute("position",new Ve(g,4)),a.setAttribute("normal",new Ve(v,4,!0)),a.setAttribute("uv",new Ve(_,2)),a.setAttribute("uvl",new Ve(x,2,!0)),a.setAttribute("col",new Ve(T,4,!0)),a.setAttribute("emi",new Ve(u,3)),a.setIndex(new Ve(M,1));let b=[];s.g.forEach(([m,S,C],R)=>{a.addGroup(S*6,C*6,R),b.push(n_(m,e,t,n))});let y=new Ne(a,b);return y.position.set(...s.c),y.scale.setScalar(s.s),y.frustumCulled=!1,y.updateMatrixWorld(),y.matrixAutoUpdate=!1,y}function n_(i,e,t,n){let s=["asfalto","acera","losa","albero"].includes(i)&&(e==="A"||e==="B"),r=["ladrillo","crema","revoco"].includes(i),a={coche:.9,cristal:1.3,ventanas:1.7,bajos:1.1,liso:.12}[i]||0,o={coche:"liso",cristal:"liso"}[i]||i,l=["ladrillo","crema","acera","asfalto","losa","albero","hormigon","revoco"].includes(i),c=i==="calca";return new rt({name:i,glslVersion:vt,...c?{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}:{},uniforms:{...Xe,tC:{value:t[o]},tN:{value:l?t[o+"_n"]:null},tE:{value:t[o+"_e"]||t[o]},tL:{value:t["L"+e]},tR:{value:t.ruido},env:{value:n},bri:{value:a}},defines:{...s?{SUELO:1}:{},...i==="asfalto"?{ASF:1}:{},...i==="albero"?{ALB:1}:{},...r?{MURO:1}:{},...c?{CAL:1}:{},...a&&e!=="D"?{BRI:1}:{},...l?{NM:1}:{},...["ventanas","bajos"].includes(i)?{EMT:1}:{},...i==="rotulos"?{ROT:1}:{},...i==="mosaico"?{MOS:1}:{},...i==="cesped"?{CES:1}:{},...e==="D"?{EST:1}:{},...e==="C"?{TUN:1}:{}},vertexShader:"in vec2 uvl;in vec3 col,emi;out vec2 u,ul;out vec3 vc,ve,wp,wn;void main(){u=uv;ul=uvl;vc=col*1.4167;ve=emi;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;wn=normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec2 u,ul;in vec3 vc,ve,wp,wn;out vec4 o;uniform sampler2D tC,tN,tE,tL,tR,ref;uniform samplerCube env;uniform vec3 camP;uniform vec2 res;uniform float mir,refOn,bri,lmR,t;${Is}${Ls}
  void main(){
   #ifdef SUELO
   if(mir>.5) discard;
   #endif
   if(mir>.5&&wp.y<.0) discard;
   vec3 V=camP-wp;float d=length(V);V/=d;vec3 N=normalize(wn);vec4 tc=texture(tC,u);vec3 a=tc.rgb;
   #ifdef CAL
   if(mir>.5||tc.a<.02) discard;
   #endif
   #ifdef MURO
   // manchas grandes, churretes de lluvia y z\xF3calo sucio: rompen la repetici\xF3n del material
   float mu=dot(abs(N),vec3(wp.z,0.,wp.x));float m1=texture(tR,vec2(mu*.031,wp.y*.043)+.3).r,m2=texture(tR,vec2(mu*.45,wp.y*.022)).r;a*=(.72+1.15*m1)*(.86+.55*m2)*mix(.72,1.,smoothstep(.1,1.6,wp.y));
   #endif
   #ifdef SUELO
   float m3=texture(tR,wp.xz*.021+.17).r,m4=texture(tR,wp.zx*.13).r;a*=(.70+1.1*m3)*(.88+.45*m4);
   #endif
   #ifdef MOS
   a*=1.25*vec3(1.,.90,.80);
   #endif
   a*=vc;vec3 l=texture(tL,ul).rgb;l=l*l*lmR;
   #ifdef TUN
   l=mix(vec3(dot(l,vec3(.33))),l,.25)*3.0+.010;
   #elif !defined(EST)
   l*=1.9;
   #endif
   #ifdef EST
   l*=5.;
   #endif
   vec3 nt=vec3(0.,0.,1.);float ro=.8;
   #ifdef NM
   vec3 q=texture(tN,u).rgb;ro=q.b;vec2 b=(q.rg*2.-1.)*exp(-d*.045);
   vec3 dx=dFdx(wp),dy=dFdy(wp);vec2 ux=dFdx(u),uy=dFdy(u);vec3 Tt=normalize(dx*uy.y-dy*ux.y+1e-6),Bt=normalize(dy*ux.x-dx*uy.x+1e-6);vec3 N2=normalize(N+Tt*b.x+Bt*b.y);
   #else
   vec3 N2=N;
   #endif
   vec3 c;
   #ifdef CES
   vec2 g=wp.xz-vec2(0.,-234.5);float f1=smoothstep(-.06,.06,sin((g.y/5.25+.0)*3.14159)),f2=smoothstep(-.05,.05,sin(g.x/5.67*3.14159));float fr=mix(f1,1.-f1,f2*.55);{vec3 t1=texture(tC,g*.35).rgb,t2=texture(tC,g*.083).rgb;a=mix(t1,vec3(dot(t2,vec3(.33)))*vec3(.62,1.25,.42),smoothstep(6.,45.,d)*.85);}a*=mix(.84,1.13,fr);a*=mix(.88,1.10,texture(tR,g*.03).r*2.);if(abs(g.x)>36.||abs(g.y)>55.)a*=vec3(.95,.86,1.);
   vec2 fw=fwidth(g);float wx=max(.06,.62*fw.x),wy=max(.06,.62*fw.y),w=max(.06,.40*length(fw));vec2 A=abs(g);float ln=0.;
   #define LI(x) (1.-smoothstep(w*.8,w*1.5,abs(x)))
   #define LX(x) (1.-smoothstep(wx*.8,wx*1.5,abs(x)))
   #define LY(x) (1.-smoothstep(wy*.8,wy*1.5,abs(x)))
   bool en=A.x<34.1&&A.y<52.6;if(en){ln=max(LX(A.x-34.),LY(A.y-52.5));ln=max(ln,LY(g.y));ln=max(ln,LI(length(g)-9.15));ln=max(ln,1.-smoothstep(.12,.2,length(g)));
    if(A.y>36.-wy*1.5){if(A.x<20.2)ln=max(ln,LY(A.y-36.));if(A.y>36.)ln=max(ln,LX(A.x-20.16));}
    if(A.y>47.-wy*1.5){if(A.x<9.2)ln=max(ln,LY(A.y-47.));ln=max(ln,LX(A.x-9.16));}
    float r=length(vec2(A.x,A.y-41.5));if(A.y<36.)ln=max(ln,LI(r-9.15));ln=max(ln,1.-smoothstep(.12,.2,r));}
   a=mix(vec3(dot(a,vec3(.3,.6,.1))),a,.42)*vec3(1.28,1.18,.52);c=mix(a*1.42,vec3(.80),ln*.92)*l*1.1;
   #else
   vec3 L=l*(1.+.5*dot(N2-N,vec3(.3,.7,.4)))+dyn(wp,N2);c=a*L;
   #endif
   vec3 e=ve;
   #ifdef ROT
   c=vc*L;
   #endif
   #ifdef EMT
   vec3 x=texture(tE,u).rgb;e*=x*x;
   #endif
   #ifdef ROT
   e*=texture(tE,u).rgb;
   #endif
   c+=e;
   #ifdef BRI
   if(mir<.5){vec3 R=reflect(-V,N);float F=.05+.95*pow(1.-max(dot(N,V),0.),5.);
   #ifdef EMT
   F*=1.-smoothstep(.02,.10,dot(tc.rgb,vec3(.33)));
   #endif
   c+=textureLod(env,vec3(R.x,R.y,R.z),1.).rgb*F*bri;}
   #endif
   #ifdef SUELO
   float ch=smoothstep(.62,.74,texture(tR,wp.xz*.047+.11).r*1.9-.12);
   #ifndef ASF
   ch*=.0;
   #endif
   float rr=mix(.42+ro*.45,.03,ch);float F=.03+.97*pow(1.-max(V.y,0.),4.6);F*=mix(.55,1.,ch);
   #ifdef ALB
   F*=.12;
   #endif
vec2 s=gl_FragCoord.xy/res;s.y=1.-s.y;s+=mix(b,vec2(0.),ch*.93)*vec2(.05,.09);
   float lo=rr*4.6;vec3 r=vec3(0.);float an=.012+rr*.11;for(int i=-2;i<=2;i++)r+=textureLod(ref,s+vec2(0.,float(i)*an*.5),lo).rgb*(i==0?.28:.18);
   c=c*mix(1.,.45,ch)+r*F*mix(.95,1.35,ch)*refOn;
   #endif
   #ifdef CAL
   o=vec4(nie(c,d),tc.a);
   #else
   o=vec4(nie(c,d),1.);
   #endif
  }`})}var i_={0:[0],1:[1,0],2:[2,6,10,2],3:[3],4:[4,7,4,8],5:[5,8,4,5]},s_=[1,1,.27,.45,.3,.85,.24,.3,.42,.62,.37,.3,.42],r_=[[1.09,.87,1.61],[1.34,1.13,1.6],[.87,.8,1.27]];function pd(i,e,t){let n=i.J.nb,s=i.J.fr,r=i.J.na,a=r+2,o=i.J.tipos,l=o.length,c=(Y,W)=>new Y(i.buf.slice(i.b+W[0],i.b+W[0]+W[1]*Y.BYTES_PER_ELEMENT)),h=c(Int16Array,i.J.q),f=s*n*8,d=new Float32Array(l*a*f);for(let Y=0;Y<l;Y++){let W=Y*a*f,ue=Y*r*f;for(let z=0;z<r*f;z++)d[W+z]=h[ue+z]/32767;let N=Y>=9&&Y<=11,ne=new k(N?-.572:-.633,N?.988:.977,N?.058:.1),te=new k(N?-.175:-.202,N?1.375:1.427,-.01),ce=new En,fe=new En,Ee=new k,st=new k,be=new k,Ye=(z,K,ie)=>{K.set(d[z],d[z+1],d[z+2],d[z+3]).normalize(),ie.set(d[z+4],d[z+5],d[z+6]).multiplyScalar(4)};for(let z=0;z<s;z++){let K=W+r*f+z*n*8,ie=W+3*f+z*n*8;for(let oe=0;oe<n*8;oe++)d[K+oe]=d[ie+oe];Ye(ie+144,ce,be),Ee.copy(te).applyQuaternion(ce).add(be),Ye(ie+160,ce,be),st.copy(ne).applyQuaternion(ce).add(be).sub(Ee).normalize(),fe.setFromUnitVectors(st,be.set(-.34,.4,.8).normalize());for(let oe=18;oe<24;oe++){let xe=ie+oe*8,ge=K+oe*8;Ye(xe,ce,be),be.sub(Ee).applyQuaternion(fe).add(Ee).multiplyScalar(.25),ce.premultiply(fe),d.set([ce.x,ce.y,ce.z,ce.w,be.x,be.y,be.z],ge)}}for(let z=0;z<s;z++){let K=W+(r+1)*f+z*n*8,ie=W+2*f+z*n*8,oe=Math.sin(z/s*6.2832)*.26;for(let xe=0;xe<n*8;xe++)d[K+xe]=d[ie+xe];for(let xe of[-1,1]){let ge=xe<0?18:7;Ye(ie+ge*8,ce,be),Ee.set(xe<0?te.x:-te.x,te.y,te.z).applyQuaternion(ce).add(be),Ye(ie+(ge+2)*8,ce,be),st.set(xe<0?ne.x:-ne.x,ne.y,ne.z).applyQuaternion(ce).add(be).sub(Ee).normalize();let Ge=xe*.52;be.set(Ge*Math.cos(oe)+.8*Math.sin(oe),.8*Math.cos(oe)-Ge*Math.sin(oe),.28).normalize(),fe.setFromUnitVectors(st,be);for(let De=ge;De<ge+6;De++){let Fe=ie+De*8,Oe=K+De*8;Ye(Fe,ce,be),be.sub(Ee).applyQuaternion(fe).add(Ee).multiplyScalar(.25),ce.premultiply(fe),d.set([ce.x,ce.y,ce.z,ce.w,be.x,be.y,be.z],Oe)}}}}let p=new Zi(d,n*2,l*a*s,Rn,Dn);p.needsUpdate=!0;let g=Y=>new rt({glslVersion:vt,uniforms:{...Xe,tb:{value:p},tG:{value:t.gente},tD:{value:t.dorsal},imp:{value:0}},defines:{NW:Y?2:4,CERCA:Y?0:1},vertexShader:`
   in float mt;in vec2 tu;in vec4 jo,we;in vec4 iP,iA,iC1,iC2,iL,iK,iM;uniform sampler2D tb;out vec3 n,wp,rp;out vec2 u;flat out float m,ca;flat out vec4 c1,c2,vk;out vec4 vl;
   vec4 F(int c,float f){return texelFetch(tb,ivec2(c,int(f)),0);}
   vec3 giro(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
   void main(){float f=fract(iA.z)*${s}.;float f0=floor(f),f1=mod(f0+1.,${s}.),k=f-f0;float b=(iA.x*${a}.+iA.y)*${s}.;vec3 co=vec3(0.);float mb=0.,m0=0.,m1_=0.,mk_=0.;if(iM.z>.01){float g_=fract(iM.y)*${s}.;m0=floor(g_);mk_=g_-m0;m1_=mod(m0+1.,${s}.);mb=(iA.x*${a}.+iM.x)*${s}.;m0+=mb;m1_+=mb;vec3 P=vec3(0.,iC2.w*.54,0.);co=giro(normalize(F(0,m0)),P)+F(1,m0).xyz*4.-giro(normalize(F(0,b+f0)),P)-F(1,b+f0).xyz*4.;co*=iM.z;}
    vec3 p=position,nn=normal,q=vec3(0.),g=vec3(0.),q2=vec3(0.);float W=0.;
    for(int i=0;i<NW;i++){float w=we[i];if(w<.01)continue;W+=w;int c=int(jo[i])*2;vec4 a0=F(c,b+f0),a1=F(c,b+f1);if(dot(a0,a1)<0.)a1=-a1;vec4 r=normalize(mix(a0,a1,k));vec3 t=mix(F(c+1,b+f0).xyz,F(c+1,b+f1).xyz,k)*4.;vec3 qq=giro(r,p)+t;if(iM.z>.01){int h=c/2;if(h==0||(h>=13&&h<=16)||h>=24){vec4 a2=F(c,m0),a3=F(c,m1_);if(dot(a2,a3)<0.)a3=-a3;vec4 r3=normalize(mix(a2,a3,mk_));qq=mix(qq,giro(r3,p)+mix(F(c+1,m0).xyz,F(c+1,m1_).xyz,mk_)*4.,iM.z);if(iM.z>.5)r=r3;}else qq+=co;}q+=w*qq;g+=w*giro(r,nn);
     #if CERCA
     if(iK.w>.004){float bb=(iA.x*${a}.+floor(iK.z))*${s}.+floor(fract(iK.z)*${s}.);vec4 r2=normalize(F(c,bb));q2+=w*(giro(r2,p)+F(c+1,bb).xyz*4.);}
     #endif
     }
    #if CERCA
    if(iK.w>.004)q=mix(q,q2,iK.w);
    #endif
    q/=W;q*=iA.w;if(mt>1.5){}if(mt>1.5&&iK.x<.5)q=vec3(0.,-50.,0.);float c=cos(iP.w),s=sin(iP.w);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);wp=R*q+iP.xyz;n=R*normalize(g+vec3(0.,1e-5,0.));rp=position;m=mt;u=tu;ca=iA.x;c1=iC1;c2=iC2;vl=iL;vk=iK;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`precision highp float;precision highp sampler2DArray;in vec3 n,wp,rp;in vec2 u;flat in float m,ca;flat in vec4 c1,c2,vk;in vec4 vl;out vec4 o;uniform vec3 camP,amb,suel;uniform float mir,imp;uniform sampler2D tD;uniform sampler2DArray tG;${Is}${Ls}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
   void main(){vec3 N=normalize(n),V=normalize(camP-wp);if(imp>.5)V=vec3(0.,0.,1.);if(dot(N,V)<0.)N=normalize(N-1.2*dot(N,V)*V);vec3 a;float sp=.10,H=c2.w;vec2 r=vec2(rp.x/H,rp.y/H);
    if(m>1.5){float v=u.y,s=step(.5,fract(u.x*2.2+(vk.x>1.5?.25:0.)));vec3 r0=vec3(.55,.012,.030),b0=vec3(.80,.78,.75);a=vk.x>2.5?mix(vec3(.03),r0,step(.62,fract(u.x*2.2))):mix(r0,b0,s);float px=u.x*46.,py=v*16.;a*=.62+.42*abs(sin(px*3.1416+floor(py)*1.57))*(.7+.3*sin(py*6.283));sp=.03;}
    else{vec4 t=texture(tG,vec3(u,ca));a=t.rgb;if(m<.5&&t.a>.02&&vk.y>.5){float L=dot(t.rgb,vec3(.33))/.52;vec3 c=c1.rgb;bool cla=c1.g>.25;vec3 cb=cla?vec3(.52,.012,.03):vec3(.78,.76,.73);
       if(vk.y<1.5){ // camiseta de juego: vivos en cuello y mangas, dorsal
        if(abs(r.x)>.150&&abs(r.x)<.158)c=cb;if(r.y>.838)c=cb;if(cla&&abs(r.x)>.092&&abs(r.x)<.101&&r.y<.78)c=cb;
        if(rp.z<0.&&abs(r.x)<.07&&r.y>.665&&r.y<.765){float q=texture(tD,vec2((floor(c1.w*7.99)+.5-r.x/.15)/8.,.5+(r.y-.665)/.10*.5)).r;c=mix(c,cb,q);}
       }else if(vk.y<2.5){float s=step(.5,fract(r.x*12.+.25));c=mix(vec3(.55,.014,.03),vec3(.76,.74,.71),s);}
       a=mix(a,c*L,t.a);}
     if(u.x>.5)sp=.22;}
    float ld_=vl.w;vec3 ld=normalize(vl.xyz+vec3(0.,.0001,0.));vec3 lc=mix(vec3(1.,.76,.50),vec3(.95,.98,1.),step(9.,ld_));if(ld_>9.)ld_-=10.;
    float df=max(dot(N,ld)*.72+.28,0.),hs=N.y*.5+.5,ao=mix(.38,1.,smoothstep(-.1,1.15,wp.y-(wp.y-rp.y)*1.));
    vec3 c=a*(lc*ld_*df*df*1.35+lc*ld_*.10+mix(suel,amb,hs)*ao)+a*dyn(wp,N);
    vec3 HH=normalize(ld+V);c+=lc*ld_*sp*pow(max(dot(N,HH),0.),18.)*.30;float fr=pow(1.-max(dot(N,V),0.),3.5);c+=(amb*.55+lc*ld_*.35)*fr*(a*.6+.05);c=clamp(c,0.,30.);
    if(imp>.5){c=a*(.50+.60*max(dot(N,normalize(vec3(.2,.8,.6))),0.));o=vec4(c,1.);return;}
    o=vec4(nie(c,length(camP-wp)),1.);}`}),_=[g(0),g(1)],x=[26,120],v=[],T=new Ot;o.forEach((Y,W)=>[0,1].forEach(ue=>{let N=Y.lod[ue],ne=new Wt,te=c(Int16Array,N.p),ce=c(Int8Array,N.n),fe=c(Uint16Array,N.u),Ee=te.length/3,st=new Float32Array(te.length),be=new Float32Array(te.length),Ye=new Float32Array(fe.length);for(let ie=0;ie<te.length;ie++)st[ie]=te[ie]/1e4,be[ie]=ce[ie]/127;for(let ie=0;ie<fe.length;ie++)Ye[ie]=fe[ie]/8192;ne.setAttribute("position",new Ve(st,3)),ne.setAttribute("normal",new Ve(be,3)),ne.setAttribute("tu",new Ve(Ye,2)),ne.setAttribute("mt",new Ve(Float32Array.from(c(Uint8Array,N.m)),1)),ne.setAttribute("jo",new Ve(Float32Array.from(c(Uint8Array,N.j)),4)),ne.setAttribute("we",new Ve(c(Uint8Array,N.w),4,!0)),ne.setIndex(new Ve(c(Uint16Array,N.i),1));let z={};for(let ie of["iP","iA","iC1","iC2","iL","iK","iM"])z[ie]=new Mt(new Float32Array(x[ue]*4),4),z[ie].setUsage(Pn),ne.setAttribute(ie,z[ie]);ne.instanceCount=0;let K=new Ne(ne,_[ue]);K.frustumCulled=!1,T.add(K),v.push({M:K,g:ne,at:z,n:0,mx:x[ue],k:W,L:ue})}));let u=new Wt;u.setAttribute("position",new Ve(new Float32Array([-1,0,1,1,0,1,1,0,-1,-1,0,-1]),3)),u.setIndex([0,1,2,0,2,3]);let M=new Mt(new Float32Array(420*4),4);u.setAttribute("iP",M),u.instanceCount=0;let b=new Mt(new Float32Array(420*4),4);u.setAttribute("iD",b),b.setUsage(Pn);let y=new Ne(u,new rt({glslVersion:vt,side:Ct,uniforms:{mir:Xe.mir},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,vertexShader:"in vec4 iP,iD;out vec2 q;flat out float f;void main(){vec2 d=iD.xy,s=vec2(-d.y,d.x);q=vec2(position.x*.62,mix(-.62,1.95,position.z*.5+.5));f=iD.z;vec2 w=d*q.y+s*q.x;gl_Position=projectionMatrix*viewMatrix*vec4(iP.xyz+vec3(w.x,.012,w.y),1.);}",fragmentShader:"precision mediump float;in vec2 q;flat in float f;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;float c=length(q*vec2(1./.40,1./.34)),h=.66*pow(max(1.-c*.72,0.),1.15)+.30*(1.-smoothstep(.2,1.,c));float y=max(q.y,0.)/1.8,an=.17+.10*y;float l=(1.-smoothstep(an*.35,an*1.7,abs(q.x)))*smoothstep(-.12,.12,q.y)*(1.-smoothstep(.15,1.,y))*.62*f;o=vec4(.010,.008,.012,1.-(1.-min(h,.86))*(1.-l));}"}));y.frustumCulled=!1,y.renderOrder=2,T.add(y);let m=900,S=new Wt;S.setAttribute("position",new Ve(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)),S.setIndex([0,1,2,0,2,3]);let C={};for(let Y of["iP","iQ","iL"])C[Y]=new Mt(new Float32Array(m*4),4),C[Y].setUsage(Pn),S.setAttribute(Y,C[Y]);S.instanceCount=0;let R=new rt({glslVersion:vt,uniforms:{...Xe,tC:{value:null}},vertexShader:"in vec4 iP,iQ,iL;out vec2 u;out vec3 lz,w;uniform vec3 camP;uniform float mir;void main(){vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w))),la=dot(vec2(v.y,-v.x),vec2(sin(iP.w),cos(iP.w)));vec2 q=position.xy;p.xz+=vec2(v.y,-v.x)*q.x;p.y+=q.y;float f=iQ.y;if(fr<0.)f+=1.;u=vec2((iQ.x+q.x/1.15+.5)/16.,(f+q.y/2.3)/8.);float I=iL.w;vec3 c=mix(vec3(1.,.74,.48),vec3(.92,.97,1.),step(9.,I));if(I>9.)I-=10.;lz=c*I*.62+vec3(.02,.025,.04);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in vec3 lz,w;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${Is}${Ls}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 a=c.rgb/max(c.a,.01);o=vec4(nie(a*(lz+dyn(w,vec3(0.,.3,0.))),length(camP-w)),1.);}`}),P=new Ne(S,R);P.frustumCulled=!1,T.add(P);let I=o.map(Y=>Y.h);function D(Y,W,ue,N=75,ne=13,te=99,ce=9){let fe=Math.hypot(ue.x,ue.z)||1,Ee=ue.x/fe,st=ue.z/fe;for(let z of v)z.n=0;let be=0,Ye=0;for(let z of Y){if(z.ocu)continue;let K=z.x-W.x,ie=z.z-W.z,oe=Math.hypot(K,ie);if(oe>N&&!z.jug||oe<.55)continue;if(oe>2){let Fe=K*Ee+ie*st;if(Fe<-.4||Math.abs(K*st-ie*Ee)>Fe*ce+1.3)continue}if(oe>te&&!z.jug&&z.co!==void 0){if(Ye>=m)continue;let Fe=Ye++*4;C.iP.array.set([z.x,z.y+(z.a>3&&!z.mo?Math.abs(Math.sin(z.f*12.57))*.1:0),z.z,z.rr??z.r],Fe),C.iQ.array.set([z.co,(z.loc?z.mo:z.a<2)?(z.loc?z.pf:z.f)*2%1<.5?4:6:z.a>3?2:0,0,0],Fe),C.iL.array.set(z.l||(z.l=e(z.x,z.y,z.z)),Fe);continue}let xe=v[z.k*2+(oe<ne?0:1)];if(xe.n>=xe.mx&&(xe=v[z.k*2+1]),xe.n>=xe.mx)continue;let ge=xe.n++*4,Ge=xe.at,De=z.rr??z.r;Ge.iP.array.set([z.x,z.y,z.z,De],ge),Ge.iM.array.set(z.loc&&z.a>1&&z.mk>.01&&z.fila===void 0?[z.fw,z.pf,z.mk,0]:[0,0,0,0],ge);{z.va===void 0&&(z.va=z.anti||z.bfl?0:(z.f*97|0)%4,z.g=z.f,z.fp=z.f);let Fe=i_[z.a],Oe=z.fila??(z.loc&&z.a<2?z.mo?z.fw:2:z.bfl&&z.a>3?12:z.a===0&&z.cor2?9:(z.ben||z.bd)&&z.a===5?5:Fe[z.va%Fe.length]),mt=((z.f-z.fp)%1+1)%1;z.fp=z.f;{let O=Xe.t.value;z.roA!==Oe&&(z.roA!==void 0&&O-(z.tv||-9)<.2&&(z.kv=z.roA+Math.min(.999,z.gA||0),z.tc=O),z.roA=Oe),z.tv=O,z.mx=z.tc===void 0?0:Math.max(0,1-(O-z.tc)/.42),z.mx=z.mx*z.mx*(3-2*z.mx)}z.g=(z.g+(z.loc&&z.a<2&&!z.mo?z.dt_*.2:mt*s_[Oe]))%1,z.gA=z.fila!==void 0?z.f:z.loc&&z.mo&&z.a<2?z.pf:z.g,Ge.iA.array.set([z.k,Oe,z.gA,z.e],ge)}if(Ge.iC1.array.set(z.c1,ge),Ge.iC2.array.set([z.c2[0],z.c2[1],z.c2[2],I[z.k]],ge),z.ro_[2]=z.kv||0,z.ro_[3]=z.mx,Ge.iK.array.set(z.ro_,ge),Ge.iL.array.set(z.l||(z.l=e(z.x,z.y,z.z)),ge),be<420&&oe<46){let Fe=z.l,Oe=Math.hypot(Fe[0],Fe[2])||1,mt=Math.min(1,Oe/(Math.abs(Fe[1])*.6+Oe+.01));b.array.set([-Fe[0]/Oe,-Fe[2]/Oe,Fe[3]>9?.25:mt*Math.min(1,Fe[3]*.9),0],be*4),M.array.set([z.x,z.y,z.z,0],be++*4)}}for(let z of v)if(z.eq&&(z.eq.geometry.instanceCount=z.n,z.eq.visible=z.n>0),z.g.instanceCount=z.n,z.M.visible=z.n>0,z.n)for(let K in z.at)z.at[K].clearUpdateRanges(),z.at[K].addUpdateRange(0,z.n*4),z.at[K].needsUpdate=!0;if(S.instanceCount=Ye,P.visible=Ye>0&&!!R.uniforms.tC.value,Ye)for(let z in C)C[z].clearUpdateRanges(),C[z].addUpdateRange(0,Ye*4),C[z].needsUpdate=!0;u.instanceCount=be,y.visible=be>0,M.needsUpdate=b.needsUpdate=!0}let U=20,V=new En,q=new k,H=new k,j=(Y,W,ue,N,ne)=>{let te=((Y*a+W)*s+ue)*n*8+(ne?9:U)*8;V.set(d[te],d[te+1],d[te+2],d[te+3]).normalize();let ce=Y>=9&&Y<=11;return N.set((ce?-.572:-.633)*(ne?-1:1),ce?.988:.977,ce?.058:.1).applyQuaternion(V),N.x+=d[te+4]*4,N.y+=d[te+5]*4,N.z+=d[te+6]*4,N};function X(Y,W,ue){if(Y.roA===void 0)return null;let N=(Y.gA%1+1)%1*s,ne=Math.floor(N)%s;j(Y.k,Y.roA,ne,q,ue).lerp(j(Y.k,Y.roA,(ne+1)%s,H,ue),N-Math.floor(N)),Y.mx>.004&&q.lerp(j(Y.k,Math.floor(Y.kv),Math.floor(Y.kv%1*s),H,ue),Y.mx);let te=Y.rr??Y.r,ce=Math.cos(te),fe=Math.sin(te),Ee=Y.e;return W.set(Y.x+(ce*q.x+fe*q.z)*Ee,Y.y+q.y*Ee,Y.z+(-fe*q.x+ce*q.z)*Ee),W}function ee(Y,W){let ue=(N,ne)=>Math.atan2(Math.sin(ne-N),Math.cos(ne-N));for(let N of Y){if(N.dt_=W,N.fijo||N.gr||N.cap||N.fila!==void 0){N.loc=0;continue}if(N.ocu&&!N.mo){N.ax=void 0;continue}if(N.ax===void 0||Math.abs(N.x-N.ax)+Math.abs(N.z-N.az)>.9){N.ax=N.x,N.az=N.z,N.vx=N.vx||0,N.vz=N.vz||0,N.rr===void 0&&(N.rr=N.r),N.loc=1,N.pf=N.pf??N.f,N.mk=N.mk||0,N.fw=N.fw??0;continue}let ne=Math.min(1,W*7);N.vx+=((N.x-N.ax)/W-N.vx)*ne,N.vz+=((N.z-N.az)/W-N.vz)*ne,N.ax=N.x,N.az=N.z;let te=Math.hypot(N.vx,N.vz);N.mo=N.mo?te>.16:te>.34;let ce=N.k===12?2:N.k>=9&&N.k<=11?1:0;if(N.mo){let fe=te>(N.fw===9?1.85:2.1)?9:te<(N.fw===1?.98:.86)?1:0;fe!==N.fw&&(N.tw=(N.tw||0)+W)>.3?(N.fw=fe,N.tw=0):fe===N.fw&&(N.tw=0),N.pf=(N.pf+te*W/(r_[ce][N.fw===9?2:N.fw]*N.e))%1,N.rr+=ue(N.rr,Math.atan2(N.vx,N.vz))*Math.min(1,W*5)}else N.rr+=ue(N.rr,N.r)*Math.min(1,W*3.5);N.mk+=((N.mo?1:0)-N.mk)*Math.min(1,W*7)}}{let Y=[],W=[],ue=[],N=[],ne=[],te=(K,ie,oe,xe)=>{K.applyMatrix4(ie);let ge=Y.length/3,Ge=K.attributes.position,De=K.attributes.normal,Fe=K.index;for(let Oe=0;Oe<Ge.count;Oe++)Y.push(Ge.getX(Oe),Ge.getY(Oe),Ge.getZ(Oe)),W.push(De.getX(Oe),De.getY(Oe),De.getZ(Oe)),ue.push(...oe),N.push(xe);for(let Oe=0;Oe<Fe.count;Oe++)ne.push(ge+Fe.getX(Oe))},ce=(K,ie,oe,xe=1,ge=1,Ge=1,De=0,Fe=0,Oe=0)=>new Et().compose(new k(K,ie,oe),new En().setFromEuler(new mi(De,Fe,Oe)),new k(xe,ge,Ge)),fe=[.012,.018,.045,1],Ee=[.016,.016,.019,1],st=[.05,.05,.056,1];te(new si(1,20,12,0,6.2832,0,1.72),ce(-.016,1.705,.012,.146,.15,.172),fe,5),te(new si(1,20,6,0,3.1416,.72,.5),ce(-.016,1.735,.035,.156,.15,.172,-.35),[.1,.12,.14,1],5),te(new na(1,.09,6,22,3.1416),ce(-.016,1.7,.012,.146,.146,.16,1.5708),st,5),te(new zt(1,1,1,18,1),ce(-.016,1.6,-.06,.105,.13,.085),Ee,5);for(let[K,ie,oe,xe]of[[1.39,.225,.18,.28],[1.13,.215,.182,.32]])te(new zt(1,1,1,20,1),ce(0,K,0,ie,xe,oe),K>1.3?fe:Ee,K>1.3?3:2);te(new qn(1,1,1),ce(0,1.43,.176,.22,.055,.03),[.62,.62,.62,1],3),te(new qn(1,1,1),ce(0,1.43,-.178,.27,.07,.03),[.62,.62,.62,1],3);for(let K of[-1,1])te(new si(1,12,8),ce(K*.235,1.415,-.01,.095,.085,.1),Ee,K<0?18:7),te(new si(1,10,8),ce(K*.42,1.215,-.04,.065,.06,.065),st,K<0?19:8),te(new zt(.078,.062,.4,12,1,!1,-1.35,2.7),ce(K*.1,.32,.012,1,1,1),Ee,K<0?25:14);te(new zt(.62,.62,1.02,14,1,!0,-.42,.84),ce(.2,.6,-.2),[.55,.62,.68,.3],-1),te(new zt(.622,.622,.15,14,1,!0,-.4,.8),ce(.2,.83,-.2),[.015,.03,.1,.95],-1);for(let K of[.1,1.1])te(new zt(.622,.622,.03,14,1,!0,-.42,.84),ce(.2,K,-.2),[.04,.04,.045,1],-1);let be=new Wt,Ye=[v[26],v[27]],z=K=>{let ie=new Wt;ie.setAttribute("position",new Ve(new Float32Array(Y),3)),ie.setAttribute("normal",new Ve(new Float32Array(W),3)),ie.setAttribute("col",new Ve(new Float32Array(ue),4)),ie.setAttribute("hu",new Ve(new Float32Array(N),1)),ie.setIndex(ne);for(let xe of["iP","iA","iL","iK"])ie.setAttribute(xe,K.at[xe]);ie.instanceCount=0;let oe=new Ne(ie,new rt({glslVersion:vt,side:Ct,transparent:!0,uniforms:{...Xe,tb:{value:p}},vertexShader:`in vec4 col,iP,iA,iL,iK;in float hu;uniform sampler2D tb;out vec3 n,w;out vec4 c,l;vec4 F(int c,float f){return texelFetch(tb,ivec2(c,int(f)),0);}vec3 giro(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}void main(){c=col;l=iL;float f=fract(iA.z)*${s}.,f0=floor(f),f1=mod(f0+1.,${s}.),k=f-f0,b=(iA.x*${a}.+iA.y)*${s}.;vec3 q=position,m=normal;if(hu>-.5){int h=int(hu+.5)*2;vec4 a0=F(h,b+f0),a1=F(h,b+f1);if(dot(a0,a1)<0.)a1=-a1;vec4 r=normalize(mix(a0,a1,k));q=giro(r,q)+mix(F(h+1,b+f0).xyz,F(h+1,b+f1).xyz,k)*4.;m=giro(r,m);}q*=iA.w;float C=cos(iP.w),s=sin(iP.w);mat3 R=mat3(C,0.,-s,0.,1.,0.,s,0.,C);w=R*q+iP.xyz;n=R*m;if(iK.y<8.5)w=vec3(0.,-90.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`precision highp float;in vec3 n,w;in vec4 c,l;out vec4 o;uniform vec3 camP,amb,suel;${Is}${Ls}void main(){vec3 N=normalize(n),V=camP-w;float d=length(V);V/=d;if(dot(N,V)<0.)N=-N;float I=l.w>9.?l.w-10.:l.w;vec3 L=normalize(l.xyz+vec3(0.,.0001,0.)),lc=vec3(1.,.82,.60)*I;float k=max(dot(N,L)*.7+.3,0.);vec3 q=c.rgb*(lc*k*k*1.3+mix(suel,amb,N.y*.5+.5)+dyn(w,N));float F=pow(1.-max(dot(N,V),0.),4.);q+=(lc*.5+amb)*(F*.45+.03)+lc*pow(max(dot(N,normalize(L+V)),0.),50.)*.7+dyn(w,normalize(N+V))*.05;o=vec4(nie(q,d),min(1.,c.a+F*.4*step(c.a,.5)));}`}));oe.frustumCulled=!1,oe.renderOrder=3,T.add(oe),K.eq=oe};Ye.forEach(z)}return{andares:ee,mano:X,grupo:T,pinta:D,lotes:v,mats:_,alturas:I,lejanos:R,som:y,FM:P}}function md(i){let e={type:dn,magFilter:Bt,minFilter:Bt,depthBuffer:!1},t,n=[],s=null,r=new ji(-1,1,1,-1,0,1),a=new Ne(new Zt(2,2));a.frustumCulled=!1;let o=new Wi;o.add(a);let l="out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",c=(g,_,x)=>new rt({glslVersion:vt,uniforms:_,vertexShader:l,fragmentShader:"precision highp float;in vec2 v;out vec4 o;"+g,depthTest:!1,depthWrite:!1,...x}),h=c("uniform sampler2D t;uniform vec2 px;uniform float um;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=min(texture(t,v+q*px).rgb,vec3(40.));}c*=.25;if(um>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(um*.5,um*2.,m);}o=vec4(c,1.);}",{t:{value:null},px:{value:new Me},um:{value:0}}),f=c("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture(t,v).rgb*4.;for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=texture(t,v+q*px).rgb*2.;c+=texture(t,v+(i<2?vec2(q.x,0.):vec2(0.,q.x))*px*2.).rgb;}o=vec4(c/16.,1.);}",{t:{value:null},px:{value:new Me}},{blending:As,transparent:!0}),d=c(`uniform sampler2D t,b;uniform vec2 res;uniform float s,vi,ne,fl,dof;
   vec3 agx(vec3 c){c=max(c,0.);const mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);const mat3 I=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);const mat3 R=mat3(vec3(.6274,.0691,.0164),vec3(.3293,.9195,.0880),vec3(.0433,.0113,.8956));const mat3 Q=mat3(vec3(1.6605,-.1246,-.0182),vec3(-.5876,1.1329,-.1006),vec3(-.0728,-.0083,1.1187));c=A*(R*c);c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.28));c=mix(vec3(l),c,1.28);c=I*c;c=pow(max(vec3(0.),c),vec3(2.2));return clamp(Q*c,0.,1.);}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   void main(){vec2 d=v-.5;float r=dot(d,d);vec2 ca=d*r*.0035;vec3 c=vec3(texture(t,v+ca).r,texture(t,v).g,texture(t,v-ca).b);vec3 g=texture(b,v).rgb;if(dof>0.){c=mix(c,g*1.6,dof);}c+=g*.07;c*=1.-vi*smoothstep(.10,.62,r);c=agx(c*EXPO);float l=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(0.),ne);c=mix(c,vec3(1.),fl);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*res+fract(s)*91.)-.5)*.014;o=vec4(c,1.);}`.replace("c=agx(c*EXPO)","c=agx(c*ex)").replace("uniform float s,","uniform float ex,s,"),{t:{value:null},b:{value:null},ex:{value:1},s:{value:0},res:{value:new Me},vi:{value:.75},ne:{value:1},fl:{value:0},dof:{value:0}}),p=(g,_)=>{a.material=g,i.setRenderTarget(_),i.render(o,r)};return{fi:d.uniforms,tam(g,_,x){t&&t.dispose(),n.forEach(u=>u.dispose()),t=new rn(g,_,{...e,depthBuffer:!0,samples:x}),n=[];let v=g,T=_;for(let u=0;u<5;u++)v=Math.max(2,v>>1),T=Math.max(2,T>>1),n.push(new rn(v,T,e));d.uniforms.res.value.set(g,_)},get S(){return t},fin(g,_=null){let x=i.autoClear;i.autoClear=!1;let v=t;n.forEach((T,u)=>{h.uniforms.t.value=v.texture,h.uniforms.px.value.set(.5/v.width,.5/v.height),h.uniforms.um.value=u?0:g,p(h,T),v=T});for(let T=n.length-1;T>0;T--)f.uniforms.t.value=n[T].texture,f.uniforms.px.value.set(1/n[T].width,1/n[T].height),p(f,n[T-1]);d.uniforms.t.value=t.texture,d.uniforms.b.value=n[0].texture,p(d,_),i.autoClear=x}}}function gd(i,e,t,n){let s=new Ot,r=(g,_)=>new g(i.buf.slice(i.b+_[0],i.b+_[0]+_[1]*g.BYTES_PER_ELEMENT)),a=[],o=g=>`in vec4 iP,iL;in vec2 iR;${g?"in vec2 ha;":""}out vec2 u;out vec3 w,n;out vec4 l;out float ao,br;uniform float t;void main(){u=uv;l=iL;float c=cos(iR.x),s=sin(iR.x);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);vec3 p=position;float h=max(p.y-2.,0.);float v=t*.9+iP.x*.35+iP.z*.21;p.xz+=vec2(sin(v),cos(v*.83))*h*h*.0011;${g?"float q=t*2.3+position.x*2.1+position.z*1.7+iP.x;p+=vec3(sin(q),sin(q*1.31+1.),cos(q*.87))*.018*(.6+.4*sin(t*.37+iP.z));ao=ha.x*1.275;br=ha.y*1.275;":"ao=mix(1.,.62,smoothstep(2.4,5.5,position.y));br=1.;"}n=R*normal;w=R*(p*iP.w)+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,l="vec3 cie(vec3 N){float a=dot(N,vec3(.70,.16,-.62));vec3 c=mix(vec3(.085,.085,.10),vec3(.21,.235,.31),N.y*.5+.5);return c+vec3(.30,.19,.13)*pow(max(a,0.),2.);}",c=new rt({glslVersion:vt,side:Ct,alphaToCoverage:!0,uniforms:{...Xe,tC:{value:t.hojas}},vertexShader:o(1),fragmentShader:`precision highp float;in vec2 u;in vec3 w,n;in vec4 l;in float ao,br;out vec4 o;uniform sampler2D tC;uniform vec3 camP;uniform float mir;${Is}${Ls}${l}
   void main(){vec2 dx=dFdx(u*2048.),dy=dFdy(u*2048.);float lod=.5*log2(max(max(dot(dx,dx),dot(dy,dy)),1.));vec4 t=texture(tC,u,-.35);float a=t.a*(1.+max(lod-.5,0.)*.24);a=clamp((a-.42)/max(fwidth(a),.0001)+.5,0.,1.);if(a<.06)discard;
   vec3 N=normalize(n),V=camP-w;float d=length(V);V/=d;vec3 Ld=normalize(l.xyz+vec3(0.,.001,0.));vec3 al=t.rgb*br*.92;al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,.70)*vec3(1.,.97,.92);float k=max(dot(N,Ld)*.62+.38,0.);
   // luz que atraviesa la hoja: a contraluz del cielo encendido y de la farola
   float con=pow(max(dot(-V,normalize(vec3(.74,.10,-.66))),0.),3.)*.9+pow(max(dot(-V,Ld),0.),2.)*l.w*.10;
   vec3 c=al*(vec3(1.,.76,.50)*l.w*k*k*.56*mix(.22,1.,ao)+cie(N)*ao*1.75+dyn(w,N)*mix(.35,1.,ao))+al*al*vec3(1.5,1.7,.7)*con*ao*.30;
   o=vec4(nie(c,d),mir>.5?1.:a);}`}),h=g=>new rt({glslVersion:vt,uniforms:{...Xe,tC:{value:t[g==="pl"?"corteza_pl":"corteza_ja"]}},vertexShader:o(0),fragmentShader:`precision highp float;in vec2 u;in vec3 w,n;in vec4 l;in float ao,br;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${Is}${Ls}${l}void main(){vec3 N=normalize(n);vec3 a=texture(tC,u).rgb;vec3 Ld=normalize(l.xyz+vec3(0.,.001,0.));float k=max(dot(N,Ld)*.8+.2,0.),d=length(camP-w);vec3 c=a*(vec3(1.,.76,.50)*l.w*k*.60+cie(N)*ao*1.35+dyn(w,N));o=vec4(nie(c,d),1.);}`}),f={pl:h("pl"),ja:h("ja"),na:h("na")};i.J.forEach((g,_)=>{let x=e.filter(b=>b[4]===_);if(!x.length)return;let v=x.length,T=new Float32Array(v*4),u=new Float32Array(v*2),M=new Float32Array(v*4);g.lod.forEach((b,y)=>{let m=(S,C,R)=>{let P=r(S,C),I=new Float32Array(P.length);for(let D=0;D<P.length;D++)I[D]=P[D]/R;return I};for(let S of[0,1]){let C=new Wt;if(C.setAttribute("position",new Ve(m(Int16Array,S?b.hp:b.p,2e3),3)),C.setAttribute("normal",new Ve(m(Int8Array,S?b.hn:b.n,127),3)),C.setAttribute("uv",new Ve(S?m(Uint16Array,b.hu,65535):m(Int16Array,b.u,4096),2)),S){C.setAttribute("ha",new Ve(m(Uint8Array,b.ha,255),2));let I=C.attributes.position.count/4,D=new Uint16Array(I*6);for(let U=0;U<I;U++)D.set([U*4,U*4+1,U*4+2,U*4,U*4+2,U*4+3],U*6);C.setIndex(new Ve(D,1))}else C.setIndex(new Ve(r(Uint16Array,b.i),1));let R={iP:new Mt(new Float32Array(v*4),4),iL:new Mt(new Float32Array(v*4),4),iR:new Mt(new Float32Array(v*2),2)};for(let I in R)R[I].setUsage(Pn),C.setAttribute(I,R[I]);C.instanceCount=0;let P=new Ne(C,S?c:f[g.e]);P.frustumCulled=!1,s.add(P),a.push({X:P,g:C,at:R,lo:y,M:x})}})});for(let g of e){let _=g[4]>4?2.6:5.2,x=n(g[0],g[1]+_*g[3]-1.3,g[2],1);g.l=x,g.c=0}let d=1e9,p=1e9;return{G:s,L:e,pon(g,_,x,v,T,u=9){let M=Math.round(Math.atan2(x,v)*14)+u*1e3;if(!(!T&&Math.hypot(g-d,_-p)<.5&&s.userData.a===M)){d=g,p=_,s.userData.a=M;{let b=Math.hypot(x,v)||1;x/=b,v/=b}for(let b of e){let y=b[0]-g,m=b[2]-_,S=Math.hypot(y,m);b.c=S>26?1:S<23?0:b.c;{let C=y*x+m*v;b.v=S<7||C>-3&&Math.abs(y*v-m*x)<Math.max(C,0)*(u+.06)+5.5}}for(let b of a){let y=0;for(let m of b.M)m.v&&m.c===b.lo&&(b.at.iP.array.set([m[0],m[1],m[2],m[3]],y*4),b.at.iL.array.set(m.l,y*4),b.at.iR.array.set([m[5],0],y*2),y++);if(b.g.instanceCount=y,b.X.visible=y>0,y)for(let m in b.at)b.at[m].needsUpdate=!0}}}}}function xd(){let i=window.CYCAudio,e=self.OfflineAudioContext||self.webkitOfflineAudioContext,t="?v=6",n,s,r,a=!1,o={},l={},c={};function h(){if(a||(i.enter(),!i.wake()))return;n=i.ac,s=n.createGain(),s.gain.value=.95;let y=n.createDynamicsCompressor();y.threshold.value=-12,y.ratio.value=5,s.connect(y),y.connect(i.out),a=!0,r=n.createGain(),r.gain.value=0;for(let[m,S]of[[.17,.34],[.31,.24],[.52,.15]]){let C=n.createDelay(1),R=n.createGain(),P=n.createBiquadFilter();C.delayTime.value=m,R.gain.value=S,P.type="lowpass",P.frequency.value=2200,r.connect(C),C.connect(P),P.connect(R),R.connect(s)}}function f(y,m=.8,{t:S=0,pan:C=0,rate:R=1,corte:P=0,eco:I=0}={}){if(!a||!l[y]||m<.004)return 0;let D=n.createBufferSource(),U=n.createGain();D.buffer=l[y],D.playbackRate.value=R,U.gain.value=m;let V=D;if(P){let q=n.createBiquadFilter();q.type="lowpass",q.frequency.value=P,V.connect(q),V=q}if(C&&n.createStereoPanner){let q=n.createStereoPanner();q.pan.value=Math.max(-1,Math.min(1,C)),V.connect(q),V=q}return V.connect(U),U.connect(s),I&&U.connect(r),D.start(S||n.currentTime),D.buffer.duration/R}function d(y,m,S,C,R,P="sine"){let I=n.createOscillator(),D=n.createGain();I.type=P,I.frequency.setValueAtTime(m,y),I.frequency.exponentialRampToValueAtTime(S,y+C),D.gain.setValueAtTime(1e-4,y),D.gain.exponentialRampToValueAtTime(R,y+.004),D.gain.exponentialRampToValueAtTime(1e-4,y+C),I.connect(D),D.connect(s),I.start(y),I.stop(y+C+.03)}let p=.52,g=[[[0,1,1],[1,1,1],[2,1,1],[2.5,1,1],[3,1,1],[4,0,1],[4.5,0,1],[5,0,1],[5.5,0,1],[6.5,1,1],[7,1,1]],[[0,1,0],[1,1,1],[2,1,0],[3,1,1],[4,1,0],[5,1,1],[6,1,0],[6.5,1,0],[7,1,1]]],_=0,x=0,v=0,T=0,u=16e3,M=0,b=[];return{ini:h,toca:f,yt:!1,get on(){return a},get listo(){return!!c.gente},mete(y){y.connect(s),y.connect(r)},async trae(y){try{let m=await(await fetch(y+"lista.json"+t)).json();await Promise.all(Object.entries(m).map(async([S,C])=>{let R=await fetch(y+C+t);if(!R.ok)return;let P=await R.arrayBuffer();if(e)try{l[S]=await new e(1,1,44100).decodeAudioData(P.slice(0));return}catch{}o[S]=P}))}catch{}},async prepara(){if(a){await Promise.all(Object.keys(o).map(async y=>{try{l[y]=await n.decodeAudioData(o[y])}catch{}})),o={};for(let y of["gente","grada"])if(l[y]){let m=n.createBufferSource(),S=n.createBiquadFilter(),C=n.createGain();m.buffer=l[y],m.loop=!0,S.type="lowpass",S.frequency.value=8e3,C.gain.value=0,m.connect(S),S.connect(C),C.connect(s),m.start(0,y==="gente"?Math.random()*20:0),c[y]={g:C,f:S}}}},fondo(y,m,S=9e3,C=.5){let R=c[y];R&&(R.g.gain.setTargetAtTime(m,n.currentTime,C),R.f.frequency.setTargetAtTime(S,n.currentTime,C))},eco(y){a&&r.gain.setTargetAtTime(y,n.currentTime,.4)},paso(y=.05,m=0){a&&d(n.currentTime,m?150:120,m?70:58,.06,y*1.6)},pita(){f("pito",.5,{eco:1})},tin(){f("vaso",.75,{rate:.97+Math.random()*.06})},bip(){if(!a)return;let y=n.currentTime;d(y,1560,1559,.1,.1,"square"),d(y+.14,2090,2089,.16,.1,"square"),d(y+.45,140,60,.09,.5),d(y+.62,110,50,.13,.5)},trago(){if(!a)return;let y=n.currentTime;for(let m=0;m<3;m++)d(y+m*.42,210,130,.13,.1)},bengala(y=.5,m=0){f("bengala",y,{pan:m,rate:.9+Math.random()*.25})},petardo(y=.6,m=0){f("petardo",y,{pan:m,rate:.85+Math.random()*.3})},cohete(y=.6,m=0){f(Math.random()<.5?"cohete":"cohete2",y,{pan:m})},rugido(y=.5,m=4){f("rugido",Math.min(1,y*1.1),{rate:m>5?.94:1.05,eco:1})},palmas(y=.5){if(!a)return;let m=n.currentTime;for(let S=0;S<3;S++)f("palmas"+(1+S),y,{t:m+S*.24})},palmada(y=.6){f("palmas"+(1+(Math.random()*3|0)),y,{pan:Math.random()*.6-.3})},sirena(y,m=1,S=0){if(!a)return;if(!this.si){if(y<.004)return;let U=n.createOscillator(),V=n.createOscillator(),q=n.createBiquadFilter(),H=n.createBiquadFilter(),j=n.createGain();U.type="sawtooth",V.type="square",q.type="bandpass",q.frequency.value=1350,q.Q.value=.8,H.type="lowpass",H.frequency.value=3200,j.gain.value=0,U.connect(q),V.connect(q),q.connect(H),H.connect(j),j.connect(s),j.connect(r),U.start(),V.start(),this.si={o:U,o2:V,g:j,h:H}}let C=n.currentTime,R=this.si,P=S?C*3.1%1:C*.31%1,I=S?P<.5?P*2:2-P*2:P<.38?Math.sin(P/.38*1.5708):Math.cos((P-.38)/.62*1.5708),D=(560+I*880)*m;R.o.frequency.setTargetAtTime(D,C,.012),R.o2.frequency.setTargetAtTime(D*1.004,C,.012),R.g.gain.setTargetAtTime(y,C,.06),R.h.frequency.setTargetAtTime(900+Math.min(1,y*9)*3400,C,.1)},calla_s(){this.si&&this.si.g.gain.setTargetAtTime(0,n.currentTime,.3)},corazon(){f("latido",.8)},canto(y,m,S=16e3){v=y,T=m,u=S},pulso(){if(!a)return 0;let y=n.currentTime;for(;b.length&&b[0]<y-.4;)b.shift();let m=0;for(let S of b)S<=y&&(m=Math.max(m,Math.exp(-(y-S)*9)));return m},calla(y=1.5){a&&s.gain.setTargetAtTime(0,n.currentTime,y/3)},abre(){a&&s.gain.setTargetAtTime(.95,n.currentTime,.2)},late(){if(!a||!l.bombo1)return;let y=n.currentTime;if(!v||this.yt){_=0;return}for(_<y-.5&&(_=y+.1,x=0);_<y+.7;){let m=g[(x/4|0)%2];for(let[S,C,R]of m){let P=_+S*p+Math.random()*.008;C&&(f(x%2?"bombo1":"bombo2",T*.95,{t:P,corte:u,eco:1}),b.push(P)),R&&v>1&&f("palmas"+(1+(Math.random()*3|0)),T*.8,{t:P,corte:u,eco:1,pan:Math.random()*.5-.25})}v>1&&x%4===3&&f("rugido",T*.3,{t:_+7*p,rate:1.12,corte:u,eco:1}),x++,_+=8*p}}}}function vd(i,e){let t=window.CYCAudio,n=null,s=null,r=null,a=null,o=!1,l=!1,c=t.mute,h=!1,f=()=>{if(!n||c||h||!l)return;let p=n.play();p&&p.catch&&p.catch(()=>{})},d=()=>{if(n||!i.on)return;a=t.ac,n=new Audio(e),n.loop=!0,n.preload="auto",n.setAttribute("playsinline","");let p=a.createMediaElementSource(n);s=a.createBiquadFilter(),r=a.createGain(),s.type="lowpass",s.frequency.value=3500,r.gain.value=0,p.connect(s),s.connect(r),i.mete(r),n.onplaying=()=>{i.yt=o=!0},n.onpause=n.onerror=()=>{i.yt=o=!1}};return{sale(){l=!0;try{d(),f()}catch(p){console.error(p)}},nivel(p,g=16e3,_=.4){r&&(r.gain.setTargetAtTime(p,a.currentTime,_),s.frequency.setTargetAtTime(g,a.currentTime,_))},mudo(p){if(c=p,!n){!p&&l&&this.sale();return}p?n.pause():f()},pausa(p){h=p,n&&(p?n.pause():f())},get suena(){return o},get el(){return n}}}var In=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n},Zn=(i,e=1)=>{let t=new Wr(i);return e&&(t.colorSpace=hn),t.anisotropy=8,t},is="uniform vec3 fogC;uniform float fogK;",xr="uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/330.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+3.6);}return s;}";function Ni(i){return new rt({glslVersion:vt,side:i.dos?Ct:ri,uniforms:{...Xe,tC:{value:i.map||a_()},tE:{value:i.emi||o_()},c:{value:new et(...i.c||[1,1,1])},l1:{value:new k(...i.l||[.3,1,.5]).normalize()},li:{value:new et(...i.li||[.5,.4,.3])},am:{value:new et(...i.am||[.1,.09,.09])},env:{value:i.env||null},bri:{value:i.bri||0}},defines:{...i.env?{ENV:1}:{}},vertexShader:"out vec2 u;out vec3 n,w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`precision highp float;in vec2 u;in vec3 n,w;out vec4 o;uniform sampler2D tC,tE;uniform vec3 c,l1,li,am,camP;uniform float bri;uniform samplerCube env;${xr}${is}void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 V=camP-w;float d=length(V);V/=d;vec4 t=texture(tC,u);vec3 a=t.rgb*c;float k=max(dot(N,l1)*.7+.3,0.);vec3 q=a*(am+li*k*k+dyn(w,N))+texture(tE,u).rgb;float F=.05+.95*pow(1.-max(dot(N,V),0.),5.);
  #ifdef ENV
  q+=textureLod(env,reflect(-V,N),1.).rgb*F*bri;
  #else
  q+=li*bri*pow(max(dot(normalize(l1+V),N),0.),40.);
  #endif
  o=vec4(mix(q,fogC,1.-exp(-d*fogK)),1.);}`})}var _d,yd,a_=()=>_d||(_d=Zn(In(2,2,i=>{i.fillStyle="#fff",i.fillRect(0,0,2,2)}))),o_=()=>yd||(yd=Zn(In(2,2,i=>{i.fillStyle="#000",i.fillRect(0,0,2,2)})));function Pu(i,e){let t=new Wt;t.setAttribute("position",new Ve(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=new Mt(new Float32Array(i*4),4),s=new Mt(new Float32Array(i*4),4);n.setUsage(Pn),s.setUsage(Pn),t.setAttribute("iP",n),t.setAttribute("iC",s),t.instanceCount=0;let r=e==="humo",a=new rt({glslVersion:vt,uniforms:{...Xe,tR:{value:r?l_():null}},transparent:!0,depthWrite:!1,blending:r?es:As,vertexShader:`in vec4 iP,iC;out vec2 q;out vec4 c;out float d,s;uniform float t;void main(){q=position.xy;c=iC;vec4 v=viewMatrix*vec4(iP.xyz,1.);d=-v.z;s=iP.x*3.7+iP.w;vec2 e=position.xy;${r?"float a=fract(iC.a*17.3)*6.28+t*.05;e=mat2(cos(a),sin(a),-sin(a),cos(a))*e;":""}v.xy+=e*iP.w;v.z+=${r?"0.":"min(.35,d*.02)"};gl_Position=projectionMatrix*v;}`,fragmentShader:r?"precision highp float;in vec2 q;in vec4 c;in float d,s;out vec4 o;uniform sampler2D tR;void main(){float n=texture(tR,q*.5+.5).r;float a=n*c.a*smoothstep(.6,3.5,d);if(a<.004)discard;o=vec4(c.rgb*(.55+.8*n),a);}":"precision highp float;in vec2 q;in vec4 c;in float d,s;out vec4 o;void main(){float r=length(q);if(r>1.)discard;float g=pow(1.-r,3.)*.16+exp(-r*r*70.)*1.3;o=vec4(c.rgb*g*c.a*exp(-d*.008),1.);}"}),o=new Ne(t,a);o.frustumCulled=!1,o.renderOrder=r?5:6;let l=0;return{M:o,limpia(){l=0},pon(c,h,f,d,p,g,_,x){l>=i||(n.array.set([c,h,f,d],l*4),s.array.set([p,g,_,x],l*4),l++)},sube(){t.instanceCount=l,o.visible=l>0,n.needsUpdate=s.needsUpdate=!0}}}function l_(){let e=new Float32Array(16384),t=1,n=0;for(let a=0;a<5;a++){let o=3<<a,l=Array.from({length:(o+1)*(o+1)},Math.random);for(let c=0;c<128;c++)for(let h=0;h<128;h++){let f=h/128*o,d=c/128*o,p=f|0,g=d|0,_=f-p,x=d-g;_=_*_*(3-2*_),x=x*x*(3-2*x);let v=(T,u)=>l[u*(o+1)+T];e[c*128+h]+=t*((v(p,g)*(1-_)+v(p+1,g)*_)*(1-x)+(v(p,g+1)*(1-_)+v(p+1,g+1)*_)*x)}n+=t,t*=.55}let s=new Uint8Array(16384*4);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=Math.hypot(o/128*2-1,a/128*2-1),c=Math.max(0,1-l);s[(a*128+o)*4]=255*Math.min(1,Math.max(0,(e[a*128+o]/n-.28)*1.75+.42*c*c)*Math.min(1,c*1.7)*Math.min(1,c*1.7)),s[(a*128+o)*4+3]=255}let r=new Zi(s,128,128);return r.magFilter=r.minFilter=Bt,r.needsUpdate=!0,r}function Iu(i,e,t,n,s,r=[.335,1.31,-1.29,.385,.324]){let a=new Wt;a.setAttribute("position",new Ve(new Float32Array(n.p),3)),a.setAttribute("normal",new Ve(new Float32Array(n.n),3)),a.setAttribute("uv",new Ve(new Float32Array(n.u),2)),a.setAttribute("id",new Ve(new Float32Array(n.m),1)),a.setIndex(n.i);let o=new Float32Array(i.length*4),l=new Float32Array(i.length*4),c=new Float32Array(i.length*4);i.forEach((d,p)=>{o.set([d[0],0,d[1],d[2]],p*4),l.set([d[3],d[4],d[5],p],p*4),c.set(t(d[0],.2,d[1]),p*4)}),a.setAttribute("iP",new Mt(o,4)),a.setAttribute("iC",new Mt(l,4)),a.setAttribute("iL",new Mt(c,4)),a.instanceCount=i.length;let h=new Ne(a,new rt({glslVersion:vt,side:Ct,uniforms:{...Xe,env:{value:e},m:{value:s},ru_:{value:new It(r[0],r[1],r[2],r[3])},ry_:{value:r[4]}},vertexShader:"in float id;in vec4 iP,iC,iL;out vec3 n,w,r;out vec2 u;out vec4 l;flat out vec4 c;flat out float d;void main(){r=position;u=uv;d=id;c=iC;l=iL;float al=max(0.,sin(iC.a*2.3));vec3 p=position;p.y+=.10*al*smoothstep(.5,1.,position.y);p*=vec3(1.,1.+.03*al,1.+.045*sin(iC.a*1.7));p.xz*=iP.w;n=normal;n.xz*=iP.w;n=mat3(modelMatrix)*n;w=(modelMatrix*vec4(p+iP.xyz,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;uniform vec4 ru_;uniform float ry_;in vec3 n,w,r;in vec2 u;in vec4 l;flat in vec4 c;flat in float d;out vec4 o;uniform vec3 camP;uniform samplerCube env;uniform sampler2D m;uniform float mir;${xr}${is}
   void main(){vec3 N=normalize(n),V=camP-w;float D=length(V);V/=D;if(d>.5&&dot(N,V)<0.)N=-N;if(d<.5&&!gl_FrontFacing)discard;vec3 a=c.rgb,e=vec3(0.);float F0=.045,gl=1.,pin=1.,oc=1.,ru=.0;
    if(d<.5){float q=min(length(vec2(r.y-ru_.x,r.z-ru_.y)),length(vec2(r.y-ru_.x,r.z-ru_.z)));if(abs(r.x)>.5&&q<ru_.w)discard;vec4 t=texture(m,u,-.5);pin=clamp((t.a-.4)/.6,0.,1.);a=mix(t.rgb*t.rgb*1.15,c.rgb,pin);gl=mix(1.15,1.,pin);if(pin<.5&&dot(t.rgb,vec3(.33))<.16&&r.y<.60)gl=.12;a*=1.-.5*smoothstep(.36,.30,q-.05)*step(.5,abs(r.x));oc=mix(.30,1.,smoothstep(.16,.62,r.y));}
    else if(d<1.5){a=vec3(.016);gl=.10;oc=.55;float q=length(vec2(r.y-ry_,r.z-(r.z>0.?ru_.y:ru_.z)));if(abs(q-.28)<.004)a*=.4;}
    else if(d<2.5){float q=length(u),b=atan(u.y,u.x)+c.a;float ra=smoothstep(.16,.30,abs(sin(b*2.5))*(.55+q*2.2)-.0)*step(.062,q)*step(q,.212);float bo=1.-smoothstep(.004,.010,abs(q-.215));a=mix(vec3(.34,.345,.35),vec3(.012),ra);a+=bo*.10;gl=mix(.55,.05,ra);if(q<.032)a=vec3(.06);oc=.7;N=normalize(N+vec3(0.,u*1.6)*(1.-ra)*.6);}
    else if(d<3.5){a=vec3(.008);gl=0.;oc=.3;}
    else{pin=1.;}
    float k=max(dot(N,normalize(l.xyz))*.8+.2,0.);vec3 cie=mix(vec3(.030,.028,.028),vec3(.25,.26,.32),pow(N.y*.5+.5,1.6))*oc;
    vec3 q=a*(vec3(1.,.76,.50)*l.w*(k*k*1.0+.05)*mix(.6,1.,oc)+cie*1.25+dyn(w,N)*oc)+e;
    // barniz: reflejo del cielo y de la calle, m\xE1s fuerte al bies
    vec3 R=reflect(-V,N);float F=F0+(1.-F0)*pow(1.-max(dot(N,V),0.),5.);vec3 rf=textureLod(env,R,mix(.4,1.2,pin)).rgb;q+=rf*F*gl*1.5*mix(.45,1.,oc);
    float ndh=max(dot(normalize(normalize(l.xyz)+V),N),0.);q+=vec3(1.,.80,.55)*(pow(ndh,420.)*2.2+pow(ndh,36.)*.07*pin)*l.w*gl;
    o=vec4(mix(q,fogC,1.-exp(-D*fogK)),1.);}`}));h.frustumCulled=!1;let f=["iP","iC","iL"].map(d=>[a.attributes[d],a.attributes[d].array.slice()]);return h.pon=(d,p,g,_,x)=>{let v=0;for(let T=0;T<i.length;T++){let u=f[0][1][T*4]-d,M=f[0][1][T*4+2]-p,b=u*g+M*_;if(!(Math.hypot(u,M)>4&&(b<-2||Math.abs(u*_-M*g)>Math.max(b,0)*x+3))){for(let[y,m]of f)for(let S=0;S<4;S++)y.array[v*4+S]=m[T*4+S];v++}}a.instanceCount=v;for(let[T]of f)T.needsUpdate=!0;h.visible=h.visible&&v>0},h}function Lu(i,e,t){let n=new Ot,s=Iu([[0,0,1,.8,.81,.8]],i,()=>[.2,1,.3,1.1],e,t,[.36,1.75,-1.72,.43,.36]);s.geometry.attributes.iC.array[3]=0,s.rotation.y=Math.PI/2,n.add(s),((o,l,c,h,f,d,p,g)=>{let _=new Ne(new qn(o,l,c),Ni({c:p,bri:.6,emi:g}));return _.position.set(h,f,d),n.add(_),_})(.26,.05,1.3,.72,2.275,0,[.05,.05,.06]),n.userData.az=[-1,1].map(o=>{let l=new Ne(new zt(.095,.105,.12,16),new Yi({color:new et(.02,.1,.9)}));return l.scale.z=2.6,l.position.set(.72,2.36,o*.36),n.add(l),l});let a=new Ne(new Zt(6.6,3.1),new rt({glslVersion:vt,uniforms:{mir:Xe.mir},transparent:!0,depthWrite:!1,vertexShader:"out vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 q;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;vec2 d=max(abs(q)-vec2(2.35,.75),0.);o=vec4(0.,0.,0.,.80*(1.-smoothstep(0.,.85,length(d))));}"}));return a.rotation.x=-Math.PI/2,a.position.y=.012,a.renderOrder=2,n.add(a),n}function Du(i,e,t=1,n=[.5,.012,.03]){let s=new Ht;s.setAttribute("position",new Ve(new Float32Array(i.p),3)),s.setAttribute("uv",new Ve(new Float32Array(i.u),2)),s.setIndex(i.i),s.computeVertexNormals();{let r=new Map,a=s.attributes.position,o=s.attributes.normal;for(let l=0;l<a.count;l++){let c=[a.getX(l),a.getY(l),a.getZ(l)].map(f=>f.toFixed(4)).join(),h=r.get(c)||r.set(c,[0,0,0]).get(c);h[0]+=o.getX(l),h[1]+=o.getY(l),h[2]+=o.getZ(l)}for(let l=0;l<a.count;l++){let c=r.get([a.getX(l),a.getY(l),a.getZ(l)].map(f=>f.toFixed(4)).join()),h=Math.hypot(...c)||1;o.setXYZ(l,c[0]/h,c[1]/h,c[2]/h)}}return new Ne(s,new rt({glslVersion:vt,uniforms:{tG:{value:e},mg:{value:new et(...n)},luz:{value:1}},vertexShader:"out vec2 u;out vec3 n,v;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}",fragmentShader:`precision highp float;precision highp sampler2DArray;in vec2 u;in vec3 n,v;out vec4 o;uniform sampler2DArray tG;uniform vec3 mg;uniform float luz;void main(){vec3 N=normalize(n),V=normalize(v);vec4 t=texture(tG,vec3(u,${t}.));vec3 a=mix(t.rgb,mg*dot(t.rgb,vec3(.33))/.52,t.a);float k=max(dot(N,normalize(vec3(-.35,.75,.55)))*.65+.35,0.);vec3 c=a*(vec3(1.,.82,.62)*k*k*.85+vec3(.10,.12,.17));c+=vec3(.9,.75,.6)*pow(max(dot(N,normalize(V+vec3(-.3,.9,.4))),0.),24.)*.05+a*vec3(.5,.6,.9)*pow(1.-max(dot(N,V),0.),3.)*.35;o=vec4(c*luz,1.);}`}))}function Md(){let i=new Ot,e=(a,o,l,c)=>new Ne(new zt(o,a,l,32,1,c),null),t=(a,o,l,c,h)=>new rt({glslVersion:vt,transparent:!0,depthWrite:o>.8,side:ri,uniforms:{c:{value:new et(...a)},a:{value:o},e:{value:l}},vertexShader:"out vec3 n,v,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);p=position;gl_Position=projectionMatrix*q;}",fragmentShader:`precision highp float;in vec3 n,v,p;out vec4 o;uniform vec3 c;uniform float a,e;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}void main(){float k=abs(dot(normalize(n),v));float f=pow(1.-k,2.5);vec3 r=reflect(-v,normalize(n));float s=smoothstep(.86,.97,sin(r.x*5.+1.2)*.5+.5)*.7;float g=step(.975,h(floor(vec2(atan(p.x,p.z)*26.,p.y*420.))))*.35*e;vec3 q=c*(.55+.6*k+p.y*2.)+g*c+vec3(.5,.43,.35)*(f*.55+s*.6);${h?"{vec2 w=p.xz*620.;float m=9.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 b=floor(w)+vec2(float(i),float(j));vec2 r_=vec2(h(b),h(b+7.3));m=min(m,length(b+r_-w));}vec2 w2=p.xz*190.;float m2=9.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 b=floor(w2)+vec2(float(i),float(j));m2=min(m2,length(b+vec2(h(b+3.),h(b+9.3))-w2));}float R_=length(p.xz)/.0335;q=mix(vec3(.58,.49,.34),vec3(.66,.60,.49),smoothstep(.05,.6,m))*mix(.90,1.,smoothstep(.08,.4,m2))*mix(1.04,.70,smoothstep(.55,1.,R_));s=0.;f=0.;}":""}o=vec4(q,clamp(a+f*.6+s*.4,0.,1.));}`}),n=e(.026,.0325,.092),s=e(.0325,.0335,.018),r=e(.029,.036,.128,!0);return n.material=t([.62,.27,.02],.94,.6),s.material=t([.42,.4,.35],1,0,0,1),r.material=t([.1,.1,.11],.1,0),n.position.y=-.008,s.position.y=.046,r.position.y=.004,n.renderOrder=8,s.renderOrder=9,r.renderOrder=10,i.add(n,s,r),i}var Bl=[["Casta y coraje","#b50d1e","#f3efe6"],["Nervi\xF3n","#f3efe6","#b50d1e"],["Gol Norte","#17181c","#d9b25a"]];function Nu(i,e){let[t,n,s]=Bl[i];return In(2048,300,(r,a,o)=>{r.fillStyle=n,r.fillRect(0,0,a,o);for(let h=0;h<2;h++)for(let f=0;f<6;f++){r.fillStyle=f%2?n:s;let d=h?a-(f+1)*46-10:10+f*46;r.fillRect(d,0,46,o)}if(r.fillStyle=s,r.fillRect(290,18,a-580,10),r.fillRect(290,o-28,a-580,10),r.textAlign="center",r.textBaseline="middle",r.font="212px Jacquard",r.fillText(t,a/2,o/2+4,a-1010),e)for(let h of[395,a-395])r.drawImage(e,h-e.width/e.height*115,o/2-115,e.width/e.height*230,230);let l=r.getImageData(0,0,a,o),c=l.data;for(let h=0;h<o;h++)for(let f=0;f<a;f++){let d=f%8-4,p=(h+Math.abs(d)*.9)%7,g=.74+.34*Math.sin(p/7*3.14159)*(1-Math.abs(Math.abs(d)-2)*.12)+(Math.random()-.5)*.09,_=(h*a+f)*4;c[_]*=g,c[_+1]*=g,c[_+2]*=g}r.putImageData(l,0,0)})}function bd(){let i=new Zt(1.42,.21,70,10),e=new rt({glslVersion:vt,side:Ct,uniforms:{t:Xe.t,m:{value:null},k:{value:0}},vertexShader:"out vec2 u;out float s;uniform float t,k;float f(vec2 p){return sin(p.x*7.+t*2.6)*.012+sin(p.x*13.-t*3.4+p.y*9.)*.006+sin(p.y*22.+p.x*5.+t*1.7)*.004;}void main(){u=uv;vec3 p=position;float c=1.-pow(abs(p.x)/.71,2.);p.y-=c*.045*(1.+.15*sin(t*2.2));p.z+=f(p.xy)*(1.+k);s=(f(p.xy+vec2(.012,0.))-f(p.xy-vec2(.012,0.)))*22.+(f(p.xy+vec2(0.,.012))-f(p.xy-vec2(0.,.012)))*16.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"precision highp float;in vec2 u;in float s;out vec4 o;uniform sampler2D m;void main(){vec3 c=texture(m,u).rgb;c*=.62+s*.9;c*=.8+.2*smoothstep(0.,.12,u.y);o=vec4(c*5.2,1.);}"});return new Ne(i,e)}function zl(i){let e=new Wt,t=new Zt(1,1,9,5);t.translate(.5,-.5,0);let n=[...t.attributes.position.array],s=[...t.index.array],r=n.length/3;n.push(-.0085,.03,0,.0085,.03,0,.0085,-2.1,0,-.0085,-2.1,0),s.push(r,r+2,r+1,r,r+3,r+2),e.setAttribute("position",new Ve(new Float32Array(n),3)),e.setIndex(s);let a=new Float32Array(i.length*4),o=new Float32Array(i.length*4);i.forEach((h,f)=>{a.set([h[0],h[1],h[2],h[4]],f*4),o.set([h[3],h[5],0,0],f*4)}),e.setAttribute("iP",new Mt(a,4)),e.setAttribute("iC",new Mt(o,4)),e.instanceCount=i.length;let l=new rt({glslVersion:vt,side:Ct,uniforms:{...Xe,al:{value:0},kb:{value:1}},vertexShader:"in vec4 iP,iC;out vec3 c;out float s,d;out vec2 uf;flat out float dis,pal;uniform float t,al;uniform vec3 camP;void main(){vec3 p=position;uf=vec2(p.x,-p.y);dis=floor(fract(iC.y*7.31+iP.w*3.7)*6.);float pa=step(p.x,.0121)*step(p.y,-1.01)+step(abs(p.x),.0121)*step(.029,p.y);float w=t*(3.1+iC.y)+iP.w*6.28;float o=p.x>.02?1.:0.;p.x*=1.05;p.y*=(p.y>-1.01?.72*(1.-.35*p.x*o):1.);p.z=o*(sin(p.x*5.-w*1.9+p.y*2.)*.15*p.x+sin(p.x*9.-w*2.7)*.04);p.z+=o*p.x*(sin(p.x*7.-w*2.6+p.y*3.4)*.07);p.y+=o*(sin(w+p.x*3.)*.07-p.x*.12-.20*p.x*p.x*(.5-p.y*.9));p.x*=1.-o*.10*p.x*(1.+sin(w*.7));s=o*cos(p.x*5.-w*1.9+p.y*2.);pal=pa;float a=sin(w)*.55;float ta=.72+.36*fract(iC.y*13.7+iP.w*5.1);if(pa<.5)p.xy*=vec2(ta,ta);p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xy+vec2(0.,1.5))-vec2(0.,1.5);float y=iC.y*2.6+sin(w*.23)*.8;p.xz=mat2(cos(y),sin(y),-sin(y),cos(y))*p.xz;vec3 q=iP.xyz+p*vec3(1.);q.y-=(1.-al)*2.4;c=pa>.5?vec3(.20,.19,.18):(iC.x>.5?vec3(.62,.012,.035):vec3(.80,.79,.80));d=length(camP-q);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"precision highp float;in vec3 c;in float s,d;in vec2 uf;flat in float dis,pal;out vec4 o;uniform float kb;uniform vec3 fogC;uniform float fogK;void main(){vec3 k=c;vec3 R=vec3(.56,.012,.032),B=vec3(.80,.76,.70);if(pal<.5&&kb<.5){if(dis<1.)k=step(.5,fract(uf.y*2.5))>.5?R:B;else if(dis<2.)k=uf.y<.5?R:B;else if(dis<3.)k=mix(R,B,step(abs(uf.y-.5),.16));else if(dis<4.)k=step(.5,fract(uf.x*3.))>.5?B:R;else k=c.g>.3?B:R;float co=min(min(uf.x,1.-uf.x),min(uf.y,1.-uf.y));k*=mix(.72,1.,smoothstep(.012,.03,co));k*=.93+.07*sin(uf.x*420.)*sin(uf.y*420.);}float pl=.80+.34*s+.16*sin(uf.x*19.+uf.y*7.+s*3.);if(!gl_FrontFacing)pl*=.86;o=vec4(mix(k*(3.4*pl+.5)*kb+vec3(max(s-.6,0.))*.25*kb,fogC,1.-exp(-d*fogK)),1.);}"}),c=new Ne(e,l);return c.frustumCulled=!1,c.pos=e.attributes.iP,c.pos.setUsage(Pn),c}function Sd(){let t="#b30d22",n="#efe9dd",s=Zn(In(1536,640,_=>{let x=(u,M)=>{_.save(),_.translate(u%3*512,(u/3|0)*320),_.beginPath(),_.rect(0,0,512,320),_.clip(),M(),_.restore()},v=(u,M,b,y,m)=>{_.fillStyle=u,_.fillRect(M,b,y,m)},T=(u,M,b,y,m,S=450)=>{_.font=`700 ${b}px "Barlow Condensed",sans-serif`,_.textAlign="center",_.textBaseline="middle",m&&(_.lineJoin="round",_.lineWidth=b*.16,_.strokeStyle=m,_.strokeText(u,256,M,S)),_.fillStyle=y,_.fillText(u,256,M,S)};x(0,()=>{for(let u=0;u<8;u++)v(u%2?n:t,u*512/8,0,65,320);v(t,0,84,512,152),T("BIRIS NORTE",163,112,n)}),x(1,()=>{v("#0a6b3a",0,0,512,320),v(n,0,106.66666666666667,512,106.66666666666667)}),x(2,()=>{v(t,0,0,256,160),v(n,256,0,256,160),v(n,0,160,256,160),v(t,256,160,256,160),T("1975",166,210,n,"#17090c")}),x(3,()=>{v(n,0,0,512,320),v(t,0,0,512,46),v(t,0,274,512,46),T("GOL NORTE",166,132,t)}),x(4,()=>{v(t,0,0,512,320),_.fillStyle=n,_.beginPath(),_.moveTo(0,320),_.lineTo(0,200),_.lineTo(322,0),_.lineTo(512,0),_.lineTo(512,120),_.lineTo(190,320),_.fill(),T("NERVI\xD3N",166,142,t,n)}),x(5,()=>{v(t,0,0,512,320),_.fillStyle=n;let u=112;for(let[M,b,y]of[[74,150,170],[86,142,10],[62,96,46],[70,90,8],[42,62,28],[48,57,6],[24,38,20]])_.fillRect(u-M/2,b,M,y);_.beginPath(),_.arc(u,38,12,Math.PI,0),_.fill(),_.fillRect(u-2,8,4,20),_.fillStyle=t;for(let[M,b,y]of[[14,170,34],[14,222,34],[14,274,34]])_.fillRect(u-M/2,b,M,y);for(let M of[-19,0,19])_.beginPath(),_.arc(u+M,112,6,Math.PI,0),_.fill(),_.fillRect(u+M-6,112,12,24);_.save(),_.translate(82,0),T("SEVILLA",166,116,n,0,300),_.restore()})})),r=[[-1.5,-173.9,4.7,0,0,1.15],[3,-174.4,4.5,1,2.1,1],[6.6,-173.1,4.8,3,4,1.1],[-4.6,-173.1,4.9,2,1.2,1.1],[-7.8,-174.4,4.6,5,3.1,1.15],[10.2,-174.4,4.7,4,5.2,1.15],[-12.5,-172.4,5,3,.6,1.2],[15.2,-172.4,5,0,2.7,1.2],[-17.5,-173.9,4.8,1,4.4,1.2],[20.5,-173.9,4.8,5,1.7,1.2]],a=new Wt,o=new Zt(1,1,20,10);o.translate(.5,-.5,0);let l=[...o.attributes.position.array],c=[...o.index.array],h=l.length/3;l.push(-.022,.05,1,.022,.05,1,.022,-3.4,1,-.022,-3.4,1),c.push(h,h+2,h+1,h,h+3,h+2),a.setAttribute("position",new Ve(new Float32Array(l),3)),a.setIndex(c);let f=new Float32Array(r.length*4),d=new Float32Array(r.length*2);r.forEach((_,x)=>{f.set([_[0],_[2],_[1],_[4]],x*4),d.set([_[3],_[5]],x*2)}),a.setAttribute("iP",new Mt(f,4)),a.setAttribute("iC",new Mt(d,2)),a.instanceCount=r.length;let p=new rt({glslVersion:vt,side:Ct,uniforms:{...Xe,al:{value:0},m:{value:s}},vertexShader:`in vec4 iP;in vec2 iC;out vec2 u;out float s,d,pal;uniform float t,al;uniform vec3 camP;void main(){vec3 p=position;pal=p.z;float o=1.-p.z,f=iP.w,w=t*2.1+f;p.z=0.;
  vec2 k=vec2(mod(iC.x,3.),floor(iC.x/3.));u=(vec2(p.x,-p.y)*vec2(.996,.992)+.003+k)/vec2(3.,2.);u.y=1.-u.y;
  float x=p.x;float q=x*6.2-w*2.6-p.y*1.3;s=o*cos(q)*smoothstep(0.,.25,x);p.z=o*x*(sin(q)*.17+sin(x*11.-w*4.1+p.y*3.)*.045);if(o>.5){p.x*=2.35*(1.-.07*x*(1.+sin(w*.8)));p.y=p.y*1.47-x*x*.16+sin(q*.9+1.)*.06*x;}p*=iC.y;
  float a=sin(w*.62)*.62;p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xy+vec2(0.,2.4))-vec2(0.,2.4);float y=.35*sin(w*.31+f)+(cos(w*.62)<0.?3.14159:0.)*0.;p.xz=mat2(cos(y),sin(y),-sin(y),cos(y))*p.xz;
  vec3 g=iP.xyz+p;g.y+=2.0-(1.-al)*5.4;d=length(camP-g);gl_Position=projectionMatrix*viewMatrix*vec4(g,1.);if(al<.02)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:`precision highp float;in vec2 u;in float s,d,pal;out vec4 o;uniform sampler2D m;uniform float inf;${is}void main(){vec3 c=texture(m,gl_FrontFacing?u:u).rgb;float l=.66+.26*s+max(s-.55,0.)*.35;if(!gl_FrontFacing)l*=.92;c*=l;if(pal>.5)c=vec3(.20,.19,.18);c*=mix(vec3(1.),vec3(1.15,.80,.76),inf);o=vec4(mix(c*1.25,fogC,1.-exp(-d*fogK)),1.);}`}),g=new Ne(a,p);return g.frustumCulled=!1,g.visible=!1,g}function wd(i){let e=new Zt(7.4,1.15,40,4);return new Ne(e,new rt({glslVersion:vt,side:Ct,uniforms:{...Xe,m:{value:i}},vertexShader:"out vec2 u;out vec3 w;out float s;uniform float t;void main(){u=uv;vec3 p=position;p.z+=sin(p.x*2.1-t*3.)*.07+sin(p.x*4.7+t*2.)*.03;s=cos(p.x*2.1-t*3.);p.y-=(.5-.5*cos(p.x/3.7*3.14159*4.))*.075*(1.+.3*sin(t*2.1+p.x));p.z+=sin(p.x*1.3+t*1.4)*.05;vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp float;in vec2 u;in vec3 w;in float s;out vec4 o;uniform sampler2D m;uniform vec3 camP;${xr}${is}void main(){vec2 q=u;if(!gl_FrontFacing)q.x=1.-q.x;vec3 c=texture(m,q).rgb;c*=vec3(.30,.27,.24)*(.8+.3*s)+dyn(w,vec3(0.,.6,.8));float d=length(camP-w);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}))}function Uu(){let i=new Ot,e=.3,t=.17,n=(o,l=.3)=>Ni({c:o,dos:1,bri:l,li:[.42,.33,.24],am:[.13,.13,.16]}),s=new Ne(new zt(e,e,t*2,40,1,!0),n([.36,.012,.03],.7));s.rotation.x=Math.PI/2,i.add(s);let r=n([.62,.6,.56],.15),a=n([.52,.53,.55],1);for(let o of[-t-.018,t+.018]){let l=new Ne(new zt(e+.016,e+.016,.045,40,1,!0),r);l.rotation.x=Math.PI/2,l.position.z=o*.93,i.add(l);let c=new Ne(new ta(e-.004,e+.016,40),r);c.position.z=o*1.03,o<0&&(c.rotation.y=Math.PI),i.add(c);let h=new Ne(new ar(e,40),Ni({map:Zn(In(256,256,(f,d)=>{f.fillStyle="#e9e4d8",f.fillRect(0,0,d,d);let p=f.createRadialGradient(d/2,d*.55,4,d/2,d/2,d*.5);p.addColorStop(0,"rgba(96,82,64,.55)"),p.addColorStop(.35,"rgba(150,136,112,.28)"),p.addColorStop(1,"rgba(0,0,0,.05)"),f.fillStyle=p,f.fillRect(0,0,d,d);for(let g=0;g<60;g++){f.strokeStyle=`rgba(70,60,48,${Math.random()*.16})`,f.beginPath();let _=Math.random()*6.3,x=Math.random()*70;f.arc(d/2+Math.cos(_)*x,d*.55+Math.sin(_)*x,3+Math.random()*9,0,2),f.stroke()}})),li:[.42,.34,.26],am:[.13,.13,.16]}));h.position.z=o*.98,o<0&&(h.rotation.y=Math.PI),i.add(h)}for(let o=0;o<8;o++){let l=o/8*6.283+.2,c=new Ne(new zt(.006,.006,t*2.1,6),a);c.rotation.x=Math.PI/2,c.position.set(Math.cos(l)*(e+.022),Math.sin(l)*(e+.022),0),i.add(c)}return i}function Td(i){let t=[],n=[],s=[];for(let a=0;a<=48;a++){let o=(6+58*a/48)*Math.PI/180,l=34.9;for(let c of[0,1])t.push(30+l*Math.sin(o),13.75+c*1.75,-166+l*Math.cos(o)),n.push(.12+.76*a/48,1-1/8+.01+c*(1/8-.02));a<48&&s.push(a*2,a*2+2,a*2+1,a*2+1,a*2+2,a*2+3)}let r=new Ht;return r.setAttribute("position",new Ve(new Float32Array(t),3)),r.setAttribute("uv",new Ve(new Float32Array(n),2)),r.setIndex(s),new Ne(r,new rt({glslVersion:vt,transparent:!0,depthWrite:!1,uniforms:{m:{value:i}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D m;void main(){float a=texture(m,u).r;float s=texture(m,u+vec2(-.0022,.012)).r;o=vec4(vec3(1.25,1.2,1.1)*a,max(a,s*.75));}"}))}function Ad(i){let e=new Zt(1,1,44,84),t=new rt({glslVersion:vt,side:Ct,uniforms:{...Xe,m:{value:i},k:{value:0}},vertexShader:"out vec2 u;out float s_;out vec3 w;uniform float t,k;vec2 P(float s){if(s<28.4)return mix(vec2(45.,31.6),vec2(22.1,15.6),s/28.4);if(s<31.2)return mix(vec2(22.1,15.6),vec2(21.7,12.8),(s-28.4)/2.8);if(s<38.6)return mix(vec2(21.7,12.8),vec2(15.,10.1),(s-31.2)/7.4);return mix(vec2(15.,10.1),vec2(8.,4.6),clamp((s-38.6)/9.4,0.,1.));}void main(){u=uv;float s=(1.-uv.y)*48.,c=min(s,k*48.),e=s-c;vec2 p=P(c);float a=min(e,6.)*1.7,r=.55*step(.001,e);p+=vec2(-sin(a)*r,(1.-cos(a))*r);float x=(.5-uv.x)*29.3,q=sin(x*.42+t*1.9+s*.33)+.5*sin(x*.9-t*2.6+s*.21);p.y+=q*.16*smoothstep(0.,2.,s);s_=cos(x*.42+t*1.9+s*.33)+.5*cos(x*.9-t*2.6+s*.21);w=vec3(x,p.y,-182.+p.x);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec2 u;in float s_;in vec3 w;out vec4 o;uniform sampler2D m;uniform vec3 camP;uniform float k,inf,t;${is}void main(){if(k<.005)discard;vec3 c=texture(m,u).rgb;c*=gl_FrontFacing?(3.5+.55*s_):(1.15+.25*s_);c*=mix(vec3(1.),vec3(1.12,.86,.82)*(.93+.07*sin(t*19.+w.x*.2)),inf);c+=vec3(.9,.05,.03)*inf*smoothstep(8.,15.,abs(w.x))*.55;float d=length(camP-w);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}),n=new Ne(e,t);return n.frustumCulled=!1,n.visible=!1,n}function Ed(i,e,t){let n=new Ot,s=[.5,.43,.36],r=[.12,.12,.15],a=(W,ue={})=>Ni({c:W,li:s,am:r,l:[.2,1,.6],bri:.5,...ue}),o=(W,ue,N,ne,te,ce,fe,Ee=0)=>{let st=new Ne(new qn(W,ue,N),fe);return st.position.set(ne,te,ce),st.rotation.y=Ee,n.add(st),st},l=a(e),c=a([.72,.69,.63]),h=a([.03,.03,.035],{bri:1}),f=a([.42,.43,.45],{bri:1.4}),d=4.5,p=2.15,g=2.05,_=.52,x=2.7,v=1.28,T=2.28,u=-.35,M=new Ss,b=.16;M.moveTo(-g/2,0),M.lineTo(g/2,0),M.lineTo(g/2,p-b),M.quadraticCurveTo(g/2,p,g/2-b,p),M.lineTo(-g/2+b,p),M.quadraticCurveTo(-g/2,p,-g/2,p-b),M.lineTo(-g/2,0);let y=(W,ue)=>{let N=new Ne(new cr(M,{depth:ue,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:6}),l);N.rotation.y=Math.PI/2,N.position.set(W,_,0),n.add(N)};y(-d/2,d/2+u-x/2),y(u+x/2,d/2-u-x/2),o(x,v-_,.06,u,(v+_)/2,g/2-.03,l),o(x,_+p-T,.06,u,(T+_+p)/2,g/2-.03,l),o(x,.05,g,u,_+p-.025,0,l),o(x,.05,g,u,_+.6,0,h),o(d+.02,.09,g+.03,0,_+.42,0,c);let m=In(1024,400,(W,ue,N)=>{let ne=W.createLinearGradient(0,0,0,N);ne.addColorStop(0,"#fff0cf"),ne.addColorStop(1,"#d9a765"),W.fillStyle=ne,W.fillRect(0,0,ue,N);for(let te=0;te<ue;te+=40)for(let ce=0;ce<N;ce+=20)W.fillStyle="rgba(255,255,255,"+(.1+.12*Math.random())+")",W.fillRect(te+ce/20%2*20+1,ce+1,37,18);W.fillStyle="#8d9196",W.fillRect(0,250,ue,150),W.fillStyle="#c9cdd2",W.fillRect(0,242,ue,14),W.fillStyle="#6e4a2a",W.fillRect(60,96,420,12),W.fillRect(560,96,400,12);for(let te=0;te<26;te++){let ce=70+te*34+(te>12?50:0);W.fillStyle=["#c22b1c","#e0a526","#3f7a34","#ddd6c8","#7a2a18"][te%5];let fe=26+Math.random()*30;W.fillRect(ce,96-fe,20,fe),W.fillStyle="rgba(255,255,255,.35)",W.fillRect(ce+3,96-fe+4,4,fe-8)}W.fillStyle="#3a3d42",W.fillRect(600,196,260,48),W.fillStyle="#ff9a3c";for(let te=0;te<9;te++)W.fillRect(612+te*27,206,18,26);W.fillStyle="#5a3413";for(let te of[120,190,260,330])W.beginPath(),W.ellipse(te,170,15,58,.1,0,7),W.fill()}),S=Zn(m),C=o(x,T-_,.03,u,(T+_)/2,-g/2+.12,a([.1,.09,.08],{map:S,emi:S}));o(x+.2,.045,.42,u,v,g/2+.19,f);for(let W of[-1,1])o(.03,.22,.3,u+W*(x/2-.1),v-.13,g/2+.14,f);let R=Zn(In(512,64,(W,ue,N)=>{for(let ne=0;ne<16;ne++)W.fillStyle=ne%2?"#efe8db":"#b3141f",W.fillRect(ne*32,0,32,N);W.fillStyle="rgba(0,0,0,.18)",W.fillRect(0,N-6,ue,6)})),P=new Ne(new Zt(x+.3,1),a([.95,.95,.95],{map:R,dos:1,l:[0,1,.3]}));P.rotation.x=-1.22,P.position.set(u,T+.16,g/2+.46),n.add(P);let I=new Ne(new Zt(x+.3,.17),a([.8,.8,.8],{map:R,dos:1}));I.position.set(u,T-.09,g/2+.93),n.add(I);let D=(W,ue,N,ne,te)=>Zn(In(ue,N,(ce,fe,Ee)=>{ce.fillStyle=ne,ce.fillRect(0,0,fe,Ee),te(ce,fe,Ee)})),U=D("",256,384,"#17120f",(W,ue,N)=>{W.fillStyle="#f3c86a",W.textAlign="center",W.font='600 40px "Barlow Condensed",sans-serif',W.fillText("CARTA",ue/2,52),W.font='500 28px "Barlow Condensed",sans-serif',t.forEach(([ne,te],ce)=>{W.fillStyle="#fff",W.textAlign="left",W.fillText(ne,18,108+ce*52),W.textAlign="right",W.fillStyle="#f3c86a",W.fillText(te,ue-18,108+ce*52)})});o(.72,1.05,.03,u+x/2+.46,1.62,g/2+.05,a([1,1,1],{map:U,emi:U}));let V=D("",1024,170,"#7d0d17",(W,ue,N)=>{W.strokeStyle="#ffd98a",W.lineWidth=8,W.strokeRect(10,10,ue-20,N-20),W.fillStyle="#fff6e2",W.textAlign="center",W.textBaseline="middle",W.font='700 104px "Barlow Condensed",sans-serif',W.fillText(i,ue/2,N/2+6,ue-70)}),q=o(3.5,.58,.1,u,_+p+.36,g/2-.35,a([1.6,1.5,1.4],{map:V,emi:V}));for(let W of[-1,1])o(.05,.16,.05,u+W*1.5,_+p+.05,g/2-.35,h);let H=new Ss;H.moveTo(0,0),H.lineTo(1.25,0),H.lineTo(1.25,.72),H.lineTo(1.12,.86),H.lineTo(.72,1.58),H.lineTo(0,1.62);let j=new Ne(new cr(H,{depth:g-.22,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3}),l);j.position.set(d/2,_-.06,-(g-.22)/2),n.add(j);let X=new Ne(new Zt(g-.42,.78),h);X.position.set(d/2+.985,_+1.14,0),X.rotation.set(0,Math.PI/2,0),X.rotateX(-.5),n.add(X);for(let W of[-1,1]){let ue=new Ne(new Zt(.62,.55),h);ue.position.set(d/2+.42,_+1.18,W*(g/2-.045)),W<0&&(ue.rotation.y=Math.PI),n.add(ue);let N=new Ne(new ar(.12,18),a([.9,.88,.8],{bri:2}));N.position.set(d/2+1.305,_+.36,W*.7),N.rotation.y=Math.PI/2,n.add(N)}for(let W of[-d/2+.85,d/2+.62])for(let ue of[-1,1]){let N=new Ne(new zt(.36,.36,.24,24),a([.022,.022,.024],{bri:.4}));N.rotation.x=Math.PI/2,N.position.set(W,.36,ue*(g/2-.1)),n.add(N);let ne=new Ne(new zt(.19,.19,.25,18),f);ne.rotation.x=Math.PI/2,ne.position.copy(N.position),n.add(ne)}let ee=new Ne(new zt(.09,.09,.42,12),f);ee.position.set(1.2,_+p+.18,-.45),n.add(ee);let Y=new Ne(new Zt(8,4),new rt({glslVersion:vt,uniforms:{mir:Xe.mir},transparent:!0,depthWrite:!1,vertexShader:"out vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 q;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;vec2 d=max(abs(q-vec2(.6,0.))-vec2(2.6,.75),0.);o=vec4(0.,0.,0.,.78*(1.-smoothstep(0.,.95,length(d))));}"}));return Y.rotation.x=-Math.PI/2,Y.position.y=.015,Y.renderOrder=2,n.add(Y),n.userData.luces=Array.from({length:11},(W,ue)=>[u-x/2-.15+ue*(x+.3)/10,T-.02-.07*Math.sin(ue/10*Math.PI*3)**2,g/2+.98]),n.userData.chi=[1.2,_+p+.45,-.45],n.userData.vent=[u,1.75,g/2+.9],n}function Cd(i){let e=new Wt,t=[],n=[],s=10;for(let c=0;c<=s;c++)t.push(c/s,0,0,c/s,1,0);for(let c=0;c<s;c++)n.push(c*2,c*2+2,c*2+1,c*2+1,c*2+2,c*2+3);e.setAttribute("position",new Ve(new Float32Array(t),3)),e.setIndex(n);let r=new Mt(new Float32Array(i*4),4),a=new Mt(new Float32Array(i*4),4);r.setUsage(Pn),a.setUsage(Pn),e.setAttribute("iA",r),e.setAttribute("iB",a),e.instanceCount=0;let o=0,l=new Ne(e,new rt({glslVersion:vt,side:Ct,uniforms:Xe,vertexShader:"in vec4 iA,iB;out vec2 u;out vec3 w;out float ti,li,so;uniform float t;void main(){float x=position.x,e=-.22+x*1.44;vec3 d=iB.xyz-iA.xyz;vec3 p=iA.xyz+d*e;float dn=max(-e,max(e-1.,0.));p.y-=.10*sin(clamp(e,0.,1.)*3.14159)+dn*1.1*length(d);p.y+=(position.y-.35)*.17+sin(x*9.-t*7.+iA.w*9.)*.018;vec2 h=normalize(vec2(-d.z,d.x)+1e-4);p.xz+=h*(sin(x*7.-t*6.+iA.w*9.)*.035);so=.8+.2*cos(x*9.-t*7.+iA.w*9.);u=vec2(x,position.y);ti=iA.w;li=iB.w;w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in vec3 w;in float ti,li,so;out vec4 o;uniform vec3 camP;${xr}${is}void main(){float s=step(.5,fract(u.x*(ti<.5?5.:3.)+.25));vec3 R=vec3(.55,.012,.03),B=vec3(.80,.78,.75),c=ti>.8?mix(vec3(.03),R,s):mix(R,B,s);if(abs(u.x-.5)>.485)c=B*step(.4,fract(u.y*7.));c*=.85+.15*sin(u.y*70.);c*=so;float d=length(camP-w);c=c*(vec3(1.,.82,.62)*li*.75+vec3(.13,.13,.17)+dyn(w,vec3(0.,.5,.5)));o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}));return l.frustumCulled=!1,{M:l,limpia(){o=0},pon(c,h,f,d){o>=i||(r.array.set([c.x,c.y,c.z,f],o*4),a.array.set([h.x,h.y,h.z,d],o*4),o++)},sube(){e.instanceCount=o,l.visible=o>0,r.needsUpdate=a.needsUpdate=!0}}}function Rd(i){let e=[],t=[],n=[],s=[],a=(d,p,g,_,x)=>{let v=e.length/3;for(let T=0;T<=14;T++){let u=T/14*6.2832,M=Math.cos(u),b=Math.sin(u);e.push(M*p,d,b*p,M*_,g,b*_),t.push(M,.1,b,M,.1,b),n.push(x,x),T<14&&s.push(v+T*2,v+T*2+1,v+T*2+2,v+T*2+2,v+T*2+1,v+T*2+3)}};a(-.066,.026,.04,.0335,0),a(.04,.0335,.058,.0345,1),a(.058,.0345,.07,.0355,2);{let d=e.length/3;e.push(0,.058,0),t.push(0,1,0),n.push(1);for(let p=0;p<=14;p++){let g=p/14*6.2832;e.push(Math.cos(g)*.0345,.058,Math.sin(g)*.0345),t.push(0,1,0),n.push(1),p<14&&s.push(d,d+p+2,d+p+1)}}let o=new Wt;o.setAttribute("position",new Ve(new Float32Array(e),3)),o.setAttribute("normal",new Ve(new Float32Array(t),3)),o.setAttribute("kk",new Ve(new Float32Array(n),1)),o.setIndex(s);let l=new Mt(new Float32Array(i*4),4),c=new Mt(new Float32Array(i*4),4);l.setUsage(Pn),c.setUsage(Pn),o.setAttribute("iP",l),o.setAttribute("iL",c),o.instanceCount=0;let h=new Ne(o,new rt({glslVersion:vt,side:Ct,uniforms:Xe,vertexShader:"in float kk;in vec4 iP,iL;out vec3 n,w,q;out float k;out vec4 l;void main(){k=kk;l=iL;q=position;n=normal;vec3 p=position*1.12;float a=iP.w;p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;w=p+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec3 n,w,q;in float k;in vec4 l;out vec4 o;uniform vec3 camP;${xr}${is}void main(){vec3 N=normalize(n),V=camP-w;float d=length(V);V/=d;if(dot(N,V)<0.)N=-N;vec3 a=k<.5?mix(vec3(.80,.36,.03),vec3(.95,.55,.10),smoothstep(-.06,.04,q.y)):k<1.5?vec3(.92,.88,.78):vec3(.35,.36,.38);float I=l.w>9.?l.w-10.:l.w;vec3 L=normalize(l.xyz+vec3(0.,.0001,0.));float f=pow(1.-max(dot(N,V),0.),3.);vec3 c=a*(vec3(1.,.8,.55)*I*(max(dot(N,L),0.)*.5+.38)+vec3(.10,.11,.14)+dyn(w,N))+(k<.5?a*I*.25:vec3(0.))+vec3(1.,.9,.75)*(f*.30+pow(max(dot(N,normalize(L+V)),0.),60.)*1.2)*min(I,4.)*.5;o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}));h.frustumCulled=!1;let f=0;return{M:h,limpia(){f=0},pon(d,p,g,_,x){f>=i||(l.array.set([d,p,g,_],f*4),c.array.set(x,f*4),f++)},sube(){o.instanceCount=f,h.visible=f>0,l.needsUpdate=c.needsUpdate=!0}}}function Fu(i,e){let t=new Wt;t.setAttribute("position",new Ve(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=new Float32Array(i*4);for(let o=0;o<i*4;o++)n[o]=Math.random();t.setAttribute("iR",new Mt(n,4)),t.instanceCount=i;let s=new Ne(t,new rt({glslVersion:vt,side:Ct,uniforms:{...Xe,o_:{value:new k},v_:{value:new k},s_:{value:new k(1,1,1)},k:{value:99},br:{value:1}},vertexShader:"in vec4 iR;out vec3 c,w;out float s;uniform float t,k;uniform vec3 o_,v_,s_;void main(){float e=k-iR.w*1.3;vec3 p=o_+(iR.xyz-.5)*s_;float f=(1.-exp(-max(e,0.)*1.6))/1.6;p+=(v_*(.35+iR.x*1.1)+vec3(iR.y-.5,iR.z*.7,iR.x-.5)*3.6)*f;p.y-=max(0.,max(e,0.)-.35)*(.75+iR.z*.75);p.x+=sin(e*(1.6+iR.y*2.)+iR.x*40.)*.28*min(1.,max(e,0.));p.z+=cos(e*(1.3+iR.z*2.)+iR.y*40.)*.28*min(1.,max(e,0.));float a=e*(4.+iR.x*7.)+iR.y*6.,b=iR.z*6.3+e*2.;vec3 q=position*vec3(.050,.032,0.)*(.8+iR.w*.7);q.yz=vec2(q.y*cos(a),q.y*sin(a));q.xz=mat2(cos(b),sin(b),-sin(b),cos(b))*q.xz;s=.55+.45*abs(cos(a));c=iR.x<.52?vec3(.72,.02,.05):vec3(.92,.90,.86);float y0=.03;if(e<0.||p.y<y0-.6)p.y=-90.;else p.y=max(p.y,y0);w=p+q;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec3 c,w;in float s;out vec4 o;uniform vec3 camP;uniform float br;${xr}${is}void main(){float d=length(camP-w);vec3 q=c*(vec3(.95,.78,.60)*s*br+dyn(w,vec3(0.,1.,0.)));o=vec4(mix(q,fogC,1.-exp(-d*fogK)),1.);}`}));s.frustumCulled=!1,s.visible=!1;let r=s.material.uniforms,a=-99;return{M:s,tira(o,[l,c,h],[f,d,p],[g,_,x]=[1,1,1],v=1){a=o,r.o_.value.set(l,c,h),r.v_.value.set(f,d,p),r.s_.value.set(g,_,x),r.br.value=v},anda(o){let l=o-a;r.k.value=l,s.visible=l<16}}}var Nt=i=>document.querySelector(i),Nn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),lt=(i,e,t)=>(t=Nn((t-i)/(e-i)),t*t*(3-2*t)),bt=(i,e,t)=>i+(e-i)*t,Hl=77,ft=()=>(Hl=Hl*16807%2147483647)/2147483647,We=(i,e)=>i+(e-i)*ft(),$t=i=>i[ft()*i.length|0],QM=new URLSearchParams(location.search),ke=xd(),Tn=Nt("#c"),nn=new Ll({canvas:Tn,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});nn.outputColorSpace=_s;nn.toneMapping=Xn;nn.autoClear=!0;var Bi=matchMedia("(pointer:coarse)").matches,Tt=new Wi,nt=new yn(68,1,.05,420),ss=new yn;Tt.matrixWorldAutoUpdate=!0;var Sr=md(nn),Ju=new rn(4,4,{type:dn,generateMipmaps:!0,minFilter:Yn,magFilter:Bt,depthBuffer:!0});Xe.ref.value=Ju.texture;var Oi=Math.min(devicePixelRatio||1,Bi?1.6:1.5),kl=0,Gl=0;function Wl(){let i=innerWidth,e=innerHeight;nn.setPixelRatio(Oi),nn.setSize(i,e,!1),kl=Math.round(i*Oi),Gl=Math.round(e*Oi),Sr.tam(kl,Gl,Oi<1.2?2:4),Ju.setSize(Math.max(2,kl*.5|0),Math.max(2,Gl*.5|0)),Xe.res.value.set(kl,Gl),nt.aspect=i/e,nt.fov=i<e?70:56,nt.updateProjectionMatrix()}addEventListener("resize",Wl);var Wu,Ud,Fd,kn,Jn={},cn,Lt,pn,bi,Fs,Sn;var Ln,Si,ql,w={},zn,tn={},at=[];var Od=["ladrillo","revoco","acera","asfalto","hormigon","liso","ventanas","bajos","mosaico","rotulos","cesped","fachada","dorsal","crema","losa","albero","calca","hojas","corteza_pl","corteza_ja","ruido","cielo","coche","furgon"],Bd=["ladrillo","crema","acera","asfalto","losa","albero","hormigon","revoco"],zd=["ventanas","bajos"],Pd=0,c_=Od.length+Bd.length+zd.length+4+4+12,oi=()=>{Pd++,Nt("#carga i").style.transform=`scaleX(${Pd/c_})`},Ui="?v=12",_r=[["vendimos","Vendimos nuestra alma<br>por verte campe\xF3n"],["grandeza","Una historia de grandeza"],["protectoras","Protectoras de nuestra fe"],["guardianes","Guardianes de Nervi\xF3n"],["imperium","Imperium Nostrum"],["dueno","Due\xF1o y se\xF1or"]];async function u_(){let i=new sa,e=(s,r,a)=>i.loadAsync("tx/"+r+(r==="cielo"?".png":".webp")+Ui).then(o=>{o.wrapS=o.wrapT=er,o.anisotropy=s[0]==="L"?1:8,a&&(o.colorSpace=hn),/^L[A-D]$/.test(s)&&(o.generateMipmaps=!1,o.minFilter=Bt,o.wrapS=o.wrapT=Hn),tn[s]=o,oi()}),t=Promise.all([["Jacquard","../../carne/jacquard24.woff2"],["Federant","../../carne/federant.woff2"]].map(([s,r])=>new FontFace(s,`url(${r})`).load().then(a=>document.fonts.add(a)).catch(()=>{}))).then(oi);{let s=new Image;s.onload=()=>w.logo=s,s.src="../../logo.png"}let n=new Promise(s=>{zn=new Image,zn.onload=()=>s(oi()),zn.onerror=()=>{zn=null,s(oi())},zn.src="../../carne/escudo.png?v=3"});await Promise.all([...Od.map(s=>e(s,s,1)),...Bd.map(s=>e(s+"_n",s+"_n",0)),...zd.map(s=>e(s+"_e",s+"_e",0)),..._r.map(s=>e("tifo_"+s[0],"tifo_"+s[0],1)),...["A","B","C","D"].map(s=>e("L"+s,"L"+s,0)),t,n,ke.trae("audio/"),Fl("mundo.gz"+Ui).then(s=>{Wu=Ol(s),kn=Wu.J.ex,oi()}),h_(),Fl("arboles.gz"+Ui).then(s=>{Fd=Ol(s),oi()}),fetch("coche.json"+Ui).then(s=>s.json()).then(s=>{w.coche=s,oi()}),fetch("furgon.json"+Ui).then(s=>s.json()).then(s=>{w.furgon=s,oi()}),fetch("mano.json"+Ui).then(s=>s.json()).then(s=>{w.mano=s,oi()}),Fl("gente2.gz"+Ui).then(s=>{Ud=Ol(s),oi()})])}async function h_(){let i=d=>new Promise((p,g)=>{let _=new Image;_.onload=()=>p(_),_.onerror=g,_.src=d+Ui}),[e,t]=await Promise.all([i("tx/gente.webp"),i("tx/gente_m.webp")]),n=1024,s=512,r=e.height/s,a=new Uint8Array(n*s*4*r),o=In(n,s,()=>{}),l=o.getContext("2d",{willReadFrequently:!0}),c=In(256,256,()=>{}),h=c.getContext("2d",{willReadFrequently:!0});for(let d=0;d<r;d++){l.drawImage(e,0,d*s,n,s,0,0,n,s);let p=l.getImageData(0,0,n,s).data;h.drawImage(t,0,d*256,256,256,0,0,256,256);let g=h.getImageData(0,0,256,256).data,_=d*n*s*4;for(let x=0;x<s;x++){let v=_+(s-1-x)*n*4;a.set(p.subarray(x*n*4,(x+1)*n*4),v);for(let T=0;T<n;T++)a[v+T*4+3]=T<512?g[((x>>1)*256+(T>>1))*4]:0}}let f=new ys(a,n,s,r);f.format=Rn,f.type=Cn,f.colorSpace=hn,f.minFilter=Yn,f.magFilter=Bt,f.generateMipmaps=!0,f.anisotropy=4,f.needsUpdate=!0,tn.gente=f,oi()}function Mr(i,e,t,n){if(e+=1.3,t<-166.6)return[.25,1,-.5,10+7.5*(.55+.45*Nn((-150-t)/60))];if(t<-139.5){let f=1e9,d=0;for(let p of[-143,-155.5])Math.abs(t-p)<f&&(f=Math.abs(t-p),d=p);return[0,2.6-1.3,d-t,10+2.2/(1+f*f*.25)+.12]}if(t<-131.5)return[0,1,.2,12];let s=0,r=0,a=0,o=0,l=(f,d,p,g)=>{let _=f-i,x=d-e,v=p-t,T=_*_+x*x+v*v,u=Math.sqrt(T),M=g/(T+1);s+=_/u*M,r+=x/u*M,a+=v/u*M,o+=M};for(let f of kn.farolas)Math.abs(f[2]-t)<30&&l(f[0],f[1],f[2],f[3]*.052*3.2/3.1);let[c,h]=kn.bar;if(t<c+3&&t>c-h-3)for(let f=0;f<4;f++)l(9.2,2.6,c-2.5-f*4,5.5);for(let f of kn.puestos)l(f[0],2.3,f[1]+.6,7);if(t<-112)for(let f=-3;f<4;f++)l(f*5,5.2,-129,16);return[s,r+.25,a,Math.min(8.5,o*.95+.1)]}var f_=[0,1,2,3,4,6,7,8,1,4,2,0],Id=[9,10,11],ya=[.7,.68,.65],yi=[.5,.012,.03],kd=[[.03,.032,.04],[.035,.05,.1],[.2,.2,.2],[.09,.09,.1],[.42,.41,.39],[.17,.02,.03]];function Jt(i){let e=i.k??$t([0,0,0,0,2,2,1,3]),t=i.v&&i.v[3]===4,n=i.jug?14:t?13:e===1?$t([5,5,4,7]):e===2?$t(Id):e===3?12:$t(f_),s=ft(),r=1,a=s<.4?ya:s<.76?yi:null;a||(s<.83?(r=2,a=yi):(r=3,a=$t(kd))),i.c1&&(a=i.c1,r=3);let o=i.jug||t||i.ven?0:ft()<.52?ft()<.6?1:ft()<.7?2:3:0,l=r===1?a===ya?1:0:r===2?0:2,c=n===12||i.jug?void 0:Id.includes(n)?l===1?6:l===0?5:10:l===1?$t([2,14]):l===0?$t([0,3,7,13,12]):n===5?4:$t([1,8,11]),h=We(.9,1.1),f=i.v?i.v[0]:ft(),d=ft(),{k:p,c1:g,c2:_,v:x,...v}=i;return n===12&&v.a===3&&(v.a=2),n===12&&(v.ben=!1),{k:n,co:c,a:0,f:d,e:n===12?We(.96,1.12):We(.96,1.05),x:0,y:0,z:0,r:0,c1:[a[0]*h,a[1]*h,a[2]*h,ft()],c2:[0,0,0],vel:0,vf:1,...v,v:[f,0,0,t?4:0],ro_:[i.bfl?0:o,i.anti?9:r,0,0]}}var qu=(i,e)=>e>-97.8?Math.abs(i)>5?.14:0:e>-106?0:.14,Xu=[[8.7,-111.9,-.42],[-19.6,-112.6,.55],[20.4,-113.6,-.5]],Ds=i=>Jt({a:ft()<.4?1:0,vel:We(.95,1.4),mv:1,...i});function d_(){for(let n=0;n<26;n++)at.push(Jt({x:0,z:0,zo:"P",pe:1,dx:-2.5+n%5*.95+We(-.2,.2),dz:-(n/5|0)*1.05+We(-.2,.2),a:0,vf:1,r:Math.PI,ben:n===22||n===4,bd:n%4===1,bom2:n===7,bfl:n%4!==1&&n%3===0&&n!==7&&n!==22&&n!==4}));for(let n=0;n<9;n++)at.push(Ds({x:We(-2.6,2.6),z:We(-80,12),zo:"A",lim:[-95,14],vel:We(3,3.7),r:Math.PI,a:0,cor2:1}));for(let n=0;n<28;n++){let s=n%2?1:-1,r=We(-90,8);if(s>0&&r<-33&&r>-57)continue;let a=2+(ft()*3|0),o=s*We(6.7,7.3);for(let l=0;l<a;l++){let c=l/a*6.28+ft();at.push(Jt({x:o+Math.sin(c)*.5,z:r+Math.cos(c)*.62,r:c+Math.PI,a:$t([2,2,3,3,4]),vf:We(.5,.9),zo:"A"}))}}{let n=(kn.balcones||[]).filter(s=>Math.abs(s[0])<40&&s[1]<17);for(let s=0;s<n.length;s++)if(s%7===2||s%7===5){let r=n[s];at.push(Jt({x:r[0],y:r[1],z:r[2]+We(-.5,.5),r:(r[3]===3?Math.PI:r[3]===2?0:r[3]*Math.PI/2)+We(-.4,.4),a:$t([5,5,4,2]),vf:We(.7,1.1),zo:r[2]<-92?"B":"A",fijo:1,bd:s%14===2}))}}for(let n=0;n<128;n++){let s=ft()<.5?-1:1,r=ft()<.62,a=r?s*We(1.7,2.9):s*We(6.6,7.7),o=We(-92,8);at.push(Ds({x:a,z:o,x0:a,zo:"A",lim:[-95,12],r:Math.PI})),ft()<.45&&at.push(Ds({x:a+We(.5,.62)*(a>0?1:-1)*(r?.9:-.9),z:o+We(-.2,.2),zo:"A",lim:[-95,12],vel:at[at.length-1].vel,r:Math.PI,k:$t([2,3,0])}))}for(let n=0;n<5;n++)at.push(Ds({x:We(6.4,7.4)*(n%2?1:-1),z:We(-80,0),zo:"A",lim:[-92,12],r:0,at:1}));kn.mesas.forEach((n,s)=>{let r=s===6||s===7?4:3+(ft()*2|0),a=ft()*6;for(let o=0;o<r;o++){let l=a+o/r*6.28;s===7&&(l=[-2.7,-1.75,-.8,.35][o]);let c=We(.66,.78),h=n[0]+Math.sin(l)*c,f=n[2]+Math.cos(l)*c;at.push(Jt({x:h,z:f,y:0,r:l+Math.PI+We(-.3,.3),a:ft()<.6?3:2,vf:We(.5,.8),zo:"A",bar:1,am:s===7,...s===7?{a:3,k:[0,2,0,0][o],e:1}:{k:$t([0,0,2,0,1])}}))}});let[i]=kn.bar;for(let n=0;n<8;n++)at.push(Jt({k:$t([0,0,2,1]),x:We(9.2,11.6),z:i-2-n*1.7,r:Math.PI/2+We(-.5,.5),a:$t([2,3]),vf:We(.5,.8),zo:"A"}));for(let n=0;n<3;n++)at.push(Jt({x:13.2,z:i-5-n*3.2,r:-Math.PI/2,a:2,vf:.8,zo:"A",c1:[.72,.71,.69,0]}));for(let n=0;n<9;n++){let s=n%2?1:-1;at.push(Jt({x:s*7.5,z:-4-n*7.4,r:-s*Math.PI/2+We(-.6,.6),a:2,vf:.6,zo:"A"}))}for(let n=0;n<230;n++){let s=n%3>0,r=We(-58,30);if(Math.abs(r)<1.5&&!s)continue;let a=s?We(-109.4,-106.4):We(-97.4,-95.2);!s&&r>-17&&r<9||at.push(Jt({x:r,z:a,r:s?0:Math.PI,a:$t([2,4,5,5]),vf:We(.8,1.15),zo:"B",fan:1,ben:n%25===7,bd:n%11===3,bfl:n%4===0}))}for(let n=0;n<250;n++){let s=We(-26,26);at.push(Ds({x:s,z:We(-131,-107),zo:"B",lim:[-130.5,-107],r:Math.PI,exp:1}))}for(let n=0;n<62;n++){let s=We(-20,20),r=We(-126,-108);if(!(Math.abs(s-Ma(-r))<2.1||[[-7.6,-116.8],[9.4,-119.4]].some(a=>Math.abs(s-a[0])<3.4&&Math.abs(r-a[1])<2.9)||Xu.some(a=>Math.abs(s-a[0])<4.6&&Math.abs(r-a[1])<4.2)||s>-5.5&&s<2&&r<-121))for(let a=0;a<3+(ft()*2|0);a++){let o=a*1.7+ft();at.push(Jt({x:s+Math.sin(o)*.75,z:r+Math.cos(o)*.75,r:o+Math.PI,a:$t([2,2,3,1]),vf:.6,zo:"B"}))}}kn.puestos.forEach(([n,s],r)=>{at.push(Jt({x:n,z:s-.95,r:0,a:2,vf:.7,zo:"B",k:r?2:1,ven:1}));for(let a=0;a<3;a++)at.push(Jt({x:n+(r?1:-1)*(.3+a*.62),z:s+1.95+We(0,.2),r:Math.PI+We(-.3,.3),a:2,vf:.6,zo:"B"}))});for(let n=0;n<184;n++){let s=n/8|0,r=n%8;at.push(Jt({x:-90,z:-102,zo:"B",cor:1,de:1.25+s*1.22+We(-.18,.18),la:(r-3.5)*.86+We(-.16,.16),a:4,vf:1.1,ben:n%23===4,bd:n%8===5,ocu:!0,k:s<1?$t([0,0,2]):$t([0,0,0,2,0,3,1]),bom:n===11,bfl:n%23!==4&&n%8!==5&&n%3===0&&n!==11}))}Xu.forEach(([n,s,r],a)=>{let o=Math.cos(r),l=Math.sin(r),c=(h,f)=>[n+o*h+l*f,s-l*h+o*f];{let[h,f]=c(-.5+a*.3,.15);at.push(Jt({x:h,z:f,yo:.72,r,a:2,vf:.8,zo:"B",k:a%2?2:1,ven:1,cap:1}))}for(let h=0;h<5+a%2;h++){let[f,d]=c(-.6+h*.12+We(-.1,.1),1.75+h*.78);at.push(Jt({x:f,z:d,r:r+Math.PI+We(-.35,.35),a:2,vf:.6,zo:"B",k:$t([0,0,2,1])}))}for(let h=0;h<3;h++){let[f,d]=c(1.9+We(-.2,.4)+h*.5,1.7+We(0,.8));at.push(Jt({x:f,z:d,r:r+We(-1,4),a:$t([3,2]),vf:.6,zo:"B",k:$t([0,2,0])}))}});for(let[n,s]of[[8.6,-104.7],[9.5,-104.6],[10.4,-104.7],[11.3,-104.6],[18,-104.5],[18.8,-104.4],[-22.5,-96.4],[-21.7,-96.4],[-20.9,-96.5],[-20.1,-96.4],[2.55,-87.3],[2.6,-86.3],[2.55,-85.2],[-1.2,-129.6],[7.2,-129.6],[8.1,-129.5]])at.push(Jt({x:n,z:s,zo:"B",r:n>2&&n<3?-Math.PI/2+We(-.15,.15):s<-100?We(-.2,.2):Math.PI+We(-.2,.2),a:2,vf:.35,k:0,e:1.05,v:[We(0,.4),0,0,4],anti:1,c2:[.012,.017,.04]}));for(let n of[-5.6])for(let s=0;s<4;s++)at.push(Ds({x:n+We(-.1,.1),z:-129-s*1.6,zo:"C",lim:[-139,-128],r:Math.PI,vel:.55}));for(let n=0;n<5;n++)at.push(Ds({x:n%2?2:4.05,z:-141-n*4.3,zo:"C",lim:[-159,-140.4],r:Math.PI,k:[0,3,2,0,1][n]}));for(let n=0;n<=10;n++){let s=-175+n*.77+.3,r=1.2+n*.31;for(let a=-5.4;a<11.6;a+=.6){if(a>1.95&&a<4.1||Math.hypot(a-3,s+167.6)>8.6||ft()<.05)continue;let o=Jt({x:a+We(-.06,.06),z:s+We(-.05,.05),y:r,r:Math.PI+We(-.12,.12),a:$t([2,2,4]),vf:We(.85,1.15),zo:"D",gr:1,ff:1,bfl:ft()<.55});if(n===7&&Math.abs(a-Os)<.3)continue;let l=o.x-Os;n===7&&Math.abs(l)<1.5&&(o.x=Os+Math.sign(l)*Math.max(.78,Math.abs(l)+.14),l>0&&(o.sit=o.x)),(n===7||n===8)&&Math.abs(l)<1&&(o.bfl=!1,o.junto=1),at.push(o)}}let e=(n,s,r,a)=>at.push(Jt({x:n,z:s,y:0,k:0,a:0,vel:0,c1:[...r,0],c2:a,zo:"D",jug:1,e:1.03,r:ft()*6,x0:n,z0:s,w:We(.3,.8),v:[ft()*.6,0,0,1]})),t=-234.5;[[0,49],[-22,33],[-8,37],[8,37],[22,33],[-13,20],[0,24],[13,20],[-20,3],[1.5,1.2],[20,4]].forEach(([n,s],r)=>{e(n,t-s,r?[.8,.79,.77]:[.75,.55,.05],r?[.72,.71,.69]:[.05,.05,.05]),e(-n*.92,t+s*.95+(s<2?7:0),r?[.03,.3,.1]:[.55,.45,.04],[.6,.59,.57])})}function p_(i=1){let s=[],r=(I,D,U,V,q,H,j,X)=>{let ee=Math.hypot(U-I,V-D),Y=ee/.56|0;for(let W=0;W<Y;W++){let ue=(W+.5)/Y;X(I+(U-I)*ue+q*j,-234.5+D+(V-D)*ue+H*j,Math.atan2(-q,-H),ue,ee)}},o=(I,D,U,V)=>{let q=I,H=(j,X,ee,Y,W)=>{if(!(ft()>.955*i)){if(Y<4){let ue=(Y%2?68:105)*Math.abs(W-.5),N=(ue+13.2/2)%13.2;if(Math.abs(N-13.2/2)<.62)return}else if(Math.abs(W-.5)*q*1.57<.6)return;if(U&&V>=9&&V<14&&Y<4){let ue=(Y%2?68:105)*(W-.5),N=(ue%13.2+13.2)%13.2;if(Math.abs(N-13.2/2)<1.35)return}U===0&&Math.hypot(j-3,X+167.6)<8.6&&X<-166||X>-167&&U===0&&Math.abs(j-3)<2.6||s.push([j+We(-.1,.1),D,X+We(-.08,.08),ee,Y,W,U,V])}};r(34,-52.5,34,52.5,1,0,I,(j,X,ee,Y)=>H(j,X,ee,0,Y)),r(34,52.5,-34,52.5,0,1,I,(j,X,ee,Y)=>H(j,X,ee,1,Y)),r(-34,52.5,-34,-52.5,-1,0,I,(j,X,ee,Y)=>H(j,X,ee,2,Y)),r(-34,-52.5,34,-52.5,0,-1,I,(j,X,ee,Y)=>H(j,X,ee,3,Y)),[[34,52.5,0],[-34,52.5,1],[-34,-52.5,2],[34,-52.5,3]].forEach(([j,X,ee])=>{let Y=I*1.5708/.56|0;for(let W=0;W<Y;W++){let ue=(ee+(W+.5)/Y)*Math.PI/2;H(j+Math.cos(ue)*I,-234.5+X+Math.sin(ue)*I,Math.atan2(-Math.cos(ue),-Math.sin(ue)),4+ee,W/Y)}})};for(let I=0;I<22;I++)o(7.45+I*.78,1.25+(7.45+I*.78-7)*.4,0,I);for(let I=0;I<27;I++)o(23.6+I*.82,11.9+(.6+I*.82)*.7217,1,I);let l=s.length,c=new Wt;c.setAttribute("position",new Ve(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)),c.setIndex([0,1,2,0,2,3]);let h=new Float32Array(l*4),f=new Float32Array(l*4),d=new Uint8Array(l*4),p=In(170,27,(I,D,U)=>{I.fillStyle="#fff",I.fillRect(0,0,D,U),I.fillStyle="#c00",I.fillRect(0,0,D,2),I.fillRect(0,U-2,D,2),I.font='600 21px "Barlow Condensed",sans-serif',I.textAlign="center",I.textBaseline="middle",I.fillText("CASTA Y CORAJE",D/2,U/2+1.5,150)}).getContext("2d").getImageData(0,0,170,27).data;s.forEach((I,D)=>{h.set(I.slice(0,4),D*4);{let X=I[4]===6&&I[6]===1&&I[5]<.55;f.set([ft()*15|0,ft(),ft(),X?1:0],D*4)}let U,[,,,,V,q,H,j]=I;if(V===3&&H){let X=Nn(q*170|0,0,169),ee=26-j;U=p[(ee*170+X)*4+1]<120}else V>=4?U=H?(q*8|0)%2===0:j%6<3:V===3?U=(q*16|0)%2===0:U=(q*22+(H?.5:0)|0)%2===0;d.set(U?[178,8,22,255]:[232,228,220,255],D*4)});let g=new Mt(h,4),_=new Mt(f,4),x=new Mt(d,4,!0);c.setAttribute("iP",g),c.setAttribute("iB",_),c.setAttribute("iC",x),c.instanceCount=l;let v="in vec4 iP,iB,iC;uniform float t,exc,tarj,inf;uniform vec3 camP;",T="uniform vec3 fogC;uniform float fogK;",u=new rt({glslVersion:vt,uniforms:{...Xe,tC:{value:w.tex}},vertexShader:v+"out vec2 u;out float d,l,ty,ro_;flat out float vi;void main(){vi=iB.w;ro_=inf*smoothstep(-186.,-168.,iP.z)*(1.-smoothstep(22.,42.,abs(iP.x)))*(.70+.30*sin(t*17.+iP.x*.35)*sin(t*11.+iP.z*.5));vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w)));float s=t*(1.7+iB.y*.6)*3.14159+iB.z*6.28;float an=step(iB.z,exc*1.05)*(1.-iB.w);p.y+=abs(sin(s))*.16*an*exc;vec2 q=position.xy;float lado=iB.y>.5?1.:-1.;q.x+=lado*position.y*(sin(t*2.6+iP.x*.10+iP.z*.10)*.13+sin(s*.5)*.05)*exc*(1.-iB.w);p.xz+=vec2(v.y,-v.x)*q.x*lado;p.y+=q.y;float f=an>.5&&sin(s*.5)>-.35?2.:0.;if(fr<-.1)f+=1.;u=vec2((iB.x+position.x/1.15+.5)/16.,(f+position.y/2.3)/8.);l=.42+.95*iB.y*iB.y;d=length(camP-p);ty=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in float d,l,ty,ro_;flat in float vi;out vec4 o;uniform sampler2D tC;${T}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 k0=c.rgb/max(c.a,.01);if(vi>.5&&k0.r>2.4*k0.g)k0=vec3(k0.g,k0.r*.62,k0.g*1.6);vec3 k=k0*l*3.6*mix(.16,1.15,smoothstep(.75,1.75,ty));k=mix(k,k*vec3(1.5,.42,.36)+vec3(1.,.035,.02)*dot(k0,vec3(.4))*2.4*smoothstep(.5,1.7,ty),ro_);o=vec4(mix(k,fogC,1.-exp(-d*fogK)),1.);}`}),M=new Ne(c,u);M.frustumCulled=!1;let b=new Wt;b.setAttribute("position",new Ve(new Float32Array([-.55,-.075,0,.55,-.075,0,.55,.075,0,-.55,.075,0]),3)),b.setIndex([0,1,2,0,2,3]),b.setAttribute("iP",g),b.setAttribute("iB",_),b.setAttribute("iC",x),b.instanceCount=l;let y=new Ne(b,new rt({glslVersion:vt,side:Ct,uniforms:Xe,vertexShader:v+"out vec3 c;out float d,sx;void main(){sx=position.x;float k=smoothstep(0.,1.,clamp(tarj*1.7-iB.z*.7,0.,1.));vec3 p=iP.xyz;float a=iP.w;vec3 n=vec3(sin(a),0.,cos(a)),x=vec3(cos(a),0.,-sin(a));p+=n*.25+vec3(0.,1.05+k*.98+sin(t*2.6+iB.y*6.+p.x*.3+p.z*.2)*.03,0.);p+=x*position.x+normalize(vec3(0.,1.,0.)*(.85)+n*-.35)*position.y;c=mix(vec3(.72,.02,.06),vec3(.90,.88,.86),step(.62,iB.y));if(iB.w>.5)c=vec3(.03,.42,.16);d=length(camP-p);if(iB.z>.86)k=0.;c*=.88+.22*iB.y;if(k<.02)p=vec3(0.,-90.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec3 c;in float d,sx;out vec4 o;${T}void main(){vec3 k=abs(sx)>.34&&fract(sx*9.)>.5?vec3(.92,.9,.88)-c*.6:c;o=vec4(mix(k*k*3.0,fogC,1.-exp(-d*fogK)),1.);}`}));y.frustumCulled=!1,y.visible=!1;let m=new Wt,S=Bi?5:7,C=[],R=[];for(let I=0;I<=S;I++)C.push(I/S-.5,0,0,I/S-.5,1,0);for(let I=0;I<S;I++)R.push(I*2,I*2+2,I*2+1,I*2+1,I*2+2,I*2+3);m.setAttribute("position",new Ve(new Float32Array(C),3)),m.setIndex(R);{let I=[];for(let V=0;V<l;V++)f[V*4+3]<.5&&ft()<(Bi?.58:.72)&&I.push(V);let D=new Float32Array(I.length*4),U=new Float32Array(I.length*4);I.forEach((V,q)=>{D.set(h.subarray(V*4,V*4+4),q*4),U.set(f.subarray(V*4,V*4+4),q*4)}),m.setAttribute("iP",new Mt(D,4)),m.setAttribute("iB",new Mt(U,4)),m.instanceCount=I.length}let P=new Ne(m,new rt({glslVersion:vt,side:Ct,uniforms:Xe,vertexShader:v+"out vec2 u;out float d,ti,so,ro_;void main(){float x=position.x,a=iP.w;vec3 X=vec3(cos(a),0.,-sin(a)),Z=vec3(sin(a),0.,cos(a));float w=t*(2.3+iB.y*1.1)+iB.z*6.28+iP.x*.12,k=clamp(exc*1.7-iB.z*.45,0.,1.)*(1.-smoothstep(.05,.5,tarj));vec3 p=iP.xyz+Z*.18;float g=sin(w)*.34;p+=X*(x*1.12*cos(g)+sin(w)*.20);p.y+=1.55+.62*k+x*sin(g)*1.05-.30*(.25-x*x)+abs(sin(w*1.5))*.10*exc+position.y*.21+sin(x*9.-t*8.+iB.z*9.)*.045;p+=Z*sin(x*8.-t*7.+iB.z*9.)*.07;so=.78+.30*cos(x*9.-t*8.+iB.z*9.);u=vec2(x+.5,position.y);ti=fract(iB.y*7.3+iB.x*.13);d=length(camP-p);ro_=inf*smoothstep(-186.,-168.,iP.z)*(1.-smoothstep(22.,42.,abs(iP.x)));if(k<.03)p=vec3(0.,-90.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in float d,ti,so,ro_;out vec4 o;${T}void main(){vec3 R=vec3(.60,.012,.035),B=vec3(.86,.83,.79);float s=ti<.5?step(.5,fract(u.x*4.+.25)):ti<.75?step(.30,abs(u.y-.5)):step(.36,abs(u.x-.5));vec3 c=mix(R,B,s)*so*1.55;c=mix(c,c*vec3(1.5,.5,.42)+vec3(.35,.01,.01),ro_);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}));P.frustumCulled=!1,w.bfs=P;{let I=[];for(let D=0;D<l;D++){let U=s[D];f[D*4+3]>.5||U[2]>-186&&U[6]===0&&Math.abs(U[0])<30||ft()>(Bi?.055:.085)||I.push([U[0],U[1]+2.35+ft()*.3,U[2],ft()<.62?1:0,ft(),ft()])}w.ban2=zl(I),w.ban2.material.uniforms.kb.value=.25,w.ban2.visible=!1,Tt.add(w.ban2)}w.n=l,w.g=new Ot,w.g.add(M,y,P),w.car=y,w.g.visible=!1,Tt.add(w.g)}function m_(){let i=new rn(2048,2048,{generateMipmaps:!0,minFilter:Yn,type:dn,depthBuffer:!0}),e=new ji(-.575,18.4-.575,18.4,0,.1,20);e.position.set(0,0,8);let t=new Wi,n=[];Hl=991;let s=[.03,.03,.04],a=[[1,yi,1,0],[2,s,3,1],[0,ya,1,0],[7,yi,3,0],[5,[.13,.13,.14],3,1],[10,yi,1,0],[11,ya,1,2],[4,yi,1,1],[8,s,3,0],[1,yi,2,0],[9,yi,3,1],[0,kd[1],3,0],[3,yi,1,0],[2,yi,1,0],[4,ya,1,1],[6,[.03,.26,.09],3,0]].map(([l,c,h,f])=>({...Jt({}),k:l,co:void 0,e:1,c1:[...c,.3+l*.05],ro_:[f,h,0,0]}));for(let l=0;l<8;l++)a.forEach((c,h)=>n.push({...c,x:h*1.15,y:l*2.3+.03,z:0,r:l%2?Math.PI:0,a:0,fila:l<2?h%4===1?6:2:l<4?h%4===0?5:h%4===3?7:4:0,f:l<4?l<2?h*.13%1:h%4===0?.5:h%4===3?.3:.42:l<6?.12:.62,l:[.3,1,.8,14]}));let o=cn.grupo.parent;t.add(cn.grupo),cn.pinta(n,{x:9,z:9},{x:0,z:0},99,99,199),cn.mats.forEach(l=>l.uniforms.imp.value=1),cn.som.visible=!1,nn.setRenderTarget(i),nn.setClearColor(0,0),nn.clear(),nn.render(t,e),nn.setRenderTarget(null),cn.mats.forEach(l=>l.uniforms.imp.value=0),o&&o.add(cn.grupo),w.tex=i.texture,cn.lejanos.uniforms.tC.value=i.texture}function Ld(i,e,t,n=1){return new Ne(new Zt(e,t),new rt({glslVersion:vt,uniforms:{m:{value:i},k:{value:n}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D m;uniform float k;void main(){o=vec4(texture(m,u).rgb*k,1.);}"}))}function g_(){let i=(h,f,d)=>{let p=new Qi(.1,300,new Ps(128,{type:dn,generateMipmaps:!0,minFilter:Yn}));return p.position.set(0,h,f),p},e=i(1.7,-30),t=i(2.2,-103),n=i(1.6,-137);for(let[h,f]of[["A",e],["B",t],["C",n],["D",n]])Jn[h]=dd(Wu,h,tn,f.renderTarget.texture),Tt.add(Jn[h]);let s=new Ne(new si(390,24,16),new rt({glslVersion:vt,side:fn,depthWrite:!1,uniforms:{...Xe,cr:{value:.5},m:{value:tn.cielo}},vertexShader:"out vec3 d;void main(){d=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:"precision highp float;in vec3 d;out vec4 o;uniform float cr;uniform sampler2D m;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}float fb(vec2 p){return n(p)*.5+n(p*2.03+7.)*.25+n(p*4.1+3.)*.125+n(p*8.3)*.06;}void main(){vec3 v=normalize(d);float y=asin(clamp(v.y,0.,1.))/1.5708,x=.5-atan(-v.z,v.x)/6.28318;vec3 c=textureGrad(m,vec2(x,y*.994+.004),dFdx(vec2(v.x,y))*.2,dFdy(vec2(v.x,y))*.2).rgb;c+=(h(gl_FragCoord.xy)-.5)/200.;c=max(c,0.);c=c*c*2.5;float g=dot(c,vec3(.3,.5,.2));c=mix(c,vec3(.075,.07,.07),smoothstep(-.004,-.03,v.y));o=vec4(c*cr,1.);}"}));s.frustumCulled=!1,s.renderOrder=-1,Tt.add(s),w.cielo=s,cn=pd(Ud,Mr,tn),m_(),Tt.add(cn.grupo),Hl=77,d_(),p_(Bi?.94:1),w.co_=Iu(kn.coches,e.renderTarget.texture,Mr,w.coche,tn.coche),Tt.add(w.co_),w.arb=gd(Fd,kn.arboles,tn,Mr),ql=w.arb.G,Tt.add(ql),w.arb.pon(0,-60,0,-1,1),Lt=Pu(900),pn=Pu(420,"humo"),w.vs=Rd(60),w.tz=Cd(70),Tt.add(w.tz.M),w.pp=Fu(420),w.p2=Fu(900),Tt.add(w.vs.M,w.pp.M,w.p2.M),Tt.add(Lt.M,pn.M),bi=Lu(t.renderTarget.texture,w.furgon,tn.furgon),bi.visible=!1,Tt.add(bi),w.fur=[[15.2,-105,Math.PI],[21.6,-105,Math.PI],[-26,-96.75,0],[4.05,-86.2,Math.PI/2]].map(([h,f,d])=>{let p=Lu((h>4.5||h<0?t:e).renderTarget.texture,w.furgon,tn.furgon);return p.position.set(h,h<-20?.14:0,f),p.rotation.y=d,Tt.add(p),p}),w.cam=[["SERRANITOS",[.5,.03,.05],[["Serranito","6,50"],["Montadito","3,00"],["Papas bravas","4,00"],["Cerveza","2,50"],["Refresco","2,00"]]],["PAPAS AS\xC1S",[.78,.72,.62],[["Papa as\xE1","6,00"],["Con de todo","7,50"],["Camperos","6,00"],["Cerveza","2,50"],["Agua","1,50"]]],["LA PLANCHA",[.06,.1,.13],[["Hamburguesa","7,00"],["Perrito","4,50"],["Lomo","5,50"],["Cerveza","2,50"],["Refresco","2,00"]]]].map((h,f)=>{let d=Ed(...h),[p,g,_]=Xu[f];d.position.set(p,.14,g),d.rotation.y=_,Tt.add(d),d.updateMatrixWorld();let x=v=>d.localToWorld(new k(...v));return d.userData.L=d.userData.luces.map(x),d.userData.C=x(d.userData.chi),d.userData.V=x(d.userData.vent),d}),w.pc=wd(Zn(Nu(0,zn))),w.pc.visible=!1,Tt.add(w.pc),w.bo=[Uu(),Uu()],w.bo.forEach(h=>{h.visible=!1,Tt.add(h)}),w.tf=Ad(tn.tifo_vendimos),Tt.add(w.tf),w.ca=new Ot,[[-15,0,1],[-35,2,3],[-60,4,5],[-82,1,0]].forEach(([h,f,d],p)=>{let g=new Ne(new zt(.02,.02,16.4,5),Ni({c:[.1,.1,.1]}));g.rotation.z=Math.PI/2,g.position.set(0,15.3,h),w.ca.add(g),[[-4.55,f],[4.55,d]].forEach(([_,x])=>{let v=new Ne(new Zt(3.7,6.07),Ni({map:tn["tifo_"+_r[x][0]],dos:1,li:[.4,.32,.26],am:[.2,.18,.18],l:[.1,.3,1]}));v.geometry.translate(0,-3.05,0),v.position.set(_,15.25,h+.03),v.userData.f=x,w.ca.add(v)})});{let h=new Ot,f=(g,_=1)=>Ni({c:g,li:[.46*_,.4*_,.34*_],am:[.15,.15,.18]}),d=new zt(.27,.27,4.4,28,24);{let g=d.attributes.position;for(let _=0;_<g.count;_++){let x=g.getX(_),v=g.getY(_),T=g.getZ(_),u=Math.atan2(T,x),M=Math.min(...[-1.6,-.55,.55,1.6].map(y=>Math.abs(v-y))),b=1+.035*Math.sin(u*3+v*2.3)+.02*Math.sin(u*7-v*5)-.1*Math.exp(-M*M*120);Math.hypot(x,T)>.1&&(g.setX(_,x*b),g.setZ(_,T*b))}d.computeVertexNormals()}h.add(new Ne(d,f([.6,.565,.5])));let p=new Ne(new zt(.285,.285,.34,28,1,!0),Ni({map:tn.tifo_vendimos,li:[.5,.45,.4],am:[.14,.14,.16]}));p.position.y=2.03,h.add(p);for(let g of[-1.6,-.55,.55,1.6]){let _=new Ne(new zt(.262,.262,.05,24,1,!0),f([.05,.05,.055]));_.position.y=g,h.add(_)}h.rotation.set(0,.35,Math.PI/2),h.position.set(-1.9,.41,-123.4),w.ca.add(h),w.rollo=p}Tt.add(w.ca);for(let[h,f,d]of[[-.9,-122.1,.25],[-1.9,-122.3,.35],[-3.1,-122.7,.6],[-3.9,-123.7,1.4]])at.push(Jt({x:h,z:f,zo:"B",r:d,a:h>-1?2:4,vf:.7,k:0,bri:1,v:[.2,0,0,h>-2?1:3]}));w.nb=at.filter(h=>h.bd).length,w.b2=zl(Array.from({length:w.nb},(h,f)=>[0,-50,0,f%5<3?1:0,ft(),ft()])),w.b2.material.uniforms.al.value=1,w.b2.material.uniforms.kb.value=.12,Tt.add(w.b2),w.fa=new Ot,w.fa.add(Td(tn.rotulos)),Tt.add(w.fa);{let h=[];for(let f=0;f<8;f++)for(let d=-29;d<30;d+=.95){if(Math.abs(d-3)<1.3||f>4&&Math.abs(d-3)<5||ft()<.22)continue;let p=[d+We(-.3,.3),1.2+f*.31+2.5+We(-.1,.25),-175+f*.77+.3,Math.abs(d)<7?1:0,ft(),ft()];Math.abs(d-Os)>(f>4?3.4:2.1)&&h.push(p)}w.ban=zl(h),w.bnd=Sd(),Tt.add(w.bnd),w.ban.visible=!1,Tt.add(w.ban),at.push(Jt({x:-.35,z:-176.05,y:2,r:.12,a:2,vf:.9,k:0,zo:"D",c1:[.03,.03,.035,.9],v:[.2,1,0,0],cap:1}))}w.mar=In(1024,640,()=>{}),w.mt=Zn(w.mar);let r=Ld(w.mt,12.4,7.75,7);r.position.set(9,35.8,-333.98),w.pan=r,Tt.add(r),Gd("45:00".replace("45","00"));{let h=[];for(let d of[1,-1]){let p=-234.5+52.5*d,g=p+2*d;for(let _=0;_<=24;_++){let x=-3.66+_*7.32/24;h.push(x,2.44,p,x,2,g,x,2,g,x,0,g)}for(let _=0;_<=8;_++){let x=_*.25;h.push(-3.66,x,g,3.66,x,g);for(let v of[-3.66,3.66])h.push(v,Math.min(x*1.22,2.44),p,v,x,g)}}let f=new Ht;f.setAttribute("position",new Ve(new Float32Array(h),3)),w.red=new Vr(f,new rr({color:new et(1.5,1.5,1.5),transparent:!0,opacity:.45})),Tt.add(w.red)}let a=new Ne(new si(.11,14,10),new Yi({color:new et(4,4,4)}));a.position.set(0,.11,-234.5),Tt.add(a),w.ba=a,Tt.add(nt),Fs=new Ot,nt.add(Fs),Sn=Md(),Sn.p=Du(w.mano,tn.gente),Sn.p.scale.setScalar(1.16),Sn.p.position.set(.004,-.012,0),Sn.g=new Ot,Sn.g.add(Sn,Sn.p),Fs.add(Sn.g),Sn.g.visible=!1,Si=new Ot;let o=In(640,1e3,(h,f,d)=>{let p=h.createLinearGradient(0,0,f,d);p.addColorStop(0,"#c91226"),p.addColorStop(1,"#6d0711"),h.fillStyle=p,h.fillRect(0,0,f,d),h.fillStyle="rgba(255,255,255,.07)";for(let g=0;g<9;g++)h.fillRect(g*150-60,0,60,d);zn&&h.drawImage(zn,f/2-zn.width/zn.height*360/2,150,zn.width/zn.height*360,360),h.fillStyle="#fff",h.textAlign="center",h.font="92px Jacquard",h.fillText("Casta y coraje",f/2,640),h.font='600 46px "Barlow Condensed",sans-serif',h.fillText("PUERTA 23 \xB7 GOL NORTE",f/2,730),h.fillText("GRADA BAJA \xB7 DERBI",f/2,790),h.globalAlpha=.75,h.font='600 34px "Barlow Condensed",sans-serif',h.fillText("ACERCA EL CARN\xC9 AL LECTOR",f/2,900)}),l=Ld(Zn(o),.068,.106,1.25);l.position.set(-.004,.04,.006),l.rotation.x=-.05;let c=Du(w.mano,tn.gente);Si.add(l,c),Fs.add(Si),Si.visible=!1,Ln=bd(),Ln.visible=!1,Fs.add(Ln),cn.grupo.visible=Lt.M.visible=pn.M.visible=w.vs.M.visible=w.tz.M.visible=!1,Jn.C.visible=Jn.D.visible=w.pan.visible=w.red.visible=!1,Xe.mir.value=1,nn.setClearColor(0,1);for(let[h,f]of[[e,"A"],[t,"B"]])h.update(nn,Tt);Jn.C.visible=!0,n.update(nn,Tt),Xe.mir.value=0,cn.grupo.visible=!0}function Gd(i){let e=w.mar.getContext("2d");e.fillStyle="#08080a",e.fillRect(0,0,1024,640),e.fillStyle="#b30c1c",e.fillRect(0,0,1024,150),e.textAlign="center",e.fillStyle="#fff",e.font="120px Jacquard",e.fillText("Casta y coraje",512,112),e.font='700 138px "Barlow Condensed",sans-serif',e.fillText("SFC 0 \u2013 0 RBB",512,345),e.fillStyle="#ffc44d",e.font='700 170px "Barlow Condensed",sans-serif',e.fillText(i,512,570),w.mt.needsUpdate=!0}var B={d:-12,v:0,yaw:0,pit:.02,ty:0,tp:.02,and:!1,fase:0,pf:0,x:1,z:12,y:1.68,ob:0,ofy:0,sac:0},wn=null,wr=0,li=!1,ls=1e9,mn=null,Vl=[[-12,1],[20,.7],[36,1.9],[44,2.05],[50,1.5],[60,.4],[80,.35],[97.2,.35],[99,.2],[104,0],[107.5,-1],[110.5,-3.8],[113.3,-5.3],[115,-4.6],[117,-2.6],[120,1],[126,2.9],[131,3],[200,3]],Os=.6,x_=-169.27;function Ma(i){for(let e=1;e<Vl.length;e++)if(i<=Vl[e][0]){let[t,n]=Vl[e-1],[s,r]=Vl[e],a=(i-t)/(s-t);return n+(r-n)*(a*a*(3-2*a))}return 3}function v_(i){let e=-i;return i>160&&i<=166.5?.14+(i-160)/6.5*4.46:i>166.5?1.2+.31*Math.max(0,Math.floor((e+175)/.77)):i>132?.14:qu(0,e)}var __=i=>{li&&(wn={x:i.clientX,y:i.clientY,t:he,m:0,sy:i.clientY,st:performance.now()},B.and=!0,Tn.setPointerCapture&&Tn.setPointerCapture(i.pointerId))};Tn.addEventListener("pointerdown",__);Tn.addEventListener("pointermove",i=>{if(!wn)return;let e=2.6/Math.min(innerWidth,700);B.ty=Nn(B.ty-(i.clientX-wn.x)*e,-1.75,1.75),B.tp=Nn(B.tp+(i.clientY-wn.y)*e*.75,-.75,.95),wn.m+=Math.abs(i.clientX-wn.x)+Math.abs(i.clientY-wn.y),wn.x=i.clientX,wn.y=i.clientY,wr=he,w.sube&&wn.sy-i.clientY>innerHeight*.12&&w.sube()});var Vd=()=>{wn&&(performance.now()-wn.st<260&&wn.m<14&&B.d<131&&Mi&&he>(w.ta0||0)&&y_(),wn=null,B.and=!1)};for(let i of["pointerup","pointercancel","lostpointercapture"])Tn.addEventListener(i,Vd);Tn.addEventListener("contextmenu",i=>i.preventDefault());addEventListener("keydown",i=>{(i.key==="ArrowUp"||i.key==="w")&&(li&&(B.and=!0),w.sube&&w.sube()),i.key==="ArrowLeft"&&(B.ty+=.12),i.key==="ArrowRight"&&(B.ty-=.12)});addEventListener("keyup",i=>{(i.key==="ArrowUp"||i.key==="w")&&(B.and=!1)});function y_(){w.ta0=he+(w.tap?.16:.45),ke.palmada(.7),w.salto=Math.max(w.salto||0,.55),w.tap&&w.tap();for(let i of at)!i.ocu&&!i.cor&&i.v[3]<4&&!i.pe&&Math.hypot(i.x-B.x,i.z-B.z)<11&&(i.eu=he+.1+Math.random()*.4+2.2)}var Xl=Nt("#sub"),Dd=Nt("#pista"),os=Nt("#bot"),_a=0,qt=(i,e=3.6)=>{Xl.innerHTML=i,Xl.classList.add("on"),_a=he+e},_i=i=>{Dd.textContent=i||"",Dd.classList.toggle("on",!!i)};function Ou(i){return new Promise(e=>{os.innerHTML="",i.forEach((t,n)=>{let s=document.createElement("button");s.type="button",s.innerHTML=t.h||t,t.c&&(s.className=t.c),s.onclick=()=>{os.classList.remove("on"),os.innerHTML="",Yl=null,e(n)},os.append(s)}),Yl=t=>os.children[t].click(),requestAnimationFrame(()=>os.classList.add("on"))})}var Yl=null,M_=(i,e)=>{Nt("#hora").textContent=`20:${String(i).padStart(2,"0")}`,Nt("#falta").textContent=e},he=0,Mi=null;function*_t(i){let e=he+i;for(;he<e;)yield}function*rs(i){for(ls=i,li=!0;B.d<i-.06;)yield;B.v=0,li=!1,B.and=!1,Vd()}var ln=(i,e,t)=>{mn={x:i,y:e,z:t}};function*Bu(i){let e,t=!1;for(i.then(n=>{e=n,t=!0});!t;)yield;return e}var vr=[[4,"\u2014\xBFT\xFA has comido algo?<br>\u2014Yo desde anoche no puedo."],[16.5,"\u2014Pap\xE1, \xBFhoy ganamos?<br>\u2014Hoy s\xED, hijo. Hoy s\xED."],[37,"\u2014Quillo, \xBFllevas las entradas?<br>\u2014Que s\xED, pesao, que las llevo."],[62.5,"\u2014\xA1La madre que los trajo,<br>qu\xE9 susto!"],[72,"\u2014Calla, calla\u2026 \xBFNo los oyes?"],[86,"\u2014\xA1Que vienen, que vienen!"],[106,"\u2014\xA1Eh! \xA1Que hoy no se escapa!"],[117.5,"\u2014Mira c\xF3mo tengo los vellos."],[127,"\u2014Sin empujar, que entramos todos."],[143,"\u2014Venga, venga, que est\xE1n saliendo."]],Ns=0,b_=[[-7.6,-116.8,2.75,1.9],[9.4,-119.4,2.75,1.9],[-1.9,-123.4,3,1.1],[-15.2,-107.6,1.6,.7],[12.2,-107.9,1.6,.7],[-3.4,-114.6,.6,.5],[6.6,-114.6,.6,.5],[8.9,-111.9,3.3,1.9],[-19.6,-112.6,3.2,2],[20.4,-113.6,3.2,2]],Yu=()=>{let i=he-w.cor,e=1.8,t=-4.4,n=-49+e*i,s=t-2.4;if(n<s)return{x:n,v:e};let r=(n-s)/2.4,a=1-Math.exp(-r);return{x:s+2.4*a,v:e*Math.exp(-r)}},kt=(i,e,t=46,n=0)=>{(w.coh=w.coh||[]).push({x:i,z:e,y:t,c:n,t:he+Math.random()*.15}),w.coh.length>7&&w.coh.shift()},Zu=(i,e,t=9)=>{w.trc={x:i,z:e,n:t,i:0,t:he}},cs=(i,...e)=>w[i].tira(he,...e),zu=[[8,()=>{cs("pp",[-6.6,7.9,-18],[1.9,1.2,-.6],[1.2,.4,4]),ln(-6,7,-19),setTimeout(()=>{B.d<20&&(mn=null)},2600),qt("\u2014\xA1Vecina, tira m\xE1s,<br>que hoy se gana!",3.4),ke.rugido(.2,4)}],[13,()=>kt(-5,-120)],[21,()=>{kt(6,-125),kt(-9,-118,40,1)}],[34,()=>cs("pp",[7,9.5,-46],[-1.8,1.4,.4],[1.2,.4,6])],[57,()=>{Zu(-4.7,-67,11),ke.rugido(.25,4)}],[66,()=>{kt(3,-118,44),kt(-12,-122,50,1),kt(14,-126,42,2)}],[76,()=>{cs("p2",[-6.8,8.2,-88],[2.6,1.4,.2],[1.6,.5,9]),w.pote=he,ke.bengala(.6,-.4),setTimeout(()=>ke.bengala(.6,.4),350)}],[103,()=>{for(let i=0;i<5;i++)setTimeout(()=>kt(-16+i*8,-168,52+i%2*8,i%3),i*330)}],[122,()=>{cs("p2",[0,11,-131],[0,1,1.6],[16,.6,3]),kt(-10,-170,56,1),kt(12,-170,58,0)}]],ku=0;function*Nd(){as("calle"),w.salto=0,w.pz=B.z-6.2,ke.canto(2,.62),ke.rugido(.38,5),ke.bengala(.5,.2),kt(-3,-95,38),yield*_t(.7),w.ne=0,ln(-.2,2.2,-6.5),kt(5,-105,44,1),yield*_t(1.5),qt("Noche de derbi.<br>Tu gente ya est\xE1 en la calle.",3.6),yield*_t(1.9),mn=null,_i("Mant\xE9n pulsado para andar \xB7 toca para dar palmas"),li=!0;let i=B.d;for(;B.d<i+3;)ls=27.4,yield;_i(""),yield*rs(27.4),ln(-.4,1.9,-33),w.corro=1,yield*_t(.9),qt("\u2014\xA1Vente, vente!<br>\xA1Aqu\xED no se queda nadie quieto!",3.2),_i("Toca al ritmo del bombo: \xA1a botar!");let e=0,t=0;w.tap=()=>{e++,w.salto=1,w.gas=Math.min(1,e/8),ke.palmada(.9),e===4&&(ke.bengala(.6),kt(-2,-88,36))},li=!0,ls=B.d;let n=he+13;for(;e<9&&he<n;)yield;w.tap=null,_i(""),li=!1,w.gas=1,ke.rugido(.8,6),cs("pp",[-.4,3.2,-33.4],[0,3.4,.8],[3,.5,3]),kt(-4,-100,42,0),kt(4,-104,48,1),setTimeout(()=>kt(0,-96,40,2),420),qt(e>=9?"\u2014\xA1Ole ah\xED! \xA1Eso es!":"\u2014\xA1Venga, que nos vamos!",2.8),yield*_t(2.9),w.corro=0,mn=null,yield*rs(44),w.bar=1,ln(3,1.42,-46.4),yield*_t(1),qt("\u2014\xA1Illo, por fin!<br>Toma, que se calienta.",4),(yield*Bu(Ou(["Venga, una r\xE1pida","Luego, que no llego"])))===0?(Sn.g.visible=!0,w.va=0,w.vm=1,ke.tin(),yield*_t(1.3),w.bri=he,qt("\u2014\xA1Por los del tercer anillo!",3.4),yield*_t(.75),w.vm=2,yield*_t(.5),ke.tin(),setTimeout(()=>ke.tin(),130),ke.rugido(.3,4),yield*_t(2),w.bri=0,w.vm=3,ke.trago(),yield*_t(2.2),w.vm=4,qt("\u2014Tira, tira, que no entramos.",2.8),yield*_t(1),Sn.g.visible=!1):qt("\u2014\xA1Dentro nos vemos!",2.6),mn=null,w.bar=0,yield*rs(97.2),ln(-20,2,-102),as("bus"),w.bus=w.cor=he,bi.visible=!0,qt("\u2014\xA1Cuidado, que viene la polic\xEDa<br>abriendo paso!",3.4);let r=0;for(;he-w.bus<25.5;){let f=he-w.bus,d=Yu();!wn&&he-wr>1.2&&(mn=f<6.2?{x:Nn(bi.position.x+2,-36,24),y:1.8,z:-102}:{x:Nn(d.x,-36,-6.5),y:1.75,z:-102}),r===0&&f>5&&(r=1,ke.bengala(.6,-.5),kt(-34,-128,46)),r===1&&f>8.5&&(r=2,qt("\u2014\xA1Ah\xED est\xE1n! \xA1Ah\xED est\xE1n!",3.2),kt(-20,-126,50,1),kt(-28,-130,42,2)),r===2&&f>15&&(r=3,ke.rugido(.55,5),cs("p2",[-12,9,-102],[1,1.4,0],[20,.6,6]),Zu(-12,-97.6,12)),r===3&&f>20&&(r=4,qt("\u2014\xA1Canta, co\xF1o, canta!",3),ke.bengala(.6),kt(6,-135,54),kt(-6,-135,50,1)),yield}mn=null,as("explanada"),ln(6,11,-131),_i("M\xE9tete con ellos: hacia la puerta 23");let a=B.d;for(;B.d<a+2.5;)ls=113.3,li=!0,yield;_i(""),mn=null,yield*rs(113.3),ln(-7.6,1.7,-116.8),qt("\u2014\xBFCu\xE1l quieres, miarma?",3.6);let o=yield*Bu(Ou(Bl.map((f,d)=>({h:`<img src="${w.min[d]}" alt="Bufanda ${f[0]}">`,c:"tela"}))));w.buf=o,Ln.material.uniforms.m.value=w.telas[o],qt("\u2014Esa da suerte, ya ver\xE1s.",3),yield*_t(1.2),mn=null,yield*rs(120),ln(-1.1,1.5,-122.4),qt("\u2014\xA1Eh, t\xFA! Echa una mano aqu\xED.<br>\xBFQu\xE9 tifo subimos hoy?",6),os.classList.add("tifos");let l=yield*Bu(Ou(_r.map(f=>({h:`<img src="tx/tifo_${f[0]}.webp${Ui}" alt="${f[1].replace("<br>"," ")}">`,c:"tela"}))));for(os.classList.remove("tifos"),w.tq=l,w.tf.material.uniforms.m.value=tn["tifo_"+_r[l][0]],w.rollo.material.uniforms.tC.value=tn["tifo_"+_r[l][0]],qt("\u2014Esa. \xA1Esa es! Nos vemos dentro.",3),yield*_t(1.2),mn=null,yield*rs(132.7),Si.visible=!0,w.tm=0,ln(3.35,1.5,-136),_i("Toca para pasar el carn\xE9"),w.toque=!1,li=!1;!w.toque;)yield;_i(""),w.tm=1,yield*_t(.75),ke.bip(),w.fl=he,yield*_t(.8),w.tm=2,mn=null,qt("Puerta 23. Grada baja.",3),yield*_t(.4),Si.visible=!1,as("tunel"),yield*rs(159.4),qt("\u2014\xBFLo oyes? Sube, sube.",2.6),as("boca"),yield*rs(167.4),as("campo"),ke.rugido(.9,6),ln(0,nt.aspect<1?-6:2.5,-250),w.exc=.8,w.ondea=.6,w.bk=1,Nt("#hud").classList.add("fuera"),yield*_t(1.5),qt("\u2014\xA1Aqu\xED, aqu\xED!<br>Que te hemos guardado el sitio.",3.2);{let f=he,d=B.d,p=0;for(;p<1.55;)p=(he-f)/3.2,B.d=Math.max(d,bt(d,168.9,lt(0,.42,p))),w.as=lt(.36,1,p),w.as2=p,p<.95&&(B.v=.9),yield;w.as=1,w.as2=2,ls=B.d}ln(-6,6.3,-174),ke.rugido(.8,5),yield*_t(2.8),ln(7.6,6.3,-174),yield*_t(3.4),ln(Os,nt.aspect<1?1:4,-250),yield*_t(1.6),w.bk=0,qt("\u2014\xA1El tifo! \xA1Arriba, arriba!<br>\xA1Que no se caiga!",3.4),w.exc=.95,w.tk=1,ln(3,nt.aspect<1?6.2:9.5,-186),yield*_t(1.6),w.inf=.45,ke.bengala(.7,-.6),yield*_t(.5),ke.bengala(.7,.5),yield*_t(2.8),w.neg=1,w.inf=1,w.tv=he,w.ta=1,w.car.visible=!0,w.ondea=1,ke.rugido(1,6),ke.bengala(.8,-.3),Zu(0,-182,14),cs("p2",[0,19,-166],[0,1.5,-3],[44,1,8],2.6),yield*_t(1.2),qt(_r[w.tq||0][1],6.4),kt(-26,-120,62,0),kt(26,-120,66,0),yield*_t(3),ke.rugido(.8,6),ke.bengala(.7,.4),kt(-14,-112,70,1),kt(14,-112,64,0),yield*_t(5.2),w.neg=1,w.tv=0,w.tk=0,w.bk=1,w.exc=1,w.car.visible=!0,w.ondea=1,ln(-6,6.5,-174),ke.rugido(.7,6),yield*_t(3.2),ln(7.6,6.5,-174),yield*_t(3.6),ln(Os,5,-290),yield*_t(1.4),mn=null,_i("Desliza hacia arriba: levanta la bufanda"),li=!0,ls=B.d;let c=!1;w.sube=()=>{c=!0};let h=he+14;for(;!c&&he<h;)yield;for(w.sube=null,_i(""),Ln.visible=!0,w.bs=he,ln(0,7,-290),ke.rugido(.8,5),w.exc=1,cs("p2",[0,15,-172],[0,1,-2.4],[26,1,7],2.6),yield*_t(5),qt("\u2014\xA1M\xE1s fuerte, que no se oye!",3),ke.rugido(.7,5),yield*_t(5.5),w.ta=0,w.bk=0,w.inf=.35,w.du=.45,w.exc=.45,w.bb=he,yield*_t(2),ln(0,3,-234.5),Ln.visible=!1,yield*_t(.8),w.sac=he,ke.pita(),yield*_t(.7),w.du=1,w.bk=1,ke.rugido(1,7),w.exc=1,yield*_t(5),w.foto=!0,yield,yield,Nt("#fin").classList.add("on"),as("fin");;)yield}var S_=(()=>{let i=[],e=(n,s)=>[n,1.25+(s*.78+.45)*.4+2.15,-174.55+s*.78,0],t=(n,s)=>[n,11.9+(.6+s*.82)*.7217+2.15,-158.4+s*.82,1];for(let[n,s]of[[-9,5],[15,4],[-17,8],[21,9],[-25,3],[28,5],[11,8],[-12,9],[-32,7],[33,8],[-20,1],[18,1]])i.push(e(n,s));for(let[n,s]of[[-17,3],[17,4],[-22,10],[21,12],[-17.5,17],[18,19],[-28,6],[28,7],[-25,20],[26,22],[-33,14],[33,15],[-19,24],[20,25]])i.push(t(n,s));return i.map((n,s)=>[s*7%i.length,n]).sort((n,s)=>n[0]-s[0]).map(n=>n[1])})(),w_=(()=>{let i=[[1.05,2.6],[5.35,.3],[.2,.2],[4.95,3.4],[7.4,1.2],[-2.2,1.6],[-5.4,2.6],[10.4,2.2],[-9,3.6],[14.5,3.8]].map(([e,t])=>[e,1.25+(t*.78+.45)*.4+2.25,-174.55+t*.78,1.25]);for(let[e,t]of[[-26,5],[-9,9],[6,4],[19,10],[30,6]])i.push([e,1.25+(t*.78+.45)*.4+2.2,-294.4-t*.78,2.6]);for(let[e,t,n]of[[-205,6,1],[-236,10,1],[-262,4,1],[-200,8,-1],[-229,4,-1],[-258,9,-1]])i.push([n*(41.5+t*.78),1.25+(t*.78+.45)*.4+2.2,e,2.6]);return i})(),en="calle";function as(i){if(en=i,i==="campo")for(let e of["LA","LB","ventanas","ventanas_e","bajos","bajos_e","ladrillo","ladrillo_n","crema","crema_n","losa","losa_n","albero","albero_n","asfalto","asfalto_n","calca","hojas","fachada","mosaico","coche","corteza_pl","corteza_ja"])tn[e]&&tn[e].dispose()}var Hd=3,yr=0,va=16,Gu=0,ba=1.6,T_=new k,Fi=new k;function Zl(i){he+=i,Xe.t.value=he,Mi&&Mi.next(),_a&&he>_a&&(Xl.classList.remove("on"),_a=0);let e=B.and&&li&&B.d<ls-.05?B.d>160?1.25:B.d>94&&B.d<132?2.45:2.4:0;for(B.v+=(e-B.v)*Math.min(1,i*(e?3:7)),B.d=Math.min(B.d+B.v*i,Math.max(ls,B.d)),B.fase+=B.v*i*1.32,(B.fase|0)!==B.pf&&(B.pf=B.fase|0,B.v>.4&&ke.paso(.05,B.d>133));Ns<vr.length&&B.d>vr[Ns][0]&&!(_a&&B.d<vr[Ns][0]+6);)B.d<vr[Ns][0]+6&&qt(vr[Ns][1],4,vr[Ns][2]),Ns++;for(;Mi&&ku<zu.length&&B.d>zu[ku][0];)zu[ku++][1]();{let u=w.salto||0;u>0&&!w.vy&&(w.vy=1.1+1.5*u,w.salto=0),w.vy!==void 0&&w.vy!==0&&(w.hy=(w.hy||0)+w.vy*i,w.vy-=9.8*i,w.hy<=0&&(w.hy=0,w.vy=0))}if(mn&&!wn&&he-wr>.8){let u=mn.x-B.x,M=mn.z-B.z,b=Math.atan2(-u,-M),y=Math.atan2(mn.y-B.y,Math.hypot(u,M));B.ty+=(b-B.ty)*Math.min(1,i*1.7),B.tp+=(y-B.tp)*Math.min(1,i*1.7)}else if(!mn&&B.v>.5&&he-wr>1.1){let u=(Ma(B.d+3)-Ma(B.d))/3;B.ty+=(-Math.atan(u)-B.ty)*Math.min(1,i*1.2),B.tp+=((B.d>161&&B.d<166?.32:B.d>115&&B.d<126?.16:nt.aspect<1?.085:.03)-B.tp)*Math.min(1,i*1.1)}B.yaw+=(B.ty-B.yaw)*Math.min(1,i*13),B.pit+=(B.tp-B.pit)*Math.min(1,i*13);let t=Nn(B.v/2),n=B.fase*Math.PI;B.ob=t;let s=Math.abs(Math.sin(n))*.042*t,r=Math.sin(n)*.022*t;{let u=w.as||0;B.x=bt(Ma(B.d),Os,u),B.z=bt(-B.d,x_,u)}let a=1.68+v_(B.d);B.ys=(B.ys??a)+(a-(B.ys??a))*Math.min(1,i*9),B.y=B.ys+s;let o=w.exc||0,l=en==="campo"||en==="fin"?Math.abs(Math.sin(he*3.3))*.025*o:0;if(nt.position.set(B.x+r*Math.cos(B.yaw),B.y+(w.hy||0)+l+Math.sin(he*.9)*.004,B.z-r*Math.sin(B.yaw)),nt.rotation.set(B.pit+Math.sin(n*2)*.0022*t,B.yaw+Math.sin(he*.43)*.004,-Math.sin(n)*.0045*t,"YXZ"),nt.updateMatrixWorld(),w.tv){let u=he-w.tv;nt.position.set(bt(-10,5,lt(0,9,u)),bt(6,14,lt(0,9,u)),nt.aspect<1?bt(-226,-216,lt(0,9,u)):bt(-206,-198,lt(0,9,u))),nt.up.set(0,1,0),nt.lookAt(0,nt.aspect<1?16.5:15,-161),nt.updateMatrixWorld()}if(w.cz){let u=w.cz;if(u.x!==void 0&&(nt.position.x=u.x),u.yy!==void 0&&(nt.position.y=u.yy),u.z!==void 0&&(nt.position.z=u.z),u.f){let M=nt.fov;nt.fov=u.f,nt.updateProjectionMatrix(),nt.fov=M}nt.updateMatrixWorld()}Xe.camP.value.copy(nt.position),nt.getWorldDirection(Fi),w.bo&&(w.bo[0].visible=!1);let c=17+Math.min(42,Math.round(B.d<96?(B.d+12)/108*13:B.d<132?13+(B.d-96)/36*17:30+(B.d-132)/36*10));c!==w.min0&&(w.min0=c,M_(c,`faltan ${Math.max(1,60-c)}\u2032`));{let u=B.d<27.6&&(B.d<27.3||w.corro!==0)?Math.max(B.z-7.5,-31.6):B.d<64?B.z-9.5-3*lt(30,40,B.d):-119.5;if(w.pz===void 0){w.pz=B.z-8,w.px=0,w.pv=0;for(let b of at)b.pe&&(b.f0=b.f*6.28)}let M=u<w.pz-.25?Math.min(B.d<64?3:2.05,(w.pz-u)*1.3+.6):0;w.pv+=(M-w.pv)*Math.min(1,i*3),w.pz=Math.max(u,w.pz-w.pv*i),w.px=bt(-.2,-3.2,lt(-70,-94,w.pz))+bt(0,-9.6,lt(-98,-119,w.pz))}if(Mi&&B.d<131&&he>(w.ol||6)){w.ol=he+3.5+Math.random()*4;let u=B.x+(Math.random()*16-8),M=B.z-6-Math.random()*18;for(let b of at)!b.ocu&&!b.cor&&!b.pe&&!b.fijo&&!b.bar&&b.v[3]<4&&Math.hypot(b.x-u,b.z-M)<5&&Math.random()<.75&&(b.eu=he+1.6+Math.random()*2)}Mi&&B.d>14&&B.d<131&&he>(w.pt||14)&&(w.pt=he+9+Math.random()*12,w.pe={t:he,x:(Math.random()<.5?-1:1)*(4+Math.random()*8),z:B.z-22-Math.random()*22},w.pe.z>-96&&(w.pe.x=Math.sign(w.pe.x)*5.6),ke.petardo(.42,Nn((w.pe.x-B.x)/10,-1,1)));let h={P:B.d<131,A:B.d<112,B:B.d>44&&B.d<140,C:B.d>100&&B.d<166,D:B.d>157};for(let u of at){if(u.ocu=!h[u.zo],u.ocu)continue;if(u.eu){if(he<u.eu){u.a0===void 0&&(u.a0=u.a,u.a=u.v[0]>.55?5:4),u.f=(u.f+i*1.15)%1;continue}u.a=u.a0,u.a0=void 0,u.eu=0}if(u.fijo){u.f=(u.f+i*u.vf*.7)%1;continue}if(u.pe){let b=w.pv>.35;if(u.x=w.px+u.dx+Math.sin(he*.7+u.f0)*.12,u.z=w.pz+u.dz,u.y=qu(u.x,u.z),u.r=b?Math.PI:Math.PI+(u.v[0]-.3)*1.2+(w.bar||B.v<.3?Math.sin(he*.3+u.f0)*.9:0),(u.cb||0)<he&&(u.cb=he+1+Math.random()*2.5,u.b5=u.ben||u.bd||Math.random()<.4),u.a=u.b5?5:b?0:4,w.corro){let S=w.gas||0,C=Math.atan2(B.x-u.x,B.z-u.z)-u.r;u.rc=(u.rc||0)+(1-(u.rc||0))*Math.min(1,i*2.5),u.r+=Math.atan2(Math.sin(C),Math.cos(C))*u.rc,u.a=u.b5||S>.6?5:4,u.y+=Math.max(ke.yt?Math.abs(Math.sin((he+u.f0*.04)*6))*.16:ke.pulso()*.2,0)*(.35+.65*S)*(.6+.6*u.v[0])}else u.rc=0;u.f=(u.f+i*(u.a===0?w.pv/1.32:1))%1,u.l0=(u.l0||0)-i,u.l0<0&&(u.l=Mr(u.x,0,u.z),u.l0=.3);let y=u.x-B.x,m=u.z-B.z;y*y+m*m<1&&(u.ocu=!0),u.bom2&&(w.bo[0].visible=en!=="bus",w.bo[0].position.set(u.x+Math.sin(u.r)*.42,u.y+1,u.z+Math.cos(u.r)*.42),w.bo[0].rotation.y=u.r);continue}if(u.cor){if(!w.cor){u.ocu=!0;continue}let b=Yu(),y=b.v<.05;if(u.x=b.x-u.de+Math.sin(he*.5+u.f*9)*.05,u.z=-102+u.la+Math.sin(he*.4+u.v[0]*9)*.06,u.y=0,u.x<-64){u.ocu=!0;continue}u.r=y?Math.PI-(u.v[0]-.3)*.9-1*(u.de<9,0):Math.PI/2,(u.cb||0)<he&&(u.cb=he+1.5+Math.random()*3,u.a=u.ben||u.bd||Math.random()<.45?5:4),y&&u.a>3&&(u.y+=ke.pulso()*.1*u.v[0]),u.l0=(u.l0||0)-i,u.l0<0&&(u.l=Mr(u.x,0,u.z),u.l0=.3);let m=u.x-B.x,S=u.z-B.z;m*m+S*S<1.2&&(u.ocu=!0),u.f=(u.f+i*.8)%1,u.bom&&!u.ocu&&en==="bus"&&(w.bo[0].visible=!0,w.bo[0].position.set(u.x+Math.sin(u.rr??u.r)*.42,u.y+1,u.z+Math.cos(u.rr??u.r)*.42),w.bo[0].rotation.y=u.rr??u.r);continue}let M=u.vf;if(u.mv){let b=u.vel,y=u.zo==="B"&&u.exp&&en!=="bus"||u.zo!=="B"||1,m=u.x-B.x,S=u.z-B.z,C=m*m+S*S;if(C<3.2&&u.zo!=="C"&&(u.x+=Math.sign(m||1)*i*(2.2-C*.45),C<.8&&(u.ocu=!0)),w.bar&&(u.x-2.9)**2+(u.z+45.6)**2<6.5&&(u.ocu=!0),C<150&&(u.fr=(u.fr||0)+1)%3===0){for(let P of at)if(P!==u&&P.zo===u.zo&&!P.ocu){let I=u.x-P.x,D=u.z-P.z;if(I*I+D*D<.3&&(I||D)){u.x+=(I>=0?1:-1)*i*1.6;break}}}u.at?u.z+=b*i:u.z-=b*i,u.zo==="A"&&u.z<-82.4&&u.z>-90.5&&u.x>1.6&&u.x<5.2&&(u.x-=i*1.5),u.zo==="A"&&!u.at&&u.z<-38&&u.z>-54&&u.x>1.6&&u.x<5.9&&(u.x-=i*1.2);let R=u.at?1:-1;if(u.z<u.lim[0]?(u.z=u.lim[1],u.exp&&(u.x=Math.random()*52-26)):u.z>u.lim[1]&&(u.z=u.lim[0]),M=b/1.32,u.zo==="B")for(let[P,I,D,U]of b_){let V=u.x-P,q=u.z-I;Math.abs(V)<D&&q<U+1.8&&q>-U&&(u.x+=(V>=0?1:-1)*i*(q<U?3.2:1.7))}u.l0=(u.l0||0)-i,u.l0<0&&(u.l=Mr(u.x,0,u.z),u.l0=.25+Math.random()*.2),u.r=R<0?Math.PI:0,u.zo==="B"&&(u.x+=Math.sign([-5.6,3].reduce((P,I)=>Math.abs(I-u.x)<Math.abs(P-u.x)?I:P)-u.x)*i*.1*(u.z<-118?3:1))}if(u.zo!=="D"&&(u.y=qu(u.x,u.z)+(u.yo||0)),u.zo==="C"&&(u.y=.14),u.gr){let b=o*(.7+.6*u.v[0]),y=o>.8?5:o>.45?4:2;if((u.cb||0)<he&&(u.cb=he+1+Math.random()*3,u.a=u.bfl&&o>.3?4:Math.random()<b*.9?Math.random()<.5?y:4:2,u.junto&&(u.a=u.a>3?5:2)),u.ocu=!w.as&&u.z>B.z+.6&&Math.abs(u.x-B.x)<1,u.sit!==void 0){let m=lt(.62,1.5,w.as2||0);u.x=bt(3.1,u.sit,m),m||(u.ocu=!0)}}if(u.fan){let b=en==="bus"&&he-w.bus>5;(u.cb||0)<he&&(u.cb=he+1.2+Math.random()*2,u.a=b?u.ben||Math.random()<.5?5:4:Math.random()<.7?2:4),u.ben&&(u.a=5)}if(u.jug){let b=w.sac?he-w.sac:0;if(b>1.2&&u.x0*u.x0>4){u.a=0;let y=he*u.w*.4+u.x0;u.x=u.x0+Math.sin(y)*4*lt(1.2,5,b),u.z=u.z0+Math.cos(y*1.3)*3*lt(1.2,5,b),u.r=y,M=1.1}else u.a=2,u.r=Math.atan2(-u.x,-234.5-u.z),M=.6}if(u.am&&w.bar){let y=Math.atan2(B.x-u.x,B.z-u.z)-u.r;y=Math.atan2(Math.sin(y),Math.cos(y)),u.r+=y*Math.min(1,i*2),u.a=3,w.bri&&he-w.bri<2.7&&he-w.bri>u.v[0]*.25?(u.fila=11,u.f=(he*.12+u.v[0])%1):u.fila===11&&(u.fila=void 0,u.f=0)}u.fila===void 0&&(u.f=(u.f+i*M*(u.a<2?1:u.a===4?1.35:.62))%1)}if(cn.andares(at,i),w.tz.limpia(),!w.tv)for(let u of at)u.bfl&&!u.ocu&&u.a>3&&(u.x-B.x)**2+(u.z-B.z)**2<900&&cn.mano(u,Us)&&cn.mano(u,Vu,1)&&Us.y-u.y>1.3&&Vu.y-u.y>1.3&&w.tz.pon(Us,Vu,u.v[0],Math.min(3,(u.l||[0,0,0,1])[3]%10));if(w.tz.sube(),w.b2){let u=w.b2.pos.array,M=0;for(let b of at)b.bd&&!b.ocu&&M<w.nb&&(u[M*4]=b.x+.1,u[M*4+1]=b.y+3*b.e,u[M*4+2]=b.z,M++);w.b2.geometry.instanceCount=M,w.b2.pos.needsUpdate=!0,w.b2.visible=M>0&&B.d<134}Lt.limpia(),pn.limpia();for(let u=0;u<6;u++)Xe.dC.value[u].setRGB||Xe.dC.value[u].set(0,0,0);let f=u=>.78+.22*Math.sin(he*31+u*9)*Math.sin(he*17+u*5)+.1*Math.random(),d=0,p=(u,M,b,y,m,S)=>{d<6&&(Xe.dP.value[d].set(u,M,b),Xe.dC.value[d++].set(y,m,S))},g=(u,M,b,y,m,S,C)=>{let R=Math.cos(m),P=Math.sin(m),I=(he*1.9+M*.07)%1,D=I<.5,U=I*2%1,V=U<.22||U>.32&&U<.54?1:.1;return u.userData.az.forEach((q,H)=>{let j=H?1:-1,X=j>0===D?V:.1;if(q.material.color.setRGB(.02+.9*X,.08+3.4*X,.5+20*X),S&&X>.1){let ee=M+R*.72+P*j*.36,Y=y-P*.72+R*j*.36;Lt.pon(ee,b+2.38,Y,1.5,.5*X,2.4*X,15*X,1),C&&Lt.pon(ee,b+2.38,Y,4,.2*X,.9*X,5*X,1),C&&p(ee,b+2.9,Y,.9*X,3.6*X,18*X)}}),V};if(en==="bus"||w.bus&&he-w.bus<16){let u=he-w.bus,M=-43+u*7.5;if(bi.visible=M<64,bi.position.set(M,Math.sin(he*7)*.006,-102),M<64){let S=.55+.45*(Math.sin(he*16)>0);g(bi,M,0,-102,0,1,1),p(M+5,1.1,-102,9*S,8.5*S,7.5*S);for(let C of[-.8,.8])Lt.pon(M+2.62,.93,-102+C,.7,8*(C>0?S:1.4-S),7.6*(C>0?S:1.4-S),7*(C>0?S:1.4-S),1)}let b=M-B.x,y=Math.hypot(b,-102-B.z),m=-7.5*b/y;ke.sirena(M<64?.3/(1+y*y*.006)*lt(64,30,M):0,1+m/343*2.2,u>4.2&&u<7.5?1:0)}else bi.visible=!1,ke.sirena(0);{w.fur.forEach((u,M)=>{let b=u.position,y=Math.abs(b.z-B.z);u.visible=B.d<131&&(M===3||B.d>50),u.visible&&g(u,b.x,b.y,b.z,u.rotation.y,b.z<B.z+3,y<26&&(M===3||M===0)&&d<5)});for(let u of w.cam){if(u.visible=B.d<131&&B.d>50,!u.visible)continue;let M=u.userData;if(B.d>60){for(let[b,y]of M.L.entries())Lt.pon(y.x,y.y,y.z,.17,9,6.2,3,.85+.15*Math.sin(he*3+b));Lt.pon(M.V.x,M.V.y,M.V.z,2.2,1.5,1.05,.55,1),B.d>84&&d<6&&p(M.V.x,M.V.y,M.V.z,5.5,3.9,2.1);for(let b=0;b<6;b++){let y=(he*.16+b/6)%1;pn.pon(M.C.x+y*1.5+Math.sin(b*3+he*.3)*.15,M.C.y+y*2.6,M.C.z,.18+y*.9,.17,.165,.17,.3*(1-y)*Math.min(1,y*6))}}}}if(w.cor){let u=Yu();w.pc.visible=B.d<131,w.pc.position.set(u.x,1.35+Math.abs(Math.sin(he*3.6))*.03*(u.v>.05?1:.3),-102),w.pc.rotation.y=Math.PI/2}if(w.pe&&he-w.pe.t<2.2){let u=he-w.pe.t,M=w.pe,b=Math.exp(-u*9);p(M.x,.5,M.z,90*b,80*b,62*b),b>.05&&Lt.pon(M.x,.4,M.z,2.6,60*b,52*b,40*b,1);for(let y=0;y<4;y++)pn.pon(M.x+Math.sin(y*2)*u*.5,.4+u*(.5+y*.14),M.z+Math.cos(y*2)*u*.5,.4+u*.8,.1,.09,.09,.42*(1-u/2.2))}let _=(u,M,b,y,m,S=9,C=1)=>{let R=f(y);Lt.pon(u,M+.05,b,.95*R*C,7,1.15,.7,m),Lt.pon(u,M,b,.1*C,70,40,26,m);for(let P=0;P<3;P++){let I=(he*1.7+P/3+y*.21)%1,D=P*2.4+y+Math.floor(he*1.7+P/3+y*.21)*1.9;Lt.pon(u+Math.cos(D)*I*.34*C,M+(I*.3-I*I*.75)*C,b+Math.sin(D)*I*.34*C,.018*C,40*(1-I),18*(1-I),6*(1-I),m)}for(let P=0;P<S;P++){let I=(he*.11+P/S+y*.37)%1;pn.pon(u+I*3.4+Math.sin(P*2.1+y)*I*1.7,M+.15+I*6.5,b+Math.cos(P*1.7+y)*I*1.7,(.35+I*3.1)*C,bt(.8,.2,lt(0,.6,I))*m,bt(.06,.045,I),bt(.05,.05,I),.6*(1-I)*Math.min(1,I*9))}return R};if(w.coh)for(let u of w.coh){let M=he-u.t;if(M<0||M>3.6)continue;let b=[[34,3,2],[34,31,27],[34,20,5]][u.c];if(u.s1||(u.s1=1,ke.cohete(.5,Nn((u.x-B.x)/40,-.8,.8))),M<1.05){let y=M/1.05,m=6+(u.y-6)*(1-(1-y)*(1-y));for(let S=0;S<6;S++)Lt.pon(u.x+Math.sin(M*9+S)*.1,m-S*.7*(1.1-y),u.z,.5-.06*S,26/(S+1),17/(S+1),7/(S+1),1)}else{let y=M-1.05,m=Math.exp(-y*5);u.s2||(u.s2=1,ke.petardo(.36,Nn((u.x-B.x)/40,-.8,.8))),y<.5&&Lt.pon(u.x,u.y,u.z,24*m+4,b[0]*m,b[1]*m,b[2]*m,1);let S=11*(1-Math.exp(-y*2.3)),C=Math.max(0,1-y/2.5);for(let R=0;R<46;R++){let P=1-2*(R+.5)/46,I=R*2.39996+u.x,D=Math.sqrt(1-P*P),U=R%3?1:.4+.6*Math.random();Lt.pon(u.x+Math.cos(I)*D*S,u.y+P*S-y*y*1.25,u.z+Math.sin(I)*D*S,.62*C+.12,b[0]*C*U,b[1]*C*U,b[2]*C*U,1)}}}if(w.trc){let u=w.trc,M=he-u.t;for(;u.i<u.n&&M>u.i*.13;)u.i++,u.u=he,u.xx=u.x+(u.i%2?.3:-.3),u.zz=u.z-u.i*.55,ke.petardo(.3+.25*(u.i===u.n),Nn((u.x-B.x)/9,-.8,.8));let b=Math.exp(-(he-u.u)*14);if(u.u&&b>.03&&(p(u.xx,.5,u.zz,60*b,50*b,34*b),Lt.pon(u.xx,.35,u.zz,2,50*b,42*b,28*b,1)),M<4.5)for(let y=0;y<9;y++)pn.pon(u.x+Math.sin(y*2.3)*.5+M*.25,.4+M*.42+y%3*.15,u.z-y*.75,.5+M*.65,.13,.12,.12,.4*Math.min(1,M*2)*(1-M/4.5));M>5&&(w.trc=null)}if(w.pote&&he-w.pote<26&&B.d<118){let u=he-w.pote,M=Math.min(1,u*1.5)*Math.min(1,(26-u)/4);for(let[b,y,m]of[[-4.7,-89,1],[4.7,-92.5,2]]){p(b,.7,y,9*M*f(m),.8*M,.4*M),Lt.pon(b,.25,y,.7,8*M,1.2*M,.6*M,1);for(let S=0;S<16;S++){let C=(he*.13+S/16+m*.3)%1;pn.pon(b-Math.sign(b)*C*3.6+Math.sin(S*2.1+m)*C*1.4,.25+C*4.6,y+Math.cos(S*1.7+m)*C*2.2,.4+C*2.5,1.15*M*(1-C*.5),.07,.06,.85*(1-C)*Math.min(1,C*8)*M)}}}{let u=w.inf||0;w.in_=(w.in_||0)+(u-(w.in_||0))*Math.min(1,i*1.6),Xe.inf.value=w.in_;let M=w.in_;if(h.D&&M>.02){let b=!!w.tv,y=b?S_:w_,m=y.length,S=0;for(let C=0;C<m;C++){let[R,P,I,D]=y[C],U=lt(C/m*.8,C/m*.8+.18,M);if(U<=0)continue;let V=R+Math.sin(he*2.3+C)*.22,q=P+Math.abs(Math.sin(he*3.3+C))*.12,H=b?3.1:D,j=_(V,q,I,C,U,b?4:D>2?5:9,H);Lt.pon(V,q+.2,I,(b?11:D>2?9:3)*j,(b?44:D>2?34:9)*U,(b?4.2:D>2?3:.9)*U,(b?2.2:1.4*(D>2)+.4)*U,1),(b?C%5===0:S++<5)&&p(V,q,I,20*j*U,1.7*j*U,.8*j*U)}if(b)for(let C=0,R=Bi?115:170;C<R;C++){let P=(he*.05+C*.618)%1,I=C*.7548%1,D=C%5<2,U=bt(-42,42,I);Math.abs(U)<15&&C%3&&(U=Math.sign(U||1)*(15+Math.abs(U)*.9));let V=C*.3819%1,q,H;D?(q=2+V*8,H=-176+V*15):(q=13+V*19,H=-160+V*23),pn.pon(U+P*6,q+1+P*13,H-2.5-P*7,2.8+P*8,bt(4.6,1.1,lt(0,.75,P))*M,bt(.62,.07,lt(0,.6,P))*M,bt(.42,.06,lt(0,.6,P))*M,.8*(1-P)*Math.min(1,P*7)*M)}else for(let C=0;C<60;C++){let R=(he*.045+C*.618)%1,P=C*.7548%1;pn.pon(bt(-30,34,P)+R*5,1.5+R*13,B.z-7-C%8*4.5-R*5,2.4+R*6,1.9*M*(1-R*.4),.12*M,.1*M,.55*(1-R)*Math.min(1,R*6)*M)}}}if(B.d<133){let u=en==="bus"?1:B.d<96?.7:Math.max(.3,1-(B.d-96)/30),M=0;for(let b of at)if(b.ben&&!b.ocu&&M<8){if(M++,b.cor&&Math.abs(b.x)>40||u<.4&&M>3)continue;let y=f(M)*(1+.25*(w.corro&&w.gas||0)),m=b.x+.18,S=b.y+2.12*b.e,C=b.z;p(m,S,C,13*y*u,1.25*y*u,.65*y*u),Lt.pon(m,S+.05,C,.95*y,7,1.15,.7,u),Lt.pon(m,S,C,.1,70,40,26,u);for(let P=1;P<4;P++)Lt.pon(m+Math.sin(he*23+P*2+M)*.012*P,S+.055*P+.02*Math.sin(he*31+P),C,.13-.024*P,30/P,9/P,3.4/P,u*y);for(let P=0;P<3;P++){let I=(he*1.7+P/3+M*.21)%1,D=P*2.4+M+Math.floor(he*1.7+P/3+M*.21)*1.9;Lt.pon(m+Math.cos(D)*I*.34,S+I*.3-I*I*.75,C+Math.sin(D)*I*.34,.018,40*(1-I),18*(1-I),6*(1-I),u)}let R=Math.hypot(m-B.x,C-B.z);for(let P=0;P<9;P++){let I=(he*.11+P/9+M*.37)%1;pn.pon(m+I*3.4+Math.sin(P*2.1+M)*I*1.7,S+.15+I*6.5,C+Math.cos(P*1.7+M)*I*1.7,.35+I*3.1,bt(.5,.1,lt(0,.45,I))*u,bt(.055,.075,I),bt(.05,.085,I),.58*(1-I)*Math.min(1,I*9))}}}if(h.D&&B.d>164)for(let u=0;u<10;u++){let M=(he*.05+u/10)%1;pn.pon(-30+u*7+Math.sin(u*5)*4,9+M*9,-300+Math.sin(u)*20,9+M*8,.55*o,.1*o,.1*o,.17*(1-M)*Math.min(1,M*5)*o)}if(B.d<134)for(let u of kn.farolas)u[2]<B.z+4&&Lt.pon(u[0],u[1]+.02,u[2]+.1,u[3]>300?3.1:2.3,u[4]*2.1,u[5]*2,u[6]*1.9,1);if(h.D)for(let u of kn.focos)Lt.pon(u[0],u[1],u[2],7.5,3,3.15,3.4,lt(161,167,B.d)*(1-.35*Xe.inf.value));if(B.d>129&&B.d<166)for(let u of[-143,-155.5])Lt.pon(3,2.88,u,.8,1.2,1.4,1.5,1);if(Lt.sube(),pn.sube(),w.vs.limpia(),B.d<112)for(let u of at)!u.ocu&&(u.a===3||u.fila===11)&&u.k!==12&&(u.x-B.x)**2+(u.z-B.z)**2<620&&cn.mano(u,Us)&&w.vs.pon(Us.x,Us.y+.035,Us.z,Math.sin(he*.9+u.v[0]*9)*.05,u.l||[0,1,0,1]);w.vs.sube(),w.pp.anda(he),w.p2.anda(he);{let u=B.d,M=w.du||1,b=kn.bar,y=Math.hypot(B.x-8,B.z-(b[0]-b[1]/2)),m=u<131;if(ke.fondo("gente",m?.16+.3/(1+y*y*.012)+(w.corro?.14:0)+(en==="bus"?.14:0):u<160?.05:.1,m?8500:1100,.5),ke.fondo("grada",(u<100?0:u<133?.1*lt(100,130,u):.12+.16*lt(134,158,u)+.26*lt(160,167.2,u))*M,u<133?500:bt(600,1500,lt(134,160,u))+13e3*Math.pow(lt(160,167.2,u),2.2),M<1?.12:.3),ke.eco(u<133?.1:u<160?.7:.45),en==="calle"?ke.canto(2,w.corro?.85:w.bar?.3:.52,15e3):en==="bus"?ke.canto(2,.62):en==="explanada"?ke.canto(2,.55):en==="tunel"?ke.canto(1,.3+.2*lt(140,160,u),bt(500,1300,lt(134,160,u))):en==="boca"?ke.canto(2,.4+.3*lt(160,167,u),bt(1300,9e3,lt(160,167,u))):ke.canto(2,.75*M),Gn&&Gn.suena){let S=lt(160,167.2,u);Gn.nivel(u<131?w.corro?.75:w.bar?.26:bt(.34,.62,lt(-12,95,u)):(bt(.55,.42,lt(131,146,u))+.16*lt(150,160,u)+.42*S)*M,u<131?w.bar?2600:w.corro?16e3:bt(3500,13e3,lt(-12,95,u)):bt(bt(4e3,800,lt(131,140,u)),16e3,S*S),M<1?.12:.4)}}if(en==="tunel"&&B.v>.3&&he>(w.co||0)&&(w.co=he+1.05,ke.corazon()),ke.late(),Sn.g.visible){w.va+=i;let u=w.vm,M=u===1?[.105,-.1,-.4,0]:u===2?[.115,.03,-.52,-.06]:u===3?[.045,-.12,-.285,-.5]:[.14,-.55,-.4,0];w.vp=(w.vp||[.2,-.5,-.4,0]).map((y,m)=>y+(M[m]-y)*Math.min(1,i*4.2));let b=w.vp;Sn.g.position.set(b[0],b[1]+Math.sin(he*1.4)*.002,b[2]),Sn.g.rotation.set(-b[3],-.15,.05)}else w.vp=null;if(Si.visible){let u=w.tm,M=u===0?[.055,-.115,-.36]:u===1?[.085,-.125,-.52]:[.1,-.6,-.4];w.tp=(w.tp||[.2,-.5,-.35]).map((b,y)=>b+(M[y]-b)*Math.min(1,i*6)),Si.position.set(...w.tp),Si.rotation.set(-.12,-.1,.05)}if(Ln.visible){let u=lt(0,1.3,he-w.bs)-(w.bb?lt(0,1.4,he-w.bb):0),M=Math.tan(nt.fov*Math.PI/360)*.62*nt.aspect,b=Math.max(.43,Math.min(.62,M*2/1.1));Ln.scale.setScalar(b),Ln.position.set(Math.sin(he*1.7)*.014,bt(-.62,nt.aspect<1?.285:.235,u)+Math.abs(Math.sin(he*3.3))*.012,-.62),Ln.rotation.set(.1,0,Math.sin(he*1.7)*.035)}if(Xe.exc.value+=(o-Xe.exc.value)*Math.min(1,i*.9),Xe.tarj.value+=((w.ta||0)-Xe.tarj.value)*Math.min(1,i*(w.ta?.55:1.6)),w.ba&&w.sac){let u=he-w.sac;w.ba.position.set(-Nn(u-.3,0,2.2)*3.4,.11,-234.5-Nn(u-.3,0,2.2)*5),Math.floor(u)!==w.sg&&(w.sg=Math.floor(u),Gd("00:"+String(w.sg).padStart(2,"0")))}if(Jn.A.visible=B.d<131,Jn.B.visible=B.d<141,Jn.C.visible=B.d>84&&B.d<169,Jn.D.visible=w.g.visible=w.pan.visible=w.red.visible=w.ba.visible=h.D,ql.visible=B.d<133,w.co_.visible=Jn.A.visible,ql.visible){let u=Math.tan(nt.fov*Math.PI/360)*nt.aspect/Math.max(.35,Math.cos(B.pit))+.04,M=Math.hypot(Fi.x,Fi.z)||1;w.tg=u,w.arb.pon(nt.position.x,nt.position.z,Fi.x,Fi.z,0,u),w.co_.visible&&w.co_.pon(nt.position.x,nt.position.z,Fi.x/M,Fi.z/M,u)}w.cielo.visible=B.d<133||h.D,w.cielo.material.uniforms.cr.value=h.D?6.5:Hd,w.fa.visible=Jn.B.visible,w.ca.visible=B.d<131;for(let u of w.ca.children)u.userData.f!==void 0&&(u.rotation.x=Math.sin(he*.9+u.userData.f*1.7)*.05);{let u=w.tf.material.uniforms.k,M=(w.tk||0)-u.value;u.value+=Math.sign(M)*Math.min(Math.abs(M),i*(M>0?.3:.55)),w.tf.visible=h.D&&u.value>.004}w.ban.visible=h.D&&B.d>164,w.bnd.visible=h.D&&B.d>162;{let u=w.bnd.material.uniforms.al;u.value+=((w.bk||0)-u.value)*Math.min(1,i*2.6)}w.ban2.visible=h.D,w.ban2.material.uniforms.al.value=lt(.15,.6,Xe.exc.value)*(1-lt(.1,.6,Xe.tarj.value)*0),w.ban.material.uniforms.al.value+=((w.ondea||0)-w.ban.material.uniforms.al.value)*Math.min(1,i*1.3),w.bo[1].visible=h.D,w.bo[1].position.set(-1.9,2.75,-175.2),w.bo[1].rotation.set(.15,Math.PI,0);let x=B.d>160?bt(1.9,.3,lt(161.5,170,B.d+(B.d>167.3?(w.ad=(w.ad||0)+i)*1:0))):B.d>140?bt(1.5,1.9,lt(140,156,B.d)):B.d>129?1.7:en==="bus"?1.5:2;ba+=(x*(B.d>133&&B.d<157?1.7:B.d>=157&&B.d<163?.85:1)-ba)*Math.min(1,i*1.5);let v=Sr.fi;v.ex.value=ba,v.s.value=he*7.31%1,w.neg=(w.neg??1)+((w.ne??1)-(w.neg??1))*Math.min(1,i*1.3),v.ne.value=w.neg,v.vi.value=h.D?.5:.8;let T=h.D?[.16,.2,.3]:en==="bus"?[.22,.19,.225]:[.2,.195,.25];{let u=Xe.inf.value;h.D&&u>0&&(T[0]+=(.34-T[0])*u*.8,T[1]+=(.075-T[1])*u*.8,T[2]+=(.085-T[2])*u*.8)}Xe.fogC.value.lerp(T_.set(...T),1),Xe.fogK.value=h.D?B.d>166?.0016:.002:en==="bus"?.0045:.0034;{let u=B.d>157?2.6:B.d>132.5?.25:1;Xe.amb.value.setRGB(.21*u,.25*u,.35*u),Xe.suel.value.setRGB(.12*u,.105*u,.1*u)}}Xe.fogC.value.lerp=function(i){this.r+=(i.x-this.r)*.05,this.g+=(i.y-this.g)*.05,this.b+=(i.z-this.b)*.05};var Us=new k,Vu=new k,Hu=new Et().makeScale(1,-1,1),A_=new Et().makeScale(1,-1,1);function Sa(i=null){let e=B.d<131.5;if(Xe.refOn.value=e?1:0,w.tv?cn.pinta(at,nt.position,Fi,140,9,10):cn.pinta(at,nt.position,Fi,B.d>157?14:130,B.d>157?Bi?4.6:6:Bi?6.5:11,B.d>157?99:Bi?17:26,Math.tan(nt.fov*Math.PI/360)*nt.aspect/Math.max(.35,Math.cos(B.pit))+.05),nn.setClearColor(0,1),e){Xe.mir.value=1;let t=.06;Hu.makeScale(1,-1,1),Hu.elements[13]=2*t,ss.matrixAutoUpdate=!1,ss.matrixWorldAutoUpdate=!1,ss.matrixWorld.copy(Hu).multiply(nt.matrixWorld).multiply(A_),ss.matrixWorldInverse.copy(ss.matrixWorld).invert(),ss.projectionMatrix.copy(nt.projectionMatrix),ss.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Fs.visible=!1,pn.M.visible=pn.M.visible&&en==="bus",nn.setRenderTarget(Ju),nn.render(Tt,ss),Fs.visible=!0,pn.sube(),Xe.mir.value=0}nn.setRenderTarget(Sr.S),nn.render(Tt,nt),Sr.fin(.9/Math.max(.25,ba),i)}var br=!0;function $u(i){if(br)return;requestAnimationFrame($u);let e=Math.min(.05,(i-yr)/1e3||.016);i-yr<4||(va+=(i-yr-va)*.04,yr=i,Zl(e),Sa(),w.foto&&(Wd(),w.foto=!1),++Gu>90&&Gu%60===0&&(w.prueba?(va>w.prueba[0]*.92&&(Oi=w.prueba[1],Wl(),w.tope=1),w.prueba=null):va>27&&Oi>.62&&!w.tope&&(w.prueba=[va,Oi],Oi=Math.max(.62,Oi*.8),Wl(),Gu=30)))}document.addEventListener("visibilitychange",()=>{Mi&&(document.hidden?(br=!0,ke.calla(.2),Gn&&Gn.pausa(!0)):br&&(br=!1,yr=performance.now(),ke.abre(),Gn&&Gn.pausa(!1),requestAnimationFrame($u)))});function E_(i,e){let t=i.createLinearGradient(0,0,0,370);t.addColorStop(0,"rgba(6,3,4,.92)"),t.addColorStop(.55,"rgba(6,3,4,.66)"),t.addColorStop(1,"rgba(6,3,4,0)"),i.fillStyle=t,i.fillRect(0,0,e,370),i.save();let n=184,s=w.logo?268:54;w.logo&&(i.shadowColor="rgba(0,0,0,.6)",i.shadowBlur=22,i.shadowOffsetY=8,i.drawImage(w.logo,54,44,n,n)),i.textAlign="left",i.textBaseline="alphabetic";let r="CASTAYCORAJESVQ",a=e-54-s;i.font="100px Federant",i.font=Math.min(112,100*a/i.measureText(r).width)+"px Federant",i.fillStyle="#a50f17",i.shadowColor="rgba(215,38,30,.55)",i.shadowBlur=34,i.shadowOffsetY=0,i.fillText(r,s,144),i.shadowColor="transparent",i.fillText(r,s,146),i.fillStyle="#f3ede4",i.fillText(r,s,141),i.font='600 40px "Barlow Condensed",sans-serif',i.fillStyle="#d9cfc2";let o="Me late tu escudo",l=i.measureText(o).width;i.fillText(o,s+2,204),i.translate(s+l+24,170),i.scale(1.75,1.75),i.strokeStyle="#ff3a30",i.lineWidth=2,i.lineJoin=i.lineCap="round";for(let c of["M1 17h34l4-6 4 10 4-4h8l3-13h18l3 13h6l3-6 3 6h29","M58 4h18v7c0 6-4 10-9 13-5-3-9-7-9-13z"])i.stroke(new Path2D(c));i.restore()}function Wd(){let i=Xe.tarj.value,e=w.tf.material.uniforms.k,t=e.value,n=w.car.visible;Ln.visible=!1,w.car.visible=!0,Xe.tarj.value=1,w.tv=he-(nt.aspect<1?5.5:7.5),w.tk=1,e.value=1,Zl(0),w.tf.visible=!0,Sr.fi.ne.value=0,Sa(),w.img=In(1080,1350,(s,r,a)=>{let o=Math.max(r/Tn.width,a/Tn.height);s.drawImage(Tn,(r-Tn.width*o)/2,(a-Tn.height*o)*.62,Tn.width*o,Tn.height*o);let l=s.createLinearGradient(0,a*.6,0,a);l.addColorStop(0,"rgba(6,3,4,0)"),l.addColorStop(1,"rgba(6,3,4,.94)"),s.fillStyle=l,s.fillRect(0,a*.6,r,a*.4),s.textAlign="center",s.fillStyle="#fff",s.font="150px Jacquard",s.fillText("Yo ya estoy dentro",r/2,a-150,r-90),s.font='600 44px "Barlow Condensed",sans-serif',s.fillStyle="#ffd9a0",s.fillText("EL CAMINO AL PIZJU\xC1N",r/2,a-78),E_(s,r)}),w.tv=0,w.tk=0,e.value=t,Xe.tarj.value=i,w.car.visible=n}Nt("#comp").onclick=async()=>{if(!w.img)return;let i=await new Promise(n=>w.img.toBlob(n,"image/jpeg",.92)),e=new File([i],"Camino al Pizjuan.jpg",{type:"image/jpeg"});try{if(navigator.canShare&&navigator.canShare({files:[e]})){await navigator.share({files:[e],text:"Yo ya estoy dentro. castaycorajesvq.github.io/App"});return}}catch(n){if(n.name==="AbortError")return}let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e.name,t.click()};Nt("#otra").onclick=()=>location.reload();Nt("#salir").onclick=()=>{location.href="../../"};Nt("#son").onclick=()=>{let i=window.CYCAudio.toggle();Nt("#son").setAttribute("aria-pressed",i),Nt("#son").classList.toggle("mudo",i),Gn&&Gn.mudo(i)};Tn.addEventListener("pointerdown",()=>{w.toque=!0});addEventListener("keydown",()=>{w.toque=!0});async function C_(){try{Wl(),await u_(),g_(),w.telas=Bl.map((e,t)=>{let n=Nu(t,zn),s=Zn(n);return(w.min=w.min||[]).push(n.toDataURL("image/jpeg",.8)),s}),Ln.material.uniforms.m.value=w.telas[0],w.buf=0,B.x=Ma(B.d),w.neg=1,Zl(.016),Sa(),Ln.visible=!0,Sa(),Ln.visible=!1,Nt("#carga").classList.add("lista");let i=Nt("#ir");i.disabled=!1,i.textContent="Salir de casa",i.onclick=()=>{if(!Mi){try{ke.ini(),ke.on&&ke.prepara()}catch(e){console.error(e)}Nt("#portada").classList.add("fuera"),Gn&&Gn.sale(),Nt("#hud").classList.add("on"),w.ne=1,w.neg=1,Mi=Nd(),br=!1,yr=performance.now(),requestAnimationFrame($u)}},window.PRU={get CT(){return Gn},r:nn,cr:e=>Hd=e,GE:cn,tx:tn,J:B,Z:Jn,mundo:Tt,est:w,LISTA:at,U:Xe,S:ke,cam:nt,rev:Sr,bus:bi,listo:!0,paso(e,t=1/30){for(let n=0;n<e;n++)Zl(t);Sa()},ini(){Nt("#portada").remove(),Mi=Nd()},ve(e,t,n){B.d=e,B.ty=B.yaw=t,B.tp=B.pit=n,wr=he+9e9},suelta(){wr=0},elige:e=>Yl&&Yl(e),anda(e){B.and=e},nivel:as,exp:e=>ba=e,foto(){return Wd(),w.img.toDataURL("image/jpeg",.9)},vis:e=>({buf:Ln,vas:Sn,tj:Si})[e]}}catch(i){console.error(i),Nt("#carga").hidden=!0;let e=Nt("#ir");e.textContent="No se ha podido abrir",Nt("#aviso").textContent="Tu navegador no puede con este juego o se ha cortado la descarga. Prueba a recargar o a actualizar el m\xF3vil.",window.PRU={error:String(i&&i.stack||i)}}}Tn.addEventListener("webglcontextlost",i=>{i.preventDefault(),br=!0,ke.calla(.2),qt("El m\xF3vil se ha quedado sin memoria.<br>Recarga la p\xE1gina para seguir.",999),Xl.classList.add("on")});var Gn=null,qd=!1;try{qd=localStorage.getItem("cycMode")==="full"}catch{}if(qd){try{Gn=vd(ke,"audio/canticos.mp3?v=1")}catch{}C_()}else Nt("#carga").hidden=!0,Nt("#ir").textContent="En pruebas",Nt("#aviso").textContent="Este juego a\xFAn est\xE1 en pruebas y solo se abre con c\xF3digo de acceso.";})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
