(()=>{var Rh=0,Pl=1,Ih=2;var yr=1,Ph=2,Ls=3,Vn=0,Ht=1,jt=2,es=0,Oi=1,ts=2,Ll=3,Dl=4,Lh=5;var ns=100,Dh=101,Nh=102,Uh=103,Fh=104,Oh=200,Bh=201,zh=202,kh=203,Nl=204,Ul=205,Vh=206,Gh=207,Hh=208,Wh=209,Xh=210,qh=211,Yh=212,Zh=213,Jh=214,ga=0,xa=1,_a=2,bs=3,va=4,ya=5,Ma=6,Sa=7,Fl=0,$h=1,Kh=2,En=0,Ol=1,Bl=2,zl=3,kl=4,Vl=5,Gl=6,Hl=7;var Wl=300,pi=301,Bi=302,Mr=303,Sr=304,Ts=1e3,Tn=1001,ba=1002,vt=1003,Za=1004;var Xl=1005;var yt=1006,jh=1007;var Gn=1008;var pn=1009,ql=1010,Yl=1011,Ds=1012,Ja=1013,Hn=1014,an=1015,Wt=1016,$a=1017,Ka=1018,is=1020,Zl=35902,Jl=35899,$l=1021,Kl=1022,mn=1023,Jn=1026,jn=1027,jl=1028,ja=1029,zi=1030,Qa=1031;var eo=1033,br=33776,Tr=33777,wr=33778,Ar=33779,to=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37488,co=37489,Er=37490,ho=37491,uo=37808,fo=37809,po=37810,mo=37811,go=37812,xo=37813,_o=37814,vo=37815,yo=37816,Mo=37817,So=37818,bo=37819,To=37820,wo=37821,Ao=36492,Eo=36494,Co=36495,Ro=36283,Io=36284,Cr=36285,Po=36286;var tr=2300,Ta=2301,fa=2302,wl=2303,Al=2400,El=2401,Cl=2402;var Qh=3200;var Ql=0,eu=1,mi="",Gt="srgb",Ki="srgb-linear",nr="linear",st="srgb";var pa=7680;var tu=519,nu=512,iu=513,su=514,ec=515,ru=516,au=517,tc=518,nc=519,ou=35044,Ns=35048;var Ct="300 es",wn=2e3,ir=2001;function Pd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Ld={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ld.Float16Array=Float16Array);function Dd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lu(){let i=ws("canvas");return i.style.display="block",i}var eh={},As=null;function ic(...i){let e="THREE."+i.shift();As?As("log",e,...i):console.log(e,...i)}function cu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ie(...i){i=cu(i);let e="THREE."+i.shift();if(As)As("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function De(...i){i=cu(i);let e="THREE."+i.shift();if(As)As("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zn(...i){let e=i.join(" ");e in eh||(eh[e]=!0,Ie(...i))}function hu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var uu={[ga]:ga,[_a]:Ma,[va]:va,[bs]:ya,[xa]:xa,[Ma]:_a,[Sa]:Sa,[ya]:bs},$n=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,wa=180/Math.PI;function Rr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function Nd(i,e){return(i%e+e)%e}function nl(i,e,t){return(1-t)*i+t*e}function Lo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ud(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Fd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var cc=class cc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cc.prototype.isVector2=!0;var Ve=cc,An=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],h=n[s+1],u=n[s+2],m=n[s+3],p=r[a+0],x=r[a+1],f=r[a+2],y=r[a+3];if(m!==y||l!==p||h!==x||u!==f){let g=l*p+h*x+u*f+m*y;g<0&&(p=-p,x=-x,f=-f,y=-y,g=-g);let c=1-o;if(g<.9995){let M=Math.acos(g),A=Math.sin(M);c=Math.sin(c*M)/A,o=Math.sin(o*M)/A,l=l*c+p*o,h=h*c+x*o,u=u*c+f*o,m=m*c+y*o}else{l=l*c+p*o,h=h*c+x*o,u=u*c+f*o,m=m*c+y*o;let M=1/Math.sqrt(l*l+h*h+u*u+m*m);l*=M,h*=M,u*=M,m*=M}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=m}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],u=n[s+3],m=r[a],p=r[a+1],x=r[a+2],f=r[a+3];return e[t]=o*f+u*m+l*x-h*p,e[t+1]=l*f+u*p+h*m-o*x,e[t+2]=h*f+u*x+o*p-l*m,e[t+3]=u*f-o*m-l*p-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(s/2),m=o(r/2),p=l(n/2),x=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=p*u*m+h*x*f,this._y=h*x*m-p*u*f,this._z=h*u*f+p*x*m,this._w=h*u*m-p*x*f;break;case"YXZ":this._x=p*u*m+h*x*f,this._y=h*x*m-p*u*f,this._z=h*u*f-p*x*m,this._w=h*u*m+p*x*f;break;case"ZXY":this._x=p*u*m-h*x*f,this._y=h*x*m+p*u*f,this._z=h*u*f+p*x*m,this._w=h*u*m-p*x*f;break;case"ZYX":this._x=p*u*m-h*x*f,this._y=h*x*m+p*u*f,this._z=h*u*f-p*x*m,this._w=h*u*m+p*x*f;break;case"YZX":this._x=p*u*m+h*x*f,this._y=h*x*m+p*u*f,this._z=h*u*f-p*x*m,this._w=h*u*m-p*x*f;break;case"XZY":this._x=p*u*m-h*x*f,this._y=h*x*m-p*u*f,this._z=h*u*f+p*x*m,this._w=h*u*m+p*x*f;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],u=t[6],m=t[10],p=n+o+m;if(p>0){let x=.5/Math.sqrt(p+1);this._w=.25/x,this._x=(u-l)*x,this._y=(r-h)*x,this._z=(a-s)*x}else if(n>o&&n>m){let x=2*Math.sqrt(1+n-o-m);this._w=(u-l)/x,this._x=.25*x,this._y=(s+a)/x,this._z=(r+h)/x}else if(o>m){let x=2*Math.sqrt(1+o-n-m);this._w=(r-h)/x,this._x=(s+a)/x,this._y=.25*x,this._z=(l+u)/x}else{let x=2*Math.sqrt(1+m-n-o);this._w=(a-s)/x,this._x=(r+h)/x,this._y=(l+u)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,u=t._w;return this._x=n*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-n*h,this._z=r*u+a*h+n*l-s*o,this._w=a*u-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,t=Math.sin(t*h)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hc=class hc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*n),u=2*(o*t-r*s),m=2*(r*n-a*t);return this.x=t+l*h+a*m-o*u,this.y=n+l*u+o*h-r*m,this.z=s+l*m+r*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hc.prototype.isVector3=!0;var z=hc,il=new z,th=new An,uc=class uc{constructor(e,t,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h)}set(e,t,n,s,r,a,o,l,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],u=n[4],m=n[7],p=n[2],x=n[5],f=n[8],y=s[0],g=s[3],c=s[6],M=s[1],A=s[4],T=s[7],C=s[2],_=s[5],d=s[8];return r[0]=a*y+o*M+l*C,r[3]=a*g+o*A+l*_,r[6]=a*c+o*T+l*d,r[1]=h*y+u*M+m*C,r[4]=h*g+u*A+m*_,r[7]=h*c+u*T+m*d,r[2]=p*y+x*M+f*C,r[5]=p*g+x*A+f*_,r[8]=p*c+x*T+f*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-n*r*u+n*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],m=u*a-o*h,p=o*l-u*r,x=h*r-a*l,f=t*m+n*p+s*x;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return e[0]=m*y,e[1]=(s*h-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=p*y,e[4]=(u*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=x*y,e[7]=(n*l-h*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sl.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sl.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};uc.prototype.isMatrix3=!0;var Oe=uc,sl=new Oe,nh=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Od(){let i={enabled:!0,workingColorSpace:Ki,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===st&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===st&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ki]:{primaries:e,whitePoint:n,transfer:nr,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:n,transfer:st,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),i}var je=Od();function ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,Aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ls===void 0&&(ls=ws("canvas")),ls.width=e.width,ls.height=e.height;let s=ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ws("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ui(t[n]/255)*255):t[n]=ui(t[n]);return{data:t,width:e.width,height:e.height}}else return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bd=0,Es=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rl(s[a].image)):r.push(rl(s[a]))}else r=rl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var zd=0,al=new z,Kt=class i extends $n{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,s=Tn,r=yt,a=Gn,o=mn,l=pn,h=i.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Rr(),this.name="",this.source=new Es(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ts:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ts:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Wl;Kt.DEFAULT_ANISOTROPY=1;var dc=class dc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],u=l[4],m=l[8],p=l[1],x=l[5],f=l[9],y=l[2],g=l[6],c=l[10];if(Math.abs(u-p)<.01&&Math.abs(m-y)<.01&&Math.abs(f-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(m+y)<.1&&Math.abs(f+g)<.1&&Math.abs(h+x+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(h+1)/2,T=(x+1)/2,C=(c+1)/2,_=(u+p)/4,d=(m+y)/4,v=(f+g)/4;return A>T&&A>C?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=_/n,r=d/n):T>C?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=_/s,r=v/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=d/r,s=v/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-f)*(g-f)+(m-y)*(m-y)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(g-f)/M,this.y=(m-y)/M,this.z=(p-u)/M,this.w=Math.acos((h+x+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dc.prototype.isVector4=!0;var ft=dc,Ea=class extends $n{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Es(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lt=class extends Ea{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sr=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ca=class extends Kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vt,this.minFilter=vt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ya=class Ya{constructor(e,t,n,s,r,a,o,l,h,u,m,p,x,f,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,h,u,m,p,x,f,y,g)}set(e,t,n,s,r,a,o,l,h,u,m,p,x,f,y,g){let c=this.elements;return c[0]=e,c[4]=t,c[8]=n,c[12]=s,c[1]=r,c[5]=a,c[9]=o,c[13]=l,c[2]=h,c[6]=u,c[10]=m,c[14]=p,c[3]=x,c[7]=f,c[11]=y,c[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ya().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(e.order==="XYZ"){let p=a*u,x=a*m,f=o*u,y=o*m;t[0]=l*u,t[4]=-l*m,t[8]=h,t[1]=x+f*h,t[5]=p-y*h,t[9]=-o*l,t[2]=y-p*h,t[6]=f+x*h,t[10]=a*l}else if(e.order==="YXZ"){let p=l*u,x=l*m,f=h*u,y=h*m;t[0]=p+y*o,t[4]=f*o-x,t[8]=a*h,t[1]=a*m,t[5]=a*u,t[9]=-o,t[2]=x*o-f,t[6]=y+p*o,t[10]=a*l}else if(e.order==="ZXY"){let p=l*u,x=l*m,f=h*u,y=h*m;t[0]=p-y*o,t[4]=-a*m,t[8]=f+x*o,t[1]=x+f*o,t[5]=a*u,t[9]=y-p*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let p=a*u,x=a*m,f=o*u,y=o*m;t[0]=l*u,t[4]=f*h-x,t[8]=p*h+y,t[1]=l*m,t[5]=y*h+p,t[9]=x*h-f,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let p=a*l,x=a*h,f=o*l,y=o*h;t[0]=l*u,t[4]=y-p*m,t[8]=f*m+x,t[1]=m,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=x*m+f,t[10]=p-y*m}else if(e.order==="XZY"){let p=a*l,x=a*h,f=o*l,y=o*h;t[0]=l*u,t[4]=-m,t[8]=h*u,t[1]=p*m+y,t[5]=a*u,t[9]=x*m-f,t[2]=f*m-x,t[6]=o*u,t[10]=y*m+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kd,e,Vd)}lookAt(e,t,n){let s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Si.crossVectors(n,hn),Si.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Si.crossVectors(n,hn)),Si.normalize(),kr.crossVectors(hn,Si),s[0]=Si.x,s[4]=kr.x,s[8]=hn.x,s[1]=Si.y,s[5]=kr.y,s[9]=hn.y,s[2]=Si.z,s[6]=kr.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],u=n[1],m=n[5],p=n[9],x=n[13],f=n[2],y=n[6],g=n[10],c=n[14],M=n[3],A=n[7],T=n[11],C=n[15],_=s[0],d=s[4],v=s[8],I=s[12],w=s[1],E=s[5],L=s[9],P=s[13],D=s[2],F=s[6],H=s[10],B=s[14],X=s[3],W=s[7],J=s[11],me=s[15];return r[0]=a*_+o*w+l*D+h*X,r[4]=a*d+o*E+l*F+h*W,r[8]=a*v+o*L+l*H+h*J,r[12]=a*I+o*P+l*B+h*me,r[1]=u*_+m*w+p*D+x*X,r[5]=u*d+m*E+p*F+x*W,r[9]=u*v+m*L+p*H+x*J,r[13]=u*I+m*P+p*B+x*me,r[2]=f*_+y*w+g*D+c*X,r[6]=f*d+y*E+g*F+c*W,r[10]=f*v+y*L+g*H+c*J,r[14]=f*I+y*P+g*B+c*me,r[3]=M*_+A*w+T*D+C*X,r[7]=M*d+A*E+T*F+C*W,r[11]=M*v+A*L+T*H+C*J,r[15]=M*I+A*P+T*B+C*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],m=e[6],p=e[10],x=e[14],f=e[3],y=e[7],g=e[11],c=e[15],M=l*x-h*p,A=o*x-h*m,T=o*p-l*m,C=a*x-h*u,_=a*p-l*u,d=a*m-o*u;return t*(y*M-g*A+c*T)-n*(f*M-g*C+c*_)+s*(f*A-y*C+c*d)-r*(f*T-y*_+g*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],u=e[10];return t*(a*u-o*h)-n*(r*u-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],m=e[9],p=e[10],x=e[11],f=e[12],y=e[13],g=e[14],c=e[15],M=t*o-n*a,A=t*l-s*a,T=t*h-r*a,C=n*l-s*o,_=n*h-r*o,d=s*h-r*l,v=u*y-m*f,I=u*g-p*f,w=u*c-x*f,E=m*g-p*y,L=m*c-x*y,P=p*c-x*g,D=M*P-A*L+T*E+C*w-_*I+d*v;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return e[0]=(o*P-l*L+h*E)*F,e[1]=(s*L-n*P-r*E)*F,e[2]=(y*d-g*_+c*C)*F,e[3]=(p*_-m*d-x*C)*F,e[4]=(l*w-a*P-h*I)*F,e[5]=(t*P-s*w+r*I)*F,e[6]=(g*T-f*d-c*A)*F,e[7]=(u*d-p*T+x*A)*F,e[8]=(a*L-o*w+h*v)*F,e[9]=(n*w-t*L-r*v)*F,e[10]=(f*_-y*T+c*M)*F,e[11]=(m*T-u*_-x*M)*F,e[12]=(o*I-a*E-l*v)*F,e[13]=(t*E-n*I+s*v)*F,e[14]=(y*A-f*C-g*M)*F,e[15]=(u*C-m*A+p*M)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,h=r*a,u=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+n,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,u=a+a,m=o+o,p=r*h,x=r*u,f=r*m,y=a*u,g=a*m,c=o*m,M=l*h,A=l*u,T=l*m,C=n.x,_=n.y,d=n.z;return s[0]=(1-(y+c))*C,s[1]=(x+T)*C,s[2]=(f-A)*C,s[3]=0,s[4]=(x-T)*_,s[5]=(1-(p+c))*_,s[6]=(g+M)*_,s[7]=0,s[8]=(f+A)*d,s[9]=(g-M)*d,s[10]=(1-(p+y))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),l=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Nn.copy(this);let h=1/a,u=1/o,m=1/l;return Nn.elements[0]*=h,Nn.elements[1]*=h,Nn.elements[2]*=h,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=m,Nn.elements[9]*=m,Nn.elements[10]*=m,t.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=wn,l=!1){let h=this.elements,u=2*r/(t-e),m=2*r/(n-s),p=(t+e)/(t-e),x=(n+s)/(n-s),f,y;if(l)f=r/(a-r),y=a*r/(a-r);else if(o===wn)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===ir)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=p,h[12]=0,h[1]=0,h[5]=m,h[9]=x,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=wn,l=!1){let h=this.elements,u=2/(t-e),m=2/(n-s),p=-(t+e)/(t-e),x=-(n+s)/(n-s),f,y;if(l)f=1/(a-r),y=a/(a-r);else if(o===wn)f=-2/(a-r),y=-(a+r)/(a-r);else if(o===ir)f=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=p,h[1]=0,h[5]=m,h[9]=0,h[13]=x,h[2]=0,h[6]=0,h[10]=f,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ya.prototype.isMatrix4=!0;var tt=Ya,cs=new z,Nn=new tt,kd=new z(0,0,0),Vd=new z(1,1,1),Si=new z,kr=new z,hn=new z,sh=new tt,rh=new An,Kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],m=s[2],p=s[6],x=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,x),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,x),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rh.setFromEuler(this),this.setFromQuaternion(rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gd=0,ah=new z,hs=new An,ri=new tt,Vr=new z,$s=new z,Hd=new z,Wd=new An,oh=new z(1,0,0),lh=new z(0,1,0),ch=new z(0,0,1),hh={type:"added"},Xd={type:"removed"},us={type:"childadded",child:null},ol={type:"childremoved",child:null},ll=!0,cl=!0,zn=class i extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Kn,n=new An,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new tt},normalMatrix:{value:new Oe}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=ll,this.matrixWorldAutoUpdate=cl,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.multiply(hs),this}rotateOnWorldAxis(e,t){return hs.setFromAxisAngle(e,t),this.quaternion.premultiply(hs),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(lh,e)}rotateZ(e){return this.rotateOnAxis(ch,e)}translateOnAxis(e,t){return ah.copy(e).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(lh,e)}translateZ(e){return this.translateOnAxis(ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Vr.copy(e):Vr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt($s,Vr,this.up):ri.lookAt(Vr,$s,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(ri),this.quaternion.premultiply(hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),us.child=e,this.dispatchEvent(us),us.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xd),ol.child=e,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),us.child=e,this.dispatchEvent(us),us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,Hd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Wd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let m=l[h];r(e.shapes,m)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),m=a(e.shapes),p=a(e.skeletons),x=a(e.animations),f=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),x.length>0&&(n.animations=x),f.length>0&&(n.nodes=f)}return n.object=s,n;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ll}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ll=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cl=e}};zn.DEFAULT_UP=new z(0,1,0);var Bt=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},qd={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),c=this._getHandJoint(h,y);g!==null&&(c.matrix.fromArray(g.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=g.radius),c.visible=g!==null}let u=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],p=u.position.distanceTo(m.position),x=.02,f=.005;h.inputState.pinching&&p>x+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=x-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},qi={h:0,s:0,l:0};function hl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Nd(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=hl(a,r,e+1/3),this.g=hl(a,r,e),this.b=hl(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=Gt){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let n=du[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ui(e.r),this.g=ui(e.g),this.b=ui(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return je.workingToColorSpace(Jt.copy(this),e),Math.round(Je(Jt.r*255,0,255))*65536+Math.round(Je(Jt.g*255,0,255))*256+Math.round(Je(Jt.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(Jt.copy(this),t);let n=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let m=a-o;switch(h=u<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=Gt){je.workingToColorSpace(Jt.copy(this),e);let t=Jt.r,n=Jt.g,s=Jt.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(qi),Un.s===0&&(Un.h=qi.h),qi.s===0&&(qi.h=Un.h);let n=nl(Un.h,qi.h,t),s=nl(Un.s,qi.s,t),r=nl(Un.l,qi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jt=new ze;ze.NAMES=du;var Ai=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new z,ai=new z,ul=new z,oi=new z,ds=new z,fs=new z,uh=new z,dl=new z,fl=new z,pl=new z,ml=new ft,gl=new ft,xl=new ft,ar=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),ai.subVectors(n,t),ul.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(ai),l=Fn.dot(ul),h=ai.dot(ai),u=ai.dot(ul),m=a*h-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,x=(h*l-o*u)*p,f=(a*u-o*l)*p;return r.set(1-x-f,f,x)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(a,oi.y),l.addScaledVector(o,oi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ml.setScalar(0),gl.setScalar(0),xl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,n),xl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ml,r.x),a.addScaledVector(gl,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),ai.subVectors(e,t),Fn.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Fn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,n),fs.subVectors(r,n),dl.subVectors(e,n);let l=ds.dot(dl),h=fs.dot(dl);if(l<=0&&h<=0)return t.copy(n);fl.subVectors(e,s);let u=ds.dot(fl),m=fs.dot(fl);if(u>=0&&m<=u)return t.copy(s);let p=l*m-u*h;if(p<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(n).addScaledVector(ds,a);pl.subVectors(e,r);let x=ds.dot(pl),f=fs.dot(pl);if(f>=0&&x<=f)return t.copy(r);let y=x*h-l*f;if(y<=0&&h>=0&&f<=0)return o=h/(h-f),t.copy(n).addScaledVector(fs,o);let g=u*f-x*m;if(g<=0&&m-u>=0&&x-f>=0)return uh.subVectors(r,s),o=(m-u)/(m-u+(x-f)),t.copy(s).addScaledVector(uh,o);let c=1/(g+y+p);return a=y*c,o=p*c,t.copy(n).addScaledVector(ds,a).addScaledVector(fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ei=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Gr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(e.matrixWorld),this.union(Gr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ks),Hr.subVectors(this.max,Ks),ps.subVectors(e.a,Ks),ms.subVectors(e.b,Ks),gs.subVectors(e.c,Ks),!_l(Yd,ps,ms,gs,Hr)))return!1;bi.subVectors(ms,ps),Ti.subVectors(gs,ms),Yi.subVectors(ps,gs);let t=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Yi.z,Yi.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Yi.z,0,-Yi.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Yi.y,Yi.x,0];return _l(t,ps,ms,gs,Hr)?(Wr.crossVectors(bi,Ti),t=[Wr.x,Wr.y,Wr.z],_l(t,ps,ms,gs,Hr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new z,new z,new z,new z,new z,new z,new z,new z],On=new z,Gr=new Ei,ps=new z,ms=new z,gs=new z,bi=new z,Ti=new z,Yi=new z,Ks=new z,Hr=new z,Wr=new z,Zi=new z,Yd=[1,0,0,0,1,0,0,0,1];function _l(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=e.dot(Zi),h=t.dot(Zi),u=n.dot(Zi);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Et=new z,Xr=new Ve,Zd=0,Xe=class extends $n{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ou,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Xr.fromBufferAttribute(this,t),Xr.applyMatrix3(e),this.setXY(t,Xr.x,Xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ud(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fd(e,this.array)}};var or=class extends Xe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var lr=class extends Xe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Xe{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jd=new Ei,js=new z,vl=new z,ji=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;js.subVectors(e,this.center);let t=js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(js.copy(e.center).add(vl)),this.expandByPoint(js.copy(e.center).sub(vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$d=0,bn=new tt,yl=new zn,xs=new z,un=new Ei,Qs=new Ei,qn=new z,qr=new z,Yr=new z,Dt=class i extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pd(e)?lr:or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bn.makeRotationFromQuaternion(e),this.applyMatrix4(bn),this}rotateX(e){return bn.makeRotationX(e),this.applyMatrix4(bn),this}rotateY(e){return bn.makeRotationY(e),this.applyMatrix4(bn),this}rotateZ(e){return bn.makeRotationZ(e),this.applyMatrix4(bn),this}translate(e,t,n){return bn.makeTranslation(e,t,n),this.applyMatrix4(bn),this}scale(e,t,n){return bn.makeScale(e,t,n),this.applyMatrix4(bn),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(qr.addVectors(this.boundingBox.min,un.min),Yr.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(qr),this.boundingBox.expandByPoint(Yr)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(qr.addVectors(un.min,Qs.min),Yr.addVectors(un.max,Qs.max),un.expandByPoint(qr),un.expandByPoint(Yr)):(un.expandByPoint(Qs.min),un.expandByPoint(Qs.max))}un.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)qn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(qn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)qn.fromBufferAttribute(o,h),l&&(xs.fromBufferAttribute(e,h),qn.add(xs)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new z,l[I]=new z;let u=new z,m=new z,p=new z,x=new Ve,f=new Ve,y=new Ve,g=new z,c=new z;function M(I,w,E){h[I]=h[w]=h[E]=1,u.fromBufferAttribute(n,I),m.fromBufferAttribute(n,w),p.fromBufferAttribute(n,E),x.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),y.fromBufferAttribute(r,E),m.sub(u),p.sub(u),f.sub(x),y.sub(x);let L=1/(f.x*y.y-y.x*f.y);isFinite(L)&&(g.copy(m).multiplyScalar(y.y).addScaledVector(p,-f.y).multiplyScalar(L),c.copy(p).multiplyScalar(f.x).addScaledVector(m,-y.x).multiplyScalar(L),o[I].add(g),o[w].add(g),o[E].add(g),l[I].add(c),l[w].add(c),l[E].add(c))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let I=0,w=A.length;I<w;++I){let E=A[I],L=E.start,P=E.count;for(let D=L,F=Math.min(e.count,L+P);D<F;D+=3)M(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let T=new z,C=new z,_=new z,d=new z;function v(I){_.fromBufferAttribute(s,I),d.copy(_);let w=o[I];T.copy(w),T.sub(_.multiplyScalar(_.dot(w))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),C.crossVectors(d,w);let L=C.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,L)}for(let I=0,w=n.count;I<w;++I)h[I]&&v(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,x=n.count;p<x;p++)n.setXYZ(p,0,0,0);let s=new z,r=new z,a=new z,o=new z,l=new z,h=new z,u=new z,m=new z;if(e)for(let p=0,x=e.count;p<x;p+=3){let f=e.getX(p+0),y=e.getX(p+1),g=e.getX(p+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,y),h.fromBufferAttribute(n,g),o.add(u),l.add(u),h.add(u),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let p=0,x=t.count;p<x;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)qn.fromBufferAttribute(e,t),qn.normalize(),e.setXYZ(t,qn.x,qn.y,qn.z)}toNonIndexed(){function e(o,l){let h=o.array,u=o.itemSize,m=o.normalized,p=new h.constructor(l.length*u),x=0,f=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?x=l[y]*o.data.stride+o.offset:x=l[y]*u;for(let c=0;c<u;c++)p[f++]=h[x++]}return new Xe(p,u,m)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,m=h.length;u<m;u++){let p=h[u],x=e(p,n);l.push(x)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let m=0,p=h.length;m<p;m++){let x=h[m];u.push(x.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],m=r[h];for(let p=0,x=m.length;p<x;p++)u.push(m[p].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,u=a.length;h<u;h++){let m=a[h];this.addGroup(m.start,m.count,m.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ml=new z,Kd=new z,jd=new Oe,Bn=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ml.subVectors(n,t).cross(Kd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jd.getNormalMatrix(e),s=this.coplanarPoint(Ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qd=0,Ci=class extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=Oi,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Ul,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ie(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ve().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ci=new z,Sl=new z,Zr=new z,Jr=new z,cr=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sl.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(Sl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Zr),o=Jr.dot(this.direction),l=-Jr.dot(Zr),h=Jr.lengthSq(),u=Math.abs(1-a*a),m,p,x,f;if(u>0)if(m=a*l-o,p=a*o-l,f=r*u,m>=0)if(p>=-f)if(p<=f){let y=1/u;m*=y,p*=y,x=m*(m+a*p+2*o)+p*(a*m+p+2*l)+h}else p=r,m=Math.max(0,-(a*p+o)),x=-m*m+p*(p+2*l)+h;else p=-r,m=Math.max(0,-(a*p+o)),x=-m*m+p*(p+2*l)+h;else p<=-f?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),x=-m*m+p*(p+2*l)+h):p<=f?(m=0,p=Math.min(Math.max(-r,-l),r),x=p*(p+2*l)+h):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),x=-m*m+p*(p+2*l)+h);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),x=-m*m+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Sl).addScaledVector(Zr,p),x}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,p=this.origin;return h>=0?(n=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(n=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),u>=0?(r=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(e.min.z-p.z)*m,l=(e.max.z-p.z)*m):(o=(e.max.z-p.z)*m,l=(e.min.z-p.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,m=e.x-a.x,p=e.y-a.y,x=e.z-a.z,f=t.x-a.x,y=t.y-a.y,g=t.z-a.z,c=n.x-a.x,M=n.y-a.y,A=n.z-a.z,T=Math.abs(l),C=Math.abs(h),_=Math.abs(u),d,v,I,w,E,L,P,D,F,H,B,X;if(T>=C&&T>=_?(I=l,L=m,F=f,X=c,l>=0?(d=h,v=u,w=p,E=x,P=y,D=g,H=M,B=A):(d=u,v=h,w=x,E=p,P=g,D=y,H=A,B=M)):C>=_?(I=h,L=p,F=y,X=M,h>=0?(d=u,v=l,w=x,E=m,P=g,D=f,H=A,B=c):(d=l,v=u,w=m,E=x,P=f,D=g,H=c,B=A)):(I=u,L=x,F=g,X=A,u>=0?(d=l,v=h,w=m,E=p,P=f,D=y,H=c,B=M):(d=h,v=l,w=p,E=m,P=y,D=f,H=M,B=c)),I===0)return null;let W=d/I,J=v/I,me=1/I,fe=w-W*L,Fe=E-J*L,$=P-W*F,de=D-J*F,ve=H-W*X,Ae=B-J*X,oe=ve*de-Ae*$,Ne=fe*Ae-Fe*ve,pt=$*Fe-de*fe;if(s){if(oe<0||Ne<0||pt<0)return null}else if((oe<0||Ne<0||pt<0)&&(oe>0||Ne>0||pt>0))return null;let Ee=oe+Ne+pt;if(Ee===0)return null;let Qe=me*(oe*L+Ne*F+pt*X);return(Ee>0?Qe<0:Qe>0)?null:this.at(Qe/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Rs=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=Fl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},dh=new tt,Ji=new cr,$r=new ji,fh=new z,Kr=new z,jr=new z,Qr=new z,ph=new z,mh=new z,gh=new z,ea=new Ve,ta=new Ve,na=new Ve,bl=new ft,ia=new ft,xh=new z,sa=new z,it=class extends zn{constructor(e=new Dt,t=new Rs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){ia.setScalar(0);for(let h=0,u=a.length;h<u;h++){let m=l[h];m!==0&&(bl.fromBufferAttribute(a[h],t),o?ia.addScaledVector(bl,m):ia.addScaledVector(bl.sub(n),m))}n.add(ia)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!($r.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere($r,fh)===null||Ji.origin.distanceToSquared(fh)>(e.far-e.near)**2))&&(dh.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(dh),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,p=r.groups,x=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,y=p.length;f<y;f++){let g=p[f],c=a[g.materialIndex],M=Math.max(g.start,x.start),A=Math.min(o.count,Math.min(g.start+g.count,x.start+x.count));for(let T=M,C=A;T<C;T+=3){let _=o.getX(T),d=o.getX(T+1),v=o.getX(T+2);s=ra(this,c,e,n,h,u,m,_,d,v),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,x.start),y=Math.min(o.count,x.start+x.count);for(let g=f,c=y;g<c;g+=3){let M=o.getX(g),A=o.getX(g+1),T=o.getX(g+2);s=ra(this,a,e,n,h,u,m,M,A,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,y=p.length;f<y;f++){let g=p[f],c=a[g.materialIndex],M=Math.max(g.start,x.start),A=Math.min(l.count,Math.min(g.start+g.count,x.start+x.count));for(let T=M,C=A;T<C;T+=3){let _=T,d=T+1,v=T+2;s=ra(this,c,e,n,h,u,m,_,d,v),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let f=Math.max(0,x.start),y=Math.min(l.count,x.start+x.count);for(let g=f,c=y;g<c;g+=3){let M=g,A=g+1,T=g+2;s=ra(this,a,e,n,h,u,m,M,A,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ef(i,e,t,n,s,r,a,o){let l;if(e.side===Ht?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Vn,o),l===null)return null;sa.copy(o),sa.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(sa);return h<t.near||h>t.far?null:{distance:h,point:sa.clone(),object:i}}function ra(i,e,t,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,Kr),i.getVertexAttribute("position",l,jr),i.getVertexAttribute("position",h,Qr);let u=ef(i,e,t,n,Kr,jr,Qr,xh);if(u){let m=new z;ar.getBarycoord(xh,Kr,jr,Qr,m),s&&(i.getVertexAttribute("uv",o,ea),i.getVertexAttribute("uv",l,ta),i.getVertexAttribute("uv",h,na),u.uv=new Ve().addScaledVector(ea,m.x).addScaledVector(ta,m.y).addScaledVector(na,m.z)),r&&(i.getVertexAttribute("uv1",o,ea),i.getVertexAttribute("uv1",l,ta),i.getVertexAttribute("uv1",h,na),u.uv1=new Ve().addScaledVector(ea,m.x).addScaledVector(ta,m.y).addScaledVector(na,m.z)),a&&(i.getVertexAttribute("normal",o,ph),i.getVertexAttribute("normal",l,mh),i.getVertexAttribute("normal",h,gh),u.normal=new z().addScaledVector(ph,m.x).addScaledVector(mh,m.y).addScaledVector(gh,m.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c:h,normal:new z,materialIndex:0};ar.getNormal(Kr,jr,Qr,p.normal),u.face=p,u.barycoord=m}return u}var Ri=class extends Kt{constructor(e=null,t=1,n=1,s,r,a,o,l,h=vt,u=vt,m,p){super(null,a,o,l,h,u,s,r,m,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class extends Xe{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var $i=new ji,tf=new Ve(.5,.5),aa=new z,Qi=class{constructor(e=new Bn,t=new Bn,n=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],m=r[5],p=r[6],x=r[7],f=r[8],y=r[9],g=r[10],c=r[11],M=r[12],A=r[13],T=r[14],C=r[15];if(s[0].setComponents(h-a,x-u,c-f,C-M).normalize(),s[1].setComponents(h+a,x+u,c+f,C+M).normalize(),s[2].setComponents(h+o,x+m,c+y,C+A).normalize(),s[3].setComponents(h-o,x-m,c-y,C-A).normalize(),n)s[4].setComponents(l,p,g,T).normalize(),s[5].setComponents(h-l,x-p,c-g,C-T).normalize();else if(s[4].setComponents(h-l,x-p,c-g,C-T).normalize(),t===wn)s[5].setComponents(h+l,x+p,c+g,C+T).normalize();else if(t===ir)s[5].setComponents(l,p,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=tf.distanceTo(e.center);return $i.radius=.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(aa.x=s.normal.x>0?e.max.x:e.min.x,aa.y=s.normal.y>0?e.max.y:e.min.y,aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_h=new tt,Ra=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];_h.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(_h,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Is=class extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ia=new z,Pa=new z,vh=new tt,er=new cr,oa=new ji,Tl=new z,yh=new z,La=class extends zn{constructor(e=new Dt,t=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ia.fromBufferAttribute(t,s-1),Pa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ia.distanceTo(Pa);e.setAttribute("lineDistance",new _t(n,1))}else Ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(s),oa.radius+=r,e.ray.intersectsSphere(oa)===!1)return;vh.copy(s).invert(),er.copy(e.ray).applyMatrix4(vh);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let x=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let y=x,g=f-1;y<g;y+=h){let c=u.getX(y),M=u.getX(y+1),A=la(this,e,er,l,c,M,y);A&&t.push(A)}if(this.isLineLoop){let y=u.getX(f-1),g=u.getX(x),c=la(this,e,er,l,y,g,f-1);c&&t.push(c)}}else{let x=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let y=x,g=f-1;y<g;y+=h){let c=la(this,e,er,l,y,y+1,y);c&&t.push(c)}if(this.isLineLoop){let y=la(this,e,er,l,f-1,x,f-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function la(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ia.fromBufferAttribute(o,s),Pa.fromBufferAttribute(o,r),t.distanceSqToSegment(Ia,Pa,Tl,yh)>n)return;Tl.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Tl);if(!(h<e.near||h>e.far))return{distance:h,point:yh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Mh=new z,Sh=new z,hr=class extends La{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mh.fromBufferAttribute(t,s),Sh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mh.distanceTo(Sh);e.setAttribute("lineDistance",new _t(n,1))}else Ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ur=class extends Kt{constructor(e=[],t=pi,n,s,r,a,o,l,h,u){super(e,t,n,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dr=class extends Kt{constructor(e,t,n,s,r,a,o,l,h){super(e,t,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends Kt{constructor(e,t,n=Hn,s,r,a,o=vt,l=vt,h,u=Jn,m=1){if(u!==Jn&&u!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:m};super(p,s,r,a,o,l,u,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Es(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fr=class extends di{constructor(e,t=Hn,n=pi,s,r,a=vt,o=vt,l,h=Jn){let u={width:e,height:e,depth:1},m=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,l,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pr=class extends Kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ii=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],m=[],p=0,x=0;f("z","y","x",-1,-1,n,t,e,a,r,0),f("z","y","x",1,-1,n,t,-e,a,r,1),f("x","z","y",1,1,e,n,t,s,a,2),f("x","z","y",1,-1,e,n,-t,s,a,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(m,2));function f(y,g,c,M,A,T,C,_,d,v,I){let w=T/d,E=C/v,L=T/2,P=C/2,D=_/2,F=d+1,H=v+1,B=0,X=0,W=new z;for(let J=0;J<H;J++){let me=J*E-P;for(let fe=0;fe<F;fe++){let Fe=fe*w-L;W[y]=Fe*M,W[g]=me*A,W[c]=D,h.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[c]=_>0?1:-1,u.push(W.x,W.y,W.z),m.push(fe/d),m.push(1-J/v),B+=1}}for(let J=0;J<v;J++)for(let me=0;me<d;me++){let fe=p+me+F*J,Fe=p+me+F*(J+1),$=p+(me+1)+F*(J+1),de=p+(me+1)+F*J;l.push(fe,Fe,de),l.push(Fe,$,de),X+=6}o.addGroup(x,X,I),x+=X,p+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},mr=class i extends Dt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],h=[],u=t/2,m=Math.PI/2*e,p=t,x=2*m+p,f=n*2+r,y=s+1,g=new z,c=new z;for(let M=0;M<=f;M++){let A=0,T=0,C=0,_=0;if(M<=n){let I=M/n,w=I*Math.PI/2;T=-u-e*Math.cos(w),C=e*Math.sin(w),_=-e*Math.cos(w),A=I*m}else if(M<=n+r){let I=(M-n)/r;T=-u+I*t,C=e,_=0,A=m+I*p}else{let I=(M-n-r)/n,w=I*Math.PI/2;T=u+e*Math.sin(w),C=e*Math.cos(w),_=e*Math.sin(w),A=m+p+I*m}let d=Math.max(0,Math.min(1,A/x)),v=0;M===0?v=-.5/s:M===f&&(v=.5/s);for(let I=0;I<=s;I++){let w=I/s,E=w*Math.PI*2,L=Math.sin(E),P=Math.cos(E);c.x=-C*P,c.y=T,c.z=C*L,o.push(c.x,c.y,c.z),g.set(-C*P,_,C*L),g.normalize(),l.push(g.x,g.y,g.z),h.push(w+v,d)}if(M>0){let I=(M-1)*y;for(let w=0;w<s;w++){let E=I+w,L=I+w+1,P=M*y+w,D=M*y+w+1;a.push(E,L,P),a.push(L,D,P)}}}this.setIndex(a),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(l,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}};var fi=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],m=[],p=[],x=[],f=0,y=[],g=n/2,c=0;M(),a===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new _t(m,3)),this.setAttribute("normal",new _t(p,3)),this.setAttribute("uv",new _t(x,2));function M(){let T=new z,C=new z,_=0,d=(t-e)/n;for(let v=0;v<=r;v++){let I=[],w=v/r,E=w*(t-e)+e;for(let L=0;L<=s;L++){let P=L/s,D=P*l+o,F=Math.sin(D),H=Math.cos(D);C.x=E*F,C.y=-w*n+g,C.z=E*H,m.push(C.x,C.y,C.z),T.set(F,d,H).normalize(),p.push(T.x,T.y,T.z),x.push(P,1-w),I.push(f++)}y.push(I)}for(let v=0;v<s;v++)for(let I=0;I<r;I++){let w=y[I][v],E=y[I+1][v],L=y[I+1][v+1],P=y[I][v+1];(e>0||I!==0)&&(u.push(w,E,P),_+=3),(t>0||I!==r-1)&&(u.push(E,L,P),_+=3)}h.addGroup(c,_,0),c+=_}function A(T){let C=f,_=new Ve,d=new z,v=0,I=T===!0?e:t,w=T===!0?1:-1;for(let L=1;L<=s;L++)m.push(0,g*w,0),p.push(0,w,0),x.push(.5,.5),f++;let E=f;for(let L=0;L<=s;L++){let D=L/s*l+o,F=Math.cos(D),H=Math.sin(D);d.x=I*H,d.y=g*w,d.z=I*F,m.push(d.x,d.y,d.z),p.push(0,w,0),_.x=F*.5+.5,_.y=H*.5*w+.5,x.push(_.x,_.y),f++}for(let L=0;L<s;L++){let P=C+L,D=E+L;T===!0?u.push(D,D+1,P):u.push(D+1,D,P),v+=3}h.addGroup(c,v,T===!0?1:2),c+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kn=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),h=o+1,u=l+1,m=e/o,p=t/l,x=[],f=[],y=[],g=[];for(let c=0;c<u;c++){let M=c*p-a;for(let A=0;A<h;A++){let T=A*m-r;f.push(T,-M,0),y.push(0,0,1),g.push(A/o),g.push(1-c/l)}}for(let c=0;c<l;c++)for(let M=0;M<o;M++){let A=M+h*c,T=M+h*(c+1),C=M+1+h*(c+1),_=M+1+h*c;x.push(A,T,_),x.push(T,C,_)}this.setIndex(x),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Pi=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,u=[],m=new z,p=new z,x=[],f=[],y=[],g=[];for(let c=0;c<=n;c++){let M=[],A=c/n,T=a+A*o,C=e*Math.cos(T),_=Math.sqrt(e*e-C*C),d=0;c===0&&a===0?d=.5/t:c===n&&l===Math.PI&&(d=-.5/t);for(let v=0;v<=t;v++){let I=v/t,w=s+I*r;m.x=-_*Math.cos(w),m.y=C,m.z=_*Math.sin(w),f.push(m.x,m.y,m.z),p.copy(m).normalize(),y.push(p.x,p.y,p.z),g.push(I+d,1-A),M.push(h++)}u.push(M)}for(let c=0;c<n;c++)for(let M=0;M<t;M++){let A=u[c][M+1],T=u[c][M],C=u[c+1][M],_=u[c+1][M+1];(c!==0||a>0)&&x.push(A,T,_),(c!==n-1||l<Math.PI)&&x.push(T,C,_)}this.setIndex(x),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function ss(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(bh(s))s.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(bh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Qt(i){let e={};for(let t=0;t<i.length;t++){let n=ss(i[t]);for(let s in n)e[s]=n[s]}return e}function bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}var fu={clone:ss,merge:Qt},sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,lt=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=rf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ss(e.uniforms),this.uniformsGroups=nf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new tt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Da=class extends lt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Na=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ua=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _s(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fa=class extends Li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Al,endingEnd:Al}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case El:r=e,o=2*t-n;break;case Cl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case El:a=e,l=2*n-t;break;case Cl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,x=this._weightNext,f=(n-t)/(s-t),y=f*f,g=y*f,c=-p*g+2*p*y-p*f,M=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*f+1,A=(-1-x)*g+(1.5+x)*y+.5*f,T=x*g-x*y;for(let C=0;C!==o;++C)r[C]=c*a[u+C]+M*a[h+C]+A*a[l+C]+T*a[m+C];return r}},Oa=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=(n-t)/(s-t),m=1-u;for(let p=0;p!==o;++p)r[p]=a[h+p]*m+a[l+p]*u;return r}},Ba=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},za=class extends Li{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let f=(n-t)/(s-t),y=1-f;for(let g=0;g!==o;++g)r[g]=a[h+g]*y+a[l+g]*f;return r}let p=o*2,x=e-1;for(let f=0;f!==o;++f){let y=a[h+f],g=a[l+f],c=x*p+f*2,M=m[c],A=m[c+1],T=e*p+f*2,C=u[T],_=u[T+1],d=of(n,t,M,C,s);r[f]=pu(d,y,A,_,g)}return r}};function pu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function af(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function of(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=pu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=af(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_s(t,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_s(e.times,Array),values:_s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ca(e.settings)&&(n.settings={inTangents:_s(e.settings.inTangents,Array),outTangents:_s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new za(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case Ta:t=this.InterpolantFactoryMethodLinear;break;case fa:t=this.InterpolantFactoryMethodSmooth;break;case wl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return fa;case this.InterpolantFactoryMethodBezier:return wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ca(this.settings)&&(Th(this.settings.inTangents,e),Th(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ca(this.settings)&&(wh(this.settings.inTangents,e),wh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){De("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Dd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){De("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],u=e[o+1];if(h!==u&&(o!==1||h!==e[0]))if(s)l=!0;else{let m=o*n,p=m-n,x=m+n;for(let f=0;f!==n;++f){let y=t[m+f];if(y!==t[p+f]||y!==t[x+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let m=o*n,p=a*n;for(let x=0;x!==n;++x)t[p+x]=t[m+x]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Th(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function wh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Ta;var Di=class extends dn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=tr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="color";var Va=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="number";var Ga=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),h=e*o;for(let u=h+o;h!==u;h+=4)An.slerpFlat(r,0,a,h-o,a,h,l);return r}},gr=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ni=class extends dn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=tr;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends dn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="vector";var ma={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ah(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ah(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ah(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return h.push(u,m),this},this.removeHandler=function(u){let m=h.indexOf(u);return m!==-1&&h.splice(m,2),this},this.getHandler=function(u){for(let m=0,p=h.length;m<p;m+=2){let x=h[m],f=h[m+1];if(x.global&&(x.lastIndex=0),x.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mu=new Wa,Ps=class{constructor(e){this.manager=e!==void 0?e:mu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ps.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=new WeakMap,Xa=class extends Ps{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=ma.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let m=vs.get(a);m===void 0&&(m=[],vs.set(a,m)),m.push({onLoad:t,onError:s})}return a}let o=ws("img");function l(){u(),t&&t(this);let m=vs.get(this)||[];for(let p=0;p<m.length;p++){let x=m[p];x.onLoad&&x.onLoad(this)}vs.delete(this),r.manager.itemEnd(e)}function h(m){u(),s&&s(m),ma.remove(`image:${e}`);let p=vs.get(this)||[];for(let x=0;x<p.length;x++){let f=p[x];f.onError&&f.onError(m)}vs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ma.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var xr=class extends Ps{constructor(e){super(e)}load(e,t,n,s){let r=new Kt,a=new Xa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ha=new z,ua=new An,Yn=new z,_r=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ha,ua,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Yn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ha,ua,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wi=new z,Eh=new Ve,Ch=new Ve,$t=class extends _r{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wi.x,wi.y).multiplyScalar(-e/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-e/wi.z)}getViewSize(e,t){return this.getViewBounds(e,Eh,Ch),t.subVectors(Ch,Eh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ui=class extends _r{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var fn=class extends Dt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ys=-90,Ms=1,Fi=class extends zn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $t(ys,Ms,e,t);s.layers=this.layers,this.add(s);let r=new $t(ys,Ms,e,t);r.layers=this.layers,this.add(r);let a=new $t(ys,Ms,e,t);a.layers=this.layers,this.add(a);let o=new $t(ys,Ms,e,t);o.layers=this.layers,this.add(o);let l=new $t(ys,Ms,e,t);l.layers=this.layers,this.add(l);let h=new $t(ys,Ms,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,m=e.getRenderTarget(),p=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(m,p,x),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},qa=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var ac="\\[\\]\\.:\\/",lf=new RegExp("["+ac+"]","g"),oc="[^"+ac+"]",cf="[^"+ac.replace("\\.","")+"]",hf=/((?:WC+[\/:])*)/.source.replace("WC",oc),uf=/(WCOD+)?/.source.replace("WCOD",cf),df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oc),ff=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oc),pf=new RegExp("^"+hf+uf+df+ff+"$"),mf=["material","materials","bones","map"],da=["__proto__","constructor","prototype"],Rl=class{constructor(e,t,n){let s=n||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lf,"")}static parseTrackName(e){let t=pf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(da.includes(n)||da.includes(t.objectIndex)||da.includes(s)||da.includes(r)){De("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){De("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){De("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;De("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){De("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=Rl;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rx=new Float32Array(1);var fc=class fc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};fc.prototype.isMatrix2=!0;var Il=fc;var hi=gf();function gf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;for(;(h&8388608)===0;)h<<=1,u-=8388608;h&=-8388609,u+=947912704,r[l]=h|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function xf(i){Math.abs(i)>65504&&Ie("DataUtils.toHalfFloat(): Value out of range."),i=Je(i,-65504,65504),hi.floatView[0]=i;let e=hi.uint32View[0],t=e>>23&511;return hi.baseTable[t]+((e&8388607)>>hi.shiftTable[t])}function _f(i){let e=i>>10;return hi.uint32View[0]=hi.mantissaTable[hi.offsetTable[e]+(i&1023)]+hi.exponentTable[e],hi.floatView[0]}var vr=class{static toHalfFloat(e){return xf(e)}static fromHalfFloat(e){return _f(e)}};function lc(i,e,t,n){let s=vf(n);switch(t){case $l:return i*e;case jl:return i*e/s.components*s.byteLength;case ja:return i*e/s.components*s.byteLength;case zi:return i*e*2/s.components*s.byteLength;case Qa:return i*e*2/s.components*s.byteLength;case Kl:return i*e*3/s.components*s.byteLength;case mn:return i*e*4/s.components*s.byteLength;case eo:return i*e*4/s.components*s.byteLength;case br:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wr:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:case so:return Math.max(i,16)*Math.max(e,8)/4;case to:case io:return Math.max(i,8)*Math.max(e,8)/2;case ro:case ao:case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oo:case Er:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ao:case Eo:case Co:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ro:case Io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Cr:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vf(i){switch(i){case pn:case ql:return{byteLength:1,components:1};case Ds:case Yl:case Wt:return{byteLength:2,components:1};case $a:case Ka:return{byteLength:2,components:4};case Hn:case Ja:case an:return{byteLength:4,components:1};case Zl:case Jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ou(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mf(i){let e=new WeakMap;function t(l,h){let u=l.array,m=l.usage,p=u.byteLength,x=i.createBuffer();i.bindBuffer(h,x),i.bufferData(h,u,m),l.onUploadCallback();let f;if(u instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=i.HALF_FLOAT;else if(u instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=i.SHORT;else if(u instanceof Uint32Array)f=i.UNSIGNED_INT;else if(u instanceof Int32Array)f=i.INT;else if(u instanceof Int8Array)f=i.BYTE;else if(u instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,h,u){let m=h.array,p=h.updateRanges;if(i.bindBuffer(u,l),p.length===0)i.bufferSubData(u,0,m);else{p.sort(s);let x=0;for(let f=1;f<p.length;f++){let y=p[x],g=p[f];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++x,p[x]=g)}p.length=x+1;for(let f=0,y=p.length;f<y;f++){let g=p[f];i.bufferSubData(u,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=e.get(l);(!m||m.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,h),u.version=l.version}}return{get:r,remove:a,update:o}}var Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Af=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cf=`#ifdef USE_AOMAP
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
#endif`,Rf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,If=`#ifdef USE_BATCHING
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
#endif`,Pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Uf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Xf=`#define PI 3.141592653589793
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
} // validated`,qf=`vec3 transformedNormal = objectNormal;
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
#endif`,Yf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$f=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kf="gl_FragColor = linearToOutputTexel( gl_FragColor );",jf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qf=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ap=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lp=`#ifdef USE_GRADIENTMAP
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
}`,cp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fp=`#ifdef USE_ANISOTROPY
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,vp=`uniform sampler2D dfgLUT;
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
}`,yp=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ep=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ip=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Lp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Up=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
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
#endif`,Bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Xp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hm=`#ifdef USE_SKINNING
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
#endif`,um=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mm=`#ifdef USE_TRANSMISSION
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
#endif`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sm=`uniform sampler2D t2D;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform float backgroundBlurriness;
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
}`,wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`#include <common>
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
}`,Cm=`#if DEPTH_PACKING == 3200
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
}`,Rm=`#define DISTANCE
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
}`,Im=`#define DISTANCE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dm=`uniform float scale;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#define LAMBERT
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
}`,Bm=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,km=`#define MATCAP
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
}`,Vm=`#define NORMAL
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
}`,Gm=`#define NORMAL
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
}`,Hm=`#define PHONG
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define STANDARD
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
}`,qm=`#define STANDARD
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
}`,Ym=`#define TOON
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
}`,Zm=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,$m=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,jm=`uniform vec3 color;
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
}`,Qm=`uniform float rotation;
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
}`,e0=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:Sf,alphahash_pars_fragment:bf,alphamap_fragment:Tf,alphamap_pars_fragment:wf,alphatest_fragment:Af,alphatest_pars_fragment:Ef,aomap_fragment:Cf,aomap_pars_fragment:Rf,batching_pars_vertex:If,batching_vertex:Pf,begin_vertex:Lf,beginnormal_vertex:Df,bsdfs:Nf,iridescence_fragment:Uf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Of,clipping_planes_pars_fragment:Bf,clipping_planes_pars_vertex:zf,clipping_planes_vertex:kf,color_fragment:Vf,color_pars_fragment:Gf,color_pars_vertex:Hf,color_vertex:Wf,common:Xf,defaultnormal_vertex:qf,displacementmap_pars_vertex:Yf,displacementmap_vertex:Zf,emissivemap_fragment:Jf,emissivemap_pars_fragment:$f,colorspace_fragment:Kf,colorspace_pars_fragment:jf,envmap_fragment:Qf,envmap_common_pars_fragment:ep,envmap_pars_fragment:tp,envmap_pars_vertex:np,envmap_physical_pars_fragment:fp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:ap,fog_pars_fragment:op,gradientmap_pars_fragment:lp,lightmap_pars_fragment:cp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:dp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:xp,lights_physical_fragment:_p,lights_physical_pars_fragment:vp,lights_fragment_begin:yp,lights_fragment_maps:Mp,lights_fragment_end:Sp,lightprobes_pars_fragment:bp,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Ep,map_fragment:Cp,map_pars_fragment:Rp,map_particle_fragment:Ip,map_particle_pars_fragment:Pp,metalnessmap_fragment:Lp,metalnessmap_pars_fragment:Dp,morphinstance_vertex:Np,morphcolor_vertex:Up,morphnormal_vertex:Fp,morphtarget_pars_vertex:Op,morphtarget_vertex:Bp,normal_fragment_begin:zp,normal_fragment_maps:kp,normal_pars_fragment:Vp,normal_pars_vertex:Gp,normal_vertex:Hp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Xp,clearcoat_normal_fragment_maps:qp,clearcoat_pars_fragment:Yp,iridescence_pars_fragment:Zp,opaque_fragment:Jp,packing:$p,premultiplied_alpha_fragment:Kp,project_vertex:jp,dithering_fragment:Qp,dithering_pars_fragment:em,roughnessmap_fragment:tm,roughnessmap_pars_fragment:nm,shadowmap_pars_fragment:im,shadowmap_pars_vertex:sm,shadowmap_vertex:rm,shadowmask_pars_fragment:am,skinbase_vertex:om,skinning_pars_vertex:lm,skinning_vertex:cm,skinnormal_vertex:hm,specularmap_fragment:um,specularmap_pars_fragment:dm,tonemapping_fragment:fm,tonemapping_pars_fragment:pm,transmission_fragment:mm,transmission_pars_fragment:gm,uv_pars_fragment:xm,uv_pars_vertex:_m,uv_vertex:vm,worldpos_vertex:ym,background_vert:Mm,background_frag:Sm,backgroundCube_vert:bm,backgroundCube_frag:Tm,cube_vert:wm,cube_frag:Am,depth_vert:Em,depth_frag:Cm,distance_vert:Rm,distance_frag:Im,equirect_vert:Pm,equirect_frag:Lm,linedashed_vert:Dm,linedashed_frag:Nm,meshbasic_vert:Um,meshbasic_frag:Fm,meshlambert_vert:Om,meshlambert_frag:Bm,meshmatcap_vert:zm,meshmatcap_frag:km,meshnormal_vert:Vm,meshnormal_frag:Gm,meshphong_vert:Hm,meshphong_frag:Wm,meshphysical_vert:Xm,meshphysical_frag:qm,meshtoon_vert:Ym,meshtoon_frag:Zm,points_vert:Jm,points_frag:$m,shadow_vert:Km,shadow_frag:jm,sprite_vert:Qm,sprite_frag:e0},rs=class extends Lt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ur(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ii(5,5,5),r=new lt({name:"CubemapFromEquirect",uniforms:ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ht,blending:es});r.uniforms.tEquirect.value=t;let a=new it(s,r),o=t.minFilter;return t.minFilter===Gn&&(t.minFilter=yt),new Fi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Uo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fi(1,10,null),this._boxMesh=new it(new Ii(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===pi||e.mapping===Bi?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fo(i,e,t){return new rs(i,{minFilter:Gn,generateMipmaps:e,type:Wt,colorSpace:Ki,depthBuffer:t})}function Fs(i,e,t){return new lt({name:i,uniforms:e,vertexShader:He.cube_vert,fragmentShader:t,side:Ht,blending:es,depthTest:!1,depthWrite:!1})}function gu(i){return Fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xu(i){return Fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var t0=256,_u=256,n0=512,gc=class{constructor(e){this._cubeMapGenerator=new Uo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Lo(6/r),16),t0),o=Math.min(2*a,_u),l=2/o,h=2/a,u=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fo(a,!1,!1),n.texture.minFilter=yt);let m=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=i0());let p=this._blurMaterial.uniforms;return p.envMap.value=m.texture,p.falloff.value=-.5/(u*u),p.level.value=Math.log2(m.width/o),p.sourceSize.value=o,p.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===pi||e.mapping===Bi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Lo(s),_u),n0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function i0(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _e={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},ei={basic:{uniforms:Qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Qt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Qt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ze(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Qt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Qt([_e.points,_e.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Qt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Qt([_e.common,_e.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Qt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Qt([_e.sprite,_e.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distance:{uniforms:Qt([_e.common,_e.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distance_vert,fragmentShader:He.distance_frag},shadow:{uniforms:Qt([_e.lights,_e.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};ei.physical={uniforms:Qt([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Do={r:0,b:0,g:0},s0=new tt,Bu=new Oe;Bu.set(-1,0,0,0,1,0,0,0,1);function r0(i,e,t,n,s,r){let a=new ze(0),o=s===!0?0:1,l,h,u=null,m=0,p=null,x=new WeakMap,f=null;function y(C){let _=C.isScene===!0?C.background:null;if(_&&_.isTexture){let d=_.mapping;(d===pi||d===Bi||d===Mr||d===Sr)&&C.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(C):_=e.get(_)}return _}function g(C){let _=C.background,d=x.get(C);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},x.set(C,d));let v=C.backgroundBlurriness;if(d.texture!==_||d.version!==_.pmremVersion||d.blurriness!==v){let I=_.image;if(!(I&&(_.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;f===null&&(f=new gc(i)),d.renderTarget=f.fromTexture(_,v,d.renderTarget),d.texture!==_&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),_.addEventListener("dispose",d.onTextureDispose),d.texture=_),d.version=_.pmremVersion,d.blurriness=v}return d.renderTarget.texture}function c(C){let _=!1,d=y(C);d===null?A(a,o):d&&d.isColor&&(A(d,1),_=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,_){let d=y(_);d&&d.isCubeTexture?(h===void 0&&(h=new it(new Ii(1,1,1),new lt({name:"BackgroundCubeMaterial",uniforms:ss(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,I,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=d,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(s0.makeRotationFromEuler(_.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Bu),h.material.toneMapped=je.getTransfer(d.colorSpace)!==st,(u!==d||m!==d.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=d,m=d.version,p=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new it(new kn(2,2),new lt({name:"BackgroundMaterial",uniforms:ss(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=je.getTransfer(d.colorSpace)!==st,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||m!==d.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=d,m=d.version,p=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,_){C.getRGB(Do,rc(i)),t.buffers.color.setClear(Do.r,Do.g,Do.b,_,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),x=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(C,_=1){a.set(C),o=_,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(a,o)},render:c,addToRenderList:M,dispose:T}}function a0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(E,L,P,D,F){let H=!1,B=m(E,D,P,L);r!==B&&(r=B,h(r.object)),H=x(E,D,P,F),H&&f(E,D,P,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,T(E,L,P,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function h(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function m(E,L,P,D){let F=D.wireframe===!0,H=n[L.id];H===void 0&&(H={},n[L.id]=H);let B=E.isInstancedMesh===!0?E.id:0,X=H[B];X===void 0&&(X={},H[B]=X);let W=X[P.id];W===void 0&&(W={},X[P.id]=W);let J=W[F];return J===void 0&&(J=p(l()),W[F]=J),J}function p(E){let L=[],P=[],D=[];for(let F=0;F<t;F++)L[F]=0,P[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:P,attributeDivisors:D,object:E,attributes:{},index:null}}function x(E,L,P,D){let F=r.attributes,H=L.attributes,B=0,X=P.getAttributes();for(let W in X)if(X[W].location>=0){let me=F[W],fe=H[W];if(fe===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(fe=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(fe=E.instanceColor)),me===void 0||me.attribute!==fe||fe&&me.data!==fe.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function f(E,L,P,D){let F={},H=L.attributes,B=0,X=P.getAttributes();for(let W in X)if(X[W].location>=0){let me=H[W];me===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(me=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(me=E.instanceColor));let fe={};fe.attribute=me,me&&me.data&&(fe.data=me.data),F[W]=fe,B++}r.attributes=F,r.attributesNum=B,r.index=D}function y(){let E=r.newAttributes;for(let L=0,P=E.length;L<P;L++)E[L]=0}function g(E){c(E,0)}function c(E,L){let P=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;P[E]=1,D[E]===0&&(i.enableVertexAttribArray(E),D[E]=1),F[E]!==L&&(i.vertexAttribDivisor(E,L),F[E]=L)}function M(){let E=r.newAttributes,L=r.enabledAttributes;for(let P=0,D=L.length;P<D;P++)L[P]!==E[P]&&(i.disableVertexAttribArray(P),L[P]=0)}function A(E,L,P,D,F,H,B){B===!0?i.vertexAttribIPointer(E,L,P,F,H):i.vertexAttribPointer(E,L,P,D,F,H)}function T(E,L,P,D){y();let F=D.attributes,H=P.getAttributes(),B=L.defaultAttributeValues;for(let X in H){let W=H[X];if(W.location>=0){let J=F[X];if(J===void 0&&(X==="instanceMatrix"&&E.instanceMatrix&&(J=E.instanceMatrix),X==="instanceColor"&&E.instanceColor&&(J=E.instanceColor)),J!==void 0){let me=J.normalized,fe=J.itemSize,Fe=e.get(J);if(Fe===void 0)continue;let $=Fe.buffer,de=Fe.type,ve=Fe.bytesPerElement,Ae=de===i.INT||de===i.UNSIGNED_INT||J.gpuType===Ja;if(J.isInterleavedBufferAttribute){let oe=J.data,Ne=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,pt=J.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ee=0;Ee<W.locationSize;Ee++)c(W.location+Ee,oe.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ee=0;Ee<W.locationSize;Ee++)g(W.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ee=0;Ee<W.locationSize;Ee++)A(W.location+Ee,fe/W.locationSize,de,me,Ne*ve,(pt+fe/W.locationSize*Ee)*ve,Ae)}else{if(J.isInstancedBufferAttribute){for(let oe=0;oe<W.locationSize;oe++)c(W.location+oe,J.meshPerAttribute);E.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let oe=0;oe<W.locationSize;oe++)g(W.location+oe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let oe=0;oe<W.locationSize;oe++)A(W.location+oe,fe/W.locationSize,de,me,fe*ve,fe/W.locationSize*oe*ve,Ae)}}else if(B!==void 0){let me=B[X];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv(W.location,me);break;case 3:i.vertexAttrib3fv(W.location,me);break;case 4:i.vertexAttrib4fv(W.location,me);break;default:i.vertexAttrib1fv(W.location,me)}}}}M()}function C(){I();for(let E in n){let L=n[E];for(let P in L){let D=L[P];for(let F in D){let H=D[F];for(let B in H)u(H[B].object),delete H[B];delete D[F]}}delete n[E]}}function _(E){if(n[E.id]===void 0)return;let L=n[E.id];for(let P in L){let D=L[P];for(let F in D){let H=D[F];for(let B in H)u(H[B].object),delete H[B];delete D[F]}}delete n[E.id]}function d(E){for(let L in n){let P=n[L];for(let D in P){let F=P[D];if(F[E.id]===void 0)continue;let H=F[E.id];for(let B in H)u(H[B].object),delete H[B];delete F[E.id]}}}function v(E){for(let L in n){let P=n[L],D=E.isInstancedMesh===!0?E.id:0,F=P[D];if(F!==void 0){for(let H in F){let B=F[H];for(let X in B)u(B[X].object),delete B[X];delete F[H]}delete P[D],Object.keys(P).length===0&&delete n[L]}}}function I(){w(),a=!0,r!==s&&(r=s,h(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:_,releaseStatesOfObject:v,releaseStatesOfProgram:d,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function o0(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];t.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function l0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==mn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let v=d===Wt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==pn&&d!==an&&!v&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=l(h);u!==h&&(Ie("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let m=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&m===!1;t.reversedDepthBuffer===!0&&m===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&m===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),c=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:x,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:g,maxAttributes:c,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:T,maxSamples:C,samples:_}}function c0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Bn,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let x=m.length!==0||p||n!==0||s;return s=p,n=m.length,x},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){t=u(m,p,0)},this.setState=function(m,p,x){let f=m.clippingPlanes,y=m.clipIntersection,g=m.clipShadows,c=i.get(m);if(!s||f===null||f.length===0||r&&!g)r?u(null):h();else{let M=r?0:n,A=M*4,T=c.clippingState||null;l.value=T,T=u(f,p,A,x);for(let C=0;C!==A;++C)T[C]=t[C];c.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(m,p,x,f){let y=m!==null?m.length:0,g=null;if(y!==0){if(g=l.value,f!==!0||g===null){let c=x+y*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<c)&&(g=new Float32Array(c));for(let A=0,T=x;A!==y;++A,T+=4)a.copy(m[A]).applyMatrix4(M,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}var vu=256,h0=3,u0=20,zu=256,ku=16,d0=3,f0=new z,p0=new ze,Oo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=f0}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,p=l.autoClearColor,x=l.autoClearDepth,f=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(p0));let g=new Fi(n,s,u);return g.position.copy(o),g.update(l,e),l.autoClear=m,l.autoClearColor=p,l.autoClearDepth=x,l.autoClearStencil=f,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vu,Lo(e))}_fromTexture(e,t){e.mapping===pi||e.mapping===Bi?this._setSize(e.image.length===0?vu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fo(e,!1,!1),n=Math.log2(e)-h0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=m0(),this._integrationMaterial=g0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ku);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-d0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(zu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=x0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function m0(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zu}u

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
	`)}function g0(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ku}},`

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
	`)}function x0(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${u0}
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
	`)}function _0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(p,x=!1){return p==null?null:x?a(p):r(p)}function r(p){if(p&&p.isTexture){let x=p.mapping;if(x===Mr||x===Sr)if(e.has(p)){let f=e.get(p).texture;return o(f,p.mapping)}else{let f=p.image;if(f&&f.height>0){let y=new rs(f.height);return y.fromEquirectangularTexture(i,p),e.set(p,y),p.addEventListener("dispose",h),o(y.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let x=p.mapping,f=x===Mr||x===Sr,y=x===pi||x===Bi;if(f||y){let g=t.get(p),c=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==c)return n===null&&(n=new Oo(i)),g=f?n.fromEquirectangular(p,g):n.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),g.texture;if(g!==void 0)return g.texture;{let M=p.image;return f&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new Oo(i)),g=f?n.fromEquirectangular(p):n.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,t.set(p,g),p.addEventListener("dispose",u),g.texture):null}}}return p}function o(p,x){return x===Mr?p.mapping=pi:x===Sr&&(p.mapping=Bi),p}function l(p){let x=0,f=6;for(let y=0;y<f;y++)p[y]!==void 0&&x++;return x===f}function h(p){let x=p.target;x.removeEventListener("dispose",h);let f=e.get(x);f!==void 0&&(e.delete(x),f.dispose())}function u(p){let x=p.target;x.removeEventListener("dispose",u);let f=t.get(x);f!==void 0&&(t.delete(x),f.dispose())}function m(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function v0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function y0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let y=r.get(f);y&&(e.remove(y),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function h(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(f){let y=f.attributes;for(let g in y)e.update(y[g],i.ARRAY_BUFFER)}function m(f){let y=f.index,g=f.attributes.position,c=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,A=g.count>=65535?lr:or,T=new A(Math.ceil(M/3)*6,1),C=T.array;if(y!==null){let d=y.array;c=y.version;for(let v=0,I=0;v<M;v+=3){let w=d[v+0],E=d[v+1],L=d[v+2];C[I++]=w,C[I++]=E,C[I++]=E,C[I++]=L,C[I++]=L,C[I++]=w}}else{c=g.version;for(let d=0,v=0;d<M;d+=3){let I=d+0,w=d+1,E=d+2;C[v++]=I,C[v++]=w,C[v++]=w,C[v++]=E,C[v++]=E,C[v++]=I}}T.version=c;let _=r.get(f);_&&e.remove(_),r.set(f,T)}function p(f){let y=r.get(f);if(y){let g=f.index;g!==null&&y.version<g.version&&m(f)}else m(f);return r.get(f)}function x(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:h,update:u,getWireframeAttribute:p,dispose:x}}function M0(i,e,t){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,p){i.drawElements(n,p,r,m*a),t.update(p,n,1)}function h(m,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,m*a,x),t.update(p,n,x))}function u(m,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,m,0,x);let y=0;for(let g=0;g<x;g++)y+=p[g];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function S0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:De("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function b0(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,l){let h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==m){let I=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let x=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;x===!0&&(A=1),f===!0&&(A=2),y===!0&&(A=3);let T=o.attributes.position.count*A,C=1;T>e.maxTextureSize&&(C=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let _=new Float32Array(T*C*4*m),d=new sr(_,T,C,m);d.type=an,d.needsUpdate=!0;let v=A*4;for(let w=0;w<m;w++){let E=g[w],L=c[w],P=M[w],D=T*C*4*w;for(let F=0;F<E.count;F++){let H=F*v;x===!0&&(s.fromBufferAttribute(E,F),_[D+H+0]=s.x,_[D+H+1]=s.y,_[D+H+2]=s.z,_[D+H+3]=0),f===!0&&(s.fromBufferAttribute(L,F),_[D+H+4]=s.x,_[D+H+5]=s.y,_[D+H+6]=s.z,_[D+H+7]=0),y===!0&&(s.fromBufferAttribute(P,F),_[D+H+8]=s.x,_[D+H+9]=s.y,_[D+H+10]=s.z,_[D+H+11]=P.itemSize===4?s.w:1)}}p={count:m,texture:d,size:new Ve(T,C)},n.set(o,p),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let x=0;for(let y=0;y<h.length;y++)x+=h[y];let f=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function T0(i,e,t,n,s){let r=new WeakMap;function a(h){let u=s.render.frame,m=h.geometry,p=e.get(h,m);if(r.get(p)!==u&&(e.update(p),r.set(p,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==u&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,u))),h.isSkinnedMesh){let x=h.skeleton;r.get(x)!==u&&(x.update(),r.set(x,u))}return p}function o(){r=new WeakMap}function l(h){let u=h.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var w0={[Ol]:"LINEAR_TONE_MAPPING",[Bl]:"REINHARD_TONE_MAPPING",[zl]:"CINEON_TONE_MAPPING",[kl]:"ACES_FILMIC_TONE_MAPPING",[Gl]:"AGX_TONE_MAPPING",[Hl]:"NEUTRAL_TONE_MAPPING",[Vl]:"CUSTOM_TONE_MAPPING"};function A0(i,e,t,n,s,r){let a=new Lt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,u=new Dt;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let m=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new it(u,m),x=new Ui(-1,1,1,-1,0,1),f=null,y=null,g=!1,c,M=null,A=[],T=!1,C=performance.now();this.setSize=function(_,d){a.setSize(_,d),o!==null&&o.setSize(_,d),l!==null&&l.setSize(_,d);for(let v=0;v<A.length;v++){let I=A[v];I.setSize&&I.setSize(_,d)}},this.setEffects=function(_){A=_,T=A.length>0&&A[0].isRenderPass===!0;let d=a.width,v=a.height;A.length>0&&o===null&&(o=new Lt(d,v,{type:Wt,depthBuffer:!1,stencilBuffer:!1}),l=new Lt(d,v,{type:Wt,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&A.some(w=>w.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&h===null&&(h=new di(d,v),r===!0&&(h.format=jn,h.type=is)),a.dispose(),a.depthTexture=I?h:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let w=0;w<A.length;w++){let E=A[w];E.setSize&&E.setSize(d,v),I&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(h)}},this.begin=function(_,d){if(g||_.toneMapping===En&&A.length===0)return!1;if(M=d,d!==null){let v=d.width,I=d.height;(a.width!==v||a.height!==I)&&this.setSize(v,I)}return T===!1&&_.setRenderTarget(a),c=_.toneMapping,_.toneMapping=En,!0},this.hasRenderPass=function(){return T},this.end=function(_){_.toneMapping=c,g=!0;let d=performance.now(),v=(d-C)/1e3;C=d;let I=a,w=o;for(let E=0;E<A.length;E++){let L=A[E];L.enabled!==!1&&(L.render(_,w,I,v),L.needsSwap!==!1&&(I=w,w=w===o?l:o))}if(f!==_.outputColorSpace||y!==_.toneMapping){f=_.outputColorSpace,y=_.toneMapping,m.defines={},je.getTransfer(f)===st&&(m.defines.SRGB_TRANSFER="");let E=w0[y];E&&(m.defines[E]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=I.texture,_.setRenderTarget(M),_.render(p,x),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),u.dispose(),m.dispose()}}var Vu=new Kt,Gu=new di(1,1),Hu=new fr(1),Wu=new sr,Xu=new Ca,qu=new ur,yu=[],Mu=[],Su=new Float32Array(16),bu=new Float32Array(9),Tu=new Float32Array(4);function Os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=yu[s];if(r===void 0&&(r=new Float32Array(s),yu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Nt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ut(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function zo(i,e){let t=Mu[e];t===void 0&&(t=new Int32Array(e),Mu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function E0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function C0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2fv(this.addr,e),Ut(t,e)}}function R0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Nt(t,e))return;i.uniform3fv(this.addr,e),Ut(t,e)}}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4fv(this.addr,e),Ut(t,e)}}function P0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Tu.set(n),i.uniformMatrix2fv(this.addr,!1,Tu),Ut(t,n)}}function L0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;bu.set(n),i.uniformMatrix3fv(this.addr,!1,bu),Ut(t,n)}}function D0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Nt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Nt(t,n))return;Su.set(n),i.uniformMatrix4fv(this.addr,!1,Su),Ut(t,n)}}function N0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2iv(this.addr,e),Ut(t,e)}}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3iv(this.addr,e),Ut(t,e)}}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4iv(this.addr,e),Ut(t,e)}}function B0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Nt(t,e))return;i.uniform2uiv(this.addr,e),Ut(t,e)}}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Nt(t,e))return;i.uniform3uiv(this.addr,e),Ut(t,e)}}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Nt(t,e))return;i.uniform4uiv(this.addr,e),Ut(t,e)}}function ko(i){return i.version===0&&(i.compareFunction=nc,i.needsUpdate=!0),i}function G0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ko(Gu):r=Vu,t.setTexture2D(e||r,s)}function H0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xu,s)}function W0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ko(Hu):r=qu,t.setTextureCube(e||r,s)}function X0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wu,s)}function q0(i){switch(i){case 5126:return E0;case 35664:return C0;case 35665:return R0;case 35666:return I0;case 35674:return P0;case 35675:return L0;case 35676:return D0;case 5124:case 35670:return N0;case 35667:case 35671:return U0;case 35668:case 35672:return F0;case 35669:case 35673:return O0;case 5125:return B0;case 36294:return z0;case 36295:return k0;case 36296:return V0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}function Y0(i,e){i.uniform1fv(this.addr,e)}function Z0(i,e){let t=Os(e,this.size,2);i.uniform2fv(this.addr,t)}function J0(i,e){let t=Os(e,this.size,3);i.uniform3fv(this.addr,t)}function $0(i,e){let t=Os(e,this.size,4);i.uniform4fv(this.addr,t)}function K0(i,e){let t=Os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function j0(i,e){let t=Os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Q0(i,e){let t=Os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function eg(i,e){i.uniform1iv(this.addr,e)}function tg(i,e){i.uniform2iv(this.addr,e)}function ng(i,e){i.uniform3iv(this.addr,e)}function ig(i,e){i.uniform4iv(this.addr,e)}function sg(i,e){i.uniform1uiv(this.addr,e)}function rg(i,e){i.uniform2uiv(this.addr,e)}function ag(i,e){i.uniform3uiv(this.addr,e)}function og(i,e){i.uniform4uiv(this.addr,e)}function lg(i,e,t){let n=this.cache,s=e.length,r=zo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ko(Gu):a=Vu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function cg(i,e,t){let n=this.cache,s=e.length,r=zo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Xu,r[a])}function hg(i,e,t){let n=this.cache,s=e.length,r=zo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ko(Hu):a=qu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ug(i,e,t){let n=this.cache,s=e.length,r=zo(t,s);Nt(n,r)||(i.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wu,r[a])}function dg(i){switch(i){case 5126:return Y0;case 35664:return Z0;case 35665:return J0;case 35666:return $0;case 35674:return K0;case 35675:return j0;case 35676:return Q0;case 5124:case 35670:return eg;case 35667:case 35671:return tg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}var xc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=q0(t.type)}},_c=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dg(t.type)}},vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},pc=/(\w+)(\])?(\[|\.)?/g;function wu(i,e){i.seq.push(e),i.map[e.id]=e}function fg(i,e,t){let n=i.name,s=n.length;for(pc.lastIndex=0;;){let r=pc.exec(n),a=pc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){wu(t,h===void 0?new xc(o,i,e):new _c(o,i,e));break}else{let m=t.map[o];m===void 0&&(m=new vc(o),wu(t,m)),t=m}}}var Us=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);fg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Au(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var pg=37297,mg=0;function gg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Eu=new Oe;function xg(i){je._getMatrix(Eu,je.workingColorSpace,i);let e=`mat3( ${Eu.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case nr:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Cu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+gg(i.getShaderSource(e),o)}else return r}function _g(i,e){let t=xg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vg={[Ol]:"Linear",[Bl]:"Reinhard",[zl]:"Cineon",[kl]:"ACESFilmic",[Gl]:"AgX",[Hl]:"Neutral",[Vl]:"Custom"};function yg(i,e){let t=vg[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var No=new z;function Mg(){je.getLuminanceCoefficients(No);let i=No.x.toFixed(4),e=No.y.toFixed(4),t=No.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function bg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pr(i){return i!==""}function Ru(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Iu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(wg,Ag)}function Ag(i,e){let t=He[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yc(t)}var Eg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pu(i){return i.replace(Eg,Cg)}function Cg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Rg={[yr]:"SHADOWMAP_TYPE_PCF",[Ls]:"SHADOWMAP_TYPE_VSM"};function Ig(i){return Rg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pg={[Bi]:"ENVMAP_MODE_REFRACTION"};function Lg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Pg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Dg={[Fl]:"ENVMAP_BLENDING_MULTIPLY",[$h]:"ENVMAP_BLENDING_MIX",[Kh]:"ENVMAP_BLENDING_ADD"};function Ng(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Dg[i.combine]||"ENVMAP_BLENDING_NONE"}function Ug(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Ig(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Lg(t),m=Ng(t),p=Sg(t),x=bg(r),f=s.createProgram(),y,g,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Pr).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Pr).join(`
`),g.length>0&&(g+=`
`)):(y=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),g=[Lu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+m:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==En?"#define TONE_MAPPING":"",t.toneMapping!==En?He.tonemapping_pars_fragment:"",t.toneMapping!==En?yg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,_g("linearToOutputTexel",t.outputColorSpace),Mg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=yc(a),a=Ru(a,t),a=Iu(a,t),o=yc(o),o=Ru(o,t),o=Iu(o,t),a=Pu(a),o=Pu(o),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===Ct?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ct?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=c+y+a,A=c+g+o,T=Au(s,s.VERTEX_SHADER,M),C=Au(s,s.FRAGMENT_SHADER,A);s.attachShader(f,T),s.attachShader(f,C),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function _(w){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(f)||"",L=s.getShaderInfoLog(T)||"",P=s.getShaderInfoLog(C)||"",D=E.trim(),F=L.trim(),H=P.trim(),B=!0,X=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,T,C);else{let W=Cu(s,T,"vertex"),J=Cu(s,C,"fragment");De("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+W+`
`+J)}else D!==""?Ie("WebGLProgram: Program Info Log:",D):(F===""||H==="")&&(X=!1);X&&(w.diagnostics={runnable:B,programLog:D,vertexShader:{log:F,prefix:y},fragmentShader:{log:H,prefix:g}})}s.deleteShader(T),s.deleteShader(C),d=new Us(s,f),v=Tg(s,f)}let d;this.getUniforms=function(){return d===void 0&&_(this),d};let v;this.getAttributes=function(){return v===void 0&&_(this),v};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(f,pg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mg++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=T,this.fragmentShader=C,this}var Fg=0,Mc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sc(e),t.set(e,n)),n}},Sc=class{constructor(e){this.id=Fg++,this.code=e,this.usedTimes=0}};function Og(i){return i===zi||i===Er||i===Cr}function Bg(i,e,t,n,s,r){let a=new rr,o=new Mc,l=new Set,h=[],u=new Map,m=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(d){return l.add(d),d===0?"uv":`uv${d}`}function f(d,v,I,w,E,L){let P=w.fog,D=E.geometry,F=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?w.environment:null,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=e.get(d.envMap||F,H),X=p[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&Ie("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let J=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,me=J!==void 0?J.length:0,fe=0;D.morphAttributes.position!==void 0&&(fe=1),D.morphAttributes.normal!==void 0&&(fe=2),D.morphAttributes.color!==void 0&&(fe=3);let Fe,$,de,ve;if(X){let xe=ei[X];Fe=xe.vertexShader,$=xe.fragmentShader}else{Fe=d.vertexShader,$=d.fragmentShader;let xe=o.getVertexShaderStage(d),Ge=o.getFragmentShaderStage(d);o.update(d,xe,Ge),de=xe.id,ve=Ge.id}let Ae=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),Ne=E.isInstancedMesh===!0,pt=E.isBatchedMesh===!0,Ee=!!d.map,Qe=!!d.matcap,at=!!B,We=at&&B.isPMREMTexture===!0,kt=!!d.aoMap,Mt=!!d.lightMap,vn=!!d.bumpMap&&d.wireframe===!1,mt=!!d.normalMap,Pn=!!d.displacementMap,Vt=!!d.emissiveMap,cn=!!d.metalnessMap,yn=!!d.roughnessMap,Mn=d.anisotropy>0,O=d.clearcoat>0,Sn=d.diffuseRoughness>0,gt=d.dispersion>0,xt=d.retroreflectivity>0,le=d.iridescence>0,It=d.sheen>0,Pe=d.transmission>0,Be=Mn&&!!d.anisotropyMap,R=O&&!!d.clearcoatMap,S=O&&!!d.clearcoatNormalMap,k=O&&!!d.clearcoatRoughnessMap,te=Sn&&!!d.diffuseRoughnessMap,ee=le&&!!d.iridescenceMap,re=le&&!!d.iridescenceThicknessMap,ce=It&&!!d.sheenColorMap,j=It&&!!d.sheenRoughnessMap,Q=!!d.specularMap,ae=!!d.specularColorMap,Me=!!d.specularIntensityMap,N=Pe&&!!d.transmissionMap,K=Pe&&!!d.thicknessMap,ne=!!d.gradientMap,se=!!d.alphaMap,pe=d.alphaTest>0,ge=!!d.alphaHash,Le=!!d.extensions,ie=En;d.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ie=i.toneMapping);let ke=We?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,we={shaderID:X,shaderType:d.type,shaderName:d.name,vertexShader:Fe,fragmentShader:$,defines:d.defines,customVertexShaderID:de,customFragmentShaderID:ve,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:pt,batchingColor:pt&&E._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&E.instanceColor!==null,instancingMorph:Ne&&E.morphTexture!==null,outputColorSpace:Ae===null?i.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ee,matcap:Qe,envMap:at,envMapMode:at&&B.mapping,envMapPMREM:We,envMapMaxLod:We?ke.length-1:null,envMapSize:We?ke[0].width:null,aoMap:kt,lightMap:Mt,bumpMap:vn,normalMap:mt,displacementMap:Pn,emissiveMap:Vt,normalMapObjectSpace:mt&&d.normalMapType===eu,normalMapTangentSpace:mt&&d.normalMapType===Ql,packedNormalMap:mt&&d.normalMapType===Ql&&Og(d.normalMap.format),metalnessMap:cn,roughnessMap:yn,anisotropy:Mn,anisotropyMap:Be,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:S,clearcoatRoughnessMap:k,diffuseRoughness:Sn,diffuseRoughnessMap:te,dispersion:gt,retroreflection:xt,iridescence:le,iridescenceMap:ee,iridescenceThicknessMap:re,sheen:It,sheenColorMap:ce,sheenRoughnessMap:j,specularMap:Q,specularColorMap:ae,specularIntensityMap:Me,transmission:Pe,transmissionMap:N,thicknessMap:K,gradientMap:ne,opaque:d.transparent===!1&&d.blending===Oi&&d.alphaToCoverage===!1,alphaMap:se,alphaTest:pe,alphaHash:ge,combine:d.combine,mapUv:Ee&&x(d.map.channel),aoMapUv:kt&&x(d.aoMap.channel),lightMapUv:Mt&&x(d.lightMap.channel),bumpMapUv:vn&&x(d.bumpMap.channel),normalMapUv:mt&&x(d.normalMap.channel),displacementMapUv:Pn&&x(d.displacementMap.channel),emissiveMapUv:Vt&&x(d.emissiveMap.channel),metalnessMapUv:cn&&x(d.metalnessMap.channel),roughnessMapUv:yn&&x(d.roughnessMap.channel),anisotropyMapUv:Be&&x(d.anisotropyMap.channel),clearcoatMapUv:R&&x(d.clearcoatMap.channel),clearcoatNormalMapUv:S&&x(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&x(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&x(d.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&x(d.iridescenceMap.channel),iridescenceThicknessMapUv:re&&x(d.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(d.sheenColorMap.channel),sheenRoughnessMapUv:j&&x(d.sheenRoughnessMap.channel),specularMapUv:Q&&x(d.specularMap.channel),specularColorMapUv:ae&&x(d.specularColorMap.channel),specularIntensityMapUv:Me&&x(d.specularIntensityMap.channel),transmissionMapUv:N&&x(d.transmissionMap.channel),thicknessMapUv:K&&x(d.thicknessMap.channel),alphaMapUv:se&&x(d.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(mt||Mn),vertexNormals:!!D.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!D.attributes.uv&&(Ee||se),fog:!!P,useFog:d.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||D.attributes.normal===void 0&&mt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:oe,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:me,morphTextureStride:fe,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ee&&d.map.isVideoTexture===!0&&je.getTransfer(d.map.colorSpace)===st,decodeVideoTextureEmissive:Vt&&d.emissiveMap.isVideoTexture===!0&&je.getTransfer(d.emissiveMap.colorSpace)===st,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===jt,flipSided:d.side===Ht,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Le&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&d.extensions.multiDraw===!0||pt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function y(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let I in d.defines)v.push(I),v.push(d.defines[I]);return d.isRawShaderMaterial===!1&&(g(v,d),c(v,d)),v.push(d.customProgramCacheKey),v.join()}function g(d,v){d.push(v.precision),d.push(v.outputColorSpace),d.push(v.envMapMode),d.push(v.envMapPMREM),d.push(v.envMapMaxLod),d.push(v.envMapSize),d.push(v.mapUv),d.push(v.alphaMapUv),d.push(v.lightMapUv),d.push(v.aoMapUv),d.push(v.bumpMapUv),d.push(v.normalMapUv),d.push(v.displacementMapUv),d.push(v.emissiveMapUv),d.push(v.metalnessMapUv),d.push(v.roughnessMapUv),d.push(v.anisotropyMapUv),d.push(v.clearcoatMapUv),d.push(v.clearcoatNormalMapUv),d.push(v.clearcoatRoughnessMapUv),d.push(v.diffuseRoughnessMapUv),d.push(v.iridescenceMapUv),d.push(v.iridescenceThicknessMapUv),d.push(v.sheenColorMapUv),d.push(v.sheenRoughnessMapUv),d.push(v.specularMapUv),d.push(v.specularColorMapUv),d.push(v.specularIntensityMapUv),d.push(v.transmissionMapUv),d.push(v.thicknessMapUv),d.push(v.combine),d.push(v.fogExp2),d.push(v.sizeAttenuation),d.push(v.morphTargetsCount),d.push(v.numSunLights),d.push(v.numDirLights),d.push(v.numPointLights),d.push(v.numSpotLights),d.push(v.numSpotLightMaps),d.push(v.numHemiLights),d.push(v.numRectAreaLights),d.push(v.numSunLightShadows),d.push(v.numDirLightShadows),d.push(v.numPointLightShadows),d.push(v.numSpotLightShadows),d.push(v.numSpotLightShadowsWithMaps),d.push(v.numLightProbeGrids),d.push(v.shadowMapType),d.push(v.toneMapping),d.push(v.numClippingPlanes),d.push(v.numClipIntersection),d.push(v.depthPacking)}function c(d,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function M(d){let v=p[d.type],I;if(v){let w=ei[v];I=fu.clone(w.uniforms)}else I=d.uniforms;return I}function A(d,v){let I=u.get(v);return I!==void 0?++I.usedTimes:(I=new Ug(i,v,d,s),h.push(I),u.set(v,I)),I}function T(d){if(--d.usedTimes===0){let v=h.indexOf(d);h[v]=h[h.length-1],h.pop(),u.delete(d.cacheKey),d.destroy()}}function C(d){o.remove(d)}function _(){o.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:M,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:_}}function zg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function kg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Du(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(p){let x=0;return p.isInstancedMesh&&(x+=2),p.isSkinnedMesh&&(x+=1),x}function o(p,x,f,y,g,c){let M=i[e];return M===void 0?(M={id:p.id,object:p,geometry:x,material:f,materialVariant:a(p),groupOrder:y,renderOrder:p.renderOrder,z:g,group:c},i[e]=M):(M.id=p.id,M.object=p,M.geometry=x,M.material=f,M.materialVariant=a(p),M.groupOrder=y,M.renderOrder=p.renderOrder,M.z=g,M.group=c),e++,M}function l(p,x,f,y,g,c,M){M.reversedDepth===!0&&(g=-g);let A=o(p,x,f,y,g,c);f.transmission>0?n.push(A):f.transparent===!0?s.push(A):t.push(A)}function h(p,x,f,y,g,c){let M=o(p,x,f,y,g,c);f.transmission>0?n.unshift(M):f.transparent===!0?s.unshift(M):t.unshift(M)}function u(p,x){t.length>1&&t.sort(p||kg),n.length>1&&n.sort(x||Du),s.length>1&&s.sort(x||Du)}function m(){for(let p=e,x=i.length;p<x;p++){let f=i[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:m,sort:u}}function Vg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Nu,i.set(n,[a])):s>=r.length?(a=new Nu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new ze};break;case"SpotLight":t={position:new z,direction:new z,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function Hg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wg=0;function Xg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qg(i){let e=new Gg,t=Hg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new tt,a=new tt;function o(h){let u=0,m=0,p=0,x=0,f=0,y=0,g=0,c=0,M=0,A=0,T=0,C=0,_=0,d=0,v=0,I=0;h.sort(Xg);for(let E=0,L=h.length;E<L;E++){let P=h[E],D=P.color,F=P.intensity,H=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===zi?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=D.r*F,m+=D.g*F,p+=D.b*F;else if(P.isSunLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,J=t.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[f]=J,n.sunShadowMap[f]=B;let me=W.getViewportCount();for(let fe=0;fe<me;fe++)n.sunShadowMatrix[y+fe]=W.getMatrix(fe),n.sunShadowCascade[y+fe]=W._cascadeData[fe];y+=me,f++}n.sun[x]=X,x++}else if(P.isDirectionalLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,J=t.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=P.shadow.matrix,C++}n.directional[g]=X,g++}else if(P.isSpotLight){let X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(D).multiplyScalar(F),X.distance=H,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,n.spot[M]=X;let W=P.shadow;if(P.map&&(n.spotLightMap[v]=P.map,v++,W.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[M]=W.matrix,P.castShadow){let J=t.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.spotShadow[M]=J,n.spotShadowMap[M]=B,d++}M++}else if(P.isRectAreaLight){let X=e.get(P);X.color.copy(D).multiplyScalar(F),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),n.rectArea[A]=X,A++}else if(P.isPointLight){let X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){let W=P.shadow,J=t.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,n.pointShadow[c]=J,n.pointShadowMap[c]=B,n.pointShadowMatrix[c]=P.shadow.matrix,_++}n.point[c]=X,c++}else if(P.isHemisphereLight){let X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(F),X.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[T]=X,T++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=p;let w=n.hash;(w.sunLength!==x||w.directionalLength!==g||w.pointLength!==c||w.spotLength!==M||w.rectAreaLength!==A||w.hemiLength!==T||w.numSunShadows!==f||w.numDirectionalShadows!==C||w.numPointShadows!==_||w.numSpotShadows!==d||w.numSpotMaps!==v)&&(n.sun.length=x,n.directional.length=g,n.spot.length=M,n.rectArea.length=A,n.point.length=c,n.hemi.length=T,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+v-I,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=I,w.sunLength=x,w.directionalLength=g,w.pointLength=c,w.spotLength=M,w.rectAreaLength=A,w.hemiLength=T,w.numSunShadows=f,w.numDirectionalShadows=C,w.numPointShadows=_,w.numSpotShadows=d,w.numSpotMaps=v,n.version=Wg++)}function l(h,u){let m=0,p=0,x=0,f=0,y=0,g=0,c=u.matrixWorldInverse;for(let M=0,A=h.length;M<A;M++){let T=h[M];if(T.isSunLight){let C=n.sun[m];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(c),m++}else if(T.isDirectionalLight){let C=n.directional[p];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(c),p++}else if(T.isSpotLight){let C=n.spot[f];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(c),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(c),f++}else if(T.isRectAreaLight){let C=n.rectArea[y];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(c),a.identity(),r.copy(T.matrixWorld),r.premultiply(c),a.extractRotation(r),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let C=n.point[x];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(c),x++}else if(T.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(c),g++}}}return{setup:o,setupView:l,state:n}}function Uu(i){let e=new qg(i),t=[],n=[],s=[];function r(m){u.camera=m,t.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):t.push(m)}function o(m){n.push(m)}function l(){e.setup(t),s.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function h(m){e.setupView(t,m)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Yg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Uu(i),e.set(s,[o])):r>=a.length?(o=new Uu(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`,$g=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Kg=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Fu=new tt,Ir=new z,mc=new z;function jg(i,e,t){let n=new Qi,s=new Ve,r=new Ve,a=new ft,o=new Na,l=new Ua,h={},u=t.maxTextureSize,m={[Vn]:Ht,[Ht]:Vn,[jt]:jt},p=new lt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Zg,fragmentShader:Jg}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let f=new Dt;f.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new it(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yr;let c=this.type;this.render=function(_,d,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===Ph&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=yr);let I=i.getRenderTarget(),w=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),L=i.state;L.setBlending(es),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let P=c!==this.type;P&&d.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=_.length;D<F;D++){let H=_[D],B=H.shadow;if(B===void 0){Ie("WebGLShadowMap:",H,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let X=B.getFrameExtents();s.multiply(X),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/X.x),s.x=r.x*X.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/X.y),s.y=r.y*X.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ls){if(H.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Lt(s.x,s.y,{format:zi,type:Wt,minFilter:yt,magFilter:yt,generateMipmaps:!1}),B.map.texture.name=H.name+".shadowMap",B.map.depthTexture=new di(s.x,s.y,an),B.map.depthTexture.name=H.name+".shadowMapDepth",B.map.depthTexture.format=Jn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vt,B.map.depthTexture.magFilter=vt}else H.isPointLight?(B.map=new rs(s.x),B.map.depthTexture=new fr(s.x,Hn)):(B.map=new Lt(s.x,s.y),B.map.depthTexture=new di(s.x,s.y,Hn)),B.map.depthTexture.name=H.name+".shadowMap",B.map.depthTexture.format=Jn,this.type===yr?(B.map.depthTexture.compareFunction=W?tc:ec,B.map.depthTexture.minFilter=yt,B.map.depthTexture.magFilter=yt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=vt,B.map.depthTexture.magFilter=vt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let J=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();H.isPointLight!==!0&&B.updateMatrices(H,v);let me=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:v.layers;for(let fe=0;fe<J;fe++){let Fe=B.getCamera(fe);if(H.isPointLight){let $=B.camera,de=B.matrix,ve=H.distance||$.far;ve!==$.far&&($.far=ve,$.updateProjectionMatrix()),Ir.setFromMatrixPosition(H.matrixWorld),$.position.copy(Ir),mc.copy($.position),mc.add($g[fe]),$.up.copy(Kg[fe]),$.lookAt(mc),$.updateMatrixWorld(),de.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Fu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Fu,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(fe);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),L.viewport(a)}n=B.getFrustum(fe),T(d,v,Fe,H,me,this.type)}B.isPointLightShadow!==!0&&this.type===Ls&&M(B,v),B.needsUpdate=!1}c=this.type,g.needsUpdate=!1,i.setRenderTarget(I,w,E)};function M(_,d){let v=e.update(y);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,x.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),_.mapPass===null?_.mapPass=new Lt(s.x,s.y,{format:zi,type:Wt}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),p.uniforms.shadow_pass.value=_.map.depthTexture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(d,null,v,p,y,null),x.uniforms.shadow_pass.value=_.mapPass.texture,x.uniforms.resolution.value.set(_.map.width,_.map.height),x.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(d,null,v,x,y,null)}function A(_,d,v,I){let w=null,E=v.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(E!==void 0)w=E;else if(w=v.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let L=w.uuid,P=d.uuid,D=h[L];D===void 0&&(D={},h[L]=D);let F=D[P];F===void 0&&(F=w.clone(),D[P]=F,d.addEventListener("dispose",C)),w=F}if(w.visible=d.visible,w.wireframe=d.wireframe,I===Ls?w.side=d.shadowSide!==null?d.shadowSide:d.side:w.side=d.shadowSide!==null?d.shadowSide:m[d.side],w.alphaMap=d.alphaMap,w.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,w.map=d.map,w.clipShadows=d.clipShadows,w.clippingPlanes=d.clippingPlanes,w.clipIntersection=d.clipIntersection,w.displacementMap=d.displacementMap,w.displacementScale=d.displacementScale,w.displacementBias=d.displacementBias,w.wireframeLinewidth=d.wireframeLinewidth,w.linewidth=d.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=i.properties.get(w);L.light=v}return w}function T(_,d,v,I,w,E){if(_.visible===!1)return;if(_.layers.test(w)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&E===Ls)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,_.matrixWorld);let D=e.update(_),F=_.material;if(Array.isArray(F)){let H=D.groups;for(let B=0,X=H.length;B<X;B++){let W=H[B],J=F[W.materialIndex];if(J&&J.visible){let me=A(_,J,I,E);_.onBeforeShadow(i,_,d,v,D,me,W),i.renderBufferDirect(v,null,D,me,_,W),_.onAfterShadow(i,_,d,v,D,me,W)}}}else if(F.visible){let H=A(_,F,I,E);_.onBeforeShadow(i,_,d,v,D,H,null),i.renderBufferDirect(v,null,D,H,_,null),_.onAfterShadow(i,_,d,v,D,H,null)}}let P=_.children;for(let D=0,F=P.length;D<F;D++)T(P[D],d,v,I,w,E)}function C(_){_.target.removeEventListener("dispose",C);for(let v in h){let I=h[v],w=_.target.uuid;w in I&&(I[w].dispose(),delete I[w])}}}function Qg(i,e){function t(){let N=!1,K=new ft,ne=null,se=new ft(0,0,0,0);return{setMask:function(pe){ne!==pe&&!N&&(i.colorMask(pe,pe,pe,pe),ne=pe)},setLocked:function(pe){N=pe},setClear:function(pe,ge,Le,ie,ke){ke===!0&&(pe*=ie,ge*=ie,Le*=ie),K.set(pe,ge,Le,ie),se.equals(K)===!1&&(i.clearColor(pe,ge,Le,ie),se.copy(K))},reset:function(){N=!1,ne=null,se.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,ne=null,se=null,pe=null;return{setReversed:function(ge){if(K!==ge){let Le=e.get("EXT_clip_control");ge?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),K=ge;let ie=pe;pe=null,this.setClear(ie)}},getReversed:function(){return K},setTest:function(ge){ge?oe(i.DEPTH_TEST):Ne(i.DEPTH_TEST)},setMask:function(ge){ne!==ge&&!N&&(i.depthMask(ge),ne=ge)},setFunc:function(ge){if(K&&(ge=uu[ge]),se!==ge){switch(ge){case ga:i.depthFunc(i.NEVER);break;case xa:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case va:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case Ma:i.depthFunc(i.GREATER);break;case Sa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}se=ge}},setLocked:function(ge){N=ge},setClear:function(ge){pe!==ge&&(pe=ge,K&&(ge=1-ge),i.clearDepth(ge))},reset:function(){N=!1,ne=null,se=null,pe=null,K=!1}}}function s(){let N=!1,K=null,ne=null,se=null,pe=null,ge=null,Le=null,ie=null,ke=null;return{setTest:function(we){N||(we?oe(i.STENCIL_TEST):Ne(i.STENCIL_TEST))},setMask:function(we){K!==we&&!N&&(i.stencilMask(we),K=we)},setFunc:function(we,xe,Ge){(ne!==we||se!==xe||pe!==Ge)&&(i.stencilFunc(we,xe,Ge),ne=we,se=xe,pe=Ge)},setOp:function(we,xe,Ge){(ge!==we||Le!==xe||ie!==Ge)&&(i.stencilOp(we,xe,Ge),ge=we,Le=xe,ie=Ge)},setLocked:function(we){N=we},setClear:function(we){ke!==we&&(i.clearStencil(we),ke=we)},reset:function(){N=!1,K=null,ne=null,se=null,pe=null,ge=null,Le=null,ie=null,ke=null}}}let r=new t,a=new n,o=new s,l={},h=new WeakMap,u={},m={},p={},x=new WeakMap,f=[],y=null,g=!1,c=null,M=null,A=null,T=null,C=null,_=null,d=null,v=new ze(0,0,0),I=0,w=!1,E=null,L=null,P=null,D=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,X=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=X>=1):W.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=X>=2);let J=null,me={},fe=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),$=new ft().fromArray(fe),de=new ft().fromArray(Fe);function ve(N,K,ne,se){let pe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(N,ge),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<ne;Le++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,se,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(K+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ge}let Ae={};Ae[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Ae[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ae[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(bs),mt(!1),Pn(Pl),oe(i.CULL_FACE),Mt(es);function oe(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function Ne(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function pt(N,K){return N===i.FRAMEBUFFER?p[i.DRAW_FRAMEBUFFER]===K&&p[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),p[i.DRAW_FRAMEBUFFER]=K,p[i.READ_FRAMEBUFFER]=K,!0):p[N]===K?!1:(i.bindFramebuffer(N,K),p[N]=K,!0)}function Ee(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),p[N]||null}function Qe(N,K){let ne=f,se=!1;if(N){ne=x.get(K),ne===void 0&&(ne=[],x.set(K,ne));let pe=N.textures;if(ne.length!==pe.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Le=pe.length;ge<Le;ge++)ne[ge]=i.COLOR_ATTACHMENT0+ge;ne.length=pe.length,se=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,se=!0);se&&i.drawBuffers(ne)}function at(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let We={[ns]:i.FUNC_ADD,[Dh]:i.FUNC_SUBTRACT,[Nh]:i.FUNC_REVERSE_SUBTRACT};We[Uh]=i.MIN,We[Fh]=i.MAX;let kt={[Oh]:i.ZERO,[Bh]:i.ONE,[zh]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[Xh]:i.SRC_ALPHA_SATURATE,[Hh]:i.DST_COLOR,[Vh]:i.DST_ALPHA,[kh]:i.ONE_MINUS_SRC_COLOR,[Ul]:i.ONE_MINUS_SRC_ALPHA,[Wh]:i.ONE_MINUS_DST_COLOR,[Gh]:i.ONE_MINUS_DST_ALPHA,[qh]:i.CONSTANT_COLOR,[Yh]:i.ONE_MINUS_CONSTANT_COLOR,[Zh]:i.CONSTANT_ALPHA,[Jh]:i.ONE_MINUS_CONSTANT_ALPHA};function Mt(N,K,ne,se,pe,ge,Le,ie,ke,we){if(N===es){g===!0&&(Ne(i.BLEND),g=!1);return}if(g===!1&&(oe(i.BLEND),g=!0),N!==Lh){if(N!==c||we!==w){if((M!==ns||C!==ns)&&(i.blendEquation(i.FUNC_ADD),M=ns,C=ns),we)switch(N){case Oi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFunc(i.ONE,i.ONE);break;case Ll:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:De("WebGLState: Invalid blending: ",N);break}else switch(N){case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ll:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dl:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",N);break}A=null,T=null,_=null,d=null,v.set(0,0,0),I=0,c=N,w=we}return}pe=pe||K,ge=ge||ne,Le=Le||se,(K!==M||pe!==C)&&(i.blendEquationSeparate(We[K],We[pe]),M=K,C=pe),(ne!==A||se!==T||ge!==_||Le!==d)&&(i.blendFuncSeparate(kt[ne],kt[se],kt[ge],kt[Le]),A=ne,T=se,_=ge,d=Le),(ie.equals(v)===!1||ke!==I)&&(i.blendColor(ie.r,ie.g,ie.b,ke),v.copy(ie),I=ke),c=N,w=!1}function vn(N,K){N.side===jt?Ne(i.CULL_FACE):oe(i.CULL_FACE);let ne=N.side===Ht;K&&(ne=!ne),mt(ne),N.blending===Oi&&N.transparent===!1?Mt(es):Mt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let se=N.stencilWrite;o.setTest(se),se&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),cn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(N){E!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),E=N)}function Pn(N){N!==Rh?(oe(i.CULL_FACE),N!==L&&(N===Pl?i.cullFace(i.BACK):N===Ih?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ne(i.CULL_FACE),L=N}function Vt(N){N!==P&&(B&&i.lineWidth(N),P=N)}function cn(N,K,ne){N?(oe(i.POLYGON_OFFSET_FILL),(D!==K||F!==ne)&&(D=K,F=ne,a.getReversed()&&(K=-K,ne=-ne),i.polygonOffset(K,ne))):Ne(i.POLYGON_OFFSET_FILL)}function yn(N){N?oe(i.SCISSOR_TEST):Ne(i.SCISSOR_TEST)}function Mn(N){N===void 0&&(N=i.TEXTURE0+H-1),J!==N&&(i.activeTexture(N),J=N)}function O(N,K,ne){ne===void 0&&(J===null?ne=i.TEXTURE0+H-1:ne=J);let se=me[ne];se===void 0&&(se={type:void 0,texture:void 0},me[ne]=se),(se.type!==N||se.texture!==K)&&(J!==ne&&(i.activeTexture(ne),J=ne),i.bindTexture(N,K||Ae[N]),se.type=N,se.texture=K)}function Sn(){let N=me[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(N){De("WebGLState:",N)}}function xt(){try{i.compressedTexImage3D(...arguments)}catch(N){De("WebGLState:",N)}}function le(){try{i.texSubImage2D(...arguments)}catch(N){De("WebGLState:",N)}}function It(){try{i.texSubImage3D(...arguments)}catch(N){De("WebGLState:",N)}}function Pe(){try{i.compressedTexSubImage2D(...arguments)}catch(N){De("WebGLState:",N)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(N){De("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){De("WebGLState:",N)}}function S(){try{i.texStorage3D(...arguments)}catch(N){De("WebGLState:",N)}}function k(){try{i.texImage2D(...arguments)}catch(N){De("WebGLState:",N)}}function te(){try{i.texImage3D(...arguments)}catch(N){De("WebGLState:",N)}}function ee(N){return m[N]!==void 0?m[N]:i.getParameter(N)}function re(N,K){m[N]!==K&&(i.pixelStorei(N,K),m[N]=K)}function ce(N){$.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function j(N){de.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function Q(N,K){let ne=h.get(K);ne===void 0&&(ne=new WeakMap,h.set(K,ne));let se=ne.get(N);se===void 0&&(se=i.getUniformBlockIndex(K,N.name),i.uniformBlockBinding(K,se,se),ne.set(N,se))}function ae(N,K,ne){let pe=h.get(K).get(N);l[pe]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,ne),l[pe]=ne)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},J=null,me={},p={},l={},x=new WeakMap,f=[],y=null,g=!1,c=null,M=null,A=null,T=null,C=null,_=null,d=null,v=new ze(0,0,0),I=0,w=!1,E=null,L=null,P=null,D=null,F=null,$.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:Ne,bindFramebuffer:pt,getBoundFramebuffer:Ee,drawBuffers:Qe,useProgram:at,setBlending:Mt,setMaterial:vn,setFlipSided:mt,setCullFace:Pn,setLineWidth:Vt,setPolygonOffset:cn,setScissorTest:yn,activeTexture:Mn,bindTexture:O,unbindTexture:Sn,compressedTexImage2D:gt,compressedTexImage3D:xt,texImage2D:k,texImage3D:te,pixelStorei:re,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:ae,texStorage2D:R,texStorage3D:S,texSubImage2D:le,texSubImage3D:It,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Be,scissor:ce,viewport:j,reset:Me}}function ex(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ve,u=new WeakMap,m=new Set,p,x=new WeakMap,f=new Set,y=new FinalizationRegistry(R=>f.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(R,S){return g?new OffscreenCanvas(R,S):ws("canvas")}function M(R,S,k){let te=1,ee=Be(R);if((ee.width>k||ee.height>k)&&(te=k/Math.max(ee.width,ee.height)),te<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let re=Math.floor(te*ee.width),ce=Math.floor(te*ee.height);p===void 0&&(p=c(re,ce));let j=S?c(re,ce):p;return j.width=re,j.height=ce,j.getContext("2d").drawImage(R,0,0,re,ce),Ie("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+re+"x"+ce+")."),j}else return"data"in R&&Ie("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function A(R){return R.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function T(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,S,k,te,ee,re=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===i.RED&&(k===i.FLOAT&&(j=i.R32F),k===i.HALF_FLOAT&&(j=i.R16F),k===i.UNSIGNED_BYTE&&(j=i.R8),k===i.UNSIGNED_SHORT&&ce&&(j=ce.R16_EXT),k===i.SHORT&&ce&&(j=ce.R16_SNORM_EXT)),S===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.R8UI),k===i.UNSIGNED_SHORT&&(j=i.R16UI),k===i.UNSIGNED_INT&&(j=i.R32UI),k===i.BYTE&&(j=i.R8I),k===i.SHORT&&(j=i.R16I),k===i.INT&&(j=i.R32I)),S===i.RG&&(k===i.FLOAT&&(j=i.RG32F),k===i.HALF_FLOAT&&(j=i.RG16F),k===i.UNSIGNED_BYTE&&(j=i.RG8),k===i.UNSIGNED_SHORT&&ce&&(j=ce.RG16_EXT),k===i.SHORT&&ce&&(j=ce.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RG8UI),k===i.UNSIGNED_SHORT&&(j=i.RG16UI),k===i.UNSIGNED_INT&&(j=i.RG32UI),k===i.BYTE&&(j=i.RG8I),k===i.SHORT&&(j=i.RG16I),k===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGB8UI),k===i.UNSIGNED_SHORT&&(j=i.RGB16UI),k===i.UNSIGNED_INT&&(j=i.RGB32UI),k===i.BYTE&&(j=i.RGB8I),k===i.SHORT&&(j=i.RGB16I),k===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),k===i.UNSIGNED_INT&&(j=i.RGBA32UI),k===i.BYTE&&(j=i.RGBA8I),k===i.SHORT&&(j=i.RGBA16I),k===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(k===i.UNSIGNED_SHORT&&ce&&(j=ce.RGB16_EXT),k===i.SHORT&&ce&&(j=ce.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){let Q=re?nr:je.getTransfer(ee);k===i.FLOAT&&(j=i.RGBA32F),k===i.HALF_FLOAT&&(j=i.RGBA16F),k===i.UNSIGNED_BYTE&&(j=Q===st?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&ce&&(j=ce.RGBA16_EXT),k===i.SHORT&&ce&&(j=ce.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function d(R,S){let k;return R?S===null||S===Hn||S===is?k=i.DEPTH24_STENCIL8:S===an?k=i.DEPTH32F_STENCIL8:S===Ds&&(k=i.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hn||S===is?k=i.DEPTH_COMPONENT24:S===an?k=i.DEPTH_COMPONENT32F:S===Ds&&(k=i.DEPTH_COMPONENT16),k}function v(R,S){return A(R)===!0||R.isFramebufferTexture&&R.minFilter!==vt&&R.minFilter!==yt?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function I(R){let S=new WeakRef(R);n.get(R).__ref=S,f.add(S),y.register(R,S,S)}function w(R){let S=n.get(R).__ref;S!==void 0&&(f.delete(S),y.unregister(S))}function E(R){P(R.target)}function L(R){D(R.target)}function P(R){R.removeEventListener("dispose",E),w(R),H(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&m.delete(R)}function D(R){R.removeEventListener("dispose",L),w(R),X(R)}function F(){for(let R of f){let S=R.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):P(S))}f.clear(),m.clear()}function H(R){let S=n.get(R);if(S.__webglInit===void 0)return;let k=R.source,te=x.get(k);if(te){let ee=te[S.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&B(R),Object.keys(te).length===0&&x.delete(k)}n.remove(R)}function B(R){let S=n.get(R);i.deleteTexture(S.__webglTexture);let k=R.source,te=x.get(k);delete te[S.__cacheKey],a.memory.textures--}function X(R){let S=n.get(R);S.__depthDisposeCallback&&S.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R&&P(k),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let re=0;re<S.__webglFramebuffer[ee].length;re++)i.deleteFramebuffer(S.__webglFramebuffer[ee][re]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let te=R.textures;for(let ee=0,re=te.length;ee<re;ee++){let ce=n.get(te[ee]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(te[ee])}n.remove(R)}let W=0;function J(){W=0}function me(){return W}function fe(R){W=R}function Fe(){let R=W;return R>=s.maxTextures&&Ie("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function $(R){let S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.mipmapsAutoUpdate),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function de(R,S){let k=n.get(R);if(R.isVideoTexture&&It(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let te=R.image;if(te===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Ie("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(k,R,S);return}}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+S)}function ve(R,S){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Mt(k,R,S);return}else R.isExternalTexture&&(k.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+S)}function Ae(R,S){let k=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Mt(k,R,S);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+S)}function oe(R,S){let k=n.get(R);if(R.version>0&&k.__version!==R.version){vn(k,R,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+S)}let Ne={[Ts]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},pt={[vt]:i.NEAREST,[Za]:i.NEAREST_MIPMAP_NEAREST,[Xl]:i.NEAREST_MIPMAP_LINEAR,[yt]:i.LINEAR,[jh]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},Ee={[nu]:i.NEVER,[nc]:i.ALWAYS,[iu]:i.LESS,[ec]:i.LEQUAL,[su]:i.EQUAL,[tc]:i.GEQUAL,[ru]:i.GREATER,[au]:i.NOTEQUAL};function Qe(R,S){let k=S.magFilter,te=S.minFilter;if(S.type===an&&S.format!==Jn&&S.format!==jn&&e.has("OES_texture_float_linear")===!1&&((k!==vt||te!==vt&&te!==Za)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=vt,te=te!==vt&&te!==yt&&S.mipmaps.length>0?Za:vt),i.texParameteri(R,i.TEXTURE_WRAP_S,Ne[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ne[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ne[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,pt[k]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,pt[te]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Ee[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===vt||S.minFilter!==Xl&&S.minFilter!==Gn||S.type===an&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function at(R,S){let k=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",E),I(S));let te=S.source,ee=x.get(te);ee===void 0&&(ee={},x.set(te,ee));let re=$(S);if(re!==R.__cacheKey){ee[re]===void 0&&(ee[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ee[re].usedTimes++;let ce=ee[R.__cacheKey];ce!==void 0&&(ee[R.__cacheKey].usedTimes--,ce.usedTimes===0&&B(S)),R.__cacheKey=re,R.__webglTexture=ee[re].texture}return k}function We(R,S,k){return Math.floor(Math.floor(R/k)/S)}function kt(R,S,k,te){let re=R.updateRanges;if(re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,k,te,S.data);else{re.sort((Me,N)=>Me.start-N.start);let ce=0;for(let Me=1;Me<re.length;Me++){let N=re[ce],K=re[Me],ne=N.start+N.count,se=We(K.start,S.width,4),pe=We(N.start,S.width,4);K.start<=ne+1&&se===pe&&We(K.start+K.count-1,S.width,4)===se?N.count=Math.max(N.count,K.start+K.count-N.start):(++ce,re[ce]=K)}re.length=ce+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Me=0,N=re.length;Me<N;Me++){let K=re[Me],ne=Math.floor(K.start/4),se=Math.ceil(K.count/4),pe=ne%S.width,ge=Math.floor(ne/S.width),Le=se,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ge),t.texSubImage2D(i.TEXTURE_2D,0,pe,ge,Le,ie,k,te,S.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function Mt(R,S,k){let te=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(te=i.TEXTURE_3D);let ee=at(R,S),re=S.source;t.bindTexture(te,R.__webglTexture,i.TEXTURE0+k);let ce=n.get(re);if(re.version!==ce.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ie=je.getPrimaries(je.workingColorSpace),ke=S.colorSpace===mi?null:je.getPrimaries(S.colorSpace),we=S.colorSpace===mi||ie===ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Q=M(S.image,!1,s.maxTextureSize);Q=Pe(S,Q);let ae=r.convert(S.format,S.colorSpace),Me=r.convert(S.type),N=_(S.internalFormat,ae,Me,S.normalized,S.colorSpace,S.isVideoTexture);Qe(te,S);let K,ne=S.mipmaps,se=S.isVideoTexture!==!0,pe=ce.__version===void 0||ee===!0,ge=re.dataReady,Le=v(S,Q);if(S.isDepthTexture)N=d(S.format===jn,S.type),pe&&(se?t.texStorage2D(i.TEXTURE_2D,1,N,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,ae,Me,null));else if(S.isDataTexture)if(ne.length>0){se&&pe&&t.texStorage2D(i.TEXTURE_2D,Le,N,ne[0].width,ne[0].height);for(let ie=0,ke=ne.length;ie<ke;ie++)K=ne[ie],se?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,K.width,K.height,ae,Me,K.data):t.texImage2D(i.TEXTURE_2D,ie,N,K.width,K.height,0,ae,Me,K.data);S.generateMipmaps=!1}else se?(pe&&t.texStorage2D(i.TEXTURE_2D,Le,N,Q.width,Q.height),ge&&kt(S,Q,ae,Me)):t.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,ae,Me,Q.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){se&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,N,ne[0].width,ne[0].height,Q.depth);for(let ie=0,ke=ne.length;ie<ke;ie++)if(K=ne[ie],S.format!==mn)if(ae!==null)if(se){if(ge)if(S.layerUpdates.size>0){let we=lc(K.width,K.height,S.format,S.type);for(let xe of S.layerUpdates){let Ge=K.data.subarray(xe*we/K.data.BYTES_PER_ELEMENT,(xe+1)*we/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,xe,K.width,K.height,1,ae,Ge)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,K.width,K.height,Q.depth,ae,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,N,K.width,K.height,Q.depth,0,K.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else se?ge&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,K.width,K.height,Q.depth,ae,Me,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,N,K.width,K.height,Q.depth,0,ae,Me,K.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{se&&pe&&t.texStorage2D(i.TEXTURE_2D,Le,N,ne[0].width,ne[0].height);for(let ie=0,ke=ne.length;ie<ke;ie++)K=ne[ie],S.format!==mn?ae!==null?se?ge&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,K.width,K.height,ae,K.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,N,K.width,K.height,0,K.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):se?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,K.width,K.height,ae,Me,K.data):t.texImage2D(i.TEXTURE_2D,ie,N,K.width,K.height,0,ae,Me,K.data)}else if(S.isDataArrayTexture)if(se){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,N,Q.width,Q.height,Q.depth),ge)if(S.layerUpdates.size>0){let ie=lc(Q.width,Q.height,S.format,S.type);for(let ke of S.layerUpdates){let we=Q.data.subarray(ke*ie/Q.data.BYTES_PER_ELEMENT,(ke+1)*ie/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ke,Q.width,Q.height,1,ae,Me,we)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ae,Me,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,ae,Me,Q.data);else if(S.isData3DTexture)se?(pe&&t.texStorage3D(i.TEXTURE_3D,Le,N,Q.width,Q.height,Q.depth),ge&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ae,Me,Q.data)):t.texImage3D(i.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,ae,Me,Q.data);else if(S.isFramebufferTexture){if(pe)if(se)t.texStorage2D(i.TEXTURE_2D,Le,N,Q.width,Q.height);else{let ie=Q.width,ke=Q.height;for(let we=0;we<Le;we++)t.texImage2D(i.TEXTURE_2D,we,N,ie,ke,0,ae,Me,null),ie>>=1,ke>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ie){ie.appendChild(Q),m.add(S),ie.onpaint=Ge=>{let At=Ge.changedElements;for(let Ln of m)At.includes(Ln.image)&&(Ln.needsUpdate=!0)},ie.requestPaint();return}let ke;try{ke=ie.getElementImageDefaultSize(Q)}catch(Ge){if(Ge.name!=="InvalidStateError")throw Ge;ie.requestPaint();return}let we=Math.ceil(ke.width),xe=Math.ceil(ke.height);if(we===0||xe===0)return;(pe||R.__width!==we||R.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,we,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=we,R.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:we,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(se&&pe){let ie=Be(ne[0]);t.texStorage2D(i.TEXTURE_2D,Le,N,ie.width,ie.height)}for(let ie=0,ke=ne.length;ie<ke;ie++)K=ne[ie],se?ge&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,ae,Me,K):t.texImage2D(i.TEXTURE_2D,ie,N,ae,Me,K);S.generateMipmaps=!1}else if(se){if(pe){let ie=Be(Q);t.texStorage2D(i.TEXTURE_2D,Le,N,ie.width,ie.height)}ge&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,Me,Q)}else t.texImage2D(i.TEXTURE_2D,0,N,ae,Me,Q);A(S)&&S.mipmapsAutoUpdate===!0&&T(te),ce.__version=re.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function vn(R,S,k){if(S.image.length!==6)return;let te=at(R,S),ee=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+k);let re=n.get(ee);if(ee.version!==re.__version||te===!0){t.activeTexture(i.TEXTURE0+k);let ce=je.getPrimaries(je.workingColorSpace),j=S.colorSpace===mi?null:je.getPrimaries(S.colorSpace),Q=S.colorSpace===mi||ce===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ae=S.isCompressedTexture||S.image[0].isCompressedTexture,Me=S.image[0]&&S.image[0].isDataTexture,N=[];for(let xe=0;xe<6;xe++)!ae&&!Me?N[xe]=M(S.image[xe],!0,s.maxCubemapSize):N[xe]=Me?S.image[xe].image:S.image[xe],N[xe]=Pe(S,N[xe]);let K=N[0],ne=r.convert(S.format,S.colorSpace),se=r.convert(S.type),pe=_(S.internalFormat,ne,se,S.normalized,S.colorSpace),ge=S.isVideoTexture!==!0,Le=re.__version===void 0||te===!0,ie=ee.dataReady,ke=v(S,K);Qe(i.TEXTURE_CUBE_MAP,S);let we;if(S.isDepthTexture){if(pe=d(S.format===jn,S.type),Le)if(ge)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,K.width,K.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,K.width,K.height,0,ne,se,null)}else if(ae){ge&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,pe,K.width,K.height);for(let xe=0;xe<6;xe++){we=N[xe].mipmaps;for(let Ge=0;Ge<we.length;Ge++){let At=we[Ge];S.format!==mn?ne!==null?ge?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge,0,0,At.width,At.height,ne,At.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge,pe,At.width,At.height,0,At.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge,0,0,At.width,At.height,ne,se,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge,pe,At.width,At.height,0,ne,se,At.data)}}}else{if(we=S.mipmaps,ge&&Le){we.length>0&&ke++;let xe=Be(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ke,pe,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(Me){ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,N[xe].width,N[xe].height,ne,se,N[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,N[xe].width,N[xe].height,0,ne,se,N[xe].data);for(let Ge=0;Ge<we.length;Ge++){let Ln=we[Ge].image[xe].image;ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge+1,0,0,Ln.width,Ln.height,ne,se,Ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge+1,pe,Ln.width,Ln.height,0,ne,se,Ln.data)}}else{ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ne,se,N[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,pe,ne,se,N[xe]);for(let Ge=0;Ge<we.length;Ge++){let At=we[Ge];ge?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge+1,0,0,ne,se,At.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ge+1,pe,ne,se,At.image[xe])}}}A(S)&&S.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),re.__version=ee.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function mt(R,S,k,te,ee,re){let ce=r.convert(k.format,k.colorSpace),j=r.convert(k.type),Q=_(k.internalFormat,ce,j,k.normalized,k.colorSpace),ae=n.get(S),Me=n.get(k);if(Me.__renderTarget=S,!ae.__hasExternalTextures){let N=Math.max(1,S.width>>re),K=Math.max(1,S.height>>re);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,re,Q,N,K,S.depth,0,ce,j,null):t.texImage2D(ee,re,Q,N,K,0,ce,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),le(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,ee,Me.__webglTexture,0,xt(S)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,ee,Me.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pn(R,S,k){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){let te=S.depthTexture,ee=te&&te.isDepthTexture?te.type:null,re=d(S.stencilBuffer,ee),ce=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(S),re,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(S),re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,re,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,R)}else{let te=S.textures;for(let ee=0;ee<te.length;ee++){let re=te[ee],ce=r.convert(re.format,re.colorSpace),j=r.convert(re.type),Q=_(re.internalFormat,ce,j,re.normalized,re.colorSpace);le(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt(S),Q,S.width,S.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt(S),Q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Q,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Vt(R,S,k){let te=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(S.depthTexture);ee.__renderTarget=S;let re=te?S.depthTexture.image[0]:S.depthTexture.image;(!ee.__webglTexture||re.width!==S.width||re.height!==S.height)&&(re.width=S.width,re.height=S.height,S.depthTexture.needsUpdate=!0),te?oe(S.depthTexture,0):de(S.depthTexture,0);let ce=ee.__webglTexture,j=xt(S),Q=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,ae=S.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Jn)le(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,Q,ce,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ae,Q,ce,0);else if(S.depthTexture.format===jn)le(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,Q,ce,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,ae,Q,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(R){let S=n.get(R),k=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){let te=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),te){let ee=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,te.removeEventListener("dispose",ee)};te.addEventListener("dispose",ee),S.__depthDisposeCallback=ee}S.__boundDepthTexture=te}if(R.depthTexture&&!S.__autoAllocateDepthBuffer)if(k)for(let te=0;te<6;te++)Vt(S.__webglFramebuffer[te],R,te);else R.texture.mipmaps.length>0?Vt(S.__webglFramebuffer[0],R,0):Vt(S.__webglFramebuffer,R,0);else if(k){S.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[te]),S.__webglDepthbuffer[te]===void 0)S.__webglDepthbuffer[te]=i.createRenderbuffer(),Pn(S.__webglDepthbuffer[te],R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,re)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Pn(S.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function yn(R,S,k){let te=n.get(R);S!==void 0&&mt(te.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&cn(R)}function Mn(R){let S=R.texture,k=n.get(R),te=n.get(S);R.addEventListener("dispose",L),I(R);let ee=R.textures,re=R.isWebGLCubeRenderTarget===!0,ce=ee.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=S.version,a.memory.textures++),re){k.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){k.__webglFramebuffer[j]=[];for(let Q=0;Q<S.mipmaps.length;Q++)k.__webglFramebuffer[j][Q]=i.createFramebuffer()}else k.__webglFramebuffer[j]=i.createFramebuffer()}else{if(S.mipmaps.length>0){k.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)k.__webglFramebuffer[j]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(ce)for(let j=0,Q=ee.length;j<Q;j++){let ae=n.get(ee[j]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&le(R)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let j=0;j<ee.length;j++){let Q=ee[j];k.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let ae=r.convert(Q.format,Q.colorSpace),Me=r.convert(Q.type),N=_(Q.internalFormat,ae,Me,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=xt(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,k.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Pn(k.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Qe(i.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)mt(k.__webglFramebuffer[j][Q],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else mt(k.__webglFramebuffer[j],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(S)?T(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let j=0,Q=ee.length;j<Q;j++){let ae=ee[j],Me=n.get(ae),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Me.__webglTexture),Qe(N,ae),mt(k.__webglFramebuffer,R,ae,i.COLOR_ATTACHMENT0+j,N,0),A(ae)&&T(N)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,te.__webglTexture),Qe(j,S),S.mipmaps.length>0)for(let Q=0;Q<S.mipmaps.length;Q++)mt(k.__webglFramebuffer[Q],R,S,i.COLOR_ATTACHMENT0,j,Q);else mt(k.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,j,0);A(S)?T(j):S.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&cn(R)}function O(R){let S=R.textures;for(let k=0,te=S.length;k<te;k++){let ee=S[k];if(A(ee)&&ee.mipmapsAutoUpdate===!0){let re=C(R),ce=n.get(ee).__webglTexture;t.bindTexture(re,ce),T(re),t.unbindTexture()}}}let Sn=[];function gt(R){if(R.samples>0){if(le(R)===!1){let S=R.textures,k=R.width,te=R.height,ee=i.COLOR_BUFFER_BIT,re=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(R),j=S.length>1;if(j)for(let ae=0;ae<S.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let ae=0;ae<S.length;ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ae]);let Me=n.get(S[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,k,te,0,0,k,te,ee,i.NEAREST),l===!0&&(Sn.length=0,Sn.push(i.COLOR_ATTACHMENT0+ae),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Sn.push(re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Sn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let ae=0;ae<S.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,ce.__webglColorRenderbuffer[ae]);let Me=n.get(S[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,Me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function xt(R){return Math.min(s.maxSamples,R.samples)}function le(R){let S=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function It(R){let S=a.render.frame;u.get(R)!==S&&(u.set(R,S),R.update())}function Pe(R,S){let k=R.colorSpace,te=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||k!==Ki&&k!==mi&&(je.getTransfer(k)===st?(te!==mn||ee!==pn)&&Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",k)),S}function Be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=Fe,this.resetTextureUnits=J,this.getTextureUnits=me,this.setTextureUnits=fe,this.setTexture2D=de,this.setTexture2DArray=ve,this.setTexture3D=Ae,this.setTextureCube=oe,this.rebindTextures=yn,this.setupRenderTarget=Mn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=le,this.dispose=F}function tx(i,e){function t(n,s=mi){let r,a=je.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ql)return i.BYTE;if(n===Yl)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===Wt)return i.HALF_FLOAT;if(n===$l)return i.ALPHA;if(n===Kl)return i.RGB;if(n===mn)return i.RGBA;if(n===Jn)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===jl)return i.RED;if(n===ja)return i.RED_INTEGER;if(n===zi)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===eo)return i.RGBA_INTEGER;if(n===br||n===Tr||n===wr||n===Ar)if(a===st)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===to||n===no||n===io||n===so)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===to)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ao||n===oo||n===lo||n===co||n===Er||n===ho)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===ao)return a===st?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===lo)return r.COMPRESSED_R11_EAC;if(n===co)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Er)return r.COMPRESSED_RG11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So||n===bo||n===To||n===wo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===po)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===mo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===go)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===So)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===To)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wo)return a===st?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===Eo||n===Co)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return a===st?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ro||n===Io||n===Cr||n===Po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ro)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ix=`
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

}`,bc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new lt({vertexShader:nx,fragmentShader:ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tc=class extends $n{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,m=null,p=null,x=null,f=null,y=typeof XRWebGLBinding<"u",g=new bc,c={},M=t.getContextAttributes(),A=null,T=null,C=[],_=[],d=new Ve,v=null,I=null,w=new $t;w.viewport=new ft;let E=new $t;E.viewport=new ft;let L=[w,E],P=new qa,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let de=C[$];return de===void 0&&(de=new Cs,C[$]=de),de.getTargetRaySpace()},this.getControllerGrip=function($){let de=C[$];return de===void 0&&(de=new Cs,C[$]=de),de.getGripSpace()},this.getHand=function($){let de=C[$];return de===void 0&&(de=new Cs,C[$]=de),de.getHandSpace()};function H($){let de=_.indexOf($.inputSource);if(de===-1)return;let ve=C[de];ve!==void 0&&(ve.update($.inputSource,$.frame,h||a),ve.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",X);for(let $=0;$<C.length;$++){let de=_[$];de!==null&&(_[$]=null,C[$].disconnect(de))}D=null,F=null,g.reset();for(let $ in c)delete c[$];if(e.setRenderTarget(A),x=null,p=null,m=null,s=null,T=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(d.width,d.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return p!==null?p:x},this.getBinding=function(){return m===null&&y&&(m=new XRWebGLBinding(s,t)),m},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",B),s.addEventListener("inputsourceschange",X),M.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(d),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ae=null,oe=null;M.depth&&(oe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=M.stencil?jn:Jn,Ae=M.stencil?is:Hn);let Ne={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};m=this.getBinding(),p=m.createProjectionLayer(Ne),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),T=new Lt(p.textureWidth,p.textureHeight,{format:mn,type:pn,depthTexture:new di(p.textureWidth,p.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ve={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};x=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),T=new Lt(x.framebufferWidth,x.framebufferHeight,{format:mn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X($){for(let de=0;de<$.removed.length;de++){let ve=$.removed[de],Ae=_.indexOf(ve);Ae>=0&&(_[Ae]=null,C[Ae].disconnect(ve))}for(let de=0;de<$.added.length;de++){let ve=$.added[de],Ae=_.indexOf(ve);if(Ae===-1){for(let Ne=0;Ne<C.length;Ne++)if(Ne>=_.length){_.push(ve),Ae=Ne;break}else if(_[Ne]===null){_[Ne]=ve,Ae=Ne;break}if(Ae===-1)break}let oe=C[Ae];oe&&oe.connect(ve)}}function W($,de){de===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(de.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let de=$.near,ve=$.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(ve=g.depthFar)),P.near=E.near=w.near=de,P.far=E.far=w.far=ve,(D!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,F=P.far),P.layers.mask=$.layers.mask|6,w.layers.mask=P.layers.mask&-5,E.layers.mask=P.layers.mask&-3;let Ae=$.parent,oe=P.cameras;W(P,Ae);for(let Ne=0;Ne<oe.length;Ne++)W(oe[Ne],Ae);P.projectionMatrix.copy(w.projectionMatrix),P.projectionMatrixInverse.copy(w.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),J($,P,Ae)};function J($,de,ve){ve===null?$.matrix.copy(de.matrixWorld):($.matrix.copy(ve.matrixWorld),$.matrix.invert(),$.matrix.multiply(de.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(de.projectionMatrix),$.projectionMatrixInverse.copy(de.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=wa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&x===null))return l},this.setFoveation=function($){l=$,p!==null&&(p.fixedFoveation=$),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function($){return c[$]};let me=null;function fe($,de){if(u=de.getViewerPose(h||a),f=de,u!==null){let ve=u.views;x!==null&&(e.setRenderTargetFramebuffer(T,x.framebuffer),e.setRenderTarget(T));let Ae=!1;ve.length!==P.cameras.length&&(P.cameras.length=0,Ae=!0);for(let Ee=0;Ee<ve.length;Ee++){let Qe=ve[Ee],at=null;if(x!==null)at=x.getViewport(Qe);else{let kt=m.getViewSubImage(p,Qe);at=kt.viewport,Ee===0&&(e.setRenderTargetTextures(T,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(T))}let We=L[Ee];We===void 0&&(We=new $t,We.layers.enable(Ee),We.viewport=new ft,L[Ee]=We),We.matrix.fromArray(Qe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Qe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(at.x,at.y,at.width,at.height),Ee===0&&(P.matrix.copy(We.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ae===!0&&P.cameras.push(We)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){m=n.getBinding();let Ee=m.getDepthInformation(ve[0]);Ee&&Ee.isValid&&Ee.texture&&g.init(Ee,s.renderState)}if(oe&&oe.includes("camera-access")&&y){e.state.unbindTexture(),m=n.getBinding();for(let Ee=0;Ee<ve.length;Ee++){let Qe=ve[Ee].camera;if(Qe){let at=c[Qe];at||(at=new pr,c[Qe]=at);let We=m.getCameraImage(Qe);at.sourceTexture=We}}}}for(let ve=0;ve<C.length;ve++){let Ae=_[ve],oe=C[ve];Ae!==null&&oe!==void 0&&oe.update(Ae,de,h||a)}me&&me($,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),f=null}let Fe=new Ou;Fe.setAnimationLoop(fe),this.setAnimationLoop=function($){me=$},this.dispose=function(){}}},sx=new tt,Yu=new Oe;Yu.set(-1,0,0,0,1,0,0,0,1);function rx(i,e){function t(g,c){g.matrixAutoUpdate===!0&&g.updateMatrix(),c.value.copy(g.matrix)}function n(g,c){c.color.getRGB(g.fogColor.value,rc(i)),c.isFog?(g.fogNear.value=c.near,g.fogFar.value=c.far):c.isFogExp2&&(g.fogDensity.value=c.density)}function s(g,c,M,A,T){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(g,c):c.isMeshLambertMaterial?(r(g,c),c.envMap&&(g.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(g,c),m(g,c)):c.isMeshPhongMaterial?(r(g,c),u(g,c),c.envMap&&(g.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(g,c),p(g,c),c.isMeshPhysicalMaterial&&x(g,c,T)):c.isMeshMatcapMaterial?(r(g,c),f(g,c)):c.isMeshDepthMaterial?r(g,c):c.isMeshDistanceMaterial?(r(g,c),y(g,c)):c.isMeshNormalMaterial?r(g,c):c.isLineBasicMaterial?(a(g,c),c.isLineDashedMaterial&&o(g,c)):c.isPointsMaterial?l(g,c,M,A):c.isSpriteMaterial?h(g,c):c.isShadowMaterial?(g.color.value.copy(c.color),g.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(g,c){g.opacity.value=c.opacity,c.color&&g.diffuse.value.copy(c.color),c.emissive&&g.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(g.map.value=c.map,t(c.map,g.mapTransform)),c.alphaMap&&(g.alphaMap.value=c.alphaMap,t(c.alphaMap,g.alphaMapTransform)),c.bumpMap&&(g.bumpMap.value=c.bumpMap,t(c.bumpMap,g.bumpMapTransform),g.bumpScale.value=c.bumpScale,c.side===Ht&&(g.bumpScale.value*=-1)),c.normalMap&&(g.normalMap.value=c.normalMap,t(c.normalMap,g.normalMapTransform),g.normalScale.value.copy(c.normalScale),c.side===Ht&&g.normalScale.value.negate()),c.displacementMap&&(g.displacementMap.value=c.displacementMap,t(c.displacementMap,g.displacementMapTransform),g.displacementScale.value=c.displacementScale,g.displacementBias.value=c.displacementBias),c.emissiveMap&&(g.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,g.emissiveMapTransform)),c.specularMap&&(g.specularMap.value=c.specularMap,t(c.specularMap,g.specularMapTransform)),c.alphaTest>0&&(g.alphaTest.value=c.alphaTest);let M=e.get(c),A=M.envMap,T=M.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(sx.makeRotationFromEuler(T)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Yu),g.reflectivity.value=c.reflectivity,g.ior.value=c.ior,g.refractionRatio.value=c.refractionRatio),c.lightMap&&(g.lightMap.value=c.lightMap,g.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,g.lightMapTransform)),c.aoMap&&(g.aoMap.value=c.aoMap,g.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,g.aoMapTransform))}function a(g,c){g.diffuse.value.copy(c.color),g.opacity.value=c.opacity,c.map&&(g.map.value=c.map,t(c.map,g.mapTransform))}function o(g,c){g.dashSize.value=c.dashSize,g.totalSize.value=c.dashSize+c.gapSize,g.scale.value=c.scale}function l(g,c,M,A){g.diffuse.value.copy(c.color),g.opacity.value=c.opacity,g.size.value=c.size*M,g.scale.value=A*.5,c.map&&(g.map.value=c.map,t(c.map,g.uvTransform)),c.alphaMap&&(g.alphaMap.value=c.alphaMap,t(c.alphaMap,g.alphaMapTransform)),c.alphaTest>0&&(g.alphaTest.value=c.alphaTest)}function h(g,c){g.diffuse.value.copy(c.color),g.opacity.value=c.opacity,g.rotation.value=c.rotation,c.map&&(g.map.value=c.map,t(c.map,g.mapTransform)),c.alphaMap&&(g.alphaMap.value=c.alphaMap,t(c.alphaMap,g.alphaMapTransform)),c.alphaTest>0&&(g.alphaTest.value=c.alphaTest)}function u(g,c){g.specular.value.copy(c.specular),g.shininess.value=Math.max(c.shininess,1e-4)}function m(g,c){c.gradientMap&&(g.gradientMap.value=c.gradientMap)}function p(g,c){g.metalness.value=c.metalness,c.metalnessMap&&(g.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,g.metalnessMapTransform)),g.roughness.value=c.roughness,c.roughnessMap&&(g.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,g.roughnessMapTransform)),c.envMap&&(g.envMapIntensity.value=c.envMapIntensity)}function x(g,c,M){g.ior.value=c.ior,c.diffuseRoughness>0&&(g.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),c.sheen>0&&(g.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),g.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(g.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,g.sheenColorMapTransform)),c.sheenRoughnessMap&&(g.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,g.sheenRoughnessMapTransform))),c.clearcoat>0&&(g.clearcoat.value=c.clearcoat,g.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(g.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,g.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(g.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Ht&&g.clearcoatNormalScale.value.negate())),c.dispersion>0&&(g.dispersion.value=c.dispersion),c.retroreflectivity>0&&(g.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(g.iridescence.value=c.iridescence,g.iridescenceIOR.value=c.iridescenceIOR,g.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(g.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,g.iridescenceMapTransform)),c.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),c.transmission>0&&(g.transmission.value=c.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),c.transmissionMap&&(g.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,g.transmissionMapTransform)),g.thickness.value=c.thickness,c.thicknessMap&&(g.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=c.attenuationDistance,g.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(g.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(g.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=c.specularIntensity,g.specularColor.value.copy(c.specularColor),c.specularColorMap&&(g.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,g.specularColorMapTransform)),c.specularIntensityMap&&(g.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,c){c.matcap&&(g.matcap.value=c.matcap)}function y(g,c){let M=e.get(c).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ax(i,e,t,n){let s={},r={};function a(M,A){let T=A.program;n.uniformBlockBinding(M,T,s[M.id])}function o(M,A){let T=s[M.id];T===void 0&&(f(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",g));let C=A.program;n.updateUBOMapping(M,C);let _=e.render.frame;r[M.id]!==_&&(h(M),r[M.id]=_)}function l(M){let A=i.createBuffer(),T=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,T,C),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function h(M){let A=s[M.id],T=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let _=0,d=T.length;_<d;_++){let v=T[_];if(Array.isArray(v))for(let I=0,w=v.length;I<w;I++)u(v[I],_,I,C);else u(v,_,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,A,T,C){if(p(M,A,T,C)===!0){let _=M.__offset,d=M.value;if(Array.isArray(d)){let v=0;for(let I=0;I<d.length;I++){let w=d[I],E=y(w,!0);m(w,M.__data,v),v+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,M.__data)}}function m(M,A,T){typeof M=="number"||typeof M=="boolean"?A[T]=M:M.isMatrix3?(A[T]=M.elements[0],A[T+1]=M.elements[1],A[T+2]=M.elements[2],A[T+3]=0,A[T+4]=M.elements[3],A[T+5]=M.elements[4],A[T+6]=M.elements[5],A[T+7]=0,A[T+8]=M.elements[6],A[T+9]=M.elements[7],A[T+10]=M.elements[8],A[T+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-T),T):M.toArray(A,T)}function p(M,A,T,C){let _=M.value,d=A+"_"+T;if(Array.isArray(_)){C[d]===void 0&&(C[d]=[]);let v=C[d],I=!1;for(let w=0;w<_.length;w++)x(_[w],v,w)===!0&&(I=!0);return I}return x(_,C,d)}function x(M,A,T){if(A[T]===void 0)return typeof M=="number"||typeof M=="boolean"?A[T]=M:ArrayBuffer.isView(M)?A[T]=M.slice():A[T]=M.clone(),!0;{let C=A[T];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return A[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function f(M){let A=M.uniforms,T=0,C=16;for(let d=0,v=A.length;d<v;d++){let I=Array.isArray(A[d])?A[d]:[A[d]];for(let w=0,E=I.length;w<E;w++){let L=I[w],P=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(A[d])||Array.isArray(L.value),F=T;for(let B=0,X=P.length;B<X;B++){let W=P[B],J=y(W,D),me=T%C,fe=me%J.boundary,Fe=me+fe;T+=fe,Fe!==0&&C-Fe<J.storage&&(T+=C-Fe),B===0&&(F=T),T+=J.storage}let H=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new H((T-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}let _=T%C;return _>0&&(T+=C-_),M.__size=T,M.__cache={},this}function y(M,A){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(M){let A=M.target;A.removeEventListener("dispose",g),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function c(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:c}}var ox=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function lx(){return Qn===null&&(Qn=new Ri(ox,16,16,zi,Wt),Qn.name="DFG_LUT",Qn.minFilter=yt,Qn.magFilter=yt,Qn.wrapS=Tn,Qn.wrapT=Tn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var Bo=class{constructor(e={}){let{canvas:t=lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:x=pn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let y=x,g=new Set([eo,Qa,ja]),c=new Set([pn,Hn,Ds,is,$a,Ka]),M=new Uint32Array(4),A=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,_=null,d=[],v=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=En,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,E=!1,L=null,P=null,D=null,F=null;this._outputColorSpace=Gt;let H=0,B=0,X=null,W=-1,J=null,me=new ft,fe=new ft,Fe=null,$=new ze(0),de=0,ve=t.width,Ae=t.height,oe=1,Ne=null,pt=null,Ee=new ft(0,0,ve,Ae),Qe=new ft(0,0,ve,Ae),at=!1,We=new Qi,kt=new Ra,Mt=!1,vn=!1,mt=new tt,Pn=new z,Vt=new ft,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yn=!1;function Mn(){return X===null?oe:1}let O=n;function Sn(b,U){return t.getContext(b,U)}let gt,xt,le,It,Pe,Be,R,S,k,te,ee,re,ce,j,Q,ae,Me,N,K,ne,se,pe,ge;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",xe,!1),O===null){let U="webgl2";if(O=Sn(U,b),O===null)throw Sn(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Le()}catch(b){throw t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),De("WebGLRenderer: "+b.message),b}function Le(){gt=new v0(O),gt.init(),se=new tx(O,gt),xt=new l0(O,gt,e,se),le=new Qg(O,gt),xt.reversedDepthBuffer&&p&&le.buffers.depth.setReversed(!0),P=O.createFramebuffer(),D=O.createFramebuffer(),F=O.createFramebuffer(),It=new S0(O),Pe=new zg,Be=new ex(O,gt,le,Pe,xt,se,It),R=new _0(w),S=new Mf(O),pe=new a0(O,S),k=new y0(O,S,It,pe),te=new T0(O,k,S,pe,It),N=new b0(O,xt,Be),Q=new c0(Pe),ee=new Bg(w,R,gt,xt,pe,Q),re=new rx(w,Pe),ce=new Vg,j=new Yg(gt),Me=new r0(w,R,le,te,f,l),ae=new jg(w,te,xt),ge=new ax(O,It,xt,le),K=new o0(O,gt,It),ne=new M0(O,gt,It),It.programs=ee.programs,w.capabilities=xt,w.extensions=gt,w.properties=Pe,w.renderLists=ce,w.shadowMap=ae,w.state=le,w.info=It}y!==pn&&(I=new A0(y,t.width,t.height,o,s,r));let ie=new Tc(w,O);this.xr=ie,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let b=gt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=gt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(b){b===void 0||b===oe||(oe=b,this.setSize(ve,Ae,!1))},this.getSize=function(b){return b.set(ve,Ae)},this.setSize=function(b,U,Y=!0){if(ie.isPresenting){Ie("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=b,Ae=U,t.width=Math.floor(b*oe),t.height=Math.floor(U*oe),Y===!0&&(t.style.width=b+"px",t.style.height=U+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(ve*oe,Ae*oe).floor()},this.setDrawingBufferSize=function(b,U,Y){ve=b,Ae=U,oe=Y,t.width=Math.floor(b*Y),t.height=Math.floor(U*Y),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,U)},this.setEffects=function(b){if(y===pn){De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let U=0;U<b.length;U++)if(b[U].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(me)},this.getViewport=function(b){return b.copy(Ee)},this.setViewport=function(b,U,Y,V){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,U,Y,V),le.viewport(me.copy(Ee).multiplyScalar(Mn()).round())},this.getScissor=function(b){return b.copy(Qe)},this.setScissor=function(b,U,Y,V){b.isVector4?Qe.set(b.x,b.y,b.z,b.w):Qe.set(b,U,Y,V),le.scissor(fe.copy(Qe).multiplyScalar(Mn()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(b){le.setScissorTest(at=b)},this.setOpaqueSort=function(b){Ne=b},this.setTransparentSort=function(b){pt=b},this.getClearColor=function(b){return b.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(b=!0,U=!0,Y=!0){let V=0;if(b){let G=!1;if(X!==null){let he=X.texture.format;G=g.has(he)}if(G){let he=X.texture.type,Se=c.has(he),ue=Me.getClearColor(),ye=Me.getClearAlpha(),Ce=ue.r,Ue=ue.g,Ke=ue.b;Se?(M[0]=Ce,M[1]=Ue,M[2]=Ke,M[3]=ye,O.clearBufferuiv(O.COLOR,0,M)):(A[0]=Ce,A[1]=Ue,A[2]=Ke,A[3]=ye,O.clearBufferiv(O.COLOR,0,A))}else V|=O.COLOR_BUFFER_BIT}U&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),L=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),I!==null&&I.dispose(),Me.dispose(),ce.dispose(),j.dispose(),Be.dispose(),Pe.dispose(),R.dispose(),te.dispose(),k.dispose(),pe.dispose(),ge.dispose(),ee.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Wc),ie.removeEventListener("sessionend",Xc),Hi.stop()};function ke(b){b.preventDefault(),ic("WebGLRenderer: Context Lost."),E=!0}function we(){ic("WebGLRenderer: Context Restored."),E=!1;let b=It.autoReset,U=ae.enabled,Y=ae.autoUpdate,V=ae.needsUpdate,G=ae.type;Le(),It.autoReset=b,ae.enabled=U,ae.autoUpdate=Y,ae.needsUpdate=V,ae.type=G}function xe(b){De("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ge(b){let U=b.target;U.removeEventListener("dispose",Ge),At(U)}function At(b){Ln(b),Pe.remove(b)}function Ln(b){let U=Pe.get(b).programs;U!==void 0&&(U.forEach(function(Y){ee.releaseProgram(Y)}),(b.isShaderMaterial||b.isNodeMaterial)&&ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,Y,V,G,he){U===null&&(U=cn);let Se=G.isMesh&&G.matrixWorld.determinantAffine()<0,ue=Cd(b,U,Y,V,G);le.setMaterial(V,Se);let ye=Y.index,Ce=1;if(V.wireframe===!0){if(ye=k.getWireframeAttribute(Y),ye===void 0)return;Ce=2}let Ue=Y.drawRange,Ke=Y.attributes.position,Te=Ue.start*Ce,Ye=(Ue.start+Ue.count)*Ce;he!==null&&(Te=Math.max(Te,he.start*Ce),Ye=Math.min(Ye,(he.start+he.count)*Ce)),ye!==null?(Te=Math.max(Te,0),Ye=Math.min(Ye,ye.count)):Ke!=null&&(Te=Math.max(Te,0),Ye=Math.min(Ye,Ke.count));let St=Ye-Te;if(St<0||St===1/0)return;pe.setup(G,V,ue,Y,ye);let ct,ot=K;if(ye!==null&&(ct=S.get(ye),ot=ne,ot.setIndex(ct)),G.isMesh)V.wireframe===!0?(le.setLineWidth(V.wireframeLinewidth*Mn()),ot.setMode(O.LINES)):ot.setMode(O.TRIANGLES);else if(G.isLine){let qt=V.linewidth;qt===void 0&&(qt=1),le.setLineWidth(qt*Mn()),G.isLineSegments?ot.setMode(O.LINES):G.isLineLoop?ot.setMode(O.LINE_LOOP):ot.setMode(O.LINE_STRIP)}else G.isPoints?ot.setMode(O.POINTS):G.isSprite&&ot.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))ot.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let qt=G._multiDrawStarts,be=G._multiDrawCounts,sn=G._multiDrawCount,nt=ye?S.get(ye).bytesPerElement:1,Wi=Pe.get(V).currentProgram.getUniforms();for(let Yt=0;Yt<sn;Yt++)Wi.setValue(O,"_gl_DrawID",Yt),ot.render(qt[Yt]/nt,be[Yt])}else if(G.isInstancedMesh)ot.renderInstances(Te,St,G.count);else if(Y.isInstancedBufferGeometry){let qt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,be=Math.min(Y.instanceCount,qt);ot.renderInstances(Te,St,be)}else ot.render(Te,St)};function Hc(b,U,Y,V){L!==null&&b.isNodeMaterial&&L.setObject(V,b),Mt===!0&&Q.setState(b,Y,!1),b.transparent===!0&&b.side===jt&&b.forceSinglePass===!1?(b.side=Ht,b.needsUpdate=!0,Js(b,U,V),b.side=Vn,b.needsUpdate=!0,Js(b,U,V),b.side=jt):Js(b,U,V)}this.compile=function(b,U,Y=null){Y===null&&(Y=b),L!==null&&L.renderStart(b,U,Y),_=j.get(Y),_.init(U),v.push(_),Y.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),b!==Y&&b.traverseVisible(function(G){G.isLight&&G.layers.test(U.layers)&&(_.pushLight(G),G.castShadow&&_.pushShadow(G))}),_.setupLights(),L!==null&&L.updateLights(_.state.lightsArray),vn=this.localClippingEnabled,Mt=Q.init(this.clippingPlanes,vn),Mt===!0&&Q.setGlobalState(this.clippingPlanes,U),L!==null&&ae.render(_.state.shadowsArray,Y,U);let V=new Set;return b.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let he=G.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){let ue=he[Se];Hc(ue,Y,U,G),V.add(ue)}else Hc(he,Y,U,G),V.add(he)}),_=v.pop(),L!==null&&L.renderEnd(),V},this.compileAsync=function(b,U,Y=null){let V=this.compile(b,U,Y);return new Promise(G=>{function he(){if(V.forEach(function(Se){let ye=Pe.get(Se).currentProgram;(ye===void 0||ye.isReady())&&V.delete(Se)}),V.size===0){G(b);return}setTimeout(he,10)}gt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let Qo=null;function Ad(b){Qo&&Qo(b)}function Wc(){Hi.stop()}function Xc(){Hi.start()}let Hi=new Ou;Hi.setAnimationLoop(Ad),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(b){Qo=b,ie.setAnimationLoop(b),b===null?Hi.stop():Hi.start()},ie.addEventListener("sessionstart",Wc),ie.addEventListener("sessionend",Xc),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;L!==null&&L.renderStart(b,U);let Y=ie.enabled===!0&&ie.isPresenting===!0,V=I!==null&&(X===null||Y)&&I.begin(w,X);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(U),U=ie.getCamera()),b.isScene===!0&&b.onBeforeRender(w,b,U,X),_=j.get(b,v.length),_.init(U),_.state.textureUnits=Be.getTextureUnits(),v.push(_),mt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?kt.setFromArrayCamera(U):We.setFromProjectionMatrix(mt,wn,U.reversedDepth),vn=this.localClippingEnabled,Mt=Q.init(this.clippingPlanes,vn),C=ce.get(b,d.length),C.init(),d.push(C),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Se=w.xr.getDepthSensingMesh();Se!==null&&el(Se,U,-1/0,w.sortObjects)}el(b,U,0,w.sortObjects),C.finish(),L!==null&&L.updateLights(_.state.lightsArray),w.sortObjects===!0&&C.sort(Ne,pt),yn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,yn&&Me.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&Q.beginShadows();let G=_.state.shadowsArray;if(ae.render(G,b,U),Mt===!0&&Q.endShadows(),(V&&I.hasRenderPass())===!1){let Se=C.opaque,ue=C.transmissive;if(_.setupLights(),U.isArrayCamera){let ye=U.cameras;if(ue.length>0)for(let Ce=0,Ue=ye.length;Ce<Ue;Ce++){let Ke=ye[Ce];Yc(Se,ue,b,Ke)}yn&&Me.render(b);for(let Ce=0,Ue=ye.length;Ce<Ue;Ce++){let Ke=ye[Ce];qc(C,b,Ke,Ke.viewport)}}else ue.length>0&&Yc(Se,ue,b,U),yn&&Me.render(b),qc(C,b,U)}X!==null&&B===0&&(Be.updateMultisampleRenderTarget(X),Be.updateRenderTargetMipmap(X)),V&&I.end(w),b.isScene===!0&&b.onAfterRender(w,b,U),pe.resetDefaultState(),W=-1,J=null,v.pop(),v.length>0?(_=v[v.length-1],Be.setTextureUnits(_.state.textureUnits),Mt===!0&&Q.setGlobalState(w.clippingPlanes,_.state.camera)):_=null,d.pop(),d.length>0?C=d[d.length-1]:C=null,L!==null&&L.renderEnd()};function el(b,U,Y,V){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)_.pushLight(b),b.castShadow&&_.pushShadow(b);else if(b.isSprite){let Se=U.isArrayCamera?kt:We;if(!b.frustumCulled||b.intersectsFrustum(Se)){V&&Vt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(mt);let ue=te.update(b),ye=b.material;ye.visible&&C.push(b,ue,ye,Y,Vt.z,null,U)}}else if(b.isMesh||b.isLine||b.isPoints){let Se=U.isArrayCamera?kt:We;if(!b.frustumCulled||b.intersectsFrustum(Se)){let ue=te.update(b),ye=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Vt.copy(b.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Vt.copy(ue.boundingSphere.center)),Vt.applyMatrix4(b.matrixWorld).applyMatrix4(mt)),Array.isArray(ye)){let Ce=ue.groups;for(let Ue=0,Ke=Ce.length;Ue<Ke;Ue++){let Te=Ce[Ue],Ye=ye[Te.materialIndex];Ye&&Ye.visible&&C.push(b,ue,Ye,Y,Vt.z,Te,U)}}else ye.visible&&C.push(b,ue,ye,Y,Vt.z,null,U)}}}let he=b.children;for(let Se=0,ue=he.length;Se<ue;Se++)el(he[Se],U,Y,V)}function qc(b,U,Y,V){let{opaque:G,transmissive:he,transparent:Se}=b;_.setupLightsView(Y),Mt===!0&&Q.setGlobalState(w.clippingPlanes,Y),V&&le.viewport(me.copy(V)),G.length>0&&Br(G,U,Y),he.length>0&&Br(he,U,Y),Se.length>0&&Br(Se,U,Y),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Yc(b,U,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[V.id]===void 0){let Te=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[V.id]=new Lt(1,1,{generateMipmaps:!0,type:Te?Wt:pn,minFilter:Gn,samples:Math.max(4,xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}let he=_.state.transmissionRenderTarget[V.id],Se=V.viewport||me;he.setSize(Se.z*w.transmissionResolutionScale,Se.w*w.transmissionResolutionScale);let ue=w.getRenderTarget(),ye=w.getActiveCubeFace(),Ce=w.getActiveMipmapLevel();w.setRenderTarget(he),w.getClearColor($),de=w.getClearAlpha(),de<1&&w.setClearColor(16777215,.5),w.clear(),yn&&Me.render(Y);let Ue=w.toneMapping;w.toneMapping=En;let Ke=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),_.setupLightsView(V),Mt===!0&&Q.setGlobalState(w.clippingPlanes,V),Br(b,Y,V),Be.updateMultisampleRenderTarget(he),Be.updateRenderTargetMipmap(he),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Ye=0,St=U.length;Ye<St;Ye++){let ct=U[Ye],{object:ot,geometry:qt,material:be,group:sn}=ct;if(be.side===jt&&ot.layers.test(V.layers)){let nt=be.side;be.side=Ht,be.needsUpdate=!0,Zc(ot,Y,V,qt,be,sn),be.side=nt,be.needsUpdate=!0,Te=!0}}Te===!0&&(Be.updateMultisampleRenderTarget(he),Be.updateRenderTargetMipmap(he))}w.setRenderTarget(ue,ye,Ce),w.setClearColor($,de),Ke!==void 0&&(V.viewport=Ke),w.toneMapping=Ue}function Br(b,U,Y){let V=U.isScene===!0?U.overrideMaterial:null;for(let G=0,he=b.length;G<he;G++){let Se=b[G],{object:ue,geometry:ye,group:Ce}=Se,Ue=Se.material;Ue.allowOverride===!0&&V!==null&&(Ue=V),ue.layers.test(Y.layers)&&Zc(ue,U,Y,ye,Ue,Ce)}}function Zc(b,U,Y,V,G,he){L!==null&&G.isNodeMaterial&&L.setObject(b,G),b.onBeforeRender(w,U,Y,V,G,he),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),G.onBeforeRender(w,U,Y,V,b,he),G.transparent===!0&&G.side===jt&&G.forceSinglePass===!1?(G.side=Ht,G.needsUpdate=!0,w.renderBufferDirect(Y,U,V,G,b,he),G.side=Vn,G.needsUpdate=!0,w.renderBufferDirect(Y,U,V,G,b,he),G.side=jt):w.renderBufferDirect(Y,U,V,G,b,he),b.onAfterRender(w,U,Y,V,G,he)}function Jc(b){let U=0;for(let Y of b)Y.texture!==null&&U++;return U}function Js(b,U,Y){U.isScene!==!0&&(U=cn);let V=Pe.get(b),G=_.state.lights,he=_.state.shadowsArray,Se=G.state.version,ue=ee.getParameters(b,G.state,he,U,Y,_.state.lightProbeGridArray),ye=ee.getProgramCacheKey(ue),Ce=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let Ue=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;V.envMap=R.get(b.envMap||V.environment,Ue),V.envMapRotation=V.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Ce===void 0&&(b.addEventListener("dispose",Ge),Ce=new Map,V.programs=Ce,V.programVariants=new Map);let Ke=Ce.get(ye);if(Ke!==void 0){if(V.currentProgram===Ke&&V.lightsStateVersion===Se)return Kc(b,ue),Ke}else ue.uniforms=ee.getUniforms(b),L!==null&&b.isNodeMaterial&&L.build(b,Y,ue),b.onBeforeCompile(ue,w),Ke=ee.acquireProgram(ue,ye),Ce.set(ye,Ke),V.uniforms=ue.uniforms;let Te=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Te.clippingPlanes=Q.uniform),Kc(b,ue),V.needsLights=Id(b),V.lightsStateVersion=Se,V.needsLights&&(Te.ambientLightColor.value=G.state.ambient,Te.sunLights.value=G.state.sun,Te.sunLightShadows.value=G.state.sunShadow,Te.directionalLights.value=G.state.directional,Te.directionalLightShadows.value=G.state.directionalShadow,Te.spotLights.value=G.state.spot,Te.spotLightShadows.value=G.state.spotShadow,Te.rectAreaLights.value=G.state.rectArea,Te.ltc_1.value=G.state.rectAreaLTC1,Te.ltc_2.value=G.state.rectAreaLTC2,Te.pointLights.value=G.state.point,Te.pointLightShadows.value=G.state.pointShadow,Te.hemisphereLights.value=G.state.hemi,Te.sunShadowMatrix.value=G.state.sunShadowMatrix,Te.sunShadowCascade.value=G.state.sunShadowCascade,Te.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Te.spotLightMatrix.value=G.state.spotLightMatrix,Te.spotLightMap.value=G.state.spotLightMap,Te.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Jc(_.state.lightProbeGridArray),V.currentProgram=Ke,V.uniformsList=null,Ke}function Ed(b,U,Y,V,G){let he=Pe.get(b),Se=he.currentProgram.id+","+V+","+G,ue=he.programVariants.get(Se);return ue===void 0?(ue=Js(b,U,Y),he.programVariants.set(Se,ue)):(he.currentProgram=ue,he.uniformsList=null,he.outputColorSpace=V,he.toneMapping=G),ue}function $c(b){if(b.uniformsList===null){let U=b.currentProgram.getUniforms();b.uniformsList=Us.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function Kc(b,U){let Y=Pe.get(b);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function Cd(b,U,Y,V,G){U.isScene!==!0&&(U=cn),Be.resetTextureUnits();let he=U.fog,Se=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,ue=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:je.workingColorSpace,ye=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ce=R.get(V.envMap||Se,ye),Ue=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ke=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Te=!!Y.morphAttributes.position,Ye=!!Y.morphAttributes.normal,St=!!Y.morphAttributes.color,ct=En;V.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(ct=w.toneMapping);let ot=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,qt=ot!==void 0?ot.length:0,be=Pe.get(V),sn=_.state.lights;if(Mt===!0&&(vn===!0||b!==J)){let ut=b===J&&V.id===W;Q.setState(V,b,ut)}let nt=!1,Wi=!1;V.version===be.__version?be.needsLights&&be.lightsStateVersion!==sn.state.version||G.isBatchedMesh&&be.batching===!1||!G.isBatchedMesh&&be.batching===!0||G.isBatchedMesh&&be.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&be.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&be.instancing===!1||!G.isInstancedMesh&&be.instancing===!0||G.isSkinnedMesh&&be.skinning===!1||!G.isSkinnedMesh&&be.skinning===!0||G.isInstancedMesh&&be.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&be.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&be.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&be.instancingMorph===!1&&G.morphTexture!==null||be.envMap!==Ce||V.fog===!0&&be.fog!==he||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Q.numPlanes||be.numIntersection!==Q.numIntersection)||be.vertexAlphas!==Ue||be.vertexTangents!==Ke||be.morphTargets!==Te||be.morphNormals!==Ye||be.morphColors!==St||be.morphTargetsCount!==qt||be.numLightProbeGrids!==Jc(_.state.lightProbeGridArray)?nt=!0:(be.outputColorSpace!==ue||be.toneMapping!==ct)&&(Wi=!0):(nt=!0,be.__version=V.version);let Yt=be.currentProgram;(nt===!0||Wi===!0)&&(Yt=Wi===!0?Ed(V,U,G,ue,ct):Js(V,U,G),L&&V.isNodeMaterial&&L.onUpdateProgram(V,Yt,be));let zr=!1,Mi=!1,Xi=!1,et=Yt.getUniforms(),Ot=be.uniforms;if(le.useProgram(Yt.program)&&(zr=!0,Mi=!0,Xi=!0),V.id!==W&&(W=V.id,Mi=!0),zr||J!==b){le.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),et.setValue(O,"projectionMatrix",b.projectionMatrix),et.setValue(O,"viewMatrix",b.matrixWorldInverse);let Pt=et.map.cameraPosition;Pt!==void 0&&Pt.setValue(O,Pn.setFromMatrixPosition(b.matrixWorld)),xt.logarithmicDepthBuffer&&et.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&et.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),J!==b&&(J=b,Mi=!0,Xi=!0)}if(be.needsLights&&(sn.state.sunShadowMap.length>0&&et.setValue(O,"sunShadowMap",sn.state.sunShadowMap,Be),sn.state.directionalShadowMap.length>0&&et.setValue(O,"directionalShadowMap",sn.state.directionalShadowMap,Be),sn.state.spotShadowMap.length>0&&et.setValue(O,"spotShadowMap",sn.state.spotShadowMap,Be),sn.state.pointShadowMap.length>0&&et.setValue(O,"pointShadowMap",sn.state.pointShadowMap,Be)),G.isSkinnedMesh){et.setOptional(O,G,"bindMatrix"),et.setOptional(O,G,"bindMatrixInverse");let ut=G.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),et.setValue(O,"boneTexture",ut.boneTexture,Be))}G.isBatchedMesh&&(et.setOptional(O,G,"batchingTexture"),et.setValue(O,"batchingTexture",G._matricesTexture,Be),et.setOptional(O,G,"batchingIdTexture"),et.setValue(O,"batchingIdTexture",G._indirectTexture,Be),et.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&et.setValue(O,"batchingColorTexture",G._colorsTexture,Be));let Dn=Y.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&N.update(G,Y,Yt),(Mi||be.receiveShadow!==G.receiveShadow)&&(be.receiveShadow=G.receiveShadow,et.setValue(O,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Ot.envMapIntensity.value=U.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=lx()),Mi){if(et.setValue(O,"toneMappingExposure",w.toneMappingExposure),be.needsLights&&Rd(Ot,Xi),he&&V.fog===!0&&re.refreshFogUniforms(Ot,he),re.refreshMaterialUniforms(Ot,V,oe,Ae,_.state.transmissionRenderTarget[b.id]),be.needsLights&&be.numLightProbeGrids>0){let ut=T,Pt=0;for(let Xn of _.state.lightProbeGridArray)Xn.texture!==null&&(ut.textures[Pt]=Xn.texture,ut.min[Pt]=Xn.boundingBox.min,ut.max[Pt]=Xn.boundingBox.max,ut.resolution[Pt]=Xn.resolution,ut.intensity[Pt]=Xn.intensity,Pt++);for(let Xn in ut)ut[Xn].length=Pt;Ot.probesSH.value=ut.textures,Ot.probesMin.value=ut.min,Ot.probesMax.value=ut.max,Ot.probesResolution.value=ut.resolution,Ot.probesIntensity.value=ut.intensity}Us.upload(O,$c(be),Ot,Be)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Us.upload(O,$c(be),Ot,Be),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&et.setValue(O,"center",G.center),et.setValue(O,"modelViewMatrix",G.modelViewMatrix),et.setValue(O,"normalMatrix",G.normalMatrix),et.setValue(O,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let ut=V.uniformsGroups;for(let Pt=0,Xn=ut.length;Pt<Xn;Pt++){let Qc=ut[Pt];ge.update(Qc,Yt),ge.bind(Qc,Yt)}}return Yt}function Rd(b,U){b.ambientLightColor.needsUpdate=U,b.sunLights.needsUpdate=U,b.sunLightShadows.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function Id(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(b,U,Y){let V=Pe.get(b);V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Pe.get(b.texture).__webglTexture=U,Pe.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,U){let Y=Pe.get(b);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,Y=0){X=b,H=U,B=Y;let V=null,G=!1,he=!1;if(b){let ue=Pe.get(b);if(ue.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(O.FRAMEBUFFER,ue.__webglFramebuffer),me.copy(b.viewport),fe.copy(b.scissor),Fe=b.scissorTest,le.viewport(me),le.scissor(fe),le.setScissorTest(Fe),W=-1;return}else if(ue.__webglFramebuffer===void 0)Be.setupRenderTarget(b);else if(ue.__hasExternalTextures)Be.rebindTextures(b,Pe.get(b.texture).__webglTexture,Pe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ue=b.depthTexture;if(ue.__boundDepthTexture!==Ue){if(Ue!==null&&Pe.has(Ue)&&(b.width!==Ue.image.width||b.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(b)}}let ye=b.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(he=!0);let Ce=Pe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ce[U])?V=Ce[U][Y]:V=Ce[U],G=!0):b.samples>0&&Be.useMultisampledRTT(b)===!1?V=Pe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ce)?V=Ce[Y]:V=Ce,me.copy(b.viewport),fe.copy(b.scissor),Fe=b.scissorTest}else me.copy(Ee).multiplyScalar(oe).round(),fe.copy(Qe).multiplyScalar(oe).round(),Fe=at;if(Y!==0&&(V=P),le.bindFramebuffer(O.FRAMEBUFFER,V)&&le.drawBuffers(b,V),le.viewport(me),le.scissor(fe),le.setScissorTest(Fe),G){let ue=Pe.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+U,ue.__webglTexture,Y)}else if(he){let ue=U;for(let ye=0;ye<b.textures.length;ye++){let Ce=Pe.get(b.textures[ye]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+ye,Ce.__webglTexture,Y,ue)}}else if(b!==null&&Y!==0){let ue=Pe.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,Y)}W=-1};function jc(b){let U=Pe.get(b);return(U.__readFormat!==b.format||U.__readType!==b.type)&&(U.__readFormat=b.format,U.__readType=b.type,U.__formatReadable=xt.textureFormatReadable(b.format),U.__typeReadable=xt.textureTypeReadable(b.type)),U}this.readRenderTargetPixels=function(b,U,Y,V,G,he,Se,ue=0){if(!(b&&b.isWebGLRenderTarget)){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se]),Array.isArray(ye)&&(ye=ye[0]),ye){let Ce=le.getBoundFramebuffer(O.READ_FRAMEBUFFER);le.bindFramebuffer(O.READ_FRAMEBUFFER,ye);try{let Ue=b.textures[ue],Ke=Ue.format,Te=Ue.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);let Ye=jc(Ue);if(Ye.__formatReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-V&&Y>=0&&Y<=b.height-G&&O.readPixels(U,Y,V,G,se.convert(Ke),se.convert(Te),he)}finally{le.bindFramebuffer(O.READ_FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(b,U,Y,V,G,he,Se,ue=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Pe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Se!==void 0&&(ye=ye[Se]),Array.isArray(ye)&&(ye=ye[0]),ye)if(U>=0&&U<=b.width-V&&Y>=0&&Y<=b.height-G){let Ce=le.getBoundFramebuffer(O.READ_FRAMEBUFFER);le.bindFramebuffer(O.READ_FRAMEBUFFER,ye);let Ue=b.textures[ue],Ke=Ue.format,Te=Ue.type;b.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ue);let Ye=jc(Ue);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,St),O.bufferData(O.PIXEL_PACK_BUFFER,he.byteLength,O.STREAM_READ),O.readPixels(U,Y,V,G,se.convert(Ke),se.convert(Te),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(O.READ_FRAMEBUFFER,Ce);let ct=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await hu(O,ct,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,St),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,he),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(St),O.deleteSync(ct),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,U=null,Y=0){let V=Math.pow(2,-Y),G=Math.floor(b.image.width*V),he=Math.floor(b.image.height*V),Se=U!==null?U.x:0,ue=U!==null?U.y:0;Be.setTexture2D(b,0),le.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,Se,ue,G,he),le.unbindTexture()},this.copyTextureToTexture=function(b,U,Y=null,V=null,G=0,he=0){let Se,ue,ye,Ce,Ue,Ke,Te,Ye,St,ct=b.isCompressedTexture?b.mipmaps[he]:b.image;if(Y!==null)Se=Y.max.x-Y.min.x,ue=Y.max.y-Y.min.y,ye=Y.isBox3?Y.max.z-Y.min.z:1,Ce=Y.min.x,Ue=Y.min.y,Ke=Y.isBox3?Y.min.z:0;else{let et=Math.pow(2,-G);Se=Math.floor(b.width*et),ue=Math.floor(b.height*et),b.isDataArrayTexture?ye=ct.depth:b.isData3DTexture?ye=Math.floor(ct.depth*et):ye=1,Ce=0,Ue=0,Ke=0}V!==null?(Te=V.x,Ye=V.y,St=V.z):(Te=0,Ye=0,St=0);let ot=se.convert(U.format),qt=se.convert(U.type),be;U.isData3DTexture?(Be.setTexture3D(U,0),be=O.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Be.setTexture2DArray(U,0),be=O.TEXTURE_2D_ARRAY):(Be.setTexture2D(U,0),be=O.TEXTURE_2D),le.activeTexture(O.TEXTURE0),le.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,U.flipY),le.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),le.pixelStorei(O.UNPACK_ALIGNMENT,U.unpackAlignment);let sn=le.getParameter(O.UNPACK_ROW_LENGTH),nt=le.getParameter(O.UNPACK_IMAGE_HEIGHT),Wi=le.getParameter(O.UNPACK_SKIP_PIXELS),Yt=le.getParameter(O.UNPACK_SKIP_ROWS),zr=le.getParameter(O.UNPACK_SKIP_IMAGES);le.pixelStorei(O.UNPACK_ROW_LENGTH,ct.width),le.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ct.height),le.pixelStorei(O.UNPACK_SKIP_PIXELS,Ce),le.pixelStorei(O.UNPACK_SKIP_ROWS,Ue),le.pixelStorei(O.UNPACK_SKIP_IMAGES,Ke);let Mi=b.isDataArrayTexture||b.isData3DTexture,Xi=U.isDataArrayTexture||U.isData3DTexture;if(b.isDepthTexture){let et=Pe.get(b),Ot=Pe.get(U),Dn=Pe.get(et.__renderTarget),ut=Pe.get(Ot.__renderTarget);le.bindFramebuffer(O.READ_FRAMEBUFFER,Dn.__webglFramebuffer),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let Pt=0;Pt<ye;Pt++)Mi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.get(b).__webglTexture,G,Ke+Pt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.get(U).__webglTexture,he,St+Pt)),O.blitFramebuffer(Ce,Ue,Ce+Se,Ue+ue,Te,Ye,Te+Se,Ye+ue,O.DEPTH_BUFFER_BIT,O.NEAREST);le.bindFramebuffer(O.READ_FRAMEBUFFER,null),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||b.isRenderTargetTexture||Pe.has(b)){let et=Pe.get(b),Ot=Pe.get(U);le.bindFramebuffer(O.READ_FRAMEBUFFER,D),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,F);for(let Dn=0;Dn<ye;Dn++)Mi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,et.__webglTexture,G,Ke+Dn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,et.__webglTexture,G),Xi?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.__webglTexture,he,St+Dn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ot.__webglTexture,he),G!==0?O.blitFramebuffer(Ce,Ue,Ce+Se,Ue+ue,Te,Ye,Te+Se,Ye+ue,O.COLOR_BUFFER_BIT,O.NEAREST):Xi?O.copyTexSubImage3D(be,he,Te,Ye,St+Dn,Ce,Ue,Se,ue):O.copyTexSubImage2D(be,he,Te,Ye,Ce,Ue,Se,ue);le.bindFramebuffer(O.READ_FRAMEBUFFER,null),le.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Xi?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(be,he,Te,Ye,St,Se,ue,ye,ot,qt,ct.data):U.isCompressedArrayTexture?O.compressedTexSubImage3D(be,he,Te,Ye,St,ct.width,ct.height,ye,ot,ct.data):O.texSubImage3D(be,he,Te,Ye,St,Se,ue,ye,ot,qt,ct):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,he,Te,Ye,Se,ue,ot,qt,ct.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,he,Te,Ye,ct.width,ct.height,ot,ct.data):O.texSubImage2D(O.TEXTURE_2D,he,Te,Ye,Se,ue,ot,qt,ct);le.pixelStorei(O.UNPACK_ROW_LENGTH,sn),le.pixelStorei(O.UNPACK_IMAGE_HEIGHT,nt),le.pixelStorei(O.UNPACK_SKIP_PIXELS,Wi),le.pixelStorei(O.UNPACK_SKIP_ROWS,Yt),le.pixelStorei(O.UNPACK_SKIP_IMAGES,zr),he===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&O.generateMipmap(be),le.unbindTexture()},this.initRenderTarget=function(b){Pe.get(b).__webglFramebuffer===void 0&&Be.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Be.setTextureCube(b,0):b.isData3DTexture?Be.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Be.setTexture2DArray(b,0):Be.setTexture2D(b,0),le.unbindTexture()},this.resetState=function(){H=0,B=0,X=null,le.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}};var Ac=(i,e,t)=>new z(i,e,t),$e={t:{value:0},camP:{value:Ac(0,0,0)},mir:{value:0},res:{value:new Ve(1,1)},ref:{value:null},refOn:{value:0},fogC:{value:new ze(.012,.014,.022)},fogK:{value:.006},dP:{value:Array.from({length:6},()=>Ac(0,-99,0))},dC:{value:Array.from({length:6},()=>Ac(0,0,0))},lmR:{value:8},tarj:{value:0},exc:{value:0}};async function Ec(i){let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);if(!("DecompressionStream"in self))throw Error("navegador antiguo");return await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var Ju="uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/900.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+1.5);}return s;}",$u="uniform vec3 fogC;uniform float fogK;vec3 nie(vec3 c,float d){return mix(c,fogC,1.-exp(-d*fogK));}";function Cc(i){let e=new DataView(i),t=e.getUint32(0,!0);return{J:JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),b:4+t,buf:i}}var cx=vr.fromHalfFloat;function Ku(i,e,t,n){let s=i.J[e],r=s.n,a=new Dt,o=(d,v)=>new d(i.buf.slice(i.b+v[0],i.b+v[0]+v[1]*d.BYTES_PER_ELEMENT)),l=o(Int16Array,s.p),h=o(Uint16Array,s.uv),u=o(Uint16Array,s.lm),m=o(Int8Array,s.nr),p=o(Uint8Array,s.col),x=o(Uint8Array,s.em),f=new Int16Array(r*16),y=new Float32Array(r*8),g=new Uint16Array(r*8),c=new Int8Array(r*16),M=new Uint8Array(r*16),A=new Float32Array(r*12),T=new Uint32Array(r*6);for(let d=0;d<r;d++){let v=Math.pow(2,x[3*r+d]-128)/255;for(let I=0;I<4;I++){let w=d*4+I;for(let E=0;E<3;E++)f[w*4+E]=l[E*r*4+w],c[w*4+E]=m[E*r+d],M[w*4+E]=p[E*r+d],A[w*3+E]=x[E*r+d]*v;for(let E=0;E<2;E++)y[w*2+E]=cx(h[E*r*4+w]),g[w*2+E]=u[E*r*4+w]}T.set([d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3],d*6)}a.setAttribute("position",new Xe(f,4)),a.setAttribute("normal",new Xe(c,4,!0)),a.setAttribute("uv",new Xe(y,2)),a.setAttribute("uvl",new Xe(g,2,!0)),a.setAttribute("col",new Xe(M,4,!0)),a.setAttribute("emi",new Xe(A,3)),a.setIndex(new Xe(T,1));let C=[];s.g.forEach(([d,v,I],w)=>{a.addGroup(v*6,I*6,w),C.push(hx(d,e,t,n))});let _=new it(a,C);return _.position.set(...s.c),_.scale.setScalar(s.s),_.frustumCulled=!1,_.updateMatrixWorld(),_.matrixAutoUpdate=!1,_}function hx(i,e,t,n){let s=(i==="asfalto"||i==="acera")&&(e==="A"||e==="B"),r={coche:.9,cristal:1.3,ventanas:.7,bajos:.45,liso:.12}[i]||0,a={coche:"liso",cristal:"liso"}[i]||i,o=["ladrillo","acera","asfalto","hormigon","revoco"].includes(i);return new lt({name:i,glslVersion:Ct,uniforms:{...$e,tC:{value:t[a]},tN:{value:o?t[a+"_n"]:null},tE:{value:t[a+"_e"]||t[a]},tL:{value:t["L"+e]},tR:{value:t.hormigon},env:{value:n},bri:{value:r}},defines:{...s?{SUELO:1}:{},...i==="asfalto"?{ASF:1}:{},...r&&e!=="D"?{BRI:1}:{},...o?{NM:1}:{},...["ventanas","bajos"].includes(i)?{EMT:1}:{},...i==="rotulos"?{ROT:1}:{},...i==="mosaico"?{MOS:1}:{},...i==="cesped"?{CES:1}:{},...e==="D"?{EST:1}:{},...e==="C"?{TUN:1}:{}},vertexShader:"in vec2 uvl;in vec3 col,emi;out vec2 u,ul;out vec3 vc,ve,wp,wn;void main(){u=uv;ul=uvl;vc=col*1.4167;ve=emi;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;wn=normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec2 u,ul;in vec3 vc,ve,wp,wn;out vec4 o;uniform sampler2D tC,tN,tE,tL,tR,ref;uniform samplerCube env;uniform vec3 camP;uniform vec2 res;uniform float mir,refOn,bri,lmR,t;${Ju}${$u}
  void main(){
   #ifdef SUELO
   if(mir>.5) discard;
   #endif
   if(mir>.5&&wp.y<.0) discard;
   vec3 V=camP-wp;float d=length(V);V/=d;vec3 N=normalize(wn);vec3 a=texture(tC,u).rgb;
   #ifdef MOS
   a*=1.15;
   #endif
   a*=vc;vec3 l=texture(tL,ul).rgb;l=l*l*lmR;
   #ifdef TUN
   l=mix(vec3(dot(l,vec3(.33))),l,.0)*2.4;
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
   vec2 g=wp.xz-vec2(0.,-234.5);float fr=step(.5,fract(g.y/10.5+.25));a=texture(tC,g*.35).rgb*mix(.78,1.12,fr);a*=mix(.9,1.08,texture(tR,g*.03).r*2.);
   float w=.07+d*.0009;vec2 A=abs(g);float ln=0.;
   #define LI(x) (1.-smoothstep(w*.8,w*1.5,abs(x)))
   bool en=A.x<34.1&&A.y<52.6;if(en){ln=max(LI(A.x-34.),LI(A.y-52.5));ln=max(ln,LI(g.y));ln=max(ln,LI(length(g)-9.15));ln=max(ln,1.-smoothstep(.12,.2,length(g)));
    if(A.y>36.){if(A.x<20.2)ln=max(ln,LI(A.y-36.));if(A.y>35.9)ln=max(ln,LI(A.x-20.16));}
    if(A.y>47.){if(A.x<9.2)ln=max(ln,LI(A.y-47.));ln=max(ln,LI(A.x-9.16));}
    float r=length(vec2(A.x,A.y-41.5));if(A.y<36.)ln=max(ln,LI(r-9.15));ln=max(ln,1.-smoothstep(.12,.2,r));}
   a=mix(vec3(dot(a,vec3(.3,.6,.1))),a,.62)*vec3(1.12,.92,1.);c=mix(a,vec3(.75),ln*.88)*l*1.1;
   #else
   vec3 L=l*(1.+.5*dot(N2-N,vec3(.3,.7,.4)))+dyn(wp,N2);c=a*L;
   #endif
   vec3 e=ve;
   #ifdef EMT
   vec3 x=texture(tE,u).rgb;e*=x*x;
   #endif
   #ifdef ROT
   e*=texture(tE,u).rgb;
   #endif
   c+=e;
   #ifdef BRI
   if(mir<.5){vec3 R=reflect(-V,N);float F=.05+.95*pow(1.-max(dot(N,V),0.),5.);c+=textureLod(env,vec3(R.x,R.y,R.z),1.).rgb*F*bri;}
   #endif
   #ifdef SUELO
   float ch=smoothstep(.50,.62,texture(tR,wp.xz*.055).r*1.9-.12);
   #ifndef ASF
   ch*=.55;
   #endif
   float rr=mix(ro*.75,.03,ch);float F=.03+.97*pow(1.-max(V.y,0.),4.2);vec2 s=gl_FragCoord.xy/res;s.y=1.-s.y;s+=mix(b,vec2(0.),ch*.93)*vec2(.05,.09);
   float lo=rr*4.6;vec3 r=vec3(0.);float an=.012+rr*.11;for(int i=-2;i<=2;i++)r+=textureLod(ref,s+vec2(0.,float(i)*an*.5),lo).rgb*(i==0?.28:.18);
   c=c*mix(.8,.42,ch)+r*F*mix(.95,1.5,ch)*refOn;
   #endif
   o=vec4(nie(c,d),1.);
  }`})}var ux=21,Zu=32;function ju(i,e){let t=["hombre","mayor","mujer","chico"],n=ux*3,s=6*Zu*4,r=new Float32Array(n*s*4),a=(M,A)=>new M(i.buf.slice(i.b+A[0],i.b+A[0]+A[1]*M.BYTES_PER_ELEMENT));t.forEach((M,A)=>r.set(a(Float32Array,i.J[M].b),A*6*Zu*n*4));let o=new Ri(r,n,s,mn,an);o.needsUpdate=!0;let l=M=>new lt({glslVersion:Ct,uniforms:{...$e,tb:{value:o},alt:{value:0},imp:{value:0}},defines:{NW:M?2:4},vertexShader:`
   in float mt;in vec4 jo,we;in vec4 iP,iA,iC1,iC2,iL,iK;uniform sampler2D tb;out vec3 n,wp,rp;flat out float m;flat out vec4 c1,c2,vk;out vec4 vl;
   vec4 F(float j,int r,float f){return texelFetch(tb,ivec2(int(j)*3+r,int(f)),0);}
   void main(){float f=fract(iA.z)*32.;float f0=floor(f),f1=mod(f0+1.,32.),k=f-f0;float b=iA.x*192.+iA.y*32.;vec4 p=vec4(position,1.);vec3 nn=normal;if(mt>3.5&&mt<4.5){vec2 fc=vec2(position.x>0.?.15:-.15,.07);p.xyz+=normal*vec3(.008,.006,.010);nn=normalize(normal*.45+normalize(vec3(position.x-fc.x,.05,(position.z-fc.y)*.4)));}if(mt>.5&&mt<1.5)p.xyz+=normal*.006;vec3 q=vec3(0.),g=vec3(0.);float W=0.;
    for(int i=0;i<NW;i++){float w=we[i];if(w<.01)continue;W+=w;vec4 r0=mix(F(jo[i],0,b+f0),F(jo[i],0,b+f1),k),r1=mix(F(jo[i],1,b+f0),F(jo[i],1,b+f1),k),r2=mix(F(jo[i],2,b+f0),F(jo[i],2,b+f1),k);q+=w*vec3(dot(r0,p),dot(r1,p),dot(r2,p));g+=w*vec3(dot(r0.xyz,nn),dot(r1.xyz,nn),dot(r2.xyz,nn));}
    q/=W;q*=iA.w;float c=cos(iP.w),s=sin(iP.w);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);wp=R*q+iP.xyz;n=R*normalize(g);rp=position;m=mt;c1=iC1;c2=iC2;vl=iL;vk=iK;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`precision highp float;in vec3 n,wp,rp;flat in float m;flat in vec4 c1,c2,vk;in vec4 vl;out vec4 o;uniform vec3 camP;uniform float mir,imp;${Ju}${$u}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
   void main(){vec3 N=normalize(n),V=normalize(camP-wp);if(imp>.5)V=vec3(0.,0.,1.);if(dot(N,V)<0.)N=normalize(N-1.2*dot(N,V)*V);int M=int(m+.5);vec3 a;float sp=.0;float H=c2.w;vec3 r=rp;if(H<1.4){r=vec3(r.x,H-(H-r.y),r.z)/1.23;r.y=H-(H-rp.y)/1.23;}bool pel=false;if(M==0&&r.y>.855*H){float zz=r.z/H,yy=r.y/H,j=(h(floor(vec2(r.x*700.,r.y*260.)))-.5)*.006;float hl=zz>.03?mix(.944,.972,smoothstep(.03,.088,zz)):mix(.872,.944,smoothstep(-.012,.03,zz));if(yy>hl+j){pel=true;M=1;}}float te=.92+.16*h(floor(r.xy*260.));
    if(M==0){a=mix(vec3(.62,.38,.27),vec3(.44,.25,.16),vk.x);float y=r.y/H;if(r.z>.0&&y>.86){float x=abs(r.x)/H;vec2 e=(vec2(x,y)-vec2(.0185,.9335))/vec2(.0088,.0034);float oj=1.-smoothstep(.75,1.15,length(e));float ir=1.-smoothstep(.34,.5,length((vec2(x,y)-vec2(.0185,.9335))/vec2(.0075)));a*=1.-.28*(1.-smoothstep(.7,2.6,length(e*vec2(.8,.6))));a=mix(a,mix(vec3(.62),vec3(.03,.02,.015),ir),oj);float ce=(1.-smoothstep(.0011,.0024,abs(y-.9425+.09*(x-.018)*sign(x-.018))))*smoothstep(.007,.010,x)*(1.-smoothstep(.028,.031,x));a=mix(a,vec3(.07,.045,.03),ce*.8);float bo=(1.-smoothstep(.0012,.0032,abs(y-.8975)))*(1.-smoothstep(.010,.0145,x));a=mix(a,vec3(.40,.13,.11),bo*.75);if(vk.y>.5){float ba=smoothstep(.915,.892,y);a=mix(a,vec3(.10,.07,.05),ba*.72*step(.3,h(floor(r.xy*900.))+.35));}}sp=.25;}
    else if(M==1){a=mix(vec3(.035,.022,.015),vec3(.34,.33,.31),vk.z)*(.7+.6*h(vec2(floor(atan(r.x,r.z)*46.),1.)));sp=.35;}
    else if(M==2){a=c1.rgb*te;float y=r.y/H;if(vk.w<.5){if(r.z>0.&&abs(r.x)<.005)a*=.35;a*=.90+.1*sin(y*300.)*step(.5,c1.w);}else{if(abs(r.x)>.0&&abs(y-.70)<.012)a=mix(vec3(.75,.03,.06),a,step(.6,c1.r-c1.g));}a*=.85+.3*h(floor(r.xy*40.))*.3;sp=.12;}
    else if(M==3)a=c2.rgb*te;else if(M==4){a=mix(vec3(.035),vec3(.42),step(.62,vk.x*2.+c1.w*.3));a=mix(a,vec3(.38),step(rp.y,.018));sp=.10;}
    else{float s=step(.5,fract((r.y+r.x*.3)*9.));a=mix(vec3(.70,.02,.05),vec3(.86,.84,.80),s)*(.8+.3*h(floor(r.xy*330.)));}
    vec3 ld=normalize(vl.xyz+vec3(0.,.0001,0.));float I=vl.w;vec3 lc=mix(vec3(1.,.72,.45),vec3(.92,.97,1.),step(9.,I));if(I>9.)I-=10.;
    float df=max(dot(N,ld)*.75+.25,0.);vec3 c=a*(lc*I*df*df*1.5+lc*I*.12*(N.y*.4+.8)+vec3(.018,.022,.036))+a*dyn(wp,N);
    vec3 HH=normalize(ld+V);c+=lc*I*sp*pow(max(dot(N,HH),0.),22.)*.35;c+=a*lc*I*pow(1.-max(dot(N,V),0.),3.)*.5;
    float ao=smoothstep(-.1,.5,rp.y);c*=mix(.55,1.,ao);
    if(imp>.5){c=a*(.55+.55*max(dot(N,normalize(vec3(.2,.8,.6))),0.));o=vec4(c,1.);return;}
    o=vec4(nie(c,length(camP-wp)),1.);}`}),h=[l(0),l(1)],u=[46,170],m=[],p=new Bt;t.forEach((M,A)=>[0,1].forEach(T=>{let C=i.J[M].lod[T],_=new fn,d=a(Int16Array,C.p),v=a(Int8Array,C.n),I=a(Uint16Array,C.i),w=a(Uint8Array,C.m),E=a(Uint8Array,C.j),L=a(Uint8Array,C.w),P=d.length/3,D=new Float32Array(d.length),F=new Float32Array(d.length);for(let X=0;X<d.length;X++)D[X]=d[X]/1e4,F[X]=v[X]/127;_.setAttribute("position",new Xe(D,3)),_.setAttribute("normal",new Xe(F,3)),_.setAttribute("mt",new Xe(Float32Array.from(w),1)),_.setAttribute("jo",new Xe(Float32Array.from(E),4)),_.setAttribute("we",new Xe(L,4,!0)),_.setIndex(new Xe(I,1));let H={};for(let X of["iP","iA","iC1","iC2","iL","iK"])H[X]=new zt(new Float32Array(u[T]*4),4),H[X].setUsage(Ns),_.setAttribute(X,H[X]);_.instanceCount=0;let B=new it(_,h[T]);B.frustumCulled=!1,p.add(B),m.push({M:B,g:_,at:H,n:0,mx:u[T],k:A,L:T})}));let x=new fn;x.setAttribute("position",new Xe(new Float32Array([-1,0,1,1,0,1,1,0,-1,-1,0,-1]),3)),x.setIndex([0,1,2,0,2,3]);let f=new zt(new Float32Array(960),4);x.setAttribute("iP",f),x.instanceCount=0;let y=new it(x,new lt({glslVersion:Ct,uniforms:{mir:$e.mir},transparent:!0,depthWrite:!1,vertexShader:"in vec4 iP;out vec2 q;void main(){q=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(iP.xyz+vec3(position.x*.48,.02,position.z*.48),1.);}",fragmentShader:"precision mediump float;in vec2 q;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;float r=length(q);o=vec4(0.,0.,0.,.62*pow(max(1.-r,0.),1.3));}"}));y.frustumCulled=!1,y.renderOrder=2,p.add(y);let g=t.map(M=>i.J[M].h);function c(M,A,T,C=75,_=13){for(let v of m)v.n=0;let d=0;for(let v of M){if(v.ocu)continue;let I=v.x-A.x,w=v.z-A.z,E=Math.hypot(I,w);if(E>C&&!v.jug||E<.35||E>3&&I*T.x+w*T.z<-.15*E)continue;let L=m[v.k*2+(E<_?0:1)];if(L.n>=L.mx&&(L=m[v.k*2+1]),L.n>=L.mx)continue;let P=L.n++*4,D=L.at;D.iP.array.set([v.x,v.y,v.z,v.r],P),D.iA.array.set([v.k,v.a,v.f,v.e],P),D.iC1.array.set(v.c1,P),D.iC2.array.set([v.c2[0],v.c2[1],v.c2[2],g[v.k]],P),D.iK.array.set(v.v,P),D.iL.array.set(v.l||(v.l=e(v.x,v.y,v.z)),P),d<240&&E<40&&f.array.set([v.x,v.y,v.z,0],d++*4)}for(let v of m)if(v.g.instanceCount=v.n,v.M.visible=v.n>0,v.n)for(let I in v.at)v.at[I].clearUpdateRanges(),v.at[I].addUpdateRange(0,v.n*4),v.at[I].needsUpdate=!0;x.instanceCount=d,y.visible=d>0,f.needsUpdate=!0}return{grupo:p,pinta:c,lotes:m,mats:h,alturas:g}}function Qu(i){let e={type:Wt,magFilter:yt,minFilter:yt,depthBuffer:!1},t,n=[],s=null,r=new Ui(-1,1,1,-1,0,1),a=new it(new kn(2,2));a.frustumCulled=!1;let o=new Ai;o.add(a);let l="out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",h=(f,y,g)=>new lt({glslVersion:Ct,uniforms:y,vertexShader:l,fragmentShader:"precision highp float;in vec2 v;out vec4 o;"+f,depthTest:!1,depthWrite:!1,...g}),u=h("uniform sampler2D t;uniform vec2 px;uniform float um;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=min(texture(t,v+q*px).rgb,vec3(40.));}c*=.25;if(um>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(um*.5,um*2.,m);}o=vec4(c,1.);}",{t:{value:null},px:{value:new Ve},um:{value:0}}),m=h("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture(t,v).rgb*4.;for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=texture(t,v+q*px).rgb*2.;c+=texture(t,v+(i<2?vec2(q.x,0.):vec2(0.,q.x))*px*2.).rgb;}o=vec4(c/16.,1.);}",{t:{value:null},px:{value:new Ve}},{blending:ts,transparent:!0}),p=h(`uniform sampler2D t,b;uniform vec2 res;uniform float s,vi,ne,fl,dof;
   vec3 agx(vec3 c){c=max(c,0.);const mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);const mat3 I=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);const mat3 R=mat3(vec3(.6274,.0691,.0164),vec3(.3293,.9195,.0880),vec3(.0433,.0113,.8956));const mat3 Q=mat3(vec3(1.6605,-.1246,-.0182),vec3(-.5876,1.1329,-.1006),vec3(-.0728,-.0083,1.1187));c=A*(R*c);c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.28));c=mix(vec3(l),c,1.28);c=I*c;c=pow(max(vec3(0.),c),vec3(2.2));return clamp(Q*c,0.,1.);}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   void main(){vec2 d=v-.5;float r=dot(d,d);vec2 ca=d*r*.010;vec3 c=vec3(texture(t,v+ca).r,texture(t,v).g,texture(t,v-ca).b);vec3 g=texture(b,v).rgb;if(dof>0.){c=mix(c,g*1.6,dof);}c+=g*.10;c*=1.-vi*smoothstep(.10,.62,r);c=agx(c*EXPO);float l=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(0.),ne);c=mix(c,vec3(1.),fl);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*res+fract(s)*91.)-.5)*.035;o=vec4(c,1.);}`.replace("c=agx(c*EXPO)","c=agx(c*ex)").replace("uniform float s,","uniform float ex,s,"),{t:{value:null},b:{value:null},ex:{value:1},s:{value:0},res:{value:new Ve},vi:{value:.75},ne:{value:1},fl:{value:0},dof:{value:0}}),x=(f,y)=>{a.material=f,i.setRenderTarget(y),i.render(o,r)};return{fi:p.uniforms,tam(f,y,g){t&&t.dispose(),n.forEach(A=>A.dispose()),t=new Lt(f,y,{...e,depthBuffer:!0,samples:g}),n=[];let c=f,M=y;for(let A=0;A<5;A++)c=Math.max(2,c>>1),M=Math.max(2,M>>1),n.push(new Lt(c,M,e));p.uniforms.res.value.set(f,y)},get S(){return t},fin(f,y=null){let g=i.autoClear;i.autoClear=!1;let c=t;n.forEach((M,A)=>{u.uniforms.t.value=c.texture,u.uniforms.px.value.set(.5/c.width,.5/c.height),u.uniforms.um.value=A?0:f,x(u,M),c=M});for(let M=n.length-1;M>0;M--)m.uniforms.t.value=n[M].texture,m.uniforms.px.value.set(1/n[M].width,1/n[M].height),x(m,n[M-1]);p.uniforms.t.value=t.texture,p.uniforms.b.value=n[0].texture,x(p,y),i.autoClear=g}}}function ed(){let i=window.CYCAudio,e,t,n,s,r,a=!1,o={},l={},h=()=>{};function u(){if(a||(i.enter(),!i.wake()))return;e=i.ac,t=e.createGain(),t.gain.value=.9,t.connect(i.out),a=!0;let _=e.sampleRate;s=e.createBuffer(1,_*4,_);{let L=s.getChannelData(0);for(let P=0;P<L.length;P++)L[P]=Math.random()*2-1}let d=22050,v=d*7;r=e.createBuffer(2,v,d);for(let L=0;L<2;L++){let P=r.getChannelData(L);for(let D=0;D<9;D++){let F=95+Math.random()*130,H=.25+Math.random()*.6,B=Math.random()*d|0;for(;B<v;){let X=(.07+Math.random()*.16)*d|0,W=300+Math.random()*500,J=900+Math.random()*1300,me=F*(.88+Math.random()*.3),fe=0,Fe=0,$=0,de=0,ve=0,Ae=.965,oe=.955,Ne=2*Ae*Math.cos(6.283*W/d),pt=2*oe*Math.cos(6.283*J/d);for(let Ee=0;Ee<X&&B+Ee<v;Ee++){ve+=me/d;let Qe=0;ve>=1&&(ve-=1,Qe=1),Qe+=(Math.random()-.5)*.03;let at=Qe+Ne*fe-Ae*Ae*Fe;Fe=fe,fe=at;let We=at*.5+pt*$-oe*oe*de;de=$,$=We,P[B+Ee]+=We*H*.016*Math.sin(Math.PI*Ee/X)}B+=X+(Math.random()<.14?Math.random()*.9*d:Math.random()*.04*d)|0}}}let I=e.createBuffer(2,_*2.4,_);for(let L=0;L<2;L++){let P=I.getChannelData(L);for(let D=0;D<P.length;D++)P[D]=(Math.random()*2-1)*Math.pow(1-D/P.length,3.2)}n=e.createConvolver(),n.buffer=I;let w=e.createGain();w.gain.value=.55,n.connect(w),w.connect(t);let E=(L,P,D,F,H,B)=>{let X=e.createBufferSource(),W=e.createBiquadFilter(),J=e.createGain();X.buffer=P,X.loop=!0,X.playbackRate.value=D,W.type=F,W.frequency.value=H,W.Q.value=B,J.gain.value=0,X.connect(W),W.connect(J),J.connect(t),X.start(0,Math.random()*3),o[L]={g:J,fl:W}};E("calle",s,.5,"lowpass",240,.3),E("gente",r,1,"highshelf",3e3,0),E("bar",r,1.13,"peaking",1500,1),E("masa",r,.72,"lowpass",900,.4),E("mar",s,1,"bandpass",620,.45),E("siseo",s,1,"highpass",3800,.5),E("motor",s,.22,"lowpass",130,3)}let m=(_,d,v=.5)=>{a&&o[_]&&o[_].g.gain.setTargetAtTime(d,e.currentTime,v)},p=(_,d,v,I,w)=>{_.gain.setValueAtTime(1e-4,d),_.gain.exponentialRampToValueAtTime(I,d+v),_.gain.exponentialRampToValueAtTime(1e-4,d+v+w)};function x(_,d,v,I,w,E,L=.004,P=0){if(!a)return;let D=e.createBufferSource(),F=e.createBiquadFilter(),H=e.createGain();D.buffer=s,F.type=v,F.frequency.value=I,F.Q.value=w,p(H,_,L,E,d),D.connect(F),F.connect(H),H.connect(t),P&&H.connect(n),D.start(_,Math.random()*3,L+d+.05)}function f(_,d,v,I,w,E="sine",L=0,P=.004){if(!a)return;let D=e.createOscillator(),F=e.createGain();D.type=E,D.frequency.setValueAtTime(d,_),D.frequency.exponentialRampToValueAtTime(v,_+I),p(F,_,P,w,I),D.connect(F),F.connect(t),L&&F.connect(n),D.start(_),D.stop(_+P+I+.05)}function y(_,d,v,I,w=700,E=9){if(!a)return;let L=e.createGain(),P=e.createBiquadFilter(),D=e.createBiquadFilter(),F=e.createGain();P.type=D.type="bandpass",P.frequency.value=w,P.Q.value=2.4,D.frequency.value=w*1.75,D.Q.value=4,F.gain.value=.5,L.gain.setValueAtTime(1e-4,_),L.gain.linearRampToValueAtTime(I,_+.09),L.gain.setValueAtTime(I,_+v*.72),L.gain.linearRampToValueAtTime(1e-4,_+v),P.connect(L),D.connect(F),F.connect(L),L.connect(t),L.connect(n);for(let H=0;H<E;H++){let B=e.createOscillator();B.type="sawtooth";let X=(H%3===2?.5:1)*(1+(Math.random()-.5)*.035),W=Math.random()*.07;B.frequency.setValueAtTime(d*X*.94,_+W),B.frequency.linearRampToValueAtTime(d*X,_+W+.08);let J=e.createGain();J.gain.value=.16,B.connect(J),J.connect(P),J.connect(D),B.start(_+W),B.stop(_+v+.1)}}let g=[[0,1],[0,.5],[3,.5],[5,1],[3,1],[7,1.5],[5,.5],[3,2],[0,1],[0,.5],[3,.5],[5,1],[7,1],[8,1.5],[7,.5],[5,2]],c=0,M=0,A=0,T=0,C=0;return{ini:u,niv:m,get on(){return a},t(){return a?e.currentTime:0},paso(_=.05,d=0){if(!a)return;let v=e.currentTime;x(v,.07,"lowpass",d?520:380,.8,_*2.2,.003,d?1:0),x(v+.02,.05,"bandpass",d?1500:2900,.9,_*(d?.5:.8))},pita(){if(!a)return;let _=e.currentTime+.05;for(let[d,v]of[[0,1.1]])for(let I=0;I<v*30;I++)f(_+d+I/30,2850+I%2*170,2800+I%2*170,.045,.12,"triangle",1)},tin(){if(!a)return;let _=e.currentTime;[2350,3710,5230].forEach((d,v)=>f(_+v*.004,d,d*.998,.7-v*.12,.07/(v+1),"sine",1)),x(_,.03,"highpass",4e3,.7,.1)},bip(){if(!a)return;let _=e.currentTime;f(_,1560,1560,.1,.12,"square"),f(_+.14,2090,2090,.16,.12,"square"),x(_+.45,.09,"lowpass",420,2,.5,.003,1),x(_+.62,.13,"lowpass",260,2,.5,.003,1)},trago(){if(!a)return;let _=e.currentTime;for(let d=0;d<3;d++)f(_+d*.42,210,130,.13,.1,"sine")},bengala(){a&&x(e.currentTime,.7,"highpass",2500,.7,.16,.02,1)},claxon(){if(!a)return;let _=e.currentTime;for(let[d,v]of[[0,.22],[.3,.22],[.6,.7]])for(let I of[311,392])f(_+d,I,I,v,.045,"sawtooth",1,.02)},rugido(_=.5,d=4){if(!a)return;let v=e.currentTime;x(v,d*.8,"bandpass",760,.5,_,.5,1),x(v,d*.7,"bandpass",1500,.7,_*.45,.7,1);for(let I=0;I<6;I++)y(v+I*.05,190+I*47+Math.random()*30,d*.7,_*.05,820,4)},corazon(){if(!a)return;let _=e.currentTime;f(_,62,38,.16,.6),f(_+.24,54,34,.18,.42)},canto(_,d){T=_,C=d},late(){if(!a)return;let _=e.currentTime,d=.46;if(!T){c=0;return}for(c<_-.5&&(c=_+.1,M=0,A=0);c<_+.6;){let[v,I]=g[M];T>1&&y(c,196*Math.pow(2,v/12),I*d*.97,C*.075,M%4===3?560:760);for(let w=0;w<I*2;w++){let E=c+w*d/2;if((A+w)%2===0)f(E,88,46,.26,C*.75,"sine",1),x(E,.05,"lowpass",900,.7,C*.25);else if((A+w)%4===3)for(let L=0;L<5;L++)x(E+Math.random()*.02,.03,"bandpass",1500+Math.random()*600,1.4,C*.1,.002,1)}A+=I*2,c+=I*d,M=(M+1)%g.length}},calla(_=1.5){a&&t.gain.setTargetAtTime(0,e.currentTime,_/3)},abre(){a&&t.gain.setTargetAtTime(.9,e.currentTime,.2)}}}var ni=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n},ti=(i,e=1)=>{let t=new dr(i);return e&&(t.colorSpace=Gt),t.anisotropy=8,t},Rc="uniform vec3 fogC;uniform float fogK;",Ic="uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/900.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+1.5);}return s;}";function as(i){return new lt({glslVersion:Ct,side:i.dos?jt:Vn,uniforms:{...$e,tC:{value:i.map||dx()},tE:{value:i.emi||fx()},c:{value:new ze(...i.c||[1,1,1])},l1:{value:new z(...i.l||[.3,1,.5]).normalize()},li:{value:new ze(...i.li||[.5,.4,.3])},am:{value:new ze(...i.am||[.1,.09,.09])},env:{value:i.env||null},bri:{value:i.bri||0}},defines:{...i.env?{ENV:1}:{}},vertexShader:"out vec2 u;out vec3 n,w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`precision highp float;in vec2 u;in vec3 n,w;out vec4 o;uniform sampler2D tC,tE;uniform vec3 c,l1,li,am,camP;uniform float bri;uniform samplerCube env;${Ic}${Rc}void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 V=camP-w;float d=length(V);V/=d;vec4 t=texture(tC,u);vec3 a=t.rgb*c;float k=max(dot(N,l1)*.7+.3,0.);vec3 q=a*(am+li*k*k+dyn(w,N))+texture(tE,u).rgb;float F=.05+.95*pow(1.-max(dot(N,V),0.),5.);
  #ifdef ENV
  q+=textureLod(env,reflect(-V,N),1.).rgb*F*bri;
  #else
  q+=li*bri*pow(max(dot(normalize(l1+V),N),0.),40.);
  #endif
  o=vec4(mix(q,fogC,1.-exp(-d*fogK)),1.);}`})}var td,nd,dx=()=>td||(td=ti(ni(2,2,i=>{i.fillStyle="#fff",i.fillRect(0,0,2,2)}))),fx=()=>nd||(nd=ti(ni(2,2,i=>{i.fillStyle="#000",i.fillRect(0,0,2,2)})));function Pc(i,e){let t=new fn;t.setAttribute("position",new Xe(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=new zt(new Float32Array(i*4),4),s=new zt(new Float32Array(i*4),4);n.setUsage(Ns),s.setUsage(Ns),t.setAttribute("iP",n),t.setAttribute("iC",s),t.instanceCount=0;let r=e==="humo",a=new lt({glslVersion:Ct,uniforms:{...$e,tR:{value:r?px():null}},transparent:!0,depthWrite:!1,blending:r?Oi:ts,vertexShader:`in vec4 iP,iC;out vec2 q;out vec4 c;out float d,s;uniform float t;void main(){q=position.xy;c=iC;vec4 v=viewMatrix*vec4(iP.xyz,1.);d=-v.z;s=iP.x*3.7+iP.w;vec2 e=position.xy;${r?"float a=fract(iC.a*17.3)*6.28+t*.05;e=mat2(cos(a),sin(a),-sin(a),cos(a))*e;":""}v.xy+=e*iP.w;v.z+=${r?"0.":"min(.35,d*.02)"};gl_Position=projectionMatrix*v;}`,fragmentShader:r?"precision highp float;in vec2 q;in vec4 c;in float d,s;out vec4 o;uniform sampler2D tR;void main(){float n=texture(tR,q*.5+.5).r;float a=n*c.a*smoothstep(.6,3.5,d);if(a<.004)discard;o=vec4(c.rgb*(.55+.8*n),a);}":"precision highp float;in vec2 q;in vec4 c;in float d,s;out vec4 o;void main(){float r=length(q);if(r>1.)discard;float g=pow(1.-r,3.)*.16+exp(-r*r*70.)*1.3;o=vec4(c.rgb*g*c.a*exp(-d*.008),1.);}"}),o=new it(t,a);o.frustumCulled=!1,o.renderOrder=r?5:6;let l=0;return{M:o,limpia(){l=0},pon(h,u,m,p,x,f,y,g){l>=i||(n.array.set([h,u,m,p],l*4),s.array.set([x,f,y,g],l*4),l++)},sube(){t.instanceCount=l,o.visible=l>0,n.needsUpdate=s.needsUpdate=!0}}}function px(){let e=new Float32Array(16384),t=1,n=0;for(let a=0;a<5;a++){let o=3<<a,l=Array.from({length:(o+1)*(o+1)},Math.random);for(let h=0;h<128;h++)for(let u=0;u<128;u++){let m=u/128*o,p=h/128*o,x=m|0,f=p|0,y=m-x,g=p-f;y=y*y*(3-2*y),g=g*g*(3-2*g);let c=(M,A)=>l[A*(o+1)+M];e[h*128+u]+=t*((c(x,f)*(1-y)+c(x+1,f)*y)*(1-g)+(c(x,f+1)*(1-y)+c(x+1,f+1)*y)*g)}n+=t,t*=.55}let s=new Uint8Array(16384*4);for(let a=0;a<128;a++)for(let o=0;o<128;o++){let l=Math.hypot(o/128*2-1,a/128*2-1),h=Math.max(0,1-l);s[(a*128+o)*4]=255*Math.min(1,Math.max(0,(e[a*128+o]/n-.28)*2.1)*Math.min(1,h*1.7)*Math.min(1,h*1.7)),s[(a*128+o)*4+3]=255}let r=new Ri(s,128,128);return r.magFilter=r.minFilter=yt,r.needsUpdate=!0,r}function id(i,e,t){let s=new fn,r=[],a=[],o=[],l=[],h=5,u=()=>(h=h*16807%2147483647)/2147483647;for(let f=0;f<17;f++){let y=u()*6.28,g=Math.acos(1-1.9*u())-.05,c=.62*Math.cbrt(u()*.8+.2),M=new z(Math.sin(g)*Math.cos(y)*c,Math.cos(g)*c*.8,Math.sin(g)*Math.sin(y)*c),A=new An().setFromEuler(new Kn(u()*2-1,u()*6.28,u()*6.28)),T=.72+u()*.25;[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([C,_],d)=>{let v=new z(C*T,_*T,0).applyQuaternion(A).add(M);r.push(v.x,v.y,v.z),a.push(M.x,M.y,M.z),o.push(C*.5+.5,_*.5+.5)}),l.push(f*4,f*4+1,f*4+2,f*4,f*4+2,f*4+3)}s.setAttribute("position",new Xe(new Float32Array(r),3)),s.setAttribute("ce",new Xe(new Float32Array(a),3)),s.setAttribute("uv",new Xe(new Float32Array(o),2)),s.setIndex(l);let m=new Float32Array(i.length*4),p=new Float32Array(i.length*4);i.forEach((f,y)=>{m.set([f[0],f[1]+3.05*f[3],f[2],f[3]],y*4),p.set(t(f[0],f[1]+3,f[2]),y*4)}),s.setAttribute("iP",new zt(m,4)),s.setAttribute("iL",new zt(p,4)),s.instanceCount=i.length;let x=new it(s,new lt({glslVersion:Ct,side:jt,uniforms:{...$e,tC:{value:e}},vertexShader:"in vec3 ce;in vec4 iP,iL;out vec2 u;out vec3 w,n;out vec4 l;uniform float t;void main(){u=uv;l=iL;float a=iP.x*3.+iP.z;mat2 R=mat2(cos(a),sin(a),-sin(a),cos(a));vec3 p=position*iP.w*1.12;p.xz=R*p.xz;p.x+=sin(t*1.3+a+p.y*3.)*.02;n=normalize(ce+position*.7+vec3(0.,.1,0.));n.xz=R*n.xz;w=p+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec2 u;in vec3 w,n;in vec4 l;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${Ic}${Rc}void main(){vec4 t=texture(tC,u);if(t.a<.45)discard;vec3 N=normalize(n);float k=max(dot(N,normalize(l.xyz))*.6+.4,0.);vec3 c=t.rgb*(vec3(1.,.74,.46)*l.w*k*k*1.5+vec3(.02,.025,.035)+dyn(w,N));float d=length(camP-w);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}));return x.frustumCulled=!1,x}function sd(i,e,t){let n=(E,L)=>{for(let P=1;P<E.length;P++)if(L<=E[P][0]){let[D,F]=E[P-1],[H,B]=E[P],X=(L-D)/(H-D);return X=X*X*(3-2*X)*.35+X*.65,F+(B-F)*X}return E[E.length-1][1]},s=[[-2.1,.56],[-2.05,.8],[-1.95,.96],[-1.72,1.16],[-1.4,1.36],[-.9,1.45],[-.2,1.47],[.2,1.41],[.6,1.2],[1,.98],[1.5,.9],[1.9,.79],[2.05,.68],[2.1,.52]],r=[[-2.1,.6],[-2,.76],[-1.7,.84],[0,.87],[1.4,.855],[1.85,.78],[2.03,.66],[2.1,.54]],a=[[-2.1,.42],[-2,.28],[-1.5,.2],[1.5,.2],[2,.27],[2.1,.4]],o=56,l=30,h=[],u=[];for(let E=0;E<=o;E++){let L=E/o,P=-2.1*Math.cos(L*Math.PI)*.35+(L*2-1)*2.1*.65,D=n(s,P),F=n(r,P),H=n(a,P),B=Math.min(.9,D-.07),X=[[0,H],[F*.8,H],[F*.95,H+.05],[F*.995,(H+B)*.5],[F,B-.1],[F*.965,B],[F*.965-(D-B)*.3,B+(D-B)*.62],[F*.965-(D-B)*.42-.06,D-.03],[F*.4,D-.004],[0,D]],W=[0];for(let J=1;J<X.length;J++)W.push(W[J-1]+Math.hypot(X[J][0]-X[J-1][0],X[J][1]-X[J-1][1]));for(let J=0;J<=l;J++){let me=J/l*W[W.length-1],fe=1;for(;fe<X.length-1&&W[fe]<me;)fe++;let Fe=(me-W[fe-1])/(W[fe]-W[fe-1]||1),$=ve=>X[Math.max(0,Math.min(X.length-1,ve))],de=ve=>{let Ae=$(fe-2)[ve],oe=$(fe-1)[ve],Ne=$(fe)[ve],pt=$(fe+1)[ve];return oe+(Ne-oe)*Fe+.18*Fe*(1-Fe)*((oe-Ae)*(1-Fe)-(pt-Ne)*Fe)};h.push(Math.max(0,de(0)),de(1),P)}}let m=h.length/3;for(let E=0;E<m;E++)h.push(-h[E*3],h[E*3+1],h[E*3+2]);for(let E=0;E<o;E++)for(let L=0;L<l;L++){let P=E*(l+1)+L,D=P+1,F=P+l+1,H=F+1;u.push(P,D,F,D,H,F,m+P,m+F,m+D,m+D,m+F,m+H)}let p=new Dt;p.setAttribute("position",new Xe(new Float32Array(h),3)),p.setIndex(u),p.computeVertexNormals();{let E=p.attributes.normal;for(let L=0;L<m;L++)h[L*3]<.004&&(E.setX(L,0),E.setX(m+L,0))}let x=[...h],f=[...p.attributes.normal.array],y=new Array(m*2).fill(0),g=[...u],c=(E,L,P)=>{E=E.clone().applyMatrix4(L);let D=x.length/3;x.push(...E.attributes.position.array),f.push(...E.attributes.normal.array);for(let F=0;F<E.attributes.position.count;F++)y.push(P);for(let F of E.index.array)g.push(D+F)},M=new fi(.315,.315,.2,26),A=new fi(.2,.215,.205,20),T=new tt().makeRotationZ(Math.PI/2),C=new Pi(1,10,8);for(let E of[-1.28,1.3])for(let L of[-.765,.765])c(M,new tt().makeTranslation(L,.315,E).multiply(T),1),c(A,new tt().makeTranslation(L*1.006,.315,E).multiply(T),2);for(let E of[-.93,.93])c(C,new tt().makeTranslation(E,.98,.72).multiply(new tt().makeScale(.09,.06,.05)),0);let _=new fn;_.setAttribute("position",new Xe(new Float32Array(x),3)),_.setAttribute("normal",new Xe(new Float32Array(f),3)),_.setAttribute("id",new Xe(new Float32Array(y),1)),_.setIndex(g);let d=new Float32Array(i.length*4),v=new Float32Array(i.length*4),I=new Float32Array(i.length*4);i.forEach((E,L)=>{d.set([E[0],0,E[1],E[2]],L*4),v.set([E[3],E[4],E[5],L],L*4),I.set(t(E[0],.2,E[1]),L*4)}),_.setAttribute("iP",new zt(d,4)),_.setAttribute("iC",new zt(v,4)),_.setAttribute("iL",new zt(I,4)),_.instanceCount=i.length;let w=new it(_,new lt({glslVersion:Ct,uniforms:{...$e,env:{value:e}},vertexShader:"in float id;in vec4 iP,iC,iL;out vec3 n,w,r;out vec4 l;flat out vec4 c;out float d;void main(){r=position;d=id;c=iC;l=iL;vec3 p=position*vec3(1.,1.+.05*sin(iC.a*2.3),1.+.04*sin(iC.a*1.7));p.y+=.06*max(0.,sin(iC.a*2.3))*step(.5,position.y);p.xz*=iP.w;n=normal;n.xz*=iP.w;w=p+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec3 n,w,r;in vec4 l;flat in vec4 c;in float d;out vec4 o;uniform vec3 camP;uniform samplerCube env;${Ic}${Rc}float B(float x,float w){return 1.-smoothstep(w*.5,w,abs(x));}void main(){vec3 N=normalize(n),V=camP-w;float D=length(V);V/=D;vec3 a=c.rgb*.8,e=vec3(0.);float F0=.045,gl=.9;float x=abs(r.x),y=r.y,z=r.z;
    if(d>1.5){a=vec3(.42);float q=atan(r.y-.315,r.z-(r.z>0.?1.30:-1.28));a*=step(.0,sin(q*5.+c.a))*.75+.25;gl=.35;}else if(d>.5){a=vec3(.018);gl=.06;}
    else{ float be=.93,lat=step(.35,abs(n.x)); float tz=(y-be); bool cr=y>be&&y<1.40&&((x>.45&&lat>.5&&z<.86-tz*1.45&&z>-1.72+tz*.75&&abs(z+.22)>.035&&abs(z+1.12+tz*.2)>.03)); bool pb=lat<.5&&x<.66-tz*.25&&((z>.24&&z<.98&&y>.985)||(z<-1.42&&y>1.0&&y<1.36)); if(cr||pb){a=vec3(.012,.014,.017);F0=.06;gl=1.25;}
     else{ float li=0.; if(lat>.5&&x>.6){li=max(B(z+.22,.009)*step(y,be)*step(.27,y),max(B(z-.80,.009)*step(y,be)*step(.27,y),B(z+1.12,.009)*step(y,be)*step(.62,y)));li=max(li,B(y-.27,.008)*step(abs(z+.2),1.0));if(abs(y-.80)<.014&&(abs(z-.02+.0)<.09||abs(z+.90)<.09)){a=vec3(.25);}if(abs(y-.52)<.022)a*=.5;} else if(y>.7&&z>1.0)li=B(x-.66,.008)*step(z,1.93); a*=1.-.85*li;
      if(z>1.80){if(y>.58&&y<.73&&x>.40){float q=length(vec2((x-.60)*2.,(y-.655)*5.));a=mix(vec3(.55,.57,.6),vec3(.9),step(q,.25));gl=1.4;}if(y<.56&&y>.36&&x<.42){a=vec3(.02)+.03*step(.5,fract(y*28.));}if(y<.50&&y>.40&&x<.24){a=vec3(.62)*(1.-.8*step(.62,fract(r.x*17.+.2))*step(.415,y)*step(y,.485));}}
      if(z<-1.88){if(y>.66&&y<.88&&x>.50){a=vec3(.30,.008,.01);e=vec3(.05,.001,.001);gl=1.3;}if(y<.64&&y>.54&&x<.25){a=vec3(.62)*(1.-.8*step(.62,fract(r.x*17.+.2))*step(.555,y)*step(y,.625));}if(y<.42)a=vec3(.03);}
      float ru=min(length(vec2(y-.315,z-1.30)),length(vec2(y-.315,z+1.28)));if(lat>.3&&ru<.365&&x>.5){a=vec3(.006);gl=.0;} if(y<.26)a=vec3(.02);} }
    float k=max(dot(N,normalize(l.xyz))*.8+.2,0.);vec3 q=a*(vec3(1.,.72,.45)*l.w*(k*k*1.1+.10)+vec3(.02,.024,.036)+dyn(w,N))+e;float F=F0+(1.-F0)*pow(1.-max(dot(N,V),0.),5.);q+=textureLod(env,reflect(-V,N),.6).rgb*F*gl*1.6;float sp=pow(max(dot(normalize(normalize(l.xyz)+V),N),0.),180.);q+=vec3(1.,.8,.55)*sp*l.w*gl*1.3;q*=mix(.35,1.,smoothstep(.05,.5,y));o=vec4(mix(q,fogC,1.-exp(-D*fogK)),1.);}`}));return w.frustumCulled=!1,w}function rd(i){let e=new Bt,t=(x,f=700)=>`${f} ${x}px "Barlow Condensed",sans-serif`,n=x=>ni(2048,560,(f,y,g)=>{if(f.fillStyle=x?"#000":"#eceae4",f.fillRect(0,0,y,g),x){for(let c=0;c<21;c++){let M=90+c*92+Math.random()*20,A=.34+Math.random()*.3,T=f.createRadialGradient(M,90,4,M,120,130);T.addColorStop(0,`rgba(255,226,190,${A*1.6})`),T.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=T,f.fillRect(46,50,y-92,g*.39)}f.fillStyle="#000";for(let c=0;c<17;c++){let M=110+c*112+Math.random()*16,A=150+Math.random()*12;f.beginPath(),f.ellipse(M,A,19,25,0,0,7),f.fill(),f.beginPath(),f.roundRect(M-40,A+24,80,140,30),f.fill()}}else{f.fillStyle="#b30c1c",f.beginPath(),f.moveTo(0,g*.62),f.bezierCurveTo(y*.3,g*.5,y*.6,g*.95,y,g*.58),f.lineTo(y,g),f.lineTo(0,g),f.fill(),f.fillStyle="#7e0812",f.beginPath(),f.moveTo(0,g*.8),f.bezierCurveTo(y*.3,g*.7,y*.6,g*1.05,y,g*.76),f.lineTo(y,g),f.lineTo(0,g),f.fill(),f.fillStyle="#fff",f.font="150px Jacquard",f.textAlign="center",f.fillText("Casta y coraje",y*.46,g*.8),f.fillStyle="#090a0d",f.beginPath(),f.roundRect(40,46,y-80,g*.4,26),f.fill(),f.fillStyle="#111",f.fillRect(0,g-26,y,26);for(let c=1;c<7;c++)f.fillStyle="#1b1c20",f.fillRect(40+c*(y-80)/7-4,46,8,g*.4)}}),s=x=>ni(512,640,(f,y,g)=>{if(f.fillStyle=x?"#000":"#e9e7e1",f.fillRect(0,0,y,g),x||(f.fillStyle="#08090c",f.beginPath(),f.roundRect(26,110,y-52,270,34),f.fill(),f.fillStyle="#b30c1c",f.fillRect(0,430,y,210),f.fillStyle="#0c0c0e",f.fillRect(26,26,y-52,70),f.fillStyle="#111",f.fillRect(0,600,y,40)),f.textAlign="center",f.fillStyle="#ffb43a",f.font=t(60),f.fillText("NERVI\xD3N",y/2,82),x)for(let c of[78,y-78])f.fillStyle="#fff",f.beginPath(),f.ellipse(c,500,40,26,0,0,7),f.fill()}),r=[1.1,.75,.5],a={env:i,bri:1.4,li:[.62,.5,.38],am:[.17,.15,.15],l:[.2,.7,1]},o=as({...a,map:ti(n()),emi:ti(n(1))}),l=as({...a,map:ti(s()),emi:ti(s(1))}),h=as({...a,c:[.85,.84,.82]});l.uniforms.li.value.setRGB(.45,.34,.24);let u=new it(new Ii(12,3.1,2.5),[l,l,h,h,o,o]);u.position.y=1.95,e.add(u);let m=as({c:[.03,.03,.03]}),p=as({c:[.6,.6,.62],bri:1});for(let x of[-4.1,3.2,4.3])for(let f of[-1.18,1.18]){let y=new it(new fi(.5,.5,.3,20),m);y.rotation.x=Math.PI/2,y.position.set(-x,.5,f),e.add(y);let g=new it(new fi(.27,.27,.32,16),p);g.rotation.x=Math.PI/2,g.position.copy(y.position),e.add(g)}return e}function Lc(i=[.6,.37,.26],e=[.62,.03,.06]){let t=new Bt,n=as({c:i,li:[.36,.26,.18],am:[.05,.04,.036],bri:.15}),s=as({c:e,li:[.28,.2,.15],am:[.04,.034,.034]}),r=(a,o,l,h=n)=>{let u=new z(...a),m=new z(...o),p=u.distanceTo(m),x=new it(new mr(l,p,6,12),h);return x.position.copy(u).add(m).multiplyScalar(.5),x.quaternion.setFromUnitVectors(new z(0,1,0),m.clone().sub(u).normalize()),t.add(x),x};for(let a=0;a<4;a++){let o=.012-a*.0185,l=.009-(a===3?.0015:0),h=.04+l,u=m=>[Math.sin(m)*h,o-.002*Math.sin(m),Math.cos(m)*h];r(u(1.35),u(.55),l),r(u(.55),u(-.25),l*.97),r(u(-.25),u(-.95),l*.92)}return r([.052,.02,-.012],[.052,-.03,-.016],.021),r([.046,.006,-.04],[.01,.026,-.05],.0115),r([.01,.026,-.05],[-.026,.03,-.044],.0104),r([.058,-.012,-.026],[.105,-.1,-.02],.027),r([.1,-.09,-.02],[.21,-.34,-0],.043,s),r([.092,-.074,-.021],[.105,-.1,-.02],.038,s),t}function ad(){let i=new Bt,e=(a,o,l,h)=>new it(new fi(o,a,l,32,1,h),null),t=(a,o,l,h)=>new lt({glslVersion:Ct,transparent:!0,depthWrite:o>.8,side:Vn,uniforms:{c:{value:new ze(...a)},a:{value:o},e:{value:l}},vertexShader:"out vec3 n,v,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);p=position;gl_Position=projectionMatrix*q;}",fragmentShader:"precision highp float;in vec3 n,v,p;out vec4 o;uniform vec3 c;uniform float a,e;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}void main(){float k=abs(dot(normalize(n),v));float f=pow(1.-k,2.5);vec3 r=reflect(-v,normalize(n));float s=smoothstep(.86,.97,sin(r.x*5.+1.2)*.5+.5)*.7;float g=step(.975,h(floor(vec2(atan(p.x,p.z)*26.,p.y*420.))))*.35*e;vec3 q=c*(.55+.6*k+p.y*2.)+g*c+vec3(.5,.43,.35)*(f*.55+s*.6);o=vec4(q,clamp(a+f*.6+s*.4,0.,1.));}"}),n=e(.026,.0325,.092),s=e(.0325,.0335,.018),r=e(.029,.036,.128,!0);return n.material=t([.62,.27,.02],.94,.6),s.material=t([.42,.4,.35],1,0),r.material=t([.1,.1,.11],.1,0),n.position.y=-.008,s.position.y=.046,r.position.y=.004,n.renderOrder=8,s.renderOrder=9,r.renderOrder=10,i.add(n,s,r),i}var Vo=[["Casta y coraje","#b50d1e","#f3efe6"],["Nervi\xF3n","#f3efe6","#b50d1e"],["Gol Norte","#17181c","#d9b25a"]];function od(i,e){let[t,n,s]=Vo[i];return ni(2048,300,(r,a,o)=>{r.fillStyle=n,r.fillRect(0,0,a,o);for(let u=0;u<2;u++)for(let m=0;m<6;m++){r.fillStyle=m%2?n:s;let p=u?a-(m+1)*46-10:10+m*46;r.fillRect(p,0,46,o)}if(r.fillStyle=s,r.fillRect(290,18,a-580,10),r.fillRect(290,o-28,a-580,10),r.textAlign="center",r.textBaseline="middle",r.font="212px Jacquard",r.fillText(t,a/2,o/2+4,a-1010),e)for(let u of[395,a-395])r.drawImage(e,u-e.width/e.height*115,o/2-115,e.width/e.height*230,230);let l=r.getImageData(0,0,a,o),h=l.data;for(let u=0;u<o;u++)for(let m=0;m<a;m++){let p=m%8-4,x=(u+Math.abs(p)*.9)%7,f=.74+.34*Math.sin(x/7*3.14159)*(1-Math.abs(Math.abs(p)-2)*.12)+(Math.random()-.5)*.09,y=(u*a+m)*4;h[y]*=f,h[y+1]*=f,h[y+2]*=f}r.putImageData(l,0,0)})}function ld(){let i=new kn(1.42,.21,70,10),e=new lt({glslVersion:Ct,side:jt,uniforms:{t:$e.t,m:{value:null},k:{value:0}},vertexShader:"out vec2 u;out float s;uniform float t,k;float f(vec2 p){return sin(p.x*7.+t*2.6)*.012+sin(p.x*13.-t*3.4+p.y*9.)*.006+sin(p.y*22.+p.x*5.+t*1.7)*.004;}void main(){u=uv;vec3 p=position;float c=1.-pow(abs(p.x)/.71,2.);p.y-=c*.045*(1.+.15*sin(t*2.2));p.z+=f(p.xy)*(1.+k);s=(f(p.xy+vec2(.012,0.))-f(p.xy-vec2(.012,0.)))*22.+(f(p.xy+vec2(0.,.012))-f(p.xy-vec2(0.,.012)))*16.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"precision highp float;in vec2 u;in float s;out vec4 o;uniform sampler2D m;void main(){vec3 c=texture(m,u).rgb;c*=.62+s*.9;c*=.8+.2*smoothstep(0.,.12,u.y);o=vec4(c*5.2,1.);}"});return new it(i,e)}var ht=i=>document.querySelector(i),yi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),rn=(i,e,t)=>(t=yi((t-i)/(e-i)),t*t*(3-2*t)),Bs=(i,e,t)=>i+(e-i)*t,Zo=77,rt=()=>(Zo=Zo*16807%2147483647)/2147483647,Ze=(i,e)=>i+(e-i)*rt(),Hs=i=>i[rt()*i.length|0],dM=new URLSearchParams(location.search),qe=ed(),tn=ht("#c"),Ft=new Bo({canvas:tn,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});Ft.outputColorSpace=Ki;Ft.toneMapping=En;Ft.autoClear=!0;var kc=matchMedia("(pointer:coarse)").matches,Xt=new Ai,wt=new $t(68,1,.05,420),ki=new $t;Xt.matrixWorldAutoUpdate=!0;var Or=Qu(Ft),Vc=new Lt(4,4,{type:Wt,generateMipmaps:!0,minFilter:Gn,magFilter:yt,depthBuffer:!0});$e.ref.value=Vc.texture;var xi=Math.min(devicePixelRatio||1,kc?1.6:1.5),Go=0,Ho=0;function Jo(){let i=innerWidth,e=innerHeight;Ft.setPixelRatio(xi),Ft.setSize(i,e,!1),Go=Math.round(i*xi),Ho=Math.round(e*xi),Or.tam(Go,Ho,xi<1.2?2:4),Vc.setSize(Math.max(2,Go*.5|0),Math.max(2,Ho*.5|0)),$e.res.value.set(Go,Ho),wt.aspect=i/e,wt.fov=i<e?70:56,wt.updateProjectionMatrix()}addEventListener("resize",Jo);var Oc,gd,In,_i={},xn,gn,ii,Wn,os,ln;var nn,si,Bc,Z={},Rn,zc={},Tt=[];var xd=["ladrillo","revoco","acera","asfalto","hormigon","liso","ventanas","bajos","mosaico","rotulos","naranjo","cesped"],_d=["ladrillo","acera","asfalto","hormigon","revoco"],vd=["ventanas","bajos"],cd=0,mx=xd.length+_d.length+vd.length+4+4,zs=()=>{cd++,ht("#carga i").style.transform=`scaleX(${cd/mx})`},Dc="?v=1";async function gx(){let i=new xr,e=(s,r,a)=>i.loadAsync("tx/"+r+".webp"+Dc).then(o=>{o.wrapS=o.wrapT=Ts,o.anisotropy=s[0]==="L"?1:8,a&&(o.colorSpace=Gt),/^L[A-D]$/.test(s)&&(o.generateMipmaps=!1,o.minFilter=yt,o.wrapS=o.wrapT=Tn),zc[s]=o,zs()}),t=Promise.all([["Jacquard","../../carne/jacquard24.woff2"]].map(([s,r])=>new FontFace(s,`url(${r})`).load().then(a=>document.fonts.add(a)).catch(()=>{}))).then(zs),n=new Promise(s=>{Rn=new Image,Rn.onload=()=>s(zs()),Rn.onerror=()=>{Rn=null,s(zs())},Rn.src="../../carne/escudo.png?v=3"});await Promise.all([...xd.map(s=>e(s,s,1)),..._d.map(s=>e(s+"_n",s+"_n",0)),...vd.map(s=>e(s+"_e",s+"_e",0)),...["A","B","C","D"].map(s=>e("L"+s,"L"+s,0)),t,n,Ec("mundo.gz"+Dc).then(s=>{Oc=Cc(s),In=Oc.J.ex,zs()}),Ec("gente.gz"+Dc).then(s=>{gd=Cc(s),zs()})])}function qo(i,e,t){if(e+=1.3,t<-166.6)return[.25,1,-.5,10+7.5*(.55+.45*yi((-150-t)/60))];if(t<-139.5){let u=1e9,m=0;for(let p of[-143,-155.5])Math.abs(t-p)<u&&(u=Math.abs(t-p),m=p);return[0,2.6-1.3,m-t,10+2.2/(1+u*u*.25)+.12]}if(t<-131.5)return[0,1,.2,12];let n=0,s=0,r=0,a=0,o=(u,m,p,x)=>{let f=u-i,y=m-e,g=p-t,c=f*f+y*y+g*g,M=Math.sqrt(c),A=x/(c+1);n+=f/M*A,s+=y/M*A,r+=g/M*A,a+=A};for(let u of In.farolas)Math.abs(u[2]-t)<30&&o(u[0],u[1],u[2],u[3]*.052*3.2/3.1);let[l,h]=In.bar;if(t<l+3&&t>l-h-3)for(let u=0;u<4;u++)o(9.2,2.6,l-2.5-u*4,5.5);for(let u of In.puestos)o(u[0],2.3,u[1]+.6,7);if(t<-112)for(let u=-3;u<4;u++)o(u*5,5.2,-129,16);return[n,s+.25,r,Math.min(8.5,a*.95+.1)]}var xx=()=>[rt()<.8?Ze(0,.45):Ze(.5,1),rt()<.35?1:0,0,0],Nc=[[.36,.016,.028],[.3,.014,.03],[.25,.012,.02],[.42,.41,.39],[.5,.49,.47],[.46,.45,.44],[.03,.032,.04],[.035,.05,.1],[.09,.09,.1],[.2,.15,.09],[.05,.09,.06]],hd=[[.035,.05,.1],[.05,.07,.13],[.03,.03,.035],[.22,.17,.11],[.1,.1,.11],[.02,.02,.025]];function Cn(i){let e=i.k??Hs([0,0,0,2,2,2,3,1]),t=rt(),n=t<.42?Nc[rt()*3|0]:t<.66?Nc[3+(rt()*3|0)]:Nc[6+(rt()*5|0)],s=xx();return s[2]=e===1?1:e!==3&&rt()<.12?.6:0,s[3]=rt()<.45?1:0,{k:e,a:0,f:rt(),e:e===3?Ze(.86,.98):Ze(.95,1.05),x:0,y:0,z:0,r:0,v:s,c1:[...n.map(r=>r*Ze(.8,1.15)),rt()],c2:hd[rt()*hd.length|0],vel:0,vf:1,...i}}var yd=(i,e)=>e>-78?Math.abs(i)>5?.14:0:e>-98?0:.14,ks=i=>Cn({a:rt()<.4?1:0,vel:Ze(.95,1.4),mv:1,...i});function _x(){for(let n=0;n<46;n++){let s=rt()<.5?-1:1,r=rt()<.55,a=r?s*Ze(1.7,2.9):s*Ze(6.6,7.7),o=Ze(-72,8);Tt.push(ks({x:a,z:o,x0:a,zo:"A",lim:[-74,12],r:Math.PI})),rt()<.45&&Tt.push(ks({x:a+Ze(.5,.62)*(a>0?1:-1)*(r?.9:-.9),z:o+Ze(-.2,.2),zo:"A",lim:[-74,12],vel:Tt[Tt.length-1].vel,r:Math.PI,k:Hs([2,3,0])}))}for(let n=0;n<5;n++)Tt.push(ks({x:Ze(6.4,7.4)*(n%2?1:-1),z:Ze(-60,0),zo:"A",lim:[-72,12],r:0,at:1}));In.mesas.forEach((n,s)=>{let r=s===6||s===7?4:3+(rt()*2|0),a=rt()*6;for(let o=0;o<r;o++){let l=a+o/r*6.28;s===7&&(l=[-2.7,-1.75,-.8,.35][o]);let h=Ze(.66,.78),u=n[0]+Math.sin(l)*h,m=n[2]+Math.cos(l)*h;Tt.push(Cn({x:u,z:m,y:0,r:l+Math.PI+Ze(-.3,.3),a:rt()<.6?3:2,vf:Ze(.5,.8),zo:"A",bar:1,am:s===7}))}});let[i]=In.bar;for(let n=0;n<8;n++)Tt.push(Cn({x:Ze(9.2,11.6),z:i-2-n*1.7,r:Math.PI/2+Ze(-.5,.5),a:Hs([2,3]),vf:Ze(.5,.8),zo:"A"}));for(let n=0;n<3;n++)Tt.push(Cn({x:13.2,z:i-5-n*3.2,r:-Math.PI/2,a:2,vf:.8,zo:"A",c1:[.72,.71,.69,0]}));for(let n=0;n<9;n++){let s=n%2?1:-1;Tt.push(Cn({x:s*7.5,z:-4-n*7.4,r:-s*Math.PI/2+Ze(-.6,.6),a:2,vf:.6,zo:"A"}))}for(let n=0;n<54;n++){let s=n%3>0,r=Ze(-24,24);if(Math.abs(r)<1.5&&!s)continue;let a=s?Ze(-99.6,-98.5):Ze(-77.6,-76.4);Tt.push(Cn({x:r,z:a,r:s?0:Math.PI,a:Hs([2,4,5,5]),vf:Ze(.8,1.15),zo:"B",fan:1,ben:n%6===1}))}for(let n=0;n<54;n++){let s=Ze(-26,26);Tt.push(ks({x:s,z:Ze(-131,-100),zo:"B",lim:[-130.5,-100],r:Math.PI,exp:1}))}for(let n=0;n<7;n++){let s=Ze(-20,20),r=Ze(-124,-112);for(let a=0;a<3+(rt()*2|0);a++){let o=a*1.7+rt();Tt.push(Cn({x:s+Math.sin(o)*.75,z:r+Math.cos(o)*.75,r:o+Math.PI,a:Hs([2,2,3,1]),vf:.6,zo:"B"}))}}In.puestos.forEach(([n,s],r)=>{Tt.push(Cn({x:n,z:s-.95,r:0,a:2,vf:.7,zo:"B",k:r?2:1,ven:1}));for(let a=0;a<3;a++)Tt.push(Cn({x:n+(r?1:-1)*(.3+a*.62),z:s+1.95+Ze(0,.2),r:Math.PI+Ze(-.3,.3),a:2,vf:.6,zo:"B"}))});for(let n of[-9,-3,9])for(let s=0;s<3;s++)Tt.push(ks({x:n+Ze(-.1,.1),z:-129-s*1.6,zo:"C",lim:[-139,-128],r:Math.PI,vel:.55}));for(let n=0;n<5;n++)Tt.push(ks({x:n%2?2:4.05,z:-141-n*4.3,zo:"C",lim:[-159,-140.4],r:Math.PI,k:[0,3,2,0,1][n]}));for(let n=0;n<=10;n++){let s=-175+n*.77+.3,r=1.2+n*.31;for(let a=-5.4;a<11.6;a+=.6)a>1.95&&a<4.1||Math.hypot(a-3,s+167.6)>8.6||rt()<.05||Tt.push(Cn({x:a+Ze(-.06,.06),z:s+Ze(-.05,.05),y:r,r:Math.PI+Ze(-.12,.12),a:Hs([2,2,4]),vf:Ze(.85,1.15),zo:"D",gr:1,ff:1}))}let e=(n,s,r,a)=>Tt.push(Cn({x:n,z:s,y:0,k:0,a:0,vel:0,c1:[...r,0],c2:a,zo:"D",jug:1,e:1.03,r:rt()*6,x0:n,z0:s,w:Ze(.3,.8),v:[rt()*.6,0,0,0]})),t=-234.5;[[0,49],[-22,33],[-8,37],[8,37],[22,33],[-13,20],[0,24],[13,20],[-20,3],[1.5,1.2],[20,4]].forEach(([n,s],r)=>{e(n,t-s,r?[.8,.79,.77]:[.75,.55,.05],r?[.72,.71,.69]:[.05,.05,.05]),e(-n*.92,t+s*.95+(s<2?7:0),r?[.03,.08,.3]:[.08,.45,.12],[.03,.04,.12])})}function vx(i=1){let s=[],r=(_,d,v,I,w,E,L,P)=>{let D=Math.hypot(v-_,I-d),F=D/.62|0;for(let H=0;H<F;H++){let B=(H+.5)/F;P(_+(v-_)*B+w*L,-234.5+d+(I-d)*B+E*L,Math.atan2(-w,-E),B,D)}},a=(_,d,v,I)=>{let w=(E,L,P,D,F)=>{rt()>.94*i||L>-176&&Math.abs(E-3)<9.2&&v===0||L>-167&&v===0&&Math.abs(E-3)<2.6||s.push([E+Ze(-.1,.1),d,L+Ze(-.08,.08),P,D,F,v,I])};r(34,-52.5,34,52.5,1,0,_,(E,L,P,D)=>w(E,L,P,0,D)),r(34,52.5,-34,52.5,0,1,_,(E,L,P,D)=>w(E,L,P,1,D)),r(-34,52.5,-34,-52.5,-1,0,_,(E,L,P,D)=>w(E,L,P,2,D)),r(-34,-52.5,34,-52.5,0,-1,_,(E,L,P,D)=>w(E,L,P,3,D)),[[34,52.5,0],[-34,52.5,1],[-34,-52.5,2],[34,-52.5,3]].forEach(([E,L,P])=>{let D=_*1.5708/.62|0;for(let F=0;F<D;F++){let H=(P+(F+.5)/D)*Math.PI/2;w(E+Math.cos(H)*_,-234.5+L+Math.sin(H)*_,Math.atan2(-Math.cos(H),-Math.sin(H)),4+P,F/D)}})};for(let _=0;_<22;_++)a(7.45+_*.78,1.25+(7.45+_*.78-7)*.4,0,_);for(let _=0;_<27;_++)a(23.6+_*.82,11.9+(.6+_*.82)*.7217,1,_);let o=s.length,l=new fn;l.setAttribute("position",new Xe(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)),l.setIndex([0,1,2,0,2,3]);let h=new Float32Array(o*4),u=new Float32Array(o*4),m=new Uint8Array(o*4),p=ni(170,27,(_,d,v)=>{_.fillStyle="#fff",_.fillRect(0,0,d,v),_.fillStyle="#c00",_.fillRect(0,0,d,2),_.fillRect(0,v-2,d,2),_.font='600 21px "Barlow Condensed",sans-serif',_.textAlign="center",_.textBaseline="middle",_.fillText("CASTA Y CORAJE",d/2,v/2+1.5,150)}).getContext("2d").getImageData(0,0,170,27).data;s.forEach((_,d)=>{h.set(_.slice(0,4),d*4),u.set([rt()*8|0,rt(),rt(),0],d*4);let v,[,,,,I,w,E,L]=_;if(I===3&&E){let P=yi(w*170|0,0,169),D=26-L;v=p[(D*170+P)*4+1]<120}else I>=4?v=E?(w*8|0)%2===0:L%6<3:I===3?v=(w*16|0)%2===0:v=(w*22+(E?.5:0)|0)%2===0;m.set(v?[178,8,22,255]:[232,228,220,255],d*4)});let x=new zt(h,4),f=new zt(u,4),y=new zt(m,4,!0);l.setAttribute("iP",x),l.setAttribute("iB",f),l.setAttribute("iC",y),l.instanceCount=o;let g="in vec4 iP,iB,iC;uniform float t,exc,tarj;uniform vec3 camP;",c="uniform vec3 fogC;uniform float fogK;",M=new lt({glslVersion:Ct,uniforms:{...$e,tC:{value:Z.tex}},vertexShader:g+"out vec2 u;out float d,l;void main(){vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w)));float s=t*(1.7+iB.y*.6)*3.14159+iB.z*6.28;float an=step(iB.z,exc*.8);p.y+=abs(sin(s))*.16*an*exc;vec2 q=position.xy;float lado=iB.y>.5?1.:-1.;p.xz+=vec2(v.y,-v.x)*q.x*lado;p.y+=q.y;float f=an>.5&&sin(s*.5)>-.35?1.:0.;if(fr<-.1)f+=2.;u=vec2((iB.x+position.x/1.15+.5)/8.,(f+position.y/2.3)/4.);l=.45+.75*iB.y*iB.y+.25*iB.z;d=length(camP-p);l*=1.+.35*step(6.,p.y-10.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in float d,l;out vec4 o;uniform sampler2D tC;${c}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 k=c.rgb/max(c.a,.01)*l*5.2;o=vec4(mix(k,fogC,1.-exp(-d*fogK)),1.);}`}),A=new it(l,M);A.frustumCulled=!1;let T=new fn;T.setAttribute("position",new Xe(new Float32Array([-.27,-.21,0,.27,-.21,0,.27,.21,0,-.27,.21,0]),3)),T.setIndex([0,1,2,0,2,3]),T.setAttribute("iP",x),T.setAttribute("iB",f),T.setAttribute("iC",y),T.instanceCount=o;let C=new it(T,new lt({glslVersion:Ct,side:jt,uniforms:$e,vertexShader:g+"out vec3 c;out float d;void main(){float k=smoothstep(0.,1.,clamp(tarj*1.7-iB.z*.7,0.,1.));vec3 p=iP.xyz;float a=iP.w;vec3 n=vec3(sin(a),0.,cos(a)),x=vec3(cos(a),0.,-sin(a));p+=n*.25+vec3(0.,1.05+k*.98+sin(t*2.6+iB.y*6.+p.x*.3+p.z*.2)*.03,0.);p+=x*position.x+normalize(vec3(0.,1.,0.)*(.85)+n*-.35)*position.y;c=iC.rgb;d=length(camP-p);c*=.88+.22*iB.y;if(k<.02)p=vec3(0.,-90.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec3 c;in float d;out vec4 o;${c}void main(){o=vec4(mix(c*c*5.4,fogC,1.-exp(-d*fogK)),1.);}`}));C.frustumCulled=!1,C.visible=!1,Z.n=o,Z.g=new Bt,Z.g.add(A,C),Z.car=C,Z.g.visible=!1,Xt.add(Z.g)}function yx(){let i=new Lt(1024,1024,{generateMipmaps:!0,minFilter:Gn,type:Wt,depthBuffer:!0}),e=new Ui(-.575,9.2-.575,9.2,0,.1,20);e.position.set(0,0,8);let t=new Ai,n=[];Zo=991;let s=[];for(let a=0;a<8;a++)s.push({...Cn({k:[0,2,3,0,1,2,0,0][a]}),c1:[...[[.5,.02,.04],[.045,.05,.09],[.58,.57,.54],[.03,.03,.04],[.42,.02,.04],[.5,.03,.05],[.1,.1,.12],[.22,.17,.12]][a],.5]});for(let a=0;a<4;a++)s.forEach((o,l)=>n.push({...o,x:l*1.15,y:a*2.3+.03,z:0,r:a>1?Math.PI:0,a:a%2?l%3===1?4:5:2,f:(l*.137+.2)%1,l:[.3,1,.8,14],e:o.e*(a%2?.93:1)}));let r=xn.grupo.parent;t.add(xn.grupo),xn.pinta(n,{x:4,z:6},{x:0,z:0},99,99),xn.mats.forEach(a=>a.uniforms.imp.value=1),xn.grupo.children[xn.grupo.children.length-1].visible=!1,Ft.setRenderTarget(i),Ft.setClearColor(0,0),Ft.clear(),Ft.render(t,e),Ft.setRenderTarget(null),xn.mats.forEach(a=>a.uniforms.imp.value=0),r&&r.add(xn.grupo),Z.tex=i.texture}function ud(i,e,t,n=1){return new it(new kn(e,t),new lt({glslVersion:Ct,uniforms:{m:{value:i},k:{value:n}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D m;uniform float k;void main(){o=vec4(texture(m,u).rgb*k,1.);}"}))}function Mx(){let i=(u,m,p)=>{let x=new Fi(.1,300,new rs(128,{type:Wt,generateMipmaps:!0,minFilter:Gn}));return x.position.set(0,u,m),x},e=i(1.7,-30),t=i(2.2,-93),n=i(1.6,-137);for(let[u,m]of[["A",e],["B",t],["C",n],["D",n]])_i[u]=Ku(Oc,u,zc,m.renderTarget.texture),Xt.add(_i[u]);let s=new it(new Pi(390,24,16),new lt({glslVersion:Ct,side:Ht,depthWrite:!1,uniforms:$e,vertexShader:"out vec3 d;void main(){d=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:"precision highp float;in vec3 d;out vec4 o;uniform vec3 fogC;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec2 p=v.xz/(y+.12)*1.6+t*.004;float c=n(p)*.5+n(p*2.1)*.3+n(p*4.3)*.2;c=smoothstep(.42,.85,c);vec3 a=mix(vec3(.034,.024,.026),vec3(.006,.009,.022),smoothstep(0.,.55,y));a+=c*vec3(.030,.019,.017)*(1.-y*.55);o=vec4(mix(a,fogC*1.6,exp(-y*9.)),1.);}"}));s.frustumCulled=!1,s.renderOrder=-1,Xt.add(s),Z.cielo=s,xn=ju(gd,qo),yx(),Xt.add(xn.grupo),Zo=77,_x(),vx(kc?.94:1),Z.co_=sd(In.coches,e.renderTarget.texture,qo),Xt.add(Z.co_),Bc=id(In.arboles,zc.naranjo,qo),Xt.add(Bc),gn=Pc(260),ii=Pc(90,"humo"),Xt.add(gn.M,ii.M),Wn=rd(t.renderTarget.texture),Wn.visible=!1,Xt.add(Wn),Z.mar=ni(1024,640,()=>{}),Z.mt=ti(Z.mar);let r=ud(Z.mt,21,6.6,7);r.position.set(0,34.4,-333.3),Z.pan=r,Xt.add(r),Md("45:00".replace("45","00"));{let u=[];for(let p of[1,-1]){let x=-234.5+52.5*p,f=x+2*p;for(let y=0;y<=24;y++){let g=-3.66+y*7.32/24;u.push(g,2.44,x,g,2,f,g,2,f,g,0,f)}for(let y=0;y<=8;y++){let g=y*.25;u.push(-3.66,g,f,3.66,g,f);for(let c of[-3.66,3.66])u.push(c,Math.min(g*1.22,2.44),x,c,g,f)}}let m=new Dt;m.setAttribute("position",new Xe(new Float32Array(u),3)),Z.red=new hr(m,new Is({color:new ze(1.5,1.5,1.5),transparent:!0,opacity:.45})),Xt.add(Z.red)}let a=new it(new Pi(.11,14,10),new Rs({color:new ze(4,4,4)}));a.position.set(0,.11,-234.5),Xt.add(a),Z.ba=a,Xt.add(wt),os=new Bt,wt.add(os),ln=ad(),ln.p=Lc(),ln.g=new Bt,ln.g.add(ln,ln.p),os.add(ln.g),ln.g.visible=!1,si=new Bt;let o=ni(640,1e3,(u,m,p)=>{let x=u.createLinearGradient(0,0,m,p);x.addColorStop(0,"#c91226"),x.addColorStop(1,"#6d0711"),u.fillStyle=x,u.fillRect(0,0,m,p),u.fillStyle="rgba(255,255,255,.07)";for(let f=0;f<9;f++)u.fillRect(f*150-60,0,60,p);Rn&&u.drawImage(Rn,m/2-Rn.width/Rn.height*360/2,150,Rn.width/Rn.height*360,360),u.fillStyle="#fff",u.textAlign="center",u.font="92px Jacquard",u.fillText("Casta y coraje",m/2,640),u.font='600 46px "Barlow Condensed",sans-serif',u.fillText("PUERTA 9 \xB7 GOL NORTE",m/2,730),u.fillText("FILA 9 \xB7 ASIENTO 1",m/2,790),u.globalAlpha=.75,u.font='600 34px "Barlow Condensed",sans-serif',u.fillText("ACERCA EL CARN\xC9 AL LECTOR",m/2,900)}),l=ud(ti(o),.068,.106,1.25);l.position.set(-.012,.052,.052),l.rotation.x=-.05;let h=Lc();h.scale.setScalar(.95),si.add(l,h),os.add(si),si.visible=!1,nn=ld(),nn.visible=!1,os.add(nn),xn.grupo.visible=gn.M.visible=ii.M.visible=!1,_i.C.visible=_i.D.visible=Z.pan.visible=Z.red.visible=!1,$e.mir.value=1,Ft.setClearColor(0,1);for(let[u,m]of[[e,"A"],[t,"B"]])u.update(Ft,Xt);_i.C.visible=!0,n.update(Ft,Xt),$e.mir.value=0,xn.grupo.visible=!0}function Md(i){let e=Z.mar.getContext("2d");e.fillStyle="#08080a",e.fillRect(0,0,1024,640),e.fillStyle="#b30c1c",e.fillRect(0,0,1024,150),e.textAlign="center",e.fillStyle="#fff",e.font="120px Jacquard",e.fillText("Casta y coraje",512,112),e.font='700 158px "Barlow Condensed",sans-serif',e.fillText("SFC 0 \u2013 0 VIS",512,345),e.fillStyle="#ffc44d",e.font='700 170px "Barlow Condensed",sans-serif',e.fillText(i,512,570),Z.mt.needsUpdate=!0}var q={d:-12,v:0,yaw:0,pit:.02,ty:0,tp:.02,and:!1,fase:0,pf:0,x:1,z:12,y:1.68,ob:0,ofy:0,sac:0},on=null,Zs=0,vi=!1,Xs=1e9,_n=null,Wo=[[-12,1],[20,.7],[36,1.9],[44,2.05],[50,1.5],[60,.4],[75.6,.35],[80,.2],[96,-.4],[100,-3.4],[103,-5.2],[105,-4.3],[108,-2.8],[116,1.2],[126,2.9],[131,3],[200,3]];function Yo(i){for(let e=1;e<Wo.length;e++)if(i<=Wo[e][0]){let[t,n]=Wo[e-1],[s,r]=Wo[e],a=(i-t)/(s-t);return n+(r-n)*(a*a*(3-2*a))}return 3}function Sx(i){let e=-i;return i>160&&i<=166.5?.14+(i-160)/6.5*4.46:i>166.5?1.2+.31*Math.max(0,Math.floor((e+175)/.77)):i>132?.14:yd(0,e)}var bx=i=>{vi&&(on={x:i.clientX,y:i.clientY,t:Re,m:0,sy:i.clientY,st:performance.now()},q.and=!0,tn.setPointerCapture&&tn.setPointerCapture(i.pointerId))};tn.addEventListener("pointerdown",bx);tn.addEventListener("pointermove",i=>{if(!on)return;let e=2.6/Math.min(innerWidth,700);q.ty=yi(q.ty-(i.clientX-on.x)*e,-1.75,1.75),q.tp=yi(q.tp+(i.clientY-on.y)*e*.75,-.75,.95),on.m+=Math.abs(i.clientX-on.x)+Math.abs(i.clientY-on.y),on.x=i.clientX,on.y=i.clientY,Zs=Re,Z.sube&&on.sy-i.clientY>innerHeight*.12&&Z.sube()});var Sd=()=>{on&&(on=null,q.and=!1)};for(let i of["pointerup","pointercancel","lostpointercapture"])tn.addEventListener(i,Sd);tn.addEventListener("contextmenu",i=>i.preventDefault());addEventListener("keydown",i=>{(i.key==="ArrowUp"||i.key==="w")&&(vi&&(q.and=!0),Z.sube&&Z.sube()),i.key==="ArrowLeft"&&(q.ty+=.12),i.key==="ArrowRight"&&(q.ty-=.12)});addEventListener("keyup",i=>{(i.key==="ArrowUp"||i.key==="w")&&(q.and=!1)});var $o=ht("#sub"),dd=ht("#pista"),Vs=ht("#bot"),Nr=0,en=(i,e=3.6)=>{$o.innerHTML=i,$o.classList.add("on"),Nr=Re+e},Vi=i=>{dd.textContent=i||"",dd.classList.toggle("on",!!i)};function fd(i){return new Promise(e=>{Vs.innerHTML="",i.forEach((t,n)=>{let s=document.createElement("button");s.type="button",s.innerHTML=t.h||t,t.c&&(s.className=t.c),s.onclick=()=>{Vs.classList.remove("on"),Vs.innerHTML="",Ko=null,e(n)},Vs.append(s)}),Ko=t=>Vs.children[t].click(),requestAnimationFrame(()=>Vs.classList.add("on"))})}var Ko=null,Tx=(i,e)=>{ht("#hora").textContent=`20:${String(i).padStart(2,"0")}`,ht("#falta").textContent=e},Re=0,qs=null;function*bt(i){let e=Re+i;for(;Re<e;)yield}function*Gs(i){for(Xs=i,vi=!0;q.d<i-.06;)yield;q.v=0,vi=!1,q.and=!1,Sd()}var gi=(i,e,t)=>{_n={x:i,y:e,z:t}};function*pd(i){let e,t=!1;for(i.then(n=>{e=n,t=!0});!t;)yield;return e}var Xo=[[3,"\u2014Venga, que hoy se nota ambiente."],[17,"\u2014Pap\xE1, \xBFya se ve el campo?<br>\u2014Al fondo. \xBFNo ves la luz?"],[31,"\u2014\xBFT\xFA por d\xF3nde entras?<br>\u2014Por el Gol, como siempre."],[56,"\u2014Escucha\u2026 \xBFlo oyes?"],[66,"\u2014\xA1Que viene el autob\xFAs! \xA1Corre!"],[88,"Huele a p\xF3lvora, a pipas y a c\xE9sped mojado."],[110,"\u2014A la izquierda, se\xF1ores, no se paren."],[121,"\u2014Llevo viniendo toda la vida y mira c\xF3mo tengo los pelos."],[142,"De pronto, el ruido se queda fuera."],[152,"Y empiezas a o\xEDrlo por el otro lado."]],Lr=0;function*md(){Gi("calle"),yield*bt(1),Z.ne=0,en("Domingo de Liga.<br>Nervi\xF3n, media hora antes.",4.2),yield*bt(2.8),Vi("Mant\xE9n pulsado para andar \xB7 arrastra para mirar"),vi=!0;let i=q.d;for(;q.d<i+3;)Xs=44,yield;Vi(""),yield*Gs(44),Z.bar=1,gi(3.2,1.35,-46.6),yield*bt(1),en("\u2014\xA1Hombre, el que faltaba!<br>Que se calienta.",4),(yield*pd(fd(["Pedir una cerveza","Seguir, que no llego"])))===0?(ln.g.visible=!0,Z.va=0,Z.vm=1,qe.tin(),yield*bt(1.5),en("\u2014Por los que hoy<br>no pueden estar.",4),yield*bt(1.5),Z.vm=2,yield*bt(.45),qe.tin(),Z.bri=Re,yield*bt(2.2),Z.vm=3,qe.trago(),yield*bt(2.6),Z.vm=4,en("\u2014V\xE1monos, que empieza.",2.8),yield*bt(1),ln.g.visible=!1):en("\u2014\xA1All\xED nos vemos!",2.6),_n=null,Z.bar=0,yield*Gs(75.7),gi(-18,2,-88),Gi("bus"),Z.bus=Re,Wn.visible=!0,en("Eduardo Dato, parada.<br>Nadie mira el sem\xE1foro.",4);let t=0;for(;Re-Z.bus<21;){let o=Wn.position.x;!on&&Re-Zs>1.2&&(_n={x:yi(o+3,-30,24),y:2.4,z:-88}),t===0&&Re-Z.bus>4&&(t=1,qe.claxon(),en("\u2014\xA1Ah\xED est\xE1n! \xA1Ah\xED est\xE1n!",3)),t===1&&Re-Z.bus>10&&(t=2,qe.rugido(.32,5)),t===2&&Re-Z.bus>13.5&&(t=3,en("Una mano toca el cristal.<br>Otra, desde dentro, contesta.",4.4)),yield}_n=null,Gi("explanada"),gi(0,11,-131),Vi("Sigue hacia el estadio");let n=q.d;for(;q.d<n+2.5;)Xs=103,vi=!0,yield;Vi(""),_n=null,yield*Gs(103),gi(-7.4,1.7,-106.4),en("\u2014\xBFCu\xE1l te pongo, artista?",3.6);let s=yield*pd(fd(Vo.map((o,l)=>({h:`<img src="${Z.min[l]}" alt="Bufanda ${o[0]}">`,c:"tela"}))));for(Z.buf=s,nn.material.uniforms.m.value=Z.telas[s],en("\u2014Esa trae suerte.<br>Me la quitan de las manos.",3),yield*bt(1.2),_n=null,yield*Gs(132.7),si.visible=!0,Z.tm=0,gi(3.35,1.5,-136),Vi("Toca para pasar el carn\xE9"),Z.toque=!1,vi=!1;!Z.toque;)yield;Vi(""),Z.tm=1,yield*bt(.75),qe.bip(),Z.fl=Re,yield*bt(.8),Z.tm=2,_n=null,en("Puerta 9. Bienvenido a casa.",3),yield*bt(.4),si.visible=!1,Gi("tunel"),yield*Gs(159.4),en("Veintis\xE9is escalones.",2.6),Gi("boca"),yield*Gs(167.4),Gi("campo"),qe.rugido(.6,6),gi(0,6,-250),Z.exc=.55,ht("#hud").classList.add("fuera"),yield*bt(2.6),en("Da igual las veces<br>que hayas venido.",4),yield*bt(4.6),qe.canto(2,.8),Z.exc=.85,Z.ta=1,Z.car.visible=!0,gi(0,13,-300),yield*bt(5.5),_n=null,Vi("Desliza hacia arriba: levanta la bufanda"),vi=!0,Xs=q.d;let r=!1;Z.sube=()=>{r=!0};let a=Re+14;for(;!r&&Re<a;)yield;for(Z.sube=null,Vi(""),nn.visible=!0,Z.bs=Re,gi(0,9,-290),qe.rugido(.5,5),Z.exc=1,qe.canto(2,1),yield*bt(8.5),en("Aqu\xED no se viene a mirar.",3.4),yield*bt(4.5),Z.ta=0,qe.canto(0,0),Z.exc=.35,Z.bb=Re,yield*bt(2.2),gi(0,3,-234.5),nn.visible=!1,yield*bt(.9),Z.sac=Re,qe.pita(),yield*bt(.9),qe.rugido(.9,7),Z.exc=1,qe.canto(1,.9),yield*bt(5),Z.foto=!0,yield,yield,ht("#fin").classList.add("on"),qe.canto(2,.5),Gi("fin");;)yield}var wx={calle:[.5,.1,.04,0,0],bus:[.35,.3,0,.42,.1],explanada:[.3,.42,0,.22,.03],tunel:[.05,.05,0,.18,0],boca:[0,.05,0,.6,.1],campo:[0,.24,0,.85,.3],fin:[0,.12,0,.5,.18]},Rt="calle";function Gi(i){Rt=i;let[e,t,n,s,r]=wx[i];qe.niv("calle",e,1),qe.niv("gente",t,1),qe.niv("bar",n,1),qe.niv("masa",s,i==="campo"?.25:1.4),qe.niv("mar",r,i==="campo"?.25:1.4)}var Ws=0,Dr=16,Uc=0,Ur=1.6,Ax=new z,bd=new z;function jo(i){Re+=i,$e.t.value=Re,qs&&qs.next(),Nr&&Re>Nr&&($o.classList.remove("on"),Nr=0);let e=q.and&&vi&&q.d<Xs-.05?q.d>160?1.25:q.d>74&&q.d<132?2.35:2.15:0;for(q.v+=(e-q.v)*Math.min(1,i*(e?3:7)),q.d=Math.min(q.d+q.v*i,Math.max(Xs,q.d)),q.fase+=q.v*i*1.32,(q.fase|0)!==q.pf&&(q.pf=q.fase|0,q.v>.4&&qe.paso(.05,q.d>133));Lr<Xo.length&&q.d>Xo[Lr][0];)q.d<Xo[Lr][0]+6&&!Nr&&en(Xo[Lr][1],4),Lr++;if(_n&&!on&&Re-Zs>.8){let c=_n.x-q.x,M=_n.z-q.z,A=Math.atan2(-c,-M),T=Math.atan2(_n.y-q.y,Math.hypot(c,M));q.ty+=(A-q.ty)*Math.min(1,i*1.7),q.tp+=(T-q.tp)*Math.min(1,i*1.7)}else if(!_n&&q.v>.5&&Re-Zs>1.1){let c=(Yo(q.d+3)-Yo(q.d))/3;q.ty+=(-Math.atan(c)-q.ty)*Math.min(1,i*1.2),q.tp+=((q.d>161&&q.d<166?.32:q.d>112&&q.d<124?.16:.03)-q.tp)*Math.min(1,i*1.1)}q.yaw+=(q.ty-q.yaw)*Math.min(1,i*13),q.pit+=(q.tp-q.pit)*Math.min(1,i*13);let t=yi(q.v/2),n=q.fase*Math.PI;q.ob=t;let s=Math.abs(Math.sin(n))*.042*t,r=Math.sin(n)*.022*t;q.x=Yo(q.d),q.z=-q.d;let a=1.68+Sx(q.d);q.ys=(q.ys??a)+(a-(q.ys??a))*Math.min(1,i*9),q.y=q.ys+s;let o=Z.exc||0,l=Rt==="campo"||Rt==="fin"?Math.abs(Math.sin(Re*3.3))*.025*o:0;wt.position.set(q.x+r*Math.cos(q.yaw),q.y+l+Math.sin(Re*.9)*.004,q.z-r*Math.sin(q.yaw)),wt.rotation.set(q.pit+Math.sin(n*2)*.0022*t,q.yaw+Math.sin(Re*.43)*.004,-Math.sin(n)*.0045*t,"YXZ"),wt.updateMatrixWorld(),$e.camP.value.copy(wt.position),wt.getWorldDirection(bd);let h=17+Math.min(42,Math.round(q.d<76?(q.d+12)/88*13:q.d<132?13+(q.d-76)/56*17:30+(q.d-132)/36*10));h!==Z.min0&&(Z.min0=h,Tx(h,`faltan ${Math.max(1,60-h)}\u2032`));let u={A:q.d<84,B:q.d>30&&q.d<140,C:q.d>100&&q.d<166,D:q.d>157};for(let c of Tt){if(c.ocu=!u[c.zo],c.ocu)continue;let M=c.vf;if(c.mv){let A=c.vel,T=c.zo==="B"&&c.exp&&Rt!=="bus"||c.zo!=="B"||1,C=c.x-q.x,_=c.z-q.z;C*C+_*_<1.1&&c.zo!=="C"&&(c.x+=Math.sign(C||1)*i*1.5),c.at?c.z+=A*i:c.z-=A*i,c.zo==="A"&&!c.at&&c.z<-38&&c.z>-54&&c.x>1.6&&c.x<5.9&&(c.x-=i*1.2);let v=c.at?1:-1;c.z<c.lim[0]?c.z=c.lim[1]:c.z>c.lim[1]&&(c.z=c.lim[0]),M=A/1.32,c.l0=(c.l0||0)-i,c.l0<0&&(c.l=qo(c.x,0,c.z),c.l0=.25+Math.random()*.2),c.r=v<0?Math.PI:0,c.zo==="B"&&(c.x+=Math.sign([-9,-3,3,9].reduce((I,w)=>Math.abs(w-c.x)<Math.abs(I-c.x)?w:I)-c.x)*i*.1*(c.z<-118?3:1))}if(c.zo!=="D"&&(c.y=yd(c.x,c.z)),c.zo==="C"&&(c.y=.14),c.gr){let A=o*(.7+.6*c.v[0]),T=o>.8?5:o>.45?4:2;(c.cb||0)<Re&&(c.cb=Re+1+Math.random()*3,c.a=Math.random()<A*.9?Math.random()<.5?T:4:2),c.ocu=c.z>q.z+.6&&Math.abs(c.x-q.x)<1}if(c.fan){let A=Rt==="bus"&&Math.abs(c.x-Wn.position.x)<18;(c.cb||0)<Re&&(c.cb=Re+1.2+Math.random()*2,c.a=A?c.ben||Math.random()<.5?5:4:Math.random()<.7?2:4),c.ben&&(c.a=5)}if(c.jug){let A=Z.sac?Re-Z.sac:0;if(A>1.2&&c.x0*c.x0>4){c.a=0;let T=Re*c.w*.4+c.x0;c.x=c.x0+Math.sin(T)*4*rn(1.2,5,A),c.z=c.z0+Math.cos(T*1.3)*3*rn(1.2,5,A),c.r=T,M=1.1}else c.a=2,c.r=Math.atan2(-c.x,-234.5-c.z),M=.6}if(c.am&&Z.bar){let T=Math.atan2(q.x-c.x,q.z-c.z)-c.r;T=Math.atan2(Math.sin(T),Math.cos(T)),c.r+=T*Math.min(1,i*2),Z.bri&&Re-Z.bri<2&&(c.a=3)}c.f=(c.f+i*M*(c.a<2?1:c.a===4?1.35:.62))%1}gn.limpia(),ii.limpia();for(let c=0;c<6;c++)$e.dC.value[c].setRGB||$e.dC.value[c].set(0,0,0);let m=c=>.78+.22*Math.sin(Re*31+c*9)*Math.sin(Re*17+c*5)+.1*Math.random(),p=0,x=(c,M,A,T,C,_)=>{p<6&&($e.dP.value[p].set(c,M,A),$e.dC.value[p++].set(T,C,_))};if(Rt==="bus"){let c=Re-Z.bus,M=-58+c*4.4-rn(6,11,c)*14+rn(13,20,c)*10;Wn.position.set(M,Math.sin(Re*7)*.006,-86.2),x(M+9,1.1,-86.2,16,15,13),gn.pon(M+6.15,.95,-87.1,1.5,9,8.4,7.4,1),gn.pon(M+6.15,.95,-85.3,1.5,9,8.4,7.4,1),M>44&&(Wn.visible=!1);for(let A of[-9,-13]){let T=Math.sin(Re*9+A)>0;gn.pon(M+A,1.9,-85.6,1.2,T?1:.1,.4,T?1:9,T?1:1.1)}}else Wn.visible=!1;if(u.B&&q.d>58&&q.d<133){let c=Rt==="bus"?1:q.d<76?rn(60,70,q.d)*.55:Math.max(.25,1-(q.d-76)/40),M=0;for(let A of Tt)if(A.ben&&M<6){if(M++,c<.4&&M>3)continue;let T=m(M),C=A.x+.18,_=A.y+2.12*A.e,d=A.z;x(C,_,d,24*T*c,2*T*c,1.6*T*c),gn.pon(C,_,d,1.5*T,17,3,2.2,c),gn.pon(C,_,d,.22,60,30,24,c);let v=Math.hypot(C-q.x,d-q.z);for(let I=0;I<9;I++){let w=(Re*.11+I/9+M*.37)%1;ii.pon(C+w*3.4+Math.sin(I*2.1+M)*w*1.7,_+.15+w*6.5,d+Math.cos(I*1.7+M)*w*1.7,.35+w*3.1,Bs(.62,.05,rn(0,.75,w))*c,Bs(.07,.028,w),Bs(.06,.03,w),.62*(1-w)*Math.min(1,w*9))}}}if(u.D&&q.d>164)for(let c=0;c<10;c++){let M=(Re*.05+c/10)%1;ii.pon(-30+c*7+Math.sin(c*5)*4,9+M*9,-300+Math.sin(c)*20,9+M*8,.55*o,.1*o,.1*o,.17*(1-M)*Math.min(1,M*5)*o)}if(q.d<134)for(let c of In.farolas)c[2]<q.z+4&&gn.pon(c[0],c[1]+.02,c[2]+.1,c[3]>300?3.1:2.3,c[4]*2.1,c[5]*2,c[6]*1.9,1);if(u.D)for(let c of In.focos)gn.pon(c[0],c[1],c[2],7.5,3,3.15,3.4,rn(161,167,q.d));if(q.d>129&&q.d<166)for(let c of[-143,-155.5])gn.pon(3,2.88,c,.8,1.2,1.4,1.5,1);if(gn.sube(),ii.sube(),q.d<70){let[c,M]=In.bar,A=Math.hypot(q.x-8,q.z-(c-M/2));qe.on&&Rt==="calle"&&(qe.niv("bar",.62/(1+A*A*.012),.3),qe.niv("gente",.12+.25/(1+A*A*.02),.3),qe.niv("masa",.02+.22*rn(20,75,q.d),.5))}if(Rt==="calle"&&q.d>40?qe.canto(1,.13*rn(40,76,q.d)):Rt==="bus"?qe.canto(2,.42):Rt==="explanada"?qe.canto(1,.2+0*q.d):Rt==="tunel"?qe.canto(1,.1+.2*rn(140,160,q.d)):Rt==="boca"&&qe.canto(2,.25+.5*rn(160,167,q.d)),qe.niv("siseo",Rt==="bus"?.028:0,.5),qe.niv("motor",Rt==="bus"?.9*Math.exp(-Math.pow((Wn.position.x-q.x)/16,2)):0,.2),Rt==="tunel"&&q.v>.3&&Re>(Z.co||0)&&(Z.co=Re+1.05,qe.corazon()),qe.late(),ln.g.visible){Z.va+=i;let c=Z.vm,M=c===1?[.105,-.1,-.4,0]:c===2?[.02,-.015,-.47,-.1]:c===3?[.012,-.055,-.17,-.95]:[.14,-.55,-.4,0];Z.vp=(Z.vp||[.2,-.5,-.4,0]).map((T,C)=>T+(M[C]-T)*Math.min(1,i*4.2));let A=Z.vp;ln.g.position.set(A[0],A[1]+Math.sin(Re*1.4)*.002,A[2]),ln.g.rotation.set(-A[3],-.15,.05)}else Z.vp=null;if(si.visible){let c=Z.tm,M=c===0?[.055,-.115,-.36]:c===1?[.085,-.125,-.52]:[.1,-.6,-.4];Z.tp=(Z.tp||[.2,-.5,-.35]).map((A,T)=>A+(M[T]-A)*Math.min(1,i*6)),si.position.set(...Z.tp),si.rotation.set(-.12,-.1,.05)}if(nn.visible){let c=rn(0,1.3,Re-Z.bs)-(Z.bb?rn(0,1.4,Re-Z.bb):0),M=Math.tan(wt.fov*Math.PI/360)*.62*wt.aspect,A=Math.max(.43,Math.min(.62,M*2/1.1));nn.scale.setScalar(A),nn.position.set(Math.sin(Re*1.7)*.014,Bs(-.62,wt.aspect<1?.285:.235,c)+Math.abs(Math.sin(Re*3.3))*.012,-.62),nn.rotation.set(.1,0,Math.sin(Re*1.7)*.035)}if($e.exc.value+=(o-$e.exc.value)*Math.min(1,i*.9),$e.tarj.value+=((Z.ta||0)-$e.tarj.value)*Math.min(1,i*(Z.ta?.55:1.6)),Z.ba&&Z.sac){let c=Re-Z.sac;Z.ba.position.set(-yi(c-.3,0,2.2)*3.4,.11,-234.5-yi(c-.3,0,2.2)*5),Math.floor(c)!==Z.sg&&(Z.sg=Math.floor(c),Md("00:"+String(Z.sg).padStart(2,"0")))}_i.A.visible=u.A,_i.B.visible=q.d<141,_i.C.visible=q.d>84&&q.d<169,_i.D.visible=Z.g.visible=Z.pan.visible=Z.red.visible=Z.ba.visible=u.D,Bc.visible=q.d<133,Z.co_.visible=u.A,Z.cielo.visible=q.d<133||u.D;let f=q.d>160?Bs(1.9,.3,rn(161.5,170,q.d+(q.d>167.3?(Z.ad=(Z.ad||0)+i)*1:0))):q.d>140?Bs(1.5,1.9,rn(140,156,q.d)):q.d>129?1.7:Rt==="bus"?1.5:2;Ur+=(f*(q.d>133&&q.d<163?2.1:1)-Ur)*Math.min(1,i*1.5);let y=Or.fi;y.ex.value=Ur,y.s.value=Re*7.31%1,Z.neg=(Z.neg??1)+((Z.ne??1)-(Z.neg??1))*Math.min(1,i*1.3),y.ne.value=Z.neg,y.vi.value=u.D?.5:.8;let g=u.D?[.05,.058,.075]:Rt==="bus"?[.05,.018,.02]:[.019,.017,.022];$e.fogC.value.lerp(Ax.set(...g),1),$e.fogK.value=u.D?q.d>166?.0016:.002:Rt==="bus"?.011:.0065}$e.fogC.value.lerp=function(i){this.r+=(i.x-this.r)*.05,this.g+=(i.y-this.g)*.05,this.b+=(i.z-this.b)*.05};var Fc=new tt().makeScale(1,-1,1),Ex=new tt().makeScale(1,-1,1);function Fr(i=null){let e=q.d<131.5;if($e.refOn.value=e?1:0,xn.pinta(Tt,wt.position,bd,q.d>157?14:80,kc?10:13),Ft.setClearColor(0,1),e){$e.mir.value=1;let t=.06;Fc.makeScale(1,-1,1),Fc.elements[13]=2*t,ki.matrixAutoUpdate=!1,ki.matrixWorldAutoUpdate=!1,ki.matrixWorld.copy(Fc).multiply(wt.matrixWorld).multiply(Ex),ki.matrixWorldInverse.copy(ki.matrixWorld).invert(),ki.projectionMatrix.copy(wt.projectionMatrix),ki.projectionMatrixInverse.copy(wt.projectionMatrixInverse),os.visible=!1,ii.M.visible=ii.M.visible&&Rt==="bus",Ft.setRenderTarget(Vc),Ft.render(Xt,ki),os.visible=!0,ii.sube(),$e.mir.value=0}Ft.setRenderTarget(Or.S),Ft.render(Xt,wt),Or.fin(.9/Math.max(.25,Ur),i)}var Ys=!0;function Gc(i){if(Ys)return;requestAnimationFrame(Gc);let e=Math.min(.05,(i-Ws)/1e3||.016);i-Ws<4||(Dr+=(i-Ws-Dr)*.04,Ws=i,jo(e),Fr(),Z.foto&&(Td(),Z.foto=!1),++Uc>90&&Uc%60===0&&(Z.prueba?(Dr>Z.prueba[0]*.92&&(xi=Z.prueba[1],Jo(),Z.tope=1),Z.prueba=null):Dr>27&&xi>.62&&!Z.tope&&(Z.prueba=[Dr,xi],xi=Math.max(.62,xi*.8),Jo(),Uc=30)))}document.addEventListener("visibilitychange",()=>{qs&&(document.hidden?(Ys=!0,qe.calla(.2)):Ys&&(Ys=!1,Ws=performance.now(),qe.abre(),requestAnimationFrame(Gc)))});function Td(){nn.visible=!0,Z.car.visible=!0,Z.bs=Re-9,Z.bb=0,Z.ta=1;let i=$e.tarj.value;$e.tarj.value=1;let e=q.yaw,t=q.pit;jo(0),wt.rotation.set(.05,0,0,"YXZ"),wt.updateMatrixWorld(),Fr(),Z.img=ni(1080,1350,(n,s,r)=>{let a=Math.max(s/tn.width,r/tn.height);n.drawImage(tn,(s-tn.width*a)/2,(r-tn.height*a)*.12,tn.width*a,tn.height*a);let o=n.createLinearGradient(0,r*.6,0,r);o.addColorStop(0,"rgba(6,3,4,0)"),o.addColorStop(1,"rgba(6,3,4,.94)"),n.fillStyle=o,n.fillRect(0,r*.6,s,r*.4),n.textAlign="center",n.fillStyle="#fff",n.font="150px Jacquard",n.fillText("Yo ya estoy dentro",s/2,r-150,s-90),n.font='600 44px "Barlow Condensed",sans-serif',n.fillStyle="#ffd9a0",n.fillText("CASTA Y CORAJE \xB7 EL CAMINO AL PIZJU\xC1N",s/2,r-78)}),nn.visible=!1,Z.bb=Re-9,Z.ta=0,$e.tarj.value=i}ht("#comp").onclick=async()=>{if(!Z.img)return;let i=await new Promise(n=>Z.img.toBlob(n,"image/jpeg",.92)),e=new File([i],"Camino al Pizjuan.jpg",{type:"image/jpeg"});try{if(navigator.canShare&&navigator.canShare({files:[e]})){await navigator.share({files:[e],text:"Yo ya estoy dentro. castaycorajesvq.github.io/App"});return}}catch(n){if(n.name==="AbortError")return}let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e.name,t.click()};ht("#otra").onclick=()=>location.reload();ht("#salir").onclick=()=>{location.href="../../"};ht("#son").onclick=()=>{let i=window.CYCAudio.toggle();ht("#son").setAttribute("aria-pressed",i),ht("#son").classList.toggle("mudo",i)};tn.addEventListener("pointerdown",()=>{Z.toque=!0});addEventListener("keydown",()=>{Z.toque=!0});async function Cx(){try{Jo(),await gx(),Mx(),Z.telas=Vo.map((e,t)=>{let n=od(t,Rn),s=ti(n);return(Z.min=Z.min||[]).push(n.toDataURL("image/jpeg",.8)),s}),nn.material.uniforms.m.value=Z.telas[0],Z.buf=0,q.x=Yo(q.d),Z.neg=1,jo(.016),Fr(),nn.visible=!0,Fr(),nn.visible=!1,ht("#carga").classList.add("lista");let i=ht("#ir");i.disabled=!1,i.textContent="Salir de casa",i.onclick=()=>{if(!qs){try{qe.ini()}catch(e){console.error(e)}ht("#portada").classList.add("fuera"),ht("#hud").classList.add("on"),Z.ne=1,Z.neg=1,qs=md(),Ys=!1,Ws=performance.now(),requestAnimationFrame(Gc)}},window.PRU={J:q,est:Z,LISTA:Tt,U:$e,S:qe,cam:wt,rev:Or,bus:Wn,listo:!0,paso(e,t=1/30){for(let n=0;n<e;n++)jo(t);Fr()},ini(){ht("#portada").remove(),qs=md()},ve(e,t,n){q.d=e,q.ty=q.yaw=t,q.tp=q.pit=n,Zs=Re+9e9},suelta(){Zs=0},elige:e=>Ko&&Ko(e),anda(e){q.and=e},nivel:Gi,exp:e=>Ur=e,foto(){return Td(),Z.img.toDataURL("image/jpeg",.9)},vis:e=>({buf:nn,vas:ln,tj:si})[e]}}catch(i){console.error(i),ht("#carga").hidden=!0;let e=ht("#ir");e.textContent="No se ha podido abrir",ht("#aviso").textContent="Tu navegador no puede con este juego o se ha cortado la descarga. Prueba a recargar o a actualizar el m\xF3vil.",window.PRU={error:String(i&&i.stack||i)}}}tn.addEventListener("webglcontextlost",i=>{i.preventDefault(),Ys=!0,qe.calla(.2),en("El m\xF3vil se ha quedado sin memoria.<br>Recarga la p\xE1gina para seguir.",999),$o.classList.add("on")});var wd=!1;try{wd=localStorage.getItem("cycMode")==="full"}catch{}wd?Cx():(ht("#carga").hidden=!0,ht("#ir").textContent="En pruebas",ht("#aviso").textContent="Este juego a\xFAn est\xE1 en pruebas y solo se abre con c\xF3digo de acceso.");})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
