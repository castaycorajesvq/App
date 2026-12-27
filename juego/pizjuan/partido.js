(()=>{var Vh=0,Dc=1,Hh=2;var aa=1,Wh=2,ur=3,si=0,hn=1,Et=2,bs=0,es=1,ws=2,Nc=3,Uc=4,qh=5;var Ts=100,Xh=101,Yh=102,Zh=103,Jh=104,$h=200,Kh=201,jh=202,Qh=203,Fc=204,Oc=205,ef=206,tf=207,nf=208,sf=209,rf=210,af=211,of=212,lf=213,cf=214,io=0,so=1,ro=2,js=3,ao=4,oo=5,lo=6,co=7,Bc=0,uf=1,hf=2,qn=0,zc=1,kc=2,Gc=3,Vc=4,Hc=5,Wc=6,qc=7;var Xc=300,Li=301,ts=302,oa=303,la=304,Qs=1e3,Vn=1001,uo=1002,Vt=1003,Vo=1004;var Yc=1005;var Bt=1006,ff=1007;var Xn=1008;var En=1009,Zc=1010,Jc=1011,hr=1012,Ho=1013,ri=1014,In=1015,fn=1016,Wo=1017,qo=1018,As=1020,$c=35902,Kc=35899,jc=1021,Qc=1022,Cn=1023,di=1026,gi=1027,eu=1028,Xo=1029,ns=1030,Yo=1031;var Zo=1033,ca=33776,ua=33777,ha=33778,fa=33779,Jo=35840,$o=35841,Ko=35842,jo=35843,Qo=36196,el=37492,tl=37496,nl=37488,il=37489,da=37490,sl=37491,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,ul=37813,hl=37814,fl=37815,dl=37816,pl=37817,ml=37818,gl=37819,xl=37820,vl=37821,_l=36492,yl=36494,Ml=36495,Sl=36283,bl=36284,pa=36285,wl=36286;var Dr=2300,ho=2301,eo=2302,bc=2303,wc=2400,Tc=2401,Ac=2402;var df=3200;var tu=0,pf=1,Di="",un="srgb",xs="srgb-linear",Nr="linear",wt="srgb";var to=7680;var mf=519,gf=512,xf=513,vf=514,nu=515,_f=516,yf=517,iu=518,su=519,Mf=35044,Rn=35048;var vt="300 es",Hn=2e3,Ur=2001;function $d(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kd.Float16Array=Float16Array);function jd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=er("canvas");return i.style.display="block",i}var oh={},tr=null;function ru(...i){let e="THREE."+i.shift();tr?tr("log",e,...i):console.log(e,...i)}function bf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Je(...i){i=bf(i);let e="THREE."+i.shift();if(tr)tr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ke(...i){i=bf(i);let e="THREE."+i.shift();if(tr)tr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function fi(...i){let e=i.join(" ");e in oh||(oh[e]=!0,Je(...i))}function wf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Tf={[io]:io,[ro]:lo,[ao]:ao,[js]:oo,[so]:so,[lo]:ro,[co]:co,[oo]:js},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $l=Math.PI/180,fo=180/Math.PI;function fr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function Qd(i,e){return(i%e+e)%e}function Kl(i,e,t){return(1-t)*i+t*e}function Tl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ep(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function tp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var fu=class fu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fu.prototype.isVector2=!0;var Me=fu,An=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==f||c!==m||h!==g){let x=l*f+c*m+h*g+d*y;x<0&&(f=-f,m=-m,g=-g,y=-y,x=-x);let v=1-o;if(x<.9995){let w=Math.acos(x),u=Math.sin(w);v=Math.sin(v*w)/u,o=Math.sin(o*w)/u,l=l*v+f*o,c=c*v+m*o,h=h*v+g*o,d=d*v+y*o}else{l=l*v+f*o,c=c*v+m*o,h=h*v+g*o,d=d*v+y*o;let w=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=w,c*=w,h*=w,d*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*m-c*f,e[t+1]=l*g+h*f+c*d-o*m,e[t+2]=c*g+h*m+o*f-l*d,e[t+3]=h*g-o*d-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"YXZ":this._x=f*h*d+c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"ZXY":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d-f*m*g;break;case"ZYX":this._x=f*h*d-c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d+f*m*g;break;case"YZX":this._x=f*h*d+c*m*g,this._y=c*m*d+f*h*g,this._z=c*h*g-f*m*d,this._w=c*h*d-f*m*g;break;case"XZY":this._x=f*h*d-c*m*g,this._y=c*m*d-f*h*g,this._z=c*h*g+f*m*d,this._w=c*h*d+f*m*g;break;default:Je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},du=class du{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jl.copy(this).projectOnVector(e),this.sub(jl)}reflect(e){return this.sub(jl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};du.prototype.isVector3=!0;var z=du,jl=new z,lh=new An,pu=class pu{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],g=n[8],y=s[0],x=s[3],v=s[6],w=s[1],u=s[4],_=s[7],S=s[2],b=s[5],p=s[8];return r[0]=a*y+o*w+l*S,r[3]=a*x+o*u+l*b,r[6]=a*v+o*_+l*p,r[1]=c*y+h*w+d*S,r[4]=c*x+h*u+d*b,r[7]=c*v+h*_+d*p,r[2]=f*y+m*w+g*S,r[5]=f*x+m*u+g*b,r[8]=f*v+m*_+g*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,f=o*l-h*r,m=c*r-a*l,g=t*d+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=f*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=m*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ql.makeScale(e,t)),this}rotate(e){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ql.makeRotation(-e)),this}translate(e,t){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ql.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pu.prototype.isMatrix3=!0;var nt=pu,Ql=new nt,ch=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function np(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:e,whitePoint:n,transfer:Nr,toXYZ:ch,fromXYZ:uh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:ch,fromXYZ:uh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var xt=np();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Os,po=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Os===void 0&&(Os=er("canvas")),Os.width=e.width,Os.height=e.height;let s=Os.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Os}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Pi(t[n]/255)*255):t[n]=Pi(t[n]);return{data:t,width:e.width,height:e.height}}else return Je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ip=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ec(s[a].image)):r.push(ec(s[a]))}else r=ec(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?po.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Je("Texture: Unable to serialize Texture."),{})}var sp=0,tc=new z,yn=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Bt,a=Xn,o=Cn,l=En,c=i.DEFAULT_ANISOTROPY,h=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=fr(),this.name="",this.source=new nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qs:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qs:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Xc;yn.DEFAULT_ANISOTROPY=1;var mu=class mu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],g=l[9],y=l[2],x=l[6],v=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+x)<.1&&Math.abs(c+m+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let u=(c+1)/2,_=(m+1)/2,S=(v+1)/2,b=(h+f)/4,p=(d+y)/4,M=(g+x)/4;return u>_&&u>S?u<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(u),s=b/n,r=p/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=M/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=p/r,s=M/r),this.set(n,s,r,t),this}let w=Math.sqrt((x-g)*(x-g)+(d-y)*(d-y)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(x-g)/w,this.y=(d-y)/w,this.z=(f-h)/w,this.w=Math.acos((c+m+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mu.prototype.isVector4=!0;var Pt=mu,mo=class extends pi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=class extends mo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},vs=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Go=class Go{constructor(e,t,n,s,r,a,o,l,c,h,d,f,m,g,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,d,f,m,g,y,x)}set(e,t,n,s,r,a,o,l,c,h,d,f,m,g,y,x){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=l,v[2]=c,v[6]=h,v[10]=d,v[14]=f,v[3]=m,v[7]=g,v[11]=y,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Go().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),a=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=m+g*c,t[5]=f-y*c,t[9]=-o*l,t[2]=y-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,m=l*d,g=c*h,y=c*d;t[0]=f+y*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=y+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,m=l*d,g=c*h,y=c*d;t[0]=f-y*o,t[4]=-a*d,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=y-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,m=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+y,t[1]=l*d,t[5]=y*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-f*d,t[8]=g*d+m,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*d+g,t[10]=f-y*d}else if(e.order==="XZY"){let f=a*l,m=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+y,t[5]=a*h,t[9]=m*d-g,t[2]=g*d-m,t[6]=o*h,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rp,e,ap)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),ki.crossVectors(n,Un),ki.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),ki.crossVectors(n,Un)),ki.normalize(),Ta.crossVectors(Un,ki),s[0]=ki.x,s[4]=Ta.x,s[8]=Un.x,s[1]=ki.y,s[5]=Ta.y,s[9]=Un.y,s[2]=ki.z,s[6]=Ta.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],g=n[2],y=n[6],x=n[10],v=n[14],w=n[3],u=n[7],_=n[11],S=n[15],b=s[0],p=s[4],M=s[8],C=s[12],P=s[1],I=s[5],R=s[9],N=s[13],U=s[2],V=s[6],X=s[10],H=s[14],j=s[3],q=s[7],ee=s[11],Y=s[15];return r[0]=a*b+o*P+l*U+c*j,r[4]=a*p+o*I+l*V+c*q,r[8]=a*M+o*R+l*X+c*ee,r[12]=a*C+o*N+l*H+c*Y,r[1]=h*b+d*P+f*U+m*j,r[5]=h*p+d*I+f*V+m*q,r[9]=h*M+d*R+f*X+m*ee,r[13]=h*C+d*N+f*H+m*Y,r[2]=g*b+y*P+x*U+v*j,r[6]=g*p+y*I+x*V+v*q,r[10]=g*M+y*R+x*X+v*ee,r[14]=g*C+y*N+x*H+v*Y,r[3]=w*b+u*P+_*U+S*j,r[7]=w*p+u*I+_*V+S*q,r[11]=w*M+u*R+_*X+S*ee,r[15]=w*C+u*N+_*H+S*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],m=e[14],g=e[3],y=e[7],x=e[11],v=e[15],w=l*m-c*f,u=o*m-c*d,_=o*f-l*d,S=a*m-c*h,b=a*f-l*h,p=a*d-o*h;return t*(y*w-x*u+v*_)-n*(g*w-x*S+v*b)+s*(g*u-y*S+v*p)-r*(g*_-y*b+x*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],m=e[11],g=e[12],y=e[13],x=e[14],v=e[15],w=t*o-n*a,u=t*l-s*a,_=t*c-r*a,S=n*l-s*o,b=n*c-r*o,p=s*c-r*l,M=h*y-d*g,C=h*x-f*g,P=h*v-m*g,I=d*x-f*y,R=d*v-m*y,N=f*v-m*x,U=w*N-u*R+_*I+S*P-b*C+p*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return e[0]=(o*N-l*R+c*I)*V,e[1]=(s*R-n*N-r*I)*V,e[2]=(y*p-x*b+v*S)*V,e[3]=(f*b-d*p-m*S)*V,e[4]=(l*P-a*N-c*C)*V,e[5]=(t*N-s*P+r*C)*V,e[6]=(x*_-g*p-v*u)*V,e[7]=(h*p-f*_+m*u)*V,e[8]=(a*R-o*P+c*M)*V,e[9]=(n*P-t*R-r*M)*V,e[10]=(g*b-y*_+v*w)*V,e[11]=(d*_-h*b-m*w)*V,e[12]=(o*C-a*I-l*M)*V,e[13]=(t*I-n*C+s*M)*V,e[14]=(y*u-g*S-x*w)*V,e[15]=(h*S-d*u+f*w)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,f=r*c,m=r*h,g=r*d,y=a*h,x=a*d,v=o*d,w=l*c,u=l*h,_=l*d,S=n.x,b=n.y,p=n.z;return s[0]=(1-(y+v))*S,s[1]=(m+_)*S,s[2]=(g-u)*S,s[3]=0,s[4]=(m-_)*b,s[5]=(1-(f+v))*b,s[6]=(x+w)*b,s[7]=0,s[8]=(g+u)*p,s[9]=(x-w)*p,s[10]=(1-(f+y))*p,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Bs.set(s[0],s[1],s[2]).length(),o=Bs.set(s[4],s[5],s[6]).length(),l=Bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let c=1/a,h=1/o,d=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,t.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Hn,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===Hn)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ur)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Hn,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===Hn)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ur)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Go.prototype.isMatrix4=!0;var At=Go,Bs=new z,Kn=new At,rp=new z(0,0,0),ap=new z(1,1,1),ki=new z,Ta=new z,Un=new z,hh=new At,fh=new An,mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fh.setFromEuler(this),this.setFromQuaternion(fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},op=0,dh=new z,zs=new An,wi=new At,Aa=new z,Tr=new z,lp=new z,cp=new An,ph=new z(1,0,0),mh=new z(0,1,0),gh=new z(0,0,1),xh={type:"added"},up={type:"removed"},ks={type:"childadded",child:null},nc={type:"childremoved",child:null},ic=!0,sc=!0,ni=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new mi,n=new An,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new nt}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(mh,e)}rotateZ(e){return this.rotateOnAxis(gh,e)}translateOnAxis(e,t){return dh.copy(e).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(mh,e)}translateZ(e){return this.translateOnAxis(gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Aa.copy(e):Aa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Tr,Aa,this.up):wi.lookAt(Aa,Tr,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(wi),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),ks.child=e,this.dispatchEvent(ks),ks.child=null):Ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(up),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,lp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc=e}};ni.DEFAULT_UP=new z(0,1,0);var Ot=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,n),v=this._getHandJoint(c,y);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Qd(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rc(a,r,e+1/3),this.g=rc(a,r,e),this.b=rc(a,r,e-1/3)}return xt.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&Je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=Af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return xt.workingToColorSpace(vn.copy(this),e),Math.round(ut(vn.r*255,0,255))*65536+Math.round(ut(vn.g*255,0,255))*256+Math.round(ut(vn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(vn.copy(this),t);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=un){xt.workingToColorSpace(vn.copy(this),e);let t=vn.r,n=vn.g,s=vn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(hs),jn.s===0&&(jn.h=hs.h),hs.s===0&&(hs.h=jn.h);let n=Kl(jn.h,hs.h,t),s=Kl(jn.s,hs.s,t),r=Kl(jn.l,hs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new et;et.NAMES=Af;var Wi=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new z,Ti=new z,ac=new z,Ai=new z,Gs=new z,Vs=new z,vh=new z,oc=new z,lc=new z,cc=new z,uc=new Pt,hc=new Pt,fc=new Pt,Or=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),Ti.subVectors(n,t),ac.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot(Ti),l=Qn.dot(ac),c=Ti.dot(Ti),h=Ti.dot(ac),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ai.x),l.addScaledVector(a,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return uc.setScalar(0),hc.setScalar(0),fc.setScalar(0),uc.fromBufferAttribute(e,t),hc.fromBufferAttribute(e,n),fc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(uc,r.x),a.addScaledVector(hc,r.y),a.addScaledVector(fc,r.z),a}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),Ti.subVectors(e,t),Qn.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),Qn.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),Vs.subVectors(r,n),oc.subVectors(e,n);let l=Gs.dot(oc),c=Vs.dot(oc);if(l<=0&&c<=0)return t.copy(n);lc.subVectors(e,s);let h=Gs.dot(lc),d=Vs.dot(lc);if(h>=0&&d<=h)return t.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Gs,a);cc.subVectors(e,r);let m=Gs.dot(cc),g=Vs.dot(cc);if(g>=0&&m<=g)return t.copy(r);let y=m*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Vs,o);let x=h*g-m*d;if(x<=0&&d-h>=0&&m-g>=0)return vh.subVectors(r,s),o=(d-h)/(d-h+(m-g)),t.copy(s).addScaledVector(vh,o);let v=1/(x+y+f);return a=y*v,o=f*v,t.copy(n).addScaledVector(Gs,a).addScaledVector(Vs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qi=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ea.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ea.copy(n.boundingBox)),Ea.applyMatrix4(e.matrixWorld),this.union(Ea)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ar),Ca.subVectors(this.max,Ar),Hs.subVectors(e.a,Ar),Ws.subVectors(e.b,Ar),qs.subVectors(e.c,Ar),!dc(fp,Hs,Ws,qs,Ca)))return!1;Gi.subVectors(Ws,Hs),Vi.subVectors(qs,Ws),fs.subVectors(Hs,qs);let t=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-fs.z,fs.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,fs.z,0,-fs.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-fs.y,fs.x,0];return dc(t,Hs,Ws,qs,Ca)?(Ra.crossVectors(Gi,Vi),t=[Ra.x,Ra.y,Ra.z],dc(t,Hs,Ws,qs,Ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ei=[new z,new z,new z,new z,new z,new z,new z,new z],ei=new z,Ea=new qi,Hs=new z,Ws=new z,qs=new z,Gi=new z,Vi=new z,fs=new z,Ar=new z,Ca=new z,Ra=new z,ds=new z,fp=[1,0,0,0,1,0,0,0,1];function dc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ds.fromArray(i,r);let o=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=e.dot(ds),c=t.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qt=new z,Pa=new Me,dp=0,He=class extends pi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mf,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?au(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ep(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tp(e,this.array)}};var Br=class extends He{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends He{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends He{constructor(e,t,n){super(new Float32Array(e),t,n)}},pp=new qi,Er=new z,pc=new z,_s=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):pp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);let t=Er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(pc)),this.expandByPoint(Er.copy(e.center).sub(pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mp=0,Gn=new At,mc=new ni,Xs=new z,Fn=new qi,Cr=new qi,ui=new z,Ia=new z,La=new z,Ht=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($d(e)?zr:Br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return mc.lookAt(e),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ia.addVectors(this.boundingBox.min,Fn.min),La.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(Ia),this.boundingBox.expandByPoint(La)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ia.addVectors(Fn.min,Cr.min),La.addVectors(Fn.max,Cr.max),Fn.expandByPoint(Ia),Fn.expandByPoint(La)):(Fn.expandByPoint(Cr.min),Fn.expandByPoint(Cr.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ui.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ui));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ui.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(e,c),ui.add(Xs)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new He(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new z,l[C]=new z;let h=new z,d=new z,f=new z,m=new Me,g=new Me,y=new Me,x=new z,v=new z;function w(C,P,I){c[C]=c[P]=c[I]=1,h.fromBufferAttribute(n,C),d.fromBufferAttribute(n,P),f.fromBufferAttribute(n,I),m.fromBufferAttribute(r,C),g.fromBufferAttribute(r,P),y.fromBufferAttribute(r,I),d.sub(h),f.sub(h),g.sub(m),y.sub(m);let R=1/(g.x*y.y-y.x*g.y);isFinite(R)&&(x.copy(d).multiplyScalar(y.y).addScaledVector(f,-g.y).multiplyScalar(R),v.copy(f).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(R),o[C].add(x),o[P].add(x),o[I].add(x),l[C].add(v),l[P].add(v),l[I].add(v))}let u=this.groups;u.length===0&&(u=[{start:0,count:e.count}]);for(let C=0,P=u.length;C<P;++C){let I=u[C],R=I.start,N=I.count;for(let U=R,V=Math.min(e.count,R+N);U<V;U+=3)w(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new z,S=new z,b=new z,p=new z;function M(C){b.fromBufferAttribute(s,C),p.copy(b);let P=o[C];_.copy(P),_.sub(b.multiplyScalar(b.dot(P))).normalize(),_.lengthSq()===0&&(Math.abs(p.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(p,_).normalize()),S.crossVectors(p,P);let R=S.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,R)}for(let C=0,P=n.count;C<P;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new He(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,c=new z,h=new z,d=new z;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),y=e.getX(f+1),x=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?m=l[y]*o.data.stride+o.offset:m=l[y]*h;for(let v=0;v<h;v++)f[g++]=c[m++]}return new He(f,h,d)}if(this.index===null)return Je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gc=new z,gp=new z,xp=new nt,ti=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gc.subVectors(n,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xp.getNormalMatrix(e),s=this.coplanarPoint(gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vp=0,Xi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=fr(),this.name="",this.type="Material",this.blending=es,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=Oc,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ci=new z,xc=new z,Da=new z,Na=new z,kr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xc.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Na.copy(this.origin).sub(xc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Da),o=Na.dot(this.direction),l=-Na.dot(Da),c=Na.lengthSq(),h=Math.abs(1-a*a),d,f,m,g;if(h>0)if(d=a*l-o,f=a*o-l,g=r*h,d>=0)if(f>=-g)if(f<=g){let y=1/h;d*=y,f*=y,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xc).addScaledVector(Da,f),m}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,f=e.y-a.y,m=e.z-a.z,g=t.x-a.x,y=t.y-a.y,x=t.z-a.z,v=n.x-a.x,w=n.y-a.y,u=n.z-a.z,_=Math.abs(l),S=Math.abs(c),b=Math.abs(h),p,M,C,P,I,R,N,U,V,X,H,j;if(_>=S&&_>=b?(C=l,R=d,V=g,j=v,l>=0?(p=c,M=h,P=f,I=m,N=y,U=x,X=w,H=u):(p=h,M=c,P=m,I=f,N=x,U=y,X=u,H=w)):S>=b?(C=c,R=f,V=y,j=w,c>=0?(p=h,M=l,P=m,I=d,N=x,U=g,X=u,H=v):(p=l,M=h,P=d,I=m,N=g,U=x,X=v,H=u)):(C=h,R=m,V=x,j=u,h>=0?(p=l,M=c,P=d,I=f,N=g,U=y,X=v,H=w):(p=c,M=l,P=f,I=d,N=y,U=g,X=w,H=v)),C===0)return null;let q=p/C,ee=M/C,Y=1/C,W=P-q*R,ue=I-ee*R,D=N-q*V,ne=U-ee*V,te=X-q*j,ce=H-ee*j,he=te*ne-ce*D,Ee=W*ce-ue*te,st=D*ue-ne*W;if(s){if(he<0||Ee<0||st<0)return null}else if((he<0||Ee<0||st<0)&&(he>0||Ee>0||st>0))return null;let Se=he+Ee+st;if(Se===0)return null;let Xe=Y*(he*R+Ee*V+st*j);return(Se>0?Xe<0:Xe>0)?null:this.at(Xe/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yi=class extends Xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_h=new At,ps=new kr,Ua=new _s,yh=new z,Fa=new z,Oa=new z,Ba=new z,Mh=new z,Sh=new z,bh=new z,za=new Me,ka=new Me,Ga=new Me,vc=new Pt,Va=new Pt,wh=new z,Ha=new z,Fe=class extends ni{constructor(e=new Ht,t=new Yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Va.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(vc.fromBufferAttribute(a[c],t),o?Va.addScaledVector(vc,d):Va.addScaledVector(vc.sub(n),d))}n.add(Va)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(Ua.containsPoint(ps.origin)===!1&&(ps.intersectSphere(Ua,yh)===null||ps.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(_h.copy(r).invert(),ps.copy(e.ray).applyMatrix4(_h),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let x=f[g],v=a[x.materialIndex],w=Math.max(x.start,m.start),u=Math.min(o.count,Math.min(x.start+x.count,m.start+m.count));for(let _=w,S=u;_<S;_+=3){let b=o.getX(_),p=o.getX(_+1),M=o.getX(_+2);s=Wa(this,v,e,n,c,h,d,b,p,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(o.count,m.start+m.count);for(let x=g,v=y;x<v;x+=3){let w=o.getX(x),u=o.getX(x+1),_=o.getX(x+2);s=Wa(this,a,e,n,c,h,d,w,u,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=f.length;g<y;g++){let x=f[g],v=a[x.materialIndex],w=Math.max(x.start,m.start),u=Math.min(l.count,Math.min(x.start+x.count,m.start+m.count));for(let _=w,S=u;_<S;_+=3){let b=_,p=_+1,M=_+2;s=Wa(this,v,e,n,c,h,d,b,p,M),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let x=g,v=y;x<v;x+=3){let w=x,u=x+1,_=x+2;s=Wa(this,a,e,n,c,h,d,w,u,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function _p(i,e,t,n,s,r,a,o){let l;if(e.side===hn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===si,o),l===null)return null;Ha.copy(o),Ha.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ha);return c<t.near||c>t.far?null:{distance:c,point:Ha.clone(),object:i}}function Wa(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Fa),i.getVertexAttribute("position",l,Oa),i.getVertexAttribute("position",c,Ba);let h=_p(i,e,t,n,Fa,Oa,Ba,wh);if(h){let d=new z;Or.getBarycoord(wh,Fa,Oa,Ba,d),s&&(i.getVertexAttribute("uv",o,za),i.getVertexAttribute("uv",l,ka),i.getVertexAttribute("uv",c,Ga),h.uv=new Me().addScaledVector(za,d.x).addScaledVector(ka,d.y).addScaledVector(Ga,d.z)),r&&(i.getVertexAttribute("uv1",o,za),i.getVertexAttribute("uv1",l,ka),i.getVertexAttribute("uv1",c,Ga),h.uv1=new Me().addScaledVector(za,d.x).addScaledVector(ka,d.y).addScaledVector(Ga,d.z)),a&&(i.getVertexAttribute("normal",o,Mh),i.getVertexAttribute("normal",l,Sh),i.getVertexAttribute("normal",c,bh),h.normal=new z().addScaledVector(Mh,d.x).addScaledVector(Sh,d.y).addScaledVector(bh,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new z,materialIndex:0};Or.getNormal(Fa,Oa,Ba,f.normal),h.face=f,h.barycoord=d}return h}var Zi=class extends yn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Vt,h=Vt,d,f){super(null,a,o,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var St=class extends He{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ms=new _s,yp=new Me(.5,.5),qa=new z,ys=class{constructor(e=new ti,t=new ti,n=new ti,s=new ti,r=new ti,a=new ti){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],m=r[7],g=r[8],y=r[9],x=r[10],v=r[11],w=r[12],u=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-a,m-h,v-g,S-w).normalize(),s[1].setComponents(c+a,m+h,v+g,S+w).normalize(),s[2].setComponents(c+o,m+d,v+y,S+u).normalize(),s[3].setComponents(c-o,m-d,v-y,S-u).normalize(),n)s[4].setComponents(l,f,x,_).normalize(),s[5].setComponents(c-l,m-f,v-x,S-_).normalize();else if(s[4].setComponents(c-l,m-f,v-x,S-_).normalize(),t===Hn)s[5].setComponents(c+l,m+f,v+x,S+_).normalize();else if(t===Ur)s[5].setComponents(l,f,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ms.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);let t=yp.distanceTo(e.center);return ms.radius=.7071067811865476+t,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(qa.x=s.normal.x>0?e.max.x:e.min.x,qa.y=s.normal.y>0?e.max.y:e.min.y,qa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Th=new At,xo=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Th.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(Th,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ys),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var sr=class extends Xi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},vo=new z,_o=new z,Ah=new At,Rr=new kr,Xa=new _s,_c=new z,Eh=new z,yo=class extends ni{constructor(e=new Ht,t=new sr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)vo.fromBufferAttribute(t,s-1),_o.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=vo.distanceTo(_o);e.setAttribute("lineDistance",new Mt(n,1))}else Je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(s),Xa.radius+=r,e.ray.intersectsSphere(Xa)===!1)return;Ah.copy(s).invert(),Rr.copy(e.ray).applyMatrix4(Ah);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=m,x=g-1;y<x;y+=c){let v=h.getX(y),w=h.getX(y+1),u=Ya(this,e,Rr,l,v,w,y);u&&t.push(u)}if(this.isLineLoop){let y=h.getX(g-1),x=h.getX(m),v=Ya(this,e,Rr,l,y,x,g-1);v&&t.push(v)}}else{let m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=m,x=g-1;y<x;y+=c){let v=Ya(this,e,Rr,l,y,y+1,y);v&&t.push(v)}if(this.isLineLoop){let y=Ya(this,e,Rr,l,g-1,m,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ya(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(vo.fromBufferAttribute(o,s),_o.fromBufferAttribute(o,r),t.distanceSqToSegment(vo,_o,_c,Eh)>n)return;_c.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(_c);if(!(c<e.near||c>e.far))return{distance:c,point:Eh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ch=new z,Rh=new z,Gr=class extends yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ch.fromBufferAttribute(t,s),Rh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ch.distanceTo(Rh);e.setAttribute("lineDistance",new Mt(n,1))}else Je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vr=class extends yn{constructor(e=[],t=Li,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hr=class extends yn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends yn{constructor(e,t,n=ri,s,r,a,o=Vt,l=Vt,c,h=di,d=1){if(h!==di&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wr=class extends Ii{constructor(e,t=ri,n=Li,s,r,a=Vt,o=Vt,l,c=di){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qr=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Wn=class i extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function g(y,x,v,w,u,_,S,b,p,M,C){let P=_/p,I=S/M,R=_/2,N=S/2,U=b/2,V=p+1,X=M+1,H=0,j=0,q=new z;for(let ee=0;ee<X;ee++){let Y=ee*I-N;for(let W=0;W<V;W++){let ue=W*P-R;q[y]=ue*w,q[x]=Y*u,q[v]=U,c.push(q.x,q.y,q.z),q[y]=0,q[x]=0,q[v]=b>0?1:-1,h.push(q.x,q.y,q.z),d.push(W/p),d.push(1-ee/M),H+=1}}for(let ee=0;ee<M;ee++)for(let Y=0;Y<p;Y++){let W=f+Y+V*ee,ue=f+Y+V*(ee+1),D=f+(Y+1)+V*(ee+1),ne=f+(Y+1)+V*ee;l.push(W,ue,ne),l.push(ue,D,ne),j+=6}o.addGroup(m,j,C),m+=j,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var rr=class i extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new z,h=new Me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let m=n+d/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zt=class i extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],g=0,y=[],x=n/2,v=0;w(),a===!1&&(e>0&&u(!0),t>0&&u(!1)),this.setIndex(h),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(m,2));function w(){let _=new z,S=new z,b=0,p=(t-e)/n;for(let M=0;M<=r;M++){let C=[],P=M/r,I=P*(t-e)+e;for(let R=0;R<=s;R++){let N=R/s,U=N*l+o,V=Math.sin(U),X=Math.cos(U);S.x=I*V,S.y=-P*n+x,S.z=I*X,d.push(S.x,S.y,S.z),_.set(V,p,X).normalize(),f.push(_.x,_.y,_.z),m.push(N,1-P),C.push(g++)}y.push(C)}for(let M=0;M<s;M++)for(let C=0;C<r;C++){let P=y[C][M],I=y[C+1][M],R=y[C+1][M+1],N=y[C][M+1];(e>0||C!==0)&&(h.push(P,I,N),b+=3),(t>0||C!==r-1)&&(h.push(I,R,N),b+=3)}c.addGroup(v,b,0),v+=b}function u(_){let S=g,b=new Me,p=new z,M=0,C=_===!0?e:t,P=_===!0?1:-1;for(let R=1;R<=s;R++)d.push(0,x*P,0),f.push(0,P,0),m.push(.5,.5),g++;let I=g;for(let R=0;R<=s;R++){let U=R/s*l+o,V=Math.cos(U),X=Math.sin(U);p.x=C*X,p.y=x*P,p.z=C*V,d.push(p.x,p.y,p.z),f.push(0,P,0),b.x=V*.5+.5,b.y=X*.5*P+.5,m.push(b.x,b.y),g++}for(let R=0;R<s;R++){let N=S+R,U=I+R;_===!0?h.push(U,U+1,N):h.push(U+1,U,N),M+=3}c.addGroup(v,M,_===!0?1:2),v+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Me:new z);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],a=[],o=new z,l=new At;for(let m=0;m<=e;m++){let g=m/e;s[m]=this.getTangentAt(g,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ut(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(ut(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ar=class extends On{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mo=class extends ar{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ou(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,m*=h,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Ph=new z,Ih=new z,yc=new ou,Mc=new ou,Sc=new ou,So=class extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ih.subVectors(s[0],s[1]).add(s[0]),c=Ih);let d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ph.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ph),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),m),y=Math.pow(d.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(h),m);y<1e-4&&(y=1),g<1e-4&&(g=y),x<1e-4&&(x=y),yc.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,g,y,x),Mc.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,g,y,x),Sc.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,g,y,x)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Mc.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Sc.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(yc.calc(l),Mc.calc(l),Sc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Mp(i,e){let t=1-i;return t*t*e}function Sp(i,e){return 2*(1-i)*i*e}function bp(i,e){return i*i*e}function Ir(i,e,t,n){return Mp(i,e)+Sp(i,t)+bp(i,n)}function wp(i,e){let t=1-i;return t*t*t*e}function Tp(i,e){let t=1-i;return 3*t*t*i*e}function Ap(i,e){return 3*(1-i)*i*i*e}function Ep(i,e){return i*i*i*e}function Lr(i,e,t,n,s){return wp(i,e)+Tp(i,t)+Ap(i,n)+Ep(i,s)}var Xr=class extends On{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lr(e,s.x,r.x,a.x,o.x),Lr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends On{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lr(e,s.x,r.x,a.x,o.x),Lr(e,s.y,r.y,a.y,o.y),Lr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yr=class extends On{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends On{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends On{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ir(e,s.x,r.x,a.x),Ir(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends On{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ir(e,s.x,r.x,a.x),Ir(e,s.y,r.y,a.y),Ir(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Lh(o,l.x,c.x,h.x,d.x),Lh(o,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},Ec=Object.freeze({__proto__:null,ArcCurve:Mo,CatmullRomCurve3:So,CubicBezierCurve:Xr,CubicBezierCurve3:bo,EllipseCurve:ar,LineCurve:Yr,LineCurve3:wo,QuadraticBezierCurve:Zr,QuadraticBezierCurve3:To,SplineCurve:Jr}),Ao=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ec[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$r=class extends Ao{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yr(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Zr(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Xr(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Jr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new ar(e,t,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ms=class extends $r{constructor(e){super(e),this.uuid=fr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new $r().fromJSON(s))}return this}};function Cp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ef(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Dp(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,d=l;for(let f=t;f<s;f+=t){let m=i[f],g=i[f+1];m<o&&(o=m),g<l&&(l=g),m>h&&(h=m),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Kr(r,a,t,o,l,c,0),a}function Ef(i,e,t,n,s){let r;if(s===Wp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Dh(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Dh(a/n|0,i[a],i[a+1],r);return r&&or(r,r.next)&&(Qr(r),r=r.next),r}function Ss(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(or(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Kr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Bp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Pp(i,n,s,r):Rp(i)){e.push(l.i,i.i,c.i),Qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ip(Ss(i),e),Kr(i,e,t,n,s,r,2)):a===2&&Lp(i,e,t,n,s,r):Kr(Ss(i),e,t,n,s,r,1);break}}}function Rp(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),m=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=d&&g.y<=m&&Pr(s,o,r,l,a,c,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Pp(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Gt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,m=Math.min(o,l,c),g=Math.min(h,d,f),y=Math.max(o,l,c),x=Math.max(h,d,f),v=Cc(m,g,e,t,n),w=Cc(y,x,e,t,n),u=i.prevZ,_=i.nextZ;for(;u&&u.z>=v&&_&&_.z<=w;){if(u.x>=m&&u.x<=y&&u.y>=g&&u.y<=x&&u!==s&&u!==a&&Pr(o,h,l,d,c,f,u.x,u.y)&&Gt(u.prev,u,u.next)>=0||(u=u.prevZ,_.x>=m&&_.x<=y&&_.y>=g&&_.y<=x&&_!==s&&_!==a&&Pr(o,h,l,d,c,f,_.x,_.y)&&Gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;u&&u.z>=v;){if(u.x>=m&&u.x<=y&&u.y>=g&&u.y<=x&&u!==s&&u!==a&&Pr(o,h,l,d,c,f,u.x,u.y)&&Gt(u.prev,u,u.next)>=0)return!1;u=u.prevZ}for(;_&&_.z<=w;){if(_.x>=m&&_.x<=y&&_.y>=g&&_.y<=x&&_!==s&&_!==a&&Pr(o,h,l,d,c,f,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Ip(i,e){let t=i;do{let n=t.prev,s=t.next.next;!or(n,s)&&Rf(n,t,t.next,s)&&jr(n,s)&&jr(s,n)&&(e.push(n.i,t.i,s.i),Qr(t),Qr(t.next),t=i=s),t=t.next}while(t!==i);return Ss(t)}function Lp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Gp(a,o)){let l=Pf(a,o);a=Ss(a,a.next),l=Ss(l,l.next),Kr(a,e,t,n,s,r,0),Kr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Dp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ef(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(kp(c))}s.sort(Np);for(let r=0;r<s.length;r++)t=Up(s[r],t);return t}function Np(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Up(i,e){let t=Fp(i,e);if(!t)return e;let n=Pf(t,i);return Ss(n,n.next),Ss(t,t.next)}function Fp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(or(i,t))return t;do{if(or(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Cf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);jr(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Op(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Op(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function Bp(i,e,t,n){let s=i;do s.z===0&&(s.z=Cc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zp(s)}function zp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Cc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Cf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Pr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Cf(i,e,t,n,s,r,a,o)}function Gp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vp(i,e)&&(jr(i,e)&&jr(e,i)&&Hp(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||or(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function or(i,e){return i.x===e.x&&i.y===e.y}function Rf(i,e,t,n){let s=Ja(Gt(i,e,t)),r=Ja(Gt(i,e,n)),a=Ja(Gt(t,n,i)),o=Ja(Gt(t,n,e));return!!(s!==r&&a!==o||s===0&&Za(i,t,e)||r===0&&Za(i,n,e)||a===0&&Za(t,i,n)||o===0&&Za(t,e,n))}function Za(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ja(i){return i>0?1:i<0?-1:0}function Vp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Rf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function jr(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function Hp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pf(i,e){let t=Rc(i.i,i.x,i.y),n=Rc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Dh(i,e,t,n){let s=Rc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Rc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Pc=class{static triangulate(e,t,n=2){return Cp(e,t,n)}},gs=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Nh(e),Uh(n,e);let a=e.length;t.forEach(Nh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Uh(n,t[l]);let o=Pc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Uh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var lr=class i extends Ht{constructor(e=new Ms([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:qp,u,_=!1,S,b,p,M;if(v){u=v.getSpacedPoints(h),_=!0,f=!1;let K=v.isCatmullRomCurve3?v.closed:!1;S=v.computeFrenetFrames(h,K),b=new z,p=new z,M=new z}f||(x=0,m=0,g=0,y=0);let C=o.extractPoints(c),P=C.shape,I=C.holes;!gs.isClockWise(P)&&(P=P.reverse());for(let K=0,ie=I.length;K<ie;K++){let oe=I[K];gs.isClockWise(oe)&&(I[K]=oe.reverse())}function N(K){let oe=10000000000000001e-36,xe=K[0];for(let ge=1;ge<=K.length;ge++){let Ge=ge%K.length,De=K[Ge],Oe=De.x-xe.x,Be=De.y-xe.y,mt=Oe*Oe+Be*Be,O=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(xe.x),Math.abs(xe.y)),Kt=oe*O*O;if(mt<=Kt){K.splice(Ge,1),ge--;continue}xe=De}}N(P),I.forEach(N);let U=I.length,V=P;for(let K=0;K<U;K++){let ie=I[K];P=P.concat(ie)}function X(K,ie,oe){return ie||Ke("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ie,oe)}let H=P.length;function j(K,ie,oe){let xe,ge,Ge,De=K.x-ie.x,Oe=K.y-ie.y,Be=oe.x-K.x,mt=oe.y-K.y,O=De*De+Oe*Oe,Kt=De*mt-Oe*Be;if(Math.abs(Kt)>Number.EPSILON){let dt=Math.sqrt(O),Ct=Math.sqrt(Be*Be+mt*mt),_e=ie.x-Oe/dt,Wt=ie.y+De/dt,$e=oe.x-mt/Ct,tt=oe.y+Be/Ct,L=(($e-_e)*mt-(tt-Wt)*Be)/(De*mt-Oe*Be);xe=_e+De*L-K.x,ge=Wt+Oe*L-K.y;let T=xe*xe+ge*ge;if(T<=2)return new Me(xe,ge);Ge=Math.sqrt(T/2)}else{let dt=!1;De>Number.EPSILON?Be>Number.EPSILON&&(dt=!0):De<-Number.EPSILON?Be<-Number.EPSILON&&(dt=!0):Math.sign(Oe)===Math.sign(mt)&&(dt=!0),dt?(xe=-Oe,ge=De,Ge=Math.sqrt(O)):(xe=De,ge=Oe,Ge=Math.sqrt(O/2))}return new Me(xe/Ge,ge/Ge)}let q=[];for(let K=0,ie=V.length,oe=ie-1,xe=K+1;K<ie;K++,oe++,xe++)oe===ie&&(oe=0),xe===ie&&(xe=0),q[K]=j(V[K],V[oe],V[xe]);let ee=[],Y,W=q.concat();for(let K=0,ie=U;K<ie;K++){let oe=I[K];Y=[];for(let xe=0,ge=oe.length,Ge=ge-1,De=xe+1;xe<ge;xe++,Ge++,De++)Ge===ge&&(Ge=0),De===ge&&(De=0),Y[xe]=j(oe[xe],oe[Ge],oe[De]);ee.push(Y),W=W.concat(Y)}let ue;if(x===0)ue=gs.triangulateShape(V,I);else{let K=[],ie=[];for(let oe=0;oe<x;oe++){let xe=oe/x,ge=m*Math.cos(xe*Math.PI/2),Ge=g*Math.sin(xe*Math.PI/2)+y;for(let De=0,Oe=V.length;De<Oe;De++){let Be=X(V[De],q[De],Ge);Ee(Be.x,Be.y,-ge),xe===0&&K.push(Be)}for(let De=0,Oe=U;De<Oe;De++){let Be=I[De];Y=ee[De];let mt=[];for(let O=0,Kt=Be.length;O<Kt;O++){let dt=X(Be[O],Y[O],Ge);Ee(dt.x,dt.y,-ge),xe===0&&mt.push(dt)}xe===0&&ie.push(mt)}}ue=gs.triangulateShape(K,ie)}let D=ue.length,ne=g+y;for(let K=0;K<H;K++){let ie=f?X(P[K],W[K],ne):P[K];_?(p.copy(S.normals[0]).multiplyScalar(ie.x),b.copy(S.binormals[0]).multiplyScalar(ie.y),M.copy(u[0]).add(p).add(b),Ee(M.x,M.y,M.z)):Ee(ie.x,ie.y,0)}for(let K=1;K<=h;K++)for(let ie=0;ie<H;ie++){let oe=f?X(P[ie],W[ie],ne):P[ie];_?(p.copy(S.normals[K]).multiplyScalar(oe.x),b.copy(S.binormals[K]).multiplyScalar(oe.y),M.copy(u[K]).add(p).add(b),Ee(M.x,M.y,M.z)):Ee(oe.x,oe.y,d/h*K)}for(let K=x-1;K>=0;K--){let ie=K/x,oe=m*Math.cos(ie*Math.PI/2),xe=g*Math.sin(ie*Math.PI/2)+y;for(let ge=0,Ge=V.length;ge<Ge;ge++){let De=X(V[ge],q[ge],xe);Ee(De.x,De.y,d+oe)}for(let ge=0,Ge=I.length;ge<Ge;ge++){let De=I[ge];Y=ee[ge];for(let Oe=0,Be=De.length;Oe<Be;Oe++){let mt=X(De[Oe],Y[Oe],xe);_?Ee(mt.x,mt.y+u[h-1].y,u[h-1].x+oe):Ee(mt.x,mt.y,d+oe)}}}te(),ce();function te(){let K=s.length/3;if(f){let ie=0,oe=H*ie;for(let xe=0;xe<D;xe++){let ge=ue[xe];st(ge[2]+oe,ge[1]+oe,ge[0]+oe)}ie=h+x*2,oe=H*ie;for(let xe=0;xe<D;xe++){let ge=ue[xe];st(ge[0]+oe,ge[1]+oe,ge[2]+oe)}}else{for(let ie=0;ie<D;ie++){let oe=ue[ie];st(oe[2],oe[1],oe[0])}for(let ie=0;ie<D;ie++){let oe=ue[ie];st(oe[0]+H*h,oe[1]+H*h,oe[2]+H*h)}}n.addGroup(K,s.length/3-K,0)}function ce(){let K=s.length/3,ie=0;he(V,ie),ie+=V.length;for(let oe=0,xe=I.length;oe<xe;oe++){let ge=I[oe];he(ge,ie),ie+=ge.length}n.addGroup(K,s.length/3-K,1)}function he(K,ie){let oe=K.length;for(;--oe>=0;){let xe=oe,ge=oe-1;ge<0&&(ge=K.length-1);for(let Ge=0,De=h+x*2;Ge<De;Ge++){let Oe=H*Ge,Be=H*(Ge+1),mt=ie+xe+Oe,O=ie+ge+Oe,Kt=ie+ge+Be,dt=ie+xe+Be;Se(mt,O,Kt,dt)}}}function Ee(K,ie,oe){l.push(K),l.push(ie),l.push(oe)}function st(K,ie,oe){Xe(K),Xe(ie),Xe(oe);let xe=s.length/3,ge=w.generateTopUV(n,s,xe-3,xe-2,xe-1);B(ge[0]),B(ge[1]),B(ge[2])}function Se(K,ie,oe,xe){Xe(K),Xe(ie),Xe(xe),Xe(ie),Xe(oe),Xe(xe);let ge=s.length/3,Ge=w.generateSideWallUV(n,s,ge-6,ge-3,ge-2,ge-1);B(Ge[0]),B(Ge[1]),B(Ge[3]),B(Ge[1]),B(Ge[2]),B(Ge[3])}function Xe(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function B(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Xp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ec[s.type]().fromJSON(s)),new i(n,e.options)}},qp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Me(r,a),new Me(o,l),new Me(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[s*3],m=e[s*3+1],g=e[s*3+2],y=e[r*3],x=e[r*3+1],v=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Me(a,1-l),new Me(c,1-d),new Me(f,1-g),new Me(y,1-v)]:[new Me(o,1-l),new Me(h,1-d),new Me(m,1-g),new Me(x,1-v)]}};function Xp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var $t=class i extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=e/o,f=t/l,m=[],g=[],y=[],x=[];for(let v=0;v<h;v++){let w=v*f-a;for(let u=0;u<c;u++){let _=u*d-r;g.push(_,-w,0),y.push(0,0,1),x.push(u/o),x.push(1-v/l)}}for(let v=0;v<l;v++)for(let w=0;w<o;w++){let u=w+c*v,_=w+c*(v+1),S=w+1+c*(v+1),b=w+1+c*v;m.push(u,_,b),m.push(_,S,b)}this.setIndex(m),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ea=class i extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,f=(t-e)/s,m=new z,g=new Me;for(let y=0;y<=s;y++){for(let x=0;x<=n;x++){let v=r+x/n*a;m.x=d*Math.cos(v),m.y=d*Math.sin(v),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}d+=f}for(let y=0;y<s;y++){let x=y*(n+1);for(let v=0;v<n;v++){let w=v+x,u=w,_=w+n+1,S=w+n+2,b=w+1;o.push(u,_,b),o.push(_,S,b)}}this.setIndex(o),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ii=class i extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new z,f=new z,m=[],g=[],y=[],x=[];for(let v=0;v<=n;v++){let w=[],u=v/n,_=a+u*o,S=e*Math.cos(_),b=Math.sqrt(e*e-S*S),p=0;v===0&&a===0?p=.5/t:v===n&&l===Math.PI&&(p=-.5/t);for(let M=0;M<=t;M++){let C=M/t,P=s+C*r;d.x=-b*Math.cos(P),d.y=S,d.z=b*Math.sin(P),g.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),x.push(C+p,1-u),w.push(c++)}h.push(w)}for(let v=0;v<n;v++)for(let w=0;w<t;w++){let u=h[v][w+1],_=h[v][w],S=h[v+1][w],b=h[v+1][w+1];(v!==0||a>0)&&m.push(u,_,b),(v!==n-1||l<Math.PI)&&m.push(_,S,b)}this.setIndex(m),this.setAttribute("position",new Mt(g,3)),this.setAttribute("normal",new Mt(y,3)),this.setAttribute("uv",new Mt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ta=class i extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new z,m=new z,g=new z;for(let y=0;y<=n;y++){let x=a+y/n*o;for(let v=0;v<=s;v++){let w=v/s*r;m.x=(e+t*Math.cos(x))*Math.cos(w),m.y=(e+t*Math.cos(x))*Math.sin(w),m.z=t*Math.sin(x),c.push(m.x,m.y,m.z),f.x=e*Math.cos(w),f.y=e*Math.sin(w),g.subVectors(m,f).normalize(),h.push(g.x,g.y,g.z),d.push(v/s),d.push(y/n)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let v=(s+1)*y+x-1,w=(s+1)*(y-1)+x-1,u=(s+1)*(y-1)+x,_=(s+1)*y+x;l.push(v,w,_),l.push(w,u,_)}this.setIndex(l),this.setAttribute("position",new Mt(c,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Fh(s))s.isRenderTargetTexture?(Je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Fh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Mn(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function Fh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var If={clone:Es,merge:Mn},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,at=class extends Xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Yp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new At().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Eo=class extends at{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Co=class extends Xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ro=class extends Xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function $a(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ji=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Po=class extends Ji{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tc:r=e,o=2*t-n;break;case Ac:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tc:a=e,l=2*n-t;break;case Ac:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),y=g*g,x=y*g,v=-f*x+2*f*y-f*g,w=(1+f)*x+(-1.5-2*f)*y+(-.5+f)*g+1,u=(-1-m)*x+(1.5+m)*y+.5*g,_=m*x-m*y;for(let S=0;S!==o;++S)r[S]=v*a[h+S]+w*a[c+S]+u*a[l+S]+_*a[d+S];return r}},Io=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},Lo=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Do=class extends Ji{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-t)/(s-t),y=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*y+a[l+x]*g;return r}let f=o*2,m=e-1;for(let g=0;g!==o;++g){let y=a[c+g],x=a[l+g],v=m*f+g*2,w=d[v],u=d[v+1],_=e*f+g*2,S=h[_],b=h[_+1],p=Kp(n,t,w,S,s);r[g]=Lf(p,y,u,b,x)}return r}};function Lf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function $p(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Kp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Lf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=$p(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Bn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ys(t,this.TimeBufferType),this.values=Ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ys(e.times,Array),values:Ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),$a(e.settings)&&(n.settings={inTangents:Ys(e.settings.inTangents,Array),outTangents:Ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Do(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case ho:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break;case bc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;$a(this.settings)&&(Oh(this.settings.inTangents,e),Oh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;$a(this.settings)&&(Bh(this.settings.inTangents,e),Bh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&jd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*n,f=d-n,m=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[f+g]||y!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[d+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,$a(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Oh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=ho;var $i=class extends Bn{constructor(e,t,n){super(e,t,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Dr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};No.prototype.ValueTypeName="color";var Uo=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Uo.prototype.ValueTypeName="number";var Fo=class extends Ji{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)An.slerpFlat(r,0,a,c-o,a,c,l);return r}},na=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Bn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Dr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends Bn{constructor(e,t,n,s){super(e,t,n,s)}};Oo.prototype.ValueTypeName="vector";var no={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(zh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!zh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function zh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Bo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],g=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Bo,cr=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};cr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zs=new WeakMap,zo=class extends cr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=no.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Zs.get(a);d===void 0&&(d=[],Zs.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=er("img");function l(){h(),t&&t(this);let d=Zs.get(this)||[];for(let f=0;f<d.length;f++){let m=d[f];m.onLoad&&m.onLoad(this)}Zs.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),no.remove(`image:${e}`);let f=Zs.get(this)||[];for(let m=0;m<f.length;m++){let g=f[m];g.onError&&g.onError(d)}Zs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),no.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ia=class extends cr{constructor(e){super(e)}load(e,t,n,s){let r=new yn,a=new zo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Ka=new z,ja=new An,hi=new z,sa=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ka,ja,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ka,ja,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ka,ja,hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hi=new z,kh=new Me,Gh=new Me,_n=class extends sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($l*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan($l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,kh,Gh),t.subVectors(Gh,kh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($l*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ji=class extends sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Xt=class extends Ht{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Js=-90,$s=1,Qi=class extends ni{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Js,$s,e,t);s.layers=this.layers,this.add(s);let r=new _n(Js,$s,e,t);r.layers=this.layers,this.add(r);let a=new _n(Js,$s,e,t);a.layers=this.layers,this.add(a);let o=new _n(Js,$s,e,t);o.layers=this.layers,this.add(o);let l=new _n(Js,$s,e,t);l.layers=this.layers,this.add(l);let c=new _n(Js,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ko=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cu="\\[\\]\\.:\\/",jp=new RegExp("["+cu+"]","g"),uu="[^"+cu+"]",Qp="[^"+cu.replace("\\.","")+"]",em=/((?:WC+[\/:])*)/.source.replace("WC",uu),tm=/(WCOD+)?/.source.replace("WCOD",Qp),nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),sm=new RegExp("^"+em+tm+nm+im+"$"),rm=["material","materials","bones","map"],Qa=["__proto__","constructor","prototype"],Ic=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jp,"")}static parseTrackName(e){let t=sm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qa.includes(n)||Qa.includes(t.objectIndex)||Qa.includes(s)||Qa.includes(r)){Ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Ic;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);var gu=class gu{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};gu.prototype.isMatrix2=!0;var Lc=gu;var Ri=am();function am(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function om(i){Math.abs(i)>65504&&Je("DataUtils.toHalfFloat(): Value out of range."),i=ut(i,-65504,65504),Ri.floatView[0]=i;let e=Ri.uint32View[0],t=e>>23&511;return Ri.baseTable[t]+((e&8388607)>>Ri.shiftTable[t])}function lm(i){let e=i>>10;return Ri.uint32View[0]=Ri.mantissaTable[Ri.offsetTable[e]+(i&1023)]+Ri.exponentTable[e],Ri.floatView[0]}var ra=class{static toHalfFloat(e){return om(e)}static fromHalfFloat(e){return lm(e)}};function hu(i,e,t,n){let s=cm(n);switch(t){case jc:return i*e;case eu:return i*e/s.components*s.byteLength;case Xo:return i*e/s.components*s.byteLength;case ns:return i*e*2/s.components*s.byteLength;case Yo:return i*e*2/s.components*s.byteLength;case Qc:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case Zo:return i*e*4/s.components*s.byteLength;case ca:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:case jo:return Math.max(i,16)*Math.max(e,8)/4;case Jo:case Ko:return Math.max(i,8)*Math.max(e,8)/2;case Qo:case el:case nl:case il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tl:case da:case sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ll:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ul:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case vl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _l:case yl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sl:case bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pa:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cm(i){switch(i){case En:case Zc:return{byteLength:1,components:1};case hr:case Jc:case fn:return{byteLength:2,components:1};case Wo:case qo:return{byteLength:2,components:4};case ri:case Ho:case In:return{byteLength:4,components:1};case $c:case Kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function td(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fm(i){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,f=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let d=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,d);else{f.sort(s);let m=0;for(let g=1;g<f.length;g++){let y=f[m],x=f[g];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++m,f[m]=x)}f.length=m+1;for(let g=0,y=f.length;g<y;g++){let x=f[g];i.bufferSubData(h,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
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
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ANISOTROPY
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,u0=`uniform sampler2D dfgLUT;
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
}`,h0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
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
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform float backgroundBlurriness;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,yg=`#define DISTANCE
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
}`,Mg=`#define DISTANCE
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
}`,bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,zg=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Hg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:_m,aomap_pars_fragment:ym,batching_pars_vertex:Mm,batching_vertex:Sm,begin_vertex:bm,beginnormal_vertex:wm,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Em,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Im,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Nm,color_vertex:Um,common:Fm,defaultnormal_vertex:Om,displacementmap_pars_vertex:Bm,displacementmap_vertex:zm,emissivemap_fragment:km,emissivemap_pars_fragment:Gm,colorspace_fragment:Vm,colorspace_pars_fragment:Hm,envmap_fragment:Wm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Xm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:s0,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:$m,fog_fragment:Km,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:e0,lights_lambert_fragment:t0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:u0,lights_fragment_begin:h0,lights_fragment_maps:f0,lights_fragment_end:d0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:_0,map_pars_fragment:y0,map_particle_fragment:M0,map_particle_pars_fragment:S0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:w0,morphinstance_vertex:T0,morphcolor_vertex:A0,morphnormal_vertex:E0,morphtarget_pars_vertex:C0,morphtarget_vertex:R0,normal_fragment_begin:P0,normal_fragment_maps:I0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:z0,opaque_fragment:k0,packing:G0,premultiplied_alpha_fragment:V0,project_vertex:H0,dithering_fragment:W0,dithering_pars_fragment:q0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:J0,shadowmap_vertex:$0,shadowmask_pars_fragment:K0,skinbase_vertex:j0,skinning_pars_vertex:Q0,skinning_vertex:eg,skinnormal_vertex:tg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:ug,worldpos_vertex:hg,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:vg,depth_frag:_g,distance_vert:yg,distance_frag:Mg,equirect_vert:Sg,equirect_frag:bg,linedashed_vert:wg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Eg,meshlambert_vert:Cg,meshlambert_frag:Rg,meshmatcap_vert:Pg,meshmatcap_frag:Ig,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ng,meshphong_frag:Ug,meshphysical_vert:Fg,meshphysical_frag:Og,meshtoon_vert:Bg,meshtoon_frag:zg,points_vert:kg,points_frag:Gg,shadow_vert:Vg,shadow_frag:Hg,sprite_vert:Wg,sprite_frag:qg},Cs=class extends rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Wn(5,5,5),r=new at({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:bs});r.uniforms.tEquirect.value=t;let a=new Fe(s,r),o=t.minFilter;return t.minFilter===Xn&&(t.minFilter=Bt),new Qi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Cl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qi(1,10,null),this._boxMesh=new Fe(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Li||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rl(i,e,t){return new Cs(i,{minFilter:Xn,generateMipmaps:e,type:fn,colorSpace:xs,depthBuffer:t})}function pr(i,e,t){return new at({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:hn,blending:bs,depthTest:!1,depthWrite:!1})}function Nf(i){return pr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(i){return pr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xg=256,Ff=256,Yg=512,_u=class{constructor(e){this._cubeMapGenerator=new Cl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Tl(6/r),16),Xg),o=Math.min(2*a,Ff),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Rl(a,!1,!1),n.texture.minFilter=Bt);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zg());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Li||e.mapping===ts?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Tl(s),Ff),Yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zg(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},vi={basic:{uniforms:Mn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Mn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Mn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Mn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Mn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Mn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Mn([Ie.points,Ie.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Mn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Mn([Ie.common,Ie.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Mn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Mn([Ie.sprite,Ie.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Mn([Ie.common,Ie.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Mn([Ie.lights,Ie.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};vi.physical={uniforms:Mn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Al={r:0,b:0,g:0},Jg=new At,nd=new nt;nd.set(-1,0,0,0,1,0,0,0,1);function $g(i,e,t,n,s,r){let a=new et(0),o=s===!0?0:1,l,c,h=null,d=0,f=null,m=new WeakMap,g=null;function y(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let p=b.mapping;(p===Li||p===ts||p===oa||p===la)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=x(S):b=e.get(b)}return b}function x(S){let b=S.background,p=m.get(S);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(S,p));let M=S.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==M){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new _u(i)),p.renderTarget=g.fromTexture(b,M,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function v(S){let b=!1,p=y(S);p===null?u(a,o):p&&p.isColor&&(u(p,1),b=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(S,b){let p=y(b);p&&p.isCubeTexture?(c===void 0&&(c=new Fe(new Wn(1,1,1),new at({name:"BackgroundCubeMaterial",uniforms:Es(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(nd),c.material.toneMapped=xt.getTransfer(p.colorSpace)!==wt,(h!==p||d!==p.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Fe(new $t(2,2),new at({name:"BackgroundMaterial",uniforms:Es(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xt.getTransfer(p.colorSpace)!==wt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function u(S,b){S.getRGB(Al,lu(i)),t.buffers.color.setClear(Al.r,Al.g,Al.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,u(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,u(a,o)},render:v,addToRenderList:w,dispose:_}}function Kg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,R,N,U,V){let X=!1,H=d(I,U,N,R);r!==H&&(r=H,c(r.object)),X=m(I,U,N,V),X&&g(I,U,N,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(I,R,N,U),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function d(I,R,N,U){let V=U.wireframe===!0,X=n[R.id];X===void 0&&(X={},n[R.id]=X);let H=I.isInstancedMesh===!0?I.id:0,j=X[H];j===void 0&&(j={},X[H]=j);let q=j[N.id];q===void 0&&(q={},j[N.id]=q);let ee=q[V];return ee===void 0&&(ee=f(l()),q[V]=ee),ee}function f(I){let R=[],N=[],U=[];for(let V=0;V<t;V++)R[V]=0,N[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:U,object:I,attributes:{},index:null}}function m(I,R,N,U){let V=r.attributes,X=R.attributes,H=0,j=N.getAttributes();for(let q in j)if(j[q].location>=0){let Y=V[q],W=X[q];if(W===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),Y===void 0||Y.attribute!==W||W&&Y.data!==W.data)return!0;H++}return r.attributesNum!==H||r.index!==U}function g(I,R,N,U){let V={},X=R.attributes,H=0,j=N.getAttributes();for(let q in j)if(j[q].location>=0){let Y=X[q];Y===void 0&&(q==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),q==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor));let W={};W.attribute=Y,Y&&Y.data&&(W.data=Y.data),V[q]=W,H++}r.attributes=V,r.attributesNum=H,r.index=U}function y(){let I=r.newAttributes;for(let R=0,N=I.length;R<N;R++)I[R]=0}function x(I){v(I,0)}function v(I,R){let N=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;N[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),V[I]!==R&&(i.vertexAttribDivisor(I,R),V[I]=R)}function w(){let I=r.newAttributes,R=r.enabledAttributes;for(let N=0,U=R.length;N<U;N++)R[N]!==I[N]&&(i.disableVertexAttribArray(N),R[N]=0)}function u(I,R,N,U,V,X,H){H===!0?i.vertexAttribIPointer(I,R,N,V,X):i.vertexAttribPointer(I,R,N,U,V,X)}function _(I,R,N,U){y();let V=U.attributes,X=N.getAttributes(),H=R.defaultAttributeValues;for(let j in X){let q=X[j];if(q.location>=0){let ee=V[j];if(ee===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),ee!==void 0){let Y=ee.normalized,W=ee.itemSize,ue=e.get(ee);if(ue===void 0)continue;let D=ue.buffer,ne=ue.type,te=ue.bytesPerElement,ce=ne===i.INT||ne===i.UNSIGNED_INT||ee.gpuType===Ho;if(ee.isInterleavedBufferAttribute){let he=ee.data,Ee=he.isInterleavedBuffer===!0?he.stride:he.itemSize,st=ee.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Se=0;Se<q.locationSize;Se++)v(q.location+Se,he.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Se=0;Se<q.locationSize;Se++)x(q.location+Se);i.bindBuffer(i.ARRAY_BUFFER,D);for(let Se=0;Se<q.locationSize;Se++)u(q.location+Se,W/q.locationSize,ne,Y,Ee*te,(st+W/q.locationSize*Se)*te,ce)}else{if(ee.isInstancedBufferAttribute){for(let he=0;he<q.locationSize;he++)v(q.location+he,ee.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let he=0;he<q.locationSize;he++)x(q.location+he);i.bindBuffer(i.ARRAY_BUFFER,D);for(let he=0;he<q.locationSize;he++)u(q.location+he,W/q.locationSize,ne,Y,W*te,W/q.locationSize*he*te,ce)}}else if(H!==void 0){let Y=H[j];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(q.location,Y);break;case 3:i.vertexAttrib3fv(q.location,Y);break;case 4:i.vertexAttrib4fv(q.location,Y);break;default:i.vertexAttrib1fv(q.location,Y)}}}}w()}function S(){C();for(let I in n){let R=n[I];for(let N in R){let U=R[N];for(let V in U){let X=U[V];for(let H in X)h(X[H].object),delete X[H];delete U[V]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let R=n[I.id];for(let N in R){let U=R[N];for(let V in U){let X=U[V];for(let H in X)h(X[H].object),delete X[H];delete U[V]}}delete n[I.id]}function p(I){for(let R in n){let N=n[R];for(let U in N){let V=N[U];if(V[I.id]===void 0)continue;let X=V[I.id];for(let H in X)h(X[H].object),delete X[H];delete V[I.id]}}}function M(I){for(let R in n){let N=n[R],U=I.isInstancedMesh===!0?I.id:0,V=N[U];if(V!==void 0){for(let X in V){let H=V[X];for(let j in H)h(H[j].object),delete H[j];delete V[X]}delete N[U],Object.keys(N).length===0&&delete n[R]}}}function C(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:x,disableUnusedAttributes:w}}function jg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let m=0;m<h;m++)f+=c[m];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Cn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==En&&p!==In&&!M&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:w,maxVaryings:u,maxFragmentUniforms:_,maxSamples:S,samples:b}}function ex(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ti,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,m){let g=d.clippingPlanes,y=d.clipIntersection,x=d.clipShadows,v=i.get(d);if(!s||g===null||g.length===0||r&&!x)r?h(null):c();else{let w=r?0:n,u=w*4,_=v.clippingState||null;l.value=_,_=h(g,f,u,m);for(let S=0;S!==u;++S)_[S]=t[S];v.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,m,g){let y=d!==null?d.length:0,x=null;if(y!==0){if(x=l.value,g!==!0||x===null){let v=m+y*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(x===null||x.length<v)&&(x=new Float32Array(v));for(let u=0,_=m;u!==y;++u,_+=4)a.copy(d[u]).applyMatrix4(w,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}var Of=256,tx=3,nx=20,id=256,sd=16,ix=3,sx=new z,rx=new et,Pl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=sx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(rx));let x=new Qi(n,s,h);return x.position.copy(o),x.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=g,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Of,Tl(e))}_fromTexture(e,t){e.mapping===Li||e.mapping===ts?this._setSize(e.image.length===0?Of:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rl(e,!1,!1),n=Math.log2(e)-tx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=ox());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/sd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ix)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(id*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function ax(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${id}u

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
	`)}function ox(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sd}},`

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
	`)}function lx(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nx}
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
	`)}function cx(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===oa||m===la)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let y=new Cs(g.height);return y.fromEquirectangularTexture(i,f),e.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,g=m===oa||m===la,y=m===Li||m===ts;if(g||y){let x=t.get(f),v=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new Pl(i)),x=g?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let w=f.image;return g&&w&&w.height>0||y&&w&&l(w)?(n===null&&(n=new Pl(i)),x=g?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",h),x.texture):null}}}return f}function o(f,m){return m===oa?f.mapping=Li:m===la&&(f.mapping=ts),f}function l(f){let m=0,g=6;for(let y=0;y<g;y++)f[y]!==void 0&&m++;return m===g}function c(f){let m=f.target;m.removeEventListener("dispose",c);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ux(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function hx(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(g){let y=g.attributes;for(let x in y)e.update(y[x],i.ARRAY_BUFFER)}function d(g){let y=g.index,x=g.attributes.position,v=0;if(x===void 0)return;let w=y!==null?y.count:x.count-1,u=x.count>=65535?zr:Br,_=new u(Math.ceil(w/3)*6,1),S=_.array;if(y!==null){let p=y.array;v=y.version;for(let M=0,C=0;M<w;M+=3){let P=p[M+0],I=p[M+1],R=p[M+2];S[C++]=P,S[C++]=I,S[C++]=I,S[C++]=R,S[C++]=R,S[C++]=P}}else{v=x.version;for(let p=0,M=0;p<w;p+=3){let C=p+0,P=p+1,I=p+2;S[M++]=C,S[M++]=P,S[M++]=P,S[M++]=I,S[M++]=I,S[M++]=C}}_.version=v;let b=r.get(g);b&&e.remove(b),r.set(g,_)}function f(g){let y=r.get(g);if(y){let x=g.index;x!==null&&y.version<x.version&&d(g)}else d(g);return r.get(g)}function m(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:m}}function fx(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),t.update(f,n,1)}function c(d,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,d*a,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let y=0;for(let x=0;x<m;x++)y+=f[x];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function dx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function px(i,e,t){let n=new WeakMap,s=new Pt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==d){let C=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],u=0;m===!0&&(u=1),g===!0&&(u=2),y===!0&&(u=3);let _=o.attributes.position.count*u,S=1;_>e.maxTextureSize&&(S=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*S*4*d),p=new vs(b,_,S,d);p.type=In,p.needsUpdate=!0;let M=u*4;for(let P=0;P<d;P++){let I=x[P],R=v[P],N=w[P],U=_*S*4*P;for(let V=0;V<I.count;V++){let X=V*M;m===!0&&(s.fromBufferAttribute(I,V),b[U+X+0]=s.x,b[U+X+1]=s.y,b[U+X+2]=s.z,b[U+X+3]=0),g===!0&&(s.fromBufferAttribute(R,V),b[U+X+4]=s.x,b[U+X+5]=s.y,b[U+X+6]=s.z,b[U+X+7]=0),y===!0&&(s.fromBufferAttribute(N,V),b[U+X+8]=s.x,b[U+X+9]=s.y,b[U+X+10]=s.z,b[U+X+11]=N.itemSize===4?s.w:1)}}f={count:d,texture:p,size:new Me(_,S)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let y=0;y<c.length;y++)m+=c[y];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function mx(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var gx={[zc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[Gc]:"CINEON_TONE_MAPPING",[Vc]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function xx(i,e,t,n,s,r){let a=new rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ht;h.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new Eo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Fe(h,d),m=new ji(-1,1,1,-1,0,1),g=null,y=null,x=!1,v,w=null,u=[],_=!1,S=performance.now();this.setSize=function(b,p){a.setSize(b,p),o!==null&&o.setSize(b,p),l!==null&&l.setSize(b,p);for(let M=0;M<u.length;M++){let C=u[M];C.setSize&&C.setSize(b,p)}},this.setEffects=function(b){u=b,_=u.length>0&&u[0].isRenderPass===!0;let p=a.width,M=a.height;u.length>0&&o===null&&(o=new rn(p,M,{type:fn,depthBuffer:!1,stencilBuffer:!1}),l=new rn(p,M,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&u.some(P=>P.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ii(p,M),r===!0&&(c.format=gi,c.type=As)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let P=0;P<u.length;P++){let I=u[P];I.setSize&&I.setSize(p,M),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,p){if(x||b.toneMapping===qn&&u.length===0)return!1;if(w=p,p!==null){let M=p.width,C=p.height;(a.width!==M||a.height!==C)&&this.setSize(M,C)}return _===!1&&b.setRenderTarget(a),v=b.toneMapping,b.toneMapping=qn,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=v,x=!0;let p=performance.now(),M=(p-S)/1e3;S=p;let C=a,P=o;for(let I=0;I<u.length;I++){let R=u[I];R.enabled!==!1&&(R.render(b,P,C,M),R.needsSwap!==!1&&(C=P,P=P===o?l:o))}if(g!==b.outputColorSpace||y!==b.toneMapping){g=b.outputColorSpace,y=b.toneMapping,d.defines={},xt.getTransfer(g)===wt&&(d.defines.SRGB_TRANSFER="");let I=gx[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(w),b.render(f,m),w=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var rd=new yn,ad=new Ii(1,1),od=new Wr(1),ld=new vs,cd=new go,ud=new Vr,Bf=[],zf=[],kf=new Float32Array(16),Gf=new Float32Array(9),Vf=new Float32Array(4);function mr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Bf[s];if(r===void 0&&(r=new Float32Array(s),Bf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ll(i,e){let t=zf[e];t===void 0&&(t=new Int32Array(e),zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function vx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function yx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function Mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function Sx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),on(t,n)}}function bx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;Gf.set(n),i.uniformMatrix3fv(this.addr,!1,Gf),on(t,n)}}function wx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),on(t,n)}}function Tx(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function Cx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function Rx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Px(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Dl(i){return i.version===0&&(i.compareFunction=su,i.needsUpdate=!0),i}function Dx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Dl(ad):r=rd,t.setTexture2D(e||r,s)}function Nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||cd,s)}function Ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Dl(od):r=ud,t.setTextureCube(e||r,s)}function Fx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ld,s)}function Ox(i){switch(i){case 5126:return vx;case 35664:return _x;case 35665:return yx;case 35666:return Mx;case 35674:return Sx;case 35675:return bx;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Ex;case 35669:case 35673:return Cx;case 5125:return Rx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}function Bx(i,e){i.uniform1fv(this.addr,e)}function zx(i,e){let t=mr(e,this.size,2);i.uniform2fv(this.addr,t)}function kx(i,e){let t=mr(e,this.size,3);i.uniform3fv(this.addr,t)}function Gx(i,e){let t=mr(e,this.size,4);i.uniform4fv(this.addr,t)}function Vx(i,e){let t=mr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hx(i,e){let t=mr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Wx(i,e){let t=mr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qx(i,e){i.uniform1iv(this.addr,e)}function Xx(i,e){i.uniform2iv(this.addr,e)}function Yx(i,e){i.uniform3iv(this.addr,e)}function Zx(i,e){i.uniform4iv(this.addr,e)}function Jx(i,e){i.uniform1uiv(this.addr,e)}function $x(i,e){i.uniform2uiv(this.addr,e)}function Kx(i,e){i.uniform3uiv(this.addr,e)}function jx(i,e){i.uniform4uiv(this.addr,e)}function Qx(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Dl(ad):a=rd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ev(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||cd,r[a])}function tv(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Dl(od):a=ud;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function nv(i,e,t){let n=this.cache,s=e.length,r=Ll(t,s);an(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ld,r[a])}function iv(i){switch(i){case 5126:return Bx;case 35664:return zx;case 35665:return kx;case 35666:return Gx;case 35674:return Vx;case 35675:return Hx;case 35676:return Wx;case 5124:case 35670:return qx;case 35667:case 35671:return Xx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return $x;case 36295:return Kx;case 36296:return jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}var yu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ox(t.type)}},Mu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=iv(t.type)}},Su=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function Hf(i,e){i.seq.push(e),i.map[e.id]=e}function sv(i,e,t){let n=i.name,s=n.length;for(xu.lastIndex=0;;){let r=xu.exec(n),a=xu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hf(t,c===void 0?new yu(o,i,e):new Mu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new Su(o),Hf(t,d)),t=d}}}var dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);sv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Wf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rv=37297,av=0;function ov(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var qf=new nt;function lv(i){xt._getMatrix(qf,xt.workingColorSpace,i);let e=`mat3( ${qf.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Nr:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ov(i.getShaderSource(e),o)}else return r}function cv(i,e){let t=lv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uv={[zc]:"Linear",[kc]:"Reinhard",[Gc]:"Cineon",[Vc]:"ACESFilmic",[Wc]:"AgX",[qc]:"Neutral",[Hc]:"Custom"};function hv(i,e){let t=uv[e];return t===void 0?(Je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var El=new z;function fv(){xt.getLuminanceCoefficients(El);let i=El.x.toFixed(4),e=El.y.toFixed(4),t=El.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function pv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ga(i){return i!==""}function Yf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bu(i){return i.replace(gv,xv)}function xv(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bu(t)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(i){return i.replace(vv,_v)}function _v(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var yv={[aa]:"SHADOWMAP_TYPE_PCF",[ur]:"SHADOWMAP_TYPE_VSM"};function Mv(i){return yv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[ts]:"ENVMAP_MODE_REFRACTION"};function bv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wv={[Bc]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function Tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wv[i.combine]||"ENVMAP_BLENDING_NONE"}function Av(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Mv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bv(t),d=Tv(t),f=dv(t),m=pv(r),g=s.createProgram(),y,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ga).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ga).join(`
`),x.length>0&&(x+=`
`)):(y=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),x=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qn?"#define TONE_MAPPING":"",t.toneMapping!==qn?ct.tonemapping_pars_fragment:"",t.toneMapping!==qn?hv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,cv("linearToOutputTexel",t.outputColorSpace),fv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ga).join(`
`)),a=bu(a),a=Yf(a,t),a=Zf(a,t),o=bu(o),o=Yf(o,t),o=Zf(o,t),a=Jf(a),o=Jf(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===vt?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===vt?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let w=v+y+a,u=v+x+o,_=Wf(s,s.VERTEX_SHADER,w),S=Wf(s,s.FRAGMENT_SHADER,u);s.attachShader(g,_),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(P){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",R=s.getShaderInfoLog(_)||"",N=s.getShaderInfoLog(S)||"",U=I.trim(),V=R.trim(),X=N.trim(),H=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,_,S);else{let q=Xf(s,_,"vertex"),ee=Xf(s,S,"fragment");Ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+q+`
`+ee)}else U!==""?Je("WebGLProgram: Program Info Log:",U):(V===""||X==="")&&(j=!1);j&&(P.diagnostics={runnable:H,programLog:U,vertexShader:{log:V,prefix:y},fragmentShader:{log:X,prefix:x}})}s.deleteShader(_),s.deleteShader(S),p=new dr(s,g),M=mv(s,g)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(g,rv)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=av++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=S,this}var Ev=0,wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tu(e),t.set(e,n)),n}},Tu=class{constructor(e){this.id=Ev++,this.code=e,this.usedTimes=0}};function Cv(i){return i===ns||i===da||i===pa}function Rv(i,e,t,n,s,r){let a=new Fr,o=new wu,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,M,C,P,I,R){let N=P.fog,U=I.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?P.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=e.get(p.envMap||V,X),j=f[p.type],q=n.precision;p.precision!==null&&(q=n.getMaxPrecision(p.precision),q!==p.precision&&Je("WebGLProgram.getParameters:",p.precision,"not supported, using",q,"instead."));let ee=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,Y=ee!==void 0?ee.length:0,W=0;U.morphAttributes.position!==void 0&&(W=1),U.morphAttributes.normal!==void 0&&(W=2),U.morphAttributes.color!==void 0&&(W=3);let ue,D,ne,te;if(j){let Pe=vi[j];ue=Pe.vertexShader,D=Pe.fragmentShader}else{ue=p.vertexShader,D=p.fragmentShader;let Pe=o.getVertexShaderStage(p),lt=o.getFragmentShaderStage(p);o.update(p,Pe,lt),ne=Pe.id,te=lt.id}let ce=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Ee=I.isInstancedMesh===!0,st=I.isBatchedMesh===!0,Se=!!p.map,Xe=!!p.matcap,B=!!H,K=B&&H.isPMREMTexture===!0,ie=!!p.aoMap,oe=!!p.lightMap,xe=!!p.bumpMap&&p.wireframe===!1,ge=!!p.normalMap,Ge=!!p.displacementMap,De=!!p.emissiveMap,Oe=!!p.metalnessMap,Be=!!p.roughnessMap,mt=p.anisotropy>0,O=p.clearcoat>0,Kt=p.diffuseRoughness>0,dt=p.dispersion>0,Ct=p.retroreflectivity>0,_e=p.iridescence>0,Wt=p.sheen>0,$e=p.transmission>0,tt=mt&&!!p.anisotropyMap,L=O&&!!p.clearcoatMap,T=O&&!!p.clearcoatNormalMap,Z=O&&!!p.clearcoatRoughnessMap,de=Kt&&!!p.diffuseRoughnessMap,le=_e&&!!p.iridescenceMap,ye=_e&&!!p.iridescenceThicknessMap,we=Wt&&!!p.sheenColorMap,re=Wt&&!!p.sheenRoughnessMap,ae=!!p.specularMap,be=!!p.specularColorMap,Ue=!!p.specularIntensityMap,F=$e&&!!p.transmissionMap,se=$e&&!!p.thicknessMap,pe=!!p.gradientMap,ve=!!p.alphaMap,Ce=p.alphaTest>0,Re=!!p.alphaHash,je=!!p.extensions,me=qn;p.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(me=i.toneMapping);let ot=K?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,qe={shaderID:j,shaderType:p.type,shaderName:p.name,vertexShader:ue,fragmentShader:D,defines:p.defines,customVertexShaderID:ne,customFragmentShaderID:te,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:q,batching:st,batchingColor:st&&I._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&I.instanceColor!==null,instancingMorph:Ee&&I.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Se,matcap:Xe,envMap:B,envMapMode:B&&H.mapping,envMapPMREM:K,envMapMaxLod:K?ot.length-1:null,envMapSize:K?ot[0].width:null,aoMap:ie,lightMap:oe,bumpMap:xe,normalMap:ge,displacementMap:Ge,emissiveMap:De,normalMapObjectSpace:ge&&p.normalMapType===pf,normalMapTangentSpace:ge&&p.normalMapType===tu,packedNormalMap:ge&&p.normalMapType===tu&&Cv(p.normalMap.format),metalnessMap:Oe,roughnessMap:Be,anisotropy:mt,anisotropyMap:tt,clearcoat:O,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:Kt,diffuseRoughnessMap:de,dispersion:dt,retroreflection:Ct,iridescence:_e,iridescenceMap:le,iridescenceThicknessMap:ye,sheen:Wt,sheenColorMap:we,sheenRoughnessMap:re,specularMap:ae,specularColorMap:be,specularIntensityMap:Ue,transmission:$e,transmissionMap:F,thicknessMap:se,gradientMap:pe,opaque:p.transparent===!1&&p.blending===es&&p.alphaToCoverage===!1,alphaMap:ve,alphaTest:Ce,alphaHash:Re,combine:p.combine,mapUv:Se&&m(p.map.channel),aoMapUv:ie&&m(p.aoMap.channel),lightMapUv:oe&&m(p.lightMap.channel),bumpMapUv:xe&&m(p.bumpMap.channel),normalMapUv:ge&&m(p.normalMap.channel),displacementMapUv:Ge&&m(p.displacementMap.channel),emissiveMapUv:De&&m(p.emissiveMap.channel),metalnessMapUv:Oe&&m(p.metalnessMap.channel),roughnessMapUv:Be&&m(p.roughnessMap.channel),anisotropyMapUv:tt&&m(p.anisotropyMap.channel),clearcoatMapUv:L&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:le&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(p.sheenRoughnessMap.channel),specularMapUv:ae&&m(p.specularMap.channel),specularColorMapUv:be&&m(p.specularColorMap.channel),specularIntensityMapUv:Ue&&m(p.specularIntensityMap.channel),transmissionMapUv:F&&m(p.transmissionMap.channel),thicknessMapUv:se&&m(p.thicknessMap.channel),alphaMapUv:ve&&m(p.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ge||mt),vertexNormals:!!U.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(Se||ve),fog:!!N,useFog:p.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||U.attributes.normal===void 0&&ge===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:W,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:Se&&p.map.isVideoTexture===!0&&xt.getTransfer(p.map.colorSpace)===wt,decodeVideoTextureEmissive:De&&p.emissiveMap.isVideoTexture===!0&&xt.getTransfer(p.emissiveMap.colorSpace)===wt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Et,flipSided:p.side===hn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:je&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(je&&p.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function y(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let C in p.defines)M.push(C),M.push(p.defines[C]);return p.isRawShaderMaterial===!1&&(x(M,p),v(M,p)),M.push(p.customProgramCacheKey),M.join()}function x(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function v(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function w(p){let M=f[p.type],C;if(M){let P=vi[M];C=If.clone(P.uniforms)}else C=p.uniforms;return C}function u(p,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new Av(i,M,p,s),c.push(C),h.set(M,C)),C}function _(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function S(p){o.remove(p)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:w,acquireProgram:u,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:b}}function Pv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Iv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,g,y,x,v){let w=i[e];return w===void 0?(w={id:f.id,object:f,geometry:m,material:g,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:x,group:v},i[e]=w):(w.id=f.id,w.object=f,w.geometry=m,w.material=g,w.materialVariant=a(f),w.groupOrder=y,w.renderOrder=f.renderOrder,w.z=x,w.group=v),e++,w}function l(f,m,g,y,x,v,w){w.reversedDepth===!0&&(x=-x);let u=o(f,m,g,y,x,v);g.transmission>0?n.push(u):g.transparent===!0?s.push(u):t.push(u)}function c(f,m,g,y,x,v){let w=o(f,m,g,y,x,v);g.transmission>0?n.unshift(w):g.transparent===!0?s.unshift(w):t.unshift(w)}function h(f,m){t.length>1&&t.sort(f||Iv),n.length>1&&n.sort(m||Kf),s.length>1&&s.sort(m||Kf)}function d(){for(let f=e,m=i.length;f<m;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Lv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new jf,i.set(n,[a])):s>=r.length?(a=new jf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Dv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new et};break;case"SpotLight":t={position:new z,direction:new z,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Uv=0;function Fv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ov(i){let e=new Dv,t=Nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new At,a=new At;function o(c){let h=0,d=0,f=0,m=0,g=0,y=0,x=0,v=0,w=0,u=0,_=0,S=0,b=0,p=0,M=0,C=0;c.sort(Fv);for(let I=0,R=c.length;I<R;I++){let N=c[I],U=N.color,V=N.intensity,X=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ns?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=U.r*V,d+=U.g*V,f+=U.b*V;else if(N.isSunLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ee=t.get(N);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=H;let Y=q.getViewportCount();for(let W=0;W<Y;W++)n.sunShadowMatrix[y+W]=q.getMatrix(W),n.sunShadowCascade[y+W]=q._cascadeData[W];y+=Y,g++}n.sun[m]=j,m++}else if(N.isDirectionalLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ee=t.get(N);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.directionalShadow[x]=ee,n.directionalShadowMap[x]=H,n.directionalShadowMatrix[x]=N.shadow.matrix,S++}n.directional[x]=j,x++}else if(N.isSpotLight){let j=e.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(U).multiplyScalar(V),j.distance=X,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,n.spot[w]=j;let q=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,q.updateMatrices(N),N.castShadow&&C++),n.spotLightMatrix[w]=q.matrix,N.castShadow){let ee=t.get(N);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.spotShadow[w]=ee,n.spotShadowMap[w]=H,p++}w++}else if(N.isRectAreaLight){let j=e.get(N);j.color.copy(U).multiplyScalar(V),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),n.rectArea[u]=j,u++}else if(N.isPointLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let q=N.shadow,ee=t.get(N);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,n.pointShadow[v]=ee,n.pointShadowMap[v]=H,n.pointShadowMatrix[v]=N.shadow.matrix,b++}n.point[v]=j,v++}else if(N.isHemisphereLight){let j=e.get(N);j.skyColor.copy(N.color).multiplyScalar(V),j.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[_]=j,_++}}u>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.sunLength!==m||P.directionalLength!==x||P.pointLength!==v||P.spotLength!==w||P.rectAreaLength!==u||P.hemiLength!==_||P.numSunShadows!==g||P.numDirectionalShadows!==S||P.numPointShadows!==b||P.numSpotShadows!==p||P.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=x,n.spot.length=w,n.rectArea.length=u,n.point.length=v,n.hemi.length=_,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,P.sunLength=m,P.directionalLength=x,P.pointLength=v,P.spotLength=w,P.rectAreaLength=u,P.hemiLength=_,P.numSunShadows=g,P.numDirectionalShadows=S,P.numPointShadows=b,P.numSpotShadows=p,P.numSpotMaps=M,n.version=Uv++)}function l(c,h){let d=0,f=0,m=0,g=0,y=0,x=0,v=h.matrixWorldInverse;for(let w=0,u=c.length;w<u;w++){let _=c[w];if(_.isSunLight){let S=n.sun[d];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(v),d++}else if(_.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),f++}else if(_.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(v),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(v),g++}else if(_.isRectAreaLight){let S=n.rectArea[y];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(v),a.identity(),r.copy(_.matrixWorld),r.premultiply(v),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let S=n.point[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(v),m++}else if(_.isHemisphereLight){let S=n.hemi[x];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(v),x++}}}return{setup:o,setupView:l,state:n}}function Qf(i){let e=new Ov(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function l(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Bv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Qf(i),e.set(s,[o])):r>=a.length?(o=new Qf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`,Gv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Vv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],ed=new At,ma=new z,vu=new z;function Hv(i,e,t){let n=new ys,s=new Me,r=new Me,a=new Pt,o=new Co,l=new Ro,c={},h=t.maxTextureSize,d={[si]:hn,[hn]:si,[Et]:Et},f=new at({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:zv,fragmentShader:kv}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new Ht;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Fe(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let v=this.type;this.render=function(b,p,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;this.type===Wh&&(Je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=aa);let C=i.getRenderTarget(),P=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),R=i.state;R.setBlending(bs),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let N=v!==this.type;N&&p.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=b.length;U<V;U++){let X=b[U],H=X.shadow;if(H===void 0){Je("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let j=H.getFrameExtents();s.multiply(j),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,H.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ur){if(X.isPointLight){Je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new rn(s.x,s.y,{format:ns,type:fn,minFilter:Bt,magFilter:Bt,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new Ii(s.x,s.y,In),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=di,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt}else X.isPointLight?(H.map=new Cs(s.x),H.map.depthTexture=new Wr(s.x,ri)):(H.map=new rn(s.x,s.y),H.map.depthTexture=new Ii(s.x,s.y,ri)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=di,this.type===aa?(H.map.depthTexture.compareFunction=q?iu:nu,H.map.depthTexture.minFilter=Bt,H.map.depthTexture.magFilter=Bt):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Vt,H.map.depthTexture.magFilter=Vt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,M);let Y=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let W=0;W<ee;W++){let ue=H.getCamera(W);if(X.isPointLight){let D=H.camera,ne=H.matrix,te=X.distance||D.far;te!==D.far&&(D.far=te,D.updateProjectionMatrix()),ma.setFromMatrixPosition(X.matrixWorld),D.position.copy(ma),vu.copy(D.position),vu.add(Gv[W]),D.up.copy(Vv[W]),D.lookAt(vu),D.updateMatrixWorld(),ne.makeTranslation(-ma.x,-ma.y,-ma.z),ed.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ed,D.coordinateSystem,D.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,W),i.clear();else{W===0&&(i.setRenderTarget(H.map),i.clear());let D=H.getViewport(W);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),R.viewport(a)}n=H.getFrustum(W),_(p,M,ue,X,Y,this.type)}H.isPointLightShadow!==!0&&this.type===ur&&w(H,M),H.needsUpdate=!1}v=this.type,x.needsUpdate=!1,i.setRenderTarget(C,P,I)};function w(b,p){let M=e.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new rn(s.x,s.y,{format:ns,type:fn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(p,null,M,f,y,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(p,null,M,m,y,null)}function u(b,p,M,C){let P=null,I=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)P=I;else if(P=M.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let R=P.uuid,N=p.uuid,U=c[R];U===void 0&&(U={},c[R]=U);let V=U[N];V===void 0&&(V=P.clone(),U[N]=V,p.addEventListener("dispose",S)),P=V}if(P.visible=p.visible,P.wireframe=p.wireframe,C===ur?P.side=p.shadowSide!==null?p.shadowSide:p.side:P.side=p.shadowSide!==null?p.shadowSide:d[p.side],P.alphaMap=p.alphaMap,P.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,P.map=p.map,P.clipShadows=p.clipShadows,P.clippingPlanes=p.clippingPlanes,P.clipIntersection=p.clipIntersection,P.displacementMap=p.displacementMap,P.displacementScale=p.displacementScale,P.displacementBias=p.displacementBias,P.wireframeLinewidth=p.wireframeLinewidth,P.linewidth=p.linewidth,M.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let R=i.properties.get(P);R.light=M}return P}function _(b,p,M,C,P,I){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===ur)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let U=e.update(b),V=b.material;if(Array.isArray(V)){let X=U.groups;for(let H=0,j=X.length;H<j;H++){let q=X[H],ee=V[q.materialIndex];if(ee&&ee.visible){let Y=u(b,ee,C,I);b.onBeforeShadow(i,b,p,M,U,Y,q),i.renderBufferDirect(M,null,U,Y,b,q),b.onAfterShadow(i,b,p,M,U,Y,q)}}}else if(V.visible){let X=u(b,V,C,I);b.onBeforeShadow(i,b,p,M,U,X,null),i.renderBufferDirect(M,null,U,X,b,null),b.onAfterShadow(i,b,p,M,U,X,null)}}let N=b.children;for(let U=0,V=N.length;U<V;U++)_(N[U],p,M,C,P,I)}function S(b){b.target.removeEventListener("dispose",S);for(let M in c){let C=c[M],P=b.target.uuid;P in C&&(C[P].dispose(),delete C[P])}}}function Wv(i,e){function t(){let F=!1,se=new Pt,pe=null,ve=new Pt(0,0,0,0);return{setMask:function(Ce){pe!==Ce&&!F&&(i.colorMask(Ce,Ce,Ce,Ce),pe=Ce)},setLocked:function(Ce){F=Ce},setClear:function(Ce,Re,je,me,ot){ot===!0&&(Ce*=me,Re*=me,je*=me),se.set(Ce,Re,je,me),ve.equals(se)===!1&&(i.clearColor(Ce,Re,je,me),ve.copy(se))},reset:function(){F=!1,pe=null,ve.set(-1,0,0,0)}}}function n(){let F=!1,se=!1,pe=null,ve=null,Ce=null;return{setReversed:function(Re){if(se!==Re){let je=e.get("EXT_clip_control");Re?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),se=Re;let me=Ce;Ce=null,this.setClear(me)}},getReversed:function(){return se},setTest:function(Re){Re?he(i.DEPTH_TEST):Ee(i.DEPTH_TEST)},setMask:function(Re){pe!==Re&&!F&&(i.depthMask(Re),pe=Re)},setFunc:function(Re){if(se&&(Re=Tf[Re]),ve!==Re){switch(Re){case io:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case ro:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case ao:i.depthFunc(i.EQUAL);break;case oo:i.depthFunc(i.GEQUAL);break;case lo:i.depthFunc(i.GREATER);break;case co:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=Re}},setLocked:function(Re){F=Re},setClear:function(Re){Ce!==Re&&(Ce=Re,se&&(Re=1-Re),i.clearDepth(Re))},reset:function(){F=!1,pe=null,ve=null,Ce=null,se=!1}}}function s(){let F=!1,se=null,pe=null,ve=null,Ce=null,Re=null,je=null,me=null,ot=null;return{setTest:function(qe){F||(qe?he(i.STENCIL_TEST):Ee(i.STENCIL_TEST))},setMask:function(qe){se!==qe&&!F&&(i.stencilMask(qe),se=qe)},setFunc:function(qe,Pe,lt){(pe!==qe||ve!==Pe||Ce!==lt)&&(i.stencilFunc(qe,Pe,lt),pe=qe,ve=Pe,Ce=lt)},setOp:function(qe,Pe,lt){(Re!==qe||je!==Pe||me!==lt)&&(i.stencilOp(qe,Pe,lt),Re=qe,je=Pe,me=lt)},setLocked:function(qe){F=qe},setClear:function(qe){ot!==qe&&(i.clearStencil(qe),ot=qe)},reset:function(){F=!1,se=null,pe=null,ve=null,Ce=null,Re=null,je=null,me=null,ot=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},d={},f={},m=new WeakMap,g=[],y=null,x=!1,v=null,w=null,u=null,_=null,S=null,b=null,p=null,M=new et(0,0,0),C=0,P=!1,I=null,R=null,N=null,U=null,V=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=j>=1):q.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=j>=2);let ee=null,Y={},W=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),D=new Pt().fromArray(W),ne=new Pt().fromArray(ue);function te(F,se,pe,ve){let Ce=new Uint8Array(4),Re=i.createTexture();i.bindTexture(F,Re),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<pe;je++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(se+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Re}let ce={};ce[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(js),ge(!1),Ge(Dc),he(i.CULL_FACE),oe(bs);function he(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ee(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function st(F,se){return F===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===se&&f[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),f[i.DRAW_FRAMEBUFFER]=se,f[i.READ_FRAMEBUFFER]=se,!0):f[F]===se?!1:(i.bindFramebuffer(F,se),f[F]=se,!0)}function Se(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),f[F]||null}function Xe(F,se){let pe=g,ve=!1;if(F){pe=m.get(se),pe===void 0&&(pe=[],m.set(se,pe));let Ce=F.textures;if(pe.length!==Ce.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,je=Ce.length;Re<je;Re++)pe[Re]=i.COLOR_ATTACHMENT0+Re;pe.length=Ce.length,ve=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,ve=!0);ve&&i.drawBuffers(pe)}function B(F){return y!==F?(i.useProgram(F),y=F,!0):!1}let K={[Ts]:i.FUNC_ADD,[Xh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};K[Zh]=i.MIN,K[Jh]=i.MAX;let ie={[$h]:i.ZERO,[Kh]:i.ONE,[jh]:i.SRC_COLOR,[Fc]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[Qh]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[sf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[af]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[lf]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function oe(F,se,pe,ve,Ce,Re,je,me,ot,qe){if(F===bs){x===!0&&(Ee(i.BLEND),x=!1);return}if(x===!1&&(he(i.BLEND),x=!0),F!==qh){if(F!==v||qe!==P){if((w!==Ts||S!==Ts)&&(i.blendEquation(i.FUNC_ADD),w=Ts,S=Ts),qe)switch(F){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ws:i.blendFunc(i.ONE,i.ONE);break;case Nc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ke("WebGLState: Invalid blending: ",F);break}else switch(F){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nc:Ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:Ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ke("WebGLState: Invalid blending: ",F);break}u=null,_=null,b=null,p=null,M.set(0,0,0),C=0,v=F,P=qe}return}Ce=Ce||se,Re=Re||pe,je=je||ve,(se!==w||Ce!==S)&&(i.blendEquationSeparate(K[se],K[Ce]),w=se,S=Ce),(pe!==u||ve!==_||Re!==b||je!==p)&&(i.blendFuncSeparate(ie[pe],ie[ve],ie[Re],ie[je]),u=pe,_=ve,b=Re,p=je),(me.equals(M)===!1||ot!==C)&&(i.blendColor(me.r,me.g,me.b,ot),M.copy(me),C=ot),v=F,P=!1}function xe(F,se){F.side===Et?Ee(i.CULL_FACE):he(i.CULL_FACE);let pe=F.side===hn;se&&(pe=!pe),ge(pe),F.blending===es&&F.transparent===!1?oe(bs):oe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let ve=F.stencilWrite;o.setTest(ve),ve&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Oe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Ge(F){F!==Vh?(he(i.CULL_FACE),F!==R&&(F===Dc?i.cullFace(i.BACK):F===Hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ee(i.CULL_FACE),R=F}function De(F){F!==N&&(H&&i.lineWidth(F),N=F)}function Oe(F,se,pe){F?(he(i.POLYGON_OFFSET_FILL),(U!==se||V!==pe)&&(U=se,V=pe,a.getReversed()&&(se=-se,pe=-pe),i.polygonOffset(se,pe))):Ee(i.POLYGON_OFFSET_FILL)}function Be(F){F?he(i.SCISSOR_TEST):Ee(i.SCISSOR_TEST)}function mt(F){F===void 0&&(F=i.TEXTURE0+X-1),ee!==F&&(i.activeTexture(F),ee=F)}function O(F,se,pe){pe===void 0&&(ee===null?pe=i.TEXTURE0+X-1:pe=ee);let ve=Y[pe];ve===void 0&&(ve={type:void 0,texture:void 0},Y[pe]=ve),(ve.type!==F||ve.texture!==se)&&(ee!==pe&&(i.activeTexture(pe),ee=pe),i.bindTexture(F,se||ce[F]),ve.type=F,ve.texture=se)}function Kt(){let F=Y[ee];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Ct(){try{i.compressedTexImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function _e(){try{i.texSubImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Wt(){try{i.texSubImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function $e(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function L(){try{i.texStorage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function T(){try{i.texStorage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function Z(){try{i.texImage2D(...arguments)}catch(F){Ke("WebGLState:",F)}}function de(){try{i.texImage3D(...arguments)}catch(F){Ke("WebGLState:",F)}}function le(F){return d[F]!==void 0?d[F]:i.getParameter(F)}function ye(F,se){d[F]!==se&&(i.pixelStorei(F,se),d[F]=se)}function we(F){D.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),D.copy(F))}function re(F){ne.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ne.copy(F))}function ae(F,se){let pe=c.get(se);pe===void 0&&(pe=new WeakMap,c.set(se,pe));let ve=pe.get(F);ve===void 0&&(ve=i.getUniformBlockIndex(se,F.name),i.uniformBlockBinding(se,ve,ve),pe.set(F,ve))}function be(F,se,pe){let Ce=c.get(se).get(F);l[Ce]!==pe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,pe),l[Ce]=pe)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},ee=null,Y={},f={},l={},m=new WeakMap,g=[],y=null,x=!1,v=null,w=null,u=null,_=null,S=null,b=null,p=null,M=new et(0,0,0),C=0,P=!1,I=null,R=null,N=null,U=null,V=null,D.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ee,bindFramebuffer:st,getBoundFramebuffer:Se,drawBuffers:Xe,useProgram:B,setBlending:oe,setMaterial:xe,setFlipSided:ge,setCullFace:Ge,setLineWidth:De,setPolygonOffset:Oe,setScissorTest:Be,activeTexture:mt,bindTexture:O,unbindTexture:Kt,compressedTexImage2D:dt,compressedTexImage3D:Ct,texImage2D:Z,texImage3D:de,pixelStorei:ye,getParameter:le,updateUBOMapping:ae,uniformBlockBinding:be,texStorage2D:L,texStorage3D:T,texSubImage2D:_e,texSubImage3D:Wt,compressedTexSubImage2D:$e,compressedTexSubImage3D:tt,scissor:we,viewport:re,reset:Ue}}function qv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Me,h=new WeakMap,d=new Set,f,m=new WeakMap,g=new Set,y=new FinalizationRegistry(L=>g.delete(L)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,T){return x?new OffscreenCanvas(L,T):er("canvas")}function w(L,T,Z){let de=1,le=tt(L);if((le.width>Z||le.height>Z)&&(de=Z/Math.max(le.width,le.height)),de<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let ye=Math.floor(de*le.width),we=Math.floor(de*le.height);f===void 0&&(f=v(ye,we));let re=T?v(ye,we):f;return re.width=ye,re.height=we,re.getContext("2d").drawImage(L,0,0,ye,we),Je("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+ye+"x"+we+")."),re}else return"data"in L&&Je("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),L;return L}function u(L){return L.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function _(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,T,Z,de,le,ye=!1){if(L!==null){if(i[L]!==void 0)return i[L];Je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let we;de&&(we=e.get("EXT_texture_norm16"),we||Je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=T;if(T===i.RED&&(Z===i.FLOAT&&(re=i.R32F),Z===i.HALF_FLOAT&&(re=i.R16F),Z===i.UNSIGNED_BYTE&&(re=i.R8),Z===i.UNSIGNED_SHORT&&we&&(re=we.R16_EXT),Z===i.SHORT&&we&&(re=we.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.R8UI),Z===i.UNSIGNED_SHORT&&(re=i.R16UI),Z===i.UNSIGNED_INT&&(re=i.R32UI),Z===i.BYTE&&(re=i.R8I),Z===i.SHORT&&(re=i.R16I),Z===i.INT&&(re=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(re=i.RG32F),Z===i.HALF_FLOAT&&(re=i.RG16F),Z===i.UNSIGNED_BYTE&&(re=i.RG8),Z===i.UNSIGNED_SHORT&&we&&(re=we.RG16_EXT),Z===i.SHORT&&we&&(re=we.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RG8UI),Z===i.UNSIGNED_SHORT&&(re=i.RG16UI),Z===i.UNSIGNED_INT&&(re=i.RG32UI),Z===i.BYTE&&(re=i.RG8I),Z===i.SHORT&&(re=i.RG16I),Z===i.INT&&(re=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGB16UI),Z===i.UNSIGNED_INT&&(re=i.RGB32UI),Z===i.BYTE&&(re=i.RGB8I),Z===i.SHORT&&(re=i.RGB16I),Z===i.INT&&(re=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),Z===i.UNSIGNED_INT&&(re=i.RGBA32UI),Z===i.BYTE&&(re=i.RGBA8I),Z===i.SHORT&&(re=i.RGBA16I),Z===i.INT&&(re=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_SHORT&&we&&(re=we.RGB16_EXT),Z===i.SHORT&&we&&(re=we.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(re=i.R11F_G11F_B10F)),T===i.RGBA){let ae=ye?Nr:xt.getTransfer(le);Z===i.FLOAT&&(re=i.RGBA32F),Z===i.HALF_FLOAT&&(re=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(re=ae===wt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&we&&(re=we.RGBA16_EXT),Z===i.SHORT&&we&&(re=we.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function p(L,T){let Z;return L?T===null||T===ri||T===As?Z=i.DEPTH24_STENCIL8:T===In?Z=i.DEPTH32F_STENCIL8:T===hr&&(Z=i.DEPTH24_STENCIL8,Je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ri||T===As?Z=i.DEPTH_COMPONENT24:T===In?Z=i.DEPTH_COMPONENT32F:T===hr&&(Z=i.DEPTH_COMPONENT16),Z}function M(L,T){return u(L)===!0||L.isFramebufferTexture&&L.minFilter!==Vt&&L.minFilter!==Bt?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function C(L){let T=new WeakRef(L);n.get(L).__ref=T,g.add(T),y.register(L,T,T)}function P(L){let T=n.get(L).__ref;T!==void 0&&(g.delete(T),y.unregister(T))}function I(L){N(L.target)}function R(L){U(L.target)}function N(L){L.removeEventListener("dispose",I),P(L),X(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function U(L){L.removeEventListener("dispose",R),P(L),j(L)}function V(){for(let L of g){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?U(T):N(T))}g.clear(),d.clear()}function X(L){let T=n.get(L);if(T.__webglInit===void 0)return;let Z=L.source,de=m.get(Z);if(de){let le=de[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&H(L),Object.keys(de).length===0&&m.delete(Z)}n.remove(L)}function H(L){let T=n.get(L);i.deleteTexture(T.__webglTexture);let Z=L.source,de=m.get(Z);delete de[T.__cacheKey],a.memory.textures--}function j(L){let T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&N(Z),L.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let ye=0;ye<T.__webglFramebuffer[le].length;ye++)i.deleteFramebuffer(T.__webglFramebuffer[le][ye]);else i.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)i.deleteFramebuffer(T.__webglFramebuffer[le]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let de=L.textures;for(let le=0,ye=de.length;le<ye;le++){let we=n.get(de[le]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),a.memory.textures--),n.remove(de[le])}n.remove(L)}let q=0;function ee(){q=0}function Y(){return q}function W(L){q=L}function ue(){let L=q;return L>=s.maxTextures&&Je("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,L}function D(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function ne(L,T){let Z=n.get(L);if(L.isVideoTexture&&Wt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let de=L.image;if(de===null)Je("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)Je("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(Z,L,T);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function te(L,T){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){oe(Z,L,T);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function ce(L,T){let Z=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){oe(Z,L,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function he(L,T){let Z=n.get(L);if(L.version>0&&Z.__version!==L.version){xe(Z,L,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}let Ee={[Qs]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},st={[Vt]:i.NEAREST,[Vo]:i.NEAREST_MIPMAP_NEAREST,[Yc]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[ff]:i.LINEAR_MIPMAP_NEAREST,[Xn]:i.LINEAR_MIPMAP_LINEAR},Se={[gf]:i.NEVER,[su]:i.ALWAYS,[xf]:i.LESS,[nu]:i.LEQUAL,[vf]:i.EQUAL,[iu]:i.GEQUAL,[_f]:i.GREATER,[yf]:i.NOTEQUAL};function Xe(L,T){let Z=T.magFilter,de=T.minFilter;if(T.type===In&&T.format!==di&&T.format!==gi&&e.has("OES_texture_float_linear")===!1&&((Z!==Vt||de!==Vt&&de!==Vo)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Vt,de=de!==Vt&&de!==Bt&&T.mipmaps.length>0?Vo:Vt),i.texParameteri(L,i.TEXTURE_WRAP_S,Ee[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ee[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ee[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,st[Z]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,st[de]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Se[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vt||T.minFilter!==Yc&&T.minFilter!==Xn||T.type===In&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function B(L,T){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",I),C(T));let de=T.source,le=m.get(de);le===void 0&&(le={},m.set(de,le));let ye=D(T);if(ye!==L.__cacheKey){le[ye]===void 0&&(le[ye]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),le[ye].usedTimes++;let we=le[L.__cacheKey];we!==void 0&&(le[L.__cacheKey].usedTimes--,we.usedTimes===0&&H(T)),L.__cacheKey=ye,L.__webglTexture=le[ye].texture}return Z}function K(L,T,Z){return Math.floor(Math.floor(L/Z)/T)}function ie(L,T,Z,de){let ye=L.updateRanges;if(ye.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,de,T.data);else{ye.sort((Ue,F)=>Ue.start-F.start);let we=0;for(let Ue=1;Ue<ye.length;Ue++){let F=ye[we],se=ye[Ue],pe=F.start+F.count,ve=K(se.start,T.width,4),Ce=K(F.start,T.width,4);se.start<=pe+1&&ve===Ce&&K(se.start+se.count-1,T.width,4)===ve?F.count=Math.max(F.count,se.start+se.count-F.start):(++we,ye[we]=se)}ye.length=we+1;let re=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),be=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Ue=0,F=ye.length;Ue<F;Ue++){let se=ye[Ue],pe=Math.floor(se.start/4),ve=Math.ceil(se.count/4),Ce=pe%T.width,Re=Math.floor(pe/T.width),je=ve,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Re,je,me,Z,de,T.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,re),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,be)}}function oe(L,T,Z){let de=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=i.TEXTURE_3D);let le=B(L,T),ye=T.source;t.bindTexture(de,L.__webglTexture,i.TEXTURE0+Z);let we=n.get(ye);if(ye.version!==we.__version||le===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let me=xt.getPrimaries(xt.workingColorSpace),ot=T.colorSpace===Di?null:xt.getPrimaries(T.colorSpace),qe=T.colorSpace===Di||me===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ae=w(T.image,!1,s.maxTextureSize);ae=$e(T,ae);let be=r.convert(T.format,T.colorSpace),Ue=r.convert(T.type),F=b(T.internalFormat,be,Ue,T.normalized,T.colorSpace,T.isVideoTexture);Xe(de,T);let se,pe=T.mipmaps,ve=T.isVideoTexture!==!0,Ce=we.__version===void 0||le===!0,Re=ye.dataReady,je=M(T,ae);if(T.isDepthTexture)F=p(T.format===gi,T.type),Ce&&(ve?t.texStorage2D(i.TEXTURE_2D,1,F,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,F,ae.width,ae.height,0,be,Ue,null));else if(T.isDataTexture)if(pe.length>0){ve&&Ce&&t.texStorage2D(i.TEXTURE_2D,je,F,pe[0].width,pe[0].height);for(let me=0,ot=pe.length;me<ot;me++)se=pe[me],ve?Re&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,be,Ue,se.data):t.texImage2D(i.TEXTURE_2D,me,F,se.width,se.height,0,be,Ue,se.data);T.generateMipmaps=!1}else ve?(Ce&&t.texStorage2D(i.TEXTURE_2D,je,F,ae.width,ae.height),Re&&ie(T,ae,be,Ue)):t.texImage2D(i.TEXTURE_2D,0,F,ae.width,ae.height,0,be,Ue,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ve&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,F,pe[0].width,pe[0].height,ae.depth);for(let me=0,ot=pe.length;me<ot;me++)if(se=pe[me],T.format!==Cn)if(be!==null)if(ve){if(Re)if(T.layerUpdates.size>0){let qe=hu(se.width,se.height,T.format,T.type);for(let Pe of T.layerUpdates){let lt=se.data.subarray(Pe*qe/se.data.BYTES_PER_ELEMENT,(Pe+1)*qe/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Pe,se.width,se.height,1,be,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ae.depth,be,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,F,se.width,se.height,ae.depth,0,se.data,0,0);else Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,ae.depth,be,Ue,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,F,se.width,se.height,ae.depth,0,be,Ue,se.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ve&&Ce&&t.texStorage2D(i.TEXTURE_2D,je,F,pe[0].width,pe[0].height);for(let me=0,ot=pe.length;me<ot;me++)se=pe[me],T.format!==Cn?be!==null?ve?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,be,se.data):t.compressedTexImage2D(i.TEXTURE_2D,me,F,se.width,se.height,0,se.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Re&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,be,Ue,se.data):t.texImage2D(i.TEXTURE_2D,me,F,se.width,se.height,0,be,Ue,se.data)}else if(T.isDataArrayTexture)if(ve){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,je,F,ae.width,ae.height,ae.depth),Re)if(T.layerUpdates.size>0){let me=hu(ae.width,ae.height,T.format,T.type);for(let ot of T.layerUpdates){let qe=ae.data.subarray(ot*me/ae.data.BYTES_PER_ELEMENT,(ot+1)*me/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ae.width,ae.height,1,be,Ue,qe)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,be,Ue,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ae.width,ae.height,ae.depth,0,be,Ue,ae.data);else if(T.isData3DTexture)ve?(Ce&&t.texStorage3D(i.TEXTURE_3D,je,F,ae.width,ae.height,ae.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,be,Ue,ae.data)):t.texImage3D(i.TEXTURE_3D,0,F,ae.width,ae.height,ae.depth,0,be,Ue,ae.data);else if(T.isFramebufferTexture){if(Ce)if(ve)t.texStorage2D(i.TEXTURE_2D,je,F,ae.width,ae.height);else{let me=ae.width,ot=ae.height;for(let qe=0;qe<je;qe++)t.texImage2D(i.TEXTURE_2D,qe,F,me,ot,0,be,Ue,null),me>>=1,ot>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==me){me.appendChild(ae),d.add(T),me.onpaint=lt=>{let jt=lt.changedElements;for(let Jn of d)jt.includes(Jn.image)&&(Jn.needsUpdate=!0)},me.requestPaint();return}let ot;try{ot=me.getElementImageDefaultSize(ae)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;me.requestPaint();return}let qe=Math.ceil(ot.width),Pe=Math.ceil(ot.height);if(qe===0||Pe===0)return;(Ce||L.__width!==qe||L.__height!==Pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,qe,Pe,0,i.RGBA,i.UNSIGNED_BYTE,null),L.__width=qe,L.__height=Pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ae,{width:qe,height:Pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(ve&&Ce){let me=tt(pe[0]);t.texStorage2D(i.TEXTURE_2D,je,F,me.width,me.height)}for(let me=0,ot=pe.length;me<ot;me++)se=pe[me],ve?Re&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,be,Ue,se):t.texImage2D(i.TEXTURE_2D,me,F,be,Ue,se);T.generateMipmaps=!1}else if(ve){if(Ce){let me=tt(ae);t.texStorage2D(i.TEXTURE_2D,je,F,me.width,me.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ue,ae)}else t.texImage2D(i.TEXTURE_2D,0,F,be,Ue,ae);u(T)&&T.mipmapsAutoUpdate===!0&&_(de),we.__version=ye.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function xe(L,T,Z){if(T.image.length!==6)return;let de=B(L,T),le=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Z);let ye=n.get(le);if(le.version!==ye.__version||de===!0){t.activeTexture(i.TEXTURE0+Z);let we=xt.getPrimaries(xt.workingColorSpace),re=T.colorSpace===Di?null:xt.getPrimaries(T.colorSpace),ae=T.colorSpace===Di||we===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let be=T.isCompressedTexture||T.image[0].isCompressedTexture,Ue=T.image[0]&&T.image[0].isDataTexture,F=[];for(let Pe=0;Pe<6;Pe++)!be&&!Ue?F[Pe]=w(T.image[Pe],!0,s.maxCubemapSize):F[Pe]=Ue?T.image[Pe].image:T.image[Pe],F[Pe]=$e(T,F[Pe]);let se=F[0],pe=r.convert(T.format,T.colorSpace),ve=r.convert(T.type),Ce=b(T.internalFormat,pe,ve,T.normalized,T.colorSpace),Re=T.isVideoTexture!==!0,je=ye.__version===void 0||de===!0,me=le.dataReady,ot=M(T,se);Xe(i.TEXTURE_CUBE_MAP,T);let qe;if(T.isDepthTexture){if(Ce=p(T.format===gi,T.type),je)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,se.width,se.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ce,se.width,se.height,0,pe,ve,null)}else if(be){Re&&je&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ce,se.width,se.height);for(let Pe=0;Pe<6;Pe++){qe=F[Pe].mipmaps;for(let lt=0;lt<qe.length;lt++){let jt=qe[lt];T.format!==Cn?pe!==null?Re?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,0,0,jt.width,jt.height,pe,jt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,Ce,jt.width,jt.height,0,jt.data):Je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,0,0,jt.width,jt.height,pe,ve,jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt,Ce,jt.width,jt.height,0,pe,ve,jt.data)}}}else{if(qe=T.mipmaps,Re&&je){qe.length>0&&ot++;let Pe=tt(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Ce,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(Ue){Re?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,F[Pe].width,F[Pe].height,pe,ve,F[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ce,F[Pe].width,F[Pe].height,0,pe,ve,F[Pe].data);for(let lt=0;lt<qe.length;lt++){let Jn=qe[lt].image[Pe].image;Re?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,0,0,Jn.width,Jn.height,pe,ve,Jn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,Ce,Jn.width,Jn.height,0,pe,ve,Jn.data)}}else{Re?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,pe,ve,F[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ce,pe,ve,F[Pe]);for(let lt=0;lt<qe.length;lt++){let jt=qe[lt];Re?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,0,0,pe,ve,jt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,lt+1,Ce,pe,ve,jt.image[Pe])}}}u(T)&&T.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),ye.__version=le.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ge(L,T,Z,de,le,ye){let we=r.convert(Z.format,Z.colorSpace),re=r.convert(Z.type),ae=b(Z.internalFormat,we,re,Z.normalized,Z.colorSpace),be=n.get(T),Ue=n.get(Z);if(Ue.__renderTarget=T,!be.__hasExternalTextures){let F=Math.max(1,T.width>>ye),se=Math.max(1,T.height>>ye);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,ye,ae,F,se,T.depth,0,we,re,null):t.texImage2D(le,ye,ae,F,se,0,we,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),_e(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,le,Ue.__webglTexture,0,Ct(T)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,le,Ue.__webglTexture,ye),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(L,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){let de=T.depthTexture,le=de&&de.isDepthTexture?de.type:null,ye=p(T.stencilBuffer,le),we=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(T),ye,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(T),ye,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ye,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,L)}else{let de=T.textures;for(let le=0;le<de.length;le++){let ye=de[le],we=r.convert(ye.format,ye.colorSpace),re=r.convert(ye.type),ae=b(ye.internalFormat,we,re,ye.normalized,ye.colorSpace);_e(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct(T),ae,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct(T),ae,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ae,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(L,T,Z){let de=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(T.depthTexture);le.__renderTarget=T;let ye=de?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||ye.width!==T.width||ye.height!==T.height)&&(ye.width=T.width,ye.height=T.height,T.depthTexture.needsUpdate=!0),de?he(T.depthTexture,0):ne(T.depthTexture,0);let we=le.__webglTexture,re=Ct(T),ae=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,be=T.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===di)_e(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ae,we,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,be,ae,we,0);else if(T.depthTexture.format===gi)_e(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,be,ae,we,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,be,ae,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(L){let T=n.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let de=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){let le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",le)};de.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=de}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let de=0;de<6;de++)De(T.__webglFramebuffer[de],L,de);else L.texture.mipmaps.length>0?De(T.__webglFramebuffer[0],L,0):De(T.__webglFramebuffer,L,0);else if(Z){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=i.createRenderbuffer(),Ge(T.__webglDepthbuffer[de],L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ye)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ge(T.__webglDepthbuffer,L,!1);else{let le=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(L,T,Z){let de=n.get(L);T!==void 0&&ge(de.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Oe(L)}function mt(L){let T=L.texture,Z=n.get(L),de=n.get(T);L.addEventListener("dispose",R),C(L);let le=L.textures,ye=L.isWebGLCubeRenderTarget===!0,we=le.length>1;if(we||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=T.version,a.memory.textures++),ye){Z.__webglFramebuffer=[];for(let re=0;re<6;re++)if(T.mipmaps.length>0){Z.__webglFramebuffer[re]=[];for(let ae=0;ae<T.mipmaps.length;ae++)Z.__webglFramebuffer[re][ae]=i.createFramebuffer()}else Z.__webglFramebuffer[re]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let re=0;re<T.mipmaps.length;re++)Z.__webglFramebuffer[re]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(we)for(let re=0,ae=le.length;re<ae;re++){let be=n.get(le[re]);be.__webglTexture===void 0&&(be.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&_e(L)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let re=0;re<le.length;re++){let ae=le[re];Z.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[re]);let be=r.convert(ae.format,ae.colorSpace),Ue=r.convert(ae.type),F=b(ae.internalFormat,be,Ue,ae.normalized,ae.colorSpace,L.isXRRenderTarget===!0),se=Ct(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,F,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,Z.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Ge(Z.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ye){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Xe(i.TEXTURE_CUBE_MAP,T);for(let re=0;re<6;re++)if(T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)ge(Z.__webglFramebuffer[re][ae],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,ae);else ge(Z.__webglFramebuffer[re],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);u(T)?_(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(we){for(let re=0,ae=le.length;re<ae;re++){let be=le[re],Ue=n.get(be),F=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Ue.__webglTexture),Xe(F,be),ge(Z.__webglFramebuffer,L,be,i.COLOR_ATTACHMENT0+re,F,0),u(be)&&_(F)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(re=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,de.__webglTexture),Xe(re,T),T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)ge(Z.__webglFramebuffer[ae],L,T,i.COLOR_ATTACHMENT0,re,ae);else ge(Z.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,re,0);u(T)?_(re):T.mipmaps.length>0&&i.texParameteri(re,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Oe(L)}function O(L){let T=L.textures;for(let Z=0,de=T.length;Z<de;Z++){let le=T[Z];if(u(le)&&le.mipmapsAutoUpdate===!0){let ye=S(L),we=n.get(le).__webglTexture;t.bindTexture(ye,we),_(ye),t.unbindTexture()}}}let Kt=[];function dt(L){if(L.samples>0){if(_e(L)===!1){let T=L.textures,Z=L.width,de=L.height,le=i.COLOR_BUFFER_BIT,ye=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(L),re=T.length>1;if(re)for(let be=0;be<T.length;be++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let be=0;be<T.length;be++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[be]);let Ue=n.get(T[be]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ue,0)}i.blitFramebuffer(0,0,Z,de,0,0,Z,de,le,i.NEAREST),l===!0&&(Kt.length=0,Kt.push(i.COLOR_ATTACHMENT0+be),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Kt.push(ye),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let be=0;be<T.length;be++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,we.__webglColorRenderbuffer[be]);let Ue=n.get(T[be]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,Ue,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ct(L){return Math.min(s.maxSamples,L.samples)}function _e(L){let T=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Wt(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function $e(L,T){let Z=L.colorSpace,de=L.format,le=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==xs&&Z!==Di&&(xt.getTransfer(Z)===wt?(de!==Cn||le!==En)&&Je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ke("WebGLTextures: Unsupported texture color space:",Z)),T}function tt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=ee,this.getTextureUnits=Y,this.setTextureUnits=W,this.setTexture2D=ne,this.setTexture2DArray=te,this.setTexture3D=ce,this.setTextureCube=he,this.rebindTextures=Be,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=_e,this.dispose=V}function Xv(i,e){function t(n,s=Di){let r,a=xt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===Wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zc)return i.BYTE;if(n===Jc)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===Ho)return i.INT;if(n===ri)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===jc)return i.ALPHA;if(n===Qc)return i.RGB;if(n===Cn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===eu)return i.RED;if(n===Xo)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===Yo)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===ca||n===ua||n===ha||n===fa)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Jo||n===$o||n===Ko||n===jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Jo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qo||n===el||n===tl||n===nl||n===il||n===da||n===sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qo||n===el)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nl)return r.COMPRESSED_R11_EAC;if(n===il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===da)return r.COMPRESSED_RG11_EAC;if(n===sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rl||n===al||n===ol||n===ll||n===cl||n===ul||n===hl||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===rl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===al)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ol)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ll)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ul)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===pl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ml)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===gl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vl)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_l||n===yl||n===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_l)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sl||n===bl||n===pa||n===wl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new at({vertexShader:Yv,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new $t(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,g=null,y=typeof XRWebGLBinding<"u",x=new Au,v={},w=t.getContextAttributes(),u=null,_=null,S=[],b=[],p=new Me,M=null,C=null,P=new _n;P.viewport=new Pt;let I=new _n;I.viewport=new Pt;let R=[P,I],N=new ko,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let ne=S[D];return ne===void 0&&(ne=new ir,S[D]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(D){let ne=S[D];return ne===void 0&&(ne=new ir,S[D]=ne),ne.getGripSpace()},this.getHand=function(D){let ne=S[D];return ne===void 0&&(ne=new ir,S[D]=ne),ne.getHandSpace()};function X(D){let ne=b.indexOf(D.inputSource);if(ne===-1)return;let te=S[ne];te!==void 0&&(te.update(D.inputSource,D.frame,c||a),te.dispatchEvent({type:D.type,data:D.inputSource}))}function H(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",j);for(let D=0;D<S.length;D++){let ne=b[D];ne!==null&&(b[D]=null,S[D].disconnect(ne))}U=null,V=null,x.reset();for(let D in v)delete v[D];if(e.setRenderTarget(u),m=null,f=null,d=null,s=null,_=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(p.width,p.height,!1),C!==null){let D=C.camera;D.fov=C.fov,D.zoom=C.zoom,D.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&Je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&Je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(u=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",H),s.addEventListener("inputsourceschange",j),w.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ce=null,he=null;w.depth&&(he=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=w.stencil?gi:di,ce=w.stencil?As:ri);let Ee={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Ee),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new rn(f.textureWidth,f.textureHeight,{format:Cn,type:En,depthTexture:new Ii(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let te={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new rn(m.framebufferWidth,m.framebufferHeight,{format:Cn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(D){for(let ne=0;ne<D.removed.length;ne++){let te=D.removed[ne],ce=b.indexOf(te);ce>=0&&(b[ce]=null,S[ce].disconnect(te))}for(let ne=0;ne<D.added.length;ne++){let te=D.added[ne],ce=b.indexOf(te);if(ce===-1){for(let Ee=0;Ee<S.length;Ee++)if(Ee>=b.length){b.push(te),ce=Ee;break}else if(b[Ee]===null){b[Ee]=te,ce=Ee;break}if(ce===-1)break}let he=S[ce];he&&he.connect(te)}}function q(D,ne){ne===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(ne.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let ne=D.near,te=D.far;x.texture!==null&&(x.depthNear>0&&(ne=x.depthNear),x.depthFar>0&&(te=x.depthFar)),N.near=I.near=P.near=ne,N.far=I.far=P.far=te,(U!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,V=N.far),N.layers.mask=D.layers.mask|6,P.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let ce=D.parent,he=N.cameras;q(N,ce);for(let Ee=0;Ee<he.length;Ee++)q(he[Ee],ce);N.projectionMatrix.copy(P.projectionMatrix),N.projectionMatrixInverse.copy(P.projectionMatrixInverse),C===null&&D.isPerspectiveCamera&&(C={camera:D,fov:D.fov,zoom:D.zoom}),ee(D,N,ce)};function ee(D,ne,te){te===null?D.matrix.copy(ne.matrixWorld):(D.matrix.copy(te.matrixWorld),D.matrix.invert(),D.matrix.multiply(ne.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(ne.projectionMatrix),D.projectionMatrixInverse.copy(ne.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=fo*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(D){l=D,f!==null&&(f.fixedFoveation=D),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=D)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(D){return v[D]};let Y=null;function W(D,ne){if(h=ne.getViewerPose(c||a),g=ne,h!==null){let te=h.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let ce=!1;te.length!==N.cameras.length&&(N.cameras.length=0,ce=!0);for(let Se=0;Se<te.length;Se++){let Xe=te[Se],B=null;if(m!==null)B=m.getViewport(Xe);else{let ie=d.getViewSubImage(f,Xe);B=ie.viewport,Se===0&&(e.setRenderTargetTextures(_,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(_))}let K=R[Se];K===void 0&&(K=new _n,K.layers.enable(Se),K.viewport=new Pt,R[Se]=K),K.matrix.fromArray(Xe.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Xe.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(B.x,B.y,B.width,B.height),Se===0&&(N.matrix.copy(K.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ce===!0&&N.cameras.push(K)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let Se=d.getDepthInformation(te[0]);Se&&Se.isValid&&Se.texture&&x.init(Se,s.renderState)}if(he&&he.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let Se=0;Se<te.length;Se++){let Xe=te[Se].camera;if(Xe){let B=v[Xe];B||(B=new qr,v[Xe]=B);let K=d.getCameraImage(Xe);B.sourceTexture=K}}}}for(let te=0;te<S.length;te++){let ce=b[te],he=S[te];ce!==null&&he!==void 0&&he.update(ce,ne,c||a)}Y&&Y(D,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),g=null}let ue=new td;ue.setAnimationLoop(W),this.setAnimationLoop=function(D){Y=D},this.dispose=function(){}}},Jv=new At,hd=new nt;hd.set(-1,0,0,0,1,0,0,0,1);function $v(i,e){function t(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function n(x,v){v.color.getRGB(x.fogColor.value,lu(i)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function s(x,v,w,u,_){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(x,v):v.isMeshLambertMaterial?(r(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(x,v),d(x,v)):v.isMeshPhongMaterial?(r(x,v),h(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(x,v),f(x,v),v.isMeshPhysicalMaterial&&m(x,v,_)):v.isMeshMatcapMaterial?(r(x,v),g(x,v)):v.isMeshDepthMaterial?r(x,v):v.isMeshDistanceMaterial?(r(x,v),y(x,v)):v.isMeshNormalMaterial?r(x,v):v.isLineBasicMaterial?(a(x,v),v.isLineDashedMaterial&&o(x,v)):v.isPointsMaterial?l(x,v,w,u):v.isSpriteMaterial?c(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,t(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===hn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,t(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===hn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,t(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,t(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);let w=e.get(v),u=w.envMap,_=w.envMapRotation;u&&(x.envMap.value=u,x.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(_)).transpose(),u.isCubeTexture&&u.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(hd),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,x.aoMapTransform))}function a(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform))}function o(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function l(x,v,w,u){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*w,x.scale.value=u*.5,v.map&&(x.map.value=v.map,t(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function c(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function h(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function d(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function f(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function m(x,v,w){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===hn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,v){v.matcap&&(x.matcap.value=v.matcap)}function y(x,v){let w=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kv(i,e,t,n){let s={},r={};function a(w,u){let _=u.program;n.uniformBlockBinding(w,_,s[w.id])}function o(w,u){let _=s[w.id];_===void 0&&(g(w),_=l(w),s[w.id]=_,w.addEventListener("dispose",x));let S=u.program;n.updateUBOMapping(w,S);let b=e.render.frame;r[w.id]!==b&&(c(w),r[w.id]=b)}function l(w){let u=i.createBuffer(),_=w.__size,S=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,u),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),u}function c(w){let u=s[w.id],_=w.uniforms,S=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,u);for(let b=0,p=_.length;b<p;b++){let M=_[b];if(Array.isArray(M))for(let C=0,P=M.length;C<P;C++)h(M[C],b,C,S);else h(M,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,u,_,S){if(f(w,u,_,S)===!0){let b=w.__offset,p=w.value;if(Array.isArray(p)){let M=0;for(let C=0;C<p.length;C++){let P=p[C],I=y(P,!0);d(P,w.__data,M),M+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,w.__data)}}function d(w,u,_){typeof w=="number"||typeof w=="boolean"?u[_]=w:w.isMatrix3?(u[_]=w.elements[0],u[_+1]=w.elements[1],u[_+2]=w.elements[2],u[_+3]=0,u[_+4]=w.elements[3],u[_+5]=w.elements[4],u[_+6]=w.elements[5],u[_+7]=0,u[_+8]=w.elements[6],u[_+9]=w.elements[7],u[_+10]=w.elements[8],u[_+11]=0):ArrayBuffer.isView(w)?u.set(w.subarray(0,u.length-_),_):w.toArray(u,_)}function f(w,u,_,S){let b=w.value,p=u+"_"+_;if(Array.isArray(b)){S[p]===void 0&&(S[p]=[]);let M=S[p],C=!1;for(let P=0;P<b.length;P++)m(b[P],M,P)===!0&&(C=!0);return C}return m(b,S,p)}function m(w,u,_){if(u[_]===void 0)return typeof w=="number"||typeof w=="boolean"?u[_]=w:ArrayBuffer.isView(w)?u[_]=w.slice():u[_]=w.clone(),!0;{let S=u[_];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return u[_]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(S.equals(w)===!1)return S.copy(w),!0}}return!1}function g(w){let u=w.uniforms,_=0,S=16;for(let p=0,M=u.length;p<M;p++){let C=Array.isArray(u[p])?u[p]:[u[p]];for(let P=0,I=C.length;P<I;P++){let R=C[P],N=Array.isArray(R.value)?R.value:[R.value],U=Array.isArray(u[p])||Array.isArray(R.value),V=_;for(let H=0,j=N.length;H<j;H++){let q=N[H],ee=y(q,U),Y=_%S,W=Y%ee.boundary,ue=Y+W;_+=W,ue!==0&&S-ue<ee.storage&&(_+=S-ue),H===0&&(V=_),_+=ee.storage}let X=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new X((_-V)/Float32Array.BYTES_PER_ELEMENT),R.__offset=V}}let b=_%S;return b>0&&(_+=S-b),w.__size=_,w.__cache={},this}function y(w,u){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=16,_.storage=48):w.isMatrix4?(_.boundary=16,_.storage=64):w.isTexture?Je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(_.boundary=16,_.storage=w.byteLength):Je("WebGLRenderer: Unsupported uniform value type.",w),u===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(w){let u=w.target;u.removeEventListener("dispose",x),i.deleteBuffer(s[u.id]),delete s[u.id],delete r[u.id]}function v(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:v}}var jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function Qv(){return xi===null&&(xi=new Zi(jv,16,16,ns,fn),xi.name="DFG_LUT",xi.minFilter=Bt,xi.magFilter=Bt,xi.wrapS=Vn,xi.wrapT=Vn,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Il=class{constructor(e={}){let{canvas:t=Sf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:m=En}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=m,x=new Set([Zo,Yo,Xo]),v=new Set([En,ri,hr,As,Wo,qo]),w=new Uint32Array(4),u=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,p=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,I=!1,R=null,N=null,U=null,V=null;this._outputColorSpace=un;let X=0,H=0,j=null,q=-1,ee=null,Y=new Pt,W=new Pt,ue=null,D=new et(0),ne=0,te=t.width,ce=t.height,he=1,Ee=null,st=null,Se=new Pt(0,0,te,ce),Xe=new Pt(0,0,te,ce),B=!1,K=new ys,ie=new xo,oe=!1,xe=!1,ge=new At,Ge=new z,De=new Pt,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function mt(){return j===null?he:1}let O=n;function Kt(E,k){return t.getContext(E,k)}let dt,Ct,_e,Wt,$e,tt,L,T,Z,de,le,ye,we,re,ae,be,Ue,F,se,pe,ve,Ce,Re;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),O===null){let k="webgl2";if(O=Kt(k,E),O===null)throw Kt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}je()}catch(E){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),Ke("WebGLRenderer: "+E.message),E}function je(){dt=new ux(O),dt.init(),ve=new Xv(O,dt),Ct=new Qg(O,dt,e,ve),_e=new Wv(O,dt),Ct.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),N=O.createFramebuffer(),U=O.createFramebuffer(),V=O.createFramebuffer(),Wt=new dx(O),$e=new Pv,tt=new qv(O,dt,_e,$e,Ct,ve,Wt),L=new cx(P),T=new fm(O),Ce=new Kg(O,T),Z=new hx(O,T,Wt,Ce),de=new mx(O,Z,T,Ce,Wt),F=new px(O,Ct,tt),ae=new ex($e),le=new Rv(P,L,dt,Ct,Ce,ae),ye=new $v(P,$e),we=new Lv,re=new Bv(dt),Ue=new $g(P,L,_e,de,g,l),be=new Hv(P,de,Ct),Re=new Kv(O,Wt,Ct,_e),se=new jg(O,dt,Wt),pe=new fx(O,dt,Wt),Wt.programs=le.programs,P.capabilities=Ct,P.extensions=dt,P.properties=$e,P.renderLists=we,P.shadowMap=be,P.state=_e,P.info=Wt}y!==En&&(C=new xx(y,t.width,t.height,o,s,r));let me=new Eu(P,O);this.xr=me,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(E){E===void 0||E===he||(he=E,this.setSize(te,ce,!1))},this.getSize=function(E){return E.set(te,ce)},this.setSize=function(E,k,Q=!0){if(me.isPresenting){Je("WebGLRenderer: Can't change size while VR device is presenting.");return}te=E,ce=k,t.width=Math.floor(E*he),t.height=Math.floor(k*he),Q===!0&&(t.style.width=E+"px",t.style.height=k+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(te*he,ce*he).floor()},this.setDrawingBufferSize=function(E,k,Q){te=E,ce=k,he=Q,t.width=Math.floor(E*Q),t.height=Math.floor(k*Q),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(y===En){Ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Y)},this.getViewport=function(E){return E.copy(Se)},this.setViewport=function(E,k,Q,J){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,k,Q,J),_e.viewport(Y.copy(Se).multiplyScalar(mt()).round())},this.getScissor=function(E){return E.copy(Xe)},this.setScissor=function(E,k,Q,J){E.isVector4?Xe.set(E.x,E.y,E.z,E.w):Xe.set(E,k,Q,J),_e.scissor(W.copy(Xe).multiplyScalar(mt()).round())},this.getScissorTest=function(){return B},this.setScissorTest=function(E){_e.setScissorTest(B=E)},this.setOpaqueSort=function(E){Ee=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,Q=!0){let J=0;if(E){let $=!1;if(j!==null){let Te=j.texture.format;$=x.has(Te)}if($){let Te=j.texture.type,ze=v.has(Te),Ae=Ue.getClearColor(),Le=Ue.getClearAlpha(),Ze=Ae.r,Qe=Ae.g,gt=Ae.b;ze?(w[0]=Ze,w[1]=Qe,w[2]=gt,w[3]=Le,O.clearBufferuiv(O.COLOR,0,w)):(u[0]=Ze,u[1]=Qe,u[2]=gt,u[3]=Le,O.clearBufferiv(O.COLOR,0,u))}else J|=O.COLOR_BUFFER_BIT}k&&(J|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(J|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&O.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),R=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),C!==null&&C.dispose(),Ue.dispose(),we.dispose(),re.dispose(),tt.dispose(),$e.dispose(),L.dispose(),de.dispose(),Z.dispose(),Ce.dispose(),Re.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",Ku),me.removeEventListener("sessionend",ju),ls.stop()};function ot(E){E.preventDefault(),ru("WebGLRenderer: Context Lost."),I=!0}function qe(){ru("WebGLRenderer: Context Restored."),I=!1;let E=Wt.autoReset,k=be.enabled,Q=be.autoUpdate,J=be.needsUpdate,$=be.type;je(),Wt.autoReset=E,be.enabled=k,be.autoUpdate=Q,be.needsUpdate=J,be.type=$}function Pe(E){Ke("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function lt(E){let k=E.target;k.removeEventListener("dispose",lt),jt(k)}function jt(E){Jn(E),$e.remove(E)}function Jn(E){let k=$e.get(E).programs;k!==void 0&&(k.forEach(function(Q){le.releaseProgram(Q)}),(E.isShaderMaterial||E.isNodeMaterial)&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,Q,J,$,Te){k===null&&(k=Oe);let ze=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ae=Yd(E,k,Q,J,$);_e.setMaterial(J,ze);let Le=Q.index,Ze=1;if(J.wireframe===!0){if(Le=Z.getWireframeAttribute(Q),Le===void 0)return;Ze=2}let Qe=Q.drawRange,gt=Q.attributes.position,Ve=Qe.start*Ze,pt=(Qe.start+Qe.count)*Ze;Te!==null&&(Ve=Math.max(Ve,Te.start*Ze),pt=Math.min(pt,(Te.start+Te.count)*Ze)),Le!==null?(Ve=Math.max(Ve,0),pt=Math.min(pt,Le.count)):gt!=null&&(Ve=Math.max(Ve,0),pt=Math.min(pt,gt.count));let qt=pt-Ve;if(qt<0||qt===1/0)return;Ce.setup($,J,Ae,Q,Le);let Dt,Rt=se;if(Le!==null&&(Dt=T.get(Le),Rt=pe,Rt.setIndex(Dt)),$.isMesh)J.wireframe===!0?(_e.setLineWidth(J.wireframeLinewidth*mt()),Rt.setMode(O.LINES)):Rt.setMode(O.TRIANGLES);else if($.isLine){let mn=J.linewidth;mn===void 0&&(mn=1),_e.setLineWidth(mn*mt()),$.isLineSegments?Rt.setMode(O.LINES):$.isLineLoop?Rt.setMode(O.LINE_LOOP):Rt.setMode(O.LINE_STRIP)}else $.isPoints?Rt.setMode(O.POINTS):$.isSprite&&Rt.setMode(O.TRIANGLES);if($.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Rt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let mn=$._multiDrawStarts,ke=$._multiDrawCounts,Tn=$._multiDrawCount,yt=Le?T.get(Le).bytesPerElement:1,cs=$e.get(J).currentProgram.getUniforms();for(let gn=0;gn<Tn;gn++)cs.setValue(O,"_gl_DrawID",gn),Rt.render(mn[gn]/yt,ke[gn])}else if($.isInstancedMesh)Rt.renderInstances(Ve,qt,$.count);else if(Q.isInstancedBufferGeometry){let mn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,ke=Math.min(Q.instanceCount,mn);Rt.renderInstances(Ve,qt,ke)}else Rt.render(Ve,qt)};function $u(E,k,Q,J){R!==null&&E.isNodeMaterial&&R.setObject(J,E),oe===!0&&ae.setState(E,Q,!1),E.transparent===!0&&E.side===Et&&E.forceSinglePass===!1?(E.side=hn,E.needsUpdate=!0,wr(E,k,J),E.side=si,E.needsUpdate=!0,wr(E,k,J),E.side=Et):wr(E,k,J)}this.compile=function(E,k,Q=null){Q===null&&(Q=E),R!==null&&R.renderStart(E,k,Q),b=re.get(Q),b.init(k),M.push(b),Q.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),E!==Q&&E.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(b.pushLight($),$.castShadow&&b.pushShadow($))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),xe=this.localClippingEnabled,oe=ae.init(this.clippingPlanes,xe),oe===!0&&ae.setGlobalState(this.clippingPlanes,k),R!==null&&be.render(b.state.shadowsArray,Q,k);let J=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Te=$.material;if(Te)if(Array.isArray(Te))for(let ze=0;ze<Te.length;ze++){let Ae=Te[ze];$u(Ae,Q,k,$),J.add(Ae)}else $u(Te,Q,k,$),J.add(Te)}),b=M.pop(),R!==null&&R.renderEnd(),J},this.compileAsync=function(E,k,Q=null){let J=this.compile(E,k,Q);return new Promise($=>{function Te(){if(J.forEach(function(ze){let Le=$e.get(ze).currentProgram;(Le===void 0||Le.isReady())&&J.delete(ze)}),J.size===0){$(E);return}setTimeout(Te,10)}dt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Zl=null;function qd(E){Zl&&Zl(E)}function Ku(){ls.stop()}function ju(){ls.start()}let ls=new td;ls.setAnimationLoop(qd),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(E){Zl=E,me.setAnimationLoop(E),E===null?ls.stop():ls.start()},me.addEventListener("sessionstart",Ku),me.addEventListener("sessionend",ju),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){Ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;R!==null&&R.renderStart(E,k);let Q=me.enabled===!0&&me.isPresenting===!0,J=C!==null&&(j===null||Q)&&C.begin(P,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(k),k=me.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,k,j),b=re.get(E,M.length),b.init(k),b.state.textureUnits=tt.getTextureUnits(),M.push(b),ge.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ie.setFromArrayCamera(k):K.setFromProjectionMatrix(ge,Hn,k.reversedDepth),xe=this.localClippingEnabled,oe=ae.init(this.clippingPlanes,xe),S=we.get(E,p.length),S.init(),p.push(S),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let ze=P.xr.getDepthSensingMesh();ze!==null&&Jl(ze,k,-1/0,P.sortObjects)}Jl(E,k,0,P.sortObjects),S.finish(),R!==null&&R.updateLights(b.state.lightsArray),P.sortObjects===!0&&S.sort(Ee,st),Be=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Be&&Ue.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),oe===!0&&ae.beginShadows();let $=b.state.shadowsArray;if(be.render($,E,k),oe===!0&&ae.endShadows(),(J&&C.hasRenderPass())===!1){let ze=S.opaque,Ae=S.transmissive;if(b.setupLights(),k.isArrayCamera){let Le=k.cameras;if(Ae.length>0)for(let Ze=0,Qe=Le.length;Ze<Qe;Ze++){let gt=Le[Ze];eh(ze,Ae,E,gt)}Be&&Ue.render(E);for(let Ze=0,Qe=Le.length;Ze<Qe;Ze++){let gt=Le[Ze];Qu(S,E,gt,gt.viewport)}}else Ae.length>0&&eh(ze,Ae,E,k),Be&&Ue.render(E),Qu(S,E,k)}j!==null&&H===0&&(tt.updateMultisampleRenderTarget(j),tt.updateRenderTargetMipmap(j)),J&&C.end(P),E.isScene===!0&&E.onAfterRender(P,E,k),Ce.resetDefaultState(),q=-1,ee=null,M.pop(),M.length>0?(b=M[M.length-1],tt.setTextureUnits(b.state.textureUnits),oe===!0&&ae.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?S=p[p.length-1]:S=null,R!==null&&R.renderEnd()};function Jl(E,k,Q,J){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let ze=k.isArrayCamera?ie:K;if(!E.frustumCulled||E.intersectsFrustum(ze)){J&&De.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ge);let Ae=de.update(E),Le=E.material;Le.visible&&S.push(E,Ae,Le,Q,De.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let ze=k.isArrayCamera?ie:K;if(!E.frustumCulled||E.intersectsFrustum(ze)){let Ae=de.update(E),Le=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),De.copy(E.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),De.copy(Ae.boundingSphere.center)),De.applyMatrix4(E.matrixWorld).applyMatrix4(ge)),Array.isArray(Le)){let Ze=Ae.groups;for(let Qe=0,gt=Ze.length;Qe<gt;Qe++){let Ve=Ze[Qe],pt=Le[Ve.materialIndex];pt&&pt.visible&&S.push(E,Ae,pt,Q,De.z,Ve,k)}}else Le.visible&&S.push(E,Ae,Le,Q,De.z,null,k)}}}let Te=E.children;for(let ze=0,Ae=Te.length;ze<Ae;ze++)Jl(Te[ze],k,Q,J)}function Qu(E,k,Q,J){let{opaque:$,transmissive:Te,transparent:ze}=E;b.setupLightsView(Q),oe===!0&&ae.setGlobalState(P.clippingPlanes,Q),J&&_e.viewport(Y.copy(J)),$.length>0&&ba($,k,Q),Te.length>0&&ba(Te,k,Q),ze.length>0&&ba(ze,k,Q),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function eh(E,k,Q,J){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let Ve=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new rn(1,1,{generateMipmaps:!0,type:Ve?fn:En,minFilter:Xn,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let Te=b.state.transmissionRenderTarget[J.id],ze=J.viewport||Y;Te.setSize(ze.z*P.transmissionResolutionScale,ze.w*P.transmissionResolutionScale);let Ae=P.getRenderTarget(),Le=P.getActiveCubeFace(),Ze=P.getActiveMipmapLevel();P.setRenderTarget(Te),P.getClearColor(D),ne=P.getClearAlpha(),ne<1&&P.setClearColor(16777215,.5),P.clear(),Be&&Ue.render(Q);let Qe=P.toneMapping;P.toneMapping=qn;let gt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),oe===!0&&ae.setGlobalState(P.clippingPlanes,J),ba(E,Q,J),tt.updateMultisampleRenderTarget(Te),tt.updateRenderTargetMipmap(Te),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let pt=0,qt=k.length;pt<qt;pt++){let Dt=k[pt],{object:Rt,geometry:mn,material:ke,group:Tn}=Dt;if(ke.side===Et&&Rt.layers.test(J.layers)){let yt=ke.side;ke.side=hn,ke.needsUpdate=!0,th(Rt,Q,J,mn,ke,Tn),ke.side=yt,ke.needsUpdate=!0,Ve=!0}}Ve===!0&&(tt.updateMultisampleRenderTarget(Te),tt.updateRenderTargetMipmap(Te))}P.setRenderTarget(Ae,Le,Ze),P.setClearColor(D,ne),gt!==void 0&&(J.viewport=gt),P.toneMapping=Qe}function ba(E,k,Q){let J=k.isScene===!0?k.overrideMaterial:null;for(let $=0,Te=E.length;$<Te;$++){let ze=E[$],{object:Ae,geometry:Le,group:Ze}=ze,Qe=ze.material;Qe.allowOverride===!0&&J!==null&&(Qe=J),Ae.layers.test(Q.layers)&&th(Ae,k,Q,Le,Qe,Ze)}}function th(E,k,Q,J,$,Te){R!==null&&$.isNodeMaterial&&R.setObject(E,$),E.onBeforeRender(P,k,Q,J,$,Te),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(P,k,Q,J,E,Te),$.transparent===!0&&$.side===Et&&$.forceSinglePass===!1?($.side=hn,$.needsUpdate=!0,P.renderBufferDirect(Q,k,J,$,E,Te),$.side=si,$.needsUpdate=!0,P.renderBufferDirect(Q,k,J,$,E,Te),$.side=Et):P.renderBufferDirect(Q,k,J,$,E,Te),E.onAfterRender(P,k,Q,J,$,Te)}function nh(E){let k=0;for(let Q of E)Q.texture!==null&&k++;return k}function wr(E,k,Q){k.isScene!==!0&&(k=Oe);let J=$e.get(E),$=b.state.lights,Te=b.state.shadowsArray,ze=$.state.version,Ae=le.getParameters(E,$.state,Te,k,Q,b.state.lightProbeGridArray),Le=le.getProgramCacheKey(Ae),Ze=J.programs;J.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,J.fog=k.fog;let Qe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;J.envMap=L.get(E.envMap||J.environment,Qe),J.envMapRotation=J.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ze===void 0&&(E.addEventListener("dispose",lt),Ze=new Map,J.programs=Ze,J.programVariants=new Map);let gt=Ze.get(Le);if(gt!==void 0){if(J.currentProgram===gt&&J.lightsStateVersion===ze)return sh(E,Ae),gt}else Ae.uniforms=le.getUniforms(E),R!==null&&E.isNodeMaterial&&R.build(E,Q,Ae),E.onBeforeCompile(Ae,P),gt=le.acquireProgram(Ae,Le),Ze.set(Le,gt),J.uniforms=Ae.uniforms;let Ve=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ae.uniform),sh(E,Ae),J.needsLights=Jd(E),J.lightsStateVersion=ze,J.needsLights&&(Ve.ambientLightColor.value=$.state.ambient,Ve.sunLights.value=$.state.sun,Ve.sunLightShadows.value=$.state.sunShadow,Ve.directionalLights.value=$.state.directional,Ve.directionalLightShadows.value=$.state.directionalShadow,Ve.spotLights.value=$.state.spot,Ve.spotLightShadows.value=$.state.spotShadow,Ve.rectAreaLights.value=$.state.rectArea,Ve.ltc_1.value=$.state.rectAreaLTC1,Ve.ltc_2.value=$.state.rectAreaLTC2,Ve.pointLights.value=$.state.point,Ve.pointLightShadows.value=$.state.pointShadow,Ve.hemisphereLights.value=$.state.hemi,Ve.sunShadowMatrix.value=$.state.sunShadowMatrix,Ve.sunShadowCascade.value=$.state.sunShadowCascade,Ve.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ve.spotLightMatrix.value=$.state.spotLightMatrix,Ve.spotLightMap.value=$.state.spotLightMap,Ve.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=nh(b.state.lightProbeGridArray),J.currentProgram=gt,J.uniformsList=null,gt}function Xd(E,k,Q,J,$){let Te=$e.get(E),ze=Te.currentProgram.id+","+J+","+$,Ae=Te.programVariants.get(ze);return Ae===void 0?(Ae=wr(E,k,Q),Te.programVariants.set(ze,Ae)):(Te.currentProgram=Ae,Te.uniformsList=null,Te.outputColorSpace=J,Te.toneMapping=$),Ae}function ih(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=dr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function sh(E,k){let Q=$e.get(E);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function Yd(E,k,Q,J,$){k.isScene!==!0&&(k=Oe),tt.resetTextureUnits();let Te=k.fog,ze=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?k.environment:null,Ae=j===null?P.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xt.workingColorSpace,Le=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,Ze=L.get(J.envMap||ze,Le),Qe=J.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,gt=!!Q.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ve=!!Q.morphAttributes.position,pt=!!Q.morphAttributes.normal,qt=!!Q.morphAttributes.color,Dt=qn;J.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Dt=P.toneMapping);let Rt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,mn=Rt!==void 0?Rt.length:0,ke=$e.get(J),Tn=b.state.lights;if(oe===!0&&(xe===!0||E!==ee)){let Ut=E===ee&&J.id===q;ae.setState(J,E,Ut)}let yt=!1,cs=!1;J.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Tn.state.version||$.isBatchedMesh&&ke.batching===!1||!$.isBatchedMesh&&ke.batching===!0||$.isBatchedMesh&&ke.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ke.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ke.instancing===!1||!$.isInstancedMesh&&ke.instancing===!0||$.isSkinnedMesh&&ke.skinning===!1||!$.isSkinnedMesh&&ke.skinning===!0||$.isInstancedMesh&&ke.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ke.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ke.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ke.instancingMorph===!1&&$.morphTexture!==null||ke.envMap!==Ze||J.fog===!0&&ke.fog!==Te||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ae.numPlanes||ke.numIntersection!==ae.numIntersection)||ke.vertexAlphas!==Qe||ke.vertexTangents!==gt||ke.morphTargets!==Ve||ke.morphNormals!==pt||ke.morphColors!==qt||ke.morphTargetsCount!==mn||ke.numLightProbeGrids!==nh(b.state.lightProbeGridArray)?yt=!0:(ke.outputColorSpace!==Ae||ke.toneMapping!==Dt)&&(cs=!0):(yt=!0,ke.__version=J.version);let gn=ke.currentProgram;(yt===!0||cs===!0)&&(gn=cs===!0?Xd(J,k,$,Ae,Dt):wr(J,k,$),R&&J.isNodeMaterial&&R.onUpdateProgram(J,gn,ke));let wa=!1,zi=!1,us=!1,_t=gn.getUniforms(),cn=ke.uniforms;if(_e.useProgram(gn.program)&&(wa=!0,zi=!0,us=!0),J.id!==q&&(q=J.id,zi=!0),wa||ee!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_t.setValue(O,"projectionMatrix",E.projectionMatrix),_t.setValue(O,"viewMatrix",E.matrixWorldInverse);let sn=_t.map.cameraPosition;sn!==void 0&&sn.setValue(O,Ge.setFromMatrixPosition(E.matrixWorld)),Ct.logarithmicDepthBuffer&&_t.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_t.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),ee!==E&&(ee=E,zi=!0,us=!0)}if(ke.needsLights&&(Tn.state.sunShadowMap.length>0&&_t.setValue(O,"sunShadowMap",Tn.state.sunShadowMap,tt),Tn.state.directionalShadowMap.length>0&&_t.setValue(O,"directionalShadowMap",Tn.state.directionalShadowMap,tt),Tn.state.spotShadowMap.length>0&&_t.setValue(O,"spotShadowMap",Tn.state.spotShadowMap,tt),Tn.state.pointShadowMap.length>0&&_t.setValue(O,"pointShadowMap",Tn.state.pointShadowMap,tt)),$.isSkinnedMesh){_t.setOptional(O,$,"bindMatrix"),_t.setOptional(O,$,"bindMatrixInverse");let Ut=$.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),_t.setValue(O,"boneTexture",Ut.boneTexture,tt))}$.isBatchedMesh&&(_t.setOptional(O,$,"batchingTexture"),_t.setValue(O,"batchingTexture",$._matricesTexture,tt),_t.setOptional(O,$,"batchingIdTexture"),_t.setValue(O,"batchingIdTexture",$._indirectTexture,tt),_t.setOptional(O,$,"batchingColorTexture"),$._colorsTexture!==null&&_t.setValue(O,"batchingColorTexture",$._colorsTexture,tt));let $n=Q.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&F.update($,Q,gn),(zi||ke.receiveShadow!==$.receiveShadow)&&(ke.receiveShadow=$.receiveShadow,_t.setValue(O,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&k.environment!==null&&(cn.envMapIntensity.value=k.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=Qv()),zi){if(_t.setValue(O,"toneMappingExposure",P.toneMappingExposure),ke.needsLights&&Zd(cn,us),Te&&J.fog===!0&&ye.refreshFogUniforms(cn,Te),ye.refreshMaterialUniforms(cn,J,he,ce,b.state.transmissionRenderTarget[E.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Ut=_,sn=0;for(let ci of b.state.lightProbeGridArray)ci.texture!==null&&(Ut.textures[sn]=ci.texture,Ut.min[sn]=ci.boundingBox.min,Ut.max[sn]=ci.boundingBox.max,Ut.resolution[sn]=ci.resolution,Ut.intensity[sn]=ci.intensity,sn++);for(let ci in Ut)Ut[ci].length=sn;cn.probesSH.value=Ut.textures,cn.probesMin.value=Ut.min,cn.probesMax.value=Ut.max,cn.probesResolution.value=Ut.resolution,cn.probesIntensity.value=Ut.intensity}dr.upload(O,ih(ke),cn,tt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(dr.upload(O,ih(ke),cn,tt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_t.setValue(O,"center",$.center),_t.setValue(O,"modelViewMatrix",$.modelViewMatrix),_t.setValue(O,"normalMatrix",$.normalMatrix),_t.setValue(O,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Ut=J.uniformsGroups;for(let sn=0,ci=Ut.length;sn<ci;sn++){let ah=Ut[sn];Re.update(ah,gn),Re.bind(ah,gn)}}return gn}function Zd(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Jd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,k,Q){let J=$e.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),$e.get(E.texture).__webglTexture=k,$e.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Q,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let Q=$e.get(E);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,Q=0){j=E,X=k,H=Q;let J=null,$=!1,Te=!1;if(E){let Ae=$e.get(E);if(Ae.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(O.FRAMEBUFFER,Ae.__webglFramebuffer),Y.copy(E.viewport),W.copy(E.scissor),ue=E.scissorTest,_e.viewport(Y),_e.scissor(W),_e.setScissorTest(ue),q=-1;return}else if(Ae.__webglFramebuffer===void 0)tt.setupRenderTarget(E);else if(Ae.__hasExternalTextures)tt.rebindTextures(E,$e.get(E.texture).__webglTexture,$e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qe=E.depthTexture;if(Ae.__boundDepthTexture!==Qe){if(Qe!==null&&$e.has(Qe)&&(E.width!==Qe.image.width||E.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(E)}}let Le=E.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Te=!0);let Ze=$e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ze[k])?J=Ze[k][Q]:J=Ze[k],$=!0):E.samples>0&&tt.useMultisampledRTT(E)===!1?J=$e.get(E).__webglMultisampledFramebuffer:Array.isArray(Ze)?J=Ze[Q]:J=Ze,Y.copy(E.viewport),W.copy(E.scissor),ue=E.scissorTest}else Y.copy(Se).multiplyScalar(he).round(),W.copy(Xe).multiplyScalar(he).round(),ue=B;if(Q!==0&&(J=N),_e.bindFramebuffer(O.FRAMEBUFFER,J)&&_e.drawBuffers(E,J),_e.viewport(Y),_e.scissor(W),_e.setScissorTest(ue),$){let Ae=$e.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ae.__webglTexture,Q)}else if(Te){let Ae=k;for(let Le=0;Le<E.textures.length;Le++){let Ze=$e.get(E.textures[Le]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Le,Ze.__webglTexture,Q,Ae)}}else if(E!==null&&Q!==0){let Ae=$e.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ae.__webglTexture,Q)}q=-1};function rh(E){let k=$e.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Ct.textureFormatReadable(E.format),k.__typeReadable=Ct.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,Q,J,$,Te,ze,Ae=0){if(!(E&&E.isWebGLRenderTarget)){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=$e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Le=Le[ze]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ze=_e.getBoundFramebuffer(O.READ_FRAMEBUFFER);_e.bindFramebuffer(O.READ_FRAMEBUFFER,Le);try{let Qe=E.textures[Ae],gt=Qe.format,Ve=Qe.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ae);let pt=rh(Qe);if(pt.__formatReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-J&&Q>=0&&Q<=E.height-$&&O.readPixels(k,Q,J,$,ve.convert(gt),ve.convert(Ve),Te)}finally{_e.bindFramebuffer(O.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(E,k,Q,J,$,Te,ze,Ae=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=$e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ze!==void 0&&(Le=Le[ze]),Array.isArray(Le)&&(Le=Le[0]),Le)if(k>=0&&k<=E.width-J&&Q>=0&&Q<=E.height-$){let Ze=_e.getBoundFramebuffer(O.READ_FRAMEBUFFER);_e.bindFramebuffer(O.READ_FRAMEBUFFER,Le);let Qe=E.textures[Ae],gt=Qe.format,Ve=Qe.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ae);let pt=rh(Qe);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,qt),O.bufferData(O.PIXEL_PACK_BUFFER,Te.byteLength,O.STREAM_READ),O.readPixels(k,Q,J,$,ve.convert(gt),ve.convert(Ve),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(O.READ_FRAMEBUFFER,Ze);let Dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await wf(O,Dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,qt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Te),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(qt),O.deleteSync(Dt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,Q=0){let J=Math.pow(2,-Q),$=Math.floor(E.image.width*J),Te=Math.floor(E.image.height*J),ze=k!==null?k.x:0,Ae=k!==null?k.y:0;tt.setTexture2D(E,0),_e.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Q,0,0,ze,Ae,$,Te),_e.unbindTexture()},this.copyTextureToTexture=function(E,k,Q=null,J=null,$=0,Te=0){let ze,Ae,Le,Ze,Qe,gt,Ve,pt,qt,Dt=E.isCompressedTexture?E.mipmaps[Te]:E.image;if(Q!==null)ze=Q.max.x-Q.min.x,Ae=Q.max.y-Q.min.y,Le=Q.isBox3?Q.max.z-Q.min.z:1,Ze=Q.min.x,Qe=Q.min.y,gt=Q.isBox3?Q.min.z:0;else{let _t=Math.pow(2,-$);ze=Math.floor(E.width*_t),Ae=Math.floor(E.height*_t),E.isDataArrayTexture?Le=Dt.depth:E.isData3DTexture?Le=Math.floor(Dt.depth*_t):Le=1,Ze=0,Qe=0,gt=0}J!==null?(Ve=J.x,pt=J.y,qt=J.z):(Ve=0,pt=0,qt=0);let Rt=ve.convert(k.format),mn=ve.convert(k.type),ke;k.isData3DTexture?(tt.setTexture3D(k,0),ke=O.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(tt.setTexture2DArray(k,0),ke=O.TEXTURE_2D_ARRAY):(tt.setTexture2D(k,0),ke=O.TEXTURE_2D),_e.activeTexture(O.TEXTURE0),_e.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(O.UNPACK_ALIGNMENT,k.unpackAlignment);let Tn=_e.getParameter(O.UNPACK_ROW_LENGTH),yt=_e.getParameter(O.UNPACK_IMAGE_HEIGHT),cs=_e.getParameter(O.UNPACK_SKIP_PIXELS),gn=_e.getParameter(O.UNPACK_SKIP_ROWS),wa=_e.getParameter(O.UNPACK_SKIP_IMAGES);_e.pixelStorei(O.UNPACK_ROW_LENGTH,Dt.width),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dt.height),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,Ze),_e.pixelStorei(O.UNPACK_SKIP_ROWS,Qe),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,gt);let zi=E.isDataArrayTexture||E.isData3DTexture,us=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let _t=$e.get(E),cn=$e.get(k),$n=$e.get(_t.__renderTarget),Ut=$e.get(cn.__renderTarget);_e.bindFramebuffer(O.READ_FRAMEBUFFER,$n.__webglFramebuffer),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let sn=0;sn<Le;sn++)zi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.get(E).__webglTexture,$,gt+sn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.get(k).__webglTexture,Te,qt+sn)),O.blitFramebuffer(Ze,Qe,Ze+ze,Qe+Ae,Ve,pt,Ve+ze,pt+Ae,O.DEPTH_BUFFER_BIT,O.NEAREST);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if($!==0||E.isRenderTargetTexture||$e.has(E)){let _t=$e.get(E),cn=$e.get(k);_e.bindFramebuffer(O.READ_FRAMEBUFFER,U),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,V);for(let $n=0;$n<Le;$n++)zi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_t.__webglTexture,$,gt+$n):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,_t.__webglTexture,$),us?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,cn.__webglTexture,Te,qt+$n):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,cn.__webglTexture,Te),$!==0?O.blitFramebuffer(Ze,Qe,Ze+ze,Qe+Ae,Ve,pt,Ve+ze,pt+Ae,O.COLOR_BUFFER_BIT,O.NEAREST):us?O.copyTexSubImage3D(ke,Te,Ve,pt,qt+$n,Ze,Qe,ze,Ae):O.copyTexSubImage2D(ke,Te,Ve,pt,Ze,Qe,ze,Ae);_e.bindFramebuffer(O.READ_FRAMEBUFFER,null),_e.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else us?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(ke,Te,Ve,pt,qt,ze,Ae,Le,Rt,mn,Dt.data):k.isCompressedArrayTexture?O.compressedTexSubImage3D(ke,Te,Ve,pt,qt,Dt.width,Dt.height,Le,Rt,Dt.data):O.texSubImage3D(ke,Te,Ve,pt,qt,ze,Ae,Le,Rt,mn,Dt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Te,Ve,pt,ze,Ae,Rt,mn,Dt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Te,Ve,pt,Dt.width,Dt.height,Rt,Dt.data):O.texSubImage2D(O.TEXTURE_2D,Te,Ve,pt,ze,Ae,Rt,mn,Dt);_e.pixelStorei(O.UNPACK_ROW_LENGTH,Tn),_e.pixelStorei(O.UNPACK_IMAGE_HEIGHT,yt),_e.pixelStorei(O.UNPACK_SKIP_PIXELS,cs),_e.pixelStorei(O.UNPACK_SKIP_ROWS,gn),_e.pixelStorei(O.UNPACK_SKIP_IMAGES,wa),Te===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&O.generateMipmap(ke),_e.unbindTexture()},this.initRenderTarget=function(E){$e.get(E).__webglFramebuffer===void 0&&tt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?tt.setTextureCube(E,0):E.isData3DTexture?tt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?tt.setTexture2DArray(E,0):tt.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){X=0,H=0,j=null,_e.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Cu=(i,e,t)=>new z(i,e,t),Ye={t:{value:0},camP:{value:Cu(0,0,0)},mir:{value:0},res:{value:new Me(1,1)},ref:{value:null},refOn:{value:0},fogC:{value:new et(.012,.014,.022)},fogK:{value:.006},dP:{value:Array.from({length:6},()=>Cu(0,-99,0))},dC:{value:Array.from({length:6},()=>Cu(0,0,0))},lmR:{value:8},tarj:{value:0},amb:{value:new et(.17,.21,.3)},suel:{value:new et(.1,.085,.08)},exc:{value:0},inf:{value:0}};async function Ul(i){let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);if(!("DecompressionStream"in self))throw Error("navegador antiguo");return await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var Rs="uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/330.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+3.6);}return s;}",Ps="uniform vec3 fogC;uniform float fogK;vec3 nie(vec3 c,float d){return mix(c,fogC,1.-exp(-d*fogK));}";function Fl(i){let e=new DataView(i),t=e.getUint32(0,!0);return{J:JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),b:4+t,buf:i}}var e_=ra.fromHalfFloat;function fd(i,e,t,n){let s=i.J[e],r=s.n,a=new Ht,o=(p,M)=>new p(i.buf.slice(i.b+M[0],i.b+M[0]+M[1]*p.BYTES_PER_ELEMENT)),l=o(Int16Array,s.p),c=o(Uint16Array,s.uv),h=o(Uint16Array,s.lm),d=o(Int8Array,s.nr),f=o(Uint8Array,s.col),m=o(Uint8Array,s.em),g=new Int16Array(r*16),y=new Float32Array(r*8),x=new Uint16Array(r*8),v=new Int8Array(r*16),w=new Uint8Array(r*16),u=new Float32Array(r*12),_=new Uint32Array(r*6);for(let p=0;p<r;p++){let M=Math.pow(2,m[3*r+p]-128)/255;for(let C=0;C<4;C++){let P=p*4+C;for(let I=0;I<3;I++)g[P*4+I]=l[I*r*4+P],v[P*4+I]=d[I*r+p],w[P*4+I]=f[I*r+p],u[P*3+I]=m[I*r+p]*M;for(let I=0;I<2;I++)y[P*2+I]=e_(c[I*r*4+P]),x[P*2+I]=h[I*r*4+P]}_.set([p*4,p*4+1,p*4+2,p*4,p*4+2,p*4+3],p*6)}a.setAttribute("position",new He(g,4)),a.setAttribute("normal",new He(v,4,!0)),a.setAttribute("uv",new He(y,2)),a.setAttribute("uvl",new He(x,2,!0)),a.setAttribute("col",new He(w,4,!0)),a.setAttribute("emi",new He(u,3)),a.setIndex(new He(_,1));let S=[];s.g.forEach(([p,M,C],P)=>{a.addGroup(M*6,C*6,P),S.push(t_(p,e,t,n))});let b=new Fe(a,S);return b.position.set(...s.c),b.scale.setScalar(s.s),b.frustumCulled=!1,b.updateMatrixWorld(),b.matrixAutoUpdate=!1,b}function t_(i,e,t,n){let s=["asfalto","acera","losa","albero"].includes(i)&&(e==="A"||e==="B"),r=["ladrillo","crema","revoco"].includes(i),a={coche:.9,cristal:1.3,ventanas:1.7,bajos:1.1,liso:.12}[i]||0,o={coche:"liso",cristal:"liso"}[i]||i,l=["ladrillo","crema","acera","asfalto","losa","albero","hormigon","revoco"].includes(i),c=i==="calca";return new at({name:i,glslVersion:vt,...c?{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}:{},uniforms:{...Ye,tC:{value:t[o]},tN:{value:l?t[o+"_n"]:null},tE:{value:t[o+"_e"]||t[o]},tL:{value:t["L"+e]},tR:{value:t.ruido},env:{value:n},bri:{value:a}},defines:{...s?{SUELO:1}:{},...i==="asfalto"?{ASF:1}:{},...i==="albero"?{ALB:1}:{},...r?{MURO:1}:{},...c?{CAL:1}:{},...a&&e!=="D"?{BRI:1}:{},...l?{NM:1}:{},...["ventanas","bajos"].includes(i)?{EMT:1}:{},...i==="rotulos"?{ROT:1}:{},...i==="mosaico"?{MOS:1}:{},...i==="cesped"?{CES:1}:{},...e==="D"?{EST:1}:{},...e==="C"?{TUN:1}:{}},vertexShader:"in vec2 uvl;in vec3 col,emi;out vec2 u,ul;out vec3 vc,ve,wp,wn;void main(){u=uv;ul=uvl;vc=col*1.4167;ve=emi;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;wn=normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec2 u,ul;in vec3 vc,ve,wp,wn;out vec4 o;uniform sampler2D tC,tN,tE,tL,tR,ref;uniform samplerCube env;uniform vec3 camP;uniform vec2 res;uniform float mir,refOn,bri,lmR,t;${Rs}${Ps}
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
  }`})}var n_={0:[0],1:[1,0],2:[2,6,10,2],3:[3],4:[4,7,4,8],5:[5,8,4,5]},i_=[1,1,.27,.45,.3,.85,.24,.3,.42,.62,.37,.3,.42],s_=[[1.09,.87,1.61],[1.34,1.13,1.6],[.87,.8,1.27]];function dd(i,e,t){let n=i.J.nb,s=i.J.fr,r=i.J.na,a=r+2,o=i.J.tipos,l=o.length,c=(Y,W)=>new Y(i.buf.slice(i.b+W[0],i.b+W[0]+W[1]*Y.BYTES_PER_ELEMENT)),h=c(Int16Array,i.J.q),d=s*n*8,f=new Float32Array(l*a*d);for(let Y=0;Y<l;Y++){let W=Y*a*d,ue=Y*r*d;for(let B=0;B<r*d;B++)f[W+B]=h[ue+B]/32767;let D=Y>=9&&Y<=11,ne=new z(D?-.572:-.633,D?.988:.977,D?.058:.1),te=new z(D?-.175:-.202,D?1.375:1.427,-.01),ce=new An,he=new An,Ee=new z,st=new z,Se=new z,Xe=(B,K,ie)=>{K.set(f[B],f[B+1],f[B+2],f[B+3]).normalize(),ie.set(f[B+4],f[B+5],f[B+6]).multiplyScalar(4)};for(let B=0;B<s;B++){let K=W+r*d+B*n*8,ie=W+3*d+B*n*8;for(let oe=0;oe<n*8;oe++)f[K+oe]=f[ie+oe];Xe(ie+144,ce,Se),Ee.copy(te).applyQuaternion(ce).add(Se),Xe(ie+160,ce,Se),st.copy(ne).applyQuaternion(ce).add(Se).sub(Ee).normalize(),he.setFromUnitVectors(st,Se.set(-.34,.4,.8).normalize());for(let oe=18;oe<24;oe++){let xe=ie+oe*8,ge=K+oe*8;Xe(xe,ce,Se),Se.sub(Ee).applyQuaternion(he).add(Ee).multiplyScalar(.25),ce.premultiply(he),f.set([ce.x,ce.y,ce.z,ce.w,Se.x,Se.y,Se.z],ge)}}for(let B=0;B<s;B++){let K=W+(r+1)*d+B*n*8,ie=W+2*d+B*n*8,oe=Math.sin(B/s*6.2832)*.26;for(let xe=0;xe<n*8;xe++)f[K+xe]=f[ie+xe];for(let xe of[-1,1]){let ge=xe<0?18:7;Xe(ie+ge*8,ce,Se),Ee.set(xe<0?te.x:-te.x,te.y,te.z).applyQuaternion(ce).add(Se),Xe(ie+(ge+2)*8,ce,Se),st.set(xe<0?ne.x:-ne.x,ne.y,ne.z).applyQuaternion(ce).add(Se).sub(Ee).normalize();let Ge=xe*.52;Se.set(Ge*Math.cos(oe)+.8*Math.sin(oe),.8*Math.cos(oe)-Ge*Math.sin(oe),.28).normalize(),he.setFromUnitVectors(st,Se);for(let De=ge;De<ge+6;De++){let Oe=ie+De*8,Be=K+De*8;Xe(Oe,ce,Se),Se.sub(Ee).applyQuaternion(he).add(Ee).multiplyScalar(.25),ce.premultiply(he),f.set([ce.x,ce.y,ce.z,ce.w,Se.x,Se.y,Se.z],Be)}}}}let m=new Zi(f,n*2,l*a*s,Cn,In);m.needsUpdate=!0;let g=Y=>new at({glslVersion:vt,uniforms:{...Ye,tb:{value:m},tG:{value:t.gente},tD:{value:t.dorsal},imp:{value:0}},defines:{NW:Y?2:4,CERCA:Y?0:1},vertexShader:`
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
    q/=W;q*=iA.w;if(mt>1.5){}if(mt>1.5&&iK.x<.5)q=vec3(0.,-50.,0.);float c=cos(iP.w),s=sin(iP.w);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);wp=R*q+iP.xyz;n=R*normalize(g+vec3(0.,1e-5,0.));rp=position;m=mt;u=tu;ca=iA.x;c1=iC1;c2=iC2;vl=iL;vk=iK;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`precision highp float;precision highp sampler2DArray;in vec3 n,wp,rp;in vec2 u;flat in float m,ca;flat in vec4 c1,c2,vk;in vec4 vl;out vec4 o;uniform vec3 camP,amb,suel;uniform float mir,imp;uniform sampler2D tD;uniform sampler2DArray tG;${Rs}${Ps}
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
    o=vec4(nie(c,length(camP-wp)),1.);}`}),y=[g(0),g(1)],x=[26,120],v=[],w=new Ot;o.forEach((Y,W)=>[0,1].forEach(ue=>{let D=Y.lod[ue],ne=new Xt,te=c(Int16Array,D.p),ce=c(Int8Array,D.n),he=c(Uint16Array,D.u),Ee=te.length/3,st=new Float32Array(te.length),Se=new Float32Array(te.length),Xe=new Float32Array(he.length);for(let ie=0;ie<te.length;ie++)st[ie]=te[ie]/1e4,Se[ie]=ce[ie]/127;for(let ie=0;ie<he.length;ie++)Xe[ie]=he[ie]/8192;ne.setAttribute("position",new He(st,3)),ne.setAttribute("normal",new He(Se,3)),ne.setAttribute("tu",new He(Xe,2)),ne.setAttribute("mt",new He(Float32Array.from(c(Uint8Array,D.m)),1)),ne.setAttribute("jo",new He(Float32Array.from(c(Uint8Array,D.j)),4)),ne.setAttribute("we",new He(c(Uint8Array,D.w),4,!0)),ne.setIndex(new He(c(Uint16Array,D.i),1));let B={};for(let ie of["iP","iA","iC1","iC2","iL","iK","iM"])B[ie]=new St(new Float32Array(x[ue]*4),4),B[ie].setUsage(Rn),ne.setAttribute(ie,B[ie]);ne.instanceCount=0;let K=new Fe(ne,y[ue]);K.frustumCulled=!1,w.add(K),v.push({M:K,g:ne,at:B,n:0,mx:x[ue],k:W,L:ue})}));let u=new Xt;u.setAttribute("position",new He(new Float32Array([-1,0,1,1,0,1,1,0,-1,-1,0,-1]),3)),u.setIndex([0,1,2,0,2,3]);let _=new St(new Float32Array(420*4),4);u.setAttribute("iP",_),u.instanceCount=0;let S=new St(new Float32Array(420*4),4);u.setAttribute("iD",S),S.setUsage(Rn);let b=new Fe(u,new at({glslVersion:vt,side:Et,uniforms:{mir:Ye.mir},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,vertexShader:"in vec4 iP,iD;out vec2 q;flat out float f;void main(){vec2 d=iD.xy,s=vec2(-d.y,d.x);q=vec2(position.x*.62,mix(-.62,1.95,position.z*.5+.5));f=iD.z;vec2 w=d*q.y+s*q.x;gl_Position=projectionMatrix*viewMatrix*vec4(iP.xyz+vec3(w.x,.012,w.y),1.);}",fragmentShader:"precision mediump float;in vec2 q;flat in float f;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;float c=length(q*vec2(1./.40,1./.34)),h=.66*pow(max(1.-c*.72,0.),1.15)+.30*(1.-smoothstep(.2,1.,c));float y=max(q.y,0.)/1.8,an=.17+.10*y;float l=(1.-smoothstep(an*.35,an*1.7,abs(q.x)))*smoothstep(-.12,.12,q.y)*(1.-smoothstep(.15,1.,y))*.62*f;o=vec4(.010,.008,.012,1.-(1.-min(h,.86))*(1.-l));}"}));b.frustumCulled=!1,b.renderOrder=2,w.add(b);let p=900,M=new Xt;M.setAttribute("position",new He(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)),M.setIndex([0,1,2,0,2,3]);let C={};for(let Y of["iP","iQ","iL"])C[Y]=new St(new Float32Array(p*4),4),C[Y].setUsage(Rn),M.setAttribute(Y,C[Y]);M.instanceCount=0;let P=new at({glslVersion:vt,uniforms:{...Ye,tC:{value:null}},vertexShader:"in vec4 iP,iQ,iL;out vec2 u;out vec3 lz,w;uniform vec3 camP;uniform float mir;void main(){vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w))),la=dot(vec2(v.y,-v.x),vec2(sin(iP.w),cos(iP.w)));vec2 q=position.xy;p.xz+=vec2(v.y,-v.x)*q.x;p.y+=q.y;float f=iQ.y;if(fr<0.)f+=1.;u=vec2((iQ.x+q.x/1.15+.5)/16.,(f+q.y/2.3)/8.);float I=iL.w;vec3 c=mix(vec3(1.,.74,.48),vec3(.92,.97,1.),step(9.,I));if(I>9.)I-=10.;lz=c*I*.62+vec3(.02,.025,.04);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in vec3 lz,w;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${Rs}${Ps}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 a=c.rgb/max(c.a,.01);o=vec4(nie(a*(lz+dyn(w,vec3(0.,.3,0.))),length(camP-w)),1.);}`}),I=new Fe(M,P);I.frustumCulled=!1,w.add(I);let R=o.map(Y=>Y.h);function N(Y,W,ue,D=75,ne=13,te=99,ce=9){let he=Math.hypot(ue.x,ue.z)||1,Ee=ue.x/he,st=ue.z/he;for(let B of v)B.n=0;let Se=0,Xe=0;for(let B of Y){if(B.ocu)continue;let K=B.x-W.x,ie=B.z-W.z,oe=Math.hypot(K,ie);if(oe>D&&!B.jug||oe<.55)continue;if(oe>2){let Oe=K*Ee+ie*st;if(Oe<-.4||Math.abs(K*st-ie*Ee)>Oe*ce+1.3)continue}if(oe>te&&!B.jug&&B.co!==void 0){if(Xe>=p)continue;let Oe=Xe++*4;C.iP.array.set([B.x,B.y+(B.a>3&&!B.mo?Math.abs(Math.sin(B.f*12.57))*.1:0),B.z,B.rr??B.r],Oe),C.iQ.array.set([B.co,(B.loc?B.mo:B.a<2)?(B.loc?B.pf:B.f)*2%1<.5?4:6:B.a>3?2:0,0,0],Oe),C.iL.array.set(B.l||(B.l=e(B.x,B.y,B.z)),Oe);continue}let xe=v[B.k*2+(oe<ne?0:1)];if(xe.n>=xe.mx&&(xe=v[B.k*2+1]),xe.n>=xe.mx)continue;let ge=xe.n++*4,Ge=xe.at,De=B.rr??B.r;Ge.iP.array.set([B.x,B.y,B.z,De],ge),Ge.iM.array.set(B.loc&&B.a>1&&B.mk>.01&&B.fila===void 0?[B.fw,B.pf,B.mk,0]:[0,0,0,0],ge);{B.va===void 0&&(B.va=B.anti||B.bfl?0:(B.f*97|0)%4,B.g=B.f,B.fp=B.f);let Oe=n_[B.a],Be=B.fila??(B.loc&&B.a<2?B.mo?B.fw:2:B.bfl&&B.a>3?12:B.a===0&&B.cor2?9:(B.ben||B.bd)&&B.a===5?5:Oe[B.va%Oe.length]),mt=((B.f-B.fp)%1+1)%1;B.fp=B.f;{let O=Ye.t.value;B.roA!==Be&&(B.roA!==void 0&&O-(B.tv||-9)<.2&&(B.kv=B.roA+Math.min(.999,B.gA||0),B.tc=O),B.roA=Be),B.tv=O,B.mx=B.tc===void 0?0:Math.max(0,1-(O-B.tc)/.42),B.mx=B.mx*B.mx*(3-2*B.mx)}B.g=(B.g+(B.loc&&B.a<2&&!B.mo?B.dt_*.2:mt*i_[Be]))%1,B.gA=B.fila!==void 0?B.f:B.loc&&B.mo&&B.a<2?B.pf:B.g,Ge.iA.array.set([B.k,Be,B.gA,B.e],ge)}if(Ge.iC1.array.set(B.c1,ge),Ge.iC2.array.set([B.c2[0],B.c2[1],B.c2[2],R[B.k]],ge),B.ro_[2]=B.kv||0,B.ro_[3]=B.mx,Ge.iK.array.set(B.ro_,ge),Ge.iL.array.set(B.l||(B.l=e(B.x,B.y,B.z)),ge),Se<420&&oe<46){let Oe=B.l,Be=Math.hypot(Oe[0],Oe[2])||1,mt=Math.min(1,Be/(Math.abs(Oe[1])*.6+Be+.01));S.array.set([-Oe[0]/Be,-Oe[2]/Be,Oe[3]>9?.25:mt*Math.min(1,Oe[3]*.9),0],Se*4),_.array.set([B.x,B.y,B.z,0],Se++*4)}}for(let B of v)if(B.eq&&(B.eq.geometry.instanceCount=B.n,B.eq.visible=B.n>0),B.g.instanceCount=B.n,B.M.visible=B.n>0,B.n)for(let K in B.at)B.at[K].clearUpdateRanges(),B.at[K].addUpdateRange(0,B.n*4),B.at[K].needsUpdate=!0;if(M.instanceCount=Xe,I.visible=Xe>0&&!!P.uniforms.tC.value,Xe)for(let B in C)C[B].clearUpdateRanges(),C[B].addUpdateRange(0,Xe*4),C[B].needsUpdate=!0;u.instanceCount=Se,b.visible=Se>0,_.needsUpdate=S.needsUpdate=!0}let U=20,V=new An,X=new z,H=new z,j=(Y,W,ue,D,ne)=>{let te=((Y*a+W)*s+ue)*n*8+(ne?9:U)*8;V.set(f[te],f[te+1],f[te+2],f[te+3]).normalize();let ce=Y>=9&&Y<=11;return D.set((ce?-.572:-.633)*(ne?-1:1),ce?.988:.977,ce?.058:.1).applyQuaternion(V),D.x+=f[te+4]*4,D.y+=f[te+5]*4,D.z+=f[te+6]*4,D};function q(Y,W,ue){if(Y.roA===void 0)return null;let D=(Y.gA%1+1)%1*s,ne=Math.floor(D)%s;j(Y.k,Y.roA,ne,X,ue).lerp(j(Y.k,Y.roA,(ne+1)%s,H,ue),D-Math.floor(D)),Y.mx>.004&&X.lerp(j(Y.k,Math.floor(Y.kv),Math.floor(Y.kv%1*s),H,ue),Y.mx);let te=Y.rr??Y.r,ce=Math.cos(te),he=Math.sin(te),Ee=Y.e;return W.set(Y.x+(ce*X.x+he*X.z)*Ee,Y.y+X.y*Ee,Y.z+(-he*X.x+ce*X.z)*Ee),W}function ee(Y,W){let ue=(D,ne)=>Math.atan2(Math.sin(ne-D),Math.cos(ne-D));for(let D of Y){if(D.dt_=W,D.fijo||D.gr||D.cap||D.fila!==void 0){D.loc=0;continue}if(D.ocu&&!D.mo){D.ax=void 0;continue}if(D.ax===void 0||Math.abs(D.x-D.ax)+Math.abs(D.z-D.az)>.9){D.ax=D.x,D.az=D.z,D.vx=D.vx||0,D.vz=D.vz||0,D.rr===void 0&&(D.rr=D.r),D.loc=1,D.pf=D.pf??D.f,D.mk=D.mk||0,D.fw=D.fw??0;continue}let ne=Math.min(1,W*7);D.vx+=((D.x-D.ax)/W-D.vx)*ne,D.vz+=((D.z-D.az)/W-D.vz)*ne,D.ax=D.x,D.az=D.z;let te=Math.hypot(D.vx,D.vz);D.mo=D.mo?te>.16:te>.34;let ce=D.k===12?2:D.k>=9&&D.k<=11?1:0;if(D.mo){let he=te>(D.fw===9?1.85:2.1)?9:te<(D.fw===1?.98:.86)?1:0;he!==D.fw&&(D.tw=(D.tw||0)+W)>.3?(D.fw=he,D.tw=0):he===D.fw&&(D.tw=0),D.pf=(D.pf+te*W/(s_[ce][D.fw===9?2:D.fw]*D.e))%1,D.rr+=ue(D.rr,Math.atan2(D.vx,D.vz))*Math.min(1,W*5)}else D.rr+=ue(D.rr,D.r)*Math.min(1,W*3.5);D.mk+=((D.mo?1:0)-D.mk)*Math.min(1,W*7)}}{let Y=[],W=[],ue=[],D=[],ne=[],te=(K,ie,oe,xe)=>{K.applyMatrix4(ie);let ge=Y.length/3,Ge=K.attributes.position,De=K.attributes.normal,Oe=K.index;for(let Be=0;Be<Ge.count;Be++)Y.push(Ge.getX(Be),Ge.getY(Be),Ge.getZ(Be)),W.push(De.getX(Be),De.getY(Be),De.getZ(Be)),ue.push(...oe),D.push(xe);for(let Be=0;Be<Oe.count;Be++)ne.push(ge+Oe.getX(Be))},ce=(K,ie,oe,xe=1,ge=1,Ge=1,De=0,Oe=0,Be=0)=>new At().compose(new z(K,ie,oe),new An().setFromEuler(new mi(De,Oe,Be)),new z(xe,ge,Ge)),he=[.012,.018,.045,1],Ee=[.016,.016,.019,1],st=[.05,.05,.056,1];te(new ii(1,20,12,0,6.2832,0,1.72),ce(-.016,1.705,.012,.146,.15,.172),he,5),te(new ii(1,20,6,0,3.1416,.72,.5),ce(-.016,1.735,.035,.156,.15,.172,-.35),[.1,.12,.14,1],5),te(new ta(1,.09,6,22,3.1416),ce(-.016,1.7,.012,.146,.146,.16,1.5708),st,5),te(new zt(1,1,1,18,1),ce(-.016,1.6,-.06,.105,.13,.085),Ee,5);for(let[K,ie,oe,xe]of[[1.39,.225,.18,.28],[1.13,.215,.182,.32]])te(new zt(1,1,1,20,1),ce(0,K,0,ie,xe,oe),K>1.3?he:Ee,K>1.3?3:2);te(new Wn(1,1,1),ce(0,1.43,.176,.22,.055,.03),[.62,.62,.62,1],3),te(new Wn(1,1,1),ce(0,1.43,-.178,.27,.07,.03),[.62,.62,.62,1],3);for(let K of[-1,1])te(new ii(1,12,8),ce(K*.235,1.415,-.01,.095,.085,.1),Ee,K<0?18:7),te(new ii(1,10,8),ce(K*.42,1.215,-.04,.065,.06,.065),st,K<0?19:8),te(new zt(.078,.062,.4,12,1,!1,-1.35,2.7),ce(K*.1,.32,.012,1,1,1),Ee,K<0?25:14);te(new zt(.62,.62,1.02,14,1,!0,-.42,.84),ce(.2,.6,-.2),[.55,.62,.68,.3],-1),te(new zt(.622,.622,.15,14,1,!0,-.4,.8),ce(.2,.83,-.2),[.015,.03,.1,.95],-1);for(let K of[.1,1.1])te(new zt(.622,.622,.03,14,1,!0,-.42,.84),ce(.2,K,-.2),[.04,.04,.045,1],-1);let Se=new Xt,Xe=[v[26],v[27]],B=K=>{let ie=new Xt;ie.setAttribute("position",new He(new Float32Array(Y),3)),ie.setAttribute("normal",new He(new Float32Array(W),3)),ie.setAttribute("col",new He(new Float32Array(ue),4)),ie.setAttribute("hu",new He(new Float32Array(D),1)),ie.setIndex(ne);for(let xe of["iP","iA","iL","iK"])ie.setAttribute(xe,K.at[xe]);ie.instanceCount=0;let oe=new Fe(ie,new at({glslVersion:vt,side:Et,transparent:!0,uniforms:{...Ye,tb:{value:m}},vertexShader:`in vec4 col,iP,iA,iL,iK;in float hu;uniform sampler2D tb;out vec3 n,w;out vec4 c,l;vec4 F(int c,float f){return texelFetch(tb,ivec2(c,int(f)),0);}vec3 giro(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}void main(){c=col;l=iL;float f=fract(iA.z)*${s}.,f0=floor(f),f1=mod(f0+1.,${s}.),k=f-f0,b=(iA.x*${a}.+iA.y)*${s}.;vec3 q=position,m=normal;if(hu>-.5){int h=int(hu+.5)*2;vec4 a0=F(h,b+f0),a1=F(h,b+f1);if(dot(a0,a1)<0.)a1=-a1;vec4 r=normalize(mix(a0,a1,k));q=giro(r,q)+mix(F(h+1,b+f0).xyz,F(h+1,b+f1).xyz,k)*4.;m=giro(r,m);}q*=iA.w;float C=cos(iP.w),s=sin(iP.w);mat3 R=mat3(C,0.,-s,0.,1.,0.,s,0.,C);w=R*q+iP.xyz;n=R*m;if(iK.y<8.5)w=vec3(0.,-90.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,fragmentShader:`precision highp float;in vec3 n,w;in vec4 c,l;out vec4 o;uniform vec3 camP,amb,suel;${Rs}${Ps}void main(){vec3 N=normalize(n),V=camP-w;float d=length(V);V/=d;if(dot(N,V)<0.)N=-N;float I=l.w>9.?l.w-10.:l.w;vec3 L=normalize(l.xyz+vec3(0.,.0001,0.)),lc=vec3(1.,.82,.60)*I;float k=max(dot(N,L)*.7+.3,0.);vec3 q=c.rgb*(lc*k*k*1.3+mix(suel,amb,N.y*.5+.5)+dyn(w,N));float F=pow(1.-max(dot(N,V),0.),4.);q+=(lc*.5+amb)*(F*.45+.03)+lc*pow(max(dot(N,normalize(L+V)),0.),50.)*.7+dyn(w,normalize(N+V))*.05;o=vec4(nie(q,d),min(1.,c.a+F*.4*step(c.a,.5)));}`}));oe.frustumCulled=!1,oe.renderOrder=3,w.add(oe),K.eq=oe};Xe.forEach(B)}return{andares:ee,mano:q,grupo:w,pinta:N,lotes:v,mats:y,alturas:R,lejanos:P,som:b,FM:I}}function pd(i){let e={type:fn,magFilter:Bt,minFilter:Bt,depthBuffer:!1},t,n=[],s=null,r=new ji(-1,1,1,-1,0,1),a=new Fe(new $t(2,2));a.frustumCulled=!1;let o=new Wi;o.add(a);let l="out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",c=(g,y,x)=>new at({glslVersion:vt,uniforms:y,vertexShader:l,fragmentShader:"precision highp float;in vec2 v;out vec4 o;"+g,depthTest:!1,depthWrite:!1,...x}),h=c("uniform sampler2D t;uniform vec2 px;uniform float um;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=min(texture(t,v+q*px).rgb,vec3(40.));}c*=.25;if(um>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(um*.5,um*2.,m);}o=vec4(c,1.);}",{t:{value:null},px:{value:new Me},um:{value:0}}),d=c("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture(t,v).rgb*4.;for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=texture(t,v+q*px).rgb*2.;c+=texture(t,v+(i<2?vec2(q.x,0.):vec2(0.,q.x))*px*2.).rgb;}o=vec4(c/16.,1.);}",{t:{value:null},px:{value:new Me}},{blending:ws,transparent:!0}),f=c(`uniform sampler2D t,b;uniform vec2 res;uniform float s,vi,ne,fl,dof;
   vec3 agx(vec3 c){c=max(c,0.);const mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);const mat3 I=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);const mat3 R=mat3(vec3(.6274,.0691,.0164),vec3(.3293,.9195,.0880),vec3(.0433,.0113,.8956));const mat3 Q=mat3(vec3(1.6605,-.1246,-.0182),vec3(-.5876,1.1329,-.1006),vec3(-.0728,-.0083,1.1187));c=A*(R*c);c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.28));c=mix(vec3(l),c,1.28);c=I*c;c=pow(max(vec3(0.),c),vec3(2.2));return clamp(Q*c,0.,1.);}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   void main(){vec2 d=v-.5;float r=dot(d,d);vec2 ca=d*r*.0035;vec3 c=vec3(texture(t,v+ca).r,texture(t,v).g,texture(t,v-ca).b);vec3 g=texture(b,v).rgb;if(dof>0.){c=mix(c,g*1.6,dof);}c+=g*.07;c*=1.-vi*smoothstep(.10,.62,r);c=agx(c*EXPO);float l=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(0.),ne);c=mix(c,vec3(1.),fl);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*res+fract(s)*91.)-.5)*.014;o=vec4(c,1.);}`.replace("c=agx(c*EXPO)","c=agx(c*ex)").replace("uniform float s,","uniform float ex,s,"),{t:{value:null},b:{value:null},ex:{value:1},s:{value:0},res:{value:new Me},vi:{value:.75},ne:{value:1},fl:{value:0},dof:{value:0}}),m=(g,y)=>{a.material=g,i.setRenderTarget(y),i.render(o,r)};return{fi:f.uniforms,tam(g,y,x){t&&t.dispose(),n.forEach(u=>u.dispose()),t=new rn(g,y,{...e,depthBuffer:!0,samples:x}),n=[];let v=g,w=y;for(let u=0;u<5;u++)v=Math.max(2,v>>1),w=Math.max(2,w>>1),n.push(new rn(v,w,e));f.uniforms.res.value.set(g,y)},get S(){return t},fin(g,y=null){let x=i.autoClear;i.autoClear=!1;let v=t;n.forEach((w,u)=>{h.uniforms.t.value=v.texture,h.uniforms.px.value.set(.5/v.width,.5/v.height),h.uniforms.um.value=u?0:g,m(h,w),v=w});for(let w=n.length-1;w>0;w--)d.uniforms.t.value=n[w].texture,d.uniforms.px.value.set(1/n[w].width,1/n[w].height),m(d,n[w-1]);f.uniforms.t.value=t.texture,f.uniforms.b.value=n[0].texture,m(f,y),i.autoClear=x}}}function md(i,e,t,n){let s=new Ot,r=(g,y)=>new g(i.buf.slice(i.b+y[0],i.b+y[0]+y[1]*g.BYTES_PER_ELEMENT)),a=[],o=g=>`in vec4 iP,iL;in vec2 iR;${g?"in vec2 ha;":""}out vec2 u;out vec3 w,n;out vec4 l;out float ao,br;uniform float t;void main(){u=uv;l=iL;float c=cos(iR.x),s=sin(iR.x);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);vec3 p=position;float h=max(p.y-2.,0.);float v=t*.9+iP.x*.35+iP.z*.21;p.xz+=vec2(sin(v),cos(v*.83))*h*h*.0011;${g?"float q=t*2.3+position.x*2.1+position.z*1.7+iP.x;p+=vec3(sin(q),sin(q*1.31+1.),cos(q*.87))*.018*(.6+.4*sin(t*.37+iP.z));ao=ha.x*1.275;br=ha.y*1.275;":"ao=mix(1.,.62,smoothstep(2.4,5.5,position.y));br=1.;"}n=R*normal;w=R*(p*iP.w)+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,l="vec3 cie(vec3 N){float a=dot(N,vec3(.70,.16,-.62));vec3 c=mix(vec3(.085,.085,.10),vec3(.21,.235,.31),N.y*.5+.5);return c+vec3(.30,.19,.13)*pow(max(a,0.),2.);}",c=new at({glslVersion:vt,side:Et,alphaToCoverage:!0,uniforms:{...Ye,tC:{value:t.hojas}},vertexShader:o(1),fragmentShader:`precision highp float;in vec2 u;in vec3 w,n;in vec4 l;in float ao,br;out vec4 o;uniform sampler2D tC;uniform vec3 camP;uniform float mir;${Rs}${Ps}${l}
   void main(){vec2 dx=dFdx(u*2048.),dy=dFdy(u*2048.);float lod=.5*log2(max(max(dot(dx,dx),dot(dy,dy)),1.));vec4 t=texture(tC,u,-.35);float a=t.a*(1.+max(lod-.5,0.)*.24);a=clamp((a-.42)/max(fwidth(a),.0001)+.5,0.,1.);if(a<.06)discard;
   vec3 N=normalize(n),V=camP-w;float d=length(V);V/=d;vec3 Ld=normalize(l.xyz+vec3(0.,.001,0.));vec3 al=t.rgb*br*.92;al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,.70)*vec3(1.,.97,.92);float k=max(dot(N,Ld)*.62+.38,0.);
   // luz que atraviesa la hoja: a contraluz del cielo encendido y de la farola
   float con=pow(max(dot(-V,normalize(vec3(.74,.10,-.66))),0.),3.)*.9+pow(max(dot(-V,Ld),0.),2.)*l.w*.10;
   vec3 c=al*(vec3(1.,.76,.50)*l.w*k*k*.56*mix(.22,1.,ao)+cie(N)*ao*1.75+dyn(w,N)*mix(.35,1.,ao))+al*al*vec3(1.5,1.7,.7)*con*ao*.30;
   o=vec4(nie(c,d),mir>.5?1.:a);}`}),h=g=>new at({glslVersion:vt,uniforms:{...Ye,tC:{value:t[g==="pl"?"corteza_pl":"corteza_ja"]}},vertexShader:o(0),fragmentShader:`precision highp float;in vec2 u;in vec3 w,n;in vec4 l;in float ao,br;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${Rs}${Ps}${l}void main(){vec3 N=normalize(n);vec3 a=texture(tC,u).rgb;vec3 Ld=normalize(l.xyz+vec3(0.,.001,0.));float k=max(dot(N,Ld)*.8+.2,0.),d=length(camP-w);vec3 c=a*(vec3(1.,.76,.50)*l.w*k*.60+cie(N)*ao*1.35+dyn(w,N));o=vec4(nie(c,d),1.);}`}),d={pl:h("pl"),ja:h("ja"),na:h("na")};i.J.forEach((g,y)=>{let x=e.filter(S=>S[4]===y);if(!x.length)return;let v=x.length,w=new Float32Array(v*4),u=new Float32Array(v*2),_=new Float32Array(v*4);g.lod.forEach((S,b)=>{let p=(M,C,P)=>{let I=r(M,C),R=new Float32Array(I.length);for(let N=0;N<I.length;N++)R[N]=I[N]/P;return R};for(let M of[0,1]){let C=new Xt;if(C.setAttribute("position",new He(p(Int16Array,M?S.hp:S.p,2e3),3)),C.setAttribute("normal",new He(p(Int8Array,M?S.hn:S.n,127),3)),C.setAttribute("uv",new He(M?p(Uint16Array,S.hu,65535):p(Int16Array,S.u,4096),2)),M){C.setAttribute("ha",new He(p(Uint8Array,S.ha,255),2));let R=C.attributes.position.count/4,N=new Uint16Array(R*6);for(let U=0;U<R;U++)N.set([U*4,U*4+1,U*4+2,U*4,U*4+2,U*4+3],U*6);C.setIndex(new He(N,1))}else C.setIndex(new He(r(Uint16Array,S.i),1));let P={iP:new St(new Float32Array(v*4),4),iL:new St(new Float32Array(v*4),4),iR:new St(new Float32Array(v*2),2)};for(let R in P)P[R].setUsage(Rn),C.setAttribute(R,P[R]);C.instanceCount=0;let I=new Fe(C,M?c:d[g.e]);I.frustumCulled=!1,s.add(I),a.push({X:I,g:C,at:P,lo:b,M:x})}})});for(let g of e){let y=g[4]>4?2.6:5.2,x=n(g[0],g[1]+y*g[3]-1.3,g[2],1);g.l=x,g.c=0}let f=1e9,m=1e9;return{G:s,L:e,pon(g,y,x,v,w,u=9){let _=Math.round(Math.atan2(x,v)*14)+u*1e3;if(!(!w&&Math.hypot(g-f,y-m)<.5&&s.userData.a===_)){f=g,m=y,s.userData.a=_;{let S=Math.hypot(x,v)||1;x/=S,v/=S}for(let S of e){let b=S[0]-g,p=S[2]-y,M=Math.hypot(b,p);S.c=M>26?1:M<23?0:S.c;{let C=b*x+p*v;S.v=M<7||C>-3&&Math.abs(b*v-p*x)<Math.max(C,0)*(u+.06)+5.5}}for(let S of a){let b=0;for(let p of S.M)p.v&&p.c===S.lo&&(S.at.iP.array.set([p[0],p[1],p[2],p[3]],b*4),S.at.iL.array.set(p.l,b*4),S.at.iR.array.set([p[5],0],b*2),b++);if(S.g.instanceCount=b,S.X.visible=b>0,b)for(let p in S.at)S.at[p].needsUpdate=!0}}}}}function gd(){let i=window.CYCAudio,e=self.OfflineAudioContext||self.webkitOfflineAudioContext,t="?v=6",n,s,r,a=!1,o={},l={},c={},h=!1;function d(){if(a||(i.enter(),!i.wake()))return;n=i.ac,s=n.createGain(),s.gain.value=.95;let p=n.createDynamicsCompressor();p.threshold.value=-12,p.ratio.value=5,s.connect(p),p.connect(i.out),a=!0,r=n.createGain(),r.gain.value=0;for(let[M,C]of[[.17,.34],[.31,.24],[.52,.15]]){let P=n.createDelay(1),I=n.createGain(),R=n.createBiquadFilter();P.delayTime.value=M,I.gain.value=C,R.type="lowpass",R.frequency.value=2200,r.connect(P),P.connect(R),R.connect(I),I.connect(s)}}function f(p,M=.8,{t:C=0,pan:P=0,rate:I=1,corte:R=0,eco:N=0}={}){if(!a||!l[p]||M<.004)return 0;let U=n.createBufferSource(),V=n.createGain();U.buffer=l[p],U.playbackRate.value=I,V.gain.value=M;let X=U;if(R){let H=n.createBiquadFilter();H.type="lowpass",H.frequency.value=R,X.connect(H),X=H}if(P&&n.createStereoPanner){let H=n.createStereoPanner();H.pan.value=Math.max(-1,Math.min(1,P)),X.connect(H),X=H}return X.connect(V),V.connect(s),N&&V.connect(r),U.start(C||n.currentTime),U.buffer.duration/I}function m(p,M,C,P,I,R="sine"){let N=n.createOscillator(),U=n.createGain();N.type=R,N.frequency.setValueAtTime(M,p),N.frequency.exponentialRampToValueAtTime(C,p+P),U.gain.setValueAtTime(1e-4,p),U.gain.exponentialRampToValueAtTime(I,p+.004),U.gain.exponentialRampToValueAtTime(1e-4,p+P),N.connect(U),U.connect(s),N.start(p),N.stop(p+P+.03)}let g=.52,y=[[[0,1,1],[1,1,1],[2,1,1],[2.5,1,1],[3,1,1],[4,0,1],[4.5,0,1],[5,0,1],[5.5,0,1],[6.5,1,1],[7,1,1]],[[0,1,0],[1,1,1],[2,1,0],[3,1,1],[4,1,0],[5,1,1],[6,1,0],[6.5,1,0],[7,1,1]]],x=0,v=0,w=0,u=0,_=16e3,S=0,b=[];return{ini:d,toca:f,yt:!1,get on(){return a},get listo(){return!!c.gente},get tiene(){return h},async trae(p){try{let M=await(await fetch(p+"lista.json"+t)).json();h=!!(M.cantico_calle&&M.cantico_grada),await Promise.all(Object.entries(M).map(async([C,P])=>{let I=await fetch(p+P+t);if(!I.ok)return;let R=await I.arrayBuffer();if(e)try{l[C]=await new e(1,1,44100).decodeAudioData(R.slice(0));return}catch{}o[C]=R}))}catch{}},async prepara(){if(a){await Promise.all(Object.keys(o).map(async p=>{try{l[p]=await n.decodeAudioData(o[p])}catch{}})),o={};for(let p of["gente","grada","cantico_calle","cantico_grada"])if(l[p]){let M=n.createBufferSource(),C=n.createBiquadFilter(),P=n.createGain();M.buffer=l[p],M.loop=!0,C.type="lowpass",C.frequency.value=8e3,P.gain.value=0,M.connect(C),C.connect(P),P.connect(s),M.start(0,p==="gente"?Math.random()*20:0),c[p]={g:P,f:C}}}},fondo(p,M,C=9e3,P=.5){let I=c[p];I&&(I.g.gain.setTargetAtTime(M,n.currentTime,P),I.f.frequency.setTargetAtTime(C,n.currentTime,P))},eco(p){a&&r.gain.setTargetAtTime(p,n.currentTime,.4)},paso(p=.05,M=0){a&&m(n.currentTime,M?150:120,M?70:58,.06,p*1.6)},pita(){f("pito",.5,{eco:1})},tin(){f("vaso",.75,{rate:.97+Math.random()*.06})},bip(){if(!a)return;let p=n.currentTime;m(p,1560,1559,.1,.1,"square"),m(p+.14,2090,2089,.16,.1,"square"),m(p+.45,140,60,.09,.5),m(p+.62,110,50,.13,.5)},trago(){if(!a)return;let p=n.currentTime;for(let M=0;M<3;M++)m(p+M*.42,210,130,.13,.1)},bengala(p=.5,M=0){f("bengala",p,{pan:M,rate:.9+Math.random()*.25})},petardo(p=.6,M=0){f("petardo",p,{pan:M,rate:.85+Math.random()*.3})},cohete(p=.6,M=0){f(Math.random()<.5?"cohete":"cohete2",p,{pan:M})},rugido(p=.5,M=4){f("rugido",Math.min(1,p*1.1),{rate:M>5?.94:1.05,eco:1})},palmas(p=.5){if(!a)return;let M=n.currentTime;for(let C=0;C<3;C++)f("palmas"+(1+C),p,{t:M+C*.24})},palmada(p=.6){f("palmas"+(1+(Math.random()*3|0)),p,{pan:Math.random()*.6-.3})},sirena(p,M=1,C=0){if(!a)return;if(!this.si){if(p<.004)return;let V=n.createOscillator(),X=n.createOscillator(),H=n.createBiquadFilter(),j=n.createBiquadFilter(),q=n.createGain();V.type="sawtooth",X.type="square",H.type="bandpass",H.frequency.value=1350,H.Q.value=.8,j.type="lowpass",j.frequency.value=3200,q.gain.value=0,V.connect(H),X.connect(H),H.connect(j),j.connect(q),q.connect(s),q.connect(r),V.start(),X.start(),this.si={o:V,o2:X,g:q,h:j}}let P=n.currentTime,I=this.si,R=C?P*3.1%1:P*.31%1,N=C?R<.5?R*2:2-R*2:R<.38?Math.sin(R/.38*1.5708):Math.cos((R-.38)/.62*1.5708),U=(560+N*880)*M;I.o.frequency.setTargetAtTime(U,P,.012),I.o2.frequency.setTargetAtTime(U*1.004,P,.012),I.g.gain.setTargetAtTime(p,P,.06),I.h.frequency.setTargetAtTime(900+Math.min(1,p*9)*3400,P,.1)},calla_s(){this.si&&this.si.g.gain.setTargetAtTime(0,n.currentTime,.3)},corazon(){f("latido",.8)},canto(p,M,C=16e3){w=p,u=M,_=C},pulso(){if(!a)return 0;let p=n.currentTime;for(;b.length&&b[0]<p-.4;)b.shift();let M=0;for(let C of b)C<=p&&(M=Math.max(M,Math.exp(-(p-C)*9)));return M},calla(p=1.5){a&&s.gain.setTargetAtTime(0,n.currentTime,p/3)},abre(){a&&s.gain.setTargetAtTime(.95,n.currentTime,.2)},late(){if(!a||!l.bombo1)return;let p=n.currentTime;if(!w||this.yt||h){x=0;return}for(x<p-.5&&(x=p+.1,v=0);x<p+.7;){let M=y[(v/4|0)%2];for(let[C,P,I]of M){let R=x+C*g+Math.random()*.008;P&&(f(v%2?"bombo1":"bombo2",u*.95,{t:R,corte:_,eco:1}),b.push(R)),I&&w>1&&f("palmas"+(1+(Math.random()*3|0)),u*.8,{t:R,corte:_,eco:1,pan:Math.random()*.5-.25})}w>1&&v%4===3&&f("rugido",u*.3,{t:x+7*g,rate:1.12,corte:_,eco:1}),v++,x+=8*g}}}}var xd="gMhMEz3Zkjk";function vd(i){let e=document.querySelector("#cant"),t=null,n=!1,s=!1,r=-1,a=!1,o=!1,l=0,c=()=>{i.yt=s=!1,clearTimeout(l);try{t&&t.destroy&&t.destroy()}catch{}t=null,n=!1,e.className="",e.hidden=!0},h=()=>{if(!(!n||!o)){e.classList.add("juego");try{t.playVideo()}catch{}l=setTimeout(()=>{n&&!s&&e.classList.add("pide")},2600)}},d=()=>{!window.YT||!YT.Player||(e.hidden=!1,t=new YT.Player("yt",{host:"https://www.youtube-nocookie.com",width:"100%",height:"100%",videoId:xd,playerVars:{playsinline:1,rel:0,loop:1,playlist:xd,origin:location.origin},events:{onReady(){n=!0,h()},onStateChange(f){if(s=f.data===1||f.data===3,i.yt=s,s&&e.classList.remove("pide"),f.data===1&&r>=0)try{t.setVolume(r)}catch{}},onError:c}}))};if(window.YT&&YT.Player)d();else{window.onYouTubeIframeAPIReady=d;let f=document.createElement("script");f.src="https://www.youtube.com/iframe_api",f.async=!0,f.onerror=c,document.head.append(f)}return document.querySelector("#cantx").onclick=c,{sale(){o=!0,h()},nivel(f){if(f=Math.round(f*100),n&&t&&Math.abs(f-r)>2){r=f;try{t.setVolume(f)}catch{}}},mudo(f){if(n&&t)try{f?t.mute():t.unMute()}catch{}},pausa(f){if(!(!n||!t))try{f?s&&(a=!0,t.pauseVideo()):a&&(a=!1,t.playVideo())}catch{}},get suena(){return s}}}var Ln=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n},ai=(i,e=1)=>{let t=new Hr(i);return e&&(t.colorSpace=un),t.anisotropy=8,t},Is="uniform vec3 fogC;uniform float fogK;",gr="uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/330.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+3.6);}return s;}";function Ni(i){return new at({glslVersion:vt,side:i.dos?Et:si,uniforms:{...Ye,tC:{value:i.map||r_()},tE:{value:i.emi||a_()},c:{value:new et(...i.c||[1,1,1])},l1:{value:new z(...i.l||[.3,1,.5]).normalize()},li:{value:new et(...i.li||[.5,.4,.3])},am:{value:new et(...i.am||[.1,.09,.09])},env:{value:i.env||null},bri:{value:i.bri||0}},defines:{...i.env?{ENV:1}:{}},vertexShader:"out vec2 u;out vec3 n,w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`precision highp float;in vec2 u;in vec3 n,w;out vec4 o;uniform sampler2D tC,tE;uniform vec3 c,l1,li,am,camP;uniform float bri;uniform samplerCube env;${gr}${Is}void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 V=camP-w;float d=length(V);V/=d;vec4 t=texture(tC,u);vec3 a=t.rgb*c;float k=max(dot(N,l1)*.7+.3,0.);vec3 q=a*(am+li*k*k+dyn(w,N))+texture(tE,u).rgb;float F=.05+.95*pow(1.-max(dot(N,V),0.),5.);
  #ifdef ENV
  q+=textureLod(env,reflect(-V,N),1.).rgb*F*bri;
  #else
  q+=li*bri*pow(max(dot(normalize(l1+V),N),0.),40.);
  #endif
  o=vec4(mix(q,fogC,1.-exp(-d*fogK)),1.);}`})}var _d,yd,r_=()=>_d||(_d=ai(Ln(2,2,i=>{i.fillStyle="#fff",i.fillRect(0,0,2,2)}))),a_=()=>yd||(yd=ai(Ln(2,2,i=>{i.fillStyle="#000",i.fillRect(0,0,2,2)})));function Ru(i,e){let t=new Xt;t.setAttribute("position",new He(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=new St(new Float32Array(i*4),4),s=new St(new Float32Array(i*4),4);n.setUsage(Rn),s.setUsage(Rn),t.setAttribute("iP",n),t.setAttribute("iC",s),t.instanceCount=0;let r=e==="humo",a=new at({glslVersion:vt,uniforms:{...Ye,tR:{value:r?o_():null}},transparent:!0,depthWrite:!1,blending:r?es:ws,vertexShader:`in vec4 iP,iC;out vec2 q;out vec4 c;out float d,s;uniform float t;void main(){q=position.xy;c=iC;vec4 v=viewMatrix*vec4(iP.xyz,1.);d=-v.z;s=iP.x*3.7+iP.w;vec2 e=position.xy;${r?"float a=fract(iC.a*17.3)*6.28+t*.05;e=mat2(cos(a),sin(a),-sin(a),cos(a))*e;":""}v.xy+=e*iP.w;v.z+=${r?"0.":"min(.35,d*.02)"};gl_Position=projectionMatrix*v;}`,fragmentShader:r?"precision highp float;in vec2 q;in vec4 c;in float d,s;out vec4 o;uniform sampler2D tR;void main(){float n=texture(tR,q*.5+.5).r;float a=n*c.a*smoothstep(.6,3.5,d);if(a<.004)discard;o=vec4(c.rgb*(.55+.8*n),a);}":"precision highp float;in vec2 q;in vec4 c;in float d,s;out vec4 o;void main(){float r=length(q);if(r>1.)discard;float g=pow(1.-r,3.)*.16+exp(-r*r*70.)*1.3;o=vec4(c.rgb*g*c.a*exp(-d*.008),1.);}"}),o=new Fe(t,a);o.frustumCulled=!1,o.renderOrder=r?5:6;let l=0;return{M:o,limpia(){l=0},pon(c,h,d,f,m,g,y,x){l>=i||(n.array.set([c,h,d,f],l*4),s.array.set([m,g,y,x],l*4),l++)},sube(){t.instanceCount=l,o.visible=l>0,n.needsUpdate=s.needsUpdate=!0}}}function o_(){let e=new Float32Array(16384),t=1,n=0;for(let a=0;a<5;a++){let o=3<<a,l=Array.from({length:(o+1)*(o+1)},Math.random);for(let c=0;c<128;c++)for(let h=0;h<128;h++){let d=h/128*o,f=c/128*o,m=d|0,g=f|0,y=d-m,x=f-g;y=y*y*(3-2*y),x=x*x*(3-2*x);let v=(w,u)=>l[u*(o+1)+w];e[c*128+h]+=t*((v(m,g)*(1-y)+v(m+1,g)*y)*(1-x)+(v(m,g+1)*(1-y)+v(m+1,g+1)*y)*x)}n+=t,t*=.55}let s=new Uint8Array(16384*4);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=Math.hypot(o/128*2-1,a/128*2-1),c=Math.max(0,1-l);s[(a*128+o)*4]=255*Math.min(1,Math.max(0,(e[a*128+o]/n-.28)*1.75+.42*c*c)*Math.min(1,c*1.7)*Math.min(1,c*1.7)),s[(a*128+o)*4+3]=255}let r=new Zi(s,128,128);return r.magFilter=r.minFilter=Bt,r.needsUpdate=!0,r}function Pu(i,e,t,n,s,r=[.335,1.31,-1.29,.385,.324]){let a=new Xt;a.setAttribute("position",new He(new Float32Array(n.p),3)),a.setAttribute("normal",new He(new Float32Array(n.n),3)),a.setAttribute("uv",new He(new Float32Array(n.u),2)),a.setAttribute("id",new He(new Float32Array(n.m),1)),a.setIndex(n.i);let o=new Float32Array(i.length*4),l=new Float32Array(i.length*4),c=new Float32Array(i.length*4);i.forEach((f,m)=>{o.set([f[0],0,f[1],f[2]],m*4),l.set([f[3],f[4],f[5],m],m*4),c.set(t(f[0],.2,f[1]),m*4)}),a.setAttribute("iP",new St(o,4)),a.setAttribute("iC",new St(l,4)),a.setAttribute("iL",new St(c,4)),a.instanceCount=i.length;let h=new Fe(a,new at({glslVersion:vt,side:Et,uniforms:{...Ye,env:{value:e},m:{value:s},ru_:{value:new Pt(r[0],r[1],r[2],r[3])},ry_:{value:r[4]}},vertexShader:"in float id;in vec4 iP,iC,iL;out vec3 n,w,r;out vec2 u;out vec4 l;flat out vec4 c;flat out float d;void main(){r=position;u=uv;d=id;c=iC;l=iL;float al=max(0.,sin(iC.a*2.3));vec3 p=position;p.y+=.10*al*smoothstep(.5,1.,position.y);p*=vec3(1.,1.+.03*al,1.+.045*sin(iC.a*1.7));p.xz*=iP.w;n=normal;n.xz*=iP.w;n=mat3(modelMatrix)*n;w=(modelMatrix*vec4(p+iP.xyz,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;uniform vec4 ru_;uniform float ry_;in vec3 n,w,r;in vec2 u;in vec4 l;flat in vec4 c;flat in float d;out vec4 o;uniform vec3 camP;uniform samplerCube env;uniform sampler2D m;uniform float mir;${gr}${Is}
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
    o=vec4(mix(q,fogC,1.-exp(-D*fogK)),1.);}`}));h.frustumCulled=!1;let d=["iP","iC","iL"].map(f=>[a.attributes[f],a.attributes[f].array.slice()]);return h.pon=(f,m,g,y,x)=>{let v=0;for(let w=0;w<i.length;w++){let u=d[0][1][w*4]-f,_=d[0][1][w*4+2]-m,S=u*g+_*y;if(!(Math.hypot(u,_)>4&&(S<-2||Math.abs(u*y-_*g)>Math.max(S,0)*x+3))){for(let[b,p]of d)for(let M=0;M<4;M++)b.array[v*4+M]=p[w*4+M];v++}}a.instanceCount=v;for(let[w]of d)w.needsUpdate=!0;h.visible=h.visible&&v>0},h}function Iu(i,e,t){let n=new Ot,s=Pu([[0,0,1,.8,.81,.8]],i,()=>[.2,1,.3,1.1],e,t,[.36,1.75,-1.72,.43,.36]);s.geometry.attributes.iC.array[3]=0,s.rotation.y=Math.PI/2,n.add(s),((o,l,c,h,d,f,m,g)=>{let y=new Fe(new Wn(o,l,c),Ni({c:m,bri:.6,emi:g}));return y.position.set(h,d,f),n.add(y),y})(.26,.05,1.3,.72,2.275,0,[.05,.05,.06]),n.userData.az=[-1,1].map(o=>{let l=new Fe(new zt(.095,.105,.12,16),new Yi({color:new et(.02,.1,.9)}));return l.scale.z=2.6,l.position.set(.72,2.36,o*.36),n.add(l),l});let a=new Fe(new $t(6.6,3.1),new at({glslVersion:vt,uniforms:{mir:Ye.mir},transparent:!0,depthWrite:!1,vertexShader:"out vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 q;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;vec2 d=max(abs(q)-vec2(2.35,.75),0.);o=vec4(0.,0.,0.,.80*(1.-smoothstep(0.,.85,length(d))));}"}));return a.rotation.x=-Math.PI/2,a.position.y=.012,a.renderOrder=2,n.add(a),n}function Lu(i,e,t=1,n=[.5,.012,.03]){let s=new Ht;s.setAttribute("position",new He(new Float32Array(i.p),3)),s.setAttribute("uv",new He(new Float32Array(i.u),2)),s.setIndex(i.i),s.computeVertexNormals();{let r=new Map,a=s.attributes.position,o=s.attributes.normal;for(let l=0;l<a.count;l++){let c=[a.getX(l),a.getY(l),a.getZ(l)].map(d=>d.toFixed(4)).join(),h=r.get(c)||r.set(c,[0,0,0]).get(c);h[0]+=o.getX(l),h[1]+=o.getY(l),h[2]+=o.getZ(l)}for(let l=0;l<a.count;l++){let c=r.get([a.getX(l),a.getY(l),a.getZ(l)].map(d=>d.toFixed(4)).join()),h=Math.hypot(...c)||1;o.setXYZ(l,c[0]/h,c[1]/h,c[2]/h)}}return new Fe(s,new at({glslVersion:vt,uniforms:{tG:{value:e},mg:{value:new et(...n)},luz:{value:1}},vertexShader:"out vec2 u;out vec3 n,v;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}",fragmentShader:`precision highp float;precision highp sampler2DArray;in vec2 u;in vec3 n,v;out vec4 o;uniform sampler2DArray tG;uniform vec3 mg;uniform float luz;void main(){vec3 N=normalize(n),V=normalize(v);vec4 t=texture(tG,vec3(u,${t}.));vec3 a=mix(t.rgb,mg*dot(t.rgb,vec3(.33))/.52,t.a);float k=max(dot(N,normalize(vec3(-.35,.75,.55)))*.65+.35,0.);vec3 c=a*(vec3(1.,.82,.62)*k*k*.85+vec3(.10,.12,.17));c+=vec3(.9,.75,.6)*pow(max(dot(N,normalize(V+vec3(-.3,.9,.4))),0.),24.)*.05+a*vec3(.5,.6,.9)*pow(1.-max(dot(N,V),0.),3.)*.35;o=vec4(c*luz,1.);}`}))}function Md(){let i=new Ot,e=(a,o,l,c)=>new Fe(new zt(o,a,l,32,1,c),null),t=(a,o,l,c,h)=>new at({glslVersion:vt,transparent:!0,depthWrite:o>.8,side:si,uniforms:{c:{value:new et(...a)},a:{value:o},e:{value:l}},vertexShader:"out vec3 n,v,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);p=position;gl_Position=projectionMatrix*q;}",fragmentShader:`precision highp float;in vec3 n,v,p;out vec4 o;uniform vec3 c;uniform float a,e;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}void main(){float k=abs(dot(normalize(n),v));float f=pow(1.-k,2.5);vec3 r=reflect(-v,normalize(n));float s=smoothstep(.86,.97,sin(r.x*5.+1.2)*.5+.5)*.7;float g=step(.975,h(floor(vec2(atan(p.x,p.z)*26.,p.y*420.))))*.35*e;vec3 q=c*(.55+.6*k+p.y*2.)+g*c+vec3(.5,.43,.35)*(f*.55+s*.6);${h?"{vec2 w=p.xz*620.;float m=9.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 b=floor(w)+vec2(float(i),float(j));vec2 r_=vec2(h(b),h(b+7.3));m=min(m,length(b+r_-w));}vec2 w2=p.xz*190.;float m2=9.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 b=floor(w2)+vec2(float(i),float(j));m2=min(m2,length(b+vec2(h(b+3.),h(b+9.3))-w2));}float R_=length(p.xz)/.0335;q=mix(vec3(.58,.49,.34),vec3(.66,.60,.49),smoothstep(.05,.6,m))*mix(.90,1.,smoothstep(.08,.4,m2))*mix(1.04,.70,smoothstep(.55,1.,R_));s=0.;f=0.;}":""}o=vec4(q,clamp(a+f*.6+s*.4,0.,1.));}`}),n=e(.026,.0325,.092),s=e(.0325,.0335,.018),r=e(.029,.036,.128,!0);return n.material=t([.62,.27,.02],.94,.6),s.material=t([.42,.4,.35],1,0,0,1),r.material=t([.1,.1,.11],.1,0),n.position.y=-.008,s.position.y=.046,r.position.y=.004,n.renderOrder=8,s.renderOrder=9,r.renderOrder=10,i.add(n,s,r),i}var Ol=[["Casta y coraje","#b50d1e","#f3efe6"],["Nervi\xF3n","#f3efe6","#b50d1e"],["Gol Norte","#17181c","#d9b25a"]];function Du(i,e){let[t,n,s]=Ol[i];return Ln(2048,300,(r,a,o)=>{r.fillStyle=n,r.fillRect(0,0,a,o);for(let h=0;h<2;h++)for(let d=0;d<6;d++){r.fillStyle=d%2?n:s;let f=h?a-(d+1)*46-10:10+d*46;r.fillRect(f,0,46,o)}if(r.fillStyle=s,r.fillRect(290,18,a-580,10),r.fillRect(290,o-28,a-580,10),r.textAlign="center",r.textBaseline="middle",r.font="212px Jacquard",r.fillText(t,a/2,o/2+4,a-1010),e)for(let h of[395,a-395])r.drawImage(e,h-e.width/e.height*115,o/2-115,e.width/e.height*230,230);let l=r.getImageData(0,0,a,o),c=l.data;for(let h=0;h<o;h++)for(let d=0;d<a;d++){let f=d%8-4,m=(h+Math.abs(f)*.9)%7,g=.74+.34*Math.sin(m/7*3.14159)*(1-Math.abs(Math.abs(f)-2)*.12)+(Math.random()-.5)*.09,y=(h*a+d)*4;c[y]*=g,c[y+1]*=g,c[y+2]*=g}r.putImageData(l,0,0)})}function Sd(){let i=new $t(1.42,.21,70,10),e=new at({glslVersion:vt,side:Et,uniforms:{t:Ye.t,m:{value:null},k:{value:0}},vertexShader:"out vec2 u;out float s;uniform float t,k;float f(vec2 p){return sin(p.x*7.+t*2.6)*.012+sin(p.x*13.-t*3.4+p.y*9.)*.006+sin(p.y*22.+p.x*5.+t*1.7)*.004;}void main(){u=uv;vec3 p=position;float c=1.-pow(abs(p.x)/.71,2.);p.y-=c*.045*(1.+.15*sin(t*2.2));p.z+=f(p.xy)*(1.+k);s=(f(p.xy+vec2(.012,0.))-f(p.xy-vec2(.012,0.)))*22.+(f(p.xy+vec2(0.,.012))-f(p.xy-vec2(0.,.012)))*16.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"precision highp float;in vec2 u;in float s;out vec4 o;uniform sampler2D m;void main(){vec3 c=texture(m,u).rgb;c*=.62+s*.9;c*=.8+.2*smoothstep(0.,.12,u.y);o=vec4(c*5.2,1.);}"});return new Fe(i,e)}function Bl(i){let e=new Xt,t=new $t(1,1,9,5);t.translate(.5,-.5,0);let n=[...t.attributes.position.array],s=[...t.index.array],r=n.length/3;n.push(-.0085,.03,0,.0085,.03,0,.0085,-2.1,0,-.0085,-2.1,0),s.push(r,r+2,r+1,r,r+3,r+2),e.setAttribute("position",new He(new Float32Array(n),3)),e.setIndex(s);let a=new Float32Array(i.length*4),o=new Float32Array(i.length*4);i.forEach((h,d)=>{a.set([h[0],h[1],h[2],h[4]],d*4),o.set([h[3],h[5],0,0],d*4)}),e.setAttribute("iP",new St(a,4)),e.setAttribute("iC",new St(o,4)),e.instanceCount=i.length;let l=new at({glslVersion:vt,side:Et,uniforms:{...Ye,al:{value:0},kb:{value:1}},vertexShader:"in vec4 iP,iC;out vec3 c;out float s,d;out vec2 uf;flat out float dis,pal;uniform float t,al;uniform vec3 camP;void main(){vec3 p=position;uf=vec2(p.x,-p.y);dis=floor(fract(iC.y*7.31+iP.w*3.7)*6.);float pa=step(p.x,.0121)*step(p.y,-1.01)+step(abs(p.x),.0121)*step(.029,p.y);float w=t*(3.1+iC.y)+iP.w*6.28;float o=p.x>.02?1.:0.;p.x*=1.05;p.y*=(p.y>-1.01?.72*(1.-.35*p.x*o):1.);p.z=o*(sin(p.x*5.-w*1.9+p.y*2.)*.15*p.x+sin(p.x*9.-w*2.7)*.04);p.z+=o*p.x*(sin(p.x*7.-w*2.6+p.y*3.4)*.07);p.y+=o*(sin(w+p.x*3.)*.07-p.x*.12-.20*p.x*p.x*(.5-p.y*.9));p.x*=1.-o*.10*p.x*(1.+sin(w*.7));s=o*cos(p.x*5.-w*1.9+p.y*2.);pal=pa;float a=sin(w)*.55;float ta=.72+.36*fract(iC.y*13.7+iP.w*5.1);if(pa<.5)p.xy*=vec2(ta,ta);p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xy+vec2(0.,1.5))-vec2(0.,1.5);float y=iC.y*2.6+sin(w*.23)*.8;p.xz=mat2(cos(y),sin(y),-sin(y),cos(y))*p.xz;vec3 q=iP.xyz+p*vec3(1.);q.y-=(1.-al)*2.4;c=pa>.5?vec3(.20,.19,.18):(iC.x>.5?vec3(.62,.012,.035):vec3(.80,.79,.80));d=length(camP-q);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"precision highp float;in vec3 c;in float s,d;in vec2 uf;flat in float dis,pal;out vec4 o;uniform float kb;uniform vec3 fogC;uniform float fogK;void main(){vec3 k=c;vec3 R=vec3(.56,.012,.032),B=vec3(.80,.76,.70);if(pal<.5&&kb<.5){if(dis<1.)k=step(.5,fract(uf.y*2.5))>.5?R:B;else if(dis<2.)k=uf.y<.5?R:B;else if(dis<3.)k=mix(R,B,step(abs(uf.y-.5),.16));else if(dis<4.)k=step(.5,fract(uf.x*3.))>.5?B:R;else k=c.g>.3?B:R;float co=min(min(uf.x,1.-uf.x),min(uf.y,1.-uf.y));k*=mix(.72,1.,smoothstep(.012,.03,co));k*=.93+.07*sin(uf.x*420.)*sin(uf.y*420.);}float pl=.80+.34*s+.16*sin(uf.x*19.+uf.y*7.+s*3.);if(!gl_FrontFacing)pl*=.86;o=vec4(mix(k*(3.4*pl+.5)*kb+vec3(max(s-.6,0.))*.25*kb,fogC,1.-exp(-d*fogK)),1.);}"}),c=new Fe(e,l);return c.frustumCulled=!1,c.pos=e.attributes.iP,c.pos.setUsage(Rn),c}function bd(i){let e=new $t(7.4,1.15,40,4);return new Fe(e,new at({glslVersion:vt,side:Et,uniforms:{...Ye,m:{value:i}},vertexShader:"out vec2 u;out vec3 w;out float s;uniform float t;void main(){u=uv;vec3 p=position;p.z+=sin(p.x*2.1-t*3.)*.07+sin(p.x*4.7+t*2.)*.03;s=cos(p.x*2.1-t*3.);p.y-=(.5-.5*cos(p.x/3.7*3.14159*4.))*.075*(1.+.3*sin(t*2.1+p.x));p.z+=sin(p.x*1.3+t*1.4)*.05;vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp float;in vec2 u;in vec3 w;in float s;out vec4 o;uniform sampler2D m;uniform vec3 camP;${gr}${Is}void main(){vec2 q=u;if(!gl_FrontFacing)q.x=1.-q.x;vec3 c=texture(m,q).rgb;c*=vec3(.30,.27,.24)*(.8+.3*s)+dyn(w,vec3(0.,.6,.8));float d=length(camP-w);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}))}function Nu(){let i=new Ot,e=.3,t=.17,n=(o,l=.3)=>Ni({c:o,dos:1,bri:l,li:[.42,.33,.24],am:[.13,.13,.16]}),s=new Fe(new zt(e,e,t*2,40,1,!0),n([.36,.012,.03],.7));s.rotation.x=Math.PI/2,i.add(s);let r=n([.62,.6,.56],.15),a=n([.52,.53,.55],1);for(let o of[-t-.018,t+.018]){let l=new Fe(new zt(e+.016,e+.016,.045,40,1,!0),r);l.rotation.x=Math.PI/2,l.position.z=o*.93,i.add(l);let c=new Fe(new ea(e-.004,e+.016,40),r);c.position.z=o*1.03,o<0&&(c.rotation.y=Math.PI),i.add(c);let h=new Fe(new rr(e,40),Ni({map:ai(Ln(256,256,(d,f)=>{d.fillStyle="#e9e4d8",d.fillRect(0,0,f,f);let m=d.createRadialGradient(f/2,f*.55,4,f/2,f/2,f*.5);m.addColorStop(0,"rgba(96,82,64,.55)"),m.addColorStop(.35,"rgba(150,136,112,.28)"),m.addColorStop(1,"rgba(0,0,0,.05)"),d.fillStyle=m,d.fillRect(0,0,f,f);for(let g=0;g<60;g++){d.strokeStyle=`rgba(70,60,48,${Math.random()*.16})`,d.beginPath();let y=Math.random()*6.3,x=Math.random()*70;d.arc(f/2+Math.cos(y)*x,f*.55+Math.sin(y)*x,3+Math.random()*9,0,2),d.stroke()}})),li:[.42,.34,.26],am:[.13,.13,.16]}));h.position.z=o*.98,o<0&&(h.rotation.y=Math.PI),i.add(h)}for(let o=0;o<8;o++){let l=o/8*6.283+.2,c=new Fe(new zt(.006,.006,t*2.1,6),a);c.rotation.x=Math.PI/2,c.position.set(Math.cos(l)*(e+.022),Math.sin(l)*(e+.022),0),i.add(c)}return i}function wd(i){let t=[],n=[],s=[];for(let a=0;a<=48;a++){let o=(6+58*a/48)*Math.PI/180,l=34.9;for(let c of[0,1])t.push(30+l*Math.sin(o),13.75+c*1.75,-166+l*Math.cos(o)),n.push(.12+.76*a/48,1-1/8+.01+c*(1/8-.02));a<48&&s.push(a*2,a*2+2,a*2+1,a*2+1,a*2+2,a*2+3)}let r=new Ht;return r.setAttribute("position",new He(new Float32Array(t),3)),r.setAttribute("uv",new He(new Float32Array(n),2)),r.setIndex(s),new Fe(r,new at({glslVersion:vt,transparent:!0,depthWrite:!1,uniforms:{m:{value:i}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D m;void main(){float a=texture(m,u).r;float s=texture(m,u+vec2(-.0022,.012)).r;o=vec4(vec3(1.25,1.2,1.1)*a,max(a,s*.75));}"}))}function Td(i){let e=new $t(1,1,44,84),t=new at({glslVersion:vt,side:Et,uniforms:{...Ye,m:{value:i},k:{value:0}},vertexShader:"out vec2 u;out float s_;out vec3 w;uniform float t,k;vec2 P(float s){if(s<28.4)return mix(vec2(45.,31.6),vec2(22.1,15.6),s/28.4);if(s<31.2)return mix(vec2(22.1,15.6),vec2(21.7,12.8),(s-28.4)/2.8);if(s<38.6)return mix(vec2(21.7,12.8),vec2(15.,10.1),(s-31.2)/7.4);return mix(vec2(15.,10.1),vec2(8.,4.6),clamp((s-38.6)/9.4,0.,1.));}void main(){u=uv;float s=(1.-uv.y)*48.,c=min(s,k*48.),e=s-c;vec2 p=P(c);float a=min(e,6.)*1.7,r=.55*step(.001,e);p+=vec2(-sin(a)*r,(1.-cos(a))*r);float x=(.5-uv.x)*29.3,q=sin(x*.42+t*1.9+s*.33)+.5*sin(x*.9-t*2.6+s*.21);p.y+=q*.16*smoothstep(0.,2.,s);s_=cos(x*.42+t*1.9+s*.33)+.5*cos(x*.9-t*2.6+s*.21);w=vec3(x,p.y,-182.+p.x);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec2 u;in float s_;in vec3 w;out vec4 o;uniform sampler2D m;uniform vec3 camP;uniform float k,inf,t;${Is}void main(){if(k<.005)discard;vec3 c=texture(m,u).rgb;c*=gl_FrontFacing?(3.5+.55*s_):(1.15+.25*s_);c*=mix(vec3(1.),vec3(1.12,.86,.82)*(.93+.07*sin(t*19.+w.x*.2)),inf);c+=vec3(.9,.05,.03)*inf*smoothstep(8.,15.,abs(w.x))*.55;float d=length(camP-w);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}),n=new Fe(e,t);return n.frustumCulled=!1,n.visible=!1,n}function Ad(i,e,t){let n=new Ot,s=[.5,.43,.36],r=[.12,.12,.15],a=(W,ue={})=>Ni({c:W,li:s,am:r,l:[.2,1,.6],bri:.5,...ue}),o=(W,ue,D,ne,te,ce,he,Ee=0)=>{let st=new Fe(new Wn(W,ue,D),he);return st.position.set(ne,te,ce),st.rotation.y=Ee,n.add(st),st},l=a(e),c=a([.72,.69,.63]),h=a([.03,.03,.035],{bri:1}),d=a([.42,.43,.45],{bri:1.4}),f=4.5,m=2.15,g=2.05,y=.52,x=2.7,v=1.28,w=2.28,u=-.35,_=new Ms,S=.16;_.moveTo(-g/2,0),_.lineTo(g/2,0),_.lineTo(g/2,m-S),_.quadraticCurveTo(g/2,m,g/2-S,m),_.lineTo(-g/2+S,m),_.quadraticCurveTo(-g/2,m,-g/2,m-S),_.lineTo(-g/2,0);let b=(W,ue)=>{let D=new Fe(new lr(_,{depth:ue,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:6}),l);D.rotation.y=Math.PI/2,D.position.set(W,y,0),n.add(D)};b(-f/2,f/2+u-x/2),b(u+x/2,f/2-u-x/2),o(x,v-y,.06,u,(v+y)/2,g/2-.03,l),o(x,y+m-w,.06,u,(w+y+m)/2,g/2-.03,l),o(x,.05,g,u,y+m-.025,0,l),o(x,.05,g,u,y+.6,0,h),o(f+.02,.09,g+.03,0,y+.42,0,c);let p=Ln(1024,400,(W,ue,D)=>{let ne=W.createLinearGradient(0,0,0,D);ne.addColorStop(0,"#fff0cf"),ne.addColorStop(1,"#d9a765"),W.fillStyle=ne,W.fillRect(0,0,ue,D);for(let te=0;te<ue;te+=40)for(let ce=0;ce<D;ce+=20)W.fillStyle="rgba(255,255,255,"+(.1+.12*Math.random())+")",W.fillRect(te+ce/20%2*20+1,ce+1,37,18);W.fillStyle="#8d9196",W.fillRect(0,250,ue,150),W.fillStyle="#c9cdd2",W.fillRect(0,242,ue,14),W.fillStyle="#6e4a2a",W.fillRect(60,96,420,12),W.fillRect(560,96,400,12);for(let te=0;te<26;te++){let ce=70+te*34+(te>12?50:0);W.fillStyle=["#c22b1c","#e0a526","#3f7a34","#ddd6c8","#7a2a18"][te%5];let he=26+Math.random()*30;W.fillRect(ce,96-he,20,he),W.fillStyle="rgba(255,255,255,.35)",W.fillRect(ce+3,96-he+4,4,he-8)}W.fillStyle="#3a3d42",W.fillRect(600,196,260,48),W.fillStyle="#ff9a3c";for(let te=0;te<9;te++)W.fillRect(612+te*27,206,18,26);W.fillStyle="#5a3413";for(let te of[120,190,260,330])W.beginPath(),W.ellipse(te,170,15,58,.1,0,7),W.fill()}),M=ai(p),C=o(x,w-y,.03,u,(w+y)/2,-g/2+.12,a([.1,.09,.08],{map:M,emi:M}));o(x+.2,.045,.42,u,v,g/2+.19,d);for(let W of[-1,1])o(.03,.22,.3,u+W*(x/2-.1),v-.13,g/2+.14,d);let P=ai(Ln(512,64,(W,ue,D)=>{for(let ne=0;ne<16;ne++)W.fillStyle=ne%2?"#efe8db":"#b3141f",W.fillRect(ne*32,0,32,D);W.fillStyle="rgba(0,0,0,.18)",W.fillRect(0,D-6,ue,6)})),I=new Fe(new $t(x+.3,1),a([.95,.95,.95],{map:P,dos:1,l:[0,1,.3]}));I.rotation.x=-1.22,I.position.set(u,w+.16,g/2+.46),n.add(I);let R=new Fe(new $t(x+.3,.17),a([.8,.8,.8],{map:P,dos:1}));R.position.set(u,w-.09,g/2+.93),n.add(R);let N=(W,ue,D,ne,te)=>ai(Ln(ue,D,(ce,he,Ee)=>{ce.fillStyle=ne,ce.fillRect(0,0,he,Ee),te(ce,he,Ee)})),U=N("",256,384,"#17120f",(W,ue,D)=>{W.fillStyle="#f3c86a",W.textAlign="center",W.font='600 40px "Barlow Condensed",sans-serif',W.fillText("CARTA",ue/2,52),W.font='500 28px "Barlow Condensed",sans-serif',t.forEach(([ne,te],ce)=>{W.fillStyle="#fff",W.textAlign="left",W.fillText(ne,18,108+ce*52),W.textAlign="right",W.fillStyle="#f3c86a",W.fillText(te,ue-18,108+ce*52)})});o(.72,1.05,.03,u+x/2+.46,1.62,g/2+.05,a([1,1,1],{map:U,emi:U}));let V=N("",1024,170,"#7d0d17",(W,ue,D)=>{W.strokeStyle="#ffd98a",W.lineWidth=8,W.strokeRect(10,10,ue-20,D-20),W.fillStyle="#fff6e2",W.textAlign="center",W.textBaseline="middle",W.font='700 104px "Barlow Condensed",sans-serif',W.fillText(i,ue/2,D/2+6,ue-70)}),X=o(3.5,.58,.1,u,y+m+.36,g/2-.35,a([1.6,1.5,1.4],{map:V,emi:V}));for(let W of[-1,1])o(.05,.16,.05,u+W*1.5,y+m+.05,g/2-.35,h);let H=new Ms;H.moveTo(0,0),H.lineTo(1.25,0),H.lineTo(1.25,.72),H.lineTo(1.12,.86),H.lineTo(.72,1.58),H.lineTo(0,1.62);let j=new Fe(new lr(H,{depth:g-.22,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3}),l);j.position.set(f/2,y-.06,-(g-.22)/2),n.add(j);let q=new Fe(new $t(g-.42,.78),h);q.position.set(f/2+.985,y+1.14,0),q.rotation.set(0,Math.PI/2,0),q.rotateX(-.5),n.add(q);for(let W of[-1,1]){let ue=new Fe(new $t(.62,.55),h);ue.position.set(f/2+.42,y+1.18,W*(g/2-.045)),W<0&&(ue.rotation.y=Math.PI),n.add(ue);let D=new Fe(new rr(.12,18),a([.9,.88,.8],{bri:2}));D.position.set(f/2+1.305,y+.36,W*.7),D.rotation.y=Math.PI/2,n.add(D)}for(let W of[-f/2+.85,f/2+.62])for(let ue of[-1,1]){let D=new Fe(new zt(.36,.36,.24,24),a([.022,.022,.024],{bri:.4}));D.rotation.x=Math.PI/2,D.position.set(W,.36,ue*(g/2-.1)),n.add(D);let ne=new Fe(new zt(.19,.19,.25,18),d);ne.rotation.x=Math.PI/2,ne.position.copy(D.position),n.add(ne)}let ee=new Fe(new zt(.09,.09,.42,12),d);ee.position.set(1.2,y+m+.18,-.45),n.add(ee);let Y=new Fe(new $t(8,4),new at({glslVersion:vt,uniforms:{mir:Ye.mir},transparent:!0,depthWrite:!1,vertexShader:"out vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 q;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;vec2 d=max(abs(q-vec2(.6,0.))-vec2(2.6,.75),0.);o=vec4(0.,0.,0.,.78*(1.-smoothstep(0.,.95,length(d))));}"}));return Y.rotation.x=-Math.PI/2,Y.position.y=.015,Y.renderOrder=2,n.add(Y),n.userData.luces=Array.from({length:11},(W,ue)=>[u-x/2-.15+ue*(x+.3)/10,w-.02-.07*Math.sin(ue/10*Math.PI*3)**2,g/2+.98]),n.userData.chi=[1.2,y+m+.45,-.45],n.userData.vent=[u,1.75,g/2+.9],n}function Ed(i){let e=new Xt,t=[],n=[],s=10;for(let c=0;c<=s;c++)t.push(c/s,0,0,c/s,1,0);for(let c=0;c<s;c++)n.push(c*2,c*2+2,c*2+1,c*2+1,c*2+2,c*2+3);e.setAttribute("position",new He(new Float32Array(t),3)),e.setIndex(n);let r=new St(new Float32Array(i*4),4),a=new St(new Float32Array(i*4),4);r.setUsage(Rn),a.setUsage(Rn),e.setAttribute("iA",r),e.setAttribute("iB",a),e.instanceCount=0;let o=0,l=new Fe(e,new at({glslVersion:vt,side:Et,uniforms:Ye,vertexShader:"in vec4 iA,iB;out vec2 u;out vec3 w;out float ti,li,so;uniform float t;void main(){float x=position.x,e=-.22+x*1.44;vec3 d=iB.xyz-iA.xyz;vec3 p=iA.xyz+d*e;float dn=max(-e,max(e-1.,0.));p.y-=.10*sin(clamp(e,0.,1.)*3.14159)+dn*1.1*length(d);p.y+=(position.y-.35)*.17+sin(x*9.-t*7.+iA.w*9.)*.018;vec2 h=normalize(vec2(-d.z,d.x)+1e-4);p.xz+=h*(sin(x*7.-t*6.+iA.w*9.)*.035);so=.8+.2*cos(x*9.-t*7.+iA.w*9.);u=vec2(x,position.y);ti=iA.w;li=iB.w;w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in vec3 w;in float ti,li,so;out vec4 o;uniform vec3 camP;${gr}${Is}void main(){float s=step(.5,fract(u.x*(ti<.5?5.:3.)+.25));vec3 R=vec3(.55,.012,.03),B=vec3(.80,.78,.75),c=ti>.8?mix(vec3(.03),R,s):mix(R,B,s);if(abs(u.x-.5)>.485)c=B*step(.4,fract(u.y*7.));c*=.85+.15*sin(u.y*70.);c*=so;float d=length(camP-w);c=c*(vec3(1.,.82,.62)*li*.75+vec3(.13,.13,.17)+dyn(w,vec3(0.,.5,.5)));o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}));return l.frustumCulled=!1,{M:l,limpia(){o=0},pon(c,h,d,f){o>=i||(r.array.set([c.x,c.y,c.z,d],o*4),a.array.set([h.x,h.y,h.z,f],o*4),o++)},sube(){e.instanceCount=o,l.visible=o>0,r.needsUpdate=a.needsUpdate=!0}}}function Cd(i){let e=[],t=[],n=[],s=[],a=(f,m,g,y,x)=>{let v=e.length/3;for(let w=0;w<=14;w++){let u=w/14*6.2832,_=Math.cos(u),S=Math.sin(u);e.push(_*m,f,S*m,_*y,g,S*y),t.push(_,.1,S,_,.1,S),n.push(x,x),w<14&&s.push(v+w*2,v+w*2+1,v+w*2+2,v+w*2+2,v+w*2+1,v+w*2+3)}};a(-.066,.026,.04,.0335,0),a(.04,.0335,.058,.0345,1),a(.058,.0345,.07,.0355,2);{let f=e.length/3;e.push(0,.058,0),t.push(0,1,0),n.push(1);for(let m=0;m<=14;m++){let g=m/14*6.2832;e.push(Math.cos(g)*.0345,.058,Math.sin(g)*.0345),t.push(0,1,0),n.push(1),m<14&&s.push(f,f+m+2,f+m+1)}}let o=new Xt;o.setAttribute("position",new He(new Float32Array(e),3)),o.setAttribute("normal",new He(new Float32Array(t),3)),o.setAttribute("kk",new He(new Float32Array(n),1)),o.setIndex(s);let l=new St(new Float32Array(i*4),4),c=new St(new Float32Array(i*4),4);l.setUsage(Rn),c.setUsage(Rn),o.setAttribute("iP",l),o.setAttribute("iL",c),o.instanceCount=0;let h=new Fe(o,new at({glslVersion:vt,side:Et,uniforms:Ye,vertexShader:"in float kk;in vec4 iP,iL;out vec3 n,w,q;out float k;out vec4 l;void main(){k=kk;l=iL;q=position;n=normal;vec3 p=position*1.12;float a=iP.w;p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*p.xy;w=p+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec3 n,w,q;in float k;in vec4 l;out vec4 o;uniform vec3 camP;${gr}${Is}void main(){vec3 N=normalize(n),V=camP-w;float d=length(V);V/=d;if(dot(N,V)<0.)N=-N;vec3 a=k<.5?mix(vec3(.80,.36,.03),vec3(.95,.55,.10),smoothstep(-.06,.04,q.y)):k<1.5?vec3(.92,.88,.78):vec3(.35,.36,.38);float I=l.w>9.?l.w-10.:l.w;vec3 L=normalize(l.xyz+vec3(0.,.0001,0.));float f=pow(1.-max(dot(N,V),0.),3.);vec3 c=a*(vec3(1.,.8,.55)*I*(max(dot(N,L),0.)*.5+.38)+vec3(.10,.11,.14)+dyn(w,N))+(k<.5?a*I*.25:vec3(0.))+vec3(1.,.9,.75)*(f*.30+pow(max(dot(N,normalize(L+V)),0.),60.)*1.2)*min(I,4.)*.5;o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}));h.frustumCulled=!1;let d=0;return{M:h,limpia(){d=0},pon(f,m,g,y,x){d>=i||(l.array.set([f,m,g,y],d*4),c.array.set(x,d*4),d++)},sube(){o.instanceCount=d,h.visible=d>0,l.needsUpdate=c.needsUpdate=!0}}}function Uu(i,e){let t=new Xt;t.setAttribute("position",new He(new Float32Array([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=new Float32Array(i*4);for(let o=0;o<i*4;o++)n[o]=Math.random();t.setAttribute("iR",new St(n,4)),t.instanceCount=i;let s=new Fe(t,new at({glslVersion:vt,side:Et,uniforms:{...Ye,o_:{value:new z},v_:{value:new z},s_:{value:new z(1,1,1)},k:{value:99},br:{value:1}},vertexShader:"in vec4 iR;out vec3 c,w;out float s;uniform float t,k;uniform vec3 o_,v_,s_;void main(){float e=k-iR.w*1.3;vec3 p=o_+(iR.xyz-.5)*s_;float f=(1.-exp(-max(e,0.)*1.6))/1.6;p+=(v_*(.35+iR.x*1.1)+vec3(iR.y-.5,iR.z*.7,iR.x-.5)*3.6)*f;p.y-=max(0.,max(e,0.)-.35)*(.75+iR.z*.75);p.x+=sin(e*(1.6+iR.y*2.)+iR.x*40.)*.28*min(1.,max(e,0.));p.z+=cos(e*(1.3+iR.z*2.)+iR.y*40.)*.28*min(1.,max(e,0.));float a=e*(4.+iR.x*7.)+iR.y*6.,b=iR.z*6.3+e*2.;vec3 q=position*vec3(.050,.032,0.)*(.8+iR.w*.7);q.yz=vec2(q.y*cos(a),q.y*sin(a));q.xz=mat2(cos(b),sin(b),-sin(b),cos(b))*q.xz;s=.55+.45*abs(cos(a));c=iR.x<.52?vec3(.72,.02,.05):vec3(.92,.90,.86);float y0=.03;if(e<0.||p.y<y0-.6)p.y=-90.;else p.y=max(p.y,y0);w=p+q;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec3 c,w;in float s;out vec4 o;uniform vec3 camP;uniform float br;${gr}${Is}void main(){float d=length(camP-w);vec3 q=c*(vec3(.95,.78,.60)*s*br+dyn(w,vec3(0.,1.,0.)));o=vec4(mix(q,fogC,1.-exp(-d*fogK)),1.);}`}));s.frustumCulled=!1,s.visible=!1;let r=s.material.uniforms,a=-99;return{M:s,tira(o,[l,c,h],[d,f,m],[g,y,x]=[1,1,1],v=1){a=o,r.o_.value.set(l,c,h),r.v_.value.set(d,f,m),r.s_.value.set(g,y,x),r.br.value=v},anda(o){let l=o-a;r.k.value=l,s.visible=l<16}}}var Nt=i=>document.querySelector(i),Nn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ht=(i,e,t)=>(t=Nn((t-i)/(e-i)),t*t*(3-2*t)),It=(i,e,t)=>i+(e-i)*t,Vl=77,ft=()=>(Vl=Vl*16807%2147483647)/2147483647,We=(i,e)=>i+(e-i)*ft(),Jt=i=>i[ft()*i.length|0],$M=new URLSearchParams(location.search),Ne=gd(),wn=Nt("#c"),nn=new Il({canvas:wn,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});nn.outputColorSpace=xs;nn.toneMapping=qn;nn.autoClear=!0;var Bi=matchMedia("(pointer:coarse)").matches,Tt=new Wi,it=new _n(68,1,.05,420),is=new _n;Tt.matrixWorldAutoUpdate=!0;var Sr=pd(nn),Zu=new rn(4,4,{type:fn,generateMipmaps:!0,minFilter:Xn,magFilter:Bt,depthBuffer:!0});Ye.ref.value=Zu.texture;var Oi=Math.min(devicePixelRatio||1,Bi?1.6:1.5),zl=0,kl=0;function Hl(){let i=innerWidth,e=innerHeight;nn.setPixelRatio(Oi),nn.setSize(i,e,!1),zl=Math.round(i*Oi),kl=Math.round(e*Oi),Sr.tam(zl,kl,Oi<1.2?2:4),Zu.setSize(Math.max(2,zl*.5|0),Math.max(2,kl*.5|0)),Ye.res.value.set(zl,kl),it.aspect=i/e,it.fov=i<e?70:56,it.updateProjectionMatrix()}addEventListener("resize",Hl);var Hu,Nd,Ud,kn,Yn={},ln,Lt,dn,Si,Us,Sn;var Pn,bi,Wl,A={},zn,tn={},rt=[];var Fd=["ladrillo","revoco","acera","asfalto","hormigon","liso","ventanas","bajos","mosaico","rotulos","cesped","fachada","dorsal","crema","losa","albero","calca","hojas","corteza_pl","corteza_ja","ruido","cielo","coche","furgon"],Od=["ladrillo","crema","acera","asfalto","losa","albero","hormigon","revoco"],Bd=["ventanas","bajos"],Rd=0,l_=Fd.length+Od.length+Bd.length+4+4+12,oi=()=>{Rd++,Nt("#carga i").style.transform=`scaleX(${Rd/l_})`},Ui="?v=12",vr=[["vendimos","Vendimos nuestra alma<br>por verte campe\xF3n"],["grandeza","Una historia de grandeza"],["protectoras","Protectoras de nuestra fe"],["guardianes","Guardianes de Nervi\xF3n"],["imperium","Imperium Nostrum"],["dueno","Due\xF1o y se\xF1or"]];async function c_(){let i=new ia,e=(s,r,a)=>i.loadAsync("tx/"+r+(r==="cielo"?".png":".webp")+Ui).then(o=>{o.wrapS=o.wrapT=Qs,o.anisotropy=s[0]==="L"?1:8,a&&(o.colorSpace=un),/^L[A-D]$/.test(s)&&(o.generateMipmaps=!1,o.minFilter=Bt,o.wrapS=o.wrapT=Vn),tn[s]=o,oi()}),t=Promise.all([["Jacquard","../../carne/jacquard24.woff2"]].map(([s,r])=>new FontFace(s,`url(${r})`).load().then(a=>document.fonts.add(a)).catch(()=>{}))).then(oi),n=new Promise(s=>{zn=new Image,zn.onload=()=>s(oi()),zn.onerror=()=>{zn=null,s(oi())},zn.src="../../carne/escudo.png?v=3"});await Promise.all([...Fd.map(s=>e(s,s,1)),...Od.map(s=>e(s+"_n",s+"_n",0)),...Bd.map(s=>e(s+"_e",s+"_e",0)),...vr.map(s=>e("tifo_"+s[0],"tifo_"+s[0],1)),...["A","B","C","D"].map(s=>e("L"+s,"L"+s,0)),t,n,Ne.trae("audio/"),Ul("mundo.gz"+Ui).then(s=>{Hu=Fl(s),kn=Hu.J.ex,oi()}),u_(),Ul("arboles.gz"+Ui).then(s=>{Ud=Fl(s),oi()}),fetch("coche.json"+Ui).then(s=>s.json()).then(s=>{A.coche=s,oi()}),fetch("furgon.json"+Ui).then(s=>s.json()).then(s=>{A.furgon=s,oi()}),fetch("mano.json"+Ui).then(s=>s.json()).then(s=>{A.mano=s,oi()}),Ul("gente2.gz"+Ui).then(s=>{Nd=Fl(s),oi()})])}async function u_(){let i=f=>new Promise((m,g)=>{let y=new Image;y.onload=()=>m(y),y.onerror=g,y.src=f+Ui}),[e,t]=await Promise.all([i("tx/gente.webp"),i("tx/gente_m.webp")]),n=1024,s=512,r=e.height/s,a=new Uint8Array(n*s*4*r),o=Ln(n,s,()=>{}),l=o.getContext("2d",{willReadFrequently:!0}),c=Ln(256,256,()=>{}),h=c.getContext("2d",{willReadFrequently:!0});for(let f=0;f<r;f++){l.drawImage(e,0,f*s,n,s,0,0,n,s);let m=l.getImageData(0,0,n,s).data;h.drawImage(t,0,f*256,256,256,0,0,256,256);let g=h.getImageData(0,0,256,256).data,y=f*n*s*4;for(let x=0;x<s;x++){let v=y+(s-1-x)*n*4;a.set(m.subarray(x*n*4,(x+1)*n*4),v);for(let w=0;w<n;w++)a[v+w*4+3]=w<512?g[((x>>1)*256+(w>>1))*4]:0}}let d=new vs(a,n,s,r);d.format=Cn,d.type=En,d.colorSpace=un,d.minFilter=Xn,d.magFilter=Bt,d.generateMipmaps=!0,d.anisotropy=4,d.needsUpdate=!0,tn.gente=d,oi()}function yr(i,e,t,n){if(e+=1.3,t<-166.6)return[.25,1,-.5,10+7.5*(.55+.45*Nn((-150-t)/60))];if(t<-139.5){let d=1e9,f=0;for(let m of[-143,-155.5])Math.abs(t-m)<d&&(d=Math.abs(t-m),f=m);return[0,2.6-1.3,f-t,10+2.2/(1+d*d*.25)+.12]}if(t<-131.5)return[0,1,.2,12];let s=0,r=0,a=0,o=0,l=(d,f,m,g)=>{let y=d-i,x=f-e,v=m-t,w=y*y+x*x+v*v,u=Math.sqrt(w),_=g/(w+1);s+=y/u*_,r+=x/u*_,a+=v/u*_,o+=_};for(let d of kn.farolas)Math.abs(d[2]-t)<30&&l(d[0],d[1],d[2],d[3]*.052*3.2/3.1);let[c,h]=kn.bar;if(t<c+3&&t>c-h-3)for(let d=0;d<4;d++)l(9.2,2.6,c-2.5-d*4,5.5);for(let d of kn.puestos)l(d[0],2.3,d[1]+.6,7);if(t<-112)for(let d=-3;d<4;d++)l(d*5,5.2,-129,16);return[s,r+.25,a,Math.min(8.5,o*.95+.1)]}var h_=[0,1,2,3,4,6,7,8,1,4,2,0],Pd=[9,10,11],_a=[.7,.68,.65],yi=[.5,.012,.03],zd=[[.03,.032,.04],[.035,.05,.1],[.2,.2,.2],[.09,.09,.1],[.42,.41,.39],[.17,.02,.03]];function Zt(i){let e=i.k??Jt([0,0,0,0,2,2,1,3]),t=i.v&&i.v[3]===4,n=i.jug?14:t?13:e===1?Jt([5,5,4,7]):e===2?Jt(Pd):e===3?12:Jt(h_),s=ft(),r=1,a=s<.4?_a:s<.76?yi:null;a||(s<.83?(r=2,a=yi):(r=3,a=Jt(zd))),i.c1&&(a=i.c1,r=3);let o=i.jug||t||i.ven?0:ft()<.52?ft()<.6?1:ft()<.7?2:3:0,l=r===1?a===_a?1:0:r===2?0:2,c=n===12||i.jug?void 0:Pd.includes(n)?l===1?6:l===0?5:10:l===1?Jt([2,14]):l===0?Jt([0,3,7,13,12]):n===5?4:Jt([1,8,11]),h=We(.9,1.1),d=i.v?i.v[0]:ft(),f=ft(),{k:m,c1:g,c2:y,v:x,...v}=i;return n===12&&v.a===3&&(v.a=2),n===12&&(v.ben=!1),{k:n,co:c,a:0,f,e:n===12?We(.96,1.12):We(.96,1.05),x:0,y:0,z:0,r:0,c1:[a[0]*h,a[1]*h,a[2]*h,ft()],c2:[0,0,0],vel:0,vf:1,...v,v:[d,0,0,t?4:0],ro_:[i.bfl?0:o,i.anti?9:r,0,0]}}var Wu=(i,e)=>e>-97.8?Math.abs(i)>5?.14:0:e>-106?0:.14,qu=[[8.7,-111.9,-.42],[-19.6,-112.6,.55],[20.4,-113.6,-.5]],Ls=i=>Zt({a:ft()<.4?1:0,vel:We(.95,1.4),mv:1,...i});function f_(){for(let n=0;n<26;n++)rt.push(Zt({x:0,z:0,zo:"P",pe:1,dx:-2.5+n%5*.95+We(-.2,.2),dz:-(n/5|0)*1.05+We(-.2,.2),a:0,vf:1,r:Math.PI,ben:n===22||n===4,bd:n%4===1,bom2:n===7,bfl:n%4!==1&&n%3===0&&n!==7&&n!==22&&n!==4}));for(let n=0;n<9;n++)rt.push(Ls({x:We(-2.6,2.6),z:We(-80,12),zo:"A",lim:[-95,14],vel:We(3,3.7),r:Math.PI,a:0,cor2:1}));for(let n=0;n<28;n++){let s=n%2?1:-1,r=We(-90,8);if(s>0&&r<-33&&r>-57)continue;let a=2+(ft()*3|0),o=s*We(6.7,7.3);for(let l=0;l<a;l++){let c=l/a*6.28+ft();rt.push(Zt({x:o+Math.sin(c)*.5,z:r+Math.cos(c)*.62,r:c+Math.PI,a:Jt([2,2,3,3,4]),vf:We(.5,.9),zo:"A"}))}}{let n=(kn.balcones||[]).filter(s=>Math.abs(s[0])<40&&s[1]<17);for(let s=0;s<n.length;s++)if(s%7===2||s%7===5){let r=n[s];rt.push(Zt({x:r[0],y:r[1],z:r[2]+We(-.5,.5),r:(r[3]===3?Math.PI:r[3]===2?0:r[3]*Math.PI/2)+We(-.4,.4),a:Jt([5,5,4,2]),vf:We(.7,1.1),zo:r[2]<-92?"B":"A",fijo:1,bd:s%14===2}))}}for(let n=0;n<128;n++){let s=ft()<.5?-1:1,r=ft()<.62,a=r?s*We(1.7,2.9):s*We(6.6,7.7),o=We(-92,8);rt.push(Ls({x:a,z:o,x0:a,zo:"A",lim:[-95,12],r:Math.PI})),ft()<.45&&rt.push(Ls({x:a+We(.5,.62)*(a>0?1:-1)*(r?.9:-.9),z:o+We(-.2,.2),zo:"A",lim:[-95,12],vel:rt[rt.length-1].vel,r:Math.PI,k:Jt([2,3,0])}))}for(let n=0;n<5;n++)rt.push(Ls({x:We(6.4,7.4)*(n%2?1:-1),z:We(-80,0),zo:"A",lim:[-92,12],r:0,at:1}));kn.mesas.forEach((n,s)=>{let r=s===6||s===7?4:3+(ft()*2|0),a=ft()*6;for(let o=0;o<r;o++){let l=a+o/r*6.28;s===7&&(l=[-2.7,-1.75,-.8,.35][o]);let c=We(.66,.78),h=n[0]+Math.sin(l)*c,d=n[2]+Math.cos(l)*c;rt.push(Zt({x:h,z:d,y:0,r:l+Math.PI+We(-.3,.3),a:ft()<.6?3:2,vf:We(.5,.8),zo:"A",bar:1,am:s===7,...s===7?{a:3,k:[0,2,0,0][o],e:1}:{k:Jt([0,0,2,0,1])}}))}});let[i]=kn.bar;for(let n=0;n<8;n++)rt.push(Zt({k:Jt([0,0,2,1]),x:We(9.2,11.6),z:i-2-n*1.7,r:Math.PI/2+We(-.5,.5),a:Jt([2,3]),vf:We(.5,.8),zo:"A"}));for(let n=0;n<3;n++)rt.push(Zt({x:13.2,z:i-5-n*3.2,r:-Math.PI/2,a:2,vf:.8,zo:"A",c1:[.72,.71,.69,0]}));for(let n=0;n<9;n++){let s=n%2?1:-1;rt.push(Zt({x:s*7.5,z:-4-n*7.4,r:-s*Math.PI/2+We(-.6,.6),a:2,vf:.6,zo:"A"}))}for(let n=0;n<230;n++){let s=n%3>0,r=We(-58,30);if(Math.abs(r)<1.5&&!s)continue;let a=s?We(-109.4,-106.4):We(-97.4,-95.2);!s&&r>-17&&r<9||rt.push(Zt({x:r,z:a,r:s?0:Math.PI,a:Jt([2,4,5,5]),vf:We(.8,1.15),zo:"B",fan:1,ben:n%25===7,bd:n%11===3,bfl:n%4===0}))}for(let n=0;n<250;n++){let s=We(-26,26);rt.push(Ls({x:s,z:We(-131,-107),zo:"B",lim:[-130.5,-107],r:Math.PI,exp:1}))}for(let n=0;n<62;n++){let s=We(-20,20),r=We(-126,-108);if(!(Math.abs(s-ya(-r))<2.1||[[-7.6,-116.8],[9.4,-119.4]].some(a=>Math.abs(s-a[0])<3.4&&Math.abs(r-a[1])<2.9)||qu.some(a=>Math.abs(s-a[0])<4.6&&Math.abs(r-a[1])<4.2)||s>-5.5&&s<2&&r<-121))for(let a=0;a<3+(ft()*2|0);a++){let o=a*1.7+ft();rt.push(Zt({x:s+Math.sin(o)*.75,z:r+Math.cos(o)*.75,r:o+Math.PI,a:Jt([2,2,3,1]),vf:.6,zo:"B"}))}}kn.puestos.forEach(([n,s],r)=>{rt.push(Zt({x:n,z:s-.95,r:0,a:2,vf:.7,zo:"B",k:r?2:1,ven:1}));for(let a=0;a<3;a++)rt.push(Zt({x:n+(r?1:-1)*(.3+a*.62),z:s+1.95+We(0,.2),r:Math.PI+We(-.3,.3),a:2,vf:.6,zo:"B"}))});for(let n=0;n<184;n++){let s=n/8|0,r=n%8;rt.push(Zt({x:-90,z:-102,zo:"B",cor:1,de:1.25+s*1.22+We(-.18,.18),la:(r-3.5)*.86+We(-.16,.16),a:4,vf:1.1,ben:n%23===4,bd:n%8===5,ocu:!0,k:s<1?Jt([0,0,2]):Jt([0,0,0,2,0,3,1]),bom:n===11,bfl:n%23!==4&&n%8!==5&&n%3===0&&n!==11}))}qu.forEach(([n,s,r],a)=>{let o=Math.cos(r),l=Math.sin(r),c=(h,d)=>[n+o*h+l*d,s-l*h+o*d];{let[h,d]=c(-.5+a*.3,.15);rt.push(Zt({x:h,z:d,yo:.72,r,a:2,vf:.8,zo:"B",k:a%2?2:1,ven:1,cap:1}))}for(let h=0;h<5+a%2;h++){let[d,f]=c(-.6+h*.12+We(-.1,.1),1.75+h*.78);rt.push(Zt({x:d,z:f,r:r+Math.PI+We(-.35,.35),a:2,vf:.6,zo:"B",k:Jt([0,0,2,1])}))}for(let h=0;h<3;h++){let[d,f]=c(1.9+We(-.2,.4)+h*.5,1.7+We(0,.8));rt.push(Zt({x:d,z:f,r:r+We(-1,4),a:Jt([3,2]),vf:.6,zo:"B",k:Jt([0,2,0])}))}});for(let[n,s]of[[8.6,-104.7],[9.5,-104.6],[10.4,-104.7],[11.3,-104.6],[18,-104.5],[18.8,-104.4],[-22.5,-96.4],[-21.7,-96.4],[-20.9,-96.5],[-20.1,-96.4],[2.55,-87.3],[2.6,-86.3],[2.55,-85.2],[-1.2,-129.6],[7.2,-129.6],[8.1,-129.5]])rt.push(Zt({x:n,z:s,zo:"B",r:n>2&&n<3?-Math.PI/2+We(-.15,.15):s<-100?We(-.2,.2):Math.PI+We(-.2,.2),a:2,vf:.35,k:0,e:1.05,v:[We(0,.4),0,0,4],anti:1,c2:[.012,.017,.04]}));for(let n of[-5.6])for(let s=0;s<4;s++)rt.push(Ls({x:n+We(-.1,.1),z:-129-s*1.6,zo:"C",lim:[-139,-128],r:Math.PI,vel:.55}));for(let n=0;n<5;n++)rt.push(Ls({x:n%2?2:4.05,z:-141-n*4.3,zo:"C",lim:[-159,-140.4],r:Math.PI,k:[0,3,2,0,1][n]}));for(let n=0;n<=10;n++){let s=-175+n*.77+.3,r=1.2+n*.31;for(let a=-5.4;a<11.6;a+=.6)a>1.95&&a<4.1||Math.hypot(a-3,s+167.6)>8.6||ft()<.05||rt.push(Zt({x:a+We(-.06,.06),z:s+We(-.05,.05),y:r,r:Math.PI+We(-.12,.12),a:Jt([2,2,4]),vf:We(.85,1.15),zo:"D",gr:1,ff:1,bfl:ft()<.55}))}let e=(n,s,r,a)=>rt.push(Zt({x:n,z:s,y:0,k:0,a:0,vel:0,c1:[...r,0],c2:a,zo:"D",jug:1,e:1.03,r:ft()*6,x0:n,z0:s,w:We(.3,.8),v:[ft()*.6,0,0,1]})),t=-234.5;[[0,49],[-22,33],[-8,37],[8,37],[22,33],[-13,20],[0,24],[13,20],[-20,3],[1.5,1.2],[20,4]].forEach(([n,s],r)=>{e(n,t-s,r?[.8,.79,.77]:[.75,.55,.05],r?[.72,.71,.69]:[.05,.05,.05]),e(-n*.92,t+s*.95+(s<2?7:0),r?[.03,.3,.1]:[.55,.45,.04],[.6,.59,.57])})}function d_(i=1){let s=[],r=(R,N,U,V,X,H,j,q)=>{let ee=Math.hypot(U-R,V-N),Y=ee/.56|0;for(let W=0;W<Y;W++){let ue=(W+.5)/Y;q(R+(U-R)*ue+X*j,-234.5+N+(V-N)*ue+H*j,Math.atan2(-X,-H),ue,ee)}},o=(R,N,U,V)=>{let X=R,H=(j,q,ee,Y,W)=>{if(!(ft()>.955*i)){if(Y<4){let ue=(Y%2?68:105)*Math.abs(W-.5),D=(ue+13.2/2)%13.2;if(Math.abs(D-13.2/2)<.62)return}else if(Math.abs(W-.5)*X*1.57<.6)return;if(U&&V>=9&&V<14&&Y<4){let ue=(Y%2?68:105)*(W-.5),D=(ue%13.2+13.2)%13.2;if(Math.abs(D-13.2/2)<1.35)return}U===0&&Math.hypot(j-3,q+167.6)<8.6&&q<-166||q>-167&&U===0&&Math.abs(j-3)<2.6||s.push([j+We(-.1,.1),N,q+We(-.08,.08),ee,Y,W,U,V])}};r(34,-52.5,34,52.5,1,0,R,(j,q,ee,Y)=>H(j,q,ee,0,Y)),r(34,52.5,-34,52.5,0,1,R,(j,q,ee,Y)=>H(j,q,ee,1,Y)),r(-34,52.5,-34,-52.5,-1,0,R,(j,q,ee,Y)=>H(j,q,ee,2,Y)),r(-34,-52.5,34,-52.5,0,-1,R,(j,q,ee,Y)=>H(j,q,ee,3,Y)),[[34,52.5,0],[-34,52.5,1],[-34,-52.5,2],[34,-52.5,3]].forEach(([j,q,ee])=>{let Y=R*1.5708/.56|0;for(let W=0;W<Y;W++){let ue=(ee+(W+.5)/Y)*Math.PI/2;H(j+Math.cos(ue)*R,-234.5+q+Math.sin(ue)*R,Math.atan2(-Math.cos(ue),-Math.sin(ue)),4+ee,W/Y)}})};for(let R=0;R<22;R++)o(7.45+R*.78,1.25+(7.45+R*.78-7)*.4,0,R);for(let R=0;R<27;R++)o(23.6+R*.82,11.9+(.6+R*.82)*.7217,1,R);let l=s.length,c=new Xt;c.setAttribute("position",new He(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)),c.setIndex([0,1,2,0,2,3]);let h=new Float32Array(l*4),d=new Float32Array(l*4),f=new Uint8Array(l*4),m=Ln(170,27,(R,N,U)=>{R.fillStyle="#fff",R.fillRect(0,0,N,U),R.fillStyle="#c00",R.fillRect(0,0,N,2),R.fillRect(0,U-2,N,2),R.font='600 21px "Barlow Condensed",sans-serif',R.textAlign="center",R.textBaseline="middle",R.fillText("CASTA Y CORAJE",N/2,U/2+1.5,150)}).getContext("2d").getImageData(0,0,170,27).data;s.forEach((R,N)=>{h.set(R.slice(0,4),N*4);{let q=R[4]===6&&R[6]===1&&R[5]<.55;d.set([ft()*15|0,ft(),ft(),q?1:0],N*4)}let U,[,,,,V,X,H,j]=R;if(V===3&&H){let q=Nn(X*170|0,0,169),ee=26-j;U=m[(ee*170+q)*4+1]<120}else V>=4?U=H?(X*8|0)%2===0:j%6<3:V===3?U=(X*16|0)%2===0:U=(X*22+(H?.5:0)|0)%2===0;f.set(U?[178,8,22,255]:[232,228,220,255],N*4)});let g=new St(h,4),y=new St(d,4),x=new St(f,4,!0);c.setAttribute("iP",g),c.setAttribute("iB",y),c.setAttribute("iC",x),c.instanceCount=l;let v="in vec4 iP,iB,iC;uniform float t,exc,tarj,inf;uniform vec3 camP;",w="uniform vec3 fogC;uniform float fogK;",u=new at({glslVersion:vt,uniforms:{...Ye,tC:{value:A.tex}},vertexShader:v+"out vec2 u;out float d,l,ty,ro_;flat out float vi;void main(){vi=iB.w;ro_=inf*smoothstep(-186.,-168.,iP.z)*(1.-smoothstep(22.,42.,abs(iP.x)))*(.70+.30*sin(t*17.+iP.x*.35)*sin(t*11.+iP.z*.5));vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w)));float s=t*(1.7+iB.y*.6)*3.14159+iB.z*6.28;float an=step(iB.z,exc*1.05)*(1.-iB.w);p.y+=abs(sin(s))*.16*an*exc;vec2 q=position.xy;float lado=iB.y>.5?1.:-1.;q.x+=lado*position.y*(sin(t*2.6+iP.x*.10+iP.z*.10)*.13+sin(s*.5)*.05)*exc*(1.-iB.w);p.xz+=vec2(v.y,-v.x)*q.x*lado;p.y+=q.y;float f=an>.5&&sin(s*.5)>-.35?2.:0.;if(fr<-.1)f+=1.;u=vec2((iB.x+position.x/1.15+.5)/16.,(f+position.y/2.3)/8.);l=.42+.95*iB.y*iB.y;d=length(camP-p);ty=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in float d,l,ty,ro_;flat in float vi;out vec4 o;uniform sampler2D tC;${w}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 k0=c.rgb/max(c.a,.01);if(vi>.5&&k0.r>2.4*k0.g)k0=vec3(k0.g,k0.r*.62,k0.g*1.6);vec3 k=k0*l*3.6*mix(.16,1.15,smoothstep(.75,1.75,ty));k=mix(k,k*vec3(1.5,.42,.36)+vec3(1.,.035,.02)*dot(k0,vec3(.4))*2.4*smoothstep(.5,1.7,ty),ro_);o=vec4(mix(k,fogC,1.-exp(-d*fogK)),1.);}`}),_=new Fe(c,u);_.frustumCulled=!1;let S=new Xt;S.setAttribute("position",new He(new Float32Array([-.55,-.075,0,.55,-.075,0,.55,.075,0,-.55,.075,0]),3)),S.setIndex([0,1,2,0,2,3]),S.setAttribute("iP",g),S.setAttribute("iB",y),S.setAttribute("iC",x),S.instanceCount=l;let b=new Fe(S,new at({glslVersion:vt,side:Et,uniforms:Ye,vertexShader:v+"out vec3 c;out float d,sx;void main(){sx=position.x;float k=smoothstep(0.,1.,clamp(tarj*1.7-iB.z*.7,0.,1.));vec3 p=iP.xyz;float a=iP.w;vec3 n=vec3(sin(a),0.,cos(a)),x=vec3(cos(a),0.,-sin(a));p+=n*.25+vec3(0.,1.05+k*.98+sin(t*2.6+iB.y*6.+p.x*.3+p.z*.2)*.03,0.);p+=x*position.x+normalize(vec3(0.,1.,0.)*(.85)+n*-.35)*position.y;c=mix(vec3(.72,.02,.06),vec3(.90,.88,.86),step(.62,iB.y));if(iB.w>.5)c=vec3(.03,.42,.16);d=length(camP-p);if(iB.z>.86)k=0.;c*=.88+.22*iB.y;if(k<.02)p=vec3(0.,-90.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec3 c;in float d,sx;out vec4 o;${w}void main(){vec3 k=abs(sx)>.34&&fract(sx*9.)>.5?vec3(.92,.9,.88)-c*.6:c;o=vec4(mix(k*k*3.0,fogC,1.-exp(-d*fogK)),1.);}`}));b.frustumCulled=!1,b.visible=!1;let p=new Xt,M=Bi?5:7,C=[],P=[];for(let R=0;R<=M;R++)C.push(R/M-.5,0,0,R/M-.5,1,0);for(let R=0;R<M;R++)P.push(R*2,R*2+2,R*2+1,R*2+1,R*2+2,R*2+3);p.setAttribute("position",new He(new Float32Array(C),3)),p.setIndex(P);{let R=[];for(let V=0;V<l;V++)d[V*4+3]<.5&&ft()<(Bi?.58:.72)&&R.push(V);let N=new Float32Array(R.length*4),U=new Float32Array(R.length*4);R.forEach((V,X)=>{N.set(h.subarray(V*4,V*4+4),X*4),U.set(d.subarray(V*4,V*4+4),X*4)}),p.setAttribute("iP",new St(N,4)),p.setAttribute("iB",new St(U,4)),p.instanceCount=R.length}let I=new Fe(p,new at({glslVersion:vt,side:Et,uniforms:Ye,vertexShader:v+"out vec2 u;out float d,ti,so,ro_;void main(){float x=position.x,a=iP.w;vec3 X=vec3(cos(a),0.,-sin(a)),Z=vec3(sin(a),0.,cos(a));float w=t*(2.3+iB.y*1.1)+iB.z*6.28+iP.x*.12,k=clamp(exc*1.7-iB.z*.45,0.,1.)*(1.-smoothstep(.05,.5,tarj));vec3 p=iP.xyz+Z*.18;float g=sin(w)*.34;p+=X*(x*1.12*cos(g)+sin(w)*.20);p.y+=1.55+.62*k+x*sin(g)*1.05-.30*(.25-x*x)+abs(sin(w*1.5))*.10*exc+position.y*.21+sin(x*9.-t*8.+iB.z*9.)*.045;p+=Z*sin(x*8.-t*7.+iB.z*9.)*.07;so=.78+.30*cos(x*9.-t*8.+iB.z*9.);u=vec2(x+.5,position.y);ti=fract(iB.y*7.3+iB.x*.13);d=length(camP-p);ro_=inf*smoothstep(-186.,-168.,iP.z)*(1.-smoothstep(22.,42.,abs(iP.x)));if(k<.03)p=vec3(0.,-90.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in float d,ti,so,ro_;out vec4 o;${w}void main(){vec3 R=vec3(.60,.012,.035),B=vec3(.86,.83,.79);float s=ti<.5?step(.5,fract(u.x*4.+.25)):ti<.75?step(.30,abs(u.y-.5)):step(.36,abs(u.x-.5));vec3 c=mix(R,B,s)*so*1.55;c=mix(c,c*vec3(1.5,.5,.42)+vec3(.35,.01,.01),ro_);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}));I.frustumCulled=!1,A.bfs=I;{let R=[];for(let N=0;N<l;N++){let U=s[N];d[N*4+3]>.5||U[2]>-186&&U[6]===0&&Math.abs(U[0])<30||ft()>(Bi?.055:.085)||R.push([U[0],U[1]+2.35+ft()*.3,U[2],ft()<.62?1:0,ft(),ft()])}A.ban2=Bl(R),A.ban2.material.uniforms.kb.value=.25,A.ban2.visible=!1,Tt.add(A.ban2)}A.n=l,A.g=new Ot,A.g.add(_,b,I),A.car=b,A.g.visible=!1,Tt.add(A.g)}function p_(){let i=new rn(2048,2048,{generateMipmaps:!0,minFilter:Xn,type:fn,depthBuffer:!0}),e=new ji(-.575,18.4-.575,18.4,0,.1,20);e.position.set(0,0,8);let t=new Wi,n=[];Vl=991;let s=[.03,.03,.04],a=[[1,yi,1,0],[2,s,3,1],[0,_a,1,0],[7,yi,3,0],[5,[.13,.13,.14],3,1],[10,yi,1,0],[11,_a,1,2],[4,yi,1,1],[8,s,3,0],[1,yi,2,0],[9,yi,3,1],[0,zd[1],3,0],[3,yi,1,0],[2,yi,1,0],[4,_a,1,1],[6,[.03,.26,.09],3,0]].map(([l,c,h,d])=>({...Zt({}),k:l,co:void 0,e:1,c1:[...c,.3+l*.05],ro_:[d,h,0,0]}));for(let l=0;l<8;l++)a.forEach((c,h)=>n.push({...c,x:h*1.15,y:l*2.3+.03,z:0,r:l%2?Math.PI:0,a:0,fila:l<2?h%4===1?6:2:l<4?h%4===0?5:h%4===3?7:4:0,f:l<4?l<2?h*.13%1:h%4===0?.5:h%4===3?.3:.42:l<6?.12:.62,l:[.3,1,.8,14]}));let o=ln.grupo.parent;t.add(ln.grupo),ln.pinta(n,{x:9,z:9},{x:0,z:0},99,99,199),ln.mats.forEach(l=>l.uniforms.imp.value=1),ln.som.visible=!1,nn.setRenderTarget(i),nn.setClearColor(0,0),nn.clear(),nn.render(t,e),nn.setRenderTarget(null),ln.mats.forEach(l=>l.uniforms.imp.value=0),o&&o.add(ln.grupo),A.tex=i.texture,ln.lejanos.uniforms.tC.value=i.texture}function Id(i,e,t,n=1){return new Fe(new $t(e,t),new at({glslVersion:vt,uniforms:{m:{value:i},k:{value:n}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D m;uniform float k;void main(){o=vec4(texture(m,u).rgb*k,1.);}"}))}function m_(){let i=(h,d,f)=>{let m=new Qi(.1,300,new Cs(128,{type:fn,generateMipmaps:!0,minFilter:Xn}));return m.position.set(0,h,d),m},e=i(1.7,-30),t=i(2.2,-103),n=i(1.6,-137);for(let[h,d]of[["A",e],["B",t],["C",n],["D",n]])Yn[h]=fd(Hu,h,tn,d.renderTarget.texture),Tt.add(Yn[h]);let s=new Fe(new ii(390,24,16),new at({glslVersion:vt,side:hn,depthWrite:!1,uniforms:{...Ye,cr:{value:.5},m:{value:tn.cielo}},vertexShader:"out vec3 d;void main(){d=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:"precision highp float;in vec3 d;out vec4 o;uniform float cr;uniform sampler2D m;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}float fb(vec2 p){return n(p)*.5+n(p*2.03+7.)*.25+n(p*4.1+3.)*.125+n(p*8.3)*.06;}void main(){vec3 v=normalize(d);float y=asin(clamp(v.y,0.,1.))/1.5708,x=.5-atan(-v.z,v.x)/6.28318;vec3 c=textureGrad(m,vec2(x,y*.994+.004),dFdx(vec2(v.x,y))*.2,dFdy(vec2(v.x,y))*.2).rgb;c+=(h(gl_FragCoord.xy)-.5)/200.;c=max(c,0.);c=c*c*2.5;float g=dot(c,vec3(.3,.5,.2));c=mix(c,vec3(.075,.07,.07),smoothstep(-.004,-.03,v.y));o=vec4(c*cr,1.);}"}));s.frustumCulled=!1,s.renderOrder=-1,Tt.add(s),A.cielo=s,ln=dd(Nd,yr,tn),p_(),Tt.add(ln.grupo),Vl=77,f_(),d_(Bi?.94:1),A.co_=Pu(kn.coches,e.renderTarget.texture,yr,A.coche,tn.coche),Tt.add(A.co_),A.arb=md(Ud,kn.arboles,tn,yr),Wl=A.arb.G,Tt.add(Wl),A.arb.pon(0,-60,0,-1,1),Lt=Ru(900),dn=Ru(420,"humo"),A.vs=Cd(60),A.tz=Ed(70),Tt.add(A.tz.M),A.pp=Uu(420),A.p2=Uu(900),Tt.add(A.vs.M,A.pp.M,A.p2.M),Tt.add(Lt.M,dn.M),Si=Iu(t.renderTarget.texture,A.furgon,tn.furgon),Si.visible=!1,Tt.add(Si),A.fur=[[15.2,-105,Math.PI],[21.6,-105,Math.PI],[-26,-96.75,0],[4.05,-86.2,Math.PI/2]].map(([h,d,f])=>{let m=Iu((h>4.5||h<0?t:e).renderTarget.texture,A.furgon,tn.furgon);return m.position.set(h,h<-20?.14:0,d),m.rotation.y=f,Tt.add(m),m}),A.cam=[["SERRANITOS",[.5,.03,.05],[["Serranito","6,50"],["Montadito","3,00"],["Papas bravas","4,00"],["Cerveza","2,50"],["Refresco","2,00"]]],["PAPAS AS\xC1S",[.78,.72,.62],[["Papa as\xE1","6,00"],["Con de todo","7,50"],["Camperos","6,00"],["Cerveza","2,50"],["Agua","1,50"]]],["LA PLANCHA",[.06,.1,.13],[["Hamburguesa","7,00"],["Perrito","4,50"],["Lomo","5,50"],["Cerveza","2,50"],["Refresco","2,00"]]]].map((h,d)=>{let f=Ad(...h),[m,g,y]=qu[d];f.position.set(m,.14,g),f.rotation.y=y,Tt.add(f),f.updateMatrixWorld();let x=v=>f.localToWorld(new z(...v));return f.userData.L=f.userData.luces.map(x),f.userData.C=x(f.userData.chi),f.userData.V=x(f.userData.vent),f}),A.pc=bd(ai(Du(0,zn))),A.pc.visible=!1,Tt.add(A.pc),A.bo=[Nu(),Nu()],A.bo.forEach(h=>{h.visible=!1,Tt.add(h)}),A.tf=Td(tn.tifo_vendimos),Tt.add(A.tf),A.ca=new Ot,[[-15,0,1],[-35,2,3],[-60,4,5],[-82,1,0]].forEach(([h,d,f],m)=>{let g=new Fe(new zt(.02,.02,16.4,5),Ni({c:[.1,.1,.1]}));g.rotation.z=Math.PI/2,g.position.set(0,15.3,h),A.ca.add(g),[[-4.55,d],[4.55,f]].forEach(([y,x])=>{let v=new Fe(new $t(3.7,6.07),Ni({map:tn["tifo_"+vr[x][0]],dos:1,li:[.4,.32,.26],am:[.2,.18,.18],l:[.1,.3,1]}));v.geometry.translate(0,-3.05,0),v.position.set(y,15.25,h+.03),v.userData.f=x,A.ca.add(v)})});{let h=new Ot,d=(g,y=1)=>Ni({c:g,li:[.46*y,.4*y,.34*y],am:[.15,.15,.18]}),f=new zt(.27,.27,4.4,28,24);{let g=f.attributes.position;for(let y=0;y<g.count;y++){let x=g.getX(y),v=g.getY(y),w=g.getZ(y),u=Math.atan2(w,x),_=Math.min(...[-1.6,-.55,.55,1.6].map(b=>Math.abs(v-b))),S=1+.035*Math.sin(u*3+v*2.3)+.02*Math.sin(u*7-v*5)-.1*Math.exp(-_*_*120);Math.hypot(x,w)>.1&&(g.setX(y,x*S),g.setZ(y,w*S))}f.computeVertexNormals()}h.add(new Fe(f,d([.6,.565,.5])));let m=new Fe(new zt(.285,.285,.34,28,1,!0),Ni({map:tn.tifo_vendimos,li:[.5,.45,.4],am:[.14,.14,.16]}));m.position.y=2.03,h.add(m);for(let g of[-1.6,-.55,.55,1.6]){let y=new Fe(new zt(.262,.262,.05,24,1,!0),d([.05,.05,.055]));y.position.y=g,h.add(y)}h.rotation.set(0,.35,Math.PI/2),h.position.set(-1.9,.41,-123.4),A.ca.add(h),A.rollo=m}Tt.add(A.ca);for(let[h,d,f]of[[-.9,-122.1,.25],[-1.9,-122.3,.35],[-3.1,-122.7,.6],[-3.9,-123.7,1.4]])rt.push(Zt({x:h,z:d,zo:"B",r:f,a:h>-1?2:4,vf:.7,k:0,bri:1,v:[.2,0,0,h>-2?1:3]}));A.nb=rt.filter(h=>h.bd).length,A.b2=Bl(Array.from({length:A.nb},(h,d)=>[0,-50,0,d%5<3?1:0,ft(),ft()])),A.b2.material.uniforms.al.value=1,A.b2.material.uniforms.kb.value=.12,Tt.add(A.b2),A.fa=new Ot,A.fa.add(wd(tn.rotulos)),Tt.add(A.fa);{let h=[];for(let d=0;d<8;d++)for(let f=-29;f<30;f+=.95)Math.abs(f-3)<1.3||d>4&&Math.abs(f-3)<5||ft()<.22||h.push([f+We(-.3,.3),1.2+d*.31+2.5+We(-.1,.25),-175+d*.77+.3,Math.abs(f)<7?1:0,ft(),ft()]);A.ban=Bl(h),A.ban.visible=!1,Tt.add(A.ban),rt.push(Zt({x:-.35,z:-176.05,y:2,r:.12,a:2,vf:.9,k:0,zo:"D",c1:[.03,.03,.035,.9],v:[.2,1,0,0],cap:1}))}A.mar=Ln(1024,640,()=>{}),A.mt=ai(A.mar);let r=Id(A.mt,12.4,7.75,7);r.position.set(9,35.8,-333.98),A.pan=r,Tt.add(r),kd("45:00".replace("45","00"));{let h=[];for(let f of[1,-1]){let m=-234.5+52.5*f,g=m+2*f;for(let y=0;y<=24;y++){let x=-3.66+y*7.32/24;h.push(x,2.44,m,x,2,g,x,2,g,x,0,g)}for(let y=0;y<=8;y++){let x=y*.25;h.push(-3.66,x,g,3.66,x,g);for(let v of[-3.66,3.66])h.push(v,Math.min(x*1.22,2.44),m,v,x,g)}}let d=new Ht;d.setAttribute("position",new He(new Float32Array(h),3)),A.red=new Gr(d,new sr({color:new et(1.5,1.5,1.5),transparent:!0,opacity:.45})),Tt.add(A.red)}let a=new Fe(new ii(.11,14,10),new Yi({color:new et(4,4,4)}));a.position.set(0,.11,-234.5),Tt.add(a),A.ba=a,Tt.add(it),Us=new Ot,it.add(Us),Sn=Md(),Sn.p=Lu(A.mano,tn.gente),Sn.p.scale.setScalar(1.16),Sn.p.position.set(.004,-.012,0),Sn.g=new Ot,Sn.g.add(Sn,Sn.p),Us.add(Sn.g),Sn.g.visible=!1,bi=new Ot;let o=Ln(640,1e3,(h,d,f)=>{let m=h.createLinearGradient(0,0,d,f);m.addColorStop(0,"#c91226"),m.addColorStop(1,"#6d0711"),h.fillStyle=m,h.fillRect(0,0,d,f),h.fillStyle="rgba(255,255,255,.07)";for(let g=0;g<9;g++)h.fillRect(g*150-60,0,60,f);zn&&h.drawImage(zn,d/2-zn.width/zn.height*360/2,150,zn.width/zn.height*360,360),h.fillStyle="#fff",h.textAlign="center",h.font="92px Jacquard",h.fillText("Casta y coraje",d/2,640),h.font='600 46px "Barlow Condensed",sans-serif',h.fillText("PUERTA 23 \xB7 GOL NORTE",d/2,730),h.fillText("GRADA BAJA \xB7 DERBI",d/2,790),h.globalAlpha=.75,h.font='600 34px "Barlow Condensed",sans-serif',h.fillText("ACERCA EL CARN\xC9 AL LECTOR",d/2,900)}),l=Id(ai(o),.068,.106,1.25);l.position.set(-.004,.04,.006),l.rotation.x=-.05;let c=Lu(A.mano,tn.gente);bi.add(l,c),Us.add(bi),bi.visible=!1,Pn=Sd(),Pn.visible=!1,Us.add(Pn),ln.grupo.visible=Lt.M.visible=dn.M.visible=A.vs.M.visible=A.tz.M.visible=!1,Yn.C.visible=Yn.D.visible=A.pan.visible=A.red.visible=!1,Ye.mir.value=1,nn.setClearColor(0,1);for(let[h,d]of[[e,"A"],[t,"B"]])h.update(nn,Tt);Yn.C.visible=!0,n.update(nn,Tt),Ye.mir.value=0,ln.grupo.visible=!0}function kd(i){let e=A.mar.getContext("2d");e.fillStyle="#08080a",e.fillRect(0,0,1024,640),e.fillStyle="#b30c1c",e.fillRect(0,0,1024,150),e.textAlign="center",e.fillStyle="#fff",e.font="120px Jacquard",e.fillText("Casta y coraje",512,112),e.font='700 138px "Barlow Condensed",sans-serif',e.fillText("SFC 0 \u2013 0 RBB",512,345),e.fillStyle="#ffc44d",e.font='700 170px "Barlow Condensed",sans-serif',e.fillText(i,512,570),A.mt.needsUpdate=!0}var G={d:-12,v:0,yaw:0,pit:.02,ty:0,tp:.02,and:!1,fase:0,pf:0,x:1,z:12,y:1.68,ob:0,ofy:0,sac:0},bn=null,br=0,li=!1,Fs=1e9,pn=null,Gl=[[-12,1],[20,.7],[36,1.9],[44,2.05],[50,1.5],[60,.4],[80,.35],[97.2,.35],[99,.2],[104,0],[107.5,-1],[110.5,-3.8],[113.3,-5.3],[115,-4.6],[117,-2.6],[120,1],[126,2.9],[131,3],[200,3]];function ya(i){for(let e=1;e<Gl.length;e++)if(i<=Gl[e][0]){let[t,n]=Gl[e-1],[s,r]=Gl[e],a=(i-t)/(s-t);return n+(r-n)*(a*a*(3-2*a))}return 3}function g_(i){let e=-i;return i>160&&i<=166.5?.14+(i-160)/6.5*4.46:i>166.5?1.2+.31*Math.max(0,Math.floor((e+175)/.77)):i>132?.14:Wu(0,e)}var x_=i=>{li&&(bn={x:i.clientX,y:i.clientY,t:fe,m:0,sy:i.clientY,st:performance.now()},G.and=!0,wn.setPointerCapture&&wn.setPointerCapture(i.pointerId))};wn.addEventListener("pointerdown",x_);wn.addEventListener("pointermove",i=>{if(!bn)return;let e=2.6/Math.min(innerWidth,700);G.ty=Nn(G.ty-(i.clientX-bn.x)*e,-1.75,1.75),G.tp=Nn(G.tp+(i.clientY-bn.y)*e*.75,-.75,.95),bn.m+=Math.abs(i.clientX-bn.x)+Math.abs(i.clientY-bn.y),bn.x=i.clientX,bn.y=i.clientY,br=fe,A.sube&&bn.sy-i.clientY>innerHeight*.12&&A.sube()});var Gd=()=>{bn&&(performance.now()-bn.st<260&&bn.m<14&&G.d<131&&Mi&&fe>(A.ta0||0)&&v_(),bn=null,G.and=!1)};for(let i of["pointerup","pointercancel","lostpointercapture"])wn.addEventListener(i,Gd);wn.addEventListener("contextmenu",i=>i.preventDefault());addEventListener("keydown",i=>{(i.key==="ArrowUp"||i.key==="w")&&(li&&(G.and=!0),A.sube&&A.sube()),i.key==="ArrowLeft"&&(G.ty+=.12),i.key==="ArrowRight"&&(G.ty-=.12)});addEventListener("keyup",i=>{(i.key==="ArrowUp"||i.key==="w")&&(G.and=!1)});function v_(){A.ta0=fe+(A.tap?.16:.45),Ne.palmada(.7),A.salto=Math.max(A.salto||0,.55),A.tap&&A.tap();for(let i of rt)!i.ocu&&!i.cor&&i.v[3]<4&&!i.pe&&Math.hypot(i.x-G.x,i.z-G.z)<11&&(i.eu=fe+.1+Math.random()*.4+2.2)}var ql=Nt("#sub"),Ld=Nt("#pista"),as=Nt("#bot"),va=0,Yt=(i,e=3.6)=>{ql.innerHTML=i,ql.classList.add("on"),va=fe+e},_i=i=>{Ld.textContent=i||"",Ld.classList.toggle("on",!!i)};function Fu(i){return new Promise(e=>{as.innerHTML="",i.forEach((t,n)=>{let s=document.createElement("button");s.type="button",s.innerHTML=t.h||t,t.c&&(s.className=t.c),s.onclick=()=>{as.classList.remove("on"),as.innerHTML="",Xl=null,e(n)},as.append(s)}),Xl=t=>as.children[t].click(),requestAnimationFrame(()=>as.classList.add("on"))})}var Xl=null,__=(i,e)=>{Nt("#hora").textContent=`20:${String(i).padStart(2,"0")}`,Nt("#falta").textContent=e},fe=0,Mi=null;function*bt(i){let e=fe+i;for(;fe<e;)yield}function*ss(i){for(Fs=i,li=!0;G.d<i-.06;)yield;G.v=0,li=!1,G.and=!1,Gd()}var Dn=(i,e,t)=>{pn={x:i,y:e,z:t}};function*Ou(i){let e,t=!1;for(i.then(n=>{e=n,t=!0});!t;)yield;return e}var xr=[[4,"\u2014\xBFT\xFA has comido algo?<br>\u2014Yo desde anoche no puedo."],[16.5,"\u2014Pap\xE1, \xBFhoy ganamos?<br>\u2014Hoy s\xED, hijo. Hoy s\xED."],[37,"\u2014Quillo, \xBFllevas las entradas?<br>\u2014Que s\xED, pesao, que las llevo."],[62.5,"\u2014\xA1La madre que los trajo,<br>qu\xE9 susto!"],[72,"\u2014Calla, calla\u2026 \xBFNo los oyes?"],[86,"\u2014\xA1Que vienen, que vienen!"],[106,"\u2014\xA1Eh! \xA1Que hoy no se escapa!"],[117.5,"\u2014Mira c\xF3mo tengo los vellos."],[127,"\u2014Sin empujar, que entramos todos."],[143,"\u2014Venga, venga, que est\xE1n saliendo."]],Ds=0,y_=[[-7.6,-116.8,2.75,1.9],[9.4,-119.4,2.75,1.9],[-1.9,-123.4,3,1.1],[-15.2,-107.6,1.6,.7],[12.2,-107.9,1.6,.7],[-3.4,-114.6,.6,.5],[6.6,-114.6,.6,.5],[8.9,-111.9,3.3,1.9],[-19.6,-112.6,3.2,2],[20.4,-113.6,3.2,2]],Xu=()=>{let i=fe-A.cor,e=1.8,t=-4.4,n=-49+e*i,s=t-2.4;if(n<s)return{x:n,v:e};let r=(n-s)/2.4,a=1-Math.exp(-r);return{x:s+2.4*a,v:e*Math.exp(-r)}},kt=(i,e,t=46,n=0)=>{(A.coh=A.coh||[]).push({x:i,z:e,y:t,c:n,t:fe+Math.random()*.15}),A.coh.length>7&&A.coh.shift()},Yu=(i,e,t=9)=>{A.trc={x:i,z:e,n:t,i:0,t:fe}},os=(i,...e)=>A[i].tira(fe,...e),Bu=[[8,()=>{os("pp",[-6.6,7.9,-18],[1.9,1.2,-.6],[1.2,.4,4]),Dn(-6,7,-19),setTimeout(()=>{G.d<20&&(pn=null)},2600),Yt("\u2014\xA1Vecina, tira m\xE1s,<br>que hoy se gana!",3.4),Ne.rugido(.2,4)}],[13,()=>kt(-5,-120)],[21,()=>{kt(6,-125),kt(-9,-118,40,1)}],[34,()=>os("pp",[7,9.5,-46],[-1.8,1.4,.4],[1.2,.4,6])],[57,()=>{Yu(-4.7,-67,11),Ne.rugido(.25,4)}],[66,()=>{kt(3,-118,44),kt(-12,-122,50,1),kt(14,-126,42,2)}],[76,()=>{os("p2",[-6.8,8.2,-88],[2.6,1.4,.2],[1.6,.5,9]),A.pote=fe,Ne.bengala(.6,-.4),setTimeout(()=>Ne.bengala(.6,.4),350)}],[103,()=>{for(let i=0;i<5;i++)setTimeout(()=>kt(-16+i*8,-168,52+i%2*8,i%3),i*330)}],[122,()=>{os("p2",[0,11,-131],[0,1,1.6],[16,.6,3]),kt(-10,-170,56,1),kt(12,-170,58,0)}]],zu=0;function*Dd(){rs("calle"),A.salto=0,A.pz=G.z-6.2,Ne.canto(2,.62),Ne.rugido(.38,5),Ne.bengala(.5,.2),kt(-3,-95,38),yield*bt(.7),A.ne=0,Dn(-.2,2.2,-6.5),kt(5,-105,44,1),yield*bt(1.5),Yt("Noche de derbi.<br>Tu gente ya est\xE1 en la calle.",3.6),yield*bt(1.9),pn=null,_i("Mant\xE9n pulsado para andar \xB7 toca para dar palmas"),li=!0;let i=G.d;for(;G.d<i+3;)Fs=27.4,yield;_i(""),yield*ss(27.4),Dn(-.4,1.9,-33),A.corro=1,yield*bt(.9),Yt("\u2014\xA1Vente, vente!<br>\xA1Aqu\xED no se queda nadie quieto!",3.2),_i("Toca al ritmo del bombo: \xA1a botar!");let e=0,t=0;A.tap=()=>{e++,A.salto=1,A.gas=Math.min(1,e/8),Ne.palmada(.9),e===4&&(Ne.bengala(.6),kt(-2,-88,36))},li=!0,Fs=G.d;let n=fe+13;for(;e<9&&fe<n;)yield;A.tap=null,_i(""),li=!1,A.gas=1,Ne.rugido(.8,6),os("pp",[-.4,3.2,-33.4],[0,3.4,.8],[3,.5,3]),kt(-4,-100,42,0),kt(4,-104,48,1),setTimeout(()=>kt(0,-96,40,2),420),Yt(e>=9?"\u2014\xA1Ole ah\xED! \xA1Eso es!":"\u2014\xA1Venga, que nos vamos!",2.8),yield*bt(2.9),A.corro=0,pn=null,yield*ss(44),A.bar=1,Dn(3,1.42,-46.4),yield*bt(1),Yt("\u2014\xA1Illo, por fin!<br>Toma, que se calienta.",4),(yield*Ou(Fu(["Venga, una r\xE1pida","Luego, que no llego"])))===0?(Sn.g.visible=!0,A.va=0,A.vm=1,Ne.tin(),yield*bt(1.3),A.bri=fe,Yt("\u2014\xA1Por los del tercer anillo!",3.4),yield*bt(.75),A.vm=2,yield*bt(.5),Ne.tin(),setTimeout(()=>Ne.tin(),130),Ne.rugido(.3,4),yield*bt(2),A.bri=0,A.vm=3,Ne.trago(),yield*bt(2.2),A.vm=4,Yt("\u2014Tira, tira, que no entramos.",2.8),yield*bt(1),Sn.g.visible=!1):Yt("\u2014\xA1Dentro nos vemos!",2.6),pn=null,A.bar=0,yield*ss(97.2),Dn(-20,2,-102),rs("bus"),A.bus=A.cor=fe,Si.visible=!0,Yt("\u2014\xA1Cuidado, que viene la polic\xEDa<br>abriendo paso!",3.4);let r=0;for(;fe-A.bus<25.5;){let d=fe-A.bus,f=Xu();!bn&&fe-br>1.2&&(pn=d<6.2?{x:Nn(Si.position.x+2,-36,24),y:1.8,z:-102}:{x:Nn(f.x,-36,-6.5),y:1.75,z:-102}),r===0&&d>5&&(r=1,Ne.bengala(.6,-.5),kt(-34,-128,46)),r===1&&d>8.5&&(r=2,Yt("\u2014\xA1Ah\xED est\xE1n! \xA1Ah\xED est\xE1n!",3.2),kt(-20,-126,50,1),kt(-28,-130,42,2)),r===2&&d>15&&(r=3,Ne.rugido(.55,5),os("p2",[-12,9,-102],[1,1.4,0],[20,.6,6]),Yu(-12,-97.6,12)),r===3&&d>20&&(r=4,Yt("\u2014\xA1Canta, co\xF1o, canta!",3),Ne.bengala(.6),kt(6,-135,54),kt(-6,-135,50,1)),yield}pn=null,rs("explanada"),Dn(6,11,-131),_i("M\xE9tete con ellos: hacia la puerta 23");let a=G.d;for(;G.d<a+2.5;)Fs=113.3,li=!0,yield;_i(""),pn=null,yield*ss(113.3),Dn(-7.6,1.7,-116.8),Yt("\u2014\xBFCu\xE1l quieres, miarma?",3.6);let o=yield*Ou(Fu(Ol.map((d,f)=>({h:`<img src="${A.min[f]}" alt="Bufanda ${d[0]}">`,c:"tela"}))));A.buf=o,Pn.material.uniforms.m.value=A.telas[o],Yt("\u2014Esa da suerte, ya ver\xE1s.",3),yield*bt(1.2),pn=null,yield*ss(120),Dn(-1.1,1.5,-122.4),Yt("\u2014\xA1Eh, t\xFA! Echa una mano aqu\xED.<br>\xBFQu\xE9 tifo subimos hoy?",6),as.classList.add("tifos");let l=yield*Ou(Fu(vr.map(d=>({h:`<img src="tx/tifo_${d[0]}.webp${Ui}" alt="${d[1].replace("<br>"," ")}">`,c:"tela"}))));for(as.classList.remove("tifos"),A.tq=l,A.tf.material.uniforms.m.value=tn["tifo_"+vr[l][0]],A.rollo.material.uniforms.tC.value=tn["tifo_"+vr[l][0]],Yt("\u2014Esa. \xA1Esa es! Nos vemos dentro.",3),yield*bt(1.2),pn=null,yield*ss(132.7),bi.visible=!0,A.tm=0,Dn(3.35,1.5,-136),_i("Toca para pasar el carn\xE9"),A.toque=!1,li=!1;!A.toque;)yield;_i(""),A.tm=1,yield*bt(.75),Ne.bip(),A.fl=fe,yield*bt(.8),A.tm=2,pn=null,Yt("Puerta 23. Grada baja.",3),yield*bt(.4),bi.visible=!1,rs("tunel"),yield*ss(159.4),Yt("\u2014\xBFLo oyes? Sube, sube.",2.6),rs("boca"),yield*ss(167.4),rs("campo"),Ne.rugido(.9,6),Dn(0,it.aspect<1?-6:2.5,-250),A.exc=.8,A.ondea=.6,Nt("#hud").classList.add("fuera"),yield*bt(4.6),Yt("\u2014\xA1El tifo! \xA1Arriba, arriba!<br>\xA1Que no se caiga!",3.4),A.exc=.95,A.tk=1,Dn(3,it.aspect<1?6.2:9.5,-186),yield*bt(1.6),A.inf=.45,Ne.bengala(.7,-.6),yield*bt(.5),Ne.bengala(.7,.5),yield*bt(2.8),A.neg=1,A.inf=1,A.tv=fe,A.ta=1,A.car.visible=!0,A.ondea=1,Ne.rugido(1,6),Ne.bengala(.8,-.3),Yu(0,-182,14),os("p2",[0,19,-166],[0,1.5,-3],[44,1,8],2.6),yield*bt(1.2),Yt(vr[A.tq||0][1],6.4),kt(-26,-120,62,0),kt(26,-120,66,0),yield*bt(3),Ne.rugido(.8,6),Ne.bengala(.7,.4),kt(-14,-112,70,1),kt(14,-112,64,0),yield*bt(5.2),A.neg=1,A.tv=0,A.tk=0,A.exc=1,A.car.visible=!0,A.ondea=1,Dn(-6,9,-300),Ne.rugido(.7,6),yield*bt(4.5),pn=null,_i("Desliza hacia arriba: levanta la bufanda"),li=!0,Fs=G.d;let c=!1;A.sube=()=>{c=!0};let h=fe+14;for(;!c&&fe<h;)yield;for(A.sube=null,_i(""),Pn.visible=!0,A.bs=fe,Dn(0,7,-290),Ne.rugido(.8,5),A.exc=1,os("p2",[0,15,-172],[0,1,-2.4],[26,1,7],2.6),yield*bt(5),Yt("\u2014\xA1M\xE1s fuerte, que no se oye!",3),Ne.rugido(.7,5),yield*bt(5.5),A.ta=0,A.inf=.35,A.du=.45,A.exc=.45,A.bb=fe,yield*bt(2),Dn(0,3,-234.5),Pn.visible=!1,yield*bt(.8),A.sac=fe,Ne.pita(),yield*bt(.7),A.du=1,Ne.rugido(1,7),A.exc=1,yield*bt(5),A.foto=!0,yield,yield,Nt("#fin").classList.add("on"),rs("fin");;)yield}var M_=(()=>{let i=[],e=(n,s)=>[n,1.25+(s*.78+.45)*.4+2.15,-174.55+s*.78,0],t=(n,s)=>[n,11.9+(.6+s*.82)*.7217+2.15,-158.4+s*.82,1];for(let[n,s]of[[-9,5],[15,4],[-17,8],[21,9],[-25,3],[28,5],[11,8],[-12,9],[-32,7],[33,8],[-20,1],[18,1]])i.push(e(n,s));for(let[n,s]of[[-17,3],[17,4],[-22,10],[21,12],[-17.5,17],[18,19],[-28,6],[28,7],[-25,20],[26,22],[-33,14],[33,15],[-19,24],[20,25]])i.push(t(n,s));return i.map((n,s)=>[s*7%i.length,n]).sort((n,s)=>n[0]-s[0]).map(n=>n[1])})(),S_=(()=>{let i=[[1.05,2.6],[5.35,.3],[.2,.2],[4.95,3.4],[7.4,1.2],[-2.2,1.6],[-5.4,2.6],[10.4,2.2],[-9,3.6],[14.5,3.8]].map(([e,t])=>[e,1.25+(t*.78+.45)*.4+2.25,-174.55+t*.78,1.25]);for(let[e,t]of[[-26,5],[-9,9],[6,4],[19,10],[30,6]])i.push([e,1.25+(t*.78+.45)*.4+2.2,-294.4-t*.78,2.6]);for(let[e,t,n]of[[-205,6,1],[-236,10,1],[-262,4,1],[-200,8,-1],[-229,4,-1],[-258,9,-1]])i.push([n*(41.5+t*.78),1.25+(t*.78+.45)*.4+2.2,e,2.6]);return i})(),en="calle";function rs(i){if(en=i,i==="campo")for(let e of["LA","LB","ventanas","ventanas_e","bajos","bajos_e","ladrillo","ladrillo_n","crema","crema_n","losa","losa_n","albero","albero_n","asfalto","asfalto_n","calca","hojas","fachada","mosaico","coche","corteza_pl","corteza_ja"])tn[e]&&tn[e].dispose()}var Vd=3,_r=0,xa=16,ku=0,Ma=1.6,b_=new z,Fi=new z;function Yl(i){fe+=i,Ye.t.value=fe,Mi&&Mi.next(),va&&fe>va&&(ql.classList.remove("on"),va=0);let e=G.and&&li&&G.d<Fs-.05?G.d>160?1.25:G.d>94&&G.d<132?2.45:2.4:0;for(G.v+=(e-G.v)*Math.min(1,i*(e?3:7)),G.d=Math.min(G.d+G.v*i,Math.max(Fs,G.d)),G.fase+=G.v*i*1.32,(G.fase|0)!==G.pf&&(G.pf=G.fase|0,G.v>.4&&Ne.paso(.05,G.d>133));Ds<xr.length&&G.d>xr[Ds][0]&&!(va&&G.d<xr[Ds][0]+6);)G.d<xr[Ds][0]+6&&Yt(xr[Ds][1],4,xr[Ds][2]),Ds++;for(;Mi&&zu<Bu.length&&G.d>Bu[zu][0];)Bu[zu++][1]();{let u=A.salto||0;u>0&&!A.vy&&(A.vy=1.1+1.5*u,A.salto=0),A.vy!==void 0&&A.vy!==0&&(A.hy=(A.hy||0)+A.vy*i,A.vy-=9.8*i,A.hy<=0&&(A.hy=0,A.vy=0))}if(pn&&!bn&&fe-br>.8){let u=pn.x-G.x,_=pn.z-G.z,S=Math.atan2(-u,-_),b=Math.atan2(pn.y-G.y,Math.hypot(u,_));G.ty+=(S-G.ty)*Math.min(1,i*1.7),G.tp+=(b-G.tp)*Math.min(1,i*1.7)}else if(!pn&&G.v>.5&&fe-br>1.1){let u=(ya(G.d+3)-ya(G.d))/3;G.ty+=(-Math.atan(u)-G.ty)*Math.min(1,i*1.2),G.tp+=((G.d>161&&G.d<166?.32:G.d>115&&G.d<126?.16:it.aspect<1?.085:.03)-G.tp)*Math.min(1,i*1.1)}G.yaw+=(G.ty-G.yaw)*Math.min(1,i*13),G.pit+=(G.tp-G.pit)*Math.min(1,i*13);let t=Nn(G.v/2),n=G.fase*Math.PI;G.ob=t;let s=Math.abs(Math.sin(n))*.042*t,r=Math.sin(n)*.022*t;G.x=ya(G.d),G.z=-G.d;let a=1.68+g_(G.d);G.ys=(G.ys??a)+(a-(G.ys??a))*Math.min(1,i*9),G.y=G.ys+s;let o=A.exc||0,l=en==="campo"||en==="fin"?Math.abs(Math.sin(fe*3.3))*.025*o:0;if(it.position.set(G.x+r*Math.cos(G.yaw),G.y+(A.hy||0)+l+Math.sin(fe*.9)*.004,G.z-r*Math.sin(G.yaw)),it.rotation.set(G.pit+Math.sin(n*2)*.0022*t,G.yaw+Math.sin(fe*.43)*.004,-Math.sin(n)*.0045*t,"YXZ"),it.updateMatrixWorld(),A.tv){let u=fe-A.tv;it.position.set(It(-10,5,ht(0,9,u)),It(6,14,ht(0,9,u)),it.aspect<1?It(-226,-216,ht(0,9,u)):It(-206,-198,ht(0,9,u))),it.up.set(0,1,0),it.lookAt(0,it.aspect<1?16.5:15,-161),it.updateMatrixWorld()}if(A.cz){let u=A.cz;if(u.x!==void 0&&(it.position.x=u.x),u.yy!==void 0&&(it.position.y=u.yy),u.z!==void 0&&(it.position.z=u.z),u.f){let _=it.fov;it.fov=u.f,it.updateProjectionMatrix(),it.fov=_}it.updateMatrixWorld()}Ye.camP.value.copy(it.position),it.getWorldDirection(Fi),A.bo&&(A.bo[0].visible=!1);let c=17+Math.min(42,Math.round(G.d<96?(G.d+12)/108*13:G.d<132?13+(G.d-96)/36*17:30+(G.d-132)/36*10));c!==A.min0&&(A.min0=c,__(c,`faltan ${Math.max(1,60-c)}\u2032`));{let u=G.d<27.6&&(G.d<27.3||A.corro!==0)?Math.max(G.z-7.5,-31.6):G.d<64?G.z-9.5-3*ht(30,40,G.d):-119.5;if(A.pz===void 0){A.pz=G.z-8,A.px=0,A.pv=0;for(let S of rt)S.pe&&(S.f0=S.f*6.28)}let _=u<A.pz-.25?Math.min(G.d<64?3:2.05,(A.pz-u)*1.3+.6):0;A.pv+=(_-A.pv)*Math.min(1,i*3),A.pz=Math.max(u,A.pz-A.pv*i),A.px=It(-.2,-3.2,ht(-70,-94,A.pz))+It(0,-9.6,ht(-98,-119,A.pz))}if(Mi&&G.d<131&&fe>(A.ol||6)){A.ol=fe+3.5+Math.random()*4;let u=G.x+(Math.random()*16-8),_=G.z-6-Math.random()*18;for(let S of rt)!S.ocu&&!S.cor&&!S.pe&&!S.fijo&&!S.bar&&S.v[3]<4&&Math.hypot(S.x-u,S.z-_)<5&&Math.random()<.75&&(S.eu=fe+1.6+Math.random()*2)}Mi&&G.d>14&&G.d<131&&fe>(A.pt||14)&&(A.pt=fe+9+Math.random()*12,A.pe={t:fe,x:(Math.random()<.5?-1:1)*(4+Math.random()*8),z:G.z-22-Math.random()*22},A.pe.z>-96&&(A.pe.x=Math.sign(A.pe.x)*5.6),Ne.petardo(.42,Nn((A.pe.x-G.x)/10,-1,1)));let h={P:G.d<131,A:G.d<112,B:G.d>44&&G.d<140,C:G.d>100&&G.d<166,D:G.d>157};for(let u of rt){if(u.ocu=!h[u.zo],u.ocu)continue;if(u.eu){if(fe<u.eu){u.a0===void 0&&(u.a0=u.a,u.a=u.v[0]>.55?5:4),u.f=(u.f+i*1.15)%1;continue}u.a=u.a0,u.a0=void 0,u.eu=0}if(u.fijo){u.f=(u.f+i*u.vf*.7)%1;continue}if(u.pe){let S=A.pv>.35;if(u.x=A.px+u.dx+Math.sin(fe*.7+u.f0)*.12,u.z=A.pz+u.dz,u.y=Wu(u.x,u.z),u.r=S?Math.PI:Math.PI+(u.v[0]-.3)*1.2+(A.bar||G.v<.3?Math.sin(fe*.3+u.f0)*.9:0),(u.cb||0)<fe&&(u.cb=fe+1+Math.random()*2.5,u.b5=u.ben||u.bd||Math.random()<.4),u.a=u.b5?5:S?0:4,A.corro){let M=A.gas||0,C=Math.atan2(G.x-u.x,G.z-u.z)-u.r;u.rc=(u.rc||0)+(1-(u.rc||0))*Math.min(1,i*2.5),u.r+=Math.atan2(Math.sin(C),Math.cos(C))*u.rc,u.a=u.b5||M>.6?5:4,u.y+=Math.max(Ne.yt?Math.abs(Math.sin((fe+u.f0*.04)*6))*.16:Ne.pulso()*.2,0)*(.35+.65*M)*(.6+.6*u.v[0])}else u.rc=0;u.f=(u.f+i*(u.a===0?A.pv/1.32:1))%1,u.l0=(u.l0||0)-i,u.l0<0&&(u.l=yr(u.x,0,u.z),u.l0=.3);let b=u.x-G.x,p=u.z-G.z;b*b+p*p<1&&(u.ocu=!0),u.bom2&&(A.bo[0].visible=en!=="bus",A.bo[0].position.set(u.x+Math.sin(u.r)*.42,u.y+1,u.z+Math.cos(u.r)*.42),A.bo[0].rotation.y=u.r);continue}if(u.cor){if(!A.cor){u.ocu=!0;continue}let S=Xu(),b=S.v<.05;if(u.x=S.x-u.de+Math.sin(fe*.5+u.f*9)*.05,u.z=-102+u.la+Math.sin(fe*.4+u.v[0]*9)*.06,u.y=0,u.x<-64){u.ocu=!0;continue}u.r=b?Math.PI-(u.v[0]-.3)*.9-1*(u.de<9,0):Math.PI/2,(u.cb||0)<fe&&(u.cb=fe+1.5+Math.random()*3,u.a=u.ben||u.bd||Math.random()<.45?5:4),b&&u.a>3&&(u.y+=Ne.pulso()*.1*u.v[0]),u.l0=(u.l0||0)-i,u.l0<0&&(u.l=yr(u.x,0,u.z),u.l0=.3);let p=u.x-G.x,M=u.z-G.z;p*p+M*M<1.2&&(u.ocu=!0),u.f=(u.f+i*.8)%1,u.bom&&!u.ocu&&en==="bus"&&(A.bo[0].visible=!0,A.bo[0].position.set(u.x+Math.sin(u.rr??u.r)*.42,u.y+1,u.z+Math.cos(u.rr??u.r)*.42),A.bo[0].rotation.y=u.rr??u.r);continue}let _=u.vf;if(u.mv){let S=u.vel,b=u.zo==="B"&&u.exp&&en!=="bus"||u.zo!=="B"||1,p=u.x-G.x,M=u.z-G.z,C=p*p+M*M;if(C<3.2&&u.zo!=="C"&&(u.x+=Math.sign(p||1)*i*(2.2-C*.45),C<.8&&(u.ocu=!0)),A.bar&&(u.x-2.9)**2+(u.z+45.6)**2<6.5&&(u.ocu=!0),C<150&&(u.fr=(u.fr||0)+1)%3===0){for(let I of rt)if(I!==u&&I.zo===u.zo&&!I.ocu){let R=u.x-I.x,N=u.z-I.z;if(R*R+N*N<.3&&(R||N)){u.x+=(R>=0?1:-1)*i*1.6;break}}}u.at?u.z+=S*i:u.z-=S*i,u.zo==="A"&&u.z<-82.4&&u.z>-90.5&&u.x>1.6&&u.x<5.2&&(u.x-=i*1.5),u.zo==="A"&&!u.at&&u.z<-38&&u.z>-54&&u.x>1.6&&u.x<5.9&&(u.x-=i*1.2);let P=u.at?1:-1;if(u.z<u.lim[0]?(u.z=u.lim[1],u.exp&&(u.x=Math.random()*52-26)):u.z>u.lim[1]&&(u.z=u.lim[0]),_=S/1.32,u.zo==="B")for(let[I,R,N,U]of y_){let V=u.x-I,X=u.z-R;Math.abs(V)<N&&X<U+1.8&&X>-U&&(u.x+=(V>=0?1:-1)*i*(X<U?3.2:1.7))}u.l0=(u.l0||0)-i,u.l0<0&&(u.l=yr(u.x,0,u.z),u.l0=.25+Math.random()*.2),u.r=P<0?Math.PI:0,u.zo==="B"&&(u.x+=Math.sign([-5.6,3].reduce((I,R)=>Math.abs(R-u.x)<Math.abs(I-u.x)?R:I)-u.x)*i*.1*(u.z<-118?3:1))}if(u.zo!=="D"&&(u.y=Wu(u.x,u.z)+(u.yo||0)),u.zo==="C"&&(u.y=.14),u.gr){let S=o*(.7+.6*u.v[0]),b=o>.8?5:o>.45?4:2;(u.cb||0)<fe&&(u.cb=fe+1+Math.random()*3,u.a=u.bfl&&o>.3?4:Math.random()<S*.9?Math.random()<.5?b:4:2),u.ocu=u.z>G.z+.6&&Math.abs(u.x-G.x)<1}if(u.fan){let S=en==="bus"&&fe-A.bus>5;(u.cb||0)<fe&&(u.cb=fe+1.2+Math.random()*2,u.a=S?u.ben||Math.random()<.5?5:4:Math.random()<.7?2:4),u.ben&&(u.a=5)}if(u.jug){let S=A.sac?fe-A.sac:0;if(S>1.2&&u.x0*u.x0>4){u.a=0;let b=fe*u.w*.4+u.x0;u.x=u.x0+Math.sin(b)*4*ht(1.2,5,S),u.z=u.z0+Math.cos(b*1.3)*3*ht(1.2,5,S),u.r=b,_=1.1}else u.a=2,u.r=Math.atan2(-u.x,-234.5-u.z),_=.6}if(u.am&&A.bar){let b=Math.atan2(G.x-u.x,G.z-u.z)-u.r;b=Math.atan2(Math.sin(b),Math.cos(b)),u.r+=b*Math.min(1,i*2),u.a=3,A.bri&&fe-A.bri<2.7&&fe-A.bri>u.v[0]*.25?(u.fila=11,u.f=(fe*.12+u.v[0])%1):u.fila===11&&(u.fila=void 0,u.f=0)}u.fila===void 0&&(u.f=(u.f+i*_*(u.a<2?1:u.a===4?1.35:.62))%1)}if(ln.andares(rt,i),A.tz.limpia(),!A.tv)for(let u of rt)u.bfl&&!u.ocu&&u.a>3&&(u.x-G.x)**2+(u.z-G.z)**2<900&&ln.mano(u,Ns)&&ln.mano(u,Gu,1)&&Ns.y-u.y>1.3&&Gu.y-u.y>1.3&&A.tz.pon(Ns,Gu,u.v[0],Math.min(3,(u.l||[0,0,0,1])[3]%10));if(A.tz.sube(),A.b2){let u=A.b2.pos.array,_=0;for(let S of rt)S.bd&&!S.ocu&&_<A.nb&&(u[_*4]=S.x+.1,u[_*4+1]=S.y+3*S.e,u[_*4+2]=S.z,_++);A.b2.geometry.instanceCount=_,A.b2.pos.needsUpdate=!0,A.b2.visible=_>0&&G.d<134}Lt.limpia(),dn.limpia();for(let u=0;u<6;u++)Ye.dC.value[u].setRGB||Ye.dC.value[u].set(0,0,0);let d=u=>.78+.22*Math.sin(fe*31+u*9)*Math.sin(fe*17+u*5)+.1*Math.random(),f=0,m=(u,_,S,b,p,M)=>{f<6&&(Ye.dP.value[f].set(u,_,S),Ye.dC.value[f++].set(b,p,M))},g=(u,_,S,b,p,M,C)=>{let P=Math.cos(p),I=Math.sin(p),R=(fe*1.9+_*.07)%1,N=R<.5,U=R*2%1,V=U<.22||U>.32&&U<.54?1:.1;return u.userData.az.forEach((X,H)=>{let j=H?1:-1,q=j>0===N?V:.1;if(X.material.color.setRGB(.02+.9*q,.08+3.4*q,.5+20*q),M&&q>.1){let ee=_+P*.72+I*j*.36,Y=b-I*.72+P*j*.36;Lt.pon(ee,S+2.38,Y,1.5,.5*q,2.4*q,15*q,1),C&&Lt.pon(ee,S+2.38,Y,4,.2*q,.9*q,5*q,1),C&&m(ee,S+2.9,Y,.9*q,3.6*q,18*q)}}),V};if(en==="bus"||A.bus&&fe-A.bus<16){let u=fe-A.bus,_=-43+u*7.5;if(Si.visible=_<64,Si.position.set(_,Math.sin(fe*7)*.006,-102),_<64){let M=.55+.45*(Math.sin(fe*16)>0);g(Si,_,0,-102,0,1,1),m(_+5,1.1,-102,9*M,8.5*M,7.5*M);for(let C of[-.8,.8])Lt.pon(_+2.62,.93,-102+C,.7,8*(C>0?M:1.4-M),7.6*(C>0?M:1.4-M),7*(C>0?M:1.4-M),1)}let S=_-G.x,b=Math.hypot(S,-102-G.z),p=-7.5*S/b;Ne.sirena(_<64?.3/(1+b*b*.006)*ht(64,30,_):0,1+p/343*2.2,u>4.2&&u<7.5?1:0)}else Si.visible=!1,Ne.sirena(0);{A.fur.forEach((u,_)=>{let S=u.position,b=Math.abs(S.z-G.z);u.visible=G.d<131&&(_===3||G.d>50),u.visible&&g(u,S.x,S.y,S.z,u.rotation.y,S.z<G.z+3,b<26&&(_===3||_===0)&&f<5)});for(let u of A.cam){if(u.visible=G.d<131&&G.d>50,!u.visible)continue;let _=u.userData;if(G.d>60){for(let[S,b]of _.L.entries())Lt.pon(b.x,b.y,b.z,.17,9,6.2,3,.85+.15*Math.sin(fe*3+S));Lt.pon(_.V.x,_.V.y,_.V.z,2.2,1.5,1.05,.55,1),G.d>84&&f<6&&m(_.V.x,_.V.y,_.V.z,5.5,3.9,2.1);for(let S=0;S<6;S++){let b=(fe*.16+S/6)%1;dn.pon(_.C.x+b*1.5+Math.sin(S*3+fe*.3)*.15,_.C.y+b*2.6,_.C.z,.18+b*.9,.17,.165,.17,.3*(1-b)*Math.min(1,b*6))}}}}if(A.cor){let u=Xu();A.pc.visible=G.d<131,A.pc.position.set(u.x,1.35+Math.abs(Math.sin(fe*3.6))*.03*(u.v>.05?1:.3),-102),A.pc.rotation.y=Math.PI/2}if(A.pe&&fe-A.pe.t<2.2){let u=fe-A.pe.t,_=A.pe,S=Math.exp(-u*9);m(_.x,.5,_.z,90*S,80*S,62*S),S>.05&&Lt.pon(_.x,.4,_.z,2.6,60*S,52*S,40*S,1);for(let b=0;b<4;b++)dn.pon(_.x+Math.sin(b*2)*u*.5,.4+u*(.5+b*.14),_.z+Math.cos(b*2)*u*.5,.4+u*.8,.1,.09,.09,.42*(1-u/2.2))}let y=(u,_,S,b,p,M=9,C=1)=>{let P=d(b);Lt.pon(u,_+.05,S,.95*P*C,7,1.15,.7,p),Lt.pon(u,_,S,.1*C,70,40,26,p);for(let I=0;I<3;I++){let R=(fe*1.7+I/3+b*.21)%1,N=I*2.4+b+Math.floor(fe*1.7+I/3+b*.21)*1.9;Lt.pon(u+Math.cos(N)*R*.34*C,_+(R*.3-R*R*.75)*C,S+Math.sin(N)*R*.34*C,.018*C,40*(1-R),18*(1-R),6*(1-R),p)}for(let I=0;I<M;I++){let R=(fe*.11+I/M+b*.37)%1;dn.pon(u+R*3.4+Math.sin(I*2.1+b)*R*1.7,_+.15+R*6.5,S+Math.cos(I*1.7+b)*R*1.7,(.35+R*3.1)*C,It(.8,.2,ht(0,.6,R))*p,It(.06,.045,R),It(.05,.05,R),.6*(1-R)*Math.min(1,R*9))}return P};if(A.coh)for(let u of A.coh){let _=fe-u.t;if(_<0||_>3.6)continue;let S=[[34,3,2],[34,31,27],[34,20,5]][u.c];if(u.s1||(u.s1=1,Ne.cohete(.5,Nn((u.x-G.x)/40,-.8,.8))),_<1.05){let b=_/1.05,p=6+(u.y-6)*(1-(1-b)*(1-b));for(let M=0;M<6;M++)Lt.pon(u.x+Math.sin(_*9+M)*.1,p-M*.7*(1.1-b),u.z,.5-.06*M,26/(M+1),17/(M+1),7/(M+1),1)}else{let b=_-1.05,p=Math.exp(-b*5);u.s2||(u.s2=1,Ne.petardo(.36,Nn((u.x-G.x)/40,-.8,.8))),b<.5&&Lt.pon(u.x,u.y,u.z,24*p+4,S[0]*p,S[1]*p,S[2]*p,1);let M=11*(1-Math.exp(-b*2.3)),C=Math.max(0,1-b/2.5);for(let P=0;P<46;P++){let I=1-2*(P+.5)/46,R=P*2.39996+u.x,N=Math.sqrt(1-I*I),U=P%3?1:.4+.6*Math.random();Lt.pon(u.x+Math.cos(R)*N*M,u.y+I*M-b*b*1.25,u.z+Math.sin(R)*N*M,.62*C+.12,S[0]*C*U,S[1]*C*U,S[2]*C*U,1)}}}if(A.trc){let u=A.trc,_=fe-u.t;for(;u.i<u.n&&_>u.i*.13;)u.i++,u.u=fe,u.xx=u.x+(u.i%2?.3:-.3),u.zz=u.z-u.i*.55,Ne.petardo(.3+.25*(u.i===u.n),Nn((u.x-G.x)/9,-.8,.8));let S=Math.exp(-(fe-u.u)*14);if(u.u&&S>.03&&(m(u.xx,.5,u.zz,60*S,50*S,34*S),Lt.pon(u.xx,.35,u.zz,2,50*S,42*S,28*S,1)),_<4.5)for(let b=0;b<9;b++)dn.pon(u.x+Math.sin(b*2.3)*.5+_*.25,.4+_*.42+b%3*.15,u.z-b*.75,.5+_*.65,.13,.12,.12,.4*Math.min(1,_*2)*(1-_/4.5));_>5&&(A.trc=null)}if(A.pote&&fe-A.pote<26&&G.d<118){let u=fe-A.pote,_=Math.min(1,u*1.5)*Math.min(1,(26-u)/4);for(let[S,b,p]of[[-4.7,-89,1],[4.7,-92.5,2]]){m(S,.7,b,9*_*d(p),.8*_,.4*_),Lt.pon(S,.25,b,.7,8*_,1.2*_,.6*_,1);for(let M=0;M<16;M++){let C=(fe*.13+M/16+p*.3)%1;dn.pon(S-Math.sign(S)*C*3.6+Math.sin(M*2.1+p)*C*1.4,.25+C*4.6,b+Math.cos(M*1.7+p)*C*2.2,.4+C*2.5,1.15*_*(1-C*.5),.07,.06,.85*(1-C)*Math.min(1,C*8)*_)}}}{let u=A.inf||0;A.in_=(A.in_||0)+(u-(A.in_||0))*Math.min(1,i*1.6),Ye.inf.value=A.in_;let _=A.in_;if(h.D&&_>.02){let S=!!A.tv,b=S?M_:S_,p=b.length,M=0;for(let C=0;C<p;C++){let[P,I,R,N]=b[C],U=ht(C/p*.8,C/p*.8+.18,_);if(U<=0)continue;let V=P+Math.sin(fe*2.3+C)*.22,X=I+Math.abs(Math.sin(fe*3.3+C))*.12,H=S?3.1:N,j=y(V,X,R,C,U,S?4:N>2?5:9,H);Lt.pon(V,X+.2,R,(S?11:N>2?9:3)*j,(S?44:N>2?34:9)*U,(S?4.2:N>2?3:.9)*U,(S?2.2:1.4*(N>2)+.4)*U,1),(S?C%5===0:M++<5)&&m(V,X,R,20*j*U,1.7*j*U,.8*j*U)}if(S)for(let C=0,P=Bi?115:170;C<P;C++){let I=(fe*.05+C*.618)%1,R=C*.7548%1,N=C%5<2,U=It(-42,42,R);Math.abs(U)<15&&C%3&&(U=Math.sign(U||1)*(15+Math.abs(U)*.9));let V=C*.3819%1,X,H;N?(X=2+V*8,H=-176+V*15):(X=13+V*19,H=-160+V*23),dn.pon(U+I*6,X+1+I*13,H-2.5-I*7,2.8+I*8,It(4.6,1.1,ht(0,.75,I))*_,It(.62,.07,ht(0,.6,I))*_,It(.42,.06,ht(0,.6,I))*_,.8*(1-I)*Math.min(1,I*7)*_)}else for(let C=0;C<60;C++){let P=(fe*.045+C*.618)%1,I=C*.7548%1;dn.pon(It(-30,34,I)+P*5,1.5+P*13,G.z-7-C%8*4.5-P*5,2.4+P*6,1.9*_*(1-P*.4),.12*_,.1*_,.55*(1-P)*Math.min(1,P*6)*_)}}}if(G.d<133){let u=en==="bus"?1:G.d<96?.7:Math.max(.3,1-(G.d-96)/30),_=0;for(let S of rt)if(S.ben&&!S.ocu&&_<8){if(_++,S.cor&&Math.abs(S.x)>40||u<.4&&_>3)continue;let b=d(_)*(1+.25*(A.corro&&A.gas||0)),p=S.x+.18,M=S.y+2.12*S.e,C=S.z;m(p,M,C,13*b*u,1.25*b*u,.65*b*u),Lt.pon(p,M+.05,C,.95*b,7,1.15,.7,u),Lt.pon(p,M,C,.1,70,40,26,u);for(let I=1;I<4;I++)Lt.pon(p+Math.sin(fe*23+I*2+_)*.012*I,M+.055*I+.02*Math.sin(fe*31+I),C,.13-.024*I,30/I,9/I,3.4/I,u*b);for(let I=0;I<3;I++){let R=(fe*1.7+I/3+_*.21)%1,N=I*2.4+_+Math.floor(fe*1.7+I/3+_*.21)*1.9;Lt.pon(p+Math.cos(N)*R*.34,M+R*.3-R*R*.75,C+Math.sin(N)*R*.34,.018,40*(1-R),18*(1-R),6*(1-R),u)}let P=Math.hypot(p-G.x,C-G.z);for(let I=0;I<9;I++){let R=(fe*.11+I/9+_*.37)%1;dn.pon(p+R*3.4+Math.sin(I*2.1+_)*R*1.7,M+.15+R*6.5,C+Math.cos(I*1.7+_)*R*1.7,.35+R*3.1,It(.5,.1,ht(0,.45,R))*u,It(.055,.075,R),It(.05,.085,R),.58*(1-R)*Math.min(1,R*9))}}}if(h.D&&G.d>164)for(let u=0;u<10;u++){let _=(fe*.05+u/10)%1;dn.pon(-30+u*7+Math.sin(u*5)*4,9+_*9,-300+Math.sin(u)*20,9+_*8,.55*o,.1*o,.1*o,.17*(1-_)*Math.min(1,_*5)*o)}if(G.d<134)for(let u of kn.farolas)u[2]<G.z+4&&Lt.pon(u[0],u[1]+.02,u[2]+.1,u[3]>300?3.1:2.3,u[4]*2.1,u[5]*2,u[6]*1.9,1);if(h.D)for(let u of kn.focos)Lt.pon(u[0],u[1],u[2],7.5,3,3.15,3.4,ht(161,167,G.d)*(1-.35*Ye.inf.value));if(G.d>129&&G.d<166)for(let u of[-143,-155.5])Lt.pon(3,2.88,u,.8,1.2,1.4,1.5,1);if(Lt.sube(),dn.sube(),A.vs.limpia(),G.d<112)for(let u of rt)!u.ocu&&(u.a===3||u.fila===11)&&u.k!==12&&(u.x-G.x)**2+(u.z-G.z)**2<620&&ln.mano(u,Ns)&&A.vs.pon(Ns.x,Ns.y+.035,Ns.z,Math.sin(fe*.9+u.v[0]*9)*.05,u.l||[0,1,0,1]);A.vs.sube(),A.pp.anda(fe),A.p2.anda(fe);{let u=G.d,_=A.du||1,S=kn.bar,b=Math.hypot(G.x-8,G.z-(S[0]-S[1]/2)),p=u<131;if(Ne.fondo("gente",p?.16+.3/(1+b*b*.012)+(A.corro?.14:0)+(en==="bus"?.14:0):u<160?.05:.1,p?8500:1100,.5),Ne.fondo("grada",(u<100?0:u<133?.1*ht(100,130,u):.12+.16*ht(134,158,u)+.26*ht(160,167.2,u))*_,u<133?500:It(600,1500,ht(134,160,u))+13e3*Math.pow(ht(160,167.2,u),2.2),_<1?.12:.3),Ne.eco(u<133?.1:u<160?.7:.45),Ne.tiene){let M=ht(-12,95,u);Ne.fondo("cantico_calle",p?It(.55,.9,M):.9*(1-ht(134,152,u)),p?15e3:900,.4),Ne.fondo("cantico_grada",(u<133?0:It(.15,.6,ht(134,160,u))+.4*ht(160,167.2,u))*_,u<160?900:16e3,.3)}en==="calle"?Ne.canto(2,A.corro?.85:A.bar?.3:.52,15e3):en==="bus"?Ne.canto(2,.62):en==="explanada"?Ne.canto(2,.55):en==="tunel"?Ne.canto(1,.3+.2*ht(140,160,u),It(500,1300,ht(134,160,u))):en==="boca"?Ne.canto(2,.4+.3*ht(160,167,u),It(1300,9e3,ht(160,167,u))):Ne.canto(2,.75*_),Zn&&Zn.suena&&Zn.nivel(u<131?A.bar?.5:It(.7,1,ht(0,90,u)):u<160?It(.45,.3,ht(134,146,u))+.3*ht(150,160,u):_)}if(en==="tunel"&&G.v>.3&&fe>(A.co||0)&&(A.co=fe+1.05,Ne.corazon()),Ne.late(),Sn.g.visible){A.va+=i;let u=A.vm,_=u===1?[.105,-.1,-.4,0]:u===2?[.115,.03,-.52,-.06]:u===3?[.045,-.12,-.285,-.5]:[.14,-.55,-.4,0];A.vp=(A.vp||[.2,-.5,-.4,0]).map((b,p)=>b+(_[p]-b)*Math.min(1,i*4.2));let S=A.vp;Sn.g.position.set(S[0],S[1]+Math.sin(fe*1.4)*.002,S[2]),Sn.g.rotation.set(-S[3],-.15,.05)}else A.vp=null;if(bi.visible){let u=A.tm,_=u===0?[.055,-.115,-.36]:u===1?[.085,-.125,-.52]:[.1,-.6,-.4];A.tp=(A.tp||[.2,-.5,-.35]).map((S,b)=>S+(_[b]-S)*Math.min(1,i*6)),bi.position.set(...A.tp),bi.rotation.set(-.12,-.1,.05)}if(Pn.visible){let u=ht(0,1.3,fe-A.bs)-(A.bb?ht(0,1.4,fe-A.bb):0),_=Math.tan(it.fov*Math.PI/360)*.62*it.aspect,S=Math.max(.43,Math.min(.62,_*2/1.1));Pn.scale.setScalar(S),Pn.position.set(Math.sin(fe*1.7)*.014,It(-.62,it.aspect<1?.285:.235,u)+Math.abs(Math.sin(fe*3.3))*.012,-.62),Pn.rotation.set(.1,0,Math.sin(fe*1.7)*.035)}if(Ye.exc.value+=(o-Ye.exc.value)*Math.min(1,i*.9),Ye.tarj.value+=((A.ta||0)-Ye.tarj.value)*Math.min(1,i*(A.ta?.55:1.6)),A.ba&&A.sac){let u=fe-A.sac;A.ba.position.set(-Nn(u-.3,0,2.2)*3.4,.11,-234.5-Nn(u-.3,0,2.2)*5),Math.floor(u)!==A.sg&&(A.sg=Math.floor(u),kd("00:"+String(A.sg).padStart(2,"0")))}if(Yn.A.visible=G.d<131,Yn.B.visible=G.d<141,Yn.C.visible=G.d>84&&G.d<169,Yn.D.visible=A.g.visible=A.pan.visible=A.red.visible=A.ba.visible=h.D,Wl.visible=G.d<133,A.co_.visible=Yn.A.visible,Wl.visible){let u=Math.tan(it.fov*Math.PI/360)*it.aspect/Math.max(.35,Math.cos(G.pit))+.04,_=Math.hypot(Fi.x,Fi.z)||1;A.tg=u,A.arb.pon(it.position.x,it.position.z,Fi.x,Fi.z,0,u),A.co_.visible&&A.co_.pon(it.position.x,it.position.z,Fi.x/_,Fi.z/_,u)}A.cielo.visible=G.d<133||h.D,A.cielo.material.uniforms.cr.value=h.D?6.5:Vd,A.fa.visible=Yn.B.visible,A.ca.visible=G.d<131;for(let u of A.ca.children)u.userData.f!==void 0&&(u.rotation.x=Math.sin(fe*.9+u.userData.f*1.7)*.05);{let u=A.tf.material.uniforms.k,_=(A.tk||0)-u.value;u.value+=Math.sign(_)*Math.min(Math.abs(_),i*(_>0?.3:.55)),A.tf.visible=h.D&&u.value>.004}A.ban.visible=h.D&&G.d>164,A.ban2.visible=h.D,A.ban2.material.uniforms.al.value=ht(.15,.6,Ye.exc.value)*(1-ht(.1,.6,Ye.tarj.value)*0),A.ban.material.uniforms.al.value+=((A.ondea||0)-A.ban.material.uniforms.al.value)*Math.min(1,i*1.3),A.bo[1].visible=h.D,A.bo[1].position.set(-1.9,2.75,-175.2),A.bo[1].rotation.set(.15,Math.PI,0);let x=G.d>160?It(1.9,.3,ht(161.5,170,G.d+(G.d>167.3?(A.ad=(A.ad||0)+i)*1:0))):G.d>140?It(1.5,1.9,ht(140,156,G.d)):G.d>129?1.7:en==="bus"?1.5:2;Ma+=(x*(G.d>133&&G.d<157?1.7:G.d>=157&&G.d<163?.85:1)-Ma)*Math.min(1,i*1.5);let v=Sr.fi;v.ex.value=Ma,v.s.value=fe*7.31%1,A.neg=(A.neg??1)+((A.ne??1)-(A.neg??1))*Math.min(1,i*1.3),v.ne.value=A.neg,v.vi.value=h.D?.5:.8;let w=h.D?[.16,.2,.3]:en==="bus"?[.22,.19,.225]:[.2,.195,.25];{let u=Ye.inf.value;h.D&&u>0&&(w[0]+=(.34-w[0])*u*.8,w[1]+=(.075-w[1])*u*.8,w[2]+=(.085-w[2])*u*.8)}Ye.fogC.value.lerp(b_.set(...w),1),Ye.fogK.value=h.D?G.d>166?.0016:.002:en==="bus"?.0045:.0034;{let u=G.d>157?2.6:G.d>132.5?.25:1;Ye.amb.value.setRGB(.21*u,.25*u,.35*u),Ye.suel.value.setRGB(.12*u,.105*u,.1*u)}}Ye.fogC.value.lerp=function(i){this.r+=(i.x-this.r)*.05,this.g+=(i.y-this.g)*.05,this.b+=(i.z-this.b)*.05};var Ns=new z,Gu=new z,Vu=new At().makeScale(1,-1,1),w_=new At().makeScale(1,-1,1);function Sa(i=null){let e=G.d<131.5;if(Ye.refOn.value=e?1:0,A.tv?ln.pinta(rt,it.position,Fi,140,9,10):ln.pinta(rt,it.position,Fi,G.d>157?14:130,G.d>157?Bi?4.6:6:Bi?6.5:11,G.d>157?99:Bi?17:26,Math.tan(it.fov*Math.PI/360)*it.aspect/Math.max(.35,Math.cos(G.pit))+.05),nn.setClearColor(0,1),e){Ye.mir.value=1;let t=.06;Vu.makeScale(1,-1,1),Vu.elements[13]=2*t,is.matrixAutoUpdate=!1,is.matrixWorldAutoUpdate=!1,is.matrixWorld.copy(Vu).multiply(it.matrixWorld).multiply(w_),is.matrixWorldInverse.copy(is.matrixWorld).invert(),is.projectionMatrix.copy(it.projectionMatrix),is.projectionMatrixInverse.copy(it.projectionMatrixInverse),Us.visible=!1,dn.M.visible=dn.M.visible&&en==="bus",nn.setRenderTarget(Zu),nn.render(Tt,is),Us.visible=!0,dn.sube(),Ye.mir.value=0}nn.setRenderTarget(Sr.S),nn.render(Tt,it),Sr.fin(.9/Math.max(.25,Ma),i)}var Mr=!0;function Ju(i){if(Mr)return;requestAnimationFrame(Ju);let e=Math.min(.05,(i-_r)/1e3||.016);i-_r<4||(xa+=(i-_r-xa)*.04,_r=i,Yl(e),Sa(),A.foto&&(Hd(),A.foto=!1),++ku>90&&ku%60===0&&(A.prueba?(xa>A.prueba[0]*.92&&(Oi=A.prueba[1],Hl(),A.tope=1),A.prueba=null):xa>27&&Oi>.62&&!A.tope&&(A.prueba=[xa,Oi],Oi=Math.max(.62,Oi*.8),Hl(),ku=30)))}document.addEventListener("visibilitychange",()=>{Mi&&(document.hidden?(Mr=!0,Ne.calla(.2),Zn&&Zn.pausa(!0)):Mr&&(Mr=!1,_r=performance.now(),Ne.abre(),Zn&&Zn.pausa(!1),requestAnimationFrame(Ju)))});function Hd(){let i=Ye.tarj.value,e=A.tf.material.uniforms.k,t=e.value,n=A.car.visible;Pn.visible=!1,A.car.visible=!0,Ye.tarj.value=1,A.tv=fe-(it.aspect<1?5.5:7.5),A.tk=1,e.value=1,Yl(0),A.tf.visible=!0,Sr.fi.ne.value=0,Sa(),A.img=Ln(1080,1350,(s,r,a)=>{let o=Math.max(r/wn.width,a/wn.height);s.drawImage(wn,(r-wn.width*o)/2,(a-wn.height*o)*.62,wn.width*o,wn.height*o);let l=s.createLinearGradient(0,a*.6,0,a);l.addColorStop(0,"rgba(6,3,4,0)"),l.addColorStop(1,"rgba(6,3,4,.94)"),s.fillStyle=l,s.fillRect(0,a*.6,r,a*.4),s.textAlign="center",s.fillStyle="#fff",s.font="150px Jacquard",s.fillText("Yo ya estoy dentro",r/2,a-150,r-90),s.font='600 44px "Barlow Condensed",sans-serif',s.fillStyle="#ffd9a0",s.fillText("CASTA Y CORAJE \xB7 EL CAMINO AL PIZJU\xC1N",r/2,a-78)}),A.tv=0,A.tk=0,e.value=t,Ye.tarj.value=i,A.car.visible=n}Nt("#comp").onclick=async()=>{if(!A.img)return;let i=await new Promise(n=>A.img.toBlob(n,"image/jpeg",.92)),e=new File([i],"Camino al Pizjuan.jpg",{type:"image/jpeg"});try{if(navigator.canShare&&navigator.canShare({files:[e]})){await navigator.share({files:[e],text:"Yo ya estoy dentro. castaycorajesvq.github.io/App"});return}}catch(n){if(n.name==="AbortError")return}let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e.name,t.click()};Nt("#otra").onclick=()=>location.reload();Nt("#salir").onclick=()=>{location.href="../../"};Nt("#son").onclick=()=>{let i=window.CYCAudio.toggle();Nt("#son").setAttribute("aria-pressed",i),Nt("#son").classList.toggle("mudo",i),Zn&&Zn.mudo(i)};wn.addEventListener("pointerdown",()=>{A.toque=!0});addEventListener("keydown",()=>{A.toque=!0});async function T_(){try{Hl(),await c_(),m_(),A.telas=Ol.map((e,t)=>{let n=Du(t,zn),s=ai(n);return(A.min=A.min||[]).push(n.toDataURL("image/jpeg",.8)),s}),Pn.material.uniforms.m.value=A.telas[0],A.buf=0,G.x=ya(G.d),A.neg=1,Yl(.016),Sa(),Pn.visible=!0,Sa(),Pn.visible=!1,Nt("#carga").classList.add("lista");let i=Nt("#ir");i.disabled=!1,i.textContent="Salir de casa",i.onclick=()=>{if(!Mi){try{Ne.ini(),Ne.on&&Ne.prepara()}catch(e){console.error(e)}Nt("#portada").classList.add("fuera"),Zn&&Zn.sale(),Nt("#hud").classList.add("on"),A.ne=1,A.neg=1,Mi=Dd(),Mr=!1,_r=performance.now(),requestAnimationFrame(Ju)}},window.PRU={r:nn,cr:e=>Vd=e,GE:ln,tx:tn,J:G,Z:Yn,mundo:Tt,est:A,LISTA:rt,U:Ye,S:Ne,cam:it,rev:Sr,bus:Si,listo:!0,paso(e,t=1/30){for(let n=0;n<e;n++)Yl(t);Sa()},ini(){Nt("#portada").remove(),Mi=Dd()},ve(e,t,n){G.d=e,G.ty=G.yaw=t,G.tp=G.pit=n,br=fe+9e9},suelta(){br=0},elige:e=>Xl&&Xl(e),anda(e){G.and=e},nivel:rs,exp:e=>Ma=e,foto(){return Hd(),A.img.toDataURL("image/jpeg",.9)},vis:e=>({buf:Pn,vas:Sn,tj:bi})[e]}}catch(i){console.error(i),Nt("#carga").hidden=!0;let e=Nt("#ir");e.textContent="No se ha podido abrir",Nt("#aviso").textContent="Tu navegador no puede con este juego o se ha cortado la descarga. Prueba a recargar o a actualizar el m\xF3vil.",window.PRU={error:String(i&&i.stack||i)}}}wn.addEventListener("webglcontextlost",i=>{i.preventDefault(),Mr=!0,Ne.calla(.2),Yt("El m\xF3vil se ha quedado sin memoria.<br>Recarga la p\xE1gina para seguir.",999),ql.classList.add("on")});var Zn=null,Wd=!1;try{Wd=localStorage.getItem("cycMode")==="full"}catch{}if(Wd){try{Zn=vd(Ne)}catch{}T_()}else Nt("#carga").hidden=!0,Nt("#ir").textContent="En pruebas",Nt("#aviso").textContent="Este juego a\xFAn est\xE1 en pruebas y solo se abre con c\xF3digo de acceso.";})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
