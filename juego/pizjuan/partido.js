(()=>{var Hu=0,Zl=1,Wu=2;var Lr=1,Xu=2,qs=3,Yn=0,$t=1,It=2,fs=0,qi=1,ps=2,Jl=3,$l=4,qu=5;var ms=100,Yu=101,Zu=102,Ju=103,$u=104,Ku=200,ju=201,Qu=202,eh=203,Kl=204,jl=205,th=206,nh=207,ih=208,sh=209,rh=210,ah=211,oh=212,lh=213,ch=214,Pa=0,Ia=1,La=2,Os=3,Da=4,Na=5,Ua=6,Fa=7,Ql=0,uh=1,hh=2,Un=0,ec=1,tc=2,nc=3,ic=4,sc=5,rc=6,ac=7;var oc=300,Si=301,Yi=302,Dr=303,Nr=304,Bs=1e3,Dn=1001,Oa=1002,Pt=1003,lo=1004;var lc=1005;var Et=1006,dh=1007;var Fn=1008;var xn=1009,cc=1010,uc=1011,Ys=1012,co=1013,Zn=1014,bn=1015,Kt=1016,uo=1017,ho=1018,gs=1020,hc=35902,dc=35899,fc=1021,pc=1022,vn=1023,ri=1026,li=1027,mc=1028,fo=1029,Zi=1030,po=1031;var mo=1033,Ur=33776,Fr=33777,Or=33778,Br=33779,go=35840,xo=35841,vo=35842,_o=35843,yo=36196,Mo=37492,So=37496,bo=37488,wo=37489,zr=37490,To=37491,Ao=37808,Eo=37809,Co=37810,Ro=37811,Po=37812,Io=37813,Lo=37814,Do=37815,No=37816,Uo=37817,Fo=37818,Oo=37819,Bo=37820,zo=37821,ko=36492,Go=36494,Vo=36495,Ho=36283,Wo=36284,kr=36285,Xo=36286;var fr=2300,Ba=2301,Ea=2302,Vl=2303,Hl=2400,Wl=2401,Xl=2402;var fh=3200;var gc=0,ph=1,bi="",Zt="srgb",cs="srgb-linear",pr="linear",ut="srgb";var Ca=7680;var mh=519,gh=512,xh=513,vh=514,xc=515,_h=516,yh=517,vc=518,_c=519,Mh=35044,Jn=35048;var ht="300 es",Nn=2e3,mr=2001;function Wd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Xd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xd.Float16Array=Float16Array);function qd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){let i=zs("canvas");return i.style.display="block",i}var pu={},ks=null;function yc(...i){let e="THREE."+i.shift();ks?ks("log",e,...i):console.log(e,...i)}function bh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ne(...i){i=bh(i);let e="THREE."+i.shift();if(ks)ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Be(...i){i=bh(i);let e="THREE."+i.shift();if(ks)ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function si(...i){let e=i.join(" ");e in pu||(pu[e]=!0,Ne(...i))}function wh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Th={[Pa]:Pa,[La]:Ua,[Da]:Da,[Os]:Na,[Ia]:Ia,[Ua]:La,[Fa]:Fa,[Na]:Os},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vl=Math.PI/180,za=180/Math.PI;function Gr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Yd(i,e){return(i%e+e)%e}function _l(i,e,t){return(1-t)*i+t*e}function qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Jd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ac=class Ac{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ac.prototype.isVector2=!0;var qe=Ac,oi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let l=n[s+0],u=n[s+1],h=n[s+2],p=n[s+3],f=r[a+0],g=r[a+1],x=r[a+2],_=r[a+3];if(p!==_||l!==f||u!==g||h!==x){let m=l*f+u*g+h*x+p*_;m<0&&(f=-f,g=-g,x=-x,_=-_,m=-m);let o=1-c;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);o=Math.sin(o*v)/w,c=Math.sin(c*v)/w,l=l*o+f*c,u=u*o+g*c,h=h*o+x*c,p=p*o+_*c}else{l=l*o+f*c,u=u*o+g*c,h=h*o+x*c,p=p*o+_*c;let v=1/Math.sqrt(l*l+u*u+h*h+p*p);l*=v,u*=v,h*=v,p*=v}}e[t]=l,e[t+1]=u,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],l=n[s+1],u=n[s+2],h=n[s+3],p=r[a],f=r[a+1],g=r[a+2],x=r[a+3];return e[t]=c*x+h*p+l*g-u*f,e[t+1]=l*x+h*f+u*p-c*g,e[t+2]=u*x+h*g+c*f-l*p,e[t+3]=h*x-c*p-l*f-u*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,l=Math.sin,u=c(n/2),h=c(s/2),p=c(r/2),f=l(n/2),g=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*h*p+u*g*x,this._y=u*g*p-f*h*x,this._z=u*h*x+f*g*p,this._w=u*h*p-f*g*x;break;case"YXZ":this._x=f*h*p+u*g*x,this._y=u*g*p-f*h*x,this._z=u*h*x-f*g*p,this._w=u*h*p+f*g*x;break;case"ZXY":this._x=f*h*p-u*g*x,this._y=u*g*p+f*h*x,this._z=u*h*x+f*g*p,this._w=u*h*p-f*g*x;break;case"ZYX":this._x=f*h*p-u*g*x,this._y=u*g*p+f*h*x,this._z=u*h*x-f*g*p,this._w=u*h*p+f*g*x;break;case"YZX":this._x=f*h*p+u*g*x,this._y=u*g*p+f*h*x,this._z=u*h*x-f*g*p,this._w=u*h*p-f*g*x;break;case"XZY":this._x=f*h*p-u*g*x,this._y=u*g*p-f*h*x,this._z=u*h*x+f*g*p,this._w=u*h*p+f*g*x;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],l=t[9],u=t[2],h=t[6],p=t[10],f=n+c+p;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-u)*g,this._z=(a-s)*g}else if(n>c&&n>p){let g=2*Math.sqrt(1+n-c-p);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+u)/g}else if(c>p){let g=2*Math.sqrt(1+c-n-p);this._w=(r-u)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+p-n-c);this._w=(a-s)/g,this._x=(r+u)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,l=t._y,u=t._z,h=t._w;return this._x=n*h+a*c+s*u-r*l,this._y=s*h+a*l+r*c-n*u,this._z=r*h+a*u+n*l-s*c,this._w=a*h-n*c-s*l-r*u,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let l=1-t;if(c<.9995){let u=Math.acos(c),h=Math.sin(u);l=Math.sin(l*u)/h,t=Math.sin(t*u)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ec=class Ec{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,l=e.w,u=2*(a*s-c*n),h=2*(c*t-r*s),p=2*(r*n-a*t);return this.x=t+l*u+a*p-c*h,this.y=n+l*h+c*u-r*p,this.z=s+l*p+r*h-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,l=t.z;return this.x=s*l-r*c,this.y=r*a-n*l,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yl.copy(this).projectOnVector(e),this.sub(yl)}reflect(e){return this.sub(yl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ec.prototype.isVector3=!0;var Y=Ec,yl=new Y,mu=new oi,Cc=class Cc{constructor(e,t,n,s,r,a,c,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,l,u)}set(e,t,n,s,r,a,c,l,u){let h=this.elements;return h[0]=e,h[1]=s,h[2]=c,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],l=n[6],u=n[1],h=n[4],p=n[7],f=n[2],g=n[5],x=n[8],_=s[0],m=s[3],o=s[6],v=s[1],w=s[4],T=s[7],A=s[2],S=s[5],d=s[8];return r[0]=a*_+c*v+l*A,r[3]=a*m+c*w+l*S,r[6]=a*o+c*T+l*d,r[1]=u*_+h*v+p*A,r[4]=u*m+h*w+p*S,r[7]=u*o+h*T+p*d,r[2]=f*_+g*v+x*A,r[5]=f*m+g*w+x*S,r[8]=f*o+g*T+x*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],l=e[6],u=e[7],h=e[8];return t*a*h-t*c*u-n*r*h+n*c*l+s*r*u-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],l=e[6],u=e[7],h=e[8],p=h*a-c*u,f=c*l-h*r,g=u*r-a*l,x=t*p+n*f+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=p*_,e[1]=(s*u-h*n)*_,e[2]=(c*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-c*t)*_,e[6]=g*_,e[7]=(n*l-u*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*c)+a+e,-s*u,s*l,-s*(-u*a+l*c)+c+t,0,0,1),this}scale(e,t){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ml.makeScale(e,t)),this}rotate(e){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ml.makeRotation(-e)),this}translate(e,t){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ml.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cc.prototype.isMatrix3=!0;var Ve=Cc,Ml=new Ve,gu=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $d(){let i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=Fs(s.r),s.g=Fs(s.g),s.b=Fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?pr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:e,whitePoint:n,transfer:pr,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:n,transfer:ut,toXYZ:gu,fromXYZ:xu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),i}var nt=$d();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ss===void 0&&(Ss=zs("canvas")),Ss.width=e.width,Ss.height=e.height;let s=Ss.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ss}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yi(t[n]/255)*255):t[n]=yi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kd=0,Gs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Gr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}var jd=0,bl=new Y,an=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Dn,s=Dn,r=Et,a=Fn,c=vn,l=xn,u=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Gr(),this.name="",this.source=new Gs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=c,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Bs:e.x=e.x-Math.floor(e.x);break;case Dn:e.x=e.x<0?0:1;break;case Oa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Bs:e.y=e.y-Math.floor(e.y);break;case Dn:e.y=e.y<0?0:1;break;case Oa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=oc;an.DEFAULT_ANISOTROPY=1;var Rc=class Rc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Qe(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,u=l[0],h=l[4],p=l[8],f=l[1],g=l[5],x=l[9],_=l[2],m=l[6],o=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+_)<.1&&Math.abs(x+m)<.1&&Math.abs(u+g+o-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(u+1)/2,T=(g+1)/2,A=(o+1)/2,S=(h+f)/4,d=(p+_)/4,b=(x+m)/4;return w>T&&w>A?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=S/n,r=d/n):T>A?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=S/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=d/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-x)*(m-x)+(p-_)*(p-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-x)/v,this.y=(p-_)/v,this.z=(f-h)/v,this.w=Math.acos((u+g+o-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rc.prototype.isVector4=!0;var ft=Rc,Ga=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Et,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Et,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],l=c.images?c.images[0]:c.image;l.width=e,l.height=t,l.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vt=class extends Ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},us=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var oo=class oo{constructor(e,t,n,s,r,a,c,l,u,h,p,f,g,x,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,l,u,h,p,f,g,x,_,m)}set(e,t,n,s,r,a,c,l,u,h,p,f,g,x,_,m){let o=this.elements;return o[0]=e,o[4]=t,o[8]=n,o[12]=s,o[1]=r,o[5]=a,o[9]=c,o[13]=l,o[2]=u,o[6]=h,o[10]=p,o[14]=f,o[3]=g,o[7]=x,o[11]=_,o[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/bs.setFromMatrixColumn(e,0).length(),r=1/bs.setFromMatrixColumn(e,1).length(),a=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),l=Math.cos(s),u=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let f=a*h,g=a*p,x=c*h,_=c*p;t[0]=l*h,t[4]=-l*p,t[8]=u,t[1]=g+x*u,t[5]=f-_*u,t[9]=-c*l,t[2]=_-f*u,t[6]=x+g*u,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,g=l*p,x=u*h,_=u*p;t[0]=f+_*c,t[4]=x*c-g,t[8]=a*u,t[1]=a*p,t[5]=a*h,t[9]=-c,t[2]=g*c-x,t[6]=_+f*c,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,g=l*p,x=u*h,_=u*p;t[0]=f-_*c,t[4]=-a*p,t[8]=x+g*c,t[1]=g+x*c,t[5]=a*h,t[9]=_-f*c,t[2]=-a*u,t[6]=c,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,g=a*p,x=c*h,_=c*p;t[0]=l*h,t[4]=x*u-g,t[8]=f*u+_,t[1]=l*p,t[5]=_*u+f,t[9]=g*u-x,t[2]=-u,t[6]=c*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,g=a*u,x=c*l,_=c*u;t[0]=l*h,t[4]=_-f*p,t[8]=x*p+g,t[1]=p,t[5]=a*h,t[9]=-c*h,t[2]=-u*h,t[6]=g*p+x,t[10]=f-_*p}else if(e.order==="XZY"){let f=a*l,g=a*u,x=c*l,_=c*u;t[0]=l*h,t[4]=-p,t[8]=u*h,t[1]=f*p+_,t[5]=a*h,t[9]=g*p-x,t[2]=x*p-g,t[6]=c*h,t[10]=_*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qd,e,ef)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Pi.crossVectors(n,Tn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Pi.crossVectors(n,Tn)),Pi.normalize(),ea.crossVectors(Tn,Pi),s[0]=Pi.x,s[4]=ea.x,s[8]=Tn.x,s[1]=Pi.y,s[5]=ea.y,s[9]=Tn.y,s[2]=Pi.z,s[6]=ea.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],l=n[8],u=n[12],h=n[1],p=n[5],f=n[9],g=n[13],x=n[2],_=n[6],m=n[10],o=n[14],v=n[3],w=n[7],T=n[11],A=n[15],S=s[0],d=s[4],b=s[8],I=s[12],C=s[1],F=s[5],z=s[9],D=s[13],E=s[2],L=s[6],B=s[10],O=s[14],H=s[3],W=s[7],J=s[11],ie=s[15];return r[0]=a*S+c*C+l*E+u*H,r[4]=a*d+c*F+l*L+u*W,r[8]=a*b+c*z+l*B+u*J,r[12]=a*I+c*D+l*O+u*ie,r[1]=h*S+p*C+f*E+g*H,r[5]=h*d+p*F+f*L+g*W,r[9]=h*b+p*z+f*B+g*J,r[13]=h*I+p*D+f*O+g*ie,r[2]=x*S+_*C+m*E+o*H,r[6]=x*d+_*F+m*L+o*W,r[10]=x*b+_*z+m*B+o*J,r[14]=x*I+_*D+m*O+o*ie,r[3]=v*S+w*C+T*E+A*H,r[7]=v*d+w*F+T*L+A*W,r[11]=v*b+w*z+T*B+A*J,r[15]=v*I+w*D+T*O+A*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],l=e[9],u=e[13],h=e[2],p=e[6],f=e[10],g=e[14],x=e[3],_=e[7],m=e[11],o=e[15],v=l*g-u*f,w=c*g-u*p,T=c*f-l*p,A=a*g-u*h,S=a*f-l*h,d=a*p-c*h;return t*(_*v-m*w+o*T)-n*(x*v-m*A+o*S)+s*(x*w-_*A+o*d)-r*(x*T-_*S+m*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],l=e[2],u=e[6],h=e[10];return t*(a*h-c*u)-n*(r*h-c*l)+s*(r*u-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],l=e[6],u=e[7],h=e[8],p=e[9],f=e[10],g=e[11],x=e[12],_=e[13],m=e[14],o=e[15],v=t*c-n*a,w=t*l-s*a,T=t*u-r*a,A=n*l-s*c,S=n*u-r*c,d=s*u-r*l,b=h*_-p*x,I=h*m-f*x,C=h*o-g*x,F=p*m-f*_,z=p*o-g*_,D=f*o-g*m,E=v*D-w*z+T*F+A*C-S*I+d*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/E;return e[0]=(c*D-l*z+u*F)*L,e[1]=(s*z-n*D-r*F)*L,e[2]=(_*d-m*S+o*A)*L,e[3]=(f*S-p*d-g*A)*L,e[4]=(l*C-a*D-u*I)*L,e[5]=(t*D-s*C+r*I)*L,e[6]=(m*T-x*d-o*w)*L,e[7]=(h*d-f*T+g*w)*L,e[8]=(a*z-c*C+u*b)*L,e[9]=(n*C-t*z-r*b)*L,e[10]=(x*S-_*T+o*v)*L,e[11]=(p*T-h*S-g*v)*L,e[12]=(c*I-a*F-l*b)*L,e[13]=(t*F-n*I+s*b)*L,e[14]=(_*w-x*A-m*v)*L,e[15]=(h*A-p*w+f*v)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,l=e.z,u=r*a,h=r*c;return this.set(u*a+n,u*c-s*l,u*l+s*c,0,u*c+s*l,h*c+n,h*l-s*a,0,u*l-s*c,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,l=t._w,u=r+r,h=a+a,p=c+c,f=r*u,g=r*h,x=r*p,_=a*h,m=a*p,o=c*p,v=l*u,w=l*h,T=l*p,A=n.x,S=n.y,d=n.z;return s[0]=(1-(_+o))*A,s[1]=(g+T)*A,s[2]=(x-w)*A,s[3]=0,s[4]=(g-T)*S,s[5]=(1-(f+o))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(x+w)*d,s[9]=(m-v)*d,s[10]=(1-(f+_))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=bs.set(s[0],s[1],s[2]).length(),c=bs.set(s[4],s[5],s[6]).length(),l=bs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let u=1/a,h=1/c,p=1/l;return Gn.elements[0]*=u,Gn.elements[1]*=u,Gn.elements[2]*=u,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=p,Gn.elements[9]*=p,Gn.elements[10]*=p,t.setFromRotationMatrix(Gn),n.x=a,n.y=c,n.z=l,this}makePerspective(e,t,n,s,r,a,c=Nn,l=!1){let u=this.elements,h=2*r/(t-e),p=2*r/(n-s),f=(t+e)/(t-e),g=(n+s)/(n-s),x,_;if(l)x=r/(a-r),_=a*r/(a-r);else if(c===Nn)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(c===mr)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return u[0]=h,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=p,u[9]=g,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=Nn,l=!1){let u=this.elements,h=2/(t-e),p=2/(n-s),f=-(t+e)/(t-e),g=-(n+s)/(n-s),x,_;if(l)x=1/(a-r),_=a/(a-r);else if(c===Nn)x=-2/(a-r),_=-(a+r)/(a-r);else if(c===mr)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return u[0]=h,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=p,u[9]=0,u[13]=g,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};oo.prototype.isMatrix4=!0;var xt=oo,bs=new Y,Gn=new xt,Qd=new Y(0,0,0),ef=new Y(1,1,1),Pi=new Y,ea=new Y,Tn=new Y,vu=new xt,_u=new oi,Ni=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],l=s[1],u=s[5],h=s[9],p=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _u.setFromEuler(this),this.setFromQuaternion(_u,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ni.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tf=0,yu=new Y,ws=new oi,pi=new xt,ta=new Y,lr=new Y,nf=new Y,sf=new oi,Mu=new Y(1,0,0),Su=new Y(0,1,0),bu=new Y(0,0,1),wu={type:"added"},rf={type:"removed"},Ts={type:"childadded",child:null},wl={type:"childremoved",child:null},Tl=!0,Al=!0,qn=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new Ni,n=new oi,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new Ve}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=Tl,this.matrixWorldAutoUpdate=Al,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(Mu,e)}rotateY(e){return this.rotateOnAxis(Su,e)}rotateZ(e){return this.rotateOnAxis(bu,e)}translateOnAxis(e,t){return yu.copy(e).applyQuaternion(this.quaternion),this.position.add(yu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mu,e)}translateY(e){return this.translateOnAxis(Su,e)}translateZ(e){return this.translateOnAxis(bu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ta.copy(e):ta.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(lr,ta,this.up):pi.lookAt(ta,lr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(pi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Be("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wu),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null):Be("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rf),wl.child=e,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wu),Ts.child=e,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,nf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,sf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,l){return c[l.uuid]===void 0&&(c[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let l=c.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){let p=l[u];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let l=0,u=this.material.length;l<u;l++)c.push(r(e.materials,this.material[l]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let l=this.animations[c];s.animations.push(r(e.animations,l))}}if(t){let c=a(e.geometries),l=a(e.materials),u=a(e.textures),h=a(e.images),p=a(e.shapes),f=a(e.skeletons),g=a(e.animations),x=a(e.nodes);c.length>0&&(n.geometries=c),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(c){let l=[];for(let u in c){let h=c[u];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Tl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Al}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Al=e}};qn.DEFAULT_UP=new Y(0,1,0);var Rt=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},af={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),o=this._getHandJoint(u,_);m!==null&&(o.matrix.fromArray(m.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,o.jointRadius=m.radius),o.visible=m!==null}let h=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],f=h.position.distanceTo(p.position),g=.02,x=.005;u.inputState.pinching&&f>g+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=g-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(af)))}return c!==null&&(c.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ah={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},ss={h:0,s:0,l:0};function El(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=Yd(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=El(a,r,e+1/3),this.g=El(a,r,e),this.b=El(a,r,e-1/3)}return nt.colorSpaceToWorking(this,s),this}setStyle(e,t=Zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let n=Ah[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return nt.workingToColorSpace(sn.copy(this),e),Math.round(Qe(sn.r*255,0,255))*65536+Math.round(Qe(sn.g*255,0,255))*256+Math.round(Qe(sn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),c=Math.min(n,s,r),l,u,h=(c+a)/2;if(c===a)l=0,u=0;else{let p=a-c;switch(u=h<=.5?p/(a+c):p/(2-a-c),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=Zt){nt.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(ss),Vn.s===0&&(Vn.h=ss.h),ss.s===0&&(ss.h=Vn.h);let n=_l(Vn.h,ss.h,t),s=_l(Vn.s,ss.s,t),r=_l(Vn.l,ss.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new ke;ke.NAMES=Ah;var Ui=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ni,this.environmentIntensity=1,this.environmentRotation=new Ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new Y,mi=new Y,Cl=new Y,gi=new Y,As=new Y,Es=new Y,Tu=new Y,Rl=new Y,Pl=new Y,Il=new Y,Ll=new ft,Dl=new ft,Nl=new ft,xr=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),mi.subVectors(n,t),Cl.subVectors(e,t);let a=Hn.dot(Hn),c=Hn.dot(mi),l=Hn.dot(Cl),u=mi.dot(mi),h=mi.dot(Cl),p=a*u-c*c;if(p===0)return r.set(0,0,0),null;let f=1/p,g=(u*l-c*h)*f,x=(a*h-c*l)*f;return r.set(1-g-x,x,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,a,c,l){return this.getBarycoord(e,t,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(c,gi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ll.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ll.fromBufferAttribute(e,t),Dl.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ll,r.x),a.addScaledVector(Dl,r.y),a.addScaledVector(Nl,r.z),a}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),mi.subVectors(e,t),Hn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Hn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;As.subVectors(s,n),Es.subVectors(r,n),Rl.subVectors(e,n);let l=As.dot(Rl),u=Es.dot(Rl);if(l<=0&&u<=0)return t.copy(n);Pl.subVectors(e,s);let h=As.dot(Pl),p=Es.dot(Pl);if(h>=0&&p<=h)return t.copy(s);let f=l*p-h*u;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(As,a);Il.subVectors(e,r);let g=As.dot(Il),x=Es.dot(Il);if(x>=0&&g<=x)return t.copy(r);let _=g*u-l*x;if(_<=0&&u>=0&&x<=0)return c=u/(u-x),t.copy(n).addScaledVector(Es,c);let m=h*x-g*p;if(m<=0&&p-h>=0&&g-x>=0)return Tu.subVectors(r,s),c=(p-h)/(p-h+(g-x)),t.copy(s).addScaledVector(Tu,c);let o=1/(m+_+f);return a=_*o,c=f*o,t.copy(n).addScaledVector(As,a).addScaledVector(Es,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fi=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(cr),ia.subVectors(this.max,cr),Cs.subVectors(e.a,cr),Rs.subVectors(e.b,cr),Ps.subVectors(e.c,cr),!Ul(of,Cs,Rs,Ps,ia)))return!1;Ii.subVectors(Rs,Cs),Li.subVectors(Ps,Rs),rs.subVectors(Cs,Ps);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-rs.z,rs.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,rs.z,0,-rs.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-rs.y,rs.x,0];return Ul(t,Cs,Rs,Ps,ia)?(sa.crossVectors(Ii,Li),t=[sa.x,sa.y,sa.z],Ul(t,Cs,Rs,Ps,ia)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Wn=new Y,na=new Fi,Cs=new Y,Rs=new Y,Ps=new Y,Ii=new Y,Li=new Y,rs=new Y,cr=new Y,ia=new Y,sa=new Y,as=new Y,of=[1,0,0,0,1,0,0,0,1];function Ul(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){as.fromArray(i,r);let c=s.x*Math.abs(as.x)+s.y*Math.abs(as.y)+s.z*Math.abs(as.z),l=e.dot(as),u=t.dot(as),h=n.dot(as);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>c)return!1}return!0}var Ot=new Y,ra=new qe,lf=0,Ue=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=e!==void 0?Mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jd(e,this.array)}};var vr=class extends Ue{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _r=class extends Ue{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var vt=class extends Ue{constructor(e,t,n){super(new Float32Array(e),t,n)}},cf=new Fi,ur=new Y,Fl=new Y,hs=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):cf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ur.subVectors(e,this.center);let t=ur.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ur.copy(e.center).add(Fl)),this.expandByPoint(ur.copy(e.center).sub(Fl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uf=0,Ln=new xt,Ol=new qn,Is=new Y,An=new Fi,hr=new Fi,ni=new Y,aa=new Y,oa=new Y,Ut=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wd(e)?_r:vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return Ol.lookAt(e),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(aa.addVectors(this.boundingBox.min,An.min),oa.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(aa),this.boundingBox.expandByPoint(oa)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Be('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Be("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];hr.setFromBufferAttribute(c),this.morphTargetsRelative?(aa.addVectors(An.min,hr.min),oa.addVectors(An.max,hr.max),An.expandByPoint(aa),An.expandByPoint(oa)):(An.expandByPoint(hr.min),An.expandByPoint(hr.max))}An.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ni.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ni));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],l=this.morphTargetsRelative;for(let u=0,h=c.count;u<h;u++)ni.fromBufferAttribute(c,u),l&&(Is.fromBufferAttribute(e,u),ni.add(Is)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Be('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Be("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ue(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],l=[],u=new Uint8Array(n.count);for(let I=0;I<n.count;I++)c[I]=new Y,l[I]=new Y;let h=new Y,p=new Y,f=new Y,g=new qe,x=new qe,_=new qe,m=new Y,o=new Y;function v(I,C,F){u[I]=u[C]=u[F]=1,h.fromBufferAttribute(n,I),p.fromBufferAttribute(n,C),f.fromBufferAttribute(n,F),g.fromBufferAttribute(r,I),x.fromBufferAttribute(r,C),_.fromBufferAttribute(r,F),p.sub(h),f.sub(h),x.sub(g),_.sub(g);let z=1/(x.x*_.y-_.x*x.y);isFinite(z)&&(m.copy(p).multiplyScalar(_.y).addScaledVector(f,-x.y).multiplyScalar(z),o.copy(f).multiplyScalar(x.x).addScaledVector(p,-_.x).multiplyScalar(z),c[I].add(m),c[C].add(m),c[F].add(m),l[I].add(o),l[C].add(o),l[F].add(o))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,C=w.length;I<C;++I){let F=w[I],z=F.start,D=F.count;for(let E=z,L=Math.min(e.count,z+D);E<L;E+=3)v(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let T=new Y,A=new Y,S=new Y,d=new Y;function b(I){S.fromBufferAttribute(s,I),d.copy(S);let C=c[I];T.copy(C),T.sub(S.multiplyScalar(S.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),A.crossVectors(d,C);let z=A.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,z)}for(let I=0,C=n.count;I<C;++I)u[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ue(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let s=new Y,r=new Y,a=new Y,c=new Y,l=new Y,u=new Y,h=new Y,p=new Y;if(e)for(let f=0,g=e.count;f<g;f+=3){let x=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,m),c.add(h),l.add(h),u.add(h),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(c,l){let u=c.array,h=c.itemSize,p=c.normalized,f=new u.constructor(l.length*h),g=0,x=0;for(let _=0,m=l.length;_<m;_++){c.isInterleavedBufferAttribute?g=l[_]*c.data.stride+c.offset:g=l[_]*h;for(let o=0;o<h;o++)f[x++]=u[g++]}return new Ue(f,h,p)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let l=s[c],u=e(l,n);t.setAttribute(c,u)}let r=this.morphAttributes;for(let c in r){let l=[],u=r[c];for(let h=0,p=u.length;h<p;h++){let f=u[h],g=e(f,n);l.push(g)}t.morphAttributes[c]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,l=a.length;c<l;c++){let u=a[c];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],h=[];for(let p=0,f=u.length;p<f;p++){let g=u[p];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(t))}let r=e.morphAttributes;for(let u in r){let h=[],p=r[u];for(let f=0,g=p.length;f<g;f++)h.push(p[f].clone(t));this.morphAttributes[u]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let u=0,h=a.length;u<h;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bl=new Y,hf=new Y,df=new Ve,Xn=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bl.subVectors(n,t).cross(hf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||df.getNormalMatrix(e),s=this.coplanarPoint(Bl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ff=0,Oi=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=qi,this.side=Yn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kl,this.blendDst=jl,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let l=r[c];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vi=new Y,zl=new Y,la=new Y,ca=new Y,yr=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vi.copy(this.origin).addScaledVector(this.direction,t),vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zl.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),ca.copy(this.origin).sub(zl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(la),c=ca.dot(this.direction),l=-ca.dot(la),u=ca.lengthSq(),h=Math.abs(1-a*a),p,f,g,x;if(h>0)if(p=a*l-c,f=a*c-l,x=r*h,p>=0)if(f>=-x)if(f<=x){let _=1/h;p*=_,f*=_,g=p*(p+a*f+2*c)+f*(a*p+f+2*l)+u}else f=r,p=Math.max(0,-(a*f+c)),g=-p*p+f*(f+2*l)+u;else f=-r,p=Math.max(0,-(a*f+c)),g=-p*p+f*(f+2*l)+u;else f<=-x?(p=Math.max(0,-(-a*r+c)),f=p>0?-r:Math.min(Math.max(-r,-l),r),g=-p*p+f*(f+2*l)+u):f<=x?(p=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+u):(p=Math.max(0,-(a*r+c)),f=p>0?r:Math.min(Math.max(-r,-l),r),g=-p*p+f*(f+2*l)+u);else f=a>0?-r:r,p=Math.max(0,-(a*f+c)),g=-p*p+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(zl).addScaledVector(la,f),g}intersectSphere(e,t){if(e.radius<0)return null;vi.subVectors(e.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,l=n+a;return l<0?null:c<0?this.at(l,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,l,u=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,s=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,s=(e.min.x-f.x)*u),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(c=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(c=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),n>l||c>s)||((c>n||n!==n)&&(n=c),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,vi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,c=this.direction,l=c.x,u=c.y,h=c.z,p=e.x-a.x,f=e.y-a.y,g=e.z-a.z,x=t.x-a.x,_=t.y-a.y,m=t.z-a.z,o=n.x-a.x,v=n.y-a.y,w=n.z-a.z,T=Math.abs(l),A=Math.abs(u),S=Math.abs(h),d,b,I,C,F,z,D,E,L,B,O,H;if(T>=A&&T>=S?(I=l,z=p,L=x,H=o,l>=0?(d=u,b=h,C=f,F=g,D=_,E=m,B=v,O=w):(d=h,b=u,C=g,F=f,D=m,E=_,B=w,O=v)):A>=S?(I=u,z=f,L=_,H=v,u>=0?(d=h,b=l,C=g,F=p,D=m,E=x,B=w,O=o):(d=l,b=h,C=p,F=g,D=x,E=m,B=o,O=w)):(I=h,z=g,L=m,H=w,h>=0?(d=l,b=u,C=p,F=f,D=x,E=_,B=o,O=v):(d=u,b=l,C=f,F=p,D=_,E=x,B=v,O=o)),I===0)return null;let W=d/I,J=b/I,ie=1/I,se=C-W*z,Se=F-J*z,U=D-W*L,ne=E-J*L,te=B-W*H,ve=O-J*H,re=te*ne-ve*U,Ce=se*ve-Se*te,st=U*Se-ne*se;if(s){if(re<0||Ce<0||st<0)return null}else if((re<0||Ce<0||st<0)&&(re>0||Ce>0||st>0))return null;let we=re+Ce+st;if(we===0)return null;let Ye=ie*(re*z+Ce*L+st*H);return(we>0?Ye<0:Ye>0)?null:this.at(Ye/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bi=class extends Oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ni,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Au=new xt,os=new yr,ua=new hs,Eu=new Y,ha=new Y,da=new Y,fa=new Y,Cu=new Y,Ru=new Y,Pu=new Y,pa=new qe,ma=new qe,ga=new qe,kl=new ft,xa=new ft,Iu=new Y,va=new Y,Ge=class extends qn{constructor(e=new Ut,t=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){xa.setScalar(0);for(let u=0,h=a.length;u<h;u++){let p=l[u];p!==0&&(kl.fromBufferAttribute(a[u],t),c?xa.addScaledVector(kl,p):xa.addScaledVector(kl.sub(n),p))}n.add(xa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(r),os.copy(e.ray).recast(e.near),!(ua.containsPoint(os.origin)===!1&&(os.intersectSphere(ua,Eu)===null||os.origin.distanceToSquared(Eu)>(e.far-e.near)**2))&&(Au.copy(r).invert(),os.copy(e.ray).applyMatrix4(Au),!(n.boundingBox!==null&&os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,os)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,l=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,g=r.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,_=f.length;x<_;x++){let m=f[x],o=a[m.materialIndex],v=Math.max(m.start,g.start),w=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let T=v,A=w;T<A;T+=3){let S=c.getX(T),d=c.getX(T+1),b=c.getX(T+2);s=_a(this,o,e,n,u,h,p,S,d,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(c.count,g.start+g.count);for(let m=x,o=_;m<o;m+=3){let v=c.getX(m),w=c.getX(m+1),T=c.getX(m+2);s=_a(this,a,e,n,u,h,p,v,w,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=f.length;x<_;x++){let m=f[x],o=a[m.materialIndex],v=Math.max(m.start,g.start),w=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let T=v,A=w;T<A;T+=3){let S=T,d=T+1,b=T+2;s=_a(this,o,e,n,u,h,p,S,d,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let m=x,o=_;m<o;m+=3){let v=m,w=m+1,T=m+2;s=_a(this,a,e,n,u,h,p,v,w,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function pf(i,e,t,n,s,r,a,c){let l;if(e.side===$t?l=n.intersectTriangle(a,r,s,!0,c):l=n.intersectTriangle(s,r,a,e.side===Yn,c),l===null)return null;va.copy(c),va.applyMatrix4(i.matrixWorld);let u=t.ray.origin.distanceTo(va);return u<t.near||u>t.far?null:{distance:u,point:va.clone(),object:i}}function _a(i,e,t,n,s,r,a,c,l,u){i.getVertexAttribute("position",c,ha),i.getVertexAttribute("position",l,da),i.getVertexAttribute("position",u,fa);let h=pf(i,e,t,n,ha,da,fa,Iu);if(h){let p=new Y;xr.getBarycoord(Iu,ha,da,fa,p),s&&(i.getVertexAttribute("uv",c,pa),i.getVertexAttribute("uv",l,ma),i.getVertexAttribute("uv",u,ga),h.uv=new qe().addScaledVector(pa,p.x).addScaledVector(ma,p.y).addScaledVector(ga,p.z)),r&&(i.getVertexAttribute("uv1",c,pa),i.getVertexAttribute("uv1",l,ma),i.getVertexAttribute("uv1",u,ga),h.uv1=new qe().addScaledVector(pa,p.x).addScaledVector(ma,p.y).addScaledVector(ga,p.z)),a&&(i.getVertexAttribute("normal",c,Cu),i.getVertexAttribute("normal",l,Ru),i.getVertexAttribute("normal",u,Pu),h.normal=new Y().addScaledVector(Cu,p.x).addScaledVector(Ru,p.y).addScaledVector(Pu,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:c,b:l,c:u,normal:new Y,materialIndex:0};xr.getNormal(ha,da,fa,f.normal),h.face=f,h.barycoord=p}return h}var zi=class extends an{constructor(e=null,t=1,n=1,s,r,a,c,l,u=Pt,h=Pt,p,f){super(null,a,c,l,u,h,s,r,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ct=class extends Ue{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ls=new hs,mf=new qe(.5,.5),ya=new Y,ds=class{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],l=r[2],u=r[3],h=r[4],p=r[5],f=r[6],g=r[7],x=r[8],_=r[9],m=r[10],o=r[11],v=r[12],w=r[13],T=r[14],A=r[15];if(s[0].setComponents(u-a,g-h,o-x,A-v).normalize(),s[1].setComponents(u+a,g+h,o+x,A+v).normalize(),s[2].setComponents(u+c,g+p,o+_,A+w).normalize(),s[3].setComponents(u-c,g-p,o-_,A-w).normalize(),n)s[4].setComponents(l,f,m,T).normalize(),s[5].setComponents(u-l,g-f,o-m,A-T).normalize();else if(s[4].setComponents(u-l,g-f,o-m,A-T).normalize(),t===Nn)s[5].setComponents(u+l,g+f,o+m,A+T).normalize();else if(t===mr)s[5].setComponents(l,f,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(e){ls.center.set(0,0,0);let t=mf.distanceTo(e.center);return ls.radius=.7071067811865476+t,ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ya.x=s.normal.x>0?e.max.x:e.min.x,ya.y=s.normal.y>0?e.max.y:e.min.y,ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new xt,Ha=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ds),n[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ds),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hs=class extends Oi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wa=new Y,Xa=new Y,Du=new xt,dr=new yr,Ma=new hs,Gl=new Y,Nu=new Y,qa=class extends qn{constructor(e=new Ut,t=new Hs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Wa.fromBufferAttribute(t,s-1),Xa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Wa.distanceTo(Xa);e.setAttribute("lineDistance",new vt(n,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ma.copy(n.boundingSphere),Ma.applyMatrix4(s),Ma.radius+=r,e.ray.intersectsSphere(Ma)===!1)return;Du.copy(s).invert(),dr.copy(e.ray).applyMatrix4(Du);let c=r/s.getMaxScaleOnAxis(),l=c*c,u=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let g=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let _=g,m=x-1;_<m;_+=u){let o=h.getX(_),v=h.getX(_+1),w=Sa(this,e,dr,l,o,v,_);w&&t.push(w)}if(this.isLineLoop){let _=h.getX(x-1),m=h.getX(g),o=Sa(this,e,dr,l,_,m,x-1);o&&t.push(o)}}else{let g=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let _=g,m=x-1;_<m;_+=u){let o=Sa(this,e,dr,l,_,_+1,_);o&&t.push(o)}if(this.isLineLoop){let _=Sa(this,e,dr,l,x-1,g,x-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}};function Sa(i,e,t,n,s,r,a){let c=i.geometry.attributes.position;if(Wa.fromBufferAttribute(c,s),Xa.fromBufferAttribute(c,r),t.distanceSqToSegment(Wa,Xa,Gl,Nu)>n)return;Gl.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(Gl);if(!(u<e.near||u>e.far))return{distance:u,point:Nu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Uu=new Y,Fu=new Y,Mr=class extends qa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Uu.fromBufferAttribute(t,s),Fu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Uu.distanceTo(Fu);e.setAttribute("lineDistance",new vt(n,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sr=class extends an{constructor(e=[],t=Si,n,s,r,a,c,l,u,h){super(e,t,n,s,r,a,c,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},br=class extends an{constructor(e,t,n,s,r,a,c,l,u){super(e,t,n,s,r,a,c,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends an{constructor(e,t,n=Zn,s,r,a,c=Pt,l=Pt,u,h=ri,p=1){if(h!==ri&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,s,r,a,c,l,h,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wr=class extends Mi{constructor(e,t=Zn,n=Si,s,r,a=Pt,c=Pt,l,u=ri){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,c,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tr=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ki=class i extends Ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],h=[],p=[],f=0,g=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new vt(u,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(p,2));function x(_,m,o,v,w,T,A,S,d,b,I){let C=T/d,F=A/b,z=T/2,D=A/2,E=S/2,L=d+1,B=b+1,O=0,H=0,W=new Y;for(let J=0;J<B;J++){let ie=J*F-D;for(let se=0;se<L;se++){let Se=se*C-z;W[_]=Se*v,W[m]=ie*w,W[o]=E,u.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[o]=S>0?1:-1,h.push(W.x,W.y,W.z),p.push(se/d),p.push(1-J/b),O+=1}}for(let J=0;J<b;J++)for(let ie=0;ie<d;ie++){let se=f+ie+L*J,Se=f+ie+L*(J+1),U=f+(ie+1)+L*(J+1),ne=f+(ie+1)+L*J;l.push(se,Se,ne),l.push(Se,U,ne),H+=6}c.addGroup(g,H,I),g+=H,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ar=class i extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],c=[],l=[],u=new Y,h=new qe;a.push(0,0,0),c.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=t;p++,f+=3){let g=n+p/t*s;u.x=e*Math.cos(g),u.y=e*Math.sin(g),a.push(u.x,u.y,u.z),c.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new vt(a,3)),this.setAttribute("normal",new vt(c,3)),this.setAttribute("uv",new vt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Sn=class i extends Ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,c=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],g=[],x=0,_=[],m=n/2,o=0;v(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new vt(p,3)),this.setAttribute("normal",new vt(f,3)),this.setAttribute("uv",new vt(g,2));function v(){let T=new Y,A=new Y,S=0,d=(t-e)/n;for(let b=0;b<=r;b++){let I=[],C=b/r,F=C*(t-e)+e;for(let z=0;z<=s;z++){let D=z/s,E=D*l+c,L=Math.sin(E),B=Math.cos(E);A.x=F*L,A.y=-C*n+m,A.z=F*B,p.push(A.x,A.y,A.z),T.set(L,d,B).normalize(),f.push(T.x,T.y,T.z),g.push(D,1-C),I.push(x++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let C=_[I][b],F=_[I+1][b],z=_[I+1][b+1],D=_[I][b+1];(e>0||I!==0)&&(h.push(C,F,D),S+=3),(t>0||I!==r-1)&&(h.push(F,z,D),S+=3)}u.addGroup(o,S,0),o+=S}function w(T){let A=x,S=new qe,d=new Y,b=0,I=T===!0?e:t,C=T===!0?1:-1;for(let z=1;z<=s;z++)p.push(0,m*C,0),f.push(0,C,0),g.push(.5,.5),x++;let F=x;for(let z=0;z<=s;z++){let E=z/s*l+c,L=Math.cos(E),B=Math.sin(E);d.x=I*B,d.y=m*C,d.z=I*L,p.push(d.x,d.y,d.z),f.push(0,C,0),S.x=L*.5+.5,S.y=B*.5*C+.5,g.push(S.x,S.y),x++}for(let z=0;z<s;z++){let D=A+z,E=F+z;T===!0?h.push(E,E+1,D):h.push(E+1,E,D),b+=3}u.addGroup(o,b,T===!0?1:2),o+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var on=class i extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),l=Math.floor(s),u=c+1,h=l+1,p=e/c,f=t/l,g=[],x=[],_=[],m=[];for(let o=0;o<h;o++){let v=o*f-a;for(let w=0;w<u;w++){let T=w*p-r;x.push(T,-v,0),_.push(0,0,1),m.push(w/c),m.push(1-o/l)}}for(let o=0;o<l;o++)for(let v=0;v<c;v++){let w=v+u*o,T=v+u*(o+1),A=v+1+u*(o+1),S=v+1+u*o;g.push(w,T,S),g.push(T,A,S)}this.setIndex(g),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Er=class i extends Ut{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let c=[],l=[],u=[],h=[],p=e,f=(t-e)/s,g=new Y,x=new qe;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let o=r+m/n*a;g.x=p*Math.cos(o),g.y=p*Math.sin(o),l.push(g.x,g.y,g.z),u.push(0,0,1),x.x=(g.x/t+1)/2,x.y=(g.y/t+1)/2,h.push(x.x,x.y)}p+=f}for(let _=0;_<s;_++){let m=_*(n+1);for(let o=0;o<n;o++){let v=o+m,w=v,T=v+n+1,A=v+n+2,S=v+1;c.push(w,T,S),c.push(T,A,S)}}this.setIndex(c),this.setAttribute("position",new vt(l,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Ws=class i extends Ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+c,Math.PI),u=0,h=[],p=new Y,f=new Y,g=[],x=[],_=[],m=[];for(let o=0;o<=n;o++){let v=[],w=o/n,T=a+w*c,A=e*Math.cos(T),S=Math.sqrt(e*e-A*A),d=0;o===0&&a===0?d=.5/t:o===n&&l===Math.PI&&(d=-.5/t);for(let b=0;b<=t;b++){let I=b/t,C=s+I*r;p.x=-S*Math.cos(C),p.y=A,p.z=S*Math.sin(C),x.push(p.x,p.y,p.z),f.copy(p).normalize(),_.push(f.x,f.y,f.z),m.push(I+d,1-w),v.push(u++)}h.push(v)}for(let o=0;o<n;o++)for(let v=0;v<t;v++){let w=h[o][v+1],T=h[o][v],A=h[o+1][v],S=h[o+1][v+1];(o!==0||a>0)&&g.push(w,T,S),(o!==n-1||l<Math.PI)&&g.push(T,A,S)}this.setIndex(g),this.setAttribute("position",new vt(x,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function xs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ou(s))s.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=xs(i[t]);for(let s in n)e[s]=n[s]}return e}function Ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Sc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Eh={clone:xs,merge:cn},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends Oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=vf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xs(e.uniforms),this.uniformsGroups=gf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ya=class extends it{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Za=class extends Oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ja=class extends Oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ls(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ba(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$a=class extends Gi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],l=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case Wl:r=e,c=2*t-n;break;case Xl:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:a=e,l=2*n-t;break;case Xl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let u=(n-t)*.5,h=this.valueSize;this._weightPrev=u/(t-c),this._weightNext=u/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=e*c,u=l-c,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,g=this._weightNext,x=(n-t)/(s-t),_=x*x,m=_*x,o=-f*m+2*f*_-f*x,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*x+1,w=(-1-g)*m+(1.5+g)*_+.5*x,T=g*m-g*_;for(let A=0;A!==c;++A)r[A]=o*a[h+A]+v*a[u+A]+w*a[l+A]+T*a[p+A];return r}},Ka=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=e*c,u=l-c,h=(n-t)/(s-t),p=1-h;for(let f=0;f!==c;++f)r[f]=a[u+f]*p+a[l+f]*h;return r}},ja=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qa=class extends Gi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=e*c,u=l-c,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-t)/(s-t),_=1-x;for(let m=0;m!==c;++m)r[m]=a[u+m]*_+a[l+m]*x;return r}let f=c*2,g=e-1;for(let x=0;x!==c;++x){let _=a[u+x],m=a[l+x],o=g*f+x*2,v=p[o],w=p[o+1],T=e*f+x*2,A=h[T],S=h[T+1],d=yf(n,t,v,A,s);r[x]=Ch(d,_,w,S,m)}return r}};function Ch(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function _f(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function yf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let c=Ch(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let l=_f(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-c/l))}return r}var En=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ls(t,this.TimeBufferType),this.values=Ls(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ls(e.times,Array),values:Ls(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ba(e.settings)&&(n.settings={inTangents:Ls(e.settings.inTangents,Array),outTangents:Ls(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ja(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $a(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Qa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case Ba:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break;case Vl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ne("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ea;case this.InterpolantFactoryMethodBezier:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ba(this.settings)&&(Bu(this.settings.inTangents,e),Bu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ba(this.settings)&&(zu(this.settings.inTangents,e),zu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Be("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Be("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let l=n[c];if(typeof l=="number"&&isNaN(l)){Be("KeyframeTrack: Time is not a valid number.",this,c,l),e=!1;break}if(a!==null&&a>l){Be("KeyframeTrack: Out of order keys.",this,c,l,a),e=!1;break}a=l}if(s!==void 0&&qd(s))for(let c=0,l=s.length;c!==l;++c){let u=s[c];if(isNaN(u)){Be("KeyframeTrack: Value is not a valid number.",this,c,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ea,r=e.length-1,a=1;for(let c=1;c<r;++c){let l=!1,u=e[c],h=e[c+1];if(u!==h&&(c!==1||u!==e[0]))if(s)l=!0;else{let p=c*n,f=p-n,g=p+n;for(let x=0;x!==n;++x){let _=t[p+x];if(_!==t[f+x]||_!==t[g+x]){l=!0;break}}}if(l){if(c!==a){e[a]=e[c];let p=c*n,f=a*n;for(let g=0;g!==n;++g)t[f+g]=t[p+g]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,l=a*n,u=0;u!==n;++u)t[l+u]=t[c+u];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ba(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Ba;var Vi=class extends En{constructor(e,t,n){super(e,t,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=fr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};eo.prototype.ValueTypeName="color";var to=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};to.prototype.ValueTypeName="number";var no=class extends Gi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,l=(n-t)/(s-t),u=e*c;for(let h=u+c;u!==h;u+=4)oi.slerpFlat(r,0,a,u-c,a,u,l);return r}},Cr=class extends En{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends En{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=fr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var io=class extends En{constructor(e,t,n,s){super(e,t,n,s)}};io.prototype.ValueTypeName="vector";var Ra={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ku(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ku(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ku(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var so=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){c++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,c),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return u.push(h,p),this},this.removeHandler=function(h){let p=u.indexOf(h);return p!==-1&&u.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=u.length;p<f;p+=2){let g=u[p],x=u[p+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rh=new so,Xs=class{constructor(e){this.manager=e!==void 0?e:Rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ds=new WeakMap,ro=class extends Xs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ra.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let p=Ds.get(a);p===void 0&&(p=[],Ds.set(a,p)),p.push({onLoad:t,onError:s})}return a}let c=zs("img");function l(){h(),t&&t(this);let p=Ds.get(this)||[];for(let f=0;f<p.length;f++){let g=p[f];g.onLoad&&g.onLoad(this)}Ds.delete(this),r.manager.itemEnd(e)}function u(p){h(),s&&s(p),Ra.remove(`image:${e}`);let f=Ds.get(this)||[];for(let g=0;g<f.length;g++){let x=f[g];x.onError&&x.onError(p)}Ds.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){c.removeEventListener("load",l,!1),c.removeEventListener("error",u,!1)}return c.addEventListener("load",l,!1),c.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Ra.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Rr=class extends Xs{constructor(e){super(e)}load(e,t,n,s){let r=new an,a=new ro(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var wa=new Y,Ta=new oi,ii=new Y,Pr=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wa,Ta,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ta,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wa,Ta,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ta,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Di=new Y,Gu=new qe,Vu=new qe,rn=class extends Pr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return za*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Gu,Vu),t.subVectors(Vu,Gu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wi=class extends Pr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,c-=h*this.view.offsetY,l=c-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var ln=class extends Ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ns=-90,Us=1,Xi=class extends qn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(Ns,Us,e,t);s.layers=this.layers,this.add(s);let r=new rn(Ns,Us,e,t);r.layers=this.layers,this.add(r);let a=new rn(Ns,Us,e,t);a.layers=this.layers,this.add(a);let c=new rn(Ns,Us,e,t);c.layers=this.layers,this.add(c);let l=new rn(Ns,Us,e,t);l.layers=this.layers,this.add(l);let u=new rn(Ns,Us,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,l]=t;for(let u of t)this.remove(u);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,l,u,h]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,f,g),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ao=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var bc="\\[\\]\\.:\\/",Mf=new RegExp("["+bc+"]","g"),wc="[^"+bc+"]",Sf="[^"+bc.replace("\\.","")+"]",bf=/((?:WC+[\/:])*)/.source.replace("WC",wc),wf=/(WCOD+)?/.source.replace("WCOD",Sf),Tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),Af=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),Ef=new RegExp("^"+bf+wf+Tf+Af+"$"),Cf=["material","materials","bones","map"],Aa=["__proto__","constructor","prototype"],ql=class{constructor(e,t,n){let s=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Mf,"")}static parseTrackName(e){let t=Ef.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let l=n(c.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(Aa.includes(n)||Aa.includes(t.objectIndex)||Aa.includes(s)||Aa.includes(r)){Be("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=t.objectIndex;switch(n){case"materials":if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Be("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Be("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===u){u=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Be("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Be("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Be("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){Be("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let a=e[s];if(a===void 0){let u=t.nodeName;Be("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Be("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Be("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=ql;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zx=new Float32Array(1);var Pc=class Pc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Pc.prototype.isMatrix2=!0;var Yl=Pc;var _i=Rf();function Rf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let u=l-127;u<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):u<-14?(n[l]=1024>>-u-14,n[l|256]=1024>>-u-14|32768,s[l]=-u-1,s[l|256]=-u-1):u<=15?(n[l]=u+15<<10,n[l|256]=u+15<<10|32768,s[l]=13,s[l|256]=13):u<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let l=1;l<1024;++l){let u=l<<13,h=0;for(;(u&8388608)===0;)u<<=1,h-=8388608;u&=-8388609,h+=947912704,r[l]=u|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(c[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function Pf(i){Math.abs(i)>65504&&Ne("DataUtils.toHalfFloat(): Value out of range."),i=Qe(i,-65504,65504),_i.floatView[0]=i;let e=_i.uint32View[0],t=e>>23&511;return _i.baseTable[t]+((e&8388607)>>_i.shiftTable[t])}function If(i){let e=i>>10;return _i.uint32View[0]=_i.mantissaTable[_i.offsetTable[e]+(i&1023)]+_i.exponentTable[e],_i.floatView[0]}var Ir=class{static toHalfFloat(e){return Pf(e)}static fromHalfFloat(e){return If(e)}};function Tc(i,e,t,n){let s=Lf(n);switch(t){case fc:return i*e;case mc:return i*e/s.components*s.byteLength;case fo:return i*e/s.components*s.byteLength;case Zi:return i*e*2/s.components*s.byteLength;case po:return i*e*2/s.components*s.byteLength;case pc:return i*e*3/s.components*s.byteLength;case vn:return i*e*4/s.components*s.byteLength;case mo:return i*e*4/s.components*s.byteLength;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Or:case Br:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:case _o:return Math.max(i,16)*Math.max(e,8)/4;case go:case vo:return Math.max(i,8)*Math.max(e,8)/2;case yo:case Mo:case bo:case wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case So:case zr:case To:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Co:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Po:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ko:case Go:case Vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ho:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kr:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lf(i){switch(i){case xn:case cc:return{byteLength:1,components:1};case Ys:case uc:case Kt:return{byteLength:2,components:1};case uo:case ho:return{byteLength:2,components:4};case Zn:case co:case bn:return{byteLength:4,components:1};case hc:case dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Kh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Uf(i){let e=new WeakMap;function t(l,u){let h=l.array,p=l.usage,f=h.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,h,p),l.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,u,h){let p=u.array,f=u.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,p);else{f.sort(s);let g=0;for(let x=1;x<f.length;x++){let _=f[g],m=f[x];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++g,f[g]=m)}f.length=g+1;for(let x=0,_=f.length;x<_;x++){let m=f[x];i.bufferSubData(h,m.start*p.BYTES_PER_ELEMENT,p,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(i.deleteBuffer(u.buffer),e.delete(l))}function c(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,u));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,u),h.version=l.version}}return{get:r,remove:a,update:c}}var Ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Of=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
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
#endif`,Hf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wf=`#ifdef USE_BATCHING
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
#endif`,Xf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ap=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ep=`#ifdef USE_ANISOTROPY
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
#endif`,Cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lp=`PhysicalMaterial material;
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
#endif`,Dp=`uniform sampler2D dfgLUT;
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
}`,Np=`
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
#endif`,Up=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Op=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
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
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sm=`#ifdef USE_NORMALMAP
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
#endif`,rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ym=`float getShadowMask() {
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
}`,Mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rm=`#ifdef USE_TRANSMISSION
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
#endif`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform float backgroundBlurriness;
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Vm=`#if DEPTH_PACKING == 3200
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
}`,Hm=`#define DISTANCE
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
}`,Wm=`#define DISTANCE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`uniform float scale;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,jm=`#define LAMBERT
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
}`,Qm=`#define MATCAP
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
}`,e0=`#define MATCAP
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
}`,t0=`#define NORMAL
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
}`,n0=`#define NORMAL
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
}`,i0=`#define PHONG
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
}`,s0=`#define PHONG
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
}`,r0=`#define STANDARD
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
}`,a0=`#define STANDARD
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
}`,o0=`#define TOON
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
}`,l0=`#define TOON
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
}`,c0=`uniform float size;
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
}`,u0=`uniform vec3 diffuse;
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
}`,h0=`#include <common>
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
}`,d0=`uniform vec3 color;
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
}`,f0=`uniform float rotation;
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
}`,p0=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Ff,alphahash_pars_fragment:Of,alphamap_fragment:Bf,alphamap_pars_fragment:zf,alphatest_fragment:kf,alphatest_pars_fragment:Gf,aomap_fragment:Vf,aomap_pars_fragment:Hf,batching_pars_vertex:Wf,batching_vertex:Xf,begin_vertex:qf,beginnormal_vertex:Yf,bsdfs:Zf,iridescence_fragment:Jf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Kf,clipping_planes_pars_fragment:jf,clipping_planes_pars_vertex:Qf,clipping_planes_vertex:ep,color_fragment:tp,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,defaultnormal_vertex:ap,displacementmap_pars_vertex:op,displacementmap_vertex:lp,emissivemap_fragment:cp,emissivemap_pars_fragment:up,colorspace_fragment:hp,colorspace_pars_fragment:dp,envmap_fragment:fp,envmap_common_pars_fragment:pp,envmap_pars_fragment:mp,envmap_pars_vertex:gp,envmap_physical_pars_fragment:Ep,envmap_vertex:xp,fog_vertex:vp,fog_pars_vertex:_p,fog_fragment:yp,fog_pars_fragment:Mp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:bp,lights_lambert_fragment:wp,lights_lambert_pars_fragment:Tp,lights_pars_begin:Ap,lights_toon_fragment:Cp,lights_toon_pars_fragment:Rp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Lp,lights_physical_pars_fragment:Dp,lights_fragment_begin:Np,lights_fragment_maps:Up,lights_fragment_end:Fp,lightprobes_pars_fragment:Op,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:Gp,map_fragment:Vp,map_pars_fragment:Hp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Zp,morphcolor_vertex:Jp,morphnormal_vertex:$p,morphtarget_pars_vertex:Kp,morphtarget_vertex:jp,normal_fragment_begin:Qp,normal_fragment_maps:em,normal_pars_fragment:tm,normal_pars_vertex:nm,normal_vertex:im,normalmap_pars_fragment:sm,clearcoat_normal_fragment_begin:rm,clearcoat_normal_fragment_maps:am,clearcoat_pars_fragment:om,iridescence_pars_fragment:lm,opaque_fragment:cm,packing:um,premultiplied_alpha_fragment:hm,project_vertex:dm,dithering_fragment:fm,dithering_pars_fragment:pm,roughnessmap_fragment:mm,roughnessmap_pars_fragment:gm,shadowmap_pars_fragment:xm,shadowmap_pars_vertex:vm,shadowmap_vertex:_m,shadowmask_pars_fragment:ym,skinbase_vertex:Mm,skinning_pars_vertex:Sm,skinning_vertex:bm,skinnormal_vertex:wm,specularmap_fragment:Tm,specularmap_pars_fragment:Am,tonemapping_fragment:Em,tonemapping_pars_fragment:Cm,transmission_fragment:Rm,transmission_pars_fragment:Pm,uv_pars_fragment:Im,uv_pars_vertex:Lm,uv_vertex:Dm,worldpos_vertex:Nm,background_vert:Um,background_frag:Fm,backgroundCube_vert:Om,backgroundCube_frag:Bm,cube_vert:zm,cube_frag:km,depth_vert:Gm,depth_frag:Vm,distance_vert:Hm,distance_frag:Wm,equirect_vert:Xm,equirect_frag:qm,linedashed_vert:Ym,linedashed_frag:Zm,meshbasic_vert:Jm,meshbasic_frag:$m,meshlambert_vert:Km,meshlambert_frag:jm,meshmatcap_vert:Qm,meshmatcap_frag:e0,meshnormal_vert:t0,meshnormal_frag:n0,meshphong_vert:i0,meshphong_frag:s0,meshphysical_vert:r0,meshphysical_frag:a0,meshtoon_vert:o0,meshtoon_frag:l0,points_vert:c0,points_frag:u0,shadow_vert:h0,shadow_frag:d0,sprite_vert:f0,sprite_frag:p0},vs=class extends Vt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new it({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:fs});r.uniforms.tEquirect.value=t;let a=new Ge(s,r),c=t.minFilter;return t.minFilter===Fn&&(t.minFilter=Et),new Xi(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Jo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xi(1,10,null),this._boxMesh=new Ge(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Si||e.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ph(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ph(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function $o(i,e,t){return new vs(i,{minFilter:Fn,generateMipmaps:e,type:Kt,colorSpace:cs,depthBuffer:t})}function Js(i,e,t){return new it({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:$t,blending:fs,depthTest:!1,depthWrite:!1})}function Ph(i){return Js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ih(i){return Js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var m0=256,Lh=256,g0=512,Dc=class{constructor(e){this._cubeMapGenerator=new Jo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qo(6/r),16),m0),c=Math.min(2*a,Lh),l=2/c,u=2/a,h=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$o(a,!1,!1),n.texture.minFilter=Et);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=x0());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(p.width/c),f.sourceSize.value=c,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Si||e.mapping===Yi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(qo(s),Lh),g0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$o(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function x0(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Me={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},ui={basic:{uniforms:cn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:cn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:cn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:cn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:cn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ke(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:cn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:cn([Me.points,Me.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:cn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:cn([Me.common,Me.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:cn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:cn([Me.sprite,Me.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:cn([Me.common,Me.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:cn([Me.lights,Me.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};ui.physical={uniforms:cn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Yo={r:0,b:0,g:0},v0=new xt,jh=new Ve;jh.set(-1,0,0,0,1,0,0,0,1);function _0(i,e,t,n,s,r){let a=new ke(0),c=s===!0?0:1,l,u,h=null,p=0,f=null,g=new WeakMap,x=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let d=S.mapping;(d===Si||d===Yi||d===Dr||d===Nr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(A):S=e.get(S)}return S}function m(A){let S=A.background,d=g.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},g.set(A,d));let b=A.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new Dc(i)),d.renderTarget=x.fromTexture(S,b,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function o(A){let S=!1,d=_(A);d===null?w(a,c):d&&d.isColor&&(w(d,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,S){let d=_(S);d&&d.isCubeTexture?(u===void 0&&(u=new Ge(new ki(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:xs(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=d,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(v0.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(jh),u.material.toneMapped=nt.getTransfer(d.colorSpace)!==ut,(h!==d||p!==d.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=d,p=d.version,f=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new Ge(new on(2,2),new it({name:"BackgroundMaterial",uniforms:xs(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=nt.getTransfer(d.colorSpace)!==ut,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||p!==d.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,p=d.version,f=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function w(A,S){A.getRGB(Yo,Sc(i)),t.buffers.color.setClear(Yo.r,Yo.g,Yo.b,S,r)}function T(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),c=S,w(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,w(a,c)},render:o,addToRenderList:v,dispose:T}}function y0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function c(F,z,D,E,L){let B=!1,O=p(F,E,D,z);r!==O&&(r=O,u(r.object)),B=g(F,E,D,L),B&&x(F,E,D,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,T(F,z,D,E),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function u(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function p(F,z,D,E){let L=E.wireframe===!0,B=n[z.id];B===void 0&&(B={},n[z.id]=B);let O=F.isInstancedMesh===!0?F.id:0,H=B[O];H===void 0&&(H={},B[O]=H);let W=H[D.id];W===void 0&&(W={},H[D.id]=W);let J=W[L];return J===void 0&&(J=f(l()),W[L]=J),J}function f(F){let z=[],D=[],E=[];for(let L=0;L<t;L++)z[L]=0,D[L]=0,E[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:E,object:F,attributes:{},index:null}}function g(F,z,D,E){let L=r.attributes,B=z.attributes,O=0,H=D.getAttributes();for(let W in H)if(H[W].location>=0){let ie=L[W],se=B[W];if(se===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(se=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(se=F.instanceColor)),ie===void 0||ie.attribute!==se||se&&ie.data!==se.data)return!0;O++}return r.attributesNum!==O||r.index!==E}function x(F,z,D,E){let L={},B=z.attributes,O=0,H=D.getAttributes();for(let W in H)if(H[W].location>=0){let ie=B[W];ie===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor));let se={};se.attribute=ie,ie&&ie.data&&(se.data=ie.data),L[W]=se,O++}r.attributes=L,r.attributesNum=O,r.index=E}function _(){let F=r.newAttributes;for(let z=0,D=F.length;z<D;z++)F[z]=0}function m(F){o(F,0)}function o(F,z){let D=r.newAttributes,E=r.enabledAttributes,L=r.attributeDivisors;D[F]=1,E[F]===0&&(i.enableVertexAttribArray(F),E[F]=1),L[F]!==z&&(i.vertexAttribDivisor(F,z),L[F]=z)}function v(){let F=r.newAttributes,z=r.enabledAttributes;for(let D=0,E=z.length;D<E;D++)z[D]!==F[D]&&(i.disableVertexAttribArray(D),z[D]=0)}function w(F,z,D,E,L,B,O){O===!0?i.vertexAttribIPointer(F,z,D,L,B):i.vertexAttribPointer(F,z,D,E,L,B)}function T(F,z,D,E){_();let L=E.attributes,B=D.getAttributes(),O=z.defaultAttributeValues;for(let H in B){let W=B[H];if(W.location>=0){let J=L[H];if(J===void 0&&(H==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),H==="instanceColor"&&F.instanceColor&&(J=F.instanceColor)),J!==void 0){let ie=J.normalized,se=J.itemSize,Se=e.get(J);if(Se===void 0)continue;let U=Se.buffer,ne=Se.type,te=Se.bytesPerElement,ve=ne===i.INT||ne===i.UNSIGNED_INT||J.gpuType===co;if(J.isInterleavedBufferAttribute){let re=J.data,Ce=re.isInterleavedBuffer===!0?re.stride:re.itemSize,st=J.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let we=0;we<W.locationSize;we++)o(W.location+we,re.meshPerAttribute);F.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let we=0;we<W.locationSize;we++)m(W.location+we);i.bindBuffer(i.ARRAY_BUFFER,U);for(let we=0;we<W.locationSize;we++)w(W.location+we,se/W.locationSize,ne,ie,Ce*te,(st+se/W.locationSize*we)*te,ve)}else{if(J.isInstancedBufferAttribute){for(let re=0;re<W.locationSize;re++)o(W.location+re,J.meshPerAttribute);F.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let re=0;re<W.locationSize;re++)m(W.location+re);i.bindBuffer(i.ARRAY_BUFFER,U);for(let re=0;re<W.locationSize;re++)w(W.location+re,se/W.locationSize,ne,ie,se*te,se/W.locationSize*re*te,ve)}}else if(O!==void 0){let ie=O[H];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(W.location,ie);break;case 3:i.vertexAttrib3fv(W.location,ie);break;case 4:i.vertexAttrib4fv(W.location,ie);break;default:i.vertexAttrib1fv(W.location,ie)}}}}v()}function A(){I();for(let F in n){let z=n[F];for(let D in z){let E=z[D];for(let L in E){let B=E[L];for(let O in B)h(B[O].object),delete B[O];delete E[L]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let z=n[F.id];for(let D in z){let E=z[D];for(let L in E){let B=E[L];for(let O in B)h(B[O].object),delete B[O];delete E[L]}}delete n[F.id]}function d(F){for(let z in n){let D=n[z];for(let E in D){let L=D[E];if(L[F.id]===void 0)continue;let B=L[F.id];for(let O in B)h(B[O].object),delete B[O];delete L[F.id]}}}function b(F){for(let z in n){let D=n[z],E=F.isInstancedMesh===!0?F.id:0,L=D[E];if(L!==void 0){for(let B in L){let O=L[B];for(let H in O)h(O[H].object),delete O[H];delete L[B]}delete D[E],Object.keys(D).length===0&&delete n[z]}}}function I(){C(),a=!0,r!==s&&(r=s,u(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:I,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function M0(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function c(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function S0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==vn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(d){let b=d===Kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==xn&&d!==bn&&!b&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",h=l(u);h!==u&&(Ne("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),o=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:c,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:o,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:T,maxSamples:A,samples:S}}function b0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Xn,c=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let g=p.length!==0||f||n!==0||s;return s=f,n=p.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){t=h(p,f,0)},this.setState=function(p,f,g){let x=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,o=i.get(p);if(!s||x===null||x.length===0||r&&!m)r?h(null):u();else{let v=r?0:n,w=v*4,T=o.clippingState||null;l.value=T,T=h(x,f,w,g);for(let A=0;A!==w;++A)T[A]=t[A];o.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,f,g,x){let _=p!==null?p.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let o=g+_*4,v=f.matrixWorldInverse;c.getNormalMatrix(v),(m===null||m.length<o)&&(m=new Float32Array(o));for(let w=0,T=g;w!==_;++w,T+=4)a.copy(p[w]).applyMatrix4(v,c),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Dh=256,w0=3,T0=20,Qh=256,ed=16,A0=3,E0=new Y,C0=new ke,Ko=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:c=E0}=r,l=this._renderer;this._setSize(a);let u=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(C0));let m=new Xi(n,s,h);return m.position.copy(c),m.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=x,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Dh,qo(e))}_fromTexture(e,t){e.mapping===Si||e.mapping===Yi?this._setSize(e.image.length===0?Dh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$o(e,!1,!1),n=Math.log2(e)-w0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$o(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=R0(),this._integrationMaterial=P0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ed);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-A0)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=c>0?Math.log2(t)+.5*Math.log2(6/(Qh*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=I0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function R0(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qh}u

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
	`)}function P0(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ed}},`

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
	`)}function I0(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T0}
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
	`)}function L0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===Dr||g===Nr)if(e.has(f)){let x=e.get(f).texture;return c(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let _=new vs(x.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",u),c(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,x=g===Dr||g===Nr,_=g===Si||g===Yi;if(x||_){let m=t.get(f),o=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==o)return n===null&&(n=new Ko(i)),m=x?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return x&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Ko(i)),m=x?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function c(f,g){return g===Dr?f.mapping=Si:g===Nr&&(f.mapping=Yi),f}function l(f){let g=0,x=6;for(let _=0;_<x;_++)f[_]!==void 0&&g++;return g===x}function u(f){let g=f.target;g.removeEventListener("dispose",u);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function h(f){let g=f.target;g.removeEventListener("dispose",h);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function D0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function N0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function c(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",c),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function u(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",c),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(x){let _=x.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function p(x){let _=x.index,m=x.attributes.position,o=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,w=m.count>=65535?_r:vr,T=new w(Math.ceil(v/3)*6,1),A=T.array;if(_!==null){let d=_.array;o=_.version;for(let b=0,I=0;b<v;b+=3){let C=d[b+0],F=d[b+1],z=d[b+2];A[I++]=C,A[I++]=F,A[I++]=F,A[I++]=z,A[I++]=z,A[I++]=C}}else{o=m.version;for(let d=0,b=0;d<v;d+=3){let I=d+0,C=d+1,F=d+2;A[b++]=I,A[b++]=C,A[b++]=C,A[b++]=F,A[b++]=F,A[b++]=I}}T.version=o;let S=r.get(x);S&&e.remove(S),r.set(x,T)}function f(x){let _=r.get(x);if(_){let m=x.index;m!==null&&_.version<m.version&&p(x)}else p(x);return r.get(x)}function g(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:u,update:h,getWireframeAttribute:f,dispose:g}}function U0(i,e,t){let n;function s(p){n=p}let r,a;function c(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),t.update(f,n,1)}function u(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,p*a,g),t.update(f,n,g))}function h(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,g);let _=0;for(let m=0;m<g;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=c,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function F0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:Be("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function O0(i,e,t){let n=new WeakMap,s=new ft;function r(a,c,l){let u=a.morphTargetInfluences,h=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=h!==void 0?h.length:0,f=n.get(c);if(f===void 0||f.count!==p){let I=function(){d.dispose(),n.delete(c),c.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let g=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,_=c.morphAttributes.color!==void 0,m=c.morphAttributes.position||[],o=c.morphAttributes.normal||[],v=c.morphAttributes.color||[],w=0;g===!0&&(w=1),x===!0&&(w=2),_===!0&&(w=3);let T=c.attributes.position.count*w,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let S=new Float32Array(T*A*4*p),d=new us(S,T,A,p);d.type=bn,d.needsUpdate=!0;let b=w*4;for(let C=0;C<p;C++){let F=m[C],z=o[C],D=v[C],E=T*A*4*C;for(let L=0;L<F.count;L++){let B=L*b;g===!0&&(s.fromBufferAttribute(F,L),S[E+B+0]=s.x,S[E+B+1]=s.y,S[E+B+2]=s.z,S[E+B+3]=0),x===!0&&(s.fromBufferAttribute(z,L),S[E+B+4]=s.x,S[E+B+5]=s.y,S[E+B+6]=s.z,S[E+B+7]=0),_===!0&&(s.fromBufferAttribute(D,L),S[E+B+8]=s.x,S[E+B+9]=s.y,S[E+B+10]=s.z,S[E+B+11]=D.itemSize===4?s.w:1)}}f={count:p,texture:d,size:new qe(T,A)},n.set(c,f),c.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let _=0;_<u.length;_++)g+=u[_];let x=c.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function B0(i,e,t,n,s){let r=new WeakMap;function a(u){let h=s.render.frame,p=u.geometry,f=e.get(u,p);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==h&&(t.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let g=u.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return f}function c(){r=new WeakMap}function l(u){let h=u.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:c}}var z0={[ec]:"LINEAR_TONE_MAPPING",[tc]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[ac]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function k0(i,e,t,n,s,r){let a=new Vt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,h=new Ut;h.setAttribute("position",new vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new vt([0,2,0,0,2,0],2));let p=new Ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ge(h,p),g=new Wi(-1,1,1,-1,0,1),x=null,_=null,m=!1,o,v=null,w=[],T=!1,A=performance.now();this.setSize=function(S,d){a.setSize(S,d),c!==null&&c.setSize(S,d),l!==null&&l.setSize(S,d);for(let b=0;b<w.length;b++){let I=w[b];I.setSize&&I.setSize(S,d)}},this.setEffects=function(S){w=S,T=w.length>0&&w[0].isRenderPass===!0;let d=a.width,b=a.height;w.length>0&&c===null&&(c=new Vt(d,b,{type:Kt,depthBuffer:!1,stencilBuffer:!1}),l=new Vt(d,b,{type:Kt,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&u===null&&(u=new Mi(d,b),r===!0&&(u.format=li,u.type=gs)),a.dispose(),a.depthTexture=I?u:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<w.length;C++){let F=w[C];F.setSize&&F.setSize(d,b),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(u)}},this.begin=function(S,d){if(m||S.toneMapping===Un&&w.length===0)return!1;if(v=d,d!==null){let b=d.width,I=d.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return T===!1&&S.setRenderTarget(a),o=S.toneMapping,S.toneMapping=Un,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=o,m=!0;let d=performance.now(),b=(d-A)/1e3;A=d;let I=a,C=c;for(let F=0;F<w.length;F++){let z=w[F];z.enabled!==!1&&(z.render(S,C,I,b),z.needsSwap!==!1&&(I=C,C=C===c?l:c))}if(x!==S.outputColorSpace||_!==S.toneMapping){x=S.outputColorSpace,_=S.toneMapping,p.defines={},nt.getTransfer(x)===ut&&(p.defines.SRGB_TRANSFER="");let F=z0[_];F&&(p.defines[F]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(f,g),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),h.dispose(),p.dispose()}}var td=new an,nd=new Mi(1,1),id=new wr(1),sd=new us,rd=new Va,ad=new Sr,Nh=[],Uh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function $s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nh[s];if(r===void 0&&(r=new Float32Array(s),Nh[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qo(i,e){let t=Uh[e];t===void 0&&(t=new Int32Array(e),Uh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function G0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function W0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function X0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),Wt(t,n)}}function q0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),Wt(t,n)}}function Y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),Wt(t,n)}}function Z0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function J0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function $0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function K0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function j0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Q0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function el(i){return i.version===0&&(i.compareFunction=_c,i.needsUpdate=!0),i}function ng(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=el(nd):r=td,t.setTexture2D(e||r,s)}function ig(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rd,s)}function sg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=el(id):r=ad,t.setTextureCube(e||r,s)}function rg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sd,s)}function ag(i){switch(i){case 5126:return G0;case 35664:return V0;case 35665:return H0;case 35666:return W0;case 35674:return X0;case 35675:return q0;case 35676:return Y0;case 5124:case 35670:return Z0;case 35667:case 35671:return J0;case 35668:case 35672:return $0;case 35669:case 35673:return K0;case 5125:return j0;case 36294:return Q0;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function og(i,e){i.uniform1fv(this.addr,e)}function lg(i,e){let t=$s(e,this.size,2);i.uniform2fv(this.addr,t)}function cg(i,e){let t=$s(e,this.size,3);i.uniform3fv(this.addr,t)}function ug(i,e){let t=$s(e,this.size,4);i.uniform4fv(this.addr,t)}function hg(i,e){let t=$s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function dg(i,e){let t=$s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function fg(i,e){let t=$s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function pg(i,e){i.uniform1iv(this.addr,e)}function mg(i,e){i.uniform2iv(this.addr,e)}function gg(i,e){i.uniform3iv(this.addr,e)}function xg(i,e){i.uniform4iv(this.addr,e)}function vg(i,e){i.uniform1uiv(this.addr,e)}function _g(i,e){i.uniform2uiv(this.addr,e)}function yg(i,e){i.uniform3uiv(this.addr,e)}function Mg(i,e){i.uniform4uiv(this.addr,e)}function Sg(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=el(nd):a=td;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function bg(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rd,r[a])}function wg(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=el(id):a=ad;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function Tg(i,e,t){let n=this.cache,s=e.length,r=Qo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sd,r[a])}function Ag(i){switch(i){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return ug;case 35674:return hg;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return xg;case 5125:return vg;case 36294:return _g;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}var Nc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ag(t.type)}},Uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ag(t.type)}},Fc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function zh(i,e){i.seq.push(e),i.map[e.id]=e}function Eg(i,e,t){let n=i.name,s=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),a=Ic.lastIndex,c=r[1],l=r[2]==="]",u=r[3];if(l&&(c=c|0),u===void 0||u==="["&&a+2===s){zh(t,u===void 0?new Nc(c,i,e):new Uc(c,i,e));break}else{let p=t.map[c];p===void 0&&(p=new Fc(c),zh(t,p)),t=p}}}var Zs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),l=e.getUniformLocation(t,c.name);Eg(c,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],l=n[c.id];l.needsUpdate!==!1&&c.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function kh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Cg=37297,Rg=0;function Pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var Gh=new Ve;function Ig(i){nt._getMatrix(Gh,nt.workingColorSpace,i);let e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case pr:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Pg(i.getShaderSource(e),c)}else return r}function Lg(i,e){let t=Ig(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dg={[ec]:"Linear",[tc]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[rc]:"AgX",[ac]:"Neutral",[sc]:"Custom"};function Ng(i,e){let t=Dg[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zo=new Y;function Ug(){nt.getLuminanceCoefficients(Zo);let i=Zo.x.toFixed(4),e=Zo.y.toFixed(4),t=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function Og(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function Hr(i){return i!==""}function Hh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(i){return i.replace(zg,kg)}function kg(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Oc(t)}var Gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(Gg,Vg)}function Vg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Hg={[Lr]:"SHADOWMAP_TYPE_PCF",[qs]:"SHADOWMAP_TYPE_VSM"};function Wg(i){return Hg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xg={[Yi]:"ENVMAP_MODE_REFRACTION"};function qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yg={[Ql]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[hh]:"ENVMAP_BLENDING_ADD"};function Zg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yg[i.combine]||"ENVMAP_BLENDING_NONE"}function Jg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,l=Wg(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qg(t),p=Zg(t),f=Fg(t),g=Og(r),x=s.createProgram(),_,m,o=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Hr).join(`
`),m.length>0&&(m+=`
`)):(_=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),m=[qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Un?"#define TONE_MAPPING":"",t.toneMapping!==Un?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Un?Ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Lg("linearToOutputTexel",t.outputColorSpace),Ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),a=Oc(a),a=Hh(a,t),a=Wh(a,t),c=Oc(c),c=Hh(c,t),c=Wh(c,t),a=Xh(a),c=Xh(c),t.isRawShaderMaterial!==!0&&(o=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===ht?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ht?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=o+_+a,w=o+m+c,T=kh(s,s.VERTEX_SHADER,v),A=kh(s,s.FRAGMENT_SHADER,w);s.attachShader(x,T),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(x)||"",z=s.getShaderInfoLog(T)||"",D=s.getShaderInfoLog(A)||"",E=F.trim(),L=z.trim(),B=D.trim(),O=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,A);else{let W=Vh(s,T,"vertex"),J=Vh(s,A,"fragment");Be("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+W+`
`+J)}else E!==""?Ne("WebGLProgram: Program Info Log:",E):(L===""||B==="")&&(H=!1);H&&(C.diagnostics={runnable:O,programLog:E,vertexShader:{log:L,prefix:_},fragmentShader:{log:B,prefix:m}})}s.deleteShader(T),s.deleteShader(A),d=new Zs(s,x),b=Bg(s,x)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,Cg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Rg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=A,this}var $g=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zc(e),t.set(e,n)),n}},zc=class{constructor(e){this.id=$g++,this.code=e,this.usedTimes=0}};function Kg(i){return i===Zi||i===zr||i===kr}function jg(i,e,t,n,s,r){let a=new gr,c=new Bc,l=new Set,u=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(d){return l.add(d),d===0?"uv":`uv${d}`}function x(d,b,I,C,F,z){let D=C.fog,E=F.geometry,L=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,O=e.get(d.envMap||L,B),H=f[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&Ne("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let J=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,ie=J!==void 0?J.length:0,se=0;E.morphAttributes.position!==void 0&&(se=1),E.morphAttributes.normal!==void 0&&(se=2),E.morphAttributes.color!==void 0&&(se=3);let Se,U,ne,te;if(H){let ye=ui[H];Se=ye.vertexShader,U=ye.fragmentShader}else{Se=d.vertexShader,U=d.fragmentShader;let ye=c.getVertexShaderStage(d),$e=c.getFragmentShaderStage(d);c.update(d,ye,$e),ne=ye.id,te=$e.id}let ve=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Ce=F.isInstancedMesh===!0,st=F.isBatchedMesh===!0,we=!!d.map,Ye=!!d.matcap,lt=!!O,Je=lt&&O.isPMREMTexture===!0,Dt=!!d.aoMap,pt=!!d.lightMap,Mn=!!d.bumpMap&&d.wireframe===!1,mt=!!d.normalMap,Jt=!!d.displacementMap,Nt=!!d.emissiveMap,Qt=!!d.metalnessMap,mn=!!d.roughnessMap,Pn=d.anisotropy>0,G=d.clearcoat>0,In=d.diffuseRoughness>0,Tt=d.dispersion>0,At=d.retroreflectivity>0,fe=d.iridescence>0,kt=d.sheen>0,Fe=d.transmission>0,Xe=Pn&&!!d.anisotropyMap,R=G&&!!d.clearcoatMap,y=G&&!!d.clearcoatNormalMap,X=G&&!!d.clearcoatRoughnessMap,ae=In&&!!d.diffuseRoughnessMap,ee=fe&&!!d.iridescenceMap,ue=fe&&!!d.iridescenceThicknessMap,pe=kt&&!!d.sheenColorMap,j=kt&&!!d.sheenRoughnessMap,Q=!!d.specularMap,de=!!d.specularColorMap,Te=!!d.specularIntensityMap,N=Fe&&!!d.transmissionMap,K=Fe&&!!d.thicknessMap,oe=!!d.gradientMap,ce=!!d.alphaMap,xe=d.alphaTest>0,_e=!!d.alphaHash,Oe=!!d.extensions,le=Un;d.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(le=i.toneMapping);let Ze=Je?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Pe={shaderID:H,shaderType:d.type,shaderName:d.name,vertexShader:Se,fragmentShader:U,defines:d.defines,customVertexShaderID:ne,customFragmentShaderID:te,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:st,batchingColor:st&&F._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&F.instanceColor!==null,instancingMorph:Ce&&F.morphTexture!==null,outputColorSpace:ve===null?i.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:we,matcap:Ye,envMap:lt,envMapMode:lt&&O.mapping,envMapPMREM:Je,envMapMaxLod:Je?Ze.length-1:null,envMapSize:Je?Ze[0].width:null,aoMap:Dt,lightMap:pt,bumpMap:Mn,normalMap:mt,displacementMap:Jt,emissiveMap:Nt,normalMapObjectSpace:mt&&d.normalMapType===ph,normalMapTangentSpace:mt&&d.normalMapType===gc,packedNormalMap:mt&&d.normalMapType===gc&&Kg(d.normalMap.format),metalnessMap:Qt,roughnessMap:mn,anisotropy:Pn,anisotropyMap:Xe,clearcoat:G,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:X,diffuseRoughness:In,diffuseRoughnessMap:ae,dispersion:Tt,retroreflection:At,iridescence:fe,iridescenceMap:ee,iridescenceThicknessMap:ue,sheen:kt,sheenColorMap:pe,sheenRoughnessMap:j,specularMap:Q,specularColorMap:de,specularIntensityMap:Te,transmission:Fe,transmissionMap:N,thicknessMap:K,gradientMap:oe,opaque:d.transparent===!1&&d.blending===qi&&d.alphaToCoverage===!1,alphaMap:ce,alphaTest:xe,alphaHash:_e,combine:d.combine,mapUv:we&&g(d.map.channel),aoMapUv:Dt&&g(d.aoMap.channel),lightMapUv:pt&&g(d.lightMap.channel),bumpMapUv:Mn&&g(d.bumpMap.channel),normalMapUv:mt&&g(d.normalMap.channel),displacementMapUv:Jt&&g(d.displacementMap.channel),emissiveMapUv:Nt&&g(d.emissiveMap.channel),metalnessMapUv:Qt&&g(d.metalnessMap.channel),roughnessMapUv:mn&&g(d.roughnessMap.channel),anisotropyMapUv:Xe&&g(d.anisotropyMap.channel),clearcoatMapUv:R&&g(d.clearcoatMap.channel),clearcoatNormalMapUv:y&&g(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&g(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&g(d.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&g(d.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&g(d.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&g(d.sheenColorMap.channel),sheenRoughnessMapUv:j&&g(d.sheenRoughnessMap.channel),specularMapUv:Q&&g(d.specularMap.channel),specularColorMapUv:de&&g(d.specularColorMap.channel),specularIntensityMapUv:Te&&g(d.specularIntensityMap.channel),transmissionMapUv:N&&g(d.transmissionMap.channel),thicknessMapUv:K&&g(d.thicknessMap.channel),alphaMapUv:ce&&g(d.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(mt||Pn),vertexNormals:!!E.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!E.attributes.uv&&(we||ce),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||E.attributes.normal===void 0&&mt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:re,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:se,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:we&&d.map.isVideoTexture===!0&&nt.getTransfer(d.map.colorSpace)===ut,decodeVideoTextureEmissive:Nt&&d.emissiveMap.isVideoTexture===!0&&nt.getTransfer(d.emissiveMap.colorSpace)===ut,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===It,flipSided:d.side===$t,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Oe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&d.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function _(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let I in d.defines)b.push(I),b.push(d.defines[I]);return d.isRawShaderMaterial===!1&&(m(b,d),o(b,d)),b.push(d.customProgramCacheKey),b.join()}function m(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function o(d,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function v(d){let b=f[d.type],I;if(b){let C=ui[b];I=Eh.clone(C.uniforms)}else I=d.uniforms;return I}function w(d,b){let I=h.get(b);return I!==void 0?++I.usedTimes:(I=new Jg(i,b,d,s),u.push(I),h.set(b,I)),I}function T(d){if(--d.usedTimes===0){let b=u.indexOf(d);u[b]=u[u.length-1],u.pop(),h.delete(d.cacheKey),d.destroy()}}function A(d){c.remove(d)}function S(){c.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:S}}function Qg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,l){i.get(a)[c]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function ex(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function c(f,g,x,_,m,o){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:g,material:x,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:o},i[e]=v):(v.id=f.id,v.object=f,v.geometry=g,v.material=x,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=o),e++,v}function l(f,g,x,_,m,o,v){v.reversedDepth===!0&&(m=-m);let w=c(f,g,x,_,m,o);x.transmission>0?n.push(w):x.transparent===!0?s.push(w):t.push(w)}function u(f,g,x,_,m,o){let v=c(f,g,x,_,m,o);x.transmission>0?n.unshift(v):x.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,g){t.length>1&&t.sort(f||ex),n.length>1&&n.sort(g||Yh),s.length>1&&s.sort(g||Yh)}function p(){for(let f=e,g=i.length;f<g;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:u,finish:p,sort:h}}function tx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zh,i.set(n,[a])):s>=r.length?(a=new Zh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function nx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new ke};break;case"SpotLight":t={position:new Y,direction:new Y,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function ix(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var sx=0;function rx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ax(i){let e=new nx,t=ix(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new xt,a=new xt;function c(u){let h=0,p=0,f=0,g=0,x=0,_=0,m=0,o=0,v=0,w=0,T=0,A=0,S=0,d=0,b=0,I=0;u.sort(rx);for(let F=0,z=u.length;F<z;F++){let D=u[F],E=D.color,L=D.intensity,B=D.distance,O=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Zi?O=D.shadow.map.texture:O=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=E.r*L,p+=E.g*L,f+=E.b*L;else if(D.isSunLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,J=t.get(D);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[x]=J,n.sunShadowMap[x]=O;let ie=W.getViewportCount();for(let se=0;se<ie;se++)n.sunShadowMatrix[_+se]=W.getMatrix(se),n.sunShadowCascade[_+se]=W._cascadeData[se];_+=ie,x++}n.sun[g]=H,g++}else if(D.isDirectionalLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,J=t.get(D);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=D.shadow.matrix,A++}n.directional[m]=H,m++}else if(D.isSpotLight){let H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(E).multiplyScalar(L),H.distance=B,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,n.spot[v]=H;let W=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,W.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[v]=W.matrix,D.castShadow){let J=t.get(D);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=O,d++}v++}else if(D.isRectAreaLight){let H=e.get(D);H.color.copy(E).multiplyScalar(L),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),n.rectArea[w]=H,w++}else if(D.isPointLight){let H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){let W=D.shadow,J=t.get(D);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,n.pointShadow[o]=J,n.pointShadowMap[o]=O,n.pointShadowMatrix[o]=D.shadow.matrix,S++}n.point[o]=H,o++}else if(D.isHemisphereLight){let H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(L),H.groundColor.copy(D.groundColor).multiplyScalar(L),n.hemi[T]=H,T++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;let C=n.hash;(C.sunLength!==g||C.directionalLength!==m||C.pointLength!==o||C.spotLength!==v||C.rectAreaLength!==w||C.hemiLength!==T||C.numSunShadows!==x||C.numDirectionalShadows!==A||C.numPointShadows!==S||C.numSpotShadows!==d||C.numSpotMaps!==b)&&(n.sun.length=g,n.directional.length=m,n.spot.length=v,n.rectArea.length=w,n.point.length=o,n.hemi.length=T,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,C.sunLength=g,C.directionalLength=m,C.pointLength=o,C.spotLength=v,C.rectAreaLength=w,C.hemiLength=T,C.numSunShadows=x,C.numDirectionalShadows=A,C.numPointShadows=S,C.numSpotShadows=d,C.numSpotMaps=b,n.version=sx++)}function l(u,h){let p=0,f=0,g=0,x=0,_=0,m=0,o=h.matrixWorldInverse;for(let v=0,w=u.length;v<w;v++){let T=u[v];if(T.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(o),p++}else if(T.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(o),f++}else if(T.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(o),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(o),x++}else if(T.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(o),a.identity(),r.copy(T.matrixWorld),r.premultiply(o),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let A=n.point[g];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(o),g++}else if(T.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(o),m++}}}return{setup:c,setupView:l,state:n}}function Jh(i){let e=new ax(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function c(p){n.push(p)}function l(){e.setup(t),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function u(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:c}}function ox(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new Jh(i),e.set(s,[c])):r>=a.length?(c=new Jh(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cx=`uniform sampler2D shadow_pass;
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
}`,ux=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],hx=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],$h=new xt,Vr=new Y,Lc=new Y;function dx(i,e,t){let n=new ds,s=new qe,r=new qe,a=new ft,c=new Za,l=new Ja,u={},h=t.maxTextureSize,p={[Yn]:$t,[$t]:Yn,[It]:It},f=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:lx,fragmentShader:cx}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let x=new Ut;x.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let o=this.type;this.render=function(S,d,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Xu&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let I=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),z=i.state;z.setBlending(fs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=o!==this.type;D&&d.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(L=>L.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,L=S.length;E<L;E++){let B=S[E],O=B.shadow;if(O===void 0){Ne("WebGLShadowMap:",B,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let H=O.getFrameExtents();s.multiply(H),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,O.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||D===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===qs){if(B.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Vt(s.x,s.y,{format:Zi,type:Kt,minFilter:Et,magFilter:Et,generateMipmaps:!1}),O.map.texture.name=B.name+".shadowMap",O.map.depthTexture=new Mi(s.x,s.y,bn),O.map.depthTexture.name=B.name+".shadowMapDepth",O.map.depthTexture.format=ri,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pt,O.map.depthTexture.magFilter=Pt}else B.isPointLight?(O.map=new vs(s.x),O.map.depthTexture=new wr(s.x,Zn)):(O.map=new Vt(s.x,s.y),O.map.depthTexture=new Mi(s.x,s.y,Zn)),O.map.depthTexture.name=B.name+".shadowMap",O.map.depthTexture.format=ri,this.type===Lr?(O.map.depthTexture.compareFunction=W?vc:xc,O.map.depthTexture.minFilter=Et,O.map.depthTexture.magFilter=Et):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Pt,O.map.depthTexture.magFilter=Pt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let J=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();B.isPointLight!==!0&&O.updateMatrices(B,b);let ie=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let se=0;se<J;se++){let Se=O.getCamera(se);if(B.isPointLight){let U=O.camera,ne=O.matrix,te=B.distance||U.far;te!==U.far&&(U.far=te,U.updateProjectionMatrix()),Vr.setFromMatrixPosition(B.matrixWorld),U.position.copy(Vr),Lc.copy(U.position),Lc.add(ux[se]),U.up.copy(hx[se]),U.lookAt(Lc),U.updateMatrixWorld(),ne.makeTranslation(-Vr.x,-Vr.y,-Vr.z),$h.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),O._frustum.setFromProjectionMatrix($h,U.coordinateSystem,U.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,se),i.clear();else{se===0&&(i.setRenderTarget(O.map),i.clear());let U=O.getViewport(se);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),z.viewport(a)}n=O.getFrustum(se),T(d,b,Se,B,ie,this.type)}O.isPointLightShadow!==!0&&this.type===qs&&v(O,b),O.needsUpdate=!1}o=this.type,m.needsUpdate=!1,i.setRenderTarget(I,C,F)};function v(S,d){let b=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new Vt(s.x,s.y,{format:Zi,type:Kt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,b,f,_,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,b,g,_,null)}function w(S,d,b,I){let C=null,F=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)C=F;else if(C=b.isPointLight===!0?l:c,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let z=C.uuid,D=d.uuid,E=u[z];E===void 0&&(E={},u[z]=E);let L=E[D];L===void 0&&(L=C.clone(),E[D]=L,d.addEventListener("dispose",A)),C=L}if(C.visible=d.visible,C.wireframe=d.wireframe,I===qs?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:p[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=b}return C}function T(S,d,b,I,C,F){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===qs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let E=e.update(S),L=S.material;if(Array.isArray(L)){let B=E.groups;for(let O=0,H=B.length;O<H;O++){let W=B[O],J=L[W.materialIndex];if(J&&J.visible){let ie=w(S,J,I,F);S.onBeforeShadow(i,S,d,b,E,ie,W),i.renderBufferDirect(b,null,E,ie,S,W),S.onAfterShadow(i,S,d,b,E,ie,W)}}}else if(L.visible){let B=w(S,L,I,F);S.onBeforeShadow(i,S,d,b,E,B,null),i.renderBufferDirect(b,null,E,B,S,null),S.onAfterShadow(i,S,d,b,E,B,null)}}let D=S.children;for(let E=0,L=D.length;E<L;E++)T(D[E],d,b,I,C,F)}function A(S){S.target.removeEventListener("dispose",A);for(let b in u){let I=u[b],C=S.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function fx(i,e){function t(){let N=!1,K=new ft,oe=null,ce=new ft(0,0,0,0);return{setMask:function(xe){oe!==xe&&!N&&(i.colorMask(xe,xe,xe,xe),oe=xe)},setLocked:function(xe){N=xe},setClear:function(xe,_e,Oe,le,Ze){Ze===!0&&(xe*=le,_e*=le,Oe*=le),K.set(xe,_e,Oe,le),ce.equals(K)===!1&&(i.clearColor(xe,_e,Oe,le),ce.copy(K))},reset:function(){N=!1,oe=null,ce.set(-1,0,0,0)}}}function n(){let N=!1,K=!1,oe=null,ce=null,xe=null;return{setReversed:function(_e){if(K!==_e){let Oe=e.get("EXT_clip_control");_e?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),K=_e;let le=xe;xe=null,this.setClear(le)}},getReversed:function(){return K},setTest:function(_e){_e?re(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(_e){oe!==_e&&!N&&(i.depthMask(_e),oe=_e)},setFunc:function(_e){if(K&&(_e=Th[_e]),ce!==_e){switch(_e){case Pa:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=_e}},setLocked:function(_e){N=_e},setClear:function(_e){xe!==_e&&(xe=_e,K&&(_e=1-_e),i.clearDepth(_e))},reset:function(){N=!1,oe=null,ce=null,xe=null,K=!1}}}function s(){let N=!1,K=null,oe=null,ce=null,xe=null,_e=null,Oe=null,le=null,Ze=null;return{setTest:function(Pe){N||(Pe?re(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Pe){K!==Pe&&!N&&(i.stencilMask(Pe),K=Pe)},setFunc:function(Pe,ye,$e){(oe!==Pe||ce!==ye||xe!==$e)&&(i.stencilFunc(Pe,ye,$e),oe=Pe,ce=ye,xe=$e)},setOp:function(Pe,ye,$e){(_e!==Pe||Oe!==ye||le!==$e)&&(i.stencilOp(Pe,ye,$e),_e=Pe,Oe=ye,le=$e)},setLocked:function(Pe){N=Pe},setClear:function(Pe){Ze!==Pe&&(i.clearStencil(Pe),Ze=Pe)},reset:function(){N=!1,K=null,oe=null,ce=null,xe=null,_e=null,Oe=null,le=null,Ze=null}}}let r=new t,a=new n,c=new s,l={},u=new WeakMap,h={},p={},f={},g=new WeakMap,x=[],_=null,m=!1,o=null,v=null,w=null,T=null,A=null,S=null,d=null,b=new ke(0,0,0),I=0,C=!1,F=null,z=null,D=null,E=null,L=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,H=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=H>=1):W.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=H>=2);let J=null,ie={},se=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),U=new ft().fromArray(se),ne=new ft().fromArray(Se);function te(N,K,oe,ce){let xe=new Uint8Array(4),_e=i.createTexture();i.bindTexture(N,_e),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<oe;Oe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(K+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return _e}let ve={};ve[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),re(i.DEPTH_TEST),a.setFunc(Os),mt(!1),Jt(Zl),re(i.CULL_FACE),pt(fs);function re(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Ce(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function st(N,K){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===K&&f[i.READ_FRAMEBUFFER]===K?!1:(i.bindFramebuffer(i.FRAMEBUFFER,K),f[i.DRAW_FRAMEBUFFER]=K,f[i.READ_FRAMEBUFFER]=K,!0):f[N]===K?!1:(i.bindFramebuffer(N,K),f[N]=K,!0)}function we(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function Ye(N,K){let oe=x,ce=!1;if(N){oe=g.get(K),oe===void 0&&(oe=[],g.set(K,oe));let xe=N.textures;if(oe.length!==xe.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Oe=xe.length;_e<Oe;_e++)oe[_e]=i.COLOR_ATTACHMENT0+_e;oe.length=xe.length,ce=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ce=!0);ce&&i.drawBuffers(oe)}function lt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let Je={[ms]:i.FUNC_ADD,[Yu]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};Je[Ju]=i.MIN,Je[$u]=i.MAX;let Dt={[Ku]:i.ZERO,[ju]:i.ONE,[Qu]:i.SRC_COLOR,[Kl]:i.SRC_ALPHA,[rh]:i.SRC_ALPHA_SATURATE,[ih]:i.DST_COLOR,[th]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[jl]:i.ONE_MINUS_SRC_ALPHA,[sh]:i.ONE_MINUS_DST_COLOR,[nh]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[oh]:i.ONE_MINUS_CONSTANT_COLOR,[lh]:i.CONSTANT_ALPHA,[ch]:i.ONE_MINUS_CONSTANT_ALPHA};function pt(N,K,oe,ce,xe,_e,Oe,le,Ze,Pe){if(N===fs){m===!0&&(Ce(i.BLEND),m=!1);return}if(m===!1&&(re(i.BLEND),m=!0),N!==qu){if(N!==o||Pe!==C){if((v!==ms||A!==ms)&&(i.blendEquation(i.FUNC_ADD),v=ms,A=ms),Pe)switch(N){case qi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case $l:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Be("WebGLState: Invalid blending: ",N);break}else switch(N){case qi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:Be("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $l:Be("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Be("WebGLState: Invalid blending: ",N);break}w=null,T=null,S=null,d=null,b.set(0,0,0),I=0,o=N,C=Pe}return}xe=xe||K,_e=_e||oe,Oe=Oe||ce,(K!==v||xe!==A)&&(i.blendEquationSeparate(Je[K],Je[xe]),v=K,A=xe),(oe!==w||ce!==T||_e!==S||Oe!==d)&&(i.blendFuncSeparate(Dt[oe],Dt[ce],Dt[_e],Dt[Oe]),w=oe,T=ce,S=_e,d=Oe),(le.equals(b)===!1||Ze!==I)&&(i.blendColor(le.r,le.g,le.b,Ze),b.copy(le),I=Ze),o=N,C=!1}function Mn(N,K){N.side===It?Ce(i.CULL_FACE):re(i.CULL_FACE);let oe=N.side===$t;K&&(oe=!oe),mt(oe),N.blending===qi&&N.transparent===!1?pt(fs):pt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ce=N.stencilWrite;c.setTest(ce),ce&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Qt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(N){F!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),F=N)}function Jt(N){N!==Hu?(re(i.CULL_FACE),N!==z&&(N===Zl?i.cullFace(i.BACK):N===Wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),z=N}function Nt(N){N!==D&&(O&&i.lineWidth(N),D=N)}function Qt(N,K,oe){N?(re(i.POLYGON_OFFSET_FILL),(E!==K||L!==oe)&&(E=K,L=oe,a.getReversed()&&(K=-K,oe=-oe),i.polygonOffset(K,oe))):Ce(i.POLYGON_OFFSET_FILL)}function mn(N){N?re(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function Pn(N){N===void 0&&(N=i.TEXTURE0+B-1),J!==N&&(i.activeTexture(N),J=N)}function G(N,K,oe){oe===void 0&&(J===null?oe=i.TEXTURE0+B-1:oe=J);let ce=ie[oe];ce===void 0&&(ce={type:void 0,texture:void 0},ie[oe]=ce),(ce.type!==N||ce.texture!==K)&&(J!==oe&&(i.activeTexture(oe),J=oe),i.bindTexture(N,K||ve[N]),ce.type=N,ce.texture=K)}function In(){let N=ie[J];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function fe(){try{i.texSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function kt(){try{i.texSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function Fe(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function Xe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function R(){try{i.texStorage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function y(){try{i.texStorage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function X(){try{i.texImage2D(...arguments)}catch(N){Be("WebGLState:",N)}}function ae(){try{i.texImage3D(...arguments)}catch(N){Be("WebGLState:",N)}}function ee(N){return p[N]!==void 0?p[N]:i.getParameter(N)}function ue(N,K){p[N]!==K&&(i.pixelStorei(N,K),p[N]=K)}function pe(N){U.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),U.copy(N))}function j(N){ne.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ne.copy(N))}function Q(N,K){let oe=u.get(K);oe===void 0&&(oe=new WeakMap,u.set(K,oe));let ce=oe.get(N);ce===void 0&&(ce=i.getUniformBlockIndex(K,N.name),i.uniformBlockBinding(K,ce,ce),oe.set(N,ce))}function de(N,K,oe){let xe=u.get(K).get(N);l[xe]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,oe),l[xe]=oe)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},J=null,ie={},f={},l={},g=new WeakMap,x=[],_=null,m=!1,o=null,v=null,w=null,T=null,A=null,S=null,d=null,b=new ke(0,0,0),I=0,C=!1,F=null,z=null,D=null,E=null,L=null,U.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:re,disable:Ce,bindFramebuffer:st,getBoundFramebuffer:we,drawBuffers:Ye,useProgram:lt,setBlending:pt,setMaterial:Mn,setFlipSided:mt,setCullFace:Jt,setLineWidth:Nt,setPolygonOffset:Qt,setScissorTest:mn,activeTexture:Pn,bindTexture:G,unbindTexture:In,compressedTexImage2D:Tt,compressedTexImage3D:At,texImage2D:X,texImage3D:ae,pixelStorei:ue,getParameter:ee,updateUBOMapping:Q,uniformBlockBinding:de,texStorage2D:R,texStorage3D:y,texSubImage2D:fe,texSubImage3D:kt,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Xe,scissor:pe,viewport:j,reset:Te}}function px(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new qe,h=new WeakMap,p=new Set,f,g=new WeakMap,x=new Set,_=new FinalizationRegistry(R=>x.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function o(R,y){return m?new OffscreenCanvas(R,y):zs("canvas")}function v(R,y,X){let ae=1,ee=Xe(R);if((ee.width>X||ee.height>X)&&(ae=X/Math.max(ee.width,ee.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ue=Math.floor(ae*ee.width),pe=Math.floor(ae*ee.height);f===void 0&&(f=o(ue,pe));let j=y?o(ue,pe):f;return j.width=ue,j.height=pe,j.getContext("2d").drawImage(R,0,0,ue,pe),Ne("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+ue+"x"+pe+")."),j}else return"data"in R&&Ne("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function w(R){return R.type===bn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function T(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,y,X,ae,ee,ue=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;ae&&(pe=e.get("EXT_texture_norm16"),pe||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===i.RED&&(X===i.FLOAT&&(j=i.R32F),X===i.HALF_FLOAT&&(j=i.R16F),X===i.UNSIGNED_BYTE&&(j=i.R8),X===i.UNSIGNED_SHORT&&pe&&(j=pe.R16_EXT),X===i.SHORT&&pe&&(j=pe.R16_SNORM_EXT)),y===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.R8UI),X===i.UNSIGNED_SHORT&&(j=i.R16UI),X===i.UNSIGNED_INT&&(j=i.R32UI),X===i.BYTE&&(j=i.R8I),X===i.SHORT&&(j=i.R16I),X===i.INT&&(j=i.R32I)),y===i.RG&&(X===i.FLOAT&&(j=i.RG32F),X===i.HALF_FLOAT&&(j=i.RG16F),X===i.UNSIGNED_BYTE&&(j=i.RG8),X===i.UNSIGNED_SHORT&&pe&&(j=pe.RG16_EXT),X===i.SHORT&&pe&&(j=pe.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RG8UI),X===i.UNSIGNED_SHORT&&(j=i.RG16UI),X===i.UNSIGNED_INT&&(j=i.RG32UI),X===i.BYTE&&(j=i.RG8I),X===i.SHORT&&(j=i.RG16I),X===i.INT&&(j=i.RG32I)),y===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGB8UI),X===i.UNSIGNED_SHORT&&(j=i.RGB16UI),X===i.UNSIGNED_INT&&(j=i.RGB32UI),X===i.BYTE&&(j=i.RGB8I),X===i.SHORT&&(j=i.RGB16I),X===i.INT&&(j=i.RGB32I)),y===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),X===i.UNSIGNED_INT&&(j=i.RGBA32UI),X===i.BYTE&&(j=i.RGBA8I),X===i.SHORT&&(j=i.RGBA16I),X===i.INT&&(j=i.RGBA32I)),y===i.RGB&&(X===i.UNSIGNED_SHORT&&pe&&(j=pe.RGB16_EXT),X===i.SHORT&&pe&&(j=pe.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),y===i.RGBA){let Q=ue?pr:nt.getTransfer(ee);X===i.FLOAT&&(j=i.RGBA32F),X===i.HALF_FLOAT&&(j=i.RGBA16F),X===i.UNSIGNED_BYTE&&(j=Q===ut?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&pe&&(j=pe.RGBA16_EXT),X===i.SHORT&&pe&&(j=pe.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function d(R,y){let X;return R?y===null||y===Zn||y===gs?X=i.DEPTH24_STENCIL8:y===bn?X=i.DEPTH32F_STENCIL8:y===Ys&&(X=i.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Zn||y===gs?X=i.DEPTH_COMPONENT24:y===bn?X=i.DEPTH_COMPONENT32F:y===Ys&&(X=i.DEPTH_COMPONENT16),X}function b(R,y){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pt&&R.minFilter!==Et?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function I(R){let y=new WeakRef(R);n.get(R).__ref=y,x.add(y),_.register(R,y,y)}function C(R){let y=n.get(R).__ref;y!==void 0&&(x.delete(y),_.unregister(y))}function F(R){D(R.target)}function z(R){E(R.target)}function D(R){R.removeEventListener("dispose",F),C(R),B(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function E(R){R.removeEventListener("dispose",z),C(R),H(R)}function L(){for(let R of x){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?E(y):D(y))}x.clear(),p.clear()}function B(R){let y=n.get(R);if(y.__webglInit===void 0)return;let X=R.source,ae=g.get(X);if(ae){let ee=ae[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&O(R),Object.keys(ae).length===0&&g.delete(X)}n.remove(R)}function O(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let X=R.source,ae=g.get(X);delete ae[y.__cacheKey],a.memory.textures--}function H(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let X=R.depthTexture;if(X&&X.renderTarget===R&&D(X),R.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let ue=0;ue<y.__webglFramebuffer[ee].length;ue++)i.deleteFramebuffer(y.__webglFramebuffer[ee][ue]);else i.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)i.deleteFramebuffer(y.__webglFramebuffer[ee]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ae=R.textures;for(let ee=0,ue=ae.length;ee<ue;ee++){let pe=n.get(ae[ee]);pe.__webglTexture&&(i.deleteTexture(pe.__webglTexture),a.memory.textures--),n.remove(ae[ee])}n.remove(R)}let W=0;function J(){W=0}function ie(){return W}function se(R){W=R}function Se(){let R=W;return R>=s.maxTextures&&Ne("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,R}function U(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function ne(R,y){let X=n.get(R);if(R.isVideoTexture&&kt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){let ae=R.image;if(ae===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(X,R,y);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+y)}function te(R,y){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){pt(X,R,y);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+y)}function ve(R,y){let X=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){pt(X,R,y);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+y)}function re(R,y){let X=n.get(R);if(R.version>0&&X.__version!==R.version){Mn(X,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+y)}let Ce={[Bs]:i.REPEAT,[Dn]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},st={[Pt]:i.NEAREST,[lo]:i.NEAREST_MIPMAP_NEAREST,[lc]:i.NEAREST_MIPMAP_LINEAR,[Et]:i.LINEAR,[dh]:i.LINEAR_MIPMAP_NEAREST,[Fn]:i.LINEAR_MIPMAP_LINEAR},we={[gh]:i.NEVER,[_c]:i.ALWAYS,[xh]:i.LESS,[xc]:i.LEQUAL,[vh]:i.EQUAL,[vc]:i.GEQUAL,[_h]:i.GREATER,[yh]:i.NOTEQUAL};function Ye(R,y){let X=y.magFilter,ae=y.minFilter;if(y.type===bn&&y.format!==ri&&y.format!==li&&e.has("OES_texture_float_linear")===!1&&((X!==Pt||ae!==Pt&&ae!==lo)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Pt,ae=ae!==Pt&&ae!==Et&&y.mipmaps.length>0?lo:Pt),i.texParameteri(R,i.TEXTURE_WRAP_S,Ce[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ce[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ce[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,st[X]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,st[ae]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,we[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Pt||y.minFilter!==lc&&y.minFilter!==Fn||y.type===bn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function lt(R,y){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",F),I(y));let ae=y.source,ee=g.get(ae);ee===void 0&&(ee={},g.set(ae,ee));let ue=U(y);if(ue!==R.__cacheKey){ee[ue]===void 0&&(ee[ue]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ee[ue].usedTimes++;let pe=ee[R.__cacheKey];pe!==void 0&&(ee[R.__cacheKey].usedTimes--,pe.usedTimes===0&&O(y)),R.__cacheKey=ue,R.__webglTexture=ee[ue].texture}return X}function Je(R,y,X){return Math.floor(Math.floor(R/X)/y)}function Dt(R,y,X,ae){let ue=R.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,X,ae,y.data);else{ue.sort((Te,N)=>Te.start-N.start);let pe=0;for(let Te=1;Te<ue.length;Te++){let N=ue[pe],K=ue[Te],oe=N.start+N.count,ce=Je(K.start,y.width,4),xe=Je(N.start,y.width,4);K.start<=oe+1&&ce===xe&&Je(K.start+K.count-1,y.width,4)===ce?N.count=Math.max(N.count,K.start+K.count-N.start):(++pe,ue[pe]=K)}ue.length=pe+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Te=0,N=ue.length;Te<N;Te++){let K=ue[Te],oe=Math.floor(K.start/4),ce=Math.ceil(K.count/4),xe=oe%y.width,_e=Math.floor(oe/y.width),Oe=ce,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,xe,_e,Oe,le,X,ae,y.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function pt(R,y,X){let ae=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ae=i.TEXTURE_3D);let ee=lt(R,y),ue=y.source;t.bindTexture(ae,R.__webglTexture,i.TEXTURE0+X);let pe=n.get(ue);if(ue.version!==pe.__version||ee===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let le=nt.getPrimaries(nt.workingColorSpace),Ze=y.colorSpace===bi?null:nt.getPrimaries(y.colorSpace),Pe=y.colorSpace===bi||le===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=v(y.image,!1,s.maxTextureSize);Q=Fe(y,Q);let de=r.convert(y.format,y.colorSpace),Te=r.convert(y.type),N=S(y.internalFormat,de,Te,y.normalized,y.colorSpace,y.isVideoTexture);Ye(ae,y);let K,oe=y.mipmaps,ce=y.isVideoTexture!==!0,xe=pe.__version===void 0||ee===!0,_e=ue.dataReady,Oe=b(y,Q);if(y.isDepthTexture)N=d(y.format===li,y.type),xe&&(ce?t.texStorage2D(i.TEXTURE_2D,1,N,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,de,Te,null));else if(y.isDataTexture)if(oe.length>0){ce&&xe&&t.texStorage2D(i.TEXTURE_2D,Oe,N,oe[0].width,oe[0].height);for(let le=0,Ze=oe.length;le<Ze;le++)K=oe[le],ce?_e&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,de,Te,K.data):t.texImage2D(i.TEXTURE_2D,le,N,K.width,K.height,0,de,Te,K.data);y.generateMipmaps=!1}else ce?(xe&&t.texStorage2D(i.TEXTURE_2D,Oe,N,Q.width,Q.height),_e&&Dt(y,Q,de,Te)):t.texImage2D(i.TEXTURE_2D,0,N,Q.width,Q.height,0,de,Te,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ce&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,N,oe[0].width,oe[0].height,Q.depth);for(let le=0,Ze=oe.length;le<Ze;le++)if(K=oe[le],y.format!==vn)if(de!==null)if(ce){if(_e)if(y.layerUpdates.size>0){let Pe=Tc(K.width,K.height,y.format,y.type);for(let ye of y.layerUpdates){let $e=K.data.subarray(ye*Pe/K.data.BYTES_PER_ELEMENT,(ye+1)*Pe/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,ye,K.width,K.height,1,de,$e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,Q.depth,de,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,N,K.width,K.height,Q.depth,0,K.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,Q.depth,de,Te,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,N,K.width,K.height,Q.depth,0,de,Te,K.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ce&&xe&&t.texStorage2D(i.TEXTURE_2D,Oe,N,oe[0].width,oe[0].height);for(let le=0,Ze=oe.length;le<Ze;le++)K=oe[le],y.format!==vn?de!==null?ce?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,de,K.data):t.compressedTexImage2D(i.TEXTURE_2D,le,N,K.width,K.height,0,K.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?_e&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,de,Te,K.data):t.texImage2D(i.TEXTURE_2D,le,N,K.width,K.height,0,de,Te,K.data)}else if(y.isDataArrayTexture)if(ce){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,N,Q.width,Q.height,Q.depth),_e)if(y.layerUpdates.size>0){let le=Tc(Q.width,Q.height,y.format,y.type);for(let Ze of y.layerUpdates){let Pe=Q.data.subarray(Ze*le/Q.data.BYTES_PER_ELEMENT,(Ze+1)*le/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,Q.width,Q.height,1,de,Te,Pe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,de,Te,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,N,Q.width,Q.height,Q.depth,0,de,Te,Q.data);else if(y.isData3DTexture)ce?(xe&&t.texStorage3D(i.TEXTURE_3D,Oe,N,Q.width,Q.height,Q.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,de,Te,Q.data)):t.texImage3D(i.TEXTURE_3D,0,N,Q.width,Q.height,Q.depth,0,de,Te,Q.data);else if(y.isFramebufferTexture){if(xe)if(ce)t.texStorage2D(i.TEXTURE_2D,Oe,N,Q.width,Q.height);else{let le=Q.width,Ze=Q.height;for(let Pe=0;Pe<Oe;Pe++)t.texImage2D(i.TEXTURE_2D,Pe,N,le,Ze,0,de,Te,null),le>>=1,Ze>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==le){le.appendChild(Q),p.add(y),le.onpaint=$e=>{let Ft=$e.changedElements;for(let zn of p)Ft.includes(zn.image)&&(zn.needsUpdate=!0)},le.requestPaint();return}let Ze;try{Ze=le.getElementImageDefaultSize(Q)}catch($e){if($e.name!=="InvalidStateError")throw $e;le.requestPaint();return}let Pe=Math.ceil(Ze.width),ye=Math.ceil(Ze.height);if(Pe===0||ye===0)return;(xe||R.__width!==Pe||R.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Pe,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Pe,R.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Pe,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ce&&xe){let le=Xe(oe[0]);t.texStorage2D(i.TEXTURE_2D,Oe,N,le.width,le.height)}for(let le=0,Ze=oe.length;le<Ze;le++)K=oe[le],ce?_e&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,de,Te,K):t.texImage2D(i.TEXTURE_2D,le,N,de,Te,K);y.generateMipmaps=!1}else if(ce){if(xe){let le=Xe(Q);t.texStorage2D(i.TEXTURE_2D,Oe,N,le.width,le.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,Te,Q)}else t.texImage2D(i.TEXTURE_2D,0,N,de,Te,Q);w(y)&&y.mipmapsAutoUpdate===!0&&T(ae),pe.__version=ue.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Mn(R,y,X){if(y.image.length!==6)return;let ae=lt(R,y),ee=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let ue=n.get(ee);if(ee.version!==ue.__version||ae===!0){t.activeTexture(i.TEXTURE0+X);let pe=nt.getPrimaries(nt.workingColorSpace),j=y.colorSpace===bi?null:nt.getPrimaries(y.colorSpace),Q=y.colorSpace===bi||pe===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let de=y.isCompressedTexture||y.image[0].isCompressedTexture,Te=y.image[0]&&y.image[0].isDataTexture,N=[];for(let ye=0;ye<6;ye++)!de&&!Te?N[ye]=v(y.image[ye],!0,s.maxCubemapSize):N[ye]=Te?y.image[ye].image:y.image[ye],N[ye]=Fe(y,N[ye]);let K=N[0],oe=r.convert(y.format,y.colorSpace),ce=r.convert(y.type),xe=S(y.internalFormat,oe,ce,y.normalized,y.colorSpace),_e=y.isVideoTexture!==!0,Oe=ue.__version===void 0||ae===!0,le=ee.dataReady,Ze=b(y,K);Ye(i.TEXTURE_CUBE_MAP,y);let Pe;if(y.isDepthTexture){if(xe=d(y.format===li,y.type),Oe)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,K.width,K.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,K.width,K.height,0,oe,ce,null)}else if(de){_e&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,xe,K.width,K.height);for(let ye=0;ye<6;ye++){Pe=N[ye].mipmaps;for(let $e=0;$e<Pe.length;$e++){let Ft=Pe[$e];y.format!==vn?oe!==null?_e?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,Ft.width,Ft.height,oe,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,xe,Ft.width,Ft.height,0,Ft.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,0,0,Ft.width,Ft.height,oe,ce,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e,xe,Ft.width,Ft.height,0,oe,ce,Ft.data)}}}else{if(Pe=y.mipmaps,_e&&Oe){Pe.length>0&&Ze++;let ye=Xe(N[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Te){_e?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,N[ye].width,N[ye].height,oe,ce,N[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,N[ye].width,N[ye].height,0,oe,ce,N[ye].data);for(let $e=0;$e<Pe.length;$e++){let zn=Pe[$e].image[ye].image;_e?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,zn.width,zn.height,oe,ce,zn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,xe,zn.width,zn.height,0,oe,ce,zn.data)}}else{_e?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,oe,ce,N[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,oe,ce,N[ye]);for(let $e=0;$e<Pe.length;$e++){let Ft=Pe[$e];_e?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,0,0,oe,ce,Ft.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,$e+1,xe,oe,ce,Ft.image[ye])}}}w(y)&&y.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ue.__version=ee.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function mt(R,y,X,ae,ee,ue){let pe=r.convert(X.format,X.colorSpace),j=r.convert(X.type),Q=S(X.internalFormat,pe,j,X.normalized,X.colorSpace),de=n.get(y),Te=n.get(X);if(Te.__renderTarget=y,!de.__hasExternalTextures){let N=Math.max(1,y.width>>ue),K=Math.max(1,y.height>>ue);ee===i.TEXTURE_3D||ee===i.TEXTURE_2D_ARRAY?t.texImage3D(ee,ue,Q,N,K,y.depth,0,pe,j,null):t.texImage2D(ee,ue,Q,N,K,0,pe,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),fe(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ee,Te.__webglTexture,0,At(y)):(ee===i.TEXTURE_2D||ee>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ee,Te.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(R,y,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let ae=y.depthTexture,ee=ae&&ae.isDepthTexture?ae.type:null,ue=d(y.stencilBuffer,ee),pe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(y),ue,y.width,y.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(y),ue,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ue,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,R)}else{let ae=y.textures;for(let ee=0;ee<ae.length;ee++){let ue=ae[ee],pe=r.convert(ue.format,ue.colorSpace),j=r.convert(ue.type),Q=S(ue.internalFormat,pe,j,ue.normalized,ue.colorSpace);fe(y)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(y),Q,y.width,y.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(y),Q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Q,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(R,y,X){let ae=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=n.get(y.depthTexture);ee.__renderTarget=y;let ue=ae?y.depthTexture.image[0]:y.depthTexture.image;(!ee.__webglTexture||ue.width!==y.width||ue.height!==y.height)&&(ue.width=y.width,ue.height=y.height,y.depthTexture.needsUpdate=!0),ae?re(y.depthTexture,0):ne(y.depthTexture,0);let pe=ee.__webglTexture,j=At(y),Q=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,de=y.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ri)fe(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Q,pe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,de,Q,pe,0);else if(y.depthTexture.format===li)fe(y)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Q,pe,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,de,Q,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(R){let y=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let ae=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ae){let ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ae.removeEventListener("dispose",ee)};ae.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=ae}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(X)for(let ae=0;ae<6;ae++)Nt(y.__webglFramebuffer[ae],R,ae);else R.texture.mipmaps.length>0?Nt(y.__webglFramebuffer[0],R,0):Nt(y.__webglFramebuffer,R,0);else if(X){y.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ae]),y.__webglDepthbuffer[ae]===void 0)y.__webglDepthbuffer[ae]=i.createRenderbuffer(),Jt(y.__webglDepthbuffer[ae],R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=y.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Jt(y.__webglDepthbuffer,R,!1);else{let ee=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function mn(R,y,X){let ae=n.get(R);y!==void 0&&mt(ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Qt(R)}function Pn(R){let y=R.texture,X=n.get(R),ae=n.get(y);R.addEventListener("dispose",z),I(R);let ee=R.textures,ue=R.isWebGLCubeRenderTarget===!0,pe=ee.length>1;if(pe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=y.version,a.memory.textures++),ue){X.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps.length>0){X.__webglFramebuffer[j]=[];for(let Q=0;Q<y.mipmaps.length;Q++)X.__webglFramebuffer[j][Q]=i.createFramebuffer()}else X.__webglFramebuffer[j]=i.createFramebuffer()}else{if(y.mipmaps.length>0){X.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)X.__webglFramebuffer[j]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(pe)for(let j=0,Q=ee.length;j<Q;j++){let de=n.get(ee[j]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&fe(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let j=0;j<ee.length;j++){let Q=ee[j];X.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[j]);let de=r.convert(Q.format,Q.colorSpace),Te=r.convert(Q.type),N=S(Q.internalFormat,de,Te,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),K=At(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,N,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,X.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(X.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)mt(X.__webglFramebuffer[j][Q],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Q);else mt(X.__webglFramebuffer[j],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);w(y)?T(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(pe){for(let j=0,Q=ee.length;j<Q;j++){let de=ee[j],Te=n.get(de),N=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(N=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(N,Te.__webglTexture),Ye(N,de),mt(X.__webglFramebuffer,R,de,i.COLOR_ATTACHMENT0+j,N,0),w(de)&&T(N)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,ae.__webglTexture),Ye(j,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)mt(X.__webglFramebuffer[Q],R,y,i.COLOR_ATTACHMENT0,j,Q);else mt(X.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,j,0);w(y)?T(j):y.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Qt(R)}function G(R){let y=R.textures;for(let X=0,ae=y.length;X<ae;X++){let ee=y[X];if(w(ee)&&ee.mipmapsAutoUpdate===!0){let ue=A(R),pe=n.get(ee).__webglTexture;t.bindTexture(ue,pe),T(ue),t.unbindTexture()}}}let In=[];function Tt(R){if(R.samples>0){if(fe(R)===!1){let y=R.textures,X=R.width,ae=R.height,ee=i.COLOR_BUFFER_BIT,ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=n.get(R),j=y.length>1;if(j)for(let de=0;de<y.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<y.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let Te=n.get(y[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Te,0)}i.blitFramebuffer(0,0,X,ae,0,0,X,ae,ee,i.NEAREST),l===!0&&(In.length=0,In.push(i.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&In.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,In))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let de=0;de<y.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);let Te=n.get(y[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function At(R){return Math.min(s.maxSamples,R.samples)}function fe(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function kt(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Fe(R,y){let X=R.colorSpace,ae=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==cs&&X!==bi&&(nt.getTransfer(X)===ut?(ae!==vn||ee!==xn)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Be("WebGLTextures: Unsupported texture color space:",X)),y}function Xe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(u.width=R.naturalWidth||R.width,u.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(u.width=R.displayWidth,u.height=R.displayHeight):(u.width=R.width,u.height=R.height),u}this.allocateTextureUnit=Se,this.resetTextureUnits=J,this.getTextureUnits=ie,this.setTextureUnits=se,this.setTexture2D=ne,this.setTexture2DArray=te,this.setTexture3D=ve,this.setTextureCube=re,this.rebindTextures=mn,this.setupRenderTarget=Pn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=fe,this.dispose=L}function mx(i,e){function t(n,s=bi){let r,a=nt.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ho)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===cc)return i.BYTE;if(n===uc)return i.SHORT;if(n===Ys)return i.UNSIGNED_SHORT;if(n===co)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===Kt)return i.HALF_FLOAT;if(n===fc)return i.ALPHA;if(n===pc)return i.RGB;if(n===vn)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===mc)return i.RED;if(n===fo)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===po)return i.RG_INTEGER;if(n===mo)return i.RGBA_INTEGER;if(n===Ur||n===Fr||n===Or||n===Br)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===xo||n===vo||n===_o)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yo||n===Mo||n===So||n===bo||n===wo||n===zr||n===To)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yo||n===Mo)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===So)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bo)return r.COMPRESSED_R11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zr)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ao||n===Eo||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ao)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Co)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Po)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===No)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zo)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ko||n===Go||n===Vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ko)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ho||n===Wo||n===kr||n===Xo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ho)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var gx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new it({vertexShader:gx,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gc=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",l=1,u=null,h=null,p=null,f=null,g=null,x=null,_=typeof XRWebGLBinding<"u",m=new kc,o={},v=t.getContextAttributes(),w=null,T=null,A=[],S=[],d=new qe,b=null,I=null,C=new rn;C.viewport=new ft;let F=new rn;F.viewport=new ft;let z=[C,F],D=new ao,E=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let ne=A[U];return ne===void 0&&(ne=new Vs,A[U]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(U){let ne=A[U];return ne===void 0&&(ne=new Vs,A[U]=ne),ne.getGripSpace()},this.getHand=function(U){let ne=A[U];return ne===void 0&&(ne=new Vs,A[U]=ne),ne.getHandSpace()};function B(U){let ne=S.indexOf(U.inputSource);if(ne===-1)return;let te=A[ne];te!==void 0&&(te.update(U.inputSource,U.frame,u||a),te.dispatchEvent({type:U.type,data:U.inputSource}))}function O(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",H);for(let U=0;U<A.length;U++){let ne=S[U];ne!==null&&(S[U]=null,A[U].disconnect(ne))}E=null,L=null,m.reset();for(let U in o)delete o[U];if(e.setRenderTarget(w),g=null,f=null,p=null,s=null,T=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(d.width,d.height,!1),I!==null){let U=I.camera;U.fov=I.fov,U.zoom=I.zoom,U.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){c=U,n.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(U){u=U},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",O),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(d),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,ve=null,re=null;v.depth&&(re=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=v.stencil?li:ri,ve=v.stencil?gs:Zn);let Ce={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new Vt(f.textureWidth,f.textureHeight,{format:vn,type:xn,depthTexture:new Mi(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let te={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new Vt(g.framebufferWidth,g.framebufferHeight,{format:vn,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(c),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(U){for(let ne=0;ne<U.removed.length;ne++){let te=U.removed[ne],ve=S.indexOf(te);ve>=0&&(S[ve]=null,A[ve].disconnect(te))}for(let ne=0;ne<U.added.length;ne++){let te=U.added[ne],ve=S.indexOf(te);if(ve===-1){for(let Ce=0;Ce<A.length;Ce++)if(Ce>=S.length){S.push(te),ve=Ce;break}else if(S[Ce]===null){S[Ce]=te,ve=Ce;break}if(ve===-1)break}let re=A[ve];re&&re.connect(te)}}function W(U,ne){ne===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(ne.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let ne=U.near,te=U.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(te=m.depthFar)),D.near=F.near=C.near=ne,D.far=F.far=C.far=te,(E!==D.near||L!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),E=D.near,L=D.far),D.layers.mask=U.layers.mask|6,C.layers.mask=D.layers.mask&-5,F.layers.mask=D.layers.mask&-3;let ve=U.parent,re=D.cameras;W(D,ve);for(let Ce=0;Ce<re.length;Ce++)W(re[Ce],ve);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&U.isPerspectiveCamera&&(I={camera:U,fov:U.fov,zoom:U.zoom}),J(U,D,ve)};function J(U,ne,te){te===null?U.matrix.copy(ne.matrixWorld):(U.matrix.copy(te.matrixWorld),U.matrix.invert(),U.matrix.multiply(ne.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(ne.projectionMatrix),U.projectionMatrixInverse.copy(ne.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=za*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(U){l=U,f!==null&&(f.fixedFoveation=U),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(U){return o[U]};let ie=null;function se(U,ne){if(h=ne.getViewerPose(u||a),x=ne,h!==null){let te=h.views;g!==null&&(e.setRenderTargetFramebuffer(T,g.framebuffer),e.setRenderTarget(T));let ve=!1;te.length!==D.cameras.length&&(D.cameras.length=0,ve=!0);for(let we=0;we<te.length;we++){let Ye=te[we],lt=null;if(g!==null)lt=g.getViewport(Ye);else{let Dt=p.getViewSubImage(f,Ye);lt=Dt.viewport,we===0&&(e.setRenderTargetTextures(T,Dt.colorTexture,Dt.depthStencilTexture),e.setRenderTarget(T))}let Je=z[we];Je===void 0&&(Je=new rn,Je.layers.enable(we),Je.viewport=new ft,z[we]=Je),Je.matrix.fromArray(Ye.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(Ye.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(lt.x,lt.y,lt.width,lt.height),we===0&&(D.matrix.copy(Je.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ve===!0&&D.cameras.push(Je)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){p=n.getBinding();let we=p.getDepthInformation(te[0]);we&&we.isValid&&we.texture&&m.init(we,s.renderState)}if(re&&re.includes("camera-access")&&_){e.state.unbindTexture(),p=n.getBinding();for(let we=0;we<te.length;we++){let Ye=te[we].camera;if(Ye){let lt=o[Ye];lt||(lt=new Tr,o[Ye]=lt);let Je=p.getCameraImage(Ye);lt.sourceTexture=Je}}}}for(let te=0;te<A.length;te++){let ve=S[te],re=A[te];ve!==null&&re!==void 0&&re.update(ve,ne,u||a)}ie&&ie(U,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),x=null}let Se=new Kh;Se.setAnimationLoop(se),this.setAnimationLoop=function(U){ie=U},this.dispose=function(){}}},vx=new xt,od=new Ve;od.set(-1,0,0,0,1,0,0,0,1);function _x(i,e){function t(m,o){m.matrixAutoUpdate===!0&&m.updateMatrix(),o.value.copy(m.matrix)}function n(m,o){o.color.getRGB(m.fogColor.value,Sc(i)),o.isFog?(m.fogNear.value=o.near,m.fogFar.value=o.far):o.isFogExp2&&(m.fogDensity.value=o.density)}function s(m,o,v,w,T){o.isNodeMaterial?o.uniformsNeedUpdate=!1:o.isMeshBasicMaterial?r(m,o):o.isMeshLambertMaterial?(r(m,o),o.envMap&&(m.envMapIntensity.value=o.envMapIntensity)):o.isMeshToonMaterial?(r(m,o),p(m,o)):o.isMeshPhongMaterial?(r(m,o),h(m,o),o.envMap&&(m.envMapIntensity.value=o.envMapIntensity)):o.isMeshStandardMaterial?(r(m,o),f(m,o),o.isMeshPhysicalMaterial&&g(m,o,T)):o.isMeshMatcapMaterial?(r(m,o),x(m,o)):o.isMeshDepthMaterial?r(m,o):o.isMeshDistanceMaterial?(r(m,o),_(m,o)):o.isMeshNormalMaterial?r(m,o):o.isLineBasicMaterial?(a(m,o),o.isLineDashedMaterial&&c(m,o)):o.isPointsMaterial?l(m,o,v,w):o.isSpriteMaterial?u(m,o):o.isShadowMaterial?(m.color.value.copy(o.color),m.opacity.value=o.opacity):o.isShaderMaterial&&(o.uniformsNeedUpdate=!1)}function r(m,o){m.opacity.value=o.opacity,o.color&&m.diffuse.value.copy(o.color),o.emissive&&m.emissive.value.copy(o.emissive).multiplyScalar(o.emissiveIntensity),o.map&&(m.map.value=o.map,t(o.map,m.mapTransform)),o.alphaMap&&(m.alphaMap.value=o.alphaMap,t(o.alphaMap,m.alphaMapTransform)),o.bumpMap&&(m.bumpMap.value=o.bumpMap,t(o.bumpMap,m.bumpMapTransform),m.bumpScale.value=o.bumpScale,o.side===$t&&(m.bumpScale.value*=-1)),o.normalMap&&(m.normalMap.value=o.normalMap,t(o.normalMap,m.normalMapTransform),m.normalScale.value.copy(o.normalScale),o.side===$t&&m.normalScale.value.negate()),o.displacementMap&&(m.displacementMap.value=o.displacementMap,t(o.displacementMap,m.displacementMapTransform),m.displacementScale.value=o.displacementScale,m.displacementBias.value=o.displacementBias),o.emissiveMap&&(m.emissiveMap.value=o.emissiveMap,t(o.emissiveMap,m.emissiveMapTransform)),o.specularMap&&(m.specularMap.value=o.specularMap,t(o.specularMap,m.specularMapTransform)),o.alphaTest>0&&(m.alphaTest.value=o.alphaTest);let v=e.get(o),w=v.envMap,T=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(od),m.reflectivity.value=o.reflectivity,m.ior.value=o.ior,m.refractionRatio.value=o.refractionRatio),o.lightMap&&(m.lightMap.value=o.lightMap,m.lightMapIntensity.value=o.lightMapIntensity,t(o.lightMap,m.lightMapTransform)),o.aoMap&&(m.aoMap.value=o.aoMap,m.aoMapIntensity.value=o.aoMapIntensity,t(o.aoMap,m.aoMapTransform))}function a(m,o){m.diffuse.value.copy(o.color),m.opacity.value=o.opacity,o.map&&(m.map.value=o.map,t(o.map,m.mapTransform))}function c(m,o){m.dashSize.value=o.dashSize,m.totalSize.value=o.dashSize+o.gapSize,m.scale.value=o.scale}function l(m,o,v,w){m.diffuse.value.copy(o.color),m.opacity.value=o.opacity,m.size.value=o.size*v,m.scale.value=w*.5,o.map&&(m.map.value=o.map,t(o.map,m.uvTransform)),o.alphaMap&&(m.alphaMap.value=o.alphaMap,t(o.alphaMap,m.alphaMapTransform)),o.alphaTest>0&&(m.alphaTest.value=o.alphaTest)}function u(m,o){m.diffuse.value.copy(o.color),m.opacity.value=o.opacity,m.rotation.value=o.rotation,o.map&&(m.map.value=o.map,t(o.map,m.mapTransform)),o.alphaMap&&(m.alphaMap.value=o.alphaMap,t(o.alphaMap,m.alphaMapTransform)),o.alphaTest>0&&(m.alphaTest.value=o.alphaTest)}function h(m,o){m.specular.value.copy(o.specular),m.shininess.value=Math.max(o.shininess,1e-4)}function p(m,o){o.gradientMap&&(m.gradientMap.value=o.gradientMap)}function f(m,o){m.metalness.value=o.metalness,o.metalnessMap&&(m.metalnessMap.value=o.metalnessMap,t(o.metalnessMap,m.metalnessMapTransform)),m.roughness.value=o.roughness,o.roughnessMap&&(m.roughnessMap.value=o.roughnessMap,t(o.roughnessMap,m.roughnessMapTransform)),o.envMap&&(m.envMapIntensity.value=o.envMapIntensity)}function g(m,o,v){m.ior.value=o.ior,o.diffuseRoughness>0&&(m.diffuseRoughness.value=o.diffuseRoughness,o.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=o.diffuseRoughnessMap,t(o.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),o.sheen>0&&(m.sheenColor.value.copy(o.sheenColor).multiplyScalar(o.sheen),m.sheenRoughness.value=o.sheenRoughness,o.sheenColorMap&&(m.sheenColorMap.value=o.sheenColorMap,t(o.sheenColorMap,m.sheenColorMapTransform)),o.sheenRoughnessMap&&(m.sheenRoughnessMap.value=o.sheenRoughnessMap,t(o.sheenRoughnessMap,m.sheenRoughnessMapTransform))),o.clearcoat>0&&(m.clearcoat.value=o.clearcoat,m.clearcoatRoughness.value=o.clearcoatRoughness,o.clearcoatMap&&(m.clearcoatMap.value=o.clearcoatMap,t(o.clearcoatMap,m.clearcoatMapTransform)),o.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=o.clearcoatRoughnessMap,t(o.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),o.clearcoatNormalMap&&(m.clearcoatNormalMap.value=o.clearcoatNormalMap,t(o.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(o.clearcoatNormalScale),o.side===$t&&m.clearcoatNormalScale.value.negate())),o.dispersion>0&&(m.dispersion.value=o.dispersion),o.retroreflectivity>0&&(m.retroreflectivity.value=o.retroreflectivity),o.iridescence>0&&(m.iridescence.value=o.iridescence,m.iridescenceIOR.value=o.iridescenceIOR,m.iridescenceThicknessMinimum.value=o.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=o.iridescenceThicknessMaximum,o.iridescenceMap&&(m.iridescenceMap.value=o.iridescenceMap,t(o.iridescenceMap,m.iridescenceMapTransform)),o.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=o.iridescenceThicknessMap,t(o.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),o.transmission>0&&(m.transmission.value=o.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),o.transmissionMap&&(m.transmissionMap.value=o.transmissionMap,t(o.transmissionMap,m.transmissionMapTransform)),m.thickness.value=o.thickness,o.thicknessMap&&(m.thicknessMap.value=o.thicknessMap,t(o.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=o.attenuationDistance,m.attenuationColor.value.copy(o.attenuationColor)),o.anisotropy>0&&(m.anisotropyVector.value.set(o.anisotropy*Math.cos(o.anisotropyRotation),o.anisotropy*Math.sin(o.anisotropyRotation)),o.anisotropyMap&&(m.anisotropyMap.value=o.anisotropyMap,t(o.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=o.specularIntensity,m.specularColor.value.copy(o.specularColor),o.specularColorMap&&(m.specularColorMap.value=o.specularColorMap,t(o.specularColorMap,m.specularColorMapTransform)),o.specularIntensityMap&&(m.specularIntensityMap.value=o.specularIntensityMap,t(o.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,o){o.matcap&&(m.matcap.value=o.matcap)}function _(m,o){let v=e.get(o).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yx(i,e,t,n){let s={},r={};function a(v,w){let T=w.program;n.uniformBlockBinding(v,T,s[v.id])}function c(v,w){let T=s[v.id];T===void 0&&(x(v),T=l(v),s[v.id]=T,v.addEventListener("dispose",m));let A=w.program;n.updateUBOMapping(v,A);let S=e.render.frame;r[v.id]!==S&&(u(v),r[v.id]=S)}function l(v){let w=i.createBuffer(),T=v.__size,A=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function u(v){let w=s[v.id],T=v.uniforms,A=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let S=0,d=T.length;S<d;S++){let b=T[S];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)h(b[I],S,I,A);else h(b,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,w,T,A){if(f(v,w,T,A)===!0){let S=v.__offset,d=v.value;if(Array.isArray(d)){let b=0;for(let I=0;I<d.length;I++){let C=d[I],F=_(C,!0);p(C,v.__data,b),b+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function p(v,w,T){typeof v=="number"||typeof v=="boolean"?w[T]=v:v.isMatrix3?(w[T]=v.elements[0],w[T+1]=v.elements[1],w[T+2]=v.elements[2],w[T+3]=0,w[T+4]=v.elements[3],w[T+5]=v.elements[4],w[T+6]=v.elements[5],w[T+7]=0,w[T+8]=v.elements[6],w[T+9]=v.elements[7],w[T+10]=v.elements[8],w[T+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-T),T):v.toArray(w,T)}function f(v,w,T,A){let S=v.value,d=w+"_"+T;if(Array.isArray(S)){A[d]===void 0&&(A[d]=[]);let b=A[d],I=!1;for(let C=0;C<S.length;C++)g(S[C],b,C)===!0&&(I=!0);return I}return g(S,A,d)}function g(v,w,T){if(w[T]===void 0)return typeof v=="number"||typeof v=="boolean"?w[T]=v:ArrayBuffer.isView(v)?w[T]=v.slice():w[T]=v.clone(),!0;{let A=w[T];if(typeof v=="number"||typeof v=="boolean"){if(A!==v)return w[T]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(A.equals(v)===!1)return A.copy(v),!0}}return!1}function x(v){let w=v.uniforms,T=0,A=16;for(let d=0,b=w.length;d<b;d++){let I=Array.isArray(w[d])?w[d]:[w[d]];for(let C=0,F=I.length;C<F;C++){let z=I[C],D=Array.isArray(z.value)?z.value:[z.value],E=Array.isArray(w[d])||Array.isArray(z.value),L=T;for(let O=0,H=D.length;O<H;O++){let W=D[O],J=_(W,E),ie=T%A,se=ie%J.boundary,Se=ie+se;T+=se,Se!==0&&A-Se<J.storage&&(T+=A-Se),O===0&&(L=T),T+=J.storage}let B=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new B((T-L)/Float32Array.BYTES_PER_ELEMENT),z.__offset=L}}let S=T%A;return S>0&&(T+=A-S),v.__size=T,v.__cache={},this}function _(v,w){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=16,T.storage=48):v.isMatrix4?(T.boundary=16,T.storage=64):v.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(v){let w=v.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function o(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:c,dispose:o}}var Mx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;function Sx(){return ci===null&&(ci=new zi(Mx,16,16,Zi,Kt),ci.name="DFG_LUT",ci.minFilter=Et,ci.magFilter=Et,ci.wrapS=Dn,ci.wrapT=Dn,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var jo=class{constructor(e={}){let{canvas:t=Sh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:g=xn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=g,m=new Set([mo,po,fo]),o=new Set([xn,Zn,Ys,gs,uo,ho]),v=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,d=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,z=null,D=null,E=null,L=null;this._outputColorSpace=Zt;let B=0,O=0,H=null,W=-1,J=null,ie=new ft,se=new ft,Se=null,U=new ke(0),ne=0,te=t.width,ve=t.height,re=1,Ce=null,st=null,we=new ft(0,0,te,ve),Ye=new ft(0,0,te,ve),lt=!1,Je=new ds,Dt=new Ha,pt=!1,Mn=!1,mt=new xt,Jt=new Y,Nt=new ft,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mn=!1;function Pn(){return H===null?re:1}let G=n;function In(M,k){return t.getContext(M,k)}let Tt,At,fe,kt,Fe,Xe,R,y,X,ae,ee,ue,pe,j,Q,de,Te,N,K,oe,ce,xe,_e;try{let M={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),G===null){let k="webgl2";if(G=In(k,M),G===null)throw In(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(M){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Be("WebGLRenderer: "+M.message),M}function Oe(){Tt=new D0(G),Tt.init(),ce=new mx(G,Tt),At=new S0(G,Tt,e,ce),fe=new fx(G,Tt),At.reversedDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),D=G.createFramebuffer(),E=G.createFramebuffer(),L=G.createFramebuffer(),kt=new F0(G),Fe=new Qg,Xe=new px(G,Tt,fe,Fe,At,ce,kt),R=new L0(C),y=new Uf(G),xe=new y0(G,y),X=new N0(G,y,kt,xe),ae=new B0(G,X,y,xe,kt),N=new O0(G,At,Xe),Q=new b0(Fe),ee=new jg(C,R,Tt,At,xe,Q),ue=new _x(C,Fe),pe=new tx,j=new ox(Tt),Te=new _0(C,R,fe,ae,x,l),de=new dx(C,ae,At),_e=new yx(G,kt,At,fe),K=new M0(G,Tt,kt),oe=new U0(G,Tt,kt),kt.programs=ee.programs,C.capabilities=At,C.extensions=Tt,C.properties=Fe,C.renderLists=pe,C.shadowMap=de,C.state=fe,C.info=kt}_!==xn&&(I=new k0(_,t.width,t.height,c,s,r));let le=new Gc(C,G);this.xr=le,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let M=Tt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Tt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(M){M===void 0||M===re||(re=M,this.setSize(te,ve,!1))},this.getSize=function(M){return M.set(te,ve)},this.setSize=function(M,k,$=!0){if(le.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}te=M,ve=k,t.width=Math.floor(M*re),t.height=Math.floor(k*re),$===!0&&(t.style.width=M+"px",t.style.height=k+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,k)},this.getDrawingBufferSize=function(M){return M.set(te*re,ve*re).floor()},this.setDrawingBufferSize=function(M,k,$){te=M,ve=k,re=$,t.width=Math.floor(M*$),t.height=Math.floor(k*$),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,M,k)},this.setEffects=function(M){if(_===xn){Be("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let k=0;k<M.length;k++)if(M[k].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ie)},this.getViewport=function(M){return M.copy(we)},this.setViewport=function(M,k,$,q){M.isVector4?we.set(M.x,M.y,M.z,M.w):we.set(M,k,$,q),fe.viewport(ie.copy(we).multiplyScalar(Pn()).round())},this.getScissor=function(M){return M.copy(Ye)},this.setScissor=function(M,k,$,q){M.isVector4?Ye.set(M.x,M.y,M.z,M.w):Ye.set(M,k,$,q),fe.scissor(se.copy(Ye).multiplyScalar(Pn()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(M){fe.setScissorTest(lt=M)},this.setOpaqueSort=function(M){Ce=M},this.setTransparentSort=function(M){st=M},this.getClearColor=function(M){return M.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor(...arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha(...arguments)},this.clear=function(M=!0,k=!0,$=!0){let q=0;if(M){let Z=!1;if(H!==null){let me=H.texture.format;Z=m.has(me)}if(Z){let me=H.texture.type,Ae=o.has(me),ge=Te.getClearColor(),be=Te.getClearAlpha(),De=ge.r,ze=ge.g,tt=ge.b;Ae?(v[0]=De,v[1]=ze,v[2]=tt,v[3]=be,G.clearBufferuiv(G.COLOR,0,v)):(w[0]=De,w[1]=ze,w[2]=tt,w[3]=be,G.clearBufferiv(G.COLOR,0,w))}else q|=G.COLOR_BUFFER_BIT}k&&(q|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&G.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),z=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),I!==null&&I.dispose(),Te.dispose(),pe.dispose(),j.dispose(),Xe.dispose(),Fe.dispose(),R.dispose(),ae.dispose(),X.dispose(),xe.dispose(),_e.dispose(),ee.dispose(),le.dispose(),le.removeEventListener("sessionstart",su),le.removeEventListener("sessionend",ru),ts.stop()};function Ze(M){M.preventDefault(),yc("WebGLRenderer: Context Lost."),F=!0}function Pe(){yc("WebGLRenderer: Context Restored."),F=!1;let M=kt.autoReset,k=de.enabled,$=de.autoUpdate,q=de.needsUpdate,Z=de.type;Oe(),kt.autoReset=M,de.enabled=k,de.autoUpdate=$,de.needsUpdate=q,de.type=Z}function ye(M){Be("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function $e(M){let k=M.target;k.removeEventListener("dispose",$e),Ft(k)}function Ft(M){zn(M),Fe.remove(M)}function zn(M){let k=Fe.get(M).programs;k!==void 0&&(k.forEach(function($){ee.releaseProgram($)}),(M.isShaderMaterial||M.isNodeMaterial)&&ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,k,$,q,Z,me){k===null&&(k=Qt);let Ae=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ge=Gd(M,k,$,q,Z);fe.setMaterial(q,Ae);let be=$.index,De=1;if(q.wireframe===!0){if(be=X.getWireframeAttribute($),be===void 0)return;De=2}let ze=$.drawRange,tt=$.attributes.position,Re=ze.start*De,je=(ze.start+ze.count)*De;me!==null&&(Re=Math.max(Re,me.start*De),je=Math.min(je,(me.start+me.count)*De)),be!==null?(Re=Math.max(Re,0),je=Math.min(je,be.count)):tt!=null&&(Re=Math.max(Re,0),je=Math.min(je,tt.count));let Lt=je-Re;if(Lt<0||Lt===1/0)return;xe.setup(Z,q,ge,$,be);let gt,dt=K;if(be!==null&&(gt=y.get(be),dt=oe,dt.setIndex(gt)),Z.isMesh)q.wireframe===!0?(fe.setLineWidth(q.wireframeLinewidth*Pn()),dt.setMode(G.LINES)):dt.setMode(G.TRIANGLES);else if(Z.isLine){let en=q.linewidth;en===void 0&&(en=1),fe.setLineWidth(en*Pn()),Z.isLineSegments?dt.setMode(G.LINES):Z.isLineLoop?dt.setMode(G.LINE_LOOP):dt.setMode(G.LINE_STRIP)}else Z.isPoints?dt.setMode(G.POINTS):Z.isSprite&&dt.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))dt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let en=Z._multiDrawStarts,Ee=Z._multiDrawCounts,gn=Z._multiDrawCount,ct=be?y.get(be).bytesPerElement:1,ns=Fe.get(q).currentProgram.getUniforms();for(let tn=0;tn<gn;tn++)ns.setValue(G,"_gl_DrawID",tn),dt.render(en[tn]/ct,Ee[tn])}else if(Z.isInstancedMesh)dt.renderInstances(Re,Lt,Z.count);else if($.isInstancedBufferGeometry){let en=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ee=Math.min($.instanceCount,en);dt.renderInstances(Re,Lt,Ee)}else dt.render(Re,Lt)};function iu(M,k,$,q){z!==null&&M.isNodeMaterial&&z.setObject(q,M),pt===!0&&Q.setState(M,$,!1),M.transparent===!0&&M.side===It&&M.forceSinglePass===!1?(M.side=$t,M.needsUpdate=!0,or(M,k,q),M.side=Yn,M.needsUpdate=!0,or(M,k,q),M.side=It):or(M,k,q)}this.compile=function(M,k,$=null){$===null&&($=M),z!==null&&z.renderStart(M,k,$),S=j.get($),S.init(k),b.push(S),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),M!==$&&M.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),z!==null&&z.updateLights(S.state.lightsArray),Mn=this.localClippingEnabled,pt=Q.init(this.clippingPlanes,Mn),pt===!0&&Q.setGlobalState(this.clippingPlanes,k),z!==null&&de.render(S.state.shadowsArray,$,k);let q=new Set;return M.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let me=Z.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){let ge=me[Ae];iu(ge,$,k,Z),q.add(ge)}else iu(me,$,k,Z),q.add(me)}),S=b.pop(),z!==null&&z.renderEnd(),q},this.compileAsync=function(M,k,$=null){let q=this.compile(M,k,$);return new Promise(Z=>{function me(){if(q.forEach(function(Ae){let be=Fe.get(Ae).currentProgram;(be===void 0||be.isReady())&&q.delete(Ae)}),q.size===0){Z(M);return}setTimeout(me,10)}Tt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let gl=null;function zd(M){gl&&gl(M)}function su(){ts.stop()}function ru(){ts.start()}let ts=new Kh;ts.setAnimationLoop(zd),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(M){gl=M,le.setAnimationLoop(M),M===null?ts.stop():ts.start()},le.addEventListener("sessionstart",su),le.addEventListener("sessionend",ru),this.render=function(M,k){if(k!==void 0&&k.isCamera!==!0){Be("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(M,k);let $=le.enabled===!0&&le.isPresenting===!0,q=I!==null&&(H===null||$)&&I.begin(C,H);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,k,H),S=j.get(M,b.length),S.init(k),S.state.textureUnits=Xe.getTextureUnits(),b.push(S),mt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Dt.setFromArrayCamera(k):Je.setFromProjectionMatrix(mt,Nn,k.reversedDepth),Mn=this.localClippingEnabled,pt=Q.init(this.clippingPlanes,Mn),A=pe.get(M,d.length),A.init(),d.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Ae=C.xr.getDepthSensingMesh();Ae!==null&&xl(Ae,k,-1/0,C.sortObjects)}xl(M,k,0,C.sortObjects),A.finish(),z!==null&&z.updateLights(S.state.lightsArray),C.sortObjects===!0&&A.sort(Ce,st),mn=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,mn&&Te.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),pt===!0&&Q.beginShadows();let Z=S.state.shadowsArray;if(de.render(Z,M,k),pt===!0&&Q.endShadows(),(q&&I.hasRenderPass())===!1){let Ae=A.opaque,ge=A.transmissive;if(S.setupLights(),k.isArrayCamera){let be=k.cameras;if(ge.length>0)for(let De=0,ze=be.length;De<ze;De++){let tt=be[De];ou(Ae,ge,M,tt)}mn&&Te.render(M);for(let De=0,ze=be.length;De<ze;De++){let tt=be[De];au(A,M,tt,tt.viewport)}}else ge.length>0&&ou(Ae,ge,M,k),mn&&Te.render(M),au(A,M,k)}H!==null&&O===0&&(Xe.updateMultisampleRenderTarget(H),Xe.updateRenderTargetMipmap(H)),q&&I.end(C),M.isScene===!0&&M.onAfterRender(C,M,k),xe.resetDefaultState(),W=-1,J=null,b.pop(),b.length>0?(S=b[b.length-1],Xe.setTextureUnits(S.state.textureUnits),pt===!0&&Q.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,z!==null&&z.renderEnd()};function xl(M,k,$,q){if(M.visible===!1)return;if(M.layers.test(k.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(k);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Ae=k.isArrayCamera?Dt:Je;if(!M.frustumCulled||M.intersectsFrustum(Ae)){q&&Nt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(mt);let ge=ae.update(M),be=M.material;be.visible&&A.push(M,ge,be,$,Nt.z,null,k)}}else if(M.isMesh||M.isLine||M.isPoints){let Ae=k.isArrayCamera?Dt:Je;if(!M.frustumCulled||M.intersectsFrustum(Ae)){let ge=ae.update(M),be=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Nt.copy(M.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Nt.copy(ge.boundingSphere.center)),Nt.applyMatrix4(M.matrixWorld).applyMatrix4(mt)),Array.isArray(be)){let De=ge.groups;for(let ze=0,tt=De.length;ze<tt;ze++){let Re=De[ze],je=be[Re.materialIndex];je&&je.visible&&A.push(M,ge,je,$,Nt.z,Re,k)}}else be.visible&&A.push(M,ge,be,$,Nt.z,null,k)}}}let me=M.children;for(let Ae=0,ge=me.length;Ae<ge;Ae++)xl(me[Ae],k,$,q)}function au(M,k,$,q){let{opaque:Z,transmissive:me,transparent:Ae}=M;S.setupLightsView($),pt===!0&&Q.setGlobalState(C.clippingPlanes,$),q&&fe.viewport(ie.copy(q)),Z.length>0&&jr(Z,k,$),me.length>0&&jr(me,k,$),Ae.length>0&&jr(Ae,k,$),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function ou(M,k,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Re=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new Vt(1,1,{generateMipmaps:!0,type:Re?Kt:xn,minFilter:Fn,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let me=S.state.transmissionRenderTarget[q.id],Ae=q.viewport||ie;me.setSize(Ae.z*C.transmissionResolutionScale,Ae.w*C.transmissionResolutionScale);let ge=C.getRenderTarget(),be=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(U),ne=C.getClearAlpha(),ne<1&&C.setClearColor(16777215,.5),C.clear(),mn&&Te.render($);let ze=C.toneMapping;C.toneMapping=Un;let tt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),pt===!0&&Q.setGlobalState(C.clippingPlanes,q),jr(M,$,q),Xe.updateMultisampleRenderTarget(me),Xe.updateRenderTargetMipmap(me),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let je=0,Lt=k.length;je<Lt;je++){let gt=k[je],{object:dt,geometry:en,material:Ee,group:gn}=gt;if(Ee.side===It&&dt.layers.test(q.layers)){let ct=Ee.side;Ee.side=$t,Ee.needsUpdate=!0,lu(dt,$,q,en,Ee,gn),Ee.side=ct,Ee.needsUpdate=!0,Re=!0}}Re===!0&&(Xe.updateMultisampleRenderTarget(me),Xe.updateRenderTargetMipmap(me))}C.setRenderTarget(ge,be,De),C.setClearColor(U,ne),tt!==void 0&&(q.viewport=tt),C.toneMapping=ze}function jr(M,k,$){let q=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,me=M.length;Z<me;Z++){let Ae=M[Z],{object:ge,geometry:be,group:De}=Ae,ze=Ae.material;ze.allowOverride===!0&&q!==null&&(ze=q),ge.layers.test($.layers)&&lu(ge,k,$,be,ze,De)}}function lu(M,k,$,q,Z,me){z!==null&&Z.isNodeMaterial&&z.setObject(M,Z),M.onBeforeRender(C,k,$,q,Z,me),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Z.onBeforeRender(C,k,$,q,M,me),Z.transparent===!0&&Z.side===It&&Z.forceSinglePass===!1?(Z.side=$t,Z.needsUpdate=!0,C.renderBufferDirect($,k,q,Z,M,me),Z.side=Yn,Z.needsUpdate=!0,C.renderBufferDirect($,k,q,Z,M,me),Z.side=It):C.renderBufferDirect($,k,q,Z,M,me),M.onAfterRender(C,k,$,q,Z,me)}function cu(M){let k=0;for(let $ of M)$.texture!==null&&k++;return k}function or(M,k,$){k.isScene!==!0&&(k=Qt);let q=Fe.get(M),Z=S.state.lights,me=S.state.shadowsArray,Ae=Z.state.version,ge=ee.getParameters(M,Z.state,me,k,$,S.state.lightProbeGridArray),be=ee.getProgramCacheKey(ge),De=q.programs;q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let ze=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;q.envMap=R.get(M.envMap||q.environment,ze),q.envMapRotation=q.environment!==null&&M.envMap===null?k.environmentRotation:M.envMapRotation,De===void 0&&(M.addEventListener("dispose",$e),De=new Map,q.programs=De,q.programVariants=new Map);let tt=De.get(be);if(tt!==void 0){if(q.currentProgram===tt&&q.lightsStateVersion===Ae)return hu(M,ge),tt}else ge.uniforms=ee.getUniforms(M),z!==null&&M.isNodeMaterial&&z.build(M,$,ge),M.onBeforeCompile(ge,C),tt=ee.acquireProgram(ge,be),De.set(be,tt),q.uniforms=ge.uniforms;let Re=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Re.clippingPlanes=Q.uniform),hu(M,ge),q.needsLights=Hd(M),q.lightsStateVersion=Ae,q.needsLights&&(Re.ambientLightColor.value=Z.state.ambient,Re.sunLights.value=Z.state.sun,Re.sunLightShadows.value=Z.state.sunShadow,Re.directionalLights.value=Z.state.directional,Re.directionalLightShadows.value=Z.state.directionalShadow,Re.spotLights.value=Z.state.spot,Re.spotLightShadows.value=Z.state.spotShadow,Re.rectAreaLights.value=Z.state.rectArea,Re.ltc_1.value=Z.state.rectAreaLTC1,Re.ltc_2.value=Z.state.rectAreaLTC2,Re.pointLights.value=Z.state.point,Re.pointLightShadows.value=Z.state.pointShadow,Re.hemisphereLights.value=Z.state.hemi,Re.sunShadowMatrix.value=Z.state.sunShadowMatrix,Re.sunShadowCascade.value=Z.state.sunShadowCascade,Re.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Re.spotLightMatrix.value=Z.state.spotLightMatrix,Re.spotLightMap.value=Z.state.spotLightMap,Re.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=cu(S.state.lightProbeGridArray),q.currentProgram=tt,q.uniformsList=null,tt}function kd(M,k,$,q,Z){let me=Fe.get(M),Ae=me.currentProgram.id+","+q+","+Z,ge=me.programVariants.get(Ae);return ge===void 0?(ge=or(M,k,$),me.programVariants.set(Ae,ge)):(me.currentProgram=ge,me.uniformsList=null,me.outputColorSpace=q,me.toneMapping=Z),ge}function uu(M){if(M.uniformsList===null){let k=M.currentProgram.getUniforms();M.uniformsList=Zs.seqWithValue(k.seq,M.uniforms)}return M.uniformsList}function hu(M,k){let $=Fe.get(M);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function Gd(M,k,$,q,Z){k.isScene!==!0&&(k=Qt),Xe.resetTextureUnits();let me=k.fog,Ae=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,ge=H===null?C.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:nt.workingColorSpace,be=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,De=R.get(q.envMap||Ae,be),ze=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,tt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Re=!!$.morphAttributes.position,je=!!$.morphAttributes.normal,Lt=!!$.morphAttributes.color,gt=Un;q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(gt=C.toneMapping);let dt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,en=dt!==void 0?dt.length:0,Ee=Fe.get(q),gn=S.state.lights;if(pt===!0&&(Mn===!0||M!==J)){let St=M===J&&q.id===W;Q.setState(q,M,St)}let ct=!1,ns=!1;q.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==gn.state.version||Z.isBatchedMesh&&Ee.batching===!1||!Z.isBatchedMesh&&Ee.batching===!0||Z.isBatchedMesh&&Ee.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ee.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ee.instancing===!1||!Z.isInstancedMesh&&Ee.instancing===!0||Z.isSkinnedMesh&&Ee.skinning===!1||!Z.isSkinnedMesh&&Ee.skinning===!0||Z.isInstancedMesh&&Ee.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ee.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ee.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ee.instancingMorph===!1&&Z.morphTexture!==null||Ee.envMap!==De||q.fog===!0&&Ee.fog!==me||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==Q.numPlanes||Ee.numIntersection!==Q.numIntersection)||Ee.vertexAlphas!==ze||Ee.vertexTangents!==tt||Ee.morphTargets!==Re||Ee.morphNormals!==je||Ee.morphColors!==Lt||Ee.morphTargetsCount!==en||Ee.numLightProbeGrids!==cu(S.state.lightProbeGridArray)?ct=!0:(Ee.outputColorSpace!==ge||Ee.toneMapping!==gt)&&(ns=!0):(ct=!0,Ee.__version=q.version);let tn=Ee.currentProgram;(ct===!0||ns===!0)&&(tn=ns===!0?kd(q,k,Z,ge,gt):or(q,k,Z),z&&q.isNodeMaterial&&z.onUpdateProgram(q,tn,Ee));let Qr=!1,Ri=!1,is=!1,rt=tn.getUniforms(),Yt=Ee.uniforms;if(fe.useProgram(tn.program)&&(Qr=!0,Ri=!0,is=!0),q.id!==W&&(W=q.id,Ri=!0),Qr||J!==M){fe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),rt.setValue(G,"projectionMatrix",M.projectionMatrix),rt.setValue(G,"viewMatrix",M.matrixWorldInverse);let Gt=rt.map.cameraPosition;Gt!==void 0&&Gt.setValue(G,Jt.setFromMatrixPosition(M.matrixWorld)),At.logarithmicDepthBuffer&&rt.setValue(G,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&rt.setValue(G,"isOrthographic",M.isOrthographicCamera===!0),J!==M&&(J=M,Ri=!0,is=!0)}if(Ee.needsLights&&(gn.state.sunShadowMap.length>0&&rt.setValue(G,"sunShadowMap",gn.state.sunShadowMap,Xe),gn.state.directionalShadowMap.length>0&&rt.setValue(G,"directionalShadowMap",gn.state.directionalShadowMap,Xe),gn.state.spotShadowMap.length>0&&rt.setValue(G,"spotShadowMap",gn.state.spotShadowMap,Xe),gn.state.pointShadowMap.length>0&&rt.setValue(G,"pointShadowMap",gn.state.pointShadowMap,Xe)),Z.isSkinnedMesh){rt.setOptional(G,Z,"bindMatrix"),rt.setOptional(G,Z,"bindMatrixInverse");let St=Z.skeleton;St&&(St.boneTexture===null&&St.computeBoneTexture(),rt.setValue(G,"boneTexture",St.boneTexture,Xe))}Z.isBatchedMesh&&(rt.setOptional(G,Z,"batchingTexture"),rt.setValue(G,"batchingTexture",Z._matricesTexture,Xe),rt.setOptional(G,Z,"batchingIdTexture"),rt.setValue(G,"batchingIdTexture",Z._indirectTexture,Xe),rt.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&rt.setValue(G,"batchingColorTexture",Z._colorsTexture,Xe));let kn=$.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&N.update(Z,$,tn),(Ri||Ee.receiveShadow!==Z.receiveShadow)&&(Ee.receiveShadow=Z.receiveShadow,rt.setValue(G,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(Yt.envMapIntensity.value=k.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=Sx()),Ri){if(rt.setValue(G,"toneMappingExposure",C.toneMappingExposure),Ee.needsLights&&Vd(Yt,is),me&&q.fog===!0&&ue.refreshFogUniforms(Yt,me),ue.refreshMaterialUniforms(Yt,q,re,ve,S.state.transmissionRenderTarget[M.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){let St=T,Gt=0;for(let ti of S.state.lightProbeGridArray)ti.texture!==null&&(St.textures[Gt]=ti.texture,St.min[Gt]=ti.boundingBox.min,St.max[Gt]=ti.boundingBox.max,St.resolution[Gt]=ti.resolution,St.intensity[Gt]=ti.intensity,Gt++);for(let ti in St)St[ti].length=Gt;Yt.probesSH.value=St.textures,Yt.probesMin.value=St.min,Yt.probesMax.value=St.max,Yt.probesResolution.value=St.resolution,Yt.probesIntensity.value=St.intensity}Zs.upload(G,uu(Ee),Yt,Xe)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Zs.upload(G,uu(Ee),Yt,Xe),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&rt.setValue(G,"center",Z.center),rt.setValue(G,"modelViewMatrix",Z.modelViewMatrix),rt.setValue(G,"normalMatrix",Z.normalMatrix),rt.setValue(G,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let St=q.uniformsGroups;for(let Gt=0,ti=St.length;Gt<ti;Gt++){let fu=St[Gt];_e.update(fu,tn),_e.bind(fu,tn)}}return tn}function Vd(M,k){M.ambientLightColor.needsUpdate=k,M.sunLights.needsUpdate=k,M.sunLightShadows.needsUpdate=k,M.directionalLights.needsUpdate=k,M.directionalLightShadows.needsUpdate=k,M.pointLights.needsUpdate=k,M.pointLightShadows.needsUpdate=k,M.spotLights.needsUpdate=k,M.spotLightShadows.needsUpdate=k,M.rectAreaLights.needsUpdate=k,M.hemisphereLights.needsUpdate=k}function Hd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(M,k,$){let q=Fe.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Fe.get(M.texture).__webglTexture=k,Fe.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,k){let $=Fe.get(M);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(M,k=0,$=0){H=M,B=k,O=$;let q=null,Z=!1,me=!1;if(M){let ge=Fe.get(M);if(ge.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(G.FRAMEBUFFER,ge.__webglFramebuffer),ie.copy(M.viewport),se.copy(M.scissor),Se=M.scissorTest,fe.viewport(ie),fe.scissor(se),fe.setScissorTest(Se),W=-1;return}else if(ge.__webglFramebuffer===void 0)Xe.setupRenderTarget(M);else if(ge.__hasExternalTextures)Xe.rebindTextures(M,Fe.get(M.texture).__webglTexture,Fe.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let ze=M.depthTexture;if(ge.__boundDepthTexture!==ze){if(ze!==null&&Fe.has(ze)&&(M.width!==ze.image.width||M.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(M)}}let be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(me=!0);let De=Fe.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(De[k])?q=De[k][$]:q=De[k],Z=!0):M.samples>0&&Xe.useMultisampledRTT(M)===!1?q=Fe.get(M).__webglMultisampledFramebuffer:Array.isArray(De)?q=De[$]:q=De,ie.copy(M.viewport),se.copy(M.scissor),Se=M.scissorTest}else ie.copy(we).multiplyScalar(re).round(),se.copy(Ye).multiplyScalar(re).round(),Se=lt;if($!==0&&(q=D),fe.bindFramebuffer(G.FRAMEBUFFER,q)&&fe.drawBuffers(M,q),fe.viewport(ie),fe.scissor(se),fe.setScissorTest(Se),Z){let ge=Fe.get(M.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+k,ge.__webglTexture,$)}else if(me){let ge=k;for(let be=0;be<M.textures.length;be++){let De=Fe.get(M.textures[be]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+be,De.__webglTexture,$,ge)}}else if(M!==null&&$!==0){let ge=Fe.get(M.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ge.__webglTexture,$)}W=-1};function du(M){let k=Fe.get(M);return(k.__readFormat!==M.format||k.__readType!==M.type)&&(k.__readFormat=M.format,k.__readType=M.type,k.__formatReadable=At.textureFormatReadable(M.format),k.__typeReadable=At.textureTypeReadable(M.type)),k}this.readRenderTargetPixels=function(M,k,$,q,Z,me,Ae,ge=0){if(!(M&&M.isWebGLRenderTarget)){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Fe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae]),Array.isArray(be)&&(be=be[0]),be){let De=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,be);try{let ze=M.textures[ge],tt=ze.format,Re=ze.type;M.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ge);let je=du(ze);if(je.__formatReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Be("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=M.width-q&&$>=0&&$<=M.height-Z&&G.readPixels(k,$,q,Z,ce.convert(tt),ce.convert(Re),me)}finally{fe.bindFramebuffer(G.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(M,k,$,q,Z,me,Ae,ge=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Fe.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ae!==void 0&&(be=be[Ae]),Array.isArray(be)&&(be=be[0]),be)if(k>=0&&k<=M.width-q&&$>=0&&$<=M.height-Z){let De=fe.getBoundFramebuffer(G.READ_FRAMEBUFFER);fe.bindFramebuffer(G.READ_FRAMEBUFFER,be);let ze=M.textures[ge],tt=ze.format,Re=ze.type;M.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ge);let je=du(ze);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Lt),G.bufferData(G.PIXEL_PACK_BUFFER,me.byteLength,G.STREAM_READ),G.readPixels(k,$,q,Z,ce.convert(tt),ce.convert(Re),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(G.READ_FRAMEBUFFER,De);let gt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await wh(G,gt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Lt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,me),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Lt),G.deleteSync(gt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,k=null,$=0){let q=Math.pow(2,-$),Z=Math.floor(M.image.width*q),me=Math.floor(M.image.height*q),Ae=k!==null?k.x:0,ge=k!==null?k.y:0;Xe.setTexture2D(M,0),fe.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,$,0,0,Ae,ge,Z,me),fe.unbindTexture()},this.copyTextureToTexture=function(M,k,$=null,q=null,Z=0,me=0){let Ae,ge,be,De,ze,tt,Re,je,Lt,gt=M.isCompressedTexture?M.mipmaps[me]:M.image;if($!==null)Ae=$.max.x-$.min.x,ge=$.max.y-$.min.y,be=$.isBox3?$.max.z-$.min.z:1,De=$.min.x,ze=$.min.y,tt=$.isBox3?$.min.z:0;else{let rt=Math.pow(2,-Z);Ae=Math.floor(M.width*rt),ge=Math.floor(M.height*rt),M.isDataArrayTexture?be=gt.depth:M.isData3DTexture?be=Math.floor(gt.depth*rt):be=1,De=0,ze=0,tt=0}q!==null?(Re=q.x,je=q.y,Lt=q.z):(Re=0,je=0,Lt=0);let dt=ce.convert(k.format),en=ce.convert(k.type),Ee;k.isData3DTexture?(Xe.setTexture3D(k,0),Ee=G.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Xe.setTexture2DArray(k,0),Ee=G.TEXTURE_2D_ARRAY):(Xe.setTexture2D(k,0),Ee=G.TEXTURE_2D),fe.activeTexture(G.TEXTURE0),fe.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,k.flipY),fe.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),fe.pixelStorei(G.UNPACK_ALIGNMENT,k.unpackAlignment);let gn=fe.getParameter(G.UNPACK_ROW_LENGTH),ct=fe.getParameter(G.UNPACK_IMAGE_HEIGHT),ns=fe.getParameter(G.UNPACK_SKIP_PIXELS),tn=fe.getParameter(G.UNPACK_SKIP_ROWS),Qr=fe.getParameter(G.UNPACK_SKIP_IMAGES);fe.pixelStorei(G.UNPACK_ROW_LENGTH,gt.width),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,gt.height),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,De),fe.pixelStorei(G.UNPACK_SKIP_ROWS,ze),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,tt);let Ri=M.isDataArrayTexture||M.isData3DTexture,is=k.isDataArrayTexture||k.isData3DTexture;if(M.isDepthTexture){let rt=Fe.get(M),Yt=Fe.get(k),kn=Fe.get(rt.__renderTarget),St=Fe.get(Yt.__renderTarget);fe.bindFramebuffer(G.READ_FRAMEBUFFER,kn.__webglFramebuffer),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Gt=0;Gt<be;Gt++)Ri&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Fe.get(M).__webglTexture,Z,tt+Gt),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Fe.get(k).__webglTexture,me,Lt+Gt)),G.blitFramebuffer(De,ze,De+Ae,ze+ge,Re,je,Re+Ae,je+ge,G.DEPTH_BUFFER_BIT,G.NEAREST);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||M.isRenderTargetTexture||Fe.has(M)){let rt=Fe.get(M),Yt=Fe.get(k);fe.bindFramebuffer(G.READ_FRAMEBUFFER,E),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,L);for(let kn=0;kn<be;kn++)Ri?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,rt.__webglTexture,Z,tt+kn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,rt.__webglTexture,Z),is?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Yt.__webglTexture,me,Lt+kn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Yt.__webglTexture,me),Z!==0?G.blitFramebuffer(De,ze,De+Ae,ze+ge,Re,je,Re+Ae,je+ge,G.COLOR_BUFFER_BIT,G.NEAREST):is?G.copyTexSubImage3D(Ee,me,Re,je,Lt+kn,De,ze,Ae,ge):G.copyTexSubImage2D(Ee,me,Re,je,De,ze,Ae,ge);fe.bindFramebuffer(G.READ_FRAMEBUFFER,null),fe.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else is?M.isDataTexture||M.isData3DTexture?G.texSubImage3D(Ee,me,Re,je,Lt,Ae,ge,be,dt,en,gt.data):k.isCompressedArrayTexture?G.compressedTexSubImage3D(Ee,me,Re,je,Lt,gt.width,gt.height,be,dt,gt.data):G.texSubImage3D(Ee,me,Re,je,Lt,Ae,ge,be,dt,en,gt):M.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,me,Re,je,Ae,ge,dt,en,gt.data):M.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,me,Re,je,gt.width,gt.height,dt,gt.data):G.texSubImage2D(G.TEXTURE_2D,me,Re,je,Ae,ge,dt,en,gt);fe.pixelStorei(G.UNPACK_ROW_LENGTH,gn),fe.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ct),fe.pixelStorei(G.UNPACK_SKIP_PIXELS,ns),fe.pixelStorei(G.UNPACK_SKIP_ROWS,tn),fe.pixelStorei(G.UNPACK_SKIP_IMAGES,Qr),me===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&G.generateMipmap(Ee),fe.unbindTexture()},this.initRenderTarget=function(M){Fe.get(M).__webglFramebuffer===void 0&&Xe.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Xe.setTextureCube(M,0):M.isData3DTexture?Xe.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Xe.setTexture2DArray(M,0):Xe.setTexture2D(M,0),fe.unbindTexture()},this.resetState=function(){B=0,O=0,H=null,fe.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var Vc=(i,e,t)=>new Y(i,e,t),He={t:{value:0},camP:{value:Vc(0,0,0)},mir:{value:0},res:{value:new qe(1,1)},ref:{value:null},refOn:{value:0},fogC:{value:new ke(.012,.014,.022)},fogK:{value:.006},dP:{value:Array.from({length:6},()=>Vc(0,-99,0))},dC:{value:Array.from({length:6},()=>Vc(0,0,0))},lmR:{value:8},tarj:{value:0},amb:{value:new ke(.17,.21,.3)},suel:{value:new ke(.1,.085,.08)},exc:{value:0}};async function nl(i){let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);if(!("DecompressionStream"in self))throw Error("navegador antiguo");return await new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var Ks="uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/330.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+3.6);}return s;}",js="uniform vec3 fogC;uniform float fogK;vec3 nie(vec3 c,float d){return mix(c,fogC,1.-exp(-d*fogK));}";function il(i){let e=new DataView(i),t=e.getUint32(0,!0);return{J:JSON.parse(new TextDecoder().decode(new Uint8Array(i,4,t))),b:4+t,buf:i}}var bx=Ir.fromHalfFloat;function ld(i,e,t,n){let s=i.J[e],r=s.n,a=new Ut,c=(d,b)=>new d(i.buf.slice(i.b+b[0],i.b+b[0]+b[1]*d.BYTES_PER_ELEMENT)),l=c(Int16Array,s.p),u=c(Uint16Array,s.uv),h=c(Uint16Array,s.lm),p=c(Int8Array,s.nr),f=c(Uint8Array,s.col),g=c(Uint8Array,s.em),x=new Int16Array(r*16),_=new Float32Array(r*8),m=new Uint16Array(r*8),o=new Int8Array(r*16),v=new Uint8Array(r*16),w=new Float32Array(r*12),T=new Uint32Array(r*6);for(let d=0;d<r;d++){let b=Math.pow(2,g[3*r+d]-128)/255;for(let I=0;I<4;I++){let C=d*4+I;for(let F=0;F<3;F++)x[C*4+F]=l[F*r*4+C],o[C*4+F]=p[F*r+d],v[C*4+F]=f[F*r+d],w[C*3+F]=g[F*r+d]*b;for(let F=0;F<2;F++)_[C*2+F]=bx(u[F*r*4+C]),m[C*2+F]=h[F*r*4+C]}T.set([d*4,d*4+1,d*4+2,d*4,d*4+2,d*4+3],d*6)}a.setAttribute("position",new Ue(x,4)),a.setAttribute("normal",new Ue(o,4,!0)),a.setAttribute("uv",new Ue(_,2)),a.setAttribute("uvl",new Ue(m,2,!0)),a.setAttribute("col",new Ue(v,4,!0)),a.setAttribute("emi",new Ue(w,3)),a.setIndex(new Ue(T,1));let A=[];s.g.forEach(([d,b,I],C)=>{a.addGroup(b*6,I*6,C),A.push(wx(d,e,t,n))});let S=new Ge(a,A);return S.position.set(...s.c),S.scale.setScalar(s.s),S.frustumCulled=!1,S.updateMatrixWorld(),S.matrixAutoUpdate=!1,S}function wx(i,e,t,n){let s=["asfalto","acera","losa","albero"].includes(i)&&(e==="A"||e==="B"),r=["ladrillo","crema","revoco"].includes(i),a={coche:.9,cristal:1.3,ventanas:1.7,bajos:1.1,liso:.12}[i]||0,c={coche:"liso",cristal:"liso"}[i]||i,l=["ladrillo","crema","acera","asfalto","losa","albero","hormigon","revoco"].includes(i),u=i==="calca";return new it({name:i,glslVersion:ht,...u?{transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}:{},uniforms:{...He,tC:{value:t[c]},tN:{value:l?t[c+"_n"]:null},tE:{value:t[c+"_e"]||t[c]},tL:{value:t["L"+e]},tR:{value:t.ruido},env:{value:n},bri:{value:a}},defines:{...s?{SUELO:1}:{},...i==="asfalto"?{ASF:1}:{},...i==="albero"?{ALB:1}:{},...r?{MURO:1}:{},...u?{CAL:1}:{},...a&&e!=="D"?{BRI:1}:{},...l?{NM:1}:{},...["ventanas","bajos"].includes(i)?{EMT:1}:{},...i==="rotulos"?{ROT:1}:{},...i==="mosaico"?{MOS:1}:{},...i==="cesped"?{CES:1}:{},...e==="D"?{EST:1}:{},...e==="C"?{TUN:1}:{}},vertexShader:"in vec2 uvl;in vec3 col,emi;out vec2 u,ul;out vec3 vc,ve,wp,wn;void main(){u=uv;ul=uvl;vc=col*1.4167;ve=emi;vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;wn=normal;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`precision highp float;in vec2 u,ul;in vec3 vc,ve,wp,wn;out vec4 o;uniform sampler2D tC,tN,tE,tL,tR,ref;uniform samplerCube env;uniform vec3 camP;uniform vec2 res;uniform float mir,refOn,bri,lmR,t;${Ks}${js}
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
  }`})}var Tx={0:[0],1:[1,0],2:[2,6,10,2],3:[3],4:[4,7,4,8],5:[5,8,4,5]},Ax=[1,1,.27,.45,.3,.85,.24,.3,.42,.62,.37];function cd(i,e,t){let n=i.J.nb,s=i.J.fr,r=i.J.na,a=i.J.tipos,c=a.length,l=(z,D)=>new z(i.buf.slice(i.b+D[0],i.b+D[0]+D[1]*z.BYTES_PER_ELEMENT)),u=l(Int16Array,i.J.q),h=new Float32Array(u.length);for(let z=0;z<h.length;z++)h[z]=u[z]/32767;let p=new zi(h,n*2,c*r*s,vn,bn);p.needsUpdate=!0;let f=z=>new it({glslVersion:ht,uniforms:{...He,tb:{value:p},tG:{value:t.gente},tD:{value:t.dorsal},imp:{value:0}},defines:{NW:z?2:4,CERCA:z?0:1},vertexShader:`
   in float mt;in vec2 tu;in vec4 jo,we;in vec4 iP,iA,iC1,iC2,iL,iK;uniform sampler2D tb;out vec3 n,wp,rp;out vec2 u;flat out float m,ca;flat out vec4 c1,c2,vk;out vec4 vl;
   vec4 F(int c,float f){return texelFetch(tb,ivec2(c,int(f)),0);}
   vec3 giro(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
   void main(){float f=fract(iA.z)*${s}.;float f0=floor(f),f1=mod(f0+1.,${s}.),k=f-f0;float b=(iA.x*${r}.+iA.y)*${s}.;vec3 p=position,nn=normal,q=vec3(0.),g=vec3(0.);float W=0.;
    for(int i=0;i<NW;i++){float w=we[i];if(w<.01)continue;W+=w;int c=int(jo[i])*2;vec4 a0=F(c,b+f0),a1=F(c,b+f1);if(dot(a0,a1)<0.)a1=-a1;vec4 r=normalize(mix(a0,a1,k));vec3 t=mix(F(c+1,b+f0).xyz,F(c+1,b+f1).xyz,k)*4.;q+=w*(giro(r,p)+t);g+=w*giro(r,nn);}
    q/=W;q*=iA.w;if(mt>1.5){}if(mt>1.5&&iK.x<.5)q=vec3(0.,-50.,0.);float c=cos(iP.w),s=sin(iP.w);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);wp=R*q+iP.xyz;n=R*normalize(g+vec3(0.,1e-5,0.));rp=position;m=mt;u=tu;ca=iA.x;c1=iC1;c2=iC2;vl=iL;vk=iK;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}`,fragmentShader:`precision highp float;precision highp sampler2DArray;in vec3 n,wp,rp;in vec2 u;flat in float m,ca;flat in vec4 c1,c2,vk;in vec4 vl;out vec4 o;uniform vec3 camP,amb,suel;uniform float mir,imp;uniform sampler2D tD;uniform sampler2DArray tG;${Ks}${js}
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
    o=vec4(nie(c,length(camP-wp)),1.);}`}),g=[f(0),f(1)],x=[26,120],_=[],m=new Rt;a.forEach((z,D)=>[0,1].forEach(E=>{let L=z.lod[E],B=new ln,O=l(Int16Array,L.p),H=l(Int8Array,L.n),W=l(Uint16Array,L.u),J=O.length/3,ie=new Float32Array(O.length),se=new Float32Array(O.length),Se=new Float32Array(W.length);for(let te=0;te<O.length;te++)ie[te]=O[te]/1e4,se[te]=H[te]/127;for(let te=0;te<W.length;te++)Se[te]=W[te]/8192;B.setAttribute("position",new Ue(ie,3)),B.setAttribute("normal",new Ue(se,3)),B.setAttribute("tu",new Ue(Se,2)),B.setAttribute("mt",new Ue(Float32Array.from(l(Uint8Array,L.m)),1)),B.setAttribute("jo",new Ue(Float32Array.from(l(Uint8Array,L.j)),4)),B.setAttribute("we",new Ue(l(Uint8Array,L.w),4,!0)),B.setIndex(new Ue(l(Uint16Array,L.i),1));let U={};for(let te of["iP","iA","iC1","iC2","iL","iK"])U[te]=new Ct(new Float32Array(x[E]*4),4),U[te].setUsage(Jn),B.setAttribute(te,U[te]);B.instanceCount=0;let ne=new Ge(B,g[E]);ne.frustumCulled=!1,m.add(ne),_.push({M:ne,g:B,at:U,n:0,mx:x[E],k:D,L:E})}));let o=new ln;o.setAttribute("position",new Ue(new Float32Array([-1,0,1,1,0,1,1,0,-1,-1,0,-1]),3)),o.setIndex([0,1,2,0,2,3]);let v=new Ct(new Float32Array(420*4),4);o.setAttribute("iP",v),o.instanceCount=0;let w=new Ct(new Float32Array(420*4),4);o.setAttribute("iD",w),w.setUsage(Jn);let T=new Ge(o,new it({glslVersion:ht,side:It,uniforms:{mir:He.mir},transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,vertexShader:"in vec4 iP,iD;out vec2 q;flat out float f;void main(){vec2 d=iD.xy,s=vec2(-d.y,d.x);q=vec2(position.x*.62,mix(-.62,1.95,position.z*.5+.5));f=iD.z;vec2 w=d*q.y+s*q.x;gl_Position=projectionMatrix*viewMatrix*vec4(iP.xyz+vec3(w.x,.012,w.y),1.);}",fragmentShader:"precision mediump float;in vec2 q;flat in float f;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;float c=length(q*vec2(1./.40,1./.34)),h=.66*pow(max(1.-c*.72,0.),1.15)+.30*(1.-smoothstep(.2,1.,c));float y=max(q.y,0.)/1.8,an=.17+.10*y;float l=(1.-smoothstep(an*.35,an*1.7,abs(q.x)))*smoothstep(-.12,.12,q.y)*(1.-smoothstep(.15,1.,y))*.62*f;o=vec4(.010,.008,.012,1.-(1.-min(h,.86))*(1.-l));}"}));T.frustumCulled=!1,T.renderOrder=2,m.add(T);let A=900,S=new ln;S.setAttribute("position",new Ue(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)),S.setIndex([0,1,2,0,2,3]);let d={};for(let z of["iP","iQ","iL"])d[z]=new Ct(new Float32Array(A*4),4),d[z].setUsage(Jn),S.setAttribute(z,d[z]);S.instanceCount=0;let b=new it({glslVersion:ht,uniforms:{...He,tC:{value:null}},vertexShader:"in vec4 iP,iQ,iL;out vec2 u;out vec3 lz,w;uniform vec3 camP;uniform float mir;void main(){vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w))),la=dot(vec2(v.y,-v.x),vec2(sin(iP.w),cos(iP.w)));vec2 q=position.xy;p.xz+=vec2(v.y,-v.x)*q.x;p.y+=q.y;float f=iQ.y;if(fr<0.)f+=1.;u=vec2((iQ.x+q.x/1.15+.5)/16.,(f+q.y/2.3)/8.);float I=iL.w;vec3 c=mix(vec3(1.,.74,.48),vec3(.92,.97,1.),step(9.,I));if(I>9.)I-=10.;lz=c*I*.62+vec3(.02,.025,.04);w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in vec3 lz,w;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${Ks}${js}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 a=c.rgb/max(c.a,.01);o=vec4(nie(a*(lz+dyn(w,vec3(0.,.3,0.))),length(camP-w)),1.);}`}),I=new Ge(S,b);I.frustumCulled=!1,m.add(I);let C=a.map(z=>z.h);function F(z,D,E,L=75,B=13,O=99,H=9){let W=Math.hypot(E.x,E.z)||1,J=E.x/W,ie=E.z/W;for(let U of _)U.n=0;let se=0,Se=0;for(let U of z){if(U.ocu)continue;let ne=U.x-D.x,te=U.z-D.z,ve=Math.hypot(ne,te);if(ve>L&&!U.jug||ve<.55)continue;if(ve>2){let we=ne*J+te*ie;if(we<-.4||Math.abs(ne*ie-te*J)>we*H+1.3)continue}if(ve>O&&!U.jug&&U.co!==void 0){if(Se>=A)continue;let we=Se++*4;d.iP.array.set([U.x,U.y+(U.a>3?Math.abs(Math.sin(U.f*12.57))*.1:0),U.z,U.r],we),d.iQ.array.set([U.co,U.a<2?U.f*2%1<.5?4:6:U.a>3?2:0,0,0],we),d.iL.array.set(U.l||(U.l=e(U.x,U.y,U.z)),we);continue}let re=_[U.k*2+(ve<B?0:1)];if(re.n>=re.mx&&(re=_[U.k*2+1]),re.n>=re.mx)continue;let Ce=re.n++*4,st=re.at;st.iP.array.set([U.x,U.y,U.z,U.r],Ce);{U.va===void 0&&(U.va=(U.f*97|0)%4,U.g=U.f,U.fp=U.f);let we=Tx[U.a],Ye=U.fila??(U.a===0&&U.cor2?9:(U.ben||U.bd)&&U.a===5?5:we[U.va%we.length]),lt=((U.f-U.fp)%1+1)%1;U.fp=U.f,U.g=(U.g+lt*Ax[Ye])%1,st.iA.array.set([U.k,Ye,U.fila===void 0?U.g:U.f,U.e],Ce)}if(st.iC1.array.set(U.c1,Ce),st.iC2.array.set([U.c2[0],U.c2[1],U.c2[2],C[U.k]],Ce),st.iK.array.set(U.ro_,Ce),st.iL.array.set(U.l||(U.l=e(U.x,U.y,U.z)),Ce),se<420&&ve<46){let we=U.l,Ye=Math.hypot(we[0],we[2])||1,lt=Math.min(1,Ye/(Math.abs(we[1])*.6+Ye+.01));w.array.set([-we[0]/Ye,-we[2]/Ye,we[3]>9?.25:lt*Math.min(1,we[3]*.9),0],se*4),v.array.set([U.x,U.y,U.z,0],se++*4)}}for(let U of _)if(U.g.instanceCount=U.n,U.M.visible=U.n>0,U.n)for(let ne in U.at)U.at[ne].clearUpdateRanges(),U.at[ne].addUpdateRange(0,U.n*4),U.at[ne].needsUpdate=!0;if(S.instanceCount=Se,I.visible=Se>0&&!!b.uniforms.tC.value,Se)for(let U in d)d[U].clearUpdateRanges(),d[U].addUpdateRange(0,Se*4),d[U].needsUpdate=!0;o.instanceCount=se,T.visible=se>0,v.needsUpdate=w.needsUpdate=!0}return{grupo:m,pinta:F,lotes:_,mats:g,alturas:C,lejanos:b,som:T,FM:I}}function ud(i){let e={type:Kt,magFilter:Et,minFilter:Et,depthBuffer:!1},t,n=[],s=null,r=new Wi(-1,1,1,-1,0,1),a=new Ge(new on(2,2));a.frustumCulled=!1;let c=new Ui;c.add(a);let l="out vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",u=(x,_,m)=>new it({glslVersion:ht,uniforms:_,vertexShader:l,fragmentShader:"precision highp float;in vec2 v;out vec4 o;"+x,depthTest:!1,depthWrite:!1,...m}),h=u("uniform sampler2D t;uniform vec2 px;uniform float um;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=min(texture(t,v+q*px).rgb,vec3(40.));}c*=.25;if(um>0.){float m=max(c.r,max(c.g,c.b));c*=smoothstep(um*.5,um*2.,m);}o=vec4(c,1.);}",{t:{value:null},px:{value:new qe},um:{value:0}}),p=u("uniform sampler2D t;uniform vec2 px;void main(){vec3 c=texture(t,v).rgb*4.;for(int i=0;i<4;i++){vec2 q=vec2(float(i&1)*2.-1.,float(i>>1)*2.-1.);c+=texture(t,v+q*px).rgb*2.;c+=texture(t,v+(i<2?vec2(q.x,0.):vec2(0.,q.x))*px*2.).rgb;}o=vec4(c/16.,1.);}",{t:{value:null},px:{value:new qe}},{blending:ps,transparent:!0}),f=u(`uniform sampler2D t,b;uniform vec2 res;uniform float s,vi,ne,fl,dof;
   vec3 agx(vec3 c){c=max(c,0.);const mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);const mat3 I=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);const mat3 R=mat3(vec3(.6274,.0691,.0164),vec3(.3293,.9195,.0880),vec3(.0433,.0113,.8956));const mat3 Q=mat3(vec3(1.6605,-.1246,-.0182),vec3(-.5876,1.1329,-.1006),vec3(-.0728,-.0083,1.1187));c=A*(R*c);c=clamp((log2(max(c,1e-10))+12.47393)/16.5,0.,1.);vec3 x2=c*c,x4=x2*x2;c=15.5*x4*x2-40.14*x4*c+31.96*x4-6.868*x2*c+.4298*x2+.1191*c-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.28));c=mix(vec3(l),c,1.28);c=I*c;c=pow(max(vec3(0.),c),vec3(2.2));return clamp(Q*c,0.,1.);}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   void main(){vec2 d=v-.5;float r=dot(d,d);vec2 ca=d*r*.0035;vec3 c=vec3(texture(t,v+ca).r,texture(t,v).g,texture(t,v-ca).b);vec3 g=texture(b,v).rgb;if(dof>0.){c=mix(c,g*1.6,dof);}c+=g*.07;c*=1.-vi*smoothstep(.10,.62,r);c=agx(c*EXPO);float l=dot(c,vec3(.3,.6,.1));c=mix(c,vec3(0.),ne);c=mix(c,vec3(1.),fl);c=mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c));c+=(h(v*res+fract(s)*91.)-.5)*.014;o=vec4(c,1.);}`.replace("c=agx(c*EXPO)","c=agx(c*ex)").replace("uniform float s,","uniform float ex,s,"),{t:{value:null},b:{value:null},ex:{value:1},s:{value:0},res:{value:new qe},vi:{value:.75},ne:{value:1},fl:{value:0},dof:{value:0}}),g=(x,_)=>{a.material=x,i.setRenderTarget(_),i.render(c,r)};return{fi:f.uniforms,tam(x,_,m){t&&t.dispose(),n.forEach(w=>w.dispose()),t=new Vt(x,_,{...e,depthBuffer:!0,samples:m}),n=[];let o=x,v=_;for(let w=0;w<5;w++)o=Math.max(2,o>>1),v=Math.max(2,v>>1),n.push(new Vt(o,v,e));f.uniforms.res.value.set(x,_)},get S(){return t},fin(x,_=null){let m=i.autoClear;i.autoClear=!1;let o=t;n.forEach((v,w)=>{h.uniforms.t.value=o.texture,h.uniforms.px.value.set(.5/o.width,.5/o.height),h.uniforms.um.value=w?0:x,g(h,v),o=v});for(let v=n.length-1;v>0;v--)p.uniforms.t.value=n[v].texture,p.uniforms.px.value.set(1/n[v].width,1/n[v].height),g(p,n[v-1]);f.uniforms.t.value=t.texture,f.uniforms.b.value=n[0].texture,g(f,_),i.autoClear=m}}}function hd(i,e,t,n){let s=new Rt,r=(x,_)=>new x(i.buf.slice(i.b+_[0],i.b+_[0]+_[1]*x.BYTES_PER_ELEMENT)),a=[],c=x=>`in vec4 iP,iL;in vec2 iR;${x?"in vec2 ha;":""}out vec2 u;out vec3 w,n;out vec4 l;out float ao,br;uniform float t;void main(){u=uv;l=iL;float c=cos(iR.x),s=sin(iR.x);mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c);vec3 p=position;float h=max(p.y-2.,0.);float v=t*.9+iP.x*.35+iP.z*.21;p.xz+=vec2(sin(v),cos(v*.83))*h*h*.0011;${x?"float q=t*2.3+position.x*2.1+position.z*1.7+iP.x;p+=vec3(sin(q),sin(q*1.31+1.),cos(q*.87))*.018*(.6+.4*sin(t*.37+iP.z));ao=ha.x*1.275;br=ha.y*1.275;":"ao=mix(1.,.62,smoothstep(2.4,5.5,position.y));br=1.;"}n=R*normal;w=R*(p*iP.w)+iP.xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,l="vec3 cie(vec3 N){float a=dot(N,vec3(.70,.16,-.62));vec3 c=mix(vec3(.085,.085,.10),vec3(.21,.235,.31),N.y*.5+.5);return c+vec3(.30,.19,.13)*pow(max(a,0.),2.);}",u=new it({glslVersion:ht,side:It,alphaToCoverage:!0,uniforms:{...He,tC:{value:t.hojas}},vertexShader:c(1),fragmentShader:`precision highp float;in vec2 u;in vec3 w,n;in vec4 l;in float ao,br;out vec4 o;uniform sampler2D tC;uniform vec3 camP;uniform float mir;${Ks}${js}${l}
   void main(){vec2 dx=dFdx(u*2048.),dy=dFdy(u*2048.);float lod=.5*log2(max(max(dot(dx,dx),dot(dy,dy)),1.));vec4 t=texture(tC,u,-.35);float a=t.a*(1.+max(lod-.5,0.)*.24);a=clamp((a-.42)/max(fwidth(a),.0001)+.5,0.,1.);if(a<.06)discard;
   vec3 N=normalize(n),V=camP-w;float d=length(V);V/=d;vec3 Ld=normalize(l.xyz+vec3(0.,.001,0.));vec3 al=t.rgb*br*.92;al=mix(vec3(dot(al,vec3(.3,.6,.1))),al,.70)*vec3(1.,.97,.92);float k=max(dot(N,Ld)*.62+.38,0.);
   // luz que atraviesa la hoja: a contraluz del cielo encendido y de la farola
   float con=pow(max(dot(-V,normalize(vec3(.74,.10,-.66))),0.),3.)*.9+pow(max(dot(-V,Ld),0.),2.)*l.w*.10;
   vec3 c=al*(vec3(1.,.76,.50)*l.w*k*k*.56*mix(.22,1.,ao)+cie(N)*ao*1.75+dyn(w,N)*mix(.35,1.,ao))+al*al*vec3(1.5,1.7,.7)*con*ao*.30;
   o=vec4(nie(c,d),mir>.5?1.:a);}`}),h=x=>new it({glslVersion:ht,uniforms:{...He,tC:{value:t[x==="pl"?"corteza_pl":"corteza_ja"]}},vertexShader:c(0),fragmentShader:`precision highp float;in vec2 u;in vec3 w,n;in vec4 l;in float ao,br;out vec4 o;uniform sampler2D tC;uniform vec3 camP;${Ks}${js}${l}void main(){vec3 N=normalize(n);vec3 a=texture(tC,u).rgb;vec3 Ld=normalize(l.xyz+vec3(0.,.001,0.));float k=max(dot(N,Ld)*.8+.2,0.),d=length(camP-w);vec3 c=a*(vec3(1.,.76,.50)*l.w*k*.60+cie(N)*ao*1.35+dyn(w,N));o=vec4(nie(c,d),1.);}`}),p={pl:h("pl"),ja:h("ja"),na:h("na")};i.J.forEach((x,_)=>{let m=e.filter(A=>A[4]===_);if(!m.length)return;let o=m.length,v=new Float32Array(o*4),w=new Float32Array(o*2),T=new Float32Array(o*4);x.lod.forEach((A,S)=>{let d=(b,I,C)=>{let F=r(b,I),z=new Float32Array(F.length);for(let D=0;D<F.length;D++)z[D]=F[D]/C;return z};for(let b of[0,1]){let I=new ln;if(I.setAttribute("position",new Ue(d(Int16Array,b?A.hp:A.p,2e3),3)),I.setAttribute("normal",new Ue(d(Int8Array,b?A.hn:A.n,127),3)),I.setAttribute("uv",new Ue(b?d(Uint16Array,A.hu,65535):d(Int16Array,A.u,4096),2)),b){I.setAttribute("ha",new Ue(d(Uint8Array,A.ha,255),2));let z=I.attributes.position.count/4,D=new Uint16Array(z*6);for(let E=0;E<z;E++)D.set([E*4,E*4+1,E*4+2,E*4,E*4+2,E*4+3],E*6);I.setIndex(new Ue(D,1))}else I.setIndex(new Ue(r(Uint16Array,A.i),1));let C={iP:new Ct(new Float32Array(o*4),4),iL:new Ct(new Float32Array(o*4),4),iR:new Ct(new Float32Array(o*2),2)};for(let z in C)C[z].setUsage(Jn),I.setAttribute(z,C[z]);I.instanceCount=0;let F=new Ge(I,b?u:p[x.e]);F.frustumCulled=!1,s.add(F),a.push({X:F,g:I,at:C,lo:S,M:m})}})});for(let x of e){let _=x[4]>4?2.6:5.2,m=n(x[0],x[1]+_*x[3]-1.3,x[2],1);x.l=m,x.c=0}let f=1e9,g=1e9;return{G:s,L:e,pon(x,_,m,o,v,w=9){let T=Math.round(Math.atan2(m,o)*14)+w*1e3;if(!(!v&&Math.hypot(x-f,_-g)<.5&&s.userData.a===T)){f=x,g=_,s.userData.a=T;{let A=Math.hypot(m,o)||1;m/=A,o/=A}for(let A of e){let S=A[0]-x,d=A[2]-_,b=Math.hypot(S,d);A.c=b>26?1:b<23?0:A.c;{let I=S*m+d*o;A.v=b<7||I>-3&&Math.abs(S*o-d*m)<Math.max(I,0)*(w+.06)+5.5}}for(let A of a){let S=0;for(let d of A.M)d.v&&d.c===A.lo&&(A.at.iP.array.set([d[0],d[1],d[2],d[3]],S*4),A.at.iL.array.set(d.l,S*4),A.at.iR.array.set([d[5],0],S*2),S++);if(A.g.instanceCount=S,A.X.visible=S>0,S)for(let d in A.at)A.at[d].needsUpdate=!0}}}}}function dd(){let i=window.CYCAudio,e,t,n,s,r,a=!1,c={},l={},u=()=>{};function h(){if(a||(i.enter(),!i.wake()))return;e=i.ac,t=e.createGain(),t.gain.value=.9,t.connect(i.out),a=!0;let E=e.sampleRate;s=e.createBuffer(1,E*4,E);{let J=s.getChannelData(0);for(let ie=0;ie<J.length;ie++)J[ie]=Math.random()*2-1}let L=22050,B=L*7;r=e.createBuffer(2,B,L);for(let J=0;J<2;J++){let ie=r.getChannelData(J);for(let se=0;se<9;se++){let Se=95+Math.random()*130,U=.25+Math.random()*.6,ne=Math.random()*L|0;for(;ne<B;){let te=(.07+Math.random()*.16)*L|0,ve=300+Math.random()*500,re=900+Math.random()*1300,Ce=Se*(.88+Math.random()*.3),st=0,we=0,Ye=0,lt=0,Je=0,Dt=.965,pt=.955,Mn=2*Dt*Math.cos(6.283*ve/L),mt=2*pt*Math.cos(6.283*re/L);for(let Jt=0;Jt<te&&ne+Jt<B;Jt++){Je+=Ce/L;let Nt=0;Je>=1&&(Je-=1,Nt=1),Nt+=(Math.random()-.5)*.03;let Qt=Nt+Mn*st-Dt*Dt*we;we=st,st=Qt;let mn=Qt*.5+mt*Ye-pt*pt*lt;lt=Ye,Ye=mn,ie[ne+Jt]+=mn*U*.016*Math.sin(Math.PI*Jt/te)}ne+=te+(Math.random()<.14?Math.random()*.9*L:Math.random()*.04*L)|0}}}let O=e.createBuffer(2,E*2.4,E);for(let J=0;J<2;J++){let ie=O.getChannelData(J);for(let se=0;se<ie.length;se++)ie[se]=(Math.random()*2-1)*Math.pow(1-se/ie.length,3.2)}n=e.createConvolver(),n.buffer=O;let H=e.createGain();H.gain.value=.55,n.connect(H),H.connect(t);let W=(J,ie,se,Se,U,ne)=>{let te=e.createBufferSource(),ve=e.createBiquadFilter(),re=e.createGain();te.buffer=ie,te.loop=!0,te.playbackRate.value=se,ve.type=Se,ve.frequency.value=U,ve.Q.value=ne,re.gain.value=0,te.connect(ve),ve.connect(re),re.connect(t),te.start(0,Math.random()*3),c[J]={g:re,fl:ve}};W("calle",s,.5,"lowpass",240,.3),W("gente",r,1,"highshelf",3e3,0),W("bar",r,1.13,"peaking",1500,1),W("masa",r,.72,"lowpass",900,.4),W("mar",s,1,"bandpass",620,.45),W("siseo",s,1,"highpass",3800,.5),W("motor",s,.22,"lowpass",130,3)}let p=(E,L,B=.5)=>{D&&(E==="gente"||E==="masa"||E==="bar")&&(L*=.3),a&&c[E]&&c[E].g.gain.setTargetAtTime(L,e.currentTime,B)},f=(E,L,B,O,H)=>{E.gain.setValueAtTime(1e-4,L),E.gain.exponentialRampToValueAtTime(O,L+B),E.gain.exponentialRampToValueAtTime(1e-4,L+B+H)};function g(E,L,B,O,H,W,J=.004,ie=0){if(!a)return;let se=e.createBufferSource(),Se=e.createBiquadFilter(),U=e.createGain();se.buffer=s,Se.type=B,Se.frequency.value=O,Se.Q.value=H,f(U,E,J,W,L),se.connect(Se),Se.connect(U),U.connect(t),ie&&U.connect(n),se.start(E,Math.random()*3,J+L+.05)}function x(E,L,B,O,H,W="sine",J=0,ie=.004){if(!a)return;let se=e.createOscillator(),Se=e.createGain();se.type=W,se.frequency.setValueAtTime(L,E),se.frequency.exponentialRampToValueAtTime(B,E+O),f(Se,E,ie,H,O),se.connect(Se),Se.connect(t),J&&Se.connect(n),se.start(E),se.stop(E+ie+O+.05)}function _(E,L,B,O,H=700,W=9){if(!a)return;let J=e.createGain(),ie=e.createBiquadFilter(),se=e.createBiquadFilter(),Se=e.createGain();ie.type=se.type="bandpass",ie.frequency.value=H,ie.Q.value=2.4,se.frequency.value=H*1.75,se.Q.value=4,Se.gain.value=.5,J.gain.setValueAtTime(1e-4,E),J.gain.linearRampToValueAtTime(O,E+.09),J.gain.setValueAtTime(O,E+B*.72),J.gain.linearRampToValueAtTime(1e-4,E+B),ie.connect(J),se.connect(Se),Se.connect(J),J.connect(t),J.connect(n);for(let U=0;U<W;U++){let ne=e.createOscillator();ne.type="sawtooth";let te=(U%3===2?.5:1)*(1+(Math.random()-.5)*.035),ve=Math.random()*.07;ne.frequency.setValueAtTime(L*te*.94,E+ve),ne.frequency.linearRampToValueAtTime(L*te,E+ve+.08);let re=e.createGain();re.gain.value=.16,ne.connect(re),re.connect(ie),re.connect(se),ne.start(E+ve),ne.stop(E+B+.1)}}let m=[[0,1],[0,.5],[3,.5],[5,1],[3,1],[7,1.5],[5,.5],[3,2],[0,1],[0,.5],[3,.5],[5,1],[7,1],[8,1.5],[7,.5],[5,2]],o=0,v=0,w=0,T=0,A=0,S=0,d={e:[490,1850],i:[310,2250],a:[790,1280],o:[520,900]};function b(E,L,B,O,H,W=12,J=1){let[ie,se]=d[L],Se=e.createGain();Se.gain.setValueAtTime(1e-4,E),Se.gain.linearRampToValueAtTime(H,E+.05),Se.gain.setValueAtTime(H,E+O*.6),Se.gain.exponentialRampToValueAtTime(4e-4,E+O),Se.connect(t),Se.connect(n);let U=[[ie,3,1],[se,6,.55],[2900,5,.22]].map(([ne,te,ve])=>{let re=e.createBiquadFilter(),Ce=e.createGain();return re.type="bandpass",re.frequency.value=ne,re.Q.value=te,Ce.gain.value=ve,re.connect(Ce),Ce.connect(Se),re});for(let ne=0;ne<W;ne++){let te=e.createOscillator();te.type="sawtooth";let ve=B*(.82+Math.random()*.42),re=Math.random()*.05;te.frequency.setValueAtTime(ve*1.02,E+re),te.frequency.linearRampToValueAtTime(ve*J,E+O);let Ce=e.createGain();Ce.gain.value=.22,te.connect(Ce),U.forEach(st=>Ce.connect(st)),te.start(E+re),te.stop(E+O+.08)}g(E,O*.8,"bandpass",se,2,H*.1,.04,1)}let I=(E,L,B)=>{g(E-.06,.09,"highpass",5200,.7,L*.35,.02,1),b(E,"e",168,B*.62,L),b(E+B*.75,"i",196,B*.62,L),b(E+B*1.5,"a",182,B*1.5,L*1.1,14,.86)},C={},F={},z={},D=!1;return{ini:h,niv:p,get on(){return a},t(){return a?e.currentTime:0},paso(E=.05,L=0){if(!a)return;let B=e.currentTime;g(B,.07,"lowpass",L?520:380,.8,E*2.2,.003,L?1:0),g(B+.02,.05,"bandpass",L?1500:2900,.9,E*(L?.5:.8))},pita(){if(!a)return;let E=e.currentTime+.05;for(let[L,B]of[[0,1.1]])for(let O=0;O<B*30;O++)x(E+L+O/30,2850+O%2*170,2800+O%2*170,.045,.12,"triangle",1)},tin(){if(!a)return;let E=e.currentTime;[2350,3710,5230].forEach((L,B)=>x(E+B*.004,L,L*.998,.7-B*.12,.07/(B+1),"sine",1)),g(E,.03,"highpass",4e3,.7,.1)},bip(){if(!a)return;let E=e.currentTime;x(E,1560,1560,.1,.12,"square"),x(E+.14,2090,2090,.16,.12,"square"),g(E+.45,.09,"lowpass",420,2,.5,.003,1),g(E+.62,.13,"lowpass",260,2,.5,.003,1)},trago(){if(!a)return;let E=e.currentTime;for(let L=0;L<3;L++)x(E+L*.42,210,130,.13,.1,"sine")},bengala(){a&&g(e.currentTime,.7,"highpass",2500,.7,.16,.02,1)},claxon(){if(!a)return;let E=e.currentTime;for(let[L,B]of[[0,.22],[.3,.22],[.6,.7]])for(let O of[311,392])x(E+L,O,O,B,.045,"sawtooth",1,.02)},rugido(E=.5,L=4){if(!a||this.suelta("rugido",Math.min(1,E*1.25),L>5?1:1.12))return;let B=e.currentTime;g(B,L*.8,"bandpass",760,.5,E,.5,1),g(B,L*.7,"bandpass",1500,.7,E*.45,.7,1);for(let O=0;O<6;O++)_(B+O*.05,190+O*47+Math.random()*30,L*.7,E*.05,820,4)},corazon(){if(!a)return;let E=e.currentTime;x(E,62,38,.16,.6),x(E+.24,54,34,.18,.42)},yt:!1,canto(E,L){T=this.yt?0:E,A=L},async trae(E){try{let L=await(await fetch(E+"lista.json?v=4")).json();await Promise.all(Object.entries(L).map(async([B,O])=>{let H=await fetch(E+O+"?v=4");H.ok&&(z[B]=await H.arrayBuffer())}))}catch{}},async prepara(){if(a){await Promise.all(Object.keys(z).map(async E=>{try{F[E]=await e.decodeAudioData(z[E])}catch{}})),z={};for(let E of["corteo","grada","grupo","rumor"])if(F[E]){let L=e.createBufferSource(),B=e.createBiquadFilter(),O=e.createGain();L.buffer=F[E],L.loop=!0,B.type="lowpass",B.frequency.value=600,B.Q.value=.3,O.gain.value=0,L.connect(B),B.connect(O),O.connect(t),L.start(0,E==="grupo"?6:0),C[E]={g:O,f:B}}D=!!C.corteo&&!!C.grada}},get real(){return D},pista(E,L,B,O=.5){let H=C[E];H&&(this.yt&&E!=="rumor"&&(L=0),H.g.gain.setTargetAtTime(L,e.currentTime,O),H.f.frequency.setTargetAtTime(B,e.currentTime,O))},voz(E,L=.9,B=0,O=1){if(!a||!F["v_"+E])return 0;let H=e.createBufferSource(),W=e.createGain();if(H.buffer=F["v_"+E],H.playbackRate.value=O,W.gain.value=L,H.connect(W),e.createStereoPanner){let J=e.createStereoPanner();J.pan.value=B,W.connect(J),J.connect(t)}else W.connect(t);return H.start(),H.buffer.duration},suelta(E,L=.8,B=1){if(!a||!F[E])return!1;let O=e.createBufferSource(),H=e.createGain();return O.buffer=F[E],O.playbackRate.value=B,H.gain.value=L,O.connect(H),H.connect(t),O.start(),!0},palmas(E=.5){if(!a)return;let L=e.currentTime;for(let B=0;B<3;B++)for(let O=0;O<12;O++)g(L+B*.24+Math.random()*.03,.03,"bandpass",1200+Math.random()*1200,1.3,E*.16,.002,1)},petardo(E=.6){if(!a)return;let L=e.currentTime;g(L,.05,"lowpass",2400,.7,E,.001,1),g(L+.01,.7,"lowpass",420,.7,E*.6,.004,1)},megafono(){if(!a||this.voz("meg",.8,.2))return;let E=e.currentTime;["o","e","a","e"].forEach((L,B)=>b(E+B*.21,L,210+B*12,.2,.1,2))},late(){if(!a)return;let E=e.currentTime,L=.46;if(!T||D){o=0;return}for(o<E-.5&&(o=E+.12,v=0,w=0,S=0);o<E+.6;){if(S%2===0){T>1&&I(o,A*.15,L);for(let H=0;H<8;H++){let W=o+H*L;if((H<3||H===4||H===5||H===6)&&(x(W,86,44,.28,A*.85,"sine",1),g(W,.05,"lowpass",900,.7,A*.3)),H>=4&&H<7)for(let J=0;J<9;J++)g(W+Math.random()*.03,.03,"bandpass",1300+Math.random()*900,1.3,A*.13,.002,1)}o+=8*L,++v>=4&&(v=0,S++);continue}let[B,O]=m[v];T>1&&_(o,196*Math.pow(2,B/12),O*L*.97,A*.075,v%4===3?560:760);for(let H=0;H<O*2;H++){let W=o+H*L/2;if((w+H)%2===0)x(W,88,46,.26,A*.75,"sine",1),g(W,.05,"lowpass",900,.7,A*.25);else if((w+H)%4===3)for(let J=0;J<5;J++)g(W+Math.random()*.02,.03,"bandpass",1500+Math.random()*600,1.4,A*.1,.002,1)}w+=O*2,o+=O*L,++v>=m.length&&(v=0,S++)}},calla(E=1.5){a&&t.gain.setTargetAtTime(0,e.currentTime,E/3)},abre(){a&&t.gain.setTargetAtTime(.9,e.currentTime,.2)}}}var fd="gMhMEz3Zkjk";function pd(i){let e=document.querySelector("#cant"),t=null,n=!1,s=!1,r=-1,a=!1,c=()=>{i.yt=s=!1;try{t&&t.destroy&&t.destroy()}catch{}t=null,n=!1,e.className="",e.hidden=!0},l=()=>{!window.YT||!YT.Player||(t=new YT.Player("yt",{host:"https://www.youtube-nocookie.com",width:"100%",height:"100%",videoId:fd,playerVars:{playsinline:1,rel:0,loop:1,playlist:fd,origin:location.origin},events:{onReady(){n=!0,e.hidden=!1,e.classList.add("lista")},onStateChange(u){if(s=u.data===1||u.data===3,i.yt=s,e.classList.toggle("suena",s),u.data===1&&r>=0)try{t.setVolume(r)}catch{}},onError:c}}))};if(window.YT&&YT.Player)l();else{window.onYouTubeIframeAPIReady=l;let u=document.createElement("script");u.src="https://www.youtube.com/iframe_api",u.async=!0,u.onerror=c,document.head.append(u)}return document.querySelector("#cantx").onclick=c,{sale(){n&&s?e.classList.add("juego"):c()},nivel(u){if(u=Math.round(u*100),n&&t&&Math.abs(u-r)>2){r=u;try{t.setVolume(u)}catch{}}},mudo(u){if(n&&t)try{u?t.mute():t.unMute()}catch{}},pausa(u){if(!(!n||!t))try{u?s&&(a=!0,t.pauseVideo()):a&&(a=!1,t.playVideo())}catch{}},get suena(){return s}}}var $n=(i,e,t)=>{let n=document.createElement("canvas");return n.width=i,n.height=e,t(n.getContext("2d"),i,e),n},$i=(i,e=1)=>{let t=new br(i);return e&&(t.colorSpace=Zt),t.anisotropy=8,t},sl="uniform vec3 fogC;uniform float fogK;",Hc="uniform vec3 dP[6];uniform vec3 dC[6];vec3 dyn(vec3 p,vec3 n){vec3 s=vec3(0.);for(int i=0;i<6;i++){vec3 l=dP[i]-p;float d2=dot(l,l);float w=max(0.,1.-d2/330.);s+=dC[i]*(max(dot(n,l)/sqrt(d2+.01),0.)*.8+.2)*w*w/(d2+3.6);}return s;}";function Ji(i){return new it({glslVersion:ht,side:i.dos?It:Yn,uniforms:{...He,tC:{value:i.map||Ex()},tE:{value:i.emi||Cx()},c:{value:new ke(...i.c||[1,1,1])},l1:{value:new Y(...i.l||[.3,1,.5]).normalize()},li:{value:new ke(...i.li||[.5,.4,.3])},am:{value:new ke(...i.am||[.1,.09,.09])},env:{value:i.env||null},bri:{value:i.bri||0}},defines:{...i.env?{ENV:1}:{}},vertexShader:"out vec2 u;out vec3 n,w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`precision highp float;in vec2 u;in vec3 n,w;out vec4 o;uniform sampler2D tC,tE;uniform vec3 c,l1,li,am,camP;uniform float bri;uniform samplerCube env;${Hc}${sl}void main(){vec3 N=normalize(n);if(!gl_FrontFacing)N=-N;vec3 V=camP-w;float d=length(V);V/=d;vec4 t=texture(tC,u);vec3 a=t.rgb*c;float k=max(dot(N,l1)*.7+.3,0.);vec3 q=a*(am+li*k*k+dyn(w,N))+texture(tE,u).rgb;float F=.05+.95*pow(1.-max(dot(N,V),0.),5.);
  #ifdef ENV
  q+=textureLod(env,reflect(-V,N),1.).rgb*F*bri;
  #else
  q+=li*bri*pow(max(dot(normalize(l1+V),N),0.),40.);
  #endif
  o=vec4(mix(q,fogC,1.-exp(-d*fogK)),1.);}`})}var md,gd,Ex=()=>md||(md=$i($n(2,2,i=>{i.fillStyle="#fff",i.fillRect(0,0,2,2)}))),Cx=()=>gd||(gd=$i($n(2,2,i=>{i.fillStyle="#000",i.fillRect(0,0,2,2)})));function Wc(i,e){let t=new ln;t.setAttribute("position",new Ue(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let n=new Ct(new Float32Array(i*4),4),s=new Ct(new Float32Array(i*4),4);n.setUsage(Jn),s.setUsage(Jn),t.setAttribute("iP",n),t.setAttribute("iC",s),t.instanceCount=0;let r=e==="humo",a=new it({glslVersion:ht,uniforms:{...He,tR:{value:r?Rx():null}},transparent:!0,depthWrite:!1,blending:r?qi:ps,vertexShader:`in vec4 iP,iC;out vec2 q;out vec4 c;out float d,s;uniform float t;void main(){q=position.xy;c=iC;vec4 v=viewMatrix*vec4(iP.xyz,1.);d=-v.z;s=iP.x*3.7+iP.w;vec2 e=position.xy;${r?"float a=fract(iC.a*17.3)*6.28+t*.05;e=mat2(cos(a),sin(a),-sin(a),cos(a))*e;":""}v.xy+=e*iP.w;v.z+=${r?"0.":"min(.35,d*.02)"};gl_Position=projectionMatrix*v;}`,fragmentShader:r?"precision highp float;in vec2 q;in vec4 c;in float d,s;out vec4 o;uniform sampler2D tR;void main(){float n=texture(tR,q*.5+.5).r;float a=n*c.a*smoothstep(.6,3.5,d);if(a<.004)discard;o=vec4(c.rgb*(.55+.8*n),a);}":"precision highp float;in vec2 q;in vec4 c;in float d,s;out vec4 o;void main(){float r=length(q);if(r>1.)discard;float g=pow(1.-r,3.)*.16+exp(-r*r*70.)*1.3;o=vec4(c.rgb*g*c.a*exp(-d*.008),1.);}"}),c=new Ge(t,a);c.frustumCulled=!1,c.renderOrder=r?5:6;let l=0;return{M:c,limpia(){l=0},pon(u,h,p,f,g,x,_,m){l>=i||(n.array.set([u,h,p,f],l*4),s.array.set([g,x,_,m],l*4),l++)},sube(){t.instanceCount=l,c.visible=l>0,n.needsUpdate=s.needsUpdate=!0}}}function Rx(){let e=new Float32Array(16384),t=1,n=0;for(let a=0;a<5;a++){let c=3<<a,l=Array.from({length:(c+1)*(c+1)},Math.random);for(let u=0;u<128;u++)for(let h=0;h<128;h++){let p=h/128*c,f=u/128*c,g=p|0,x=f|0,_=p-g,m=f-x;_=_*_*(3-2*_),m=m*m*(3-2*m);let o=(v,w)=>l[w*(c+1)+v];e[u*128+h]+=t*((o(g,x)*(1-_)+o(g+1,x)*_)*(1-m)+(o(g,x+1)*(1-_)+o(g+1,x+1)*_)*m)}n+=t,t*=.55}let s=new Uint8Array(16384*4);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=Math.hypot(c/128*2-1,a/128*2-1),u=Math.max(0,1-l);s[(a*128+c)*4]=255*Math.min(1,Math.max(0,(e[a*128+c]/n-.28)*2.1)*Math.min(1,u*1.7)*Math.min(1,u*1.7)),s[(a*128+c)*4+3]=255}let r=new zi(s,128,128);return r.magFilter=r.minFilter=Et,r.needsUpdate=!0,r}function Xc(i,e,t,n,s,r=[.335,1.31,-1.29,.385,.324]){let a=new ln;a.setAttribute("position",new Ue(new Float32Array(n.p),3)),a.setAttribute("normal",new Ue(new Float32Array(n.n),3)),a.setAttribute("uv",new Ue(new Float32Array(n.u),2)),a.setAttribute("id",new Ue(new Float32Array(n.m),1)),a.setIndex(n.i);let c=new Float32Array(i.length*4),l=new Float32Array(i.length*4),u=new Float32Array(i.length*4);i.forEach((f,g)=>{c.set([f[0],0,f[1],f[2]],g*4),l.set([f[3],f[4],f[5],g],g*4),u.set(t(f[0],.2,f[1]),g*4)}),a.setAttribute("iP",new Ct(c,4)),a.setAttribute("iC",new Ct(l,4)),a.setAttribute("iL",new Ct(u,4)),a.instanceCount=i.length;let h=new Ge(a,new it({glslVersion:ht,side:It,uniforms:{...He,env:{value:e},m:{value:s},ru_:{value:new ft(r[0],r[1],r[2],r[3])},ry_:{value:r[4]}},vertexShader:"in float id;in vec4 iP,iC,iL;out vec3 n,w,r;out vec2 u;out vec4 l;flat out vec4 c;flat out float d;void main(){r=position;u=uv;d=id;c=iC;l=iL;float al=max(0.,sin(iC.a*2.3));vec3 p=position;p.y+=.10*al*smoothstep(.5,1.,position.y);p*=vec3(1.,1.+.03*al,1.+.045*sin(iC.a*1.7));p.xz*=iP.w;n=normal;n.xz*=iP.w;n=mat3(modelMatrix)*n;w=(modelMatrix*vec4(p+iP.xyz,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;uniform vec4 ru_;uniform float ry_;in vec3 n,w,r;in vec2 u;in vec4 l;flat in vec4 c;flat in float d;out vec4 o;uniform vec3 camP;uniform samplerCube env;uniform sampler2D m;uniform float mir;${Hc}${sl}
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
    o=vec4(mix(q,fogC,1.-exp(-D*fogK)),1.);}`}));h.frustumCulled=!1;let p=["iP","iC","iL"].map(f=>[a.attributes[f],a.attributes[f].array.slice()]);return h.pon=(f,g,x,_,m)=>{let o=0;for(let v=0;v<i.length;v++){let w=p[0][1][v*4]-f,T=p[0][1][v*4+2]-g,A=w*x+T*_;if(!(Math.hypot(w,T)>4&&(A<-2||Math.abs(w*_-T*x)>Math.max(A,0)*m+3))){for(let[S,d]of p)for(let b=0;b<4;b++)S.array[o*4+b]=d[v*4+b];o++}}a.instanceCount=o;for(let[v]of p)v.needsUpdate=!0;h.visible=h.visible&&o>0},h}function xd(i,e,t){let n=new Rt,s=Xc([[0,0,1,.8,.81,.8]],i,()=>[.2,1,.3,1.1],e,t,[.36,1.75,-1.72,.43,.36]);s.geometry.attributes.iC.array[3]=0,s.rotation.y=Math.PI/2,n.add(s),((c,l,u,h,p,f,g,x)=>{let _=new Ge(new ki(c,l,u),Ji({c:g,bri:.6,emi:x}));return _.position.set(h,p,f),n.add(_),_})(.26,.05,1.3,.72,2.275,0,[.05,.05,.06]),n.userData.az=[-1,1].map(c=>{let l=new Ge(new Sn(.095,.105,.12,16),new Bi({color:new ke(.02,.1,.9)}));return l.scale.z=2.6,l.position.set(.72,2.36,c*.36),n.add(l),l});let a=new Ge(new on(6.6,3.1),new it({glslVersion:ht,uniforms:{mir:He.mir},transparent:!0,depthWrite:!1,vertexShader:"out vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision mediump float;in vec2 q;out vec4 o;uniform float mir;void main(){if(mir>.5)discard;vec2 d=max(abs(q)-vec2(2.35,.75),0.);o=vec4(0.,0.,0.,.80*(1.-smoothstep(0.,.85,length(d))));}"}));return a.rotation.x=-Math.PI/2,a.position.y=.012,a.renderOrder=2,n.add(a),n}function qc(i,e,t=1,n=[.5,.012,.03]){let s=new Ut;s.setAttribute("position",new Ue(new Float32Array(i.p),3)),s.setAttribute("uv",new Ue(new Float32Array(i.u),2)),s.setIndex(i.i),s.computeVertexNormals();{let r=new Map,a=s.attributes.position,c=s.attributes.normal;for(let l=0;l<a.count;l++){let u=[a.getX(l),a.getY(l),a.getZ(l)].map(p=>p.toFixed(4)).join(),h=r.get(u)||r.set(u,[0,0,0]).get(u);h[0]+=c.getX(l),h[1]+=c.getY(l),h[2]+=c.getZ(l)}for(let l=0;l<a.count;l++){let u=r.get([a.getX(l),a.getY(l),a.getZ(l)].map(p=>p.toFixed(4)).join()),h=Math.hypot(...u)||1;c.setXYZ(l,u[0]/h,u[1]/h,u[2]/h)}}return new Ge(s,new it({glslVersion:ht,uniforms:{tG:{value:e},mg:{value:new ke(...n)},luz:{value:1}},vertexShader:"out vec2 u;out vec3 n,v;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);v=-p.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*p;}",fragmentShader:`precision highp float;precision highp sampler2DArray;in vec2 u;in vec3 n,v;out vec4 o;uniform sampler2DArray tG;uniform vec3 mg;uniform float luz;void main(){vec3 N=normalize(n),V=normalize(v);vec4 t=texture(tG,vec3(u,${t}.));vec3 a=mix(t.rgb,mg*dot(t.rgb,vec3(.33))/.52,t.a);float k=max(dot(N,normalize(vec3(-.35,.75,.55)))*.65+.35,0.);vec3 c=a*(vec3(1.,.82,.62)*k*k*.85+vec3(.10,.12,.17));c+=vec3(.9,.75,.6)*pow(max(dot(N,normalize(V+vec3(-.3,.9,.4))),0.),24.)*.05+a*vec3(.5,.6,.9)*pow(1.-max(dot(N,V),0.),3.)*.35;o=vec4(c*luz,1.);}`}))}function vd(){let i=new Rt,e=(a,c,l,u)=>new Ge(new Sn(c,a,l,32,1,u),null),t=(a,c,l,u,h)=>new it({glslVersion:ht,transparent:!0,depthWrite:c>.8,side:Yn,uniforms:{c:{value:new ke(...a)},a:{value:c},e:{value:l}},vertexShader:"out vec3 n,v,p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-q.xyz);p=position;gl_Position=projectionMatrix*q;}",fragmentShader:`precision highp float;in vec3 n,v,p;out vec4 o;uniform vec3 c;uniform float a,e;float h(vec2 q){return fract(sin(dot(q,vec2(12.9,78.2)))*43758.5);}void main(){float k=abs(dot(normalize(n),v));float f=pow(1.-k,2.5);vec3 r=reflect(-v,normalize(n));float s=smoothstep(.86,.97,sin(r.x*5.+1.2)*.5+.5)*.7;float g=step(.975,h(floor(vec2(atan(p.x,p.z)*26.,p.y*420.))))*.35*e;vec3 q=c*(.55+.6*k+p.y*2.)+g*c+vec3(.5,.43,.35)*(f*.55+s*.6);${h?"{vec2 w=p.xz*620.;float m=9.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 b=floor(w)+vec2(float(i),float(j));vec2 r_=vec2(h(b),h(b+7.3));m=min(m,length(b+r_-w));}vec2 w2=p.xz*190.;float m2=9.;for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 b=floor(w2)+vec2(float(i),float(j));m2=min(m2,length(b+vec2(h(b+3.),h(b+9.3))-w2));}float R_=length(p.xz)/.0335;q=mix(vec3(.58,.49,.34),vec3(.66,.60,.49),smoothstep(.05,.6,m))*mix(.90,1.,smoothstep(.08,.4,m2))*mix(1.04,.70,smoothstep(.55,1.,R_));s=0.;f=0.;}":""}o=vec4(q,clamp(a+f*.6+s*.4,0.,1.));}`}),n=e(.026,.0325,.092),s=e(.0325,.0335,.018),r=e(.029,.036,.128,!0);return n.material=t([.62,.27,.02],.94,.6),s.material=t([.42,.4,.35],1,0,0,1),r.material=t([.1,.1,.11],.1,0),n.position.y=-.008,s.position.y=.046,r.position.y=.004,n.renderOrder=8,s.renderOrder=9,r.renderOrder=10,i.add(n,s,r),i}var rl=[["Casta y coraje","#b50d1e","#f3efe6"],["Nervi\xF3n","#f3efe6","#b50d1e"],["Gol Norte","#17181c","#d9b25a"]];function Yc(i,e){let[t,n,s]=rl[i];return $n(2048,300,(r,a,c)=>{r.fillStyle=n,r.fillRect(0,0,a,c);for(let h=0;h<2;h++)for(let p=0;p<6;p++){r.fillStyle=p%2?n:s;let f=h?a-(p+1)*46-10:10+p*46;r.fillRect(f,0,46,c)}if(r.fillStyle=s,r.fillRect(290,18,a-580,10),r.fillRect(290,c-28,a-580,10),r.textAlign="center",r.textBaseline="middle",r.font="212px Jacquard",r.fillText(t,a/2,c/2+4,a-1010),e)for(let h of[395,a-395])r.drawImage(e,h-e.width/e.height*115,c/2-115,e.width/e.height*230,230);let l=r.getImageData(0,0,a,c),u=l.data;for(let h=0;h<c;h++)for(let p=0;p<a;p++){let f=p%8-4,g=(h+Math.abs(f)*.9)%7,x=.74+.34*Math.sin(g/7*3.14159)*(1-Math.abs(Math.abs(f)-2)*.12)+(Math.random()-.5)*.09,_=(h*a+p)*4;u[_]*=x,u[_+1]*=x,u[_+2]*=x}r.putImageData(l,0,0)})}function _d(){let i=new on(1.42,.21,70,10),e=new it({glslVersion:ht,side:It,uniforms:{t:He.t,m:{value:null},k:{value:0}},vertexShader:"out vec2 u;out float s;uniform float t,k;float f(vec2 p){return sin(p.x*7.+t*2.6)*.012+sin(p.x*13.-t*3.4+p.y*9.)*.006+sin(p.y*22.+p.x*5.+t*1.7)*.004;}void main(){u=uv;vec3 p=position;float c=1.-pow(abs(p.x)/.71,2.);p.y-=c*.045*(1.+.15*sin(t*2.2));p.z+=f(p.xy)*(1.+k);s=(f(p.xy+vec2(.012,0.))-f(p.xy-vec2(.012,0.)))*22.+(f(p.xy+vec2(0.,.012))-f(p.xy-vec2(0.,.012)))*16.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:"precision highp float;in vec2 u;in float s;out vec4 o;uniform sampler2D m;void main(){vec3 c=texture(m,u).rgb;c*=.62+s*.9;c*=.8+.2*smoothstep(0.,.12,u.y);o=vec4(c*5.2,1.);}"});return new Ge(i,e)}function Zc(i){let e=new ln,t=new on(1,1,9,5);t.translate(.5,-.5,0);let n=[...t.attributes.position.array],s=[...t.index.array],r=n.length/3;n.push(-.0085,.03,0,.0085,.03,0,.0085,-2.1,0,-.0085,-2.1,0),s.push(r,r+2,r+1,r,r+3,r+2),e.setAttribute("position",new Ue(new Float32Array(n),3)),e.setIndex(s);let a=new Float32Array(i.length*4),c=new Float32Array(i.length*4);i.forEach((h,p)=>{a.set([h[0],h[1],h[2],h[4]],p*4),c.set([h[3],h[5],0,0],p*4)}),e.setAttribute("iP",new Ct(a,4)),e.setAttribute("iC",new Ct(c,4)),e.instanceCount=i.length;let l=new it({glslVersion:ht,side:It,uniforms:{...He,al:{value:0},kb:{value:1}},vertexShader:"in vec4 iP,iC;out vec3 c;out float s,d;out vec2 uf;flat out float dis,pal;uniform float t,al;uniform vec3 camP;void main(){vec3 p=position;uf=vec2(p.x,-p.y);dis=floor(fract(iC.y*7.31+iP.w*3.7)*6.);float pa=step(p.x,.0121)*step(p.y,-1.01)+step(abs(p.x),.0121)*step(.029,p.y);float w=t*(3.1+iC.y)+iP.w*6.28;float o=p.x>.02?1.:0.;p.x*=1.05;p.y*=(p.y>-1.01?.72*(1.-.35*p.x*o):1.);p.z=o*(sin(p.x*5.-w*1.9+p.y*2.)*.15*p.x+sin(p.x*9.-w*2.7)*.04);p.z+=o*p.x*(sin(p.x*7.-w*2.6+p.y*3.4)*.07);p.y+=o*(sin(w+p.x*3.)*.07-p.x*.12-.20*p.x*p.x*(.5-p.y*.9));p.x*=1.-o*.10*p.x*(1.+sin(w*.7));s=o*cos(p.x*5.-w*1.9+p.y*2.);pal=pa;float a=sin(w)*.55;float ta=.72+.36*fract(iC.y*13.7+iP.w*5.1);if(pa<.5)p.xy*=vec2(ta,ta);p.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*(p.xy+vec2(0.,1.5))-vec2(0.,1.5);float y=iC.y*2.6+sin(w*.23)*.8;p.xz=mat2(cos(y),sin(y),-sin(y),cos(y))*p.xz;vec3 q=iP.xyz+p*vec3(1.);q.y-=(1.-al)*2.4;c=pa>.5?vec3(.20,.19,.18):(iC.x>.5?vec3(.62,.012,.035):vec3(.80,.79,.80));d=length(camP-q);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}",fragmentShader:"precision highp float;in vec3 c;in float s,d;in vec2 uf;flat in float dis,pal;out vec4 o;uniform float kb;uniform vec3 fogC;uniform float fogK;void main(){vec3 k=c;vec3 R=vec3(.56,.012,.032),B=vec3(.80,.76,.70);if(pal<.5&&kb<.5){if(dis<1.)k=step(.5,fract(uf.y*2.5))>.5?R:B;else if(dis<2.)k=uf.y<.5?R:B;else if(dis<3.)k=mix(R,B,step(abs(uf.y-.5),.16));else if(dis<4.)k=step(.5,fract(uf.x*3.))>.5?B:R;else k=c.g>.3?B:R;float co=min(min(uf.x,1.-uf.x),min(uf.y,1.-uf.y));k*=mix(.72,1.,smoothstep(.012,.03,co));k*=.93+.07*sin(uf.x*420.)*sin(uf.y*420.);}float pl=.80+.34*s+.16*sin(uf.x*19.+uf.y*7.+s*3.);if(!gl_FrontFacing)pl*=.86;o=vec4(mix(k*(3.4*pl+.5)*kb+vec3(max(s-.6,0.))*.25*kb,fogC,1.-exp(-d*fogK)),1.);}"}),u=new Ge(e,l);return u.frustumCulled=!1,u.pos=e.attributes.iP,u.pos.setUsage(Jn),u}function yd(i){let e=new on(7.4,1.15,40,4);return new Ge(e,new it({glslVersion:ht,side:It,uniforms:{...He,m:{value:i}},vertexShader:"out vec2 u;out vec3 w;out float s;uniform float t;void main(){u=uv;vec3 p=position;p.z+=sin(p.x*2.1-t*3.)*.07+sin(p.x*4.7+t*2.)*.03;s=cos(p.x*2.1-t*3.);p.y-=(.5-.5*cos(p.x/3.7*3.14159*4.))*.075*(1.+.3*sin(t*2.1+p.x));p.z+=sin(p.x*1.3+t*1.4)*.05;vec4 q=modelMatrix*vec4(p,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:`precision highp float;in vec2 u;in vec3 w;in float s;out vec4 o;uniform sampler2D m;uniform vec3 camP;${Hc}${sl}void main(){vec2 q=u;if(!gl_FrontFacing)q.x=1.-q.x;vec3 c=texture(m,q).rgb;c*=vec3(.30,.27,.24)*(.8+.3*s)+dyn(w,vec3(0.,.6,.8));float d=length(camP-w);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}))}function Jc(){let i=new Rt,e=.3,t=.17,n=(c,l=.3)=>Ji({c,dos:1,bri:l,li:[.42,.33,.24],am:[.13,.13,.16]}),s=new Ge(new Sn(e,e,t*2,40,1,!0),n([.36,.012,.03],.7));s.rotation.x=Math.PI/2,i.add(s);let r=n([.62,.6,.56],.15),a=n([.52,.53,.55],1);for(let c of[-t-.018,t+.018]){let l=new Ge(new Sn(e+.016,e+.016,.045,40,1,!0),r);l.rotation.x=Math.PI/2,l.position.z=c*.93,i.add(l);let u=new Ge(new Er(e-.004,e+.016,40),r);u.position.z=c*1.03,c<0&&(u.rotation.y=Math.PI),i.add(u);let h=new Ge(new Ar(e,40),Ji({map:$i($n(256,256,(p,f)=>{p.fillStyle="#e9e4d8",p.fillRect(0,0,f,f);let g=p.createRadialGradient(f/2,f*.55,4,f/2,f/2,f*.5);g.addColorStop(0,"rgba(96,82,64,.55)"),g.addColorStop(.35,"rgba(150,136,112,.28)"),g.addColorStop(1,"rgba(0,0,0,.05)"),p.fillStyle=g,p.fillRect(0,0,f,f);for(let x=0;x<60;x++){p.strokeStyle=`rgba(70,60,48,${Math.random()*.16})`,p.beginPath();let _=Math.random()*6.3,m=Math.random()*70;p.arc(f/2+Math.cos(_)*m,f*.55+Math.sin(_)*m,3+Math.random()*9,0,2),p.stroke()}})),li:[.42,.34,.26],am:[.13,.13,.16]}));h.position.z=c*.98,c<0&&(h.rotation.y=Math.PI),i.add(h)}for(let c=0;c<8;c++){let l=c/8*6.283+.2,u=new Ge(new Sn(.006,.006,t*2.1,6),a);u.rotation.x=Math.PI/2,u.position.set(Math.cos(l)*(e+.022),Math.sin(l)*(e+.022),0),i.add(u)}return i}function Md(i){let t=[],n=[],s=[];for(let a=0;a<=48;a++){let c=(6+58*a/48)*Math.PI/180,l=34.9;for(let u of[0,1])t.push(30+l*Math.sin(c),13.75+u*1.75,-166+l*Math.cos(c)),n.push(.12+.76*a/48,1-1/8+.01+u*(1/8-.02));a<48&&s.push(a*2,a*2+2,a*2+1,a*2+1,a*2+2,a*2+3)}let r=new Ut;return r.setAttribute("position",new Ue(new Float32Array(t),3)),r.setAttribute("uv",new Ue(new Float32Array(n),2)),r.setIndex(s),new Ge(r,new it({glslVersion:ht,transparent:!0,depthWrite:!1,uniforms:{m:{value:i}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D m;void main(){float a=texture(m,u).r;float s=texture(m,u+vec2(-.0022,.012)).r;o=vec4(vec3(1.25,1.2,1.1)*a,max(a,s*.75));}"}))}function Sd(i){let e=new on(1,1,44,84),t=new it({glslVersion:ht,side:It,uniforms:{...He,m:{value:i},k:{value:0}},vertexShader:"out vec2 u;out float s_;out vec3 w;uniform float t,k;vec2 P(float s){if(s<28.4)return mix(vec2(45.,31.6),vec2(22.1,15.6),s/28.4);if(s<31.2)return mix(vec2(22.1,15.6),vec2(21.7,12.8),(s-28.4)/2.8);if(s<38.6)return mix(vec2(21.7,12.8),vec2(15.,10.1),(s-31.2)/7.4);return mix(vec2(15.,10.1),vec2(8.,4.6),clamp((s-38.6)/9.4,0.,1.));}void main(){u=uv;float s=(1.-uv.y)*48.,c=min(s,k*48.),e=s-c;vec2 p=P(c);float a=min(e,6.)*1.7,r=.55*step(.001,e);p+=vec2(-sin(a)*r,(1.-cos(a))*r);float x=(.5-uv.x)*29.3,q=sin(x*.42+t*1.9+s*.33)+.5*sin(x*.9-t*2.6+s*.21);p.y+=q*.16*smoothstep(0.,2.,s);s_=cos(x*.42+t*1.9+s*.33)+.5*cos(x*.9-t*2.6+s*.21);w=vec3(x,p.y,-182.+p.x);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}",fragmentShader:`precision highp float;in vec2 u;in float s_;in vec3 w;out vec4 o;uniform sampler2D m;uniform vec3 camP;uniform float k;${sl}void main(){if(k<.005)discard;vec3 c=texture(m,u).rgb;c*=gl_FrontFacing?(3.5+.55*s_):(1.15+.25*s_);float d=length(camP-w);o=vec4(mix(c,fogC,1.-exp(-d*fogK)),1.);}`}),n=new Ge(e,t);return n.frustumCulled=!1,n.visible=!1,n}var Mt=i=>document.querySelector(i),fi=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ot=(i,e,t)=>(t=fi((t-i)/(e-i)),t*t*(3-2*t)),jt=(i,e,t)=>i+(e-i)*t,ul=77,at=()=>(ul=ul*16807%2147483647)/2147483647,Ie=(i,e)=>i+(e-i)*at(),fn=i=>i[at()*i.length|0],UM=new URLSearchParams(location.search),Le=dd(),pn=Mt("#c"),zt=new jo({canvas:pn,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});zt.outputColorSpace=cs;zt.toneMapping=Un;zt.autoClear=!0;var Yr=matchMedia("(pointer:coarse)").matches,wt=new Ui,We=new rn(68,1,.05,420),Ki=new rn;wt.matrixWorldAutoUpdate=!0;var rr=ud(zt),tu=new Vt(4,4,{type:Kt,generateMipmaps:!0,minFilter:Fn,magFilter:Et,depthBuffer:!0});He.ref.value=tu.texture;var Ai=Math.min(devicePixelRatio||1,Yr?1.6:1.5),al=0,ol=0;function hl(){let i=innerWidth,e=innerHeight;zt.setPixelRatio(Ai),zt.setSize(i,e,!1),al=Math.round(i*Ai),ol=Math.round(e*Ai),rr.tam(al,ol,Ai<1.2?2:4),tu.setSize(Math.max(2,al*.5|0),Math.max(2,ol*.5|0)),He.res.value.set(al,ol),We.aspect=i/e,We.fov=i<e?70:56,We.updateProjectionMatrix()}addEventListener("resize",hl);var eu,Cd,Rd,Rn,On={},_n,un,Qn,ei,Ms,hn;var yn,di,dl,P={},Cn,qt={},et=[];var Pd=["ladrillo","revoco","acera","asfalto","hormigon","liso","ventanas","bajos","mosaico","rotulos","cesped","fachada","dorsal","crema","losa","albero","calca","hojas","corteza_pl","corteza_ja","ruido","cielo","coche","furgon"],Id=["ladrillo","crema","acera","asfalto","losa","albero","hormigon","revoco"],Ld=["ventanas","bajos"],bd=0,Px=Pd.length+Id.length+Ld.length+4+4+12,jn=()=>{bd++,Mt("#carga i").style.transform=`scaleX(${bd/Px})`},wi="?v=12",er=[["vendimos","Vendimos nuestra alma<br>por verte campe\xF3n"],["grandeza","Una historia de grandeza"],["protectoras","Protectoras de nuestra fe"],["guardianes","Guardianes de Nervi\xF3n"],["imperium","Imperium Nostrum"],["dueno","Due\xF1o y se\xF1or"]];async function Ix(){let i=new Rr,e=(s,r,a)=>i.loadAsync("tx/"+r+(r==="cielo"?".png":".webp")+wi).then(c=>{c.wrapS=c.wrapT=Bs,c.anisotropy=s[0]==="L"?1:8,a&&(c.colorSpace=Zt),/^L[A-D]$/.test(s)&&(c.generateMipmaps=!1,c.minFilter=Et,c.wrapS=c.wrapT=Dn),qt[s]=c,jn()}),t=Promise.all([["Jacquard","../../carne/jacquard24.woff2"]].map(([s,r])=>new FontFace(s,`url(${r})`).load().then(a=>document.fonts.add(a)).catch(()=>{}))).then(jn),n=new Promise(s=>{Cn=new Image,Cn.onload=()=>s(jn()),Cn.onerror=()=>{Cn=null,s(jn())},Cn.src="../../carne/escudo.png?v=3"});await Promise.all([...Pd.map(s=>e(s,s,1)),...Id.map(s=>e(s+"_n",s+"_n",0)),...Ld.map(s=>e(s+"_e",s+"_e",0)),...er.map(s=>e("tifo_"+s[0],"tifo_"+s[0],1)),...["A","B","C","D"].map(s=>e("L"+s,"L"+s,0)),t,n,Le.trae("audio/"),nl("mundo.gz"+wi).then(s=>{eu=il(s),Rn=eu.J.ex,jn()}),Lx(),nl("arboles.gz"+wi).then(s=>{Rd=il(s),jn()}),fetch("coche.json"+wi).then(s=>s.json()).then(s=>{P.coche=s,jn()}),fetch("furgon.json"+wi).then(s=>s.json()).then(s=>{P.furgon=s,jn()}),fetch("mano.json"+wi).then(s=>s.json()).then(s=>{P.mano=s,jn()}),nl("gente2.gz"+wi).then(s=>{Cd=il(s),jn()})])}async function Lx(){let i=f=>new Promise((g,x)=>{let _=new Image;_.onload=()=>g(_),_.onerror=x,_.src=f+wi}),[e,t]=await Promise.all([i("tx/gente.webp"),i("tx/gente_m.webp")]),n=1024,s=512,r=e.height/s,a=new Uint8Array(n*s*4*r),c=$n(n,s,()=>{}),l=c.getContext("2d",{willReadFrequently:!0}),u=$n(256,256,()=>{}),h=u.getContext("2d",{willReadFrequently:!0});for(let f=0;f<r;f++){l.drawImage(e,0,f*s,n,s,0,0,n,s);let g=l.getImageData(0,0,n,s).data;h.drawImage(t,0,f*256,256,256,0,0,256,256);let x=h.getImageData(0,0,256,256).data,_=f*n*s*4;for(let m=0;m<s;m++){let o=_+(s-1-m)*n*4;a.set(g.subarray(m*n*4,(m+1)*n*4),o);for(let v=0;v<n;v++)a[o+v*4+3]=v<512?x[((m>>1)*256+(v>>1))*4]:0}}let p=new us(a,n,s,r);p.format=vn,p.type=xn,p.colorSpace=Zt,p.minFilter=Fn,p.magFilter=Et,p.generateMipmaps=!0,p.anisotropy=4,p.needsUpdate=!0,qt.gente=p,jn()}function nr(i,e,t,n){if(e+=1.3,t<-166.6)return[.25,1,-.5,10+7.5*(.55+.45*fi((-150-t)/60))];if(t<-139.5){let p=1e9,f=0;for(let g of[-143,-155.5])Math.abs(t-g)<p&&(p=Math.abs(t-g),f=g);return[0,2.6-1.3,f-t,10+2.2/(1+p*p*.25)+.12]}if(t<-131.5)return[0,1,.2,12];let s=0,r=0,a=0,c=0,l=(p,f,g,x)=>{let _=p-i,m=f-e,o=g-t,v=_*_+m*m+o*o,w=Math.sqrt(v),T=x/(v+1);s+=_/w*T,r+=m/w*T,a+=o/w*T,c+=T};for(let p of Rn.farolas)Math.abs(p[2]-t)<30&&l(p[0],p[1],p[2],p[3]*.052*3.2/3.1);let[u,h]=Rn.bar;if(t<u+3&&t>u-h-3)for(let p=0;p<4;p++)l(9.2,2.6,u-2.5-p*4,5.5);for(let p of Rn.puestos)l(p[0],2.3,p[1]+.6,7);if(t<-112)for(let p=-3;p<4;p++)l(p*5,5.2,-129,16);return[s,r+.25,a,Math.min(8.5,c*.95+.1)]}var Dx=[0,1,2,3,4,6,7,8,1,4,2,0],wd=[9,10,11],Zr=[.7,.68,.65],hi=[.5,.012,.03],Dd=[[.03,.032,.04],[.035,.05,.1],[.2,.2,.2],[.09,.09,.1],[.42,.41,.39],[.17,.02,.03]];function Xt(i){let e=i.k??fn([0,0,0,0,2,2,1,3]),t=i.v&&i.v[3]===4,n=i.jug?14:t?13:e===1?fn([5,5,4,7]):e===2?fn(wd):e===3?12:fn(Dx),s=at(),r=1,a=s<.4?Zr:s<.76?hi:null;a||(s<.83?(r=2,a=hi):(r=3,a=fn(Dd))),i.c1&&(a=i.c1,r=3);let c=i.jug||t||i.ven?0:at()<.52?at()<.6?1:at()<.7?2:3:0,l=r===1?a===Zr?1:0:r===2?0:2,u=n===12||i.jug?void 0:wd.includes(n)?l===1?6:l===0?5:10:l===1?fn([2,14]):l===0?fn([0,3,7,13,12]):n===5?4:fn([1,8,11]),h=Ie(.9,1.1),p=i.v?i.v[0]:at(),f=at(),{k:g,c1:x,c2:_,v:m,...o}=i;return{k:n,co:u,a:0,f,e:n===12?Ie(.96,1.12):Ie(.96,1.05),x:0,y:0,z:0,r:0,c1:[a[0]*h,a[1]*h,a[2]*h,at()],c2:[0,0,0],vel:0,vf:1,...o,v:[p,0,0,t?4:0],ro_:[c,r,0,0]}}var cl=(i,e)=>e>-97.8?Math.abs(i)>5?.14:0:e>-106?0:.14,_s=i=>Xt({a:at()<.4?1:0,vel:Ie(.95,1.4),mv:1,...i});function Nx(){for(let n=0;n<26;n++)et.push(Xt({x:0,z:0,zo:"P",pe:1,dx:-2.5+n%5*.95+Ie(-.2,.2),dz:-(n/5|0)*1.05+Ie(-.2,.2),a:0,vf:1,r:Math.PI,ben:n===22||n===4,bd:n%4===1,bom2:n===7}));for(let n=0;n<9;n++)et.push(_s({x:Ie(-2.6,2.6),z:Ie(-80,12),zo:"A",lim:[-95,14],vel:Ie(3,3.7),r:Math.PI,a:0,cor2:1}));for(let n=0;n<28;n++){let s=n%2?1:-1,r=Ie(-90,8);if(s>0&&r<-33&&r>-57)continue;let a=2+(at()*3|0),c=s*Ie(6.7,7.3);for(let l=0;l<a;l++){let u=l/a*6.28+at();et.push(Xt({x:c+Math.sin(u)*.5,z:r+Math.cos(u)*.62,r:u+Math.PI,a:fn([2,2,3,3,4]),vf:Ie(.5,.9),zo:"A"}))}}{let n=(Rn.balcones||[]).filter(s=>Math.abs(s[0])<40&&s[1]<17);for(let s=0;s<n.length;s++)if(s%7===2||s%7===5){let r=n[s];et.push(Xt({x:r[0],y:r[1],z:r[2]+Ie(-.5,.5),r:(r[3]===3?Math.PI:r[3]===2?0:r[3]*Math.PI/2)+Ie(-.4,.4),a:fn([5,5,4,2]),vf:Ie(.7,1.1),zo:r[2]<-92?"B":"A",fijo:1,bd:s%14===2}))}}for(let n=0;n<128;n++){let s=at()<.5?-1:1,r=at()<.62,a=r?s*Ie(1.7,2.9):s*Ie(6.6,7.7),c=Ie(-92,8);et.push(_s({x:a,z:c,x0:a,zo:"A",lim:[-95,12],r:Math.PI})),at()<.45&&et.push(_s({x:a+Ie(.5,.62)*(a>0?1:-1)*(r?.9:-.9),z:c+Ie(-.2,.2),zo:"A",lim:[-95,12],vel:et[et.length-1].vel,r:Math.PI,k:fn([2,3,0])}))}for(let n=0;n<5;n++)et.push(_s({x:Ie(6.4,7.4)*(n%2?1:-1),z:Ie(-80,0),zo:"A",lim:[-92,12],r:0,at:1}));Rn.mesas.forEach((n,s)=>{let r=s===6||s===7?4:3+(at()*2|0),a=at()*6;for(let c=0;c<r;c++){let l=a+c/r*6.28;s===7&&(l=[-2.7,-1.75,-.8,.35][c]);let u=Ie(.66,.78),h=n[0]+Math.sin(l)*u,p=n[2]+Math.cos(l)*u;et.push(Xt({x:h,z:p,y:0,r:l+Math.PI+Ie(-.3,.3),a:at()<.6?3:2,vf:Ie(.5,.8),zo:"A",bar:1,am:s===7}))}});let[i]=Rn.bar;for(let n=0;n<8;n++)et.push(Xt({x:Ie(9.2,11.6),z:i-2-n*1.7,r:Math.PI/2+Ie(-.5,.5),a:fn([2,3]),vf:Ie(.5,.8),zo:"A"}));for(let n=0;n<3;n++)et.push(Xt({x:13.2,z:i-5-n*3.2,r:-Math.PI/2,a:2,vf:.8,zo:"A",c1:[.72,.71,.69,0]}));for(let n=0;n<9;n++){let s=n%2?1:-1;et.push(Xt({x:s*7.5,z:-4-n*7.4,r:-s*Math.PI/2+Ie(-.6,.6),a:2,vf:.6,zo:"A"}))}for(let n=0;n<230;n++){let s=n%3>0,r=Ie(-58,30);if(Math.abs(r)<1.5&&!s)continue;let a=s?Ie(-109.4,-106.4):Ie(-97.4,-95.2);!s&&r>-17&&r<9||et.push(Xt({x:r,z:a,r:s?0:Math.PI,a:fn([2,4,5,5]),vf:Ie(.8,1.15),zo:"B",fan:1,ben:n%25===7,bd:n%11===3}))}for(let n=0;n<250;n++){let s=Ie(-26,26);et.push(_s({x:s,z:Ie(-131,-107),zo:"B",lim:[-130.5,-107],r:Math.PI,exp:1}))}for(let n=0;n<62;n++){let s=Ie(-20,20),r=Ie(-126,-108);if(!(Math.abs(s-Jr(-r))<2.1||[[-7.6,-116.8],[9.4,-119.4]].some(a=>Math.abs(s-a[0])<3.4&&Math.abs(r-a[1])<2.9)||s>-5.5&&s<2&&r<-121))for(let a=0;a<3+(at()*2|0);a++){let c=a*1.7+at();et.push(Xt({x:s+Math.sin(c)*.75,z:r+Math.cos(c)*.75,r:c+Math.PI,a:fn([2,2,3,1]),vf:.6,zo:"B"}))}}Rn.puestos.forEach(([n,s],r)=>{et.push(Xt({x:n,z:s-.95,r:0,a:2,vf:.7,zo:"B",k:r?2:1,ven:1}));for(let a=0;a<3;a++)et.push(Xt({x:n+(r?1:-1)*(.3+a*.62),z:s+1.95+Ie(0,.2),r:Math.PI+Ie(-.3,.3),a:2,vf:.6,zo:"B"}))});for(let n=0;n<200;n++){let s=n/8|0,r=n%8,a=r<4?Ie(-21,-2.4):Ie(6.8,22);et.push(Xt({x:-60,z:0,zo:"B",cor:1,ret:s*.44+Ie(0,.25),z0:-98.7-r*.94+Ie(-.25,.25),tx:a,tz:Ie(-125,-107.6),a:at()<.62?0:5,vf:1.35,ben:n%29===4,bd:n%8===5,ocu:!0,k:fn([0,0,0,2,0,3,1]),bom:n===8}))}for(let[n,s]of[[-21.5,-96.3],[-20.7,-96.3],[-19.9,-96.4],[14.2,-107.2],[15,-107.1],[15.8,-107.3],[-20,-107.4],[-20.8,-107.3]])et.push(Xt({x:n,z:s,zo:"B",r:s<-100?Ie(-.3,.3):Math.PI+Ie(-.3,.3),a:2,vf:.35,k:0,e:1.05,v:[Ie(0,.4),0,0,4],c2:[.012,.017,.04]}));for(let n of[-5.6])for(let s=0;s<4;s++)et.push(_s({x:n+Ie(-.1,.1),z:-129-s*1.6,zo:"C",lim:[-139,-128],r:Math.PI,vel:.55}));for(let n=0;n<5;n++)et.push(_s({x:n%2?2:4.05,z:-141-n*4.3,zo:"C",lim:[-159,-140.4],r:Math.PI,k:[0,3,2,0,1][n]}));for(let n=0;n<=10;n++){let s=-175+n*.77+.3,r=1.2+n*.31;for(let a=-5.4;a<11.6;a+=.6)a>1.95&&a<4.1||Math.hypot(a-3,s+167.6)>8.6||at()<.05||et.push(Xt({x:a+Ie(-.06,.06),z:s+Ie(-.05,.05),y:r,r:Math.PI+Ie(-.12,.12),a:fn([2,2,4]),vf:Ie(.85,1.15),zo:"D",gr:1,ff:1}))}let e=(n,s,r,a)=>et.push(Xt({x:n,z:s,y:0,k:0,a:0,vel:0,c1:[...r,0],c2:a,zo:"D",jug:1,e:1.03,r:at()*6,x0:n,z0:s,w:Ie(.3,.8),v:[at()*.6,0,0,1]})),t=-234.5;[[0,49],[-22,33],[-8,37],[8,37],[22,33],[-13,20],[0,24],[13,20],[-20,3],[1.5,1.2],[20,4]].forEach(([n,s],r)=>{e(n,t-s,r?[.8,.79,.77]:[.75,.55,.05],r?[.72,.71,.69]:[.05,.05,.05]),e(-n*.92,t+s*.95+(s<2?7:0),r?[.03,.3,.1]:[.55,.45,.04],[.6,.59,.57])})}function Ux(i=1){let s=[],r=(d,b,I,C,F,z,D,E)=>{let L=Math.hypot(I-d,C-b),B=L/.56|0;for(let O=0;O<B;O++){let H=(O+.5)/B;E(d+(I-d)*H+F*D,-234.5+b+(C-b)*H+z*D,Math.atan2(-F,-z),H,L)}},c=(d,b,I,C)=>{let F=d,z=(D,E,L,B,O)=>{if(!(at()>.955*i)){if(B<4){let H=(B%2?68:105)*Math.abs(O-.5),W=(H+13.2/2)%13.2;if(Math.abs(W-13.2/2)<.62)return}else if(Math.abs(O-.5)*F*1.57<.6)return;if(I&&C>=9&&C<14&&B<4){let H=(B%2?68:105)*(O-.5),W=(H%13.2+13.2)%13.2;if(Math.abs(W-13.2/2)<1.35)return}I===0&&Math.hypot(D-3,E+167.6)<8.6&&E<-166||E>-167&&I===0&&Math.abs(D-3)<2.6||s.push([D+Ie(-.1,.1),b,E+Ie(-.08,.08),L,B,O,I,C])}};r(34,-52.5,34,52.5,1,0,d,(D,E,L,B)=>z(D,E,L,0,B)),r(34,52.5,-34,52.5,0,1,d,(D,E,L,B)=>z(D,E,L,1,B)),r(-34,52.5,-34,-52.5,-1,0,d,(D,E,L,B)=>z(D,E,L,2,B)),r(-34,-52.5,34,-52.5,0,-1,d,(D,E,L,B)=>z(D,E,L,3,B)),[[34,52.5,0],[-34,52.5,1],[-34,-52.5,2],[34,-52.5,3]].forEach(([D,E,L])=>{let B=d*1.5708/.56|0;for(let O=0;O<B;O++){let H=(L+(O+.5)/B)*Math.PI/2;z(D+Math.cos(H)*d,-234.5+E+Math.sin(H)*d,Math.atan2(-Math.cos(H),-Math.sin(H)),4+L,O/B)}})};for(let d=0;d<22;d++)c(7.45+d*.78,1.25+(7.45+d*.78-7)*.4,0,d);for(let d=0;d<27;d++)c(23.6+d*.82,11.9+(.6+d*.82)*.7217,1,d);let l=s.length,u=new ln;u.setAttribute("position",new Ue(new Float32Array([-.575,0,0,.575,0,0,.575,2.3,0,-.575,2.3,0]),3)),u.setIndex([0,1,2,0,2,3]);let h=new Float32Array(l*4),p=new Float32Array(l*4),f=new Uint8Array(l*4),g=$n(170,27,(d,b,I)=>{d.fillStyle="#fff",d.fillRect(0,0,b,I),d.fillStyle="#c00",d.fillRect(0,0,b,2),d.fillRect(0,I-2,b,2),d.font='600 21px "Barlow Condensed",sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillText("CASTA Y CORAJE",b/2,I/2+1.5,150)}).getContext("2d").getImageData(0,0,170,27).data;s.forEach((d,b)=>{h.set(d.slice(0,4),b*4);{let E=d[4]===6&&d[6]===1&&d[5]<.55;p.set([at()*15|0,at(),at(),E?1:0],b*4)}let I,[,,,,C,F,z,D]=d;if(C===3&&z){let E=fi(F*170|0,0,169),L=26-D;I=g[(L*170+E)*4+1]<120}else C>=4?I=z?(F*8|0)%2===0:D%6<3:C===3?I=(F*16|0)%2===0:I=(F*22+(z?.5:0)|0)%2===0;f.set(I?[178,8,22,255]:[232,228,220,255],b*4)});let x=new Ct(h,4),_=new Ct(p,4),m=new Ct(f,4,!0);u.setAttribute("iP",x),u.setAttribute("iB",_),u.setAttribute("iC",m),u.instanceCount=l;let o="in vec4 iP,iB,iC;uniform float t,exc,tarj;uniform vec3 camP;",v="uniform vec3 fogC;uniform float fogK;",w=new it({glslVersion:ht,uniforms:{...He,tC:{value:P.tex}},vertexShader:o+"out vec2 u;out float d,l,ty;flat out float vi;void main(){vi=iB.w;vec3 p=iP.xyz;vec2 v=normalize(camP.xz-p.xz);float fr=dot(v,vec2(sin(iP.w),cos(iP.w)));float s=t*(1.7+iB.y*.6)*3.14159+iB.z*6.28;float an=step(iB.z,exc*.8);p.y+=abs(sin(s))*.16*an*exc;vec2 q=position.xy;float lado=iB.y>.5?1.:-1.;p.xz+=vec2(v.y,-v.x)*q.x*lado;p.y+=q.y;float f=an>.5&&sin(s*.5)>-.35?2.:0.;if(fr<-.1)f+=1.;u=vec2((iB.x+position.x/1.15+.5)/16.,(f+position.y/2.3)/8.);l=.42+.95*iB.y*iB.y;d=length(camP-p);ty=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec2 u;in float d,l,ty;flat in float vi;out vec4 o;uniform sampler2D tC;${v}void main(){vec4 c=texture(tC,u);if(c.a<.42)discard;vec3 k0=c.rgb/max(c.a,.01);if(vi>.5&&k0.r>2.4*k0.g)k0=vec3(k0.g,k0.r*.62,k0.g*1.6);vec3 k=k0*l*3.6*mix(.16,1.15,smoothstep(.75,1.75,ty));o=vec4(mix(k,fogC,1.-exp(-d*fogK)),1.);}`}),T=new Ge(u,w);T.frustumCulled=!1;let A=new ln;A.setAttribute("position",new Ue(new Float32Array([-.55,-.075,0,.55,-.075,0,.55,.075,0,-.55,.075,0]),3)),A.setIndex([0,1,2,0,2,3]),A.setAttribute("iP",x),A.setAttribute("iB",_),A.setAttribute("iC",m),A.instanceCount=l;let S=new Ge(A,new it({glslVersion:ht,side:It,uniforms:He,vertexShader:o+"out vec3 c;out float d,sx;void main(){sx=position.x;float k=smoothstep(0.,1.,clamp(tarj*1.7-iB.z*.7,0.,1.));vec3 p=iP.xyz;float a=iP.w;vec3 n=vec3(sin(a),0.,cos(a)),x=vec3(cos(a),0.,-sin(a));p+=n*.25+vec3(0.,1.05+k*.98+sin(t*2.6+iB.y*6.+p.x*.3+p.z*.2)*.03,0.);p+=x*position.x+normalize(vec3(0.,1.,0.)*(.85)+n*-.35)*position.y;c=mix(vec3(.72,.02,.06),vec3(.90,.88,.86),step(.62,iB.y));if(iB.w>.5)c=vec3(.03,.42,.16);d=length(camP-p);if(iB.z>.86)k=0.;c*=.88+.22*iB.y;if(k<.02)p=vec3(0.,-90.,0.);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`precision highp float;in vec3 c;in float d,sx;out vec4 o;${v}void main(){vec3 k=abs(sx)>.34&&fract(sx*9.)>.5?vec3(.92,.9,.88)-c*.6:c;o=vec4(mix(k*k*3.0,fogC,1.-exp(-d*fogK)),1.);}`}));S.frustumCulled=!1,S.visible=!1,P.n=l,P.g=new Rt,P.g.add(T,S),P.car=S,P.g.visible=!1,wt.add(P.g)}function Fx(){let i=new Vt(2048,2048,{generateMipmaps:!0,minFilter:Fn,type:Kt,depthBuffer:!0}),e=new Wi(-.575,18.4-.575,18.4,0,.1,20);e.position.set(0,0,8);let t=new Ui,n=[];ul=991;let s=[.03,.03,.04],a=[[1,hi,1,0],[2,s,3,1],[0,Zr,1,0],[7,hi,3,0],[5,[.13,.13,.14],3,1],[10,hi,1,0],[11,Zr,1,2],[4,hi,1,1],[8,s,3,0],[1,hi,2,0],[9,hi,3,1],[0,Dd[1],3,0],[3,hi,1,0],[2,hi,1,0],[4,Zr,1,1],[6,[.03,.26,.09],3,0]].map(([l,u,h,p])=>({...Xt({}),k:l,co:void 0,e:1,c1:[...u,.3+l*.05],ro_:[p,h,0,0]}));for(let l=0;l<8;l++)a.forEach((u,h)=>n.push({...u,x:h*1.15,y:l*2.3+.03,z:0,r:l%2?Math.PI:0,a:0,fila:l<2?h%4===1?6:2:l<4?h%4===0?5:h%4===3?7:4:0,f:l<4?l<2?h*.13%1:h%4===0?.5:h%4===3?.3:.42:l<6?.12:.62,l:[.3,1,.8,14]}));let c=_n.grupo.parent;t.add(_n.grupo),_n.pinta(n,{x:9,z:9},{x:0,z:0},99,99,199),_n.mats.forEach(l=>l.uniforms.imp.value=1),_n.som.visible=!1,zt.setRenderTarget(i),zt.setClearColor(0,0),zt.clear(),zt.render(t,e),zt.setRenderTarget(null),_n.mats.forEach(l=>l.uniforms.imp.value=0),c&&c.add(_n.grupo),P.tex=i.texture,_n.lejanos.uniforms.tC.value=i.texture}function Td(i,e,t,n=1){return new Ge(new on(e,t),new it({glslVersion:ht,uniforms:{m:{value:i},k:{value:n}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;in vec2 u;out vec4 o;uniform sampler2D m;uniform float k;void main(){o=vec4(texture(m,u).rgb*k,1.);}"}))}function Ox(){let i=(h,p,f)=>{let g=new Xi(.1,300,new vs(128,{type:Kt,generateMipmaps:!0,minFilter:Fn}));return g.position.set(0,h,p),g},e=i(1.7,-30),t=i(2.2,-103),n=i(1.6,-137);for(let[h,p]of[["A",e],["B",t],["C",n],["D",n]])On[h]=ld(eu,h,qt,p.renderTarget.texture),wt.add(On[h]);let s=new Ge(new Ws(390,24,16),new it({glslVersion:ht,side:$t,depthWrite:!1,uniforms:{...He,cr:{value:.5},m:{value:qt.cielo}},vertexShader:"out vec3 d;void main(){d=position;vec4 p=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position=p.xyww;}",fragmentShader:"precision highp float;in vec3 d;out vec4 o;uniform float cr;uniform sampler2D m;float h(vec2 p){p=fract(p*vec2(.1031,.1130));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}float fb(vec2 p){return n(p)*.5+n(p*2.03+7.)*.25+n(p*4.1+3.)*.125+n(p*8.3)*.06;}void main(){vec3 v=normalize(d);float y=asin(clamp(v.y,0.,1.))/1.5708,x=.5-atan(-v.z,v.x)/6.28318;vec3 c=textureGrad(m,vec2(x,y*.994+.004),dFdx(vec2(v.x,y))*.2,dFdy(vec2(v.x,y))*.2).rgb;c+=(h(gl_FragCoord.xy)-.5)/200.;c=max(c,0.);c=c*c*2.5;float g=dot(c,vec3(.3,.5,.2));c=mix(c,vec3(.075,.07,.07),smoothstep(-.004,-.03,v.y));o=vec4(c*cr,1.);}"}));s.frustumCulled=!1,s.renderOrder=-1,wt.add(s),P.cielo=s,_n=cd(Cd,nr,qt),Fx(),wt.add(_n.grupo),ul=77,Nx(),Ux(Yr?.94:1),P.co_=Xc(Rn.coches,e.renderTarget.texture,nr,P.coche,qt.coche),wt.add(P.co_),P.arb=hd(Rd,Rn.arboles,qt,nr),dl=P.arb.G,wt.add(dl),P.arb.pon(0,-60,0,-1,1),un=Wc(330),Qn=Wc(220,"humo"),wt.add(un.M,Qn.M),ei=xd(t.renderTarget.texture,P.furgon,qt.furgon),ei.visible=!1,wt.add(ei),P.pc=yd($i(Yc(0,Cn))),P.pc.visible=!1,wt.add(P.pc),P.bo=[Jc(),Jc()],P.bo.forEach(h=>{h.visible=!1,wt.add(h)}),P.tf=Sd(qt.tifo_vendimos),wt.add(P.tf),P.ca=new Rt,[[-15,0,1],[-35,2,3],[-60,4,5],[-82,1,0]].forEach(([h,p,f],g)=>{let x=new Ge(new Sn(.02,.02,16.4,5),Ji({c:[.1,.1,.1]}));x.rotation.z=Math.PI/2,x.position.set(0,15.3,h),P.ca.add(x),[[-4.55,p],[4.55,f]].forEach(([_,m])=>{let o=new Ge(new on(3.7,6.07),Ji({map:qt["tifo_"+er[m][0]],dos:1,li:[.4,.32,.26],am:[.2,.18,.18],l:[.1,.3,1]}));o.geometry.translate(0,-3.05,0),o.position.set(_,15.25,h+.03),o.userData.f=m,P.ca.add(o)})});{let h=new Rt,p=(x,_=1)=>Ji({c:x,li:[.46*_,.4*_,.34*_],am:[.15,.15,.18]}),f=new Sn(.27,.27,4.4,28,24);{let x=f.attributes.position;for(let _=0;_<x.count;_++){let m=x.getX(_),o=x.getY(_),v=x.getZ(_),w=Math.atan2(v,m),T=Math.min(...[-1.6,-.55,.55,1.6].map(S=>Math.abs(o-S))),A=1+.035*Math.sin(w*3+o*2.3)+.02*Math.sin(w*7-o*5)-.1*Math.exp(-T*T*120);Math.hypot(m,v)>.1&&(x.setX(_,m*A),x.setZ(_,v*A))}f.computeVertexNormals()}h.add(new Ge(f,p([.6,.565,.5])));let g=new Ge(new Sn(.285,.285,.34,28,1,!0),Ji({map:qt.tifo_vendimos,li:[.5,.45,.4],am:[.14,.14,.16]}));g.position.y=2.03,h.add(g);for(let x of[-1.6,-.55,.55,1.6]){let _=new Ge(new Sn(.262,.262,.05,24,1,!0),p([.05,.05,.055]));_.position.y=x,h.add(_)}h.rotation.set(0,.35,Math.PI/2),h.position.set(-1.9,.41,-123.4),P.ca.add(h),P.rollo=g}wt.add(P.ca);for(let[h,p,f]of[[-.9,-122.1,.25],[-1.9,-122.3,.35],[-3.1,-122.7,.6],[-3.9,-123.7,1.4]])et.push(Xt({x:h,z:p,zo:"B",r:f,a:h>-1?2:4,vf:.7,k:0,bri:1,v:[.2,0,0,h>-2?1:3]}));P.nb=et.filter(h=>h.bd).length,P.b2=Zc(Array.from({length:P.nb},(h,p)=>[0,-50,0,p%5<3?1:0,at(),at()])),P.b2.material.uniforms.al.value=1,P.b2.material.uniforms.kb.value=.12,wt.add(P.b2),P.fa=new Rt,P.fa.add(Md(qt.rotulos)),wt.add(P.fa);{let h=[];for(let p=0;p<8;p++)for(let f=-29;f<30;f+=.95)Math.abs(f-3)<1.3||p>4&&Math.abs(f-3)<5||at()<.22||h.push([f+Ie(-.3,.3),1.2+p*.31+2.5+Ie(-.1,.25),-175+p*.77+.3,Math.abs(f)<7?1:0,at(),at()]);P.ban=Zc(h),P.ban.visible=!1,wt.add(P.ban),et.push(Xt({x:-.35,z:-176.05,y:2,r:.12,a:2,vf:.9,k:0,zo:"D",c1:[.03,.03,.035,.9],v:[.2,1,0,0],cap:1}))}P.mar=$n(1024,640,()=>{}),P.mt=$i(P.mar);let r=Td(P.mt,12.4,7.75,7);r.position.set(9,35.8,-333.98),P.pan=r,wt.add(r),Nd("45:00".replace("45","00"));{let h=[];for(let f of[1,-1]){let g=-234.5+52.5*f,x=g+2*f;for(let _=0;_<=24;_++){let m=-3.66+_*7.32/24;h.push(m,2.44,g,m,2,x,m,2,x,m,0,x)}for(let _=0;_<=8;_++){let m=_*.25;h.push(-3.66,m,x,3.66,m,x);for(let o of[-3.66,3.66])h.push(o,Math.min(m*1.22,2.44),g,o,m,x)}}let p=new Ut;p.setAttribute("position",new Ue(new Float32Array(h),3)),P.red=new Mr(p,new Hs({color:new ke(1.5,1.5,1.5),transparent:!0,opacity:.45})),wt.add(P.red)}let a=new Ge(new Ws(.11,14,10),new Bi({color:new ke(4,4,4)}));a.position.set(0,.11,-234.5),wt.add(a),P.ba=a,wt.add(We),Ms=new Rt,We.add(Ms),hn=vd(),hn.p=qc(P.mano,qt.gente),hn.p.scale.setScalar(1.16),hn.p.position.set(.004,-.012,0),hn.g=new Rt,hn.g.add(hn,hn.p),Ms.add(hn.g),hn.g.visible=!1,di=new Rt;let c=$n(640,1e3,(h,p,f)=>{let g=h.createLinearGradient(0,0,p,f);g.addColorStop(0,"#c91226"),g.addColorStop(1,"#6d0711"),h.fillStyle=g,h.fillRect(0,0,p,f),h.fillStyle="rgba(255,255,255,.07)";for(let x=0;x<9;x++)h.fillRect(x*150-60,0,60,f);Cn&&h.drawImage(Cn,p/2-Cn.width/Cn.height*360/2,150,Cn.width/Cn.height*360,360),h.fillStyle="#fff",h.textAlign="center",h.font="92px Jacquard",h.fillText("Casta y coraje",p/2,640),h.font='600 46px "Barlow Condensed",sans-serif',h.fillText("PUERTA 23 \xB7 GOL NORTE",p/2,730),h.fillText("GRADA BAJA \xB7 DERBI",p/2,790),h.globalAlpha=.75,h.font='600 34px "Barlow Condensed",sans-serif',h.fillText("ACERCA EL CARN\xC9 AL LECTOR",p/2,900)}),l=Td($i(c),.068,.106,1.25);l.position.set(-.004,.04,.006),l.rotation.x=-.05;let u=qc(P.mano,qt.gente);di.add(l,u),Ms.add(di),di.visible=!1,yn=_d(),yn.visible=!1,Ms.add(yn),_n.grupo.visible=un.M.visible=Qn.M.visible=!1,On.C.visible=On.D.visible=P.pan.visible=P.red.visible=!1,He.mir.value=1,zt.setClearColor(0,1);for(let[h,p]of[[e,"A"],[t,"B"]])h.update(zt,wt);On.C.visible=!0,n.update(zt,wt),He.mir.value=0,_n.grupo.visible=!0}function Nd(i){let e=P.mar.getContext("2d");e.fillStyle="#08080a",e.fillRect(0,0,1024,640),e.fillStyle="#b30c1c",e.fillRect(0,0,1024,150),e.textAlign="center",e.fillStyle="#fff",e.font="120px Jacquard",e.fillText("Casta y coraje",512,112),e.font='700 138px "Barlow Condensed",sans-serif',e.fillText("SFC 0 \u2013 0 RBB",512,345),e.fillStyle="#ffc44d",e.font='700 170px "Barlow Condensed",sans-serif',e.fillText(i,512,570),P.mt.needsUpdate=!0}var V={d:-12,v:0,yaw:0,pit:.02,ty:0,tp:.02,and:!1,fase:0,pf:0,x:1,z:12,y:1.68,ob:0,ofy:0,sac:0},dn=null,ar=0,Ei=!1,ir=1e9,wn=null,ll=[[-12,1],[20,.7],[36,1.9],[44,2.05],[50,1.5],[60,.4],[80,.35],[97.2,.35],[99,.2],[104,0],[107.5,-1],[110.5,-3.8],[113.3,-5.3],[115,-4.6],[117,-2.6],[120,1],[126,2.9],[131,3],[200,3]];function Jr(i){for(let e=1;e<ll.length;e++)if(i<=ll[e][0]){let[t,n]=ll[e-1],[s,r]=ll[e],a=(i-t)/(s-t);return n+(r-n)*(a*a*(3-2*a))}return 3}function Bx(i){let e=-i;return i>160&&i<=166.5?.14+(i-160)/6.5*4.46:i>166.5?1.2+.31*Math.max(0,Math.floor((e+175)/.77)):i>132?.14:cl(0,e)}var zx=i=>{Ei&&(dn={x:i.clientX,y:i.clientY,t:he,m:0,sy:i.clientY,st:performance.now()},V.and=!0,pn.setPointerCapture&&pn.setPointerCapture(i.pointerId))};pn.addEventListener("pointerdown",zx);pn.addEventListener("pointermove",i=>{if(!dn)return;let e=2.6/Math.min(innerWidth,700);V.ty=fi(V.ty-(i.clientX-dn.x)*e,-1.75,1.75),V.tp=fi(V.tp+(i.clientY-dn.y)*e*.75,-.75,.95),dn.m+=Math.abs(i.clientX-dn.x)+Math.abs(i.clientY-dn.y),dn.x=i.clientX,dn.y=i.clientY,ar=he,P.sube&&dn.sy-i.clientY>innerHeight*.12&&P.sube()});var Ud=()=>{dn&&(performance.now()-dn.st<260&&dn.m<14&&V.d<131&&Ci&&he>(P.ta0||0)&&kx(),dn=null,V.and=!1)};for(let i of["pointerup","pointercancel","lostpointercapture"])pn.addEventListener(i,Ud);pn.addEventListener("contextmenu",i=>i.preventDefault());addEventListener("keydown",i=>{(i.key==="ArrowUp"||i.key==="w")&&(Ei&&(V.and=!0),P.sube&&P.sube()),i.key==="ArrowLeft"&&(V.ty+=.12),i.key==="ArrowRight"&&(V.ty-=.12)});addEventListener("keyup",i=>{(i.key==="ArrowUp"||i.key==="w")&&(V.and=!1)});function kx(){P.ta0=he+1.2,Le.palmas(.5),Le.suelta("rugido",.22,1.25);for(let i of et)!i.ocu&&!i.cor&&i.v[3]<4&&!i.pe&&Math.hypot(i.x-V.x,i.z-V.z)<11&&(i.eu=he+.1+Math.random()*.4+2.2)}var fl=Mt("#sub"),Ad=Mt("#pista"),es=Mt("#bot"),qr=0,Gx=i=>{let e=0;[].concat(i).forEach(t=>{e?setTimeout(()=>Le.voz(t,.95),e*1e3):Le.voz(t,.95),e+={d2a:1.7,d3a:1.4}[t]||2})},Bt=(i,e=3.6,t)=>{t&&Gx(t),fl.innerHTML=i,fl.classList.add("on"),qr=he+e},ji=i=>{Ad.textContent=i||"",Ad.classList.toggle("on",!!i)};function $c(i){return new Promise(e=>{es.innerHTML="",i.forEach((t,n)=>{let s=document.createElement("button");s.type="button",s.innerHTML=t.h||t,t.c&&(s.className=t.c),s.onclick=()=>{es.classList.remove("on"),es.innerHTML="",pl=null,e(n)},es.append(s)}),pl=t=>es.children[t].click(),requestAnimationFrame(()=>es.classList.add("on"))})}var pl=null,Vx=(i,e)=>{Mt("#hora").textContent=`20:${String(i).padStart(2,"0")}`,Mt("#falta").textContent=e},he=0,Ci=null;function*_t(i){let e=he+i;for(;he<e;)yield}function*ys(i){for(ir=i,Ei=!0;V.d<i-.06;)yield;V.v=0,Ei=!1,V.and=!1,Ud()}var Kn=(i,e,t)=>{wn={x:i,y:e,z:t}};function*Kc(i){let e,t=!1;for(i.then(n=>{e=n,t=!0});!t;)yield;return e}var Wr=[[3,"\u2014Hoy no se trabaja, hoy no se come.<br>Hoy es derbi.","d1"],[17,"\u2014Pap\xE1, \xBFya se ve el campo?<br>\u2014Al fondo. \xBFNo ves los focos?",["d2a","d2b"]],[31,"\u2014\xBFPor d\xF3nde entras?<br>\u2014Por la 23, con los de siempre.",["d3a","d3b"]],[70,"\u2014Escucha\u2026 \xBFlos oyes?","d4"],[84,"\u2014\xA1Que ya vienen por Luis Arenas!","d5"],[99.5,"Huele a p\xF3lvora, a pipas y a nervios."],[127,"\u2014Carn\xE9 en la mano, se\xF1ores.","d6"],[117.5,"\u2014Llevo toda la vida viniendo<br>y mira c\xF3mo tengo los pelos.","d7"],[142,"El ruido se queda fuera."],[152,"Y al otro lado empieza el de verdad."]],Qs=0,Hx=[[-7.6,-116.8,2.75,1.9],[9.4,-119.4,2.75,1.9],[-1.9,-123.4,3,1.1],[-15.2,-107.6,1.6,.7],[12.2,-107.9,1.6,.7],[-3.4,-114.6,.6,.5],[6.6,-114.6,.6,.5]];function*Ed(){Qi("calle"),yield*_t(1),P.ne=0,Bt("Domingo de derbi.<br>Nervi\xF3n, media hora antes.",4.2),yield*_t(2.8),ji("Mant\xE9n pulsado para andar \xB7 toca para animar"),Ei=!0;let i=V.d;for(;V.d<i+3;)ir=44,yield;ji(""),yield*ys(44),P.bar=1,Kn(3.2,1.35,-46.6),yield*_t(1),Bt("\u2014\xA1Hombre, el que faltaba!<br>Que se calienta.",4,"bar1"),(yield*Kc($c(["Pedir una cerveza","Seguir, que no llego"])))===0?(hn.g.visible=!0,P.va=0,P.vm=1,Le.tin(),yield*_t(1.5),Bt("\u2014Por los que hoy<br>no pueden estar.",4,"bar2"),yield*_t(1.5),P.vm=2,yield*_t(.45),Le.tin(),P.bri=he,yield*_t(2.2),P.vm=3,Le.trago(),yield*_t(2.6),P.vm=4,Bt("\u2014V\xE1monos, que empieza.",2.8,"bar3"),yield*_t(1),hn.g.visible=!1):Bt("\u2014\xA1All\xED nos vemos!",2.6),wn=null,P.bar=0,yield*ys(97.2),Kn(-20,2,-102),Qi("bus"),P.bus=he,ei.visible=!0,Bt("Luis Arenas Ladislao, cortada.<br>Hoy la calle es de la gente.",4);let t=0;for(;he-P.bus<27;){let l=he-P.bus;!dn&&he-ar>1.2&&(wn=l<7?{x:fi(ei.position.x+2,-34,26),y:1.8,z:-102}:{x:fi(-46+(l-6)*3.1,-34,-1),y:1.9,z:-101-ot(17,24,l)*14}),t===0&&l>4.5&&(t=1,P.cor=he,Le.bengala()),t===1&&l>9&&(t=2,Bt("\u2014\xA1Ah\xED vienen!<br>\xA1Que se entere toda Sevilla!",3.4,"bus1")),t===2&&l>14&&(t=3,Le.rugido(.34,5)),t===3&&l>18&&(t=4,Bt("No hace falta conocer a nadie.<br>Hoy se conoce todo el mundo.",4.6),Le.bengala()),yield}wn=null,Qi("explanada"),Kn(6,11,-131),ji("M\xE9tete con ellos: hacia la puerta 23");let n=V.d;for(;V.d<n+2.5;)ir=113.3,Ei=!0,yield;ji(""),wn=null,setTimeout(()=>Le.voz("pre1",.5,-.6),2500),yield*ys(113.3),Kn(-7.6,1.7,-116.8),Bt("\u2014\xBFCu\xE1l te pongo, artista?",3.6,"pue1");let s=yield*Kc($c(rl.map((l,u)=>({h:`<img src="${P.min[u]}" alt="Bufanda ${l[0]}">`,c:"tela"}))));P.buf=s,yn.material.uniforms.m.value=P.telas[s],Bt("\u2014Con esa no hemos perdido un derbi.",3,"pue2"),yield*_t(1.2),wn=null,yield*ys(120),Kn(-1.1,1.5,-122.4),Bt("\u2014Somos de la Brigada. \xC9chanos una mano:<br>\xBFcu\xE1l sacamos hoy?",6,"tif1"),es.classList.add("tifos");let r=yield*Kc($c(er.map(l=>({h:`<img src="tx/tifo_${l[0]}.webp${wi}" alt="${l[1].replace("<br>"," ")}">`,c:"tela"}))));for(es.classList.remove("tifos"),P.tq=r,P.tf.material.uniforms.m.value=qt["tifo_"+er[r][0]],P.rollo.material.uniforms.tC.value=qt["tifo_"+er[r][0]],Bt("\u2014Buena elecci\xF3n. Nos vemos dentro.",3),yield*_t(1.2),wn=null,yield*ys(132.7),di.visible=!0,P.tm=0,Kn(3.35,1.5,-136),ji("Toca para pasar el carn\xE9"),P.toque=!1,Ei=!1;!P.toque;)yield;ji(""),P.tm=1,yield*_t(.75),Le.bip(),P.fl=he,yield*_t(.8),P.tm=2,wn=null,Bt("Puerta 23, grada baja.<br>Bienvenido a casa.",3),yield*_t(.4),di.visible=!1,Qi("tunel"),yield*ys(159.4),Bt("Veintis\xE9is escalones.",2.6),Qi("boca"),yield*ys(167.4),Qi("campo"),Le.rugido(.6,6),Kn(0,We.aspect<1?-6:2.5,-250),P.exc=.55,P.ondea=0,Mt("#hud").classList.add("fuera"),yield*_t(2.6),Bt("Da igual las veces<br>que hayas venido.",4),yield*_t(4.6),Bt("\u2014\xA1All\xE1 va la lona!<br>\xA1Arriba esas manos!",3.4,"tif2"),P.exc=.95,P.tk=1,Kn(3,We.aspect<1?6.2:9.5,-186),yield*_t(5.2),P.neg=1,P.tv=he,P.ta=1,P.car.visible=!0,P.ondea=1,Le.rugido(.8,6),yield*_t(1.2),Bt(er[P.tq||0][1],6.4),yield*_t(7.4),P.neg=1,P.tv=0,P.tk=0,Le.canto(2,.8),P.exc=.85,P.car.visible=!0,P.ondea=1,Kn(-6,11,-300),yield*_t(5.5),wn=null,ji("Desliza hacia arriba: levanta la bufanda"),Ei=!0,ir=V.d;let a=!1;P.sube=()=>{a=!0};let c=he+14;for(;!a&&he<c;)yield;for(P.sube=null,ji(""),yn.visible=!0,P.bs=he,Kn(0,7,-290),Le.rugido(.5,5),P.exc=1,Le.canto(2,1),yield*_t(8.5),Bt("En la grada baja<br>no se viene a mirar.",3.4),Le.megafono(),yield*_t(4.5),P.ta=0,Le.canto(0,0),P.du=.1,P.exc=.35,P.bb=he,yield*_t(2.2),Kn(0,3,-234.5),yn.visible=!1,yield*_t(.9),P.sac=he,Le.pita(),yield*_t(.9),P.du=1,Le.rugido(.9,7),P.exc=1,Le.canto(1,.9),yield*_t(5),P.foto=!0,yield,yield,Mt("#fin").classList.add("on"),Le.canto(2,.5),Qi("fin");;)yield}var Wx={calle:[.5,.1,.04,0,0],bus:[.35,.3,0,.42,.1],explanada:[.3,.42,0,.22,.03],tunel:[.05,.05,0,.18,0],boca:[0,.05,0,.6,.1],campo:[0,.24,0,.85,.3],fin:[0,.12,0,.5,.18]},yt="calle";function Qi(i){if(yt=i,i==="campo")for(let a of["LA","LB","ventanas","ventanas_e","bajos","bajos_e","ladrillo","ladrillo_n","crema","crema_n","losa","losa_n","albero","albero_n","asfalto","asfalto_n","calca","hojas","fachada","mosaico","coche","corteza_pl","corteza_ja"])qt[a]&&qt[a].dispose();let[e,t,n,s,r]=Wx[i];Le.niv("calle",e,1),Le.niv("gente",t,1),Le.niv("bar",n,1),Le.niv("masa",s,i==="campo"?.25:1.4),Le.niv("mar",r,i==="campo"?.25:1.4)}var Fd=3,tr=0,Xr=16,jc=0,$r=1.6,Xx=new Y,Ti=new Y;function ml(i){he+=i,He.t.value=he,Ci&&Ci.next(),qr&&he>qr&&(fl.classList.remove("on"),qr=0);let e=V.and&&Ei&&V.d<ir-.05?V.d>160?1.25:V.d>94&&V.d<132?2.45:2.4:0;for(V.v+=(e-V.v)*Math.min(1,i*(e?3:7)),V.d=Math.min(V.d+V.v*i,Math.max(ir,V.d)),V.fase+=V.v*i*1.32,(V.fase|0)!==V.pf&&(V.pf=V.fase|0,V.v>.4&&Le.paso(.05,V.d>133));Qs<Wr.length&&V.d>Wr[Qs][0];)V.d<Wr[Qs][0]+6&&!qr&&Bt(Wr[Qs][1],4,Wr[Qs][2]),Qs++;if(wn&&!dn&&he-ar>.8){let o=wn.x-V.x,v=wn.z-V.z,w=Math.atan2(-o,-v),T=Math.atan2(wn.y-V.y,Math.hypot(o,v));V.ty+=(w-V.ty)*Math.min(1,i*1.7),V.tp+=(T-V.tp)*Math.min(1,i*1.7)}else if(!wn&&V.v>.5&&he-ar>1.1){let o=(Jr(V.d+3)-Jr(V.d))/3;V.ty+=(-Math.atan(o)-V.ty)*Math.min(1,i*1.2),V.tp+=((V.d>161&&V.d<166?.32:V.d>115&&V.d<126?.16:We.aspect<1?.085:.03)-V.tp)*Math.min(1,i*1.1)}V.yaw+=(V.ty-V.yaw)*Math.min(1,i*13),V.pit+=(V.tp-V.pit)*Math.min(1,i*13);let t=fi(V.v/2),n=V.fase*Math.PI;V.ob=t;let s=Math.abs(Math.sin(n))*.042*t,r=Math.sin(n)*.022*t;V.x=Jr(V.d),V.z=-V.d;let a=1.68+Bx(V.d);V.ys=(V.ys??a)+(a-(V.ys??a))*Math.min(1,i*9),V.y=V.ys+s;let c=P.exc||0,l=yt==="campo"||yt==="fin"?Math.abs(Math.sin(he*3.3))*.025*c:0;if(We.position.set(V.x+r*Math.cos(V.yaw),V.y+l+Math.sin(he*.9)*.004,V.z-r*Math.sin(V.yaw)),We.rotation.set(V.pit+Math.sin(n*2)*.0022*t,V.yaw+Math.sin(he*.43)*.004,-Math.sin(n)*.0045*t,"YXZ"),We.updateMatrixWorld(),P.tv){let o=he-P.tv;We.position.set(jt(-10,5,ot(0,9,o)),jt(6,14,ot(0,9,o)),We.aspect<1?jt(-226,-216,ot(0,9,o)):jt(-206,-198,ot(0,9,o))),We.up.set(0,1,0),We.lookAt(0,We.aspect<1?16.5:15,-161),We.updateMatrixWorld()}if(P.cz){let o=P.cz;if(o.x!==void 0&&(We.position.x=o.x),o.yy!==void 0&&(We.position.y=o.yy),o.z!==void 0&&(We.position.z=o.z),o.f){let v=We.fov;We.fov=o.f,We.updateProjectionMatrix(),We.fov=v}We.updateMatrixWorld()}He.camP.value.copy(We.position),We.getWorldDirection(Ti),P.bo&&(P.bo[0].visible=!1);let u=17+Math.min(42,Math.round(V.d<96?(V.d+12)/108*13:V.d<132?13+(V.d-96)/36*17:30+(V.d-132)/36*10));u!==P.min0&&(P.min0=u,Vx(u,`faltan ${Math.max(1,60-u)}\u2032`));{let o=V.d<84?V.z-10.5-6*ot(4,26,V.d)+4*ot(52,70,V.d):-120.5;if(P.pz===void 0){P.pz=V.z-8,P.px=0,P.pv=0;for(let w of et)w.pe&&(w.f0=w.f*6.28)}let v=o<P.pz-.25?Math.min(3,(P.pz-o)*1.3+.6):0;P.pv+=(v-P.pv)*Math.min(1,i*3),P.pz=Math.max(o,P.pz-P.pv*i),P.px+=((V.d<84?-.2:-13)-P.px)*Math.min(1,i*.5)}if(Ci&&V.d<131&&he>(P.ol||6)){P.ol=he+3.5+Math.random()*4;let o=V.x+(Math.random()*16-8),v=V.z-6-Math.random()*18;for(let w of et)!w.ocu&&!w.cor&&!w.pe&&!w.fijo&&!w.bar&&w.v[3]<4&&Math.hypot(w.x-o,w.z-v)<5&&Math.random()<.75&&(w.eu=he+1.6+Math.random()*2)}Ci&&V.d>14&&V.d<131&&he>(P.pt||14)&&(P.pt=he+9+Math.random()*12,P.pe={t:he,x:(Math.random()<.5?-1:1)*(4+Math.random()*8),z:V.z-22-Math.random()*22},P.pe.z>-96&&(P.pe.x=Math.sign(P.pe.x)*5.6),Le.petardo(.34));let h={P:V.d<131,A:V.d<112,B:V.d>44&&V.d<140,C:V.d>100&&V.d<166,D:V.d>157};for(let o of et){if(o.ocu=!h[o.zo],o.ocu)continue;if(o.eu){if(he<o.eu){o.a0===void 0&&(o.a0=o.a,o.a=o.v[0]>.55?5:4),o.f=(o.f+i*1.15)%1;continue}o.a=o.a0,o.a0=void 0,o.eu=0}if(o.fijo){o.f=(o.f+i*o.vf*.7)%1;continue}if(o.pe){let w=P.pv>.35;o.x=P.px+o.dx+Math.sin(he*.7+o.f0)*.12,o.z=P.pz+o.dz,o.y=cl(o.x,o.z),o.r=w?Math.PI:Math.PI+(o.v[0]-.3)*1.2+(P.bar||V.v<.3?Math.sin(he*.3+o.f0)*.9:0),(o.cb||0)<he&&(o.cb=he+1+Math.random()*2.5,o.b5=o.ben||o.bd||Math.random()<.4),o.a=o.b5?5:w?0:4,w&&o.a===5&&(o.y+=Math.abs(Math.sin((he+o.f0)*6.5))*.05),o.f=(o.f+i*(o.a===0?P.pv/1.32:1))%1,o.l0=(o.l0||0)-i,o.l0<0&&(o.l=nr(o.x,0,o.z),o.l0=.3);let T=o.x-V.x,A=o.z-V.z;T*T+A*A<1&&(o.ocu=!0),o.bom2&&(P.bo[0].visible=yt!=="bus",P.bo[0].position.set(o.x+Math.sin(o.r)*.42,o.y+1,o.z+Math.cos(o.r)*.42),P.bo[0].rotation.y=o.r);continue}if(o.cor){if(!P.cor){o.ocu=!0;continue}let w=he-P.cor-o.ret,T=3.1,A=o.tx+52,S=w*T;if(S<0){o.ocu=!0;continue}let d=o.z0-o.tz,b=1;S<A?(o.x=-52+S,o.z=o.z0,o.r=Math.PI/2):S<A+d?(o.x=o.tx,o.z=o.z0-(S-A),o.r=Math.PI):(o.x=o.tx,o.z=o.tz,b=0,o.r=Math.PI+(o.v[0]-.3),(o.cb||0)<he&&(o.cb=he+1.5+Math.random()*3,o.a=o.ben||Math.random()<.45?5:4)),o.ben&&(o.a=5),o.y=cl(o.x,o.z)+(o.a===5&&b?Math.abs(Math.sin((he+o.f)*6))*.05:0),o.l0=(o.l0||0)-i,o.l0<0&&(o.l=nr(o.x,0,o.z),o.l0=.3);let I=o.x-V.x,C=o.z-V.z;I*I+C*C<1.2&&(o.ocu=!0),o.f=(o.f+i*(o.a===0?1.7:.8))%1,o.bom&&!o.ocu&&yt==="bus"&&(P.bo[0].visible=!0,P.bo[0].position.set(o.x+Math.sin(o.r)*.42,o.y+1,o.z+Math.cos(o.r)*.42),P.bo[0].rotation.y=o.r);continue}let v=o.vf;if(o.mv){let w=o.vel,T=o.zo==="B"&&o.exp&&yt!=="bus"||o.zo!=="B"||1,A=o.x-V.x,S=o.z-V.z,d=A*A+S*S;if(d<3.2&&o.zo!=="C"&&(o.x+=Math.sign(A||1)*i*(2.2-d*.45),d<.8&&(o.ocu=!0)),d<150&&(o.fr=(o.fr||0)+1)%3===0){for(let I of et)if(I!==o&&I.zo===o.zo&&!I.ocu){let C=o.x-I.x,F=o.z-I.z;if(C*C+F*F<.3&&(C||F)){o.x+=(C>=0?1:-1)*i*1.6;break}}}o.at?o.z+=w*i:o.z-=w*i,o.zo==="A"&&!o.at&&o.z<-38&&o.z>-54&&o.x>1.6&&o.x<5.9&&(o.x-=i*1.2);let b=o.at?1:-1;if(o.z<o.lim[0]?(o.z=o.lim[1],o.exp&&(o.x=Math.random()*52-26)):o.z>o.lim[1]&&(o.z=o.lim[0]),v=w/1.32,o.zo==="B")for(let[I,C,F,z]of Hx){let D=o.x-I,E=o.z-C;Math.abs(D)<F&&E<z+1.8&&E>-z&&(o.x+=(D>=0?1:-1)*i*(E<z?3.2:1.7))}o.l0=(o.l0||0)-i,o.l0<0&&(o.l=nr(o.x,0,o.z),o.l0=.25+Math.random()*.2),o.r=b<0?Math.PI:0,o.zo==="B"&&(o.x+=Math.sign([-5.6,3].reduce((I,C)=>Math.abs(C-o.x)<Math.abs(I-o.x)?C:I)-o.x)*i*.1*(o.z<-118?3:1))}if(o.zo!=="D"&&(o.y=cl(o.x,o.z)),o.zo==="C"&&(o.y=.14),o.gr){let w=c*(.7+.6*o.v[0]),T=c>.8?5:c>.45?4:2;(o.cb||0)<he&&(o.cb=he+1+Math.random()*3,o.a=Math.random()<w*.9?Math.random()<.5?T:4:2),o.ocu=o.z>V.z+.6&&Math.abs(o.x-V.x)<1}if(o.fan){let w=yt==="bus"&&he-P.bus>5;(o.cb||0)<he&&(o.cb=he+1.2+Math.random()*2,o.a=w?o.ben||Math.random()<.5?5:4:Math.random()<.7?2:4),o.ben&&(o.a=5)}if(o.jug){let w=P.sac?he-P.sac:0;if(w>1.2&&o.x0*o.x0>4){o.a=0;let T=he*o.w*.4+o.x0;o.x=o.x0+Math.sin(T)*4*ot(1.2,5,w),o.z=o.z0+Math.cos(T*1.3)*3*ot(1.2,5,w),o.r=T,v=1.1}else o.a=2,o.r=Math.atan2(-o.x,-234.5-o.z),v=.6}if(o.am&&P.bar){let T=Math.atan2(V.x-o.x,V.z-o.z)-o.r;T=Math.atan2(Math.sin(T),Math.cos(T)),o.r+=T*Math.min(1,i*2),P.bri&&he-P.bri<2&&(o.a=3)}o.f=(o.f+i*v*(o.a<2?1:o.a===4?1.35:.62))%1}if(P.b2){let o=P.b2.pos.array,v=0;for(let w of et)w.bd&&!w.ocu&&v<P.nb&&(o[v*4]=w.x+.1,o[v*4+1]=w.y+3*w.e,o[v*4+2]=w.z,v++);P.b2.geometry.instanceCount=v,P.b2.pos.needsUpdate=!0,P.b2.visible=v>0&&V.d<134}un.limpia(),Qn.limpia();for(let o=0;o<6;o++)He.dC.value[o].setRGB||He.dC.value[o].set(0,0,0);let p=o=>.78+.22*Math.sin(he*31+o*9)*Math.sin(he*17+o*5)+.1*Math.random(),f=0,g=(o,v,w,T,A,S)=>{f<6&&(He.dP.value[f].set(o,v,w),He.dC.value[f++].set(T,A,S))};if(yt==="bus"){let o=he-P.bus,v=-58+o*7.5;ei.position.set(v,Math.sin(he*7)*.006,-102);{let w=Math.sin(he*13)>0?1:.08;if(v<60){g(v+5,1.1,-102,9,8.5,7.5),g(v+.7,3,-102,1.2*w,4.5*w,22*w),un.pon(v+2.62,.93,-102.8,.62,6,5.7,5.2,1),un.pon(v+2.62,.93,-101.2,.62,6,5.7,5.2,1);{let T=w>.5?-.36:.36;un.pon(v+.72,2.36,-102+T,1.1,.5,1.9,11,1),ei.userData.az.forEach((A,S)=>A.material.color.setRGB(...(S?1:-1)*T<0?[.5,2.4,14]:[.02,.08,.5]))}}}v>60&&(ei.visible=!1)}else ei.visible=!1;if(P.cor){let o=Math.min(4.5,-50.6+(he-P.cor)*3.1),v=Math.max(-111.5,Math.min(-101.5,-101.5-((he-P.cor)*3.1-55.1)));P.pc.visible=V.d<v*-1-1.5;let w=ot(-6,4.4,o);P.pc.position.set(o-w*13,1.35+(v<-106?.14:0)+Math.sin(he*7)*.02,v),P.pc.rotation.y=Math.PI/2*(1-w)}if(P.pe&&he-P.pe.t<2.2){let o=he-P.pe.t,v=P.pe,w=Math.exp(-o*9);g(v.x,.5,v.z,90*w,80*w,62*w),w>.05&&un.pon(v.x,.4,v.z,2.6,60*w,52*w,40*w,1);for(let T=0;T<4;T++)Qn.pon(v.x+Math.sin(T*2)*o*.5,.4+o*(.5+T*.14),v.z+Math.cos(T*2)*o*.5,.4+o*.8,.1,.09,.09,.42*(1-o/2.2))}if(V.d<133){let o=yt==="bus"?1:V.d<96?.7:Math.max(.3,1-(V.d-96)/30),v=0;for(let w of et)if(w.ben&&!w.ocu&&v<8){if(v++,w.cor&&Math.abs(w.x)>40||o<.4&&v>3)continue;let T=p(v),A=w.x+.18,S=w.y+2.12*w.e,d=w.z;g(A,S,d,13*T*o,1.25*T*o,.65*T*o),un.pon(A,S+.05,d,.95*T,7,1.15,.7,o),un.pon(A,S,d,.1,70,40,26,o);for(let I=1;I<4;I++)un.pon(A+Math.sin(he*23+I*2+v)*.012*I,S+.055*I+.02*Math.sin(he*31+I),d,.13-.024*I,30/I,9/I,3.4/I,o*T);for(let I=0;I<3;I++){let C=(he*1.7+I/3+v*.21)%1,F=I*2.4+v+Math.floor(he*1.7+I/3+v*.21)*1.9;un.pon(A+Math.cos(F)*C*.34,S+C*.3-C*C*.75,d+Math.sin(F)*C*.34,.018,40*(1-C),18*(1-C),6*(1-C),o)}let b=Math.hypot(A-V.x,d-V.z);for(let I=0;I<9;I++){let C=(he*.11+I/9+v*.37)%1;Qn.pon(A+C*3.4+Math.sin(I*2.1+v)*C*1.7,S+.15+C*6.5,d+Math.cos(I*1.7+v)*C*1.7,.35+C*3.1,jt(.5,.1,ot(0,.45,C))*o,jt(.055,.075,C),jt(.05,.085,C),.58*(1-C)*Math.min(1,C*9))}}}if(h.D&&V.d>164)for(let o=0;o<10;o++){let v=(he*.05+o/10)%1;Qn.pon(-30+o*7+Math.sin(o*5)*4,9+v*9,-300+Math.sin(o)*20,9+v*8,.55*c,.1*c,.1*c,.17*(1-v)*Math.min(1,v*5)*c)}if(V.d<134)for(let o of Rn.farolas)o[2]<V.z+4&&un.pon(o[0],o[1]+.02,o[2]+.1,o[3]>300?3.1:2.3,o[4]*2.1,o[5]*2,o[6]*1.9,1);if(h.D)for(let o of Rn.focos)un.pon(o[0],o[1],o[2],7.5,3,3.15,3.4,ot(161,167,V.d));if(V.d>129&&V.d<166)for(let o of[-143,-155.5])un.pon(3,2.88,o,.8,1.2,1.4,1.5,1);if(un.sube(),Qn.sube(),Le.real){let o=V.d,v=P.du||1,w=yt==="bus"?ot(3,20,he-P.bus):0,T=ot(-12,95,o),A,S,d,b;o<96||yt==="bus"?(A=jt(.2,.46,T)+w*.5,S=jt(420,2400,T*T)+w*w*13e3,d=0,b=300):o<133?(A=.95,S=15e3,d=.16*ot(100,130,o),b=280):(A=.9*(1-ot(134,152,o)),S=jt(3e3,320,ot(133,142,o)),d=jt(.16,.62,ot(130,160,o))+.42*ot(160,167.2,o),b=jt(280,900,ot(134,160,o))+15500*Math.pow(ot(160,167.2,o),2.2)),Le.pista("corteo",A,S,.25),Le.pista("grada",d*v,b,v<1?.12:.25),Le.pista("grupo",o<98&&yt!=="bus"?.46:0,9e3,.6),Le.pista("rumor",o<133?.34:o<160?.05:.2,o<133?9e3:1200,.6)}if(V.d<70){let[o,v]=Rn.bar,w=Math.hypot(V.x-8,V.z-(o-v/2));Le.on&&yt==="calle"&&(Le.niv("bar",.62/(1+w*w*.012),.3),Le.niv("gente",.12+.25/(1+w*w*.02),.3),Le.niv("masa",.02+.22*ot(20,95,V.d),.5))}if(yt==="calle"&&V.d>40?Le.canto(1,.13*ot(50,96,V.d)):yt==="bus"?Le.canto(2,.42):yt==="explanada"?Le.canto(1,.2+0*V.d):yt==="tunel"?Le.canto(1,.1+.2*ot(140,160,V.d)):yt==="boca"&&Le.canto(2,.25+.5*ot(160,167,V.d)),Bn&&Bn.suena){let o=V.d;Bn.nivel(o<96?jt(.28,.75,ot(-12,95,o))+(yt==="bus"?.25:0):o<133?.9:o<160?jt(.45,.22,ot(134,148,o))+.3*ot(150,160,o):1)}if(Le.niv("siseo",yt==="bus"?.028:0,.5),Le.niv("motor",yt==="bus"?.9*Math.exp(-Math.pow((ei.position.x-V.x)/16,2)):0,.2),yt==="tunel"&&V.v>.3&&he>(P.co||0)&&(P.co=he+1.05,Le.corazon()),Le.late(),hn.g.visible){P.va+=i;let o=P.vm,v=o===1?[.105,-.1,-.4,0]:o===2?[.02,-.015,-.47,-.1]:o===3?[.045,-.12,-.285,-.5]:[.14,-.55,-.4,0];P.vp=(P.vp||[.2,-.5,-.4,0]).map((T,A)=>T+(v[A]-T)*Math.min(1,i*4.2));let w=P.vp;hn.g.position.set(w[0],w[1]+Math.sin(he*1.4)*.002,w[2]),hn.g.rotation.set(-w[3],-.15,.05)}else P.vp=null;if(di.visible){let o=P.tm,v=o===0?[.055,-.115,-.36]:o===1?[.085,-.125,-.52]:[.1,-.6,-.4];P.tp=(P.tp||[.2,-.5,-.35]).map((w,T)=>w+(v[T]-w)*Math.min(1,i*6)),di.position.set(...P.tp),di.rotation.set(-.12,-.1,.05)}if(yn.visible){let o=ot(0,1.3,he-P.bs)-(P.bb?ot(0,1.4,he-P.bb):0),v=Math.tan(We.fov*Math.PI/360)*.62*We.aspect,w=Math.max(.43,Math.min(.62,v*2/1.1));yn.scale.setScalar(w),yn.position.set(Math.sin(he*1.7)*.014,jt(-.62,We.aspect<1?.285:.235,o)+Math.abs(Math.sin(he*3.3))*.012,-.62),yn.rotation.set(.1,0,Math.sin(he*1.7)*.035)}if(He.exc.value+=(c-He.exc.value)*Math.min(1,i*.9),He.tarj.value+=((P.ta||0)-He.tarj.value)*Math.min(1,i*(P.ta?.55:1.6)),P.ba&&P.sac){let o=he-P.sac;P.ba.position.set(-fi(o-.3,0,2.2)*3.4,.11,-234.5-fi(o-.3,0,2.2)*5),Math.floor(o)!==P.sg&&(P.sg=Math.floor(o),Nd("00:"+String(P.sg).padStart(2,"0")))}if(On.A.visible=V.d<131,On.B.visible=V.d<141,On.C.visible=V.d>84&&V.d<169,On.D.visible=P.g.visible=P.pan.visible=P.red.visible=P.ba.visible=h.D,dl.visible=V.d<133,P.co_.visible=On.A.visible,dl.visible){let o=Math.tan(We.fov*Math.PI/360)*We.aspect/Math.max(.35,Math.cos(V.pit))+.04,v=Math.hypot(Ti.x,Ti.z)||1;P.tg=o,P.arb.pon(We.position.x,We.position.z,Ti.x,Ti.z,0,o),P.co_.visible&&P.co_.pon(We.position.x,We.position.z,Ti.x/v,Ti.z/v,o)}P.cielo.visible=V.d<133||h.D,P.cielo.material.uniforms.cr.value=h.D?6.5:Fd,P.fa.visible=On.B.visible,P.ca.visible=V.d<131;for(let o of P.ca.children)o.userData.f!==void 0&&(o.rotation.x=Math.sin(he*.9+o.userData.f*1.7)*.05);{let o=P.tf.material.uniforms.k,v=(P.tk||0)-o.value;o.value+=Math.sign(v)*Math.min(Math.abs(v),i*(v>0?.3:.55)),P.tf.visible=h.D&&o.value>.004}P.ban.visible=h.D&&V.d>164,P.ban.material.uniforms.al.value+=((P.ondea||0)-P.ban.material.uniforms.al.value)*Math.min(1,i*1.3),P.bo[1].visible=h.D,P.bo[1].position.set(-1.9,2.75,-175.2),P.bo[1].rotation.set(.15,Math.PI,0);let x=V.d>160?jt(1.9,.3,ot(161.5,170,V.d+(V.d>167.3?(P.ad=(P.ad||0)+i)*1:0))):V.d>140?jt(1.5,1.9,ot(140,156,V.d)):V.d>129?1.7:yt==="bus"?1.5:2;$r+=(x*(V.d>133&&V.d<157?1.7:V.d>=157&&V.d<163?.85:1)-$r)*Math.min(1,i*1.5);let _=rr.fi;_.ex.value=$r,_.s.value=he*7.31%1,P.neg=(P.neg??1)+((P.ne??1)-(P.neg??1))*Math.min(1,i*1.3),_.ne.value=P.neg,_.vi.value=h.D?.5:.8;let m=h.D?[.16,.2,.3]:yt==="bus"?[.22,.19,.225]:[.2,.195,.25];He.fogC.value.lerp(Xx.set(...m),1),He.fogK.value=h.D?V.d>166?.0016:.002:yt==="bus"?.0045:.0034;{let o=V.d>157?2.6:V.d>132.5?.25:1;He.amb.value.setRGB(.21*o,.25*o,.35*o),He.suel.value.setRGB(.12*o,.105*o,.1*o)}}He.fogC.value.lerp=function(i){this.r+=(i.x-this.r)*.05,this.g+=(i.y-this.g)*.05,this.b+=(i.z-this.b)*.05};var Qc=new xt().makeScale(1,-1,1),qx=new xt().makeScale(1,-1,1);function Kr(i=null){let e=V.d<131.5;if(He.refOn.value=e?1:0,P.tv?_n.pinta(et,We.position,Ti,140,9,10):_n.pinta(et,We.position,Ti,V.d>157?14:130,V.d>157?Yr?4.6:6:Yr?6.5:11,V.d>157?99:Yr?17:26,Math.tan(We.fov*Math.PI/360)*We.aspect/Math.max(.35,Math.cos(V.pit))+.05),zt.setClearColor(0,1),e){He.mir.value=1;let t=.06;Qc.makeScale(1,-1,1),Qc.elements[13]=2*t,Ki.matrixAutoUpdate=!1,Ki.matrixWorldAutoUpdate=!1,Ki.matrixWorld.copy(Qc).multiply(We.matrixWorld).multiply(qx),Ki.matrixWorldInverse.copy(Ki.matrixWorld).invert(),Ki.projectionMatrix.copy(We.projectionMatrix),Ki.projectionMatrixInverse.copy(We.projectionMatrixInverse),Ms.visible=!1,Qn.M.visible=Qn.M.visible&&yt==="bus",zt.setRenderTarget(tu),zt.render(wt,Ki),Ms.visible=!0,Qn.sube(),He.mir.value=0}zt.setRenderTarget(rr.S),zt.render(wt,We),rr.fin(.9/Math.max(.25,$r),i)}var sr=!0;function nu(i){if(sr)return;requestAnimationFrame(nu);let e=Math.min(.05,(i-tr)/1e3||.016);i-tr<4||(Xr+=(i-tr-Xr)*.04,tr=i,ml(e),Kr(),P.foto&&(Od(),P.foto=!1),++jc>90&&jc%60===0&&(P.prueba?(Xr>P.prueba[0]*.92&&(Ai=P.prueba[1],hl(),P.tope=1),P.prueba=null):Xr>27&&Ai>.62&&!P.tope&&(P.prueba=[Xr,Ai],Ai=Math.max(.62,Ai*.8),hl(),jc=30)))}document.addEventListener("visibilitychange",()=>{Ci&&(document.hidden?(sr=!0,Le.calla(.2),Bn&&Bn.pausa(!0)):sr&&(sr=!1,tr=performance.now(),Le.abre(),Bn&&Bn.pausa(!1),requestAnimationFrame(nu)))});function Od(){let i=He.tarj.value,e=P.tf.material.uniforms.k,t=e.value,n=P.car.visible;yn.visible=!1,P.car.visible=!0,He.tarj.value=1,P.tv=he-(We.aspect<1?5.5:7.5),P.tk=1,e.value=1,ml(0),P.tf.visible=!0,rr.fi.ne.value=0,Kr(),P.img=$n(1080,1350,(s,r,a)=>{let c=Math.max(r/pn.width,a/pn.height);s.drawImage(pn,(r-pn.width*c)/2,(a-pn.height*c)*.62,pn.width*c,pn.height*c);let l=s.createLinearGradient(0,a*.6,0,a);l.addColorStop(0,"rgba(6,3,4,0)"),l.addColorStop(1,"rgba(6,3,4,.94)"),s.fillStyle=l,s.fillRect(0,a*.6,r,a*.4),s.textAlign="center",s.fillStyle="#fff",s.font="150px Jacquard",s.fillText("Yo ya estoy dentro",r/2,a-150,r-90),s.font='600 44px "Barlow Condensed",sans-serif',s.fillStyle="#ffd9a0",s.fillText("CASTA Y CORAJE \xB7 EL CAMINO AL PIZJU\xC1N",r/2,a-78)}),P.tv=0,P.tk=0,e.value=t,He.tarj.value=i,P.car.visible=n}Mt("#comp").onclick=async()=>{if(!P.img)return;let i=await new Promise(n=>P.img.toBlob(n,"image/jpeg",.92)),e=new File([i],"Camino al Pizjuan.jpg",{type:"image/jpeg"});try{if(navigator.canShare&&navigator.canShare({files:[e]})){await navigator.share({files:[e],text:"Yo ya estoy dentro. castaycorajesvq.github.io/App"});return}}catch(n){if(n.name==="AbortError")return}let t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=e.name,t.click()};Mt("#otra").onclick=()=>location.reload();Mt("#salir").onclick=()=>{location.href="../../"};Mt("#son").onclick=()=>{let i=window.CYCAudio.toggle();Mt("#son").setAttribute("aria-pressed",i),Mt("#son").classList.toggle("mudo",i),Bn&&Bn.mudo(i)};pn.addEventListener("pointerdown",()=>{P.toque=!0});addEventListener("keydown",()=>{P.toque=!0});async function Yx(){try{hl(),await Ix(),Ox(),P.telas=rl.map((e,t)=>{let n=Yc(t,Cn),s=$i(n);return(P.min=P.min||[]).push(n.toDataURL("image/jpeg",.8)),s}),yn.material.uniforms.m.value=P.telas[0],P.buf=0,V.x=Jr(V.d),P.neg=1,ml(.016),Kr(),yn.visible=!0,Kr(),yn.visible=!1,Mt("#carga").classList.add("lista");let i=Mt("#ir");i.disabled=!1,i.textContent="Salir de casa",i.onclick=()=>{if(!Ci){try{Le.ini(),Le.on&&Le.prepara()}catch(e){console.error(e)}Mt("#portada").classList.add("fuera"),Bn&&Bn.sale(),Mt("#hud").classList.add("on"),P.ne=1,P.neg=1,Ci=Ed(),sr=!1,tr=performance.now(),requestAnimationFrame(nu)}},window.PRU={r:zt,cr:e=>Fd=e,GE:_n,tx:qt,J:V,Z:On,mundo:wt,est:P,LISTA:et,U:He,S:Le,cam:We,rev:rr,bus:ei,listo:!0,paso(e,t=1/30){for(let n=0;n<e;n++)ml(t);Kr()},ini(){Mt("#portada").remove(),Ci=Ed()},ve(e,t,n){V.d=e,V.ty=V.yaw=t,V.tp=V.pit=n,ar=he+9e9},suelta(){ar=0},elige:e=>pl&&pl(e),anda(e){V.and=e},nivel:Qi,exp:e=>$r=e,foto(){return Od(),P.img.toDataURL("image/jpeg",.9)},vis:e=>({buf:yn,vas:hn,tj:di})[e]}}catch(i){console.error(i),Mt("#carga").hidden=!0;let e=Mt("#ir");e.textContent="No se ha podido abrir",Mt("#aviso").textContent="Tu navegador no puede con este juego o se ha cortado la descarga. Prueba a recargar o a actualizar el m\xF3vil.",window.PRU={error:String(i&&i.stack||i)}}}pn.addEventListener("webglcontextlost",i=>{i.preventDefault(),sr=!0,Le.calla(.2),Bt("El m\xF3vil se ha quedado sin memoria.<br>Recarga la p\xE1gina para seguir.",999),fl.classList.add("on")});var Bn=null,Bd=!1;try{Bd=localStorage.getItem("cycMode")==="full"}catch{}if(Bd){try{Bn=pd(Le)}catch{}Yx()}else Mt("#carga").hidden=!0,Mt("#ir").textContent="En pruebas",Mt("#aviso").textContent="Este juego a\xFAn est\xE1 en pruebas y solo se abre con c\xF3digo de acceso.";})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
